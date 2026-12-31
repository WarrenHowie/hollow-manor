import type { FloorNumber, ItemId, ItemSpawnSpot, Vec3Like, WaypointNode } from '../core/types.ts';

export const REQUIRED_ITEMS: readonly ItemId[] = [
  'crowbar',
  'hammer',
  'winch_handle',
  'wooden_plank',
  'safe_key',
  'fuse',
  'bolt_cutters',
  'exit_key',
  'valve_wheel',
  'cellar_key',
  'courtyard_key',
  'alarm_clock',
  'crossbow',
  'shotgun',
] as const;

export interface ItemPlacement {
  itemId: ItemId;
  spotId: string;
  position: Vec3Like;
  floor: FloorNumber;
  drawerId?: string;
  hiddenInCrate: boolean;
  hiddenInSafe?: boolean;
  hiddenInWell?: boolean;
  hiddenInDisplayCase?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  unlockOrder: string[];
}

interface ItemInvariantRule {
  allowedFloors: readonly FloorNumber[];
  /** True if item MUST spawn inside the 2F Sealed Crate */
  requiresCrateOpen?: boolean;
  /** True if item MUST spawn in one of the 3 high-value gated treasure containers */
  requiresHighTierContainer?: boolean;
  /** True if item MUST spawn freely outside gated containers (core breaker/opener tools) */
  mustBeUngated?: boolean;
  /** Allows spawning inside 2F Display Case (unlocked by ungated hammer) */
  allowDisplayCase?: boolean;
  description: string;
}

const ITEM_INVARIANTS: Record<ItemId, ItemInvariantRule> = {
  crowbar: {
    allowedFloors: [1],
    mustBeUngated: true,
    description: 'crowbar must spawn freely on 1F outside gated containers',
  },
  hammer: {
    allowedFloors: [1, 2],
    mustBeUngated: true,
    description: 'hammer must spawn freely on 1F or 2F outside gated containers',
  },
  winch_handle: {
    allowedFloors: [0, 1, 2],
    mustBeUngated: true,
    allowDisplayCase: true,
    description: 'winch_handle must spawn outside Well/Safe/Vault (open or 2F display case)',
  },
  wooden_plank: {
    allowedFloors: [1, 2, 3],
    mustBeUngated: true,
    description: 'wooden_plank must spawn freely on 1F/2F/3F outside gated containers',
  },
  safe_key: {
    allowedFloors: [1, 2, 3],
    mustBeUngated: true,
    allowDisplayCase: true,
    description: 'safe_key must spawn outside Safe/Well/Vault (open or 2F display case)',
  },
  fuse: {
    allowedFloors: [1, 2, 3],
    description: 'fuse can spawn across 1F/2F/3F (including Well)',
  },
  bolt_cutters: {
    allowedFloors: [0, 1, 3],
    description: 'bolt_cutters spawns across B1/1F/3F (including Safe or 3F Vault)',
  },
  exit_key: {
    allowedFloors: [2],
    requiresCrateOpen: true,
    description: 'exit_key must spawn in the 2F sealed crate',
  },
  valve_wheel: {
    allowedFloors: [0, 1, 2, 3],
    description: 'valve_wheel spawns across all floors (including Well)',
  },
  cellar_key: {
    allowedFloors: [0, 1, 2, 3],
    description: 'cellar_key spawns across all floors (including Safe or Display Case)',
  },
  courtyard_key: {
    allowedFloors: [0, 1, 3],
    requiresHighTierContainer: true,
    description: 'courtyard_key must spawn in one of the 3 high-tier Granny treasure rigs (B1 Safe / Backyard Well / 3F Vault)',
  },
  alarm_clock: {
    allowedFloors: [1, 2, 3],
    description: 'alarm_clock spawns across 1F/2F/3F',
  },
  crossbow: {
    allowedFloors: [1, 2, 3],
    description: 'crossbow spawns across 1F/2F/3F',
  },
  shotgun: {
    allowedFloors: [0, 1, 2],
    description: 'shotgun spawns across B1/1F/2F',
  },
};

/**
 * Rooms gated behind boarded doors or the 3F collapsed chasm in the navigation graph.
 * Core board-breaking tools (crowbar, hammer) must NEVER spawn inside these rooms.
 */
const ROOM_GATED_BY_BARRIER: ReadonlySet<string> = new Set([
  '1F 迷雾后院',
  '1F 后院工具棚',
  '1F 荒废玻璃花房',
  '3F 断桥阁楼秘库',
]);

function isSpotGatedByHighContainer(spot: ItemSpawnSpot): boolean {
  return Boolean(
    spot.requiresCrateOpen ||
      spot.requiresSafeOpen ||
      spot.requiresWellRaised ||
      spot.requiresPlankBridge
  );
}

function isSpotCompatibleWithInvariant(spot: ItemSpawnSpot, itemId: ItemId): boolean {
  const rule = ITEM_INVARIANTS[itemId];
  if (!spot.allowedItems.includes(itemId)) return false;
  if (!rule.allowedFloors.includes(spot.floor)) return false;

  if (rule.requiresCrateOpen) {
    return Boolean(spot.requiresCrateOpen);
  }
  if (spot.requiresCrateOpen) {
    return false;
  }

  if (rule.requiresHighTierContainer) {
    return Boolean(spot.requiresSafeOpen || spot.requiresWellRaised || spot.requiresPlankBridge);
  }

  if (rule.mustBeUngated) {
    if (isSpotGatedByHighContainer(spot)) return false;
    if (spot.requiresDisplayCaseBroken && !rule.allowDisplayCase) return false;
    if ((itemId === 'crowbar' || itemId === 'hammer') && ROOM_GATED_BY_BARRIER.has(spot.room)) {
      return false;
    }
  }

  return true;
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Validates Stage 4 item placements with:
 * 1. Exact uniqueness & container invariant checks across all 14 items.
 * 2. Formal fixed-point reachability proof from empty inventory to ALL THREE Escape Endings:
 *    - Ending A: 1F Main Exit (incl. 2P Co-op B1 Bolt)
 *    - Ending B: B1 Sewer Drainage Escape
 *    - Ending C: 1F North Backyard Iron Escape Gate
 * 3. Optional geometric waypoint graph verification confirming every placed item's floor is
 *    geometrically connected as prerequisites unlock (resolves audit item H-24).
 */
export function validateItemPlacements(
  placements: ItemPlacement[],
  spots: ItemSpawnSpot[],
  waypoints?: WaypointNode[]
): ValidationResult {
  const errors: string[] = [];
  const unlockOrder: string[] = [];

  const spotById = new Map<string, ItemSpawnSpot>();
  for (const spot of spots) {
    if (spotById.has(spot.id)) {
      errors.push(`Duplicate ItemSpawnSpot id detected: "${spot.id}".`);
    } else {
      spotById.set(spot.id, spot);
    }
  }

  const itemCounts = new Map<ItemId, number>();
  for (const itemId of REQUIRED_ITEMS) {
    itemCounts.set(itemId, 0);
  }
  const usedSpotIds = new Map<string, ItemId>();

  for (const placement of placements) {
    if (!REQUIRED_ITEMS.includes(placement.itemId)) {
      errors.push(`Unknown itemId "${String(placement.itemId)}" in placements.`);
      continue;
    }

    itemCounts.set(placement.itemId, (itemCounts.get(placement.itemId) ?? 0) + 1);

    const existingOwner = usedSpotIds.get(placement.spotId);
    if (existingOwner !== undefined) {
      errors.push(
        `Spot "${placement.spotId}" is shared by "${existingOwner}" and "${placement.itemId}".`
      );
    } else {
      usedSpotIds.set(placement.spotId, placement.itemId);
    }

    const spot = spotById.get(placement.spotId);
    if (!spot) {
      errors.push(
        `Placement for "${placement.itemId}" references unknown spotId "${placement.spotId}".`
      );
      continue;
    }

    if (!isSpotCompatibleWithInvariant(spot, placement.itemId)) {
      errors.push(
        `Invariant violation for "${placement.itemId}" at spot "${spot.id}": ${ITEM_INVARIANTS[placement.itemId].description}.`
      );
    }

    if (placement.floor !== spot.floor) {
      errors.push(
        `Placement for "${placement.itemId}" has floor ${placement.floor}, expected ${spot.floor}.`
      );
    }

    if (placement.hiddenInCrate !== Boolean(spot.requiresCrateOpen)) {
      errors.push(`Placement "${placement.itemId}" crate gating flag mismatch at "${spot.id}".`);
    }
  }

  for (const itemId of REQUIRED_ITEMS) {
    const count = itemCounts.get(itemId) ?? 0;
    if (count !== 1) {
      errors.push(`Required item "${itemId}" count is ${count} (expected exactly 1).`);
    }
  }

  // Fixed-point simulation across all 3 endings & Granny interlocking containers.
  // When `waypoints` is supplied, room reachability is computed INSIDE the fixed-point loop
  // using only shortcuts unlocked SO FAR (eliminating circular post-convergence validation).
  const hasWaypointGraph = Boolean(waypoints && waypoints.length > 0);
  const wpById = hasWaypointGraph ? new Map(waypoints!.map((w) => [w.id, w])) : null;
  const startWp = hasWaypointGraph
    ? (waypoints!.find((w) => w.id === 'wp_1f_foyer_spawn') ?? waypoints![0])
    : null;

  const computeReachableWaypoints = (
    openShortcuts: ReadonlySet<string>
  ): { visited: Set<string>; rooms: Set<string> } => {
    const visited = new Set<string>();
    const rooms = new Set<string>();
    if (!wpById || !startWp) return { visited, rooms };
    visited.add(startWp.id);
    rooms.add(startWp.room);
    const queue = [startWp.id];
    while (queue.length > 0) {
      const cur = wpById.get(queue.shift()!)!;
      for (const nId of cur.neighbors) {
        const next = wpById.get(nId);
        if (!next || visited.has(nId)) continue;
        if (next.shortcutId && !openShortcuts.has(next.shortcutId)) continue;
        visited.add(nId);
        rooms.add(next.room);
        queue.push(nId);
      }
    }
    return { visited, rooms };
  };

  const inventory = new Set<ItemId>();
  const collectedSpotIds = new Set<string>();
  let crateOpened = false;
  let safeOpened = false;
  let wellRaised = false;
  let plankBridgePlaced = false;
  let displayCaseBroken = false;
  let fuseInstalled = false;

  const locks = {
    shutterOpen: false,
    chainCut: false,
    mainUnlocked: false,
    coopBoltReleased: false,
  };
  const sewer = {
    steamCleared: false,
    gateUnlocked: false,
    grateBroken: false,
  };
  const courtyard = {
    barBroken: false,
    winchRaised: false,
    gateUnlocked: false,
  };

  let mainEscaped = false;
  let sewerEscaped = false;
  let courtyardEscaped = false;

  const currentOpenShortcuts = (): Set<string> => {
    const open = new Set<string>([
      'secret_bookcase_2f',
      'secret_fireplace_1f',
      'secret_wardrobe_cavity_2f',
    ]);
    if (inventory.has('hammer') || inventory.has('crowbar')) {
      open.add('boarded_backyard_door');
      open.add('boarded_shed_cellar');
      open.add('boarded_east_attic');
    }
    if (plankBridgePlaced) open.add('plank_bridge_3f');
    if (sewer.steamCleared) open.add('steam_valve_b1');
    if (sewer.gateUnlocked) open.add('sewer_gate_b1');
    return open;
  };

  let iterations = 0;
  let progressed = true;
  let finalVisitedCount = 0;
  while (progressed && iterations < 60) {
    progressed = false;
    iterations += 1;

    const geo = hasWaypointGraph ? computeReachableWaypoints(currentOpenShortcuts()) : null;
    if (geo) finalVisitedCount = geo.visited.size;

    for (const placement of placements) {
      if (collectedSpotIds.has(placement.spotId)) continue;
      const spot = spotById.get(placement.spotId);
      if (!spot) continue;
      if (geo && !geo.rooms.has(spot.room)) continue;
      if (spot.requiresCrateOpen && !crateOpened) continue;
      if (spot.requiresSafeOpen && !safeOpened) continue;
      if (spot.requiresWellRaised && !wellRaised) continue;
      if (spot.requiresPlankBridge && !plankBridgePlaced) continue;
      if (spot.requiresDisplayCaseBroken && !displayCaseBroken) continue;

      collectedSpotIds.add(placement.spotId);
      inventory.add(placement.itemId);
      unlockOrder.push(`collect:${placement.itemId}@${placement.spotId}`);
      progressed = true;
    }

    if (!crateOpened && inventory.has('crowbar')) {
      crateOpened = true;
      unlockOrder.push('open_crate:crowbar');
      progressed = true;
    }
    if (!displayCaseBroken && (inventory.has('hammer') || inventory.has('crowbar'))) {
      displayCaseBroken = true;
      unlockOrder.push('break_display_case:tool');
      progressed = true;
    }
    if (!safeOpened && inventory.has('safe_key')) {
      safeOpened = true;
      unlockOrder.push('open_safe:safe_key');
      progressed = true;
    }
    if (!wellRaised && inventory.has('winch_handle') && (!geo || geo.rooms.has('1F 迷雾后院'))) {
      wellRaised = true;
      unlockOrder.push('raise_well:winch_handle');
      progressed = true;
    }
    if (!plankBridgePlaced && inventory.has('wooden_plank')) {
      plankBridgePlaced = true;
      unlockOrder.push('place_plank_bridge:wooden_plank');
      progressed = true;
    }

    // Ending A: 1F Main Exit
    if (!fuseInstalled && inventory.has('fuse')) {
      fuseInstalled = true;
      unlockOrder.push('install_fuse:fuse');
      progressed = true;
    }
    if (fuseInstalled && !locks.shutterOpen) {
      locks.shutterOpen = true;
      unlockOrder.push('unlock_shutter:breaker_switch');
      progressed = true;
    }
    if (!locks.chainCut && inventory.has('bolt_cutters')) {
      locks.chainCut = true;
      unlockOrder.push('unlock_chain:bolt_cutters');
      progressed = true;
    }
    if (!locks.mainUnlocked && inventory.has('exit_key')) {
      locks.mainUnlocked = true;
      unlockOrder.push('unlock_main:exit_key');
      progressed = true;
    }

    // Ending B: B1 Sewer Drainage
    if (!sewer.steamCleared && inventory.has('valve_wheel')) {
      sewer.steamCleared = true;
      locks.coopBoltReleased = true;
      unlockOrder.push('shut_steam_valve:valve_wheel');
      progressed = true;
    }
    if (sewer.steamCleared && !sewer.gateUnlocked && inventory.has('cellar_key')) {
      sewer.gateUnlocked = true;
      unlockOrder.push('unlock_sewer_gate:cellar_key');
      progressed = true;
    }
    if (
      sewer.steamCleared &&
      sewer.gateUnlocked &&
      !sewer.grateBroken &&
      (inventory.has('bolt_cutters') || inventory.has('crowbar'))
    ) {
      sewer.grateBroken = true;
      unlockOrder.push('break_sewer_grate:tool');
      progressed = true;
    }

    // Ending C: North Backyard Iron Escape Gate (requires reaching 1F 迷雾后院)
    const yardReachable = !geo || geo.rooms.has('1F 迷雾后院');
    if (yardReachable && !courtyard.barBroken && inventory.has('hammer')) {
      courtyard.barBroken = true;
      unlockOrder.push('break_courtyard_bar:hammer');
      progressed = true;
    }
    if (yardReachable && !courtyard.winchRaised && inventory.has('winch_handle')) {
      courtyard.winchRaised = true;
      unlockOrder.push('crank_courtyard_winch:winch_handle');
      progressed = true;
    }
    if (yardReachable && !courtyard.gateUnlocked && inventory.has('courtyard_key')) {
      courtyard.gateUnlocked = true;
      unlockOrder.push('unlock_courtyard_gate:courtyard_key');
      progressed = true;
    }

    if (
      !mainEscaped &&
      locks.shutterOpen &&
      locks.chainCut &&
      locks.mainUnlocked &&
      locks.coopBoltReleased
    ) {
      mainEscaped = true;
      unlockOrder.push('escape:main_exit');
      progressed = true;
    }
    if (!sewerEscaped && sewer.steamCleared && sewer.gateUnlocked && sewer.grateBroken) {
      sewerEscaped = true;
      unlockOrder.push('escape:sewer_exit');
      progressed = true;
    }
    if (!courtyardEscaped && courtyard.barBroken && courtyard.winchRaised && courtyard.gateUnlocked) {
      courtyardEscaped = true;
      unlockOrder.push('escape:courtyard_exit');
      progressed = true;
    }
  }

  for (const itemId of REQUIRED_ITEMS) {
    if (!inventory.has(itemId)) {
      errors.push(`Reachability deadlock: required item "${itemId}" is unreachable.`);
    }
  }
  if (!mainEscaped) errors.push('Reachability deadlock: Ending A (1F Main Exit) unreachable.');
  if (!sewerEscaped) errors.push('Reachability deadlock: Ending B (B1 Sewer Exit) unreachable.');
  if (!courtyardEscaped) errors.push('Reachability deadlock: Ending C (Backyard Gate) unreachable.');

  if (hasWaypointGraph) {
    const finalGeo = computeReachableWaypoints(currentOpenShortcuts());
    finalVisitedCount = finalGeo.visited.size;
    if (finalVisitedCount !== waypoints!.length) {
      errors.push(
        `Geometric reachability error: only ${finalVisitedCount}/${waypoints!.length} waypoints reachable.`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    unlockOrder,
  };
}

function pickRandomIndex(length: number, rng: () => number): number {
  const raw = rng();
  const normalized = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999999) : 0;
  return Math.floor(normalized * length);
}

export function generateValidatedPlacements(
  spots: ItemSpawnSpot[],
  rng: () => number = Math.random,
  waypoints?: WaypointNode[]
): ItemPlacement[] {
  if (spots.length < REQUIRED_ITEMS.length) {
    throw new Error(
      `Cannot place ${REQUIRED_ITEMS.length} required items into only ${spots.length} spawn spots.`
    );
  }

  // Place most constrained items first (exit_key -> courtyard_key -> ungated core tools -> remaining)
  const placementOrder: readonly ItemId[] = [
    'exit_key',
    'courtyard_key',
    'crowbar',
    'hammer',
    'wooden_plank',
    'winch_handle',
    'safe_key',
    'fuse',
    'bolt_cutters',
    'valve_wheel',
    'cellar_key',
    'alarm_clock',
    'crossbow',
    'shotgun',
  ];

  const MAX_ATTEMPTS = 64;
  let lastErrors: string[] = [];

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const usedSpotIds = new Set<string>();
    const placements: ItemPlacement[] = [];
    let failed = false;

    for (const itemId of placementOrder) {
      const candidates = spots.filter(
        (spot) => !usedSpotIds.has(spot.id) && isSpotCompatibleWithInvariant(spot, itemId)
      );
      if (candidates.length === 0) {
        lastErrors = [`No compatible spawn spots available for "${itemId}".`];
        failed = true;
        break;
      }

      const chosen = candidates[pickRandomIndex(candidates.length, rng)];
      usedSpotIds.add(chosen.id);
      placements.push({
        itemId,
        spotId: chosen.id,
        position: { ...chosen.position },
        floor: chosen.floor,
        drawerId: chosen.drawerId,
        hiddenInCrate: Boolean(chosen.requiresCrateOpen),
        hiddenInSafe: Boolean(chosen.requiresSafeOpen),
        hiddenInWell: Boolean(chosen.requiresWellRaised),
        hiddenInDisplayCase: Boolean(chosen.requiresDisplayCaseBroken),
      });
    }

    if (failed) continue;

    const validation = validateItemPlacements(placements, spots, waypoints);
    if (validation.valid) {
      return placements;
    }
    lastErrors = validation.errors;
  }

  throw new Error(
    `Failed to generate valid Stage 4 item placements after ${MAX_ATTEMPTS} attempts: ${lastErrors.join('; ')}`
  );
}
