import type { FloorNumber, ItemId, ItemSpawnSpot, Vec3Like } from '../core/types.ts';

export const REQUIRED_ITEMS: readonly ItemId[] = [
  'crowbar',
  'fuse',
  'bolt_cutters',
  'exit_key',
  'valve_wheel',
  'cellar_key',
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
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  unlockOrder: string[];
}

interface ItemInvariantRule {
  allowedFloors: readonly FloorNumber[];
  requiresCrateOpen: boolean;
  description: string;
}

const ITEM_INVARIANTS: Record<ItemId, ItemInvariantRule> = {
  crowbar: {
    allowedFloors: [1],
    requiresCrateOpen: false,
    description: 'crowbar must spawn on 1F outside any sealed crate',
  },
  fuse: {
    allowedFloors: [2],
    requiresCrateOpen: false,
    description: 'fuse must spawn on 2F outside any sealed crate',
  },
  bolt_cutters: {
    allowedFloors: [0, 3],
    requiresCrateOpen: false,
    description: 'bolt_cutters must spawn on 3F or B1 outside any sealed crate',
  },
  exit_key: {
    allowedFloors: [2],
    requiresCrateOpen: true,
    description: 'exit_key must spawn in the 2F sealed crate (requiresCrateOpen === true)',
  },
  valve_wheel: {
    allowedFloors: [0, 1, 2, 3],
    requiresCrateOpen: false,
    description: 'valve_wheel must spawn outside any sealed crate',
  },
  cellar_key: {
    allowedFloors: [0, 1, 2, 3],
    requiresCrateOpen: false,
    description: 'cellar_key must spawn outside any sealed crate',
  },
  crossbow: {
    allowedFloors: [1, 2],
    requiresCrateOpen: false,
    description: 'crossbow must spawn on 1F or 2F outside any sealed crate',
  },
  shotgun: {
    allowedFloors: [0, 1],
    requiresCrateOpen: false,
    description: 'shotgun must spawn on B1 or 1F outside any sealed crate',
  },
};

function isSpotCompatibleWithInvariant(spot: ItemSpawnSpot, itemId: ItemId): boolean {
  const rule = ITEM_INVARIANTS[itemId];
  const spotRequiresCrate = Boolean(spot.requiresCrateOpen);
  return (
    spot.allowedItems.includes(itemId) &&
    rule.allowedFloors.includes(spot.floor) &&
    spotRequiresCrate === rule.requiresCrateOpen
  );
}

/**
 * Pure deterministic PRNG (Mulberry32) useful for seeded spawn testing.
 */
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
 * Validates that a set of item placements satisfies all Hollow Manor Stage 3
 * invariants and passes a formal fixed-point reachability proof from empty
 * inventory to BOTH Escape Ending A (1F Main Exit, including 2P Co-op B1 Bolt)
 * AND Escape Ending B (B1 Sewer Drainage Escape).
 */
export function validateItemPlacements(
  placements: ItemPlacement[],
  spots: ItemSpawnSpot[],
): ValidationResult {
  const errors: string[] = [];
  const unlockOrder: string[] = [];

  // 1. Index spawn spots and check for duplicate spot definitions.
  const spotById = new Map<string, ItemSpawnSpot>();
  for (const spot of spots) {
    if (spotById.has(spot.id)) {
      errors.push(`Duplicate ItemSpawnSpot id detected: "${spot.id}".`);
    } else {
      spotById.set(spot.id, spot);
    }
  }

  // 2. Verify every required item appears exactly once and no two items share a spotId.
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
        `Spot "${placement.spotId}" is shared by "${existingOwner}" and "${placement.itemId}".`,
      );
    } else {
      usedSpotIds.set(placement.spotId, placement.itemId);
    }

    const spot = spotById.get(placement.spotId);
    if (!spot) {
      errors.push(
        `Placement for "${placement.itemId}" references unknown spotId "${placement.spotId}".`,
      );
      continue;
    }

    if (!spot.allowedItems.includes(placement.itemId)) {
      errors.push(
        `Spot "${spot.id}" does not allow item "${placement.itemId}" (allowed: [${spot.allowedItems.join(', ')}]).`,
      );
    }

    if (placement.floor !== spot.floor) {
      errors.push(
        `Placement for "${placement.itemId}" has floor ${placement.floor}, expected spot "${spot.id}" floor ${spot.floor}.`,
      );
    }

    const spotRequiresCrate = Boolean(spot.requiresCrateOpen);
    if (placement.hiddenInCrate !== spotRequiresCrate) {
      errors.push(
        `Placement for "${placement.itemId}" has hiddenInCrate=${String(placement.hiddenInCrate)}, expected ${String(spotRequiresCrate)} for spot "${spot.id}".`,
      );
    }

    const rule = ITEM_INVARIANTS[placement.itemId];
    if (!rule.allowedFloors.includes(placement.floor)) {
      errors.push(
        `Anti-deadlock violation for "${placement.itemId}": placed on floor ${placement.floor}; ${rule.description}.`,
      );
    }
    if (
      spotRequiresCrate !== rule.requiresCrateOpen ||
      placement.hiddenInCrate !== rule.requiresCrateOpen
    ) {
      errors.push(
        `Anti-deadlock violation for "${placement.itemId}": crate gating mismatch at spot "${spot.id}"; ${rule.description}.`,
      );
    }
  }

  for (const itemId of REQUIRED_ITEMS) {
    const count = itemCounts.get(itemId) ?? 0;
    if (count === 0) {
      errors.push(`Missing required item "${itemId}" in placements.`);
    } else if (count > 1) {
      errors.push(`Required item "${itemId}" appears ${count} times (expected exactly 1).`);
    }
  }

  // 4. Formal fixed-point reachability simulation from initial state:
  //    Main stairs connect B1 <-> 1F <-> 2F <-> 3F with zero item prerequisites;
  //    regular doors, drawers, and the 2F Secret Bookcase open freely without items.
  const inventory = new Set<ItemId>();
  const collectedSpotIds = new Set<string>();
  let crateOpened = false;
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
  let mainEscaped = false;
  let sewerEscaped = false;

  const MAX_ITERATIONS = 40;
  let iterations = 0;
  let progressed = true;

  while (progressed && iterations < MAX_ITERATIONS) {
    progressed = false;
    iterations += 1;

    for (const placement of placements) {
      if (collectedSpotIds.has(placement.spotId)) continue;
      const spot = spotById.get(placement.spotId);
      const gatedByCrate = placement.hiddenInCrate || Boolean(spot?.requiresCrateOpen);
      if (gatedByCrate && !crateOpened) continue;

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

    // B1 Boiler Steam Valve clears sewer steam AND releases 2P Co-op 4th bolt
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
  }

  for (const itemId of REQUIRED_ITEMS) {
    if (!inventory.has(itemId)) {
      errors.push(`Reachability deadlock: required item "${itemId}" is unreachable from initial state.`);
    }
  }

  if (!mainEscaped) {
    errors.push('Reachability deadlock: Escape Ending A (1F Main Exit) cannot be completed.');
  }
  if (!sewerEscaped) {
    errors.push('Reachability deadlock: Escape Ending B (B1 Sewer Exit) cannot be completed.');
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

/**
 * Generates randomized item placements from the provided spawn spots and asserts
 * full validity through `validateItemPlacements`. Throws if no valid placement exists.
 */
export function generateValidatedPlacements(
  spots: ItemSpawnSpot[],
  rng: () => number = Math.random,
): ItemPlacement[] {
  if (spots.length < REQUIRED_ITEMS.length) {
    throw new Error(
      `Cannot generate valid item placements: expected at least ${REQUIRED_ITEMS.length} spawn spots, received ${spots.length}.`,
    );
  }

  const candidatesByItem = new Map<ItemId, ItemSpawnSpot[]>();
  for (const itemId of REQUIRED_ITEMS) {
    const candidates = spots.filter((spot) => isSpotCompatibleWithInvariant(spot, itemId));
    if (candidates.length === 0) {
      throw new Error(
        `No valid spawn spots found for required item "${itemId}" (${ITEM_INVARIANTS[itemId].description}).`,
      );
    }
    candidatesByItem.set(itemId, candidates);
  }

  // Assign tighter-constrained items first (fewer candidate spots) so random attempts rarely collide
  const orderedItems = [...REQUIRED_ITEMS].sort(
    (a, b) => (candidatesByItem.get(a)?.length ?? 0) - (candidatesByItem.get(b)?.length ?? 0),
  );

  const buildPlacement = (itemId: ItemId, spot: ItemSpawnSpot): ItemPlacement => {
    const placement: ItemPlacement = {
      itemId,
      spotId: spot.id,
      position: { x: spot.position.x, y: spot.position.y, z: spot.position.z },
      floor: spot.floor,
      hiddenInCrate: Boolean(spot.requiresCrateOpen),
    };
    if (spot.drawerId !== undefined) {
      placement.drawerId = spot.drawerId;
    }
    return placement;
  };

  const MAX_RANDOM_ATTEMPTS = 32;
  for (let attempt = 0; attempt < MAX_RANDOM_ATTEMPTS; attempt += 1) {
    const usedSpotIds = new Set<string>();
    const placements: ItemPlacement[] = [];
    let failed = false;

    for (const itemId of orderedItems) {
      const available = (candidatesByItem.get(itemId) ?? []).filter(
        (spot) => !usedSpotIds.has(spot.id),
      );
      if (available.length === 0) {
        failed = true;
        break;
      }
      const chosen = available[pickRandomIndex(available.length, rng)];
      usedSpotIds.add(chosen.id);
      placements.push(buildPlacement(itemId, chosen));
    }

    if (!failed) {
      const validation = validateItemPlacements(placements, spots);
      if (validation.valid) {
        return placements;
      }
    }
  }

  const usedSpotIds = new Set<string>();
  const fallbackPlacements: ItemPlacement[] = [];

  const backtrack = (itemIndex: number): boolean => {
    if (itemIndex >= orderedItems.length) {
      return validateItemPlacements(fallbackPlacements, spots).valid;
    }
    const itemId = orderedItems[itemIndex];
    const candidates = candidatesByItem.get(itemId) ?? [];
    const startOffset = pickRandomIndex(candidates.length, rng);

    for (let i = 0; i < candidates.length; i += 1) {
      const spot = candidates[(startOffset + i) % candidates.length];
      if (usedSpotIds.has(spot.id)) continue;
      usedSpotIds.add(spot.id);
      fallbackPlacements.push(buildPlacement(itemId, spot));
      if (backtrack(itemIndex + 1)) return true;
      fallbackPlacements.pop();
      usedSpotIds.delete(spot.id);
    }
    return false;
  };

  if (backtrack(0)) {
    const finalCheck = validateItemPlacements(fallbackPlacements, spots);
    if (finalCheck.valid) {
      return fallbackPlacements;
    }
    throw new Error(
      `Failed to validate generated item placements: ${finalCheck.errors.join('; ')}`,
    );
  }

  throw new Error(
    'Failed to generate valid item placements: no non-overlapping assignment satisfies anti-deadlock invariants.',
  );
}
