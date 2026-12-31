import type { WorldInstance } from '../core/types.ts';
import type { InventorySystem } from '../gameplay/InventorySystem.ts';
import type { PuzzleManager } from '../gameplay/PuzzleManager.ts';
import type { HostWorldTickPayload } from './protocol.ts';

export interface PackedWorldMasks {
  doorsMask: number;
  drawersMask: number;
  secretBookcaseOpen: boolean;
  boardedBrokenMask: number;
}

/**
 * Packs dynamic manor world toggles (doors, drawers, secret bookcase, boarded shortcuts)
 * into compact bitmasks for 15Hz Host -> Guest reconciliation ticks.
 */
export function packWorldTickMasks(world: WorldInstance): PackedWorldMasks {
  let doorsMask = 0;
  world.doors.forEach((d, idx) => {
    if (d.isOpen) doorsMask |= 1 << idx;
  });
  let drawersMask = 0;
  world.drawers.forEach((dr, idx) => {
    if (dr.isOpen) drawersMask |= 1 << idx;
  });
  let boardedBrokenMask = 0;
  world.boardedShortcuts.forEach((b, idx) => {
    if (b.broken) boardedBrokenMask |= 1 << idx;
  });
  return {
    doorsMask,
    drawersMask,
    secretBookcaseOpen: world.secretBookcase.isOpen,
    boardedBrokenMask,
  };
}

/**
 * Reconciles Guest world geometry & monotonic puzzle state against Host's 15Hz world tick,
 * respecting a short local-toggle grace window so Guest's own recent door/bookcase action
 * never flickers during RTT transit.
 */
export function reconcileGuestWorldTick(
  tick: HostWorldTickPayload,
  world: WorldInstance,
  puzzle: PuzzleManager,
  inventory: InventorySystem,
  lastLocalToggleAt: ReadonlyMap<string, number>,
  nowMs: number,
  graceMs = 380,
): void {
  if (typeof tick.doorsMask === 'number') {
    world.doors.forEach((d, idx) => {
      const wantOpen = Boolean(tick.doorsMask! & (1 << idx));
      const touchedAt = lastLocalToggleAt.get(`door:${d.id}`) ?? 0;
      if (d.isOpen !== wantOpen && nowMs - touchedAt > graceMs) {
        world.setDoorOpen(d.id, wantOpen);
      }
    });
  }

  if (typeof tick.drawersMask === 'number') {
    world.drawers.forEach((dr, idx) => {
      const wantOpen = Boolean(tick.drawersMask! & (1 << idx));
      const touchedAt = lastLocalToggleAt.get(`drawer:${dr.id}`) ?? 0;
      if (dr.isOpen !== wantOpen && nowMs - touchedAt > graceMs) {
        world.toggleDrawer(dr.id);
      }
    });
  }

  if (typeof tick.secretBookcaseOpen === 'boolean') {
    const touchedAt = lastLocalToggleAt.get('bookcase') ?? 0;
    if (world.secretBookcase.isOpen !== tick.secretBookcaseOpen && nowMs - touchedAt > graceMs) {
      world.setBookcaseOpen(tick.secretBookcaseOpen);
    }
  }

  if (typeof tick.boardedBrokenMask === 'number') {
    world.boardedShortcuts.forEach((b, idx) => {
      if (!b.broken && Boolean(tick.boardedBrokenMask! & (1 << idx))) {
        world.setBoardedBroken(b.id, true);
      }
    });
  }

  // Monotonic puzzle & lock reconciliation (safe for both Co-op & 1v1 Versus)
  puzzle.applyRemoteBreakerState(world, tick.fuseInstalled, tick.locks.shutterOpen);
  puzzle.applyRemoteExitLocks(world, tick.locks, tick.exitOpened);
  if (tick.crateOpened) {
    puzzle.applyRemoteCrateOpened(world, inventory);
  }
  if (tick.sewerState) {
    puzzle.applyRemoteSteamValve(world, tick.sewerState.steamCleared);
    puzzle.applyRemoteSewerGate(world, tick.sewerState.gateUnlocked);
    puzzle.applyRemoteSewerExit(world, tick.sewerState.grateBroken, tick.sewerOpened);
  }
}
