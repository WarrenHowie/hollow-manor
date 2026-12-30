import * as THREE from 'three';
import { clamp } from '../core/math.ts';
import type { WeaponItemId } from '../core/types.ts';

/**
 * First-person procedural weapon viewmodel for Survivors carrying either
 * the Antique Tranquilizer Crossbow or the Double-Barrel Shotgun.
 * Zero external assets, zero extra shadow lights.
 */
export class WeaponViewModel {
  public readonly root: THREE.Group;

  private readonly crossbowGroup: THREE.Group;
  private readonly crossbowBoltMesh: THREE.Group;
  private readonly shotgunGroup: THREE.Group;
  private readonly muzzleFlashMesh: THREE.Mesh;

  private activeWeapon: WeaponItemId | null = null;
  private hasAmmo = true;
  private recoil = 0;
  private flashTimer = 0;
  private bobPhase = 0;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor(camera: THREE.Camera) {
    this.root = new THREE.Group();
    this.root.name = 'survivor_weapon_viewmodel';
    this.root.visible = false;

    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x2c190e,
      roughness: 0.86,
      metalness: 0.06,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x2c323b,
      roughness: 0.36,
      metalness: 0.86,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xa67f36,
      roughness: 0.34,
      metalness: 0.86,
    });
    const stringMat = new THREE.MeshStandardMaterial({
      color: 0x9b8b74,
      roughness: 0.88,
      metalness: 0.04,
    });
    const dartMat = new THREE.MeshStandardMaterial({
      color: 0x38d892,
      emissive: new THREE.Color(0x188854),
      emissiveIntensity: 0.75,
      roughness: 0.25,
      metalness: 0.4,
    });
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffb84d,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.materials.push(walnutMat, steelMat, brassMat, stringMat, dartMat, flashMat);

    const addPart = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      rx = 0,
      ry = 0,
      rz = 0,
    ): THREE.Mesh => {
      this.geometries.push(geo);
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      m.castShadow = false;
      m.receiveShadow = false;
      parent.add(m);
      return m;
    };

    // === 1. Antique Tranquilizer Crossbow ===
    this.crossbowGroup = new THREE.Group();
    this.crossbowGroup.position.set(0.24, -0.22, -0.44);
    // Main carved walnut tiller stock
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.052, 0.058, 0.44), walnutMat, 0, 0, 0.02);
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.046, 0.11, 0.055), walnutMat, 0, -0.06, 0.14, 0.28, 0, 0);
    // Brass rail groove & sight
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.03, 0.012, 0.36), brassMat, 0, 0.032, -0.02);
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.01, 0.028, 0.01), brassMat, 0, 0.048, -0.17);
    // Curved steel prod bow arms
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.22, 0.018, 0.026), steelMat, -0.105, 0.024, -0.16, 0, 0.34, 0);
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.22, 0.018, 0.026), steelMat, 0.105, 0.024, -0.16, 0, -0.34, 0);
    // Drawn bowstring: horizontal chords connecting exact recurve prod tips (±0.208, -0.123) to latch (0, +0.04)
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.264, 0.0045, 0.0045), stringMat, -0.104, 0.034, -0.0415, 0, -0.665, 0);
    addPart(this.crossbowGroup, new THREE.BoxGeometry(0.264, 0.0045, 0.0045), stringMat, 0.104, 0.034, -0.0415, 0, 0.665, 0);

    // Loaded tranquilizer bolt (toggles visibility with ammo)
    this.crossbowBoltMesh = new THREE.Group();
    addPart(this.crossbowBoltMesh, new THREE.CylinderGeometry(0.006, 0.006, 0.32, 6), steelMat, 0, 0.042, -0.08, Math.PI * 0.5, 0, 0);
    addPart(this.crossbowBoltMesh, new THREE.ConeGeometry(0.012, 0.048, 6), dartMat, 0, 0.042, -0.25, -Math.PI * 0.5, 0, 0);
    addPart(this.crossbowBoltMesh, new THREE.BoxGeometry(0.036, 0.004, 0.05), dartMat, 0, 0.042, 0.05);
    this.crossbowGroup.add(this.crossbowBoltMesh);
    this.root.add(this.crossbowGroup);

    // === 2. Antique Double-Barrel Shotgun ===
    this.shotgunGroup = new THREE.Group();
    this.shotgunGroup.position.set(0.25, -0.23, -0.42);
    // Twin side-by-side blued-steel barrels
    const barrelGeo = new THREE.CylinderGeometry(0.0165, 0.0175, 0.52, 10);
    addPart(this.shotgunGroup, barrelGeo, steelMat, -0.018, 0.022, -0.14, Math.PI * 0.5, 0, 0);
    addPart(this.shotgunGroup, barrelGeo, steelMat, 0.018, 0.022, -0.14, Math.PI * 0.5, 0, 0);
    // Center sight rib & brass bead
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.012, 0.01, 0.5), steelMat, 0, 0.036, -0.14);
    addPart(this.shotgunGroup, new THREE.SphereGeometry(0.006, 6, 6), brassMat, 0, 0.044, -0.385);
    // Walnut forend & breech receiver + dual hammers + stock grip
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.064, 0.042, 0.22), walnutMat, 0, -0.004, -0.12);
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.068, 0.058, 0.14), steelMat, 0, 0.01, 0.14);
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.052, 0.072, 0.24), walnutMat, 0, -0.032, 0.29, 0.24, 0, 0);
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.012, 0.032, 0.02), brassMat, -0.022, 0.044, 0.17, -0.35, 0, 0);
    addPart(this.shotgunGroup, new THREE.BoxGeometry(0.012, 0.032, 0.02), brassMat, 0.022, 0.044, 0.17, -0.35, 0, 0);

    // Procedural muzzle flash cone (instant burst on fire, zero extra light!)
    const flashGeo = new THREE.ConeGeometry(0.11, 0.28, 7);
    this.geometries.push(flashGeo);
    this.muzzleFlashMesh = new THREE.Mesh(flashGeo, flashMat);
    this.muzzleFlashMesh.position.set(0, 0.022, -0.52);
    this.muzzleFlashMesh.rotation.x = -Math.PI * 0.5;
    this.muzzleFlashMesh.visible = false;
    this.shotgunGroup.add(this.muzzleFlashMesh);

    this.root.add(this.shotgunGroup);
    camera.add(this.root);
  }

  public setWeapon(weapon: WeaponItemId | null, ammo: number): void {
    this.activeWeapon = weapon;
    this.hasAmmo = ammo > 0;
    this.root.visible = weapon !== null;
    this.crossbowGroup.visible = weapon === 'crossbow';
    this.shotgunGroup.visible = weapon === 'shotgun';
    this.crossbowBoltMesh.visible = weapon === 'crossbow' && ammo > 0;
  }

  public triggerFire(weapon: WeaponItemId): void {
    this.recoil = weapon === 'shotgun' ? 1.0 : 0.55;
    if (weapon === 'shotgun') {
      this.flashTimer = 0.085;
      this.muzzleFlashMesh.visible = true;
      this.muzzleFlashMesh.rotation.z = Math.random() * Math.PI * 2;
    }
  }

  public update(dt: number, isMoving: boolean, isSprinting: boolean): void {
    if (!this.root.visible || !this.activeWeapon) return;
    const step = clamp(dt, 0, 0.1);

    if (isMoving) {
      this.bobPhase += step * (isSprinting ? 10.5 : 6.4);
    } else {
      this.bobPhase += step * 1.4;
    }

    const bobAmp = isMoving ? (isSprinting ? 0.015 : 0.0085) : 0.0025;
    const bobX = Math.cos(this.bobPhase * 0.5) * bobAmp;
    const bobY = Math.abs(Math.sin(this.bobPhase)) * bobAmp * -0.9;

    if (this.recoil > 0) {
      this.recoil = Math.max(0, this.recoil - step * 3.4);
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - step);
      const s = 0.8 + (this.flashTimer / 0.085) * 0.65;
      this.muzzleFlashMesh.scale.set(s, s, s);
      if (this.flashTimer <= 0) {
        this.muzzleFlashMesh.visible = false;
      }
    }

    const kick = this.recoil * this.recoil;
    const emptyTilt = this.hasAmmo ? 0 : -0.14;
    const targetGroup =
      this.activeWeapon === 'crossbow' ? this.crossbowGroup : this.shotgunGroup;
    const baseX = this.activeWeapon === 'crossbow' ? 0.24 : 0.25;
    const baseY = this.activeWeapon === 'crossbow' ? -0.22 : -0.23;
    const baseZ = this.activeWeapon === 'crossbow' ? -0.44 : -0.42;

    targetGroup.position.set(baseX + bobX, baseY + bobY + kick * 0.035, baseZ + kick * 0.11);
    targetGroup.rotation.set(kick * 0.34 + emptyTilt, -bobX * 0.5, kick * 0.06);
  }

  public dispose(): void {
    this.root.removeFromParent();
    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
  }
}
