import * as THREE from 'three';
import {
  FLOOR_HEIGHT,
  NOISE_RADII,
  PLAYER_CONFIG,
  VERSUS_CONFIG,
} from '../core/constants.ts';
import {
  clamp,
  getFloorFromY,
  lerp,
  normalizeAngle,
} from '../core/math.ts';
import type {
  FloorNumber,
  HideSpot,
  PlayerSnapshot,
  SoundEvent,
  Vec3Like,
  VersusRole,
  WorldInstance,
} from '../core/types.ts';
import {
  canStandUpAt,
  detectUnderFurnitureHideSpot,
  resolveCylinderCollisions,
  resolveGroundY,
} from './collision.ts';

export interface PlayerCallbacks {
  onFootstep?: (sprinting: boolean) => void;
  onEmitSound?: (event: SoundEvent) => void;
  onFlashlightToggle?: (on: boolean) => void;
  onPointerLockChange?: (locked: boolean) => void;
}

export interface PlayerControllerOptions {
  scene: THREE.Scene;
  domElement: HTMLElement;
  camera?: THREE.PerspectiveCamera;
  callbacks?: PlayerCallbacks;
  sensitivity?: number;
}

const BASE_FOV = 70;
const SPRINT_FOV = 74.5;
const CROUCH_HIDE_FOV = 66.5;
const MAX_STRAFE_ROLL = 0.018;
const IDLE_BREATH_AMP_Y = 0.006;
const IDLE_BREATH_AMP_X = 0.002;
const FLASHLIGHT_ON_INTENSITY = 60;
const FLASHLIGHT_COOKIE_SIZE = 256;
const BASE_MOUSE_SENSITIVITY = 0.0022;
const DRAG_LOOK_SENSITIVITY_MULT = 1.3;
const KEY_LOOK_YAW_SPEED = 2.85;
const KEY_LOOK_PITCH_SPEED = 1.95;
const MAX_PITCH = Math.PI * 0.46;
const WARDROBE_PEEK_YAW = 0.62;
const WARDROBE_PEEK_PITCH = 0.35;
const STAIR_STICK_MAX_DROP = 0.45;
const WALK_STRIDE_DIST = 1.55;
const SPRINT_STRIDE_DIST = 1.85;
const MAX_DELTA_TIME = 0.05;

/**
 * Generates a crisp 256x256 procedural flashlight gobo / lens cookie simulating a vintage
 * tactical parabolic reflector: warm bright center hotspot, smooth inverse falloff, subtle
 * concentric lens refraction rings, and feathered outer spill that fades cleanly to black.
 */
function createFlashlightCookieTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = FLASHLIGHT_COOKIE_SIZE;
  canvas.height = FLASHLIGHT_COOKIE_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const size = FLASHLIGHT_COOKIE_SIZE;
  const half = size * 0.5;
  const outerRadius = half - 2;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  // 1. Primary optical beam: crisp warm hotspot, smooth inverse falloff, soft outer spill
  const beamGrad = ctx.createRadialGradient(half, half, 0, half, half, outerRadius);
  beamGrad.addColorStop(0.0, 'rgb(255, 250, 238)');
  beamGrad.addColorStop(0.17, 'rgb(255, 245, 224)');
  beamGrad.addColorStop(0.33, 'rgb(226, 212, 188)');
  beamGrad.addColorStop(0.50, 'rgb(154, 146, 134)');
  beamGrad.addColorStop(0.70, 'rgb(88, 84, 80)');
  beamGrad.addColorStop(0.86, 'rgb(36, 35, 34)');
  beamGrad.addColorStop(0.97, 'rgb(0, 0, 0)');
  beamGrad.addColorStop(1.0, 'rgb(0, 0, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.arc(half, half, outerRadius, 0, Math.PI * 2);
  ctx.fill();

  // 2. Additive inner filament bloom & subtle concentric glass-lens refraction rings
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const coreGrad = ctx.createRadialGradient(half, half, 0, half, half, outerRadius * 0.28);
  coreGrad.addColorStop(0.0, 'rgba(255, 252, 244, 0.22)');
  coreGrad.addColorStop(0.55, 'rgba(255, 246, 226, 0.08)');
  coreGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(half, half, outerRadius * 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Primary concentric lens refraction ring (warm inner edge, faint cool dispersion outer tint)
  const ring1 = ctx.createRadialGradient(
    half,
    half,
    outerRadius * 0.42,
    half,
    half,
    outerRadius * 0.66,
  );
  ring1.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  ring1.addColorStop(0.36, 'rgba(255, 236, 200, 0.13)');
  ring1.addColorStop(0.54, 'rgba(244, 236, 226, 0.09)');
  ring1.addColorStop(0.76, 'rgba(196, 218, 255, 0.075)');
  ring1.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ring1;
  ctx.beginPath();
  ctx.arc(half, half, outerRadius * 0.66, 0, Math.PI * 2);
  ctx.fill();

  // Secondary soft outer bezel refraction halo
  const ring2 = ctx.createRadialGradient(
    half,
    half,
    outerRadius * 0.72,
    half,
    half,
    outerRadius * 0.91,
  );
  ring2.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  ring2.addColorStop(0.45, 'rgba(232, 224, 212, 0.085)');
  ring2.addColorStop(0.74, 'rgba(186, 198, 216, 0.04)');
  ring2.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ring2;
  ctx.beginPath();
  ctx.arc(half, half, outerRadius * 0.91, 0, Math.PI * 2);
  ctx.fill();

  // Delicate parabolic reflector micro-imperfection petals (breaks sterile radial perfection)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const px = half + Math.cos(a) * outerRadius * 0.34;
    const py = half + Math.sin(a) * outerRadius * 0.34;
    const petal = ctx.createRadialGradient(px, py, 2, px, py, outerRadius * 0.36);
    petal.addColorStop(0.0, 'rgba(255, 244, 226, 0.024)');
    petal.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = petal;
    ctx.beginPath();
    ctx.arc(px, py, outerRadius * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3. Guarantee pure black perimeter so ClampToEdgeWrapping never clips with a square border
  const edgeMask = ctx.createRadialGradient(half, half, outerRadius * 0.88, half, half, half);
  edgeMask.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  edgeMask.addColorStop(0.85, 'rgba(0, 0, 0, 0.94)');
  edgeMask.addColorStop(1.0, 'rgba(0, 0, 0, 1)');
  ctx.fillStyle = edgeMask;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export class PlayerController {
  public readonly camera: THREE.PerspectiveCamera;
  public readonly flashlight: THREE.SpotLight;
  public readonly nearFillLight: THREE.PointLight;

  private readonly scene: THREE.Scene;
  private readonly domElement: HTMLElement;
  private readonly callbacks: PlayerCallbacks;
  private readonly flashlightCookie: THREE.CanvasTexture | null;

  private position: Vec3Like = { ...PLAYER_CONFIG.spawnPosition };
  private yaw: number = PLAYER_CONFIG.spawnYaw;
  private pitch: number = PLAYER_CONFIG.spawnPitch;
  private floor: FloorNumber = 1;

  private velY = 0;
  private grounded = true;
  private currentEyeHeight: number = PLAYER_CONFIG.standEyeHeight;
  private stepSmoothOffset = 0;

  private stamina: number = PLAYER_CONFIG.maxStamina;
  private staminaExhausted = false;

  private crouchToggled = false;
  private isCrouching = false;
  private isSprinting = false;
  private isMoving = false;
  private flashlightOn = true;

  private sensitivity: number;
  private isActive = false;
  private pointerLocked = false;

  private virtualMoveX = 0;
  private virtualMoveY = 0;
  private virtualSprint = false;
  private mouseDragLooking = false;
  private lastDragX = 0;
  private lastDragY = 0;

  private wardrobeSpot: HideSpot | null = null;
  private wardrobeCenterYaw = 0;
  private wardrobeEyePos: Vec3Like | null = null;
  private wardrobeBlend = 1;
  private wardrobeStartCamPos = new THREE.Vector3();
  private underFurnitureSpot: HideSpot | null = null;

  private bobPhase = 0;
  private bobOffsetY = 0;
  private bobOffsetX = 0;
  private breathTime = 0;
  private currentFov = BASE_FOV;
  private aspectFovOffset = 0;
  private cameraRoll = 0;
  private flashlightLagYaw = 0;
  private flashlightLagPitch = 0;
  private flashlightHandBobX = 0;
  private flashlightHandBobY = 0;
  private stepDistAccum = 0;

  private deathCameraActive = false;
  private deathTargetPos: Vec3Like | null = null;
  private deathElapsed = 0;
  private cameraTrauma = 0;
  private chuteSlideActive = false;
  private chuteSlideProgress = 0;
  private chuteStartPos: Vec3Like = { x: 0, y: 0, z: 0 };
  private chuteEndPos: Vec3Like = { x: 0, y: 0, z: 0 };
  private downed = false;
  private roleProfile: VersusRole = 'survivor';
  private speedMultiplier = 1.0;
  private movementLocked = false;
  private lastMoveSpeed = 0;

  private readonly keysDown = new Set<string>();
  private readonly flashlightDir = new THREE.Vector3(0, 0, 1);
  private readonly tempForward = new THREE.Vector3();
  private readonly tempRight = new THREE.Vector3();
  private readonly tempUp = new THREE.Vector3();
  private readonly tempCamPos = new THREE.Vector3();
  private readonly tempTargetPos = new THREE.Vector3();

  private readonly handleKeyDown: (e: KeyboardEvent) => void;
  private readonly handleKeyUp: (e: KeyboardEvent) => void;
  private readonly handleMouseDown: (e: MouseEvent) => void;
  private readonly handleMouseUp: (e: MouseEvent) => void;
  private readonly handleMouseMove: (e: MouseEvent) => void;
  private readonly handlePointerLockChange: () => void;
  private readonly handleWindowBlur: () => void;

  constructor(options: PlayerControllerOptions) {
    this.scene = options.scene;
    this.domElement = options.domElement;
    this.callbacks = options.callbacks ?? {};
    this.sensitivity = clamp(options.sensitivity ?? 1.0, 0.2, 3.0);

    const aspect =
      typeof window !== 'undefined' && window.innerHeight > 0
        ? window.innerWidth / window.innerHeight
        : 16 / 9;

    this.camera =
      options.camera ?? new THREE.PerspectiveCamera(BASE_FOV, aspect, 0.08, 65);
    this.aspectFovOffset = this.computeAspectFovOffset(aspect);
    this.currentFov = BASE_FOV + this.aspectFovOffset;
    this.camera.fov = this.currentFov;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    // Primary flashlight: ONLY shadow-casting light in the game (calibrated for Three.js r172 physical units)
    this.flashlight = new THREE.SpotLight(
      0xfff5e4,
      FLASHLIGHT_ON_INTENSITY,
      34,
      Math.PI / 3.5,
      0.38,
      1.15,
    );
    this.flashlightCookie = createFlashlightCookieTexture();
    if (this.flashlightCookie) {
      this.flashlight.map = this.flashlightCookie;
    }
    this.flashlight.castShadow = true;
    this.flashlight.shadow.mapSize.set(1024, 1024);
    this.flashlight.shadow.bias = -0.0004;
    this.flashlight.shadow.normalBias = 0.02;
    this.flashlight.shadow.camera.near = 0.25;
    this.flashlight.shadow.camera.far = 22;
    this.scene.add(this.flashlight);
    this.scene.add(this.flashlight.target);

    // Non-shadow bounce/spill light: warm indoor wall bounce when ON, subtle cool night-vision fill when OFF
    this.nearFillLight = new THREE.PointLight(0xe2d0b4, 6.5, 12.5, 1.35);
    this.nearFillLight.castShadow = false;
    this.scene.add(this.nearFillLight);

    this.handleKeyDown = (e: KeyboardEvent) => {
      if (
        this.isActive &&
        (e.code === 'ArrowUp' ||
          e.code === 'ArrowDown' ||
          e.code === 'ArrowLeft' ||
          e.code === 'ArrowRight' ||
          e.code === 'Space')
      ) {
        e.preventDefault();
      }

      this.keysDown.add(e.code);

      if (!this.isActive || this.deathCameraActive || e.repeat) return;

      if (e.code === 'KeyC') {
        if (this.roleProfile === 'survivor') {
          this.toggleCrouch();
        }
      } else if (e.code === 'KeyF') {
        if (this.roleProfile === 'survivor') {
          this.toggleFlashlight();
        }
      }
    };

    this.handleKeyUp = (e: KeyboardEvent) => {
      this.keysDown.delete(e.code);
    };

    this.handleMouseDown = (e: MouseEvent) => {
      if (!this.isActive || this.deathCameraActive || this.pointerLocked) return;
      if (e.button !== 0) return;
      this.mouseDragLooking = true;
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;
    };

    this.handleMouseUp = (e: MouseEvent) => {
      if (e.button === 0) {
        this.mouseDragLooking = false;
      }
    };

    this.handleMouseMove = (e: MouseEvent) => {
      if (!this.isActive || this.deathCameraActive) return;

      const isLocked =
        typeof document !== 'undefined' &&
        document.pointerLockElement === this.domElement;

      if (isLocked) {
        this.mouseDragLooking = false;
        const moveX = clamp(e.movementX, -120, 120);
        const moveY = clamp(e.movementY, -120, 120);

        this.applyLookDelta(
          -moveX * BASE_MOUSE_SENSITIVITY * this.sensitivity,
          -moveY * BASE_MOUSE_SENSITIVITY * this.sensitivity,
        );
        return;
      }

      if (!this.mouseDragLooking) return;
      if (e.isTrusted && (e.buttons & 1) === 0) {
        this.mouseDragLooking = false;
        return;
      }

      const rawDx = e.clientX - this.lastDragX;
      const rawDy = e.clientY - this.lastDragY;
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;

      const hasClientDelta = rawDx !== 0 || rawDy !== 0;
      const moveX = clamp(hasClientDelta ? rawDx : e.movementX, -120, 120);
      const moveY = clamp(hasClientDelta ? rawDy : e.movementY, -120, 120);

      this.applyLookDelta(
        -moveX * BASE_MOUSE_SENSITIVITY * DRAG_LOOK_SENSITIVITY_MULT * this.sensitivity,
        -moveY * BASE_MOUSE_SENSITIVITY * DRAG_LOOK_SENSITIVITY_MULT * this.sensitivity,
      );
    };

    this.handlePointerLockChange = () => {
      const locked = document.pointerLockElement === this.domElement;
      this.mouseDragLooking = false;
      if (locked !== this.pointerLocked) {
        this.pointerLocked = locked;
        if (!locked) {
          this.keysDown.clear();
        }
        this.callbacks.onPointerLockChange?.(locked);
      }
    };

    this.handleWindowBlur = () => {
      this.keysDown.clear();
      this.mouseDragLooking = false;
      this.virtualMoveX = 0;
      this.virtualMoveY = 0;
      this.virtualSprint = false;
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.handleKeyDown);
      window.addEventListener('keyup', this.handleKeyUp);
      window.addEventListener('mouseup', this.handleMouseUp);
      window.addEventListener('blur', this.handleWindowBlur);
    }
    if (typeof this.domElement?.addEventListener === 'function') {
      this.domElement.addEventListener('mousedown', this.handleMouseDown);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('mousemove', this.handleMouseMove);
      document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    }

    this.reset();
  }

  public reset(): void {
    this.position = { ...PLAYER_CONFIG.spawnPosition };
    this.yaw = PLAYER_CONFIG.spawnYaw;
    this.pitch = PLAYER_CONFIG.spawnPitch;
    this.floor = getFloorFromY(this.position.y);

    this.velY = 0;
    this.grounded = true;
    this.currentEyeHeight = PLAYER_CONFIG.standEyeHeight;
    this.stepSmoothOffset = 0;

    this.stamina = PLAYER_CONFIG.maxStamina;
    this.staminaExhausted = false;

    this.crouchToggled = false;
    this.isCrouching = false;
    this.isSprinting = false;
    this.isMoving = false;
    this.flashlightOn = true;

    this.virtualMoveX = 0;
    this.virtualMoveY = 0;
    this.virtualSprint = false;
    this.mouseDragLooking = false;

    this.wardrobeSpot = null;
    this.wardrobeEyePos = null;
    this.wardrobeBlend = 1;
    this.underFurnitureSpot = null;

    this.bobPhase = 0;
    this.bobOffsetY = 0;
    this.bobOffsetX = 0;
    this.breathTime = 0;
    this.currentFov = BASE_FOV;
    this.cameraRoll = 0;
    this.flashlightLagYaw = 0;
    this.flashlightLagPitch = 0;
    this.flashlightHandBobX = 0;
    this.flashlightHandBobY = 0;
    this.stepDistAccum = 0;

    this.deathCameraActive = false;
    this.deathTargetPos = null;
    this.deathElapsed = 0;
    this.cameraTrauma = 0;
    this.chuteSlideActive = false;
    this.chuteSlideProgress = 0;
    this.downed = false;
    this.roleProfile = 'survivor';
    this.speedMultiplier = 1.0;
    this.movementLocked = false;
    this.lastMoveSpeed = 0;
    this.applyRoleLightingConfig();

    this.keysDown.clear();

    this.camera.fov = BASE_FOV;
    this.camera.rotation.z = 0;
    this.camera.updateProjectionMatrix();

    this.syncCameraAndLights(0, true);
  }

  public update(dt: number, world: WorldInstance, active: boolean): void {
    const safeDt = clamp(dt, 0, MAX_DELTA_TIME);

    if (!active) {
      if (this.isActive) {
        this.keysDown.clear();
        this.isMoving = false;
        this.isSprinting = false;
      }
      this.virtualMoveX = 0;
      this.virtualMoveY = 0;
      this.virtualSprint = false;
      this.mouseDragLooking = false;
    }
    this.isActive = active;

    if (this.deathCameraActive) {
      this.updateDeathCamera(safeDt);
      return;
    }

    if (this.cameraTrauma > 0) {
      this.cameraTrauma = Math.max(0, this.cameraTrauma - safeDt * 2.8);
    }

    // Guided 3F -> 1F NE Escape Chute drop transition
    if (this.chuteSlideActive) {
      this.chuteSlideProgress = Math.min(1, this.chuteSlideProgress + safeDt / 0.54);
      const t = this.chuteSlideProgress;
      const eased = t * t * (3 - 2 * t);
      this.position.x = lerp(this.chuteStartPos.x, this.chuteEndPos.x, eased);
      this.position.y = lerp(this.chuteStartPos.y, this.chuteEndPos.y, eased);
      this.position.z = lerp(this.chuteStartPos.z, this.chuteEndPos.z, eased);
      this.floor = getFloorFromY(this.position.y);
      this.isMoving = false;
      this.isSprinting = false;
      this.cameraRoll = Math.sin(t * Math.PI) * 0.09;
      if (this.chuteSlideProgress >= 1) {
        this.chuteSlideActive = false;
        this.cameraRoll = 0;
        this.cameraTrauma = 0.42;
        this.velY = 0;
        this.grounded = true;
        // Step smoothly out of the linen bin into 1F East Chapel open floor
        this.position.x = this.chuteEndPos.x - 1.05;
        this.position.y = this.chuteEndPos.y;
        this.position.z = this.chuteEndPos.z + 0.35;
        this.floor = getFloorFromY(this.position.y);
      }
      this.updateDynamicFov(safeDt, false);
      this.syncCameraAndLights(safeDt, false);
      return;
    }

    if (!active) {
      this.cameraRoll = 0;
      this.bobOffsetX = 0;
      this.bobOffsetY = 0;
      this.updateDynamicFov(safeDt, false);
      this.syncCameraAndLights(safeDt, false);
      return;
    }

    // Fallback arrow-key camera look (works with or without pointer lock)
    const yawKeyInput =
      (this.keysDown.has('ArrowLeft') ? 1 : 0) -
      (this.keysDown.has('ArrowRight') ? 1 : 0);
    const pitchKeyInput =
      (this.keysDown.has('ArrowUp') ? 1 : 0) -
      (this.keysDown.has('ArrowDown') ? 1 : 0);

    if (yawKeyInput !== 0 || pitchKeyInput !== 0) {
      const keyScale = clamp(this.sensitivity, 0.5, 2.0);
      this.applyLookDelta(
        yawKeyInput * KEY_LOOK_YAW_SPEED * keyScale * safeDt,
        pitchKeyInput * KEY_LOOK_PITCH_SPEED * keyScale * safeDt,
      );
    }

    // Wardrobe & under-bed hiding mode: movement locked, subtle peeking allowed, stamina regens
    if (this.wardrobeSpot) {
      this.isMoving = false;
      this.isSprinting = false;
      this.cameraRoll = 0;
      this.regenerateStamina(safeDt);
      this.wardrobeBlend = Math.min(1, this.wardrobeBlend + safeDt * 6.5);
      this.breathTime += safeDt * 2.35;

      const hideBobLerp = 1 - Math.exp(-10 * safeDt);
      if (this.wardrobeBlend >= 1) {
        this.bobOffsetY = lerp(
          this.bobOffsetY,
          Math.sin(this.breathTime) * (IDLE_BREATH_AMP_Y * 0.75),
          hideBobLerp,
        );
        this.bobOffsetX = lerp(
          this.bobOffsetX,
          Math.cos(this.breathTime * 0.5) * (IDLE_BREATH_AMP_X * 0.75),
          hideBobLerp,
        );
      } else {
        this.bobOffsetX = lerp(this.bobOffsetX, 0, hideBobLerp);
        this.bobOffsetY = lerp(this.bobOffsetY, 0, hideBobLerp);
      }

      this.updateDynamicFov(safeDt, false);
      this.syncCameraAndLights(safeDt, false);
      return;
    }

    // Crouch resolution with overhead stand-up clearance check
    const controlHeld =
      this.keysDown.has('ControlLeft') || this.keysDown.has('ControlRight');
    const isStalkerRole = this.roleProfile === 'stalker';
    const wantsCrouch = !isStalkerRole && (this.downed || this.crouchToggled || controlHeld);

    if (wantsCrouch) {
      this.isCrouching = true;
    } else if (this.isCrouching) {
      if (
        isStalkerRole ||
        canStandUpAt(
          this.position,
          PLAYER_CONFIG.radius,
          PLAYER_CONFIG.standHeight,
          world.colliders,
        )
      ) {
        this.isCrouching = false;
      }
    }

    // Horizontal movement input relative to yaw (keyboard WASD + virtual stick, clamped to magnitude <= 1)
    const keyForward = this.movementLocked
      ? 0
      : (this.keysDown.has('KeyW') ? 1 : 0) - (this.keysDown.has('KeyS') ? 1 : 0);
    const keyRight = this.movementLocked
      ? 0
      : (this.keysDown.has('KeyD') ? 1 : 0) - (this.keysDown.has('KeyA') ? 1 : 0);
    let inputForward = this.movementLocked ? 0 : keyForward + this.virtualMoveY;
    let inputRight = this.movementLocked ? 0 : keyRight + this.virtualMoveX;
    let inputLen = Math.hypot(inputForward, inputRight);
    if (inputLen > 1) {
      inputForward /= inputLen;
      inputRight /= inputLen;
      inputLen = 1;
    }
    const hasMoveInput = inputLen > 0.01;

    // Sprint & stamina rules
    const sprintHeld =
      this.keysDown.has('ShiftLeft') ||
      this.keysDown.has('ShiftRight') ||
      this.virtualSprint;
    const canSprint =
      !this.downed &&
      !this.movementLocked &&
      hasMoveInput &&
      sprintHeld &&
      !this.isCrouching &&
      !this.staminaExhausted &&
      this.stamina > 0;

    this.isSprinting = canSprint;

    const drainRate = isStalkerRole
      ? VERSUS_CONFIG.stalkerStaminaDrain
      : PLAYER_CONFIG.staminaDrainPerSec;
    if (this.isSprinting) {
      this.stamina = Math.max(0, this.stamina - drainRate * safeDt);
      if (this.stamina <= 0) {
        this.staminaExhausted = true;
        this.isSprinting = false;
      }
    } else {
      this.regenerateStamina(safeDt);
    }

    const baseMoveSpeed = this.downed
      ? 0.85
      : isStalkerRole
        ? this.isSprinting
          ? VERSUS_CONFIG.stalkerSprintSpeed
          : VERSUS_CONFIG.stalkerWalkSpeed
        : this.isCrouching
          ? PLAYER_CONFIG.crouchSpeed
          : this.isSprinting
            ? PLAYER_CONFIG.sprintSpeed
            : PLAYER_CONFIG.walkSpeed;
    const moveSpeed = baseMoveSpeed * this.speedMultiplier;

    const currentHeight = this.isCrouching
      ? PLAYER_CONFIG.crouchHeight
      : PLAYER_CONFIG.standHeight;

    let moveX = 0;
    let moveZ = 0;
    if (hasMoveInput) {
      const fwdX = -Math.sin(this.yaw);
      const fwdZ = -Math.cos(this.yaw);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);
      moveX = (fwdX * inputForward + rightX * inputRight) * moveSpeed * safeDt;
      moveZ = (fwdZ * inputForward + rightZ * inputRight) * moveSpeed * safeDt;
    }

    const prevX = this.position.x;
    const prevY = this.position.y;
    const prevZ = this.position.z;

    // Sub-step horizontal & stair slope physics to eliminate corner tunneling
    const moveDist = Math.hypot(moveX, moveZ);
    const maxSubStep = PLAYER_CONFIG.radius * 0.45;
    const steps = Math.max(1, Math.ceil(moveDist / maxSubStep));
    const subDt = safeDt / steps;
    const subMoveX = moveX / steps;
    const subMoveZ = moveZ / steps;

    for (let s = 0; s < steps; s++) {
      const candidate: Vec3Like = {
        x: this.position.x + subMoveX,
        y: this.position.y,
        z: this.position.z + subMoveZ,
      };

      let resolved = resolveCylinderCollisions(
        candidate,
        PLAYER_CONFIG.radius,
        currentHeight,
        world.colliders,
      );

      const groundY = resolveGroundY(
        resolved.x,
        this.position.y,
        resolved.z,
        world.floorSlabs,
        world.slopes,
        PLAYER_CONFIG.maxStepUp,
      );

      let nextY = this.position.y;
      if (groundY >= nextY) {
        nextY = groundY;
        this.velY = 0;
        this.grounded = true;
      } else {
        const drop = nextY - groundY;
        if (this.grounded && drop <= STAIR_STICK_MAX_DROP) {
          // Stick cleanly to stair slopes when walking/sprinting downhill
          nextY = groundY;
          this.velY = 0;
        } else {
          this.velY -= PLAYER_CONFIG.gravity * subDt;
          nextY += this.velY * subDt;
          if (nextY <= groundY) {
            nextY = groundY;
            this.velY = 0;
            this.grounded = true;
          } else {
            this.grounded = false;
          }
        }
      }

      if (nextY < -4.0) {
        nextY = -4.0;
        this.velY = 0;
        this.grounded = true;
      }

      // If elevation changed noticeably (e.g. stair landing), ensure upper walls don't clip
      if (Math.abs(nextY - resolved.y) > 0.04) {
        resolved = resolveCylinderCollisions(
          { x: resolved.x, y: nextY, z: resolved.z },
          PLAYER_CONFIG.radius,
          currentHeight,
          world.colliders,
        );
      }

      this.position.x = resolved.x;
      this.position.y = nextY;
      this.position.z = resolved.z;
    }

    // Smooth large discrete step transitions visually
    const deltaY = this.position.y - prevY;
    if (deltaY > 0.08 && deltaY <= PLAYER_CONFIG.maxStepUp) {
      this.stepSmoothOffset = clamp(this.stepSmoothOffset - deltaY, -0.4, 0.4);
    }
    this.stepSmoothOffset = lerp(
      this.stepSmoothOffset,
      0,
      1 - Math.exp(-16 * safeDt),
    );

    this.floor = getFloorFromY(this.position.y);

    // Smooth eye height transition for crouching/standing/downed/stalker
    const standEye = isStalkerRole
      ? VERSUS_CONFIG.stalkerEyeHeight
      : PLAYER_CONFIG.standEyeHeight;
    const targetEyeHeight = this.downed
      ? 0.54
      : this.isCrouching
        ? PLAYER_CONFIG.crouchEyeHeight
        : standEye;
    this.currentEyeHeight = lerp(
      this.currentEyeHeight,
      targetEyeHeight,
      1 - Math.exp(-14 * safeDt),
    );

    // Actual horizontal distance moved this frame
    const actualHorizMoved = Math.hypot(
      this.position.x - prevX,
      this.position.z - prevZ,
    );
    this.isMoving = hasMoveInput && actualHorizMoved > 0.002;
    this.lastMoveSpeed = safeDt > 0 ? actualHorizMoved / safeDt : 0;

    // Organic figure-8 gait head bob, idle breathing sway & footstep sound emission
    this.breathTime += safeDt * (this.stamina < 35 ? 2.85 : 2.15);

    if (this.isMoving && this.grounded) {
      const expectedStep = Math.max(moveSpeed * safeDt, 0.0001);
      const speedRatio = clamp(actualHorizMoved / expectedStep, 0.25, 1.0);
      const strideFreq = this.isCrouching ? 2.7 : this.isSprinting ? 6.1 : 4.1;
      const bobAmpY =
        (this.isCrouching ? 0.013 : this.isSprinting ? 0.054 : 0.032) * speedRatio;
      const bobAmpX =
        (this.isCrouching ? 0.009 : this.isSprinting ? 0.028 : 0.018) * speedRatio;

      this.bobPhase = (this.bobPhase + strideFreq * safeDt) % (Math.PI * 2);
      // Weighted figure-8 Lissajous curve: crisp foot-strike dip at 2x frequency, smooth horizontal sway at 1x
      const targetBobY =
        (-Math.cos(this.bobPhase * 2) * 0.88 - Math.cos(this.bobPhase * 4) * 0.12) *
        bobAmpY;
      const targetBobX = Math.sin(this.bobPhase) * bobAmpX;
      const bobLerp = 1 - Math.exp(-16 * safeDt);
      this.bobOffsetY = lerp(this.bobOffsetY, targetBobY, bobLerp);
      this.bobOffsetX = lerp(this.bobOffsetX, targetBobX, bobLerp);

      // Crouch walking is silent (NOISE_RADII.crouchStep === 0)
      if (!this.isCrouching) {
        this.stepDistAccum += actualHorizMoved;
        const strideLength = this.isSprinting
          ? SPRINT_STRIDE_DIST
          : WALK_STRIDE_DIST;

        if (this.stepDistAccum >= strideLength) {
          this.stepDistAccum -= strideLength;
          this.callbacks.onFootstep?.(this.isSprinting);

          const soundEvent: SoundEvent = {
            type: this.isSprinting ? 'footstep_sprint' : 'footstep_walk',
            position: { ...this.position },
            floor: this.floor,
            radius: this.isSprinting
              ? NOISE_RADII.sprintStep
              : NOISE_RADII.walkStep,
            timestamp:
              typeof performance !== 'undefined'
                ? performance.now() / 1000
                : Date.now() / 1000,
          };
          this.callbacks.onEmitSound?.(soundEvent);
        }
      }
    } else {
      const targetBreathY = this.grounded
        ? Math.sin(this.breathTime) * IDLE_BREATH_AMP_Y
        : 0;
      const targetBreathX = this.grounded
        ? Math.cos(this.breathTime * 0.5) * IDLE_BREATH_AMP_X
        : 0;
      const idleLerp = 1 - Math.exp(-8.5 * safeDt);
      this.bobOffsetY = lerp(this.bobOffsetY, targetBreathY, idleLerp);
      this.bobOffsetX = lerp(this.bobOffsetX, targetBreathX, idleLerp);
      if (!hasMoveInput) {
        this.stepDistAccum = Math.min(this.stepDistAccum, 0.4);
      }
    }

    // Subtle grounded strafe roll tilt (±0.018 rad max when strafing, always 0 when still/hiding)
    const rollScale = this.isCrouching ? 0.65 : 1.0;
    const targetRoll =
      this.isMoving && this.grounded && Math.abs(inputRight) > 0.01
        ? -inputRight * MAX_STRAFE_ROLL * rollScale
        : 0;
    this.cameraRoll = lerp(
      this.cameraRoll,
      targetRoll,
      1 - Math.exp(-10 * safeDt),
    );
    if (targetRoll === 0 && Math.abs(this.cameraRoll) < 0.0001) {
      this.cameraRoll = 0;
    }

    // Under-furniture hiding detection (survivor only)
    this.underFurnitureSpot = isStalkerRole
      ? null
      : detectUnderFurnitureHideSpot(
          this.position,
          this.isCrouching,
          world.hideSpots,
        );

    this.updateDynamicFov(safeDt, false);
    this.syncCameraAndLights(safeDt, false);
  }

  public enterWardrobe(spot: HideSpot): void {
    const isBed = spot.type === 'bed';
    this.wardrobeSpot = spot;
    this.underFurnitureSpot = null;
    this.isCrouching = isBed;
    this.crouchToggled = false;
    this.isSprinting = false;
    this.isMoving = false;
    this.cameraRoll = 0;
    this.bobOffsetX = 0;
    this.bobOffsetY = 0;
    this.velY = 0;

    const floorBaseY = (spot.floor - 1) * FLOOR_HEIGHT;
    const insideRelY = spot.insidePos.y - floorBaseY;
    if (isBed) {
      // Prone eye position tucked beneath the 46cm bed frame clearance
      this.position = {
        x: spot.insidePos.x,
        y: floorBaseY,
        z: spot.insidePos.z,
      };
      this.wardrobeEyePos = {
        x: spot.insidePos.x,
        y: insideRelY >= 0.12 ? spot.insidePos.y : floorBaseY + 0.26,
        z: spot.insidePos.z,
      };
    } else if (insideRelY >= 0.7) {
      // insidePos provided as eye anchor
      this.position = {
        x: spot.insidePos.x,
        y: floorBaseY,
        z: spot.insidePos.z,
      };
      this.wardrobeEyePos = { ...spot.insidePos };
    } else {
      // insidePos provided as floor/feet anchor
      this.position = { ...spot.insidePos };
      this.wardrobeEyePos = {
        x: spot.insidePos.x,
        y: spot.insidePos.y + 1.52,
        z: spot.insidePos.z,
      };
    }

    this.floor = spot.floor;
    this.wardrobeCenterYaw = normalizeAngle(spot.lookYaw);
    this.yaw = this.wardrobeCenterYaw;
    this.pitch = isBed ? 0.04 : 0;

    this.wardrobeStartCamPos.copy(this.camera.position);
    this.wardrobeBlend = 0;
    this.syncCameraAndLights(0, true);
  }

  public exitWardrobe(): void {
    if (!this.wardrobeSpot) return;
    const spot = this.wardrobeSpot;
    this.wardrobeSpot = null;
    this.wardrobeEyePos = null;
    this.wardrobeBlend = 1;

    this.position = { ...spot.exitPos };
    this.floor = getFloorFromY(this.position.y);
    this.isCrouching = false;
    this.crouchToggled = false;
    this.cameraRoll = 0;
    this.velY = 0;
    this.grounded = true;
    this.currentEyeHeight = PLAYER_CONFIG.standEyeHeight;
    this.syncCameraAndLights(0, true);
  }

  public forcePullOutOfHide(faceTargetPos: Vec3Like): void {
    if (this.wardrobeSpot) {
      this.position = { ...this.wardrobeSpot.exitPos };
      this.wardrobeSpot = null;
      this.wardrobeEyePos = null;
      this.wardrobeBlend = 1;
    } else if (this.underFurnitureSpot) {
      this.position = { ...this.underFurnitureSpot.exitPos };
      this.underFurnitureSpot = null;
    }

    this.isCrouching = false;
    this.crouchToggled = false;
    this.isSprinting = false;
    this.isMoving = false;
    this.cameraRoll = 0;
    this.velY = 0;
    this.grounded = true;
    this.currentEyeHeight = PLAYER_CONFIG.standEyeHeight;
    this.floor = getFloorFromY(this.position.y);

    this.aimCameraAt(faceTargetPos);
    this.startDeathCamera(faceTargetPos);
  }

  public startDeathCamera(stalkerFacePos: Vec3Like): void {
    this.deathCameraActive = true;
    this.deathTargetPos = { ...stalkerFacePos };
    this.deathElapsed = 0;
    this.cameraTrauma = 1.0;
    this.isMoving = false;
    this.isSprinting = false;
    this.cameraRoll = 0;
    this.keysDown.clear();
    this.virtualMoveX = 0;
    this.virtualMoveY = 0;
    this.virtualSprint = false;
    this.mouseDragLooking = false;

    // Ensure flashlight stays lit during jump scare so the Stalker & cleaver are terrifyingly visible
    this.flashlightOn = true;
    this.aimCameraAt(stalkerFacePos);
    this.syncCameraAndLights(0, true);
  }

  public updateDeathTarget(stalkerFacePos: Vec3Like): void {
    this.deathTargetPos = { ...stalkerFacePos };
  }

  public setDowned(downed: boolean): void {
    if (this.downed === downed) return;
    this.downed = downed;
    if (downed) {
      if (this.wardrobeSpot) {
        this.exitWardrobe();
      }
      this.underFurnitureSpot = null;
      this.isCrouching = true;
      this.crouchToggled = false;
      this.isSprinting = false;
      this.cameraTrauma = 0.65;
    } else {
      this.crouchToggled = false;
      this.isCrouching = false;
      this.stamina = Math.max(this.stamina, PLAYER_CONFIG.maxStamina * 0.6);
      this.staminaExhausted = false;
    }
  }

  public isDowned(): boolean {
    return this.downed;
  }

  public setRoleProfile(role: VersusRole): void {
    this.roleProfile = role;
    if (role === 'stalker') {
      if (this.wardrobeSpot) this.exitWardrobe();
      this.underFurnitureSpot = null;
      this.crouchToggled = false;
      this.isCrouching = false;
      this.flashlightOn = true;
      this.currentEyeHeight = VERSUS_CONFIG.stalkerEyeHeight;
    } else {
      this.currentEyeHeight = PLAYER_CONFIG.standEyeHeight;
    }
    this.applyRoleLightingConfig();
    this.syncCameraAndLights(0, true);
  }

  public setSpeedMultiplier(multiplier: number): void {
    this.speedMultiplier = clamp(multiplier, 0.25, 1.8);
  }

  public setMovementLocked(locked: boolean): void {
    this.movementLocked = locked;
    if (locked) {
      this.isMoving = false;
      this.isSprinting = false;
    }
  }

  public getLastMoveSpeed(): number {
    return this.lastMoveSpeed;
  }

  public toggleFlashlight(): void {
    if (this.roleProfile === 'stalker') return;
    this.setFlashlight(!this.flashlightOn);
  }

  public setFlashlight(on: boolean): void {
    if (this.flashlightOn === on) return;
    this.flashlightOn = on;
    this.tempForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    this.updateNearFillPosition();
    this.updateFlashlightIntensity(1.0);
    this.callbacks.onFlashlightToggle?.(this.flashlightOn);
  }

  public setVirtualMove(x: number, y: number): void {
    const safeX = Number.isFinite(x) ? clamp(x, -1, 1) : 0;
    const safeY = Number.isFinite(y) ? clamp(y, -1, 1) : 0;
    const len = Math.hypot(safeX, safeY);
    if (len > 1) {
      this.virtualMoveX = safeX / len;
      this.virtualMoveY = safeY / len;
    } else {
      this.virtualMoveX = safeX;
      this.virtualMoveY = safeY;
    }
  }

  public setVirtualSprint(active: boolean): void {
    this.virtualSprint = Boolean(active);
  }

  public toggleCrouch(): void {
    if (this.deathCameraActive || this.wardrobeSpot) return;
    this.crouchToggled = !this.crouchToggled;
  }

  public setCrouch(crouch: boolean): void {
    if (this.deathCameraActive || this.wardrobeSpot || this.roleProfile === 'stalker') return;
    this.crouchToggled = crouch;
    if (crouch) {
      this.isCrouching = true;
    }
  }

  public applyLookDelta(deltaYaw: number, deltaPitch: number): void {
    if (!this.isActive || this.deathCameraActive) return;
    if (!Number.isFinite(deltaYaw) || !Number.isFinite(deltaPitch)) return;

    const prevYaw = this.yaw;
    const prevPitch = this.pitch;

    if (this.wardrobeSpot) {
      const isBed = this.wardrobeSpot.type === 'bed';
      const maxYaw = isBed ? 0.85 : WARDROBE_PEEK_YAW;
      const minPitch = isBed ? -0.14 : -WARDROBE_PEEK_PITCH;
      const maxPitch = isBed ? 0.28 : WARDROBE_PEEK_PITCH;
      const nextRelYaw = clamp(
        normalizeAngle(this.yaw + deltaYaw - this.wardrobeCenterYaw),
        -maxYaw,
        maxYaw,
      );
      this.yaw = normalizeAngle(this.wardrobeCenterYaw + nextRelYaw);
      this.pitch = clamp(this.pitch + deltaPitch, minPitch, maxPitch);
    } else {
      this.yaw = normalizeAngle(this.yaw + deltaYaw);
      this.pitch = clamp(this.pitch + deltaPitch, -MAX_PITCH, MAX_PITCH);
    }

    const appliedYaw = normalizeAngle(this.yaw - prevYaw);
    const appliedPitch = this.pitch - prevPitch;
    this.flashlightLagYaw = clamp(
      this.flashlightLagYaw + appliedYaw * 0.16,
      -0.045,
      0.045,
    );
    this.flashlightLagPitch = clamp(
      this.flashlightLagPitch - appliedPitch * 0.16,
      -0.04,
      0.04,
    );
  }

  public setSensitivity(sensitivity: number): void {
    this.sensitivity = clamp(sensitivity, 0.2, 3.0);
  }

  public getSensitivity(): number {
    return this.sensitivity;
  }

  public setYawPitch(yaw: number, pitch: number): void {
    if (this.wardrobeSpot) {
      const isBed = this.wardrobeSpot.type === 'bed';
      const maxYaw = isBed ? 0.85 : WARDROBE_PEEK_YAW;
      const minPitch = isBed ? -0.14 : -WARDROBE_PEEK_PITCH;
      const maxPitch = isBed ? 0.28 : WARDROBE_PEEK_PITCH;
      const relYaw = clamp(
        normalizeAngle(yaw - this.wardrobeCenterYaw),
        -maxYaw,
        maxYaw,
      );
      this.yaw = normalizeAngle(this.wardrobeCenterYaw + relYaw);
      this.pitch = clamp(pitch, minPitch, maxPitch);
    } else {
      this.yaw = normalizeAngle(yaw);
      this.pitch = clamp(pitch, -MAX_PITCH, MAX_PITCH);
    }
    this.syncCameraAndLights(0, true);
  }

  public startChuteSlide(landingPos: Vec3Like): boolean {
    if (this.chuteSlideActive || this.deathCameraActive || this.downed) return false;
    if (this.wardrobeSpot) this.exitWardrobe();
    this.underFurnitureSpot = null;
    this.crouchToggled = false;
    this.isCrouching = false;
    this.chuteSlideActive = true;
    this.chuteSlideProgress = 0;
    this.chuteStartPos = { ...this.position };
    this.chuteEndPos = { ...landingPos };
    this.yaw = Math.PI * 0.5; // Face West into 1F East Chapel upon landing
    this.pitch = -0.18;
    return true;
  }

  public addCameraRecoil(pitchKick: number, trauma: number): void {
    this.pitch = clamp(this.pitch + pitchKick, -MAX_PITCH, MAX_PITCH);
    this.cameraTrauma = clamp(Math.max(this.cameraTrauma, trauma), 0, 1);
  }

  public setPositionForTest(pos: Vec3Like): void {
    this.wardrobeSpot = null;
    this.wardrobeEyePos = null;
    this.underFurnitureSpot = null;
    this.chuteSlideActive = false;
    this.position = { x: pos.x, y: Math.max(-4.0, pos.y), z: pos.z };
    this.velY = 0;
    this.grounded = true;
    this.floor = getFloorFromY(this.position.y);
    this.bobOffsetX = 0;
    this.bobOffsetY = 0;
    this.breathTime = 0;
    this.cameraRoll = 0;
    this.stepSmoothOffset = 0;
    this.updateDynamicFov(0, true);
    this.syncCameraAndLights(0, true);
  }

  public resize(width: number, height: number): void {
    if (width <= 0 || height <= 0) return;
    const aspect = width / height;
    this.camera.aspect = aspect;
    this.aspectFovOffset = this.computeAspectFovOffset(aspect);
    this.updateDynamicFov(0, true);
    this.camera.updateProjectionMatrix();
  }

  private computeAspectFovOffset(aspect: number): number {
    if (aspect > 1.95) {
      // Ultra-wide mobile landscape (e.g. 844x390 / 932x430): slightly tighten vertical FOV to avoid edge distortion
      return -clamp((aspect - 1.95) * 14, 0, 5.5);
    }
    if (aspect < 1.0) {
      // Narrow mobile portrait: gently widen vertical FOV so corridors remain readable
      return clamp((1.05 - aspect) * 15, 0, 9);
    }
    return 0;
  }

  public requestPointerLock(): void {
    if (typeof this.domElement.requestPointerLock === 'function') {
      try {
        const result = this.domElement.requestPointerLock() as unknown;
        if (
          result &&
          typeof (result as Promise<void>).catch === 'function'
        ) {
          (result as Promise<void>).catch(() => {
            // Pointer lock may be blocked in automated/headless environments
          });
        }
      } catch {
        // Ignore pointer lock rejection
      }
    }
  }

  public exitPointerLock(): void {
    if (
      typeof document !== 'undefined' &&
      document.pointerLockElement === this.domElement &&
      typeof document.exitPointerLock === 'function'
    ) {
      document.exitPointerLock();
    }
  }

  public isPointerLocked(): boolean {
    return this.pointerLocked;
  }

  public getSnapshot(): PlayerSnapshot {
    const eyePos = this.computeEyePosition();
    const hidingSpotId = this.wardrobeSpot
      ? this.wardrobeSpot.id
      : this.underFurnitureSpot
        ? this.underFurnitureSpot.id
        : null;
    const hidingType = this.wardrobeSpot
      ? this.wardrobeSpot.type === 'bed'
        ? 'bed'
        : 'wardrobe'
      : this.underFurnitureSpot
        ? 'under_furniture'
        : null;

    return {
      position: { ...this.position },
      eyePosition: eyePos,
      yaw: this.yaw,
      pitch: this.pitch,
      floor: this.floor,
      isCrouching: this.isCrouching,
      isSprinting: this.isSprinting,
      isMoving: this.isMoving,
      flashlightOn: this.flashlightOn,
      stamina: this.stamina,
      maxStamina: PLAYER_CONFIG.maxStamina,
      hidingSpotId,
      hidingType,
    };
  }

  public dispose(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.handleKeyDown);
      window.removeEventListener('keyup', this.handleKeyUp);
      window.removeEventListener('mouseup', this.handleMouseUp);
      window.removeEventListener('blur', this.handleWindowBlur);
    }
    if (typeof this.domElement?.removeEventListener === 'function') {
      this.domElement.removeEventListener('mousedown', this.handleMouseDown);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('mousemove', this.handleMouseMove);
      document.removeEventListener(
        'pointerlockchange',
        this.handlePointerLockChange,
      );
    }

    this.scene.remove(this.camera);
    this.scene.remove(this.flashlight);
    this.scene.remove(this.flashlight.target);
    this.scene.remove(this.nearFillLight);
    this.flashlight.dispose();
    if (this.flashlightCookie) {
      this.flashlightCookie.dispose();
    }
    this.nearFillLight.dispose();
    this.keysDown.clear();
    this.mouseDragLooking = false;
    this.virtualMoveX = 0;
    this.virtualMoveY = 0;
    this.virtualSprint = false;
  }

  private updateDynamicFov(dt: number, snap: boolean): void {
    const baseTarget = !this.isActive
      ? BASE_FOV
      : this.wardrobeSpot || this.underFurnitureSpot || this.isCrouching
        ? CROUCH_HIDE_FOV
        : this.isSprinting
          ? SPRINT_FOV
          : BASE_FOV;
    const targetFov = baseTarget + this.aspectFovOffset;

    if (snap || dt <= 0) {
      this.currentFov = targetFov;
    } else {
      const rate = 1 - Math.exp(-8.5 * dt);
      this.currentFov = lerp(this.currentFov, targetFov, rate);
    }

    if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }
  }

  private regenerateStamina(dt: number): void {
    const regenRate =
      this.roleProfile === 'stalker'
        ? VERSUS_CONFIG.stalkerStaminaRegen
        : PLAYER_CONFIG.staminaRegenPerSec;
    if (this.stamina < PLAYER_CONFIG.maxStamina) {
      this.stamina = Math.min(
        PLAYER_CONFIG.maxStamina,
        this.stamina + regenRate * dt,
      );
    }
    if (
      this.staminaExhausted &&
      this.stamina >= PLAYER_CONFIG.staminaResumeThreshold
    ) {
      this.staminaExhausted = false;
    }
  }

  private computeEyePosition(): Vec3Like {
    if (this.wardrobeSpot && this.wardrobeEyePos) {
      return { ...this.wardrobeEyePos };
    }
    return {
      x: this.position.x,
      y: this.position.y + this.currentEyeHeight + this.stepSmoothOffset,
      z: this.position.z,
    };
  }

  private aimCameraAt(target: Vec3Like): void {
    const eye = this.computeEyePosition();
    const dx = target.x - eye.x;
    const dy = target.y - eye.y;
    const dz = target.z - eye.z;
    const horizDist = Math.hypot(dx, dz);

    this.yaw = Math.atan2(-dx, -dz);
    this.pitch = clamp(
      Math.atan2(dy, Math.max(horizDist, 0.001)),
      -MAX_PITCH,
      MAX_PITCH,
    );
  }

  private updateDeathCamera(dt: number): void {
    this.deathElapsed += dt;
    this.cameraTrauma = Math.max(0.25, this.cameraTrauma - dt * 0.65);

    if (this.deathTargetPos) {
      const eye = this.computeEyePosition();
      const dx = this.deathTargetPos.x - eye.x;
      const dy = this.deathTargetPos.y - eye.y;
      const dz = this.deathTargetPos.z - eye.z;
      const horizDist = Math.hypot(dx, dz);
      const targetYaw = Math.atan2(-dx, -dz);
      const targetPitch = clamp(
        Math.atan2(dy, Math.max(horizDist, 0.001)),
        -MAX_PITCH,
        MAX_PITCH,
      );

      const blend = 1 - Math.exp(-20 * dt);
      this.yaw = normalizeAngle(
        this.yaw + normalizeAngle(targetYaw - this.yaw) * blend,
      );
      this.pitch = lerp(this.pitch, targetPitch, blend);
    }

    const t = this.deathElapsed;
    const shakeAmt = this.cameraTrauma * this.cameraTrauma;
    const shakeYaw =
      (Math.sin(t * 63.0) * 0.045 + Math.cos(t * 41.0) * 0.025) * shakeAmt;
    const shakePitch =
      (Math.cos(t * 57.0) * 0.04 + Math.sin(t * 37.0) * 0.02) * shakeAmt;
    const shakeRoll = Math.sin(t * 49.0) * 0.16 * shakeAmt;

    // Dramatic jump-scare zoom tightening
    const targetFov = lerp(BASE_FOV, 56, clamp(t / 0.35, 0, 1));
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    const eye = this.computeEyePosition();
    this.camera.position.set(
      eye.x + Math.sin(t * 71.0) * 0.04 * shakeAmt,
      eye.y + Math.cos(t * 67.0) * 0.04 * shakeAmt,
      eye.z + Math.sin(t * 53.0) * 0.04 * shakeAmt,
    );
    this.camera.rotation.set(
      clamp(this.pitch + shakePitch, -MAX_PITCH, MAX_PITCH),
      this.yaw + shakeYaw,
      shakeRoll,
      'YXZ',
    );

    const flicker = 0.78 + 0.28 * Math.sin(t * 85.0);
    this.syncFlashlightTransform(dt, true, flicker);
  }

  private syncCameraAndLights(dt: number, snap: boolean): void {
    const eye = this.computeEyePosition();

    if (this.wardrobeSpot && this.wardrobeEyePos && this.wardrobeBlend < 1) {
      const eased = 1 - Math.pow(1 - this.wardrobeBlend, 3);
      this.tempCamPos.set(
        lerp(this.wardrobeStartCamPos.x, eye.x, eased),
        lerp(this.wardrobeStartCamPos.y, eye.y, eased),
        lerp(this.wardrobeStartCamPos.z, eye.z, eased),
      );
      this.camera.position.copy(this.tempCamPos);
    } else {
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);
      this.camera.position.set(
        eye.x + rightX * this.bobOffsetX,
        eye.y + this.bobOffsetY,
        eye.z + rightZ * this.bobOffsetX,
      );
    }

    const roll = this.isActive && !this.wardrobeSpot ? this.cameraRoll : 0;
    this.camera.rotation.set(this.pitch, this.yaw, roll, 'YXZ');
    this.syncFlashlightTransform(dt, snap, 1.0);
  }

  private syncFlashlightTransform(
    dt: number,
    snap: boolean,
    intensityMultiplier: number,
  ): void {
    this.camera.updateMatrixWorld();

    this.tempForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    this.tempRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion).normalize();
    this.tempUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();

    if (snap || dt <= 0) {
      this.flashlightDir.copy(this.tempForward);
      this.flashlightLagYaw = 0;
      this.flashlightLagPitch = 0;
      this.flashlightHandBobX = 0;
      this.flashlightHandBobY = 0;
    } else {
      const lagDecay = Math.exp(-11 * dt);
      this.flashlightLagYaw *= lagDecay;
      this.flashlightLagPitch *= lagDecay;

      const handLerp = 1 - Math.exp(-12 * dt);
      const targetHandX = this.bobOffsetX * 0.42;
      const targetHandY = this.bobOffsetY * 0.55;
      this.flashlightHandBobX = lerp(this.flashlightHandBobX, targetHandX, handLerp);
      this.flashlightHandBobY = lerp(this.flashlightHandBobY, targetHandY, handLerp);

      const followRate = 1 - Math.exp(-14.5 * dt);
      this.flashlightDir
        .lerp(this.tempForward, followRate)
        .addScaledVector(this.tempRight, clamp(-this.flashlightLagYaw * 0.14, -0.08, 0.08))
        .addScaledVector(this.tempUp, clamp(this.flashlightLagPitch * 0.12, -0.06, 0.06))
        .normalize();
    }

    // Keep flashlight origin safely inside the player's collision cylinder (r=0.36)
    // so it never clips through walls or closed doors.
    this.flashlight.position
      .copy(this.camera.position)
      .addScaledVector(this.tempRight, 0.1 + this.flashlightHandBobX)
      .addScaledVector(this.tempUp, -0.1 + this.flashlightHandBobY)
      .addScaledVector(this.tempForward, 0.03);

    this.tempTargetPos
      .copy(this.flashlight.position)
      .addScaledVector(this.flashlightDir, 8.0);
    this.flashlight.target.position.copy(this.tempTargetPos);
    this.flashlight.target.updateMatrixWorld();

    this.updateNearFillPosition();
    this.updateFlashlightIntensity(intensityMultiplier);
  }

  private updateNearFillPosition(): void {
    if (this.flashlightOn) {
      this.nearFillLight.position
        .copy(this.camera.position)
        .addScaledVector(this.tempForward, 0.45);
    } else {
      this.nearFillLight.position.copy(this.camera.position);
    }
  }

  private applyRoleLightingConfig(): void {
    if (this.roleProfile === 'stalker') {
      // Reuse the single shadow-casting spotlight as sinister predatory dark-vision
      // (strictly 1 shadow light in scene!)
      this.flashlight.color.setHex(0xffd6cc);
      this.flashlight.angle = Math.PI / 2.55;
      this.flashlight.penumbra = 0.72;
      this.flashlight.distance = 36;
      this.flashlight.decay = 1.05;
      this.flashlight.map = null;
    } else {
      this.flashlight.color.setHex(0xfff5e4);
      this.flashlight.angle = Math.PI / 3.5;
      this.flashlight.penumbra = 0.38;
      this.flashlight.distance = 34;
      this.flashlight.decay = 1.15;
      this.flashlight.map = this.flashlightCookie;
    }
  }

  private updateFlashlightIntensity(multiplier: number): void {
    if (this.roleProfile === 'stalker') {
      this.flashlight.visible = true;
      this.flashlight.intensity = 42 * multiplier;
      this.nearFillLight.color.setHex(0xb8787a);
      this.nearFillLight.intensity = 4.8 * multiplier;
      this.nearFillLight.distance = 16.5;
      this.nearFillLight.decay = 1.25;
      return;
    }
    if (this.flashlightOn) {
      this.flashlight.visible = true;
      this.flashlight.intensity = FLASHLIGHT_ON_INTENSITY * multiplier;
      this.nearFillLight.color.setHex(0xe2d0b4);
      this.nearFillLight.intensity = 5.2 * multiplier;
      this.nearFillLight.distance = 12.5;
      this.nearFillLight.decay = 1.35;
    } else {
      this.flashlight.visible = false;
      this.flashlight.intensity = 0;
      this.nearFillLight.color.setHex(0x647ca8);
      this.nearFillLight.intensity = 2.6;
      this.nearFillLight.distance = 9.5;
      this.nearFillLight.decay = 1.45;
    }
  }
}
