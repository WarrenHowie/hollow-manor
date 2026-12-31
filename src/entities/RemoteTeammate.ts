import * as THREE from 'three';
import { PLAYER_CONFIG } from '../core/constants.ts';
import { clamp, lerp, lerpAngle } from '../core/math.ts';
import type { FloorNumber, PlayerSnapshot, Vec3Like } from '../core/types.ts';
import type { PlayerPosePayload } from '../net/protocol.ts';

function createFlashlightConeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0.0, 'rgba(255, 240, 206, 0.36)');
    grad.addColorStop(0.38, 'rgba(255, 224, 174, 0.14)');
    grad.addColorStop(1.0, 'rgba(255, 210, 150, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural 3D survivor entity representing the remote co-op teammate.
 * - Distinct explorer silhouette (slate-teal coat + ochre scarf) so players never
 *   confuse their teammate with the towering dark Stalker.
 * - Uses a non-shadow-casting PointLight + translucent volumetric cone for the teammate's
 *   flashlight so the scene strictly maintains only 1 shadow-casting light (60 FPS budget).
 * - Smoothly interpolates 15-20Hz network pose packets and animates walk/crouch/downed states.
 */
export class RemoteTeammate {
  public readonly mesh: THREE.Group;

  private readonly bodyPivot: THREE.Group;
  private readonly headGroup: THREE.Group;
  private readonly leftArmPivot: THREE.Group;
  private readonly rightArmPivot: THREE.Group;
  private readonly leftLegPivot: THREE.Group;
  private readonly rightLegPivot: THREE.Group;
  private readonly flashlightBeam: THREE.Mesh;
  private readonly flashlightLensMat: THREE.MeshStandardMaterial;
  private readonly flashlightGlow: THREE.PointLight;
  private readonly downedRing: THREE.Mesh;
  private readonly downedRingMat: THREE.MeshBasicMaterial;

  // Dynamic floating nameplate sprite
  private readonly nameplateCanvas: HTMLCanvasElement;
  private readonly nameplateCtx: CanvasRenderingContext2D | null;
  private readonly nameplateTex: THREE.CanvasTexture;
  private readonly nameplateSprite: THREE.Sprite;
  private lastNameplateKey = '';

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly textures: THREE.Texture[] = [];

  // Network state & interpolation targets
  public peerId: string | null = null;
  public displayName = '队友';
  private active = false;
  private hasReceivedPose = false;

  private currentPos: Vec3Like = { x: 0.65, y: 0, z: 5.5 };
  private targetPos: Vec3Like = { x: 0.65, y: 0, z: 5.5 };
  private currentYaw = Math.PI;
  private targetYaw = Math.PI;
  private currentPitch = 0;
  private targetPitch = 0;
  private currentFloor: FloorNumber = 1;
  private isCrouching = false;
  private isSprinting = false;
  private isMoving = false;
  private flashlightOn = true;
  private hidingSpotId: string | null = null;
  private hidingType: 'wardrobe' | 'bed' | 'under_furniture' | null = null;
  private isDowned = false;
  private bleedoutRemaining = 45;
  private speaking = false;
  private nameplateVisible = true;
  private touchMode = false;
  private injured = false;
  private crouchBlend = 0;
  private downedBlend = 0;
  private walkPhase = 0;
  private pulseTime = 0;

  constructor() {
    this.mesh = new THREE.Group();
    this.mesh.name = 'remote_teammate';
    this.mesh.visible = false;

    const coatMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x253844,
        roughness: 0.91,
        metalness: 0.04,
      })
    );
    const coatTrimMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1a262f,
        roughness: 0.92,
        metalness: 0.06,
      })
    );
    const scarfMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa96f2d,
        emissive: new THREE.Color(0x1f1104),
        emissiveIntensity: 0.2,
        roughness: 0.94,
        metalness: 0.02,
      })
    );
    const trousersMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1f2228,
        roughness: 0.92,
        metalness: 0.04,
      })
    );
    const bootMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x241710,
        roughness: 0.76,
        metalness: 0.1,
      })
    );
    const skinMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa9826a,
        roughness: 0.84,
        metalness: 0.02,
      })
    );
    const hairMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1b1512,
        roughness: 0.88,
        metalness: 0.05,
      })
    );
    const leatherMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3e2817,
        roughness: 0.72,
        metalness: 0.14,
      })
    );
    const brassMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb5893a,
        roughness: 0.36,
        metalness: 0.82,
      })
    );

    this.bodyPivot = new THREE.Group();
    this.mesh.add(this.bodyPivot);

    // Legs (pivoted at hip y = 0.84)
    const legGeo = this.trackGeo(new THREE.CylinderGeometry(0.088, 0.072, 0.72, 10));
    const bootGeo = this.trackGeo(new THREE.BoxGeometry(0.14, 0.13, 0.24));

    const buildLeg = (side: -1 | 1): THREE.Group => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.13, 0.84, 0);
      const leg = new THREE.Mesh(legGeo, trousersMat);
      leg.position.y = -0.36;
      leg.receiveShadow = true;
      pivot.add(leg);

      const boot = new THREE.Mesh(bootGeo, bootMat);
      boot.position.set(0, -0.76, -0.035);
      pivot.add(boot);
      return pivot;
    };

    this.leftLegPivot = buildLeg(-1);
    this.rightLegPivot = buildLeg(1);
    this.bodyPivot.add(this.leftLegPivot, this.rightLegPivot);

    // Torso coat
    const torso = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.21, 0.24, 0.64, 12)),
      coatMat
    );
    torso.position.y = 1.14;
    torso.scale.set(1.06, 1.0, 0.76);
    torso.receiveShadow = true;
    this.bodyPivot.add(torso);

    // Coat lower hem / skirt
    const coatHem = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.23, 0.27, 0.26, 12)),
      coatTrimMat
    );
    coatHem.position.y = 0.76;
    coatHem.scale.set(1.05, 1.0, 0.78);
    this.bodyPivot.add(coatHem);

    // Leather belt & satchel strap across chest
    const belt = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.228, 0.228, 0.065, 12)),
      leatherMat
    );
    belt.position.y = 0.91;
    belt.scale.set(1.06, 1.0, 0.78);
    this.bodyPivot.add(belt);

    const strap = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.055, 0.68, 0.34)),
      leatherMat
    );
    strap.position.set(0, 1.14, 0);
    strap.rotation.z = 0.44;
    this.bodyPivot.add(strap);

    // Warm ochre wool scarf around collar (easy friend recognition in dim lighting)
    const scarfCollar = new THREE.Mesh(
      this.trackGeo(new THREE.TorusGeometry(0.145, 0.048, 8, 16)),
      scarfMat
    );
    scarfCollar.rotation.x = Math.PI * 0.5;
    scarfCollar.position.y = 1.44;
    this.bodyPivot.add(scarfCollar);

    const scarfTail = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.09, 0.28, 0.04)),
      scarfMat
    );
    scarfTail.position.set(-0.08, 1.29, -0.17);
    scarfTail.rotation.z = 0.12;
    this.bodyPivot.add(scarfTail);

    // Head group (faces -Z in local space to match Three.js camera yaw convention!)
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 1.59, 0);
    this.bodyPivot.add(this.headGroup);

    const head = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.145, 14, 12)),
      skinMat
    );
    head.scale.set(0.92, 1.06, 0.96);
    this.headGroup.add(head);

    const hairCap = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.152, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58)),
      hairMat
    );
    hairCap.position.y = 0.015;
    hairCap.rotation.x = 0.2;
    this.headGroup.add(hairCap);

    // Subtle dark eyes facing -Z
    const eyeGeo = this.trackGeo(new THREE.SphereGeometry(0.016, 6, 6));
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeo, hairMat);
      eye.position.set(side * 0.046, 0.015, -0.126);
      this.headGroup.add(eye);
    }

    // Left arm with sculpted rounded shoulder joint
    const shoulderGeo = this.trackGeo(new THREE.SphereGeometry(0.072, 10, 8));
    const armGeo = this.trackGeo(new THREE.CylinderGeometry(0.06, 0.05, 0.54, 10));
    const handGeo = this.trackGeo(new THREE.SphereGeometry(0.048, 8, 8));

    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(-0.26, 1.38, 0);
    const leftShoulder = new THREE.Mesh(shoulderGeo, coatMat);
    const leftArm = new THREE.Mesh(armGeo, coatMat);
    leftArm.position.y = -0.26;
    const leftHand = new THREE.Mesh(handGeo, skinMat);
    leftHand.position.y = -0.54;
    this.leftArmPivot.add(leftShoulder, leftArm, leftHand);
    this.bodyPivot.add(this.leftArmPivot);

    // Right arm holding vintage brass flashlight aimed along -Z
    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(0.26, 1.38, 0);
    const rightShoulder = new THREE.Mesh(shoulderGeo, coatMat);
    const rightArm = new THREE.Mesh(armGeo, coatMat);
    rightArm.position.y = -0.22;
    rightArm.rotation.x = 0.72;
    rightArm.position.z = -0.14;
    const rightHand = new THREE.Mesh(handGeo, skinMat);
    rightHand.position.set(0, -0.36, -0.36);
    this.rightArmPivot.add(rightShoulder, rightArm, rightHand);

    const torchBody = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.026, 0.022, 0.22, 10)),
      brassMat
    );
    torchBody.rotation.x = Math.PI * 0.5;
    torchBody.position.set(0, -0.36, -0.45);
    this.rightArmPivot.add(torchBody);

    this.flashlightLensMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfff4d6,
        emissive: new THREE.Color(0xffe1a8),
        emissiveIntensity: 2.0,
        roughness: 0.2,
      })
    );
    const torchLens = new THREE.Mesh(
      this.trackGeo(new THREE.CircleGeometry(0.026, 10)),
      this.flashlightLensMat
    );
    torchLens.rotation.y = Math.PI;
    torchLens.position.set(0, -0.36, -0.562);
    this.rightArmPivot.add(torchLens);

    // Volumetric soft additive cone pointing forward along -Z
    const coneTex = createFlashlightConeTexture();
    this.textures.push(coneTex);
    const coneMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        map: coneTex,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const coneGeo = this.trackGeo(new THREE.ConeGeometry(0.76, 3.6, 16, 1, true));
    // Align cone tip at z = 0 extending along -Z
    coneGeo.translate(0, -1.8, 0);
    coneGeo.rotateX(Math.PI * 0.5);
    this.flashlightBeam = new THREE.Mesh(coneGeo, coneMat);
    this.flashlightBeam.position.set(0, -0.36, -0.57);
    this.rightArmPivot.add(this.flashlightBeam);

    // Non-shadow-casting warm illumination ahead of teammate's flashlight (strictly castShadow = false!)
    this.flashlightGlow = new THREE.PointLight(0xffe4b8, 1.85, 6.2, 1.7);
    this.flashlightGlow.castShadow = false;
    this.flashlightGlow.visible = false;
    this.flashlightGlow.position.set(0, -0.34, -1.55);
    this.rightArmPivot.add(this.flashlightGlow);

    this.bodyPivot.add(this.rightArmPivot);

    // Downed crimson rescue ring on floor
    this.downedRingMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xd9303b,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.downedRing = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(0.46, 0.62, 24)),
      this.downedRingMat
    );
    this.downedRing.rotation.x = -Math.PI * 0.5;
    this.downedRing.position.y = 0.04;
    this.downedRing.visible = false;
    this.mesh.add(this.downedRing);

    // Floating Canvas Sprite Nameplate
    this.nameplateCanvas = document.createElement('canvas');
    this.nameplateCanvas.width = 320;
    this.nameplateCanvas.height = 84;
    this.nameplateCtx = this.nameplateCanvas.getContext('2d');
    this.nameplateTex = new THREE.CanvasTexture(this.nameplateCanvas);
    this.nameplateTex.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(this.nameplateTex);

    const spriteMat = this.trackMat(
      new THREE.SpriteMaterial({
        map: this.nameplateTex,
        transparent: true,
        depthTest: true,
        depthWrite: false,
      })
    );
    this.nameplateSprite = new THREE.Sprite(spriteMat);
    this.nameplateSprite.scale.set(0.92, 0.24, 1);
    this.nameplateSprite.position.set(0, 1.98, 0);
    this.mesh.add(this.nameplateSprite);

    this.redrawNameplate();
  }

  public setActive(active: boolean, peerId: string | null = null, displayName = '队友'): void {
    this.active = active;
    this.peerId = peerId;
    this.displayName = displayName || '队友';
    this.mesh.visible = active;
    if (!active) {
      this.hasReceivedPose = false;
      this.isDowned = false;
      this.injured = false;
      this.speaking = false;
      this.hidingSpotId = null;
      this.hidingType = null;
      this.downedRing.visible = false;
      this.flashlightGlow.visible = false;
      this.flashlightGlow.intensity = 0;
    } else {
      this.nameplateSprite.visible = this.nameplateVisible;
      this.redrawNameplate();
    }
  }

  public setNameplateVisible(visible: boolean): void {
    this.nameplateVisible = visible;
    this.nameplateSprite.visible = visible;
  }

  public setTouchMode(enabled: boolean): void {
    const next = Boolean(enabled);
    if (this.touchMode === next) return;
    this.touchMode = next;
    this.redrawNameplate();
  }

  public setInjured(injured: boolean): void {
    this.injured = injured;
  }

  public setSpawnPosition(pos: Vec3Like, yaw: number): void {
    this.currentPos = { ...pos };
    this.targetPos = { ...pos };
    this.currentYaw = yaw;
    this.targetYaw = yaw;
    this.currentPitch = 0;
    this.targetPitch = 0;
    this.currentFloor = 1;
    this.isDowned = false;
    this.bleedoutRemaining = 45;
    this.hidingSpotId = null;
    this.hidingType = null;
    this.mesh.position.set(pos.x, pos.y, pos.z);
    this.mesh.rotation.y = yaw;
    this.hasReceivedPose = true;
    this.redrawNameplate();
  }

  public applyNetworkPose(pose: PlayerPosePayload): void {
    if (!this.active) return;
    const prevDist = Math.hypot(
      pose.position.x - this.currentPos.x,
      pose.position.y - this.currentPos.y,
      pose.position.z - this.currentPos.z
    );
    if (!this.hasReceivedPose || prevDist > 2.2) {
      this.currentPos = { ...pose.position };
      this.currentYaw = pose.yaw;
      this.currentPitch = pose.pitch;
      this.mesh.position.set(this.currentPos.x, this.currentPos.y, this.currentPos.z);
      this.mesh.rotation.y = this.currentYaw;
      this.hasReceivedPose = true;
    }
    this.targetPos = { ...pose.position };
    this.targetYaw = pose.yaw;
    this.targetPitch = pose.pitch;
    this.currentFloor = pose.floor;
    this.isCrouching = pose.isCrouching;
    this.isSprinting = pose.isSprinting;
    this.isMoving = pose.isMoving;
    this.flashlightOn = pose.flashlightOn;
    this.hidingSpotId = pose.hidingSpotId;
    this.hidingType = pose.hidingType;
    this.isDowned = pose.isDowned;
    this.bleedoutRemaining = pose.bleedoutRemaining;
    this.speaking = pose.speaking;
  }

  public setDownedState(downed: boolean, bleedoutRemaining: number): void {
    this.isDowned = downed;
    this.bleedoutRemaining = bleedoutRemaining;
    this.redrawNameplate();
  }

  public setSpeaking(speaking: boolean): void {
    if (this.speaking !== speaking) {
      this.speaking = speaking;
      this.redrawNameplate();
    }
  }

  public getPosition(): Vec3Like {
    return { ...this.currentPos };
  }

  public getFloor(): FloorNumber {
    return this.currentFloor;
  }

  public isActive(): boolean {
    return this.active;
  }

  public getIsDowned(): boolean {
    return this.isDowned;
  }

  public getBleedoutRemaining(): number {
    return this.bleedoutRemaining;
  }

  /**
   * Produces a PlayerSnapshot compatible with StalkerAI dual-player perception.
   */
  public getPlayerSnapshot(): PlayerSnapshot {
    const eyeHeight = this.isDowned
      ? 0.55
      : this.isCrouching
        ? PLAYER_CONFIG.crouchEyeHeight
        : PLAYER_CONFIG.standEyeHeight;
    return {
      position: { ...this.currentPos },
      eyePosition: {
        x: this.currentPos.x,
        y: this.currentPos.y + eyeHeight,
        z: this.currentPos.z,
      },
      yaw: this.currentYaw,
      pitch: this.currentPitch,
      floor: this.currentFloor,
      isCrouching: this.isCrouching || this.isDowned,
      isSprinting: this.isSprinting && !this.isDowned,
      isMoving: this.isMoving,
      flashlightOn: this.flashlightOn && !this.isDowned,
      stamina: 100,
      maxStamina: 100,
      hidingSpotId: this.hidingSpotId,
      hidingType: this.hidingType,
    };
  }

  public update(dt: number): void {
    if (!this.active) return;
    const safeDt = clamp(dt, 0, 0.5);
    this.pulseTime += safeDt;

    const posAlpha = 1 - Math.exp(-15 * safeDt);
    const prevX = this.currentPos.x;
    const prevZ = this.currentPos.z;
    this.currentPos.x = lerp(this.currentPos.x, this.targetPos.x, posAlpha);
    this.currentPos.y = lerp(this.currentPos.y, this.targetPos.y, posAlpha);
    this.currentPos.z = lerp(this.currentPos.z, this.targetPos.z, posAlpha);
    this.currentYaw = lerpAngle(this.currentYaw, this.targetYaw, 1 - Math.exp(-16 * safeDt));
    this.currentPitch = lerp(this.currentPitch, this.targetPitch, 1 - Math.exp(-16 * safeDt));

    const movedHoriz = Math.hypot(this.currentPos.x - prevX, this.currentPos.z - prevZ) / Math.max(safeDt, 0.001);
    const walking = this.isMoving || movedHoriz > 0.18;

    this.mesh.position.set(this.currentPos.x, this.currentPos.y, this.currentPos.z);
    this.mesh.rotation.y = this.currentYaw;

    // Smooth crouch and downed posture blends
    this.crouchBlend = lerp(this.crouchBlend, this.isCrouching ? 1 : 0, 1 - Math.exp(-10 * safeDt));
    this.downedBlend = lerp(this.downedBlend, this.isDowned ? 1 : 0, 1 - Math.exp(-9 * safeDt));

    if (walking && !this.isDowned) {
      const freq = this.isSprinting ? 10.5 : this.isCrouching ? 5.8 : 7.4;
      this.walkPhase += safeDt * freq;
    }

    const stride = walking && !this.isDowned ? Math.sin(this.walkPhase) : 0;
    const strideAmp = this.isSprinting ? 0.56 : this.isCrouching ? 0.28 : 0.42;

    // Hide body cleanly when inside closed wardrobe or under bed
    const insideConcealedHide = this.hidingType === 'wardrobe' || this.hidingType === 'bed';
    this.bodyPivot.visible = !insideConcealedHide;

    // Posture transform
    const crouchDrop = this.crouchBlend * 0.32;
    const downedDrop = this.downedBlend * 0.62;
    const bob = walking && !this.isDowned ? Math.abs(Math.cos(this.walkPhase)) * 0.032 : Math.sin(this.pulseTime * 2.1) * 0.01;
    this.bodyPivot.position.y = -Math.max(crouchDrop, downedDrop) + bob;
    this.bodyPivot.rotation.x = this.downedBlend * 0.68;

    // Limbs
    this.leftLegPivot.rotation.x = this.isDowned ? -1.1 : stride * strideAmp;
    this.rightLegPivot.rotation.x = this.isDowned ? -0.9 : -stride * strideAmp;
    this.leftArmPivot.rotation.x = this.isDowned ? -0.6 : -stride * strideAmp * 0.65;
    this.rightArmPivot.rotation.x = this.isDowned
      ? -0.4
      : clamp(this.currentPitch * 0.85, -0.75, 0.75) + stride * 0.06;
    this.headGroup.rotation.x = clamp(this.currentPitch * 0.65, -0.5, 0.5);

    // Flashlight visibility (off while hiding or downed)
    const beamActive = this.flashlightOn && !this.isDowned && !insideConcealedHide;
    this.flashlightBeam.visible = beamActive;
    this.flashlightGlow.visible = beamActive;
    this.flashlightGlow.intensity = beamActive ? 1.85 : 0;
    this.flashlightLensMat.emissiveIntensity = beamActive ? 2.1 : 0.05;

    // Downed or injured pulsing crimson floor indicator
    this.downedRing.visible = this.isDowned || (this.injured && !insideConcealedHide);
    if (this.isDowned) {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 5.2);
      const scale = 0.92 + pulse * 0.24;
      this.downedRing.scale.set(scale, scale, 1);
      this.downedRingMat.opacity = 0.48 + pulse * 0.44;
    } else if (this.injured && !insideConcealedHide) {
      const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 3.8);
      const scale = 0.72 + pulse * 0.14;
      this.downedRing.scale.set(scale, scale, 1);
      this.downedRingMat.opacity = 0.22 + pulse * 0.2;
    }

    // Floating nameplate height + throttled redraw
    this.nameplateSprite.visible = this.nameplateVisible;
    if (this.nameplateVisible) {
      this.nameplateSprite.position.y = this.isDowned
        ? 1.18
        : insideConcealedHide
          ? 1.5
          : lerp(2.04, 1.52, this.crouchBlend);
      this.redrawNameplate();
    }
  }

  public dispose(): void {
    for (const geo of this.geometries) geo.dispose();
    for (const mat of this.materials) mat.dispose();
    for (const tex of this.textures) tex.dispose();
  }

  private redrawNameplate(): void {
    const secs = Math.max(0, Math.ceil(this.bleedoutRemaining));
    const key = `${this.displayName}|${this.isDowned ? `D${secs}` : 'A'}|${this.speaking ? 'S' : 'Q'}|${this.hidingType ?? 'N'}|${this.touchMode ? 'T' : 'K'}`;
    if (key === this.lastNameplateKey) return;
    this.lastNameplateKey = key;

    const ctx = this.nameplateCtx;
    if (!ctx) return;
    const w = this.nameplateCanvas.width;
    const h = this.nameplateCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = this.isDowned
      ? 'rgba(130, 18, 28, 0.88)'
      : this.speaking
        ? 'rgba(20, 62, 48, 0.86)'
        : 'rgba(16, 18, 24, 0.76)';
    const border = this.isDowned
      ? '#ff6b78'
      : this.speaking
        ? '#5eead4'
        : 'rgba(232, 198, 134, 0.55)';

    // Rounded pill card
    const r = 16;
    ctx.beginPath();
    ctx.roundRect(10, 10, w - 20, h - 20, r);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = border;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (this.isDowned) {
      ctx.font = '700 22px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#ffe5e7';
      const rescueText = this.touchMode
        ? `倒地呼救 ${secs}s · 点击交互救援`
        : `倒地呼救 ${secs}s · [E] 救援`;
      ctx.fillText(rescueText, w * 0.5, h * 0.5);
    } else {
      const prefix = this.speaking ? '🎙 ' : this.hidingType ? '👁 躲藏 · ' : '';
      ctx.font = '600 24px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = this.speaking ? '#ccfbf1' : '#f4ead7';
      ctx.fillText(`${prefix}${this.displayName}`, w * 0.5, h * 0.5);
    }

    this.nameplateTex.needsUpdate = true;
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.geometries.push(geo);
    return geo;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.materials.push(mat);
    return mat;
  }
}
