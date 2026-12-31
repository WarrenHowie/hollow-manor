import * as THREE from 'three';
import { isWeaponItem, ITEM_METADATA, WEAPON_CONFIG } from '../core/constants.ts';
import { clamp, lerp } from '../core/math.ts';
import { mergeSubtreeByMaterial } from '../world/builders/geometryBatcher.ts';
import type {
  DrawerObject,
  FloorNumber,
  InventorySlotIndex,
  InventorySnapshot,
  ItemId,
  Vec3Like,
  WeaponItemId,
  WorldItemInstance,
} from '../core/types.ts';
import type { ItemPlacement } from './spawnValidator.ts';

export interface PickupResult {
  ok: boolean;
  reason?: string;
  itemId?: ItemId;
}

interface EmissiveTrack {
  material: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  baseIntensity: number;
}

interface TrackedWorldItem {
  instance: WorldItemInstance;
  pulsePhase: number;
  emissiveTracks: EmissiveTrack[];
}

const HIGHLIGHT_TINT = new THREE.Color(0xfff1c4);
const DRAWER_VISIBLE_THRESHOLD = 0.05;
export const DRAWER_PICKABLE_THRESHOLD = 0.45;

function enableShadowAndCollectEmissive(root: THREE.Object3D): EmissiveTrack[] {
  const tracks: EmissiveTrack[] = [];
  const seen = new Set<THREE.Material>();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    obj.castShadow = false;
    obj.receiveShadow = false;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (mat instanceof THREE.MeshStandardMaterial && !seen.has(mat)) {
        seen.add(mat);
        tracks.push({
          material: mat,
          baseColor: mat.emissive.clone(),
          baseIntensity: mat.emissiveIntensity,
        });
      }
    }
  });

  return tracks;
}

function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    if (obj.geometry) {
      geometries.add(obj.geometry);
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      materials.add(mat);
    }
  });

  for (const geom of geometries) {
    geom.dispose();
  }
  for (const mat of materials) {
    mat.dispose();
  }
}

function createFuseMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_fuse';

  const body = new THREE.Group();
  body.position.y = 0.044;
  body.rotation.y = 0.25;
  group.add(body);

  // Translucent ceramic/glass cartridge tube
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d4,
    emissive: 0x5c3e14,
    emissiveIntensity: 0.38,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity: 0.56,
  });
  const glassTube = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.135, 14), glassMat);
  glassTube.rotation.z = Math.PI / 2;
  body.add(glassTube);

  // Glowing amber filament core inside glass
  const filamentMat = new THREE.MeshStandardMaterial({
    color: 0xffb838,
    emissive: 0xff9422,
    emissiveIntensity: 0.95,
    roughness: 0.25,
    metalness: 0.2,
  });
  const filamentRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 0.13, 10),
    filamentMat,
  );
  filamentRod.rotation.z = Math.PI / 2;
  body.add(filamentRod);

  const coilGeo = new THREE.TorusGeometry(0.018, 0.0038, 6, 12);
  for (const xOffset of [-0.032, 0, 0.032]) {
    const coil = new THREE.Mesh(coilGeo, filamentMat);
    coil.position.x = xOffset;
    coil.rotation.y = Math.PI / 2;
    body.add(coil);
  }

  // Heavy machined brass end caps + contact blades
  const brassMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.fuse.color,
    emissive: 0x5a3b0e,
    emissiveIntensity: 0.38,
    metalness: 0.86,
    roughness: 0.24,
  });
  const capGeo = new THREE.CylinderGeometry(0.041, 0.041, 0.046, 14);
  const bladeGeo = new THREE.BoxGeometry(0.024, 0.016, 0.034);

  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(capGeo, brassMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = side * 0.088;
    body.add(cap);

    const blade = new THREE.Mesh(bladeGeo, brassMat);
    blade.position.x = side * 0.12;
    body.add(blade);
  }

  return group;
}

function createBoltCuttersMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_bolt_cutters';

  const body = new THREE.Group();
  body.position.y = 0.024;
  body.rotation.y = 0.3;
  group.add(body);

  const rubberMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.bolt_cutters.color,
    emissive: 0x5c140e,
    emissiveIntensity: 0.38,
    roughness: 0.62,
    metalness: 0.1,
  });
  const tipRubberMat = new THREE.MeshStandardMaterial({
    color: 0x202226,
    emissive: 0x1c2026,
    emissiveIntensity: 0.38,
    roughness: 0.78,
    metalness: 0.08,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x454f5d,
    emissive: 0x263240,
    emissiveIntensity: 0.38,
    metalness: 0.84,
    roughness: 0.32,
  });
  const bladeEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    emissive: 0x3b4858,
    emissiveIntensity: 0.38,
    metalness: 0.9,
    roughness: 0.2,
  });

  const shankGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.13, 8);
  const gripGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.24, 10);
  const pommelGeo = new THREE.CylinderGeometry(0.02, 0.019, 0.024, 10);

  for (const side of [-1, 1]) {
    const handleArm = new THREE.Group();
    handleArm.position.set(0.03, 0, side * 0.022);
    handleArm.rotation.y = side * 0.17;
    body.add(handleArm);

    const shank = new THREE.Mesh(shankGeo, steelMat);
    shank.rotation.z = Math.PI / 2;
    shank.position.x = -0.065;
    handleArm.add(shank);

    const grip = new THREE.Mesh(gripGeo, rubberMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.x = -0.21;
    handleArm.add(grip);

    const pommel = new THREE.Mesh(pommelGeo, tipRubberMat);
    pommel.rotation.z = Math.PI / 2;
    pommel.position.x = -0.335;
    handleArm.add(pommel);
  }

  // Compound hinge plate & bolts
  const hingePlate = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.024, 0.062), steelMat);
  hingePlate.position.x = 0.055;
  body.add(hingePlate);

  const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.032, 6);
  for (const [bx, bz] of [
    [0.032, -0.018],
    [0.032, 0.018],
    [0.082, 0],
  ]) {
    const bolt = new THREE.Mesh(boltGeo, bladeEdgeMat);
    bolt.position.set(bx, 0, bz);
    body.add(bolt);
  }

  // Heavy forged jaw blades meeting at front
  const jawGeo = new THREE.BoxGeometry(0.115, 0.02, 0.03);
  const edgeGeo = new THREE.BoxGeometry(0.068, 0.012, 0.01);

  for (const side of [-1, 1]) {
    const jawPivot = new THREE.Group();
    jawPivot.position.set(0.088, 0, side * 0.022);
    jawPivot.rotation.y = -side * 0.24;
    body.add(jawPivot);

    const jaw = new THREE.Mesh(jawGeo, steelMat);
    jaw.position.x = 0.048;
    jawPivot.add(jaw);

    const edge = new THREE.Mesh(edgeGeo, bladeEdgeMat);
    edge.position.set(0.072, 0, -side * 0.012);
    jawPivot.add(edge);
  }

  return group;
}

function createCrowbarMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_crowbar';

  const body = new THREE.Group();
  body.position.y = 0.02;
  body.rotation.y = -0.2;
  group.add(body);

  const steelMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.crowbar.color,
    emissive: 0x26394e,
    emissiveIntensity: 0.38,
    metalness: 0.8,
    roughness: 0.34,
  });
  const wornEdgeMat = new THREE.MeshStandardMaterial({
    color: 0x9ab0c4,
    emissive: 0x344a60,
    emissiveIntensity: 0.38,
    metalness: 0.88,
    roughness: 0.24,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0x99342a,
    emissive: 0x4c1610,
    emissiveIntensity: 0.38,
    metalness: 0.35,
    roughness: 0.55,
  });

  // Main hexagonal pry shaft
  const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 6), steelMat);
  mainShaft.rotation.z = Math.PI / 2;
  mainShaft.position.x = -0.02;
  body.add(mainShaft);

  // Subtle weathered red grip marker stripe so it reads clearly in low light
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.0155, 0.0155, 0.055, 6), stripeMat);
  stripe.rotation.z = Math.PI / 2;
  stripe.position.x = -0.04;
  body.add(stripe);

  // Flattened chisel pry blade on negative-X end
  const chisel = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.009, 0.03), wornEdgeMat);
  chisel.position.set(-0.23, 0.004, 0);
  chisel.rotation.z = -0.16;
  body.add(chisel);

  // Curved gooseneck bend + split forked claw on positive-X end
  const bend1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0135, 0.014, 0.068, 6), steelMat);
  bend1.position.set(0.18, 0, 0.02);
  bend1.rotation.z = Math.PI / 2;
  bend1.rotation.y = -0.58;
  body.add(bend1);

  const bend2 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.0135, 0.064, 6), steelMat);
  bend2.position.set(0.205, 0, 0.068);
  bend2.rotation.z = Math.PI / 2;
  bend2.rotation.y = -1.32;
  body.add(bend2);

  // Split nail-puller claw prongs with distinct V-notch
  const clawBase = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.011, 0.042), wornEdgeMat);
  clawBase.position.set(0.19, 0, 0.105);
  clawBase.rotation.y = 0.25;
  body.add(clawBase);

  const prongGeo = new THREE.BoxGeometry(0.042, 0.008, 0.012);
  for (const side of [-1, 1]) {
    const prong = new THREE.Mesh(prongGeo, wornEdgeMat);
    prong.position.set(0.158, 0, 0.114 + side * 0.013);
    prong.rotation.y = 0.25 + side * 0.12;
    body.add(prong);
  }

  return group;
}

function createExitKeyMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_exit_key';

  const body = new THREE.Group();
  body.position.y = 0.016;
  body.rotation.y = 0.35;
  group.add(body);

  const goldMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.exit_key.color,
    emissive: 0x7c5c16,
    emissiveIntensity: 0.42,
    metalness: 0.88,
    roughness: 0.22,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xf6de8d,
    emissive: 0x926e1d,
    emissiveIntensity: 0.46,
    metalness: 0.92,
    roughness: 0.18,
  });

  // Ornate bow ring
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.009, 8, 20), goldMat);
  bow.rotation.x = Math.PI / 2;
  bow.position.x = -0.088;
  body.add(bow);

  // Inner filigree cross & central boss inside bow
  const crossA = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.009, 0.011), accentMat);
  crossA.position.x = -0.088;
  body.add(crossA);

  const crossB = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.009, 0.072), accentMat);
  crossB.position.x = -0.088;
  body.add(crossB);

  const boss = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), accentMat);
  boss.position.x = -0.088;
  body.add(boss);

  // Key shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.008, 0.165, 10), goldMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.036;
  body.add(shaft);

  // Decorative collar rings
  const collarGeo = new THREE.TorusGeometry(0.013, 0.004, 6, 12);
  for (const xOffset of [-0.035, 0.008]) {
    const collar = new THREE.Mesh(collarGeo, accentMat);
    collar.rotation.y = Math.PI / 2;
    collar.position.x = xOffset;
    body.add(collar);
  }

  // Ornate asymmetric key teeth (bit)
  const bitSpecs: Array<[number, number, number]> = [
    [0.072, 0.022, 0.013],
    [0.092, 0.034, 0.012],
    [0.11, 0.028, 0.014],
  ];
  for (const [bx, toothDepth, toothWidth] of bitSpecs) {
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(toothWidth, 0.01, toothDepth),
      accentMat,
    );
    tooth.position.set(bx, 0, toothDepth * 0.5 + 0.004);
    body.add(tooth);
  }

  return group;
}

function createValveWheelMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_valve_wheel';
  const body = new THREE.Group();
  body.position.y = 0.036;
  group.add(body);

  const ironMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.valve_wheel.color,
    emissive: 0x5c1e0e,
    emissiveIntensity: 0.42,
    metalness: 0.72,
    roughness: 0.36,
  });
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0xb89448,
    emissive: 0x523c10,
    emissiveIntensity: 0.38,
    metalness: 0.85,
    roughness: 0.28,
  });

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 8, 18), ironMat);
  rim.rotation.x = Math.PI * 0.5;
  body.add(rim);

  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.27, 6), ironMat);
    spoke.rotation.z = Math.PI * 0.5;
    spoke.rotation.y = (i * Math.PI) / 4;
    body.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 10), hubMat);
  body.add(hub);
  return group;
}

function createCellarKeyMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_cellar_key';
  const body = new THREE.Group();
  body.position.y = 0.018;
  body.rotation.y = -0.35;
  group.add(body);

  const verdigrisMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.cellar_key.color,
    emissive: 0x1e5c4a,
    emissiveIntensity: 0.46,
    metalness: 0.82,
    roughness: 0.32,
  });

  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.009, 8, 16), verdigrisMat);
  bow.rotation.x = Math.PI * 0.5;
  bow.position.x = -0.085;
  body.add(bow);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.0085, 0.17, 8), verdigrisMat);
  shaft.rotation.z = Math.PI * 0.5;
  shaft.position.x = 0.035;
  body.add(shaft);

  for (const [bx, d] of [[0.075, 0.028], [0.105, 0.036]]) {
    const bit = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.011, d), verdigrisMat);
    bit.position.set(bx, 0, d * 0.5 + 0.005);
    body.add(bit);
  }
  return group;
}

function createCrossbowMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_crossbow';
  const body = new THREE.Group();
  body.position.y = 0.045;
  body.rotation.y = 0.25;
  group.add(body);

  const woodMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.crossbow.color,
    emissive: 0x453016,
    emissiveIntensity: 0.4,
    roughness: 0.65,
    metalness: 0.12,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x627080,
    emissive: 0x263240,
    emissiveIntensity: 0.4,
    metalness: 0.85,
    roughness: 0.28,
  });
  const dartMat = new THREE.MeshStandardMaterial({
    color: 0x38e096,
    emissive: 0x168a52,
    emissiveIntensity: 0.72,
    roughness: 0.25,
  });

  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.048), woodMat);
  body.add(stock);
  const prodL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.016, 0.22), steelMat);
  prodL.position.set(0.14, 0.016, -0.1);
  prodL.rotation.y = -0.32;
  body.add(prodL);
  const prodR = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.016, 0.22), steelMat);
  prodR.position.set(0.14, 0.016, 0.1);
  prodR.rotation.y = 0.32;
  body.add(prodR);
  const dart = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.28, 6), dartMat);
  dart.rotation.z = Math.PI * 0.5;
  dart.position.set(0.06, 0.03, 0);
  body.add(dart);
  return group;
}

function createShotgunMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_shotgun';
  const body = new THREE.Group();
  body.position.y = 0.042;
  body.rotation.y = -0.22;
  group.add(body);

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x6b3e24,
    emissive: 0x3e2212,
    emissiveIntensity: 0.42,
    roughness: 0.65,
    metalness: 0.1,
  });
  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x48525e,
    emissive: 0x262e38,
    emissiveIntensity: 0.42,
    metalness: 0.88,
    roughness: 0.28,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4aa52,
    emissive: 0x5c4416,
    emissiveIntensity: 0.44,
    metalness: 0.88,
    roughness: 0.26,
  });

  const bGeo = new THREE.CylinderGeometry(0.014, 0.015, 0.46, 8);
  for (const side of [-0.015, 0.015]) {
    const barrel = new THREE.Mesh(bGeo, barrelMat);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(0.11, 0.016, side);
    body.add(barrel);
  }
  const forend = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.034, 0.052), woodMat);
  forend.position.set(0.08, -0.004, 0);
  body.add(forend);
  const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.046, 0.054), brassMat);
  receiver.position.set(-0.14, 0.004, 0);
  body.add(receiver);
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.054, 0.042), woodMat);
  stock.position.set(-0.28, -0.016, 0);
  stock.rotation.z = 0.16;
  body.add(stock);
  return group;
}

function createHammerMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_hammer';
  const body = new THREE.Group();
  body.position.y = 0.032;
  body.rotation.y = 0.35;
  group.add(body);

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x6b4b32,
    emissive: 0x261a10,
    emissiveIntensity: 0.36,
    roughness: 0.78,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.hammer.color,
    emissive: 0x2b3c4f,
    emissiveIntensity: 0.42,
    metalness: 0.85,
    roughness: 0.3,
  });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.34, 8), woodMat);
  handle.rotation.z = Math.PI * 0.5;
  handle.position.x = -0.04;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.052, 0.145), ironMat);
  head.position.set(0.13, 0.008, 0);
  body.add(handle, head);
  return group;
}

function createWinchHandleMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_winch_handle';
  const body = new THREE.Group();
  body.position.y = 0.03;
  group.add(body);

  const brassMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.winch_handle.color,
    emissive: 0x463218,
    emissiveIntensity: 0.44,
    metalness: 0.82,
    roughness: 0.28,
  });
  const gripMat = new THREE.MeshStandardMaterial({
    color: 0x4f3422,
    emissive: 0x20140c,
    emissiveIntensity: 0.35,
    roughness: 0.78,
  });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 10), brassMat);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.036), brassMat);
  arm.position.x = 0.12;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 8), gripMat);
  grip.position.set(0.23, 0.06, 0);
  body.add(hub, arm, grip);
  return group;
}

function createWoodenPlankMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_wooden_plank';
  const woodMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.wooden_plank.color,
    emissive: 0x3b2c1c,
    emissiveIntensity: 0.38,
    roughness: 0.86,
  });
  const nailMat = new THREE.MeshStandardMaterial({
    color: 0x768594,
    metalness: 0.82,
    roughness: 0.34,
  });
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.038, 0.19), woodMat);
  board.position.y = 0.02;
  board.rotation.y = 0.22;
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.044, 0.2), nailMat);
  band.position.set(0.16, 0.02, 0);
  band.rotation.y = 0.22;
  group.add(board, band);
  return group;
}

function createOrnateKeyMesh(colorHex: number, emissiveHex: number, name: string): THREE.Group {
  const group = new THREE.Group();
  group.name = name;
  const body = new THREE.Group();
  body.position.y = 0.018;
  body.rotation.y = 0.4;
  group.add(body);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity: 0.5,
    metalness: 0.86,
    roughness: 0.24,
  });
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.012, 8, 14), mat);
  bow.rotation.x = Math.PI * 0.5;
  bow.position.x = -0.095;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8), mat);
  shaft.rotation.z = Math.PI * 0.5;
  shaft.position.x = 0.04;
  const bit1 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.048), mat);
  bit1.position.set(0.11, 0, 0.024);
  const bit2 = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.034), mat);
  bit2.position.set(0.075, 0, 0.018);
  body.add(bow, shaft, bit1, bit2);
  return group;
}

function createAlarmClockMesh(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'item_mesh_alarm_clock';
  const body = new THREE.Group();
  body.position.y = 0.095;
  group.add(body);

  const shellMat = new THREE.MeshStandardMaterial({
    color: ITEM_METADATA.alarm_clock.color,
    emissive: 0x4c2418,
    emissiveIntensity: 0.44,
    metalness: 0.55,
    roughness: 0.38,
  });
  const faceMat = new THREE.MeshStandardMaterial({
    color: 0xe6eff5,
    emissive: 0x4a5e70,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4aa52,
    emissive: 0x4a3812,
    emissiveIntensity: 0.42,
    metalness: 0.88,
    roughness: 0.24,
  });
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.052, 14), shellMat);
  drum.rotation.x = Math.PI * 0.5;
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.056, 14), faceMat);
  face.rotation.x = Math.PI * 0.5;
  for (const sx of [-0.058, 0.058]) {
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), brassMat);
    bell.position.set(sx, 0.074, 0);
    body.add(bell);
  }
  const footL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.035, 6), brassMat);
  footL.position.set(-0.045, -0.076, 0);
  const footR = footL.clone();
  footR.position.x = 0.045;
  body.add(drum, face, footL, footR);
  return group;
}

export function createProceduralItemMesh(itemId: ItemId): THREE.Group {
  let group: THREE.Group;
  switch (itemId) {
    case 'fuse':
      group = createFuseMesh();
      break;
    case 'bolt_cutters':
      group = createBoltCuttersMesh();
      break;
    case 'crowbar':
      group = createCrowbarMesh();
      break;
    case 'exit_key':
      group = createExitKeyMesh();
      break;
    case 'valve_wheel':
      group = createValveWheelMesh();
      break;
    case 'cellar_key':
      group = createCellarKeyMesh();
      break;
    case 'hammer':
      group = createHammerMesh();
      break;
    case 'winch_handle':
      group = createWinchHandleMesh();
      break;
    case 'wooden_plank':
      group = createWoodenPlankMesh();
      break;
    case 'safe_key':
      group = createOrnateKeyMesh(ITEM_METADATA.safe_key.color, 0x2c4862, 'item_mesh_safe_key');
      break;
    case 'courtyard_key':
      group = createOrnateKeyMesh(ITEM_METADATA.courtyard_key.color, 0x205844, 'item_mesh_courtyard_key');
      break;
    case 'alarm_clock':
      group = createAlarmClockMesh();
      break;
    case 'crossbow':
      group = createCrossbowMesh();
      break;
    case 'shotgun':
      group = createShotgunMesh();
      break;
  }
  mergeSubtreeByMaterial(group);
  return group;
}

export class InventorySystem {
  private readonly parentScene: THREE.Object3D;
  private readonly itemsGroup: THREE.Group;
  /** Slots 0, 1, 2 = Puzzle & Tactical items; Slot 3 = Dedicated Weapon slot (crossbow / shotgun) */
  private readonly slots: [ItemId | null, ItemId | null, ItemId | null, ItemId | null] = [
    null,
    null,
    null,
    null,
  ];
  /** Exact world-item uid held in each slot so conflict revocation & drops never touch the wrong duplicate instance */
  private readonly slotUids: [string | null, string | null, string | null, string | null] = [
    null,
    null,
    null,
    null,
  ];
  private readonly drawerByIdCache = new Map<string, DrawerObject>();
  private selectedIndex: InventorySlotIndex = 0;
  private weaponAmmo: Record<WeaponItemId, number> = {
    crossbow: WEAPON_CONFIG.crossbow.initialAmmo,
    shotgun: WEAPON_CONFIG.shotgun.initialAmmo,
  };
  private trackedItems: TrackedWorldItem[] = [];
  private highlightedUid: string | null = null;
  private elapsed = 0;

  constructor(scene: THREE.Object3D) {
    this.parentScene = scene;
    this.itemsGroup = new THREE.Group();
    this.itemsGroup.name = 'world_items_group';
    this.parentScene.add(this.itemsGroup);
  }

  /**
   * Clears previous world item meshes and player inventory slots, then spawns fresh
   * procedural 3D meshes for each validated item placement.
   */
  spawnItems(placements: ItemPlacement[]): void {
    this.clearWorldItems();
    this.clearInventory();
    this.highlightedUid = null;

    placements.forEach((placement, index) => {
      const uid = `item_${placement.itemId}_${placement.spotId}`;
      const mesh = createProceduralItemMesh(placement.itemId);
      mesh.position.set(placement.position.x, placement.position.y, placement.position.z);
      mesh.userData.itemUid = uid;
      mesh.userData.itemId = placement.itemId;
      mesh.userData.isWorldItemMesh = true;

      const gatedHidden =
        placement.hiddenInCrate ||
        Boolean(placement.hiddenInSafe) ||
        Boolean(placement.hiddenInWell);
      // Display case item stays VISIBLE inside the glass dome so players spot what's inside!
      mesh.visible = !gatedHidden && placement.drawerId === undefined;

      const emissiveTracks = enableShadowAndCollectEmissive(mesh);
      this.itemsGroup.add(mesh);

      const instance: WorldItemInstance = {
        uid,
        itemId: placement.itemId,
        position: {
          x: placement.position.x,
          y: placement.position.y,
          z: placement.position.z,
        },
        floor: placement.floor,
        mesh,
        pickedUp: false,
        hiddenInCrate: placement.hiddenInCrate,
        hiddenInSafe: Boolean(placement.hiddenInSafe),
        hiddenInWell: Boolean(placement.hiddenInWell),
        hiddenInDisplayCase: Boolean(placement.hiddenInDisplayCase),
      };
      if (placement.drawerId !== undefined) {
        instance.drawerId = placement.drawerId;
      }

      this.trackedItems.push({
        instance,
        pulsePhase: index * 1.45,
        emissiveTracks,
      });
    });
  }

  /**
   * Empties all 4 player inventory slots (3 item + 1 weapon), resets weapon ammo to defaults, and resets selection to slot 0.
   */
  clearInventory(): void {
    this.slots[0] = null;
    this.slots[1] = null;
    this.slots[2] = null;
    this.slots[3] = null;
    this.slotUids[0] = null;
    this.slotUids[1] = null;
    this.slotUids[2] = null;
    this.slotUids[3] = null;
    this.selectedIndex = 0;
    this.weaponAmmo = {
      crossbow: WEAPON_CONFIG.crossbow.initialAmmo,
      shotgun: WEAPON_CONFIG.shotgun.initialAmmo,
    };
  }

  selectSlot(index: InventorySlotIndex): void {
    if (index === 0 || index === 1 || index === 2 || index === 3) {
      this.selectedIndex = index;
    }
  }

  cycleSlot(delta: number): void {
    if (!Number.isFinite(delta) || delta === 0) return;
    const step = Math.abs(delta) <= 2 ? Math.trunc(delta) : Math.sign(delta);
    if (step === 0) return;
    const next = (((this.selectedIndex + step) % 4) + 4) % 4;
    this.selectedIndex = next as InventorySlotIndex;
  }

  hasEmptySlotFor(itemId: ItemId): boolean {
    if (isWeaponItem(itemId)) {
      return this.slots[3] === null;
    }
    return this.slots[0] === null || this.slots[1] === null || this.slots[2] === null;
  }

  hasItem(itemId: ItemId): boolean {
    return (
      this.slots[0] === itemId ||
      this.slots[1] === itemId ||
      this.slots[2] === itemId ||
      this.slots[3] === itemId
    );
  }

  getSelectedItem(): ItemId | null {
    return this.slots[this.selectedIndex];
  }

  getEquippedWeapon(): WeaponItemId | null {
    const slotWeapon = this.slots[3];
    return isWeaponItem(slotWeapon) ? slotWeapon : null;
  }

  getSelectedWeapon(): WeaponItemId | null {
    const sel = this.slots[this.selectedIndex];
    return isWeaponItem(sel) ? sel : null;
  }

  getWeaponAmmo(weaponId: WeaponItemId): number {
    return this.weaponAmmo[weaponId] ?? 0;
  }

  consumeWeaponAmmo(weaponId: WeaponItemId): boolean {
    if ((this.weaponAmmo[weaponId] ?? 0) <= 0) return false;
    this.weaponAmmo[weaponId] -= 1;
    return true;
  }

  addWeaponAmmo(weaponId: WeaponItemId, amount: number): void {
    const max = WEAPON_CONFIG[weaponId].maxAmmo;
    this.weaponAmmo[weaponId] = Math.min(max, (this.weaponAmmo[weaponId] ?? 0) + amount);
  }

  /**
   * Checks whether a world item is currently visible and pickable (not picked up,
   * not sealed in crate, and if inside a drawer, drawer is open past 0.45).
   */
  isItemPickable(item: WorldItemInstance, drawers?: DrawerObject[]): boolean {
    if (
      item.pickedUp ||
      item.hiddenInCrate ||
      item.hiddenInSafe ||
      item.hiddenInWell ||
      item.hiddenInDisplayCase
    ) {
      return false;
    }
    if (item.drawerId !== undefined) {
      if (!drawers) {
        return false;
      }
      const drawer = drawers.find((d) => d.id === item.drawerId);
      if (!drawer || drawer.openProgress <= DRAWER_PICKABLE_THRESHOLD) {
        return false;
      }
    }
    return true;
  }

  /**
   * Picks up a world item by uid into the active empty slot or first available empty slot.
   */
  pickupItem(uid: string): PickupResult {
    const tracked = this.trackedItems.find((entry) => entry.instance.uid === uid);
    if (!tracked) {
      return { ok: false, reason: '找不到该物品' };
    }
    const { instance } = tracked;
    if (
      instance.pickedUp ||
      instance.hiddenInCrate ||
      instance.hiddenInSafe ||
      instance.hiddenInWell ||
      instance.hiddenInDisplayCase
    ) {
      return { ok: false, reason: '该物品当前无法拾取' };
    }

    let targetSlot: InventorySlotIndex | -1 = -1;
    if (isWeaponItem(instance.itemId)) {
      if (this.slots[3] === null) {
        targetSlot = 3;
      } else {
        return { ok: false, reason: '武器槽已有武器（切至槽4按 G 丢弃当前武器）' };
      }
    } else if (this.selectedIndex !== 3 && this.slots[this.selectedIndex] === null) {
      targetSlot = this.selectedIndex;
    } else if (this.slots[0] === null) {
      targetSlot = 0;
    } else if (this.slots[1] === null) {
      targetSlot = 1;
    } else if (this.slots[2] === null) {
      targetSlot = 2;
    }

    if (targetSlot === -1) {
      return { ok: false, reason: '解谜道具槽已满（按 G 丢弃当前物品）' };
    }

    this.slots[targetSlot] = instance.itemId;
    this.slotUids[targetSlot] = instance.uid;
    if (isWeaponItem(instance.itemId)) {
      this.selectedIndex = 3;
    }
    instance.pickedUp = true;
    instance.drawerId = undefined;
    instance.hiddenInCrate = false;
    instance.hiddenInSafe = false;
    instance.hiddenInWell = false;
    instance.hiddenInDisplayCase = false;
    instance.mesh.visible = false;

    if (this.highlightedUid === instance.uid) {
      this.highlightedUid = null;
    }

    return { ok: true, itemId: instance.itemId };
  }

  consumeItem(itemId: ItemId): boolean {
    // Weapons live in slot 3 and are never consumed as puzzle items (ammo is tracked separately)
    if (isWeaponItem(itemId)) {
      return false;
    }
    if (this.selectedIndex < 3 && this.slots[this.selectedIndex] === itemId) {
      this.slots[this.selectedIndex] = null;
      this.slotUids[this.selectedIndex] = null;
      return true;
    }
    for (let i = 0; i < 3; i += 1) {
      if (this.slots[i] === itemId) {
        this.slots[i] = null;
        this.slotUids[i] = null;
        return true;
      }
    }
    return false;
  }

  /**
   * Consumes the expected item, prioritizing the active slot and seamlessly
   * auto-using it if held in another inventory slot.
   */
  consumeSelectedItem(expectedId: ItemId): boolean {
    return this.consumeItem(expectedId);
  }

  /**
   * Drops the currently selected item onto the ground at `dropPos` on `floor`,
   * returning the re-placed WorldItemInstance so callers can emit `item_drop` sound.
   */
  dropSelectedItem(dropPos: Vec3Like, floor: FloorNumber): WorldItemInstance | null {
    const itemId = this.slots[this.selectedIndex];
    if (itemId === null) {
      return null;
    }
    const heldUid = this.slotUids[this.selectedIndex];

    this.slots[this.selectedIndex] = null;
    this.slotUids[this.selectedIndex] = null;

    let tracked =
      (heldUid
        ? this.trackedItems.find((entry) => entry.instance.uid === heldUid)
        : undefined) ??
      this.trackedItems.find(
        (entry) => entry.instance.itemId === itemId && entry.instance.pickedUp,
      );

    if (!tracked) {
      // Defensive fallback if an item was ever added outside spawnItems.
      const uid = `item_${itemId}_dropped_${Date.now()}`;
      const mesh = createProceduralItemMesh(itemId);
      mesh.userData.itemUid = uid;
      mesh.userData.itemId = itemId;
      mesh.userData.isWorldItemMesh = true;
      const emissiveTracks = enableShadowAndCollectEmissive(mesh);
      this.itemsGroup.add(mesh);
      tracked = {
        instance: {
          uid,
          itemId,
          position: { x: dropPos.x, y: dropPos.y, z: dropPos.z },
          floor,
          mesh,
          pickedUp: true,
          hiddenInCrate: false,
        },
        pulsePhase: 0,
        emissiveTracks,
      };
      this.trackedItems.push(tracked);
    }

    const { instance } = tracked;
    instance.pickedUp = false;
    instance.drawerId = undefined;
    instance.hiddenInCrate = false;
    instance.floor = floor;
    instance.position = { x: dropPos.x, y: dropPos.y, z: dropPos.z };
    instance.mesh.position.set(dropPos.x, dropPos.y, dropPos.z);
    instance.mesh.visible = true;

    return instance;
  }

  /**
   * Synchronizes unpicked drawer items with their host drawer's open/close lerp position.
   */
  syncDrawerItems(drawers: DrawerObject[]): void {
    if (drawers.length === 0) return;

    const drawerById = this.drawerByIdCache;
    drawerById.clear();
    for (const drawer of drawers) {
      drawerById.set(drawer.id, drawer);
    }

    for (const { instance } of this.trackedItems) {
      if (instance.pickedUp || instance.drawerId === undefined) {
        continue;
      }
      const drawer = drawerById.get(instance.drawerId);
      if (!drawer) {
        continue;
      }

      const t = clamp(drawer.openProgress, 0, 1);
      const x = lerp(drawer.itemAnchorClosed.x, drawer.itemAnchorOpen.x, t);
      const y = lerp(drawer.itemAnchorClosed.y, drawer.itemAnchorOpen.y, t);
      const z = lerp(drawer.itemAnchorClosed.z, drawer.itemAnchorOpen.z, t);

      instance.position.x = x;
      instance.position.y = y;
      instance.position.z = z;
      instance.mesh.position.set(x, y, z);
      instance.mesh.visible = !instance.hiddenInCrate && t > DRAWER_VISIBLE_THRESHOLD;
    }
  }

  /**
   * Reveals items sealed inside the 2F Study crate once pried open with the crowbar.
   */
  revealCrateItems(): void {
    for (const { instance } of this.trackedItems) {
      if (instance.hiddenInCrate) {
        instance.hiddenInCrate = false;
        if (!instance.pickedUp) {
          instance.mesh.visible = true;
        }
      }
    }
  }

  revealSafeItems(): void {
    for (const { instance } of this.trackedItems) {
      if (instance.hiddenInSafe) {
        instance.hiddenInSafe = false;
        if (!instance.pickedUp) {
          instance.mesh.visible = true;
        }
      }
    }
  }

  revealWellItems(): void {
    for (const { instance } of this.trackedItems) {
      if (instance.hiddenInWell) {
        instance.hiddenInWell = false;
        if (!instance.pickedUp) {
          instance.mesh.visible = true;
        }
      }
    }
  }

  revealDisplayCaseItems(): void {
    for (const { instance } of this.trackedItems) {
      if (instance.hiddenInDisplayCase) {
        instance.hiddenInDisplayCase = false;
        if (!instance.pickedUp) {
          instance.mesh.visible = true;
        }
      }
    }
  }

  /**
   * Mirrors a remote teammate picking up a world item without adding it to local slots.
   */
  markPickedUpByRemote(uid: string): boolean {
    const tracked = this.trackedItems.find((entry) => entry.instance.uid === uid);
    if (!tracked) return false;
    tracked.instance.pickedUp = true;
    tracked.instance.drawerId = undefined;
    tracked.instance.hiddenInCrate = false;
    tracked.instance.hiddenInSafe = false;
    tracked.instance.hiddenInWell = false;
    tracked.instance.hiddenInDisplayCase = false;
    tracked.instance.mesh.visible = false;
    if (this.highlightedUid === uid) {
      this.highlightedUid = null;
    }
    return true;
  }

  revokeLocalItem(itemId: ItemId, uid?: string): boolean {
    if (uid) {
      this.markPickedUpByRemote(uid);
      for (let i = 0; i < 4; i += 1) {
        if (this.slotUids[i] === uid) {
          this.slots[i] = null;
          this.slotUids[i] = null;
          return true;
        }
      }
    }
    for (let i = 0; i < 4; i += 1) {
      if (this.slots[i] === itemId) {
        this.slots[i] = null;
        this.slotUids[i] = null;
        return true;
      }
    }
    return false;
  }

  /**
   * Mirrors a remote teammate dropping an item onto the floor so the local player can pick it up.
   * Strictly matches by exact `uid` so duplicate/mismatched events never resurrect someone else's item.
   */
  placeDroppedByRemote(
    uid: string,
    itemId: ItemId,
    dropPos: Vec3Like,
    floor: FloorNumber,
  ): WorldItemInstance {
    let tracked = this.trackedItems.find((entry) => entry.instance.uid === uid);

    if (!tracked) {
      const mesh = createProceduralItemMesh(itemId);
      mesh.userData.itemUid = uid;
      mesh.userData.itemId = itemId;
      mesh.userData.isWorldItemMesh = true;
      const emissiveTracks = enableShadowAndCollectEmissive(mesh);
      this.itemsGroup.add(mesh);
      tracked = {
        instance: {
          uid,
          itemId,
          position: { x: dropPos.x, y: dropPos.y, z: dropPos.z },
          floor,
          mesh,
          pickedUp: false,
          hiddenInCrate: false,
        },
        pulsePhase: 0,
        emissiveTracks,
      };
      this.trackedItems.push(tracked);
    }

    const { instance } = tracked;
    instance.pickedUp = false;
    instance.drawerId = undefined;
    instance.hiddenInCrate = false;
    instance.floor = floor;
    instance.position = { x: dropPos.x, y: dropPos.y, z: dropPos.z };
    instance.mesh.position.set(dropPos.x, dropPos.y, dropPos.z);
    instance.mesh.visible = true;
    return instance;
  }

  /**
   * Sets which unpicked world item (if any) currently receives the aimed highlight boost.
   */
  setHighlightedItem(uid: string | null): void {
    this.highlightedUid = uid;
  }

  /**
   * Animates subtle ambient glint/pulse on all visible unpicked world items and boosts
   * emissive illumination when targeted by the player's crosshair.
   */
  update(dt: number, targetedItemUid?: string | null): void {
    if (targetedItemUid !== undefined) {
      this.highlightedUid = targetedItemUid;
    }

    this.elapsed += Math.max(0, dt);

    for (const tracked of this.trackedItems) {
      const { instance, emissiveTracks, pulsePhase } = tracked;
      if (instance.pickedUp || !instance.mesh.visible) {
        continue;
      }

      const isTargeted = this.highlightedUid === instance.uid;
      const glint = 0.5 + 0.5 * Math.sin(this.elapsed * 2.6 + pulsePhase);
      const idleShimmer = 0.38 + 0.24 * glint;
      const targetedIntensity = 0.88 + 0.18 * glint;
      const tintLerp = isTargeted ? 0.42 + 0.08 * glint : 0.12 + 0.12 * glint;

      for (const track of emissiveTracks) {
        track.material.emissive.copy(track.baseColor).lerp(HIGHLIGHT_TINT, tintLerp);
        if (isTargeted) {
          track.material.emissiveIntensity = Math.max(
            track.baseIntensity + 0.38,
            targetedIntensity,
          );
        } else {
          track.material.emissiveIntensity =
            track.baseIntensity > 0.62
              ? track.baseIntensity + 0.18 * glint
              : Math.max(track.baseIntensity, idleShimmer);
        }
      }
    }
  }

  getWorldItems(): WorldItemInstance[] {
    return this.trackedItems.map((entry) => entry.instance);
  }

  getItemByUid(uid: string): WorldItemInstance | null {
    const found = this.trackedItems.find((entry) => entry.instance.uid === uid);
    return found ? found.instance : null;
  }

  getSnapshot(): InventorySnapshot {
    return {
      slots: [this.slots[0], this.slots[1], this.slots[2], this.slots[3]],
      selectedIndex: this.selectedIndex,
      selectedItem: this.slots[this.selectedIndex],
      weaponAmmo: {
        crossbow: this.weaponAmmo.crossbow,
        shotgun: this.weaponAmmo.shotgun,
      },
    };
  }

  dispose(): void {
    this.clearWorldItems();
    this.clearInventory();
    this.highlightedUid = null;
    this.parentScene.remove(this.itemsGroup);
  }

  private clearWorldItems(): void {
    for (const tracked of this.trackedItems) {
      this.itemsGroup.remove(tracked.instance.mesh);
      disposeObject3D(tracked.instance.mesh);
    }
    this.trackedItems = [];
  }
}
