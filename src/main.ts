import './style.css';
import * as THREE from 'three';
import { createHorrorAudio } from './audio/HorrorAudio.ts';
import { ITEM_METADATA } from './core/constants.ts';
import { clamp, dist3D, getRoomLabel } from './core/math.ts';
import type {
  CoopHudSnapshot,
  FloorNumber,
  GameMode,
  GamePhase,
  HideSpot,
  HUDStateSnapshot,
  InteractTarget,
  ItemId,
  SoundEvent,
  StalkerSnapshot,
  Vec3Like,
} from './core/types.ts';
import { PlayerController } from './entities/PlayerController.ts';
import { RemoteTeammate } from './entities/RemoteTeammate.ts';
import { StalkerAI, type CoopTargetPlayer } from './entities/StalkerAI.ts';
import { InventorySystem } from './gameplay/InventorySystem.ts';
import { PuzzleManager } from './gameplay/PuzzleManager.ts';
import type { PuzzleInteractCallbacks } from './gameplay/PuzzleManager.ts';
import { createSeededRng } from './gameplay/spawnValidator.ts';
import type {
  CoopRoomState,
  GameEventPayload,
  HostWorldTickPayload,
  PlayerPosePayload,
  QuickPingKind,
  RoomMember,
  RtcSignalPayload,
} from './net/protocol.ts';
import { SpatialVoiceChat } from './net/SpatialVoiceChat.ts';
import { WebSocketCoopTransport } from './net/WebSocketCoopTransport.ts';
import { HUDManager } from './ui/HUDManager.ts';
import { createManorWorld } from './world/ManorWorld.ts';

const FREE_MODE_STALKER_SNAPSHOT: StalkerSnapshot = {
  position: { x: 0, y: 100, z: 0 },
  yaw: 0,
  floor: 3,
  state: 'patrol',
  distanceToPlayer: 999,
  hasLineOfSight: false,
  pathLength: 0,
  witnessedHideSpotId: null,
};

const COOP_BLEEDOUT_SECONDS = 45;
const COOP_REVIVE_IMMUNE_SECONDS = 3.5;
const COOP_NET_INTERVAL_MS = 65;

/**
 * Bakes a lightweight procedural gothic-manor PBR environment map via PMREMGenerator
 * so metallic/glossy materials (brass, rusted iron, keys, tools, axe blade, ceramic tiles)
 * reflect warm amber sconces and cool midnight-blue window bounce instead of looking flat.
 */
function createManorEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileCubemapShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x090c13);

  const unitPlane = new THREE.PlaneGeometry(1, 1);
  const tempMaterials: THREE.Material[] = [];

  const makeCardMat = (hex: number, radiance = 1.0): THREE.MeshBasicMaterial => {
    const color = new THREE.Color(hex).multiplyScalar(radiance);
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    tempMaterials.push(mat);
    return mat;
  };

  const addOrientedCard = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    hex: number,
    radiance: number,
    rotX?: number,
    rotY?: number,
  ): void => {
    const mesh = new THREE.Mesh(unitPlane, makeCardMat(hex, radiance));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, 1);
    if (rotX !== undefined || rotY !== undefined) {
      mesh.rotation.set(rotX ?? 0, rotY ?? 0, 0);
    } else {
      mesh.lookAt(0, 0, 0);
    }
    envScene.add(mesh);
  };

  // Dark timber floor, shadowy plaster ceiling, and wainscoting walls
  addOrientedCard(0, -3.2, 0, 14, 14, 0x19120d, 1.0, -Math.PI * 0.5, 0);
  addOrientedCard(0, 4.4, 0, 14, 14, 0x10131a, 1.0, Math.PI * 0.5, 0);
  addOrientedCard(0, 0.6, -6.6, 14, 8, 0x141317, 1.0, 0, 0);
  addOrientedCard(0, 0.6, 6.6, 14, 8, 0x161214, 1.0, 0, Math.PI);
  addOrientedCard(-6.6, 0.6, 0, 14, 8, 0x11151e, 1.0, 0, Math.PI * 0.5);
  addOrientedCard(6.6, 0.6, 0, 14, 8, 0x181310, 1.0, 0, -Math.PI * 0.5);

  // Subtle warm dark-oak floor bounce so undersides of brass/iron props retain definition
  addOrientedCard(0, -3.05, 0.4, 5.4, 5.4, 0x2c2016, 0.9, -Math.PI * 0.5, 0);

  // Warm amber ceiling chandelier & stairwell sconce bounce cards (HDR radiance for specular glints)
  addOrientedCard(0, 4.15, -0.7, 2.3, 2.3, 0xffbe72, 4.2, Math.PI * 0.5, 0);
  addOrientedCard(4.0, 2.5, 2.4, 1.35, 1.65, 0xffa855, 2.8);
  addOrientedCard(-4.1, 1.9, -2.6, 1.15, 1.35, 0xf29f50, 2.2);

  // Cool midnight-blue window moonlight bounce cards for chiaroscuro metal contrast
  addOrientedCard(-6.25, 1.5, 1.8, 2.4, 3.6, 0x6c92d8, 2.6);
  addOrientedCard(5.9, 1.7, -3.1, 2.0, 3.0, 0x5a7ec2, 2.0);
  addOrientedCard(0.3, 2.3, -6.25, 3.2, 1.8, 0x7599dc, 1.6);

  const envTarget = pmrem.fromScene(envScene, 0.04);
  const envTexture = envTarget.texture;

  envScene.clear();
  unitPlane.dispose();
  for (const mat of tempMaterials) {
    mat.dispose();
  }
  pmrem.dispose();

  let targetDisposed = false;
  const onTextureDispose = (): void => {
    if (targetDisposed) return;
    targetDisposed = true;
    envTexture.removeEventListener('dispose', onTextureDispose);
    envTarget.dispose();
  };
  envTexture.addEventListener('dispose', onTextureDispose);

  return envTexture;
}

function main(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const uiLayer = document.getElementById('ui-layer') as HTMLElement | null;
  if (!canvas || !uiLayer) {
    throw new Error('Missing #game-canvas or #ui-layer root elements.');
  }

  // Renderer tuned for Apple M1 (8GB) 60 FPS target
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;

  const scene = new THREE.Scene();
  const envMap = createManorEnvironmentMap(renderer);
  scene.environment = envMap;
  scene.environmentIntensity = 0.52;

  const world = createManorWorld(scene);
  const inventory = new InventorySystem(scene);
  const puzzle = new PuzzleManager();
  const audio = createHorrorAudio();
  const teammate = new RemoteTeammate();
  scene.add(teammate.mesh);

  let phase: GamePhase = 'menu';
  let gameMode: GameMode = 'standard';
  let elapsedSeconds = 0;
  let timesSpotted = 0;
  let noiseAlertLevel = 0;
  let currentTarget: InteractTarget | null = null;
  let wasPointerLocked = false;
  let menuSwayTime = 0;

  // Co-op session state
  let localPlayerName = '探索者';
  let roomState: CoopRoomState = {
    status: 'disconnected',
    peerId: null,
    roomCode: null,
    role: null,
    members: [],
    voiceAttractsStalker: true,
    inMatch: false,
    pingMs: null,
    errorMessage: null,
  };
  let localDowned = false;
  let localBleedout = COOP_BLEEDOUT_SECONDS;
  let localReviveImmune = 0;
  let remoteDowned = false;
  let remoteBleedout = COOP_BLEEDOUT_SECONDS;
  let remoteReviveImmune = 0;
  let lastShoutToastAt = -10;
  let latestHostTick: HostWorldTickPayload | null = null;
  const remoteHeldItems = new Map<string, ItemId>();

  const tempCamDir = new THREE.Vector3();

  const isCoopMatch = (): boolean => gameMode === 'coop' && roomState.inMatch;
  const isCoopHost = (): boolean => isCoopMatch() && roomState.role === 'host';
  const isCoopGuest = (): boolean => isCoopMatch() && roomState.role === 'guest';

  const getRemoteMember = (): RoomMember | null => {
    if (!roomState.peerId) return null;
    return roomState.members.find((m) => m.peerId !== roomState.peerId) ?? null;
  };

  const emitSound = (event: SoundEvent): void => {
    if (gameMode === 'standard' || isCoopHost()) {
      stalker.onSoundEvent(event);
    } else if (isCoopGuest()) {
      transport.sendGameEvent({
        kind: 'sound_event',
        event: {
          type: event.type,
          position: { ...event.position },
          floor: event.floor,
          radius: event.radius,
        },
      });
    }
    const normalized = clamp((event.radius - 3.5) / 16.5, 0, 1);
    noiseAlertLevel = Math.max(noiseAlertLevel, normalized);
  };

  const mapTone = (tone?: 'info' | 'warning' | 'success'): 'info' | 'warn' | 'success' => {
    if (tone === 'warning') return 'warn';
    return tone ?? 'info';
  };

  const player = new PlayerController({
    scene,
    domElement: canvas,
    sensitivity: 1.0,
    callbacks: {
      onFootstep: (sprinting) => {
        audio.playPlayerFootstep(sprinting);
      },
      onEmitSound: (event) => {
        emitSound(event);
      },
      onFlashlightToggle: () => {
        audio.playFlashlightClick();
      },
      onPointerLockChange: (locked) => {
        if (wasPointerLocked && !locked && phase === 'playing') {
          phase = 'paused';
        }
        wasPointerLocked = locked;
      },
    },
  });

  // 3D Spatial Voice Chat Engine (shares unlocked AudioContext from HorrorAudio)
  const voice = new SpatialVoiceChat({
    sendSignal: (signal: RtcSignalPayload) => {
      transport.sendRtcSignal(signal);
    },
    getAudioContext: () => audio.getAudioContext(),
    onShoutDetected: (level: number) => {
      if (!isCoopMatch() || phase !== 'playing') return;
      const snap = player.getSnapshot();
      const radius = 11.5 + level * 8.5;
      const nowSec = performance.now() / 1000;
      const soundEv: SoundEvent = {
        type: 'voice_shout',
        position: { ...snap.position },
        floor: snap.floor,
        radius,
        timestamp: nowSec,
      };
      emitSound(soundEv);
      if (isCoopGuest()) {
        transport.sendGameEvent({
          kind: 'voice_shout',
          position: { ...snap.position },
          floor: snap.floor,
          radius,
        });
      }
      if (nowSec - lastShoutToastAt > 5.0) {
        lastShoutToastAt = nowSec;
        hud.showToast('麦克风声音过大！追猎者可能听到了你的动静！', 'warn');
      }
    },
    onToast: (message, tone) => {
      hud.showToast(message, tone);
    },
  });

  // Handle Host resolving a Stalker hit in 2P Co-op (down one player vs team wipe)
  const handleCoopStalkerHitOnHost = (targetPeerId: string | undefined): void => {
    const facePos = stalker.getFaceWorldPosition();
    const myPeerId = roomState.peerId ?? 'host';
    const hitLocal = !targetPeerId || targetPeerId === myPeerId;
    const teammateAlive = teammate.isActive() && !remoteDowned;

    if (hitLocal) {
      if (teammateAlive) {
        localDowned = true;
        localBleedout = COOP_BLEEDOUT_SECONDS;
        player.setDowned(true);
        audio.playJumpScareSlash();
        hud.triggerJumpScare();
        hud.showToast('你被追猎者击倒了！呼唤队友靠近按 [E] 救援！', 'danger');
        transport.sendGameEvent({
          kind: 'player_downed',
          targetPeerId: myPeerId,
          stalkerFacePos: facePos,
          bleedoutSeconds: COOP_BLEEDOUT_SECONDS,
        });
        stalker.recoverAfterCoopHit(world, 3.4);
      } else {
        // Both players down (or solo after teammate left) -> Team Wiped
        phase = 'dead';
        localDowned = true;
        player.exitPointerLock();
        audio.playJumpScareSlash();
        hud.triggerJumpScare();
        transport.sendGameEvent({
          kind: 'team_wiped',
          reason: 'both_downed',
          stalkerFacePos: facePos,
        });
      }
    } else {
      // Guest was hit
      if (!localDowned) {
        remoteDowned = true;
        remoteBleedout = COOP_BLEEDOUT_SECONDS;
        teammate.setDownedState(true, COOP_BLEEDOUT_SECONDS);
        audio.playSpottedSting();
        hud.showToast(`${teammate.displayName} 被击倒了！快去靠近按 [E] 救援！`, 'danger');
        transport.sendGameEvent({
          kind: 'player_downed',
          targetPeerId: targetPeerId ?? teammate.peerId ?? 'guest',
          stalkerFacePos: facePos,
          bleedoutSeconds: COOP_BLEEDOUT_SECONDS,
        });
        stalker.recoverAfterCoopHit(world, 3.4);
      } else {
        // Host was already downed -> Team Wiped
        phase = 'dead';
        remoteDowned = true;
        teammate.setDownedState(true, 0);
        player.exitPointerLock();
        audio.playJumpScareSlash();
        hud.triggerJumpScare();
        transport.sendGameEvent({
          kind: 'team_wiped',
          reason: 'both_downed',
          stalkerFacePos: facePos,
        });
      }
    }
  };

  const stalker = new StalkerAI({
    onFootstep: (pos, floor) => {
      const p = player.getSnapshot();
      audio.playStalkerFootstep(pos, floor, p.position, p.floor);
    },
    onDoorOpened: (door, distanceToPlayer) => {
      audio.playDoorCreak(distanceToPlayer);
      if (isCoopHost()) {
        transport.sendGameEvent({ kind: 'door_set', doorId: door.id, open: true });
      }
    },
    onPlayerSpotted: () => {
      timesSpotted += 1;
      audio.playSpottedSting();
      hud.showToast('追猎者发现了目标！快逃！', 'danger');
    },
    onPullPlayerFromHide: (_spot: HideSpot, stalkerFacePos: Vec3Like, targetPeerId?: string) => {
      if (isCoopMatch()) {
        if (!targetPeerId || targetPeerId === roomState.peerId) {
          player.exitWardrobe();
          hud.showToast('藏身处暴露！追猎者将你拽了出来！', 'danger');
        }
        return;
      }
      player.forcePullOutOfHide(stalkerFacePos);
      hud.showToast('被当面发现藏身处！追猎者将你强行拖出！', 'danger');
    },
    onAttackStart: (stalkerFacePos: Vec3Like, targetPeerId?: string) => {
      if (phase === 'dead' || phase === 'escaped') return;
      if (isCoopMatch()) {
        // In 2P co-op, play slash warning audio; resolve down vs team-wipe when swing lands
        if (!targetPeerId || targetPeerId === roomState.peerId) {
          audio.playJumpScareSlash();
        }
        return;
      }
      phase = 'dying';
      currentTarget = null;
      puzzle.clearHighlight(inventory);
      player.exitPointerLock();
      player.startDeathCamera(stalkerFacePos);
      audio.playJumpScareSlash();
      hud.triggerJumpScare();
    },
    onPlayerKilled: (targetPeerId?: string) => {
      if (phase === 'escaped' || phase === 'dead') return;
      if (isCoopHost()) {
        handleCoopStalkerHitOnHost(targetPeerId);
        return;
      }
      if (isCoopGuest()) return;
      phase = 'dead';
      player.exitPointerLock();
    },
  });
  scene.add(stalker.mesh);

  const puzzleCallbacks: PuzzleInteractCallbacks = {
    emitSound,
    audio,
    onToggleWardrobe: (spot: HideSpot) => {
      if (localDowned) {
        hud.showToast('倒地状态无法躲藏，请等待队友救援', 'warn');
        return false;
      }
      const snap = player.getSnapshot();
      if (snap.hidingType === 'wardrobe' || snap.hidingType === 'bed') {
        player.exitWardrobe();
      } else {
        player.enterWardrobe(spot);
      }
      return true;
    },
    onToast: (message, tone) => {
      hud.showToast(message, mapTone(tone));
    },
    onEscaped: () => {
      phase = 'escaped';
      currentTarget = null;
      puzzle.clearHighlight(inventory);
      player.exitPointerLock();
    },
  };

  // Frame the live 3D 1F Grand Hall, ceiling beams & ominous Stalker silhouette behind the frameless title lobby
  const applyMenuShowcasePose = (t: number): void => {
    const camPos: Vec3Like = { x: -1.12, y: 0.0, z: 6.4 };
    const lookYaw = -0.168 + Math.sin(t * 0.3) * 0.048;
    const lookPitch = 0.014 + Math.cos(t * 0.24) * 0.012;
    player.setPositionForTest(camPos);
    player.setYawPitch(lookYaw, lookPitch);
    player.setFlashlight(true);

    const showStalker = gameMode !== 'free';
    stalker.mesh.visible = showStalker;
    if (showStalker) {
      stalker.setPositionForTest(
        { x: 0.3, y: 0.0, z: -1.68 },
        -0.18 + Math.sin(t * 0.52) * 0.08,
      );
    }
  };

  const resetRun = (seed?: number, mode?: GameMode): void => {
    if (mode !== undefined) {
      gameMode = mode;
    }
    const rng = seed !== undefined ? createSeededRng(seed) : Math.random;
    elapsedSeconds = 0;
    timesSpotted = 0;
    noiseAlertLevel = 0;
    currentTarget = null;
    wasPointerLocked = false;
    localDowned = false;
    localBleedout = COOP_BLEEDOUT_SECONDS;
    localReviveImmune = 0;
    remoteDowned = false;
    remoteBleedout = COOP_BLEEDOUT_SECONDS;
    remoteReviveImmune = 0;
    latestHostTick = null;
    remoteHeldItems.clear();

    puzzle.reset(world, inventory, rng);
    player.reset();
    stalker.reset(world, rng);
    stalker.mesh.visible = gameMode !== 'free';

    if (gameMode === 'coop') {
      const isHost = roomState.role === 'host';
      const mySpawn: Vec3Like = isHost ? { x: -0.68, y: 0, z: 5.5 } : { x: 0.68, y: 0, z: 5.5 };
      const otherSpawn: Vec3Like = isHost ? { x: 0.68, y: 0, z: 5.5 } : { x: -0.68, y: 0, z: 5.5 };
      player.setPositionForTest(mySpawn);
      player.setYawPitch(Math.PI, 0);

      const remote = getRemoteMember();
      if (remote) {
        teammate.setActive(true, remote.peerId, remote.name);
        teammate.setSpawnPosition(otherSpawn, Math.PI);
      } else {
        teammate.setActive(false);
      }
    } else {
      teammate.setActive(false);
    }
  };

  const startGame = (seed?: number, mode?: GameMode): void => {
    const resolvedMode = mode ?? gameMode;
    audio.unlock();
    resetRun(seed, resolvedMode);
    phase = 'playing';

    if (resolvedMode === 'free') {
      hud.showToast('自由探索模式：无追猎者干扰，可放心熟悉地图与三道门锁', 'info');
    } else if (resolvedMode === 'coop') {
      const remote = getRemoteMember();
      const partner = remote ? remote.name : '队友';
      hud.showToast(
        `双人合作逃生开始！与【${partner}】分工解锁大门（按 V 开麦，按 B 切 3D/对讲）`,
        'success',
      );
    }

    if (!hud.isTouchMode()) {
      try {
        player.requestPointerLock();
      } catch {
        // Headless or restricted environments may decline pointer lock; Arrow keys & drag still work.
      }
    }
  };

  const resumeGame = (): void => {
    if (phase !== 'paused') return;
    audio.unlock();
    phase = 'playing';
    if (!hud.isTouchMode()) {
      try {
        player.requestPointerLock();
      } catch {
        // Fallback gracefully
      }
    }
  };

  const pauseGame = (): void => {
    if (phase !== 'playing') return;
    phase = 'paused';
    player.setVirtualMove(0, 0);
    player.setVirtualSprint(false);
    player.exitPointerLock();
  };

  // Remote game event handler for 2P Co-op
  const handleRemoteGameEvent = (_fromPeerId: string, ev: GameEventPayload): void => {
    if (!isCoopMatch()) return;

    switch (ev.kind) {
      case 'door_set': {
        const door = world.doors.find((d) => d.id === ev.doorId);
        if (door && door.isOpen !== ev.open) {
          world.setDoorOpen(door.id, ev.open);
          const d = dist3D(player.getSnapshot().position, door.centerPos);
          audio.playDoorCreak(d);
        }
        return;
      }

      case 'drawer_set': {
        const drawer = world.drawers.find((dr) => dr.id === ev.drawerId);
        if (drawer && drawer.isOpen !== ev.open) {
          world.toggleDrawer(drawer.id);
          audio.playDrawerSlide();
        }
        return;
      }

      case 'item_pickup': {
        inventory.markPickedUpByRemote(ev.uid);
        remoteHeldItems.set(ev.uid, ev.itemId);
        const meta = ITEM_METADATA[ev.itemId];
        hud.showToast(`${ev.actorName} 拾取了【${meta.name}】`, 'info');
        return;
      }

      case 'item_drop': {
        inventory.placeDroppedByRemote(ev.uid, ev.itemId, ev.position, ev.floor);
        remoteHeldItems.delete(ev.uid);
        audio.playItemDrop();
        if (isCoopHost()) {
          stalker.onSoundEvent({
            type: 'item_drop',
            position: { ...ev.position },
            floor: ev.floor,
            radius: 13.5,
            timestamp: performance.now() / 1000,
          });
        }
        const meta = ITEM_METADATA[ev.itemId];
        hud.showToast(`队友丢下了【${meta.name}】`, 'info');
        return;
      }

      case 'crate_open': {
        puzzle.applyRemoteCrateOpened(world, inventory);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'crowbar') remoteHeldItems.delete(uid);
        }
        audio.playPryCrate();
        hud.showToast(`${ev.actorName} 撬开了 2F 书房木箱！大门钥匙已现身！`, 'success');
        return;
      }

      case 'breaker_fuse': {
        puzzle.applyRemoteBreakerState(world, true, puzzle.getLocks().shutterOpen);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'fuse') remoteHeldItems.delete(uid);
        }
        audio.playBreakerSwitch(false);
        hud.showToast(`${ev.actorName} 在 3F 配电箱装入了保险丝！`, 'success');
        return;
      }

      case 'breaker_power': {
        puzzle.applyRemoteBreakerState(world, true, true);
        audio.playBreakerSwitch(true);
        hud.showToast(`${ev.actorName} 拉下了配电闸！1F 防盗铁闸已升起！`, 'success');
        return;
      }

      case 'exit_chain': {
        puzzle.applyRemoteExitLocks(world, { chainCut: true });
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'bolt_cutters') remoteHeldItems.delete(uid);
        }
        audio.playCutChain();
        hud.showToast(`${ev.actorName} 剪断了 1F 大门铁链挂锁！`, 'success');
        return;
      }

      case 'exit_unlock': {
        puzzle.applyRemoteExitLocks(world, { mainUnlocked: true });
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'exit_key') remoteHeldItems.delete(uid);
        }
        audio.playUnlockDoor();
        hud.showToast(`${ev.actorName} 解开了 1F 主门锁芯！`, 'success');
        return;
      }

      case 'exit_escape': {
        puzzle.applyRemoteExitLocks(
          world,
          { shutterOpen: true, chainCut: true, mainUnlocked: true },
          true,
        );
        audio.playDoorCreak(1.0);
        audio.playEscapeChime();
        hud.showToast(`${ev.actorName} 推开了大门！你们一起逃出了空宅！`, 'success');
        phase = 'escaped';
        currentTarget = null;
        puzzle.clearHighlight(inventory);
        player.exitPointerLock();
        return;
      }

      case 'sound_event': {
        if (isCoopHost()) {
          stalker.onSoundEvent({
            ...ev.event,
            timestamp: performance.now() / 1000,
          });
        }
        return;
      }

      case 'voice_shout': {
        if (isCoopHost() && roomState.voiceAttractsStalker) {
          stalker.onSoundEvent({
            type: 'voice_shout',
            position: { ...ev.position },
            floor: ev.floor,
            radius: ev.radius,
            timestamp: performance.now() / 1000,
          });
        }
        return;
      }

      case 'player_downed': {
        if (ev.targetPeerId === roomState.peerId) {
          localDowned = true;
          localBleedout = ev.bleedoutSeconds;
          player.setDowned(true);
          audio.playJumpScareSlash();
          hud.triggerJumpScare();
          hud.showToast('你被追猎者击倒了！等待队友靠近按 [E] 救援！', 'danger');
        } else {
          remoteDowned = true;
          remoteBleedout = ev.bleedoutSeconds;
          teammate.setDownedState(true, ev.bleedoutSeconds);
          audio.playSpottedSting();
          hud.showToast(`${teammate.displayName} 被追猎者击倒了！快去按 [E] 救援！`, 'danger');
        }
        return;
      }

      case 'revive_request': {
        if (!isCoopHost()) return;
        if (ev.targetPeerId === roomState.peerId && localDowned) {
          localDowned = false;
          localBleedout = COOP_BLEEDOUT_SECONDS;
          localReviveImmune = COOP_REVIVE_IMMUNE_SECONDS;
          player.setDowned(false);
          audio.playReviveChime();
          hud.showToast(`${ev.actorName} 扶起了你！快撤离！`, 'success');
          transport.sendGameEvent({
            kind: 'player_revived',
            targetPeerId: ev.targetPeerId,
            actorName: ev.actorName,
          });
        }
        return;
      }

      case 'player_revived': {
        if (ev.targetPeerId === roomState.peerId) {
          localDowned = false;
          localBleedout = COOP_BLEEDOUT_SECONDS;
          localReviveImmune = COOP_REVIVE_IMMUNE_SECONDS;
          player.setDowned(false);
          audio.playReviveChime();
          hud.showToast(`${ev.actorName} 扶起了你！快撤离！`, 'success');
        } else {
          remoteDowned = false;
          remoteBleedout = COOP_BLEEDOUT_SECONDS;
          remoteReviveImmune = COOP_REVIVE_IMMUNE_SECONDS;
          teammate.setDownedState(false, COOP_BLEEDOUT_SECONDS);
          audio.playReviveChime();
          hud.showToast(`成功扶起了 ${teammate.displayName}！`, 'success');
        }
        return;
      }

      case 'team_wiped': {
        phase = 'dead';
        currentTarget = null;
        puzzle.clearHighlight(inventory);
        player.exitPointerLock();
        audio.playJumpScareSlash();
        hud.triggerJumpScare();
        hud.showToast(
          ev.reason === 'bleedout' ? '未能及时救援倒地队友，逃生失败！' : '全员倒下，逃生失败！',
          'danger',
        );
        return;
      }

      case 'quick_ping': {
        audio.playQuickPing(ev.pingKind === 'danger');
        const tag = ev.pingKind === 'danger' ? '警告怪物接近' : '发出集合/求救信号';
        hud.showToast(`${ev.actorName} ${tag}：${ev.floor}F ${ev.roomName}`, 'warn');
        return;
      }

      case 'stalker_footstep':
        return;
    }
  };

  // Option A WebSocket Room Transport (behind CoopTransport interface for future Option B P2P)
  const transport = new WebSocketCoopTransport({
    onStateChange: (nextState) => {
      const prevMembers = roomState.members.length;
      roomState = nextState;
      voice.setVoiceAttractsStalker(nextState.voiceAttractsStalker);

      // Start WebRTC 3D voice session automatically as soon as 2 peers are in the room
      if (nextState.status === 'in_room' && nextState.members.length >= 2 && prevMembers < 2) {
        if (nextState.role) {
          voice.startPeerSession(nextState.role);
        }
      }
      if (nextState.status !== 'in_room' || nextState.members.length < 2) {
        if (prevMembers >= 2) {
          voice.endPeerSession();
        }
      }
    },
    onPeerJoined: (member) => {
      audio.unlock();
      audio.playQuickPing(false);
      hud.showToast(`队友【${member.name}】加入了房间！可点击“开始双人逃生”`, 'success');
      if (roomState.role) {
        voice.startPeerSession(roomState.role);
      }
    },
    onPeerLeft: (_peerId, _reason, promotedToHost) => {
      voice.endPeerSession();
      // Anti-softlock: drop any key items the disconnected teammate was carrying at their last position
      if (isCoopMatch() && remoteHeldItems.size > 0) {
        const dropOrigin = teammate.getPosition();
        const dropFloor = teammate.getFloor();
        let offsetIdx = 0;
        for (const [uid, itemId] of remoteHeldItems.entries()) {
          inventory.placeDroppedByRemote(
            uid,
            itemId,
            {
              x: dropOrigin.x + offsetIdx * 0.28,
              y: dropOrigin.y + 0.02,
              z: dropOrigin.z,
            },
            dropFloor,
          );
          offsetIdx += 1;
        }
        remoteHeldItems.clear();
        hud.showToast('队友已断开连接，其携带的关键道具已掉落在原地', 'warn');
      } else if (isCoopMatch()) {
        hud.showToast('队友已离开房间', 'warn');
      }

      teammate.setActive(false);
      remoteDowned = false;

      if (promotedToHost) {
        hud.showToast('原房主已离开，你已成为新房主并返回等待房间', 'warn');
        if (phase !== 'menu') {
          phase = 'menu';
          player.exitPointerLock();
          hud.setCoopModalOpen(true);
        }
      }
    },
    onMatchStart: (seed, voiceAttractsStalker) => {
      voice.setVoiceAttractsStalker(voiceAttractsStalker);
      hud.setCoopModalOpen(false);
      startGame(seed, 'coop');
    },
    onReturnedToLobby: () => {
      phase = 'menu';
      player.exitPointerLock();
      teammate.setActive(false);
      hud.setCoopModalOpen(true);
      hud.showToast('已返回双人联机等待房间', 'info');
    },
    onPlayerPose: (_fromPeerId, pose: PlayerPosePayload) => {
      if (!isCoopMatch()) return;
      if (!teammate.isActive()) {
        const remote = getRemoteMember();
        teammate.setActive(true, remote?.peerId ?? _fromPeerId, remote?.name ?? '队友');
      }
      teammate.applyNetworkPose(pose);
    },
    onWorldTick: (_fromPeerId, tick: HostWorldTickPayload) => {
      if (!isCoopGuest()) return;
      latestHostTick = tick;
      elapsedSeconds = tick.elapsedSeconds;
      puzzle.applyRemoteBreakerState(world, tick.fuseInstalled, tick.locks.shutterOpen);
      puzzle.applyRemoteExitLocks(world, tick.locks, tick.exitOpened);
      if (tick.crateOpened) {
        puzzle.applyRemoteCrateOpened(world, inventory);
      }

      // Sync downed/bleedout timers authoritatively from Host
      localDowned = tick.guestDowned;
      localBleedout = tick.guestBleedout;
      player.setDowned(localDowned);

      remoteDowned = tick.hostDowned;
      remoteBleedout = tick.hostBleedout;
      teammate.setDownedState(remoteDowned, remoteBleedout);
    },
    onGameEvent: handleRemoteGameEvent,
    onRtcSignal: (_fromPeerId, signal) => {
      void voice.handleSignal(signal);
    },
    onError: (message) => {
      hud.showToast(message, 'danger');
    },
  });

  const sendQuickPing = (kind: QuickPingKind): void => {
    if (!isCoopMatch() || phase !== 'playing') return;
    audio.unlock();
    audio.playQuickPing(kind === 'danger');
    const snap = player.getSnapshot();
    const roomName = getRoomLabel(snap.floor, snap.position.x, snap.position.z);
    transport.sendGameEvent({
      kind: 'quick_ping',
      pingKind: kind,
      actorName: localPlayerName,
      floor: snap.floor,
      roomName,
      position: { ...snap.position },
    });
    hud.showToast(`已向队友发送定位信号（${roomName}）`, 'info');
  };

  const hud = new HUDManager(uiLayer, {
    onStartGame: (mode) => startGame(undefined, mode ?? gameMode),
    onMenuModeChange: (mode) => {
      if (phase === 'menu') {
        gameMode = mode;
        applyMenuShowcasePose(menuSwayTime);
      }
    },
    onResumeGame: () => resumeGame(),
    onRestartGame: () => {
      if (gameMode === 'coop' && roomState.status === 'in_room') {
        if (roomState.role === 'host') {
          transport.returnToLobby();
        } else {
          hud.showToast('等待房主重新开局或返回房间', 'info');
        }
        return;
      }
      startGame(undefined, gameMode);
    },
    onSwitchMode: (mode) => startGame(undefined, mode),
    onPauseGame: () => pauseGame(),
    onSensitivityChange: (value: number) => {
      player.setSensitivity(value);
    },
    onToggleMute: () => {
      audio.setMuted(!audio.isMuted());
    },
    onSelectSlot: (index: 0 | 1 | 2) => {
      if (phase === 'playing') {
        inventory.selectSlot(index);
      }
    },
    onTouchMove: (x: number, y: number) => {
      if (phase === 'playing') {
        audio.unlock();
        player.setVirtualMove(x, y);
      } else {
        player.setVirtualMove(0, 0);
      }
    },
    onTouchLook: (deltaYaw: number, deltaPitch: number) => {
      if (phase === 'playing') {
        audio.unlock();
        player.applyLookDelta(deltaYaw, deltaPitch);
      }
    },
    onTouchInteract: () => {
      audio.unlock();
      tryInteract();
    },
    onTouchSprint: (active: boolean) => {
      player.setVirtualSprint(phase === 'playing' && active);
    },
    onTouchCrouch: () => {
      if (phase === 'playing') {
        audio.unlock();
        player.toggleCrouch();
      }
    },
    onTouchFlashlight: () => {
      if (phase === 'playing') {
        audio.unlock();
        player.toggleFlashlight();
      }
    },
    onTouchDrop: () => {
      audio.unlock();
      tryDropItem();
    },
    onCreateCoopRoom: (name, voiceAttractsStalker) => {
      audio.unlock();
      localPlayerName = name || '探索者';
      void transport.createRoom(localPlayerName, voiceAttractsStalker).catch(() => {
        // Error surfaced through transport onError
      });
    },
    onJoinCoopRoom: (code, name) => {
      audio.unlock();
      localPlayerName = name || '探索者';
      void transport.joinRoom(code, localPlayerName).catch(() => {
        // Error surfaced through transport onError
      });
    },
    onLeaveCoopRoom: () => {
      voice.endPeerSession();
      transport.leaveRoom();
      teammate.setActive(false);
      localDowned = false;
      remoteDowned = false;
      player.setDowned(false);
      if (phase !== 'menu') {
        phase = 'menu';
        gameMode = 'standard';
        player.exitPointerLock();
        applyMenuShowcasePose(menuSwayTime);
      }
      hud.setCoopModalOpen(false);
      hud.showToast('已退出双人联机房间', 'info');
    },
    onSetCoopVoiceAttracts: (enabled) => {
      transport.setRoomOptions(enabled);
    },
    onStartCoopMatch: () => {
      audio.unlock();
      transport.startMatch();
    },
    onToggleMic: () => {
      audio.unlock();
      void voice.toggleMic();
    },
    onToggleVoiceMode: () => {
      audio.unlock();
      const next = voice.toggleVoiceMode();
      hud.showToast(
        next === 'spatial'
          ? '已切为 3D 近距空间语音（按距离与楼层衰减）'
          : '已切为全图对讲模式（全宅清晰通话）',
        'info',
      );
    },
    onSendQuickPing: (kind) => {
      sendQuickPing(kind);
    },
  });

  // Initial world/item setup behind title screen so the grand hall looks atmospheric immediately
  resetRun();
  applyMenuShowcasePose(0);

  const findReviveTarget = (
    snap: ReturnType<PlayerController['getSnapshot']>,
    camDir: Vec3Like,
  ): InteractTarget | null => {
    if (!isCoopMatch() || localDowned || !teammate.isActive() || !remoteDowned) {
      return null;
    }
    const matePos = teammate.getPosition();
    const targetPt = { x: matePos.x, y: matePos.y + 0.6, z: matePos.z };
    const dx = targetPt.x - snap.eyePosition.x;
    const dy = targetPt.y - snap.eyePosition.y;
    const dz = targetPt.z - snap.eyePosition.z;
    const d = Math.hypot(dx, dy, dz);
    if (d > 2.6 || d < 0.01) return null;

    const dot = (dx * camDir.x + dy * camDir.y + dz * camDir.z) / d;
    if (dot < 0.55) return null;

    return {
      kind: 'revive',
      id: teammate.peerId ?? 'teammate',
      label: `[E] 扶起 ${teammate.displayName}`,
      sublabel: `剩余 ${Math.max(0, Math.ceil(remoteBleedout))} 秒 · 按 E 立即救援`,
      distance: d,
      canAct: true,
      object3D: teammate.mesh,
    };
  };

  const tryInteract = () => {
    if (phase !== 'playing') return { handled: false };
    if (localDowned) {
      hud.showToast('你已倒地，等待队友靠近按 [E] 救援！', 'warn');
      return { handled: false };
    }

    const snap = player.getSnapshot();
    player.camera.getWorldDirection(tempCamDir);
    const camDir = { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z };

    // Prioritize reviving downed teammate when aiming at them
    const reviveTarget = findReviveTarget(snap, camDir);
    if (reviveTarget) {
      if (isCoopHost()) {
        remoteDowned = false;
        remoteBleedout = COOP_BLEEDOUT_SECONDS;
        remoteReviveImmune = COOP_REVIVE_IMMUNE_SECONDS;
        teammate.setDownedState(false, COOP_BLEEDOUT_SECONDS);
        audio.playReviveChime();
        hud.showToast(`成功扶起了 ${teammate.displayName}！快撤离！`, 'success');
        transport.sendGameEvent({
          kind: 'player_revived',
          targetPeerId: reviveTarget.id,
          actorName: localPlayerName,
        });
      } else {
        audio.playReviveChime();
        hud.showToast(`正在扶起 ${teammate.displayName}...`, 'success');
        transport.sendGameEvent({
          kind: 'revive_request',
          targetPeerId: reviveTarget.id,
          actorName: localPlayerName,
        });
      }
      return { handled: true };
    }

    currentTarget = puzzle.findInteractTarget(snap, world, inventory, camDir);
    const prevTarget = currentTarget;
    const prevFuse = puzzle.isFuseInstalled();
    const prevCrate = puzzle.isCrateOpened();
    const prevLocks = puzzle.getLocks();
    const prevExit = puzzle.isExitOpened();
    const targetItem =
      prevTarget?.kind === 'item' ? inventory.getItemByUid(prevTarget.id) : null;

    const result = puzzle.interact(currentTarget, snap, world, inventory, puzzleCallbacks);

    // Replicate authoritative/cooperative interaction outcome across room
    if (result.handled && isCoopMatch() && prevTarget) {
      switch (prevTarget.kind) {
        case 'door': {
          const door = world.doors.find((d) => d.id === prevTarget.id);
          if (door) {
            transport.sendGameEvent({ kind: 'door_set', doorId: door.id, open: door.isOpen });
          }
          break;
        }
        case 'drawer': {
          const drawer = world.drawers.find((dr) => dr.id === prevTarget.id);
          if (drawer) {
            transport.sendGameEvent({
              kind: 'drawer_set',
              drawerId: drawer.id,
              open: drawer.isOpen,
            });
          }
          break;
        }
        case 'item': {
          if (targetItem) {
            transport.sendGameEvent({
              kind: 'item_pickup',
              uid: targetItem.uid,
              itemId: targetItem.itemId,
              actorName: localPlayerName,
            });
          }
          break;
        }
        case 'crate': {
          if (!prevCrate && puzzle.isCrateOpened()) {
            transport.sendGameEvent({ kind: 'crate_open', actorName: localPlayerName });
          }
          break;
        }
        case 'breaker': {
          const nowLocks = puzzle.getLocks();
          if (!prevLocks.shutterOpen && nowLocks.shutterOpen) {
            transport.sendGameEvent({ kind: 'breaker_power', actorName: localPlayerName });
          } else if (!prevFuse && puzzle.isFuseInstalled()) {
            transport.sendGameEvent({ kind: 'breaker_fuse', actorName: localPlayerName });
          }
          break;
        }
        case 'exit': {
          const nowLocks = puzzle.getLocks();
          if (!prevExit && puzzle.isExitOpened()) {
            transport.sendGameEvent({ kind: 'exit_escape', actorName: localPlayerName });
          } else if (!prevLocks.chainCut && nowLocks.chainCut) {
            transport.sendGameEvent({ kind: 'exit_chain', actorName: localPlayerName });
          } else if (!prevLocks.mainUnlocked && nowLocks.mainUnlocked) {
            transport.sendGameEvent({ kind: 'exit_unlock', actorName: localPlayerName });
          }
          break;
        }
      }
    }

    return result;
  };

  const tryDropItem = () => {
    if (phase !== 'playing') return { dropped: null };
    if (localDowned) {
      hud.showToast('倒地状态无法丢弃物品', 'warn');
      return { dropped: null };
    }
    const snap = player.getSnapshot();
    if (snap.hidingType === 'wardrobe' || snap.hidingType === 'bed') {
      hud.showToast(
        snap.hidingType === 'bed'
          ? '在床底无法丢弃物品，请先按 E 爬出'
          : '在衣柜内无法丢弃物品，请先按 E 走出',
        'warn',
      );
      return { dropped: null };
    }
    player.camera.getWorldDirection(tempCamDir);
    const res = puzzle.dropSelectedItem(
      snap,
      world,
      inventory,
      { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z },
      puzzleCallbacks,
    );
    if (res.dropped && isCoopMatch()) {
      transport.sendGameEvent({
        kind: 'item_drop',
        uid: res.dropped.uid,
        itemId: res.dropped.itemId,
        position: { ...res.dropped.position },
        floor: res.dropped.floor,
      });
    }
    return res;
  };

  // Global gameplay controls (non-overlapping with PlayerController WASD/Shift/C/F/Arrows)
  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.repeat) return;

    // Never intercept typing inside co-op room nickname/code inputs
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
      return;
    }

    if (e.code === 'Escape') {
      if (phase === 'playing') {
        pauseGame();
      } else if (phase === 'paused') {
        resumeGame();
      }
      return;
    }

    if (phase !== 'playing') return;

    if (e.code === 'KeyE') {
      audio.unlock();
      tryInteract();
    } else if (e.code === 'KeyG') {
      audio.unlock();
      tryDropItem();
    } else if (e.code === 'Digit1') {
      inventory.selectSlot(0);
    } else if (e.code === 'Digit2') {
      inventory.selectSlot(1);
    } else if (e.code === 'Digit3') {
      inventory.selectSlot(2);
    } else if (e.code === 'KeyV' && isCoopMatch()) {
      audio.unlock();
      void voice.toggleMic();
    } else if (e.code === 'KeyB' && isCoopMatch()) {
      audio.unlock();
      const next = voice.toggleVoiceMode();
      hud.showToast(
        next === 'spatial'
          ? '已切为 3D 近距空间语音（按距离与楼层衰减）'
          : '已切为全图对讲模式（全宅清晰通话）',
        'info',
      );
    } else if (e.code === 'KeyQ' && isCoopMatch()) {
      sendQuickPing('gather');
    }
  };

  const onWheel = (e: WheelEvent): void => {
    if (phase !== 'playing') return;
    if (Math.abs(e.deltaY) < 4) return;
    inventory.cycleSlot(e.deltaY > 0 ? 1 : -1);
  };

  const onCanvasClick = (): void => {
    if (phase !== 'playing') return;
    audio.unlock();
    if (!hud.isTouchMode() && !player.isPointerLocked()) {
      try {
        player.requestPointerLock();
      } catch {
        // Ignore pointer lock rejection
      }
    }
  };

  const onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    player.resize(w, h);
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('wheel', onWheel, { passive: true });
  canvas.addEventListener('click', onCanvasClick);
  window.addEventListener('resize', onResize);

  // Main animation loop
  let lastTime = performance.now();
  let rafId = 0;

  const tick = (now: number): void => {
    rafId = window.requestAnimationFrame(tick);
    const rawDt = Math.max(0.001, (now - lastTime) / 1000);
    const dt = clamp(rawDt, 0.001, 0.05);
    lastTime = now;

    if (phase === 'menu') {
      menuSwayTime += dt;
      applyMenuShowcasePose(menuSwayTime);
      player.update(dt, world, false);
      world.update(dt);
      inventory.syncDrawerItems(world.drawers);
      inventory.update(dt, null);
    } else if (phase === 'playing' || (phase === 'paused' && isCoopMatch())) {
      const localControlActive = phase === 'playing';
      if (!isCoopGuest()) {
        elapsedSeconds += dt;
      }

      localReviveImmune = Math.max(0, localReviveImmune - dt);
      remoteReviveImmune = Math.max(0, remoteReviveImmune - dt);

      player.update(dt, world, localControlActive);
      world.update(dt);
      inventory.syncDrawerItems(world.drawers);
      if (teammate.isActive()) {
        teammate.update(Math.min(rawDt, 0.5));
      }

      const playerSnap = player.getSnapshot();
      player.camera.getWorldDirection(tempCamDir);
      const camDir = { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z };

      if (localControlActive && !localDowned) {
        const reviveTarget = findReviveTarget(playerSnap, camDir);
        currentTarget =
          reviveTarget ?? puzzle.findInteractTarget(playerSnap, world, inventory, camDir);
      } else {
        currentTarget = null;
      }

      const targetedItemUid = currentTarget?.kind === 'item' ? currentTarget.id : null;
      inventory.update(dt, targetedItemUid);

      if (gameMode === 'standard') {
        stalker.update(dt, world, playerSnap, elapsedSeconds);
      } else if (isCoopHost()) {
        // Host authoritative Stalker AI + bleedout countdowns
        if (localDowned) {
          localBleedout = Math.max(0, localBleedout - dt);
          if (localBleedout <= 0) {
            phase = 'dead';
            player.exitPointerLock();
            transport.sendGameEvent({ kind: 'team_wiped', reason: 'bleedout' });
          }
        }
        if (remoteDowned && teammate.isActive()) {
          remoteBleedout = Math.max(0, remoteBleedout - dt);
          teammate.setDownedState(true, remoteBleedout);
          if (remoteBleedout <= 0) {
            phase = 'dead';
            player.exitPointerLock();
            transport.sendGameEvent({ kind: 'team_wiped', reason: 'bleedout' });
          }
        }

        if (phase === 'playing' || phase === 'paused') {
          const targets: CoopTargetPlayer[] = [
            {
              peerId: roomState.peerId ?? 'host',
              snapshot: playerSnap,
              isDowned: localDowned,
              immune: localReviveImmune > 0,
            },
          ];
          if (teammate.isActive() && teammate.peerId) {
            targets.push({
              peerId: teammate.peerId,
              snapshot: teammate.getPlayerSnapshot(),
              isDowned: remoteDowned,
              immune: remoteReviveImmune > 0,
            });
          }
          stalker.update(dt, world, playerSnap, elapsedSeconds, targets);
        }
      } else if (isCoopGuest() && latestHostTick) {
        // Guest smooth visual interpolation of Host's Stalker
        const st = latestHostTick.stalker;
        stalker.applyNetworkState(
          dt,
          st.position,
          st.yaw,
          st.state,
          st.speed,
          st.attackProgress,
          playerSnap.position,
        );
      }

      // Network synchronization runs on a dedicated timer decoupled from WebGL FPS (see coopNetTimer)
    } else if (phase === 'dying') {
      world.update(dt);
      const playerSnap = player.getSnapshot();
      stalker.update(dt, world, playerSnap, elapsedSeconds);
      player.updateDeathTarget(stalker.getFaceWorldPosition());
      player.update(dt, world, false);
    } else {
      // paused (single-player) / dead / escaped
      world.update(dt);
      if (teammate.isActive()) {
        teammate.update(dt);
      }
    }

    noiseAlertLevel = Math.max(0, noiseAlertLevel - dt * 0.72);

    const playerSnap = player.getSnapshot();
    const stalkerSnap =
      gameMode === 'free' ? FREE_MODE_STALKER_SNAPSHOT : stalker.getSnapshot();
    audio.update(dt, playerSnap, stalkerSnap, phase);

    // Update 3D Spatial Voice Chat (listener + remote teammate PannerNode + floor occlusion + RMS)
    const matePos = teammate.isActive() ? teammate.getPosition() : null;
    voice.update(
      dt,
      isCoopMatch() && (phase === 'playing' || phase === 'paused'),
      playerSnap.eyePosition,
      playerSnap.yaw,
      playerSnap.pitch,
      playerSnap.floor,
      matePos,
      teammate.getFloor(),
      audio.isMuted(),
    );
    const voiceSnap = voice.getSnapshot();
    if (teammate.isActive()) {
      teammate.setSpeaking(voiceSnap.remoteLevel > 0.08);
    }

    renderer.render(scene, player.camera);

    const remoteMember = getRemoteMember();
    const teammatePos = teammate.getPosition();
    const teammateFloor = teammate.getFloor();
    const coopSnapshot: CoopHudSnapshot = {
      enabled: roomState.status === 'in_room' || gameMode === 'coop',
      status: roomState.status,
      roomCode: roomState.roomCode,
      role: roomState.role,
      pingMs: roomState.pingMs,
      members: roomState.members,
      localDowned,
      localBleedout,
      teammateConnected: Boolean(remoteMember && teammate.isActive()),
      teammateName: remoteMember?.name ?? teammate.displayName,
      teammateFloor,
      teammateRoom: getRoomLabel(teammateFloor, teammatePos.x, teammatePos.z),
      teammateDowned: remoteDowned,
      teammateBleedout: remoteBleedout,
      teammateDistance: teammate.isActive() ? dist3D(playerSnap.position, teammatePos) : 0,
      voiceSupported: voiceSnap.supported,
      micEnabled: voiceSnap.micEnabled,
      micMuted: voiceSnap.micMuted,
      voiceMode: voiceSnap.voiceMode,
      voiceAttractsStalker: roomState.voiceAttractsStalker,
      localVoiceLevel: voiceSnap.localLevel,
      remoteVoiceLevel: voiceSnap.remoteLevel,
      voiceConnected: voiceSnap.peerConnected,
      voiceError: voiceSnap.error,
      roomError: roomState.errorMessage,
    };

    const hudState: HUDStateSnapshot = {
      phase,
      mode: gameMode,
      pointerLocked: player.isPointerLocked(),
      floor: playerSnap.floor,
      roomName: getRoomLabel(playerSnap.floor, playerSnap.position.x, playerSnap.position.z),
      stamina: playerSnap.stamina,
      maxStamina: playerSnap.maxStamina,
      isCrouching: playerSnap.isCrouching,
      isHiding: playerSnap.hidingSpotId !== null,
      hidingType: playerSnap.hidingType,
      flashlightOn: playerSnap.flashlightOn,
      inventory: inventory.getSnapshot(),
      locks: puzzle.getLocks(),
      fuseInstalled: puzzle.isFuseInstalled(),
      crateOpened: puzzle.isCrateOpened(),
      target: phase === 'playing' ? currentTarget : null,
      stalkerDistance: stalkerSnap.distanceToPlayer,
      stalkerFloor: stalkerSnap.floor,
      stalkerState: stalkerSnap.state,
      noiseAlertLevel,
      elapsedSeconds,
      timesSpotted,
      muted: audio.isMuted(),
      sensitivity: player.getSensitivity(),
      coop: coopSnapshot,
    };
    hud.update(hudState);
  };

  rafId = window.requestAnimationFrame(tick);

  // Dedicated 15Hz network pump decoupled from WebGL frame rate so low-FPS devices stay in sync
  const coopNetTimer = window.setInterval(() => {
    if (!isCoopMatch() || (phase !== 'playing' && phase !== 'paused')) return;
    const pSnap = player.getSnapshot();
    const vSnap = voice.getSnapshot();
    transport.sendPlayerPose({
      position: { ...pSnap.position },
      yaw: pSnap.yaw,
      pitch: pSnap.pitch,
      floor: pSnap.floor,
      isCrouching: pSnap.isCrouching,
      isSprinting: pSnap.isSprinting,
      isMoving: pSnap.isMoving,
      flashlightOn: pSnap.flashlightOn,
      hidingSpotId: pSnap.hidingSpotId,
      hidingType: pSnap.hidingType,
      isDowned: localDowned,
      bleedoutRemaining: localBleedout,
      heldItem: inventory.getSelectedItem(),
      speaking: vSnap.micEnabled && !vSnap.micMuted && vSnap.localLevel > 0.08,
    });

    if (isCoopHost()) {
      transport.sendWorldTick({
        elapsedSeconds,
        stalker: stalker.getNetworkState(),
        locks: puzzle.getLocks(),
        fuseInstalled: puzzle.isFuseInstalled(),
        crateOpened: puzzle.isCrateOpened(),
        exitOpened: puzzle.isExitOpened(),
        hostDowned: localDowned,
        hostBleedout: localBleedout,
        guestDowned: remoteDowned,
        guestBleedout: remoteBleedout,
      });
    }
  }, COOP_NET_INTERVAL_MS);

  // Inspection & verification bridge for automated browser QA
  const debugBridge = {
    getState: () => {
      const p = player.getSnapshot();
      const s = gameMode === 'free' ? FREE_MODE_STALKER_SNAPSHOT : stalker.getSnapshot();
      const v = voice.getSnapshot();
      return {
        phase,
        mode: gameMode,
        stalkerVisible: stalker.mesh.visible,
        elapsedSeconds,
        timesSpotted,
        player: p,
        stalker: s,
        inventory: inventory.getSnapshot(),
        locks: puzzle.getLocks(),
        fuseInstalled: puzzle.isFuseInstalled(),
        crateOpened: puzzle.isCrateOpened(),
        exitOpened: puzzle.isExitOpened(),
        coop: {
          ...roomState,
          localDowned,
          localBleedout,
          remoteDowned,
          remoteBleedout,
          teammateActive: teammate.isActive(),
          teammatePosition: teammate.getPosition(),
          teammateFloor: teammate.getFloor(),
          voice: v,
        },
        target: currentTarget
          ? {
              kind: currentTarget.kind,
              id: currentTarget.id,
              label: currentTarget.label,
              sublabel: currentTarget.sublabel,
              canAct: currentTarget.canAct,
              distance: currentTarget.distance,
            }
          : null,
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        shadowLights: scene.children.filter(
          (c) => (c as THREE.Light).isLight && (c as THREE.Light).castShadow,
        ).length,
        flashlightShadowSize: {
          w: player.flashlight.shadow.mapSize.x,
          h: player.flashlight.shadow.mapSize.y,
        },
        placements: puzzle.getCurrentPlacements(),
        worldItems: inventory.getWorldItems().map((it) => ({
          uid: it.uid,
          itemId: it.itemId,
          position: it.position,
          floor: it.floor,
          pickedUp: it.pickedUp,
          drawerId: it.drawerId,
          hiddenInCrate: it.hiddenInCrate,
        })),
        doors: world.doors.map((d) => ({
          id: d.id,
          floor: d.floor,
          isOpen: d.isOpen,
          openProgress: d.openProgress,
          centerPos: d.centerPos,
        })),
        drawers: world.drawers.map((dr) => ({
          id: dr.id,
          floor: dr.floor,
          isOpen: dr.isOpen,
          openProgress: dr.openProgress,
          closedPos: dr.closedPos,
          itemAnchorOpen: dr.itemAnchorOpen,
        })),
        hideSpots: world.hideSpots.map((h) => ({
          id: h.id,
          type: h.type,
          floor: h.floor,
          anchorPos: h.anchorPos,
          exitPos: h.exitPos,
          zone: h.zone,
        })),
        waypointsCount: world.waypoints.length,
        breakerPos: world.breakerRig.position,
        cratePos: world.crateRig.position,
        exitPos: world.exitRig.position,
      };
    },
    startGame: (seed?: number, mode?: GameMode) => startGame(seed, mode),
    restartGame: (seed?: number, mode?: GameMode) => startGame(seed, mode),
    interact: () => tryInteract(),
    dropItem: () => tryDropItem(),
    selectSlot: (index: 0 | 1 | 2) => inventory.selectSlot(index),
    setPlayerPose: (pos: Vec3Like, yaw: number, pitch = 0) => {
      player.setPositionForTest(pos);
      player.setYawPitch(yaw, pitch);
    },
    setStalkerPose: (pos: Vec3Like, yaw?: number) => {
      stalker.setPositionForTest(pos, yaw);
    },
    emitSound: (type: SoundEvent['type'], pos: Vec3Like, floor: FloorNumber, radius: number) => {
      emitSound({ type, position: pos, floor, radius, timestamp: performance.now() / 1000 });
    },
    setElapsedSeconds: (sec: number) => {
      elapsedSeconds = sec;
    },
    setTouchMode: (enabled: boolean) => {
      hud.setTouchMode(enabled);
    },
    isTouchMode: () => hud.isTouchMode(),
    // Co-op & Voice verification helpers
    openCoopModal: (open = true) => hud.setCoopModalOpen(open),
    createCoopRoom: (name = '房主', voiceAttracts = true) => {
      localPlayerName = name;
      return transport.createRoom(name, voiceAttracts);
    },
    joinCoopRoom: (code: string, name = '队友') => {
      localPlayerName = name;
      return transport.joinRoom(code, name);
    },
    startCoopMatch: (seed?: number, allowSolo = false) => {
      transport.startMatch(seed, allowSolo);
    },
    toggleVoiceMode: () => voice.toggleVoiceMode(),
    sendQuickPing: (kind: QuickPingKind = 'gather') => sendQuickPing(kind),
    triggerCoopHitForTest: (targetPeerId?: string) => {
      if (isCoopHost()) handleCoopStalkerHitOnHost(targetPeerId);
    },
    dispose: () => {
      window.clearInterval(coopNetTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('click', onCanvasClick);
      window.removeEventListener('resize', onResize);
      voice.dispose();
      transport.disconnect();
      teammate.dispose();
      player.dispose();
      stalker.dispose();
      inventory.dispose();
      audio.dispose();
      hud.dispose();
      world.dispose();
      scene.environment = null;
      envMap.dispose();
      renderer.dispose();
    },
  };

  (window as unknown as { __HOLLOW_MANOR__: typeof debugBridge }).__HOLLOW_MANOR__ = debugBridge;
}

main();
