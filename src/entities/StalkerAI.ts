import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  FLOOR_HEIGHT,
  PLAYER_CONFIG,
  STALKER_CONFIG,
} from '../core/constants.ts';
import {
  clamp,
  dist2D,
  dist3D,
  getFloorFromY,
  lerp,
  lerpAngle,
  normalizeAngle,
} from '../core/math.ts';
import type {
  DoorObject,
  FloorNumber,
  HideSpot,
  PlayerSnapshot,
  SoundEvent,
  StalkerSnapshot,
  StalkerState,
  Vec3Like,
  WaypointNode,
  WorldInstance,
} from '../core/types.ts';
import {
  hasLineOfSight,
  resolveCylinderCollisions,
  resolveGroundY,
} from './collision.ts';
import {
  computePathLength,
  findNearestWaypoint,
  findWaypointPath,
} from './pathfinding.ts';

export interface CoopTargetPlayer {
  peerId: string;
  snapshot: PlayerSnapshot;
  isDowned: boolean;
  immune?: boolean;
}

export interface StalkerCallbacks {
  onFootstep?: (position: Vec3Like, floor: FloorNumber) => void;
  onDoorOpened?: (door: DoorObject, distanceToPlayer: number) => void;
  onPlayerSpotted?: () => void;
  onPullPlayerFromHide?: (spot: HideSpot, stalkerFacePos: Vec3Like, targetPeerId?: string) => void;
  onAttackStart?: (stalkerFacePos: Vec3Like, targetPeerId?: string) => void;
  onPlayerKilled?: (targetPeerId?: string) => void;
}

interface StalkerRig {
  pelvisPivot: THREE.Group;
  torsoPivot: THREE.Group;
  headPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  leftKneePivot: THREE.Group;
  rightLegPivot: THREE.Group;
  rightKneePivot: THREE.Group;
  leftArmPivot: THREE.Group;
  leftForearmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  rightForearmPivot: THREE.Group;
  weaponGroup: THREE.Group;
  coatBackPivot: THREE.Group;
  coatLeftPivot: THREE.Group;
  coatRightPivot: THREE.Group;
  eyeMaterial: THREE.MeshStandardMaterial;
  eyeCoreMaterial: THREE.MeshStandardMaterial;
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
  textures: THREE.Texture[];
}

interface StalkerTextureBundle {
  coatMap: THREE.Texture | null;
  coatBumpMap: THREE.Texture | null;
  faceMap: THREE.Texture | null;
  faceBumpMap: THREE.Texture | null;
  bladeMap: THREE.Texture | null;
  bladeBumpMap: THREE.Texture | null;
  bladeRoughnessMap: THREE.Texture | null;
  leatherMap: THREE.Texture | null;
  leatherBumpMap: THREE.Texture | null;
  woodMap: THREE.Texture | null;
  textures: THREE.Texture[];
}

const MIN_SPAWN_PATH_LENGTH = 18.0;
const FLOOR_HEARING_PENALTY = 4.0;
const WAYPOINT_REACH_DIST = 0.38;
const REPATH_CHASE_INTERVAL = 0.35;
const DIRECT_CHASE_RANGE = 3.2;
const SIGHT_MEMORY_WINDOW = 0.85;
const MAX_DELTA_TIME = 0.05;

/** Deterministic Mulberry32 PRNG for reproducible procedural Stalker textures & sculpting */
function createStalkerRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createProceduralCanvas(
  size: number,
): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return [canvas, ctx];
}

function finalizeStalkerTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeat: boolean,
  tracked: THREE.Texture[],
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  tracked.push(tex);
  return tex;
}

function createStalkerTextures(): StalkerTextureBundle {
  const textures: THREE.Texture[] = [];
  if (typeof document === 'undefined') {
    return {
      coatMap: null,
      coatBumpMap: null,
      faceMap: null,
      faceBumpMap: null,
      bladeMap: null,
      bladeBumpMap: null,
      bladeRoughnessMap: null,
      leatherMap: null,
      leatherBumpMap: null,
      woodMap: null,
      textures,
    };
  }

  // --- 1. Tattered Dark Victorian Coat / Wool Trench Texture (256x256 Albedo + Bump) ---
  let coatMap: THREE.Texture | null = null;
  let coatBumpMap: THREE.Texture | null = null;
  const coatAlbedoPair = createProceduralCanvas(256);
  const coatBumpPair = createProceduralCanvas(256);
  if (coatAlbedoPair && coatBumpPair) {
    const [aCanvas, aCtx] = coatAlbedoPair;
    const [bCanvas, bCtx] = coatBumpPair;
    const rng = createStalkerRng(0x57a1c0a7);

    // Charcoal-slate weathered wool base with vertical panel modulation
    const baseGrad = aCtx.createLinearGradient(0, 0, 0, 256);
    baseGrad.addColorStop(0, '#2c3038');
    baseGrad.addColorStop(0.62, '#24272e');
    baseGrad.addColorStop(1, '#181a1f');
    aCtx.fillStyle = baseGrad;
    aCtx.fillRect(0, 0, 256, 256);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 256, 256);

    // Subtle vertical cloth-fold shading bands
    for (let x = 0; x < 256; x += 2) {
      const wave =
        Math.sin((x / 256) * Math.PI * 10) * 0.55 +
        Math.sin((x / 256) * Math.PI * 22 + 1.1) * 0.45;
      const shade = Math.round(wave * 10);
      if (shade > 0) {
        aCtx.fillStyle = `rgba(180, 190, 210, ${(shade * 0.0045).toFixed(3)})`;
      } else {
        aCtx.fillStyle = `rgba(5, 6, 9, ${(-shade * 0.008).toFixed(3)})`;
      }
      aCtx.fillRect(x, 0, 2, 256);

      const bumpLum = clamp(Math.round(128 + wave * 18), 90, 170);
      bCtx.fillStyle = `rgb(${bumpLum},${bumpLum},${bumpLum})`;
      bCtx.fillRect(x, 0, 2, 256);
    }

    // Fine woven wool twill texture across fabric
    for (let y = 0; y < 256; y += 2) {
      for (let x = 0; x < 256; x += 2) {
        const twill = ((x + y) & 4) === 0 ? 1 : -1;
        const jitter = (rng() - 0.5) * 14;
        const delta = twill * 6 + jitter;
        if (delta > 0) {
          aCtx.fillStyle = `rgba(155, 162, 178, ${(delta * 0.0065).toFixed(3)})`;
          aCtx.fillRect(x, y, 2, 2);
        } else {
          aCtx.fillStyle = `rgba(8, 9, 12, ${(-delta * 0.009).toFixed(3)})`;
          aCtx.fillRect(x, y, 2, 2);
        }
        const bVal = clamp(Math.round(128 + twill * 14 + jitter * 0.8), 70, 190);
        bCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.45)`;
        bCtx.fillRect(x, y, 2, 2);
      }
    }

    // Tailored Victorian vertical seams with double-row stitching
    const seamXs = [28, 92, 164, 228];
    for (const sx of seamXs) {
      aCtx.fillStyle = 'rgba(10, 11, 14, 0.72)';
      aCtx.fillRect(sx - 1, 0, 3, 256);
      bCtx.fillStyle = 'rgb(44, 44, 44)';
      bCtx.fillRect(sx - 1, 0, 3, 256);

      // Raised thread stitches flanking each seam
      for (let sy = 4; sy < 252; sy += 6) {
        aCtx.fillStyle = 'rgba(116, 120, 130, 0.52)';
        aCtx.fillRect(sx - 4, sy, 1, 3);
        aCtx.fillRect(sx + 4, sy, 1, 3);
        bCtx.fillStyle = 'rgb(198, 198, 198)';
        bCtx.fillRect(sx - 4, sy, 1, 3);
        bCtx.fillRect(sx + 4, sy, 1, 3);
      }
    }

    // Damp grime, rain stains & mildew blotches (heavier near hem & cuffs)
    for (let i = 0; i < 42; i++) {
      const cx = rng() * 256;
      const lowerBias = i < 28 ? 140 + rng() * 116 : rng() * 256;
      const r = 12 + rng() * 34;
      const grad = aCtx.createRadialGradient(cx, lowerBias, r * 0.1, cx, lowerBias, r);
      const muddy = rng() > 0.45;
      const rgb = muddy ? '24, 19, 15' : '30, 34, 28';
      grad.addColorStop(0, `rgba(${rgb}, ${(0.22 + rng() * 0.28).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      aCtx.fillStyle = grad;
      aCtx.beginPath();
      aCtx.arc(cx, lowerBias, r, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Dark dried blood splatters & downward drips concentrated near lower hem & sleeve cuffs
    for (let i = 0; i < 36; i++) {
      const bx = rng() * 256;
      const by = 164 + rng() * 90;
      const rx = 3 + rng() * 14;
      const ry = 4 + rng() * 22;
      const grad = aCtx.createRadialGradient(bx, by, rx * 0.15, bx, by, Math.max(rx, ry));
      const fresh = rng() > 0.65;
      grad.addColorStop(0, fresh ? 'rgba(98, 15, 14, 0.82)' : 'rgba(54, 9, 10, 0.85)');
      grad.addColorStop(0.55, 'rgba(42, 7, 8, 0.48)');
      grad.addColorStop(1, 'rgba(26, 4, 5, 0)');
      aCtx.fillStyle = grad;
      aCtx.save();
      aCtx.translate(bx, by);
      aCtx.scale(1, ry / rx);
      aCtx.beginPath();
      aCtx.arc(0, 0, rx, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.restore();

      // Crusty blood relief on bump map
      bCtx.fillStyle = 'rgba(176, 176, 176, 0.32)';
      bCtx.beginPath();
      bCtx.ellipse(bx, by, rx * 0.6, ry * 0.55, 0, 0, Math.PI * 2);
      bCtx.fill();

      // Fine spatter satellites
      if (rng() > 0.4) {
        const dropX = bx + (rng() - 0.5) * 26;
        const dropY = by - 8 - rng() * 24;
        const dropR = 1 + rng() * 2.6;
        aCtx.fillStyle = 'rgba(72, 11, 11, 0.78)';
        aCtx.beginPath();
        aCtx.arc(dropX, dropY, dropR, 0, Math.PI * 2);
        aCtx.fill();
      }
    }

    // Frayed worn lower hem trim
    aCtx.fillStyle = 'rgba(12, 10, 10, 0.68)';
    aCtx.fillRect(0, 246, 256, 10);
    for (let x = 0; x < 256; x += 3) {
      const h = 4 + Math.floor(rng() * 14);
      aCtx.fillStyle = rng() > 0.5 ? 'rgba(74, 72, 68, 0.35)' : 'rgba(15, 13, 14, 0.6)';
      aCtx.fillRect(x, 256 - h, 2, h);
      bCtx.fillStyle = rng() > 0.5 ? 'rgb(168,168,168)' : 'rgb(64,64,64)';
      bCtx.fillRect(x, 256 - h, 2, h);
    }

    coatMap = finalizeStalkerTexture(aCanvas, true, true, textures);
    coatBumpMap = finalizeStalkerTexture(bCanvas, false, true, textures);
  }

  // --- 2. Gaunt Porcelain / Corpse Face Mask Texture (256x256 Albedo + Bump) ---
  // Mapped to sculpted head SphereGeometry rotated -PI/2 so u=0.5 (x=128) faces +Z front center,
  // eyes sit at (113, 126) & (143, 126), nose at x=128 y=120..148, stitched grimace at y=165.
  let faceMap: THREE.Texture | null = null;
  let faceBumpMap: THREE.Texture | null = null;
  const faceAlbedoPair = createProceduralCanvas(256);
  const faceBumpPair = createProceduralCanvas(256);
  if (faceAlbedoPair && faceBumpPair) {
    const [aCanvas, aCtx] = faceAlbedoPair;
    const [bCanvas, bCtx] = faceBumpPair;
    const rng = createStalkerRng(0xfa4e9a11);

    // Sallow darkened sides fading to pallid antique porcelain/corpse front mask
    aCtx.fillStyle = '#7e766b';
    aCtx.fillRect(0, 0, 256, 256);

    const faceGlow = aCtx.createRadialGradient(128, 126, 14, 128, 130, 86);
    faceGlow.addColorStop(0, '#cfc7b8');
    faceGlow.addColorStop(0.55, '#b6ae9f');
    faceGlow.addColorStop(0.85, '#8c8376');
    faceGlow.addColorStop(1, '#686057');
    aCtx.fillStyle = faceGlow;
    aCtx.fillRect(0, 0, 256, 256);

    bCtx.fillStyle = '#8a8a8a';
    bCtx.fillRect(0, 0, 256, 256);

    // Subtle cadaverous mottling, pores & aged porcelain discoloration
    for (let i = 0; i < 95; i++) {
      const cx = 64 + rng() * 128;
      const cy = 48 + rng() * 165;
      const r = 4 + rng() * 18;
      const tone = rng() > 0.5 ? '86, 82, 74' : '122, 118, 112';
      const grad = aCtx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(${tone}, ${(0.08 + rng() * 0.14).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${tone}, 0)`);
      aCtx.fillStyle = grad;
      aCtx.beginPath();
      aCtx.arc(cx, cy, r, 0, Math.PI * 2);
      aCtx.fill();

      const bShade = rng() > 0.5 ? 148 : 118;
      bCtx.fillStyle = `rgba(${bShade},${bShade},${bShade},0.22)`;
      bCtx.beginPath();
      bCtx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Overhanging brow ridge highlight & shadow shelf
    const browGrad = aCtx.createLinearGradient(0, 102, 0, 120);
    browGrad.addColorStop(0, 'rgba(232, 224, 208, 0.35)');
    browGrad.addColorStop(0.55, 'rgba(42, 34, 30, 0.32)');
    browGrad.addColorStop(1, 'rgba(20, 15, 14, 0.62)');
    aCtx.fillStyle = browGrad;
    aCtx.fillRect(96, 104, 64, 16);

    bCtx.fillStyle = 'rgba(202, 202, 202, 0.48)';
    bCtx.beginPath();
    bCtx.ellipse(128, 108, 30, 6, 0, 0, Math.PI * 2);
    bCtx.fill();

    // Deep bruised sunken orbital eye hollows at exact sculpted socket UVs (113,126) & (143,126)
    const eyeCenters: [number, number][] = [
      [113, 126],
      [143, 126],
    ];
    for (const [ex, ey] of eyeCenters) {
      // Bruised violet-umber outer hollow
      const outer = aCtx.createRadialGradient(ex, ey, 3, ex, ey, 16);
      outer.addColorStop(0, 'rgba(10, 7, 8, 0.96)');
      outer.addColorStop(0.52, 'rgba(34, 24, 24, 0.78)');
      outer.addColorStop(0.8, 'rgba(66, 52, 48, 0.38)');
      outer.addColorStop(1, 'rgba(66, 52, 48, 0)');
      aCtx.fillStyle = outer;
      aCtx.beginPath();
      aCtx.ellipse(ex, ey, 15, 12, 0, 0, Math.PI * 2);
      aCtx.fill();

      // Recessed orbital cavity in bump map
      const bEye = bCtx.createRadialGradient(ex, ey, 2, ex, ey, 14);
      bEye.addColorStop(0, 'rgba(20, 20, 20, 0.95)');
      bEye.addColorStop(1, 'rgba(138, 138, 138, 0)');
      bCtx.fillStyle = bEye;
      bCtx.beginPath();
      bCtx.arc(ex, ey, 14, 0, Math.PI * 2);
      bCtx.fill();

      // Dark dried tear / grime streaks weeping down from inner/outer socket corners
      for (let t = 0; t < 2; t++) {
        const tx = ex + (t === 0 ? -3 : 3);
        const streakLen = 18 + rng() * 20;
        const sGrad = aCtx.createLinearGradient(tx, ey + 6, tx, ey + 6 + streakLen);
        sGrad.addColorStop(0, 'rgba(38, 22, 20, 0.56)');
        sGrad.addColorStop(1, 'rgba(38, 22, 20, 0)');
        aCtx.strokeStyle = sGrad;
        aCtx.lineWidth = 2.2;
        aCtx.beginPath();
        aCtx.moveTo(tx, ey + 6);
        aCtx.quadraticCurveTo(tx + (rng() - 0.5) * 4, ey + 6 + streakLen * 0.5, tx + (rng() - 0.5) * 3, ey + 6 + streakLen);
        aCtx.stroke();
      }
    }

    // Gaunt sharp nose ridge highlight & dark nasal nostrils
    const noseGrad = aCtx.createLinearGradient(123, 122, 133, 122);
    noseGrad.addColorStop(0, 'rgba(54, 46, 40, 0.32)');
    noseGrad.addColorStop(0.5, 'rgba(228, 220, 205, 0.42)');
    noseGrad.addColorStop(1, 'rgba(54, 46, 40, 0.32)');
    aCtx.fillStyle = noseGrad;
    aCtx.fillRect(124, 120, 8, 26);

    bCtx.fillStyle = 'rgba(208, 208, 208, 0.6)';
    bCtx.fillRect(126, 121, 4, 24);

    // Sunken nostrils
    aCtx.fillStyle = 'rgba(20, 14, 14, 0.85)';
    aCtx.beginPath();
    aCtx.ellipse(125, 147, 2.2, 3.2, 0.25, 0, Math.PI * 2);
    aCtx.ellipse(131, 147, 2.2, 3.2, -0.25, 0, Math.PI * 2);
    aCtx.fill();

    // Hollow gaunt cheekbones & sunken buccal shadows
    const drawCheekHollow = (sign: -1 | 1): void => {
      const cx = 128 + sign * 22;
      const cy = 152;
      const cGrad = aCtx.createRadialGradient(cx, cy, 2, cx, cy, 16);
      cGrad.addColorStop(0, 'rgba(42, 35, 32, 0.62)');
      cGrad.addColorStop(0.6, 'rgba(66, 56, 50, 0.26)');
      cGrad.addColorStop(1, 'rgba(66, 56, 50, 0)');
      aCtx.fillStyle = cGrad;
      aCtx.save();
      aCtx.translate(cx, cy);
      aCtx.rotate(sign * -0.45);
      aCtx.scale(0.65, 1.25);
      aCtx.beginPath();
      aCtx.arc(0, 0, 14, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.restore();

      // Pale bony zygomatic ridge above the hollow
      aCtx.fillStyle = 'rgba(228, 220, 206, 0.28)';
      aCtx.beginPath();
      aCtx.ellipse(128 + sign * 20, 138, 10, 4, sign * 0.25, 0, Math.PI * 2);
      aCtx.fill();

      bCtx.fillStyle = 'rgba(65, 65, 65, 0.55)';
      bCtx.beginPath();
      bCtx.ellipse(cx, cy, 7, 13, sign * -0.4, 0, Math.PI * 2);
      bCtx.fill();
    };
    drawCheekHollow(-1);
    drawCheekHollow(1);

    // Stitched / torn eerie grimace across the mouth (y = 165, x = 111..145)
    aCtx.strokeStyle = 'rgba(26, 10, 11, 0.92)';
    aCtx.lineWidth = 3.2;
    aCtx.lineCap = 'round';
    aCtx.beginPath();
    aCtx.moveTo(110, 161);
    aCtx.quadraticCurveTo(120, 167, 128, 166);
    aCtx.quadraticCurveTo(136, 167, 146, 160);
    aCtx.stroke();

    // Dried blood & shadow seepage around torn mouth corners
    const mouthStain = aCtx.createRadialGradient(128, 166, 3, 128, 166, 22);
    mouthStain.addColorStop(0, 'rgba(68, 14, 14, 0.42)');
    mouthStain.addColorStop(1, 'rgba(68, 14, 14, 0)');
    aCtx.fillStyle = mouthStain;
    aCtx.fillRect(102, 152, 52, 28);

    bCtx.strokeStyle = 'rgb(28, 28, 28)';
    bCtx.lineWidth = 3.5;
    bCtx.beginPath();
    bCtx.moveTo(110, 161);
    bCtx.quadraticCurveTo(128, 168, 146, 160);
    bCtx.stroke();

    // Crude dark surgical iron-wire sutures across the grimace
    const stitchXs = [114, 119, 124, 129, 134, 139, 143];
    for (let i = 0; i < stitchXs.length; i++) {
      const sx = stitchXs[i];
      const tilt = (i % 2 === 0 ? 1 : -1) * 1.4;
      const midY = 165 - Math.abs(sx - 128) * 0.14;
      // Puncture dots
      aCtx.fillStyle = 'rgba(32, 10, 10, 0.85)';
      aCtx.beginPath();
      aCtx.arc(sx - tilt, midY - 4.5, 1.2, 0, Math.PI * 2);
      aCtx.arc(sx + tilt, midY + 4.5, 1.2, 0, Math.PI * 2);
      aCtx.fill();

      // Suture thread crossing lips
      aCtx.strokeStyle = 'rgba(20, 16, 16, 0.92)';
      aCtx.lineWidth = 1.3;
      aCtx.beginPath();
      aCtx.moveTo(sx - tilt, midY - 4.5);
      aCtx.lineTo(sx + tilt, midY + 4.5);
      aCtx.stroke();

      bCtx.strokeStyle = 'rgb(218, 218, 218)';
      bCtx.lineWidth = 1.6;
      bCtx.beginPath();
      bCtx.moveTo(sx - tilt, midY - 4.5);
      bCtx.lineTo(sx + tilt, midY + 4.5);
      bCtx.stroke();
    }

    // Antique porcelain hairline cracks across forehead, brow & cheekbone
    const drawCrack = (pts: [number, number][], width: number): void => {
      // Subtle pale chipped rim highlight
      aCtx.strokeStyle = 'rgba(232, 226, 214, 0.45)';
      aCtx.lineWidth = width + 1.0;
      aCtx.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? aCtx.moveTo(px + 0.8, py + 0.5) : aCtx.lineTo(px + 0.8, py + 0.5)));
      aCtx.stroke();

      // Dark fracture line
      aCtx.strokeStyle = 'rgba(28, 22, 20, 0.88)';
      aCtx.lineWidth = width;
      aCtx.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? aCtx.moveTo(px, py) : aCtx.lineTo(px, py)));
      aCtx.stroke();

      // Deep incised crack groove in bump map
      bCtx.strokeStyle = 'rgb(22, 22, 22)';
      bCtx.lineWidth = width + 0.8;
      bCtx.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? bCtx.moveTo(px, py) : bCtx.lineTo(px, py)));
      bCtx.stroke();
    };

    // Major jagged fracture running from upper-left forehead through left brow into eye socket
    drawCrack(
      [
        [119, 64],
        [116, 79],
        [120, 91],
        [114, 102],
        [112, 114],
        [110, 122],
      ],
      1.35,
    );
    // Branch off forehead crack
    drawCrack(
      [
        [120, 91],
        [128, 97],
        [135, 95],
        [141, 103],
      ],
      0.9,
    );
    // Fracture radiating down from right cheekbone toward jaw
    drawCrack(
      [
        [147, 134],
        [152, 144],
        [149, 155],
        [154, 167],
      ],
      1.1,
    );
    // Fine temple crack
    drawCrack(
      [
        [102, 86],
        [106, 98],
        [103, 112],
      ],
      0.85,
    );

    // Subtle grime & shadow under jawline
    const chinGrad = aCtx.createLinearGradient(0, 176, 0, 212);
    chinGrad.addColorStop(0, 'rgba(30, 24, 22, 0)');
    chinGrad.addColorStop(1, 'rgba(20, 16, 15, 0.65)');
    aCtx.fillStyle = chinGrad;
    aCtx.fillRect(0, 176, 256, 80);

    faceMap = finalizeStalkerTexture(aCanvas, true, false, textures);
    faceBumpMap = finalizeStalkerTexture(bCanvas, false, false, textures);
  }

  // --- 3. Rusted Blood-Stained Cleaver / Executioner Axe Steel (256x256 Albedo + Roughness + Bump) ---
  // UV convention: y=0 (v=1) is thick forged spine, y=255 (v=0) is curved cutting edge,
  // x=0 (u=0) is blade heel near haft, x=255 (u=1) is chopping front nose.
  let bladeMap: THREE.Texture | null = null;
  let bladeBumpMap: THREE.Texture | null = null;
  let bladeRoughnessMap: THREE.Texture | null = null;
  const bladeAlbedoPair = createProceduralCanvas(256);
  const bladeBumpPair = createProceduralCanvas(256);
  const bladeRoughPair = createProceduralCanvas(256);
  if (bladeAlbedoPair && bladeBumpPair && bladeRoughPair) {
    const [aCanvas, aCtx] = bladeAlbedoPair;
    const [bCanvas, bCtx] = bladeBumpPair;
    const [rCanvas, rCtx] = bladeRoughPair;
    const rng = createStalkerRng(0x61ade999);

    // Forged dark steel gradient from soot-dark spine to honed metallic bevel
    const steelGrad = aCtx.createLinearGradient(0, 0, 0, 256);
    steelGrad.addColorStop(0, '#2a2e35');
    steelGrad.addColorStop(0.22, '#434a53');
    steelGrad.addColorStop(0.68, '#66707b');
    steelGrad.addColorStop(0.79, '#9ba5b0');
    steelGrad.addColorStop(1, '#bcc6d0');
    aCtx.fillStyle = steelGrad;
    aCtx.fillRect(0, 0, 256, 256);

    // Roughness base: spine matte-dark (185), forged body (135), honed cutting bevel gleaming (72)
    const roughGrad = rCtx.createLinearGradient(0, 0, 0, 256);
    roughGrad.addColorStop(0, '#bababa');
    roughGrad.addColorStop(0.24, '#929292');
    roughGrad.addColorStop(0.74, '#7d7d7d');
    roughGrad.addColorStop(0.8, '#4a4a4a');
    roughGrad.addColorStop(1, '#3d3d3d');
    rCtx.fillStyle = roughGrad;
    rCtx.fillRect(0, 0, 256, 256);

    bCtx.fillStyle = '#828282';
    bCtx.fillRect(0, 0, 256, 256);

    // Hammered forged steel dimples across upper 75% of blade
    for (let i = 0; i < 120; i++) {
      const hx = rng() * 256;
      const hy = rng() * 194;
      const hr = 4 + rng() * 10;
      const dark = rng() > 0.38;
      aCtx.fillStyle = dark ? 'rgba(20, 23, 28, 0.24)' : 'rgba(148, 158, 170, 0.14)';
      aCtx.beginPath();
      aCtx.ellipse(hx, hy, hr, hr * 0.72, rng() * Math.PI, 0, Math.PI * 2);
      aCtx.fill();

      const bDimple = dark ? 94 : 152;
      bCtx.fillStyle = `rgba(${bDimple},${bDimple},${bDimple},0.38)`;
      bCtx.beginPath();
      bCtx.ellipse(hx, hy, hr * 0.85, hr * 0.62, 0, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Pitted rust patches (heavier near heel, spine & mid-flats)
    for (let i = 0; i < 48; i++) {
      const rx = rng() * 225;
      const ry = rng() * 208;
      const rr = 6 + rng() * 22;
      const rustGrad = aCtx.createRadialGradient(rx, ry, rr * 0.12, rx, ry, rr);
      const deep = rng() > 0.45;
      rustGrad.addColorStop(0, deep ? 'rgba(98, 44, 20, 0.85)' : 'rgba(132, 66, 26, 0.72)');
      rustGrad.addColorStop(0.6, 'rgba(72, 34, 18, 0.42)');
      rustGrad.addColorStop(1, 'rgba(54, 26, 14, 0)');
      aCtx.fillStyle = rustGrad;
      aCtx.beginPath();
      aCtx.arc(rx, ry, rr, 0, Math.PI * 2);
      aCtx.fill();

      // Rust is chalky matte (high roughness) and pitted bumpy
      const rRust = rCtx.createRadialGradient(rx, ry, rr * 0.15, rx, ry, rr);
      rRust.addColorStop(0, 'rgba(242, 242, 242, 0.92)');
      rRust.addColorStop(1, 'rgba(242, 242, 242, 0)');
      rCtx.fillStyle = rRust;
      rCtx.beginPath();
      rCtx.arc(rx, ry, rr, 0, Math.PI * 2);
      rCtx.fill();

      bCtx.fillStyle = 'rgba(58, 58, 58, 0.35)';
      bCtx.beginPath();
      bCtx.arc(rx, ry, rr * 0.65, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Bevel transition ridge + whetstone grinding scratches along lower & front cutting edge
    aCtx.strokeStyle = 'rgba(218, 226, 236, 0.42)';
    aCtx.lineWidth = 2;
    aCtx.beginPath();
    aCtx.moveTo(0, 198);
    aCtx.quadraticCurveTo(132, 202, 238, 186);
    aCtx.lineTo(256, 142);
    aCtx.stroke();

    bCtx.strokeStyle = 'rgb(188, 188, 188)';
    bCtx.lineWidth = 2.5;
    bCtx.beginPath();
    bCtx.moveTo(0, 198);
    bCtx.quadraticCurveTo(132, 202, 238, 186);
    bCtx.stroke();

    for (let i = 0; i < 85; i++) {
      const sx = rng() * 256;
      const sy = 175 + rng() * 80;
      const len = 10 + rng() * 34;
      const bright = rng() > 0.35;
      aCtx.strokeStyle = bright ? 'rgba(224, 232, 240, 0.36)' : 'rgba(28, 32, 38, 0.38)';
      aCtx.lineWidth = 0.8 + rng() * 0.8;
      aCtx.beginPath();
      aCtx.moveTo(sx, sy);
      aCtx.lineTo(sx + len * 0.65, sy + len * 0.52);
      aCtx.stroke();

      bCtx.strokeStyle = bright ? 'rgba(176,176,176,0.45)' : 'rgba(84,84,84,0.45)';
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.moveTo(sx, sy);
      bCtx.lineTo(sx + len * 0.65, sy + len * 0.52);
      bCtx.stroke();
    }

    // Organic dried + fresh crimson blood splatters, streaks & smears along cutting edge & belly
    // Layer 1: Aged dark oxidized maroon crust
    for (let i = 0; i < 28; i++) {
      const bx = 42 + rng() * 212;
      const by = 152 + rng() * 104;
      const rx = 8 + rng() * 24;
      const ry = 6 + rng() * 20;
      const grad = aCtx.createRadialGradient(bx, by, rx * 0.1, bx, by, Math.max(rx, ry));
      grad.addColorStop(0, 'rgba(64, 9, 10, 0.9)');
      grad.addColorStop(0.55, 'rgba(46, 7, 8, 0.62)');
      grad.addColorStop(1, 'rgba(34, 5, 6, 0)');
      aCtx.fillStyle = grad;
      aCtx.beginPath();
      aCtx.ellipse(bx, by, rx, ry, (rng() - 0.5) * 1.2, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Layer 2: Fresher wet crimson streaks & splatter droplets (glossy on roughness map!)
    for (let i = 0; i < 34; i++) {
      const bx = 76 + rng() * 180;
      const by = 186 + rng() * 70;
      const len = 14 + rng() * 44;
      const angle = -Math.PI * 0.55 + (rng() - 0.5) * 0.9;
      const ex = bx + Math.cos(angle) * len;
      const ey = by + Math.sin(angle) * len;

      const sGrad = aCtx.createLinearGradient(bx, by, ex, ey);
      sGrad.addColorStop(0, 'rgba(136, 17, 16, 0.88)');
      sGrad.addColorStop(0.65, 'rgba(92, 12, 12, 0.62)');
      sGrad.addColorStop(1, 'rgba(58, 7, 8, 0)');
      aCtx.strokeStyle = sGrad;
      aCtx.lineWidth = 2.5 + rng() * 7;
      aCtx.lineCap = 'round';
      aCtx.beginPath();
      aCtx.moveTo(bx, by);
      aCtx.lineTo(ex, ey);
      aCtx.stroke();

      // Fresh wet blood catches eerie specular glints from the player's flashlight
      rCtx.strokeStyle = 'rgba(44, 44, 44, 0.78)';
      rCtx.lineWidth = 3 + rng() * 6;
      rCtx.lineCap = 'round';
      rCtx.beginPath();
      rCtx.moveTo(bx, by);
      rCtx.lineTo(ex, ey);
      rCtx.stroke();
    }

    // Fine scattered spatter droplets arcing upward into blade flats
    for (let i = 0; i < 45; i++) {
      const dx = 60 + rng() * 194;
      const dy = 74 + rng() * 176;
      const dr = 1 + rng() * 3.4;
      aCtx.fillStyle = rng() > 0.4 ? 'rgba(110, 14, 14, 0.85)' : 'rgba(56, 8, 9, 0.88)';
      aCtx.beginPath();
      aCtx.arc(dx, dy, dr, 0, Math.PI * 2);
      aCtx.fill();

      rCtx.fillStyle = 'rgba(54, 54, 54, 0.65)';
      rCtx.beginPath();
      rCtx.arc(dx, dy, dr, 0, Math.PI * 2);
      rCtx.fill();
    }

    bladeMap = finalizeStalkerTexture(aCanvas, true, false, textures);
    bladeBumpMap = finalizeStalkerTexture(bCanvas, false, false, textures);
    bladeRoughnessMap = finalizeStalkerTexture(rCanvas, false, false, textures);
  }

  // --- 4. Worn Cracked Dark Leather Texture (128x128 Albedo + Bump) for boots, belt & harness ---
  let leatherMap: THREE.Texture | null = null;
  let leatherBumpMap: THREE.Texture | null = null;
  const leatherAlbedoPair = createProceduralCanvas(128);
  const leatherBumpPair = createProceduralCanvas(128);
  if (leatherAlbedoPair && leatherBumpPair) {
    const [aCanvas, aCtx] = leatherAlbedoPair;
    const [bCanvas, bCtx] = leatherBumpPair;
    const rng = createStalkerRng(0x1ea74e4);

    aCtx.fillStyle = '#2d2019';
    aCtx.fillRect(0, 0, 128, 128);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 128, 128);

    // Pebbled leather grain & scuff wear
    for (let i = 0; i < 240; i++) {
      const gx = rng() * 128;
      const gy = rng() * 128;
      const gr = 1.5 + rng() * 3.2;
      const light = rng() > 0.5;
      aCtx.fillStyle = light ? 'rgba(72, 52, 40, 0.28)' : 'rgba(18, 12, 9, 0.34)';
      aCtx.beginPath();
      aCtx.arc(gx, gy, gr, 0, Math.PI * 2);
      aCtx.fill();

      const bv = light ? 152 : 102;
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.42)`;
      bCtx.beginPath();
      bCtx.arc(gx, gy, gr, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Crack creases & edge wear
    for (let i = 0; i < 24; i++) {
      const sx = rng() * 128;
      const sy = rng() * 128;
      const ex = sx + (rng() - 0.5) * 42;
      const ey = sy + (rng() - 0.5) * 42;
      aCtx.strokeStyle = rng() > 0.45 ? 'rgba(16, 10, 8, 0.58)' : 'rgba(92, 68, 52, 0.36)';
      aCtx.lineWidth = 1;
      aCtx.beginPath();
      aCtx.moveTo(sx, sy);
      aCtx.lineTo(ex, ey);
      aCtx.stroke();

      bCtx.strokeStyle = 'rgb(52,52,52)';
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.moveTo(sx, sy);
      bCtx.lineTo(ex, ey);
      bCtx.stroke();
    }

    leatherMap = finalizeStalkerTexture(aCanvas, true, true, textures);
    leatherBumpMap = finalizeStalkerTexture(bCanvas, false, true, textures);
  }

  // --- 5. Hammered Dark-Oak Haft Texture (128x128 Albedo) ---
  let woodMap: THREE.Texture | null = null;
  const woodPair = createProceduralCanvas(128);
  if (woodPair) {
    const [wCanvas, wCtx] = woodPair;
    const rng = createStalkerRng(0x0a44af7);
    wCtx.fillStyle = '#3d281a';
    wCtx.fillRect(0, 0, 128, 128);
    for (let x = 0; x < 128; x += 2) {
      const g = Math.sin(x * 0.25) * 10 + (rng() - 0.5) * 14;
      wCtx.fillStyle = g > 0 ? `rgba(98, 68, 44, ${(g * 0.016).toFixed(3)})` : `rgba(18, 11, 7, ${(-g * 0.022).toFixed(3)})`;
      wCtx.fillRect(x, 0, 2, 128);
    }
    // Charred blood-darkened stains near grip/tang
    for (let i = 0; i < 16; i++) {
      const cx = rng() * 128;
      const cy = rng() * 128;
      const r = 6 + rng() * 18;
      const grad = wCtx.createRadialGradient(cx, cy, 1, cx, cy, r);
      grad.addColorStop(0, 'rgba(38, 12, 10, 0.45)');
      grad.addColorStop(1, 'rgba(38, 12, 10, 0)');
      wCtx.fillStyle = grad;
      wCtx.beginPath();
      wCtx.arc(cx, cy, r, 0, Math.PI * 2);
      wCtx.fill();
    }
    woodMap = finalizeStalkerTexture(wCanvas, true, true, textures);
  }

  return {
    coatMap,
    coatBumpMap,
    faceMap,
    faceBumpMap,
    bladeMap,
    bladeBumpMap,
    bladeRoughnessMap,
    leatherMap,
    leatherBumpMap,
    woodMap,
    textures,
  };
}

/**
 * Sculpts a single anatomical gaunt skull/corpse face mesh facing +Z with UV seam hidden at -Z.
 * Exact feature coordinates match the procedural faceMap / faceBumpMap UVs.
 */
function createSculptedHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 24, 20);
  // Rotate -PI/2 so u=0.5 faces +Z front center and u=0/1 seam is hidden at -Z under hair
  geo.rotateY(-Math.PI * 0.5);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);

    // Base elongated gaunt cranium proportions
    let x = nx * 0.118;
    let y = ny * 0.172;
    let z = nz * 0.136;

    // Taper lower face into a narrow gaunt jaw & pointed corpse chin
    if (ny < 0) {
      const jawT = clamp(-ny, 0, 1);
      x *= 1 - 0.38 * jawT * jawT;
      z *= 1 - 0.14 * jawT;
      // Subtle jutting chin bone
      if (nz > 0.25 && ny < -0.58) {
        const chin = Math.exp(-Math.pow((ny + 0.8) / 0.18, 2) - Math.pow(nx / 0.34, 2));
        z += 0.014 * chin * nz;
        y -= 0.008 * chin;
      }
    }

    // Fuller occipital back of cranium for authentic side silhouette
    if (nz < -0.15 && ny > -0.15) {
      z -= 0.012 * Math.max(0, -nz) * Math.max(0, 1 - Math.abs(ny - 0.15));
    }

    // Facial anatomy on front hemisphere (+Z)
    if (nz > 0.15) {
      const frontWeight = smoothStep(0.15, 0.55, nz);

      // Heavy overhanging brow ridge shading the eye sockets
      const brow =
        Math.exp(-Math.pow((ny - 0.21) / 0.095, 2)) *
        Math.exp(-Math.pow(nx / 0.58, 2));
      z += 0.018 * brow * frontWeight;

      // Deep sunken orbital sockets at nx = ±0.35, ny = 0.03
      const leftEyeDist2 = Math.pow((nx - 0.35) / 0.19, 2) + Math.pow((ny - 0.03) / 0.14, 2);
      const rightEyeDist2 = Math.pow((nx + 0.35) / 0.19, 2) + Math.pow((ny - 0.03) / 0.14, 2);
      const socketDepth = Math.exp(-leftEyeDist2) + Math.exp(-rightEyeDist2);
      z -= 0.025 * socketDepth * frontWeight;

      // Prominent gaunt cheekbones (zygomatic arches) just below outer eyes
      const leftCheekBone = Math.exp(
        -Math.pow((nx - 0.52) / 0.22, 2) - Math.pow((ny + 0.09) / 0.12, 2),
      );
      const rightCheekBone = Math.exp(
        -Math.pow((nx + 0.52) / 0.22, 2) - Math.pow((ny + 0.09) / 0.12, 2),
      );
      const cheekBone = leftCheekBone + rightCheekBone;
      x += Math.sign(nx) * 0.008 * cheekBone * frontWeight;
      z += 0.01 * cheekBone * frontWeight;

      // Sunken hollow cheeks beneath cheekbones
      const leftHollow = Math.exp(
        -Math.pow((nx - 0.46) / 0.2, 2) - Math.pow((ny + 0.31) / 0.18, 2),
      );
      const rightHollow = Math.exp(
        -Math.pow((nx + 0.46) / 0.2, 2) - Math.pow((ny + 0.31) / 0.18, 2),
      );
      const cheekHollow = leftHollow + rightHollow;
      x -= Math.sign(nx) * 0.014 * cheekHollow * frontWeight;
      z -= 0.011 * cheekHollow * frontWeight;

      // Sharp narrow gaunt nose bridge & subtle tip
      if (ny > -0.28 && ny < 0.22) {
        const noseRidge =
          Math.exp(-Math.pow(nx / 0.125, 2)) *
          Math.exp(-Math.pow((ny + 0.07) / 0.17, 2));
        z += 0.021 * noseRidge * frontWeight;
      }

      // Shallow recessed mouth grimace crease
      const mouthCrease =
        Math.exp(-Math.pow((ny + 0.44) / 0.07, 2)) *
        Math.exp(-Math.pow(nx / 0.32, 2));
      z -= 0.01 * mouthCrease * frontWeight;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Sculpted matted dark hair crown hugging top, temples, and back without obstructing the face */
function createMattedHairCapGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 16, 12);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i);
    const ny = pos.getY(i);
    const nz = pos.getZ(i);

    const clumping =
      1 +
      0.06 * Math.sin(nx * 14 + nz * 11) +
      0.04 * Math.cos(ny * 12 - nx * 9);

    let x = nx * 0.132 * clumping;
    let y = ny * 0.182 * clumping;
    let z = nz * 0.148 * clumping;

    // Pull hair back cleanly away from front eyes/cheeks so face mask stays clear
    if (nz > 0.18 && ny < 0.56) {
      const pull = smoothStep(0.18, 0.72, nz) * smoothStep(0.56, 0.15, ny);
      z -= pull * 0.12;
      y += pull * 0.03;
    }
    // Hang matted hair lower down the nape of the neck
    if (nz < -0.1 && ny < 0.05) {
      y -= 0.055 * smoothStep(-0.1, -0.7, nz) * smoothStep(0.05, -0.8, ny);
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Tailored Victorian coat torso LatheGeometry with pinched waist, broad chest & rounded shoulder slope */
function createCoatTorsoGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.004, 0.0),
    new THREE.Vector2(0.182, 0.015),
    new THREE.Vector2(0.172, 0.09), // cinched waist under belt
    new THREE.Vector2(0.194, 0.24),
    new THREE.Vector2(0.228, 0.44), // broad ribcage
    new THREE.Vector2(0.246, 0.56), // upper chest
    new THREE.Vector2(0.215, 0.63), // rounded shoulder slope
    new THREE.Vector2(0.115, 0.675), // neck base
    new THREE.Vector2(0.004, 0.685),
  ];
  const geo = new THREE.LatheGeometry(profile, 14);
  // Oval anatomical cross-section (wider across shoulders, flatter chest-to-back)
  geo.scale(1.08, 1.0, 0.8);

  // Remap V into upper coat fabric range (0.35..1.0) so hem blood stays on coat tails/cuffs
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setY(i, 0.36 + uv.getY(i) * 0.64);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Layered Inverness Victorian capelet draped anatomically over rounded shoulders with ragged hem */
function createDrapedCapeletGeometry(): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.355, 0.0), // bottom ragged hem
    new THREE.Vector2(0.34, 0.09),
    new THREE.Vector2(0.312, 0.18), // curving snugly over deltoids
    new THREE.Vector2(0.248, 0.255),
    new THREE.Vector2(0.142, 0.305), // collar neck seam
  ];
  const geo = new THREE.LatheGeometry(profile, 18);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const angle = Math.atan2(x, z);
    const hemT = 1 - clamp(y / 0.305, 0, 1); // 1 at bottom edge, 0 at neck

    // Organic anatomical oval drape (hugging chest/back instead of a round lampshade)
    x *= 1.02;
    z *= 0.78;

    // Split front V-notch slightly shorter over chest so harness & lapels remain visible
    const frontFactor = Math.max(0, Math.cos(angle));
    y += frontFactor * frontFactor * 0.075 * hemT;

    // Draped vertical fabric folds & asymmetric tattered hem teeth
    const foldWave =
      Math.sin(angle * 7 + 0.5) * 0.016 + Math.cos(angle * 11 - 0.8) * 0.009;
    const rad = Math.hypot(x, z);
    if (rad > 0.01) {
      const scaleRad = 1 + (foldWave * hemT) / rad;
      x *= scaleRad;
      z *= scaleRad;
    }

    // Jagged asymmetric torn bottom hem
    const tatter =
      (Math.sin(angle * 5 + 1.2) * 0.026 + Math.cos(angle * 13) * 0.016) *
      hemT *
      hemT;
    y += tatter;

    // Slight forward hunch pitch on back drape
    z -= (1 - frontFactor) * 0.025 * hemT;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/** Curved tapered coat-tail arc panel with organic cloth folds and ragged torn bottom hem */
function createTatteredSkirtArcGeometry(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  thetaStart: number,
  thetaLength: number,
  centerOffsetX: number,
  centerOffsetZ: number,
  tatterSeed: number,
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(
    radiusTop,
    radiusBottom,
    height,
    8,
    5,
    true,
    thetaStart,
    thetaLength,
  );
  // Shift so top hinge rests at y = 0 and panel hangs downward to -height
  geo.translate(centerOffsetX, -height * 0.5, centerOffsetZ);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const hemT = clamp(-y / height, 0, 1); // 0 at waist hinge, 1 at bottom hem
    const ang = Math.atan2(x - centerOffsetX, z - centerOffsetZ);

    // Cloth drape ripples
    const ripple = Math.sin(ang * 9 + tatterSeed) * 0.016 * hemT;
    const dx = x - centerOffsetX;
    const dz = z - centerOffsetZ;
    const r = Math.hypot(dx, dz);
    if (r > 1e-4) {
      x += (dx / r) * ripple;
      z += (dz / r) * ripple;
    }

    // Ragged torn zigzag bottom hem
    if (hemT > 0.65) {
      const tearWeight = (hemT - 0.65) / 0.35;
      const jagged =
        (Math.sin(ang * 17 + tatterSeed * 2.3) * 0.045 +
          Math.cos(ang * 29 - tatterSeed) * 0.028) *
        tearWeight;
      y += jagged;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/** High weathered open-front Victorian coat collar with tattered flared upper rim */
function createUpturnedCollarGeometry(): THREE.BufferGeometry {
  // Open across front (+Z, theta near 0), wrapping around ±X sides and -Z back
  const geo = new THREE.CylinderGeometry(
    0.192,
    0.145,
    0.205,
    14,
    3,
    true,
    Math.PI * 0.24,
    Math.PI * 1.52,
  );
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const topT = clamp((y + 0.1025) / 0.205, 0, 1);
    const angle = Math.atan2(x, z);
    // Higher ominous peak behind neck (-Z), sloping gracefully toward front cheekbones
    const backPeak = Math.max(0, -Math.cos(angle));
    y += backPeak * 0.042 * topT;
    // Slight weathered irregularity on top edge
    y += Math.sin(angle * 11 + 0.7) * 0.008 * topT;
    // Slightly narrower side-to-side to hug collarbones
    x *= 0.92;
    z *= 0.88;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom beveled ExtrudeGeometry curved heavy butcher cleaver / executioner axe blade
 * with forged spine notch, chipped chopping belly, hanging hole, and normalized [0,1] UVs.
 * Oriented in weapon space: +Z projects forward, +Y is thick forged spine, -Y is cutting edge.
 */
function createCleaverBladeGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  // Heel top at spine
  shape.moveTo(0.0, 0.046);
  // Forged spine curving gently upward toward nose with executioner notch
  shape.lineTo(0.15, 0.052);
  shape.lineTo(0.315, 0.06);
  shape.lineTo(0.338, 0.036); // forged notch dip
  shape.lineTo(0.362, 0.058);
  shape.lineTo(0.415, 0.052);
  // Heavy curved butcher cleaver chopping nose
  shape.quadraticCurveTo(0.455, -0.015, 0.445, -0.125);
  shape.quadraticCurveTo(0.428, -0.215, 0.352, -0.242);
  // Sweeping curved belly cutting edge with subtle battle nick
  shape.quadraticCurveTo(0.255, -0.262, 0.175, -0.244);
  shape.lineTo(0.158, -0.222); // chipped edge notch
  shape.lineTo(0.142, -0.238);
  shape.quadraticCurveTo(0.072, -0.222, 0.025, -0.188);
  // Inward choil hook returning to heel
  shape.quadraticCurveTo(-0.006, -0.152, 0.0, -0.105);
  shape.lineTo(0.0, 0.046);

  // Punched butcher hanging hole near front-top blade corner
  const hole = new THREE.Path();
  hole.absarc(0.355, -0.016, 0.022, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const extrudeDepth = 0.012;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelThickness: 0.0055,
    bevelSize: 0.0045,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // Normalize UVs directly from 2D shape coordinates BEFORE rotating into weapon space
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  if (bb) {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const spanX = Math.max(1e-4, bb.max.x - bb.min.x);
    const spanY = Math.max(1e-4, bb.max.y - bb.min.y);
    for (let i = 0; i < pos.count; i++) {
      const u = clamp((pos.getX(i) - bb.min.x) / spanX, 0, 1);
      const v = clamp((pos.getY(i) - bb.min.y) / spanY, 0, 1);
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
  }

  // Center thickness along Z then rotate -PI/2 around Y so +X -> +Z (blade projects forward)
  geo.translate(0, 0, -extrudeDepth * 0.5);
  geo.rotateY(-Math.PI * 0.5);
  return geo;
}

function buildStalkerModel(): { root: THREE.Group; rig: StalkerRig } {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const texBundle = createStalkerTextures();
  const textures = texBundle.textures;

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // --- Materials (Procedural PBR with Canvas Albedo + Bump + Roughness) ---
  const coatMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.coatMap ? 0xd2d6de : 0x2a2c32,
      map: texBundle.coatMap,
      bumpMap: texBundle.coatBumpMap,
      bumpScale: 0.018,
      emissive: 0x0a0c11,
      emissiveIntensity: 0.45,
      roughness: 0.88,
      metalness: 0.06,
      side: THREE.DoubleSide,
    }),
  );
  const darkClothMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.coatMap ? 0x7e838e : 0x1c1d22,
      map: texBundle.coatMap,
      bumpMap: texBundle.coatBumpMap,
      bumpScale: 0.014,
      emissive: 0x07080c,
      emissiveIntensity: 0.35,
      roughness: 0.94,
      metalness: 0.03,
      side: THREE.DoubleSide,
    }),
  );
  const hairMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161519,
      emissive: 0x050508,
      emissiveIntensity: 0.25,
      roughness: 0.92,
      metalness: 0.04,
      side: THREE.DoubleSide,
    }),
  );
  const leatherMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.leatherMap ? 0xc2b0a2 : 0x34241c,
      map: texBundle.leatherMap,
      bumpMap: texBundle.leatherBumpMap,
      bumpScale: 0.014,
      roughness: 0.78,
      metalness: 0.12,
    }),
  );
  const faceMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.faceMap ? 0xf2ece2 : 0xb2aa9e,
      map: texBundle.faceMap,
      bumpMap: texBundle.faceBumpMap,
      bumpScale: 0.014,
      emissive: 0x161310,
      emissiveIntensity: 0.3,
      roughness: 0.72,
      metalness: 0.03,
    }),
  );
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa49b8f,
      bumpMap: texBundle.faceBumpMap,
      bumpScale: 0.006,
      emissive: 0x13110e,
      emissiveIntensity: 0.28,
      roughness: 0.82,
      metalness: 0.02,
    }),
  );
  const socketMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x070506,
      roughness: 0.98,
    }),
  );
  const eyeMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xff3b1f,
      emissive: 0xff2812,
      emissiveIntensity: 2.7,
      roughness: 0.16,
      metalness: 0.06,
    }),
  );
  const eyeCoreMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffcf88,
      emissive: 0xff8c2b,
      emissiveIntensity: 3.4,
      roughness: 0.1,
      metalness: 0.04,
    }),
  );
  const tarnishedIronMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x62666b,
      emissive: 0x0e0f12,
      emissiveIntensity: 0.25,
      roughness: 0.48,
      metalness: 0.78,
    }),
  );
  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.woodMap ? 0xc8b4a0 : 0x4e3422,
      map: texBundle.woodMap,
      roughness: 0.86,
      metalness: 0.05,
    }),
  );
  const cleaverSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: texBundle.bladeMap ? 0xf0f2f4 : 0x9aa4ae,
      map: texBundle.bladeMap,
      bumpMap: texBundle.bladeBumpMap,
      bumpScale: 0.015,
      roughnessMap: texBundle.bladeRoughnessMap,
      roughness: texBundle.bladeRoughnessMap ? 1.0 : 0.36,
      metalness: 0.72,
      emissive: 0x160a0a,
      emissiveIntensity: 0.28,
    }),
  );

  const addShadowMesh = (
    parent: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    castShadow = true,
  ): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const root = new THREE.Group();
  root.name = 'stalker_root';

  // --- Articulated Legs with Natural Knees & Detailed Strapped Victorian Boots ---
  // Hips at y = 0.94, knees at y = 0.50 (-0.44 from hip), boot soles touching y = 0.00 (-0.50 from knee)
  const hipCapGeo = trackGeo(new THREE.SphereGeometry(0.088, 8, 8));
  const thighGeo = trackGeo(new THREE.CylinderGeometry(0.094, 0.07, 0.44, 10));
  const kneeCapGeo = trackGeo(new THREE.SphereGeometry(0.068, 8, 8));
  const calfGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.05, 0.35, 10));
  const bootShaftGeo = trackGeo(new THREE.CylinderGeometry(0.064, 0.056, 0.16, 10));
  const bootCuffGeo = trackGeo(new THREE.CylinderGeometry(0.069, 0.065, 0.032, 10));
  const bootSoleGeo = trackGeo(new THREE.BoxGeometry(0.114, 0.03, 0.275));
  const bootHeelGeo = trackGeo(new THREE.BoxGeometry(0.104, 0.036, 0.086));
  const bootVampGeo = trackGeo(new THREE.CylinderGeometry(0.05, 0.062, 0.16, 8));
  const bootToeGeo = trackGeo(new THREE.SphereGeometry(0.056, 8, 6));
  const bootStrapGeo = trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 0.024, 8));
  const smallBuckleGeo = trackGeo(new THREE.BoxGeometry(0.018, 0.028, 0.028));

  const createLeg = (
    hipX: number,
    outerSideSign: number,
  ): { hipPivot: THREE.Group; kneePivot: THREE.Group } => {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(hipX, 0.94, 0);
    addShadowMesh(hipPivot, hipCapGeo, darkClothMat, 0, -0.02, 0, false);
    addShadowMesh(hipPivot, thighGeo, darkClothMat, 0, -0.22, 0);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.44, 0.008);
    hipPivot.add(kneePivot);

    addShadowMesh(kneePivot, kneeCapGeo, darkClothMat, 0, 0, 0.004, false);
    addShadowMesh(kneePivot, calfGeo, darkClothMat, 0, -0.185, -0.008);

    // Detailed Victorian strapped leather boot (sole bottom at y = -0.50 -> world y = 0.00)
    addShadowMesh(kneePivot, bootShaftGeo, leatherMat, 0, -0.37, 0);
    addShadowMesh(kneePivot, bootCuffGeo, leatherMat, 0, -0.295, 0, false);
    addShadowMesh(kneePivot, bootSoleGeo, socketMat, 0, -0.485, 0.048);
    addShadowMesh(kneePivot, bootHeelGeo, socketMat, 0, -0.468, -0.046, false);

    const vamp = addShadowMesh(kneePivot, bootVampGeo, leatherMat, 0, -0.442, 0.055);
    vamp.rotation.x = Math.PI * 0.44;
    const toe = addShadowMesh(kneePivot, bootToeGeo, leatherMat, 0, -0.452, 0.132, false);
    toe.scale.set(0.95, 0.62, 1.25);

    // Ankle strap & tarnished iron side buckle
    addShadowMesh(kneePivot, bootStrapGeo, leatherMat, 0, -0.34, 0.004, false);
    addShadowMesh(
      kneePivot,
      smallBuckleGeo,
      tarnishedIronMat,
      outerSideSign * 0.062,
      -0.34,
      0.015,
      false,
    );

    root.add(hipPivot);
    return { hipPivot, kneePivot };
  };

  const leftLeg = createLeg(0.145, 1);
  const rightLeg = createLeg(-0.145, -1);
  const leftLegPivot = leftLeg.hipPivot;
  const leftKneePivot = leftLeg.kneePivot;
  const rightLegPivot = rightLeg.hipPivot;
  const rightKneePivot = rightLeg.kneePivot;

  // --- Pelvis Pivot (y = 0.94) + Articulated Waist/Upper Torso Pivot ---
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, 0.94, 0);
  root.add(pelvisPivot);

  // Waist leather belt & forged iron buckle (stays anchored at hip level)
  const beltGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.205, 0.072, 14));
  const belt = addShadowMesh(pelvisPivot, beltGeo, leatherMat, 0, 0.075, 0, false);
  belt.scale.set(1.06, 1.0, 0.84);

  const buckleFrameGeo = trackGeo(new THREE.BoxGeometry(0.088, 0.072, 0.028));
  addShadowMesh(pelvisPivot, buckleFrameGeo, tarnishedIronMat, 0, 0.075, 0.175, false);
  const buckleInnerGeo = trackGeo(new THREE.BoxGeometry(0.048, 0.042, 0.032));
  addShadowMesh(pelvisPivot, buckleInnerGeo, leatherMat, 0, 0.075, 0.176, false);
  // Hanging loose belt strap tongue
  const beltTailGeo = trackGeo(new THREE.BoxGeometry(0.038, 0.16, 0.014));
  const beltTail = addShadowMesh(pelvisPivot, beltTailGeo, leatherMat, 0.065, -0.025, 0.17, false);
  beltTail.rotation.z = 0.12;

  // --- Layered Asymmetric Tattered Coat Tails (Curved sculpted arc panels) ---
  const coatBackPivot = new THREE.Group();
  coatBackPivot.position.set(0, 0.065, -0.155);
  pelvisPivot.add(coatBackPivot);
  // Split twin curved back trench tails + darker ragged under-tatter layer
  const coatBackLeftGeo = trackGeo(
    createTatteredSkirtArcGeometry(
      0.21,
      0.28,
      0.8,
      Math.PI * 0.62,
      Math.PI * 0.36,
      0,
      0.155,
      1.1,
    ),
  );
  addShadowMesh(coatBackPivot, coatBackLeftGeo, coatMat, 0, 0, 0);
  const coatBackRightGeo = trackGeo(
    createTatteredSkirtArcGeometry(
      0.21,
      0.28,
      0.83,
      Math.PI * 1.02,
      Math.PI * 0.36,
      0,
      0.155,
      2.7,
    ),
  );
  addShadowMesh(coatBackPivot, coatBackRightGeo, coatMat, 0, 0, 0);
  const coatBackUnderGeo = trackGeo(
    createTatteredSkirtArcGeometry(
      0.195,
      0.255,
      0.85,
      Math.PI * 0.84,
      Math.PI * 0.32,
      0,
      0.155,
      4.3,
    ),
  );
  addShadowMesh(coatBackPivot, coatBackUnderGeo, darkClothMat, 0, 0, 0, false);

  const coatLeftPivot = new THREE.Group();
  coatLeftPivot.position.set(0.205, 0.065, 0.015);
  pelvisPivot.add(coatLeftPivot);
  const coatLeftGeo = trackGeo(
    createTatteredSkirtArcGeometry(
      0.22,
      0.295,
      0.75,
      Math.PI * 0.18,
      Math.PI * 0.56,
      -0.205,
      -0.015,
      5.4,
    ),
  );
  addShadowMesh(coatLeftPivot, coatLeftGeo, coatMat, 0, 0, 0);

  const coatRightPivot = new THREE.Group();
  coatRightPivot.position.set(-0.205, 0.065, 0.015);
  pelvisPivot.add(coatRightPivot);
  const coatRightGeo = trackGeo(
    createTatteredSkirtArcGeometry(
      0.22,
      0.29,
      0.72,
      Math.PI * 1.28,
      Math.PI * 0.54,
      0.205,
      -0.015,
      7.1,
    ),
  );
  addShadowMesh(coatRightPivot, coatRightGeo, coatMat, 0, 0, 0);

  // --- Upper Torso Pivot (child of pelvisPivot at waist y = 0.08 -> world y = 1.02) ---
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.08, 0);
  pelvisPivot.add(torsoPivot);

  // Sculpted tailored Victorian coat torso
  const torsoGeo = trackGeo(createCoatTorsoGeometry());
  addShadowMesh(torsoPivot, torsoGeo, coatMat, 0, -0.02, 0);

  // Hunched kyphotic upper-back mass blending seamlessly into shoulders & collar
  const hunchGeo = trackGeo(new THREE.SphereGeometry(0.215, 12, 10));
  const hunch = addShadowMesh(torsoPivot, hunchGeo, coatMat, 0, 0.54, -0.072);
  hunch.scale.set(1.16, 0.7, 0.88);
  hunch.rotation.x = 0.22;

  // Rounded anatomical deltoid shoulder caps (eliminating sharp box shoulders)
  const deltoidGeo = trackGeo(new THREE.SphereGeometry(0.118, 10, 8));
  const leftDeltoid = addShadowMesh(torsoPivot, deltoidGeo, coatMat, 0.275, 0.555, 0.008);
  leftDeltoid.scale.set(1.04, 0.9, 0.96);
  const rightDeltoid = addShadowMesh(torsoPivot, deltoidGeo, coatMat, -0.275, 0.555, 0.008);
  rightDeltoid.scale.set(1.04, 0.9, 0.96);

  // Draped layered Victorian Inverness shawl / capelet with ragged hem
  const capeletGeo = trackGeo(createDrapedCapeletGeometry());
  addShadowMesh(torsoPivot, capeletGeo, coatMat, 0, 0.355, -0.008);

  // Asymmetric tattered outer shoulder drape flaps for eerie silhouette depth
  const shoulderFlapGeo = trackGeo(new THREE.BoxGeometry(0.13, 0.24, 0.028));
  const leftFlap = addShadowMesh(torsoPivot, shoulderFlapGeo, darkClothMat, 0.315, 0.43, -0.055, false);
  leftFlap.rotation.set(0.12, 0.45, 0.28);
  const rightFlap = addShadowMesh(torsoPivot, shoulderFlapGeo, darkClothMat, -0.305, 0.44, -0.06, false);
  rightFlap.rotation.set(0.15, -0.5, -0.24);

  // High weathered upturned coat collar framing the neck & gaunt face (open at front +Z)
  const collarGeo = trackGeo(createUpturnedCollarGeometry());
  addShadowMesh(torsoPivot, collarGeo, coatMat, 0, 0.695, -0.008);

  // Inner dark cravat / waistcoat placket & angled double-breasted Victorian coat lapels
  const waistcoatGeo = trackGeo(new THREE.BoxGeometry(0.13, 0.48, 0.032));
  addShadowMesh(torsoPivot, waistcoatGeo, darkClothMat, 0, 0.31, 0.176, false);

  const lapelGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.46, 0.028));
  const leftLapel = addShadowMesh(torsoPivot, lapelGeo, coatMat, 0.1, 0.33, 0.184, false);
  leftLapel.rotation.set(-0.08, -0.18, -0.14);
  const rightLapel = addShadowMesh(torsoPivot, lapelGeo, coatMat, -0.1, 0.33, 0.184, false);
  rightLapel.rotation.set(-0.08, 0.18, 0.14);

  // Tarnished iron double-breasted coat buttons
  const buttonGeo = trackGeo(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 8));
  buttonGeo.rotateX(Math.PI * 0.5);
  const buttonYs = [0.16, 0.28, 0.4];
  for (let i = 0; i < buttonYs.length; i++) {
    addShadowMesh(torsoPivot, buttonGeo, tarnishedIronMat, 0.072, buttonYs[i], 0.194, false);
    addShadowMesh(torsoPivot, buttonGeo, tarnishedIronMat, -0.072, buttonYs[i], 0.194, false);
  }

  // Cross-chest worn leather harness strap (left shoulder -> right hip) + tarnished chest buckle
  const harnessFrontGeo = trackGeo(new THREE.BoxGeometry(0.056, 0.66, 0.022));
  const harnessFront = addShadowMesh(torsoPivot, harnessFrontGeo, leatherMat, 0.01, 0.31, 0.196, false);
  harnessFront.rotation.set(-0.06, 0, -0.58);

  const harnessBackGeo = trackGeo(new THREE.BoxGeometry(0.056, 0.66, 0.022));
  const harnessBack = addShadowMesh(torsoPivot, harnessBackGeo, leatherMat, 0.01, 0.31, -0.186, false);
  harnessBack.rotation.set(0.08, 0, 0.58);

  const chestBuckleGeo = trackGeo(new THREE.BoxGeometry(0.07, 0.054, 0.03));
  const chestBuckle = addShadowMesh(torsoPivot, chestBuckleGeo, tarnishedIronMat, 0.085, 0.425, 0.204, false);
  chestBuckle.rotation.z = -0.58;

  // --- Sculpted Gaunt Head, Glowing Crimson-Amber Eyes & Tangled Cascading Hair ---
  // headPivot at y=0.62 inside torsoPivot -> world y = 0.94 + 0.08 + 0.62 = 1.64m
  // Eye sockets at local y=0.24 -> world eye height = 1.88m; hair crown reaches ~2.16-2.18m
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.62, 0.048);
  torsoPivot.add(headPivot);

  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.072, 0.15, 10));
  addShadowMesh(headPivot, neckGeo, skinMat, 0, 0.05, -0.012);

  // Sculpted gaunt corpse/porcelain head mesh with UV-aligned cracked face texture
  const headGeo = trackGeo(createSculptedHeadGeometry());
  addShadowMesh(headPivot, headGeo, faceMat, 0, 0.24, 0.012);

  // Deep dark orbital cavity liners & intense crimson-amber glowing eyes with inner hot-glint pupils
  const socketGeo = trackGeo(new THREE.SphereGeometry(0.026, 8, 8));
  const eyeIrisGeo = trackGeo(new THREE.SphereGeometry(0.015, 8, 8));
  const eyeCoreGeo = trackGeo(new THREE.SphereGeometry(0.0072, 8, 6));

  for (const side of [-1, 1]) {
    const ex = side * 0.041;
    const sock = addShadowMesh(headPivot, socketGeo, socketMat, ex, 0.244, 0.106, false);
    sock.scale.set(1.08, 0.78, 0.48);

    const iris = addShadowMesh(headPivot, eyeIrisGeo, eyeMaterial, ex, 0.244, 0.119, false);
    iris.scale.set(1.0, 0.88, 0.75);

    addShadowMesh(headPivot, eyeCoreGeo, eyeCoreMaterial, ex, 0.244, 0.128, false);
  }

  // Matted tangled dark hair crown + cascading ragged strands framing temples, cheeks & nape
  const hairCapGeo = trackGeo(createMattedHairCapGeometry());
  addShadowMesh(headPivot, hairCapGeo, hairMat, 0, 0.292, -0.018);

  const strandGeo = trackGeo(new THREE.ConeGeometry(0.026, 0.24, 5));
  strandGeo.rotateX(Math.PI); // tip pointing downward
  const hairStrands: [number, number, number, number, number, number, number, number][] = [
    // [x, y, z, rotX, rotY, rotZ, scaleX, scaleY]
    // Left temple & side locks framing face
    [0.106, 0.23, 0.042, 0.12, 0.2, 0.16, 0.9, 1.05],
    [0.122, 0.19, -0.008, 0.08, 0.1, 0.12, 1.1, 1.18],
    [0.092, 0.31, 0.072, 0.24, 0.3, 0.26, 0.65, 0.78], // wispy forehead lock
    // Right temple & side locks framing face
    [-0.108, 0.22, 0.036, 0.1, -0.2, -0.18, 0.95, 1.12],
    [-0.124, 0.185, -0.014, 0.08, -0.1, -0.1, 1.1, 1.2],
    [-0.086, 0.32, 0.068, 0.22, -0.28, -0.24, 0.6, 0.72], // thin cheek wisp
    // Back cascading matted locks over upturned collar
    [0.072, 0.18, -0.112, -0.16, 0, 0.08, 1.25, 1.22],
    [0.0, 0.165, -0.13, -0.18, 0, 0.02, 1.4, 1.28],
    [-0.074, 0.185, -0.11, -0.15, 0, -0.09, 1.25, 1.2],
    [0.04, 0.24, -0.128, -0.22, 0, 0.05, 1.15, 1.05],
  ];
  for (let i = 0; i < hairStrands.length; i++) {
    const [hx, hy, hz, rx, ry, rz, sx, sy] = hairStrands[i];
    const lock = addShadowMesh(headPivot, strandGeo, hairMat, hx, hy, hz, false);
    lock.rotation.set(rx, ry, rz);
    lock.scale.set(sx, sy, sx * 0.75);
  }

  // --- Articulated Arms, Tattered Cuffs, Sculpted Gaunt Hands & Heavy Butcher Cleaver ---
  const upperArmGeo = trackGeo(new THREE.CylinderGeometry(0.066, 0.054, 0.39, 10));
  const elbowCapGeo = trackGeo(new THREE.SphereGeometry(0.054, 8, 8));
  const forearmGeo = trackGeo(new THREE.CylinderGeometry(0.054, 0.042, 0.35, 10));
  const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.046, 0.064, 0.082, 10, 1, true));
  const palmGeo = trackGeo(new THREE.BoxGeometry(0.052, 0.078, 0.032));
  const fingerGeo = trackGeo(new THREE.CylinderGeometry(0.0085, 0.006, 0.062, 6));

  // Left arm (+X side when facing +Z) with menacing clawed gaunt hand
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(0.315, 0.555, 0.01);
  torsoPivot.add(leftArmPivot);
  addShadowMesh(leftArmPivot, upperArmGeo, coatMat, 0, -0.19, 0);
  addShadowMesh(leftArmPivot, elbowCapGeo, coatMat, 0, -0.38, 0, false);

  const leftForearmPivot = new THREE.Group();
  leftForearmPivot.position.set(0, -0.38, 0);
  leftArmPivot.add(leftForearmPivot);
  addShadowMesh(leftForearmPivot, forearmGeo, coatMat, 0, -0.175, 0);
  addShadowMesh(leftForearmPivot, cuffGeo, coatMat, 0, -0.335, 0, false);
  addShadowMesh(leftForearmPivot, palmGeo, skinMat, 0, -0.39, 0.01, false);

  // Curled clawed fingers on left hand
  const leftFingerZs = [-0.014, 0.004, 0.022, 0.036];
  for (let i = 0; i < leftFingerZs.length; i++) {
    const f = addShadowMesh(
      leftForearmPivot,
      fingerGeo,
      skinMat,
      -0.014,
      -0.448,
      leftFingerZs[i],
      false,
    );
    f.rotation.set(0.18 + i * 0.08, 0, -0.38);
  }
  const leftThumb = addShadowMesh(leftForearmPivot, fingerGeo, skinMat, -0.026, -0.405, 0.038, false);
  leftThumb.rotation.set(0.55, 0, -0.5);
  leftThumb.scale.set(1.1, 0.78, 1.1);

  // Right arm (-X side when facing +Z) gripping the Heavy Rusted Butcher Cleaver
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(-0.315, 0.555, 0.01);
  torsoPivot.add(rightArmPivot);
  addShadowMesh(rightArmPivot, upperArmGeo, coatMat, 0, -0.19, 0);
  addShadowMesh(rightArmPivot, elbowCapGeo, coatMat, 0, -0.38, 0, false);

  const rightForearmPivot = new THREE.Group();
  rightForearmPivot.position.set(0, -0.38, 0);
  rightArmPivot.add(rightForearmPivot);
  addShadowMesh(rightForearmPivot, forearmGeo, coatMat, 0, -0.175, 0);
  addShadowMesh(rightForearmPivot, cuffGeo, coatMat, 0, -0.335, 0, false);
  addShadowMesh(rightForearmPivot, palmGeo, skinMat, 0, -0.39, 0.016, false);

  // Curled gaunt fingers wrapped tightly around weapon leather grip
  for (let i = 0; i < 4; i++) {
    const f = addShadowMesh(
      rightForearmPivot,
      fingerGeo,
      skinMat,
      0.014,
      -0.422,
      -0.012 + i * 0.024,
      false,
    );
    f.rotation.set(0, 0, 1.05);
  }
  const rightThumb = addShadowMesh(rightForearmPivot, fingerGeo, skinMat, 0.024, -0.382, 0.042, false);
  rightThumb.rotation.set(0.65, 0, 0.45);
  rightThumb.scale.set(1.15, 0.75, 1.15);

  // --- Heavy Rusted Butcher Cleaver / Executioner Axe ---
  const weaponGroup = new THREE.Group();
  weaponGroup.name = 'stalker_cleaver';
  weaponGroup.position.set(0, -0.405, 0.036);
  rightForearmPivot.add(weaponGroup);

  // Hammered weathered dark-oak haft projecting along +Z
  const haftGeo = trackGeo(new THREE.CylinderGeometry(0.019, 0.024, 0.84, 8));
  const haft = addShadowMesh(weaponGroup, haftGeo, woodMat, 0, 0, 0.25);
  haft.rotation.x = Math.PI * 0.5;

  // Iron butt pommel cap & spike
  const pommelGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.022, 0.045, 8));
  const pommel = addShadowMesh(weaponGroup, pommelGeo, tarnishedIronMat, 0, 0, -0.175, false);
  pommel.rotation.x = Math.PI * 0.5;

  // Ribbed wrapped leather handle grip
  const gripGeo = trackGeo(new THREE.CylinderGeometry(0.0255, 0.0255, 0.19, 10));
  const grip = addShadowMesh(weaponGroup, gripGeo, leatherMat, 0, 0, 0.025, false);
  grip.rotation.x = Math.PI * 0.5;

  // Forged tarnished iron ferrule rings clamping haft & blade bolster
  const ferruleGeo = trackGeo(new THREE.CylinderGeometry(0.027, 0.027, 0.028, 10));
  const ferrule1 = addShadowMesh(weaponGroup, ferruleGeo, tarnishedIronMat, 0, 0, 0.135, false);
  ferrule1.rotation.x = Math.PI * 0.5;
  const ferrule2 = addShadowMesh(weaponGroup, ferruleGeo, tarnishedIronMat, 0, 0, 0.275, false);
  ferrule2.rotation.x = Math.PI * 0.5;

  // Forged reinforced spine tang bracket + twin iron rivets securing blade to haft
  const tangSpineGeo = trackGeo(new THREE.BoxGeometry(0.034, 0.036, 0.36));
  addShadowMesh(weaponGroup, tangSpineGeo, tarnishedIronMat, 0, 0.046, 0.455, false);
  const rivetGeo = trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.039, 6));
  rivetGeo.rotateZ(Math.PI * 0.5);
  addShadowMesh(weaponGroup, rivetGeo, tarnishedIronMat, 0, 0.046, 0.34, false);
  addShadowMesh(weaponGroup, rivetGeo, tarnishedIronMat, 0, 0.046, 0.52, false);

  // Custom beveled curved butcher cleaver / executioner axe blade with organic rusted + bloodied steel PBR
  const bladeGeo = trackGeo(createCleaverBladeGeometry());
  addShadowMesh(weaponGroup, bladeGeo, cleaverSteelMat, 0, -0.004, 0.275);

  // Merge direct static meshes sharing a material inside each articulated bone pivot.
  // Preserves 100% of limb animations & sculpted visual details while cutting ~100 GPU draw calls!
  const mergeBoneDirectMeshes = (bone: THREE.Object3D): void => {
    bone.updateMatrixWorld(true);
    const invBone = new THREE.Matrix4().copy(bone.matrixWorld).invert();
    const buckets = new Map<
      THREE.Material,
      { geos: THREE.BufferGeometry[]; castShadow: boolean; receiveShadow: boolean }
    >();
    const directMeshes: THREE.Mesh[] = [];

    for (const child of bone.children) {
      if (!(child instanceof THREE.Mesh) || Array.isArray(child.material)) continue;
      // Preserve child meshes that themselves own sub-pivots or named dynamic children
      if (child.children.length > 0) continue;
      directMeshes.push(child);
    }

    if (directMeshes.length <= 1) return;

    for (const mesh of directMeshes) {
      const mat = mesh.material as THREE.Material;
      const normalized = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      if (!normalized.getAttribute('normal')) normalized.computeVertexNormals();
      if (!normalized.getAttribute('uv')) {
        const count = normalized.getAttribute('position').count;
        normalized.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      for (const attr of Object.keys(normalized.attributes)) {
        if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') {
          normalized.deleteAttribute(attr);
        }
      }
      const rel = new THREE.Matrix4().multiplyMatrices(invBone, mesh.matrixWorld);
      normalized.applyMatrix4(rel);

      let b = buckets.get(mat);
      if (!b) {
        b = { geos: [], castShadow: mesh.castShadow, receiveShadow: mesh.receiveShadow };
        buckets.set(mat, b);
      } else {
        b.castShadow = b.castShadow || mesh.castShadow;
        b.receiveShadow = b.receiveShadow || mesh.receiveShadow;
      }
      b.geos.push(normalized);
    }

    if (directMeshes.length <= buckets.size) {
      for (const b of buckets.values()) {
        for (const g of b.geos) g.dispose();
      }
      return;
    }

    for (const mesh of directMeshes) {
      bone.remove(mesh);
    }

    for (const [mat, b] of buckets.entries()) {
      const merged = mergeGeometries(b.geos, false);
      for (const g of b.geos) g.dispose();
      if (!merged) continue;
      merged.computeBoundingSphere();
      trackGeo(merged);
      const mergedMesh = new THREE.Mesh(merged, mat);
      mergedMesh.castShadow = b.castShadow;
      mergedMesh.receiveShadow = b.receiveShadow;
      bone.add(mergedMesh);
    }
  };

  for (const bone of [
    pelvisPivot,
    torsoPivot,
    headPivot,
    leftLegPivot,
    leftKneePivot,
    rightLegPivot,
    rightKneePivot,
    leftArmPivot,
    leftForearmPivot,
    rightArmPivot,
    rightForearmPivot,
    weaponGroup,
    coatBackPivot,
    coatLeftPivot,
    coatRightPivot,
  ]) {
    mergeBoneDirectMeshes(bone);
  }

  return {
    root,
    rig: {
      pelvisPivot,
      torsoPivot,
      headPivot,
      leftLegPivot,
      leftKneePivot,
      rightLegPivot,
      rightKneePivot,
      leftArmPivot,
      leftForearmPivot,
      rightArmPivot,
      rightForearmPivot,
      weaponGroup,
      coatBackPivot,
      coatLeftPivot,
      coatRightPivot,
      eyeMaterial,
      eyeCoreMaterial,
      geometries,
      materials,
      textures,
    },
  };
}

export class StalkerAI {
  public readonly mesh: THREE.Group;

  private readonly rig: StalkerRig;
  private readonly callbacks: StalkerCallbacks;

  private position: Vec3Like = { x: 0, y: 4, z: 0 };
  private yaw = 0;
  private floor: FloorNumber = 2;
  private state: StalkerState = 'patrol';

  private path: WaypointNode[] = [];
  private pathIndex = 0;

  private distanceToPlayer = 20;
  private hasDirectLOS = false;
  private witnessedHideSpotId: string | null = null;
  private lastPlayerHidingSpotId: string | null = null;
  private hadDirectSightRecentlyTimer = 0;

  private lastKnownPlayerPos: Vec3Like | null = null;
  private investigateTargetPos: Vec3Like | null = null;
  private investigatePriorityRadius = 0;
  private investigateTimestamp = -Infinity;
  private investigatePauseTimer = 0;
  private investigateArrived = false;

  private searchTimer = 0;
  private patrolIdleTimer = 0;
  private repathCooldown = 0;

  private attackTimer = 0;
  private attackKillFired = false;
  private activeTargetPeerId: string | undefined = undefined;
  private postStrikeCooldown = 0;
  private stunTimer = 0;
  private lastMovedSpeed = 0;

  private stridePhase = 0;
  private lastStepHalfCycle = 0;
  private animTime = 0;
  private twitchSeed = 0;

  private stuckCheckTimer = 0;
  private lastStuckPos: Vec3Like = { x: 0, y: 4, z: 0 };

  private lastWorld: WorldInstance | null = null;
  private lastElapsedSec = 0;
  private hasUpdated = false;
  private rng: () => number = Math.random;

  constructor(callbacks?: StalkerCallbacks) {
    this.callbacks = callbacks ?? {};
    const built = buildStalkerModel();
    this.mesh = built.root;
    this.rig = built.rig;
  }

  public reset(world: WorldInstance, rng: () => number = Math.random): void {
    this.lastWorld = world;
    this.rng = rng;

    this.state = 'patrol';
    this.path = [];
    this.pathIndex = 0;

    this.hasDirectLOS = false;
    this.witnessedHideSpotId = null;
    this.lastPlayerHidingSpotId = null;
    this.hadDirectSightRecentlyTimer = 0;

    this.lastKnownPlayerPos = null;
    this.investigateTargetPos = null;
    this.investigatePriorityRadius = 0;
    this.investigateTimestamp = -Infinity;
    this.investigatePauseTimer = 0;
    this.investigateArrived = false;

    this.searchTimer = 0;
    this.patrolIdleTimer = 0;
    this.repathCooldown = 0;

    this.attackTimer = 0;
    this.attackKillFired = false;
    this.activeTargetPeerId = undefined;
    this.postStrikeCooldown = 0;
    this.stunTimer = 0;
    this.lastMovedSpeed = 0;

    this.stridePhase = 0;
    this.lastStepHalfCycle = 0;
    this.animTime = 0;
    this.twitchSeed = 0;

    this.stuckCheckTimer = 0;
    this.lastElapsedSec = 0;
    this.hasUpdated = false;

    const spawnWp = this.pickSpawnWaypoint(world, rng);
    if (spawnWp) {
      const groundY =
        world.floorSlabs.length > 0 || world.slopes.length > 0
          ? resolveGroundY(
              spawnWp.x,
              spawnWp.y,
              spawnWp.z,
              world.floorSlabs,
              world.slopes,
              0.85,
            )
          : spawnWp.y;
      this.position = { x: spawnWp.x, y: groundY, z: spawnWp.z };
    } else {
      this.position = { x: 0, y: FLOOR_HEIGHT, z: -6 };
    }

    this.floor = getFloorFromY(this.position.y);
    this.yaw = 0;
    this.lastStuckPos = { ...this.position };
    this.distanceToPlayer = dist3D(this.position, PLAYER_CONFIG.spawnPosition);

    // Choose initial patrol route
    this.assignNextPatrolPath(world);
    this.syncMeshAndAnimate(0, 0);
  }

  public onSoundEvent(event: SoundEvent): void {
    if (this.state === 'attacking' || this.state === 'stunned') return;
    if (
      this.hasUpdated &&
      this.lastElapsedSec < STALKER_CONFIG.spawnProtectionSec
    ) {
      return;
    }

    // Do not break off an active visual chase or witnessed hide hunt
    if (
      this.state === 'chase' &&
      (this.hasDirectLOS || this.witnessedHideSpotId !== null)
    ) {
      return;
    }

    const effectiveDist =
      dist2D(this.position, event.position) +
      Math.abs(this.floor - event.floor) * FLOOR_HEARING_PENALTY;

    if (effectiveDist > event.radius) return;

    // Avoid letting a tiny walk step override a major recent loud disturbance
    const eventTime = event.timestamp;
    if (
      this.state === 'investigate' &&
      event.radius < this.investigatePriorityRadius &&
      eventTime - this.investigateTimestamp < 1.5
    ) {
      return;
    }

    this.investigateTargetPos = { ...event.position };
    this.investigatePriorityRadius = event.radius;
    this.investigateTimestamp = eventTime;
    this.investigatePauseTimer = 0;
    this.investigateArrived = false;

    if (this.state === 'chase') {
      // Lost visual line of sight, but heard the player nearby — redirect chase
      this.lastKnownPlayerPos = { ...event.position };
      if (this.lastWorld) {
        this.computePathToPosition(this.lastWorld, event.position);
      }
      return;
    }

    this.state = 'investigate';
    if (this.lastWorld) {
      this.computePathToPosition(this.lastWorld, event.position);
    }
  }

  public update(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
    elapsedSec: number,
    coopTargets?: CoopTargetPlayer[],
  ): void {
    const safeDt = clamp(dt, 0, MAX_DELTA_TIME);
    this.lastWorld = world;
    this.lastElapsedSec = elapsedSec;
    this.hasUpdated = true;
    this.animTime += safeDt;

    this.floor = getFloorFromY(this.position.y);

    // Choose active pursuit target (single-player uses `player`; 2P co-op picks best standing target)
    let activePlayer: PlayerSnapshot = player;
    let activePeerId: string | undefined = undefined;
    let hasEligibleTarget = true;

    if (coopTargets && coopTargets.length > 0) {
      const standing = coopTargets.filter((t) => !t.isDowned && !t.immune);
      if (standing.length === 0) {
        hasEligibleTarget = false;
        activePlayer = coopTargets[0].snapshot;
        activePeerId = coopTargets[0].peerId;
      } else {
        // Prefer currently visible standing player, otherwise closest standing player
        let best = standing[0];
        let bestScore = Infinity;
        for (const candidate of standing) {
          const d = dist3D(this.position, candidate.snapshot.position);
          const visible =
            candidate.snapshot.hidingSpotId === null &&
            this.canSeePoint(
              world,
              candidate.snapshot.position,
              candidate.snapshot.eyePosition,
              candidate.snapshot.flashlightOn,
            );
          const score = visible ? d - 100 : d;
          if (score < bestScore) {
            bestScore = score;
            best = candidate;
          }
        }
        activePlayer = best.snapshot;
        activePeerId = best.peerId;
      }
    }

    this.activeTargetPeerId = activePeerId;
    this.distanceToPlayer = dist3D(this.position, player.position);

    // Stunned state (hit by Tranquilizer Crossbow or Double-Barrel Shotgun)
    if (this.state === 'stunned') {
      this.stunTimer = Math.max(0, this.stunTimer - safeDt);
      this.hasDirectLOS = false;
      this.witnessedHideSpotId = null;
      this.lastMovedSpeed = 0;
      if (this.stunTimer <= 0) {
        this.enterSearch(world, this.position);
      }
      this.syncMeshAndAnimate(safeDt, 0);
      return;
    }

    // Always allow automatic door opening when walking near a closed door
    this.tryOpenNearbyDoors(world, player);

    // Attacking state: dramatic overhead windup + downward slash -> kill / down
    if (this.state === 'attacking') {
      this.facePosition(activePlayer.position, safeDt, 16);
      this.attackTimer += safeDt;
      if (
        this.attackTimer >= STALKER_CONFIG.attackWindupSec &&
        !this.attackKillFired
      ) {
        this.attackKillFired = true;
        this.callbacks.onPlayerKilled?.(this.activeTargetPeerId);
      }
      this.lastMovedSpeed = 0;
      this.syncMeshAndAnimate(safeDt, 0);
      return;
    }

    if (this.postStrikeCooldown > 0) {
      this.postStrikeCooldown = Math.max(0, this.postStrikeCooldown - safeDt);
      const movedSpeed = this.updatePatrol(safeDt, world);
      this.lastMovedSpeed = movedSpeed;
      this.syncMeshAndAnimate(safeDt, movedSpeed);
      return;
    }

    // Spawn protection grace period or no standing co-op targets: calm patrol only
    if (elapsedSec < STALKER_CONFIG.spawnProtectionSec || !hasEligibleTarget) {
      this.hasDirectLOS = false;
      this.witnessedHideSpotId = null;
      this.lastPlayerHidingSpotId = activePlayer.hidingSpotId;
      this.hadDirectSightRecentlyTimer = 0;
      const movedSpeed = this.updatePatrol(safeDt, world);
      this.lastMovedSpeed = movedSpeed;
      this.syncMeshAndAnimate(safeDt, movedSpeed);
      return;
    }

    // --- Perception & Hiding Witness Logic ---
    this.updatePerception(safeDt, world, activePlayer);

    // Check lethal attack initiation before movement
    if (this.tryStartLethalAttack(world, activePlayer)) {
      this.lastMovedSpeed = 0;
      this.syncMeshAndAnimate(safeDt, 0);
      return;
    }

    // --- State Execution ---
    let movedSpeed = 0;
    switch (this.state) {
      case 'chase':
        movedSpeed = this.updateChase(safeDt, world, activePlayer);
        break;
      case 'investigate':
        movedSpeed = this.updateInvestigate(safeDt, world);
        break;
      case 'search':
        movedSpeed = this.updateSearch(safeDt, world);
        break;
      case 'patrol':
      default:
        movedSpeed = this.updatePatrol(safeDt, world);
        break;
    }

    // Re-check lethal attack right after closing distance this frame
    this.distanceToPlayer = dist3D(this.position, player.position);
    this.tryStartLethalAttack(world, activePlayer);

    this.lastMovedSpeed = movedSpeed;
    this.syncMeshAndAnimate(safeDt, movedSpeed);
  }

  public applyStun(
    durationSec: number,
    world?: WorldInstance,
    knockbackDir?: Vec3Like,
    knockbackDist = 0,
  ): void {
    const safeDuration = clamp(Number.isFinite(durationSec) ? durationSec : 0, 0.5, 18.0);
    this.state = 'stunned';
    this.stunTimer = Math.min(18.0, Math.max(this.stunTimer, safeDuration));
    this.attackTimer = 0;
    this.attackKillFired = false;
    this.hasDirectLOS = false;
    this.witnessedHideSpotId = null;
    this.hadDirectSightRecentlyTimer = 0;
    this.path = [];
    this.pathIndex = 0;

    if (knockbackDir && knockbackDist > 0.05) {
      const horizLen = Math.hypot(knockbackDir.x, knockbackDir.z);
      if (horizLen > 1e-4) {
        const kx = (knockbackDir.x / horizLen) * knockbackDist;
        const kz = (knockbackDir.z / horizLen) * knockbackDist;
        const target = {
          x: this.position.x + kx,
          y: this.position.y,
          z: this.position.z + kz,
        };
        const resolved =
          world && world.colliders.length > 0
            ? resolveCylinderCollisions(target, STALKER_CONFIG.radius, STALKER_CONFIG.height, world.colliders, 4)
            : target;
        this.position.x = resolved.x;
        this.position.z = resolved.z;
        if (world && (world.floorSlabs.length > 0 || world.slopes.length > 0)) {
          this.position.y = Math.max(
            -4.0,
            resolveGroundY(this.position.x, this.position.y, this.position.z, world.floorSlabs, world.slopes, 0.85),
          );
          this.floor = getFloorFromY(this.position.y);
        }
      }
    }
  }

  public getStunRemaining(): number {
    return this.state === 'stunned' ? this.stunTimer : 0;
  }

  /**
   * Called in 2P co-op after downing one survivor while the other survivor is still alive,
   * giving a brief cooldown so the Stalker moves off to patrol/hunt instead of camping.
   */
  public recoverAfterCoopHit(world: WorldInstance, cooldownSec = 3.2): void {
    this.state = 'patrol';
    this.attackTimer = 0;
    this.attackKillFired = false;
    this.hasDirectLOS = false;
    this.witnessedHideSpotId = null;
    this.hadDirectSightRecentlyTimer = 0;
    this.postStrikeCooldown = cooldownSec;
    this.assignNextPatrolPath(world);
  }

  public getNetworkState(): {
    position: Vec3Like;
    yaw: number;
    floor: FloorNumber;
    state: StalkerState;
    speed: number;
    attackProgress: number;
  } {
    return {
      position: { ...this.position },
      yaw: this.yaw,
      floor: this.floor,
      state: this.state,
      speed: this.lastMovedSpeed,
      attackProgress:
        this.state === 'attacking'
          ? clamp(this.attackTimer / STALKER_CONFIG.attackWindupSec, 0, 1)
          : 0,
    };
  }

  /**
   * Guest-side smooth visual mirror of the Host's authoritative Stalker state.
   */
  public applyNetworkState(
    dt: number,
    targetPos: Vec3Like,
    targetYaw: number,
    targetState: StalkerState,
    movedSpeed: number,
    attackProgress: number,
    localPlayerPos: Vec3Like,
  ): void {
    const safeDt = clamp(dt, 0, MAX_DELTA_TIME);
    this.animTime += safeDt;
    const jumpDist = dist3D(this.position, targetPos);
    if (!this.hasUpdated || jumpDist > 5.0) {
      this.position = { ...targetPos };
      this.yaw = normalizeAngle(targetYaw);
      this.hasUpdated = true;
    } else {
      const alpha = 1 - Math.exp(-14 * safeDt);
      this.position.x = lerp(this.position.x, targetPos.x, alpha);
      this.position.y = lerp(this.position.y, targetPos.y, alpha);
      this.position.z = lerp(this.position.z, targetPos.z, alpha);
      this.yaw = lerpAngle(this.yaw, targetYaw, alpha);
    }

    this.floor = getFloorFromY(this.position.y);
    this.state = targetState;
    this.attackTimer = attackProgress * STALKER_CONFIG.attackWindupSec;
    this.distanceToPlayer = dist3D(this.position, localPlayerPos);
    this.hasDirectLOS = targetState === 'chase' || targetState === 'attacking';
    this.lastMovedSpeed = movedSpeed;
    this.syncMeshAndAnimate(safeDt, movedSpeed);
  }

  public getFaceWorldPosition(): Vec3Like {
    const fwdX = Math.sin(this.yaw);
    const fwdZ = Math.cos(this.yaw);
    return {
      x: this.position.x + fwdX * 0.14,
      y: this.position.y + STALKER_CONFIG.eyeHeight,
      z: this.position.z + fwdZ * 0.14,
    };
  }

  public getSnapshot(): StalkerSnapshot {
    let pathLen = 0;
    if (this.pathIndex < this.path.length) {
      pathLen += dist3D(this.position, this.path[this.pathIndex]);
      for (let i = this.pathIndex; i < this.path.length - 1; i += 1) {
        pathLen += dist3D(this.path[i], this.path[i + 1]);
      }
    }

    return {
      position: { ...this.position },
      yaw: this.yaw,
      floor: this.floor,
      state: this.state,
      distanceToPlayer: this.distanceToPlayer,
      hasLineOfSight: this.hasDirectLOS,
      pathLength: pathLen,
      witnessedHideSpotId: this.witnessedHideSpotId,
    };
  }

  public setPositionForTest(pos: Vec3Like, yaw?: number): void {
    this.position = { x: pos.x, y: Math.max(-4.0, pos.y), z: pos.z };
    this.floor = getFloorFromY(this.position.y);
    if (yaw !== undefined) {
      this.yaw = normalizeAngle(yaw);
    }
    this.lastStuckPos = { ...this.position };
    this.syncMeshAndAnimate(0, 0);
  }

  public dispose(): void {
    for (let i = 0; i < this.rig.geometries.length; i++) {
      this.rig.geometries[i].dispose();
    }
    for (let i = 0; i < this.rig.materials.length; i++) {
      this.rig.materials[i].dispose();
    }
  }

  private pickSpawnWaypoint(
    world: WorldInstance,
    rng: () => number,
  ): WaypointNode | null {
    if (world.waypoints.length === 0) return null;

    const playerStartWp = findNearestWaypoint(
      PLAYER_CONFIG.spawnPosition,
      world.waypoints,
      true,
    );

    const flagged = world.waypoints.filter(
      (wp) => wp.stalkerSpawnCandidate && (wp.floor === 2 || wp.floor === 3),
    );
    const upperFloorFallback = world.waypoints.filter(
      (wp) => wp.floor === 2 || wp.floor === 3,
    );
    const pool =
      flagged.length > 0
        ? flagged
        : upperFloorFallback.length > 0
          ? upperFloorFallback
          : world.waypoints;

    const MIN_SPAWN_EUCLIDEAN = 15.0;
    const farCandidates: WaypointNode[] = [];
    let farthestWp: WaypointNode = pool[0];
    let farthestScore = -1;

    for (let i = 0; i < pool.length; i++) {
      const candidate = pool[i];
      const euclidean = dist3D(PLAYER_CONFIG.spawnPosition, candidate);
      const path = findWaypointPath(
        playerStartWp.id,
        candidate.id,
        world.waypoints,
      );
      const length =
        path.length > 0 ? computePathLength(path) : euclidean;

      if (
        path.length > 0 &&
        length >= MIN_SPAWN_PATH_LENGTH &&
        euclidean >= MIN_SPAWN_EUCLIDEAN
      ) {
        farCandidates.push(candidate);
      }
      const score = euclidean + length * 0.5;
      if (score > farthestScore) {
        farthestScore = score;
        farthestWp = candidate;
      }
    }

    if (farCandidates.length > 0) {
      const index = Math.min(
        farCandidates.length - 1,
        Math.floor(rng() * farCandidates.length),
      );
      return farCandidates[index];
    }

    return farthestWp;
  }

  private updatePerception(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
  ): void {
    const justEnteredHide =
      player.hidingSpotId !== null &&
      player.hidingSpotId !== this.lastPlayerHidingSpotId;

    if (player.hidingSpotId === null) {
      this.witnessedHideSpotId = null;
      const sees = this.canSeePoint(
        world,
        player.position,
        player.eyePosition,
        player.flashlightOn,
      );
      this.hasDirectLOS = sees;

      if (sees) {
        this.hadDirectSightRecentlyTimer = SIGHT_MEMORY_WINDOW;
        this.lastKnownPlayerPos = { ...player.position };
        this.enterChase(world, player.position);
      } else {
        this.hadDirectSightRecentlyTimer = Math.max(
          0,
          this.hadDirectSightRecentlyTimer - dt,
        );
      }
    } else {
      // Player is currently hidden inside a wardrobe or under furniture
      if (justEnteredHide) {
        const spot = world.hideSpots.find((s) => s.id === player.hidingSpotId);
        const sawEnterSpot =
          spot !== undefined &&
          this.canSeePoint(
            world,
            spot.exitPos,
            {
              x: spot.exitPos.x,
              y: spot.exitPos.y + 1.15,
              z: spot.exitPos.z,
            },
            player.flashlightOn,
          );

        if (this.hadDirectSightRecentlyTimer > 0 || sawEnterSpot) {
          this.witnessedHideSpotId = player.hidingSpotId;
          const target = spot ? spot.exitPos : player.position;
          this.lastKnownPlayerPos = { ...target };
          this.enterChase(world, target);
        } else {
          this.witnessedHideSpotId = null;
        }
      }

      if (this.witnessedHideSpotId === player.hidingSpotId) {
        this.hasDirectLOS = true;
        const spot = world.hideSpots.find(
          (s) => s.id === this.witnessedHideSpotId,
        );
        if (spot) {
          this.lastKnownPlayerPos = { ...spot.exitPos };
        }
      } else {
        // Hidden unseen — Stalker cannot spot the player
        this.hasDirectLOS = false;
        this.hadDirectSightRecentlyTimer = 0;
      }
    }

    this.lastPlayerHidingSpotId = player.hidingSpotId;
  }

  private canSeePoint(
    world: WorldInstance,
    targetFootPos: Vec3Like,
    targetEyePos: Vec3Like,
    flashlightOn: boolean,
  ): boolean {
    const stalkerEye = this.getEyePosition();
    const maxRange =
      STALKER_CONFIG.visionRange +
      (flashlightOn ? STALKER_CONFIG.visionRangeFlashlightBonus : 0);

    const dist = dist3D(stalkerEye, targetEyePos);
    if (dist > maxRange) return false;

    if (Math.abs(this.position.y - targetFootPos.y) > 2.8) {
      return false;
    }

    const dx = targetFootPos.x - this.position.x;
    const dz = targetFootPos.z - this.position.z;
    const horizDist = Math.hypot(dx, dz);

    // Allow close-quarters peripheral awareness within 1.35m when unhidden
    if (horizDist > 1.35) {
      const fwdX = Math.sin(this.yaw);
      const fwdZ = Math.cos(this.yaw);
      const dot = (fwdX * dx + fwdZ * dz) / horizDist;
      const cosHalfFov = Math.cos(
        ((STALKER_CONFIG.visionFovDeg * 0.5) * Math.PI) / 180,
      );
      if (dot < cosHalfFov) return false;
    }

    return hasLineOfSight(stalkerEye, targetEyePos, world.colliders);
  }

  private enterChase(world: WorldInstance, targetPos: Vec3Like): void {
    const wasChasing = this.state === 'chase';
    this.state = 'chase';
    this.patrolIdleTimer = 0;
    this.investigatePauseTimer = 0;

    if (!wasChasing) {
      this.repathCooldown = 0;
      this.computePathToPosition(world, targetPos);
      this.callbacks.onPlayerSpotted?.();
    }
  }

  private tryStartLethalAttack(
    world: WorldInstance,
    player: PlayerSnapshot,
  ): boolean {
    if (this.state === 'attacking') return true;

    // Case 1: Witnessed hiding spot — pull player out and kill
    if (
      player.hidingSpotId !== null &&
      this.witnessedHideSpotId === player.hidingSpotId
    ) {
      const spot = world.hideSpots.find(
        (s) => s.id === this.witnessedHideSpotId,
      );
      const targetPos = spot ? spot.exitPos : player.position;
      const dHoriz = dist2D(this.position, targetPos);
      const dVert = Math.abs(this.position.y - targetPos.y);
      const dAnchor = spot ? dist2D(this.position, spot.anchorPos) : dHoriz;

      if (
        Math.min(dHoriz, dAnchor) <= STALKER_CONFIG.attackRange &&
        dVert < 1.3
      ) {
        this.facePosition(targetPos, 1, 100);
        const facePos = this.getFaceWorldPosition();
        if (spot) {
          this.callbacks.onPullPlayerFromHide?.(spot, facePos, this.activeTargetPeerId);
        }
        this.beginAttack(facePos);
        return true;
      }
      return false;
    }

    // Case 2: Unhidden player in close range with unobstructed line of sight
    if (player.hidingSpotId === null) {
      const dHoriz = dist2D(this.position, player.position);
      const dVert = Math.abs(this.position.y - player.position.y);
      if (dHoriz <= STALKER_CONFIG.attackRange && dVert < 1.3) {
        const clear =
          this.hasDirectLOS ||
          hasLineOfSight(
            this.getEyePosition(),
            player.eyePosition,
            world.colliders,
          );
        if (clear) {
          this.facePosition(player.position, 1, 100);
          this.beginAttack(this.getFaceWorldPosition());
          return true;
        }
      }
    }

    return false;
  }

  private beginAttack(facePos: Vec3Like): void {
    this.state = 'attacking';
    this.attackTimer = 0;
    this.attackKillFired = false;
    this.path = [];
    this.pathIndex = 0;
    this.callbacks.onAttackStart?.(facePos, this.activeTargetPeerId);
  }

  private updatePatrol(dt: number, world: WorldInstance): number {
    if (this.patrolIdleTimer > 0) {
      this.patrolIdleTimer -= dt;
      return 0;
    }

    if (this.pathIndex >= this.path.length) {
      this.patrolIdleTimer = 0.6 + this.rng() * 0.7;
      this.assignNextPatrolPath(world);
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.patrolSpeed);
  }

  private updateInvestigate(dt: number, world: WorldInstance): number {
    if (!this.investigateTargetPos) {
      this.state = 'patrol';
      this.assignNextPatrolPath(world);
      return 0;
    }

    const distToTarget = dist2D(this.position, this.investigateTargetPos);
    const sameFloor =
      Math.abs(this.position.y - this.investigateTargetPos.y) < 1.5;

    if (
      !this.investigateArrived &&
      (this.pathIndex >= this.path.length || (sameFloor && distToTarget < 1.0))
    ) {
      this.investigateArrived = true;
      this.investigatePauseTimer = STALKER_CONFIG.investigatePauseSec;
      this.path = [];
      this.pathIndex = 0;
    }

    if (this.investigateArrived) {
      this.investigatePauseTimer -= dt;
      // Slow suspicious scan left and right while pausing at sound origin
      this.yaw = normalizeAngle(
        this.yaw + Math.sin(this.animTime * 2.1) * 0.85 * dt,
      );
      if (this.investigatePauseTimer <= 0) {
        this.enterSearch(world, this.investigateTargetPos);
      }
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.investigateSpeed);
  }

  private updateChase(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
  ): number {
    let chaseTarget: Vec3Like | null = null;

    if (this.witnessedHideSpotId !== null) {
      const spot = world.hideSpots.find(
        (s) => s.id === this.witnessedHideSpotId,
      );
      chaseTarget = spot ? spot.exitPos : this.lastKnownPlayerPos;
    } else if (this.hasDirectLOS && player.hidingSpotId === null) {
      chaseTarget = player.position;
      this.lastKnownPlayerPos = { ...player.position };
    } else {
      chaseTarget = this.lastKnownPlayerPos;
    }

    if (!chaseTarget) {
      this.enterSearch(world, this.position);
      return 0;
    }

    const sameFloor = Math.abs(this.position.y - chaseTarget.y) < 0.9;
    const horizDist = dist2D(this.position, chaseTarget);

    // Direct close-range pursuit on the same floor when unobstructed
    const canDirectPursue =
      sameFloor &&
      (horizDist < DIRECT_CHASE_RANGE || this.pathIndex >= this.path.length) &&
      (this.hasDirectLOS ||
        this.witnessedHideSpotId !== null ||
        hasLineOfSight(
          this.getEyePosition(),
          { x: chaseTarget.x, y: chaseTarget.y + 1.1, z: chaseTarget.z },
          world.colliders,
        ));

    if (canDirectPursue) {
      const moved = this.moveTowardPoint(
        chaseTarget,
        STALKER_CONFIG.chaseSpeed,
        dt,
        world,
        STALKER_CONFIG.radius,
      );
      if (
        !this.hasDirectLOS &&
        this.witnessedHideSpotId === null &&
        dist2D(this.position, chaseTarget) < 0.85
      ) {
        this.enterSearch(world, chaseTarget);
      }
      return moved;
    }

    // Periodic A* repathing while actively chasing
    this.repathCooldown -= dt;
    if (
      this.repathCooldown <= 0 &&
      (this.hasDirectLOS || this.witnessedHideSpotId !== null)
    ) {
      this.repathCooldown = REPATH_CHASE_INTERVAL;
      this.computePathToPosition(world, chaseTarget);
    }

    if (this.pathIndex >= this.path.length) {
      if (this.hasDirectLOS || this.witnessedHideSpotId !== null) {
        this.computePathToPosition(world, chaseTarget);
        return this.moveTowardPoint(
          chaseTarget,
          STALKER_CONFIG.chaseSpeed,
          dt,
          world,
          STALKER_CONFIG.radius,
        );
      }
      this.enterSearch(world, chaseTarget);
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.chaseSpeed);
  }

  private enterSearch(world: WorldInstance, originPos: Vec3Like): void {
    this.state = 'search';
    this.searchTimer = STALKER_CONFIG.searchDurationSec;
    this.investigateTargetPos = null;
    this.assignLocalSearchPath(world, originPos);
  }

  private updateSearch(dt: number, world: WorldInstance): number {
    this.searchTimer -= dt;
    if (this.searchTimer <= 0) {
      this.state = 'patrol';
      this.lastKnownPlayerPos = null;
      this.assignNextPatrolPath(world);
      return 0;
    }

    if (this.pathIndex >= this.path.length) {
      this.assignLocalSearchPath(
        world,
        this.lastKnownPlayerPos ?? this.position,
      );
    }

    return this.followPath(dt, world, STALKER_CONFIG.searchSpeed);
  }

  private followPath(dt: number, world: WorldInstance, speed: number): number {
    if (this.pathIndex >= this.path.length) return 0;

    let targetWp = this.path[this.pathIndex];
    while (
      this.pathIndex < this.path.length &&
      dist2D(this.position, targetWp) < WAYPOINT_REACH_DIST &&
      Math.abs(this.position.y - targetWp.y) < 1.35
    ) {
      this.pathIndex++;
      if (this.pathIndex < this.path.length) {
        targetWp = this.path[this.pathIndex];
      }
    }

    if (this.pathIndex >= this.path.length) return 0;

    // Use a slightly slimmed radius on authored centerline waypoints so narrow
    // doorways and stair railings never snag the Stalker while still blocking walls.
    const movedSpeed = this.moveTowardPoint(
      targetWp,
      speed,
      dt,
      world,
      0.32,
    );

    // Stuck recovery guard
    this.stuckCheckTimer += dt;
    if (this.stuckCheckTimer >= 0.9) {
      const progress = dist3D(this.position, this.lastStuckPos);
      this.lastStuckPos = { ...this.position };
      this.stuckCheckTimer = 0;

      if (progress < 0.1) {
        if (this.pathIndex + 1 < this.path.length) {
          this.pathIndex++;
        } else {
          this.assignNextPatrolPath(world);
        }
      }
    }

    return movedSpeed;
  }

  private moveTowardPoint(
    target: Vec3Like,
    speed: number,
    dt: number,
    world: WorldInstance,
    collisionRadius: number,
  ): number {
    const dx = target.x - this.position.x;
    const dz = target.z - this.position.z;
    const horizDist = Math.hypot(dx, dz);

    if (horizDist < 1e-4) return 0;

    this.facePosition(target, dt, 10);

    const step = Math.min(horizDist, speed * dt);
    const nextX = this.position.x + (dx / horizDist) * step;
    const nextZ = this.position.z + (dz / horizDist) * step;

    const resolved =
      world.colliders.length > 0
        ? resolveCylinderCollisions(
            { x: nextX, y: this.position.y, z: nextZ },
            collisionRadius,
            STALKER_CONFIG.height,
            world.colliders,
            3,
          )
        : { x: nextX, y: this.position.y, z: nextZ };

    let nextY = this.position.y;
    if (world.floorSlabs.length > 0 || world.slopes.length > 0) {
      nextY = resolveGroundY(
        resolved.x,
        this.position.y,
        resolved.z,
        world.floorSlabs,
        world.slopes,
        0.85,
      );
    } else if (horizDist > 1e-4) {
      const frac = clamp(step / horizDist, 0, 1);
      nextY = lerp(this.position.y, target.y, frac);
    }

    const actualMoved = Math.hypot(
      resolved.x - this.position.x,
      resolved.z - this.position.z,
    );

    this.position.x = resolved.x;
    this.position.y = Math.max(-4.0, nextY);
    this.position.z = resolved.z;
    this.floor = getFloorFromY(this.position.y);

    return dt > 0 ? actualMoved / dt : 0;
  }

  private facePosition(target: Vec3Like, dt: number, turnRate: number): void {
    const dx = target.x - this.position.x;
    const dz = target.z - this.position.z;
    if (dx * dx + dz * dz < 1e-6) return;

    const desiredYaw = Math.atan2(dx, dz);
    const diff = normalizeAngle(desiredYaw - this.yaw);
    const t = dt >= 1 ? 1 : 1 - Math.exp(-turnRate * dt);
    this.yaw = normalizeAngle(this.yaw + diff * t);
  }

  private tryOpenNearbyDoors(
    world: WorldInstance,
    player: PlayerSnapshot,
  ): void {
    const stalkerCenter: Vec3Like = {
      x: this.position.x,
      y: this.position.y + STALKER_CONFIG.height * 0.5,
      z: this.position.z,
    };

    for (let i = 0; i < world.doors.length; i++) {
      const door = world.doors[i];
      if (door.isOpen) continue;

      const doorFloorY = (door.floor - 1) * FLOOR_HEIGHT;
      if (Math.abs(this.position.y - doorFloorY) > 1.8) continue;

      const dFeet = dist3D(this.position, door.centerPos);
      const dCenter = dist3D(stalkerCenter, door.centerPos);
      if (Math.min(dFeet, dCenter) < STALKER_CONFIG.doorOpenDistance) {
        world.setDoorOpen(door.id, true);
        const distPlayer = dist3D(door.centerPos, player.position);
        this.callbacks.onDoorOpened?.(door, distPlayer);
      }
    }
  }

  private computePathToPosition(world: WorldInstance, targetPos: Vec3Like): void {
    if (world.waypoints.length === 0) {
      this.path = [];
      this.pathIndex = 0;
      return;
    }

    const startWp = findNearestWaypoint(this.position, world.waypoints, true);
    const goalWp = findNearestWaypoint(targetPos, world.waypoints, true);
    const openShortcuts = world.getOpenShortcutIds?.();
    const computed = findWaypointPath(startWp.id, goalWp.id, world.waypoints, openShortcuts);

    this.path = computed;
    this.pathIndex = 0;

    // Avoid backtracking slightly to startWp when already closer to the next node
    if (
      this.path.length >= 2 &&
      dist2D(this.position, this.path[0]) < 0.85
    ) {
      this.pathIndex = 1;
    }
  }

  private assignNextPatrolPath(world: WorldInstance): void {
    if (world.waypoints.length === 0) {
      this.path = [];
      this.pathIndex = 0;
      return;
    }

    const startWp = findNearestWaypoint(this.position, world.waypoints, true);
    const farNodes = world.waypoints.filter(
      (wp) => wp.id !== startWp.id && dist3D(this.position, wp) >= 7.5,
    );
    const pool = farNodes.length > 0 ? farNodes : world.waypoints;

    for (let attempt = 0; attempt < 6; attempt++) {
      const pick =
        pool[Math.min(pool.length - 1, Math.floor(this.rng() * pool.length))];
      const computed = findWaypointPath(startWp.id, pick.id, world.waypoints);
      if (computed.length >= 2) {
        this.path = computed;
        this.pathIndex = 1;
        return;
      }
    }

    this.path = [startWp];
    this.pathIndex = 0;
  }

  private assignLocalSearchPath(
    world: WorldInstance,
    originPos: Vec3Like,
  ): void {
    if (world.waypoints.length === 0) return;

    const currentWp = findNearestWaypoint(this.position, world.waypoints, true);
    const nearby = world.waypoints.filter(
      (wp) =>
        wp.id !== currentWp.id &&
        Math.abs(wp.y - originPos.y) < 1.8 &&
        dist2D(wp, originPos) <= 8.5,
    );

    const pool = nearby.length > 0 ? nearby : world.waypoints;
    const pick =
      pool[Math.min(pool.length - 1, Math.floor(this.rng() * pool.length))];
    const computed = findWaypointPath(currentWp.id, pick.id, world.waypoints);

    this.path = computed;
    this.pathIndex = computed.length >= 2 ? 1 : 0;
  }

  private getEyePosition(): Vec3Like {
    return {
      x: this.position.x,
      y: this.position.y + STALKER_CONFIG.eyeHeight,
      z: this.position.z,
    };
  }

  private syncMeshAndAnimate(dt: number, movedSpeed: number): void {
    this.mesh.position.set(this.position.x, this.position.y, this.position.z);
    this.mesh.rotation.set(0, this.yaw, 0);

    const { rig } = this;

    // --- Stunned Animation: Kneeling & clutching head in shuddering agony ---
    if (this.state === 'stunned') {
      const blend = dt > 0 ? 1 - Math.exp(-10 * dt) : 1;
      const tremor = Math.sin(this.animTime * 22.0) * 0.08;
      rig.eyeMaterial.emissiveIntensity = 0.55 + 0.35 * Math.abs(Math.sin(this.animTime * 8.0));
      rig.pelvisPivot.position.y = lerp(rig.pelvisPivot.position.y, 0.56, blend);
      rig.pelvisPivot.rotation.x = lerp(rig.pelvisPivot.rotation.x, 0.56, blend);
      rig.pelvisPivot.rotation.y = lerp(rig.pelvisPivot.rotation.y, tremor * 1.4, blend);
      rig.leftLegPivot.rotation.x = lerp(rig.leftLegPivot.rotation.x, -0.92, blend);
      rig.leftKneePivot.rotation.x = lerp(rig.leftKneePivot.rotation.x, 1.45, blend);
      rig.rightLegPivot.rotation.x = lerp(rig.rightLegPivot.rotation.x, -0.58, blend);
      rig.rightKneePivot.rotation.x = lerp(rig.rightKneePivot.rotation.x, 1.12, blend);
      rig.leftArmPivot.rotation.x = lerp(rig.leftArmPivot.rotation.x, -2.1, blend);
      rig.leftForearmPivot.rotation.x = lerp(rig.leftForearmPivot.rotation.x, -1.35, blend);
      rig.rightArmPivot.rotation.x = lerp(rig.rightArmPivot.rotation.x, -1.85, blend);
      rig.rightForearmPivot.rotation.x = lerp(rig.rightForearmPivot.rotation.x, -1.25, blend);
      rig.headPivot.rotation.set(0.32 + tremor, tremor * 2.2, Math.sin(this.animTime * 15) * 0.16);
      return;
    }

    // Reset knee bends smoothly when standing back up from stun
    const kneeBlend = dt > 0 ? 1 - Math.exp(-10 * dt) : 1;
    rig.leftKneePivot.rotation.x = lerp(rig.leftKneePivot.rotation.x, 0, kneeBlend);
    rig.rightKneePivot.rotation.x = lerp(rig.rightKneePivot.rotation.x, 0, kneeBlend);

    // --- Attacking Animation: Dramatic overhead windup + vicious downward slash ---
    if (this.state === 'attacking') {
      const p = clamp(
        this.attackTimer / STALKER_CONFIG.attackWindupSec,
        0,
        1,
      );

      rig.eyeMaterial.emissiveIntensity = 3.8;
      rig.leftLegPivot.rotation.x = -0.22;
      rig.rightLegPivot.rotation.x = 0.28;

      if (p < 0.52) {
        // Overhead windup
        const w = p / 0.52;
        const eased = 1 - Math.pow(1 - w, 2);
        rig.pelvisPivot.position.y = 0.94 + eased * 0.05;
        rig.pelvisPivot.rotation.x = lerp(0.18, -0.2, eased);
        rig.pelvisPivot.rotation.y = lerp(0, -0.24, eased);

        rig.rightArmPivot.rotation.x = lerp(-0.9, -2.78, eased);
        rig.rightArmPivot.rotation.z = lerp(0, -0.22, eased);
        rig.rightForearmPivot.rotation.x = lerp(-0.45, -0.28, eased);

        rig.leftArmPivot.rotation.x = lerp(-0.4, -1.15, eased);
        rig.leftForearmPivot.rotation.x = -0.5;

        rig.headPivot.rotation.set(-0.18 * eased, 0.14 * eased, 0.22 * eased);
      } else {
        // Explosive downward slash
        const s = (p - 0.52) / 0.48;
        const slashCurve = s * s * (3 - 2 * s);
        rig.pelvisPivot.position.y = 0.99 - slashCurve * 0.1;
        rig.pelvisPivot.rotation.x = lerp(-0.2, 0.36, slashCurve);
        rig.pelvisPivot.rotation.y = lerp(-0.24, 0.3, slashCurve);

        rig.rightArmPivot.rotation.x = lerp(-2.78, -0.2, slashCurve);
        rig.rightArmPivot.rotation.z = lerp(-0.22, 0.14, slashCurve);
        rig.rightForearmPivot.rotation.x = lerp(-0.28, -0.65, slashCurve);

        rig.leftArmPivot.rotation.x = lerp(-1.15, -0.4, slashCurve);
        rig.leftForearmPivot.rotation.x = -0.6;

        rig.headPivot.rotation.set(0.16 * slashCurve, -0.1 * slashCurve, -0.26 * slashCurve);
      }
      return;
    }

    // --- Locomotion Stride & Footstep Cadence ---
    const isMoving = movedSpeed > 0.15;
    if (isMoving) {
      const cadence = 2.4 + movedSpeed * 1.45;
      this.stridePhase += cadence * dt;

      const halfCycle = Math.floor(this.stridePhase / Math.PI);
      if (halfCycle > this.lastStepHalfCycle) {
        this.lastStepHalfCycle = halfCycle;
        this.callbacks.onFootstep?.({ ...this.position }, this.floor);
      }
    }

    const speedRatio = clamp(movedSpeed / STALKER_CONFIG.chaseSpeed, 0, 1);
    const legAmp = isMoving ? 0.26 + speedRatio * 0.34 : 0;
    const strideSin = Math.sin(this.stridePhase);
    const strideBob = isMoving ? Math.abs(Math.sin(this.stridePhase)) * 0.045 : 0;

    const blend = dt > 0 ? 1 - Math.exp(-12 * dt) : 1;

    rig.leftLegPivot.rotation.x = lerp(
      rig.leftLegPivot.rotation.x,
      strideSin * legAmp,
      blend,
    );
    rig.rightLegPivot.rotation.x = lerp(
      rig.rightLegPivot.rotation.x,
      -strideSin * legAmp,
      blend,
    );

    // Coat flare & sway with movement
    rig.coatBackPivot.rotation.x = lerp(
      rig.coatBackPivot.rotation.x,
      -0.06 - speedRatio * 0.22 - Math.abs(strideSin) * 0.08,
      blend,
    );
    rig.coatLeftPivot.rotation.z = lerp(
      rig.coatLeftPivot.rotation.z,
      0.06 + strideSin * 0.07 * speedRatio,
      blend,
    );
    rig.coatRightPivot.rotation.z = lerp(
      rig.coatRightPivot.rotation.z,
      -0.06 - strideSin * 0.07 * speedRatio,
      blend,
    );

    // Torso predatory hunch
    const targetHunch =
      this.state === 'chase'
        ? 0.28
        : this.state === 'investigate'
          ? 0.2
          : 0.14;
    rig.pelvisPivot.position.y = lerp(
      rig.pelvisPivot.position.y,
      0.94 + strideBob,
      blend,
    );
    rig.pelvisPivot.rotation.x = lerp(
      rig.pelvisPivot.rotation.x,
      targetHunch,
      blend,
    );
    rig.pelvisPivot.rotation.y = lerp(
      rig.pelvisPivot.rotation.y,
      isMoving ? strideSin * 0.08 : 0,
      blend,
    );
    rig.pelvisPivot.rotation.z = lerp(
      rig.pelvisPivot.rotation.z,
      isMoving ? Math.cos(this.stridePhase) * 0.035 : 0,
      blend,
    );

    // Arms & Cleaver posture per state
    const leftArmTargetX =
      this.state === 'chase'
        ? -0.65 - strideSin * 0.42
        : -0.1 - strideSin * legAmp * 0.7;
    rig.leftArmPivot.rotation.x = lerp(
      rig.leftArmPivot.rotation.x,
      leftArmTargetX,
      blend,
    );
    rig.leftForearmPivot.rotation.x = lerp(
      rig.leftForearmPivot.rotation.x,
      this.state === 'chase' ? -0.65 : -0.25,
      blend,
    );

    const rightArmTargetX =
      this.state === 'chase'
        ? -1.12 + strideSin * 0.2
        : this.state === 'investigate'
          ? -0.58 + strideSin * 0.12
          : this.state === 'search'
            ? -0.45 + Math.sin(this.animTime * 2.4) * 0.1
            : -0.28 + strideSin * legAmp * 0.45;
    rig.rightArmPivot.rotation.x = lerp(
      rig.rightArmPivot.rotation.x,
      rightArmTargetX,
      blend,
    );
    rig.rightArmPivot.rotation.z = lerp(rig.rightArmPivot.rotation.z, 0, blend);
    rig.rightForearmPivot.rotation.x = lerp(
      rig.rightForearmPivot.rotation.x,
      this.state === 'chase' ? -0.45 : -0.35,
      blend,
    );

    // Eye glow intensity scales with threat state (vivid crimson >= 2.6 even in patrol)
    const targetEmissive =
      this.state === 'chase'
        ? 3.3
        : this.state === 'investigate' || this.state === 'search'
          ? 2.9
          : 2.6;
    rig.eyeMaterial.emissiveIntensity = lerp(
      rig.eyeMaterial.emissiveIntensity,
      targetEmissive,
      blend,
    );

    // Head animation: erratic twitch during `search`, eerie locked stare during `chase`
    if (this.state === 'search') {
      this.twitchSeed += dt;
      const snapPulse =
        Math.sin(this.twitchSeed * 19.0) * Math.sin(this.twitchSeed * 7.3);
      const sharpTwitch = snapPulse > 0.65 ? (snapPulse - 0.65) * 1.35 : 0;
      const headYaw =
        Math.sin(this.animTime * 2.6) * 0.48 +
        Math.sin(this.animTime * 13.7) * 0.14;
      const headRoll =
        Math.cos(this.animTime * 3.1) * 0.18 +
        (Math.sin(this.animTime * 23.0) > 0 ? sharpTwitch : -sharpTwitch);
      const headPitch = Math.sin(this.animTime * 4.2) * 0.1;

      rig.headPivot.rotation.set(headPitch, headYaw, headRoll);
    } else if (this.state === 'chase') {
      rig.headPivot.rotation.x = lerp(rig.headPivot.rotation.x, -0.14, blend);
      rig.headPivot.rotation.y = lerp(rig.headPivot.rotation.y, 0, blend);
      rig.headPivot.rotation.z = lerp(
        rig.headPivot.rotation.z,
        Math.sin(this.animTime * 9.5) * 0.08,
        blend,
      );
    } else {
      rig.headPivot.rotation.x = lerp(rig.headPivot.rotation.x, -0.05, blend);
      rig.headPivot.rotation.y = lerp(
        rig.headPivot.rotation.y,
        Math.sin(this.animTime * 1.4) * 0.18,
        blend,
      );
      rig.headPivot.rotation.z = lerp(
        rig.headPivot.rotation.z,
        Math.sin(this.animTime * 0.9) * 0.06,
        blend,
      );
    }
  }
}
