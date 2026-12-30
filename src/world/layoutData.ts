import type {
  ColliderBox,
  FloorNumber,
  FloorSlab,
  ItemSpawnSpot,
  SlopeZone,
  Vec3Like,
  WaypointNode,
} from '../core/types';

export type WallMaterialKey =
  | 'wallpaper'
  | 'atticWall'
  | 'bathroomWall'
  | 'darkOak'
  | 'stoneBrick'
  | 'kitchenWall'
  | 'bookshelf';

export type PropMaterialKey =
  | 'darkOak'
  | 'crateWood'
  | 'rustedIron'
  | 'porcelain'
  | 'mattress'
  | 'woodFloor'
  | 'bookshelf'
  | 'stoneBrick'
  | 'brass';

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
  wardrobeStyle?: 'oak' | 'steel' | 'barrels';
  furnitureBox?: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    minZ: number;
    maxZ: number;
  };
}

export interface SecretBookcaseDef {
  id: string;
  name: string;
  floor: FloorNumber;
  hingePos: Vec3Like;
  centerPos: Vec3Like;
  width: number;
  height: number;
  depth: number;
  colliderId: string;
}

export interface BoardedShortcutDef {
  id: string;
  name: string;
  floor: FloorNumber;
  room: string;
  centerPos: Vec3Like;
  width: number;
  height: number;
  axis: 'x' | 'z';
  colliderId: string;
}

export interface EscapeChuteDef {
  id: string;
  name: string;
  fromFloor: FloorNumber;
  toFloor: FloorNumber;
  entryPos: Vec3Like;
  landingPos: Vec3Like;
}

export interface CrawlTunnelDef {
  id: string;
  name: string;
  floor: FloorNumber;
  /** Sample midpoint inside the crouch-only tunnel for verification tests */
  testPos: Vec3Like;
  /** Walkable start/end points on both sides of the crawl tunnel (for walkthrough tests & prompts) */
  entryPos: Vec3Like;
  exitPos: Vec3Like;
  /** Short destination hint shown on the crosshair prompt */
  destinationHint: string;
  clearanceHeight: number;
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
  secretBookcase: SecretBookcaseDef;
  boardedShortcuts: BoardedShortcutDef[];
  escapeChute: EscapeChuteDef;
  steamValvePos: Vec3Like;
  steamBarrierPos: Vec3Like;
  sewerGatePos: Vec3Like;
  sewerExitPos: Vec3Like;
  crawlTunnels: CrawlTunnelDef[];
}

const WALL_THICK = 0.24;
const WALL_HALF = WALL_THICK / 2;
const DOOR_W = 1.7;
const DOOR_H = 2.55;
const CRAWL_H = 1.36; // Standing (1.75m) & Stalker (2.18m) blocked; Crouch (0.96m, eye 0.84m) passes with clear view!

function createFloorSlabs(): FloorSlab[] {
  return [
    // B1 (y = -4.0): full basement footprint
    { id: 'slab_b1_main', floor: 0, minX: -12, maxX: 12, minZ: -10, maxZ: 10, y: -4.0 },

    // 1F (y = 0.0): omit SE B1 Main Stair (x in [8.8, 11.6], z in [2.4, 8.4])
    //              and NW B1 Secret Stair (x in [-11.5, -9.0], z in [-8.3, -2.4])
    { id: 'slab_1f_center', floor: 1, minX: -9.0, maxX: 8.8, minZ: -10, maxZ: 10, y: 0.0 },
    { id: 'slab_1f_west_north', floor: 1, minX: -12, maxX: -9.0, minZ: -10, maxZ: -8.3, y: 0.0 },
    { id: 'slab_1f_west_south', floor: 1, minX: -12, maxX: -9.0, minZ: -2.4, maxZ: 10, y: 0.0 },
    { id: 'slab_1f_west_edge', floor: 1, minX: -12, maxX: -11.5, minZ: -8.3, maxZ: -2.4, y: 0.0 },
    { id: 'slab_1f_east_north', floor: 1, minX: 8.8, maxX: 12, minZ: -10, maxZ: 2.4, y: 0.0 },
    { id: 'slab_1f_east_south', floor: 1, minX: 8.8, maxX: 12, minZ: 8.4, maxZ: 10, y: 0.0 },
    { id: 'slab_1f_east_edge', floor: 1, minX: 11.6, maxX: 12, minZ: 2.4, maxZ: 8.4, y: 0.0 },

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
    // B1 <-> 1F SE Main Stone Staircase (open by default, always accessible)
    {
      id: 'slope_b1_to_1f_main',
      fromFloor: 0,
      toFloor: 1,
      minX: 8.8,
      maxX: 11.6,
      minZ: 2.4,
      maxZ: 8.4,
      axis: 'z',
      startCoord: 8.4,
      endCoord: 2.4,
      startY: -4.0,
      endY: 0.0,
    },
    // B1 <-> 1F NW Secret Cellar Staircase (initially boarded at 1F Storage top)
    {
      id: 'slope_b1_to_1f_secret',
      fromFloor: 0,
      toFloor: 1,
      minX: -11.5,
      maxX: -9.0,
      minZ: -8.3,
      maxZ: -2.4,
      axis: 'z',
      startCoord: -2.4,
      endCoord: -8.3,
      startY: -4.0,
      endY: 0.0,
    },
    // 1F <-> 2F Central Grand Staircase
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
    // 2F <-> 3F West Attic Staircase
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
  const half = (DOOR_W - 0.02) / 2;
  const panelW = DOOR_W - 0.02;
  const panelH = DOOR_H - 0.02;
  const thick = 0.08;

  return [
    // B1 Doors (3)
    {
      id: 'door_b1_dungeon_cellar',
      name: 'B1 地牢酒窖铁木门',
      floor: 0,
      room: 'B1 旧地牢',
      hingePos: { x: -4.0, y: -4.0, z: -2.0 - half },
      centerPos: { x: -4.0, y: -2.75, z: -2.0 },
      colliderId: 'col_door_b1_dungeon_cellar',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 + 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_b1_boiler_cellar',
      name: 'B1 锅炉房西门',
      floor: 0,
      room: 'B1 锅炉房',
      hingePos: { x: 4.0, y: -4.0, z: -2.0 - half },
      centerPos: { x: 4.0, y: -2.75, z: -2.0 },
      colliderId: 'col_door_b1_boiler_cellar',
      closedYaw: -Math.PI / 2,
      openYaw: -Math.PI / 2 - 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'z',
    },
    {
      id: 'door_b1_cellar_sewer',
      name: 'B1 暗渠北侧门',
      floor: 0,
      room: 'B1 排水暗渠',
      hingePos: { x: 0.0 - half, y: -4.0, z: 3.0 },
      centerPos: { x: 0.0, y: -2.75, z: 3.0 },
      colliderId: 'col_door_b1_cellar_sewer',
      closedYaw: 0,
      openYaw: 1.55,
      width: panelW,
      height: panelH,
      thickness: thick,
      axis: 'x',
    },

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
    // B1 Hiding Spots (2)
    {
      id: 'hide_b1_locker_boiler',
      name: 'B1 锅炉房检修铁柜',
      type: 'wardrobe',
      floor: 0,
      room: 'B1 锅炉房',
      anchorPos: { x: 10.77, y: -2.85, z: -2.2 },
      insidePos: { x: 11.15, y: -4.0, z: -2.2 },
      lookYaw: Math.PI / 2,
      exitPos: { x: 9.8, y: -4.0, z: -2.2 },
      wardrobeCenter: { x: 11.27, y: -4.0, z: -2.2 },
      wardrobeRotY: -Math.PI / 2,
      wardrobeStyle: 'steel',
    },
    {
      id: 'hide_b1_barrels_cellar',
      name: 'B1 酒窖橡木桶隔间',
      type: 'wardrobe',
      floor: 0,
      room: 'B1 中央酒窖',
      anchorPos: { x: -1.6, y: -2.85, z: -6.4 },
      insidePos: { x: -1.6, y: -4.0, z: -6.82 },
      lookYaw: Math.PI,
      exitPos: { x: -1.6, y: -4.0, z: -5.3 },
      wardrobeCenter: { x: -1.6, y: -4.0, z: -6.92 },
      wardrobeRotY: 0,
      wardrobeStyle: 'barrels',
    },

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
      wardrobeStyle: 'oak',
    },
    {
      id: 'hide_1f_wardrobe_storage',
      name: '1F 储藏室旧衣柜',
      type: 'wardrobe',
      floor: 1,
      room: '1F 储藏室',
      anchorPos: { x: -6.5, y: 1.15, z: -8.78 },
      insidePos: { x: -6.5, y: 0.0, z: -9.18 },
      lookYaw: Math.PI,
      exitPos: { x: -6.5, y: 0.0, z: -7.7 },
      wardrobeCenter: { x: -6.5, y: 0.0, z: -9.28 },
      wardrobeRotY: 0,
      wardrobeStyle: 'oak',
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
      wardrobeStyle: 'oak',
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
      wardrobeStyle: 'oak',
    },

    // 3F Hiding Spots (3 dispersed spots: East Elec Locker, West Attic Wardrobe, Center Long Table)
    {
      id: 'hide_3f_locker_elec',
      name: '3F 配电室空铁皮机柜',
      type: 'wardrobe',
      floor: 3,
      room: '3F 配电室',
      anchorPos: { x: 4.22, y: 9.15, z: -6.5 },
      insidePos: { x: 3.84, y: 8.0, z: -6.5 },
      lookYaw: -Math.PI / 2,
      exitPos: { x: 5.15, y: 8.0, z: -6.5 },
      wardrobeCenter: { x: 3.74, y: 8.0, z: -6.5 },
      wardrobeRotY: Math.PI / 2,
      wardrobeStyle: 'steel',
    },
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
      wardrobeStyle: 'oak',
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
    // === 1. CROWBAR (4 unlocked spots across 1F) ===
    {
      id: 'spawn_crowbar_kitchen_counter',
      floor: 1,
      room: '1F 厨房',
      allowedItems: ['crowbar', 'valve_wheel'],
      position: { x: -10.8, y: 0.95, z: 7.2 },
    },
    {
      id: 'spawn_crowbar_kitchen_shelf',
      floor: 1,
      room: '1F 厨房',
      allowedItems: ['crowbar', 'cellar_key'],
      position: { x: -7.8, y: 0.95, z: 9.35 },
    },
    {
      id: 'spawn_crowbar_storage_crate',
      floor: 1,
      room: '1F 储藏室',
      allowedItems: ['crowbar', 'shotgun'],
      position: { x: -5.2, y: 0.95, z: -3.2 },
    },
    {
      id: 'spawn_crowbar_chapel_bench',
      floor: 1,
      room: '1F 东礼拜堂',
      allowedItems: ['crowbar', 'valve_wheel', 'crossbow'],
      position: { x: 11.2, y: 0.95, z: -2.0 },
    },

    // === 2. FUSE (4 unlocked spots across 2F) ===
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
      allowedItems: ['fuse', 'cellar_key'],
      position: { x: 11.2, y: 4.95, z: -1.5 },
    },
    {
      id: 'spawn_secret_room_table',
      floor: 2,
      room: '2F 书柜暗室',
      allowedItems: ['fuse', 'cellar_key', 'crossbow'],
      position: { x: 4.9, y: 4.92, z: 2.62 },
    },

    // === 3. BOLT CUTTERS (4 unlocked spots across 3F & B1) ===
    {
      id: 'spawn_cutters_bench_1',
      floor: 3,
      room: '3F 阁楼工具区',
      allowedItems: ['bolt_cutters', 'valve_wheel'],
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
      allowedItems: ['bolt_cutters', 'cellar_key'],
      position: { x: 5.5, y: 8.95, z: 8.5 },
    },
    {
      id: 'spawn_b1_boiler_bench',
      floor: 0,
      room: 'B1 锅炉房',
      allowedItems: ['bolt_cutters', 'shotgun'],
      position: { x: 7.7, y: -3.05, z: -9.3 },
    },

    // === 4. EXIT KEY (Inside 2F Study Sealed Crate, requires crowbar) ===
    {
      id: 'spawn_exit_key_crate',
      floor: 2,
      room: '2F 书房',
      allowedItems: ['exit_key'],
      position: { x: 9.5, y: 4.55, z: 7.8 },
      requiresCrateOpen: true,
    },

    // === 5. VALVE WHEEL (B1 Boiler / 1F / 2F / 3F spots) ===
    {
      id: 'spawn_valve_1f_chapel_altar',
      floor: 1,
      room: '1F 东礼拜堂',
      allowedItems: ['valve_wheel', 'cellar_key'],
      position: { x: 8.65, y: 0.96, z: -4.8 },
    },
    {
      id: 'spawn_valve_b1_coal_shelf',
      floor: 0,
      room: 'B1 储煤石阶厅',
      allowedItems: ['valve_wheel'],
      position: { x: 5.4, y: -3.05, z: 8.6 },
    },
    {
      id: 'spawn_valve_3f_junk_crate',
      floor: 3,
      room: '3F 阁楼杂物间',
      allowedItems: ['valve_wheel', 'cellar_key'],
      position: { x: -9.2, y: 8.95, z: 8.6 },
    },

    // === 6. CELLAR KEY (2F Secret Room / B1 Wine Cellar / 3F Elec / 1F Storage) ===
    {
      id: 'spawn_cellar_key_b1_cellar',
      floor: 0,
      room: 'B1 中央酒窖',
      allowedItems: ['cellar_key', 'valve_wheel'],
      position: { x: 3.3, y: -3.05, z: -5.2 },
    },
    {
      id: 'spawn_cellar_key_3f_elec',
      floor: 3,
      room: '3F 配电室',
      allowedItems: ['cellar_key'],
      position: { x: 11.1, y: 9.05, z: -3.0 },
    },
    {
      id: 'spawn_cellar_key_2f_north',
      floor: 2,
      room: '2F 北回廊',
      allowedItems: ['cellar_key', 'valve_wheel'],
      position: { x: 1.0, y: 4.95, z: -9.2 },
    },

    // === 7. WEAPON 1: TRANQUILIZER CROSSBOW (3 spots) ===
    {
      id: 'spawn_crossbow_secret_rack',
      floor: 2,
      room: '2F 书柜暗室',
      allowedItems: ['crossbow'],
      position: { x: 5.9, y: 4.92, z: 2.62 },
    },
    {
      id: 'spawn_crossbow_bedroom_table',
      floor: 2,
      room: '2F 主卧室',
      allowedItems: ['crossbow'],
      position: { x: -10.8, y: 4.95, z: 8.6 },
    },
    {
      id: 'spawn_crossbow_1f_hall_console',
      floor: 1,
      room: '1F 东礼拜堂',
      allowedItems: ['crossbow'],
      position: { x: 11.2, y: 0.95, z: -5.8 },
    },

    // === 8. WEAPON 2: DOUBLE-BARREL SHOTGUN (3 spots) ===
    {
      id: 'spawn_shotgun_b1_dungeon',
      floor: 0,
      room: 'B1 旧地牢',
      allowedItems: ['shotgun'],
      position: { x: -11.2, y: -3.05, z: -0.2 },
    },
    {
      id: 'spawn_shotgun_b1_boiler',
      floor: 0,
      room: 'B1 锅炉房',
      allowedItems: ['shotgun'],
      position: { x: 9.5, y: -3.05, z: 0.1 },
    },
    {
      id: 'spawn_shotgun_1f_storage',
      floor: 1,
      room: '1F 储藏室',
      allowedItems: ['shotgun'],
      position: { x: -8.2, y: 0.95, z: -9.0 },
    },
    {
      id: 'spawn_b1_dungeon_bench',
      floor: 0,
      room: 'B1 旧地牢',
      allowedItems: ['valve_wheel', 'cellar_key', 'shotgun'],
      position: { x: -5.8, y: -3.05, z: -6.4 },
    },
  ];
}

function createWaypoints(): WaypointNode[] {
  const nodes: WaypointNode[] = [
    // ================= B1 (y = -4.0) =================
    {
      id: 'wp_b1_stair_bot',
      floor: 0,
      room: 'B1 储煤石阶厅',
      x: 10.2,
      y: -4.0,
      z: 9.0,
      isStair: true,
      neighbors: ['wp_b1_stair_mid', 'wp_b1_coal_south'],
    },
    {
      id: 'wp_b1_stair_mid',
      floor: 0,
      room: '1F-B1 地下石阶',
      x: 10.2,
      y: -2.0,
      z: 5.4,
      isStair: true,
      neighbors: ['wp_b1_stair_bot', 'wp_1f_b1_stair_top'],
    },
    {
      id: 'wp_b1_coal_south',
      floor: 0,
      room: 'B1 储煤石阶厅',
      x: 7.4,
      y: -4.0,
      z: 9.0,
      neighbors: ['wp_b1_stair_bot', 'wp_b1_coal_mid'],
    },
    {
      id: 'wp_b1_coal_mid',
      floor: 0,
      room: 'B1 储煤石阶厅',
      x: 6.4,
      y: -4.0,
      z: 4.0,
      neighbors: ['wp_b1_coal_south', 'wp_b1_boiler_entry', 'wp_b1_sewer_arch'],
    },
    {
      id: 'wp_b1_boiler_entry',
      floor: 0,
      room: 'B1 锅炉房',
      x: 6.4,
      y: -4.0,
      z: -0.8,
      neighbors: ['wp_b1_coal_mid', 'wp_b1_boiler_center', 'wp_b1_door_boiler_cellar'],
    },
    {
      id: 'wp_b1_boiler_center',
      floor: 0,
      room: 'B1 锅炉房',
      x: 8.2,
      y: -4.0,
      z: -5.2,
      neighbors: ['wp_b1_boiler_entry', 'wp_b1_boiler_valve'],
    },
    {
      id: 'wp_b1_boiler_valve',
      floor: 0,
      room: 'B1 锅炉房',
      x: 9.2,
      y: -4.0,
      z: -7.0,
      neighbors: ['wp_b1_boiler_center'],
    },
    {
      id: 'wp_b1_door_boiler_cellar',
      floor: 0,
      room: 'B1 锅炉房',
      x: 4.0,
      y: -4.0,
      z: -2.0,
      doorId: 'door_b1_boiler_cellar',
      neighbors: ['wp_b1_boiler_entry', 'wp_b1_cellar_east'],
    },
    {
      id: 'wp_b1_cellar_east',
      floor: 0,
      room: 'B1 中央酒窖',
      x: 2.0,
      y: -4.0,
      z: -2.0,
      neighbors: ['wp_b1_door_boiler_cellar', 'wp_b1_cellar_center', 'wp_b1_cellar_south'],
    },
    {
      id: 'wp_b1_cellar_center',
      floor: 0,
      room: 'B1 中央酒窖',
      x: 0.0,
      y: -4.0,
      z: -4.6,
      neighbors: ['wp_b1_cellar_east', 'wp_b1_cellar_west', 'wp_b1_cellar_south'],
    },
    {
      id: 'wp_b1_cellar_west',
      floor: 0,
      room: 'B1 中央酒窖',
      x: -2.0,
      y: -4.0,
      z: -2.0,
      neighbors: ['wp_b1_cellar_center', 'wp_b1_door_dungeon_cellar', 'wp_b1_cellar_south'],
    },
    {
      id: 'wp_b1_cellar_south',
      floor: 0,
      room: 'B1 中央酒窖',
      x: 0.0,
      y: -4.0,
      z: 1.2,
      neighbors: ['wp_b1_cellar_east', 'wp_b1_cellar_center', 'wp_b1_cellar_west', 'wp_b1_door_cellar_sewer'],
    },
    {
      id: 'wp_b1_door_dungeon_cellar',
      floor: 0,
      room: 'B1 旧地牢',
      x: -4.0,
      y: -4.0,
      z: -2.0,
      doorId: 'door_b1_dungeon_cellar',
      neighbors: ['wp_b1_cellar_west', 'wp_b1_dungeon_center'],
    },
    {
      id: 'wp_b1_dungeon_center',
      floor: 0,
      room: 'B1 旧地牢',
      x: -7.5,
      y: -4.0,
      z: -2.0,
      neighbors: ['wp_b1_door_dungeon_cellar', 'wp_b1_dungeon_north', 'wp_b1_dungeon_south'],
    },
    {
      id: 'wp_b1_dungeon_north',
      floor: 0,
      room: 'B1 旧地牢',
      x: -7.5,
      y: -4.0,
      z: -6.5,
      neighbors: ['wp_b1_dungeon_center'],
    },
    {
      id: 'wp_b1_dungeon_south',
      floor: 0,
      room: 'B1 旧地牢',
      x: -8.5,
      y: -4.0,
      z: 0.8,
      neighbors: ['wp_b1_dungeon_center'],
    },
    {
      id: 'wp_b1_door_cellar_sewer',
      floor: 0,
      room: 'B1 排水暗渠',
      x: 0.0,
      y: -4.0,
      z: 3.0,
      doorId: 'door_b1_cellar_sewer',
      neighbors: ['wp_b1_cellar_south', 'wp_b1_sewer_east'],
    },
    {
      id: 'wp_b1_sewer_arch',
      floor: 0,
      room: 'B1 排水暗渠',
      x: 4.0,
      y: -4.0,
      z: 6.5,
      neighbors: ['wp_b1_coal_mid', 'wp_b1_sewer_east'],
    },
    {
      id: 'wp_b1_sewer_east',
      floor: 0,
      room: 'B1 排水暗渠',
      x: 0.6,
      y: -4.0,
      z: 6.5,
      neighbors: ['wp_b1_door_cellar_sewer', 'wp_b1_sewer_arch'],
    },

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
      neighbors: ['wp_1f_foyer', 'wp_1f_stair_entry'],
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
      room: '1F 东礼拜堂',
      x: 9.5,
      y: 0.0,
      z: -8.3,
      neighbors: ['wp_1f_north_mid', 'wp_1f_east_mid'],
    },
    {
      id: 'wp_1f_east_mid',
      floor: 1,
      room: '1F 东礼拜堂',
      x: 9.8,
      y: 0.0,
      z: -2.0,
      neighbors: ['wp_1f_north_east', 'wp_1f_b1_stair_top'],
    },
    {
      id: 'wp_1f_b1_landing_approach',
      floor: 1,
      room: '1F 东南下地阶口',
      x: 8.1,
      y: 0.0,
      z: 1.75,
      neighbors: ['wp_1f_stair_entry', 'wp_1f_b1_stair_top'],
    },
    {
      id: 'wp_1f_b1_stair_top',
      floor: 1,
      room: '1F 东南下地阶口',
      x: 10.2,
      y: 0.0,
      z: 1.75,
      neighbors: ['wp_1f_east_mid', 'wp_1f_b1_landing_approach', 'wp_b1_stair_mid'],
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
      x: -7.5,
      y: 0.0,
      z: -3.6,
      neighbors: ['wp_1f_door_kitchen_storage', 'wp_1f_storage_center'],
    },
    {
      id: 'wp_1f_storage_center',
      floor: 1,
      room: '1F 储藏室',
      x: -6.8,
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
      neighbors: ['wp_1f_hall_center', 'wp_1f_south_stair', 'wp_1f_b1_landing_approach', 'wp_1f_stair_bot'],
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
      x: 9.5,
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

    // 2F Study (strictly clear of Secret Bookcase Room z <= 4.6 & Crawl Duct x in [8.0, 9.15], z in [2.0, 3.85])
    {
      id: 'wp_2f_study_ne',
      floor: 2,
      room: '2F 书房',
      x: 10.0,
      y: 4.0,
      z: 5.4,
      neighbors: ['wp_2f_door_bath_study', 'wp_2f_study_center'],
    },
    {
      id: 'wp_2f_study_center',
      floor: 2,
      room: '2F 书房',
      x: 7.0,
      y: 4.0,
      z: 6.2,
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
    colliderMaxY?: number,
    tag: ColliderBox['tag'] = 'wall'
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
      tag,
    });
  };

  /** Add a wall segment along X (constant Z) with one or more openings (doorways or low crawl vents) */
  const addWallAlongXWithOpenings = (
    baseId: string,
    zCenter: number,
    xStart: number,
    xEnd: number,
    floorY: number,
    wallTopY: number,
    openings: Array<{ center: number; width: number; height: number; isCrawl?: boolean }>,
    material: WallMaterialKey
  ) => {
    const zMin = zCenter - WALL_HALF;
    const zMax = zCenter + WALL_HALF;
    const sorted = [...openings].sort((a, b) => a.center - b.center);
    let cursor = xStart;

    sorted.forEach((op, idx) => {
      const openMin = op.center - op.width / 2;
      const openMax = op.center + op.width / 2;
      if (openMin > cursor + 0.02) {
        addWall(`${baseId}_seg_${idx}`, cursor, openMin, floorY, wallTopY, zMin, zMax, material);
      }
      if (wallTopY > floorY + op.height + 0.02) {
        addWall(
          `${baseId}_lintel_${idx}`,
          openMin,
          openMax,
          floorY + op.height,
          wallTopY,
          zMin,
          zMax,
          material,
          undefined,
          op.isCrawl ? 'crawl_lintel' : 'wall'
        );
      }
      cursor = Math.max(cursor, openMax);
    });

    if (xEnd > cursor + 0.02) {
      addWall(`${baseId}_end`, cursor, xEnd, floorY, wallTopY, zMin, zMax, material);
    }
  };

  /** Add a wall segment along Z (constant X) with one or more openings (doorways or low crawl vents) */
  const addWallAlongZWithOpenings = (
    baseId: string,
    xCenter: number,
    zStart: number,
    zEnd: number,
    floorY: number,
    wallTopY: number,
    openings: Array<{ center: number; width: number; height: number; isCrawl?: boolean }>,
    material: WallMaterialKey
  ) => {
    const xMin = xCenter - WALL_HALF;
    const xMax = xCenter + WALL_HALF;
    const sorted = [...openings].sort((a, b) => a.center - b.center);
    let cursor = zStart;

    sorted.forEach((op, idx) => {
      const openMin = op.center - op.width / 2;
      const openMax = op.center + op.width / 2;
      if (openMin > cursor + 0.02) {
        addWall(`${baseId}_seg_${idx}`, xMin, xMax, floorY, wallTopY, cursor, openMin, material);
      }
      if (wallTopY > floorY + op.height + 0.02) {
        addWall(
          `${baseId}_lintel_${idx}`,
          xMin,
          xMax,
          floorY + op.height,
          wallTopY,
          openMin,
          openMax,
          material,
          undefined,
          op.isCrawl ? 'crawl_lintel' : 'wall'
        );
      }
      cursor = Math.max(cursor, openMax);
    });

    if (zEnd > cursor + 0.02) {
      addWall(`${baseId}_end`, xMin, xMax, floorY, wallTopY, cursor, zEnd, material);
    }
  };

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
  ) =>
    addWallAlongXWithOpenings(
      baseId,
      zCenter,
      xStart,
      xEnd,
      floorY,
      wallTopY,
      [{ center: doorX, width: doorWidth, height: doorHeight }],
      material
    );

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
  ) =>
    addWallAlongZWithOpenings(
      baseId,
      xCenter,
      zStart,
      zEnd,
      floorY,
      wallTopY,
      [{ center: doorZ, width: doorWidth, height: doorHeight }],
      material
    );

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
  // 1. OUTER PERIMETER WALLS (B1 y=-4.2 .. 3F y=11.8)
  // =========================================================================
  staticColliders.push(
    {
      id: 'col_outer_west',
      minX: -12.15,
      maxX: -11.85,
      minY: -4.2,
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
      minY: -4.2,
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
      minY: -4.2,
      maxY: 11.8,
      minZ: -10.15,
      maxZ: -9.85,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    // South outer wall above B1 (y >= -0.2): leaves 1F Main Exit opening x in [-1, 1], y in [0, 2.78]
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
    },
    // B1 South outer wall (y in [-4.2, -0.2]): leaves Sewer Exit opening x in [-9.0, -7.0], y in [-4.0, -1.6]
    {
      id: 'col_outer_b1_south_west',
      minX: -12.15,
      maxX: -9.0,
      minY: -4.2,
      maxY: -0.2,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_b1_south_east',
      minX: -7.0,
      maxX: 12.15,
      minY: -4.2,
      maxY: -0.2,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_outer_b1_south_header',
      minX: -9.0,
      maxX: -7.0,
      minY: -1.6,
      maxY: -0.2,
      minZ: 9.85,
      maxZ: 10.15,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    }
  );

  // Visual outer perimeter meshes split per floor & specialized rooms (B1 Stone, 1F Kitchen Tile, 2F Bath Tile, 3F Attic)
  const floorBands: Array<{ floor: FloorNumber; minY: number; maxY: number; mat: WallMaterialKey }> = [
    { floor: 0, minY: -4.2, maxY: -0.2, mat: 'stoneBrick' },
    { floor: 1, minY: -0.2, maxY: 4.0, mat: 'wallpaper' },
    { floor: 2, minY: 4.0, maxY: 8.0, mat: 'wallpaper' },
    { floor: 3, minY: 8.0, maxY: 11.8, mat: 'atticWall' },
  ];

  for (const band of floorBands) {
    // North outer wall
    wallMeshes.push({
      id: `outer_north_f${band.floor}`,
      minX: -11.85,
      maxX: 11.85,
      minY: band.minY,
      maxY: band.maxY,
      minZ: -10.15,
      maxZ: -9.85,
      material: band.mat,
    });

    // West outer wall (1F Kitchen gets aged kitchen tiles!)
    if (band.floor === 1) {
      wallMeshes.push(
        {
          id: 'outer_west_f1_storage',
          minX: -12.15,
          maxX: -11.85,
          minY: band.minY,
          maxY: band.maxY,
          minZ: -10.15,
          maxZ: -2.0,
          material: 'wallpaper',
        },
        {
          id: 'outer_west_f1_kitchen',
          minX: -12.15,
          maxX: -11.85,
          minY: band.minY,
          maxY: band.maxY,
          minZ: -2.0,
          maxZ: 10.15,
          material: 'kitchenWall',
        }
      );
    } else {
      wallMeshes.push({
        id: `outer_west_f${band.floor}`,
        minX: -12.15,
        maxX: -11.85,
        minY: band.minY,
        maxY: band.maxY,
        minZ: -10.15,
        maxZ: 10.15,
        material: band.mat,
      });
    }

    // South outer wall
    if (band.floor === 0) {
      wallMeshes.push(
        {
          id: 'outer_south_b1_west',
          minX: -11.85,
          maxX: -9.0,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: 'stoneBrick',
        },
        {
          id: 'outer_south_b1_east',
          minX: -7.0,
          maxX: 11.85,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: 'stoneBrick',
        },
        {
          id: 'outer_south_b1_header',
          minX: -9.0,
          maxX: -7.0,
          minY: -1.6,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: 'stoneBrick',
        }
      );
    } else if (band.floor === 1) {
      wallMeshes.push(
        {
          id: 'outer_south_f1_kitchen',
          minX: -11.85,
          maxX: -4.0,
          minY: band.minY,
          maxY: band.maxY,
          minZ: 9.85,
          maxZ: 10.15,
          material: 'kitchenWall',
        },
        {
          id: 'outer_south_f1_west',
          minX: -4.0,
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

    // East outer wall (2F Bathroom gets cracked tiles)
    if (band.floor === 2) {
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
  // 2. INTER-FLOOR SLAB VISION BLOCKERS (B1<->1F, 1F<->2F, 2F<->3F)
  // =========================================================================
  // 1F slab vision blockers (y in [-0.18, -0.06]), inset 0.55m at both B1 stairheads
  // (just like 2F/3F slabs) so actors stepping onto the top B1 tread never graze the under-slab lip.
  for (const s of floorSlabs) {
    if (s.floor === 1) {
      const maxZ =
        s.id === 'slab_1f_east_north'
          ? 1.85
          : s.id === 'slab_1f_west_north'
            ? -8.85
            : s.maxZ;
      staticColliders.push({
        id: `col_vis_${s.id}`,
        minX: s.minX,
        maxX: s.maxX,
        minY: -0.18,
        maxY: -0.06,
        minZ: s.minZ,
        maxZ,
        blocksVision: true,
        enabled: true,
        tag: 'wall',
      });
    }
  }

  // 2F slab vision blockers (y in [3.82, 3.94])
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

  // 3F slab vision blockers (y in [7.82, 7.94])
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
  // 2B. B1 INTERIOR WALLS & CROUCH CRAWL DUCT (y = -4.0 .. -0.2)
  // =========================================================================
  // West Divider (x = -4.0, z in [-9.85, +3.0]): Dungeon <-> Wine Cellar
  //   Door at z = -2.0 AND Crouch Crawl Vent #1 opening at z = -8.6 (width 1.45m, height 1.36m)
  addWallAlongZWithOpenings(
    'w_b1_dungeon_east',
    -4.0,
    -9.85,
    3.0,
    -4.0,
    -0.2,
    [
      { center: -8.6, width: 1.45, height: CRAWL_H, isCrawl: true },
      { center: -2.0, width: DOOR_W, height: DOOR_H },
    ],
    'stoneBrick'
  );

  // East Divider (x = +4.0, z in [-9.85, +9.85]): Cellar/Sewer <-> Boiler/Coal Hall
  //   Crawl Vent #1 opening at z = -8.6, Boiler Door at z = -2.0, Wide Arch to Sewer at z = +6.5
  addWallAlongZWithOpenings(
    'w_b1_boiler_west',
    4.0,
    -9.85,
    9.85,
    -4.0,
    -0.2,
    [
      { center: -8.6, width: 1.45, height: CRAWL_H, isCrawl: true },
      { center: -2.0, width: DOOR_W, height: DOOR_H },
      { center: 6.5, width: 2.2, height: 2.7 },
    ],
    'stoneBrick'
  );

  // Enclosed Crouch Crawl Duct #1 across North edge of B1 Wine Cellar (x in [-4, 4], z in [-9.85, -7.65])
  //   South wall of duct at z = -7.65 (full height so Wine Cellar doesn't bleed into the pipe duct)
  addWall('w_b1_crawl_duct_south', -4.0, 4.0, -4.0, -0.2, -7.76, -7.52, 'stoneBrick');
  //   Low stone ceiling lintel over entire crawl duct (minY = -4.0 + 1.36 = -2.64)
  addWall('w_b1_crawl_duct_roof', -4.0, 4.0, -4.0 + CRAWL_H, -0.2, -9.85, -7.64, 'stoneBrick', undefined, 'crawl_lintel');

  // Boiler / Coal Hall Divider (z = +1.0, x in [+4.0, +11.85]), wide archway at x = +6.4
  //   Runs flush to east outer wall so zero gap or hollow cavity sits behind the SE stone stair!
  addWallAlongXWithDoor('w_b1_boiler_south', 1.0, 4.0, 11.85, -4.0, -0.2, 6.4, 2.0, 2.7, 'stoneBrick');

  // B1 SE Stairwell Enclosure Wall along x = 8.8, z in [0.88, 8.0] (meets w_b1_boiler_south seamlessly, zero gap!)
  addWall('w_b1_stair_west', 8.8 - WALL_HALF, 8.8 + WALL_HALF, -4.0, -0.2, 0.88, 8.0, 'stoneBrick', 0.0);

  // B1 NW Secret Stairwell Side Wall along x = -9.0, z in [-8.3, -2.4] + masonry spandrel collider under upper steps
  addWall('w_b1_secret_stair_east', -9.0 - WALL_HALF, -9.0 + WALL_HALF, -4.0, -0.2, -8.3, -2.4, 'stoneBrick', 0.0);
  staticColliders.push({
    id: 'col_b1_secret_stair_spandrel',
    minX: -11.55,
    maxX: -8.98,
    minY: -4.0,
    maxY: -1.85,
    minZ: -8.35,
    maxZ: -5.8,
    blocksVision: true,
    enabled: true,
    tag: 'wall',
  });

  // B1 Sewer North Wall (z = +3.0, x in [-11.85, +4.0]), door from Wine Cellar at x = 0.0
  addWallAlongXWithDoor('w_b1_sewer_north', 3.0, -11.85, 4.0, -4.0, -0.2, 0.0, DOOR_W, DOOR_H, 'stoneBrick');

  // B1 Sewer Iron Cell Wall at x = -5.5, z in [3.0, 9.85] leaving gate opening at z = +6.5 (width 1.8m)
  addWallAlongZWithDoor('w_b1_sewer_gate_wall', -5.5, 3.0, 9.85, -4.0, -0.2, 6.5, 1.8, 2.55, 'stoneBrick');

  // =========================================================================
  // 3. 1F INTERIOR WALLS & RAILINGS (y = 0.0 .. 3.8)
  // =========================================================================
  // Kitchen East Wall (x = -4.0, z in [-2.0, +9.85]):
  //   Door at z = +6.0 AND Crouch Crawl Vent #2 (Fireplace Hearth Tunnel) at z = +8.4 (width 1.36m)!
  addWallAlongZWithOpenings(
    'w_1f_kitchen_east',
    -4.0,
    -2.0,
    9.85,
    0.0,
    3.8,
    [
      { center: 6.0, width: DOOR_W, height: DOOR_H },
      { center: 8.4, width: 1.36, height: CRAWL_H, isCrawl: true },
    ],
    'wallpaper'
  );

  // Kitchen/Storage Divider Wall (z = -2.0, x in [-11.85, -4.0]), door at x = -8.0
  addWallAlongXWithDoor('w_1f_kitchen_north', -2.0, -11.85, -4.0, 0.0, 3.8, -8.0, DOOR_W, DOOR_H, 'kitchenWall');

  // Storage East Wall (x = -4.0, z in [-9.85, -2.0]), door at z = -6.0
  addWallAlongZWithDoor('w_1f_storage_east', -4.0, -9.85, -2.0, 0.0, 3.8, -6.0, DOOR_W, DOOR_H, 'wallpaper');

  // 1F East Chapel South Arch Wall (z = -0.2, x in [+8.0, +11.85]), wide 2.0m archway at x = +10.0
  addWallAlongXWithDoor('w_1f_chapel_south', -0.2, 8.0, 11.85, 0.0, 3.8, 10.0, 2.0, 2.85, 'wallpaper');

  // 1F->2F Stairwell Enclosure: West (x=5), East (x=8), North (z=-7); South (z=+1) OPEN!
  addWall('w_1f_stair_west', 5.0 - WALL_HALF, 5.0 + WALL_HALF, 0.0, 3.8, -7.12, 1.0, 'wallpaper', 4.0);
  addWall('w_1f_stair_east', 8.0 - WALL_HALF, 8.0 + WALL_HALF, 0.0, 3.8, -7.12, 1.0, 'wallpaper', 4.0);
  addWall('w_1f_stair_north', 4.88, 8.12, 0.0, 3.8, -7.0 - WALL_HALF, -7.0 + WALL_HALF, 'wallpaper', 3.55);

  // 1F Waist-High Railings around the two B1 Stair Openings
  // SE Main B1 Stair (x in [8.8, 11.6], z in [2.4, 8.4]): North (z=2.4) OPEN!
  addRailing('rail_1f_b1_west', 8.7, 8.9, 0.0, 1.15, 2.4, 8.5);
  addRailing('rail_1f_b1_south', 8.7, 11.7, 0.0, 1.15, 8.3, 8.5);
  // NW Secret B1 Stair (x in [-11.5, -9.0], z in [-8.3, -2.4]): North (z=-8.3) opens through Boarded Shortcut!
  addRailing('rail_1f_b1_secret_east', -9.1, -8.9, 0.0, 1.15, -8.3, -2.3);

  // =========================================================================
  // 4. 2F INTERIOR WALLS, SECRET BOOKCASE ROOM & CRAWL DUCT #3 (y = 4.0 .. 7.8)
  // =========================================================================
  // 2F Master Bedroom North Wall
  addWallAlongXWithDoor('w_2f_bedroom_north_west', 1.0, -11.85, -8.0, 4.0, 7.8, -10.0, DOOR_W, DOOR_H, 'wallpaper');
  addWall('w_2f_stair_south', -8.0, -5.0, 4.0, 7.8, 1.0 - WALL_HALF, 1.0 + WALL_HALF, 'wallpaper', 7.55);
  addWall('w_2f_bedroom_north_east', -5.0, -4.0, 4.0, 7.8, 1.0 - WALL_HALF, 1.0 + WALL_HALF, 'wallpaper');

  // 2F->3F Stairwell Side Walls
  addWall('w_2f_stair_west', -8.0 - WALL_HALF, -8.0 + WALL_HALF, 4.0, 7.8, -7.0, 1.12, 'wallpaper', 8.0);
  addWall('w_2f_stair_east', -5.0 - WALL_HALF, -5.0 + WALL_HALF, 4.0, 7.8, -7.0, 1.12, 'wallpaper', 8.0);

  // 2F Master Bedroom East Wall
  addWallAlongZWithDoor('w_2f_bedroom_east', -4.0, 1.0, 9.85, 4.0, 7.8, 5.5, DOOR_W, DOOR_H, 'wallpaper');

  // 2F Study West Wall
  addWallAlongZWithDoor('w_2f_study_west', 4.0, 2.0, 9.85, 4.0, 7.8, 6.0, DOOR_W, DOOR_H, 'wallpaper');

  // 2F Study / Bathroom Divider Wall (z = +2.0, x in [+4.0, +11.85]):
  //   Door at x = +10.0 AND Crouch Crawl Vent #3 exit into Bathroom at x = +8.65!
  addWallAlongXWithOpenings(
    'w_2f_study_north',
    2.0,
    4.0,
    11.85,
    4.0,
    7.8,
    [
      { center: 8.65, width: 1.24, height: CRAWL_H, isCrawl: true },
      { center: 10.0, width: DOOR_W, height: DOOR_H },
    ],
    'wallpaper'
  );

  // 2F Secret Bookcase Room Partition (x in [4.0, 8.0], z in [2.0, 4.6]):
  //   South wall at z = +4.6 with opening at x = +6.0 (disguised by rotating Secret Bookcase!)
  addWallAlongXWithDoor('w_2f_secret_south', 4.6, 4.0, 8.0, 4.0, 7.8, 6.0, 1.66, 2.55, 'bookshelf');
  //   East wall at x = +8.0, z in [2.0, 4.6] with Crouch Crawl Vent #3 entry at z = +3.25!
  addWallAlongZWithOpenings(
    'w_2f_secret_east',
    8.0,
    2.0,
    4.6,
    4.0,
    7.8,
    [{ center: 3.25, width: 1.28, height: CRAWL_H, isCrawl: true }],
    'wallpaper'
  );
  //   Enclosed L-turn low sheet-metal duct in Study NW corner (x in [8.0, 9.36], z in [2.0, 4.02])
  addWall('w_2f_crawl_duct_east', 9.22, 9.36, 4.0, 4.0 + CRAWL_H + 0.14, 2.0, 4.02, 'darkOak');
  addWall('w_2f_crawl_duct_south', 8.0, 9.36, 4.0, 4.0 + CRAWL_H + 0.14, 3.88, 4.02, 'darkOak');
  addWall('w_2f_crawl_duct_roof', 8.0, 9.36, 4.0 + CRAWL_H, 4.0 + CRAWL_H + 0.18, 2.0, 4.02, 'darkOak', undefined, 'crawl_lintel');

  // 2F Bathroom West & North Walls
  addWall('w_2f_bath_west', 8.0 - WALL_HALF, 8.0 + WALL_HALF, 4.0, 7.8, -5.12, 2.0, 'bathroomWall');
  addWallAlongXWithDoor('w_2f_bath_north', -5.0, 8.0, 11.85, 4.0, 7.8, 10.0, DOOR_W, DOOR_H, 'bathroomWall');

  // 2F Stairwell Waist-High Railings
  addRailing('rail_2f_west', 4.9, 5.1, 4.0, 5.2, -7.0, 1.6);
  addRailing('rail_2f_east_north', 7.9, 8.1, 4.0, 5.2, -7.0, -5.0);
  addRailing('rail_2f_south', 4.9, 8.1, 4.0, 5.2, 1.4, 1.6);

  // =========================================================================
  // 5. 3F INTERIOR WALLS & RAILINGS (y = 8.0 .. 11.6)
  // =========================================================================
  // 3F Electrical Room West Wall (x = +3.0, z in [-9.85, +1.0]):
  //   Door at z = -4.5 AND Boarded Shortcut #2 at z = -8.2!
  addWallAlongZWithOpenings(
    'w_3f_elec_west',
    3.0,
    -9.85,
    1.0,
    8.0,
    11.6,
    [
      { center: -8.2, width: 1.5, height: 2.45 },
      { center: -4.5, width: DOOR_W, height: DOOR_H },
    ],
    'atticWall'
  );

  // 3F Electrical Room South Wall
  addWallAlongXWithDoor('w_3f_elec_south', 1.0, 3.0, 11.85, 8.0, 11.6, 7.5, DOOR_W, DOOR_H, 'atticWall');

  // 3F Attic Tool Area West Wall (open archway at z = +5.5)
  addWallAlongZWithDoor('w_3f_attic_west', 3.0, 1.0, 9.85, 8.0, 11.6, 5.5, 2.4, 2.7, 'atticWall');

  // 3F Stairwell Railings
  addRailing('rail_3f_west', -8.1, -7.9, 8.0, 9.2, -7.6, 1.0);
  addRailing('rail_3f_east', -5.1, -4.9, 8.0, 9.2, -7.6, 1.0);
  addRailing('rail_3f_north', -8.1, -4.9, 8.0, 9.2, -7.6, -7.4);

  // =========================================================================
  // 6. DOOR COLLIDERS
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
  // 6B. STAGE 3 INTERACTIVE MECHANISM COLLIDERS (Bookcase, Boarded Shortcuts, Steam, Sewer Gate/Exit)
  // =========================================================================
  const secretBookcase: SecretBookcaseDef = {
    id: 'secret_bookcase_2f',
    name: '2F 书房旋转书柜',
    floor: 2,
    hingePos: { x: 5.18, y: 4.0, z: 4.6 },
    centerPos: { x: 6.0, y: 5.25, z: 4.6 },
    width: 1.64,
    height: 2.52,
    depth: 0.34,
    colliderId: 'col_secret_bookcase_2f',
  };
  staticColliders.push({
    id: secretBookcase.colliderId,
    minX: 5.16,
    maxX: 6.84,
    minY: 4.0,
    maxY: 6.55,
    minZ: 4.42,
    maxZ: 4.78,
    blocksVision: true,
    enabled: true,
    tag: 'secret_door',
    shortcutId: secretBookcase.id,
  });

  const boardedShortcuts: BoardedShortcutDef[] = [
    {
      id: 'board_1f_b1_secret',
      name: '1F 储藏室地窖封死木板',
      floor: 1,
      room: '1F 储藏室',
      centerPos: { x: -10.25, y: 1.15, z: -8.3 },
      width: 2.45,
      height: 2.45,
      axis: 'x',
      colliderId: 'col_board_1f_b1_secret',
    },
    {
      id: 'board_3f_elec_north',
      name: '3F 配电室北侧封死木板',
      floor: 3,
      room: '3F 配电室',
      centerPos: { x: 3.0, y: 9.2, z: -8.2 },
      width: 1.52,
      height: 2.45,
      axis: 'z',
      colliderId: 'col_board_3f_elec_north',
    },
  ];
  for (const b of boardedShortcuts) {
    const hw = b.width * 0.5;
    staticColliders.push({
      id: b.colliderId,
      minX: b.axis === 'x' ? b.centerPos.x - hw : b.centerPos.x - 0.14,
      maxX: b.axis === 'x' ? b.centerPos.x + hw : b.centerPos.x + 0.14,
      minY: b.centerPos.y - b.height * 0.5,
      maxY: b.centerPos.y + b.height * 0.5,
      minZ: b.axis === 'z' ? b.centerPos.z - hw : b.centerPos.z - 0.14,
      maxZ: b.axis === 'z' ? b.centerPos.z + hw : b.centerPos.z + 0.14,
      blocksVision: false,
      enabled: true,
      tag: 'boarded',
      shortcutId: b.id,
    });
  }

  // B1 Steam Barrier blocking West Sewer until Boiler Steam Valve is turned off
  const steamValvePos: Vec3Like = { x: 10.6, y: -2.6, z: -7.5 };
  const steamBarrierPos: Vec3Like = { x: -2.4, y: -4.0, z: 6.4 };
  staticColliders.push({
    id: 'col_b1_steam_barrier',
    minX: -2.75,
    maxX: -2.05,
    minY: -4.0,
    maxY: -0.6,
    minZ: 3.1,
    maxZ: 9.8,
    blocksVision: false,
    enabled: true,
    tag: 'steam_barrier',
  });

  // B1 Sewer Iron Gate at x = -5.5, z = 6.5 (unlocked with cellar_key)
  const sewerGatePos: Vec3Like = { x: -5.5, y: -4.0, z: 6.5 };
  staticColliders.push({
    id: 'col_b1_sewer_gate',
    minX: -5.65,
    maxX: -5.35,
    minY: -4.0,
    maxY: -1.45,
    minZ: 5.55,
    maxZ: 7.45,
    blocksVision: false,
    enabled: true,
    tag: 'sewer_gate',
  });

  // B1 Sewer Exit Drainage Grate at x = -8.0, z = 9.82, y = -4.0 (Escape Ending B!)
  const sewerExitPos: Vec3Like = { x: -8.0, y: -4.0, z: 9.82 };
  staticColliders.push({
    id: 'col_b1_sewer_exit',
    minX: -9.05,
    maxX: -6.95,
    minY: -4.0,
    maxY: -1.55,
    minZ: 9.55,
    maxZ: 9.95,
    blocksVision: false,
    enabled: true,
    tag: 'exit',
  });

  // 3F -> 1F NE Escape Chute (enclosed vertical duct passing through 2F NE corner)
  const escapeChute: EscapeChuteDef = {
    id: 'chute_3f_to_1f',
    name: '3F→1F 东北布草逃生滑道',
    fromFloor: 3,
    toFloor: 1,
    entryPos: { x: 10.8, y: 8.0, z: -8.6 },
    landingPos: { x: 10.8, y: 0.0, z: -8.6 },
  };
  // Solid enclosed sheet-metal shaft box passing through 2F NE corner (clear of wp_2f_ne_corner at x=9.5,z=-8.5!)
  staticColliders.push({
    id: 'col_chute_shaft_2f',
    minX: 10.35,
    maxX: 11.75,
    minY: 4.0,
    maxY: 8.0,
    minZ: -9.75,
    maxZ: -8.15,
    blocksVision: true,
    enabled: true,
    tag: 'wall',
  });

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
  // 8. DRAWER CABINET COLLIDERS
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
  // 10. STATIC ATMOSPHERIC FURNITURE & ITEM SUPPORT SURFACES (B1 / 1F / 2F / 3F)
  // =========================================================================
  // --- B1 Props ---
  // B1 Boiler Room Iron Furnace (NE corner, clear of valve at 10.6,-7.5 & wp_b1_boiler_center at 8.2,-5.2)
  addProp({
    id: 'prop_b1_furnace',
    minX: 10.4,
    maxX: 11.82,
    minY: -4.0,
    maxY: -1.35,
    minZ: -6.2,
    maxZ: -3.6,
    material: 'rustedIron',
    collider: true,
    blocksVision: true,
  });
  // B1 Boiler Room Workbench (flush against north wall east of Crawl #1 exit -> keeps z=-8.6 wide open!)
  addProp({
    id: 'prop_b1_boiler_bench',
    minX: 6.8,
    maxX: 8.6,
    minY: -4.0,
    maxY: -3.1,
    minZ: -9.78,
    maxZ: -8.85,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });
  // B1 Boiler Tool Rack (supports spawn_shotgun_b1_boiler at 9.5, -3.05, 0.1)
  addProp({
    id: 'prop_b1_boiler_rack',
    minX: 8.8,
    maxX: 10.2,
    minY: -4.0,
    maxY: -3.1,
    minZ: -0.6,
    maxZ: 0.7,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  // B1 Coal Hall Shelf (supports spawn_valve_b1_coal_shelf at 5.4, -3.05, 8.6)
  addProp({
    id: 'prop_b1_coal_shelf',
    minX: 4.5,
    maxX: 6.2,
    minY: -4.0,
    maxY: -3.1,
    minZ: 7.9,
    maxZ: 9.5,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });
  // B1 Wine Cellar East Barrel Table (supports spawn_cellar_key_b1_cellar at 3.3, -3.05, -5.2)
  addProp({
    id: 'prop_b1_cellar_barrel_table',
    minX: 2.8,
    maxX: 3.85,
    minY: -4.0,
    maxY: -3.1,
    minZ: -6.2,
    maxZ: -4.2,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  // B1 Old Dungeon West Wall Weapon Desk (moved out from under NW stairs; supports spawn_shotgun_b1_dungeon)
  addProp({
    id: 'prop_b1_dungeon_desk',
    minX: -11.82,
    maxX: -10.65,
    minY: -4.0,
    maxY: -3.1,
    minZ: -1.1,
    maxZ: 0.7,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  // B1 Old Dungeon East Bench (supports spawn_b1_dungeon_bench at -5.8, -3.05, -6.4; clear of wp_b1_dungeon_north)
  addProp({
    id: 'prop_b1_dungeon_bench',
    minX: -6.4,
    maxX: -5.2,
    minY: -4.0,
    maxY: -3.1,
    minZ: -6.95,
    maxZ: -5.85,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });

  // --- 1F Props ---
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
  // Placed cleanly along Kitchen South wall so Crawl #2 Fireplace Tunnel exit (x=-4, z=8.4) is 100% wide open!
  addProp({
    id: 'prop_1f_kitchen_shelf',
    minX: -8.65,
    maxX: -6.95,
    minY: 0.0,
    maxY: 0.9,
    minZ: 8.92,
    maxZ: 9.78,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_1f_storage_crate',
    minX: -5.85,
    maxX: -4.55,
    minY: 0.0,
    maxY: 0.9,
    minZ: -3.85,
    maxZ: -2.55,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_1f_storage_weapon_crate',
    minX: -8.6,
    maxX: -7.8,
    minY: 0.0,
    maxY: 0.9,
    minZ: -9.5,
    maxZ: -8.6,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });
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
  // 1F East Chapel Altar & Pew Bench (supports Chapel spawns at 11.2,-2.0 / 11.2,-5.8 / 9.6,-4.6)
  addProp({
    id: 'prop_1f_east_console',
    minX: 10.9,
    maxX: 11.82,
    minY: 0.0,
    maxY: 0.92,
    minZ: -3.2,
    maxZ: -0.8,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_1f_chapel_altar',
    minX: 10.9,
    maxX: 11.82,
    minY: 0.0,
    maxY: 0.92,
    minZ: -6.8,
    maxZ: -4.4,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_1f_chapel_pew',
    minX: 8.3,
    maxX: 9.0,
    minY: 0.0,
    maxY: 0.92,
    minZ: -6.0,
    maxZ: -3.6,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // --- 2F Props ---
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
  // 2F Study East Bookshelf (now uses authentic bookshelf texture!)
  addProp({
    id: 'prop_2f_study_bookshelf',
    minX: 11.15,
    maxX: 11.82,
    minY: 4.0,
    maxY: 6.55,
    minZ: 3.4,
    maxZ: 6.8,
    material: 'bookshelf',
    collider: true,
    blocksVision: true,
  });
  // 2F Secret Bookcase Room Table (flush against NW corner, leaving Crawl #3 entrance at x=8.0, z=3.25 wide open!)
  addProp({
    id: 'prop_2f_secret_table',
    minX: 4.28,
    maxX: 6.45,
    minY: 4.0,
    maxY: 4.88,
    minZ: 2.18,
    maxZ: 3.05,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  // 2F Bedroom Night Table (supports spawn_crossbow_bedroom_table at -10.8, 4.95, 8.6)
  addProp({
    id: 'prop_2f_bedroom_nighttable',
    minX: -11.4,
    maxX: -10.2,
    minY: 4.0,
    maxY: 4.9,
    minZ: 8.0,
    maxZ: 9.2,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });
  // 2F North Corridor Side Table (supports spawn_cellar_key_2f_north at 1.0, 4.95, -9.2)
  addProp({
    id: 'prop_2f_north_console',
    minX: 0.2,
    maxX: 1.8,
    minY: 4.0,
    maxY: 4.9,
    minZ: -9.8,
    maxZ: -9.05,
    material: 'darkOak',
    collider: true,
    blocksVision: false,
  });

  // --- 3F Props ---
  addProp({
    id: 'prop_3f_elec_transformer',
    minX: 10.75,
    maxX: 11.82,
    minY: 8.0,
    maxY: 10.1,
    minZ: -7.2,
    maxZ: -4.4,
    material: 'rustedIron',
    collider: true,
    blocksVision: true,
  });
  addProp({
    id: 'prop_3f_elec_shelf',
    minX: 10.7,
    maxX: 11.82,
    minY: 8.0,
    maxY: 9.0,
    minZ: -3.6,
    maxZ: -2.2,
    material: 'rustedIron',
    collider: true,
    blocksVision: false,
  });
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
    minX: -9.8,
    maxX: -8.5,
    minY: 8.0,
    maxY: 8.9,
    minZ: 8.0,
    maxZ: 9.2,
    material: 'crateWood',
    collider: true,
    blocksVision: false,
  });

  const crawlTunnels: CrawlTunnelDef[] = [
    {
      id: 'crawl_b1_boiler_dungeon',
      name: 'B1 锅炉-地牢地下管涵',
      floor: 0,
      testPos: { x: 0.0, y: -4.0, z: -8.6 },
      entryPos: { x: -4.0, y: -4.0, z: -8.6 },
      exitPos: { x: 4.0, y: -4.0, z: -8.6 },
      destinationHint: '连通 B1 旧地牢与锅炉房（蹲下钻过，追猎者无法进入）',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_1f_kitchen_foyer',
      name: '1F 厨房-前厅壁炉暗洞',
      floor: 1,
      testPos: { x: -4.0, y: 0.0, z: 8.4 },
      entryPos: { x: -4.0, y: 0.0, z: 8.4 },
      exitPos: { x: -4.0, y: 0.0, z: 8.4 },
      destinationHint: '连通 1F 大门前厅与厨房（蹲下钻过，追猎者无法进入）',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_2f_secret_bath',
      name: '2F 书柜暗室-浴室通风管',
      floor: 2,
      testPos: { x: 8.65, y: 4.0, z: 2.0 },
      entryPos: { x: 8.0, y: 4.0, z: 3.25 },
      exitPos: { x: 8.65, y: 4.0, z: 2.0 },
      destinationHint: '连通 2F 书柜暗室与浴室（蹲下钻过，追猎者无法进入）',
      clearanceHeight: CRAWL_H,
    },
  ];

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
    secretBookcase,
    boardedShortcuts,
    escapeChute,
    steamValvePos,
    steamBarrierPos,
    sewerGatePos,
    sewerExitPos,
    crawlTunnels,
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
