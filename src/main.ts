import './style.css';
import * as THREE from 'three';
import { createHorrorAudio } from './audio/HorrorAudio.ts';
import { clamp, getRoomLabel } from './core/math.ts';
import type {
  FloorNumber,
  GameMode,
  GamePhase,
  HideSpot,
  HUDStateSnapshot,
  InteractTarget,
  SoundEvent,
  StalkerSnapshot,
  Vec3Like,
} from './core/types.ts';
import { PlayerController } from './entities/PlayerController.ts';
import { StalkerAI } from './entities/StalkerAI.ts';
import { InventorySystem } from './gameplay/InventorySystem.ts';
import { PuzzleManager } from './gameplay/PuzzleManager.ts';
import type { PuzzleInteractCallbacks } from './gameplay/PuzzleManager.ts';
import { createSeededRng } from './gameplay/spawnValidator.ts';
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

  // Immediately release all temporary offscreen scene geometry, materials, and PMREM shader targets
  envScene.clear();
  unitPlane.dispose();
  for (const mat of tempMaterials) {
    mat.dispose();
  }
  pmrem.dispose();

  // Tie render-target framebuffer cleanup to envTexture.dispose() so zero GPU memory leaks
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

  let phase: GamePhase = 'menu';
  let gameMode: GameMode = 'standard';
  let elapsedSeconds = 0;
  let timesSpotted = 0;
  let noiseAlertLevel = 0;
  let currentTarget: InteractTarget | null = null;
  let wasPointerLocked = false;
  let menuSwayTime = 0;

  const tempCamDir = new THREE.Vector3();

  const emitSound = (event: SoundEvent): void => {
    if (gameMode === 'standard') {
      stalker.onSoundEvent(event);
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

  const stalker = new StalkerAI({
    onFootstep: (pos, floor) => {
      const p = player.getSnapshot();
      audio.playStalkerFootstep(pos, floor, p.position, p.floor);
    },
    onDoorOpened: (_door, distanceToPlayer) => {
      audio.playDoorCreak(distanceToPlayer);
    },
    onPlayerSpotted: () => {
      timesSpotted += 1;
      audio.playSpottedSting();
      hud.showToast('你被追猎者发现了！快逃！', 'danger');
    },
    onPullPlayerFromHide: (_spot: HideSpot, stalkerFacePos: Vec3Like) => {
      player.forcePullOutOfHide(stalkerFacePos);
      hud.showToast('被当面发现藏身处！追猎者将你强行拖出！', 'danger');
    },
    onAttackStart: (stalkerFacePos: Vec3Like) => {
      if (phase === 'dead' || phase === 'escaped') return;
      phase = 'dying';
      currentTarget = null;
      puzzle.clearHighlight(inventory);
      player.exitPointerLock();
      player.startDeathCamera(stalkerFacePos);
      audio.playJumpScareSlash();
      hud.triggerJumpScare();
    },
    onPlayerKilled: () => {
      if (phase === 'escaped') return;
      phase = 'dead';
      player.exitPointerLock();
    },
  });
  scene.add(stalker.mesh);

  const puzzleCallbacks: PuzzleInteractCallbacks = {
    emitSound,
    audio,
    onToggleWardrobe: (spot: HideSpot) => {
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

    const showStalker = gameMode === 'standard';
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
    puzzle.reset(world, inventory, rng);
    player.reset();
    stalker.reset(world, rng);
    stalker.mesh.visible = gameMode === 'standard';
  };

  const startGame = (seed?: number, mode?: GameMode): void => {
    audio.unlock();
    resetRun(seed, mode);
    phase = 'playing';
    hud.showToast(
      gameMode === 'free'
        ? '自由模式：无追猎者干扰，安心探索三层古宅并解开三道门锁！'
        : '解除 1F 大门上的 3 道锁即可逃生。尽量保持安静！',
      gameMode === 'free' ? 'success' : 'info',
    );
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

  const hud = new HUDManager(uiLayer, {
    onStartGame: (mode) => startGame(undefined, mode ?? gameMode),
    onMenuModeChange: (mode) => {
      if (phase === 'menu') {
        gameMode = mode;
        applyMenuShowcasePose(menuSwayTime);
      }
    },
    onResumeGame: () => resumeGame(),
    onRestartGame: () => startGame(undefined, gameMode),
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
  });

  // Initial world/item setup behind title screen so the grand hall looks atmospheric immediately
  resetRun();
  applyMenuShowcasePose(0);

  const tryInteract = () => {
    if (phase !== 'playing') return { handled: false };
    const snap = player.getSnapshot();
    player.camera.getWorldDirection(tempCamDir);
    currentTarget = puzzle.findInteractTarget(snap, world, inventory, {
      x: tempCamDir.x,
      y: tempCamDir.y,
      z: tempCamDir.z,
    });
    return puzzle.interact(currentTarget, snap, world, inventory, puzzleCallbacks);
  };

  const tryDropItem = () => {
    if (phase !== 'playing') return { dropped: null };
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
    return puzzle.dropSelectedItem(
      snap,
      world,
      inventory,
      { x: tempCamDir.x, y: tempCamDir.y, z: tempCamDir.z },
      puzzleCallbacks,
    );
  };

  // Global gameplay controls (non-overlapping with PlayerController WASD/Shift/C/F/Arrows)
  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.repeat) return;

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
    const dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
    lastTime = now;

    if (phase === 'menu') {
      menuSwayTime += dt;
      applyMenuShowcasePose(menuSwayTime);
      player.update(dt, world, false);
      world.update(dt);
      inventory.syncDrawerItems(world.drawers);
      inventory.update(dt, null);
    } else if (phase === 'playing') {
      elapsedSeconds += dt;
      player.update(dt, world, true);
      world.update(dt);
      inventory.syncDrawerItems(world.drawers);

      const playerSnap = player.getSnapshot();
      player.camera.getWorldDirection(tempCamDir);
      currentTarget = puzzle.findInteractTarget(playerSnap, world, inventory, {
        x: tempCamDir.x,
        y: tempCamDir.y,
        z: tempCamDir.z,
      });

      const targetedItemUid = currentTarget?.kind === 'item' ? currentTarget.id : null;
      inventory.update(dt, targetedItemUid);
      if (gameMode === 'standard') {
        stalker.update(dt, world, playerSnap, elapsedSeconds);
      }
    } else if (phase === 'dying') {
      world.update(dt);
      const playerSnap = player.getSnapshot();
      stalker.update(dt, world, playerSnap, elapsedSeconds);
      player.updateDeathTarget(stalker.getFaceWorldPosition());
      player.update(dt, world, false);
    } else {
      // paused / dead / escaped
      world.update(dt);
    }

    noiseAlertLevel = Math.max(0, noiseAlertLevel - dt * 0.72);

    const playerSnap = player.getSnapshot();
    const stalkerSnap =
      gameMode === 'free' ? FREE_MODE_STALKER_SNAPSHOT : stalker.getSnapshot();
    audio.update(dt, playerSnap, stalkerSnap, phase);

    renderer.render(scene, player.camera);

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
    };
    hud.update(hudState);
  };

  rafId = window.requestAnimationFrame(tick);

  // Inspection & verification bridge for automated browser QA
  const debugBridge = {
    getState: () => {
      const p = player.getSnapshot();
      const s = gameMode === 'free' ? FREE_MODE_STALKER_SNAPSHOT : stalker.getSnapshot();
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
    dispose: () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('click', onCanvasClick);
      window.removeEventListener('resize', onResize);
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
