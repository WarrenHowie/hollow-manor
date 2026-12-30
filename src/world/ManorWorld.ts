import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type {
  BreakerBoxRig,
  ColliderBox,
  DoorObject,
  DrawerObject,
  ExitDoorRig,
  ExitLocksState,
  FloorSlab,
  GraphicsQuality,
  HideSpot,
  ItemSpawnSpot,
  SealedCrateRig,
  SlopeZone,
  Vec3Like,
  WaypointNode,
  WorldInstance,
} from '../core/types';
import { FLOOR_HEIGHT } from '../core/constants';
import { clamp, lerp } from '../core/math';
import {
  buildManorLayoutData,
  type DoorDef,
  type DrawerDef,
  type HideSpotDef,
  type ManorLayoutData,
} from './layoutData';
import {
  createManorMaterials,
  createManorTextures,
  type ManorMaterialSet,
  type ManorTextureSet,
} from './textures';

type StaticBucketKey =
  | 'woodFloor'
  | 'atticFloor'
  | 'bathroomFloor'
  | 'wallpaper'
  | 'wainscot'
  | 'atticWall'
  | 'bathroomWall'
  | 'plasterCeiling'
  | 'darkOak'
  | 'rustedIron'
  | 'crateWood'
  | 'brass'
  | 'carpet'
  | 'mattress'
  | 'porcelain'
  | 'portrait'
  | 'mirrorGlass';

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Create a BoxGeometry whose UV coordinates are scaled to real-world meters
 * before merging so walls and slabs of arbitrary sizes share uniform texture density.
 */
function createWorldUVBox(
  width: number,
  height: number,
  depth: number,
  tileSize = 2.4,
  fitVertical = false
): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(width, height, depth);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const u = uv.getX(i);
    const v = uv.getY(i);

    if (nx > 0.5) {
      uv.setXY(i, (u * depth) / tileSize, fitVertical ? v : (v * height) / tileSize);
    } else if (ny > 0.5) {
      uv.setXY(i, (u * width) / tileSize, (v * depth) / tileSize);
    } else {
      uv.setXY(i, (u * width) / tileSize, fitVertical ? v : (v * height) / tileSize);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

class StaticGeometryBatcher {
  private readonly buckets = new Map<StaticBucketKey, THREE.BufferGeometry[]>();

  private pushGeo(key: StaticBucketKey, geo: THREE.BufferGeometry): void {
    let list = this.buckets.get(key);
    if (!list) {
      list = [];
      this.buckets.set(key, list);
    }
    list.push(geo);
  }

  addBox(
    key: StaticBucketKey,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
    minZ: number,
    maxZ: number,
    tileSize = 2.4,
    fitVertical = false
  ): void {
    const w = maxX - minX;
    const h = maxY - minY;
    const d = maxZ - minZ;
    if (w <= 0.001 || h <= 0.001 || d <= 0.001) return;

    const geo = createWorldUVBox(w, h, d, tileSize, fitVertical);
    geo.translate((minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5);
    this.pushGeo(key, geo);
  }

  /** Add a BoxGeometry keeping raw [0..1] UVs per face (ideal for framed oil paintings & mirrors). */
  addUnitUVBox(
    key: StaticBucketKey,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
    minZ: number,
    maxZ: number
  ): void {
    const w = maxX - minX;
    const h = maxY - minY;
    const d = maxZ - minZ;
    if (w <= 0.001 || h <= 0.001 || d <= 0.001) return;
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate((minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5);
    this.pushGeo(key, geo);
  }

  addOrientedBox(
    key: StaticBucketKey,
    width: number,
    height: number,
    depth: number,
    cx: number,
    cy: number,
    cz: number,
    rotX = 0,
    rotY = 0,
    rotZ = 0,
    tileSize = 2.0
  ): void {
    const geo = createWorldUVBox(width, height, depth, tileSize);
    const mat = new THREE.Matrix4();
    const euler = new THREE.Euler(rotX, rotY, rotZ, 'XYZ');
    mat.makeRotationFromEuler(euler);
    mat.setPosition(cx, cy, cz);
    geo.applyMatrix4(mat);
    this.pushGeo(key, geo);
  }

  buildMeshes(materials: ManorMaterialSet): THREE.Group {
    const group = new THREE.Group();
    group.name = 'manor_static_geometry';

    const noShadowCast = new Set<StaticBucketKey>([
      'woodFloor',
      'atticFloor',
      'bathroomFloor',
      'plasterCeiling',
      'carpet',
      'wainscot',
      'portrait',
      'mirrorGlass',
    ]);

    for (const [key, geos] of this.buckets.entries()) {
      if (geos.length === 0) continue;
      const merged = mergeGeometries(geos, false);
      for (const g of geos) {
        g.dispose();
      }
      if (!merged) continue;
      merged.computeBoundingSphere();

      const mesh = new THREE.Mesh(merged, materials[key]);
      mesh.name = `static_${key}`;
      mesh.receiveShadow = true;
      mesh.castShadow = !noShadowCast.has(key);
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      group.add(mesh);
    }

    return group;
  }
}

function tagObjectUserData(obj: THREE.Object3D, data: Record<string, unknown>): void {
  obj.traverse((child) => {
    Object.assign(child.userData, data);
  });
}

/**
 * Merges static child meshes sharing the same material inside a local sub-group
 * (doors, wardrobes, bed, drawers, chains, lamp fixtures) into 1 draw call per material.
 * Preserves exact visuals while cutting GPU draw calls by ~70%.
 */
function mergeGroupChildrenByMaterial(
  group: THREE.Group,
  castShadowDefault: boolean,
  receiveShadowDefault: boolean
): void {
  group.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map<
    THREE.Material,
    { geos: THREE.BufferGeometry[]; castShadow: boolean; receiveShadow: boolean }
  >();
  const toRemove: THREE.Mesh[] = [];

  for (const child of group.children) {
    if (!(child instanceof THREE.Mesh)) continue;
    if (Array.isArray(child.material)) continue;
    const mat = child.material;
    const rawGeo = child.geometry;
    // Normalize non-indexed so geometries with/without index (Box/Cylinder/Sphere/Torus) merge cleanly
    const normalized = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
    // Ensure all merged geometries share identical attributes (position, normal, uv)
    if (!normalized.getAttribute('normal')) normalized.computeVertexNormals();
    if (!normalized.getAttribute('uv')) {
      const count = normalized.getAttribute('position').count;
      normalized.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    for (const attrName of Object.keys(normalized.attributes)) {
      if (attrName !== 'position' && attrName !== 'normal' && attrName !== 'uv') {
        normalized.deleteAttribute(attrName);
      }
    }
    const relMat = new THREE.Matrix4().multiplyMatrices(invRoot, child.matrixWorld);
    normalized.applyMatrix4(relMat);

    let bucket = buckets.get(mat);
    if (!bucket) {
      bucket = {
        geos: [],
        castShadow: child.castShadow,
        receiveShadow: child.receiveShadow,
      };
      buckets.set(mat, bucket);
    } else {
      bucket.castShadow = bucket.castShadow || child.castShadow;
      bucket.receiveShadow = bucket.receiveShadow || child.receiveShadow;
    }
    bucket.geos.push(normalized);
    toRemove.push(child);
  }

  if (toRemove.length <= buckets.size) {
    for (const bucket of buckets.values()) {
      for (const g of bucket.geos) g.dispose();
    }
    return;
  }

  for (const mesh of toRemove) {
    group.remove(mesh);
    mesh.geometry.dispose();
  }

  for (const [mat, bucket] of buckets.entries()) {
    const merged = mergeGeometries(bucket.geos, false);
    for (const g of bucket.geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mergedMesh = new THREE.Mesh(merged, mat);
    mergedMesh.castShadow = castShadowDefault && bucket.castShadow;
    mergedMesh.receiveShadow = receiveShadowDefault && bucket.receiveShadow;
    group.add(mergedMesh);
  }
}

function addStaircaseVisuals(
  batcher: StaticGeometryBatcher,
  slope: SlopeZone
): void {
  const stepCount = 16;
  const dzTotal = slope.endCoord - slope.startCoord; // -8.0 for 1F->2F, +8.0 for 2F->3F
  const dyTotal = slope.endY - slope.startY; // +4.0
  const stepLen = Math.abs(dzTotal) / stepCount; // 0.5m
  const stepRise = dyTotal / stepCount; // 0.25m
  const dirZ = Math.sign(dzTotal); // -1 or +1

  const innerMinX = slope.minX + 0.14;
  const innerMaxX = slope.maxX - 0.14;
  const runLength = Math.hypot(Math.abs(dzTotal), dyTotal);
  const pitchAngle = Math.atan2(dyTotal, Math.abs(dzTotal)) * -dirZ;

  // Individual solid wooden steps aligned along the slope + subtle bullnose overhang
  for (let i = 0; i < stepCount; i++) {
    const z0 = slope.startCoord + dirZ * i * stepLen;
    const z1 = slope.startCoord + dirZ * (i + 1) * stepLen;
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    const topY = slope.startY + (i + 0.72) * stepRise;
    const botY = Math.max(slope.startY, topY - 0.28);
    batcher.addBox('darkOak', innerMinX, innerMaxX, botY, topY, minZ, maxZ, 1.6);
    // Worn crimson stair runner strip along center of treads
    batcher.addBox(
      'carpet',
      innerMinX + 0.48,
      innerMaxX - 0.48,
      topY,
      topY + 0.012,
      minZ + 0.02,
      maxZ - 0.02,
      1.8
    );
  }

  // Solid sloped structural carriage slab underneath steps (prevents seeing gaps between treads)
  const midX = (slope.minX + slope.maxX) * 0.5;
  const midY = (slope.startY + slope.endY) * 0.5 - 0.16;
  const midZ = (slope.startCoord + slope.endCoord) * 0.5;
  batcher.addOrientedBox(
    'darkOak',
    innerMaxX - innerMinX,
    0.22,
    runLength + 0.12,
    midX,
    midY,
    midZ,
    pitchAngle,
    0,
    0,
    2.0
  );

  // Two angled side stringers + angled handrails + vertical balusters + brass newel caps
  for (const sx of [slope.minX + 0.19, slope.maxX - 0.19]) {
    batcher.addOrientedBox(
      'darkOak',
      0.12,
      0.34,
      runLength + 0.15,
      sx,
      midY + 0.22,
      midZ,
      pitchAngle,
      0,
      0,
      2.0
    );

    batcher.addOrientedBox(
      'darkOak',
      0.085,
      0.08,
      runLength + 0.15,
      sx,
      (slope.startY + slope.endY) * 0.5 + 0.96,
      midZ,
      pitchAngle,
      0,
      0,
      1.6
    );

    for (let p = 0; p <= 8; p++) {
      const t = p / 8;
      const pz = lerp(slope.startCoord, slope.endCoord, t);
      const py = lerp(slope.startY, slope.endY, t);
      const isNewel = p === 0 || p === 8;
      const half = isNewel ? 0.055 : 0.032;
      batcher.addBox('darkOak', sx - half, sx + half, py, py + 0.96, pz - half, pz + half, 1.2);
      if (isNewel) {
        batcher.addBox(
          'brass',
          sx - 0.042,
          sx + 0.042,
          py + 0.96,
          py + 1.03,
          pz - 0.042,
          pz + 0.042,
          0.6
        );
      }
    }
  }
}

function addBalustradeVisuals(
  batcher: StaticGeometryBatcher,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  minZ: number,
  maxZ: number
): void {
  const dx = maxX - minX;
  const dz = maxZ - minZ;
  const alongX = dx >= dz;

  // Top handrail & bottom shoe rail
  batcher.addBox('darkOak', minX, maxX, maxY - 0.09, maxY, minZ, maxZ, 1.8);
  batcher.addBox('darkOak', minX, maxX, minY, minY + 0.1, minZ, maxZ, 1.8);

  // Vertical spindles spaced every ~0.55m
  const span = alongX ? dx : dz;
  const count = Math.max(2, Math.round(span / 0.55));
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const isEnd = i === 0 || i === count;
    const half = isEnd ? 0.065 : 0.03;
    if (alongX) {
      const px = lerp(minX + 0.07, maxX - 0.07, t);
      batcher.addBox('darkOak', px - half, px + half, minY + 0.1, maxY - 0.09, cz - half, cz + half, 1.2);
      if (isEnd) {
        batcher.addBox('brass', px - 0.045, px + 0.045, maxY, maxY + 0.055, cz - 0.045, cz + 0.045, 0.5);
      }
    } else {
      const pz = lerp(minZ + 0.07, maxZ - 0.07, t);
      batcher.addBox('darkOak', cx - half, cx + half, minY + 0.1, maxY - 0.09, pz - half, pz + half, 1.2);
      if (isEnd) {
        batcher.addBox('brass', cx - 0.045, cx + 0.045, maxY, maxY + 0.055, pz - 0.045, pz + 0.045, 0.5);
      }
    }
  }
}

/**
 * Add batched 3D Victorian architectural trim (baseboard, carved wainscoting panels,
 * chair rail, and ceiling crown molding) along wallpapered 1F & 2F walls without adding draw calls.
 */
function addWallArchitecturalTrim(
  batcher: StaticGeometryBatcher,
  w: ManorLayoutData['wallMeshes'][number]
): void {
  if (w.material !== 'wallpaper') return;

  const floorY = w.minY < 2.0 ? 0.0 : w.minY < 6.0 ? 4.0 : 8.0;
  if (floorY >= 8.0) return; // Keep 3F attic raw rustic timber

  const isFullHeight = w.minY <= floorY + 0.08 && w.maxY >= floorY + 3.55;
  const isHeader = w.minY >= floorY + 2.35 && w.maxY >= floorY + 3.55;
  if (!isFullHeight && !isHeader) return;

  const dx = w.maxX - w.minX;
  const dz = w.maxZ - w.minZ;
  const thinAlongX = dx < 0.45 && dz >= 0.4;
  const thinAlongZ = dz < 0.45 && dx >= 0.4;
  if (!thinAlongX && !thinAlongZ) return;

  const crownMinY = floorY + 3.68;
  const crownMaxY = floorY + 3.8;
  const baseMaxY = floorY + 0.14;
  const wainMaxY = floorY + 0.96;
  const railMaxY = floorY + 1.03;

  if (thinAlongX) {
    // Avoid trimming interior stairwell walls where treads touch the inner wall face
    let addPosX = w.maxX < 11.75;
    let addNegX = w.minX > -11.75;
    if (w.id === 'w_1f_stair_west' || w.id === 'w_2f_stair_west') addPosX = false;
    if (w.id === 'w_1f_stair_east' || w.id === 'w_2f_stair_east') addNegX = false;

    const addSide = (xInner: number, sign: 1 | -1): void => {
      const span = (depth: number): [number, number] =>
        sign > 0 ? [xInner, xInner + depth] : [xInner - depth, xInner];
      const [c0, c1] = span(0.038);
      batcher.addBox('darkOak', c0, c1, crownMinY, crownMaxY, w.minZ, w.maxZ, 2.0);
      if (isFullHeight) {
        const [b0, b1] = span(0.032);
        const [w0, w1] = span(0.018);
        const [r0, r1] = span(0.038);
        batcher.addBox('darkOak', b0, b1, floorY, baseMaxY, w.minZ, w.maxZ, 2.0);
        batcher.addBox('wainscot', w0, w1, baseMaxY, wainMaxY, w.minZ, w.maxZ, 1.5, true);
        batcher.addBox('darkOak', r0, r1, wainMaxY, railMaxY, w.minZ, w.maxZ, 2.0);
      }
    };

    if (addPosX) addSide(w.maxX, 1);
    if (addNegX) addSide(w.minX, -1);
  } else if (thinAlongZ) {
    let addPosZ = w.maxZ < 9.75;
    let addNegZ = w.minZ > -9.75;
    if (w.id === 'w_1f_stair_north') addPosZ = false;
    if (w.id === 'w_2f_stair_south') addNegZ = false;

    const addSide = (zInner: number, sign: 1 | -1): void => {
      const span = (depth: number): [number, number] =>
        sign > 0 ? [zInner, zInner + depth] : [zInner - depth, zInner];
      const [c0, c1] = span(0.038);
      batcher.addBox('darkOak', w.minX, w.maxX, crownMinY, crownMaxY, c0, c1, 2.0);
      if (isFullHeight) {
        const [b0, b1] = span(0.032);
        const [w0, w1] = span(0.018);
        const [r0, r1] = span(0.038);
        batcher.addBox('darkOak', w.minX, w.maxX, floorY, baseMaxY, b0, b1, 2.0);
        batcher.addBox('wainscot', w.minX, w.maxX, baseMaxY, wainMaxY, w0, w1, 1.5, true);
        batcher.addBox('darkOak', w.minX, w.maxX, wainMaxY, railMaxY, r0, r1, 2.0);
      }
    };

    if (addPosZ) addSide(w.maxZ, 1);
    if (addNegZ) addSide(w.minZ, -1);
  }
}

/**
 * Add an ornate mitered Victorian dark-oak + gilt-brass framed oil painting flush against a wall.
 */
function addFramedPortrait(
  batcher: StaticGeometryBatcher,
  wallPlane: number,
  normalSign: 1 | -1,
  axis: 'x' | 'z',
  centerSpan: number,
  centerY: number,
  width: number,
  height: number
): void {
  const frameDepth = 0.055;
  const border = 0.085;
  const gilt = 0.022;
  const halfW = width * 0.5;
  const halfH = height * 0.5;

  const spanCoord = (d0: number, d1: number): [number, number] =>
    normalSign > 0 ? [wallPlane + d0, wallPlane + d1] : [wallPlane - d1, wallPlane - d0];

  const [f0, f1] = spanCoord(0, frameDepth);
  const [g0, g1] = spanCoord(0.005, frameDepth - 0.01);
  const [p0, p1] = spanCoord(0.004, 0.024);

  const addRect = (
    bucket: StaticBucketKey,
    depthRange: [number, number],
    s0: number,
    s1: number,
    y0: number,
    y1: number,
    unitUV = false
  ): void => {
    if (axis === 'x') {
      // Wall normal along X -> painting spans Z
      if (unitUV) {
        batcher.addUnitUVBox(bucket, depthRange[0], depthRange[1], y0, y1, s0, s1);
      } else {
        batcher.addBox(bucket, depthRange[0], depthRange[1], y0, y1, s0, s1, 1.2);
      }
    } else {
      // Wall normal along Z -> painting spans X
      if (unitUV) {
        batcher.addUnitUVBox(bucket, s0, s1, y0, y1, depthRange[0], depthRange[1]);
      } else {
        batcher.addBox(bucket, s0, s1, y0, y1, depthRange[0], depthRange[1], 1.2);
      }
    }
  };

  // Outer carved dark-oak frame rails (top, bottom, left, right)
  addRect('darkOak', [f0, f1], centerSpan - halfW, centerSpan + halfW, centerY + halfH - border, centerY + halfH);
  addRect('darkOak', [f0, f1], centerSpan - halfW, centerSpan + halfW, centerY - halfH, centerY - halfH + border);
  addRect('darkOak', [f0, f1], centerSpan - halfW, centerSpan - halfW + border, centerY - halfH + border, centerY + halfH - border);
  addRect('darkOak', [f0, f1], centerSpan + halfW - border, centerSpan + halfW, centerY - halfH + border, centerY + halfH - border);

  // Inner tarnished brass gilt molding fillet
  const inW = halfW - border;
  const inH = halfH - border;
  addRect('brass', [g0, g1], centerSpan - inW, centerSpan + inW, centerY + inH - gilt, centerY + inH);
  addRect('brass', [g0, g1], centerSpan - inW, centerSpan + inW, centerY - inH, centerY - inH + gilt);
  addRect('brass', [g0, g1], centerSpan - inW, centerSpan - inW + gilt, centerY - inH + gilt, centerY + inH - gilt);
  addRect('brass', [g0, g1], centerSpan + inW - gilt, centerSpan + inW, centerY - inH + gilt, centerY + inH - gilt);

  // Recessed oil painting canvas with clean [0..1] UVs
  addRect(
    'portrait',
    [p0, p1],
    centerSpan - inW + gilt,
    centerSpan + inW - gilt,
    centerY - inH + gilt,
    centerY + inH - gilt,
    true
  );
}

function buildStaticWorldGeometry(
  batcher: StaticGeometryBatcher,
  layout: ManorLayoutData
): void {
  // 1. Floor slabs & underside ceilings
  for (const slab of layout.floorSlabs) {
    if (slab.floor === 1) {
      batcher.addBox('woodFloor', slab.minX, slab.maxX, -0.2, 0.0, slab.minZ, slab.maxZ, 2.8);
    } else if (slab.floor === 2) {
      // Split 2F east slab so Bathroom (x in [8, 12], z in [-5, 2]) has tile floor
      if (slab.id === 'slab_2f_east') {
        batcher.addBox('woodFloor', 8.0, 12.0, 3.9, 4.0, -10.0, -5.0, 2.8);
        batcher.addBox('bathroomFloor', 8.0, 12.0, 3.9, 4.0, -5.0, 2.0, 1.8);
        batcher.addBox('woodFloor', 8.0, 12.0, 3.9, 4.0, 2.0, 10.0, 2.8);
      } else {
        batcher.addBox('woodFloor', slab.minX, slab.maxX, 3.9, 4.0, slab.minZ, slab.maxZ, 2.8);
      }
      // 1F ceiling underside matching 2F floor cutouts
      batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 3.8, 3.9, slab.minZ, slab.maxZ, 3.6);
    } else {
      batcher.addBox('atticFloor', slab.minX, slab.maxX, 7.9, 8.0, slab.minZ, slab.maxZ, 2.8);
      // 2F ceiling underside matching 3F floor cutouts
      batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 7.8, 7.9, slab.minZ, slab.maxZ, 3.6);
    }
  }

  // 3F full roof / attic ceiling (y = 11.6..11.8)
  batcher.addBox('plasterCeiling', -12.15, 12.15, 11.6, 11.8, -10.15, 10.15, 3.6);

  // Exposed dark oak ceiling timber beams across 1F Grand Hall, 2F Gallery, and 3F Attic
  for (const bz of [-7.4, -4.0, -0.6, 2.8, 6.2]) {
    // 1F Grand Hall cross beams (strictly clear of 1F->2F stairwell x in [5, 8])
    batcher.addBox('darkOak', -3.88, 4.88, 3.62, 3.8, bz - 0.11, bz + 0.11, 2.2);
    // 2F Central Gallery cross beams (strictly clear of 2F->3F stairwell x in [-8, -5])
    batcher.addBox('darkOak', -3.88, 4.88, 7.62, 7.8, bz - 0.11, bz + 0.11, 2.2);
  }
  // 1F Grand Hall longitudinal side header beams + architectural wall pilasters
  batcher.addBox('darkOak', -3.88, -3.7, 3.62, 3.8, -9.85, 9.85, 2.4);
  batcher.addBox('darkOak', 4.7, 4.88, 3.62, 3.8, -9.85, 9.85, 2.4);
  for (const pz of [-4.0, -0.6, 2.8]) {
    batcher.addBox('darkOak', -3.88, -3.78, 0.0, 3.8, pz - 0.11, pz + 0.11, 1.8);
    if (pz !== -0.6) {
      batcher.addBox('darkOak', 4.78, 4.88, 0.0, 3.8, pz - 0.11, pz + 0.11, 1.8);
    }
  }
  // 2F Master Bedroom & Study overhead timber beams
  for (const bz of [3.5, 7.0]) {
    batcher.addBox('darkOak', -11.85, -4.12, 7.64, 7.8, bz - 0.1, bz + 0.1, 2.2);
    batcher.addBox('darkOak', 4.12, 11.85, 7.64, 7.8, bz - 0.1, bz + 0.1, 2.2);
  }
  // 3F Attic roof rafters
  for (let rx = -9.5; rx <= 9.5; rx += 3.8) {
    batcher.addBox('darkOak', rx - 0.11, rx + 0.11, 11.32, 11.6, -9.85, 9.85, 2.4);
  }

  // 2. All outer & interior walls + batched 3D Victorian moldings (baseboard, wainscot, chair rail, crown)
  for (const w of layout.wallMeshes) {
    const tile = w.material === 'bathroomWall' ? 1.8 : 2.6;
    batcher.addBox(w.material, w.minX, w.maxX, w.minY, w.maxY, w.minZ, w.maxZ, tile);
    addWallArchitecturalTrim(batcher, w);
  }

  // 3. Doorway casings / jamb trim + decorative lintel cornices for all 10 interior doors + 3F open archway
  for (const d of layout.doors) {
    const half = d.width * 0.5 + 0.04;
    const y0 = d.hingePos.y;
    const y1 = y0 + d.height + 0.04;
    if (d.axis === 'x') {
      batcher.addBox('darkOak', d.centerPos.x - half - 0.07, d.centerPos.x - half, y0, y1, d.centerPos.z - 0.165, d.centerPos.z + 0.165, 1.6);
      batcher.addBox('darkOak', d.centerPos.x + half, d.centerPos.x + half + 0.07, y0, y1, d.centerPos.z - 0.165, d.centerPos.z + 0.165, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - half - 0.1, d.centerPos.x + half + 0.1, y1 - 0.07, y1 + 0.06, d.centerPos.z - 0.18, d.centerPos.z + 0.18, 1.6);
    } else {
      batcher.addBox('darkOak', d.centerPos.x - 0.165, d.centerPos.x + 0.165, y0, y1, d.centerPos.z - half - 0.07, d.centerPos.z - half, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - 0.165, d.centerPos.x + 0.165, y0, y1, d.centerPos.z + half, d.centerPos.z + half + 0.07, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - 0.18, d.centerPos.x + 0.18, y1 - 0.07, y1 + 0.06, d.centerPos.z - half - 0.1, d.centerPos.z + half + 0.1, 1.6);
    }
  }
  // 3F open archway trim at x=+3.0, z=+5.5
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 4.22, 4.3, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 6.7, 6.78, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 10.68, 10.78, 4.22, 6.78, 1.6);

  // 4. Both staircases (steps + runner + carriage + angled stringers + handrails + newel caps)
  for (const slope of layout.slopes) {
    addStaircaseVisuals(batcher, slope);
  }

  // 5. Stairwell opening waist-high railings (2F & 3F)
  for (const r of layout.railingMeshes) {
    addBalustradeVisuals(batcher, r.minX, r.maxX, r.minY, r.maxY, r.minZ, r.maxZ);
  }

  // 6. Static furniture & prop boxes
  for (const p of layout.propBoxes) {
    batcher.addBox(p.material, p.minX, p.maxX, p.minY, p.maxY, p.minZ, p.maxZ, 1.8);
  }

  // 7. Drawer cabinet bodies (built with top, base, back, and side walls leaving an open drawer slot in front!)
  for (const dr of layout.drawers) {
    const b = dr.cabinetBox;
    const slotMinY = dr.closedPos.y - dr.drawerSize.height * 0.52;
    const slotMaxY = dr.closedPos.y + dr.drawerSize.height * 0.52;

    batcher.addBox('darkOak', b.minX, b.maxX, b.minY, slotMinY, b.minZ, b.maxZ, 1.6);
    batcher.addBox('darkOak', b.minX - 0.03, b.maxX + 0.03, slotMaxY, b.maxY, b.minZ - 0.03, b.maxZ, 1.6);
    batcher.addBox('darkOak', b.minX, b.maxX, slotMinY, slotMaxY, b.maxZ - 0.08, b.maxZ, 1.6);
    const leftCheekMax = dr.closedPos.x - dr.drawerSize.width * 0.52;
    const rightCheekMin = dr.closedPos.x + dr.drawerSize.width * 0.52;
    batcher.addBox('darkOak', b.minX, leftCheekMax, slotMinY, slotMaxY, b.minZ, b.maxZ - 0.08, 1.6);
    batcher.addBox('darkOak', rightCheekMin, b.maxX, slotMinY, slotMaxY, b.minZ, b.maxZ - 0.08, 1.6);
    const cx = (b.minX + b.maxX) * 0.5;
    batcher.addBox('brass', cx - 0.14, cx + 0.14, b.minY + 0.36, b.minY + 0.4, b.minZ - 0.03, b.minZ, 0.5);
  }

  // 8. Atmospheric carpets & ornate framed Victorian haunted oil portraits (zero colliders)
  batcher.addBox('carpet', -1.25, 1.25, 0.002, 0.012, -5.8, 9.2, 2.2);
  batcher.addBox('carpet', -1.0, 1.0, 4.002, 4.012, -6.2, 7.2, 2.2);

  // Ornate framed Victorian oil paintings along 1F Grand Hall, 1F East Wing & 2F Gallery
  addFramedPortrait(batcher, -3.88, 1, 'x', 1.1, 2.02, 1.32, 1.56);
  addFramedPortrait(batcher, -3.88, 1, 'x', -2.3, 2.02, 1.18, 1.44);
  // Symmetrical portraits flanking the 1F North Corridor Grandfather Clock (x in [-0.4, 0.4])
  addFramedPortrait(batcher, -9.85, 1, 'z', -2.15, 2.05, 1.24, 1.5);
  addFramedPortrait(batcher, -9.85, 1, 'z', 2.15, 2.05, 1.24, 1.5);
  addFramedPortrait(batcher, 11.85, -1, 'x', -5.4, 2.02, 1.28, 1.52);
  addFramedPortrait(batcher, 4.88, -1, 'x', -2.7, 6.02, 1.24, 1.48);
  addFramedPortrait(batcher, -3.88, 1, 'x', 2.9, 6.02, 1.22, 1.46);

  // Decorative crown pediment, tarnished brass clock dial & pendulum on 1F Grandfather Clock (z = -9.22)
  batcher.addBox('darkOak', -0.46, 0.46, 2.55, 2.68, -9.82, -9.16, 1.4);
  batcher.addBox('brass', -0.24, 0.24, 1.92, 2.38, -9.23, -9.19, 0.6);
  batcher.addBox('porcelain', -0.19, 0.19, 1.97, 2.33, -9.2, -9.18, 0.6);
  batcher.addBox('rustedIron', -0.02, 0.02, 2.14, 2.28, -9.185, -9.17, 0.4);
  batcher.addBox('rustedIron', 0.0, 0.12, 2.13, 2.165, -9.185, -9.17, 0.4);
  batcher.addBox('brass', -0.06, 0.06, 0.92, 1.06, -9.23, -9.19, 0.4);
  batcher.addBox('brass', -0.015, 0.015, 1.06, 1.72, -9.23, -9.2, 0.4);

  // 2F Bathroom ornate framed cracked antique mirror & sink faucet hardware above vanity
  batcher.addBox('darkOak', 11.79, 11.85, 5.12, 6.28, -2.18, -0.82, 1.2);
  batcher.addBox('brass', 11.78, 11.8, 5.18, 6.22, -2.12, -0.88, 0.8);
  batcher.addUnitUVBox('mirrorGlass', 11.77, 11.79, 5.22, 6.18, -2.08, -0.92);
  batcher.addBox('rustedIron', 11.2, 11.68, 4.92, 4.95, -1.85, -1.15, 0.8);
  batcher.addBox('brass', 11.64, 11.74, 4.92, 5.12, -1.54, -1.46, 0.6);
  batcher.addBox('brass', 11.54, 11.7, 5.08, 5.12, -1.53, -1.47, 0.6);
}

function buildInteriorDoor(
  def: DoorDef,
  materials: ManorMaterialSet
): DoorObject {
  const pivot = new THREE.Group();
  pivot.name = `door_pivot_${def.id}`;
  pivot.position.set(def.hingePos.x, def.hingePos.y, def.hingePos.z);
  pivot.rotation.y = def.closedYaw;

  const doorGroup = new THREE.Group();
  doorGroup.name = `door_mesh_${def.id}`;

  // Main dark oak door leaf spanning local x in [0, width]
  const leafGeo = createWorldUVBox(def.width, def.height, def.thickness, 1.8);
  const leaf = new THREE.Mesh(leafGeo, materials.darkOak);
  leaf.position.set(def.width * 0.5, def.height * 0.5, 0);
  leaf.castShadow = true;
  leaf.receiveShadow = true;
  doorGroup.add(leaf);

  // Recessed Gothic cross-rails for visual depth
  const railGeo = createWorldUVBox(def.width - 0.18, 0.14, def.thickness + 0.025, 1.6);
  for (const ry of [0.35, 1.25, def.height - 0.25]) {
    const rail = new THREE.Mesh(railGeo, materials.darkOak);
    rail.position.set(def.width * 0.5, ry, 0);
    rail.castShadow = true;
    rail.receiveShadow = true;
    doorGroup.add(rail);
  }

  // Brass door handle on both sides near latch edge
  const plateGeo = new THREE.BoxGeometry(0.06, 0.22, def.thickness + 0.03);
  const plate = new THREE.Mesh(plateGeo, materials.brass);
  plate.position.set(def.width - 0.16, 1.05, 0);
  doorGroup.add(plate);

  const knobGeo = new THREE.SphereGeometry(0.042, 10, 8);
  for (const side of [-1, 1]) {
    const knob = new THREE.Mesh(knobGeo, materials.brass);
    knob.position.set(def.width - 0.16, 1.05, side * (def.thickness * 0.5 + 0.055));
    doorGroup.add(knob);
  }

  // Rusty iron hinges near hinge edge
  const hingeGeo = new THREE.BoxGeometry(0.06, 0.16, def.thickness + 0.03);
  for (const hy of [0.42, 1.28, 2.12]) {
    const hinge = new THREE.Mesh(hingeGeo, materials.rustedIron);
    hinge.position.set(0.03, hy, 0);
    doorGroup.add(hinge);
  }

  mergeGroupChildrenByMaterial(doorGroup, true, true);
  pivot.add(doorGroup);
  tagObjectUserData(pivot, { interactKind: 'door', doorId: def.id });

  return {
    id: def.id,
    name: def.name,
    floor: def.floor,
    hingePos: { ...def.hingePos },
    centerPos: { ...def.centerPos },
    colliderId: def.colliderId,
    pivot,
    mesh: doorGroup,
    closedYaw: def.closedYaw,
    openYaw: def.openYaw,
    isOpen: false,
    openProgress: 0,
  };
}

function buildDrawerObject(
  def: DrawerDef,
  materials: ManorMaterialSet
): DrawerObject {
  const { width, height, depth } = def.drawerSize;
  const wallT = 0.035;

  // Hollow open-topped drawer box so items placed inside are completely visible when slid open
  const drawerGroup = new THREE.Group();
  drawerGroup.name = `drawer_${def.id}`;
  drawerGroup.position.set(def.closedPos.x, def.closedPos.y, def.closedPos.z);

  const addPart = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    drawerGroup.add(m);
  };

  // Front face (facing -Z) slightly oversized to cover cabinet slot cleanly
  addPart(width + 0.04, height, wallT * 1.3, 0, 0, -depth * 0.5, materials.darkOak);
  // Bottom tray plank
  addPart(width - wallT * 2, wallT, depth - wallT, 0, -height * 0.5 + wallT * 0.5, 0, materials.crateWood);
  // Left, Right, Back walls
  addPart(wallT, height - 0.02, depth, -width * 0.5 + wallT * 0.5, 0, 0, materials.darkOak);
  addPart(wallT, height - 0.02, depth, width * 0.5 - wallT * 0.5, 0, 0, materials.darkOak);
  addPart(width, height - 0.02, wallT, 0, 0, depth * 0.5 - wallT * 0.5, materials.darkOak);
  // Brass pull handle on front face (-Z)
  addPart(0.24, 0.036, 0.05, 0, 0.01, -depth * 0.5 - 0.04, materials.brass);

  mergeGroupChildrenByMaterial(drawerGroup, false, true);
  tagObjectUserData(drawerGroup, { interactKind: 'drawer', drawerId: def.id });

  return {
    id: def.id,
    name: def.name,
    floor: def.floor,
    room: def.room,
    mesh: drawerGroup,
    closedPos: { ...def.closedPos },
    openOffset: { ...def.openOffset },
    isOpen: false,
    openProgress: 0,
    itemAnchorClosed: { ...def.itemAnchorClosed },
    itemAnchorOpen: { ...def.itemAnchorOpen },
  };
}

/**
 * Build a hollow 3-sided wooden wardrobe with front vertical louver slats
 * so hiding at insidePos gives a genuine horror peek-out through gaps between slats.
 */
function buildWardrobeHideSpot(
  def: HideSpotDef,
  materials: ManorMaterialSet
): HideSpot {
  const root = new THREE.Group();
  root.name = `wardrobe_${def.id}`;
  const center = def.wardrobeCenter ?? def.insidePos;
  root.position.set(center.x, center.y, center.z);
  root.rotation.y = def.wardrobeRotY ?? 0;

  const W = 1.28;
  const H = 2.32;
  const D = 1.04;
  const T = 0.075;

  const addPanel = (
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material
  ) => {
    const mesh = new THREE.Mesh(createWorldUVBox(w, h, d, 1.8), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  };

  // Back wall (-Z), Left wall (-X), Right wall (+X), Top roof + crown, Base plinth
  addPanel(root, W, H, T, 0, H * 0.5, -D * 0.5 + T * 0.5, materials.darkOak);
  addPanel(root, T, H, D - T, -W * 0.5 + T * 0.5, H * 0.5, T * 0.5, materials.darkOak);
  addPanel(root, T, H, D - T, W * 0.5 - T * 0.5, H * 0.5, T * 0.5, materials.darkOak);
  addPanel(root, W + 0.08, 0.1, D + 0.06, 0, H - 0.05, 0.01, materials.darkOak);
  addPanel(root, W + 0.04, 0.08, D + 0.02, 0, 0.04, 0, materials.darkOak);

  // Slatted front louver door mounted on doorPivot at front-left edge (+Z)
  const doorPivot = new THREE.Group();
  doorPivot.name = `wardrobe_door_${def.id}`;
  doorPivot.position.set(-W * 0.5 + T, 0, D * 0.5 - 0.04);

  const innerW = W - T * 2; // 1.13m spanning local x in [0, innerW]
  const slatZ = 0;

  // Bottom solid kick panel (y = 0.08..0.70) so eye height (0.84..1.60) peers cleanly out!
  addPanel(doorPivot, innerW, 0.62, 0.045, innerW * 0.5, 0.39, slatZ, materials.darkOak);
  // Top door header (y = 1.98..2.22)
  addPanel(doorPivot, innerW, 0.24, 0.045, innerW * 0.5, 2.1, slatZ, materials.darkOak);
  // Outer vertical frame stiles
  addPanel(doorPivot, 0.09, 1.3, 0.045, 0.045, 1.34, slatZ, materials.darkOak);
  addPanel(doorPivot, 0.09, 1.3, 0.045, innerW - 0.045, 1.34, slatZ, materials.darkOak);

  // Vertical wooden louver slats across y in [0.70, 1.98] with a crisp centered sight slit at x = innerW/2!
  const midX = innerW * 0.5;
  const slatOffsets = [-0.42, -0.31, -0.20, -0.095, 0.095, 0.20, 0.31, 0.42];
  for (const ox of slatOffsets) {
    addPanel(doorPivot, 0.052, 1.28, 0.032, midX + ox, 1.34, slatZ, materials.darkOak);
  }

  // Brass door knobs flanking the center split
  const knobGeo = new THREE.SphereGeometry(0.03, 8, 8);
  for (const kx of [midX - 0.08, midX + 0.08]) {
    const knob = new THREE.Mesh(knobGeo, materials.brass);
    knob.position.set(kx, 1.12, 0.045);
    doorPivot.add(knob);
  }

  mergeGroupChildrenByMaterial(root, true, true);
  mergeGroupChildrenByMaterial(doorPivot, true, true);
  root.add(doorPivot);
  tagObjectUserData(root, { interactKind: 'wardrobe', hideSpotId: def.id });

  return {
    id: def.id,
    name: def.name,
    type: 'wardrobe',
    floor: def.floor,
    room: def.room,
    anchorPos: { ...def.anchorPos },
    insidePos: { ...def.insidePos },
    lookYaw: def.lookYaw,
    exitPos: { ...def.exitPos },
    mesh: root,
    doorPivot,
  };
}

function buildBedHideSpot(
  def: HideSpotDef,
  materials: ManorMaterialSet,
  extraMaterials: THREE.Material[]
): HideSpot {
  const group = new THREE.Group();
  group.name = `hide_bed_${def.id}`;

  const b = def.furnitureBox!;
  const floorY = (def.floor - 1) * FLOOR_HEIGHT;
  const w = b.maxX - b.minX; // 2.70m
  const d = b.maxZ - b.minZ; // 2.50m
  const cx = (b.minX + b.maxX) * 0.5;
  const cz = (b.minZ + b.maxZ) * 0.5;
  const railBottomY = b.minY; // 4.46m (realistic 46cm crawlspace underneath)

  const quiltMat = new THREE.MeshStandardMaterial({
    color: 0x6b222a,
    map: materials.carpet.map,
    roughness: 0.92,
    metalness: 0.02,
  });
  const sheetMat = new THREE.MeshStandardMaterial({
    color: 0xc4baaa,
    roughness: 0.9,
    metalness: 0.0,
  });
  const pillowMat = new THREE.MeshStandardMaterial({
    color: 0xd5ccbc,
    roughness: 0.88,
    metalness: 0.0,
  });
  extraMaterials.push(quiltMat, sheetMat, pillowMat);

  const addMesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0
  ): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };

  // 1. Four carved bedposts (tall headboard posts + medium footboard posts + antique brass finials)
  const postSize = 0.13;
  const rearPostH = 1.66;
  const frontPostH = 1.02;
  const rearPostGeo = createWorldUVBox(postSize, rearPostH, postSize, 1.4);
  const frontPostGeo = createWorldUVBox(postSize, frontPostH, postSize, 1.4);
  const collarGeo = new THREE.BoxGeometry(postSize + 0.04, 0.05, postSize + 0.04);
  const finialGeo = new THREE.SphereGeometry(0.058, 10, 8);

  for (const px of [b.minX + 0.075, b.maxX - 0.075]) {
    // Rear (+Z) tall headboard posts
    addMesh(rearPostGeo, materials.darkOak, px, floorY + rearPostH * 0.5, b.maxZ - 0.075);
    addMesh(collarGeo, materials.darkOak, px, floorY + rearPostH - 0.04, b.maxZ - 0.075);
    addMesh(finialGeo, materials.brass, px, floorY + rearPostH + 0.045, b.maxZ - 0.075);

    // Front (-Z) footboard posts
    addMesh(frontPostGeo, materials.darkOak, px, floorY + frontPostH * 0.5, b.minZ + 0.075);
    addMesh(collarGeo, materials.darkOak, px, floorY + frontPostH - 0.04, b.minZ + 0.075);
    addMesh(finialGeo, materials.brass, px, floorY + frontPostH + 0.045, b.minZ + 0.075);
  }

  // 2. Gothic paneled headboard along +Z edge
  const headH = 1.04;
  const headBaseY = railBottomY;
  addMesh(
    createWorldUVBox(w - 0.24, headH, 0.09, 1.8),
    materials.darkOak,
    cx,
    headBaseY + headH * 0.5,
    b.maxZ - 0.08
  );
  // Top molded crest rail on headboard
  addMesh(
    createWorldUVBox(w - 0.14, 0.11, 0.14, 1.6),
    materials.darkOak,
    cx,
    headBaseY + headH + 0.04,
    b.maxZ - 0.08
  );
  // Three decorative recessed headboard panels
  for (const offset of [-0.74, 0, 0.74]) {
    addMesh(
      createWorldUVBox(0.58, 0.68, 0.04, 1.4),
      materials.crateWood,
      cx + offset,
      headBaseY + 0.54,
      b.maxZ - 0.135
    );
  }

  // 3. Low footboard along -Z edge (leaves dark 46cm crawlspace clearly visible below!)
  const footH = 0.44;
  addMesh(
    createWorldUVBox(w - 0.24, footH, 0.08, 1.8),
    materials.darkOak,
    cx,
    railBottomY + footH * 0.5,
    b.minZ + 0.08
  );
  addMesh(
    createWorldUVBox(w - 0.16, 0.07, 0.12, 1.6),
    materials.darkOak,
    cx,
    railBottomY + footH + 0.025,
    b.minZ + 0.08
  );

  // 4. Side wooden rails + underside slats (authentic view when lying under the bed!)
  const sideRailH = 0.16;
  const sideRailGeo = createWorldUVBox(0.08, sideRailH, d - 0.24, 1.6);
  addMesh(sideRailGeo, materials.darkOak, b.minX + 0.06, railBottomY + sideRailH * 0.5, cz);
  addMesh(sideRailGeo, materials.darkOak, b.maxX - 0.06, railBottomY + sideRailH * 0.5, cz);

  const slatGeo = createWorldUVBox(w - 0.22, 0.035, 0.14, 1.4);
  for (let i = 0; i < 7; i++) {
    const sz = lerp(b.minZ + 0.28, b.maxZ - 0.28, i / 6);
    addMesh(slatGeo, materials.crateWood, cx, railBottomY + 0.045, sz);
  }

  // 5. Aged linen mattress resting cleanly inside the rails
  const mattressY0 = railBottomY + 0.07;
  const mattressH = 0.26;
  addMesh(
    createWorldUVBox(w - 0.22, mattressH, d - 0.24, 1.6),
    materials.mattress,
    cx,
    mattressY0 + mattressH * 0.5,
    cz
  );
  const mattressTopY = mattressY0 + mattressH; // 4.79m

  // 6. Folded pale bedsheet cuff near head end
  addMesh(
    new THREE.BoxGeometry(w - 0.2, 0.045, 0.42),
    sheetMat,
    cx,
    mattressTopY + 0.018,
    cz + 0.26
  );

  // 7. Draped gothic burgundy quilt blanket covering lower 66% of bed + side overhangs
  const quiltLen = d * 0.64;
  const quiltCenterZ = b.minZ + 0.12 + quiltLen * 0.5;
  addMesh(
    new THREE.BoxGeometry(w - 0.16, 0.06, quiltLen),
    quiltMat,
    cx,
    mattressTopY + 0.03,
    quiltCenterZ
  );
  // Draped left & right blanket flaps hanging partially over the bed rails
  const flapGeo = new THREE.BoxGeometry(0.055, 0.34, quiltLen - 0.04);
  addMesh(flapGeo, quiltMat, b.minX + 0.055, mattressTopY - 0.13, quiltCenterZ, 0, 0, 0.04);
  addMesh(flapGeo, quiltMat, b.maxX - 0.055, mattressTopY - 0.13, quiltCenterZ, 0, 0, -0.04);
  // Draped blanket end tucked slightly over footboard
  addMesh(
    new THREE.BoxGeometry(w - 0.22, 0.22, 0.05),
    quiltMat,
    cx,
    mattressTopY - 0.07,
    b.minZ + 0.115
  );

  // 8. Two soft cushioned pillows leaning naturally against the headboard
  const pillowGeo = new THREE.SphereGeometry(0.42, 12, 8);
  const pLeft = addMesh(
    pillowGeo,
    pillowMat,
    cx - 0.58,
    mattressTopY + 0.13,
    b.maxZ - 0.42,
    0.34,
    0.08,
    0.04
  );
  pLeft.scale.set(1.12, 0.34, 0.68);

  const pRight = addMesh(
    pillowGeo,
    pillowMat,
    cx + 0.56,
    mattressTopY + 0.13,
    b.maxZ - 0.44,
    0.3,
    -0.12,
    -0.03
  );
  pRight.scale.set(1.08, 0.32, 0.66);

  // 9. Worn bedside floor rug in front of the bed foot
  const rug = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.016, 1.05), materials.carpet);
  rug.position.set(cx, floorY + 0.008, b.minZ - 0.58);
  rug.receiveShadow = true;
  group.add(rug);

  mergeGroupChildrenByMaterial(group, true, true);
  tagObjectUserData(group, { interactKind: 'bed', hideSpotId: def.id });

  return {
    id: def.id,
    name: def.name,
    type: 'bed',
    floor: def.floor,
    room: def.room,
    anchorPos: { ...def.anchorPos },
    insidePos: { ...def.insidePos },
    lookYaw: def.lookYaw,
    exitPos: { ...def.exitPos },
    mesh: group,
  };
}

function buildUnderFurnitureHideSpot(
  def: HideSpotDef,
  materials: ManorMaterialSet
): HideSpot {
  const group = new THREE.Group();
  group.name = `hide_furniture_${def.id}`;

  const b = def.furnitureBox!;
  const floorY = def.insidePos.y;
  const w = b.maxX - b.minX;
  const h = b.maxY - b.minY;
  const d = b.maxZ - b.minZ;
  const cx = (b.minX + b.maxX) * 0.5;
  const cz = (b.minZ + b.maxZ) * 0.5;

  // Heavy wooden tabletop
  const top = new THREE.Mesh(createWorldUVBox(w, h, d, 1.8), materials.darkOak);
  top.position.set(cx, b.minY + h * 0.5, cz);
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  // Four thin corner legs matching collider layout
  const legSize = 0.11;
  const legH = b.minY - floorY;
  const legGeo = createWorldUVBox(legSize, legH, legSize, 1.2);
  const legPositions: Array<[number, number]> = [
    [b.minX + legSize * 0.6, b.minZ + legSize * 0.6],
    [b.maxX - legSize * 0.6, b.minZ + legSize * 0.6],
    [b.minX + legSize * 0.6, b.maxZ - legSize * 0.6],
    [b.maxX - legSize * 0.6, b.maxZ - legSize * 0.6],
  ];
  for (const [lx, lz] of legPositions) {
    const leg = new THREE.Mesh(legGeo, materials.darkOak);
    leg.position.set(lx, floorY + legH * 0.5, lz);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);
  }

  mergeGroupChildrenByMaterial(group, true, true);
  tagObjectUserData(group, { interactKind: 'under_furniture', hideSpotId: def.id });

  return {
    id: def.id,
    name: def.name,
    type: 'under_furniture',
    floor: def.floor,
    room: def.room,
    anchorPos: { ...def.anchorPos },
    insidePos: { ...def.insidePos },
    lookYaw: def.lookYaw,
    exitPos: { ...def.exitPos },
    zone: def.zone ? { ...def.zone } : undefined,
    mesh: group,
  };
}

function buildExitDoorRig(
  pos: { x: number; y: number; z: number },
  materials: ManorMaterialSet
): ExitDoorRig {
  const group = new THREE.Group();
  group.name = 'main_exit_door_rig';
  group.position.set(pos.x, pos.y, pos.z);

  // Heavy gothic stone/oak portal frame
  const frameLeft = new THREE.Mesh(createWorldUVBox(0.24, 3.05, 0.32, 1.6), materials.darkOak);
  frameLeft.position.set(-1.12, 1.525, -0.04);
  frameLeft.castShadow = true;
  frameLeft.receiveShadow = true;
  group.add(frameLeft);

  const frameRight = new THREE.Mesh(createWorldUVBox(0.24, 3.05, 0.32, 1.6), materials.darkOak);
  frameRight.position.set(1.12, 1.525, -0.04);
  frameRight.castShadow = true;
  frameRight.receiveShadow = true;
  group.add(frameRight);

  // Overhead electric shutter drum housing
  const drum = new THREE.Mesh(createWorldUVBox(2.56, 0.44, 0.38, 1.6), materials.rustedIron);
  drum.position.set(0, 2.98, -0.08);
  drum.castShadow = true;
  drum.receiveShadow = true;
  group.add(drum);

  // Hinged Main Wooden Exit Door inside portal
  const doorPivot = new THREE.Group();
  doorPivot.name = 'exit_door_pivot';
  doorPivot.position.set(-0.98, 0, 0.0);

  const doorMesh = new THREE.Group();
  const mainLeaf = new THREE.Mesh(createWorldUVBox(1.96, 2.74, 0.12, 1.8), materials.darkOak);
  mainLeaf.position.set(0.98, 1.37, 0);
  mainLeaf.castShadow = true;
  mainLeaf.receiveShadow = true;
  doorMesh.add(mainLeaf);

  // Iron bracing bands across exit door
  for (const by of [0.45, 1.37, 2.28]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.1, 0.15), materials.rustedIron);
    band.position.set(0.98, by, 0);
    doorMesh.add(band);
  }

  // Brass Lock Cylinder & Keyhole Plate (mounted on door leaf)
  const lockCylinderMesh = new THREE.Group();
  lockCylinderMesh.name = 'exit_lock_cylinder';
  lockCylinderMesh.position.set(1.64, 1.15, -0.09);

  const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.04), materials.brass);
  lockCylinderMesh.add(lockPlate);

  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 14), materials.brass);
  cyl.rotation.x = Math.PI * 0.5;
  cyl.position.z = -0.035;
  lockCylinderMesh.add(cyl);

  const lockLightMat = new THREE.MeshStandardMaterial({
    color: 0xcc2222,
    emissive: new THREE.Color(0xff2a22),
    emissiveIntensity: 1.6,
    roughness: 0.3,
  });
  const lockLed = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), lockLightMat);
  lockLed.position.set(0, 0.11, -0.03);
  lockCylinderMesh.add(lockLed);

  mergeGroupChildrenByMaterial(doorMesh, true, true);
  doorMesh.add(lockCylinderMesh);
  doorPivot.add(doorMesh);
  group.add(doorPivot);

  // Electric Iron Rolling Shutter (covers interior face at z = -0.14)
  const shutterClosedY = 1.38;
  const shutterOpenY = 2.66;
  const shutterGroup = new THREE.Group();
  shutterGroup.name = 'exit_iron_shutter';
  shutterGroup.position.set(0, shutterClosedY, -0.14);

  const shutterPanel = new THREE.Mesh(createWorldUVBox(2.04, 2.72, 0.06, 1.4), materials.rustedIron);
  shutterPanel.castShadow = true;
  shutterPanel.receiveShadow = true;
  shutterGroup.add(shutterPanel);

  // Horizontal steel shutter ribs for distinct silhouette
  for (let sy = -1.15; sy <= 1.15; sy += 0.32) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.045, 0.09), materials.rustedIron);
    rib.position.y = sy;
    shutterGroup.add(rib);
  }
  mergeGroupChildrenByMaterial(shutterGroup, true, true);
  group.add(shutterGroup);

  // Shutter Power Status Light Box with industrial cage collar (mounted beside drum on left frame)
  const lampHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.082, 0.06, 12),
    materials.rustedIron
  );
  lampHousing.rotation.x = Math.PI * 0.5;
  lampHousing.position.set(-1.12, 2.55, -0.18);
  group.add(lampHousing);

  const shutterLightMat = new THREE.MeshStandardMaterial({
    color: 0xcc2222,
    emissive: new THREE.Color(0xff2222),
    emissiveIntensity: 1.8,
    roughness: 0.25,
  });
  const powerLamp = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), shutterLightMat);
  powerLamp.position.set(-1.12, 2.55, -0.22);
  group.add(powerLamp);

  // Heavy X-Crossed Interlocking Forged Iron Chains & Antique Padlock across front of door (z = -0.21)
  const chainGroup = new THREE.Group();
  chainGroup.name = 'exit_iron_chains';
  chainGroup.position.set(0, 1.25, -0.21);

  const chainLinkGeo = new THREE.TorusGeometry(0.068, 0.02, 8, 14);
  const anchorRingGeo = new THREE.TorusGeometry(0.075, 0.022, 8, 14);

  for (const angle of [0.42, -0.42]) {
    // Wall-mounted iron chain anchor brackets at ends of each diagonal
    for (const endSign of [-1, 1]) {
      const dist = endSign * 1.04;
      const anchor = new THREE.Mesh(anchorRingGeo, materials.rustedIron);
      anchor.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, 0.03);
      anchor.rotation.y = Math.PI * 0.5;
      chainGroup.add(anchor);
    }

    // Interlocking oval iron chain links alternating 90 degrees along diagonal
    for (let k = -9; k <= 9; k++) {
      const link = new THREE.Mesh(chainLinkGeo, materials.rustedIron);
      const dist = k * 0.11;
      link.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, 0);
      link.scale.set(1.28, 0.78, 1.0);
      link.rotation.z = angle;
      if (Math.abs(k) % 2 === 1) {
        link.rotation.x = Math.PI * 0.48;
      }
      link.castShadow = false;
      chainGroup.add(link);
    }
  }

  // Sculpted Antique Cast-Bronze Heavy Padlock in center of chains (no blown-out white cube!)
  const padlockGroup = new THREE.Group();
  padlockGroup.position.set(0, -0.04, -0.045);

  const padlockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.24, 0.088),
    materials.antiqueBronze
  );
  padlockBody.castShadow = true;
  padlockGroup.add(padlockBody);

  // Dark iron reinforcement collar & riveted front band around padlock
  const padlockBand = new THREE.Mesh(new THREE.BoxGeometry(0.236, 0.06, 0.096), materials.rustedIron);
  padlockBand.position.y = 0.055;
  padlockGroup.add(padlockBand);

  const padlockRim = new THREE.Mesh(new THREE.BoxGeometry(0.234, 0.042, 0.094), materials.rustedIron);
  padlockRim.position.y = -0.09;
  padlockGroup.add(padlockRim);

  // Dark recessed keyhole slot on padlock front face (-Z)
  const keyholeCircle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.02, 10),
    materials.matteBlack
  );
  keyholeCircle.rotation.x = Math.PI * 0.5;
  keyholeCircle.position.set(0, -0.005, -0.042);
  padlockGroup.add(keyholeCircle);

  const keyholeSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.018, 0.052, 0.02),
    materials.matteBlack
  );
  keyholeSlot.position.set(0, -0.035, -0.042);
  padlockGroup.add(keyholeSlot);

  const shackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.078, 0.023, 10, 18, Math.PI),
    materials.rustedIron
  );
  shackle.position.set(0, 0.115, 0);
  shackle.castShadow = true;
  padlockGroup.add(shackle);

  mergeGroupChildrenByMaterial(padlockGroup, false, true);
  chainGroup.add(padlockGroup);
  mergeGroupChildrenByMaterial(chainGroup, false, true);

  group.add(chainGroup);
  tagObjectUserData(group, { interactKind: 'exit', id: 'main_exit' });

  return {
    group,
    position: { ...pos },
    doorPivot,
    doorMesh,
    shutterMesh: shutterGroup,
    shutterClosedY,
    shutterOpenY,
    shutterLightMat,
    chainGroup,
    lockCylinderMesh,
    lockLightMat,
  };
}

function buildBreakerBoxRig(
  pos: { x: number; y: number; z: number },
  materials: ManorMaterialSet
): BreakerBoxRig {
  const group = new THREE.Group();
  group.name = 'breaker_box_rig';
  group.position.set(pos.x, pos.y, pos.z);

  // Rusted metal breaker housing flush against 3F North wall (facing +Z)
  const housing = new THREE.Mesh(createWorldUVBox(0.78, 0.98, 0.28, 1.0), materials.rustedIron);
  housing.position.set(0, 0, -0.1);
  housing.castShadow = true;
  housing.receiveShadow = true;
  group.add(housing);

  // Recessed interior face plate
  const facePlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.82, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x1a1d20, roughness: 0.7, metalness: 0.5 })
  );
  facePlate.position.set(0, 0, 0.04);
  group.add(facePlate);

  // Conduit pipes rising toward ceiling
  for (const cx of [-0.22, 0.22]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.9, 8), materials.rustedIron);
    pipe.position.set(cx, 1.4, -0.12);
    group.add(pipe);
  }

  // Fuse socket housing on left side of interior
  const socketBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.28, 0.06), materials.porcelain);
  socketBase.position.set(-0.16, 0.04, 0.06);
  group.add(socketBase);

  // Removable glowing amber fuse cartridge (hidden until player installs fuse)
  const fuseMat = new THREE.MeshStandardMaterial({
    color: 0xe6a832,
    emissive: new THREE.Color(0x663a08),
    emissiveIntensity: 0.7,
    roughness: 0.35,
    metalness: 0.55,
  });
  const fuseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 12), fuseMat);
  fuseMesh.position.set(-0.16, 0.04, 0.095);
  fuseMesh.visible = false;
  group.add(fuseMesh);

  // Industrial throw-switch lever on right side
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0.18, 0.02, 0.06);
  leverPivot.rotation.x = 0.65; // Down = OFF

  const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.22), materials.rustedIron);
  leverArm.position.set(0, 0, 0.11);
  leverPivot.add(leverArm);

  const leverHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.18, 10),
    new THREE.MeshStandardMaterial({ color: 0xa62622, roughness: 0.5, metalness: 0.2 })
  );
  leverHandle.rotation.z = Math.PI * 0.5;
  leverHandle.position.set(0, 0, 0.22);
  leverPivot.add(leverHandle);
  group.add(leverPivot);

  // Indicator LED & subtle non-shadow PointLight
  const statusLightMat = new THREE.MeshStandardMaterial({
    color: 0xff2626,
    emissive: new THREE.Color(0xff2222),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const ledMesh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), statusLightMat);
  ledMesh.position.set(0, 0.32, 0.075);
  group.add(ledMesh);

  // Virtual indicator light descriptor (driven by the pooled room light system so shader light count stays minimal!)
  const indicatorLight = new THREE.PointLight(0xff2626, 0, 13, 1.4);
  indicatorLight.castShadow = false;
  indicatorLight.visible = false;
  indicatorLight.position.set(0, 0.25, 0.35);
  group.add(indicatorLight);

  tagObjectUserData(group, { interactKind: 'breaker', id: 'breaker_box' });

  return {
    group,
    position: { ...pos },
    leverPivot,
    fuseMesh,
    statusLightMat,
    indicatorLight,
  };
}

function buildSealedCrateRig(
  pos: { x: number; y: number; z: number },
  keyAnchorPos: { x: number; y: number; z: number },
  materials: ManorMaterialSet
): SealedCrateRig {
  const group = new THREE.Group();
  group.name = 'sealed_crate_rig';
  group.position.set(pos.x, pos.y, pos.z);

  const W = 1.18;
  const H = 0.9;
  const D = 1.08;
  const T = 0.08;

  const addWall = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(createWorldUVBox(w, h, d, 1.4), materials.crateWood);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  // Hollow wooden crate box + inner tray at y = 0.48 so exit_key sits clearly inside
  addWall(W, H, T, 0, H * 0.5, -D * 0.5 + T * 0.5);
  addWall(W, H, T, 0, H * 0.5, D * 0.5 - T * 0.5);
  addWall(T, H, D - T * 2, -W * 0.5 + T * 0.5, H * 0.5, 0);
  addWall(T, H, D - T * 2, W * 0.5 - T * 0.5, H * 0.5, 0);
  addWall(W - T * 2, 0.08, D - T * 2, 0, 0.44, 0);
  mergeGroupChildrenByMaterial(group, true, true);

  // Removable top crate lid
  const lidMesh = new THREE.Mesh(createWorldUVBox(W + 0.04, 0.07, D + 0.04, 1.4), materials.crateWood);
  lidMesh.position.set(0, H + 0.02, 0);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  group.add(lidMesh);

  // Crossed nailed wooden sealing planks (hidden once pried open with crowbar)
  const planksGroup = new THREE.Group();
  planksGroup.name = 'sealed_crate_planks';

  const plankConfigs: Array<[number, number, number, number, number, number, number]> = [
    [W + 0.14, 0.045, 0.16, 0, H + 0.075, -0.18, 0.24],
    [W + 0.14, 0.045, 0.16, 0, H + 0.075, 0.18, -0.22],
    [W + 0.12, 0.14, 0.045, 0, H * 0.68, -D * 0.5 - 0.025, 0.12],
  ];
  for (const [pw, ph, pd, px, py, pz, rz] of plankConfigs) {
    const plank = new THREE.Mesh(createWorldUVBox(pw, ph, pd, 1.2), materials.darkOak);
    plank.position.set(px, py, pz);
    if (py > H) {
      plank.rotation.y = rz;
    } else {
      plank.rotation.z = rz;
    }
    plank.castShadow = true;
    planksGroup.add(plank);
  }

  // Rusty nail heads on top sealing planks
  const nailGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.03, 6);
  for (const [nx, nz] of [
    [-0.44, -0.26],
    [0.44, -0.09],
    [-0.44, 0.26],
    [0.44, 0.09],
  ]) {
    const nail = new THREE.Mesh(nailGeo, materials.rustedIron);
    nail.position.set(nx, H + 0.1, nz);
    planksGroup.add(nail);
  }

  mergeGroupChildrenByMaterial(planksGroup, true, true);
  group.add(planksGroup);
  tagObjectUserData(group, { interactKind: 'crate', id: 'sealed_crate' });

  return {
    group,
    position: { ...pos },
    planksGroup,
    lidMesh,
    keyAnchorPos: { ...keyAnchorPos },
  };
}

function createDustMotesSystem(dustTex: THREE.CanvasTexture): {
  points: THREE.Points;
  basePositions: Float32Array;
  phases: Float32Array;
  material: THREE.PointsMaterial;
} {
  const count = 240;
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  // Deterministic pseudo-random distribution across 1F, 2F, and 3F interiors
  let seed = 424299;
  const rand = (): number => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const floorIdx = i % 3;
    const floorY = floorIdx * FLOOR_HEIGHT;
    const x = -11.2 + rand() * 22.4;
    const y = floorY + 0.45 + rand() * 3.1;
    const z = -9.2 + rand() * 18.4;

    basePositions[i * 3] = x;
    basePositions[i * 3 + 1] = y;
    basePositions[i * 3 + 2] = z;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    map: dustTex,
    color: 0xe6dac4,
    size: 0.085,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, material);
  points.name = 'manor_dust_motes';
  points.frustumCulled = false;

  return { points, basePositions, phases, material };
}

interface VirtualLampLight {
  id: string;
  position: Vec3Like;
  color: number;
  baseIntensity: number;
  intensityScale: number;
  distance: number;
  decay: number;
}

function addAtmosphericLights(
  root: THREE.Group,
  materials: ManorMaterialSet,
  textures: ManorTextureSet,
  breakerPos: Vec3Like
): {
  virtualLights: VirtualLampLight[];
  lightPool: THREE.PointLight[];
  hemiLight: THREE.HemisphereLight;
  ambientLight: THREE.AmbientLight;
  foyerLampRef: VirtualLampLight;
  breakerLampRef: VirtualLampLight;
  foyerBulbMat: THREE.MeshStandardMaterial;
  foyerHaloMat: THREE.SpriteMaterial;
  extraMaterials: THREE.Material[];
} {
  const extraMaterials: THREE.Material[] = [];
  const virtualLights: VirtualLampLight[] = [];

  // Cool gothic moonlight Hemisphere + Ambient fill (Three.js r172 calibrated, zero shadows)
  const hemi = new THREE.HemisphereLight(0x7086b0, 0x2c2520, 0.92);
  root.add(hemi);

  const ambient = new THREE.AmbientLight(0x283349, 0.36);
  root.add(ambient);

  // Fixed 3-slot dynamic PointLight pool: always lights the 3 closest lamps to the player's
  // position/floor without ever recompiling shaders (cuts PBR fragment light loop by >60%!).
  const lightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 3; i++) {
    const pl = new THREE.PointLight(0xffb870, 0, 16, 1.4);
    pl.castShadow = false;
    pl.name = `pooled_room_light_${i}`;
    root.add(pl);
    lightPool.push(pl);
  }

  const makeHaloSprite = (
    colorHex: number,
    scale: number,
    opacity: number
  ): { sprite: THREE.Sprite; mat: THREE.SpriteMaterial } => {
    const mat = new THREE.SpriteMaterial({
      map: textures.softHalo,
      color: colorHex,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(scale, scale, 1);
    return { sprite, mat };
  };

  const addCeilingLamp = (
    name: string,
    x: number,
    ceilingY: number,
    lightY: number,
    z: number,
    lightColor: number,
    intensity: number,
    distance: number,
    decay: number,
    bulbColor: number,
    bulbEmissive: number,
    withShade: boolean,
    withChandelierRing = false
  ): {
    lamp: VirtualLampLight;
    bulbMat: THREE.MeshStandardMaterial;
    haloMat: THREE.SpriteMaterial;
  } => {
    const fixture = new THREE.Group();
    fixture.name = name;
    fixture.position.set(x, ceilingY, z);

    const drop = Math.max(0.24, ceilingY - lightY);
    const cordLen = Math.max(0.12, drop - 0.12);

    // Sculpted ceiling canopy rosette
    const canopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.08, 0.05, 10),
      materials.rustedIron
    );
    canopy.position.y = -0.025;
    fixture.add(canopy);

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, cordLen, 6),
      materials.rustedIron
    );
    cord.position.y = -cordLen * 0.5;
    fixture.add(cord);

    if (withChandelierRing) {
      // Vintage wrought-iron chandelier ring & brass finial accents for 1F grand hall & foyer
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.018, 6, 16),
        materials.rustedIron
      );
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.y = -cordLen + 0.02;
      fixture.add(hoop);

      for (let spoke = 0; spoke < 4; spoke++) {
        const ang = (spoke * Math.PI) / 2;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 0.016), materials.rustedIron);
        arm.position.set(Math.cos(ang) * 0.18, -cordLen + 0.02, Math.sin(ang) * 0.18);
        arm.rotation.y = -ang;
        fixture.add(arm);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.055, 6), materials.brass);
        cap.position.set(Math.cos(ang) * 0.36, -cordLen + 0.05, Math.sin(ang) * 0.36);
        fixture.add(cap);
      }
    }

    if (withShade) {
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.14, 10, 1, true),
        materials.rustedIron
      );
      shade.position.y = -cordLen + 0.01;
      fixture.add(shade);
    }

    mergeGroupChildrenByMaterial(fixture, false, false);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: bulbColor,
      emissive: new THREE.Color(bulbEmissive),
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), bulbMat);
    bulb.position.y = -cordLen - 0.05;
    fixture.add(bulb);

    // Subtle soft volumetric bloom halo around lit filament
    const { sprite: halo, mat: haloMat } = makeHaloSprite(lightColor, 0.95, 0.36);
    halo.position.y = -cordLen - 0.05;
    fixture.add(halo);

    root.add(fixture);

    const lamp: VirtualLampLight = {
      id: name,
      position: { x, y: lightY, z },
      color: lightColor,
      baseIntensity: intensity,
      intensityScale: 1.0,
      distance,
      decay,
    };
    virtualLights.push(lamp);

    return { lamp, bulbMat, haloMat };
  };

  const addWallSconceVisual = (
    name: string,
    wallX: number,
    y: number,
    z: number,
    inwardSign: 1 | -1,
    glassColor: number,
    glassEmissive: number
  ): void => {
    const sconce = new THREE.Group();
    sconce.name = name;
    sconce.position.set(wallX, y, z);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.15), materials.rustedIron);
    sconce.add(plate);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.04), materials.rustedIron);
    arm.position.set(inwardSign * 0.07, -0.02, 0);
    sconce.add(arm);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.06, 8), materials.rustedIron);
    cap.position.set(inwardSign * 0.12, 0.175, 0);
    sconce.add(cap);

    mergeGroupChildrenByMaterial(sconce, false, false);

    const glassMat = new THREE.MeshStandardMaterial({
      color: glassColor,
      emissive: new THREE.Color(glassEmissive),
      emissiveIntensity: 2.2,
      roughness: 0.22,
    });
    extraMaterials.push(glassMat);

    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.048, 0.18, 10), glassMat);
    glass.position.set(inwardSign * 0.12, 0.06, 0);
    sconce.add(glass);

    const { sprite: halo, mat: haloMat } = makeHaloSprite(glassEmissive, 0.78, 0.34);
    halo.position.set(inwardSign * 0.14, 0.06, 0);
    sconce.add(halo);
    extraMaterials.push(haloMat);

    root.add(sconce);
  };

  // 1. 1F Foyer overhead flickering warm chandelier over Main Exit at (0, 3.12, 8.15)
  const {
    lamp: foyerLampRef,
    bulbMat: foyerBulbMat,
    haloMat: foyerHaloMat,
  } = addCeilingLamp(
    'lamp_1f_foyer',
    0.0,
    3.8,
    3.12,
    8.15,
    0xffb870,
    10.5,
    16,
    1.4,
    0xffd39a,
    0xffa952,
    true,
    true
  );

  // 2. 1F Central Hall dim wrought-iron chandelier at (0, 3.3, -1.8)
  const hallLamp = addCeilingLamp(
    'lamp_1f_central_hall',
    0.0,
    3.8,
    3.3,
    -1.8,
    0xdd9f60,
    10.5,
    15.5,
    1.4,
    0xf2c995,
    0xdd9f60,
    true,
    true
  );
  extraMaterials.push(hallLamp.bulbMat, hallLamp.haloMat);

  // 3. 1F Kitchen dim overhead bulb at (-8.0, 3.3, 4.0)
  const kitchenLamp = addCeilingLamp(
    'lamp_1f_kitchen',
    -8.0,
    3.8,
    3.3,
    4.0,
    0xd8a872,
    9.5,
    14,
    1.4,
    0xf0cca0,
    0xd8a872,
    true
  );
  extraMaterials.push(kitchenLamp.bulbMat, kitchenLamp.haloMat);

  // 4. 1F->2F Stairwell amber sconce at (6.5, 3.25, -1.2)
  virtualLights.push({
    id: 'stair_1f_2f',
    position: { x: 6.5, y: 3.25, z: -1.2 },
    color: 0xe89b52,
    baseIntensity: 13.0,
    intensityScale: 1.0,
    distance: 16,
    decay: 1.4,
  });
  addWallSconceVisual('sconce_1f_2f_stair', 7.86, 3.2, -1.2, -1, 0xffd29a, 0xe89b52);

  // 5. 2F->3F Stairwell amber sconce at (-6.5, 7.2, -2.2)
  virtualLights.push({
    id: 'stair_2f_3f',
    position: { x: -6.5, y: 7.2, z: -2.2 },
    color: 0xe09658,
    baseIntensity: 13.0,
    intensityScale: 1.0,
    distance: 16,
    decay: 1.4,
  });
  addWallSconceVisual('sconce_2f_3f_stair', -7.86, 7.2, -2.2, 1, 0xffcc94, 0xe09658);

  // 6. 2F Central Gallery cool moonlit lamp at (0, 7.2, 2.0)
  const galleryLamp = addCeilingLamp(
    'lamp_2f_gallery',
    0.0,
    7.8,
    7.2,
    2.0,
    0x7d96c4,
    10.5,
    16,
    1.4,
    0xc4d8fa,
    0x7d96c4,
    false,
    true
  );
  extraMaterials.push(galleryLamp.bulbMat, galleryLamp.haloMat);

  // 7. 3F Attic Tool Area warm worklamp at (8.2, 10.8, 5.5)
  const atticLamp = addCeilingLamp(
    'lamp_3f_attic_worklamp',
    8.2,
    11.6,
    10.8,
    5.5,
    0xe0a862,
    11.5,
    15,
    1.4,
    0xf5d09c,
    0xe0a862,
    true
  );
  extraMaterials.push(atticLamp.bulbMat, atticLamp.haloMat);

  // 8. 3F Breaker indicator pooled light
  const breakerLampRef: VirtualLampLight = {
    id: 'breaker_3f',
    position: { x: breakerPos.x, y: breakerPos.y + 0.25, z: breakerPos.z + 0.35 },
    color: 0xff2626,
    baseIntensity: 10.0,
    intensityScale: 1.0,
    distance: 13,
    decay: 1.4,
  };
  virtualLights.push(breakerLampRef);

  return {
    virtualLights,
    lightPool,
    hemiLight: hemi,
    ambientLight: ambient,
    foyerLampRef,
    breakerLampRef,
    foyerBulbMat,
    foyerHaloMat,
    extraMaterials,
  };
}

export class ManorWorld implements WorldInstance {
  readonly root: THREE.Group;
  readonly floorSlabs: FloorSlab[];
  readonly slopes: SlopeZone[];
  readonly colliders: ColliderBox[];
  readonly doors: DoorObject[];
  readonly drawers: DrawerObject[];
  readonly hideSpots: HideSpot[];
  readonly itemSpawns: ItemSpawnSpot[];
  readonly waypoints: WaypointNode[];
  readonly exitRig: ExitDoorRig;
  readonly breakerRig: BreakerBoxRig;
  readonly crateRig: SealedCrateRig;

  private readonly textures: ManorTextureSet;
  private readonly materials: ManorMaterialSet;
  private readonly colliderById: Map<string, ColliderBox>;
  private readonly doorById: Map<string, DoorObject>;
  private readonly drawerById: Map<string, DrawerObject>;

  private readonly virtualLights: VirtualLampLight[];
  private readonly lightPool: THREE.PointLight[];
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly ambientLight: THREE.AmbientLight;
  private readonly foyerLampRef: VirtualLampLight;
  private readonly breakerLampRef: VirtualLampLight;
  private readonly foyerBulbMat: THREE.MeshStandardMaterial;
  private readonly foyerHaloMat: THREE.SpriteMaterial;
  private readonly fixtureMaterials: THREE.Material[];
  private readonly dustPoints: THREE.Points;
  private readonly dustBasePositions: Float32Array;
  private readonly dustPhases: Float32Array;
  private readonly savedBumpMaps = new Map<THREE.MeshStandardMaterial, THREE.Texture | null>();
  private qualityProfile: GraphicsQuality = 'medium';
  private dustUpdateAccum = 0;
  private lightSyncAccum = 0;

  private elapsedTime = 0;
  private crateOpened = false;
  private crateOpenProgress = 0;
  private breakerPowerOn = false;
  private breakerLeverProgress = 0;
  private exitShutterTarget = false;
  private exitShutterProgress = 0;
  private exitDoorOpened = false;
  private exitDoorProgress = 0;

  constructor(scene?: THREE.Scene, layout: ManorLayoutData = buildManorLayoutData()) {
    this.root = new THREE.Group();
    this.root.name = 'hollow_manor_world';

    this.textures = createManorTextures();
    this.materials = createManorMaterials(this.textures);

    // Clone mutable data arrays so each ManorWorld instance has independent state
    this.floorSlabs = layout.floorSlabs.map((s) => ({ ...s }));
    this.slopes = layout.slopes.map((s) => ({ ...s }));
    this.colliders = layout.staticColliders.map((c) => ({ ...c }));
    this.itemSpawns = layout.itemSpawns.map((s) => ({
      ...s,
      allowedItems: [...s.allowedItems],
      position: { ...s.position },
    }));
    this.waypoints = layout.waypoints.map((w) => ({
      ...w,
      neighbors: [...w.neighbors],
    }));

    this.colliderById = new Map(this.colliders.map((c) => [c.id, c]));

    // Build merged static geometry (floors, ceilings, walls, moldings, beams, portraits, stairs, props)
    const batcher = new StaticGeometryBatcher();
    buildStaticWorldGeometry(batcher, layout);
    this.root.add(batcher.buildMeshes(this.materials));

    // Build dynamic interior doors
    this.doors = layout.doors.map((def) => {
      const door = buildInteriorDoor(def, this.materials);
      this.root.add(door.pivot);
      return door;
    });
    this.doorById = new Map(this.doors.map((d) => [d.id, d]));

    // Build dynamic openable drawers
    this.drawers = layout.drawers.map((def) => {
      const drawer = buildDrawerObject(def, this.materials);
      this.root.add(drawer.mesh);
      return drawer;
    });
    this.drawerById = new Map(this.drawers.map((d) => [d.id, d]));

    // Build hiding spots (hollow slatted wardrobes, interactive gothic bed & crawl-under tables)
    const bedMaterials: THREE.Material[] = [];
    this.hideSpots = layout.hideSpots.map((def) => {
      const spot =
        def.type === 'wardrobe'
          ? buildWardrobeHideSpot(def, this.materials)
          : def.type === 'bed'
            ? buildBedHideSpot(def, this.materials, bedMaterials)
            : buildUnderFurnitureHideSpot(def, this.materials);
      this.root.add(spot.mesh);
      return spot;
    });

    // Build key interactive puzzle rigs
    this.exitRig = buildExitDoorRig(layout.exitDoorPos, this.materials);
    this.root.add(this.exitRig.group);

    this.breakerRig = buildBreakerBoxRig(layout.breakerBoxPos, this.materials);
    this.root.add(this.breakerRig.group);

    this.crateRig = buildSealedCrateRig(
      layout.sealedCratePos,
      layout.sealedCrateKeyAnchor,
      this.materials
    );
    this.root.add(this.crateRig.group);

    // Atmospheric lighting (hemisphere + ambient + 3-slot nearest-lamp pool + halos)
    const {
      virtualLights,
      lightPool,
      hemiLight,
      ambientLight,
      foyerLampRef,
      breakerLampRef,
      foyerBulbMat,
      foyerHaloMat,
      extraMaterials,
    } = addAtmosphericLights(
      this.root,
      this.materials,
      this.textures,
      layout.breakerBoxPos
    );
    this.virtualLights = virtualLights;
    this.lightPool = lightPool;
    this.hemiLight = hemiLight;
    this.ambientLight = ambientLight;
    this.foyerLampRef = foyerLampRef;
    this.breakerLampRef = breakerLampRef;
    this.foyerBulbMat = foyerBulbMat;
    this.foyerHaloMat = foyerHaloMat;
    for (const door of this.doors) {
      this.syncDoorCollider(door);
    }
    this.syncPooledLights({ x: 0, y: 1.6, z: 6.4 });

    // Cache original bumpMaps so low-tier mobile quality can toggle expensive bump sampling cleanly
    for (const mat of Object.values(this.materials)) {
      if (mat instanceof THREE.MeshStandardMaterial && mat.bumpMap) {
        this.savedBumpMaps.set(mat, mat.bumpMap);
      }
    }

    // Lightweight 1-draw-call floating dust motes across all 3 floors
    const dust = createDustMotesSystem(this.textures.dustMote);
    this.dustPoints = dust.points;
    this.dustBasePositions = dust.basePositions;
    this.dustPhases = dust.phases;
    this.root.add(this.dustPoints);

    this.fixtureMaterials = [...extraMaterials, ...bedMaterials, dust.material];

    // Configure dark atmospheric fog & background on target scene
    if (scene) {
      scene.background = new THREE.Color(0x090c14);
      scene.fog = new THREE.FogExp2(0x090c14, 0.038);
      scene.add(this.root);
    }
  }

  setQualityProfile(quality: GraphicsQuality): void {
    this.qualityProfile = quality;
    const enableBump = quality !== 'low';
    for (const [mat, origBump] of this.savedBumpMaps.entries()) {
      const targetBump = enableBump ? origBump : null;
      if (mat.bumpMap !== targetBump) {
        mat.bumpMap = targetBump;
        mat.needsUpdate = true;
      }
    }
    this.dustPoints.visible = quality !== 'low';

    // Trim active PointLights by quality tier (visible=false removes them from PBR fragment loop!)
    const maxActiveLights = quality === 'low' ? 1 : quality === 'medium' ? 2 : this.lightPool.length;
    for (let i = 0; i < this.lightPool.length; i++) {
      this.lightPool[i].visible = i < maxActiveLights;
      if (!this.lightPool[i].visible) {
        this.lightPool[i].intensity = 0;
      }
    }

    // Slightly lift hemisphere/ambient fill on low tier to compensate cleanly for disabling PMREM IBL
    this.hemiLight.intensity = quality === 'low' ? 1.18 : 0.92;
    this.ambientLight.intensity = quality === 'low' ? 0.5 : 0.36;
    this.lightSyncAccum = 99;
  }

  private syncPooledLights(focusPos: Vec3Like): void {
    const activeCount =
      this.qualityProfile === 'low' ? 1 : this.qualityProfile === 'medium' ? 2 : this.lightPool.length;
    const lamps = this.virtualLights;
    const n = lamps.length;

    // Zero-allocation selection of up to 3 nearest lamps (prioritizing the player's current floor)
    let idx0 = -1;
    let idx1 = -1;
    let idx2 = -1;
    let s0 = Infinity;
    let s1 = Infinity;
    let s2 = Infinity;

    for (let i = 0; i < n; i++) {
      const p = lamps[i].position;
      const dx = p.x - focusPos.x;
      const dy = (p.y - focusPos.y) * 2.4;
      const dz = p.z - focusPos.z;
      const score = dx * dx + dy * dy + dz * dz;
      if (score < s0) {
        s2 = s1;
        idx2 = idx1;
        s1 = s0;
        idx1 = idx0;
        s0 = score;
        idx0 = i;
      } else if (score < s1) {
        s2 = s1;
        idx2 = idx1;
        s1 = score;
        idx1 = i;
      } else if (score < s2) {
        s2 = score;
        idx2 = i;
      }
    }

    const picked = [idx0, idx1, idx2];
    for (let i = 0; i < this.lightPool.length; i++) {
      const pl = this.lightPool[i];
      const lampIdx = i < activeCount ? picked[i] : -1;
      if (lampIdx >= 0) {
        const lamp = lamps[lampIdx];
        pl.visible = true;
        pl.position.set(lamp.position.x, lamp.position.y, lamp.position.z);
        pl.color.setHex(lamp.color);
        pl.intensity = lamp.baseIntensity * lamp.intensityScale;
        pl.distance = lamp.distance;
        pl.decay = lamp.decay;
      } else {
        pl.visible = false;
        pl.intensity = 0;
      }
    }
  }

  update(dt: number, focusPos?: Vec3Like): void {
    const step = clamp(dt, 0, 0.1);
    this.elapsedTime += step;

    // 1. Subtle eerie flickering on the 1F Foyer overhead chandelier & glow halo
    const t = this.elapsedTime;
    const flickerWave =
      0.86 +
      0.1 * Math.sin(t * 7.3) +
      0.06 * Math.sin(t * 23.7) +
      (Math.sin(t * 3.1) > 0.96 ? -0.38 : 0);
    const bulbScale = clamp(flickerWave, 0.45, 1.08);
    this.foyerLampRef.intensityScale = bulbScale;
    this.foyerBulbMat.emissiveIntensity = 1.8 * bulbScale;
    this.foyerHaloMat.opacity = 0.36 * bulbScale;
    this.lightSyncAccum += step;
    if (this.lightSyncAccum >= 0.1) {
      this.lightSyncAccum = 0;
      this.syncPooledLights(focusPos ?? { x: 0, y: 1.6, z: 6.4 });
    }

    // 1b. Gentle slow drift for atmospheric 3D dust motes (throttled & skipped on low mobile quality)
    if (this.dustPoints.visible) {
      this.dustUpdateAccum += step;
      if (this.dustUpdateAccum >= 0.045) {
        this.dustUpdateAccum = 0;
        const posAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const base = this.dustBasePositions;
        const phases = this.dustPhases;
        const count = phases.length;
        for (let i = 0; i < count; i++) {
          const p = phases[i];
          const idx = i * 3;
          arr[idx] = base[idx] + Math.sin(t * 0.28 + p) * 0.18;
          arr[idx + 1] = base[idx + 1] + Math.cos(t * 0.21 + p * 1.3) * 0.14;
          arr[idx + 2] = base[idx + 2] + Math.sin(t * 0.24 + p * 0.7) * 0.18;
        }
        posAttr.needsUpdate = true;
      }
    }

    // 2. Smooth interior door swing animations & dynamic collider sync (only when actively swinging)
    const doorSpeed = 3.6;
    for (const door of this.doors) {
      const target = door.isOpen ? 1 : 0;
      if (door.openProgress !== target) {
        const delta = target - door.openProgress;
        const maxMove = doorSpeed * step;
        door.openProgress =
          Math.abs(delta) <= maxMove ? target : door.openProgress + Math.sign(delta) * maxMove;
        door.pivot.rotation.y = lerp(door.closedYaw, door.openYaw, smoothstep(door.openProgress));
        this.syncDoorCollider(door);
      }
    }

    // 3. Smooth drawer slide animations
    const drawerSpeed = 4.2;
    for (const dr of this.drawers) {
      const target = dr.isOpen ? 1 : 0;
      if (dr.openProgress !== target) {
        const delta = target - dr.openProgress;
        const maxMove = drawerSpeed * step;
        dr.openProgress =
          Math.abs(delta) <= maxMove ? target : dr.openProgress + Math.sign(delta) * maxMove;
        const eased = smoothstep(dr.openProgress);
        dr.mesh.position.set(
          dr.closedPos.x + dr.openOffset.x * eased,
          dr.closedPos.y + dr.openOffset.y * eased,
          dr.closedPos.z + dr.openOffset.z * eased
        );
      }
    }

    // 4. Sealed crate lid animation when pried open
    const crateTarget = this.crateOpened ? 1 : 0;
    if (this.crateOpenProgress !== crateTarget) {
      const delta = crateTarget - this.crateOpenProgress;
      const maxMove = 3.0 * step;
      this.crateOpenProgress =
        Math.abs(delta) <= maxMove
          ? crateTarget
          : this.crateOpenProgress + Math.sign(delta) * maxMove;
      this.applyCrateLidPose(this.crateOpenProgress);
    }

    // 5. Breaker lever throw animation
    const leverTarget = this.breakerPowerOn ? 1 : 0;
    if (this.breakerLeverProgress !== leverTarget) {
      const delta = leverTarget - this.breakerLeverProgress;
      const maxMove = 5.0 * step;
      this.breakerLeverProgress =
        Math.abs(delta) <= maxMove
          ? leverTarget
          : this.breakerLeverProgress + Math.sign(delta) * maxMove;
      this.breakerRig.leverPivot.rotation.x = lerp(0.65, -0.65, smoothstep(this.breakerLeverProgress));
    }

    // 6. Main exit electric shutter roll-up animation
    const shutterTarget = this.exitShutterTarget ? 1 : 0;
    if (this.exitShutterProgress !== shutterTarget) {
      const delta = shutterTarget - this.exitShutterProgress;
      const maxMove = 1.35 * step;
      this.exitShutterProgress =
        Math.abs(delta) <= maxMove
          ? shutterTarget
          : this.exitShutterProgress + Math.sign(delta) * maxMove;
      this.applyShutterPose(this.exitShutterProgress);
    }

    // 7. Main exit door swing animation
    const exitTarget = this.exitDoorOpened ? 1 : 0;
    if (this.exitDoorProgress !== exitTarget) {
      const delta = exitTarget - this.exitDoorProgress;
      const maxMove = 1.8 * step;
      this.exitDoorProgress =
        Math.abs(delta) <= maxMove
          ? exitTarget
          : this.exitDoorProgress + Math.sign(delta) * maxMove;
      this.exitRig.doorPivot.rotation.y = lerp(0, -1.45, smoothstep(this.exitDoorProgress));
    }
  }

  private syncDoorCollider(door: DoorObject): void {
    const col = this.colliderById.get(door.colliderId);
    if (!col) return;
    const solid = door.openProgress < 0.5;
    col.enabled = solid;
    col.blocksVision = solid;
  }

  private applyCrateLidPose(progress: number): void {
    const e = smoothstep(progress);
    this.crateRig.lidMesh.position.set(lerp(0, 0.72, e), lerp(0.92, 0.44, e), lerp(0, 0.16, e));
    this.crateRig.lidMesh.rotation.z = lerp(0, -1.18, e);
  }

  private applyShutterPose(progress: number): void {
    const e = smoothstep(progress);
    this.exitRig.shutterMesh.position.y = lerp(
      this.exitRig.shutterClosedY,
      this.exitRig.shutterOpenY,
      e
    );
    // Compress vertically as the shutter retracts into the overhead drum so it never pokes into 2F
    this.exitRig.shutterMesh.scale.y = lerp(1.0, 0.14, e);
  }

  setDoorOpen(doorId: string, open: boolean): void {
    const door = this.doorById.get(doorId);
    if (!door) return;
    door.isOpen = open;
    this.syncDoorCollider(door);
  }

  toggleDrawer(drawerId: string): boolean {
    const drawer = this.drawerById.get(drawerId);
    if (!drawer) return false;
    drawer.isOpen = !drawer.isOpen;
    return drawer.isOpen;
  }

  setCrateOpened(opened: boolean): void {
    this.crateOpened = opened;
    this.crateRig.planksGroup.visible = !opened;
  }

  setBreakerState(fuseInstalled: boolean, powerOn: boolean): void {
    this.breakerRig.fuseMesh.visible = fuseInstalled;
    this.breakerPowerOn = powerOn;

    if (powerOn) {
      this.breakerRig.statusLightMat.color.setHex(0x28e868);
      this.breakerRig.statusLightMat.emissive.setHex(0x22e864);
      this.breakerRig.indicatorLight.color.setHex(0x2ae86a);
      this.breakerLampRef.color = 0x2ae86a;
    } else if (fuseInstalled) {
      this.breakerRig.statusLightMat.color.setHex(0xf0b830);
      this.breakerRig.statusLightMat.emissive.setHex(0xeeaa22);
      this.breakerRig.indicatorLight.color.setHex(0xf0a828);
      this.breakerLampRef.color = 0xf0a828;
    } else {
      this.breakerRig.statusLightMat.color.setHex(0xff2626);
      this.breakerRig.statusLightMat.emissive.setHex(0xff2222);
      this.breakerRig.indicatorLight.color.setHex(0xff2626);
      this.breakerLampRef.color = 0xff2626;
    }
  }

  setExitLockVisuals(locks: ExitLocksState, exitOpened: boolean): void {
    this.exitShutterTarget = locks.shutterOpen;
    this.exitRig.chainGroup.visible = !locks.chainCut;
    this.exitDoorOpened = exitOpened;

    // Update shutter power LED
    if (locks.shutterOpen) {
      this.exitRig.shutterLightMat.color.setHex(0x22ee66);
      this.exitRig.shutterLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.shutterLightMat.color.setHex(0xcc2222);
      this.exitRig.shutterLightMat.emissive.setHex(0xff2222);
    }

    // Update main lock cylinder LED
    if (locks.mainUnlocked) {
      this.exitRig.lockLightMat.color.setHex(0x22ee66);
      this.exitRig.lockLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.lockLightMat.color.setHex(0xcc2222);
      this.exitRig.lockLightMat.emissive.setHex(0xff2a22);
    }

    // Disable exit collider once main exit door opens
    const exitCol = this.colliderById.get('col_exit_door');
    if (exitCol) {
      exitCol.enabled = !exitOpened;
      exitCol.blocksVision = !exitOpened;
    }
  }

  resetDynamicWorld(): void {
    for (const door of this.doors) {
      door.isOpen = false;
      door.openProgress = 0;
      door.pivot.rotation.y = door.closedYaw;
      this.syncDoorCollider(door);
    }

    for (const dr of this.drawers) {
      dr.isOpen = false;
      dr.openProgress = 0;
      dr.mesh.position.set(dr.closedPos.x, dr.closedPos.y, dr.closedPos.z);
    }

    for (const spot of this.hideSpots) {
      if (spot.doorPivot) {
        spot.doorPivot.rotation.y = 0;
      }
    }

    this.crateOpened = false;
    this.crateOpenProgress = 0;
    this.crateRig.planksGroup.visible = true;
    this.applyCrateLidPose(0);

    this.breakerPowerOn = false;
    this.breakerLeverProgress = 0;
    this.breakerRig.leverPivot.rotation.x = 0.65;
    this.setBreakerState(false, false);

    this.exitShutterTarget = false;
    this.exitShutterProgress = 0;
    this.applyShutterPose(0);

    this.exitDoorOpened = false;
    this.exitDoorProgress = 0;
    this.exitRig.doorPivot.rotation.y = 0;
    this.setExitLockVisuals(
      { shutterOpen: false, chainCut: false, mainUnlocked: false },
      false
    );
  }

  dispose(): void {
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
      }
    });
    this.exitRig.shutterLightMat.dispose();
    this.exitRig.lockLightMat.dispose();
    this.breakerRig.statusLightMat.dispose();
    this.foyerBulbMat.dispose();
    this.foyerHaloMat.dispose();
    for (const mat of this.fixtureMaterials) {
      mat.dispose();
    }
    this.materials.dispose();
    this.textures.dispose();
  }
}

export function createManorWorld(scene?: THREE.Scene): ManorWorld {
  return new ManorWorld(scene);
}
