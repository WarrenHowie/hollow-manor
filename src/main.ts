import './style.css';
import * as THREE from 'three';
import {
  countActivePointLights,
  countShadowCastingLights,
  shouldExposeDebugBridge,
} from './app/debugBridge.ts';
import { createManorEnvironmentMap } from './app/environment.ts';
import {
  COOP_BLEEDOUT_SECONDS,
  COOP_NET_INTERVAL_MS,
  COOP_REVIVE_IMMUNE_SECONDS,
  detectCoarsePointerDevice,
  FREE_MODE_STALKER_SNAPSHOT,
  getPixelRatioCap,
  mapToastTone as mapTone,
  readStoredBool,
  readStoredNumber,
  readStoredQuality,
} from './app/settings.ts';
import { computeStageViewport } from './app/viewport.ts';
import { createHorrorAudio } from './audio/HorrorAudio.ts';
import { ITEM_METADATA, NOISE_RADII, PLAYER_CONFIG, VERSUS_CONFIG, WEAPON_CONFIG } from './core/constants.ts';
import { clamp, dist2D, dist3D, formatFloorLabel, getRoomLabel } from './core/math.ts';
import type {
  CoopHudSnapshot,
  EscapeEnding,
  FloorNumber,
  GameMode,
  GamePhase,
  GraphicsQuality,
  HideSpot,
  HUDStateSnapshot,
  InteractTarget,
  InventorySlotIndex,
  ItemId,
  MultiplayerMatchMode,
  SoundEvent,
  TransportChannel,
  Vec3Like,
} from './core/types.ts';
import { PlayerController } from './entities/PlayerController.ts';
import { RemoteTeammate } from './entities/RemoteTeammate.ts';
import { SoundBeaconManager } from './entities/SoundBeaconManager.ts';
import { StalkerAI, type CoopTargetPlayer } from './entities/StalkerAI.ts';
import { StalkerViewModel } from './entities/StalkerViewModel.ts';
import { WeaponViewModel } from './entities/WeaponViewModel.ts';
import { createProceduralItemMesh, InventorySystem } from './gameplay/InventorySystem.ts';
import { PuzzleManager } from './gameplay/PuzzleManager.ts';
import type { PuzzleInteractCallbacks } from './gameplay/PuzzleManager.ts';
import { createSeededRng } from './gameplay/spawnValidator.ts';
import {
  cameraYawToStalkerMeshYaw,
  describeSoundForStalker,
  evaluateStalkerSlashHit,
  evaluateWeaponShot,
  findStalkerInteractTarget,
} from './gameplay/versusRules.ts';
import { CoopTransportSwitch } from './net/CoopTransportSwitch.ts';
import { createMatchQueries } from './net/matchQueries.ts';
import { isP2POfferToken } from './net/p2pToken.ts';
import type {
  CoopRoomState,
  GameEventPayload,
  HostWorldTickPayload,
  PlayerPosePayload,
  QuickPingKind,
  RoomOptions,
  RtcSignalPayload,
} from './net/protocol.ts';
import { SpatialVoiceChat } from './net/SpatialVoiceChat.ts';
import { packWorldTickMasks, reconcileGuestWorldTick } from './net/worldTickSync.ts';
import { HUDManager } from './ui/HUDManager.ts';
import { createManorWorld } from './world/ManorWorld.ts';

function main(): void {
  const gameRoot = document.getElementById('game-root') as HTMLElement | null;
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const uiLayer = document.getElementById('ui-layer') as HTMLElement | null;
  if (!gameRoot || !canvas || !uiLayer) {
    throw new Error('Missing #game-root, #game-canvas, or #ui-layer root elements.');
  }

  const isCoarsePointerDevice = detectCoarsePointerDevice();

  let graphicsQuality: GraphicsQuality = readStoredQuality(isCoarsePointerDevice ? 'low' : 'medium');
  let touchAutoAccel = readStoredBool('hm_touch_auto_accel', true);
  let showFps = readStoredBool('hm_show_fps', false);
  const initialSensitivity = readStoredNumber(
    'hm_sensitivity',
    isCoarsePointerDevice ? 1.25 : 1.0,
    0.4,
    3.0,
  );

  // Renderer tuned for Apple M1 (8GB) 60 FPS + smooth mobile (WeChat/Chrome) performance
  // Stage 4 Granny Cold-Pale Mode: ZERO real-time shadow maps (eliminates entire GPU shadow pass!)
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isCoarsePointerDevice,
    powerPreference: 'high-performance',
  });
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const envMap = createManorEnvironmentMap(renderer);
  scene.environment = graphicsQuality === 'low' ? null : envMap;
  scene.environmentIntensity = 0.5;

  const world = createManorWorld(scene);
  const inventory = new InventorySystem(scene);
  const puzzle = new PuzzleManager();
  const audio = createHorrorAudio();
  const teammate = new RemoteTeammate();
  scene.add(teammate.mesh);
  const soundBeacons = new SoundBeaconManager(scene);

  let currentForcedLandscape = false;
  let currentStageW = window.innerWidth;
  let currentStageH = window.innerHeight;
  let syncViewportLayout: () => void = () => {};

  const applyGraphicsQuality = (quality: GraphicsQuality): void => {
    graphicsQuality = quality;
    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(Math.min(dpr, getPixelRatioCap(quality, dpr)));

    // Disable PMREM IBL cubemap lookup on low tier (ManorWorld compensates cold hemi/ambient fill)
    scene.environment = quality === 'low' ? null : envMap;
    scene.environmentIntensity = quality === 'medium' ? 0.54 : 0.6;
    world.setQualityProfile?.(quality);
    syncViewportLayout();
    try {
      window.localStorage.setItem('hm_graphics_quality', quality);
    } catch {
      // Ignore
    }
  };
  applyGraphicsQuality(graphicsQuality);

  let phase: GamePhase = 'menu';
  let gameMode: GameMode = 'standard';
  let elapsedSeconds = 0;
  let timesSpotted = 0;
  let noiseAlertLevel = 0;
  let currentTarget: InteractTarget | null = null;
  let wasPointerLocked = false;
  let menuSwayTime = 0;
  let glassHazardCooldown = 0;

  // Active Wind-Up Alarm Clock Decoy (3s fuse -> 8s loud ringing pulsing 30m lures!)
  interface ActiveAlarmDecoy {
    mesh: THREE.Group;
    position: Vec3Like;
    floor: FloorNumber;
    fuseRemaining: number;
    ringRemaining: number;
    pulseAccum: number;
    emitSoundOnRing: boolean;
  }
  const MAX_ACTIVE_ALARMS = 3;
  const disposeObject3D = (root: THREE.Object3D): void => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          for (const m of obj.material) m.dispose();
        } else {
          obj.material.dispose();
        }
      }
    });
  };
  const activeAlarms: ActiveAlarmDecoy[] = [];
  const clearActiveAlarms = (): void => {
    for (const a of activeAlarms) {
      scene.remove(a.mesh);
      disposeObject3D(a.mesh);
    }
    activeAlarms.length = 0;
  };
  const spawnAlarmDecoy = (pos: Vec3Like, floor: FloorNumber, emitSoundOnRing = true): void => {
    if (activeAlarms.length >= MAX_ACTIVE_ALARMS) {
      const oldest = activeAlarms.shift();
      if (oldest) {
        scene.remove(oldest.mesh);
        disposeObject3D(oldest.mesh);
      }
    }
    const mesh = createProceduralItemMesh('alarm_clock');
    mesh.position.set(pos.x, pos.y + 0.02, pos.z);
    scene.add(mesh);
    activeAlarms.push({
      mesh,
      position: { ...pos },
      floor,
      fuseRemaining: 3.0,
      ringRemaining: 8.0,
      pulseAccum: 0,
      emitSoundOnRing,
    });
  };

  // Determine initial transport channel (?channel=p2p or ?p2p=<token> enters Channel B directly)
  const initialSearchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialChannel: TransportChannel =
    initialSearchParams?.get('channel') === 'p2p' ||
    Boolean(initialSearchParams?.get('p2p') && isP2POfferToken(initialSearchParams.get('p2p')!))
      ? 'p2p'
      : 'ws';

  // Multiplayer & 1v1 Versus session state
  let localPlayerName = '探索者';
  let roomState: CoopRoomState = {
    channel: initialChannel,
    status: 'disconnected',
    peerId: null,
    roomCode: null,
    role: null,
    members: [],
    voiceAttractsStalker: true,
    matchMode: 'coop',
    stalkerSeat: 'host',
    inMatch: false,
    pingMs: null,
    errorMessage: null,
    p2pStep: 'idle',
    p2pSignalToken: null,
    wsDirectState: 'idle',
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
  const localOwnedUids = new Set<string>();
  const lastLocalToggleAt = new Map<string, number>();

  // 1v1 Asymmetric Versus & Stage 3 Weapon/Ending state
  let survivorHp: number = VERSUS_CONFIG.survivorMaxHp;
  let versusResult: 'survivor_escaped' | 'stalker_killed' | null = null;
  let escapeEnding: EscapeEnding = 'main_exit';
  let versusHeadstartRemaining = 0;
  let stalkerAttackCooldown = 0;
  let stalkerHitRecoveryTimer = 0;
  let stalkerSenseCooldown = 0;
  let stalkerSenseActiveTimer = 0;
  let stalkerSenseActiveText: string | null = null;
  let stalkerHideCheckCooldown = 0;
  let stalkerLastNoiseText: string | null = null;
  let stalkerLastNoiseTimer = 0;
  let survivorHitBoostTimer = 0;
  let weaponCooldown = 0;
  let localStunnedRemaining = 0;
  let localStunSlowRemaining = 0;
  let localStunImmunityRemaining = 0;
  let remoteStalkerPose: {
    position: Vec3Like;
    meshYaw: number;
    floor: FloorNumber;
    speed: number;
    attackProgress: number;
  } | null = null;

  const tempCamDir = new THREE.Vector3();

  const {
    isMultiplayerMatch,
    isCoopMatch,
    isVersusMatch,
    isCoopHost,
    isCoopGuest,
    isMultiplayerHost,
    isMultiplayerGuest,
    getLocalVersusRole,
    isLocalVersusStalker,
    isLocalVersusSurvivor,
    getRemoteMember,
  } = createMatchQueries({
    getGameMode: () => gameMode,
    getRoomState: () => roomState,
  });

  const emitSound = (event: SoundEvent): void => {
    if (gameMode === 'standard' || isCoopHost()) {
      stalker.onSoundEvent(event);
    } else if (isCoopGuest() || isLocalVersusSurvivor()) {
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

  const player = new PlayerController({
    scene,
    domElement: canvas,
    sensitivity: initialSensitivity,
    callbacks: {
      onFootstep: (sprinting) => {
        if (isLocalVersusStalker()) {
          const snap = player.getSnapshot();
          audio.playStalkerFootstep(snap.position, snap.floor, snap.position, snap.floor);
        } else {
          audio.playPlayerFootstep(sprinting);
        }
      },
      onEmitSound: (event) => {
        if (!isLocalVersusStalker()) {
          emitSound(event);
        }
      },
      onPointerLockChange: (locked) => {
        if (wasPointerLocked && !locked && phase === 'playing') {
          phase = 'paused';
        }
        wasPointerLocked = locked;
      },
    },
  });
  const stalkerViewModel = new StalkerViewModel(player.camera);
  const weaponViewModel = new WeaponViewModel(player.camera);

  // 3D Spatial Voice Chat Engine (shares unlocked AudioContext from HorrorAudio)
  const voice = new SpatialVoiceChat({
    sendSignal: (signal: RtcSignalPayload) => {
      transport.sendRtcSignal(signal);
    },
    getAudioContext: () => audio.getAudioContext(),
    onShoutDetected: (level: number) => {
      if ((!isCoopMatch() && !isLocalVersusSurvivor()) || phase !== 'playing') return;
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
      if (isCoopGuest() || isLocalVersusSurvivor()) {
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
    onUseChute: (_entryPos: Vec3Like, landingPos: Vec3Like) => {
      if (localDowned) {
        hud.showToast('倒地状态无法钻入滑道', 'warn');
        return false;
      }
      return player.startChuteSlide(landingPos);
    },
    onEnterCrawl: () => {
      player.setCrouch(true);
    },
    onToast: (message, tone) => {
      hud.showToast(message, mapTone(tone));
    },
    onEscaped: (ending: EscapeEnding) => {
      escapeEnding = ending;
      if (isLocalVersusSurvivor()) {
        versusResult = 'survivor_escaped';
      }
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
    localOwnedUids.clear();
    lastLocalToggleAt.clear();

    // Reset 1v1 Versus & Stage 3 Weapon/Ending state
    survivorHp = VERSUS_CONFIG.survivorMaxHp;
    versusResult = null;
    escapeEnding = 'main_exit';
    versusHeadstartRemaining = 0;
    stalkerAttackCooldown = 0;
    stalkerHitRecoveryTimer = 0;
    stalkerSenseCooldown = 0;
    stalkerSenseActiveTimer = 0;
    stalkerSenseActiveText = null;
    stalkerHideCheckCooldown = 0;
    stalkerLastNoiseText = null;
    stalkerLastNoiseTimer = 0;
    survivorHitBoostTimer = 0;
    weaponCooldown = 0;
    localStunnedRemaining = 0;
    localStunSlowRemaining = 0;
    localStunImmunityRemaining = 0;
    remoteStalkerPose = null;
    soundBeacons.clear();
    clearActiveAlarms();
    glassHazardCooldown = 0;
    weaponViewModel.setWeapon(null, 0);

    puzzle.reset(world, inventory, rng, gameMode === 'coop');
    player.reset();
    stalker.reset(world, rng);
    const stalkerStartPos = stalker.getSnapshot().position;

    if (gameMode === 'coop') {
      player.setRoleProfile('survivor');
      stalkerViewModel.setVisible(false);
      stalker.mesh.visible = true;
      teammate.setNameplateVisible(true);

      const isHost = roomState.role === 'host';
      const mySpawn: Vec3Like = isHost ? { x: -0.75, y: 0, z: 9.6 } : { x: 0.75, y: 0, z: 9.6 };
      const otherSpawn: Vec3Like = isHost ? { x: 0.75, y: 0, z: 9.6 } : { x: -0.75, y: 0, z: 9.6 };
      player.setPositionForTest(mySpawn);
      player.setYawPitch(Math.PI, 0);

      const remote = getRemoteMember();
      if (remote) {
        teammate.setActive(true, remote.peerId, remote.name);
        teammate.setSpawnPosition(otherSpawn, Math.PI);
      } else {
        teammate.setActive(false);
      }
    } else if (gameMode === 'versus') {
      const myVersusRole = getLocalVersusRole() ?? 'survivor';
      const remote = getRemoteMember();
      versusHeadstartRemaining = VERSUS_CONFIG.headstartSeconds;
      stalkerSenseCooldown = 0;
      lastVersusHitAt = 0;
      lastRemoteStunAt = 0;

      if (myVersusRole === 'stalker') {
        player.setRoleProfile('stalker');
        player.setPositionForTest(stalkerStartPos);
        player.setYawPitch(0, 0);
        player.setMovementLocked(true);
        stalkerViewModel.setVisible(true);
        stalker.mesh.visible = false;
        teammate.setNameplateVisible(false);
        if (remote) {
          teammate.setActive(true, remote.peerId, remote.name);
          teammate.setSpawnPosition(PLAYER_CONFIG.spawnPosition, PLAYER_CONFIG.spawnYaw);
        } else {
          teammate.setActive(false);
        }
      } else {
        player.setRoleProfile('survivor');
        player.setPositionForTest(PLAYER_CONFIG.spawnPosition);
        player.setYawPitch(PLAYER_CONFIG.spawnYaw, PLAYER_CONFIG.spawnPitch);
        player.setMovementLocked(false);
        stalkerViewModel.setVisible(false);
        teammate.setActive(false);
        stalker.mesh.visible = true;
        stalker.setPositionForTest(stalkerStartPos, 0);
        remoteStalkerPose = {
          position: { ...stalkerStartPos },
          meshYaw: 0,
          floor: stalker.getSnapshot().floor,
          speed: 0,
          attackProgress: 0,
        };
      }
    } else {
      player.setRoleProfile('survivor');
      stalkerViewModel.setVisible(false);
      stalker.mesh.visible = gameMode !== 'free';
      teammate.setNameplateVisible(true);
      teammate.setActive(false);
    }
  };

  const startGame = (seed?: number, mode?: GameMode): void => {
    const resolvedMode = mode ?? gameMode;
    audio.unlock();
    voice.unlockPlayback();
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
    } else if (resolvedMode === 'versus') {
      const myRole = getLocalVersusRole();
      if (myRole === 'stalker') {
        hud.showToast(
          '1v1 猎杀对抗：你是【追猎者】！5 秒后开始猎杀，左键/空格挥刀，[E] 搜查衣柜床底，[R] 猎手直觉',
          'danger',
        );
      } else {
        hud.showToast(
          '1v1 猎杀对抗：你是【逃生者】！破解大门三道封锁逃离真人追猎者（蹲行可静音，丢弃物品可诱敌）',
          'success',
        );
      }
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
    voice.unlockPlayback();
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

  const returnToMenu = (): void => {
    if (roomState.status === 'in_room' || roomState.status === 'connecting') {
      voice.endPeerSession();
      transport.leaveRoom();
      teammate.setActive(false);
    }
    localDowned = false;
    remoteDowned = false;
    player.setDowned(false);
    player.setRoleProfile('survivor');
    player.setMovementLocked(false);
    player.setSpeedMultiplier(1.0);
    player.setVirtualMove(0, 0);
    player.setVirtualSprint(false);
    player.exitPointerLock();
    stalkerViewModel.setVisible(false);
    soundBeacons.clear();
    currentTarget = null;
    puzzle.clearHighlight(inventory);

    phase = 'menu';
    const nextMenuMode: GameMode =
      gameMode === 'free' ? 'free' : 'standard';
    resetRun(undefined, nextMenuMode);
    applyMenuShowcasePose(menuSwayTime);
    hud.setCoopModalOpen(false);
  };

  let lastVersusHitAt = 0;
  let lastRemoteStunAt = 0;

  // Remote game event handler for 2P Co-op & 1v1 Versus
  const handleStalkerNoiseAlert = (
    position: Vec3Like,
    floor: FloorNumber,
    radius: number,
    soundType: SoundEvent['type'],
  ): void => {
    if (!isLocalVersusStalker() || phase !== 'playing') return;
    const mySnap = player.getSnapshot();
    const effectiveDist =
      dist2D(mySnap.position, position) + Math.abs(mySnap.floor - floor) * 4.0;
    const alwaysLoud =
      soundType === 'pry_crate' ||
      soundType === 'breaker_switch' ||
      soundType === 'cut_chain' ||
      soundType === 'unlock_door' ||
      soundType === 'item_drop' ||
      soundType === 'voice_shout' ||
      soundType === 'shotgun_blast' ||
      soundType === 'steam_valve' ||
      soundType === 'break_board' ||
      soundType === 'chute_drop' ||
      soundType === 'glass_crunch' ||
      soundType === 'alarm_ring' ||
      soundType === 'well_winch' ||
      soundType === 'safe_open' ||
      soundType === 'plank_place';

    if (!alwaysLoud && effectiveDist > radius * 1.2) {
      return;
    }

    const intensity = clamp(radius / 18, 0.55, 1.35);
    soundBeacons.spawn(position, intensity, alwaysLoud ? 5.2 : 3.6);
    const room = getRoomLabel(floor, position.x, position.z);
    const desc = describeSoundForStalker(soundType);
    stalkerLastNoiseText = `${room} · ${desc}`;
    stalkerLastNoiseTimer = 5.0;

    if (alwaysLoud) {
      audio.playQuickPing(true);
      hud.showToast(`声源感知：${room} 传来${desc}！`, 'warn');
    }
  };

  const handleRemoteGameEvent = (_fromPeerId: string, ev: GameEventPayload): void => {
    if (!isMultiplayerMatch()) return;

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
        // Host arbitrates simultaneous RTT item pickup conflicts so 1 item never duplicates into 2
        if (isMultiplayerHost() && localOwnedUids.has(ev.uid)) {
          transport.sendGameEvent({
            kind: 'item_pickup_denied',
            uid: ev.uid,
            itemId: ev.itemId,
          });
          return;
        }
        inventory.markPickedUpByRemote(ev.uid);
        remoteHeldItems.set(ev.uid, ev.itemId);
        if (isCoopMatch()) {
          const meta = ITEM_METADATA[ev.itemId];
          hud.showToast(`${ev.actorName} 拾取了【${meta.name}】`, 'info');
        }
        return;
      }

      case 'item_pickup_denied': {
        if (localOwnedUids.has(ev.uid)) {
          localOwnedUids.delete(ev.uid);
          inventory.revokeLocalItem(ev.itemId, ev.uid);
          remoteHeldItems.set(ev.uid, ev.itemId);
          const meta = ITEM_METADATA[ev.itemId];
          hud.showToast(`房主抢先拾取了【${meta.name}】`, 'warn');
        }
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
        } else if (isLocalVersusStalker()) {
          handleStalkerNoiseAlert(ev.position, ev.floor, 17.0, 'item_drop');
        }
        if (isCoopMatch()) {
          const meta = ITEM_METADATA[ev.itemId];
          hud.showToast(`队友丢下了【${meta.name}】`, 'info');
        }
        return;
      }

      case 'crate_open': {
        puzzle.applyRemoteCrateOpened(world, inventory);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'crowbar') remoteHeldItems.delete(uid);
        }
        audio.playPryCrate();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者撬开了 2F 书房木箱！大门钥匙已暴露！'
            : `${ev.actorName} 撬开了 2F 书房木箱！大门钥匙已现身！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'breaker_fuse': {
        puzzle.applyRemoteBreakerState(world, true, puzzle.getLocks().shutterOpen);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'fuse') remoteHeldItems.delete(uid);
        }
        audio.playBreakerSwitch(false);
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者在 3F 配电箱装入了保险丝！'
            : `${ev.actorName} 在 3F 配电箱装入了保险丝！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'breaker_power': {
        puzzle.applyRemoteBreakerState(world, true, true);
        audio.playBreakerSwitch(true);
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者拉下 3F 配电闸，1F 防盗铁闸已升起！'
            : `${ev.actorName} 拉下了配电闸！1F 防盗铁闸已升起！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'exit_chain': {
        puzzle.applyRemoteExitLocks(world, { chainCut: true });
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'bolt_cutters') remoteHeldItems.delete(uid);
        }
        audio.playCutChain();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者剪断了 1F 大门铁链！快去大门拦截！'
            : `${ev.actorName} 剪断了 1F 大门铁链挂锁！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'exit_unlock': {
        puzzle.applyRemoteExitLocks(world, { mainUnlocked: true });
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'exit_key') remoteHeldItems.delete(uid);
        }
        audio.playUnlockDoor();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者解开了 1F 主门锁芯！'
            : `${ev.actorName} 解开了 1F 主门锁芯！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'exit_escape': {
        const ending: EscapeEnding = ev.ending ?? 'main_exit';
        escapeEnding = ending;
        if (ending === 'sewer_exit') {
          puzzle.applyRemoteSewerExit(world, true, true);
        } else if (ending === 'courtyard_exit') {
          puzzle.applyRemoteCourtyardExit(
            world,
            { barBroken: true, winchRaised: true, gateUnlocked: true },
            true,
          );
        } else {
          puzzle.applyRemoteExitLocks(
            world,
            { shutterOpen: true, chainCut: true, mainUnlocked: true, coopBoltReleased: true },
            true,
          );
        }
        audio.playDoorCreak(1.0);
        if (isLocalVersusStalker()) {
          versusResult = 'survivor_escaped';
          phase = 'dead';
          currentTarget = null;
          player.exitPointerLock();
          audio.playSpottedSting();
          hud.showToast(
            ending === 'sewer_exit'
              ? '猎物从 B1 地下暗渠逃脱了！猎杀失败！'
              : ending === 'courtyard_exit'
                ? '猎物推开后院大铁门逃脱了！猎杀失败！'
                : '猎物推开大门逃脱了！猎杀失败！',
            'danger',
          );
          return;
        }
        audio.playEscapeChime();
        hud.showToast(
          ending === 'sewer_exit'
            ? `${ev.actorName} 破开了 B1 地下暗渠出口！你们从下水道成功逃生！`
            : ending === 'courtyard_exit'
              ? `${ev.actorName} 推开了北侧后院大铁门！你们一起逃入了冷雾夜色！`
              : `${ev.actorName} 推开了大门！你们一起逃出了空宅！`,
          'success',
        );
        phase = 'escaped';
        currentTarget = null;
        puzzle.clearHighlight(inventory);
        player.exitPointerLock();
        return;
      }

      case 'bookcase_set': {
        world.setBookcaseOpen(ev.open);
        audio.playBookcaseSlide?.();
        if (isCoopMatch()) {
          hud.showToast(
            ev.open ? `${ev.actorName} 开启了 2F 书房旋转暗室！` : `${ev.actorName} 合上了旋转书柜`,
            'info',
          );
        }
        return;
      }

      case 'secret_door_set': {
        world.setSecretDoorOpen(ev.doorId, ev.open);
        audio.playBookcaseSlide?.();
        const sd = world.secretDoors.find((d) => d.id === ev.doorId);
        if (sd && isCoopMatch()) {
          hud.showToast(`${ev.actorName} ${ev.open ? '开启了' : '合上了'}${sd.name}`, 'info');
        }
        return;
      }

      case 'boarded_break': {
        world.setBoardedBroken(ev.shortcutId, true);
        audio.playBoardBreak?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者破开了一处封死木板捷径！'
            : `${ev.actorName} ${ev.viaWeapon ? '用猎枪轰碎了' : '破开了'}封死木板捷径！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'chute_use': {
        const rig = (ev.chuteId ? world.chuteRigs.find((c) => c.id === ev.chuteId) : null) ?? world.chuteRig;
        world.triggerChuteHatch(rig.id);
        audio.playChuteSlide?.();
        if (isLocalVersusStalker()) {
          handleStalkerNoiseAlert(rig.landingPos, rig.toFloor, NOISE_RADII.chuteDrop, 'chute_drop');
        } else if (isCoopMatch()) {
          hud.showToast(`${ev.actorName} 顺着${rig.name}速降撤离了！`, 'info');
        }
        return;
      }

      case 'well_raise': {
        puzzle.applyRemoteWellRaised(world, inventory);
        audio.playWellWinch?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者摇起了后院石砌古井水桶！'
            : `${ev.actorName} 用手摇曲柄摇起了后院古井水桶！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'safe_open': {
        puzzle.applyRemoteSafeOpened(world, inventory);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'safe_key') remoteHeldItems.delete(uid);
        }
        audio.playSafeOpen?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者打开了 B1 铸铁保险箱！'
            : `${ev.actorName} 打开了 B1 重型铸铁保险箱！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'plank_bridge_place': {
        puzzle.applyRemotePlankBridgePlaced(world);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'wooden_plank') remoteHeldItems.delete(uid);
        }
        audio.playPlankPlace?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者在 3F 断层深坑架起了木板桥！'
            : `${ev.actorName} 在 3F 断桥深坑铺上了搭桥木板！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'display_case_break': {
        puzzle.applyRemoteDisplayCaseBroken(world, inventory);
        audio.playGlassCrunch?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：2F 藏品室传来玻璃展柜碎裂声！'
            : `${ev.actorName} ${ev.viaWeapon ? '用猎枪击碎了' : '砸碎了'} 2F 玻璃展柜！`,
          isLocalVersusStalker() ? 'warn' : 'success',
        );
        return;
      }

      case 'courtyard_progress': {
        puzzle.applyRemoteCourtyardExit(world, ev.state, false);
        if (ev.state.gateUnlocked) {
          for (const [uid, id] of remoteHeldItems.entries()) {
            if (id === 'courtyard_key') remoteHeldItems.delete(uid);
          }
        }
        audio.playUnlockDoor();
        hud.showToast(
          isLocalVersusStalker()
            ? '紧急警报：逃生者正在破解北侧后院大铁门！'
            : `${ev.actorName} 推进了北侧后院大铁门解锁进度！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'alarm_deploy': {
        if (
          !ev.position ||
          !Number.isFinite(ev.position.x) ||
          !Number.isFinite(ev.position.y) ||
          !Number.isFinite(ev.position.z)
        ) {
          return;
        }
        // Only Co-op Host emits authoritative AI sound on remote alarm rings; Guest/Versus Stalker only play local audio
        spawnAlarmDecoy(ev.position, ev.floor, isCoopHost());
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'alarm_clock') remoteHeldItems.delete(uid);
        }
        if (isCoopMatch()) {
          hud.showToast(`${ev.actorName} 投放了发条闹钟诱饵！3 秒后响铃引怪！`, 'info');
        }
        return;
      }

      case 'steam_valve_shut': {
        puzzle.applyRemoteSteamValve(world, true);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'valve_wheel') remoteHeldItems.delete(uid);
        }
        audio.playSteamValveShut?.();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者关闭了 B1 锅炉房高压蒸汽！暗渠通道已畅通！'
            : `${ev.actorName} 关闭了 B1 高压蒸汽总阀！（暗渠畅通 · 地下总栓已释放）`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'sewer_gate_unlock': {
        puzzle.applyRemoteSewerGate(world, true);
        for (const [uid, id] of remoteHeldItems.entries()) {
          if (id === 'cellar_key') remoteHeldItems.delete(uid);
        }
        audio.playUnlockDoor();
        hud.showToast(
          isLocalVersusStalker()
            ? '警报：逃生者打开了 B1 排水暗渠铁栅栏！快去地下室拦截！'
            : `${ev.actorName} 打开了 B1 暗渠铁栅栏门！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'sewer_grate_break': {
        puzzle.applyRemoteSewerExit(world, true, false);
        audio.playCutChain();
        hud.showToast(
          isLocalVersusStalker()
            ? '紧急警报：逃生者破开了 B1 地下暗渠出口铁网！'
            : `${ev.actorName} 破开了 B1 排水出口铁网！随时可钻出逃生！`,
          isLocalVersusStalker() ? 'danger' : 'success',
        );
        return;
      }

      case 'weapon_fire': {
        if (ev.weapon === 'shotgun') {
          audio.playShotgunBlast?.();
          if (isLocalVersusStalker()) {
            handleStalkerNoiseAlert(ev.position, ev.floor, NOISE_RADII.shotgunBlast, 'shotgun_blast');
          }
        } else {
          audio.playCrossbowFire?.();
        }
        return;
      }

      case 'weapon_stun_stalker': {
        const cfg = WEAPON_CONFIG[ev.weapon];
        if (!cfg) return;
        const now = performance.now();
        if (now - lastRemoteStunAt < 800) return;
        if (isCoopHost()) {
          lastRemoteStunAt = now;
          const aiDur =
            ev.weapon === 'crossbow' && ev.headshot
              ? WEAPON_CONFIG.crossbow.aiHeadshotStunSec
              : cfg.aiStunSec;
          stalker.applyStun(
            aiDur,
            world,
            ev.knockbackDir,
            ev.weapon === 'shotgun' ? WEAPON_CONFIG.shotgun.knockbackDist : 0,
          );
          audio.playStalkerStunned?.();
          hud.showToast(
            ev.weapon === 'shotgun'
              ? `队友的猎枪将追猎者轰倒昏厥 ${aiDur} 秒！`
              : `队友的麻醉箭命中追猎者，昏厥 ${aiDur} 秒！`,
            'success',
          );
        } else if (isLocalVersusStalker()) {
          if (versusHeadstartRemaining > 0.1) return;
          if (localStunImmunityRemaining > 0) {
            hud.showToast('韧性保护生效，抵挡了控制效果！', 'info');
            return;
          }
          // Strictly require active opponent within valid weapon range (never bypass when inactive)
          if (!teammate.isActive()) return;
          const d = dist3D(player.getSnapshot().position, teammate.getPosition());
          if (d > cfg.range + 4.0) return;
          lastRemoteStunAt = now;
          localStunnedRemaining = cfg.versusStunSec;
          localStunSlowRemaining = cfg.versusSlowSec;
          localStunImmunityRemaining = cfg.versusImmunitySec;
          player.setMovementLocked(true);
          player.addCameraRecoil(0.14, 0.85);
          audio.playStalkerStunned?.();
          hud.showToast(
            ev.weapon === 'shotgun'
              ? `遭逃生者双管猎枪轰中！眩晕 ${cfg.versusStunSec} 秒！`
              : `被逃生者麻醉手弩命中！麻痹眩晕 ${cfg.versusStunSec} 秒！`,
            'danger',
          );
        }
        return;
      }

      case 'sound_event': {
        if (isCoopHost()) {
          stalker.onSoundEvent({
            ...ev.event,
            timestamp: performance.now() / 1000,
          });
        } else if (isLocalVersusStalker()) {
          handleStalkerNoiseAlert(
            ev.event.position,
            ev.event.floor,
            ev.event.radius,
            ev.event.type,
          );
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
        } else if (isLocalVersusStalker() && roomState.voiceAttractsStalker) {
          handleStalkerNoiseAlert(ev.position, ev.floor, ev.radius, 'voice_shout');
        }
        return;
      }

      case 'versus_slash': {
        if (isLocalVersusSurvivor()) {
          const d = dist3D(player.getSnapshot().position, ev.position);
          if (d < 10) {
            audio.playCleaverSwing();
          }
        }
        return;
      }

      case 'versus_hit': {
        if (isLocalVersusSurvivor() && survivorHp > 0 && phase === 'playing') {
          if (versusHeadstartRemaining > 0.1) return;
          const now = performance.now();
          if (now - lastVersusHitAt < VERSUS_CONFIG.stalkerAttackCooldown * 750) return;
          if (
            remoteStalkerPose &&
            dist3D(player.getSnapshot().position, remoteStalkerPose.position) >
              VERSUS_CONFIG.stalkerAttackRange + 4.5
          ) {
            return;
          }
          lastVersusHitAt = now;
          // Validate & clamp incoming HP so tampered payloads cannot insta-kill or set negative HP
          const expectedMin = Math.max(0, survivorHp - 1);
          const rawHp = Number.isFinite(ev.remainingHp) ? Math.floor(ev.remainingHp) : expectedMin;
          survivorHp = clamp(rawHp, expectedMin, VERSUS_CONFIG.survivorMaxHp);
          survivorHitBoostTimer = VERSUS_CONFIG.survivorHitBoostSec;
          timesSpotted += 1;
          audio.playStalkerHit();
          hud.triggerJumpScare();
          hud.showToast(
            `你被追猎者砍伤了（剩余生命 ${survivorHp}/${VERSUS_CONFIG.survivorMaxHp}）！趁肾上腺素加速立刻逃离！`,
            'danger',
          );
        }
        return;
      }

      case 'versus_hide_check': {
        if (isLocalVersusSurvivor()) {
          audio.playWardrobeToggle();
          if (!ev.caught) {
            hud.showToast(`追猎者刚搜查了 ${ev.spotName}！保持安静！`, 'warn');
          }
        }
        return;
      }

      case 'versus_killed': {
        if (isLocalVersusSurvivor() && phase === 'playing') {
          if (versusHeadstartRemaining > 0.1) return;
          const snap = player.getSnapshot();
          const now = performance.now();
          if (ev.reason === 'caught_hiding') {
            if (!snap.hidingSpotId) return;
            if (remoteStalkerPose && dist3D(snap.position, remoteStalkerPose.position) > 6.5) {
              return;
            }
          } else {
            // Slashed lethal blow requires prior injury (survivorHp <= 1), cooldown, and plausible proximity
            if (survivorHp > 1) return;
            if (now - lastVersusHitAt < VERSUS_CONFIG.stalkerAttackCooldown * 750) return;
            if (
              remoteStalkerPose &&
              dist3D(snap.position, remoteStalkerPose.position) >
                VERSUS_CONFIG.stalkerAttackRange + 4.5
            ) {
              return;
            }
          }
          survivorHp = 0;
          versusResult = 'stalker_killed';
          if (snap.hidingSpotId) {
            player.forcePullOutOfHide(ev.stalkerFacePos);
          }
          phase = 'dead';
          currentTarget = null;
          puzzle.clearHighlight(inventory);
          player.exitPointerLock();
          audio.playJumpScareSlash();
          hud.triggerJumpScare();
          hud.showToast(
            ev.reason === 'caught_hiding'
              ? '藏身处被识破！追猎者将你拽出并终结了逃亡！'
              : '你被追猎者的屠刀终结了！',
            'danger',
          );
        }
        return;
      }

      case 'versus_sense_pulse': {
        if (isLocalVersusSurvivor()) {
          audio.playSensePulse();
          hud.showToast(
            `一股寒意袭来…追猎者（${formatFloorLabel(ev.stalkerFloor)}）释放了猎手直觉！`,
            'warn',
          );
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
        hud.showToast(`${ev.actorName} ${tag}：${formatFloorLabel(ev.floor)} ${ev.roomName}`, 'warn');
        return;
      }

      case 'stalker_footstep':
        return;
    }
  };

  // Dual-Channel Multiplayer Transport: Option A (Room Server) + Option B (Serverless P2P) + Auto-Fallback
  const transport = new CoopTransportSwitch(
    {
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
      onAutoFallback: (reason) => {
        hud.showToast(reason, 'warn');
      },
      onPeerJoined: (member) => {
        audio.unlock();
        audio.playQuickPing(false);
        const startLabel =
          roomState.matchMode === 'versus' ? '开始 1v1 对抗' : '开始双人逃生';
        hud.showToast(`好友【${member.name}】加入了房间！可点击“${startLabel}”`, 'success');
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
        } else if (isVersusMatch()) {
          hud.showToast('对手已断开连接，对局已中止并返回大厅', 'warn');
          phase = 'menu';
          player.setRoleProfile('survivor');
          player.setMovementLocked(false);
          stalkerViewModel.setVisible(false);
          player.exitPointerLock();
          hud.setCoopModalOpen(true);
        } else if (isCoopMatch()) {
          hud.showToast('队友已离开房间', 'warn');
        }

        teammate.setActive(false);
        remoteDowned = false;

        if (promotedToHost) {
          hud.showToast('原房主已离开，你已成为新房主并返回等待房间', 'warn');
          if (phase !== 'menu') {
            phase = 'menu';
            player.setRoleProfile('survivor');
            player.setMovementLocked(false);
            stalkerViewModel.setVisible(false);
            player.exitPointerLock();
            hud.setCoopModalOpen(true);
          }
        }
      },
      onMatchStart: (seed, options: RoomOptions) => {
        voice.setVoiceAttractsStalker(options.voiceAttractsStalker);
        hud.setCoopModalOpen(false);
        const nextMode: GameMode = options.matchMode === 'versus' ? 'versus' : 'coop';
        startGame(seed, nextMode);
      },
      onReturnedToLobby: () => {
        phase = 'menu';
        player.setRoleProfile('survivor');
        player.setMovementLocked(false);
        player.setSpeedMultiplier(1.0);
        stalkerViewModel.setVisible(false);
        soundBeacons.clear();
        player.exitPointerLock();
        teammate.setActive(false);
        hud.setCoopModalOpen(true);
        hud.showToast('已返回联机等待房间', 'info');
      },
      onPlayerPose: (fromPeerId, pose: PlayerPosePayload) => {
        if (!isMultiplayerMatch()) return;

        if (isLocalVersusSurvivor() && pose.versusRole === 'stalker') {
          remoteStalkerPose = {
            position: { ...pose.position },
            meshYaw: cameraYawToStalkerMeshYaw(pose.yaw),
            floor: pose.floor,
            speed: pose.moveSpeed ?? (pose.isMoving ? (pose.isSprinting ? 4.6 : 3.5) : 0),
            attackProgress: pose.attackProgress ?? 0,
          };
          return;
        }

        if (!teammate.isActive()) {
          const remote = getRemoteMember();
          teammate.setActive(true, remote?.peerId ?? fromPeerId, remote?.name ?? '队友');
          teammate.setNameplateVisible(!isLocalVersusStalker());
        }
        teammate.applyNetworkPose(pose);
      },
      onWorldTick: (_fromPeerId, tick: HostWorldTickPayload) => {
        if (!isMultiplayerGuest()) return;
        elapsedSeconds = tick.elapsedSeconds;

        reconcileGuestWorldTick(tick, world, puzzle, inventory, lastLocalToggleAt, performance.now());

        if (isVersusMatch()) {
          return;
        }

        latestHostTick = tick;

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
    },
    initialChannel,
  );

  const tryStalkerAttack = (): { hit: boolean; killed: boolean } => {
    if (phase !== 'playing' || !isLocalVersusStalker()) {
      return { hit: false, killed: false };
    }
    if (versusHeadstartRemaining > 0) {
      hud.showToast(`猎杀倒计时中（还剩 ${Math.ceil(versusHeadstartRemaining)} 秒）`, 'info');
      return { hit: false, killed: false };
    }
    if (localStunnedRemaining > 0) {
      return { hit: false, killed: false };
    }
    if (stalkerAttackCooldown > 0) {
      return { hit: false, killed: false };
    }

    stalkerAttackCooldown = VERSUS_CONFIG.stalkerAttackCooldown;
    stalkerViewModel.triggerSwing();
    audio.playCleaverSwing();

    const snap = player.getSnapshot();
    transport.sendGameEvent({
      kind: 'versus_slash',
      position: { ...snap.position },
      floor: snap.floor,
    });

    if (!teammate.isActive()) {
      return { hit: false, killed: false };
    }

    const survivorSnap = teammate.getPlayerSnapshot();
    const landed = evaluateStalkerSlashHit(
      snap.position,
      snap.eyePosition,
      snap.yaw,
      survivorSnap.position,
      survivorSnap.eyePosition,
      survivorSnap.hidingType,
      world.colliders,
    );

    if (!landed) {
      return { hit: false, killed: false };
    }

    survivorHp = Math.max(0, survivorHp - 1);
    timesSpotted += 1;
    audio.playStalkerHit();
    const facePos = snap.eyePosition;

    if (survivorHp <= 0) {
      versusResult = 'stalker_killed';
      phase = 'escaped';
      currentTarget = null;
      player.exitPointerLock();
      audio.playEscapeChime();
      transport.sendGameEvent({
        kind: 'versus_killed',
        reason: 'slashed',
        stalkerFacePos: facePos,
      });
      hud.showToast('猎杀成功！逃生者倒在了你的屠刀之下！', 'success');
      return { hit: true, killed: true };
    }

    stalkerHitRecoveryTimer = VERSUS_CONFIG.stalkerHitRecoverySec;
    teammate.setInjured(true);
    transport.sendGameEvent({
      kind: 'versus_hit',
      remainingHp: survivorHp,
      stalkerFacePos: facePos,
    });
    hud.showToast(
      `重创逃生者（剩余生命 ${survivorHp}/${VERSUS_CONFIG.survivorMaxHp}）！再击中一次即可斩杀！`,
      'success',
    );
    return { hit: true, killed: false };
  };

  const tryStalkerSense = (): boolean => {
    if (phase !== 'playing' || !isLocalVersusStalker()) return false;
    if (localStunnedRemaining > 0) {
      hud.showToast('眩晕期间无法使用猎手直觉！', 'warn');
      return false;
    }
    if (versusHeadstartRemaining > 0) {
      hud.showToast(`猎杀倒计时中（还剩 ${Math.ceil(versusHeadstartRemaining)} 秒）`, 'info');
      return false;
    }
    if (stalkerSenseCooldown > 0) {
      hud.showToast(`猎手直觉冷却中（${Math.ceil(stalkerSenseCooldown)} 秒）`, 'info');
      return false;
    }

    stalkerSenseCooldown = VERSUS_CONFIG.stalkerSenseCooldown;
    stalkerSenseActiveTimer = VERSUS_CONFIG.stalkerSenseDuration;
    audio.playSensePulse();

    const mySnap = player.getSnapshot();
    const preyFloor = teammate.isActive() ? teammate.getFloor() : 1;
    const preyPos = teammate.getPosition();
    const preyDist = dist3D(mySnap.position, preyPos);
    stalkerSenseActiveText = `猎手直觉：猎物正在 ${formatFloorLabel(preyFloor)}${preyDist < 10 ? '（附近有微弱心跳！）' : ''}`;

    if (teammate.isActive() && preyDist < 10 && !teammate.getPlayerSnapshot().hidingSpotId) {
      soundBeacons.spawn(preyPos, 0.9, 3.0);
    }

    transport.sendGameEvent({
      kind: 'versus_sense_pulse',
      stalkerFloor: mySnap.floor,
    });
    hud.showToast(stalkerSenseActiveText, 'warn');
    return true;
  };

  const triggerSurvivorWeaponFire = (): { fired: boolean; hitStalker: boolean; brokeBoard?: string } => {
    if (phase !== 'playing' || isLocalVersusStalker() || localDowned) {
      return { fired: false, hitStalker: false };
    }
    const weapon = inventory.getSelectedWeapon();
    if (!weapon) {
      return { fired: false, hitStalker: false };
    }
    const snap = player.getSnapshot();
    if (snap.hidingSpotId !== null) {
      hud.showToast('躲藏期间空间狭小，无法开火！', 'warn');
      return { fired: false, hitStalker: false };
    }
    if (weaponCooldown > 0) {
      return { fired: false, hitStalker: false };
    }
    if (!inventory.consumeWeaponAmmo(weapon)) {
      audio.playDryFire?.();
      hud.showToast(`【${ITEM_METADATA[weapon].name}】弹药已耗尽！`, 'warn');
      return { fired: false, hitStalker: false };
    }

    const cfg = WEAPON_CONFIG[weapon];
    weaponCooldown = cfg.cooldownSec;
    weaponViewModel.triggerFire(weapon);
    player.addCameraRecoil(weapon === 'shotgun' ? 0.085 : 0.032, weapon === 'shotgun' ? 0.65 : 0.22);

    if (weapon === 'shotgun') {
      audio.playShotgunBlast?.();
    } else {
      audio.playCrossbowFire?.();
    }

    player.camera.getWorldDirection(tempCamDir);
    const camDir: Vec3Like = { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z };

    emitSound({
      type: weapon === 'shotgun' ? 'shotgun_blast' : 'crossbow_shot',
      position: { ...snap.position },
      floor: snap.floor,
      radius: cfg.noiseRadius,
      timestamp: performance.now() / 1000,
    });

    if (isMultiplayerMatch()) {
      transport.sendGameEvent({
        kind: 'weapon_fire',
        weapon,
        position: { ...snap.position },
        floor: snap.floor,
      });
    }

    // 1. Shotgun can blast apart boarded wooden shortcuts within 6.5m!
    let brokeBoard: string | undefined;
    if (weapon === 'shotgun') {
      for (const b of world.boardedShortcuts) {
        if (b.broken) continue;
        const dx = b.position.x - snap.eyePosition.x;
        const dy = b.position.y - snap.eyePosition.y;
        const dz = b.position.z - snap.eyePosition.z;
        const d = Math.hypot(dx, dy, dz);
        if (d <= 6.5 && d > 0.2) {
          const dot = (dx * camDir.x + dy * camDir.y + dz * camDir.z) / d;
          if (dot >= 0.84) {
            world.setBoardedBroken(b.id, true);
            audio.playBoardBreak?.();
            brokeBoard = b.id;
            if (isMultiplayerMatch()) {
              transport.sendGameEvent({
                kind: 'boarded_break',
                shortcutId: b.id,
                actorName: localPlayerName,
                viaWeapon: true,
              });
            }
            hud.showToast(`双管猎枪轰碎了${b.name}！永久捷径已打通！`, 'success');
            break;
          }
        }
      }
      // Shotgun can also shatter the 2F Trophy Glass Display Case!
      if (!brokeBoard && !puzzle.isDisplayCaseBroken()) {
        const dc = world.displayCaseRig.position;
        const dx = dc.x - snap.eyePosition.x;
        const dy = dc.y + 1.35 - snap.eyePosition.y;
        const dz = dc.z - snap.eyePosition.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist <= 6.2) {
          const dot = (dx * camDir.x + dy * camDir.y + dz * camDir.z) / Math.max(dist, 0.001);
          if (dot >= 0.84) {
            brokeBoard = 'display_case';
            puzzle.applyRemoteDisplayCaseBroken(world, inventory);
            audio.playGlassCrunch?.();
            if (isMultiplayerMatch()) {
              transport.sendGameEvent({
                kind: 'display_case_break',
                actorName: localPlayerName,
                viaWeapon: true,
              });
            }
            hud.showToast('双管猎枪一枪轰碎了 2F 玻璃展柜！', 'success');
          }
        }
      }
    }

    // 2. Evaluate hit against AI Stalker or 1v1 Human Stalker
    let targetFootPos: Vec3Like | null = null;
    if (gameMode === 'standard' || isCoopMatch()) {
      targetFootPos = stalker.getSnapshot().position;
    } else if (isLocalVersusSurvivor() && remoteStalkerPose) {
      targetFootPos = remoteStalkerPose.position;
    }

    if (targetFootPos) {
      const hit = evaluateWeaponShot(weapon, snap.eyePosition, camDir, targetFootPos, world.colliders);
      if (hit.hitStalker) {
        const aiDuration =
          weapon === 'crossbow'
            ? hit.headshot
              ? WEAPON_CONFIG.crossbow.aiHeadshotStunSec
              : WEAPON_CONFIG.crossbow.aiStunSec
            : WEAPON_CONFIG.shotgun.aiStunSec;
        const versusDuration = cfg.versusStunSec;
        const duration = isLocalVersusSurvivor() ? versusDuration : aiDuration;

        if (gameMode === 'standard' || isCoopHost()) {
          stalker.applyStun(
            aiDuration,
            world,
            camDir,
            weapon === 'shotgun' ? WEAPON_CONFIG.shotgun.knockbackDist : 0,
          );
          audio.playStalkerStunned?.();
        } else if (isCoopGuest() || isLocalVersusSurvivor()) {
          audio.playStalkerStunned?.();
          transport.sendGameEvent({
            kind: 'weapon_stun_stalker',
            weapon,
            durationSec: duration,
            headshot: hit.headshot,
            knockbackDir: camDir,
          });
        }

        const remAmmo = inventory.getWeaponAmmo(weapon);
        const msg =
          weapon === 'shotgun'
            ? `猎枪正中目标！追猎者被轰退昏厥 ${duration} 秒！（剩余弹药 ${remAmmo}）`
            : hit.headshot
              ? `精准爆头！麻醉箭令追猎者昏厥 ${duration} 秒！（剩余箭矢 ${remAmmo}）`
              : `麻醉箭命中！追猎者昏厥 ${duration} 秒！（剩余箭矢 ${remAmmo}）`;
        hud.showToast(msg, 'success');
        return { fired: true, hitStalker: true, brokeBoard };
      }
    }

    const remAmmo = inventory.getWeaponAmmo(weapon);
    if (!brokeBoard) {
      hud.showToast(
        weapon === 'shotgun'
          ? `双管猎枪开火！（巨响 34m · 剩余鹿弹 ${remAmmo}）`
          : `射出麻醉箭！（剩余箭矢 ${remAmmo}）`,
        weapon === 'shotgun' ? 'warn' : 'info',
      );
    }
    return { fired: true, hitStalker: false, brokeBoard };
  };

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
      if ((gameMode === 'coop' || gameMode === 'versus') && roomState.status === 'in_room') {
        if (roomState.role === 'host') {
          transport.returnToLobby();
        } else {
          hud.showToast('等待房主返回等待房间重新开局', 'info');
        }
        return;
      }
      startGame(undefined, gameMode);
    },
    onReturnToMenu: () => returnToMenu(),
    onSwitchMode: (mode) => startGame(undefined, mode),
    onPauseGame: () => pauseGame(),
    onSensitivityChange: (value: number) => {
      player.setSensitivity(value);
      try {
        window.localStorage.setItem('hm_sensitivity', value.toFixed(2));
      } catch {
        // Ignore
      }
    },
    onTouchAutoAccelChange: (enabled: boolean) => {
      touchAutoAccel = enabled;
      try {
        window.localStorage.setItem('hm_touch_auto_accel', enabled ? '1' : '0');
      } catch {
        // Ignore
      }
    },
    onGraphicsQualityChange: (quality: GraphicsQuality) => {
      applyGraphicsQuality(quality);
      const qLabel =
        quality === 'low' ? '流畅（60帧优先）' : quality === 'medium' ? '均衡' : '高清';
      hud.showToast(`画质已切换为：${qLabel}`, 'info');
    },
    onToggleShowFps: () => {
      showFps = !showFps;
      try {
        window.localStorage.setItem('hm_show_fps', showFps ? '1' : '0');
      } catch {
        // Ignore
      }
    },
    onTouchModeChange: (enabled: boolean) => {
      teammate.setTouchMode(enabled);
      syncViewportLayout();
    },
    onToggleMute: () => {
      audio.setMuted(!audio.isMuted());
    },
    onSelectSlot: (index: InventorySlotIndex) => {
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
      // Flashlight removed in Stage 4 cold-pale lighting mode (touch button repurposed for 1v1 Stalker slash)
    },
    onTouchDrop: () => {
      audio.unlock();
      tryDropItem();
    },
    onFireWeapon: () => {
      audio.unlock();
      if (inventory.getSelectedItem() === 'alarm_clock') {
        tryDeployAlarmClock();
      } else {
        triggerSurvivorWeaponFire();
      }
    },
    onSelectTransportChannel: (channel: TransportChannel) => {
      transport.setChannel(channel);
    },
    onCreateCoopRoom: (name, voiceAttractsStalker, matchMode: MultiplayerMatchMode = 'coop') => {
      audio.unlock();
      localPlayerName = name || '探索者';
      void transport
        .createRoom(localPlayerName, {
          voiceAttractsStalker,
          matchMode,
          stalkerSeat: 'host',
        })
        .catch(() => {
          // Error surfaced through transport onError / onAutoFallback
        });
    },
    onJoinCoopRoom: (codeOrToken, name) => {
      audio.unlock();
      localPlayerName = name || '探索者';
      void transport.joinRoom(codeOrToken, localPlayerName).catch(() => {
        // Error surfaced through transport onError / onAutoFallback
      });
    },
    onAcceptP2PAnswer: (answerToken) => {
      audio.unlock();
      void transport.acceptP2PAnswer(answerToken).catch(() => {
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
      player.setRoleProfile('survivor');
      player.setMovementLocked(false);
      player.setSpeedMultiplier(1.0);
      stalkerViewModel.setVisible(false);
      soundBeacons.clear();
      if (phase !== 'menu') {
        phase = 'menu';
        gameMode = 'standard';
        player.exitPointerLock();
        applyMenuShowcasePose(menuSwayTime);
      }
      hud.setCoopModalOpen(false);
      hud.showToast('已退出联机房间', 'info');
    },
    onSetCoopVoiceAttracts: (enabled) => {
      transport.setRoomOptions({ voiceAttractsStalker: enabled });
    },
    onSetRoomMatchMode: (matchMode: MultiplayerMatchMode) => {
      transport.setRoomOptions({ matchMode });
    },
    onSwapVersusRoles: () => {
      const nextSeat = roomState.stalkerSeat === 'host' ? 'guest' : 'host';
      transport.setRoomOptions({ stalkerSeat: nextSeat });
    },
    onStartCoopMatch: () => {
      audio.unlock();
      transport.startMatch();
    },
    onToggleMic: () => {
      audio.unlock();
      voice.unlockPlayback();
      void voice.toggleMic();
    },
    onToggleVoiceMode: () => {
      audio.unlock();
      voice.unlockPlayback();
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
    onStalkerAttack: () => {
      audio.unlock();
      tryStalkerAttack();
    },
    onStalkerSense: () => {
      audio.unlock();
      tryStalkerSense();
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

    // Human Stalker interaction in 1v1 Versus mode: open/close doors & search hide spots (blocked while stunned!)
    if (isLocalVersusStalker()) {
      if (localStunnedRemaining > 0) {
        hud.showToast('眩晕期间无法交互或搜查！', 'warn');
        return { handled: false };
      }
      const stalkerTarget = findStalkerInteractTarget(
        snap,
        world,
        camDir,
        stalkerHideCheckCooldown,
      );
      if (!stalkerTarget) {
        return { handled: false };
      }

      if (stalkerTarget.kind === 'door') {
        const door = world.doors.find((d) => d.id === stalkerTarget.id);
        if (!door) return { handled: false };
        world.setDoorOpen(door.id, !door.isOpen);
        lastLocalToggleAt.set(`door:${door.id}`, performance.now());
        audio.playDoorCreak(1.0);
        transport.sendGameEvent({ kind: 'door_set', doorId: door.id, open: door.isOpen });
        return { handled: true };
      }

      if (stalkerTarget.kind === 'check_hide') {
        if (versusHeadstartRemaining > 0) {
          hud.showToast('猎杀倒计时结束后方可搜查藏身处', 'info');
          return { handled: false };
        }
        if (stalkerHideCheckCooldown > 0) {
          return { handled: false };
        }
        const spot = world.hideSpots.find((h) => h.id === stalkerTarget.id);
        if (!spot) return { handled: false };
        stalkerHideCheckCooldown = VERSUS_CONFIG.stalkerHideCheckCooldown;
        audio.playWardrobeToggle();

        const preySnap = teammate.isActive() ? teammate.getPlayerSnapshot() : null;
        const caught = Boolean(preySnap && preySnap.hidingSpotId === spot.id);
        const facePos = snap.eyePosition;

        transport.sendGameEvent({
          kind: 'versus_hide_check',
          spotId: spot.id,
          spotName: spot.name,
          caught,
          stalkerFacePos: facePos,
        });

        if (caught) {
          survivorHp = 0;
          versusResult = 'stalker_killed';
          phase = 'escaped';
          currentTarget = null;
          player.exitPointerLock();
          audio.playJumpScareSlash();
          audio.playEscapeChime();
          transport.sendGameEvent({
            kind: 'versus_killed',
            reason: 'caught_hiding',
            stalkerFacePos: facePos,
          });
          hud.showToast(`在 ${spot.name} 抓获逃生者！猎杀成功！`, 'success');
        } else {
          hud.showToast(`搜查了 ${spot.name}：里面空无一人`, 'info');
        }
        return { handled: true };
      }
      return { handled: false };
    }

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
    const prevSewer = puzzle.getSewerState();
    const prevSewerOpen = puzzle.isSewerOpened();
    const prevWell = puzzle.isWellRaised();
    const prevSafe = puzzle.isSafeOpened();
    const prevBridge = puzzle.isPlankBridgePlaced();
    const prevCase = puzzle.isDisplayCaseBroken();
    const prevCy = puzzle.getCourtyardState();
    const prevCyOpen = puzzle.isCourtyardOpened();
    const targetItem =
      prevTarget?.kind === 'item' ? inventory.getItemByUid(prevTarget.id) : null;

    const result = puzzle.interact(currentTarget, snap, world, inventory, puzzleCallbacks);

    // Track local uid ownership & recent local toggles for conflict-free reconciliation
    if (result.handled && prevTarget) {
      if (prevTarget.kind === 'door') {
        lastLocalToggleAt.set(`door:${prevTarget.id}`, performance.now());
      } else if (prevTarget.kind === 'drawer') {
        lastLocalToggleAt.set(`drawer:${prevTarget.id}`, performance.now());
      } else if (prevTarget.kind === 'bookcase' || prevTarget.kind === 'secret_door') {
        lastLocalToggleAt.set(`secret:${prevTarget.id}`, performance.now());
        lastLocalToggleAt.set('bookcase', performance.now());
      } else if (prevTarget.kind === 'item' && targetItem) {
        localOwnedUids.add(targetItem.uid);
      }
    }

    // Replicate authoritative/cooperative interaction outcome across room (Co-op & 1v1 Versus)
    if (result.handled && isMultiplayerMatch() && prevTarget) {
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
            transport.sendGameEvent({
              kind: 'exit_escape',
              actorName: localPlayerName,
              ending: 'main_exit',
            });
          } else if (!prevLocks.chainCut && nowLocks.chainCut) {
            transport.sendGameEvent({ kind: 'exit_chain', actorName: localPlayerName });
          } else if (!prevLocks.mainUnlocked && nowLocks.mainUnlocked) {
            transport.sendGameEvent({ kind: 'exit_unlock', actorName: localPlayerName });
          }
          break;
        }
        case 'bookcase':
        case 'secret_door': {
          const sd = world.secretDoors.find((d) => d.id === prevTarget.id) ?? world.secretBookcase;
          transport.sendGameEvent({
            kind: 'secret_door_set',
            doorId: sd.id,
            open: sd.isOpen,
            actorName: localPlayerName,
          });
          break;
        }
        case 'boarded': {
          transport.sendGameEvent({
            kind: 'boarded_break',
            shortcutId: prevTarget.id,
            actorName: localPlayerName,
          });
          break;
        }
        case 'chute': {
          transport.sendGameEvent({ kind: 'chute_use', chuteId: prevTarget.id, actorName: localPlayerName });
          break;
        }
        case 'well': {
          if (!prevWell && puzzle.isWellRaised()) {
            transport.sendGameEvent({ kind: 'well_raise', actorName: localPlayerName });
          }
          break;
        }
        case 'safe': {
          if (!prevSafe && puzzle.isSafeOpened()) {
            transport.sendGameEvent({ kind: 'safe_open', actorName: localPlayerName });
          }
          break;
        }
        case 'plank_bridge': {
          if (!prevBridge && puzzle.isPlankBridgePlaced()) {
            transport.sendGameEvent({ kind: 'plank_bridge_place', actorName: localPlayerName });
          }
          break;
        }
        case 'display_case': {
          if (!prevCase && puzzle.isDisplayCaseBroken()) {
            transport.sendGameEvent({ kind: 'display_case_break', actorName: localPlayerName });
          }
          break;
        }
        case 'courtyard_exit': {
          const nowCy = puzzle.getCourtyardState();
          if (!prevCyOpen && puzzle.isCourtyardOpened()) {
            transport.sendGameEvent({
              kind: 'exit_escape',
              actorName: localPlayerName,
              ending: 'courtyard_exit',
            });
          } else if (
            nowCy.barBroken !== prevCy.barBroken ||
            nowCy.winchRaised !== prevCy.winchRaised ||
            nowCy.gateUnlocked !== prevCy.gateUnlocked
          ) {
            transport.sendGameEvent({
              kind: 'courtyard_progress',
              state: nowCy,
              actorName: localPlayerName,
            });
          }
          break;
        }
        case 'steam_valve': {
          const nowSewer = puzzle.getSewerState();
          if (!prevSewer.steamCleared && nowSewer.steamCleared) {
            transport.sendGameEvent({ kind: 'steam_valve_shut', actorName: localPlayerName });
          }
          break;
        }
        case 'sewer_gate': {
          const nowSewer = puzzle.getSewerState();
          if (!prevSewer.gateUnlocked && nowSewer.gateUnlocked) {
            transport.sendGameEvent({ kind: 'sewer_gate_unlock', actorName: localPlayerName });
          }
          break;
        }
        case 'sewer_exit': {
          const nowSewer = puzzle.getSewerState();
          if (!prevSewerOpen && puzzle.isSewerOpened()) {
            transport.sendGameEvent({
              kind: 'exit_escape',
              actorName: localPlayerName,
              ending: 'sewer_exit',
            });
          } else if (!prevSewer.grateBroken && nowSewer.grateBroken) {
            transport.sendGameEvent({ kind: 'sewer_grate_break', actorName: localPlayerName });
          }
          break;
        }
      }
    }

    return result;
  };

  const tryDeployAlarmClock = (): boolean => {
    if (phase !== 'playing' || isLocalVersusStalker() || localDowned) return false;
    if (inventory.getSelectedItem() !== 'alarm_clock') return false;
    const snap = player.getSnapshot();
    if (snap.hidingSpotId !== null) {
      hud.showToast('躲藏状态无法投放发条闹钟！', 'warn');
      return false;
    }
    if (!inventory.consumeItem('alarm_clock')) return false;
    const pos: Vec3Like = { x: snap.position.x, y: snap.position.y, z: snap.position.z };
    // In Co-op, only Host emits authoritative AI sound (Guest's alarm rings locally & Host mirrors it from alarm_deploy)
    spawnAlarmDecoy(pos, snap.floor, !isCoopMatch() || isCoopHost());
    audio.playItemDrop();
    hud.showToast('已投放【发条闹钟】！3 秒后响铃 8 秒将追猎者调虎离山，快撤离！', 'success');
    if (isMultiplayerMatch()) {
      transport.sendGameEvent({
        kind: 'alarm_deploy',
        position: pos,
        floor: snap.floor,
        actorName: localPlayerName,
      });
    }
    return true;
  };

  const tryDropItem = () => {
    if (phase !== 'playing' || isLocalVersusStalker()) return { dropped: null };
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
    if (res.dropped) {
      localOwnedUids.delete(res.dropped.uid);
      if (isMultiplayerMatch()) {
        transport.sendGameEvent({
          kind: 'item_drop',
          uid: res.dropped.uid,
          itemId: res.dropped.itemId,
          position: { ...res.dropped.position },
          floor: res.dropped.floor,
        });
      }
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
    } else if (e.code === 'Space') {
      audio.unlock();
      if (isLocalVersusStalker()) {
        tryStalkerAttack();
      } else if (inventory.getSelectedItem() === 'alarm_clock') {
        tryDeployAlarmClock();
      } else if (inventory.getSelectedWeapon()) {
        triggerSurvivorWeaponFire();
      }
    } else if (e.code === 'KeyR' && isLocalVersusStalker()) {
      audio.unlock();
      tryStalkerSense();
    } else if (e.code === 'KeyG' && !isLocalVersusStalker()) {
      audio.unlock();
      tryDropItem();
    } else if (e.code === 'Digit1' && !isLocalVersusStalker()) {
      inventory.selectSlot(0);
    } else if (e.code === 'Digit2' && !isLocalVersusStalker()) {
      inventory.selectSlot(1);
    } else if (e.code === 'Digit3' && !isLocalVersusStalker()) {
      inventory.selectSlot(2);
    } else if (e.code === 'Digit4' && !isLocalVersusStalker()) {
      inventory.selectSlot(3);
    } else if (e.code === 'KeyV' && isMultiplayerMatch()) {
      audio.unlock();
      void voice.toggleMic();
    } else if (e.code === 'KeyB' && isMultiplayerMatch()) {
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
    if (phase !== 'playing' || isLocalVersusStalker()) return;
    if (Math.abs(e.deltaY) < 4) return;
    inventory.cycleSlot(e.deltaY > 0 ? 1 : -1);
  };

  const onCanvasMouseDown = (e: MouseEvent): void => {
    if (phase !== 'playing') return;
    if (e.button === 0 && player.isPointerLocked()) {
      if (isLocalVersusStalker()) {
        audio.unlock();
        tryStalkerAttack();
      } else if (inventory.getSelectedItem() === 'alarm_clock') {
        audio.unlock();
        tryDeployAlarmClock();
      } else if (inventory.getSelectedWeapon()) {
        audio.unlock();
        triggerSurvivorWeaponFire();
      }
    }
  };

  const onCanvasClick = (): void => {
    if (phase !== 'playing') return;
    audio.unlock();
    voice.unlockPlayback();
    if (!hud.isTouchMode() && !player.isPointerLocked()) {
      try {
        player.requestPointerLock();
      } catch {
        // Ignore pointer lock rejection
      }
    }
  };

  const onAnyPointerGesture = (): void => {
    audio.unlock();
    if (roomState.status === 'in_room') {
      voice.unlockPlayback();
    }
  };

  const onAnyKeyUnlock = (): void => {
    audio.unlock();
  };

  const orientationResizeTimers: number[] = [];
  syncViewportLayout = (): void => {
    const vv = window.visualViewport;
    const rawW = vv ? vv.width : window.innerWidth;
    const rawH = vv ? vv.height : window.innerHeight;
    const { forcedLandscape, stageW, stageH } = computeStageViewport(rawW, rawH, hud.isTouchMode());
    currentForcedLandscape = forcedLandscape;
    currentStageW = stageW;
    currentStageH = stageH;

    gameRoot.classList.toggle('is-forced-landscape', forcedLandscape);
    gameRoot.style.setProperty('--hm-stage-w', `${stageW}px`);
    gameRoot.style.setProperty('--hm-stage-h', `${stageH}px`);
    if (forcedLandscape) {
      gameRoot.style.width = `${stageW}px`;
      gameRoot.style.height = `${stageH}px`;
    } else {
      gameRoot.style.width = '';
      gameRoot.style.height = '';
    }

    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(Math.min(dpr, getPixelRatioCap(graphicsQuality, dpr)));
    renderer.setSize(stageW, stageH);
    player.resize(stageW, stageH);
    hud.setLandscapeStage(forcedLandscape, stageW, stageH);
  };

  const onResize = (): void => {
    syncViewportLayout();
  };

  const onOrientationChange = (): void => {
    for (const oldId of orientationResizeTimers) {
      window.clearTimeout(oldId);
    }
    orientationResizeTimers.length = 0;
    syncViewportLayout();
    for (const delayMs of [120, 360]) {
      const id = window.setTimeout(syncViewportLayout, delayMs);
      orientationResizeTimers.push(id);
    }
  };

  // Sync initial stage layout & teammate touch nameplate state immediately
  teammate.setTouchMode(hud.isTouchMode());
  syncViewportLayout();

  // Attempt early audio unlock for eerie lobby ambience (falls back cleanly to first tap/key gesture)
  audio.unlock();

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keydown', onAnyKeyUnlock, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('pointerdown', onAnyPointerGesture, { passive: true });
  window.addEventListener('touchstart', onAnyPointerGesture, { passive: true });
  canvas.addEventListener('mousedown', onCanvasMouseDown);
  canvas.addEventListener('click', onCanvasClick);
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onOrientationChange);
  window.visualViewport?.addEventListener('resize', onResize);

  // Main animation loop + live smoothed FPS sampler
  let lastTime = performance.now();
  let rafId = 0;
  let fpsFrames = 0;
  let fpsAccumSec = 0;
  let currentFps = 60;

  const tick = (now: number): void => {
    rafId = window.requestAnimationFrame(tick);
    const rawDt = Math.max(0.001, (now - lastTime) / 1000);
    const dt = clamp(rawDt, 0.001, 0.05);
    lastTime = now;

    fpsFrames += 1;
    fpsAccumSec += rawDt;
    if (fpsAccumSec >= 0.45) {
      currentFps = Math.round(fpsFrames / fpsAccumSec);
      fpsFrames = 0;
      fpsAccumSec = 0;
    }

    if (phase === 'menu') {
      menuSwayTime += dt;
      applyMenuShowcasePose(menuSwayTime);
      player.update(dt, world, false);
      world.update(dt, player.getSnapshot().position);
      inventory.syncDrawerItems(world.drawers);
      inventory.update(dt, null);
    } else if (phase === 'playing' || (phase === 'paused' && isMultiplayerMatch())) {
      const localControlActive = phase === 'playing';
      if (!isMultiplayerGuest()) {
        elapsedSeconds += dt;
      }

      localReviveImmune = Math.max(0, localReviveImmune - dt);
      remoteReviveImmune = Math.max(0, remoteReviveImmune - dt);
      weaponCooldown = Math.max(0, weaponCooldown - dt);

      // Tick 1.8s 3F Breaker relay delay and broadcast breaker_power upon completion
      if (puzzle.update(dt, world) && isMultiplayerMatch()) {
        transport.sendGameEvent({ kind: 'breaker_power', actorName: localPlayerName });
      }

      // 1v1 Versus cooldowns, headstart freeze, weapon stun & speed buffs/debuffs
      if (isVersusMatch()) {
        if (versusHeadstartRemaining > 0) {
          versusHeadstartRemaining = Math.max(0, versusHeadstartRemaining - dt);
          if (versusHeadstartRemaining <= 0 && isLocalVersusStalker() && localStunnedRemaining <= 0) {
            player.setMovementLocked(false);
            audio.playSensePulse();
            hud.showToast('猎杀开始！循声追踪逃生者！', 'danger');
          }
        }
        if (localStunnedRemaining > 0) {
          localStunnedRemaining = Math.max(0, localStunnedRemaining - dt);
          if (localStunnedRemaining <= 0 && isLocalVersusStalker() && versusHeadstartRemaining <= 0) {
            player.setMovementLocked(false);
          }
        }
        localStunSlowRemaining = Math.max(0, localStunSlowRemaining - dt);
        localStunImmunityRemaining = Math.max(0, localStunImmunityRemaining - dt);
        stalkerAttackCooldown = Math.max(0, stalkerAttackCooldown - dt);
        stalkerHitRecoveryTimer = Math.max(0, stalkerHitRecoveryTimer - dt);
        stalkerSenseCooldown = Math.max(0, stalkerSenseCooldown - dt);
        stalkerHideCheckCooldown = Math.max(0, stalkerHideCheckCooldown - dt);
        survivorHitBoostTimer = Math.max(0, survivorHitBoostTimer - dt);

        if (stalkerSenseActiveTimer > 0) {
          stalkerSenseActiveTimer = Math.max(0, stalkerSenseActiveTimer - dt);
          if (stalkerSenseActiveTimer <= 0) {
            stalkerSenseActiveText = null;
          }
        }
        if (stalkerLastNoiseTimer > 0) {
          stalkerLastNoiseTimer = Math.max(0, stalkerLastNoiseTimer - dt);
          if (stalkerLastNoiseTimer <= 0) {
            stalkerLastNoiseText = null;
          }
        }

        if (isLocalVersusStalker()) {
          const speedMult =
            localStunSlowRemaining > 0
              ? 0.6
              : stalkerHitRecoveryTimer > 0
                ? VERSUS_CONFIG.stalkerHitRecoverySpeedMult
                : 1.0;
          player.setSpeedMultiplier(speedMult);
        } else {
          player.setSpeedMultiplier(
            survivorHitBoostTimer > 0 ? VERSUS_CONFIG.survivorHitBoostMult : 1.0,
          );
        }
      }

      player.update(dt, world, localControlActive);
      const playerSnap = player.getSnapshot();
      world.update(dt, playerSnap.position);
      inventory.syncDrawerItems(world.drawers);

      // Broken Glass Hazard Zones (crouching is silent; walking/sprinting crunches loudly!)
      glassHazardCooldown = Math.max(0, glassHazardCooldown - dt);
      if (
        localControlActive &&
        !isLocalVersusStalker() &&
        !localDowned &&
        playerSnap.hidingSpotId === null &&
        playerSnap.isMoving &&
        !playerSnap.isCrouching &&
        glassHazardCooldown <= 0
      ) {
        for (const gz of world.glassHazards) {
          if (
            gz.floor === playerSnap.floor &&
            playerSnap.position.x >= gz.minX &&
            playerSnap.position.x <= gz.maxX &&
            playerSnap.position.z >= gz.minZ &&
            playerSnap.position.z <= gz.maxZ
          ) {
            glassHazardCooldown = 2.6;
            audio.playGlassCrunch?.();
            emitSound({
              type: 'glass_crunch',
              position: { ...playerSnap.position },
              floor: playerSnap.floor,
              radius: NOISE_RADII.glassCrunch,
              timestamp: performance.now() / 1000,
            });
            hud.showToast('踩碎了地面玻璃！清脆响声惊动了追猎者（蹲行可静音通过）', 'warn');
            break;
          }
        }
      }

      // Tick Active Wind-Up Alarm Clock Decoys
      for (let i = activeAlarms.length - 1; i >= 0; i--) {
        const a = activeAlarms[i];
        if (a.fuseRemaining > 0) {
          a.fuseRemaining -= dt;
        } else {
          a.ringRemaining -= dt;
          a.pulseAccum += dt;
          a.mesh.rotation.z = Math.sin(performance.now() * 0.065) * 0.22;
          if (a.pulseAccum >= 1.6) {
            a.pulseAccum = 0;
            audio.playAlarmRing?.();
            if (a.emitSoundOnRing) {
              emitSound({
                type: 'alarm_ring',
                position: { ...a.position },
                floor: a.floor,
                radius: NOISE_RADII.alarmRing,
                timestamp: performance.now() / 1000,
              });
            }
          }
          if (a.ringRemaining <= 0) {
            scene.remove(a.mesh);
            disposeObject3D(a.mesh);
            activeAlarms.splice(i, 1);
          }
        }
      }
      if (teammate.isActive()) {
        teammate.update(Math.min(rawDt, 0.5));
      }
      soundBeacons.update(dt);

      stalkerViewModel.update(dt, playerSnap.isMoving, playerSnap.isSprinting);
      const equippedWep =
        !isLocalVersusStalker() && !localDowned && playerSnap.hidingSpotId === null
          ? inventory.getSelectedWeapon()
          : null;
      weaponViewModel.setWeapon(equippedWep, equippedWep ? inventory.getWeaponAmmo(equippedWep) : 0);
      weaponViewModel.update(dt, playerSnap.isMoving, playerSnap.isSprinting);

      player.camera.getWorldDirection(tempCamDir);
      const camDir = { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z };

      if (localControlActive && !localDowned) {
        if (isLocalVersusStalker()) {
          currentTarget = findStalkerInteractTarget(
            playerSnap,
            world,
            camDir,
            stalkerHideCheckCooldown,
          );
        } else {
          const reviveTarget = findReviveTarget(playerSnap, camDir);
          currentTarget =
            reviveTarget ?? puzzle.findInteractTarget(playerSnap, world, inventory, camDir);
        }
      } else {
        currentTarget = null;
      }

      const targetedItemUid = currentTarget?.kind === 'item' ? currentTarget.id : null;
      inventory.update(dt, targetedItemUid);

      if (gameMode === 'standard') {
        stalker.update(dt, world, playerSnap, elapsedSeconds);
      } else if (isLocalVersusSurvivor() && remoteStalkerPose) {
        const rs = remoteStalkerPose;
        const stState =
          rs.attackProgress > 0.02 ? 'attacking' : rs.speed > 3.9 ? 'chase' : 'patrol';
        stalker.applyNetworkState(
          dt,
          rs.position,
          rs.meshYaw,
          stState,
          rs.speed,
          rs.attackProgress,
          playerSnap.position,
        );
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
      gameMode === 'free' || isLocalVersusStalker()
        ? FREE_MODE_STALKER_SNAPSHOT
        : stalker.getSnapshot();
    audio.update(dt, playerSnap, stalkerSnap, phase);

    // Update 3D Spatial Voice Chat (listener + remote opponent/teammate PannerNode + floor occlusion + RMS)
    const remoteAudioPos = isLocalVersusSurvivor()
      ? (remoteStalkerPose?.position ?? null)
      : teammate.isActive()
        ? teammate.getPosition()
        : null;
    const remoteAudioFloor: FloorNumber = isLocalVersusSurvivor()
      ? (remoteStalkerPose?.floor ?? 2)
      : teammate.getFloor();
    voice.update(
      dt,
      isMultiplayerMatch() && (phase === 'playing' || phase === 'paused'),
      playerSnap.eyePosition,
      playerSnap.yaw,
      playerSnap.pitch,
      playerSnap.floor,
      remoteAudioPos,
      remoteAudioFloor,
      audio.isMuted(),
    );
    const voiceSnap = voice.getSnapshot();
    audio.setLobbyMusicDucking?.(voiceSnap.micEnabled && !voiceSnap.micMuted);
    if (teammate.isActive()) {
      teammate.setSpeaking(voiceSnap.remoteLevel > 0.08);
    }

    renderer.render(scene, player.camera);

    const remoteMember = getRemoteMember();
    const teammatePos = teammate.getPosition();
    const teammateFloor = teammate.getFloor();
    const coopSnapshot: CoopHudSnapshot = {
      enabled: roomState.status === 'in_room' || gameMode === 'coop' || gameMode === 'versus',
      channel: roomState.channel,
      autoFallbackNotice: transport.getAutoFallbackNotice(),
      matchMode: roomState.matchMode,
      stalkerSeat: roomState.stalkerSeat,
      localVersusRole: getLocalVersusRole(),
      versusResult,
      versusHeadstartRemaining,
      survivorHp,
      survivorMaxHp: VERSUS_CONFIG.survivorMaxHp,
      stalkerAttackCooldown,
      stalkerSenseCooldown,
      stalkerSenseActiveText,
      stalkerLastNoiseText,
      p2pStep: roomState.p2pStep,
      p2pSignalToken: roomState.p2pSignalToken,
      wsDirectState: roomState.wsDirectState ?? 'idle',
      status: roomState.status,
      roomCode: roomState.roomCode,
      role: roomState.role,
      pingMs: roomState.pingMs,
      members: roomState.members,
      localDowned,
      localBleedout,
      teammateConnected: Boolean(remoteMember && (teammate.isActive() || isLocalVersusSurvivor())),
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
      voiceRemoteAudioActive: voiceSnap.remoteHasAudio,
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
      sewerState: puzzle.getSewerState(),
      courtyardState: puzzle.getCourtyardState(),
      coopBoltRequired: puzzle.isCoopBoltRequired(),
      escapeEnding,
      breakerDelayRemaining: puzzle.getBreakerDelayRemaining(),
      stalkerStunRemaining: stalker.getStunRemaining(),
      localStunnedRemaining,
      weaponCooldown,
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
      touchAutoAccel,
      graphicsQuality,
      showFps,
      fps: currentFps,
      coop: coopSnapshot,
    };
    hud.update(hudState);
  };

  rafId = window.requestAnimationFrame(tick);

  // Dedicated 15Hz network pump decoupled from WebGL frame rate so low-FPS devices stay in sync
  const coopNetTimer = window.setInterval(() => {
    if (!isMultiplayerMatch() || (phase !== 'playing' && phase !== 'paused')) return;
    const pSnap = player.getSnapshot();
    const vSnap = voice.getSnapshot();
    const localVRole = getLocalVersusRole();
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
      heldItem: localVRole === 'stalker' ? null : inventory.getSelectedItem(),
      speaking: vSnap.micEnabled && !vSnap.micMuted && vSnap.localLevel > 0.08,
      versusRole: localVRole ?? undefined,
      attackProgress: localVRole === 'stalker' ? stalkerViewModel.getAttackProgress() : 0,
      moveSpeed: player.getLastMoveSpeed(),
    });

    if (isMultiplayerHost()) {
      const masks = packWorldTickMasks(world);
      transport.sendWorldTick({
        elapsedSeconds,
        stalker: stalker.getNetworkState(),
        locks: puzzle.getLocks(),
        sewerState: puzzle.getSewerState(),
        courtyardState: puzzle.getCourtyardState(),
        fuseInstalled: puzzle.isFuseInstalled(),
        crateOpened: puzzle.isCrateOpened(),
        wellRaised: puzzle.isWellRaised(),
        safeOpened: puzzle.isSafeOpened(),
        plankBridgePlaced: puzzle.isPlankBridgePlaced(),
        displayCaseBroken: puzzle.isDisplayCaseBroken(),
        exitOpened: puzzle.isExitOpened(),
        sewerOpened: puzzle.isSewerOpened(),
        courtyardOpened: puzzle.isCourtyardOpened(),
        ...masks,
        stalkerStunRemaining: stalker.getStunRemaining(),
        hostDowned: localDowned,
        hostBleedout: localBleedout,
        guestDowned: remoteDowned,
        guestBleedout: remoteBleedout,
        survivorHp: isVersusMatch() ? survivorHp : undefined,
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
        sewerState: puzzle.getSewerState(),
        courtyardState: puzzle.getCourtyardState(),
        coopBoltRequired: puzzle.isCoopBoltRequired(),
        escapeEnding,
        breakerDelayRemaining: puzzle.getBreakerDelayRemaining(),
        stalkerStunRemaining: stalker.getStunRemaining(),
        localStunnedRemaining,
        fuseInstalled: puzzle.isFuseInstalled(),
        crateOpened: puzzle.isCrateOpened(),
        wellRaised: puzzle.isWellRaised(),
        safeOpened: puzzle.isSafeOpened(),
        plankBridgePlaced: puzzle.isPlankBridgePlaced(),
        displayCaseBroken: puzzle.isDisplayCaseBroken(),
        exitOpened: puzzle.isExitOpened(),
        sewerOpened: puzzle.isSewerOpened(),
        courtyardOpened: puzzle.isCourtyardOpened(),
        secretBookcaseOpen: world.secretBookcase.isOpen,
        secretDoors: world.secretDoors.map((sd) => ({ id: sd.id, floor: sd.floor, isOpen: sd.isOpen })),
        boardedShortcuts: world.boardedShortcuts.map((b) => ({
          id: b.id,
          floor: b.floor,
          broken: b.broken,
          position: b.position,
        })),
        chutePos: world.chuteRig.entryPos,
        chutes: world.chuteRigs.map((c) => ({ id: c.id, entryPos: c.entryPos, landingPos: c.landingPos })),
        wellPos: world.wellRig.position,
        safePos: world.safeRig.position,
        plankBridgePos: world.plankBridgeRig.position,
        displayCasePos: world.displayCaseRig.position,
        courtyardExitPos: world.courtyardExitRig.position,
        steamValvePos: world.steamValveRig.position,
        sewerGatePos: world.sewerGateRig.position,
        sewerExitPos: world.sewerExitRig.position,
        coop: {
          ...roomState,
          autoFallbackNotice: transport.getAutoFallbackNotice(),
          localVersusRole: getLocalVersusRole(),
          versusResult,
          versusHeadstartRemaining,
          survivorHp,
          stalkerAttackCooldown,
          stalkerSenseCooldown,
          stalkerLastNoiseText,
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
        fps: currentFps,
        graphicsQuality,
        sensitivity: player.getSensitivity(),
        touchAutoAccel,
        lobbyMusicActive: audio.isLobbyMusicActive?.() ?? false,
        viewport: { w: window.innerWidth, h: window.innerHeight },
        stageSize: { w: currentStageW, h: currentStageH },
        forcedLandscape: currentForcedLandscape,
        cameraFov: Math.round(player.camera.fov * 10) / 10,
        activePointLights: countActivePointLights(scene),
        envMapActive: scene.environment !== null,
        shadowLights: countShadowCastingLights(scene),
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
    fireWeapon: () => triggerSurvivorWeaponFire(),
    dropItem: () => tryDropItem(),
    selectSlot: (index: InventorySlotIndex) => inventory.selectSlot(index),
    deployAlarm: () => tryDeployAlarmClock(),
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
    // Co-op, Option B P2P, Versus & Voice verification helpers
    openCoopModal: (open = true) => hud.setCoopModalOpen(open),
    setTransportChannel: (channel: TransportChannel) => transport.setChannel(channel),
    createCoopRoom: (
      name = '房主',
      voiceAttracts = true,
      matchMode: MultiplayerMatchMode = 'coop',
    ) => {
      localPlayerName = name;
      return transport.createRoom(name, {
        voiceAttractsStalker: voiceAttracts,
        matchMode,
        stalkerSeat: 'host',
      });
    },
    joinCoopRoom: (codeOrToken: string, name = '队友') => {
      localPlayerName = name;
      return transport.joinRoom(codeOrToken, name);
    },
    acceptP2PAnswer: (answerToken: string) => transport.acceptP2PAnswer(answerToken),
    setRoomOptions: (options: Partial<RoomOptions>) => transport.setRoomOptions(options),
    startCoopMatch: (seed?: number, allowSolo = false) => {
      transport.startMatch(seed, allowSolo);
    },
    returnToCoopLobby: () => transport.returnToLobby(),
    leaveCoopRoom: () => transport.leaveRoom(),
    stalkerAttack: () => tryStalkerAttack(),
    stalkerSense: () => tryStalkerSense(),
    skipVersusHeadstartForTest: () => {
      versusHeadstartRemaining = 0;
      player.setMovementLocked(false);
    },
    toggleVoiceMode: () => voice.toggleVoiceMode(),
    injectSyntheticMicForTest: async (freqHz = 440) => {
      audio.unlock();
      const ctx = audio.getAudioContext() ?? new AudioContext();
      if (ctx.state !== 'running') await ctx.resume();
      const dest = ctx.createMediaStreamDestination();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freqHz;
      gain.gain.value = 0.25;
      osc.connect(gain).connect(dest);
      osc.start();
      return voice.attachExternalLocalStream(dest.stream);
    },
    setGraphicsQuality: (q: GraphicsQuality) => applyGraphicsQuality(q),
    setSensitivity: (v: number) => player.setSensitivity(v),
    setTouchAutoAccel: (enabled: boolean) => {
      touchAutoAccel = enabled;
    },
    sendQuickPing: (kind: QuickPingKind = 'gather') => sendQuickPing(kind),
    triggerCoopHitForTest: (targetPeerId?: string) => {
      if (isCoopHost()) handleCoopStalkerHitOnHost(targetPeerId);
    },
    dispose: () => {
      window.clearInterval(coopNetTimer);
      window.cancelAnimationFrame(rafId);
      for (const tId of orientationResizeTimers) {
        window.clearTimeout(tId);
      }
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keydown', onAnyKeyUnlock);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onAnyPointerGesture);
      window.removeEventListener('touchstart', onAnyPointerGesture);
      canvas.removeEventListener('mousedown', onCanvasMouseDown);
      canvas.removeEventListener('click', onCanvasClick);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientationChange);
      window.visualViewport?.removeEventListener('resize', onResize);
      voice.dispose();
      transport.disconnect();
      soundBeacons.dispose();
      weaponViewModel.dispose();
      stalkerViewModel.dispose();
      teammate.dispose();
      player.dispose();
      stalker.dispose();
      puzzle.dispose(inventory);
      inventory.dispose();
      audio.dispose();
      hud.dispose();
      world.dispose();
      scene.environment = null;
      envMap.dispose();
      renderer.dispose();
    },
  };

  if (shouldExposeDebugBridge()) {
    (window as unknown as { __HOLLOW_MANOR__: typeof debugBridge }).__HOLLOW_MANOR__ = debugBridge;
  }
}

main();
