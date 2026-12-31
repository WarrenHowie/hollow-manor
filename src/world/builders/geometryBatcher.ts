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
  | 'courtyardGround'
  | 'brokenGlass'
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
  private readonly buckets = new Map<
    string,
    { matKey: StaticBucketKey; geos: THREE.BufferGeometry[] }
  >();

  private static zoneFor(_cx: number, cy: number, _cz: number): string {
    if (cy < -0.15) return 'b1';
    if (cy < 3.85) return '1f';
    if (cy < 7.85) return '2f';
    return '3f';
  }

  private pushGeo(key: StaticBucketKey, geo: THREE.BufferGeometry, cx: number, cy: number, cz: number): void {
    const zone = StaticGeometryBatcher.zoneFor(cx, cy, cz);
    const bucketId = `${key}::${zone}`;
    let entry = this.buckets.get(bucketId);
    if (!entry) {
      entry = { matKey: key, geos: [] };
      this.buckets.set(bucketId, entry);
    }
    entry.geos.push(geo);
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

    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const geo = createWorldUVBox(w, h, d, tileSize, fitVertical);
    geo.translate(cx, cy, cz);
    this.pushGeo(key, geo, cx, cy, cz);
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
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate(cx, cy, cz);
    this.pushGeo(key, geo, cx, cy, cz);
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
    this.pushGeo(key, geo, cx, cy, cz);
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
    this.pushGeo(key, geo, cx, cy, cz);
  }

  buildMeshes(materials: ManorMaterialSet): THREE.Group {
    const group = new THREE.Group();
    group.name = 'manor_static_geometry';

    for (const [bucketId, { matKey, geos }] of this.buckets.entries()) {
      if (geos.length === 0) continue;
      const merged = mergeGeometries(geos, false);
      for (const g of geos) {
        g.dispose();
      }
      if (!merged) continue;
      merged.computeBoundingSphere();

      const mesh = new THREE.Mesh(merged, materials[matKey]);
      mesh.name = `static_${bucketId.replace('::', '_')}`;
      mesh.receiveShadow = false;
      mesh.castShadow = false;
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

/**
 * Recursively merges all descendant static meshes inside a self-contained prop/item
 * hierarchy by material into 1 draw call per material (0 shadows).
 */
export function mergeSubtreeByMaterial(group: THREE.Group): void {
  group.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const meshes: THREE.Mesh[] = [];

  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh && !Array.isArray(obj.material)) {
      meshes.push(obj);
    }
  });
  if (meshes.length <= 1) return;

  for (const child of meshes) {
    const mat = child.material as THREE.Material;
    const rawGeo = child.geometry;
    const normalized = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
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
    const list = buckets.get(mat);
    if (list) list.push(normalized);
    else buckets.set(mat, [normalized]);
  }

  for (const child of meshes) {
    child.parent?.remove(child);
    child.geometry.dispose();
  }
  while (group.children.length > 0) {
    group.remove(group.children[0]);
  }

  for (const [mat, geos] of buckets.entries()) {
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mergedMesh = new THREE.Mesh(merged, mat);
    mergedMesh.castShadow = false;
    mergedMesh.receiveShadow = false;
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
    const addPosX = w.maxX < 17.75;
    const addNegX = w.minX > -17.75;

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
    const addPosZ = w.maxZ < 13.75;
    const addNegZ = w.minZ > -9.75;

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
  // 1. Floor slabs & underside ceilings across all 4 floors + Enclosed Backyard
  //    (Stairwells, 3F Chasm, and both Chute shafts are already pre-cut in layout.floorSlabs!)
  for (const slab of layout.floorSlabs) {
    if (slab.floor === 0) {
      batcher.addBox('stoneFloor', slab.minX, slab.maxX, -4.2, -4.0, slab.minZ, slab.maxZ, 2.4);
    } else if (slab.floor === 1) {
      const isBackyard = slab.maxZ <= -10.0 + 0.01;
      if (isBackyard) {
        batcher.addBox('courtyardGround', slab.minX, slab.maxX, -0.16, 0.0, slab.minZ, slab.maxZ, 2.6);
        // Underside ceiling over the B1 Shed Underground Stair Tunnel
        if (slab.minX >= 11.0 && slab.maxX <= 16.0) {
          batcher.addBox('stoneBrick', slab.minX, slab.maxX, -0.24, -0.16, slab.minZ, slab.maxZ, 2.8);
        }
      } else {
        batcher.addBox('woodFloor', slab.minX, slab.maxX, -0.1, 0.0, slab.minZ, slab.maxZ, 2.8);
        batcher.addBox('stoneBrick', slab.minX, slab.maxX, -0.2, -0.1, slab.minZ, slab.maxZ, 3.2);
      }
    } else if (slab.floor === 2) {
      if (slab.id.startsWith('slab_2f_bath_')) {
        // 2F East Wing Bathroom/Trophy cold tiles (already pre-cut around NE chute in floorSlabs!)
        batcher.addBox('bathroomFloor', slab.minX, slab.maxX, 3.9, 4.0, slab.minZ, slab.maxZ, 1.8);
        batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 3.8, 3.9, slab.minZ, slab.maxZ, 3.6);
      } else {
        batcher.addBox('woodFloor', slab.minX, slab.maxX, 3.9, 4.0, slab.minZ, slab.maxZ, 2.8);
        batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 3.8, 3.9, slab.minZ, slab.maxZ, 3.6);
      }
    } else {
      // 3F floor + 2F ceiling (already pre-cut around NE chute in floorSlabs!)
      batcher.addBox('atticFloor', slab.minX, slab.maxX, 7.9, 8.0, slab.minZ, slab.maxZ, 2.8);
      batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 7.8, 7.9, slab.minZ, slab.maxZ, 3.6);
    }
  }

  // 3F Full Roof / Attic Ceiling split by zone so frustum culling stays tight per wing
  batcher.addBox('plasterCeiling', -18.2, -3.0, 11.6, 11.8, -10.2, 14.2, 3.8);
  batcher.addBox('plasterCeiling', -3.0, 5.0, 11.6, 11.8, -10.2, 14.2, 3.8);
  batcher.addBox('plasterCeiling', 5.0, 18.2, 11.6, 11.8, -10.2, 14.2, 3.8);

  // Backyard Greenhouse translucent iron glass roof skeleton + Tool Shed sloped roof
  batcher.addBox('darkOak', 10.0, 18.1, 3.55, 3.72, -18.1, -10.0, 2.4);
  for (let gx = -17.6; gx <= -11.2; gx += 1.6) {
    batcher.addBox('rustedIron', gx - 0.04, gx + 0.04, 3.52, 3.62, -17.9, -10.1, 1.4);
  }
  for (let gz = -17.6; gz <= -10.4; gz += 1.8) {
    batcher.addBox('rustedIron', -17.9, -11.1, 3.54, 3.64, gz - 0.04, gz + 0.04, 1.4);
  }
  // Backyard Perimeter Wall Stone Coping Caps
  batcher.addBox('stoneBrick', -18.2, 0.0, 4.18, 4.32, -18.2, -17.8, 2.0);
  batcher.addBox('stoneBrick', 0.0, 18.2, 4.18, 4.32, -18.2, -17.8, 2.0);
  batcher.addBox('stoneBrick', -18.2, -17.8, 4.18, 4.32, -18.2, -10.0, 2.0);
  batcher.addBox('stoneBrick', 17.8, 18.2, 4.18, 4.32, -18.2, -10.0, 2.0);

  // B1 overhead rusted steam & drainage ceiling pipes (split West/East for tight culling bounds)
  for (const bz of [-6.0, -1.5, 3.2, 9.0]) {
    batcher.addBox('rustedIron', -17.8, 0.0, -0.44, -0.26, bz - 0.08, bz + 0.08, 2.0);
    batcher.addBox('rustedIron', 0.0, 17.8, -0.44, -0.26, bz - 0.08, bz + 0.08, 2.0);
  }
  for (const px of [-7.6, 3.6, 12.2]) {
    batcher.addBox('rustedIron', px - 0.09, px + 0.09, -0.52, -0.22, -9.8, 13.8, 2.0);
  }
  // B1 Old Dungeon decorative iron cell bar partition along west wall
  for (let bx = -17.4; bx <= -15.2; bx += 0.24) {
    batcher.addBox('rustedIron', bx - 0.025, bx + 0.025, -4.0, -0.25, -9.65, -9.55, 0.8);
  }

  // Hollow 4-sided 3F->1F Escape Chute vertical iron shaft (x 15.8..17.4, z -9.4..-7.8)
  batcher.addBox('rustedIron', 15.8, 17.4, 2.68, 8.04, -9.4, -9.28, 1.8);
  batcher.addBox('rustedIron', 15.8, 17.4, 2.68, 8.04, -7.92, -7.8, 1.8);
  batcher.addBox('rustedIron', 15.8, 15.92, 2.68, 8.04, -9.28, -7.92, 1.8);
  batcher.addBox('rustedIron', 17.28, 17.4, 2.68, 8.04, -9.28, -7.92, 1.8);
  batcher.addBox('brass', 15.75, 17.45, 2.64, 2.74, -7.9, -7.76, 0.8);
  // 1F East Chapel Chute Landing Linen Bin + forward landing mat extending under landingPos (z=-6.8)
  batcher.addBox('darkOak', 15.7, 17.4, 0.0, 0.52, -9.4, -9.28, 1.4);
  batcher.addBox('darkOak', 15.7, 15.82, 0.0, 0.52, -9.4, -7.8, 1.4);
  batcher.addBox('darkOak', 17.28, 17.4, 0.0, 0.52, -9.4, -7.8, 1.4);
  batcher.addBox('mattress', 15.82, 17.28, 0.05, 0.38, -9.28, -7.92, 1.6);
  batcher.addBox('mattress', 15.82, 17.28, 0.01, 0.05, -7.92, -6.45, 1.6);

  // Hollow 4-sided 2F->B1 Laundry Chute vertical iron shaft (x -17.4..-15.8, z 11.8..13.4)
  batcher.addBox('rustedIron', -17.4, -15.8, -1.32, 4.04, 11.8, 11.92, 1.8);
  batcher.addBox('rustedIron', -17.4, -15.8, -1.32, 4.04, 13.28, 13.4, 1.8);
  batcher.addBox('rustedIron', -17.4, -17.28, -1.32, 4.04, 11.92, 13.28, 1.8);
  batcher.addBox('rustedIron', -15.92, -15.8, -1.32, 4.04, 11.92, 13.28, 1.8);
  // B1 Laundry Landing Soft Bin + forward landing mat extending under landingPos (z=10.8)
  batcher.addBox('darkOak', -17.4, -15.7, -4.0, -3.48, 13.28, 13.4, 1.4);
  batcher.addBox('darkOak', -17.4, -17.28, -4.0, -3.48, 11.8, 13.4, 1.4);
  batcher.addBox('darkOak', -15.82, -15.7, -4.0, -3.48, 11.8, 13.4, 1.4);
  batcher.addBox('mattress', -17.28, -15.82, -3.95, -3.62, 11.92, 13.28, 1.6);
  batcher.addBox('mattress', -17.28, -15.82, -3.99, -3.95, 10.45, 11.92, 1.6);

  // Iron & brass collar trims around ALL 8 Crawl Tunnel mouths so players immediately recognize them!
  for (const ct of layout.crawlTunnels) {
    const floorY = ct.entryPos.y;
    const alongX = Math.abs(ct.exitPos.x - ct.entryPos.x) > Math.abs(ct.exitPos.z - ct.entryPos.z);
    const tx = ct.testPos.x;
    const tz = ct.testPos.z;
    if (alongX) {
      batcher.addBox('rustedIron', tx - 0.16, tx + 0.16, floorY, floorY + 1.38, tz - 0.76, tz - 0.67, 1.2);
      batcher.addBox('rustedIron', tx - 0.16, tx + 0.16, floorY, floorY + 1.38, tz + 0.67, tz + 0.76, 1.2);
      batcher.addBox('rustedIron', tx - 0.18, tx + 0.18, floorY + 1.34, floorY + 1.44, tz - 0.78, tz + 0.78, 1.2);
      batcher.addBox('brass', tx - 0.19, tx + 0.19, floorY + 1.37, floorY + 1.42, tz - 0.28, tz + 0.28, 0.6);
    } else {
      batcher.addBox('rustedIron', tx - 0.76, tx - 0.67, floorY, floorY + 1.38, tz - 0.16, tz + 0.16, 1.2);
      batcher.addBox('rustedIron', tx + 0.67, tx + 0.76, floorY, floorY + 1.38, tz - 0.16, tz + 0.16, 1.2);
      batcher.addBox('rustedIron', tx - 0.78, tx + 0.78, floorY + 1.34, floorY + 1.44, tz - 0.18, tz + 0.18, 1.2);
      batcher.addBox('brass', tx - 0.28, tx + 0.28, floorY + 1.37, floorY + 1.42, tz - 0.19, tz + 0.19, 0.6);
    }
  }

  // Shimmering Broken Glass Hazard Patches on the floor (3 hazard zones)
  for (const gz of layout.glassHazards) {
    const floorY = (gz.floor - 1) * 4.0;
    batcher.addBox('brokenGlass', gz.minX, gz.maxX, floorY + 0.004, floorY + 0.016, gz.minZ, gz.maxZ, 1.4);
  }

  // Exposed dark oak ceiling timber beams across 1F Grand Hall, 2F Gallery & 3F Attic
  for (const bz of [-6.0, -1.5, 3.0, 7.5, 11.2]) {
    batcher.addBox('darkOak', -9.85, 9.85, 3.62, 3.8, bz - 0.11, bz + 0.11, 2.4);
    batcher.addBox('darkOak', -9.85, 9.85, 7.62, 7.8, bz - 0.11, bz + 0.11, 2.4);
  }
  for (let rx = -15.5; rx <= 15.5; rx += 4.4) {
    batcher.addBox('darkOak', rx - 0.11, rx + 0.11, 11.32, 11.6, -9.85, 13.85, 2.6);
  }

  // 2. All outer & interior walls + batched 3D Victorian moldings
  for (const w of layout.wallMeshes) {
    const tile =
      w.material === 'bathroomWall' || w.material === 'kitchenWall'
        ? 1.8
        : w.material === 'bookshelf'
          ? 2.2
          : 2.6;
    // Slightly inset wall tops that end flush at an upper floor slab plane (0.0 / 4.0 / 8.0)
    // so lower-floor walls NEVER Z-fight with the wooden/tile floor above!
    const touchesUpperFloor =
      Math.abs(w.maxY - 0.0) < 0.02 ||
      Math.abs(w.maxY - 4.0) < 0.02 ||
      Math.abs(w.maxY - 8.0) < 0.02;
    const visMaxY = touchesUpperFloor ? w.maxY - 0.018 : w.maxY;
    batcher.addBox(w.material, w.minX, w.maxX, w.minY, visMaxY, w.minZ, w.maxZ, tile);
    addWallArchitecturalTrim(batcher, w);
  }

  // 3. Doorway casings / jamb trim for all interior doors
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

  // 4. All 7 staircases
  for (const slope of layout.slopes) {
    addStaircaseVisuals(batcher, slope);
  }

  // 5. Stairwell & 3F Chasm waist-high railings
  for (const r of layout.railingMeshes) {
    addBalustradeVisuals(batcher, r.minX, r.maxX, r.minY, r.maxY, r.minZ, r.maxZ);
  }

  // 6. Static furniture & prop boxes (sculpted overhanging tops + base trim)
  for (const p of layout.propBoxes) {
    const h = p.maxY - p.minY;
    const touchesUpperFloor =
      Math.abs(p.maxY - 0.0) < 0.02 ||
      Math.abs(p.maxY - 4.0) < 0.02 ||
      Math.abs(p.maxY - 8.0) < 0.02;
    const pMaxY = touchesUpperFloor ? p.maxY - 0.018 : p.maxY;
    const isTableLike = h >= 0.75 && h <= 1.05 && p.material !== 'porcelain' && p.id !== 'prop_1f_garage_car_trunk';
    if (isTableLike) {
      batcher.addBox(p.material, p.minX - 0.03, p.maxX + 0.03, pMaxY - 0.07, pMaxY, p.minZ - 0.03, p.maxZ + 0.03, 1.6);
      batcher.addBox(p.material, p.minX + 0.04, p.maxX - 0.04, p.minY, pMaxY - 0.07, p.minZ + 0.04, p.maxZ - 0.04, 1.8);
      batcher.addBox('brass', (p.minX + p.maxX) * 0.5 - 0.09, (p.minX + p.maxX) * 0.5 + 0.09, pMaxY - 0.24, pMaxY - 0.2, p.minZ + 0.02, p.minZ + 0.05, 0.5);
    } else {
      batcher.addBox(p.material, p.minX, p.maxX, p.minY, pMaxY, p.minZ, p.maxZ, 1.8);
    }
  }
  // Vintage Dusty Car wheels & chrome bumper trim in 1F Old Garage
  for (const [wx, wz] of [
    [11.2, 9.8],
    [13.2, 9.8],
    [11.2, 12.2],
    [13.2, 12.2],
  ]) {
    batcher.addBox('darkOak', wx - 0.14, wx + 0.14, 0.0, 0.42, wz - 0.26, wz + 0.26, 0.8);
  }
  batcher.addBox('brass', 11.15, 13.25, 0.28, 0.4, 9.12, 9.22, 0.8);
  batcher.addBox('brass', 11.15, 13.25, 0.28, 0.4, 12.88, 12.98, 0.8);

  // 7. Drawer cabinet bodies
  for (const dr of layout.drawers) {
    const b = dr.cabinetBox;
    const slotMinY = dr.closedPos.y - dr.drawerSize.height * 0.52;
    const slotMaxY = dr.closedPos.y + dr.drawerSize.height * 0.52;
    const openSouth = dr.openOffset.z > 0;

    batcher.addBox('darkOak', b.minX, b.maxX, b.minY, slotMinY, b.minZ, b.maxZ, 1.6);
    batcher.addBox('darkOak', b.minX - 0.03, b.maxX + 0.03, slotMaxY, b.maxY, b.minZ - 0.03, b.maxZ + 0.03, 1.6);
    const backMinZ = openSouth ? b.minZ : b.maxZ - 0.08;
    const backMaxZ = openSouth ? b.minZ + 0.08 : b.maxZ;
    batcher.addBox('darkOak', b.minX, b.maxX, slotMinY, slotMaxY, backMinZ, backMaxZ, 1.6);
    const leftCheekMax = dr.closedPos.x - dr.drawerSize.width * 0.52;
    const rightCheekMin = dr.closedPos.x + dr.drawerSize.width * 0.52;
    batcher.addBox('darkOak', b.minX, leftCheekMax, slotMinY, slotMaxY, b.minZ, b.maxZ, 1.6);
    batcher.addBox('darkOak', rightCheekMin, b.maxX, slotMinY, slotMaxY, b.minZ, b.maxZ, 1.6);
  }

  // 8. Atmospheric carpets & 6 COMPLETELY UNIQUE Gothic Oil Paintings (flush on solid Stage 4 walls!)
  batcher.addBox('carpet', -1.5, 1.5, 0.002, 0.012, -8.5, 13.0, 2.2);
  batcher.addBox('carpet', -1.2, 1.2, 4.002, 4.012, -8.5, 10.5, 2.2);

  // Painting 0: 1F Grand Hall West Wall — Gaunt Manor Master Portrait
  addFramedPortrait(batcher, -9.86, 1, 'x', 2.4, 2.02, 1.32, 1.58, 0, 0);
  // Painting 1: 1F North Hall West of Backyard Door — Veiled Lady (crooked)
  addFramedPortrait(batcher, -9.86, 1, 'z', -5.4, 2.05, 1.2, 1.5, 1, 0.045);
  // Painting 2: 1F North Hall East of Backyard Door — Stormy Hollow Manor
  addFramedPortrait(batcher, -9.86, 1, 'z', 4.4, 2.05, 1.58, 1.16, 2, -0.02);
  // Painting 3: 1F East Chapel East Wall — Vanitas Skull & Key
  addFramedPortrait(batcher, 17.86, -1, 'x', -5.0, 2.04, 1.26, 1.44, 3, 0.015);
  // Painting 4: 2F Central Gallery South Wall (solid Servant Cavity wall z=11.08!) — Slashed Canvas
  addFramedPortrait(batcher, 11.06, -1, 'z', -3.2, 6.02, 1.22, 1.46, 4, -0.058);
  // Painting 5: 2F North Hall Solid Wall — Architect's Blueprint Clue
  addFramedPortrait(batcher, -9.86, 1, 'z', 2.2, 6.05, 1.52, 1.2, 5, 0);

  // 1F Grandfather Clock dial at (-3.05, z = -9.2)
  batcher.addBox('darkOak', -3.51, -2.59, 2.55, 2.68, -9.82, -9.16, 1.4);
  batcher.addBox('brass', -3.29, -2.81, 1.92, 2.38, -9.23, -9.19, 0.6);
  batcher.addBox('porcelain', -3.24, -2.86, 1.97, 2.33, -9.2, -9.18, 0.6);

  // 2F Bathroom ornate framed cracked antique mirror above east vanity (x=17.8, z=-1.4, clear of NE chute!)
  batcher.addBox('darkOak', 17.79, 17.85, 5.12, 6.28, -2.1, -0.7, 1.2);
  batcher.addBox('brass', 17.78, 17.8, 5.18, 6.22, -2.04, -0.76, 0.8);
  batcher.addUnitUVBox('mirrorGlass', 17.77, 17.79, 5.22, 6.18, -2.0, -0.8);
}

