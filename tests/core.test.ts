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
  validateItemPlacements,
} from '../src/gameplay/spawnValidator.ts';
import { PLAYER_CONFIG, STALKER_CONFIG } from '../src/core/constants.ts';

test('3-floor waypoint graph is fully connected and bidirectional', () => {
  const { waypoints } = MANOR_LAYOUT;
  assert.ok(waypoints.length >= 40, `Expected >= 40 waypoints, got ${waypoints.length}`);

  const byId = new Map(waypoints.map((w) => [w.id, w]));
  for (const w of waypoints) {
    for (const nId of w.neighbors) {
      const n = byId.get(nId);
      assert.ok(n, `Missing neighbor ${nId} from ${w.id}`);
      assert.ok(n.neighbors.includes(w.id), `Edge ${w.id} -> ${nId} is not bidirectional`);
    }
  }

  // BFS from 1F lobby spawn nearest waypoint must reach every single node across 1F, 2F, 3F
  const start = findNearestWaypoint(PLAYER_CONFIG.spawnPosition, waypoints, true);
  assert.equal(start.floor, 1);

  const visited = new Set<string>([start.id]);
  const queue = [start.id];
  while (queue.length > 0) {
    const cur = byId.get(queue.shift()!)!;
    for (const nId of cur.neighbors) {
      if (!visited.has(nId)) {
        visited.add(nId);
        queue.push(nId);
      }
    }
  }
  assert.equal(visited.size, waypoints.length, 'Waypoint graph is not fully connected across 3 floors');
});

test('A* pathfinding traverses 1F -> 2F -> 3F cleanly via stairs without clipping static walls', () => {
  const { waypoints, staticColliders } = MANOR_LAYOUT;
  const start = findNearestWaypoint(PLAYER_CONFIG.spawnPosition, waypoints, true);
  const breakerWp = findNearestWaypoint(MANOR_LAYOUT.breakerBoxPos, waypoints, true);
  assert.equal(breakerWp.floor, 3);

  const path = findWaypointPath(start.id, breakerWp.id, waypoints);
  assert.ok(path.length >= 8, 'Expected multi-node path from 1F spawn to 3F breaker room');
  assert.ok(path.some((n) => n.floor === 1));
  assert.ok(path.some((n) => n.floor === 2));
  assert.ok(path.some((n) => n.floor === 3));
  assert.ok(path.some((n) => n.isStair), 'Path must use staircase nodes');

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

  // Swept collision check along every waypoint edge against non-door static walls/furniture
  const nonDoorStatic = staticColliders.filter((c) => c.tag !== 'door');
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
          nonDoorStatic,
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

test('Smooth stair slopes resolve 1F <-> 2F <-> 3F elevation continuously', () => {
  const { floorSlabs, slopes } = MANOR_LAYOUT;

  // Ascend 1F -> 2F along x=6.5, z from +1.0 to -7.0
  let y = 0;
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

test('Crouch-under hiding clearance, interactive bed hide spot, and cross-floor LOS occlusion work correctly', () => {
  const { staticColliders, hideSpots } = MANOR_LAYOUT;
  const underSpots = hideSpots.filter((h) => h.type === 'under_furniture');
  const bedSpots = hideSpots.filter((h) => h.type === 'bed');
  assert.ok(underSpots.length >= 2, 'Expected >= 2 crawl-under table hiding spots');
  assert.ok(bedSpots.length >= 1, 'Expected >= 1 interactive bed hiding spot');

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
    // Standing up under table/bed must be blocked
    assert.equal(
      canStandUpAt(pos, PLAYER_CONFIG.radius, PLAYER_CONFIG.standHeight, staticColliders),
      false,
      `Should not be able to stand up under ${spot.id}`,
    );
    // Crouching under table/bed must fit cleanly without pushout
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

  // Inter-floor slab must block direct vision between 1F lobby and 2F hall
  assert.equal(
    hasLineOfSight({ x: 0, y: 1.6, z: 4 }, { x: 0, y: 5.6, z: 4 }, staticColliders),
    false,
    'Floor slab should block vertical LOS between 1F and 2F',
  );
});

test('500 seeded random item spawns pass deadlock-free escape reachability validation', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const rng = createSeededRng(seed);
    const placements = generateValidatedPlacements(MANOR_LAYOUT.itemSpawns, rng);
    const result = validateItemPlacements(placements, MANOR_LAYOUT.itemSpawns);
    assert.equal(result.valid, true, `Seed ${seed} failed: ${result.errors.join('; ')}`);
    assert.equal(placements.length, 4);
  }
});
