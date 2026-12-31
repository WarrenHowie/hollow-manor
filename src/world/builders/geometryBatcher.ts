import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { SlopeZone } from '../../core/types.ts';
import { clamp, lerp } from '../../core/math.ts';
import type { ManorLayoutData } from '../layoutData.ts';
import type { ManorMaterialSet } from '../textures.ts';

export type StaticBucketKey =
  | 'woodFloor'
  | 'atticFloor'
  | 'bathroomFloor'
  | 'stoneFloor'
  | 'wallpaper'
  | 'wainscot'
  | 'atticWall'
  | 'bathroomWall'
  | 'stoneBrick'
  | 'kitchenWall'
  | 'bookshelf'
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

export function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Create a BoxGeometry whose UV coordinates are scaled to real-world meters
 * before merging so walls and slabs of arbitrary sizes share uniform texture density.
 */
export function createWorldUVBox(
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

export class StaticGeometryBatcher {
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

  /** Add a BoxGeometry keeping raw [0..1] UVs per face (ideal for mirrors). */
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

  /**
   * Add an oriented BoxGeometry mapped to one cell (col, row) of a cols x rows texture atlas
   * (used by the 6-painting Gothic Oil Atlas so all paintings share 1 draw call with 0 duplicates!).
   */
  addAtlasOrientedBox(
    key: StaticBucketKey,
    width: number,
    height: number,
    depth: number,
    cx: number,
    cy: number,
    cz: number,
    rotX: number,
    rotY: number,
    rotZ: number,
    col: number,
    row: number,
    cols = 3,
    rows = 2
  ): void {
    const geo = new THREE.BoxGeometry(width, height, depth);
    const uv = geo.attributes.uv;
    const u0 = col / cols + 0.004;
    const u1 = (col + 1) / cols - 0.004;
    // Canvas row 0 is at the top of the image -> V near 1.0 in Three.js CanvasTexture (flipY = true)
    const v1 = 1.0 - row / rows - 0.004;
    const v0 = 1.0 - (row + 1) / rows + 0.004;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      uv.setXY(i, lerp(u0, u1, u), lerp(v0, v1, v));
    }
    uv.needsUpdate = true;

    const mat = new THREE.Matrix4();
    mat.makeRotationFromEuler(new THREE.Euler(rotX, rotY, rotZ, 'XYZ'));
    mat.setPosition(cx, cy, cz);
    geo.applyMatrix4(mat);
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
      'stoneFloor',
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

export function tagObjectUserData(obj: THREE.Object3D, data: Record<string, unknown>): void {
  obj.traverse((child) => {
    Object.assign(child.userData, data);
  });
}

/**
 * Merges static child meshes sharing the same material inside a local sub-group
 * (doors, wardrobes, bed, drawers, chains, lamp fixtures) into 1 draw call per material.
 * Preserves exact visuals while cutting GPU draw calls by ~70%.
 */
export function mergeGroupChildrenByMaterial(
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
  const isStone = slope.fromFloor === 0;
  const treadMat: StaticBucketKey = isStone ? 'stoneBrick' : 'darkOak';
  const stepCount = 16;
  const dzTotal = slope.endCoord - slope.startCoord;
  const dyTotal = slope.endY - slope.startY;
  const stepLen = Math.abs(dzTotal) / stepCount;
  const stepRise = dyTotal / stepCount;
  const dirZ = Math.sign(dzTotal);

  const innerMinX = slope.minX + 0.14;
  const innerMaxX = slope.maxX - 0.14;
  const runLength = Math.hypot(Math.abs(dzTotal), dyTotal);
  const pitchAngle = Math.atan2(dyTotal, Math.abs(dzTotal)) * -dirZ;

  // Individual solid steps aligned along the slope
  for (let i = 0; i < stepCount; i++) {
    const z0 = slope.startCoord + dirZ * i * stepLen;
    const z1 = slope.startCoord + dirZ * (i + 1) * stepLen;
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    const topY = slope.startY + (i + 0.72) * stepRise;
    // B1 stone stairs use solid masonry risers down to B1 floor (no hollow dead-end cave underneath!)
    const botY = isStone ? slope.startY : Math.max(slope.startY, topY - 0.28);
    batcher.addBox(treadMat, innerMinX, innerMaxX, botY, topY, minZ, maxZ, 1.6);
    if (!isStone) {
      // Worn crimson stair runner strip along center of upper oak treads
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
  }

  // Solid sloped structural carriage slab underneath steps
  const midX = (slope.minX + slope.maxX) * 0.5;
  const midY = (slope.startY + slope.endY) * 0.5 - 0.16;
  const midZ = (slope.startCoord + slope.endCoord) * 0.5;
  batcher.addOrientedBox(
    treadMat,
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

  // Two angled side stringers + handrails + balusters
  const railMat: StaticBucketKey = isStone ? 'rustedIron' : 'darkOak';
  for (const sx of [slope.minX + 0.19, slope.maxX - 0.19]) {
    batcher.addOrientedBox(
      treadMat,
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
      railMat,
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
      batcher.addBox(railMat, sx - half, sx + half, py, py + 0.96, pz - half, pz + half, 1.2);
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
 * Add an ornate mitered Victorian dark-oak + gilt-brass framed oil painting flush against a wall,
 * mapping a unique painting slot (0..5) from the 3x2 Gothic Oil Atlas with optional eerie tilt.
 */
function addFramedPortrait(
  batcher: StaticGeometryBatcher,
  wallPlane: number,
  normalSign: 1 | -1,
  axis: 'x' | 'z',
  centerSpan: number,
  centerY: number,
  width: number,
  height: number,
  paintingIndex: number,
  tiltRad = 0
): void {
  const frameDepth = 0.055;
  const border = 0.082;
  const gilt = 0.022;
  const halfW = width * 0.5;
  const halfH = height * 0.5;
  const col = ((paintingIndex % 3) + 3) % 3;
  const row = Math.floor(((paintingIndex % 6) + 6) % 6 / 3);

  const cx = axis === 'x' ? wallPlane + normalSign * (frameDepth * 0.5) : centerSpan;
  const cz = axis === 'z' ? wallPlane + normalSign * (frameDepth * 0.5) : centerSpan;
  const rotX = axis === 'x' ? tiltRad : 0;
  const rotZ = axis === 'z' ? tiltRad : 0;

  // Helper to place a frame/gilt piece rotated cleanly around the painting center
  const addPiece = (
    bucket: StaticBucketKey,
    depthOff: number,
    depthThick: number,
    localSpan: number,
    localY: number,
    spanW: number,
    spanH: number,
    isAtlas = false
  ): void => {
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const rSpan = localSpan * cosT - localY * sinT;
    const rY = localSpan * sinT + localY * cosT;

    const px = axis === 'x' ? wallPlane + normalSign * depthOff : cx + rSpan;
    const py = centerY + rY;
    const pz = axis === 'z' ? wallPlane + normalSign * depthOff : cz + rSpan;

    const bw = axis === 'x' ? depthThick : spanW;
    const bd = axis === 'z' ? depthThick : spanW;

    if (isAtlas) {
      batcher.addAtlasOrientedBox(bucket, bw, spanH, bd, px, py, pz, rotX, 0, rotZ, col, row, 3, 2);
    } else {
      batcher.addOrientedBox(bucket, bw, spanH, bd, px, py, pz, rotX, 0, rotZ, 1.2);
    }
  };

  // Outer carved dark-oak frame rails
  addPiece('darkOak', frameDepth * 0.5, frameDepth, 0, halfH - border * 0.5, width, border);
  addPiece('darkOak', frameDepth * 0.5, frameDepth, 0, -halfH + border * 0.5, width, border);
  addPiece('darkOak', frameDepth * 0.5, frameDepth, -halfW + border * 0.5, 0, border, height - border * 2);
  addPiece('darkOak', frameDepth * 0.5, frameDepth, halfW - border * 0.5, 0, border, height - border * 2);

  // Inner tarnished brass gilt molding fillet
  const inW = halfW - border;
  const inH = halfH - border;
  addPiece('brass', frameDepth * 0.45, frameDepth * 0.65, 0, inH - gilt * 0.5, inW * 2, gilt);
  addPiece('brass', frameDepth * 0.45, frameDepth * 0.65, 0, -inH + gilt * 0.5, inW * 2, gilt);
  addPiece('brass', frameDepth * 0.45, frameDepth * 0.65, -inW + gilt * 0.5, 0, gilt, inH * 2 - gilt * 2);
  addPiece('brass', frameDepth * 0.45, frameDepth * 0.65, inW - gilt * 0.5, 0, gilt, inH * 2 - gilt * 2);

  // Recessed oil painting canvas sampling unique cell (col, row) of the 3x2 Gothic Oil Atlas
  addPiece('portrait', 0.015, 0.02, 0, 0, (inW - gilt) * 2, (inH - gilt) * 2, true);
}

export function buildStaticWorldGeometry(
  batcher: StaticGeometryBatcher,
  layout: ManorLayoutData
): void {
  // 1. Floor slabs & underside ceilings across all 4 floors (B1 / 1F / 2F / 3F)
  for (const slab of layout.floorSlabs) {
    if (slab.floor === 0) {
      batcher.addBox('stoneFloor', slab.minX, slab.maxX, -4.2, -4.0, slab.minZ, slab.maxZ, 2.4);
    } else if (slab.floor === 1) {
      batcher.addBox('woodFloor', slab.minX, slab.maxX, -0.1, 0.0, slab.minZ, slab.maxZ, 2.8);
      // B1 ceiling underside matching 1F stair cutouts
      batcher.addBox('stoneBrick', slab.minX, slab.maxX, -0.2, -0.1, slab.minZ, slab.maxZ, 3.2);
    } else if (slab.floor === 2) {
      if (slab.id === 'slab_2f_east') {
        // Carve real open 3F->1F escape chute shaft hole (x in [10.35, 11.75], z in [-9.75, -8.15])
        // out of BOTH the 2F floor and 1F ceiling so looking up from 1F reveals the hollow chute shaft!
        const addCutoutPair = (matTop: StaticBucketKey, yTop0: number, yTop1: number, tileTop: number): void => {
          batcher.addBox(matTop, 8.0, 10.35, yTop0, yTop1, -10.0, -5.0, tileTop);
          batcher.addBox(matTop, 11.75, 12.0, yTop0, yTop1, -10.0, -5.0, tileTop);
          batcher.addBox(matTop, 10.35, 11.75, yTop0, yTop1, -10.0, -9.75, tileTop);
          batcher.addBox(matTop, 10.35, 11.75, yTop0, yTop1, -8.15, -5.0, tileTop);
        };
        addCutoutPair('woodFloor', 3.9, 4.0, 2.8);
        batcher.addBox('bathroomFloor', 8.0, 12.0, 3.9, 4.0, -5.0, 2.0, 1.8);
        batcher.addBox('woodFloor', 8.0, 12.0, 3.9, 4.0, 2.0, 10.0, 2.8);

        addCutoutPair('plasterCeiling', 3.8, 3.9, 3.6);
        batcher.addBox('plasterCeiling', 8.0, 12.0, 3.8, 3.9, -5.0, 10.0, 3.6);
      } else {
        batcher.addBox('woodFloor', slab.minX, slab.maxX, 3.9, 4.0, slab.minZ, slab.maxZ, 2.8);
        batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 3.8, 3.9, slab.minZ, slab.maxZ, 3.6);
      }
    } else {
      if (slab.id === 'slab_3f_east') {
        // Carve matching chute shaft hole out of 3F floor and 2F ceiling (hollow continuous vertical shaft 3F->1F!)
        const addCutout3F = (mat: StaticBucketKey, y0: number, y1: number, tile: number): void => {
          batcher.addBox(mat, -5.0, 10.35, y0, y1, -10.0, 10.0, tile);
          batcher.addBox(mat, 11.75, 12.0, y0, y1, -10.0, 10.0, tile);
          batcher.addBox(mat, 10.35, 11.75, y0, y1, -10.0, -9.75, tile);
          batcher.addBox(mat, 10.35, 11.75, y0, y1, -8.15, 10.0, tile);
        };
        addCutout3F('atticFloor', 7.9, 8.0, 2.8);
        addCutout3F('plasterCeiling', 7.8, 7.9, 3.6);
      } else {
        batcher.addBox('atticFloor', slab.minX, slab.maxX, 7.9, 8.0, slab.minZ, slab.maxZ, 2.8);
        batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 7.8, 7.9, slab.minZ, slab.maxZ, 3.6);
      }
    }
  }

  // 3F full roof / attic ceiling (y = 11.6..11.8)
  batcher.addBox('plasterCeiling', -12.15, 12.15, 11.6, 11.8, -10.15, 10.15, 3.6);

  // B1 overhead rusted steam & drainage ceiling pipes + Wine Cellar timber vault ribs
  for (const bz of [-6.0, -2.0, 2.0, 6.4]) {
    batcher.addBox('rustedIron', -11.8, 11.8, -0.44, -0.26, bz - 0.08, bz + 0.08, 1.8);
  }
  for (const px of [-3.6, 3.6]) {
    batcher.addBox('rustedIron', px - 0.09, px + 0.09, -0.52, -0.22, -9.8, 9.8, 1.8);
  }
  // B1 Wine Cellar decorative stacked barrel racks along west wall (non-blocking visual depth)
  for (const bz of [-5.2, -3.8]) {
    batcher.addBox('darkOak', -3.82, -3.15, -4.0, -3.1, bz - 0.42, bz + 0.42, 1.2);
    batcher.addBox('rustedIron', -3.84, -3.13, -3.76, -3.7, bz - 0.44, bz + 0.44, 0.8);
    batcher.addBox('rustedIron', -3.84, -3.13, -3.32, -3.26, bz - 0.44, bz + 0.44, 0.8);
  }
  // B1 Old Dungeon decorative iron cell bar partition along west wall
  for (let bx = -11.4; bx <= -9.6; bx += 0.24) {
    batcher.addBox('rustedIron', bx - 0.025, bx + 0.025, -4.0, -0.25, -9.65, -9.55, 0.8);
  }
  // B1 Boiler Furnace glowing firebox trim & smokestack
  batcher.addBox('rustedIron', 10.9, 11.45, -1.35, -0.2, -5.2, -4.6, 1.2);
  batcher.addBox('brass', 10.34, 10.42, -2.55, -2.15, -5.2, -4.6, 0.6);

  // Hollow 4-sided 3F->1F Escape Chute vertical iron shaft (10.35..11.75, -9.75..-8.15)
  // Descends visibly through the open 1F ceiling down to y=2.68 right above the 1F linen bin!
  batcher.addBox('rustedIron', 10.35, 11.75, 2.68, 8.04, -9.75, -9.63, 1.8);
  batcher.addBox('rustedIron', 10.35, 11.75, 2.68, 8.04, -8.27, -8.15, 1.8);
  batcher.addBox('rustedIron', 10.35, 10.47, 2.68, 8.04, -9.63, -8.27, 1.8);
  batcher.addBox('rustedIron', 11.63, 11.75, 2.68, 8.04, -9.63, -8.27, 1.8);
  // 1F Ceiling bolted flange collar & flared outlet rim + swung-open iron drop flap
  batcher.addBox('rustedIron', 10.2, 11.86, 3.68, 3.84, -9.88, -9.7, 1.4);
  batcher.addBox('rustedIron', 10.2, 11.86, 3.68, 3.84, -8.2, -8.02, 1.4);
  batcher.addBox('rustedIron', 10.2, 10.38, 3.68, 3.84, -9.7, -8.2, 1.4);
  batcher.addBox('rustedIron', 11.7, 11.86, 3.68, 3.84, -9.7, -8.2, 1.4);
  batcher.addBox('brass', 10.3, 11.8, 2.64, 2.74, -8.22, -8.1, 0.8);
  batcher.addBox('brass', 10.3, 10.42, 2.64, 2.74, -9.75, -8.15, 0.8);
  batcher.addOrientedBox('rustedIron', 0.06, 0.72, 1.25, 10.16, 2.46, -8.95, 0, 0, 0.62, 1.4);
  batcher.addBox('brass', 10.31, 10.37, 5.4, 5.85, -9.2, -8.6, 0.8);

  // 1F East Chapel: 3F Chute landing hay/linen bin (x=10.8, z=-8.6) & Gothic altar details
  batcher.addBox('darkOak', 10.05, 11.65, 0.0, 0.56, -9.55, -9.42, 1.4);
  batcher.addBox('darkOak', 10.05, 10.18, 0.0, 0.56, -9.55, -7.85, 1.4);
  batcher.addBox('darkOak', 11.52, 11.65, 0.0, 0.56, -9.55, -7.85, 1.4);
  batcher.addBox('darkOak', 10.05, 11.65, 0.0, 0.56, -7.98, -7.85, 1.4);
  batcher.addBox('mattress', 10.18, 11.52, 0.05, 0.42, -9.42, -7.98, 1.6);

  // 1F Kitchen Brick Hearth Frame around widened Crawl Vent #2 (x = -4.0, z = 8.4, width 1.36m, h 1.36m)
  batcher.addBox('stoneBrick', -4.28, -3.72, 0.0, 1.56, 7.52, 7.72, 1.4);
  batcher.addBox('stoneBrick', -4.28, -3.72, 0.0, 1.56, 9.08, 9.28, 1.4);
  batcher.addBox('stoneBrick', -4.32, -3.68, 1.36, 1.64, 7.5, 9.3, 1.4);
  batcher.addBox('darkOak', -4.38, -3.62, 1.64, 1.76, 7.42, 9.38, 1.4);
  // Dark iron hearth sill plate + brass crawl indicator rivets so opening clearly reads as a pass-through
  batcher.addBox('rustedIron', -4.26, -3.74, 0.002, 0.025, 7.72, 9.08, 1.2);
  batcher.addBox('brass', -3.74, -3.68, 1.42, 1.48, 8.15, 8.65, 0.6);

  // B1 Crawl Duct #1 iron vent collars at BOTH mouths (x=-4.0 Dungeon & x=+4.0 Boiler, z=-8.6) + interior pipe rail
  for (const cx of [-4.0, 4.0]) {
    batcher.addBox('rustedIron', cx - 0.16, cx + 0.16, -4.0, -2.62, -9.4, -9.31, 1.2);
    batcher.addBox('rustedIron', cx - 0.16, cx + 0.16, -4.0, -2.62, -7.89, -7.8, 1.2);
    batcher.addBox('rustedIron', cx - 0.18, cx + 0.18, -2.66, -2.56, -9.42, -7.78, 1.2);
    batcher.addBox('brass', cx - 0.19, cx + 0.19, -2.63, -2.58, -8.85, -8.35, 0.6);
  }
  batcher.addBox('rustedIron', -3.9, 3.9, -2.74, -2.66, -9.68, -9.58, 1.6);
  // 2F Crawl Vent #3 iron trim collars (x=8.0 Secret Room & z=2.0 Bathroom)
  batcher.addBox('rustedIron', 7.84, 8.16, 4.0, 5.38, 2.55, 2.62, 1.2);
  batcher.addBox('rustedIron', 7.84, 8.16, 4.0, 5.38, 3.88, 3.95, 1.2);
  batcher.addBox('rustedIron', 7.82, 8.18, 5.34, 5.44, 2.54, 3.96, 1.2);
  batcher.addBox('rustedIron', 7.98, 9.32, 5.34, 5.44, 1.84, 2.16, 1.2);

  // Exposed dark oak ceiling timber beams across 1F Grand Hall, 2F Gallery, and 3F Attic
  for (const bz of [-7.4, -4.0, -0.6, 2.8, 6.2]) {
    batcher.addBox('darkOak', -3.88, 4.88, 3.62, 3.8, bz - 0.11, bz + 0.11, 2.2);
    batcher.addBox('darkOak', -3.88, 4.88, 7.62, 7.8, bz - 0.11, bz + 0.11, 2.2);
  }
  batcher.addBox('darkOak', -3.88, -3.7, 3.62, 3.8, -9.85, 9.85, 2.4);
  batcher.addBox('darkOak', 4.7, 4.88, 3.62, 3.8, -9.85, 9.85, 2.4);
  for (const pz of [-4.0, -0.6, 2.8]) {
    batcher.addBox('darkOak', -3.88, -3.78, 0.0, 3.8, pz - 0.11, pz + 0.11, 1.8);
    if (pz !== -0.6) {
      batcher.addBox('darkOak', 4.78, 4.88, 0.0, 3.8, pz - 0.11, pz + 0.11, 1.8);
    }
  }
  for (const bz of [3.5, 7.0]) {
    batcher.addBox('darkOak', -11.85, -4.12, 7.64, 7.8, bz - 0.1, bz + 0.1, 2.2);
    batcher.addBox('darkOak', 4.12, 11.85, 7.64, 7.8, bz - 0.1, bz + 0.1, 2.2);
  }
  for (let rx = -9.5; rx <= 9.5; rx += 3.8) {
    batcher.addBox('darkOak', rx - 0.11, rx + 0.11, 11.32, 11.6, -9.85, 9.85, 2.4);
  }

  // 2. All outer & interior walls + batched 3D Victorian moldings
  for (const w of layout.wallMeshes) {
    const tile =
      w.material === 'bathroomWall' || w.material === 'kitchenWall'
        ? 1.8
        : w.material === 'bookshelf'
          ? 2.2
          : 2.6;
    batcher.addBox(w.material, w.minX, w.maxX, w.minY, w.maxY, w.minZ, w.maxZ, tile);
    addWallArchitecturalTrim(batcher, w);
  }

  // 3. Doorway casings / jamb trim for all interior doors + open archways
  for (const d of layout.doors) {
    const half = d.width * 0.5 + 0.04;
    const y0 = d.hingePos.y;
    const y1 = y0 + d.height + 0.04;
    const jambMat: StaticBucketKey = d.floor === 0 ? 'rustedIron' : 'darkOak';
    if (d.axis === 'x') {
      batcher.addBox(jambMat, d.centerPos.x - half - 0.07, d.centerPos.x - half, y0, y1, d.centerPos.z - 0.165, d.centerPos.z + 0.165, 1.6);
      batcher.addBox(jambMat, d.centerPos.x + half, d.centerPos.x + half + 0.07, y0, y1, d.centerPos.z - 0.165, d.centerPos.z + 0.165, 1.6);
      batcher.addBox(jambMat, d.centerPos.x - half - 0.1, d.centerPos.x + half + 0.1, y1 - 0.07, y1 + 0.06, d.centerPos.z - 0.18, d.centerPos.z + 0.18, 1.6);
    } else {
      batcher.addBox(jambMat, d.centerPos.x - 0.165, d.centerPos.x + 0.165, y0, y1, d.centerPos.z - half - 0.07, d.centerPos.z - half, 1.6);
      batcher.addBox(jambMat, d.centerPos.x - 0.165, d.centerPos.x + 0.165, y0, y1, d.centerPos.z + half, d.centerPos.z + half + 0.07, 1.6);
      batcher.addBox(jambMat, d.centerPos.x - 0.18, d.centerPos.x + 0.18, y1 - 0.07, y1 + 0.06, d.centerPos.z - half - 0.1, d.centerPos.z + half + 0.1, 1.6);
    }
  }
  // 3F open archway trim at x=+3.0, z=+5.5
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 4.22, 4.3, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 6.7, 6.78, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 10.68, 10.78, 4.22, 6.78, 1.6);

  // 4. All 4 staircases (B1->1F main, B1->1F secret, 1F->2F, 2F->3F)
  for (const slope of layout.slopes) {
    addStaircaseVisuals(batcher, slope);
  }

  // 5. Stairwell opening waist-high railings (1F, 2F & 3F)
  for (const r of layout.railingMeshes) {
    addBalustradeVisuals(batcher, r.minX, r.maxX, r.minY, r.maxY, r.minZ, r.maxZ);
  }

  // 6. Static furniture & prop boxes (with refined tabletop lip overhang & base molding so props never look like raw cubes!)
  for (const p of layout.propBoxes) {
    const h = p.maxY - p.minY;
    const isTableLike = h >= 0.75 && h <= 1.05 && p.material !== 'porcelain';
    if (isTableLike) {
      // Sculpted overhanging top slab + slightly recessed cabinet body
      batcher.addBox(p.material, p.minX - 0.03, p.maxX + 0.03, p.maxY - 0.07, p.maxY, p.minZ - 0.03, p.maxZ + 0.03, 1.6);
      batcher.addBox(p.material, p.minX + 0.04, p.maxX - 0.04, p.minY, p.maxY - 0.07, p.minZ + 0.04, p.maxZ - 0.04, 1.8);
      batcher.addBox('brass', (p.minX + p.maxX) * 0.5 - 0.09, (p.minX + p.maxX) * 0.5 + 0.09, p.maxY - 0.24, p.maxY - 0.2, p.minZ + 0.02, p.minZ + 0.05, 0.5);
    } else {
      batcher.addBox(p.material, p.minX, p.maxX, p.minY, p.maxY, p.minZ, p.maxZ, 1.8);
    }
  }

  // 7. Drawer cabinet bodies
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

  // 8. Atmospheric carpets & 6 COMPLETELY UNIQUE Gothic Oil Paintings (zero duplicates, 1 Draw Call!)
  batcher.addBox('carpet', -1.25, 1.25, 0.002, 0.012, -5.8, 9.2, 2.2);
  batcher.addBox('carpet', -1.0, 1.0, 4.002, 4.012, -6.2, 7.2, 2.2);

  // Painting 0: 1F Grand Hall West — Gaunt Manor Master Portrait
  addFramedPortrait(batcher, -3.88, 1, 'x', 1.1, 2.02, 1.28, 1.56, 0, 0);
  // Painting 1: 1F North Hall West of Clock — Veiled Lady with Scratched Eyes (slightly crooked!)
  addFramedPortrait(batcher, -9.85, 1, 'z', -2.2, 2.05, 1.18, 1.48, 1, 0.048);
  // Painting 2: 1F North Hall East of Clock — Stormy Hollow Manor Under Moon (landscape frame!)
  addFramedPortrait(batcher, -9.85, 1, 'z', 2.25, 2.05, 1.56, 1.14, 2, -0.02);
  // Painting 3: 1F East Chapel East Wall — Vanitas Skull, Candle & Antique Key
  addFramedPortrait(batcher, 11.85, -1, 'x', -5.4, 2.04, 1.24, 1.42, 3, 0.015);
  // Painting 4: 2F Central Gallery West Wall — Charred & Slashed Ruined Canvas (crooked!)
  addFramedPortrait(batcher, -3.88, 1, 'x', 2.9, 6.02, 1.18, 1.44, 4, -0.062);
  // Painting 5: 2F North Hall Solid Brick Wall (right beside 1F->2F landing, flush on outer_north_f2!) — Architect's Blueprint Clue
  addFramedPortrait(batcher, -9.85, 1, 'z', 1.6, 6.05, 1.46, 1.18, 5, 0);

  // Decorative crown pediment & tarnished brass clock dial on 1F Grandfather Clock (pendulum is animated dynamically!)
  batcher.addBox('darkOak', -0.46, 0.46, 2.55, 2.68, -9.82, -9.16, 1.4);
  batcher.addBox('brass', -0.24, 0.24, 1.92, 2.38, -9.23, -9.19, 0.6);
  batcher.addBox('porcelain', -0.19, 0.19, 1.97, 2.33, -9.2, -9.18, 0.6);
  batcher.addBox('rustedIron', -0.02, 0.02, 2.14, 2.28, -9.185, -9.17, 0.4);
  batcher.addBox('rustedIron', 0.0, 0.12, 2.13, 2.165, -9.185, -9.17, 0.4);

  // 2F Bathroom ornate framed cracked antique mirror & sink faucet hardware above vanity
  batcher.addBox('darkOak', 11.79, 11.85, 5.12, 6.28, -2.18, -0.82, 1.2);
  batcher.addBox('brass', 11.78, 11.8, 5.18, 6.22, -2.12, -0.88, 0.8);
  batcher.addUnitUVBox('mirrorGlass', 11.77, 11.79, 5.22, 6.18, -2.08, -0.92);
  batcher.addBox('rustedIron', 11.2, 11.68, 4.92, 4.95, -1.85, -1.15, 0.8);
  batcher.addBox('brass', 11.64, 11.74, 4.92, 5.12, -1.54, -1.46, 0.6);
  batcher.addBox('brass', 11.54, 11.7, 5.08, 5.12, -1.53, -1.47, 0.6);
}

