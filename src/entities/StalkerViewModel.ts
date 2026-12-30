import * as THREE from 'three';
import { clamp, lerp } from '../core/math.ts';

function createFirstPersonBladeTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, '#181b20');
  grad.addColorStop(0.42, '#343a42');
  grad.addColorStop(0.76, '#5e6670');
  grad.addColorStop(1.0, '#96a0aa');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Heavy forged hammer patina, rust patches & dark crimson blood crusts
  ctx.fillStyle = 'rgba(72, 30, 14, 0.58)';
  ctx.fillRect(8, 14, 52, 42);
  ctx.fillRect(70, 26, 38, 46);

  ctx.fillStyle = 'rgba(98, 8, 10, 0.88)';
  ctx.beginPath();
  ctx.ellipse(90, 104, 32, 22, -0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(44, 112, 26, 16, 0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(148, 14, 18, 0.72)';
  ctx.fillRect(18, 114, 96, 14);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural first-person butcher cleaver viewmodel attached to the human Stalker's camera.
 * Zero external assets, zero shadow casting, negligible draw-call impact.
 */
export class StalkerViewModel {
  public readonly root: THREE.Group;

  private readonly swingPivot: THREE.Group;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly textures: THREE.Texture[] = [];

  private visible = false;
  private bobTime = 0;
  private swingActive = false;
  private swingTime = 0;
  private readonly swingDuration = 0.52;

  constructor(camera: THREE.Camera) {
    this.root = new THREE.Group();
    this.root.name = 'stalker_fp_viewmodel';
    this.root.visible = false;

    this.swingPivot = new THREE.Group();
    this.swingPivot.position.set(0.28, -0.27, -0.49);
    this.root.add(this.swingPivot);

    const bladeTex = createFirstPersonBladeTexture();
    if (bladeTex) this.textures.push(bladeTex);

    const woodMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x22140c,
        roughness: 0.9,
        metalness: 0.04,
      }),
    );
    const leatherMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x160e0a,
        roughness: 0.86,
        metalness: 0.08,
      }),
    );
    const ironMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b3f45,
        roughness: 0.54,
        metalness: 0.72,
      }),
    );
    const steelMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: bladeTex ? 0xb4bcc6 : 0x76808a,
        map: bladeTex,
        roughness: 0.44,
        metalness: 0.68,
        emissive: 0x120405,
        emissiveIntensity: 0.18,
      }),
    );
    const sleeveMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x14161b,
        roughness: 0.94,
        metalness: 0.04,
      }),
    );

    const weaponRig = new THREE.Group();
    weaponRig.rotation.set(0.28, -0.68, 0.24);
    this.swingPivot.add(weaponRig);

    // Forearm dark Victorian coat cuff entering frame
    const sleeve = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.044, 0.055, 0.34, 10)),
      sleeveMat,
    );
    sleeve.rotation.x = Math.PI * 0.42;
    sleeve.position.set(0.04, -0.14, 0.24);
    weaponRig.add(sleeve);

    // Oak handle & wrapped grip
    const haft = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.017, 0.02, 0.38, 8)),
      woodMat,
    );
    haft.position.set(0, 0.02, 0);
    weaponRig.add(haft);

    const grip = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.021, 0.021, 0.14, 10)),
      leatherMat,
    );
    grip.position.set(0, -0.07, 0);
    weaponRig.add(grip);

    const ferrule = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.023, 0.023, 0.028, 10)),
      ironMat,
    );
    ferrule.position.set(0, 0.12, 0);
    weaponRig.add(ferrule);

    // Heavy rectangular butcher cleaver blade with slight curve
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.032, 0);
    shape.lineTo(0.038, 0.28);
    shape.lineTo(0.012, 0.3);
    shape.quadraticCurveTo(-0.088, 0.285, -0.102, 0.2);
    shape.quadraticCurveTo(-0.106, 0.09, -0.082, 0.018);
    shape.lineTo(0, 0);

    const hole = new THREE.Path();
    hole.absarc(-0.068, 0.24, 0.014, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    const bladeGeo = this.trackGeo(
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.009,
        bevelEnabled: true,
        bevelThickness: 0.003,
        bevelSize: 0.0025,
        bevelSegments: 1,
      }),
    );
    bladeGeo.translate(0, 0, -0.0045);
    bladeGeo.rotateY(Math.PI * 0.5);

    const blade = new THREE.Mesh(bladeGeo, steelMat);
    blade.position.set(0, 0.13, -0.015);
    weaponRig.add(blade);

    camera.add(this.root);
  }

  public setVisible(visible: boolean): void {
    this.visible = visible;
    this.root.visible = visible;
    if (!visible) {
      this.swingActive = false;
      this.swingTime = 0;
    }
  }

  public triggerSwing(): void {
    this.swingActive = true;
    this.swingTime = 0;
  }

  public getAttackProgress(): number {
    if (!this.swingActive) return 0;
    return clamp(this.swingTime / this.swingDuration, 0, 1);
  }

  public update(dt: number, isMoving: boolean, isSprinting: boolean): void {
    if (!this.visible) return;
    const safeDt = clamp(dt, 0, 0.05);
    this.bobTime += safeDt * (isMoving ? (isSprinting ? 9.5 : 6.4) : 1.9);

    const bobAmp = isMoving ? (isSprinting ? 0.022 : 0.013) : 0.004;
    const swayX = Math.sin(this.bobTime) * bobAmp;
    const swayY = Math.abs(Math.cos(this.bobTime)) * bobAmp * 0.85;

    let posX = 0.28 + swayX;
    let posY = -0.27 - swayY;
    let posZ = -0.49;
    let rotX = 0;
    let rotY = 0;
    let rotZ = 0;

    if (this.swingActive) {
      this.swingTime += safeDt;
      const p = clamp(this.swingTime / this.swingDuration, 0, 1);
      if (p < 0.25) {
        // Overhead raise windup
        const t = p / 0.25;
        const ease = 1 - Math.pow(1 - t, 2);
        posX = lerp(posX, 0.38, ease);
        posY = lerp(posY, -0.06, ease);
        posZ = lerp(posZ, -0.44, ease);
        rotX = lerp(0, 0.65, ease);
        rotY = lerp(0, -0.22, ease);
        rotZ = lerp(0, -0.35, ease);
      } else if (p < 0.56) {
        // Vicious diagonal slash across view
        const t = (p - 0.25) / 0.31;
        const ease = t * t * (3 - 2 * t);
        posX = lerp(0.38, -0.24, ease);
        posY = lerp(-0.06, -0.34, ease);
        posZ = lerp(-0.44, -0.64, ease);
        rotX = lerp(0.65, -1.18, ease);
        rotY = lerp(-0.22, 0.68, ease);
        rotZ = lerp(-0.35, 0.92, ease);
      } else {
        // Heavy recovery back to guard stance
        const t = (p - 0.56) / 0.44;
        const ease = 1 - Math.pow(1 - t, 2);
        posX = lerp(-0.24, 0.28 + swayX, ease);
        posY = lerp(-0.34, -0.27 - swayY, ease);
        posZ = lerp(-0.64, -0.49, ease);
        rotX = lerp(-1.18, 0, ease);
        rotY = lerp(0.68, 0, ease);
        rotZ = lerp(0.92, 0, ease);
      }

      if (this.swingTime >= this.swingDuration) {
        this.swingActive = false;
        this.swingTime = 0;
      }
    }

    this.swingPivot.position.set(posX, posY, posZ);
    this.swingPivot.rotation.set(rotX, rotY, rotZ);
  }

  public dispose(): void {
    this.root.removeFromParent();
    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
    for (const t of this.textures) t.dispose();
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.geometries.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.materials.push(m);
    return m;
  }
}
