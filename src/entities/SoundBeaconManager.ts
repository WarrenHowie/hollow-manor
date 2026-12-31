import * as THREE from 'three';
import { clamp } from '../core/math.ts';
import type { Vec3Like } from '../core/types.ts';

interface SoundBeaconEntry {
  group: THREE.Group;
  ring: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  core: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  age: number;
  maxAge: number;
  baseScale: number;
}

/**
 * Lightweight zero-light 3D pulsing crimson acoustic ripples visible to the human Stalker
 * in 1v1 Versus mode whenever the Survivor creates noise (sprint, door, item drop, crate,
 * breaker, chain, shout). Uses depthTest: false so loud noises register across walls/floors.
 */
export class SoundBeaconManager {
  public readonly root: THREE.Group;
  private readonly ringGeo: THREE.RingGeometry;
  private readonly coreGeo: THREE.SphereGeometry;
  private readonly beacons: SoundBeaconEntry[] = [];

  constructor(scene: THREE.Scene) {
    this.root = new THREE.Group();
    this.root.name = 'stalker_sound_beacons';
    this.ringGeo = new THREE.RingGeometry(0.28, 0.42, 24);
    this.ringGeo.rotateX(-Math.PI * 0.5);
    this.coreGeo = new THREE.SphereGeometry(0.14, 10, 8);
    scene.add(this.root);
  }

  public spawn(position: Vec3Like, intensity = 1.0, durationSec = 4.2): void {
    // Cap active beacons for predictable 60 FPS
    if (this.beacons.length >= 6) {
      const oldest = this.beacons.shift();
      if (oldest) this.removeEntry(oldest);
    }

    const group = new THREE.Group();
    group.position.set(position.x, position.y + 0.35, position.z);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff3d4d,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(this.ringGeo, ringMat);
    ring.renderOrder = 10;
    group.add(ring);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff7a7a,
      transparent: true,
      opacity: 0.72,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const core = new THREE.Mesh(this.coreGeo, coreMat);
    core.renderOrder = 11;
    group.add(core);

    this.root.add(group);
    this.beacons.push({
      group,
      ring,
      ringMat,
      core,
      coreMat,
      age: 0,
      maxAge: durationSec,
      baseScale: clamp(0.85 + intensity * 0.75, 0.85, 2.0),
    });
  }

  public update(dt: number): void {
    const safeDt = clamp(dt, 0, 0.1);
    for (let i = this.beacons.length - 1; i >= 0; i -= 1) {
      const b = this.beacons[i];
      b.age += safeDt;
      if (b.age >= b.maxAge) {
        this.removeEntry(b);
        this.beacons.splice(i, 1);
        continue;
      }

      const life = b.age / b.maxAge;
      const fade = Math.pow(1 - life, 1.35);
      const pulsePhase = (b.age * 1.45) % 1;
      const ringScale = b.baseScale * (0.65 + pulsePhase * 2.15);

      b.ring.scale.set(ringScale, 1, ringScale);
      b.ringMat.opacity = fade * (1 - pulsePhase) * 0.82;

      const corePulse = 0.85 + 0.25 * Math.sin(b.age * 9.0);
      b.core.scale.setScalar(corePulse);
      b.coreMat.opacity = fade * 0.72;
    }
  }

  public clear(): void {
    for (const b of this.beacons) {
      this.removeEntry(b);
    }
    this.beacons.length = 0;
  }

  public dispose(): void {
    this.clear();
    this.root.removeFromParent();
    this.ringGeo.dispose();
    this.coreGeo.dispose();
  }

  private removeEntry(b: SoundBeaconEntry): void {
    this.root.remove(b.group);
    b.ringMat.dispose();
    b.coreMat.dispose();
  }
}
