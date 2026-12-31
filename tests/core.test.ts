import test from 'node:test';
import assert from 'node:assert/strict';
import { MANOR_LAYOUT } from '../src/world/layoutData.ts';
import {
  canStandUpAt,
  hasLineOfSight,
  resolveCylinderCollisions,
  resolveGroundY,
} from '../src/entities/collision.ts';
import {
  computePathLength,
  findNearestWaypoint,
  findWaypointPath,
} from '../src/entities/pathfinding.ts';
import {
  createSeededRng,
  generateValidatedPlacements,
  REQUIRED_ITEMS,
  validateItemPlacements,
} from '../src/gameplay/spawnValidator.ts';
import { PLAYER_CONFIG, STALKER_CONFIG } from '../src/core/constants.ts';

test('Stage 4 expanded 4-floor + backyard waypoint graph is fully connected, bidirectional, and gates shortcuts properly', () => {
  const { waypoints } = MANOR_LAYOUT;
  assert.ok(waypoints.length >= 120, `Expected >= 120 waypoints across 4 floors + backyard, got ${waypoints.length}`);

  const byId = new Map(waypoints.map((w) => [w.id, w]));
  for (const w of waypoints) {
    for (const nId of w.neighbors) {
      const n = byId.get(nId);
      assert.ok(n, `Missing neighbor ${nId} from ${w.id}`);
      assert.ok(n.neighbors.includes(w.id), `Edge ${w.id} -> ${nId} is not bidirectional`);
    }
  }

  // BFS from 1F foyer spawn with all shortcuts open reaches every single node across B1, 1F, Backyard, 2F, 3F
  const start = findNearestWaypoint(PLAYER_CONFIG.spawnPosition, waypoints, true);
  assert.equal(start.floor, 1);

  const visitedAll = new Set<string>([start.id]);
  const queueAll = [start.id];
  while (queueAll.length > 0) {
    const cur = byId.get(queueAll.shift()!)!;
    for (const nId of cur.neighbors) {
      if (!visitedAll.has(nId)) {
        visitedAll.add(nId);
        queueAll.push(nId);
      }
    }
  }
  assert.equal(visitedAll.size, waypoints.length, 'Waypoint graph is not fully connected across 4 floors + backyard');

  // Even with zero shortcuts opened, B1/1F/2F/3F core rooms must all remain reachable
  const openEmpty = new Set<string>();
  const visitedBase = new Set<string>([start.id]);
  const queueBase = [start.id];
  while (queueBase.length > 0) {
    const cur = byId.get(queueBase.shift()!)!;
    for (const nId of cur.neighbors) {
      const next = byId.get(nId)!;
      if (next.shortcutId && !openEmpty.has(next.shortcutId)) continue;
      if (!visitedBase.has(nId)) {
        visitedBase.add(nId);
        queueBase.push(nId);
      }
    }
  }
  const reachedFloors = new Set([...visitedBase].map((id) => byId.get(id)!.floor));
  assert.deepEqual([...reachedFloors].sort(), [0, 1, 2, 3], 'All 4 floors (B1-3F) must be reachable without shortcuts');

  // Verify shortcuts genuinely gate waypoint nodes (resolves audit item H-25)
  const shortcutNodes = waypoints.filter((w) => Boolean(w.shortcutId));
  assert.ok(shortcutNodes.length >= 6, `Expected >= 6 shortcut-gated waypoints, got ${shortcutNodes.length}`);
});

test('A* pathfinding traverses B1 <-> 1F <-> 2F <-> 3F cleanly without clipping permanent static colliders', () => {
  const { waypoints, staticColliders } = MANOR_LAYOUT;
  const start = findNearestWaypoint(PLAYER_CONFIG.spawnPosition, waypoints, true);
  const breakerWp = findNearestWaypoint(MANOR_LAYOUT.breakerBoxPos, waypoints, true);
  const valveWp = findNearestWaypoint(MANOR_LAYOUT.steamValvePos, waypoints, true);
  assert.equal(breakerWp.floor, 3);
  assert.equal(valveWp.floor, 0);

  const pathUp = findWaypointPath(start.id, breakerWp.id, waypoints);
  assert.ok(pathUp.length >= 8, 'Expected multi-node path from 1F spawn to 3F breaker room');
  assert.ok(pathUp.some((n) => n.floor === 1));
  assert.ok(pathUp.some((n) => n.floor === 2));
  assert.ok(pathUp.some((n) => n.floor === 3));
  assert.ok(pathUp.some((n) => n.isStair), 'Upward path must use staircase nodes');

  const pathDown = findWaypointPath(start.id, valveWp.id, waypoints);
  assert.ok(pathDown.length >= 4, 'Expected multi-node path from 1F spawn down to B1 boiler room');
  assert.ok(pathDown.some((n) => n.floor === 0), 'Downward path must reach B1');
  assert.ok(pathDown.some((n) => n.isStair), 'Downward path must use B1 staircase');

  const candidates = waypoints.filter((w) => w.stalkerSpawnCandidate);
  assert.ok(candidates.length >= 6);
  for (const c of candidates) {
    assert.ok(c.floor === 2 || c.floor === 3, `Stalker spawn ${c.id} must be on 2F or 3F`);
    const p = findWaypointPath(start.id, c.id, waypoints);
    assert.ok(
      computePathLength(p) >= 18.0,
      `Stalker spawn ${c.id} path length too short: ${computePathLength(p)}`,
    );
    const euclid = Math.hypot(
      c.x - PLAYER_CONFIG.spawnPosition.x,
      c.y - PLAYER_CONFIG.spawnPosition.y,
      c.z - PLAYER_CONFIG.spawnPosition.z,
    );
    assert.ok(
      euclid >= 15.0,
      `Stalker spawn ${c.id} Euclidean distance too close to foyer: ${euclid.toFixed(2)}m`,
    );
  }

  // Swept collision check along every waypoint edge against permanent non-gate static walls/furniture
  const ignoredDynamicTags = new Set([
    'door',
    'boarded',
    'secret_door',
    'sewer_gate',
    'steam_barrier',
    'chasm_gate',
  ]);
  const permanentStatic = staticColliders.filter((c) => !c.tag || !ignoredDynamicTags.has(c.tag));
  const byId = new Map(waypoints.map((w) => [w.id, w]));
  for (const a of waypoints) {
    for (const bId of a.neighbors) {
      if (a.id > bId) continue;
      const b = byId.get(bId)!;
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const sample = {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          z: a.z + (b.z - a.z) * t,
        };
        const resolved = resolveCylinderCollisions(
          sample,
          STALKER_CONFIG.radius,
          STALKER_CONFIG.height,
          permanentStatic,
        );
        const drift = Math.hypot(resolved.x - sample.x, resolved.z - sample.z);
        assert.ok(
          drift < 0.08,
          `Edge ${a.id} <-> ${b.id} clips static collider at t=${t.toFixed(2)} (drift=${drift.toFixed(3)})`,
        );
      }
    }
  }
});

test('All 7 stair slopes resolve B1 <-> 1F (East/West/Shed) <-> 2F (West/East) <-> 3F (West/East) smoothly', () => {
  const { floorSlabs, slopes } = MANOR_LAYOUT;
  assert.equal(slopes.length, 7, `Expected 7 stair slopes in Stage 4 manor, got ${slopes.length}`);

  for (const sl of slopes) {
    const cx = (sl.minX + sl.maxX) * 0.5;
    const dir = Math.sign(sl.endCoord - sl.startCoord);

    // Ascend from startCoord to endCoord
    let y = sl.startY;
    for (
      let z = sl.startCoord - dir * 0.4;
      dir > 0 ? z <= sl.endCoord + 0.4 : z >= sl.endCoord - 0.4;
      z += dir * 0.25
    ) {
      const nextY = resolveGroundY(cx, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
      assert.ok(
        Math.abs(nextY - y) <= 0.35,
        `Sudden elevation jump ascending ${sl.id} at z=${z.toFixed(2)}: ${y} -> ${nextY}`,
      );
      y = nextY;
    }
    assert.equal(y, sl.endY, `Slope ${sl.id} ascend did not reach ${sl.endY}`);

    // Descend back from endCoord to startCoord
    for (
      let z = sl.endCoord + dir * 0.4;
      dir > 0 ? z >= sl.startCoord - 0.4 : z <= sl.startCoord + 0.4;
      z -= dir * 0.25
    ) {
      const nextY = resolveGroundY(cx, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
      assert.ok(
        Math.abs(nextY - y) <= 0.35,
        `Sudden elevation jump descending ${sl.id} at z=${z.toFixed(2)}: ${y} -> ${nextY}`,
      );
      y = nextY;
    }
    assert.equal(y, sl.startY, `Slope ${sl.id} descend did not return to ${sl.startY}`);
  }
});

test('Stage 4 hiding spots (16), all 8 crouch-only crawl tunnels, zero floating items (58 spots), and cross-floor LOS', () => {
  const { staticColliders, hideSpots, crawlTunnels, itemSpawns, propBoxes } = MANOR_LAYOUT;
  const underSpots = hideSpots.filter((h) => h.type === 'under_furniture');
  const bedSpots = hideSpots.filter((h) => h.type === 'bed');
  const floor3Hides = hideSpots.filter((h) => h.floor === 3);
  const floorB1Hides = hideSpots.filter((h) => h.floor === 0);

  assert.ok(hideSpots.length >= 16, `Expected >= 16 hiding spots, got ${hideSpots.length}`);
  assert.ok(underSpots.length >= 3, 'Expected >= 3 crawl-under furniture hiding spots');
  assert.ok(bedSpots.length >= 1, 'Expected >= 1 interactive bed hiding spot');
  assert.ok(floor3Hides.length >= 4, `Expected >= 4 dispersed hiding spots on 3F, got ${floor3Hides.length}`);
  assert.ok(floorB1Hides.length >= 3, `Expected >= 3 hiding spots on B1, got ${floorB1Hides.length}`);
  assert.equal(crawlTunnels.length, 8, 'Expected exactly 8 crouch-only crawl tunnels across all 4 floors + backyard');

  // Verify EVERY crawl tunnel admits crouched player end-to-end while blocking standing player & Stalker
  for (const tunnel of crawlTunnels) {
    const pos = tunnel.testPos;
    assert.equal(
      canStandUpAt(pos, PLAYER_CONFIG.radius, PLAYER_CONFIG.standHeight, staticColliders),
      false,
      `Standing player must be blocked inside crawl tunnel ${tunnel.id}`,
    );
    assert.equal(
      canStandUpAt(pos, STALKER_CONFIG.radius, STALKER_CONFIG.height, staticColliders),
      false,
      `Stalker must be blocked inside crawl tunnel ${tunnel.id}`,
    );
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const sample = {
        x: tunnel.entryPos.x + (tunnel.exitPos.x - tunnel.entryPos.x) * t,
        y: tunnel.entryPos.y,
        z: tunnel.entryPos.z + (tunnel.exitPos.z - tunnel.entryPos.z) * t,
      };
      const crouched = resolveCylinderCollisions(
        sample,
        PLAYER_CONFIG.radius,
        PLAYER_CONFIG.crouchHeight,
        staticColliders,
      );
      assert.ok(
        Math.hypot(crouched.x - sample.x, crouched.z - sample.z) < 0.05,
        `Crouched player blocked in crawl tunnel ${tunnel.id} at t=${t.toFixed(2)}`,
      );
    }
  }

  // Zero-floating-item invariant across ALL open + 3F Vault spawn spots
  for (const sp of itemSpawns) {
    if (
      sp.drawerId ||
      sp.requiresCrateOpen ||
      sp.requiresSafeOpen ||
      sp.requiresWellRaised ||
      sp.requiresDisplayCaseBroken
    ) {
      continue;
    }
    const support = propBoxes.find(
      (p) =>
        sp.position.x >= p.minX &&
        sp.position.x <= p.maxX &&
        sp.position.z >= p.minZ &&
        sp.position.z <= p.maxZ &&
        Math.abs(sp.position.y - p.maxY) <= 0.14,
    );
    assert.ok(
      support,
      `Floating item spawn detected: ${sp.id} (${sp.room}) at (${sp.position.x}, ${sp.position.y}, ${sp.position.z})`,
    );
  }

  for (const bed of bedSpots) {
    assert.ok(bed.furnitureBox, `Bed ${bed.id} missing furnitureBox`);
    const floorY = (bed.floor - 1) * 4.0;
    const clearance = bed.furnitureBox!.minY - floorY;
    assert.ok(clearance >= 0.35 && clearance <= 0.65, `Bed ${bed.id} clearance out of range: ${clearance}`);
    assert.ok(
      bed.insidePos.y > floorY && bed.insidePos.y < bed.furnitureBox!.minY,
      `Bed ${bed.id} insidePos must be tucked under bed frame`,
    );
  }

  for (const spot of underSpots) {
    const pos = { x: spot.insidePos.x, y: spot.insidePos.y, z: spot.insidePos.z };
    assert.equal(
      canStandUpAt(pos, PLAYER_CONFIG.radius, PLAYER_CONFIG.standHeight, staticColliders),
      false,
      `Should not be able to stand up under ${spot.id}`,
    );
    const crouched = resolveCylinderCollisions(
      pos,
      PLAYER_CONFIG.radius,
      PLAYER_CONFIG.crouchHeight,
      staticColliders,
    );
    assert.ok(
      Math.hypot(crouched.x - pos.x, crouched.z - pos.z) < 0.05,
      `Crouched player pushed out of ${spot.id}`,
    );
  }

  // Inter-floor slabs must block vertical LOS
  assert.equal(
    hasLineOfSight({ x: 0, y: -2.4, z: 0 }, { x: 0, y: 1.6, z: 0 }, staticColliders),
    false,
    'Floor slab should block vertical LOS between B1 and 1F',
  );
  assert.equal(
    hasLineOfSight({ x: 0, y: 1.6, z: 4 }, { x: 0, y: 5.6, z: 4 }, staticColliders),
    false,
    'Floor slab should block vertical LOS between 1F and 2F',
  );
});

test('500 seeded random item spawns (14 items / 58 spots) pass TRI-ENDING + geometric reachability validation', () => {
  assert.ok(MANOR_LAYOUT.itemSpawns.length >= 55, `Expected >= 55 item spawns, got ${MANOR_LAYOUT.itemSpawns.length}`);
  assert.equal(REQUIRED_ITEMS.length, 14);
  const gatedRooms = new Set([
    '1F 迷雾后院',
    '1F 后院工具棚',
    '1F 荒废玻璃花房',
    '3F 断桥阁楼秘库',
  ]);

  for (let seed = 1; seed <= 500; seed++) {
    const rng = createSeededRng(seed);
    const placements = generateValidatedPlacements(
      MANOR_LAYOUT.itemSpawns,
      rng,
      MANOR_LAYOUT.waypoints,
    );
    const result = validateItemPlacements(placements, MANOR_LAYOUT.itemSpawns, MANOR_LAYOUT.waypoints);
    assert.equal(result.valid, true, `Seed ${seed} failed: ${result.errors.join('; ')}`);
    assert.equal(placements.length, REQUIRED_ITEMS.length);
    assert.ok(result.unlockOrder.includes('escape:main_exit'), `Seed ${seed} missing Ending A reachability`);
    assert.ok(result.unlockOrder.includes('escape:sewer_exit'), `Seed ${seed} missing Ending B reachability`);
    assert.ok(result.unlockOrder.includes('escape:courtyard_exit'), `Seed ${seed} missing Ending C reachability`);

    // Board-breaking tools must NEVER spawn inside rooms gated behind boarded doors/chasm (Stage 4 P0 regression)
    for (const p of placements) {
      if (p.itemId === 'crowbar' || p.itemId === 'hammer') {
        const spot = MANOR_LAYOUT.itemSpawns.find((s) => s.id === p.spotId)!;
        assert.equal(
          gatedRooms.has(spot.room),
          false,
          `Seed ${seed} placed ${p.itemId} in barrier-gated room ${spot.room} (${spot.id})`,
        );
      }
    }
  }
});

test('Stage 4 audit regressions: boarded LOS blocking, deadlocked breaker-tool rejection, and B1 dungeon slope clearance', () => {
  const { staticColliders, itemSpawns, waypoints, floorSlabs, slopes } = MANOR_LAYOUT;

  // 1. Intact boarded shortcuts must block Stalker line of sight (H-6)
  assert.equal(
    hasLineOfSight({ x: 0, y: 1.5, z: -8.8 }, { x: 0, y: 1.5, z: -11.4 }, staticColliders),
    false,
    'Intact boarded backyard door must block LOS',
  );
  assert.equal(
    hasLineOfSight({ x: 13.4, y: 1.2, z: -14.8 }, { x: 13.4, y: 1.2, z: -17.2 }, staticColliders),
    false,
    'Intact boarded shed cellar door must block LOS',
  );
  assert.equal(
    hasLineOfSight({ x: 11.9, y: 5.4, z: 0.2 }, { x: 11.9, y: 5.4, z: -2.6 }, staticColliders),
    false,
    'Intact boarded 2F east attic door must block LOS',
  );

  // 2. Validator with waypoints must actively reject a forced board-breaker deadlock (H-1 & H-2)
  const validBase = generateValidatedPlacements(itemSpawns, createSeededRng(7), waypoints);
  const fakeSpots = itemSpawns.map((s) =>
    s.id === 'spawn_1f_shed_crate' || s.id === 'spawn_1f_yard_stone_bench_e'
      ? { ...s, allowedItems: [...s.allowedItems, 'crowbar' as const, 'hammer' as const] }
      : s,
  );
  const shedSpot = fakeSpots.find((s) => s.id === 'spawn_1f_shed_crate')!;
  const yardSpot = fakeSpots.find((s) => s.id === 'spawn_1f_yard_stone_bench_e')!;
  const deadlocked = validBase.map((p) => {
    if (p.itemId === 'crowbar') {
      return { ...p, spotId: shedSpot.id, position: { ...shedSpot.position }, floor: shedSpot.floor };
    }
    if (p.itemId === 'hammer') {
      return { ...p, spotId: yardSpot.id, position: { ...yardSpot.position }, floor: yardSpot.floor };
    }
    return p;
  });
  const deadlockCheck = validateItemPlacements(deadlocked, fakeSpots, waypoints);
  assert.equal(
    deadlockCheck.valid,
    false,
    'Validator must reject placements locking both crowbar & hammer behind boarded rooms',
  );

  // 3. B1 dungeon waypoint path from north to mid stays flat on B1 without stepping onto west secret stair slope (H-12)
  const b1Path = findWaypointPath('wp_b1_dungeon_n', 'wp_b1_dungeon_mid', waypoints);
  assert.ok(b1Path.length >= 3, 'Expected B1 dungeon path to detour around west secret staircase');
  for (let i = 0; i < b1Path.length - 1; i++) {
    const a = b1Path[i];
    const b = b1Path[i + 1];
    for (let s = 0; s <= 10; s++) {
      const t = s / 10;
      const sx = a.x + (b.x - a.x) * t;
      const sz = a.z + (b.z - a.z) * t;
      const gy = resolveGroundY(sx, -4.0, sz, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
      assert.ok(
        Math.abs(gy - -4.0) < 0.05,
        `B1 path ${a.id}->${b.id} climbed off B1 floor at (${sx.toFixed(2)}, ${sz.toFixed(2)}): gy=${gy}`,
      );
    }
  }
});
