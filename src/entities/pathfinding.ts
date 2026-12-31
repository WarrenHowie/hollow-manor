import { dist3D } from '../core/math.ts';
import type { Vec3Like, WaypointNode } from '../core/types.ts';

const SAME_FLOOR_Y_TOLERANCE = 1.8;
const VERTICAL_COST_SCALE = 1.4;

function weightedDistance(a: Vec3Like, b: Vec3Like): number {
  const dx = a.x - b.x;
  const dy = (a.y - b.y) * VERTICAL_COST_SCALE;
  const dz = a.z - b.z;
  return Math.hypot(dx, dy, dz);
}

/**
 * Finds the nearest waypoint to `pos`, strongly preferring waypoints on the
 * same floor (`Math.abs(wp.y - pos.y) < 1.8`) when `preferSameFloor` is true.
 */
export function findNearestWaypoint(
  pos: Vec3Like,
  waypoints: WaypointNode[],
  preferSameFloor: boolean = true,
): WaypointNode {
  if (waypoints.length === 0) {
    throw new Error('findNearestWaypoint: waypoints array must not be empty');
  }

  let bestSameFloor: WaypointNode | null = null;
  let bestSameFloorDist = Infinity;

  let bestOverall: WaypointNode = waypoints[0];
  let bestOverallDist = Infinity;

  for (let i = 0; i < waypoints.length; i++) {
    const wp = waypoints[i];
    const d = dist3D(pos, wp);

    if (d < bestOverallDist) {
      bestOverallDist = d;
      bestOverall = wp;
    }

    if (preferSameFloor && Math.abs(wp.y - pos.y) < SAME_FLOOR_Y_TOLERANCE) {
      if (d < bestSameFloorDist) {
        bestSameFloorDist = d;
        bestSameFloor = wp;
      }
    }
  }

  return preferSameFloor && bestSameFloor !== null ? bestSameFloor : bestOverall;
}

/**
 * Computes an optimal 3D A* path between `startId` and `goalId` across the
 * manor waypoint graph, applying a `1.4x` vertical cost scale so stairs are
 * traversed realistically.
 */
export function findWaypointPath(
  startId: string,
  goalId: string,
  waypoints: WaypointNode[],
  openShortcuts?: ReadonlySet<string>,
): WaypointNode[] {
  const nodeMap = new Map<string, WaypointNode>();
  for (let i = 0; i < waypoints.length; i++) {
    nodeMap.set(waypoints[i].id, waypoints[i]);
  }

  const start = nodeMap.get(startId);
  const goal = nodeMap.get(goalId);
  if (!start || !goal) return [];
  if (startId === goalId) return [start];

  const openSet = new Set<string>([startId]);
  const closedSet = new Set<string>();
  const cameFrom = new Map<string, string>();

  const gScore = new Map<string, number>([[startId, 0]]);
  const fScore = new Map<string, number>([[startId, weightedDistance(start, goal)]]);

  while (openSet.size > 0) {
    let currentId: string | null = null;
    let lowestF = Infinity;

    for (const id of openSet) {
      const score = fScore.get(id) ?? Infinity;
      if (score < lowestF) {
        lowestF = score;
        currentId = id;
      }
    }

    if (currentId === null) break;
    if (currentId === goalId) {
      const path: WaypointNode[] = [];
      let cursor: string | undefined = currentId;
      while (cursor !== undefined) {
        const node = nodeMap.get(cursor);
        if (!node) break;
        path.push(node);
        cursor = cameFrom.get(cursor);
      }
      path.reverse();
      return path;
    }

    openSet.delete(currentId);
    closedSet.add(currentId);

    const currentNode = nodeMap.get(currentId);
    if (!currentNode) continue;
    const currentG = gScore.get(currentId) ?? Infinity;

    for (let i = 0; i < currentNode.neighbors.length; i++) {
      const neighborId = currentNode.neighbors[i];
      if (closedSet.has(neighborId)) continue;

      const neighborNode = nodeMap.get(neighborId);
      if (!neighborNode) continue;
      if (
        neighborNode.shortcutId &&
        neighborId !== goalId &&
        (!openShortcuts || !openShortcuts.has(neighborNode.shortcutId))
      ) {
        continue;
      }

      const tentativeG = currentG + weightedDistance(currentNode, neighborNode);
      const existingG = gScore.get(neighborId) ?? Infinity;

      if (tentativeG < existingG) {
        cameFrom.set(neighborId, currentId);
        gScore.set(neighborId, tentativeG);
        fScore.set(neighborId, tentativeG + weightedDistance(neighborNode, goal));
        openSet.add(neighborId);
      }
    }
  }

  return [];
}

/**
 * Computes the total 3D Euclidean length of an ordered waypoint path.
 */
export function computePathLength(path: WaypointNode[]): number {
  if (path.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    total += dist3D(path[i - 1], path[i]);
  }
  return total;
}
