import type { ColliderBox, FloorSlab, Vec3Like } from '../core/types.ts';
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
  createGlassHazardZones,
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
const CRAWL_H = 1.36; // Standing (1.75m) & Stalker (2.18m) blocked; Crouch (0.96m, eye 0.84m) passes smoothly!

export function buildManorLayoutData(): ManorLayoutData {
  const floorSlabs = createFloorSlabs();
  const slopes = createSlopes();
  const doors = createDoorDefs();
  const drawers = createDrawerDefs();
  const hideSpots = createHideSpotDefs();
  const itemSpawns = createItemSpawns(drawers);
  const glassHazards = createGlassHazardZones();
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

  const addRailing = (
    id: string,
    minX: number,
    maxX: number,
    floorY: number,
    minZ: number,
    maxZ: number
  ) => {
    railingMeshes.push({
      id,
      minX,
      maxX,
      minY: floorY,
      maxY: floorY + 1.05,
      minZ,
      maxZ,
      material: 'darkOak',
    });
    staticColliders.push({
      id: `col_${id}`,
      minX,
      maxX,
      minY: floorY,
      maxY: floorY + 2.2,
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
  // 1. OUTER ENVELOPE WALLS (B1 / 1F Main + Backyard / 2F / 3F)
  // =========================================================================

  // --- B1 Outer Stone Walls (y = -4.0..0.0) ---
  addWall('outer_b1_south', -18.0, 18.0, -4.0, 0.0, 14.0 - WALL_HALF, 14.0 + WALL_HALF, 'stoneBrick');
  addWall('outer_b1_west', -18.0 - WALL_HALF, -18.0 + WALL_HALF, -4.0, 0.0, -10.0, 14.0, 'stoneBrick');
  addWall('outer_b1_east', 18.0 - WALL_HALF, 18.0 + WALL_HALF, -4.0, 0.0, -10.0, 14.0, 'stoneBrick');
  // B1 North Wall has an open archway at x in [11.8, 15.0] leading into Shed Underground Stair Tunnel
  addWallAlongXWithOpenings(
    'outer_b1_north',
    -10.0,
    -18.0,
    18.0,
    -4.0,
    0.0,
    [{ center: 13.4, width: 3.1, height: 3.6 }],
    'stoneBrick'
  );
  // B1 Shed Underground Stair Tunnel side & end walls (x in [11.2, 15.6], z in [-16.6, -10.0])
  addWall('b1_shed_tunnel_west', 11.2 - WALL_HALF, 11.2 + WALL_HALF, -4.0, 0.0, -16.6, -10.0, 'stoneBrick');
  addWall('b1_shed_tunnel_east', 15.6 - WALL_HALF, 15.6 + WALL_HALF, -4.0, 0.0, -16.6, -10.0, 'stoneBrick');
  addWall('b1_shed_tunnel_north', 11.2, 15.6, -4.0, 0.0, -16.6 - WALL_HALF, -16.6 + WALL_HALF, 'stoneBrick');

  // --- 1F Main House Outer Walls (y = 0.0..4.0) ---
  addWall('outer_1f_west', -18.0 - WALL_HALF, -18.0 + WALL_HALF, 0.0, 4.0, -10.0, 14.0, 'wallpaper');
  addWall('outer_1f_east', 18.0 - WALL_HALF, 18.0 + WALL_HALF, 0.0, 4.0, -10.0, 14.0, 'wallpaper');
  // 1F South Wall with Main Exit Door alcove (center x = 0, width 2.2m)
  addWallAlongXWithOpenings(
    'outer_1f_south',
    14.0,
    -18.0,
    18.0,
    0.0,
    4.0,
    [{ center: 0.0, width: 2.2, height: 2.7 }],
    'wallpaper'
  );
  // Solid backing behind Main Exit Door (removed visually by rig; collider blocks until unlocked)
  staticColliders.push({
    id: 'col_exit_door_blocker',
    minX: -1.15,
    maxX: 1.15,
    minY: 0.0,
    maxY: 2.8,
    minZ: 13.72,
    maxZ: 14.18,
    blocksVision: true,
    enabled: true,
    tag: 'exit',
  });

  // 1F North Wall (z = -10.0) separating Main House from Foggy Backyard:
  //   - Crawl #1 (Greenhouse <-> Dining) at x = -12.4
  //   - Boarded Backyard Glass Door at x = 0.0 (width 2.0m)
  //   - Crawl #2 (East Chapel <-> Tool Shed) at x = +11.0
  addWallAlongXWithOpenings(
    'outer_1f_north',
    -10.0,
    -18.0,
    18.0,
    0.0,
    4.0,
    [
      { center: -12.4, width: 1.36, height: CRAWL_H, isCrawl: true },
      { center: 0.0, width: 2.0, height: DOOR_H },
      { center: 11.0, width: 1.36, height: CRAWL_H, isCrawl: true },
    ],
    'stoneBrick'
  );

  // --- 1F Enclosed Foggy Backyard Perimeter Walls (Z in [-18, -10], open sky above!) ---
  addWall('yard_wall_west', -18.0 - WALL_HALF, -18.0 + WALL_HALF, 0.0, 4.2, -18.0, -10.0, 'stoneBrick');
  addWall('yard_wall_east', 18.0 - WALL_HALF, 18.0 + WALL_HALF, 0.0, 4.2, -18.0, -10.0, 'stoneBrick');
  // Backyard North Wall with Ending C Iron Escape Gate opening at x = 0.0 (width 2.6m)
  addWallAlongXWithOpenings(
    'yard_wall_north',
    -18.0,
    -18.0,
    18.0,
    0.0,
    4.2,
    [{ center: 0.0, width: 2.6, height: 3.1 }],
    'stoneBrick'
  );
  staticColliders.push({
    id: 'col_courtyard_exit_blocker',
    minX: -1.35,
    maxX: 1.35,
    minY: 0.0,
    maxY: 3.2,
    minZ: -18.18,
    maxZ: -17.65,
    blocksVision: false,
    enabled: true,
    tag: 'courtyard_exit',
  });

  // --- 2F & 3F Outer Walls (Z in [-10, +14]) ---
  const addUpperOuterBox = (floorY: number, wallTopY: number, mat: WallMaterialKey, suffix: string) => {
    addWall(`outer_${suffix}_north`, -18.0, 18.0, floorY, wallTopY, -10.0 - WALL_HALF, -10.0 + WALL_HALF, mat);
    addWall(`outer_${suffix}_south`, -18.0, 18.0, floorY, wallTopY, 14.0 - WALL_HALF, 14.0 + WALL_HALF, mat);
    addWall(`outer_${suffix}_west`, -18.0 - WALL_HALF, -18.0 + WALL_HALF, floorY, wallTopY, -10.0, 14.0, mat);
    addWall(`outer_${suffix}_east`, 18.0 - WALL_HALF, 18.0 + WALL_HALF, floorY, wallTopY, -10.0, 14.0, mat);
  };
  addUpperOuterBox(4.0, 8.0, 'wallpaper', '2f');
  addUpperOuterBox(8.0, 11.8, 'atticWall', '3f');

  // =========================================================================
  // 2. B1 INTERIOR WALLS (y = -4.0..0.0)
  // =========================================================================
  // x = -8.0 separates Dungeon/Laundry from Safe Vault/Crypt/Sewer:
  //   Crawl #7 at z=-6.2, door_b1_dungeon_crypt at z=0.0, door_b1_laundry_crypt at z=2.8
  addWallAlongZWithOpenings(
    'w_b1_west_div',
    -8.0,
    -10.0,
    14.0,
    -4.0,
    0.0,
    [
      { center: -6.2, width: 1.36, height: CRAWL_H, isCrawl: true },
      { center: 0.0, width: DOOR_W, height: DOOR_H },
      { center: 2.8, width: DOOR_W, height: DOOR_H },
    ],
    'stoneBrick'
  );

  // x = +4.0 (z in [-10..+4]) separates Safe Vault/Crypt from Boiler:
  //   Crawl #8 at z=-6.2, door_b1_boiler_crypt at z=0.4
  addWallAlongZWithOpenings(
    'w_b1_east_div_n',
    4.0,
    -10.0,
    4.0,
    -4.0,
    0.0,
    [
      { center: -6.2, width: 1.36, height: CRAWL_H, isCrawl: true },
      { center: 0.4, width: DOOR_W, height: DOOR_H },
    ],
    'stoneBrick'
  );
  // x = +6.0 (z in [+4..+14]) separates Sewer from Garage Pit/Coal Hall (solid!)
  addWall('w_b1_sewer_east', 6.0 - WALL_HALF, 6.0 + WALL_HALF, -4.0, 0.0, 4.0, 14.0, 'stoneBrick');
  // Close tiny jog x in [4..6] at z = 4.0
  addWall('w_b1_sewer_jog', 4.0, 6.0, -4.0, 0.0, 4.0 - WALL_HALF, 4.0 + WALL_HALF, 'stoneBrick');

  // z = -2.0 (x in [-8..+4]) separates B1 Safe Vault from Central Crypt (door at x=-2.0)
  addWallAlongXWithOpenings(
    'w_b1_vault_south',
    -2.0,
    -8.0,
    4.0,
    -4.0,
    0.0,
    [{ center: -2.0, width: DOOR_W, height: DOOR_H }],
    'stoneBrick'
  );

  // z = +2.0 west wing (x in [-18..-8]) open archway at x=-13.0
  addWallAlongXWithOpenings(
    'w_b1_west_mid',
    2.0,
    -18.0,
    -8.0,
    -4.0,
    0.0,
    [{ center: -13.0, width: 2.6, height: 2.9 }],
    'stoneBrick'
  );

  // z = +2.0 east wing (x in [+4..+18]) open archway at x=+10.0
  addWallAlongXWithOpenings(
    'w_b1_east_mid',
    2.0,
    4.0,
    18.0,
    -4.0,
    0.0,
    [{ center: 10.0, width: 3.0, height: 2.9 }],
    'stoneBrick'
  );

  // z = +4.0 (x in [-8..+4]) separates Central Crypt from Sewer Escape (door at x=0.0)
  addWallAlongXWithOpenings(
    'w_b1_sewer_north',
    4.0,
    -8.0,
    4.0,
    -4.0,
    0.0,
    [{ center: 0.0, width: DOOR_W, height: DOOR_H }],
    'stoneBrick'
  );
  // B1 Sewer narrow inner channel side walls (x=-3.2 and x=+3.2 from z=6.6..14.0) so Steam & Gate cleanly seal passage!
  addWall('w_b1_sewer_ch_w', -3.2 - WALL_HALF, -3.2 + WALL_HALF, -4.0, 0.0, 6.6, 14.0, 'stoneBrick');
  addWall('w_b1_sewer_ch_e', 3.2 - WALL_HALF, 3.2 + WALL_HALF, -4.0, 0.0, 6.6, 14.0, 'stoneBrick');
  addWall('w_b1_sewer_wing_w', -8.0, -3.2, -4.0, 0.0, 6.6 - WALL_HALF, 6.6 + WALL_HALF, 'stoneBrick');
  addWall('w_b1_sewer_wing_e', 3.2, 6.0, -4.0, 0.0, 6.6 - WALL_HALF, 6.6 + WALL_HALF, 'stoneBrick');

  // B1 Sewer dynamic puzzle colliders (Steam barrier at z=7.4, Sewer Gate at z=10.2, Exit Grate at z=13.75)
  staticColliders.push({
    id: 'col_b1_steam_barrier',
    minX: -3.2,
    maxX: 3.2,
    minY: -4.0,
    maxY: -0.6,
    minZ: 7.0,
    maxZ: 7.8,
    blocksVision: false,
    enabled: true,
    tag: 'steam_barrier',
    shortcutId: 'steam_valve_b1',
  });
  staticColliders.push({
    id: 'col_b1_sewer_gate',
    minX: -3.2,
    maxX: 3.2,
    minY: -4.0,
    maxY: -0.6,
    minZ: 10.05,
    maxZ: 10.35,
    blocksVision: false,
    enabled: true,
    tag: 'sewer_gate',
    shortcutId: 'sewer_gate_b1',
  });
  staticColliders.push({
    id: 'col_b1_sewer_exit',
    minX: -1.6,
    maxX: 1.6,
    minY: -4.0,
    maxY: -1.2,
    minZ: 13.6,
    maxZ: 14.1,
    blocksVision: false,
    enabled: true,
    tag: 'exit',
  });

  // B1 Central Crypt decorative stone pillars (offset south of main E-W walk corridor!)
  for (const [px, pz] of [
    [-5.2, 1.5],
    [1.6, 1.5],
  ]) {
    addProp({
      id: `prop_b1_pillar_${px}_${pz}`,
      minX: px - 0.38,
      maxX: px + 0.38,
      minY: -4.0,
      maxY: 0.0,
      minZ: pz - 0.38,
      maxZ: pz + 0.38,
      material: 'stoneBrick',
      collider: true,
      blocksVision: true,
      tag: 'wall',
    });
  }

  // =========================================================================
  // 3. 1F INTERIOR & BACKYARD PARTITION WALLS (y = 0.0..4.0)
  // =========================================================================
  // Backyard West Greenhouse partition at x = -11.0 (wide broken archway at z = -14.0)
  addWallAlongZWithOpenings(
    'w_1f_yard_greenhouse',
    -11.0,
    -18.0,
    -10.0,
    0.0,
    3.6,
    [{ center: -14.0, width: 3.2, height: 2.9 }],
    'stoneBrick'
  );
  // Backyard East Tool Shed partition at x = +10.0 (door_1f_shed_yard at z = -14.2)
  addWallAlongZWithOpenings(
    'w_1f_yard_shed',
    10.0,
    -18.0,
    -10.0,
    0.0,
    3.6,
    [{ center: -14.2, width: DOOR_W, height: DOOR_H }],
    'darkOak'
  );

  // 1F West Wing Divider x = -10.0 (z in [-10..+14]):
  //   door_1f_dining_foyer at z=-5.5, door_1f_kitchen_foyer at z=6.5, Crawl #3 at z=11.0
  addWallAlongZWithOpenings(
    'w_1f_west_div',
    -10.0,
    -10.0,
    14.0,
    0.0,
    4.0,
    [
      { center: -5.5, width: DOOR_W, height: DOOR_H },
      { center: 6.5, width: DOOR_W, height: DOOR_H },
      { center: 11.0, width: 1.36, height: CRAWL_H, isCrawl: true },
    ],
    'wallpaper'
  );

  // 1F West Cold Pantry / West B1 Stairwall at x = -14.6 (z in [-10..+2]):
  //   1F Dining Fireplace Secret Door opening at z = -0.4 (width 1.72m)!
  addWallAlongZWithOpenings(
    'w_1f_pantry_div',
    -14.6,
    -10.0,
    2.0,
    0.0,
    4.0,
    [{ center: -0.4, width: DOOR_W, height: DOOR_H }],
    'stoneBrick'
  );

  // 1F Dining <-> Kitchen Divider at z = +2.0 (x in [-18..-10]): door at x=-12.4
  addWallAlongXWithOpenings(
    'w_1f_kitchen_dining',
    2.0,
    -18.0,
    -10.0,
    0.0,
    4.0,
    [{ center: -12.4, width: DOOR_W, height: DOOR_H }],
    'kitchenWall'
  );

  // 1F East Wing Divider x = +10.0 (z in [-10..+14]):
  //   door_1f_chapel_foyer at z=-5.0, door_1f_garage_foyer at z=7.2
  addWallAlongZWithOpenings(
    'w_1f_east_div',
    10.0,
    -10.0,
    14.0,
    0.0,
    4.0,
    [
      { center: -5.0, width: DOOR_W, height: DOOR_H },
      { center: 7.2, width: DOOR_W, height: DOOR_H },
    ],
    'wallpaper'
  );

  // 1F Chapel <-> Garage Divider at z = +2.0 (x in [+10..+18]): door at x=12.2
  addWallAlongXWithOpenings(
    'w_1f_garage_chapel',
    2.0,
    10.0,
    18.0,
    0.0,
    4.0,
    [{ center: 12.2, width: DOOR_W, height: DOOR_H }],
    'stoneBrick'
  );

  // 1F Stairwell Guardrails around ALL 3 B1 openings
  //   West Pantry B1 stair (x [-17.4..-14.8], z [-8.0..-2.0]): west rail & north rail (south z=-2.0 open for entry)
  addRailing('rail_1f_b1_west_w', -17.52, -17.36, 0.0, -8.05, -2.0);
  addRailing('rail_1f_b1_west_n', -17.45, -14.75, 0.0, -8.12, -7.95);
  //   East B1 stair (x [14.6..17.4], z [3.6..9.6]): west, east & south rails (north z=3.6 open for entry)
  addRailing('rail_1f_b1_east_w', 14.48, 14.64, 0.0, 3.6, 9.65);
  addRailing('rail_1f_b1_east_e', 17.36, 17.52, 0.0, 3.6, 9.65);
  addRailing('rail_1f_b1_east_s', 14.55, 17.45, 0.0, 9.55, 9.72);
  //   Backyard Shed B1 stair (x [12.0..14.8], z [-16.2..-10.4]): west/east/south rails
  addRailing('rail_1f_shed_w', 11.88, 12.04, 0.0, -16.2, -10.35);
  addRailing('rail_1f_shed_e', 14.76, 14.92, 0.0, -16.2, -10.35);
  addRailing('rail_1f_shed_s', 11.95, 14.85, 0.0, -10.48, -10.32);

  // =========================================================================
  // 4. 2F INTERIOR WALLS & SERVANT WALL CAVITY (y = 4.0..8.0)
  // =========================================================================
  // 2F South Servant Wall Cavity Front Wall at z = +11.2 (x in [-10..+10], completely solid from Gallery!)
  addWall('w_2f_cavity_north', -10.0, 10.0, 4.0, 8.0, 11.2 - WALL_HALF, 11.2 + WALL_HALF, 'wallpaper');

  // 2F West Wing Divider x = -10.0 (z in [-10..+14]):
  //   Crawl #4 (Nursery <-> North Hall) at z=-8.2
  //   door_2f_master_gallery at z=6.0
  //   Secret Door #2 (Double-Backed Wardrobe -> Servant Wall Cavity) at z=12.6
  addWallAlongZWithOpenings(
    'w_2f_west_div',
    -10.0,
    -10.0,
    14.0,
    4.0,
    8.0,
    [
      { center: -8.2, width: 1.36, height: CRAWL_H, isCrawl: true },
      { center: 6.0, width: DOOR_W, height: DOOR_H },
      { center: 12.6, width: DOOR_W, height: DOOR_H },
    ],
    'wallpaper'
  );

  // 2F Nursery <-> Master Bedroom Divider at z = +2.0 (x in [-18..-10]): door at x=-13.6
  addWallAlongXWithOpenings(
    'w_2f_nursery_master',
    2.0,
    -18.0,
    -10.0,
    4.0,
    8.0,
    [{ center: -13.6, width: DOOR_W, height: DOOR_H }],
    'wallpaper'
  );

  // 2F East Wing Divider x = +10.0 (z in [-10..+14]):
  //   door_2f_trophy_north at z=-8.4
  //   door_2f_study_gallery at z=6.5
  //   Open hidden alcove from Servant Wall Cavity into Study South at z=12.6 (width 1.8m)
  addWallAlongZWithOpenings(
    'w_2f_east_div',
    10.0,
    -10.0,
    14.0,
    4.0,
    8.0,
    [
      { center: -8.4, width: DOOR_W, height: DOOR_H },
      { center: 6.5, width: DOOR_W, height: DOOR_H },
      { center: 12.6, width: 1.8, height: 2.5 },
    ],
    'wallpaper'
  );

  // 2F Trophy/Bathroom <-> Study Divider at z = +2.0 (x in [+10..+18]):
  //   door_2f_trophy_study at x=12.0, Crawl #5 (Secret Room <-> Trophy) at x=15.8
  addWallAlongXWithOpenings(
    'w_2f_trophy_study',
    2.0,
    10.0,
    18.0,
    4.0,
    8.0,
    [
      { center: 12.0, width: DOOR_W, height: DOOR_H },
      { center: 15.8, width: 1.36, height: CRAWL_H, isCrawl: true },
    ],
    'bathroomWall'
  );

  // 2F Study Secret Bookcase Partition at x = +14.0 (z in [+2..+10]) + closing south wall z=+10 (x in [14..18]):
  //   Secret Door #1 (Rotating Bookcase) at z=6.5
  addWallAlongZWithOpenings(
    'w_2f_study_secret_div',
    14.0,
    2.0,
    10.0,
    4.0,
    8.0,
    [{ center: 6.5, width: DOOR_W, height: DOOR_H }],
    'bookshelf'
  );
  addWall('w_2f_study_secret_south', 14.0, 18.0, 4.0, 8.0, 10.0 - WALL_HALF, 10.0 + WALL_HALF, 'bookshelf');

  // 2F Guardrails around 1F->2F West & East Stairwells (open on north z=-6.5 where players exit at 2F)
  //   West Stair (x [-9.6..-6.8], z [-6.5..1.5]): west, east & south rails
  addRailing('rail_2f_wstair_w', -9.72, -9.56, 4.0, -6.5, 1.55);
  addRailing('rail_2f_wstair_e', -6.88, -6.72, 4.0, -6.5, 1.55);
  addRailing('rail_2f_wstair_s', -9.65, -6.75, 4.0, 1.45, 1.62);
  //   East Stair (x [6.2..9.2], z [-6.5..1.5]): west, east & south rails
  addRailing('rail_2f_estair_w', 6.12, 6.28, 4.0, -6.5, 1.55);
  addRailing('rail_2f_estair_e', 9.16, 9.32, 4.0, -6.5, 1.55);
  addRailing('rail_2f_estair_s', 6.15, 9.25, 4.0, 1.45, 1.62);

  // =========================================================================
  // 5. 3F INTERIOR WALLS & COLLAPSED CHASM (y = 8.0..11.8)
  // =========================================================================
  // 3F West Wing Partition x = -3.0 (z in [-10..+14]):
  //   Open north arch at z=-8.4 (clear of west stair!), door_3f_west_bridge at z=2.4; solid along chasm & vault!
  addWallAlongZWithOpenings(
    'w_3f_west_div',
    -3.0,
    -10.0,
    14.0,
    8.0,
    11.8,
    [
      { center: -8.4, width: 2.2, height: 2.8 },
      { center: 2.4, width: DOOR_W, height: DOOR_H },
    ],
    'atticWall'
  );

  // 3F East Wing Partition x = +5.0 (z in [-10..+14]):
  //   Crawl #6 (North Attic Vent) at z=-8.6, door_3f_elec_west at z=-2.0; solid along chasm & vault!
  addWallAlongZWithOpenings(
    'w_3f_east_div',
    5.0,
    -10.0,
    14.0,
    8.0,
    11.8,
    [
      { center: -8.6, width: 1.36, height: CRAWL_H, isCrawl: true },
      { center: -2.0, width: DOOR_W, height: DOOR_H },
    ],
    'atticWall'
  );

  // 3F Stairwell Guardrails:
  //   West Attic Stair (x [-5.8..-3.0], z [-7.2..0.8]) — exits south at z=+0.8!
  addRailing('rail_3f_wstair_w', -5.92, -5.76, 8.0, -7.25, 0.8);
  addRailing('rail_3f_wstair_n', -5.85, -3.0, 8.0, -7.32, -7.15);
  //   East Attic Stair (x [10.6..13.2], z [-7.2..-1.2]) — exits north at z=-7.2!
  addRailing('rail_3f_estair_w', 10.48, 10.64, 8.0, -7.2, -1.15);
  addRailing('rail_3f_estair_e', 13.16, 13.32, 8.0, -7.2, -1.15);
  addRailing('rail_3f_estair_s', 10.55, 13.25, 8.0, -1.28, -1.12);

  // 3F Collapsed Chasm Rim Railings (x [-3.0..5.0], z [4.8..9.4]):
  //   Leave bridge crossing gap at x in [-0.8, 2.0] on North (z=4.8) & South (z=9.4) rims!
  addRailing('rail_3f_chasm_n_w', -2.95, -0.8, 8.0, 4.7, 4.86);
  addRailing('rail_3f_chasm_n_e', 2.0, 4.95, 8.0, 4.7, 4.86);
  addRailing('rail_3f_chasm_s_w', -2.95, -0.8, 8.0, 9.34, 9.5);
  addRailing('rail_3f_chasm_s_e', 2.0, 4.95, 8.0, 9.34, 9.5);
  // Invisible safety gate across bridge crossing UNTIL wooden plank is placed (prevents accidental pit fall!)
  staticColliders.push({
    id: 'col_3f_chasm_bridge_gate',
    minX: -0.9,
    maxX: 2.1,
    minY: 8.0,
    maxY: 10.2,
    minZ: 4.75,
    maxZ: 9.45,
    blocksVision: false,
    enabled: true,
    tag: 'chasm_gate',
    shortcutId: 'plank_bridge_3f',
  });

  // =========================================================================
  // 6. INTER-FLOOR SLAB LOS COLLIDERS (with automatic 0.55m stairhead trim)
  // =========================================================================
  for (const slab of floorSlabs) {
    if (slab.floor === 0) continue;
    let minZ = slab.minZ;
    let maxZ = slab.maxZ;
    // Trim any slab edge directly abutting the TOP (endCoord) of a staircase rising to this floor
    for (const sl of slopes) {
      if (sl.toFloor !== slab.floor) continue;
      const xOverlap = Math.min(slab.maxX, sl.maxX) - Math.max(slab.minX, sl.minX);
      if (xOverlap <= 0.1) continue;
      if (Math.abs(slab.maxZ - sl.endCoord) < 0.08) {
        maxZ = Math.min(maxZ, sl.endCoord - 0.8);
      }
      if (Math.abs(slab.minZ - sl.endCoord) < 0.08) {
        minZ = Math.max(minZ, sl.endCoord + 0.8);
      }
    }
    if (maxZ <= minZ + 0.05) continue;
    staticColliders.push({
      id: `col_vis_${slab.id}`,
      minX: slab.minX,
      maxX: slab.maxX,
      minY: slab.y - 0.18,
      maxY: slab.y - 0.02,
      minZ,
      maxZ,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    });
  }

  // =========================================================================
  // 7. DOOR, DRAWER, HIDE-SPOT, SECRET-DOOR & BOARDED-SHORTCUT COLLIDERS
  // =========================================================================
  for (const d of doors) {
    const half = d.width * 0.5;
    const pad = 0.08;
    const floorY = (d.floor - 1) * 4.0;
    staticColliders.push({
      id: d.colliderId,
      minX: d.axis === 'x' ? d.centerPos.x - half : d.centerPos.x - pad,
      maxX: d.axis === 'x' ? d.centerPos.x + half : d.centerPos.x + pad,
      minY: floorY,
      maxY: floorY + d.height,
      minZ: d.axis === 'z' ? d.centerPos.z - half : d.centerPos.z - pad,
      maxZ: d.axis === 'z' ? d.centerPos.z + half : d.centerPos.z + pad,
      blocksVision: true,
      enabled: true,
      tag: 'door',
      doorId: d.id,
    });
  }

  for (const dr of drawers) {
    staticColliders.push({
      id: `col_${dr.id}`,
      ...dr.cabinetBox,
      blocksVision: false,
      enabled: true,
      tag: 'furniture',
    });
  }

  for (const hs of hideSpots) {
    if (hs.type === 'wardrobe' && hs.wardrobeCenter) {
      const floorY = (hs.floor - 1) * 4.0;
      const rot = hs.wardrobeRotY ?? 0;
      const alongX = Math.abs(Math.sin(rot)) < 0.5;
      const hw = alongX ? 0.65 : 0.44;
      const hd = alongX ? 0.44 : 0.65;
      staticColliders.push({
        id: `col_${hs.id}`,
        minX: hs.wardrobeCenter.x - hw,
        maxX: hs.wardrobeCenter.x + hw,
        minY: floorY,
        maxY: floorY + 2.35,
        minZ: hs.wardrobeCenter.z - hd,
        maxZ: hs.wardrobeCenter.z + hd,
        blocksVision: true,
        enabled: true,
        tag: 'wardrobe',
      });
    } else if (hs.furnitureBox) {
      staticColliders.push({
        id: `col_${hs.id}`,
        ...hs.furnitureBox,
        blocksVision: hs.type === 'bed',
        enabled: true,
        tag: 'furniture',
      });
    }
  }

  // --- 3 Secret Doors ---
  const secretDoors: SecretBookcaseDef[] = [
    {
      id: 'secret_bookcase_2f',
      name: '2F 书房旋转书柜',
      floor: 2,
      hingePos: { x: 14.0, y: 4.0, z: 6.5 - DOOR_W * 0.5 },
      centerPos: { x: 14.0, y: 5.25, z: 6.5 },
      width: DOOR_W,
      height: DOOR_H,
      depth: 0.34,
      colliderId: 'col_secret_bookcase_2f',
      axis: 'z',
      style: 'bookcase',
      openYawDelta: 1.52,
    },
    {
      id: 'secret_fireplace_1f',
      name: '1F 餐厅壁炉暗门',
      floor: 1,
      hingePos: { x: -14.6, y: 0.0, z: -0.4 - DOOR_W * 0.5 },
      centerPos: { x: -14.6, y: 1.25, z: -0.4 },
      width: DOOR_W,
      height: DOOR_H,
      depth: 0.32,
      colliderId: 'col_secret_fireplace_1f',
      axis: 'z',
      style: 'fireplace',
      openYawDelta: -1.52,
    },
    {
      id: 'secret_wardrobe_cavity_2f',
      name: '2F 主卧双面衣柜暗门',
      floor: 2,
      hingePos: { x: -10.0, y: 4.0, z: 12.6 - DOOR_W * 0.5 },
      centerPos: { x: -10.0, y: 5.25, z: 12.6 },
      width: DOOR_W,
      height: DOOR_H,
      depth: 0.34,
      colliderId: 'col_secret_wardrobe_cavity_2f',
      axis: 'z',
      style: 'wardrobe_panel',
      openYawDelta: 1.52,
    },
  ];
  for (const sd of secretDoors) {
    const half = sd.width * 0.5;
    const floorY = (sd.floor - 1) * 4.0;
    staticColliders.push({
      id: sd.colliderId,
      minX: sd.centerPos.x - 0.18,
      maxX: sd.centerPos.x + 0.18,
      minY: floorY,
      maxY: floorY + sd.height,
      minZ: sd.centerPos.z - half,
      maxZ: sd.centerPos.z + half,
      blocksVision: true,
      enabled: true,
      tag: 'secret_door',
      shortcutId: sd.id,
    });
  }

  // --- 3 Boarded Shortcuts ---
  const boardedShortcuts: BoardedShortcutDef[] = [
    {
      id: 'boarded_backyard_door',
      name: '1F 后院木板封门',
      floor: 1,
      room: '1F 挑空中央大厅',
      centerPos: { x: 0.0, y: 1.25, z: -10.0 },
      width: 2.0,
      height: DOOR_H,
      axis: 'x',
      colliderId: 'col_boarded_backyard_door',
    },
    {
      id: 'boarded_shed_cellar',
      name: '1F 工具棚地阶封板',
      floor: 1,
      room: '1F 后院工具棚',
      centerPos: { x: 13.4, y: 1.25, z: -16.15 },
      width: 2.6,
      height: 2.4,
      axis: 'x',
      colliderId: 'col_boarded_shed_cellar',
    },
    {
      id: 'boarded_east_attic',
      name: '2F 东阁楼窄梯封板',
      floor: 2,
      room: '2F 浴室与藏品室',
      centerPos: { x: 11.9, y: 5.25, z: -1.15 },
      width: 2.4,
      height: 2.4,
      axis: 'x',
      colliderId: 'col_boarded_east_attic',
    },
  ];
  for (const bs of boardedShortcuts) {
    const hw = bs.axis === 'x' ? bs.width * 0.5 : 0.14;
    const hd = bs.axis === 'z' ? bs.width * 0.5 : 0.14;
    const floorY = (bs.floor - 1) * 4.0;
    staticColliders.push({
      id: bs.colliderId,
      minX: bs.centerPos.x - hw,
      maxX: bs.centerPos.x + hw,
      minY: floorY,
      maxY: floorY + bs.height,
      minZ: bs.centerPos.z - hd,
      maxZ: bs.centerPos.z + hd,
      blocksVision: true,
      enabled: true,
      tag: 'boarded',
      shortcutId: bs.id,
    });
  }

  // --- Vertical Escape Chute Shaft & Rim Colliders (aligns physics with visual openings) ---
  //   1) 3F -> 1F NE Chute (x [15.8, 17.4], z [-9.4, -7.8]): solid shaft on 2F, waist rim on 3F
  staticColliders.push(
    {
      id: 'col_chute_ne_shaft_2f',
      minX: 15.8,
      maxX: 17.4,
      minY: 4.0,
      maxY: 8.0,
      minZ: -9.4,
      maxZ: -7.8,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_chute_ne_rim_3f',
      minX: 15.8,
      maxX: 17.4,
      minY: 8.0,
      maxY: 9.1,
      minZ: -9.4,
      maxZ: -7.8,
      blocksVision: false,
      enabled: true,
      tag: 'railing',
    },
    // 2) 2F -> B1 SW Laundry Chute (x [-17.4, -15.8], z [11.8, 13.4]): solid shaft on 1F, waist rim on 2F
    {
      id: 'col_chute_sw_shaft_1f',
      minX: -17.4,
      maxX: -15.8,
      minY: 0.0,
      maxY: 4.0,
      minZ: 11.8,
      maxZ: 13.4,
      blocksVision: true,
      enabled: true,
      tag: 'wall',
    },
    {
      id: 'col_chute_sw_rim_2f',
      minX: -17.4,
      maxX: -15.8,
      minY: 4.0,
      maxY: 5.1,
      minZ: 11.8,
      maxZ: 13.4,
      blocksVision: false,
      enabled: true,
      tag: 'railing',
    },
  );

  // --- Interactive Puzzle Rig Colliders (Crate, Safe, Well, Display Case) ---
  const sealedCratePos: Vec3Like = { x: 12.2, y: 4.0, z: 9.2 };
  const sealedCrateKeyAnchor: Vec3Like = { x: 12.2, y: 4.56, z: 9.2 };
  staticColliders.push({
    id: 'col_sealed_crate_2f',
    minX: 11.65,
    maxX: 12.75,
    minY: 4.0,
    maxY: 4.95,
    minZ: 8.65,
    maxZ: 9.75,
    blocksVision: false,
    enabled: true,
    tag: 'crate',
  });

  const safePos: Vec3Like = { x: -2.0, y: -4.0, z: -9.15 };
  staticColliders.push({
    id: 'col_b1_cast_safe',
    minX: -2.55,
    maxX: -1.45,
    minY: -4.0,
    maxY: -2.75,
    minZ: -9.7,
    maxZ: -8.6,
    blocksVision: true,
    enabled: true,
    tag: 'safe',
  });

  const wellPos: Vec3Like = { x: -4.5, y: 0.0, z: -14.2 };
  staticColliders.push({
    id: 'col_1f_backyard_well',
    minX: -5.45,
    maxX: -3.55,
    minY: 0.0,
    maxY: 1.25,
    minZ: -15.15,
    maxZ: -13.25,
    blocksVision: false,
    enabled: true,
    tag: 'furniture',
  });

  const displayCasePos: Vec3Like = { x: 16.6, y: 4.0, z: -3.8 };
  staticColliders.push({
    id: 'col_2f_display_case',
    minX: 16.05,
    maxX: 17.15,
    minY: 4.0,
    maxY: 5.9,
    minZ: -4.35,
    maxZ: -3.25,
    blocksVision: false,
    enabled: true,
    tag: 'display_case',
  });

  // =========================================================================
  // 8. STATIC FURNITURE & PROPS (100% physical support for ALL open item spawns!)
  // =========================================================================
  const addTable = (
    id: string,
    cx: number,
    floorY: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    material: PropBoxDef['material'] = 'darkOak'
  ) => {
    addProp({
      id,
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minY: floorY,
      maxY: floorY + h,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      material,
      collider: true,
      blocksVision: false,
    });
  };

  // --- B1 Props (10 item supports + Boiler Furnace) ---
  addTable('prop_b1_dungeon_bench', -12.6, -4.0, -8.9, 1.5, 0.78, 0.9, 'stoneBrick');
  addTable('prop_b1_dungeon_crate', -9.4, -4.0, -1.8, 0.95, 0.8, 0.95, 'crateWood');
  addTable('prop_b1_laundry_table', -13.0, -4.0, 12.9, 1.8, 0.95, 0.95, 'darkOak');
  addTable('prop_b1_wine_rack', -10.5, -4.0, 7.5, 1.2, 0.88, 1.4, 'darkOak');
  addTable('prop_b1_crypt_altar', 2.2, -4.0, 2.6, 1.2, 0.85, 0.9, 'stoneBrick');
  addTable('prop_b1_vault_side_table', 2.2, -4.0, -8.9, 1.3, 0.9, 0.9, 'rustedIron');
  addTable('prop_b1_boiler_bench', 8.2, -4.0, -8.9, 1.6, 0.92, 0.9, 'rustedIron');
  addTable('prop_b1_boiler_rack', 11.4, -4.0, -2.0, 1.3, 0.9, 0.9, 'rustedIron');
  addTable('prop_b1_coal_table', 9.2, -4.0, 12.9, 1.6, 0.92, 0.95, 'crateWood');
  addTable('prop_b1_garage_pit_bench', 11.8, -4.0, 6.0, 1.4, 0.88, 0.95, 'rustedIron');
  // B1 Boiler Main Furnace Body against east wall
  addProp({
    id: 'prop_b1_boiler_furnace',
    minX: 16.2,
    maxX: 17.8,
    minY: -4.0,
    maxY: -1.1,
    minZ: -5.4,
    maxZ: -2.8,
    material: 'rustedIron',
    collider: true,
    blocksVision: true,
  });

  // --- 1F Main House Props (12 item supports + Vintage Dusty Car + Grandfather Clock) ---
  addTable('prop_1f_kitchen_counter_w', -17.1, 0.0, 6.2, 1.1, 0.96, 2.8, 'darkOak');
  addTable('prop_1f_kitchen_counter_s', -11.4, 0.0, 12.9, 1.5, 0.96, 0.95, 'darkOak');
  addTable('prop_1f_dining_sideboard', -11.0, 0.0, -8.9, 1.15, 0.92, 0.9, 'darkOak');
  addTable('prop_1f_dining_sideboard_s', -11.0, 0.0, -1.4, 1.15, 0.92, 0.9, 'darkOak');
  addTable('prop_1f_foyer_west_table', -8.8, 0.0, 4.2, 1.0, 0.92, 1.4, 'darkOak');
  addTable('prop_1f_foyer_east_table', 8.8, 0.0, 4.2, 1.0, 0.92, 1.4, 'darkOak');
  addTable('prop_1f_foyer_north_table', 3.4, 0.0, -9.1, 1.5, 0.92, 0.85, 'darkOak');
  addTable('prop_1f_chapel_altar', 17.1, 0.0, -2.4, 1.1, 0.98, 2.4, 'darkOak');
  addTable('prop_1f_chapel_pew', 13.6, 0.0, -5.0, 0.9, 0.56, 2.6, 'darkOak');
  // 1F Garage Vintage Dusty Car (hood + cabin + trunk top at y=0.94!)
  addProp({
    id: 'prop_1f_garage_car_trunk',
    minX: 11.2,
    maxX: 13.2,
    minY: 0.0,
    maxY: 0.94,
    minZ: 9.2,
    maxZ: 12.9,
    material: 'rustedIron',
    collider: true,
    blocksVision: false,
  });
  addProp({
    id: 'prop_1f_garage_car_cabin',
    minX: 11.35,
    maxX: 13.05,
    minY: 0.94,
    maxY: 1.72,
    minZ: 10.0,
    maxZ: 11.75,
    material: 'rustedIron',
    collider: true,
    blocksVision: true,
  });
  addTable('prop_1f_garage_workbench', 11.2, 0.0, 4.4, 1.2, 0.96, 1.5, 'crateWood');
  addTable('prop_1f_garage_rack', 15.8, 0.0, 12.9, 1.5, 0.92, 0.9, 'rustedIron');
  // 1F Grandfather Clock in North Foyer (clear of Backyard door at x=0!)
  addProp({
    id: 'prop_1f_grandfather_clock',
    minX: -3.45,
    maxX: -2.65,
    minY: 0.0,
    maxY: 2.55,
    minZ: -9.8,
    maxZ: -9.2,
    material: 'darkOak',
    collider: true,
    blocksVision: true,
  });

  // --- 1F Backyard Props (6 item supports) ---
  addTable('prop_1f_greenhouse_bench_w', -17.0, 0.0, -14.2, 1.1, 0.92, 2.4, 'crateWood');
  addTable('prop_1f_greenhouse_bench_n', -14.2, 0.0, -17.1, 2.0, 0.92, 1.0, 'crateWood');
  addTable('prop_1f_yard_stone_bench_w', -8.6, 0.0, -16.8, 1.8, 0.56, 0.9, 'stoneBrick');
  addTable('prop_1f_yard_stone_bench_e', 6.4, 0.0, -16.8, 1.8, 0.56, 0.9, 'stoneBrick');
  addTable('prop_1f_shed_bench', 17.0, 0.0, -12.4, 1.1, 0.94, 2.0, 'crateWood');
  addTable('prop_1f_shed_crate', 16.8, 0.0, -17.0, 1.0, 0.78, 1.0, 'crateWood');

  // --- 2F Props (11 item supports + Bathtub + Crib) ---
  addTable('prop_2f_master_nightstand', -17.1, 4.0, 7.4, 0.95, 0.86, 0.95, 'darkOak');
  addTable('prop_2f_master_vanity', -11.3, 4.0, 3.2, 1.1, 0.92, 1.1, 'darkOak');
  addTable('prop_2f_nursery_table', -14.2, 4.0, -4.2, 1.3, 0.82, 1.1, 'darkOak');
  addTable('prop_2f_nursery_shelf', -11.2, 4.0, -1.6, 1.1, 0.88, 1.1, 'crateWood');
  addTable('prop_2f_gallery_table_n', 2.2, 4.0, -9.1, 1.6, 0.92, 0.9, 'darkOak');
  addTable('prop_2f_gallery_table_s', -4.6, 4.0, 10.2, 1.5, 0.92, 0.9, 'darkOak');
  addTable('prop_2f_cavity_crate', 0.0, 4.0, 13.0, 1.1, 0.78, 0.95, 'crateWood');
  addTable('prop_2f_study_table', 11.4, 4.0, 4.2, 1.2, 0.92, 1.2, 'darkOak');
  addTable('prop_2f_secret_room_pedestal', 16.9, 4.0, 6.4, 1.0, 0.92, 1.1, 'darkOak');
  addTable('prop_2f_bath_vanity', 16.9, 4.0, -1.4, 1.0, 0.92, 1.6, 'porcelain');
  addTable('prop_2f_trophy_table', 14.5, 4.0, -0.6, 1.2, 0.92, 1.0, 'darkOak');
  // 2F Porcelain Bathtub along east wall north
  addProp({
    id: 'prop_2f_bathtub',
    minX: 16.5,
    maxX: 17.7,
    minY: 4.0,
    maxY: 4.82,
    minZ: -6.8,
    maxZ: -5.2,
    material: 'porcelain',
    collider: true,
    blocksVision: false,
  });

  // --- 3F Props (8 open item supports + 3F Secret Vault Pedestal + Clockwork Frame) ---
  addTable('prop_3f_west_clock_table', -16.8, 8.0, -6.2, 1.2, 0.92, 1.6, 'crateWood');
  addTable('prop_3f_west_crate_n', -12.2, 8.0, -8.9, 1.2, 0.78, 1.0, 'crateWood');
  addTable('prop_3f_west_table_s', -9.5, 8.0, 9.2, 1.6, 0.92, 1.1, 'darkOak');
  addTable('prop_3f_north_bridge_crate', 1.4, 8.0, -6.2, 1.1, 0.78, 1.0, 'crateWood');
  addTable('prop_3f_east_tool_bench', 8.2, 8.0, 9.4, 1.6, 0.94, 1.1, 'crateWood');
  addTable('prop_3f_east_elec_table', 16.8, 8.0, 6.2, 1.1, 0.92, 1.4, 'rustedIron');
  addTable('prop_3f_east_crate_s', 11.4, 8.0, 12.9, 1.2, 0.78, 1.0, 'crateWood');
  addTable('prop_3f_east_shelf_n', 8.2, 8.0, -8.9, 1.5, 0.92, 0.95, 'rustedIron');
  // 3F South Secret Vault Treasure Pedestal (supports spawn_3f_plank_vault at (0.6, 8.95, 13.0))
  addTable('prop_3f_vault_pedestal', 0.6, 8.0, 13.0, 1.4, 0.95, 1.1, 'darkOak');

  // =========================================================================
  // 9. VERTICAL CHUTES (2) & CRAWL TUNNELS (8)
  // =========================================================================
  const escapeChutes: EscapeChuteDef[] = [
    {
      id: 'chute_3f_to_1f',
      name: '3F 东北角逃生滑道',
      fromFloor: 3,
      toFloor: 1,
      entryPos: { x: 16.5, y: 8.0, z: -8.6 },
      landingPos: { x: 16.5, y: 0.0, z: -6.8 },
    },
    {
      id: 'chute_2f_to_b1',
      name: '2F 主卧脏衣速降滑槽',
      fromFloor: 2,
      toFloor: 0,
      entryPos: { x: -16.5, y: 4.0, z: 12.6 },
      landingPos: { x: -16.5, y: -4.0, z: 10.8 },
    },
  ];

  const crawlTunnels: CrawlTunnelDef[] = [
    {
      id: 'crawl_1f_greenhouse_pantry',
      name: '1F 花房 ↔ 餐厅爬行暗道',
      floor: 1,
      entryPos: { x: -12.4, y: 0.0, z: -11.4 },
      testPos: { x: -12.4, y: 0.0, z: -10.0 },
      exitPos: { x: -12.4, y: 0.0, z: -8.6 },
      destinationHint: '直通 1F 花房 / 餐厅',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_1f_chapel_shed',
      name: '1F 礼拜堂 ↔ 后院工具棚暗道',
      floor: 1,
      entryPos: { x: 11.0, y: 0.0, z: -8.6 },
      testPos: { x: 11.0, y: 0.0, z: -10.0 },
      exitPos: { x: 11.0, y: 0.0, z: -11.4 },
      destinationHint: '直通 1F 礼拜堂 / 工具棚',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_1f_kitchen_foyer',
      name: '1F 厨房灶底 ↔ 前厅暗道',
      floor: 1,
      entryPos: { x: -11.4, y: 0.0, z: 11.0 },
      testPos: { x: -10.0, y: 0.0, z: 11.0 },
      exitPos: { x: -8.6, y: 0.0, z: 11.0 },
      destinationHint: '直通 1F 厨房 / 前厅',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_2f_nursery_hall',
      name: '2F 育儿室 ↔ 北回廊暗道',
      floor: 2,
      entryPos: { x: -11.4, y: 4.0, z: -8.2 },
      testPos: { x: -10.0, y: 4.0, z: -8.2 },
      exitPos: { x: -8.6, y: 4.0, z: -8.2 },
      destinationHint: '直通 2F 育儿室 / 北回廊',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_2f_secret_trophy',
      name: '2F 书柜暗室 ↔ 藏品浴室暗道',
      floor: 2,
      entryPos: { x: 15.8, y: 4.0, z: 3.4 },
      testPos: { x: 15.8, y: 4.0, z: 2.0 },
      exitPos: { x: 15.8, y: 4.0, z: 0.6 },
      destinationHint: '直通 2F 暗室 / 藏品浴室',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_3f_north_vent',
      name: '3F 北连廊 ↔ 配电室夹缝暗道',
      floor: 3,
      entryPos: { x: 3.6, y: 8.0, z: -8.6 },
      testPos: { x: 5.0, y: 8.0, z: -8.6 },
      exitPos: { x: 6.4, y: 8.0, z: -8.6 },
      destinationHint: '静音绕过碎玻璃直达 3F 配电室',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_b1_dungeon_vault',
      name: 'B1 旧地牢 ↔ 保险箱秘室暗道',
      floor: 0,
      entryPos: { x: -9.4, y: -4.0, z: -6.2 },
      testPos: { x: -8.0, y: -4.0, z: -6.2 },
      exitPos: { x: -6.6, y: -4.0, z: -6.2 },
      destinationHint: '直通 B1 地牢 / 保险箱秘室',
      clearanceHeight: CRAWL_H,
    },
    {
      id: 'crawl_b1_vault_boiler',
      name: 'B1 保险箱秘室 ↔ 锅炉房暗道',
      floor: 0,
      entryPos: { x: 2.6, y: -4.0, z: -6.2 },
      testPos: { x: 4.0, y: -4.0, z: -6.2 },
      exitPos: { x: 5.4, y: -4.0, z: -6.2 },
      destinationHint: '直通 B1 保险箱秘室 / 锅炉房',
      clearanceHeight: CRAWL_H,
    },
  ];

  const plankBridgeSlab: FloorSlab = {
    id: 'slab_3f_plank_bridge',
    floor: 3,
    minX: -0.8,
    maxX: 2.0,
    minZ: 4.6,
    maxZ: 9.6,
    y: 8.0,
  };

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
    exitDoorPos: { x: 0.0, y: 0.0, z: 13.85 },
    breakerBoxPos: { x: 17.78, y: 9.55, z: 1.5 },
    sealedCratePos,
    sealedCrateKeyAnchor,
    secretBookcase: secretDoors[0],
    secretDoors,
    boardedShortcuts,
    escapeChute: escapeChutes[0],
    escapeChutes,
    steamValvePos: { x: 16.0, y: -2.65, z: -4.1 },
    steamBarrierPos: { x: 0.0, y: -4.0, z: 7.4 },
    sewerGatePos: { x: 0.0, y: -4.0, z: 10.2 },
    sewerExitPos: { x: 0.0, y: -4.0, z: 13.78 },
    wellPos,
    safePos,
    plankBridgePos: { x: 0.6, y: 8.0, z: 7.1 },
    plankBridgeSlab,
    displayCasePos,
    courtyardExitPos: { x: 0.0, y: 0.0, z: -17.85 },
    glassHazards,
    crawlTunnels,
  };
}

export const MANOR_LAYOUT: ManorLayoutData = buildManorLayoutData();
