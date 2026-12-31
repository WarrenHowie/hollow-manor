import type { ColliderBox, FloorNumber, Vec3Like } from '../core/types.ts';
import type {
  BoardedShortcutDef,
  CrawlTunnelDef,
  EscapeChuteDef,
  ManorLayoutData,
  PropBoxDef,
  SecretBookcaseDef,
  WallMaterialKey,
  WallSegmentDef,
} from './layout/types.ts';
import {
  createDoorDefs,
  createDrawerDefs,
  createFloorSlabs,
  createHideSpotDefs,
  createItemSpawns,
  createSlopes,
  DOOR_H,
  DOOR_W,
} from './layout/fixtures.ts';
import { createWaypoints } from './layout/waypoints.ts';

export type {
  BoardedShortcutDef,
  CrawlTunnelDef,
  DoorDef,
  DrawerDef,
  EscapeChuteDef,
  HideSpotDef,
  ManorLayoutData,
  PropBoxDef,
  PropMaterialKey,
  SecretBookcaseDef,
  WallMaterialKey,
  WallSegmentDef,
} from './layout/types.ts';

const WALL_THICK = 0.24;
const WALL_HALF = WALL_THICK / 2;
const CRAWL_H = 1.36; // Standing (1.75m) & Stalker (2.18m) blocked; Crouch (0.96m, eye 0.84m) passes with clear view!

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
  addRailing('rail_1f_b1_secret_west', -11.58, -11.42, 0.0, 1.15, -8.3, -2.3);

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
      entryPos: { x: -3.2, y: 0.0, z: 8.4 },
      exitPos: { x: -4.8, y: 0.0, z: 8.4 },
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
