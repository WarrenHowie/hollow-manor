import { MANOR_BOUNDS, PLAYER_CONFIG } from '../core/constants.ts';
import { clamp } from '../core/math.ts';
import type {
  ColliderBox,
  FloorSlab,
  HideSpot,
  SlopeZone,
  Vec3Like,
} from '../core/types.ts';

const SURFACE_EDGE_MARGIN = 0.06;
const FOOT_STEP_CLEARANCE = 0.14;
const BOUNDS_EXTRA_INSET = 0.16;
const RAY_T_MIN = 0.02;
const RAY_T_MAX = 0.98;

/**
 * Resolves the highest valid walkable surface Y at horizontal coordinates (x, z)
 * that does not exceed `y + maxStepUp`.
 */
export function resolveGroundY(
  x: number,
  y: number,
  z: number,
  floorSlabs: FloorSlab[],
  slopes: SlopeZone[],
  maxStepUp: number = PLAYER_CONFIG.maxStepUp,
): number {
  const maxAllowedY = y + maxStepUp;
  let bestY = -Infinity;

  for (let i = 0; i < floorSlabs.length; i++) {
    const slab = floorSlabs[i];
    if (
      x >= slab.minX - SURFACE_EDGE_MARGIN &&
      x <= slab.maxX + SURFACE_EDGE_MARGIN &&
      z >= slab.minZ - SURFACE_EDGE_MARGIN &&
      z <= slab.maxZ + SURFACE_EDGE_MARGIN
    ) {
      if (slab.y <= maxAllowedY && slab.y > bestY) {
        bestY = slab.y;
      }
    }
  }

  for (let i = 0; i < slopes.length; i++) {
    const slope = slopes[i];
    if (
      x >= slope.minX - SURFACE_EDGE_MARGIN &&
      x <= slope.maxX + SURFACE_EDGE_MARGIN &&
      z >= slope.minZ - SURFACE_EDGE_MARGIN &&
      z <= slope.maxZ + SURFACE_EDGE_MARGIN
    ) {
      const coord = slope.axis === 'x' ? x : z;
      const span = slope.endCoord - slope.startCoord;
      const t = Math.abs(span) > 1e-6 ? clamp((coord - slope.startCoord) / span, 0, 1) : 0;
      const surfY = slope.startY + t * (slope.endY - slope.startY);
      if (surfY <= maxAllowedY && surfY > bestY) {
        bestY = surfY;
      }
    }
  }

  return bestY === -Infinity ? 0 : bestY;
}

/**
 * Resolves horizontal cylinder-vs-AABB collisions in XZ using iterative sliding
 * push-out and clamps strictly inside `MANOR_BOUNDS` inset by `radius + 0.16`.
 */
export function resolveCylinderCollisions(
  pos: Vec3Like,
  radius: number,
  height: number,
  colliders: ColliderBox[],
  iterations: number = 4,
): Vec3Like {
  let x = pos.x;
  const y = pos.y;
  let z = pos.z;

  const minVert = y + FOOT_STEP_CLEARANCE;
  const maxVert = y + height;
  const radiusSq = radius * radius;
  const boundsMargin = radius + BOUNDS_EXTRA_INSET;
  const minBoundX = MANOR_BOUNDS.minX + boundsMargin;
  const maxBoundX = MANOR_BOUNDS.maxX - boundsMargin;
  const minBoundZ = MANOR_BOUNDS.minZ + boundsMargin;
  const maxBoundZ = MANOR_BOUNDS.maxZ - boundsMargin;

  const passes = Math.max(1, iterations);

  for (let iter = 0; iter < passes; iter++) {
    for (let i = 0; i < colliders.length; i++) {
      const box = colliders[i];
      if (!box.enabled) continue;
      if (box.maxY <= minVert || box.minY >= maxVert) continue;

      const closestX = clamp(x, box.minX, box.maxX);
      const closestZ = clamp(z, box.minZ, box.maxZ);
      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq >= radiusSq) continue;

      if (distSq > 1e-12) {
        const dist = Math.sqrt(distSq);
        const overlap = radius - dist;
        x += (dx / dist) * overlap;
        z += (dz / dist) * overlap;
      } else {
        // Cylinder center is inside or directly on the AABB boundary:
        // push out cleanly along the shortest horizontal exit direction.
        const penMinX = x - box.minX;
        const penMaxX = box.maxX - x;
        const penMinZ = z - box.minZ;
        const penMaxZ = box.maxZ - z;

        if (penMinX <= penMaxX && penMinX <= penMinZ && penMinX <= penMaxZ) {
          x = box.minX - radius;
        } else if (penMaxX <= penMinZ && penMaxX <= penMaxZ) {
          x = box.maxX + radius;
        } else if (penMinZ <= penMaxZ) {
          z = box.minZ - radius;
        } else {
          z = box.maxZ + radius;
        }
      }
    }

    x = clamp(x, minBoundX, maxBoundX);
    z = clamp(z, minBoundZ, maxBoundZ);
  }

  return { x, y, z };
}

/**
 * Checks whether a crouched actor at `pos` can safely stand up to `standHeight`
 * without intersecting any enabled collider overhead (e.g., bed frame or table).
 */
export function canStandUpAt(
  pos: Vec3Like,
  radius: number,
  standHeight: number,
  colliders: ColliderBox[],
): boolean {
  const minVert = pos.y + FOOT_STEP_CLEARANCE;
  const maxVert = pos.y + standHeight;
  // Slightly inset horizontal radius so touching a full-height wall flush at
  // exact `radius` does not produce floating-point false blocks on standing.
  const checkRadius = Math.max(0.02, radius - 0.02);
  const checkRadiusSq = checkRadius * checkRadius;

  for (let i = 0; i < colliders.length; i++) {
    const box = colliders[i];
    if (!box.enabled) continue;
    if (box.maxY <= minVert || box.minY >= maxVert) continue;

    const closestX = clamp(pos.x, box.minX, box.maxX);
    const closestZ = clamp(pos.z, box.minZ, box.maxZ);
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;

    if (dx * dx + dz * dz < checkRadiusSq) {
      return false;
    }
  }

  return true;
}

/**
 * Exact 3D slab-method ray-segment vs AABB line-of-sight check against all
 * colliders where `enabled && blocksVision`.
 * Returns `false` if any vision-blocking box intersects `t in (0.02, 0.98)`.
 */
export function hasLineOfSight(
  from: Vec3Like,
  to: Vec3Like,
  colliders: ColliderBox[],
): boolean {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dz = to.z - from.z;

  if (dx * dx + dy * dy + dz * dz < 1e-10) {
    return true;
  }

  for (let i = 0; i < colliders.length; i++) {
    const box = colliders[i];
    if (!box.enabled || !box.blocksVision) continue;

    let tmin = RAY_T_MIN;
    let tmax = RAY_T_MAX;

    // X slab
    if (Math.abs(dx) < 1e-9) {
      if (from.x < box.minX || from.x > box.maxX) continue;
    } else {
      const invX = 1 / dx;
      let t1 = (box.minX - from.x) * invX;
      let t2 = (box.maxX - from.x) * invX;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }

    // Y slab
    if (Math.abs(dy) < 1e-9) {
      if (from.y < box.minY || from.y > box.maxY) continue;
    } else {
      const invY = 1 / dy;
      let t1 = (box.minY - from.y) * invY;
      let t2 = (box.maxY - from.y) * invY;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }

    // Z slab
    if (Math.abs(dz) < 1e-9) {
      if (from.z < box.minZ || from.z > box.maxZ) continue;
    } else {
      const invZ = 1 / dz;
      let t1 = (box.minZ - from.z) * invZ;
      let t2 = (box.maxZ - from.z) * invZ;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }

    // Intersection strictly within open interval (0.02, 0.98)
    if (tmax > RAY_T_MIN && tmin < RAY_T_MAX) {
      return false;
    }
  }

  return true;
}

/**
 * Detects whether a crouching player at `pos` is concealed within any
 * `under_furniture` hiding spot zone on the same floor.
 */
export function detectUnderFurnitureHideSpot(
  pos: Vec3Like,
  isCrouching: boolean,
  hideSpots: HideSpot[],
): HideSpot | null {
  if (!isCrouching) return null;

  for (let i = 0; i < hideSpots.length; i++) {
    const spot = hideSpots[i];
    if (spot.type !== 'under_furniture' || !spot.zone) continue;
    if (Math.abs(pos.y - spot.anchorPos.y) >= 1.2) continue;

    const { minX, maxX, minZ, maxZ } = spot.zone;
    if (pos.x >= minX && pos.x <= maxX && pos.z >= minZ && pos.z <= maxZ) {
      return spot;
    }
  }

  return null;
}
