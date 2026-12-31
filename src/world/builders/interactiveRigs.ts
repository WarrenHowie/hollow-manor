import * as THREE from 'three';
import { FLOOR_HEIGHT } from '../../core/constants.ts';
import { lerp } from '../../core/math.ts';
import type {
  BoardedShortcutRig,
  BreakerBoxRig,
  DoorObject,
  DrawerObject,
  EscapeChuteRig,
  ExitDoorRig,
  HideSpot,
  SealedCrateRig,
  SecretBookcaseRig,
  SewerExitRig,
  SewerGateRig,
  SteamValveRig,
  Vec3Like,
} from '../../core/types.ts';
import type {
  BoardedShortcutDef,
  DoorDef,
  DrawerDef,
  EscapeChuteDef,
  HideSpotDef,
  SecretBookcaseDef,
} from '../layoutData.ts';
import type { ManorMaterialSet } from '../textures.ts';
import {
  createWorldUVBox,
  mergeGroupChildrenByMaterial,
  tagObjectUserData,
} from './geometryBatcher.ts';

export function buildInteriorDoor(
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

export function buildDrawerObject(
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
export function buildWardrobeHideSpot(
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

  const bodyMat =
    def.wardrobeStyle === 'steel'
      ? materials.rustedIron
      : def.wardrobeStyle === 'barrels'
        ? materials.crateWood
        : materials.darkOak;
  const trimMat = def.wardrobeStyle === 'steel' ? materials.rustedIron : materials.darkOak;

  // Back wall (-Z), Left wall (-X), Right wall (+X), Top roof + crown, Base plinth
  addPanel(root, W, H, T, 0, H * 0.5, -D * 0.5 + T * 0.5, bodyMat);
  addPanel(root, T, H, D - T, -W * 0.5 + T * 0.5, H * 0.5, T * 0.5, bodyMat);
  addPanel(root, T, H, D - T, W * 0.5 - T * 0.5, H * 0.5, T * 0.5, bodyMat);
  addPanel(root, W + 0.08, 0.1, D + 0.06, 0, H - 0.05, 0.01, trimMat);
  addPanel(root, W + 0.04, 0.08, D + 0.02, 0, 0.04, 0, trimMat);

  // Slatted front louver door mounted on doorPivot at front-left edge (+Z)
  const doorPivot = new THREE.Group();
  doorPivot.name = `wardrobe_door_${def.id}`;
  doorPivot.position.set(-W * 0.5 + T, 0, D * 0.5 - 0.04);

  const innerW = W - T * 2; // 1.13m spanning local x in [0, innerW]
  const slatZ = 0;

  // Bottom solid kick panel (y = 0.08..0.70) so eye height (0.84..1.60) peers cleanly out!
  addPanel(doorPivot, innerW, 0.62, 0.045, innerW * 0.5, 0.39, slatZ, bodyMat);
  // Top door header (y = 1.98..2.22)
  addPanel(doorPivot, innerW, 0.24, 0.045, innerW * 0.5, 2.1, slatZ, bodyMat);
  // Outer vertical frame stiles
  addPanel(doorPivot, 0.09, 1.3, 0.045, 0.045, 1.34, slatZ, trimMat);
  addPanel(doorPivot, 0.09, 1.3, 0.045, innerW - 0.045, 1.34, slatZ, trimMat);

  // Vertical louver slats across y in [0.70, 1.98] with a crisp centered sight slit at x = innerW/2!
  const midX = innerW * 0.5;
  const slatOffsets = [-0.42, -0.31, -0.20, -0.095, 0.095, 0.20, 0.31, 0.42];
  for (const ox of slatOffsets) {
    addPanel(doorPivot, 0.052, 1.28, 0.032, midX + ox, 1.34, slatZ, bodyMat);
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

export function buildBedHideSpot(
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

export function buildUnderFurnitureHideSpot(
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

export function buildExitDoorRig(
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

export function buildBreakerBoxRig(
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

  // Virtual indicator light descriptor (kept detached from scene graph so GPU shader light count stays minimal)
  const indicatorLight = new THREE.PointLight(0xff2626, 0, 13, 1.4);
  indicatorLight.castShadow = false;
  indicatorLight.visible = false;
  indicatorLight.position.set(0, 0.25, 0.35);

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

export function buildSealedCrateRig(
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


export function buildSecretBookcaseRig(
  def: SecretBookcaseDef,
  materials: ManorMaterialSet
): SecretBookcaseRig {
  const pivot = new THREE.Group();
  pivot.name = `secret_bookcase_pivot_${def.id}`;
  pivot.position.set(def.hingePos.x, def.hingePos.y, def.hingePos.z);

  const group = new THREE.Group();
  group.name = `secret_bookcase_mesh_${def.id}`;

  // Main solid bookcase carcase spanning local x in [0, width]
  const body = new THREE.Mesh(
    createWorldUVBox(def.width, def.height, def.depth, 1.8),
    materials.bookshelf
  );
  body.position.set(def.width * 0.5, def.height * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Dark oak perimeter frame & top crown molding so it blends seamlessly with Study shelves
  const topCrown = new THREE.Mesh(
    createWorldUVBox(def.width + 0.08, 0.12, def.depth + 0.06, 1.4),
    materials.darkOak
  );
  topCrown.position.set(def.width * 0.5, def.height - 0.04, 0);
  group.add(topCrown);

  const basePlinth = new THREE.Mesh(
    createWorldUVBox(def.width + 0.04, 0.12, def.depth + 0.04, 1.4),
    materials.darkOak
  );
  basePlinth.position.set(def.width * 0.5, 0.06, 0);
  group.add(basePlinth);

  // Subtle brass tilted book lever clue on the front (+Z) side!
  const leverBook = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.14), materials.brass);
  leverBook.position.set(def.width - 0.26, 1.28, def.depth * 0.5 + 0.04);
  leverBook.rotation.x = 0.28;
  group.add(leverBook);

  mergeGroupChildrenByMaterial(group, true, true);
  pivot.add(group);
  tagObjectUserData(pivot, { interactKind: 'bookcase', id: def.id });

  return {
    id: def.id,
    name: def.name,
    floor: def.floor,
    pivot,
    mesh: group,
    position: { ...def.centerPos },
    colliderId: def.colliderId,
    isOpen: false,
    openProgress: 0,
  };
}

export function buildBoardedShortcutRig(
  def: BoardedShortcutDef,
  materials: ManorMaterialSet
): BoardedShortcutRig {
  const group = new THREE.Group();
  group.name = `boarded_${def.id}`;
  group.position.set(def.centerPos.x, def.centerPos.y, def.centerPos.z);
  if (def.axis === 'z') {
    group.rotation.y = Math.PI * 0.5;
  }

  const w = def.width;
  const plankSpecs: Array<[number, number, number]> = [
    [-0.68, 0.08, 0.02],
    [-0.18, -0.06, -0.04],
    [0.34, 0.05, 0.03],
    [0.78, -0.09, -0.02],
  ];
  for (const [py, tiltZ, zOff] of plankSpecs) {
    const plank = new THREE.Mesh(
      createWorldUVBox(w + 0.14, 0.22, 0.06, 1.4),
      materials.crateWood
    );
    plank.position.set(0, py, zOff);
    plank.rotation.z = tiltZ;
    plank.castShadow = true;
    plank.receiveShadow = true;
    group.add(plank);

    for (const sx of [-w * 0.44, w * 0.44]) {
      const nail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.09, 6),
        materials.rustedIron
      );
      nail.rotation.x = Math.PI * 0.5;
      nail.position.set(sx, py, zOff);
      group.add(nail);
    }
  }

  // Diagonal cross brace
  const brace = new THREE.Mesh(
    createWorldUVBox(w * 0.92, 0.18, 0.055, 1.4),
    materials.darkOak
  );
  brace.position.set(0, 0.04, 0.065);
  brace.rotation.z = 0.52;
  group.add(brace);

  mergeGroupChildrenByMaterial(group, true, true);
  tagObjectUserData(group, { interactKind: 'boarded', id: def.id });

  return {
    id: def.id,
    name: def.name,
    floor: def.floor,
    room: def.room,
    group,
    position: { ...def.centerPos },
    colliderId: def.colliderId,
    broken: false,
  };
}

export function buildEscapeChuteRig(
  def: EscapeChuteDef,
  materials: ManorMaterialSet,
  extraMaterials: THREE.Material[]
): EscapeChuteRig {
  const group = new THREE.Group();
  group.name = `chute_${def.id}`;
  group.position.set(def.entryPos.x, def.entryPos.y, def.entryPos.z);

  // Heavy HOLLOW 4-walled iron laundry/utility chute hopper box on 3F NE corner (open straight down to 1F!)
  const body = new THREE.Group();
  const wallT = 0.09;
  const hopperH = 1.15;
  const sideN = new THREE.Mesh(createWorldUVBox(1.18, hopperH, wallT, 1.4), materials.rustedIron);
  sideN.position.set(0, hopperH * 0.5, -0.545);
  const sideS = new THREE.Mesh(createWorldUVBox(1.18, hopperH, wallT, 1.4), materials.rustedIron);
  sideS.position.set(0, hopperH * 0.5, 0.545);
  const sideW = new THREE.Mesh(createWorldUVBox(wallT, hopperH, 1.0, 1.4), materials.rustedIron);
  sideW.position.set(-0.545, hopperH * 0.5, 0);
  const sideE = new THREE.Mesh(createWorldUVBox(wallT, hopperH, 1.0, 1.4), materials.rustedIron);
  sideE.position.set(0.545, hopperH * 0.5, 0);
  body.add(sideN, sideS, sideW, sideE);

  // Brass indicator nameplate rim
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.04), materials.brass);
  plaque.position.set(0, 1.32, 0.58);
  body.add(plaque);

  mergeGroupChildrenByMaterial(body, true, true);
  group.add(body);

  // Glowing cyan guide LED strip above chute hatch
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x62e6f5,
    emissive: new THREE.Color(0x38d8ee),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  extraMaterials.push(ledMat);
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.05), ledMat);
  led.position.set(0, 1.46, 0.58);
  group.add(led);

  // Hinged top hatch door that swings open briefly when diving in
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(0, 1.16, -0.52);
  const hatchDoor = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.07, 1.06), materials.darkOak);
  hatchDoor.position.set(0, 0, 0.52);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.06), materials.brass);
  handle.position.set(0, 0.055, 0.92);
  hatchPivot.add(hatchDoor, handle);
  mergeGroupChildrenByMaterial(hatchPivot, true, true);
  group.add(hatchPivot);

  tagObjectUserData(group, { interactKind: 'chute', id: def.id });

  return {
    id: def.id,
    name: def.name,
    group,
    entryPos: { ...def.entryPos },
    landingPos: { ...def.landingPos },
    fromFloor: def.fromFloor,
    toFloor: def.toFloor,
    hatchPivot,
    hatchProgress: 0,
  };
}

export function buildSteamValveRig(
  valvePos: Vec3Like,
  barrierPos: Vec3Like,
  materials: ManorMaterialSet,
  extraMaterials: THREE.Material[]
): SteamValveRig {
  const group = new THREE.Group();
  group.name = 'b1_steam_valve_rig';

  // 1. Boiler Room Valve Manifold Station
  const station = new THREE.Group();
  station.position.set(valvePos.x, valvePos.y, valvePos.z);

  const pipeV = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 2.8, 10),
    materials.rustedIron
  );
  pipeV.position.set(0.32, 0.1, 0);
  station.add(pipeV);

  const housing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.34, 10),
    materials.rustedIron
  );
  housing.rotation.z = Math.PI * 0.5;
  housing.position.set(0.12, 0, 0);
  station.add(housing);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.036, 0.24, 8),
    materials.brass
  );
  stem.rotation.z = Math.PI * 0.5;
  stem.position.set(-0.08, 0, 0);
  station.add(stem);

  mergeGroupChildrenByMaterial(station, true, true);
  group.add(station);

  // Status indicator bulb (red = high-pressure steam blocking sewer, green = cleared)
  const statusLightMat = new THREE.MeshStandardMaterial({
    color: 0xff3024,
    emissive: new THREE.Color(0xff2818),
    emissiveIntensity: 2.4,
    roughness: 0.25,
  });
  extraMaterials.push(statusLightMat);
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), statusLightMat);
  statusLed.position.set(valvePos.x + 0.15, valvePos.y + 0.42, valvePos.z);
  group.add(statusLed);

  // Installable crimson iron valve wheel (hidden until valve_wheel item is mounted)
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(valvePos.x - 0.16, valvePos.y, valvePos.z);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0xb83622,
    emissive: new THREE.Color(0x3a1008),
    emissiveIntensity: 0.4,
    metalness: 0.65,
    roughness: 0.4,
  });
  extraMaterials.push(wheelMat);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 8, 18), wheelMat);
  rim.rotation.y = Math.PI * 0.5;
  wheelPivot.add(rim);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.46, 6), wheelMat);
    spoke.rotation.x = (i * Math.PI) / 4;
    wheelPivot.add(spoke);
  }
  mergeGroupChildrenByMaterial(wheelPivot, false, false);
  wheelPivot.visible = false;
  group.add(wheelPivot);

  // 2. Animated Billowing Scalding Steam Barrier in B1 Sewer Tunnel (x=-2.4, z in [3.2, 9.6])
  const steamBarrierGroup = new THREE.Group();
  steamBarrierGroup.name = 'b1_steam_barrier_visual';
  steamBarrierGroup.position.set(barrierPos.x, barrierPos.y, barrierPos.z);

  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2f6,
    emissive: new THREE.Color(0x8ea8b8),
    emissiveIntensity: 0.48,
    roughness: 0.9,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  extraMaterials.push(steamMat);

  // Overhead ruptured steam manifold pipe + 5 vertical billowing steam jet columns
  const burstPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 6.4, 8),
    materials.rustedIron
  );
  burstPipe.rotation.x = Math.PI * 0.5;
  burstPipe.position.set(0, 3.25, 0);
  steamBarrierGroup.add(burstPipe);

  for (let i = 0; i < 5; i++) {
    const zOff = lerp(-2.4, 2.4, i / 4);
    const plume = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.58, 3.15, 8, 1, true),
      steamMat
    );
    plume.position.set(0, 1.58, zOff);
    plume.userData.steamPhase = i * 1.15;
    steamBarrierGroup.add(plume);
  }
  group.add(steamBarrierGroup);

  tagObjectUserData(station, { interactKind: 'steam_valve', id: 'b1_steam_valve' });

  return {
    id: 'b1_steam_valve',
    group,
    position: { ...valvePos },
    wheelPivot,
    steamBarrierGroup,
    steamBarrierPos: { ...barrierPos },
    steamColliderId: 'col_b1_steam_barrier',
    statusLightMat,
    steamCleared: false,
    wheelInstalled: false,
    turnProgress: 0,
  };
}

export function buildSewerGateRig(
  gatePos: Vec3Like,
  materials: ManorMaterialSet
): SewerGateRig {
  const group = new THREE.Group();
  group.name = 'b1_sewer_gate_rig';

  const pivot = new THREE.Group();
  pivot.position.set(gatePos.x, gatePos.y, gatePos.z - 0.88);

  const gateW = 1.76;
  const gateH = 2.52;
  // Iron perimeter frame + vertical prison bars
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, gateW), materials.rustedIron);
  topBar.position.set(0, gateH - 0.05, gateW * 0.5);
  const midBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, gateW), materials.rustedIron);
  midBar.position.set(0, gateH * 0.5, gateW * 0.5);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, gateW), materials.rustedIron);
  botBar.position.set(0, 0.05, gateW * 0.5);
  pivot.add(topBar, midBar, botBar);

  for (let i = 0; i <= 7; i++) {
    const z = lerp(0.06, gateW - 0.06, i / 7);
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, gateH, 6),
      materials.rustedIron
    );
    bar.position.set(0, gateH * 0.5, z);
    pivot.add(bar);
  }
  const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.16), materials.brass);
  lockPlate.position.set(0, 1.15, gateW - 0.18);
  pivot.add(lockPlate);

  mergeGroupChildrenByMaterial(pivot, true, true);
  group.add(pivot);
  tagObjectUserData(group, { interactKind: 'sewer_gate', id: 'b1_sewer_gate' });

  return {
    id: 'b1_sewer_gate',
    name: 'B1 暗渠锈蚀铁栅栏门',
    group,
    pivot,
    position: { ...gatePos },
    colliderId: 'col_b1_sewer_gate',
    unlocked: false,
    openProgress: 0,
  };
}

export function buildSewerExitRig(
  exitPos: Vec3Like,
  materials: ManorMaterialSet,
  extraMaterials: THREE.Material[]
): SewerExitRig {
  const group = new THREE.Group();
  group.name = 'b1_sewer_exit_rig';
  group.position.set(exitPos.x, exitPos.y, exitPos.z);

  // Moonlight freedom backdrop behind the iron drainage grate (emissive cool mist)
  const moonMat = new THREE.MeshBasicMaterial({ color: 0x3b8c7c });
  extraMaterials.push(moonMat);
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.4), moonMat);
  backdrop.position.set(0, 1.2, 0.24);
  backdrop.rotation.y = Math.PI;
  group.add(backdrop);

  // Stone culvert frame
  const archL = new THREE.Mesh(createWorldUVBox(0.18, 2.45, 0.36, 1.2), materials.stoneBrick);
  archL.position.set(-1.02, 1.22, 0);
  const archR = new THREE.Mesh(createWorldUVBox(0.18, 2.45, 0.36, 1.2), materials.stoneBrick);
  archR.position.set(1.02, 1.22, 0);
  const archT = new THREE.Mesh(createWorldUVBox(2.22, 0.22, 0.38, 1.2), materials.stoneBrick);
  archT.position.set(0, 2.45, 0);
  group.add(archL, archR, archT);

  const statusLightMat = new THREE.MeshStandardMaterial({
    color: 0xe68828,
    emissive: new THREE.Color(0xe67c18),
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  extraMaterials.push(statusLightMat);
  const lampDot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), statusLightMat);
  lampDot.position.set(0, 2.34, -0.2);
  group.add(lampDot);

  // Hinged Heavy Drainage Iron Grate
  const gratePivot = new THREE.Group();
  gratePivot.position.set(-0.92, 0, -0.04);

  const grateMesh = new THREE.Group();
  const frameW = 1.84;
  const frameH = 2.32;
  for (let i = 0; i <= 6; i++) {
    const x = lerp(0.06, frameW - 0.06, i / 6);
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, frameH, 6),
      materials.rustedIron
    );
    bar.position.set(x, frameH * 0.5, 0);
    grateMesh.add(bar);
  }
  for (const ry of [0.14, 0.88, 1.62, 2.24]) {
    const hbar = new THREE.Mesh(new THREE.BoxGeometry(frameW, 0.075, 0.075), materials.rustedIron);
    hbar.position.set(frameW * 0.5, ry, 0);
    grateMesh.add(hbar);
  }
  const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.12), materials.brass);
  bolt.position.set(frameW - 0.22, 1.12, -0.04);
  grateMesh.add(bolt);

  mergeGroupChildrenByMaterial(grateMesh, true, true);
  gratePivot.add(grateMesh);
  group.add(gratePivot);

  tagObjectUserData(group, { interactKind: 'sewer_exit', id: 'sewer_exit_b1' });

  return {
    id: 'sewer_exit_b1',
    group,
    position: { ...exitPos },
    grateMesh,
    gratePivot,
    colliderId: 'col_b1_sewer_exit',
    statusLightMat,
    grateBroken: false,
    exitOpened: false,
    openProgress: 0,
  };
}

