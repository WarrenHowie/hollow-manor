import type {
  ColliderBox,
  FloorNumber,
  FloorSlab,
  ItemSpawnSpot,
  SlopeZone,
  Vec3Like,
  WaypointNode,
} from '../core/types';

export type WallMaterialKey = 'wallpaper' | 'atticWall' | 'bathroomWall' | 'darkOak';
export type PropMaterialKey =
  | 'darkOak'
  | 'crateWood'
  | 'rustedIron'
  | 'porcelain'
  | 'mattress'
  | 'woodFloor';

export interface WallSegmentDef {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  material: WallMaterialKey;
}

export interface PropBoxDef {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  material: PropMaterialKey;
  collider: boolean;
  blocksVision: boolean;
  tag?: ColliderBox['tag'];
}

export interface DoorDef {
  id: string;
  name: string;
  floor: FloorNumber;
  room: string;
  hingePos: Vec3Like;
  centerPos: Vec3Like;
  colliderId: string;
  closedYaw: number;
  openYaw: number;
  width: number;
  height: number;
  thickness: number;
  axis: 'x' | 'z';
}

export interface DrawerDef {
  id: string;
  name: string;
  floor: FloorNumber;
  room: string;
  cabinetBox: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    minZ: number;
    maxZ: number;
  };
  drawerSize: { width: number; height: number; depth: number };
  closedPos: Vec3Like;
  openOffset: Vec3Like;
  itemAnchorClosed: Vec3Like;
  itemAnchorOpen: Vec3Like;
}

export interface HideSpotDef {
  id: string;
  name: string;
  type: 'wardrobe' | 'bed' | 'under_furniture';
  floor: FloorNumber;
  room: string;
  anchorPos: Vec3Like;
  insidePos: Vec3Like;
  lookYaw: number;
  exitPos: Vec3Like;
  zone?: {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
  };
  wardrobeCenter?: Vec3Like;
  wardrobeRotY?: number;
  furnitureBox?: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    minZ: number;
    maxZ: number;
  };
}

export interface ManorLayoutData {
  floorSlabs: FloorSlab[];
  slopes: SlopeZone[];
  staticColliders: ColliderBox[];
  doors: DoorDef[];
  drawers: DrawerDef[];
  hideSpots: HideSpotDef[];
  itemSpawns: ItemSpawnSpot[];
  waypoints: WaypointNode[];
  wallMeshes: WallSegmentDef[];
  railingMeshes: WallSegmentDef[];
  propBoxes: PropBoxDef[];
  exitDoorPos: Vec3Like;
  breakerBoxPos: Vec3Like;
  sealedCratePos: Vec3Like;
  sealedCrateKeyAnchor: Vec3Like;
}

const WALL_THICK = 0.24;
const WALL_HALF = WALL_THICK / 2;
const DOOR_W = 1.7;
const DOOR_H = 2.55;

function createFloorSlabs(): FloorSlab[] {
  return [
    // 1F (y = 0.0): full footprint
    { id: 'slab_1f_main', floor: 1, minX: -12, maxX: 12, minZ: -10, maxZ: 10, y: 0.0 },

    // 2F (y = 4.0): omit 1F->2F opening x in [5.0, 8.0], z in [-7.0, 1.5]
    { id: 'slab_2f_west', floor: 2, minX: -12, maxX: 5.0, minZ: -10, maxZ: 10, y: 4.0 },
    { id: 'slab_2f_east', floor: 2, minX: 8.0, maxX: 12, minZ: -10, maxZ: 10, y: 4.0 },
    { id: 'slab_2f_stair_north', floor: 2, minX: 5.0, maxX: 8.0, minZ: -10, maxZ: -7.0, y: 4.0 },
    { id: 'slab_2f_stair_south', floor: 2, minX: 5.0, maxX: 8.0, minZ: 1.5, maxZ: 10, y: 4.0 },

    // 3F (y = 8.0): omit 2F->3F opening x in [-8.0, -5.0], z in [-7.5, 1.0]
    { id: 'slab_3f_west', floor: 3, minX: -12, maxX: -8.0, minZ: -10, maxZ: 10, y: 8.0 },
    { id: 'slab_3f_east', floor: 3, minX: -5.0, maxX: 12, minZ: -10, maxZ: 10, y: 8.0 },
    { id: 'slab_3f_stair_north', floor: 3, minX: -8.0, maxX: -5.0, minZ: -10, maxZ: -7.5, y: 8.0 },
    { id: 'slab_3f_stair_south', floor: 3, minX: -8.0, maxX: -5.0, minZ: 1.0, maxZ: 10, y: 8.0 },
  ];
}

function createSlopes(): SlopeZone[] {
  return [
    {
      id: 'slope_1f_to_2f',
      fromFloor: 1,
      toFloor: 2,
      minX: 5.0,
      maxX: 8.0,
      minZ: -7.0,
      maxZ: 1.0,
      axis: 'z',
      startCoord: 1.0,
      endCoord: -7.0,
      startY: 0.0,
      endY: 4.0,
    },
    {
      id: 'slope_2f_to_3f',
      fromFloor: 2,
      toFloor: 3,
      minX: -8.0,
      maxX: -5.0,
      minZ: -7.0,
      maxZ: 1.0,
      axis: 'z',
      startCoord: -7.0,
      endCoord: 1.0,
      startY: 4.0,
      endY: 8.0,
    },
  ];
}

function createDoorDefs(): DoorDef[] {
  const half = (DOOR_W - 0.02) / 2; // 0.84m
  const panelW = DOOR_W - 0.02; // 1.68m
  const panelH = DOOR_H - 0.02; // 2.53m
  const thick = 0.08;

  return [
    // 1F Doors (3)
    {
      id: 'door_1f_kitchen_lobby',
      name: '1F 厨房大门',
      floor: 1,
      room: '1F 厨房',
      hingePos: { x: -4.0, y: 0.0, z: 6.0 - half },
      centerPos: { x: -4.0, y: 1.25, z: 6.0 },
      colliderId: 'col_door_1f_kitchen_lobby',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 + 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_1f_kitchen_storage',
      name: '1F 储藏室门',
      floor: 1,
      room: '1F 储藏室',
      hingePos: { x: -8.0 - half, y: 0.0, z: -2.0 },
      centerPos: { x: -8.0, y: 1.25, z: -2.0 },
      colliderId: 'col_door_1f_kitchen_storage',
      closedYaw: 0,
      openYaw: -1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },
    {
      id: 'door_1f_storage_north',
      name: '1F 北回廊侧门',
      floor: 1,
      room: '1F 储藏室',
      hingePos: { x: -4.0, y: 0.0, z: -6.0 - half },
      centerPos: { x: -4.0, y: 1.25, z: -6.0 },
      colliderId: 'col_door_1f_storage_north',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 + 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },

    // 2F Doors (5)
    {
      id: 'door_2f_bedroom_west',
      name: '2F 卧室西门',
      floor: 2,
      room: '2F 主卧室',
      hingePos: { x: -10.0 - half, y: 4.0, z: 1.0 },
      centerPos: { x: -10.0, y: 5.25, z: 1.0 },
      colliderId: 'col_door_2f_bedroom_west',
      closedYaw: 0,
      openYaw: -1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },
    {
      id: 'door_2f_bedroom_hall',
      name: '2F 卧室厅门',
      floor: 2,
      room: '2F 主卧室',
      hingePos: { x: -4.0, y: 4.0, z: 5.5 - half },
      centerPos: { x: -4.0, y: 5.25, z: 5.5 },
      colliderId: 'col_door_2f_bedroom_hall',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 + 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_2f_study_hall',
      name: '2F 书房大门',
      floor: 2,
      room: '2F 书房',
      hingePos: { x: 4.0, y: 4.0, z: 6.0 - half },
      centerPos: { x: 4.0, y: 5.25, z: 6.0 },
      colliderId: 'col_door_2f_study_hall',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 - 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_2f_bath_study',
      name: '2F 浴室书房连门',
      floor: 2,
      room: '2F 浴室',
      hingePos: { x: 10.0 - half, y: 4.0, z: 2.0 },
      centerPos: { x: 10.0, y: 5.25, z: 2.0 },
      colliderId: 'col_door_2f_bath_study',
      closedYaw: 0,
      openYaw: -1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },
    {
      id: 'door_2f_bath_north',
      name: '2F 浴室北门',
      floor: 2,
      room: '2F 浴室',
      hingePos: { x: 10.0 - half, y: 4.0, z: -5.0 },
      centerPos: { x: 10.0, y: 5.25, z: -5.0 },
      colliderId: 'col_door_2f_bath_north',
      closedYaw: 0,
      openYaw: 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },

    // 3F Doors (2)
    {
      id: 'door_3f_elec_west',
      name: '3F 配电室西门',
      floor: 3,
      room: '3F 配电室',
      hingePos: { x: 3.0, y: 8.0, z: -4.5 - half },
      centerPos: { x: 3.0, y: 9.25, z: -4.5 },
      colliderId: 'col_door_3f_elec_west',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 - 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_3f_elec_south',
      name: '3F 配电室南门',
      floor: 3,
      room: '3F 配电室',
      hingePos: { x: 7.5 - half, y: 8.0, z: 1.0 },
      centerPos: { x: 7.5, y: 9.25, z: 1.0 },
      colliderId: 'col_door_3f_elec_south',
      closedYaw: 0,
      openYaw: -1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },
  ];
}

function createDrawerDefs(): DrawerDef[] {
  return [
    {
      id: 'drawer_2f_bedroom_dresser',
      name: '卧室五斗柜抽屉',
      floor: 2,
      room: '2F 主卧室',
      cabinetBox: {
        minX: -6.15,
        maxX: -4.65,
        minY: 4.0,
        maxY: 5.05,
        minZ: 8.8,
        maxZ: 9.8,
      },
      drawerSize: { width: 1.24, height: 0.24, depth: 0.72 },
      closedPos: { x: -5.4, y: 4.82, z: 9.22 },
      openOffset: { x: 0, y: 0, z: -0.52 },
      itemAnchorClosed: { x: -5.4, y: 4.79, z: 9.2 },
      itemAnchorOpen: { x: -5.4, y: 4.79, z: 8.68 },
    },
    {
      id: 'drawer_2f_study_desk',
      name: '书房书桌抽屉',
      floor: 2,
      room: '2F 书房',
      cabinetBox: {
        minX: 5.3,
        maxX: 7.1,
        minY: 4.0,
        maxY: 4.98,
        minZ: 8.8,
        maxZ: 9.8,
      },
      drawerSize: { width: 1.12, height: 0.22, depth: 0.72 },
      closedPos: { x: 6.2, y: 4.76, z: 9.22 },
      openOffset: { x: 0, y: 0, z: -0.52 },
      itemAnchorClosed: { x: 6.2, y: 4.74, z: 9.2 },
      itemAnchorOpen: { x: 6.2, y: 4.74, z: 8.68 },
    },
  ];
}

function createHideSpotDefs(): HideSpotDef[] {
  return [
    // 1F Hiding Spots (3)
    {
      id: 'hide_1f_wardrobe_hall',
      name: '1F 大厅木衣柜',
      type: 'wardrobe',
      floor: 1,
      room: '1F 中央大厅',
      anchorPos: { x: 3.85, y: 1.15, z: -1.5 },
      insidePos: { x: 4.25, y: 0.0, z: -1.5 },
      lookYaw: Math.PI / 2,
      exitPos: { x: 3.1, y: 0.0, z: -1.5 },
      wardrobeCenter: { x: 4.35, y: 0.0, z: -1.5 },
      wardrobeRotY: -Math.PI / 2,
    },
    {
      id: 'hide_1f_wardrobe_storage',
      name: '1F 储藏室旧衣柜',
      type: 'wardrobe',
      floor: 1,
      room: '1F 储藏室',
      anchorPos: { x: -10.77, y: 1.15, z: -6.0 },
      insidePos: { x: -11.15, y: 0.0, z: -6.0 },
      lookYaw: -Math.PI / 2,
      exitPos: { x: -9.8, y: 0.0, z: -6.0 },
      wardrobeCenter: { x: -11.27, y: 0.0, z: -6.0 },
      wardrobeRotY: Math.PI / 2,
    },
    {
      id: 'hide_1f_table_kitchen',
      name: '1F 厨房重木餐桌下',
      type: 'under_furniture',
      floor: 1,
      room: '1F 厨房',
      anchorPos: { x: -8.0, y: 0.65, z: 4.5 },
      insidePos: { x: -8.0, y: 0.0, z: 4.5 },
      lookYaw: 0,
      exitPos: { x: -5.6, y: 0.0, z: 4.5 },
      zone: { minX: -9.3, maxX: -6.7, minZ: 3.7, maxZ: 5.3 },
      furnitureBox: {
        minX: -9.5,
        maxX: -6.5,
        minY: 1.15,
        maxY: 1.42,
        minZ: 3.5,
        maxZ: 5.5,
      },
    },

    // 2F Hiding Spots (3)
    {
      id: 'hide_2f_bed_bedroom',
      name: '2F 主卧室古木床',
      type: 'bed',
      floor: 2,
      room: '2F 主卧室',
      anchorPos: { x: -8.5, y: 4.55, z: 7.7 },
      insidePos: { x: -8.5, y: 4.26, z: 7.05 },
      lookYaw: 0,
      exitPos: { x: -8.5, y: 4.0, z: 5.55 },
      furnitureBox: {
        minX: -9.85,
        maxX: -7.15,
        minY: 4.46,
        maxY: 4.86,
        minZ: 6.45,
        maxZ: 8.95,
      },
    },
    {
      id: 'hide_2f_wardrobe_bedroom',
      name: '2F 卧室老衣柜',
      type: 'wardrobe',
      floor: 2,
      room: '2F 主卧室',
      anchorPos: { x: -10.77, y: 5.15, z: 4.2 },
      insidePos: { x: -11.15, y: 4.0, z: 4.2 },
      lookYaw: -Math.PI / 2,
      exitPos: { x: -9.8, y: 4.0, z: 4.2 },
      wardrobeCenter: { x: -11.27, y: 4.0, z: 4.2 },
      wardrobeRotY: Math.PI / 2,
    },
    {
      id: 'hide_2f_wardrobe_gallery',
      name: '2F 回廊立柜',
      type: 'wardrobe',
      floor: 2,
      room: '2F 中央回廊',
      anchorPos: { x: 0.0, y: 5.15, z: 8.78 },
      insidePos: { x: 0.0, y: 4.0, z: 9.18 },
      lookYaw: 0,
      exitPos: { x: 0.0, y: 4.0, z: 7.7 },
      wardrobeCenter: { x: 0.0, y: 4.0, z: 9.28 },
      wardrobeRotY: Math.PI,
    },

    // 3F Hiding Spots (2)
    {
      id: 'hide_3f_wardrobe_junk',
      name: '3F 阁楼旧木柜',
      type: 'wardrobe',
      floor: 3,
      room: '3F 阁楼杂物间',
      anchorPos: { x: -10.77, y: 9.15, z: -3.0 },
      insidePos: { x: -11.15, y: 8.0, z: -3.0 },
      lookYaw: -Math.PI / 2,
      exitPos: { x: -9.8, y: 8.0, z: -3.0 },
      wardrobeCenter: { x: -11.27, y: 8.0, z: -3.0 },
      wardrobeRotY: Math.PI / 2,
    },
    {
      id: 'hide_3f_table_attic',
      name: '3F 阁楼长木桌下',
      type: 'under_furniture',
      floor: 3,
      room: '3F 阁楼杂物间',
      anchorPos: { x: -1.0, y: 8.65, z: 6.5 },
      insidePos: { x: -1.0, y: 8.0, z: 6.5 },
      lookYaw: 0,
      exitPos: { x: -1.0, y: 8.0, z: 4.6 },
      zone: { minX: -2.4, maxX: 0.4, minZ: 5.7, maxZ: 7.3 },
      furnitureBox: {
        minX: -2.6,
        maxX: 0.6,
        minY: 9.16,
        maxY: 9.45,
        minZ: 5.5,
        maxZ: 7.5,
      },
    },
  ];
}

function createItemSpawns(drawers: DrawerDef[]): ItemSpawnSpot[] {
  const bedroomDresser = drawers.find((d) => d.id === 'drawer_2f_bedroom_dresser')!;
  const studyDesk = drawers.find((d) => d.id === 'drawer_2f_study_desk')!;

  return [
    // Crowbar (1F Kitchen & Storage, 3 unlocked spots)
    {
      id: 'spawn_crowbar_kitchen_counter',
      floor: 1,
      room: '1F 厨房',
      allowedItems: ['crowbar'],
      position: { x: -10.8, y: 0.95, z: 7.2 },
    },
    {
      id: 'spawn_crowbar_kitchen_shelf',
      floor: 1,
      room: '1F 厨房',
      allowedItems: ['crowbar'],
      position: { x: -5.2, y: 0.95, z: 8.2 },
    },
    {
      id: 'spawn_crowbar_storage_crate',
      floor: 1,
      room: '1F 储藏室',
      allowedItems: ['crowbar'],
      position: { x: -10.5, y: 0.95, z: -8.5 },
    },

    // Fuse (2F Drawers & Bathroom Vanity, 3 unlocked spots)
    {
      id: 'spawn_fuse_bedroom_dresser',
      floor: 2,
      room: '2F 主卧室',
      allowedItems: ['fuse'],
      position: { ...bedroomDresser.itemAnchorClosed },
      drawerId: bedroomDresser.id,
    },
    {
      id: 'spawn_fuse_study_desk',
      floor: 2,
      room: '2F 书房',
      allowedItems: ['fuse'],
      position: { ...studyDesk.itemAnchorClosed },
      drawerId: studyDesk.id,
    },
    {
      id: 'spawn_fuse_bath_vanity',
      floor: 2,
      room: '2F 浴室',
      allowedItems: ['fuse'],
      position: { x: 11.2, y: 4.95, z: -1.5 },
    },

    // Bolt Cutters (3F Attic Tool Area, 3 unlocked spots)
    {
      id: 'spawn_cutters_bench_1',
      floor: 3,
      room: '3F 阁楼工具区',
      allowedItems: ['bolt_cutters'],
      position: { x: 10.8, y: 8.95, z: 4.0 },
    },
    {
      id: 'spawn_cutters_bench_2',
      floor: 3,
      room: '3F 阁楼工具区',
      allowedItems: ['bolt_cutters'],
      position: { x: 10.8, y: 8.95, z: 8.2 },
    },
    {
      id: 'spawn_cutters_shelf',
      floor: 3,
      room: '3F 阁楼工具区',
      allowedItems: ['bolt_cutters'],
      position: { x: 5.5, y: 8.95, z: 8.5 },
    },

    // Exit Key (Inside 2F Study Sealed Crate, requires crowbar to pry open)
    {
      id: 'spawn_exit_key_crate',
      floor: 2,
      room: '2F 书房',
      allowedItems: ['exit_key'],
      position: { x: 9.5, y: 4.55, z: 7.8 },
      requiresCrateOpen: true,
    },
  ];
}

function createWaypoints(): WaypointNode[] {
  const nodes: WaypointNode[] = [
    // ================= 1F (y = 0.0) =================
    {
      id: 'wp_1f_foyer',
      floor: 1,
      room: '1F 大门前厅',
      x: 0.0,
      y: 0.0,
      z: 6.4,
      neighbors: ['wp_1f_south_west', 'wp_1f_hall_center', 'wp_1f_south_stair'],
    },
    {
      id: 'wp_1f_south_west',
      floor: 1,
      room: '1F 大门前厅',
      x: -2.0,
      y: 0.0,
      z: 6.0,
      neighbors: ['wp_1f_foyer', 'wp_1f_door_kitchen_lobby', 'wp_1f_hall_center'],
    },
    {
      id: 'wp_1f_south_stair',
      floor: 1,
      room: '1F 大门前厅',
      x: 5.0,
      y: 0.0,
      z: 5.2,
      neighbors: ['wp_1f_foyer', 'wp_1f_stair_entry', 'wp_1f_south_east'],
    },
    {
      id: 'wp_1f_hall_center',
      floor: 1,
      room: '1F 中央大厅',
      x: 0.5,
      y: 0.0,
      z: 2.2,
      neighbors: [
        'wp_1f_foyer',
        'wp_1f_south_west',
        'wp_1f_stair_entry',
        'wp_1f_hall_west',
        'wp_1f_hall_wardrobe',
      ],
    },
    {
      id: 'wp_1f_hall_west',
      floor: 1,
      room: '1F 中央大厅',
      x: -1.8,
      y: 0.0,
      z: -1.5,
      neighbors: ['wp_1f_hall_center', 'wp_1f_hall_wardrobe', 'wp_1f_north_west_hall'],
    },
    {
      id: 'wp_1f_hall_wardrobe',
      floor: 1,
      room: '1F 中央大厅',
      x: 2.2,
      y: 0.0,
      z: -1.5,
      neighbors: ['wp_1f_hall_center', 'wp_1f_hall_west', 'wp_1f_north_mid'],
    },
    {
      id: 'wp_1f_north_west_hall',
      floor: 1,
      room: '1F 北回廊',
      x: -1.8,
      y: 0.0,
      z: -6.0,
      neighbors: ['wp_1f_hall_west', 'wp_1f_door_storage_north', 'wp_1f_north_mid'],
    },
    {
      id: 'wp_1f_north_mid',
      floor: 1,
      room: '1F 北回廊',
      x: 1.8,
      y: 0.0,
      z: -8.3,
      neighbors: ['wp_1f_north_west_hall', 'wp_1f_hall_wardrobe', 'wp_1f_north_east'],
    },
    {
      id: 'wp_1f_north_east',
      floor: 1,
      room: '1F 东侧厅廊',
      x: 9.5,
      y: 0.0,
      z: -8.3,
      neighbors: ['wp_1f_north_mid', 'wp_1f_east_mid'],
    },
    {
      id: 'wp_1f_east_mid',
      floor: 1,
      room: '1F 东侧厅廊',
      x: 9.5,
      y: 0.0,
      z: -2.0,
      neighbors: ['wp_1f_north_east', 'wp_1f_south_east'],
    },
    {
      id: 'wp_1f_south_east',
      floor: 1,
      room: '1F 东侧厅廊',
      x: 9.5,
      y: 0.0,
      z: 4.5,
      neighbors: ['wp_1f_east_mid', 'wp_1f_south_stair', 'wp_1f_stair_entry'],
    },

    // 1F Kitchen & Storage
    {
      id: 'wp_1f_door_kitchen_lobby',
      floor: 1,
      room: '1F 厨房',
      x: -4.0,
      y: 0.0,
      z: 6.0,
      doorId: 'door_1f_kitchen_lobby',
      neighbors: ['wp_1f_south_west', 'wp_1f_kitchen_se'],
    },
    {
      id: 'wp_1f_kitchen_se',
      floor: 1,
      room: '1F 厨房',
      x: -5.4,
      y: 0.0,
      z: 6.0,
      neighbors: ['wp_1f_door_kitchen_lobby', 'wp_1f_kitchen_ne'],
    },
    {
      id: 'wp_1f_kitchen_ne',
      floor: 1,
      room: '1F 厨房',
      x: -5.4,
      y: 0.0,
      z: 1.2,
      neighbors: ['wp_1f_kitchen_se', 'wp_1f_kitchen_north', 'wp_1f_kitchen_nw'],
    },
    {
      id: 'wp_1f_kitchen_nw',
      floor: 1,
      room: '1F 厨房',
      x: -10.0,
      y: 0.0,
      z: 1.2,
      neighbors: ['wp_1f_kitchen_ne', 'wp_1f_kitchen_north'],
    },
    {
      id: 'wp_1f_kitchen_north',
      floor: 1,
      room: '1F 厨房',
      x: -8.0,
      y: 0.0,
      z: 0.2,
      neighbors: ['wp_1f_kitchen_ne', 'wp_1f_kitchen_nw', 'wp_1f_door_kitchen_storage'],
    },
    {
      id: 'wp_1f_door_kitchen_storage',
      floor: 1,
      room: '1F 储藏室',
      x: -8.0,
      y: 0.0,
      z: -2.0,
      doorId: 'door_1f_kitchen_storage',
      neighbors: ['wp_1f_kitchen_north', 'wp_1f_storage_south'],
    },
    {
      id: 'wp_1f_storage_south',
      floor: 1,
      room: '1F 储藏室',
      x: -8.0,
      y: 0.0,
      z: -3.6,
      neighbors: ['wp_1f_door_kitchen_storage', 'wp_1f_storage_center'],
    },
    {
      id: 'wp_1f_storage_center',
      floor: 1,
      room: '1F 储藏室',
      x: -8.0,
      y: 0.0,
      z: -6.0,
      neighbors: ['wp_1f_storage_south', 'wp_1f_door_storage_north'],
    },
    {
      id: 'wp_1f_door_storage_north',
      floor: 1,
      room: '1F 储藏室',
      x: -4.0,
      y: 0.0,
      z: -6.0,
      doorId: 'door_1f_storage_north',
      neighbors: ['wp_1f_storage_center', 'wp_1f_north_west_hall'],
    },

    // 1F -> 2F Staircase
    {
      id: 'wp_1f_stair_entry',
      floor: 1,
      room: '1F 中央大厅',
      x: 6.5,
      y: 0.0,
      z: 2.2,
      neighbors: ['wp_1f_hall_center', 'wp_1f_south_stair', 'wp_1f_south_east', 'wp_1f_stair_bot'],
    },
    {
      id: 'wp_1f_stair_bot',
      floor: 1,
      room: '1F-2F 主楼梯',
      x: 6.5,
      y: 0.0,
      z: 1.0,
      isStair: true,
      neighbors: ['wp_1f_stair_entry', 'wp_1f_stair_mid'],
    },
    {
      id: 'wp_1f_stair_mid',
      floor: 2,
      room: '1F-2F 主楼梯',
      x: 6.5,
      y: 2.0,
      z: -3.0,
      isStair: true,
      neighbors: ['wp_1f_stair_bot', 'wp_2f_stair_top'],
    },

    // ================= 2F (y = 4.0) =================
    {
      id: 'wp_2f_stair_top',
      floor: 2,
      room: '1F-2F 主楼梯',
      x: 6.5,
      y: 4.0,
      z: -7.0,
      isStair: true,
      neighbors: ['wp_1f_stair_mid', 'wp_2f_ne_landing'],
    },
    {
      id: 'wp_2f_ne_landing',
      floor: 2,
      room: '2F 北回廊',
      x: 6.5,
      y: 4.0,
      z: -8.5,
      neighbors: ['wp_2f_stair_top', 'wp_2f_ne_corner', 'wp_2f_north_center'],
    },
    {
      id: 'wp_2f_ne_corner',
      floor: 2,
      room: '2F 北回廊',
      x: 10.0,
      y: 4.0,
      z: -8.5,
      neighbors: ['wp_2f_ne_landing', 'wp_2f_ne_bath_approach'],
    },
    {
      id: 'wp_2f_ne_bath_approach',
      floor: 2,
      room: '2F 北回廊',
      x: 10.0,
      y: 4.0,
      z: -6.6,
      neighbors: ['wp_2f_ne_corner', 'wp_2f_door_bath_north'],
    },
    {
      id: 'wp_2f_north_center',
      floor: 2,
      room: '2F 北回廊',
      x: 1.0,
      y: 4.0,
      z: -8.5,
      neighbors: ['wp_2f_ne_landing', 'wp_2f_nw_stair_entry', 'wp_2f_gallery_north'],
    },
    {
      id: 'wp_2f_nw_stair_entry',
      floor: 2,
      room: '2F 北回廊',
      x: -6.5,
      y: 4.0,
      z: -8.5,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_2f_north_center', 'wp_2f_nw_corner', 'wp_2f_stair_bot'],
    },
    {
      id: 'wp_2f_nw_corner',
      floor: 2,
      room: '2F 北回廊',
      x: -10.0,
      y: 4.0,
      z: -8.5,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_2f_nw_stair_entry', 'wp_2f_west_corr_mid'],
    },
    {
      id: 'wp_2f_west_corr_mid',
      floor: 2,
      room: '2F 西走廊',
      x: -10.0,
      y: 4.0,
      z: -3.0,
      neighbors: ['wp_2f_nw_corner', 'wp_2f_west_corr_south'],
    },
    {
      id: 'wp_2f_west_corr_south',
      floor: 2,
      room: '2F 西走廊',
      x: -10.0,
      y: 4.0,
      z: -0.5,
      neighbors: ['wp_2f_west_corr_mid', 'wp_2f_door_bedroom_west'],
    },

    // 2F Center Gallery & South Hall
    {
      id: 'wp_2f_gallery_north',
      floor: 2,
      room: '2F 中央回廊',
      x: 1.0,
      y: 4.0,
      z: -5.0,
      neighbors: ['wp_2f_north_center', 'wp_2f_gallery_center'],
    },
    {
      id: 'wp_2f_gallery_center',
      floor: 2,
      room: '2F 中央回廊',
      x: 0.0,
      y: 4.0,
      z: -1.5,
      neighbors: ['wp_2f_gallery_north', 'wp_2f_south_hall_north'],
    },
    {
      id: 'wp_2f_south_hall_north',
      floor: 2,
      room: '2F 中央回廊',
      x: 0.0,
      y: 4.0,
      z: 2.8,
      neighbors: [
        'wp_2f_gallery_center',
        'wp_2f_south_hall_mid',
        'wp_2f_south_hall_west',
        'wp_2f_south_hall_east',
      ],
    },
    {
      id: 'wp_2f_south_hall_mid',
      floor: 2,
      room: '2F 中央回廊',
      x: 0.0,
      y: 4.0,
      z: 6.0,
      neighbors: ['wp_2f_south_hall_north', 'wp_2f_south_hall_west', 'wp_2f_south_hall_east'],
    },
    {
      id: 'wp_2f_south_hall_west',
      floor: 2,
      room: '2F 中央回廊',
      x: -2.2,
      y: 4.0,
      z: 5.5,
      neighbors: ['wp_2f_south_hall_north', 'wp_2f_south_hall_mid', 'wp_2f_door_bedroom_hall'],
    },
    {
      id: 'wp_2f_south_hall_east',
      floor: 2,
      room: '2F 中央回廊',
      x: 2.2,
      y: 4.0,
      z: 6.0,
      neighbors: ['wp_2f_south_hall_north', 'wp_2f_south_hall_mid', 'wp_2f_door_study_hall'],
    },

    // 2F Master Bedroom
    {
      id: 'wp_2f_door_bedroom_west',
      floor: 2,
      room: '2F 主卧室',
      x: -10.0,
      y: 4.0,
      z: 1.0,
      doorId: 'door_2f_bedroom_west',
      neighbors: ['wp_2f_west_corr_south', 'wp_2f_bedroom_nw'],
    },
    {
      id: 'wp_2f_bedroom_nw',
      floor: 2,
      room: '2F 主卧室',
      x: -10.0,
      y: 4.0,
      z: 2.5,
      neighbors: ['wp_2f_door_bedroom_west', 'wp_2f_bedroom_center'],
    },
    {
      id: 'wp_2f_bedroom_center',
      floor: 2,
      room: '2F 主卧室',
      x: -7.5,
      y: 4.0,
      z: 4.2,
      neighbors: ['wp_2f_bedroom_nw', 'wp_2f_bedroom_east'],
    },
    {
      id: 'wp_2f_bedroom_east',
      floor: 2,
      room: '2F 主卧室',
      x: -5.6,
      y: 4.0,
      z: 5.5,
      neighbors: ['wp_2f_bedroom_center', 'wp_2f_door_bedroom_hall'],
    },
    {
      id: 'wp_2f_door_bedroom_hall',
      floor: 2,
      room: '2F 主卧室',
      x: -4.0,
      y: 4.0,
      z: 5.5,
      doorId: 'door_2f_bedroom_hall',
      neighbors: ['wp_2f_bedroom_east', 'wp_2f_south_hall_west'],
    },

    // 2F Bathroom
    {
      id: 'wp_2f_door_bath_north',
      floor: 2,
      room: '2F 浴室',
      x: 10.0,
      y: 4.0,
      z: -5.0,
      doorId: 'door_2f_bath_north',
      neighbors: ['wp_2f_ne_bath_approach', 'wp_2f_bath_center'],
    },
    {
      id: 'wp_2f_bath_center',
      floor: 2,
      room: '2F 浴室',
      x: 9.95,
      y: 4.0,
      z: -1.5,
      neighbors: ['wp_2f_door_bath_north', 'wp_2f_door_bath_study'],
    },
    {
      id: 'wp_2f_door_bath_study',
      floor: 2,
      room: '2F 浴室',
      x: 10.0,
      y: 4.0,
      z: 2.0,
      doorId: 'door_2f_bath_study',
      neighbors: ['wp_2f_bath_center', 'wp_2f_study_ne'],
    },

    // 2F Study
    {
      id: 'wp_2f_study_ne',
      floor: 2,
      room: '2F 书房',
      x: 10.0,
      y: 4.0,
      z: 4.0,
      neighbors: ['wp_2f_door_bath_study', 'wp_2f_study_center'],
    },
    {
      id: 'wp_2f_study_center',
      floor: 2,
      room: '2F 书房',
      x: 7.0,
      y: 4.0,
      z: 6.0,
      neighbors: ['wp_2f_study_ne', 'wp_2f_door_study_hall'],
    },
    {
      id: 'wp_2f_door_study_hall',
      floor: 2,
      room: '2F 书房',
      x: 4.0,
      y: 4.0,
      z: 6.0,
      doorId: 'door_2f_study_hall',
      neighbors: ['wp_2f_study_center', 'wp_2f_south_hall_east'],
    },

    // 2F -> 3F Staircase
    {
      id: 'wp_2f_stair_bot',
      floor: 2,
      room: '2F-3F 阁楼楼梯',
      x: -6.5,
      y: 4.0,
      z: -7.0,
      isStair: true,
      neighbors: ['wp_2f_nw_stair_entry', 'wp_2f_stair_mid'],
    },
    {
      id: 'wp_2f_stair_mid',
      floor: 3,
      room: '2F-3F 阁楼楼梯',
      x: -6.5,
      y: 6.0,
      z: -3.0,
      isStair: true,
      neighbors: ['wp_2f_stair_bot', 'wp_3f_stair_top'],
    },

    // ================= 3F (y = 8.0) =================
    {
      id: 'wp_3f_stair_top',
      floor: 3,
      room: '2F-3F 阁楼楼梯',
      x: -6.5,
      y: 8.0,
      z: 1.0,
      isStair: true,
      neighbors: ['wp_2f_stair_mid', 'wp_3f_sw_landing'],
    },
    {
      id: 'wp_3f_sw_landing',
      floor: 3,
      room: '3F 楼梯平台',
      x: -6.5,
      y: 8.0,
      z: 2.8,
      neighbors: ['wp_3f_stair_top', 'wp_3f_west_south', 'wp_3f_junk_center', 'wp_3f_junk_sw'],
    },
    {
      id: 'wp_3f_west_south',
      floor: 3,
      room: '3F 楼梯平台',
      x: -9.4,
      y: 8.0,
      z: 2.8,
      neighbors: ['wp_3f_sw_landing', 'wp_3f_west_mid'],
    },
    {
      id: 'wp_3f_west_mid',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -9.4,
      y: 8.0,
      z: -3.0,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_3f_west_south', 'wp_3f_nw_corner'],
    },
    {
      id: 'wp_3f_nw_corner',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -9.4,
      y: 8.0,
      z: -8.7,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_3f_west_mid', 'wp_3f_north_mid'],
    },
    {
      id: 'wp_3f_north_mid',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -1.0,
      y: 8.0,
      z: -8.7,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_3f_nw_corner', 'wp_3f_junk_north'],
    },
    {
      id: 'wp_3f_junk_north',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -1.0,
      y: 8.0,
      z: -4.5,
      neighbors: ['wp_3f_north_mid', 'wp_3f_junk_center', 'wp_3f_door_elec_west'],
    },
    {
      id: 'wp_3f_junk_center',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -1.0,
      y: 8.0,
      z: 2.8,
      neighbors: [
        'wp_3f_junk_north',
        'wp_3f_sw_landing',
        'wp_3f_junk_sw',
        'wp_3f_junk_east_arch',
      ],
    },
    {
      id: 'wp_3f_junk_sw',
      floor: 3,
      room: '3F 楼梯平台',
      x: -4.0,
      y: 8.0,
      z: 5.5,
      neighbors: ['wp_3f_sw_landing', 'wp_3f_junk_center', 'wp_3f_junk_south_west'],
    },
    {
      id: 'wp_3f_junk_south_west',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: -4.0,
      y: 8.0,
      z: 8.7,
      neighbors: ['wp_3f_junk_sw', 'wp_3f_junk_south_east'],
    },
    {
      id: 'wp_3f_junk_south_east',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: 1.7,
      y: 8.0,
      z: 8.7,
      neighbors: ['wp_3f_junk_south_west', 'wp_3f_junk_east_arch'],
    },
    {
      id: 'wp_3f_junk_east_arch',
      floor: 3,
      room: '3F 阁楼杂物间',
      x: 1.7,
      y: 8.0,
      z: 5.5,
      neighbors: ['wp_3f_junk_center', 'wp_3f_junk_south_east', 'wp_3f_arch_attic'],
    },
    {
      id: 'wp_3f_arch_attic',
      floor: 3,
      room: '3F 阁楼工具区',
      x: 3.0,
      y: 8.0,
      z: 5.5,
      neighbors: ['wp_3f_junk_east_arch', 'wp_3f_attic_west'],
    },

    // 3F Electrical Room
    {
      id: 'wp_3f_door_elec_west',
      floor: 3,
      room: '3F 配电室',
      x: 3.0,
      y: 8.0,
      z: -4.5,
      doorId: 'door_3f_elec_west',
      neighbors: ['wp_3f_junk_north', 'wp_3f_elec_center'],
    },
    {
      id: 'wp_3f_elec_center',
      floor: 3,
      room: '3F 配电室',
      x: 7.5,
      y: 8.0,
      z: -4.5,
      stalkerSpawnCandidate: true,
      neighbors: ['wp_3f_door_elec_west', 'wp_3f_elec_breaker', 'wp_3f_door_elec_south'],
    },
    {
      id: 'wp_3f_elec_breaker',
      floor: 3,
      room: '3F 配电室',
      x: 7.8,
      y: 8.0,
      z: -8.0,
      neighbors: ['wp_3f_elec_center'],
    },
    {
      id: 'wp_3f_door_elec_south',
      floor: 3,
      room: '3F 配电室',
      x: 7.5,
      y: 8.0,
      z: 1.0,
      doorId: 'door_3f_elec_south',
      neighbors: ['wp_3f_elec_center', 'wp_3f_attic_north'],
    },

    // 3F Attic Tool Area
    {
      id: 'wp_3f_attic_north',
      floor: 3,
      room: '3F 阁楼工具区',
      x: 7.5,
      y: 8.0,
      z: 3.5,
      neighbors: ['wp_3f_door_elec_south', 'wp_3f_attic_center', 'wp_3f_attic_west'],
    },
    {
      id: 'wp_3f_attic_center',
      floor: 3,
      room: '3F 阁楼工具区',
      x: 7.5,
      y: 8.0,
      z: 5.8,
      neighbors: ['wp_3f_attic_north', 'wp_3f_attic_west'],
    },
    {
      id: 'wp_3f_attic_west',
      floor: 3,
      room: '3F 阁楼工具区',
      x: 4.6,
      y: 8.0,
      z: 5.5,
      neighbors: ['wp_3f_arch_attic', 'wp_3f_attic_north', 'wp_3f_attic_center'],
    },
  ];

  return nodes;
}

export function buildManorLayoutData(): ManorLayoutData {
  const floorSlabs = createFloorSlabs();
  const slopes = createSlopes();
  const doors = createDoorDefs();
  const drawers = createDrawerDefs();
  const hideSpots = createHideSpotDefs();
  const itemSpawns = createItemSpawns(drawers);
  const waypoints = createWaypoints();

  const wallMeshes: WallSegmentDef[] = [];
  const railingMeshes: WallSegmentDef[] = [];
  const staticColliders: ColliderBox[] = [];
  const propBoxes: PropBoxDef[] = [];

  const addWall = (
    id: string,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
    minZ: number,
    maxZ: number,
    material: WallMaterialKey,
    colliderMaxY?: number
  ) => {
    wallMeshes.push({ id, minX, maxX, minY, maxY, minZ, maxZ, material });
    staticColliders.push({
      id: `col_${id}`,
      minX,
      maxX,
      minY,
      maxY: colliderMaxY ?? maxY,
      minZ,
      maxZ,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    });
  };

  /** Add a wall segment along X (constant Z) with one doorway opening */
  const addWallAlongXWithDoor = (
    baseId: string,
    zCenter: number,
    xStart: number,
    xEnd: number,
    floorY: number,
    wallTopY: number,
    doorX: number,
    doorWidth: number,
    doorHeight: number,
    material: WallMaterialKey
  ) => {
    const zMin = zCenter - WALL_HALF;
    const zMax = zCenter + WALL_HALF;
    const openMin = doorX - doorWidth / 2;
    const openMax = doorX + doorWidth / 2;

    if (openMin > xStart + 0.02) {
      addWall(`${baseId}_left`, xStart, openMin, floorY, wallTopY, zMin, zMax, material);
    }
    if (xEnd > openMax + 0.02) {
      addWall(`${baseId}_right`, openMax, xEnd, floorY, wallTopY, zMin, zMax, material);
    }
    if (wallTopY > floorY + doorHeight + 0.02) {
      addWall(
        `${baseId}_transom`,
        openMin,
        openMax,
        floorY + doorHeight,
        wallTopY,
        zMin,
        zMax,
        material
      );
    }
  };

  /** Add a wall segment along Z (constant X) with one doorway opening */
  const addWallAlongZWithDoor = (
    baseId: string,
    xCenter: number,
    zStart: number,
    zEnd: number,
    floorY: number,
    wallTopY: number,
    doorZ: number,
    doorWidth: number,
    doorHeight: number,
    material: WallMaterialKey
  ) => {
    const xMin = xCenter - WALL_HALF;
    const xMax = xCenter + WALL_HALF;
    const openMin = doorZ - doorWidth / 2;
    const openMax = doorZ + doorWidth / 2;

    if (openMin > zStart + 0.02) {
      addWall(`${baseId}_north`, xMin, xMax, floorY, wallTopY, zStart, openMin, material);
    }
    if (zEnd > openMax + 0.02) {
      addWall(`${baseId}_south`, xMin, xMax, floorY, wallTopY, openMax, zEnd, material);
    }
    if (wallTopY > floorY + doorHeight + 0.02) {
      addWall(
        `${baseId}_transom`,
        xMin,
        xMax,
        floorY + doorHeight,
        wallTopY,
        openMin,
        openMax,
        material
      );
    }
  };

  const addRailing = (
    id: string,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
    minZ: number,
    maxZ: number
  ) => {
    railingMeshes.push({ id, minX, maxX, minY, maxY, minZ, maxZ, material: 'darkOak' });
    staticColliders.push({
      id: `col_${id}`,
      minX,
      maxX,
      minY,
      maxY,
      minZ,
      maxZ,
      blocksVision: false,
      enabled: true,
      tag: 'railing',
    });
  };

  const addProp = (prop: PropBoxDef) => {
    propBoxes.push(prop);
    if (prop.collider) {
      staticColliders.push({
        id: `col_${prop.id}`,
        minX: prop.minX,
        maxX: prop.maxX,
        minY: prop.minY,
        maxY: prop.maxY,
        minZ: prop.minZ,
        maxZ: prop.maxZ,
        blocksVision: prop.blocksVision,
        enabled: true,
        tag: prop.tag ?? 'furniture',
      });
    }
  };

  // =========================================================================
  // 1. OUTER PERIMETER WALLS (thickness 0.3, interior [-11.85, +11.85] x [-9.85, +9.85])
  // =========================================================================
  // Single clean full-height perimeter colliders across all 3 stories
  staticColliders.push(
    {
      id: 'col_outer_west',
      minX: -12.15,
      maxX: -11.85,
      minY: -0.2,
      maxY: 11.8,
      minZ: -10.15,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_east',
      minX: 11.85,
      maxX: 12.15,
      minY: -0.2,
      maxY: 11.8,
      minZ: -10.15,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_north',
      minX: -12.15,
      maxX: 12.15,
      minY: -0.2,
      maxY: 11.8,
      minZ: -10.15,
      maxZ: -9.85,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_south_west',
      minX: -12.15,
      maxX: -1.0,
      minY: -0.2,
      maxY: 11.8,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_south_east',
      minX: 1.0,
      maxX: 12.15,
      minY: -0.2,
      maxY: 11.8,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_south_above_exit',
      minX: -1.0,
      maxX: 1.0,
      minY: 2.78,
      maxY: 11.8,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    }
  );

  // Visual outer perimeter segments split per floor so 1F/2F get wallpaper, 2F Bath gets tile, 3F gets attic planks
  const floorBands: Array<{ floor: FloorNumber; minY: number; maxY: number; mat: WallMaterialKey }> = [
    { floor: 1, minY: -0.2, maxY: 4.0, mat: 'wallpaper' },
    { floor: 2, minY: 4.0, maxY: 8.0, mat: 'wallpaper' },
    { floor: 3, minY: 8.0, maxY: 11.8, mat: 'atticWall' },
  ];

  for (const band of floorBands) {
    wallMeshes.push(
      {
        id: `outer_west_f${band.floor}`,
        minX: -12.15,
        maxX: -11.85,
        minY: band.minY,
        maxY: band.maxY,
        minZ: -10.15,
        maxZ: 10.15,
        material: band.mat,
      },
      {
        id: `outer_north_f${band.floor}`,
        minX: -11.85,
        maxX: 11.85,
        minY: band.minY,
        maxY: band.maxY,
        minZ: -10.15,
        maxZ: -9.85,
        material: band.mat,
      }
    );

    if (band.floor === 1) {
      // Leave real exit doorway opening at x in [-1.0, +1.0], y in [0, 2.78]
      wallMeshes.push(
        {
          id: 'outer_south_f1_west',
          minX: -11.85,
          maxX: -1.0,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: band.mat,
        },
        {
          id: 'outer_south_f1_east',
          minX: 1.0,
          maxX: 11.85,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: band.mat,
        },
        {
          id: 'outer_south_f1_header',
          minX: -1.0,
          maxX: 1.0,
          minY: 2.78,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: band.mat,
        }
      );
    } else {
      wallMeshes.push({
        id: `outer_south_f${band.floor}`,
        minX: -11.85,
        maxX: 11.85,
        minY: band.minY,
        maxY: band.maxY,
        minZ: 9.85,
        maxZ: 10.15,
        material: band.mat,
      });
    }

    if (band.floor === 2) {
      // Split 2F East wall so 2F Bathroom (z in [-5, +2]) shows cracked bathroom tiles
      wallMeshes.push(
        {
          id: 'outer_east_f2_north',
          minX: 11.85,
          maxX: 12.15,
          minY: band.minY,
          maxY: band.maxY,
          minZ: -10.15,
          maxZ: -5.0,
          material: 'wallpaper',
        },
        {
          id: 'outer_east_f2_bath',
          minX: 11.85,
          maxX: 12.15,
          minY: band.minY,
          maxY: band.maxY,
          minZ: -5.0,
          maxZ: 2.0,
          material: 'bathroomWall',
        },
        {
          id: 'outer_east_f2_south',
          minX: 11.85,
          maxX: 12.15,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 2.0,
          maxZ: 10.15,
          material: 'wallpaper',
        }
      );
    } else {
      wallMeshes.push({
        id: `outer_east_f${band.floor}`,
        minX: 11.85,
        maxX: 12.15,
        minY: band.minY,
        maxY: band.maxY,
        minZ: -10.15,
        maxZ: 10.15,
        material: band.mat,
      });
    }
  }

  // =========================================================================
  // 2. INTER-FLOOR SLAB VISION BLOCKERS (strictly below upper floor y so zero snagging)
  // =========================================================================
  // 2F slab vision blockers: y in [3.82, 3.94], omit 1F->2F stairwell x in [5, 8], z in [-7.4, 1.5]
  staticColliders.push(
    {
      id: 'col_slab_2f_west',
      minX: -12,
      maxX: 5.0,
      minY: 3.82,
      maxY: 3.94,
      minZ: -10,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_2f_east',
      minX: 8.0,
      maxX: 12,
      minY: 3.82,
      maxY: 3.94,
      minZ: -10,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_2f_north',
      minX: 5.0,
      maxX: 8.0,
      minY: 3.82,
      maxY: 3.94,
      minZ: -10,
      maxZ: -7.4,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_2f_south',
      minX: 5.0,
      maxX: 8.0,
      minY: 3.82,
      maxY: 3.94,
      minZ: 1.5,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    }
  );

  // 3F slab vision blockers: y in [7.82, 7.94], omit 2F->3F stairwell x in [-8, -5], z in [-7.5, 1.4]
  staticColliders.push(
    {
      id: 'col_slab_3f_west',
      minX: -12,
      maxX: -8.0,
      minY: 7.82,
      maxY: 7.94,
      minZ: -10,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_3f_east',
      minX: -5.0,
      maxX: 12,
      minY: 7.82,
      maxY: 7.94,
      minZ: -10,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_3f_north',
      minX: -8.0,
      maxX: -5.0,
      minY: 7.82,
      maxY: 7.94,
      minZ: -10,
      maxZ: -7.5,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_slab_3f_south',
      minX: -8.0,
      maxX: -5.0,
      minY: 7.82,
      maxY: 7.94,
      minZ: 1.4,
      maxZ: 10,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    }
  );

  // =========================================================================
  // 3. 1F INTERIOR WALLS (y = 0.0 .. 3.8)
  // =========================================================================
  // Kitchen East Wall (x = -4.0, z in [-2.0, +9.85]), door at z = +6.0
  addWallAlongZWithDoor(
    'w_1f_kitchen_east',
    -4.0,
    -2.0,
    9.85,
    0.0,
    3.8,
    6.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // Kitchen/Storage Divider Wall (z = -2.0, x in [-11.85, -4.0]), door at x = -8.0
  addWallAlongXWithDoor(
    'w_1f_kitchen_north',
    -2.0,
    -11.85,
    -4.0,
    0.0,
    3.8,
    -8.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // Storage East Wall (x = -4.0, z in [-9.85, -2.0]), door at z = -6.0
  addWallAlongZWithDoor(
    'w_1f_storage_east',
    -4.0,
    -9.85,
    -2.0,
    0.0,
    3.8,
    -6.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // 1F->2F Stairwell Enclosure: West (x=5), East (x=8), North (z=-7); South (z=+1) OPEN!
  // Side colliders reach 4.0 so zero vertical seam with 2F railings; North collider caps at 3.55 so climbing exit never snags!
  addWall('w_1f_stair_west', 5.0 - WALL_HALF, 5.0 + WALL_HALF, 0.0, 3.8, -7.12, 1.0, 'wallpaper', 4.0);
  addWall('w_1f_stair_east', 8.0 - WALL_HALF, 8.0 + WALL_HALF, 0.0, 3.8, -7.12, 1.0, 'wallpaper', 4.0);
  addWall(
    'w_1f_stair_north',
    4.88,
    8.12,
    0.0,
    3.8,
    -7.0 - WALL_HALF,
    -7.0 + WALL_HALF,
    'wallpaper',
    3.55
  );

  // =========================================================================
  // 4. 2F INTERIOR WALLS & RAILINGS (y = 4.0 .. 7.8)
  // =========================================================================
  // 2F Master Bedroom North Wall (z = +1.0, x in [-11.85, -8.0] with door at x = -10.0)
  addWallAlongXWithDoor(
    'w_2f_bedroom_north_west',
    1.0,
    -11.85,
    -8.0,
    4.0,
    7.8,
    -10.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );
  // 2F->3F Stairwell South Wall (also Bedroom North Wall for x in [-8.0, -5.0]): collider caps at 7.55 for snag-free climb exit!
  addWall(
    'w_2f_stair_south',
    -8.0,
    -5.0,
    4.0,
    7.8,
    1.0 - WALL_HALF,
    1.0 + WALL_HALF,
    'wallpaper',
    7.55
  );
  // Bedroom North Wall east stub (x in [-5.0, -4.0])
  addWall('w_2f_bedroom_north_east', -5.0, -4.0, 4.0, 7.8, 1.0 - WALL_HALF, 1.0 + WALL_HALF, 'wallpaper');

  // 2F->3F Stairwell Side Walls: West (x = -8.0) & East (x = -5.0), z in [-7.0, +1.0]; North (z=-7.0) OPEN!
  addWall('w_2f_stair_west', -8.0 - WALL_HALF, -8.0 + WALL_HALF, 4.0, 7.8, -7.0, 1.12, 'wallpaper', 8.0);
  addWall('w_2f_stair_east', -5.0 - WALL_HALF, -5.0 + WALL_HALF, 4.0, 7.8, -7.0, 1.12, 'wallpaper', 8.0);

  // 2F Master Bedroom East Wall (x = -4.0, z in [+1.0, +9.85]), door at z = +5.5
  addWallAlongZWithDoor(
    'w_2f_bedroom_east',
    -4.0,
    1.0,
    9.85,
    4.0,
    7.8,
    5.5,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // 2F Study West Wall (x = +4.0, z in [+2.0, +9.85]), door at z = +6.0
  addWallAlongZWithDoor(
    'w_2f_study_west',
    4.0,
    2.0,
    9.85,
    4.0,
    7.8,
    6.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // 2F Study / Bathroom Divider Wall (z = +2.0, x in [+4.0, +11.85]), door at x = +10.0
  addWallAlongXWithDoor(
    'w_2f_study_north',
    2.0,
    4.0,
    11.85,
    4.0,
    7.8,
    10.0,
    DOOR_W,
    DOOR_H,
    'wallpaper'
  );

  // 2F Bathroom West Wall (x = +8.0, z in [-5.0, +2.0]) - uses bathroom tile
  addWall('w_2f_bath_west', 8.0 - WALL_HALF, 8.0 + WALL_HALF, 4.0, 7.8, -5.12, 2.0, 'bathroomWall');

  // 2F Bathroom North Wall (z = -5.0, x in [+8.0, +11.85]), door at x = +10.0
  addWallAlongXWithDoor(
    'w_2f_bath_north',
    -5.0,
    8.0,
    11.85,
    4.0,
    7.8,
    10.0,
    DOOR_W,
    DOOR_H,
    'bathroomWall'
  );

  // 2F Stairwell Opening Waist-High Railings around 1F->2F opening (x in [5, 8], z in [-7.0, +1.5]), North (z=-7.0) OPEN!
  addRailing('rail_2f_west', 4.9, 5.1, 4.0, 5.2, -7.0, 1.6);
  addRailing('rail_2f_east_north', 7.9, 8.1, 4.0, 5.2, -7.0, -5.0);
  addRailing('rail_2f_south', 4.9, 8.1, 4.0, 5.2, 1.4, 1.6);

  // =========================================================================
  // 5. 3F INTERIOR WALLS & RAILINGS (y = 8.0 .. 11.6)
  // =========================================================================
  // 3F Electrical Room West Wall (x = +3.0, z in [-9.85, +1.0]), door at z = -4.5
  addWallAlongZWithDoor(
    'w_3f_elec_west',
    3.0,
    -9.85,
    1.0,
    8.0,
    11.6,
    -4.5,
    DOOR_W,
    DOOR_H,
    'atticWall'
  );

  // 3F Electrical Room South Wall (z = +1.0, x in [+3.0, +11.85]), door at x = +7.5
  addWallAlongXWithDoor(
    'w_3f_elec_south',
    1.0,
    3.0,
    11.85,
    8.0,
    11.6,
    7.5,
    DOOR_W,
    DOOR_H,
    'atticWall'
  );

  // 3F Attic Tool Area West Wall (x = +3.0, z in [+1.0, +9.85]), WIDE OPEN ARCHWAY at z = +5.5 (width 2.4m, height 2.7m)
  addWallAlongZWithDoor(
    'w_3f_attic_west',
    3.0,
    1.0,
    9.85,
    8.0,
    11.6,
    5.5,
    2.4,
    2.7,
    'atticWall'
  );

  // 3F Stairwell Opening Waist-High Railings around 2F->3F opening (x in [-8, -5], z in [-7.5, +1.0]), South (z=+1.0) OPEN!
  addRailing('rail_3f_west', -8.1, -7.9, 8.0, 9.2, -7.6, 1.0);
  addRailing('rail_3f_east', -5.1, -4.9, 8.0, 9.2, -7.6, 1.0);
  addRailing('rail_3f_north', -8.1, -4.9, 8.0, 9.2, -7.6, -7.4);

  // =========================================================================
  // 6. DOOR COLLIDERS (initial state = closed, toggled dynamically by setDoorOpen/update)
  // =========================================================================
  for (const d of doors) {
    const halfW = d.width / 2;
    const halfT = 0.08;
    const minX = d.axis === 'x' ? d.centerPos.x - halfW : d.centerPos.x - halfT;
    const maxX = d.axis === 'x' ? d.centerPos.x + halfW : d.centerPos.x + halfT;
    const minZ = d.axis === 'z' ? d.centerPos.z - halfW : d.centerPos.z - halfT;
    const maxZ = d.axis === 'z' ? d.centerPos.z + halfW : d.centerPos.z + halfT;

    staticColliders.push({
      id: d.colliderId,
      minX,
      maxX,
      minY: d.hingePos.y,
      maxY: d.hingePos.y + d.height,
      minZ,
      maxZ,
      blocksVision: true,
      enabled: true,
      tag: 'door',
      doorId: d.id,
    });
  }

  // =========================================================================
  // 7. WARDROBE & UNDER-FURNITURE HIDING SPOT COLLIDERS
  // =========================================================================
  for (const h of hideSpots) {
    if (h.type === 'wardrobe' && h.wardrobeCenter) {
      const c = h.wardrobeCenter;
      const facingZ = Math.abs(Math.cos(h.wardrobeRotY ?? 0)) > 0.5;
      const halfX = facingZ ? 0.65 : 0.54;
      const halfZ = facingZ ? 0.54 : 0.65;
      staticColliders.push({
        id: `col_${h.id}`,
        minX: c.x - halfX,
        maxX: c.x + halfX,
        minY: c.y,
        maxY: c.y + 2.32,
        minZ: c.z - halfZ,
        maxZ: c.z + halfZ,
        blocksVision: true,
        enabled: true,
        tag: 'wardrobe',
      });
    } else if (h.type === 'bed' && h.furnitureBox) {
      const b = h.furnitureBox;
      const floorY = Math.floor(h.insidePos.y / 4.0) * 4.0;
      staticColliders.push({
        id: `col_${h.id}_body`,
        minX: b.minX,
        maxX: b.maxX,
        minY: floorY,
        maxY: b.maxY + 0.32,
        minZ: b.minZ,
        maxZ: b.maxZ,
        blocksVision: true,
        enabled: true,
        tag: 'furniture',
      });
    } else if (h.type === 'under_furniture' && h.furnitureBox) {
      const b = h.furnitureBox;
      const floorY = h.insidePos.y;
      // Solid elevated tabletop/mattress blocks standing movement & downward LOS while leaving crouch crawlspace underneath
      staticColliders.push({
        id: `col_${h.id}_top`,
        minX: b.minX,
        maxX: b.maxX,
        minY: b.minY,
        maxY: b.maxY,
        minZ: b.minZ,
        maxZ: b.maxZ,
        blocksVision: true,
        enabled: true,
        tag: 'furniture',
      });
      // Four thin corner legs so crouch passages remain wide open on all sides
      const leg = 0.11;
      const legCoords = [
        { lx: b.minX + leg * 0.6, lz: b.minZ + leg * 0.6 },
        { lx: b.maxX - leg * 0.6, lz: b.minZ + leg * 0.6 },
        { lx: b.minX + leg * 0.6, lz: b.maxZ - leg * 0.6 },
        { lx: b.maxX - leg * 0.6, lz: b.maxZ - leg * 0.6 },
      ];
      legCoords.forEach((pt, idx) => {
        staticColliders.push({
          id: `col_${h.id}_leg_${idx}`,
          minX: pt.lx - leg / 2,
          maxX: pt.lx + leg / 2,
          minY: floorY,
          maxY: b.minY,
          minZ: pt.lz - leg / 2,
          maxZ: pt.lz + leg / 2,
          blocksVision: false,
          enabled: true,
          tag: 'furniture',
        });
      });
    }
  }

  // =========================================================================
  // 8. DRAWER CABINET COLLIDERS (Visuals built in ManorWorld with animated sliding drawer)
  // =========================================================================
  for (const dr of drawers) {
    const b = dr.cabinetBox;
    staticColliders.push({
      id: `col_${dr.id}_cabinet`,
      minX: b.minX,
      maxX: b.maxX,
      minY: b.minY,
      maxY: b.maxY,
      minZ: b.minZ,
      maxZ: b.maxZ,
      blocksVision: false,
      enabled: true,
      tag: 'furniture',
    });
  }

  // =========================================================================
  // 9. SEALED CRATE & MAIN EXIT COLLIDERS
  // =========================================================================
  staticColliders.push(
    {
      id: 'col_sealed_crate',
      minX: 8.9,
      maxX: 10.1,
      minY: 4.0,
      maxY: 4.95,
      minZ: 7.25,
      maxZ: 8.35,
      blocksVision: false,
      enabled: true,
      tag: 'crate',
    },
    {
      id: 'col_exit_door',
      minX: -1.1,
      maxX: 1.1,
      minY: 0.0,
      maxY: 2.85,
      minZ: 9.6,
      maxZ: 9.95,
      blocksVision: true,
      enabled: true,
      tag: 'exit',
    }
  );

  // =========================================================================
  // 10. STATIC ATMOSPHERIC FURNITURE & ITEM SUPPORT SURFACES
  // =========================================================================
  // 1F Kitchen West Counter (supports crowbar spawn 1 at -10.8, 0.95, +7.2)
  addProp({
    id: 'prop_1f_kitchen_counter',
    minX: -11.82,
    maxX: -10.52,
    minY: 0.0,
    maxY: 0.9,
    minZ: 5.5,
    maxZ: 9.2,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // 1F Kitchen SE Corner Shelf (supports crowbar spawn 2 at -5.2, 0.95, +8.2)
  addProp({
    id: 'prop_1f_kitchen_shelf',
    minX: -5.85,
    maxX: -4.55,
    minY: 0.0,
    maxY: 0.9,
    minZ: 7.8,
    maxZ: 9.65,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // 1F Storage Crate (supports crowbar spawn 3 at -10.5, 0.95, -8.5)
  addProp({
    id: 'prop_1f_storage_crate',
    minX: -11.15,
    maxX: -9.85,
    minY: 0.0,
    maxY: 0.9,
    minZ: -9.15,
    maxZ: -7.85,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });

  // 1F Storage North Rack
  addProp({
    id: 'prop_1f_storage_rack',
    minX: -7.8,
    maxX: -5.2,
    minY: 0.0,
    maxY: 2.05,
    minZ: -9.8,
    maxZ: -8.9,
    material: 'crateWood',
    collider: true,
    blocksVision: true,
  });

  // 1F North Corridor Grandfather Clock (flush against north wall)
  addProp({
    id: 'prop_1f_grandfather_clock',
    minX: -0.4,
    maxX: 0.4,
    minY: 0.0,
    maxY: 2.55,
    minZ: -9.82,
    maxZ: -9.22,
    material: 'darkOak',
    collider: true,
    blocksVision: true,
  });

  // 1F East Wing Console Table (flush against east wall)
  addProp({
    id: 'prop_1f_east_console',
    minX: 11.0,
    maxX: 11.82,
    minY: 0.0,
    maxY: 0.92,
    minZ: -3.2,
    maxZ: -0.8,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // 2F Bathroom Vanity Shelf (supports fuse spawn 3 at +11.2, 4.95, -1.5)
  addProp({
    id: 'prop_2f_bath_vanity',
    minX: 10.85,
    maxX: 11.82,
    minY: 4.0,
    maxY: 4.9,
    minZ: -2.5,
    maxZ: -0.5,
    material: 'porcelain',
    collider: true,
    blocksVision: false,
  });

  // 2F Bathroom Rusty Bathtub (flush against west bathroom wall)
  addProp({
    id: 'prop_2f_bath_tub',
    minX: 8.15,
    maxX: 8.98,
    minY: 4.0,
    maxY: 4.68,
    minZ: -3.2,
    maxZ: -1.0,
    material: 'porcelain',
    collider: true,
    blocksVision: false,
  });

  // 2F Study East Bookshelf (flush against east wall)
  addProp({
    id: 'prop_2f_study_bookshelf',
    minX: 11.15,
    maxX: 11.82,
    minY: 4.0,
    maxY: 6.45,
    minZ: 3.4,
    maxZ: 6.4,
    material: 'darkOak',
    collider: true,
    blocksVision: true,
  });

  // 3F Electrical Room Transformer Cabinet (SE corner of Elec room)
  addProp({
    id: 'prop_3f_elec_transformer',
    minX: 10.75,
    maxX: 11.82,
    minY: 8.0,
    maxY: 10.1,
    minZ: -8.2,
    maxZ: -5.4,
    material: 'rustedIron',
    collider: true,
    blocksVision: true,
  });

  // 3F Attic Tool Workbench 1 (supports bolt_cutters spawn 1 at +10.8, 8.95, +4.0)
  addProp({
    id: 'prop_3f_workbench_1',
    minX: 10.3,
    maxX: 11.82,
    minY: 8.0,
    maxY: 8.9,
    minZ: 2.8,
    maxZ: 5.2,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });

  // 3F Attic Tool Workbench 2 (supports bolt_cutters spawn 2 at +10.8, 8.95, +8.2)
  addProp({
    id: 'prop_3f_workbench_2',
    minX: 10.3,
    maxX: 11.82,
    minY: 8.0,
    maxY: 8.9,
    minZ: 7.0,
    maxZ: 9.4,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });

  // 3F Attic Tool Shelf (supports bolt_cutters spawn 3 at +5.5, 8.95, +8.5)
  addProp({
    id: 'prop_3f_tool_shelf',
    minX: 4.7,
    maxX: 6.3,
    minY: 8.0,
    maxY: 8.9,
    minZ: 8.0,
    maxZ: 9.6,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // 3F Attic Junk Crates (tucked in SW corner, well clear of walkways)
  addProp({
    id: 'prop_3f_junk_crate_sw_1',
    minX: -11.8,
    maxX: -10.2,
    minY: 8.0,
    maxY: 9.15,
    minZ: 7.8,
    maxZ: 9.65,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_3f_junk_crate_sw_2',
    minX: -11.6,
    maxX: -10.5,
    minY: 9.15,
    maxY: 10.05,
    minZ: 8.2,
    maxZ: 9.3,
    material: 'crateWood',
    collider: true,
    blocksVision: true,
  });

  return {
    floorSlabs,
    slopes,
    staticColliders,
    doors,
    drawers,
    hideSpots,
    itemSpawns,
    waypoints,
    wallMeshes,
    railingMeshes,
    propBoxes,
    exitDoorPos: { x: 0.0, y: 0.0, z: 9.82 },
    breakerBoxPos: { x: 8.0, y: 9.45, z: -9.62 },
    sealedCratePos: { x: 9.5, y: 4.0, z: 7.8 },
    sealedCrateKeyAnchor: { x: 9.5, y: 4.55, z: 7.8 },
  };
}

export const MANOR_LAYOUT: ManorLayoutData = buildManorLayoutData();

export const FLOOR_SLABS: FloorSlab[] = MANOR_LAYOUT.floorSlabs;
export const SLOPES: SlopeZone[] = MANOR_LAYOUT.slopes;
export const STATIC_COLLIDERS: ColliderBox[] = MANOR_LAYOUT.staticColliders;
export const DOOR_DEFS: DoorDef[] = MANOR_LAYOUT.doors;
export const DRAWER_DEFS: DrawerDef[] = MANOR_LAYOUT.drawers;
export const HIDE_SPOT_DEFS: HideSpotDef[] = MANOR_LAYOUT.hideSpots;
export const ITEM_SPAWNS: ItemSpawnSpot[] = MANOR_LAYOUT.itemSpawns;
export const WAYPOINTS: WaypointNode[] = MANOR_LAYOUT.waypoints;
