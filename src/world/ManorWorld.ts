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
  HideSpot,
  ItemSpawnSpot,
  SealedCrateRig,
  SlopeZone,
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
  | 'atticWall'
  | 'bathroomWall'
  | 'plasterCeiling'
  | 'darkOak'
  | 'rustedIron'
  | 'crateWood'
  | 'brass'
  | 'carpet'
  | 'mattress'
  | 'porcelain';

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
  tileSize = 2.4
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
      uv.setXY(i, (u * depth) / tileSize, (v * height) / tileSize);
    } else if (ny > 0.5) {
      uv.setXY(i, (u * width) / tileSize, (v * depth) / tileSize);
    } else {
      uv.setXY(i, (u * width) / tileSize, (v * height) / tileSize);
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
    tileSize = 2.4
  ): void {
    const w = maxX - minX;
    const h = maxY - minY;
    const d = maxZ - minZ;
    if (w <= 0.001 || h <= 0.001 || d <= 0.001) return;

    const geo = createWorldUVBox(w, h, d, tileSize);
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

  // Individual solid wooden steps aligned along the slope
  for (let i = 0; i < stepCount; i++) {
    const z0 = slope.startCoord + dirZ * i * stepLen;
    const z1 = slope.startCoord + dirZ * (i + 1) * stepLen;
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    const topY = slope.startY + (i + 0.72) * stepRise;
    const botY = Math.max(slope.startY, topY - 0.28);
    batcher.addBox('darkOak', innerMinX, innerMaxX, botY, topY, minZ, maxZ, 1.6);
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

  // Two angled side stringers + angled handrails + vertical balusters
  for (const sx of [slope.minX + 0.19, slope.maxX - 0.19]) {
    // Side stringer beam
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

    // Sloped handrail bar (+0.96m above steps)
    batcher.addOrientedBox(
      'darkOak',
      0.08,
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

    // Vertical handrail posts
    for (let p = 0; p <= 8; p++) {
      const t = p / 8;
      const pz = lerp(slope.startCoord, slope.endCoord, t);
      const py = lerp(slope.startY, slope.endY, t);
      batcher.addBox('darkOak', sx - 0.035, sx + 0.035, py, py + 0.96, pz - 0.035, pz + 0.035, 1.2);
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
    } else {
      const pz = lerp(minZ + 0.07, maxZ - 0.07, t);
      batcher.addBox('darkOak', cx - half, cx + half, minY + 0.1, maxY - 0.09, pz - half, pz + half, 1.2);
    }
  }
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
      batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 3.8, 3.9, slab.minZ, slab.maxZ, 3.2);
    } else {
      batcher.addBox('atticFloor', slab.minX, slab.maxX, 7.9, 8.0, slab.minZ, slab.maxZ, 2.8);
      // 2F ceiling underside matching 3F floor cutouts
      batcher.addBox('plasterCeiling', slab.minX, slab.maxX, 7.8, 7.9, slab.minZ, slab.maxZ, 3.2);
    }
  }

  // 3F full roof / attic ceiling (y = 11.6..11.8)
  batcher.addBox('plasterCeiling', -12.15, 12.15, 11.6, 11.8, -10.15, 10.15, 3.2);

  // Exposed dark oak attic roof rafters on 3F for rich silhouette
  for (let rx = -9.5; rx <= 9.5; rx += 3.8) {
    batcher.addBox('darkOak', rx - 0.1, rx + 0.1, 11.34, 11.6, -9.85, 9.85, 2.4);
  }

  // 2. All outer & interior walls
  for (const w of layout.wallMeshes) {
    const tile = w.material === 'bathroomWall' ? 1.8 : 2.6;
    batcher.addBox(w.material, w.minX, w.maxX, w.minY, w.maxY, w.minZ, w.maxZ, tile);
  }

  // 3. Doorway casings / jamb trim for all 10 interior doors + 3F open archway
  for (const d of layout.doors) {
    const half = d.width * 0.5 + 0.04;
    const y0 = d.hingePos.y;
    const y1 = y0 + d.height + 0.04;
    if (d.axis === 'x') {
      batcher.addBox('darkOak', d.centerPos.x - half - 0.06, d.centerPos.x - half, y0, y1, d.centerPos.z - 0.16, d.centerPos.z + 0.16, 1.6);
      batcher.addBox('darkOak', d.centerPos.x + half, d.centerPos.x + half + 0.06, y0, y1, d.centerPos.z - 0.16, d.centerPos.z + 0.16, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - half - 0.06, d.centerPos.x + half + 0.06, y1 - 0.07, y1 + 0.03, d.centerPos.z - 0.16, d.centerPos.z + 0.16, 1.6);
    } else {
      batcher.addBox('darkOak', d.centerPos.x - 0.16, d.centerPos.x + 0.16, y0, y1, d.centerPos.z - half - 0.06, d.centerPos.z - half, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - 0.16, d.centerPos.x + 0.16, y0, y1, d.centerPos.z + half, d.centerPos.z + half + 0.06, 1.6);
      batcher.addBox('darkOak', d.centerPos.x - 0.16, d.centerPos.x + 0.16, y1 - 0.07, y1 + 0.03, d.centerPos.z - half - 0.06, d.centerPos.z + half + 0.06, 1.6);
    }
  }
  // 3F open archway trim at x=+3.0, z=+5.5
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 4.22, 4.3, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 8.0, 10.74, 6.7, 6.78, 1.6);
  batcher.addBox('darkOak', 2.84, 3.16, 10.68, 10.78, 4.22, 6.78, 1.6);

  // 4. Both staircases (steps + carriage + angled stringers + handrails + balusters)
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

    // Lower solid body below top sliding drawer
    batcher.addBox('darkOak', b.minX, b.maxX, b.minY, slotMinY, b.minZ, b.maxZ, 1.6);
    // Top counter surface above sliding drawer
    batcher.addBox('darkOak', b.minX - 0.03, b.maxX + 0.03, slotMaxY, b.maxY, b.minZ - 0.03, b.maxZ, 1.6);
    // Back panel
    batcher.addBox('darkOak', b.minX, b.maxX, slotMinY, slotMaxY, b.maxZ - 0.08, b.maxZ, 1.6);
    // Left & right side cheeks flanking the sliding drawer
    const leftCheekMax = dr.closedPos.x - dr.drawerSize.width * 0.52;
    const rightCheekMin = dr.closedPos.x + dr.drawerSize.width * 0.52;
    batcher.addBox('darkOak', b.minX, leftCheekMax, slotMinY, slotMaxY, b.minZ, b.maxZ - 0.08, 1.6);
    batcher.addBox('darkOak', rightCheekMin, b.maxX, slotMinY, slotMaxY, b.minZ, b.maxZ - 0.08, 1.6);
    // Decorative lower fake drawer pulls for realism
    const cx = (b.minX + b.maxX) * 0.5;
    batcher.addBox('brass', cx - 0.14, cx + 0.14, b.minY + 0.36, b.minY + 0.4, b.minZ - 0.03, b.minZ, 0.5);
  }

  // 8. Atmospheric carpets & decorative wall portrait frames (zero colliders)
  batcher.addBox('carpet', -1.25, 1.25, 0.002, 0.012, 2.0, 9.2, 2.2);
  batcher.addBox('carpet', -1.0, 1.0, 4.002, 4.012, -6.2, 7.2, 2.2);

  // Decorative wall frames (1F Foyer west wall, 1F East Wing, 2F Gallery)
  const frames: Array<[number, number, number, number, number, number]> = [
    [-3.87, -3.82, 1.45, 2.55, 0.2, 1.8],
    [11.8, 11.85, 1.5, 2.6, -6.2, -4.6],
    [4.83, 4.88, 5.45, 6.55, -3.5, -1.9],
    [-3.87, -3.82, 5.45, 6.55, 2.2, 3.6],
  ];
  for (const [x0, x1, y0, y1, z0, z1] of frames) {
    batcher.addBox('darkOak', x0, x1, y0, y1, z0, z1, 1.2);
  }

  // Bathroom cracked mirror frame above vanity
  batcher.addBox('darkOak', 11.79, 11.84, 5.15, 6.25, -2.15, -0.85, 1.2);
  batcher.addBox('porcelain', 11.78, 11.8, 5.22, 6.18, -2.08, -0.92, 1.2);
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
  group.add(shutterGroup);

  // Shutter Power Status Light Box (mounted beside drum on left frame)
  const shutterLightMat = new THREE.MeshStandardMaterial({
    color: 0xcc2222,
    emissive: new THREE.Color(0xff2222),
    emissiveIntensity: 1.8,
    roughness: 0.25,
  });
  const powerLamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), shutterLightMat);
  powerLamp.position.set(-1.12, 2.55, -0.22);
  group.add(powerLamp);

  // Heavy X-Crossed Iron Chains & Padlock across front of door (z = -0.21)
  const chainGroup = new THREE.Group();
  chainGroup.name = 'exit_iron_chains';
  chainGroup.position.set(0, 1.25, -0.21);

  for (const angle of [0.42, -0.42]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.075, 0.06), materials.rustedIron);
    bar.rotation.z = angle;
    bar.castShadow = true;
    chainGroup.add(bar);
    // Individual heavy chain link knuckles along each diagonal
    for (let k = -4; k <= 4; k++) {
      const link = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.09), materials.rustedIron);
      const dist = k * 0.22;
      link.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, 0);
      link.rotation.z = angle;
      chainGroup.add(link);
    }
  }

  // Heavy Padlock in center of chains
  const padlockBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.1), materials.brass);
  padlockBody.position.set(0, -0.05, -0.03);
  chainGroup.add(padlockBody);
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.024, 8, 14, Math.PI), materials.rustedIron);
  shackle.position.set(0, 0.08, -0.03);
  chainGroup.add(shackle);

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

  const indicatorLight = new THREE.PointLight(0xff2626, 10.0, 13, 1.4);
  indicatorLight.castShadow = false;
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

function addAtmosphericLights(
  root: THREE.Group,
  materials: ManorMaterialSet
): {
  foyerLight: THREE.PointLight;
  foyerBulbMat: THREE.MeshStandardMaterial;
  extraMaterials: THREE.Material[];
} {
  const extraMaterials: THREE.Material[] = [];

  // Cool gothic moonlight Hemisphere + Ambient fill (Three.js r172 calibrated, zero shadows)
  const hemi = new THREE.HemisphereLight(0x7086b0, 0x2c2520, 0.92);
  root.add(hemi);

  const ambient = new THREE.AmbientLight(0x2c364c, 0.38);
  root.add(ambient);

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
    withShade: boolean
  ): { light: THREE.PointLight; bulbMat: THREE.MeshStandardMaterial } => {
    const fixture = new THREE.Group();
    fixture.name = name;
    fixture.position.set(x, ceilingY, z);

    const drop = Math.max(0.24, ceilingY - lightY);
    const cordLen = Math.max(0.12, drop - 0.12);

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, cordLen, 6),
      materials.rustedIron
    );
    cord.position.y = -cordLen * 0.5;
    fixture.add(cord);

    if (withShade) {
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.14, 10, 1, true),
        materials.rustedIron
      );
      shade.position.y = -cordLen + 0.01;
      fixture.add(shade);
    }

    const bulbMat = new THREE.MeshStandardMaterial({
      color: bulbColor,
      emissive: new THREE.Color(bulbEmissive),
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat);
    bulb.position.y = -cordLen - 0.05;
    fixture.add(bulb);

    const light = new THREE.PointLight(lightColor, intensity, distance, decay);
    light.castShadow = false;
    light.position.set(0.0, -(ceilingY - lightY), 0.0);
    fixture.add(light);
    root.add(fixture);

    return { light, bulbMat };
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

    // Iron wall mounting plate
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.14), materials.rustedIron);
    sconce.add(plate);

    // Short iron bracket arm projecting into stairwell
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.04), materials.rustedIron);
    arm.position.set(inwardSign * 0.07, -0.02, 0);
    sconce.add(arm);

    // Visible glowing amber sconce glass globe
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

    // Iron top cap on sconce lantern
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.055, 8), materials.rustedIron);
    cap.position.set(inwardSign * 0.12, 0.175, 0);
    sconce.add(cap);

    root.add(sconce);
  };

  // 1. 1F Foyer overhead flickering warm bulb over Main Exit at (0, 3.12, 8.15)
  const { light: foyerLight, bulbMat: foyerBulbMat } = addCeilingLamp(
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
    true
  );

  // 2. 1F Central Hall dim chandelier/ceiling lamp at (0, 3.3, -1.8)
  const hallLamp = addCeilingLamp(
    'lamp_1f_central_hall',
    0.0,
    3.8,
    3.3,
    -1.8,
    0xdd9f60,
    10.0,
    15,
    1.4,
    0xf2c995,
    0xdd9f60,
    true
  );
  extraMaterials.push(hallLamp.bulbMat);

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
  extraMaterials.push(kitchenLamp.bulbMat);

  // 4. 1F->2F Stairwell amber sconce at (6.5, 3.25, -1.2) + visible glowing sconce glass on east stairwell wall
  const stairLight1 = new THREE.PointLight(0xe89b52, 13.0, 16, 1.4);
  stairLight1.castShadow = false;
  stairLight1.position.set(6.5, 3.25, -1.2);
  root.add(stairLight1);
  addWallSconceVisual('sconce_1f_2f_stair', 7.86, 3.2, -1.2, -1, 0xffd29a, 0xe89b52);

  // 5. 2F->3F Stairwell amber sconce at (-6.5, 7.2, -2.2) + visible glowing sconce glass on west stairwell wall
  const stairLight2 = new THREE.PointLight(0xe09658, 13.0, 16, 1.4);
  stairLight2.castShadow = false;
  stairLight2.position.set(-6.5, 7.2, -2.2);
  root.add(stairLight2);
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
    false
  );
  extraMaterials.push(galleryLamp.bulbMat);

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
  extraMaterials.push(atticLamp.bulbMat);

  return { foyerLight, foyerBulbMat, extraMaterials };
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

  private readonly foyerLight: THREE.PointLight;
  private readonly foyerBulbMat: THREE.MeshStandardMaterial;
  private readonly fixtureMaterials: THREE.Material[];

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

    // Build merged static geometry (floors, ceilings, walls, stairs, railings, static props)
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

    // Atmospheric lighting (hemisphere + ambient + calibrated non-shadow landmark point lights)
    const { foyerLight, foyerBulbMat, extraMaterials } = addAtmosphericLights(
      this.root,
      this.materials
    );
    this.foyerLight = foyerLight;
    this.foyerBulbMat = foyerBulbMat;
    this.fixtureMaterials = [...extraMaterials, ...bedMaterials];

    // Configure dark atmospheric fog & background on target scene
    if (scene) {
      scene.background = new THREE.Color(0x0a0e16);
      scene.fog = new THREE.FogExp2(0x0a0e16, 0.040);
      scene.add(this.root);
    }
  }

  update(dt: number): void {
    const step = clamp(dt, 0, 0.1);
    this.elapsedTime += step;

    // 1. Subtle eerie flickering on the 1F Foyer overhead bulb (calibrated around 10.5)
    const t = this.elapsedTime;
    const flickerWave =
      0.86 +
      0.1 * Math.sin(t * 7.3) +
      0.06 * Math.sin(t * 23.7) +
      (Math.sin(t * 3.1) > 0.96 ? -0.38 : 0);
    const bulbScale = clamp(flickerWave, 0.45, 1.08);
    this.foyerLight.intensity = 10.5 * bulbScale;
    this.foyerBulbMat.emissiveIntensity = 1.8 * bulbScale;

    // 2. Smooth interior door swing animations & dynamic collider sync
    const doorSpeed = 3.6;
    for (const door of this.doors) {
      const target = door.isOpen ? 1 : 0;
      if (door.openProgress !== target) {
        const delta = target - door.openProgress;
        const maxMove = doorSpeed * step;
        door.openProgress =
          Math.abs(delta) <= maxMove ? target : door.openProgress + Math.sign(delta) * maxMove;
        door.pivot.rotation.y = lerp(door.closedYaw, door.openYaw, smoothstep(door.openProgress));
      }
      this.syncDoorCollider(door);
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
      this.breakerRig.indicatorLight.intensity = 10.0;
    } else if (fuseInstalled) {
      this.breakerRig.statusLightMat.color.setHex(0xf0b830);
      this.breakerRig.statusLightMat.emissive.setHex(0xeeaa22);
      this.breakerRig.indicatorLight.color.setHex(0xf0a828);
      this.breakerRig.indicatorLight.intensity = 10.0;
    } else {
      this.breakerRig.statusLightMat.color.setHex(0xff2626);
      this.breakerRig.statusLightMat.emissive.setHex(0xff2222);
      this.breakerRig.indicatorLight.color.setHex(0xff2626);
      this.breakerRig.indicatorLight.intensity = 10.0;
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
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });
    this.exitRig.shutterLightMat.dispose();
    this.exitRig.lockLightMat.dispose();
    this.breakerRig.statusLightMat.dispose();
    this.foyerBulbMat.dispose();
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
