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

test('4-floor waypoint graph (B1-3F) is fully connected, bidirectional, and gates shortcuts properly', () => {
  const { waypoints } = MANOR_LAYOUT;
  assert.ok(waypoints.length >= 60, `Expected >= 60 waypoints across 4 floors, got ${waypoints.length}`);

  const byId = new Map(waypoints.map((w) => [w.id, w]));
  for (const w of waypoints) {
    for (const nId of w.neighbors) {
      const n = byId.get(nId);
      assert.ok(n, `Missing neighbor ${nId} from ${w.id}`);
      assert.ok(n.neighbors.includes(w.id), `Edge ${w.id} -> ${nId} is not bidirectional`);
    }
  }

  // BFS from 1F lobby spawn with all shortcuts open reaches every single node across B1, 1F, 2F, 3F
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
  assert.equal(visitedAll.size, waypoints.length, 'Waypoint graph is not fully connected across 4 floors');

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
});

test('A* pathfinding traverses B1 <-> 1F <-> 2F <-> 3F cleanly without clipping static walls', () => {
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

  // Ensure stalker spawn candidates are all on 2F/3F, path >= 18m, and Euclidean dist >= 15m
  const candidates = waypoints.filter((w) => w.stalkerSpawnCandidate);
  assert.ok(candidates.length >= 4);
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
  const ignoredDynamicTags = new Set(['door', 'boarded', 'secret_door', 'sewer_gate', 'steam_barrier']);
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

test('Smooth stair slopes resolve B1 <-> 1F (main & secret) <-> 2F <-> 3F elevation continuously', () => {
  const { floorSlabs, slopes } = MANOR_LAYOUT;

  // Descend 1F -> B1 via SE main stone stair (x=10.2, z from +2.0 to +8.8)
  let y = 0.0;
  for (let z = 2.0; z <= 8.8; z += 0.25) {
    const nextY = resolveGroundY(10.2, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
    assert.ok(Math.abs(nextY - y) <= 0.35, `Sudden SE B1 stair jump at z=${z}: ${y} -> ${nextY}`);
    y = nextY;
  }
  assert.equal(y, -4.0);

  // Ascend B1 -> 1F via SE main stone stair
  for (let z = 8.8; z >= 2.0; z -= 0.25) {
    const nextY = resolveGroundY(10.2, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
    assert.ok(Math.abs(nextY - y) <= 0.35, `Sudden SE B1 stair climb jump at z=${z}: ${y} -> ${nextY}`);
    y = nextY;
  }
  assert.equal(y, 0.0);

  // Descend 1F -> B1 via NW secret cellar stair (x=-10.25, z from -8.8 to -2.0)
  y = 0.0;
  for (let z = -8.8; z <= -2.0; z += 0.25) {
    const nextY = resolveGroundY(-10.25, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
    assert.ok(Math.abs(nextY - y) <= 0.35, `Sudden NW secret stair jump at z=${z}: ${y} -> ${nextY}`);
    y = nextY;
  }
  assert.equal(y, -4.0);

  // Ascend 1F -> 2F along x=6.5, z from +1.0 to -7.0
  y = 0.0;
  for (let z = 1.5; z >= -7.5; z -= 0.25) {
    const nextY = resolveGroundY(6.5, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
    assert.ok(Math.abs(nextY - y) <= 0.35, `Sudden elevation jump at z=${z}: ${y} -> ${nextY}`);
    y = nextY;
  }
  assert.equal(y, 4.0);

  // Ascend 2F -> 3F along x=-6.5, z from -7.0 to +1.0
  y = 4.0;
  for (let z = -7.5; z <= 1.5; z += 0.25) {
    const nextY = resolveGroundY(-6.5, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
    assert.ok(Math.abs(nextY - y) <= 0.35, `Sudden elevation jump at z=${z}: ${y} -> ${nextY}`);
    y = nextY;
  }
  assert.equal(y, 8.0);

  // Descend 3F -> 2F -> 1F smoothly
  for (let z = 1.5; z >= -7.5; z -= 0.25) {
    y = resolveGroundY(-6.5, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
  }
  assert.equal(y, 4.0);

  for (let z = -7.5; z <= 1.5; z += 0.25) {
    y = resolveGroundY(6.5, y, z, floorSlabs, slopes, PLAYER_CONFIG.maxStepUp);
  }
  assert.equal(y, 0.0);
});

test('Crouch-under hiding, 3 crouch-only crawl tunnels, 3F dispersed hiding spots, and cross-floor LOS work', () => {
  const { staticColliders, hideSpots, crawlTunnels } = MANOR_LAYOUT;
  const underSpots = hideSpots.filter((h) => h.type === 'under_furniture');
  const bedSpots = hideSpots.filter((h) => h.type === 'bed');
  const floor3Hides = hideSpots.filter((h) => h.floor === 3);
  const floorB1Hides = hideSpots.filter((h) => h.floor === 0);

  assert.ok(underSpots.length >= 2, 'Expected >= 2 crawl-under table hiding spots');
  assert.ok(bedSpots.length >= 1, 'Expected >= 1 interactive bed hiding spot');
  assert.ok(floor3Hides.length >= 3, `Expected >= 3 dispersed hiding spots on 3F, got ${floor3Hides.length}`);
  assert.ok(floorB1Hides.length >= 2, `Expected >= 2 hiding spots on B1, got ${floorB1Hides.length}`);
  assert.equal(crawlTunnels.length, 3, 'Expected exactly 3 crouch-only crawl tunnels (B1/1F/2F)');

  // Verify every crawl tunnel admits crouched player (0.96m) while blocking standing player (1.75m) & Stalker (2.18m)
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
    const crouched = resolveCylinderCollisions(
      pos,
      PLAYER_CONFIG.radius,
      PLAYER_CONFIG.crouchHeight,
      staticColliders,
    );
    assert.ok(
      Math.hypot(crouched.x - pos.x, crouched.z - pos.z) < 0.05,
      `Crouched player pushed out of crawl tunnel ${tunnel.id}`,
    );
  }

  // Full end-to-end crouched walkthrough across ALL 3 crawl tunnels (entry -> tunnel -> exit)
  const crawlPaths: Array<{ name: string; points: Array<{ x: number; y: number; z: number }> }> = [
    {
      name: 'Crawl1_B1 (Dungeon <-> Boiler)',
      points: [
        { x: -5.4, y: -4.0, z: -8.6 },
        { x: 5.4, y: -4.0, z: -8.6 },
      ],
    },
    {
      name: 'Crawl2_1F (Hall <-> Kitchen Fireplace)',
      points: [
        { x: -2.6, y: 0.0, z: 8.4 },
        { x: -5.6, y: 0.0, z: 8.4 },
      ],
    },
    {
      name: 'Crawl3_2F (Secret Room <-> Bathroom L-Duct)',
      points: [
        { x: 6.95, y: 4.0, z: 3.25 },
        { x: 8.65, y: 4.0, z: 3.25 },
        { x: 8.65, y: 4.0, z: 0.8 },
      ],
    },
  ];
  for (const cp of crawlPaths) {
    for (let seg = 0; seg < cp.points.length - 1; seg++) {
      const a = cp.points[seg];
      const b = cp.points[seg + 1];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30;
        const sample = {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          z: a.z + (b.z - a.z) * t,
        };
        const res = resolveCylinderCollisions(
          sample,
          PLAYER_CONFIG.radius,
          PLAYER_CONFIG.crouchHeight,
          staticColliders,
        );
        const drift = Math.hypot(res.x - sample.x, res.z - sample.z);
        assert.ok(
          drift < 0.05,
          `${cp.name} blocked for crouched player at seg ${seg} t=${t.toFixed(2)} (drift=${drift.toFixed(3)})`,
        );
      }
    }
  }

  // Zero-floating-item invariant: every non-drawer/non-crate item spawn MUST rest on a real solid prop surface!
  for (const sp of MANOR_LAYOUT.itemSpawns) {
    if (sp.drawerId || sp.requiresCrateOpen) continue;
    const support = MANOR_LAYOUT.propBoxes.find(
      (p) =>
        sp.position.x >= p.minX &&
        sp.position.x <= p.maxX &&
        sp.position.z >= p.minZ &&
        sp.position.z <= p.maxZ &&
        Math.abs(sp.position.y - p.maxY) <= 0.14,
    );
    assert.ok(
      support,
      `Floating item spawn detected: ${sp.id} (${sp.room}) at (${sp.position.x}, ${sp.position.y}, ${sp.position.z}) has no supporting prop surface`,
    );
  }

  for (const bed of bedSpots) {
    assert.ok(bed.furnitureBox, `Bed ${bed.id} missing furnitureBox`);
    const floorY = (bed.floor - 1) * 4.0;
    const clearance = bed.furnitureBox!.minY - floorY;
    assert.ok(
      clearance >= 0.35 && clearance <= 0.65,
      `Bed ${bed.id} clearance should be realistic (0.35-0.65m), got ${clearance}`,
    );
    assert.ok(
      bed.insidePos.y > floorY && bed.insidePos.y < bed.furnitureBox!.minY,
      `Bed ${bed.id} prone eye insidePos must be tucked under bed frame`,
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

  // Inter-floor slabs must block direct vision between B1<->1F and 1F<->2F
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

test('500 seeded random item spawns (8 items / 26 spots) pass dual-ending deadlock-free reachability validation', () => {
  assert.ok(MANOR_LAYOUT.itemSpawns.length >= 26, `Expected >= 26 item spawns, got ${MANOR_LAYOUT.itemSpawns.length}`);
  assert.equal(REQUIRED_ITEMS.length, 8);

  for (let seed = 1; seed <= 500; seed++) {
    const rng = createSeededRng(seed);
    const placements = generateValidatedPlacements(MANOR_LAYOUT.itemSpawns, rng);
    const result = validateItemPlacements(placements, MANOR_LAYOUT.itemSpawns);
    assert.equal(result.valid, true, `Seed ${seed} failed: ${result.errors.join('; ')}`);
    assert.equal(placements.length, REQUIRED_ITEMS.length);
    assert.ok(result.unlockOrder.includes('escape:main_exit'), `Seed ${seed} missing Ending A reachability`);
    assert.ok(result.unlockOrder.includes('escape:sewer_exit'), `Seed ${seed} missing Ending B reachability`);
  }
});
