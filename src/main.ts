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
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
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

  // Frame the live 3D 1F Grand Hall & ominous Stalker silhouette behind the frameless title lobby
  const applyMenuShowcasePose = (t: number): void => {
    const camPos: Vec3Like = { x: -0.95, y: 0.0, z: 6.1 };
    const lookYaw = -0.15 + Math.sin(t * 0.32) * 0.055;
    const lookPitch = -0.02 + Math.cos(t * 0.24) * 0.014;
    player.setPositionForTest(camPos);
    player.setYawPitch(lookYaw, lookPitch);
    player.setFlashlight(true);

    const showStalker = gameMode === 'standard';
    stalker.mesh.visible = showStalker;
    if (showStalker) {
      stalker.setPositionForTest(
        { x: 0.28, y: 0.0, z: -1.75 },
        -0.15 + Math.sin(t * 0.55) * 0.09,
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
      renderer.dispose();
    },
  };

  (window as unknown as { __HOLLOW_MANOR__: typeof debugBridge }).__HOLLOW_MANOR__ = debugBridge;
}

main();
