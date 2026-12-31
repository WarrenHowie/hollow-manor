import type {
  ColliderBox,
  FloorNumber,
  FloorSlab,
  GlassHazardZone,
  ItemSpawnSpot,
  SlopeZone,
  Vec3Like,
  WaypointNode,
} from '../../core/types.ts';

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
  axis?: 'x' | 'z';
  style?: 'bookcase' | 'fireplace' | 'wardrobe_panel';
  openYawDelta?: number;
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
  /** Walkable start/end points on both sides of the crawl tunnel */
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
  secretDoors: SecretBookcaseDef[];
  boardedShortcuts: BoardedShortcutDef[];
  escapeChute: EscapeChuteDef;
  escapeChutes: EscapeChuteDef[];
  steamValvePos: Vec3Like;
  steamBarrierPos: Vec3Like;
  sewerGatePos: Vec3Like;
  sewerExitPos: Vec3Like;
  wellPos: Vec3Like;
  safePos: Vec3Like;
  plankBridgePos: Vec3Like;
  plankBridgeSlab: FloorSlab;
  displayCasePos: Vec3Like;
  courtyardExitPos: Vec3Like;
  glassHazards: GlassHazardZone[];
  crawlTunnels: CrawlTunnelDef[];
}
