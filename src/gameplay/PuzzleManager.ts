import * as THREE from 'three';
import { FLOOR_ELEVATIONS, ITEM_METADATA, NOISE_RADII, PLAYER_CONFIG } from '../core/constants.ts';
import { clamp, dist3D, lerp } from '../core/math.ts';
import type {
  ColliderBox,
  DoorObject,
  ExitLocksState,
  FloorNumber,
  HideSpot,
  HorrorAudioEngine,
  InteractTarget,
  PlayerSnapshot,
  SoundEvent,
  Vec3Like,
  WorldInstance,
  WorldItemInstance,
} from '../core/types.ts';
import type { InventorySystem } from './InventorySystem.ts';
import { generateValidatedPlacements, type ItemPlacement } from './spawnValidator.ts';

export interface PuzzleStateSnapshot {
  locks: ExitLocksState;
  fuseInstalled: boolean;
  crateOpened: boolean;
  exitOpened: boolean;
}

export interface PuzzleInteractCallbacks {
  emitSound: (event: SoundEvent) => void;
  audio?: HorrorAudioEngine | null;
  onToggleWardrobe?: (spot: HideSpot) => boolean | void;
  onToast?: (message: string, tone?: 'info' | 'warning' | 'success') => void;
  onEscaped?: () => void;
}

export interface InteractResult {
  handled: boolean;
  toast?: string;
  tone?: 'info' | 'warning' | 'success';
  soundEvent?: SoundEvent;
  escaped?: boolean;
}

export interface DropItemResult {
  dropped: WorldItemInstance | null;
  toast?: string;
  soundEvent?: SoundEvent;
}

interface AABB {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

interface AimEvaluation {
  hitPoint: Vec3Like;
  distance: number;
  dot: number;
}

interface HighlightSwap {
  mesh: THREE.Mesh;
  originalMaterial: THREE.Material | THREE.Material[];
  clonedMaterials: THREE.Material[];
}

interface CandidateTarget {
  target: InteractTarget;
  score: number;
}

const AIM_DOT_THRESHOLD = 0.86;
const HIGHLIGHT_EMISSIVE = new THREE.Color(0x4a3c22);

function nowTimestamp(): number {
  return (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
}

function pointDistanceToAABB(p: Vec3Like, box: AABB): number {
  const cx = clamp(p.x, box.minX, box.maxX);
  const cy = clamp(p.y, box.minY, box.maxY);
  const cz = clamp(p.z, box.minZ, box.maxZ);
  return Math.hypot(p.x - cx, p.y - cy, p.z - cz);
}

function pointInsideAABB(p: Vec3Like, box: AABB, margin = 0): boolean {
  return (
    p.x >= box.minX - margin &&
    p.x <= box.maxX + margin &&
    p.y >= box.minY - margin &&
    p.y <= box.maxY + margin &&
    p.z >= box.minZ - margin &&
    p.z <= box.maxZ + margin
  );
}

function rayAABBInterval(
  origin: Vec3Like,
  dir: Vec3Like,
  box: AABB,
): { tMin: number; tMax: number } | null {
  let tMin = -Infinity;
  let tMax = Infinity;

  const axes: Array<[number, number, number, number]> = [
    [origin.x, dir.x, box.minX, box.maxX],
    [origin.y, dir.y, box.minY, box.maxY],
    [origin.z, dir.z, box.minZ, box.maxZ],
  ];

  for (const [o, d, bMin, bMax] of axes) {
    if (Math.abs(d) < 1e-8) {
      if (o < bMin || o > bMax) {
        return null;
      }
      continue;
    }
    let t1 = (bMin - o) / d;
    let t2 = (bMax - o) / d;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) {
      return null;
    }
  }

  return { tMin, tMax };
}

function segmentIntersectsAABB(
  start: Vec3Like,
  end: Vec3Like,
  box: AABB,
  tStartMin: number,
  tEndMax: number,
): boolean {
  const dir: Vec3Like = {
    x: end.x - start.x,
    y: end.y - start.y,
    z: end.z - start.z,
  };
  const interval = rayAABBInterval(start, dir, box);
  if (!interval) {
    return false;
  }
  return interval.tMax >= tStartMin && interval.tMin <= tEndMax;
}

function evaluateBoxAim(
  eye: Vec3Like,
  dir: Vec3Like,
  box: AABB,
  maxDist: number,
): AimEvaluation | null {
  const center: Vec3Like = {
    x: (box.minX + box.maxX) * 0.5,
    y: (box.minY + box.maxY) * 0.5,
    z: (box.minZ + box.maxZ) * 0.5,
  };

  // 1. Check direct ray intersection with the target AABB.
  const hit = rayAABBInterval(eye, dir, box);
  if (hit && hit.tMax >= 0) {
    if (hit.tMin > 0 && hit.tMin <= maxDist) {
      return {
        hitPoint: {
          x: eye.x + dir.x * hit.tMin,
          y: eye.y + dir.y * hit.tMin,
          z: eye.z + dir.z * hit.tMin,
        },
        distance: hit.tMin,
        dot: 1.0,
      };
    }

    // Eye is inside/touching the padded target box: verify player is facing toward center.
    if (hit.tMin <= 0) {
      const dx = center.x - eye.x;
      const dy = center.y - eye.y;
      const dz = center.z - eye.z;
      const centerDist = Math.hypot(dx, dy, dz);
      if (centerDist > 1e-4) {
        const dotCenter = (dx * dir.x + dy * dir.y + dz * dir.z) / centerDist;
        if (dotCenter >= AIM_DOT_THRESHOLD && centerDist <= maxDist) {
          return {
            hitPoint: center,
            distance: centerDist,
            dot: dotCenter,
          };
        }
      }
    }
  }

  // 2. Fall back to closest point on the AABB to the view ray.
  const toCenterX = center.x - eye.x;
  const toCenterY = center.y - eye.y;
  const toCenterZ = center.z - eye.z;
  const tProj = clamp(toCenterX * dir.x + toCenterY * dir.y + toCenterZ * dir.z, 0, maxDist);

  const rayPointX = eye.x + dir.x * tProj;
  const rayPointY = eye.y + dir.y * tProj;
  const rayPointZ = eye.z + dir.z * tProj;

  const closest: Vec3Like = {
    x: clamp(rayPointX, box.minX, box.maxX),
    y: clamp(rayPointY, box.minY, box.maxY),
    z: clamp(rayPointZ, box.minZ, box.maxZ),
  };

  const dx = closest.x - eye.x;
  const dy = closest.y - eye.y;
  const dz = closest.z - eye.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist > maxDist || dist < 1e-4) {
    return null;
  }

  const dot = (dx * dir.x + dy * dir.y + dz * dir.z) / dist;
  if (dot < AIM_DOT_THRESHOLD) {
    return null;
  }

  return {
    hitPoint: closest,
    distance: dist,
    dot,
  };
}

function getDoorCurrentBox(door: DoorObject): AABB {
  const floorY = FLOOR_ELEVATIONS[door.floor];
  const currentYaw = lerp(door.closedYaw, door.openYaw, clamp(door.openProgress, 0, 1));
  const deltaYaw = currentYaw - door.closedYaw;
  const dx = door.centerPos.x - door.hingePos.x;
  const dz = door.centerPos.z - door.hingePos.z;
  const cos = Math.cos(deltaYaw);
  const sin = Math.sin(deltaYaw);

  // Three.js Y-axis rotation: x' = x*cos + z*sin, z' = -x*sin + z*cos
  const rotatedHalfX = dx * cos + dz * sin;
  const rotatedHalfZ = -dx * sin + dz * cos;

  const endX = door.hingePos.x + rotatedHalfX * 2;
  const endZ = door.hingePos.z + rotatedHalfZ * 2;
  const pad = 0.16;

  return {
    minX: Math.min(door.hingePos.x, endX) - pad,
    maxX: Math.max(door.hingePos.x, endX) + pad,
    minY: floorY + 0.2,
    maxY: floorY + 2.15,
    minZ: Math.min(door.hingePos.z, endZ) - pad,
    maxZ: Math.max(door.hingePos.z, endZ) + pad,
  };
}

function isBlockedByWall(
  eye: Vec3Like,
  targetPoint: Vec3Like,
  colliders: ColliderBox[],
  targetKind: InteractTarget['kind'],
  door?: DoorObject,
): boolean {
  const dist = dist3D(eye, targetPoint);
  if (dist <= 0.12) {
    return false;
  }

  // Stop the occlusion segment slightly before the surface so wall-mounted fixtures
  // (breaker box, exit door, doors) are never falsely occluded by the wall behind them.
  const tStop = Math.min(0.94, Math.max(0.05, (dist - 0.14) / dist));

  for (const collider of colliders) {
    if (!collider.enabled || !collider.blocksVision) {
      continue;
    }

    if (targetKind === 'door' && door) {
      if (collider.id === door.colliderId || collider.doorId === door.id) {
        continue;
      }
    } else if (targetKind === 'wardrobe' && collider.tag === 'wardrobe') {
      if (pointDistanceToAABB(targetPoint, collider) <= 0.7) {
        continue;
      }
    } else if (targetKind === 'bed' && collider.tag === 'furniture') {
      if (pointDistanceToAABB(targetPoint, collider) <= 1.55) {
        continue;
      }
    } else if (targetKind === 'crate' && collider.tag === 'crate') {
      continue;
    } else if (targetKind === 'exit' && collider.tag === 'exit') {
      continue;
    } else if (targetKind === 'item') {
      if (collider.tag === 'crate') {
        continue;
      }
      if (collider.tag === 'furniture' && pointDistanceToAABB(targetPoint, collider) <= 0.35) {
        continue;
      }
    } else if (targetKind === 'drawer' && collider.tag === 'furniture') {
      if (pointDistanceToAABB(targetPoint, collider) <= 0.55) {
        continue;
      }
    }

    if (segmentIntersectsAABB(eye, targetPoint, collider, 0.02, tStop)) {
      return true;
    }
  }

  return false;
}

export class PuzzleManager {
  private locks: ExitLocksState = {
    shutterOpen: false,
    chainCut: false,
    mainUnlocked: false,
  };
  private fuseInstalled = false;
  private crateOpened = false;
  private exitOpened = false;
  private currentPlacements: ItemPlacement[] = [];

  private highlightedObject: THREE.Object3D | null = null;
  private highlightSwaps: HighlightSwap[] = [];

  getLocks(): ExitLocksState {
    return {
      shutterOpen: this.locks.shutterOpen,
      chainCut: this.locks.chainCut,
      mainUnlocked: this.locks.mainUnlocked,
    };
  }

  isFuseInstalled(): boolean {
    return this.fuseInstalled;
  }

  isCrateOpened(): boolean {
    return this.crateOpened;
  }

  isExitOpened(): boolean {
    return this.exitOpened;
  }

  getState(): PuzzleStateSnapshot {
    return {
      locks: this.getLocks(),
      fuseInstalled: this.fuseInstalled,
      crateOpened: this.crateOpened,
      exitOpened: this.exitOpened,
    };
  }

  getCurrentPlacements(): ItemPlacement[] {
    return this.currentPlacements.map((p) => ({
      ...p,
      position: { ...p.position },
    }));
  }

  /**
   * Scans all nearby interactive world objects within `PLAYER_CONFIG.interactDistance`,
   * filters by tight crosshair alignment (`dot >= 0.86`) and clear wall/door line-of-sight,
   * updates emissive visual highlighting, and returns the winning target (if any).
   */
  findInteractTarget(
    player: PlayerSnapshot,
    world: WorldInstance,
    inventory: InventorySystem,
    cameraDir: Vec3Like,
  ): InteractTarget | null {
    // 1. If already hiding inside a wardrobe or under a bed, immediately prioritize exiting it.
    if ((player.hidingType === 'wardrobe' || player.hidingType === 'bed') && player.hidingSpotId) {
      const spot = world.hideSpots.find((h) => h.id === player.hidingSpotId);
      this.clearHighlight(inventory);
      if (spot) {
        const isBed = player.hidingType === 'bed';
        return {
          kind: isBed ? 'bed' : 'wardrobe',
          id: spot.id,
          label: isBed ? '[E] 爬出床底' : '[E] 走出衣柜',
          sublabel: spot.name,
          distance: 0,
          canAct: true,
          object3D: spot.mesh,
        };
      }
      return null;
    }

    const dirLen = Math.hypot(cameraDir.x, cameraDir.y, cameraDir.z);
    if (dirLen < 1e-6) {
      this.clearHighlight(inventory);
      return null;
    }
    const dir: Vec3Like = {
      x: cameraDir.x / dirLen,
      y: cameraDir.y / dirLen,
      z: cameraDir.z / dirLen,
    };

    const eye = player.eyePosition;
    const maxDist = PLAYER_CONFIG.interactDistance;
    const candidates: CandidateTarget[] = [];

    const consider = (
      kind: InteractTarget['kind'],
      id: string,
      label: string,
      sublabel: string | undefined,
      canAct: boolean,
      object3D: THREE.Object3D,
      box: AABB,
      door?: DoorObject,
    ): void => {
      const aim = evaluateBoxAim(eye, dir, box, maxDist);
      if (!aim) return;

      if (isBlockedByWall(eye, aim.hitPoint, world.colliders, kind, door)) {
        return;
      }

      // Items receive a priority boost so picking up an item inside an open drawer
      // or opened crate always wins over interacting with the container behind it.
      const itemBonus = kind === 'item' ? 0.14 : 0;
      const actionBonus = canAct ? 0.015 : 0;
      const score = aim.dot * 2.0 - (aim.distance / maxDist) * 0.25 + itemBonus + actionBonus;

      const target: InteractTarget = {
        kind,
        id,
        label,
        distance: aim.distance,
        canAct,
        object3D,
      };
      if (sublabel !== undefined) {
        target.sublabel = sublabel;
      }

      candidates.push({ target, score });
    };

    // 2. Wardrobes & Interactive Beds
    for (const spot of world.hideSpots) {
      const floorY = FLOOR_ELEVATIONS[spot.floor];
      if (Math.abs(floorY - player.position.y) > 2.2) continue;

      if (spot.type === 'wardrobe') {
        const p = spot.anchorPos;
        consider(
          'wardrobe',
          spot.id,
          '[E] 躲入衣柜',
          spot.name,
          true,
          spot.mesh,
          {
            minX: p.x - 0.55,
            maxX: p.x + 0.55,
            minY: floorY + 0.25,
            maxY: floorY + 2.1,
            minZ: p.z - 0.55,
            maxZ: p.z + 0.55,
          },
        );
      } else if (spot.type === 'bed') {
        const p = spot.anchorPos;
        consider(
          'bed',
          spot.id,
          '[E] 钻入床底躲藏',
          `${spot.name} · 低姿隐蔽`,
          true,
          spot.mesh,
          {
            minX: p.x - 1.38,
            maxX: p.x + 1.38,
            minY: floorY + 0.05,
            maxY: floorY + 1.15,
            minZ: p.z - 1.28,
            maxZ: p.z + 1.28,
          },
        );
      }
    }

    // 3. Pickable world items (unpicked, not hidden in closed crate, drawer open > 0.45)
    const hasEmptySlot = inventory.hasEmptySlot();
    for (const item of inventory.getWorldItems()) {
      if (!inventory.isItemPickable(item, world.drawers)) continue;
      if (Math.abs(item.position.y - eye.y) > 2.25) continue;

      const meta = ITEM_METADATA[item.itemId];
      const p = item.position;
      consider(
        'item',
        item.uid,
        `[E] 拾取 ${meta.name}`,
        hasEmptySlot ? meta.shortDesc : '背包已满（按 G 丢弃当前物品）',
        hasEmptySlot,
        item.mesh,
        {
          minX: p.x - 0.18,
          maxX: p.x + 0.18,
          minY: p.y - 0.04,
          maxY: p.y + 0.24,
          minZ: p.z - 0.18,
          maxZ: p.z + 0.18,
        },
      );
    }

    // 4. Drawers
    for (const drawer of world.drawers) {
      const t = clamp(drawer.openProgress, 0, 1);
      const curX = drawer.closedPos.x + drawer.openOffset.x * t;
      const curY = drawer.closedPos.y + drawer.openOffset.y * t;
      const curZ = drawer.closedPos.z + drawer.openOffset.z * t;
      if (Math.abs(curY - eye.y) > 2.15) continue;

      consider(
        'drawer',
        drawer.id,
        drawer.isOpen ? '[E] 关上抽屉' : '[E] 拉开抽屉',
        drawer.name,
        true,
        drawer.mesh,
        {
          minX: curX - 0.34,
          maxX: curX + 0.34,
          minY: curY - 0.2,
          maxY: curY + 0.22,
          minZ: curZ - 0.34,
          maxZ: curZ + 0.34,
        },
      );
    }

    // 5. Regular room doors
    for (const door of world.doors) {
      const floorY = FLOOR_ELEVATIONS[door.floor];
      if (Math.abs(floorY - player.position.y) > 2.2) continue;

      consider(
        'door',
        door.id,
        door.isOpen ? '[E] 关上房门' : '[E] 推开房门',
        door.name,
        true,
        door.mesh,
        getDoorCurrentBox(door),
        door,
      );
    }

    // 6. 2F Study sealed wooden crate (ignored once opened so it never blocks aiming at exit_key)
    if (!this.crateOpened) {
      const crateFloorY = FLOOR_ELEVATIONS[2];
      if (Math.abs(crateFloorY - player.position.y) <= 2.2) {
        const p = world.crateRig.position;
        const baseY = p.y - crateFloorY < 0.25 ? p.y : crateFloorY;
        const hasCrowbar = inventory.hasItem('crowbar');

        consider(
          'crate',
          'sealed_crate_2f',
          hasCrowbar ? '[E] 用撬棍撬开木箱' : '[E] 封死的木箱',
          hasCrowbar
            ? '撬开木箱会发出巨大声响，注意巡逻者'
            : '需要【撬棍】才能撬开（1F 厨房/储藏室）',
          hasCrowbar,
          world.crateRig.group,
          {
            minX: p.x - 0.52,
            maxX: p.x + 0.52,
            minY: baseY + 0.05,
            maxY: baseY + 0.98,
            minZ: p.z - 0.52,
            maxZ: p.z + 0.52,
          },
        );
      }
    }

    // 7. 3F Electrical Room breaker box
    const breakerFloorY = FLOOR_ELEVATIONS[3];
    if (Math.abs(breakerFloorY - player.position.y) <= 2.2) {
      const p = world.breakerRig.position;
      const centerY = p.y - breakerFloorY >= 0.5 ? p.y : breakerFloorY + 1.45;
      const hasFuse = inventory.hasItem('fuse');

      let label: string;
      let sublabel: string;
      let canAct: boolean;

      if (!this.fuseInstalled && hasFuse) {
        label = '[E] 安装保险丝';
        sublabel = '装入后拉下配电闸即可升起 1F 防盗铁闸';
        canAct = true;
      } else if (!this.fuseInstalled) {
        label = '[E] 3F 配电箱（缺保险丝）';
        sublabel = '需要在 2F 寻找【保险丝】';
        canAct = false;
      } else if (!this.locks.shutterOpen) {
        label = '[E] 拉下配电闸（升起 1F 铁闸）';
        sublabel = '通电巨响会惊动整栋老宅的巡逻者！';
        canAct = true;
      } else {
        label = '[已通电] 1F 防盗铁闸已升起';
        sublabel = '配电箱电力已恢复';
        canAct = false;
      }

      consider(
        'breaker',
        'breaker_box_3f',
        label,
        sublabel,
        canAct,
        world.breakerRig.group,
        {
          minX: p.x - 0.36,
          maxX: p.x + 0.36,
          minY: centerY - 0.42,
          maxY: centerY + 0.42,
          minZ: p.z - 0.36,
          maxZ: p.z + 0.36,
        },
      );
    }

    // 8. 1F Main Exit Door
    const exitFloorY = FLOOR_ELEVATIONS[1];
    if (Math.abs(exitFloorY - player.position.y) <= 2.2 && !this.exitOpened) {
      const p = world.exitRig.position;
      const remainingSublabel = this.buildRemainingLocksSublabel();
      const hasBoltCutters = inventory.hasItem('bolt_cutters');
      const hasExitKey = inventory.hasItem('exit_key');
      const allUnlocked =
        this.locks.shutterOpen && this.locks.chainCut && this.locks.mainUnlocked;

      let label: string;
      let sublabel: string;
      let canAct: boolean;

      if (!this.locks.chainCut && hasBoltCutters) {
        label = '[E] 用断线钳剪断铁链';
        sublabel = remainingSublabel;
        canAct = true;
      } else if (!this.locks.mainUnlocked && hasExitKey) {
        label = '[E] 用大门钥匙解开主锁';
        sublabel = remainingSublabel;
        canAct = true;
      } else if (allUnlocked) {
        label = '[E] 推开大门逃生！';
        sublabel = '三道门锁已全部解除，立刻逃离老宅！';
        canAct = true;
      } else {
        label = '[大门已上锁]';
        sublabel = remainingSublabel;
        canAct = false;
      }

      consider(
        'exit',
        'main_exit_1f',
        label,
        sublabel,
        canAct,
        world.exitRig.group,
        {
          minX: p.x - 0.95,
          maxX: p.x + 0.95,
          minY: exitFloorY + 0.2,
          maxY: exitFloorY + 2.4,
          minZ: p.z - 0.28,
          maxZ: p.z + 0.28,
        },
      );
    }

    if (candidates.length === 0) {
      this.clearHighlight(inventory);
      return null;
    }

    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0].target;
    this.applyTargetHighlight(best, world, inventory);
    return best;
  }

  /**
   * Executes the interaction for the currently aimed `InteractTarget`, mutating world,
   * inventory, and puzzle lock states, emitting acoustic events, triggering audio,
   * and invoking `onEscaped()` upon opening the fully unlocked 1F Main Exit.
   */
  interact(
    target: InteractTarget | null,
    player: PlayerSnapshot,
    world: WorldInstance,
    inventory: InventorySystem,
    callbacks: PuzzleInteractCallbacks,
  ): InteractResult {
    if (!target) {
      return { handled: false };
    }

    const emit = (
      type: SoundEvent['type'],
      position: Vec3Like,
      floor: FloorNumber,
      radius: number,
    ): SoundEvent => {
      const event: SoundEvent = {
        type,
        position: { x: position.x, y: position.y, z: position.z },
        floor,
        radius,
        timestamp: nowTimestamp(),
      };
      callbacks.emitSound(event);
      return event;
    };

    const toast = (message: string, tone: 'info' | 'warning' | 'success'): void => {
      callbacks.onToast?.(message, tone);
    };

    switch (target.kind) {
      case 'wardrobe':
      case 'bed': {
        const spot = world.hideSpots.find(
          (h) => h.id === target.id && (h.type === 'wardrobe' || h.type === 'bed'),
        );
        if (!spot) {
          return { handled: false };
        }
        const isBed = spot.type === 'bed';
        const wasHiding = player.hidingType === spot.type;
        const toggleResult = callbacks.onToggleWardrobe?.(spot);
        if (toggleResult === false) {
          return { handled: false };
        }
        callbacks.audio?.playWardrobeToggle();
        const message = isBed
          ? wasHiding
            ? '已爬出床底'
            : '已钻入床底躲藏（按 E 爬出，屏住呼吸）'
          : wasHiding
            ? '已走出衣柜'
            : '已躲入衣柜（按 E 走出，切勿发出声响）';
        toast(message, 'info');
        return { handled: true, toast: message, tone: 'info' };
      }

      case 'item': {
        const item = inventory.getItemByUid(target.id);
        if (!item || !inventory.isItemPickable(item, world.drawers)) {
          return { handled: false };
        }
        const res = inventory.pickupItem(target.id);
        if (!res.ok || !res.itemId) {
          const message = res.reason ?? '背包已满（按 G 丢弃当前物品）';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }

        inventory.setHighlightedItem(null);
        callbacks.audio?.playItemPickup();
        const meta = ITEM_METADATA[res.itemId];
        const message = `已拾取【${meta.name}】— ${meta.shortDesc}`;
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success' };
      }

      case 'drawer': {
        const drawer = world.drawers.find((d) => d.id === target.id);
        if (!drawer) {
          return { handled: false };
        }
        const nowOpen = world.toggleDrawer(drawer.id);
        callbacks.audio?.playDrawerSlide();
        const soundEvent = emit(
          'drawer_slide',
          drawer.closedPos,
          drawer.floor,
          NOISE_RADII.drawerSlide,
        );
        const message = nowOpen ? `拉开了${drawer.name}` : `关上了${drawer.name}`;
        toast(message, 'info');
        return { handled: true, toast: message, tone: 'info', soundEvent };
      }

      case 'door': {
        const door = world.doors.find((d) => d.id === target.id);
        if (!door) {
          return { handled: false };
        }
        const nextOpen = !door.isOpen;
        world.setDoorOpen(door.id, nextOpen);
        callbacks.audio?.playDoorCreak(target.distance);
        const soundEvent = emit('door_creak', door.centerPos, door.floor, NOISE_RADII.doorCreak);
        const message = nextOpen ? `推开了${door.name}` : `关上了${door.name}`;
        toast(message, 'info');
        return { handled: true, toast: message, tone: 'info', soundEvent };
      }

      case 'crate': {
        if (this.crateOpened) {
          return { handled: false };
        }
        if (!inventory.hasItem('crowbar')) {
          const message = '封死的木箱需要【撬棍】才能撬开（搜寻 1F 厨房/储藏室）';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }

        inventory.consumeItem('crowbar');
        this.crateOpened = true;
        world.setCrateOpened(true);
        inventory.revealCrateItems();
        this.clearHighlight(inventory);
        callbacks.audio?.playPryCrate();
        const soundEvent = emit('pry_crate', world.crateRig.position, 2, NOISE_RADII.pryCrate);
        const message = '撬开了木箱！里面藏着【大门钥匙】！（巨大声响可能引来巡逻者）';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'breaker': {
        if (!this.fuseInstalled) {
          if (!inventory.hasItem('fuse')) {
            const message = '3F 配电箱缺少【保险丝】，请先在 2F 搜寻';
            toast(message, 'warning');
            return { handled: false, toast: message, tone: 'warning' };
          }

          inventory.consumeItem('fuse');
          this.fuseInstalled = true;
          world.setBreakerState(true, false);
          callbacks.audio?.playBreakerSwitch(false);
          const soundEvent = emit(
            'breaker_switch',
            world.breakerRig.position,
            3,
            NOISE_RADII.unlockDoor,
          );
          const message = '已装入【保险丝】！再次按 E 拉下配电闸以升起 1F 防盗铁闸';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (!this.locks.shutterOpen) {
          this.locks.shutterOpen = true;
          world.setBreakerState(true, true);
          world.setExitLockVisuals(this.getLocks(), this.exitOpened);
          callbacks.audio?.playBreakerSwitch(true);
          const soundEvent = emit(
            'breaker_switch',
            world.breakerRig.position,
            3,
            NOISE_RADII.breakerSwitch,
          );
          const message = '配电闸已合上！1F 防盗铁闸轰鸣升起！（快躲避巡逻者！）';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        const message = '配电箱已通电，1F 防盗铁闸已升起';
        toast(message, 'info');
        return { handled: false, toast: message, tone: 'info' };
      }

      case 'exit': {
        if (this.exitOpened) {
          return { handled: false };
        }

        if (!this.locks.chainCut && inventory.hasItem('bolt_cutters')) {
          inventory.consumeItem('bolt_cutters');
          this.locks.chainCut = true;
          world.setExitLockVisuals(this.getLocks(), this.exitOpened);
          callbacks.audio?.playCutChain();
          const soundEvent = emit('cut_chain', world.exitRig.position, 1, NOISE_RADII.cutChain);
          const allReady =
            this.locks.shutterOpen && this.locks.chainCut && this.locks.mainUnlocked;
          const message = allReady
            ? '剪断了铁链挂锁！所有门锁已解除，再次按 E 推开大门逃生！'
            : '用断线钳剪断了铁链挂锁！（金属断裂声响极大！）';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (!this.locks.mainUnlocked && inventory.hasItem('exit_key')) {
          inventory.consumeItem('exit_key');
          this.locks.mainUnlocked = true;
          world.setExitLockVisuals(this.getLocks(), this.exitOpened);
          callbacks.audio?.playUnlockDoor();
          const soundEvent = emit(
            'unlock_door',
            world.exitRig.position,
            1,
            NOISE_RADII.unlockDoor,
          );
          const allReady =
            this.locks.shutterOpen && this.locks.chainCut && this.locks.mainUnlocked;
          const message = allReady
            ? '解开了主大门锁芯！所有门锁已解除，再次按 E 推开大门逃生！'
            : '用大门钥匙解开了主大门锁芯！';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (this.locks.shutterOpen && this.locks.chainCut && this.locks.mainUnlocked) {
          this.exitOpened = true;
          world.setExitLockVisuals(this.getLocks(), true);
          this.clearHighlight(inventory);
          callbacks.audio?.playDoorCreak(0.5);
          callbacks.audio?.playEscapeChime();
          const soundEvent = emit('door_creak', world.exitRig.position, 1, NOISE_RADII.doorCreak);
          const message = '大门敞开！你成功逃出了空谷凶宅！';
          toast(message, 'success');
          callbacks.onEscaped?.();
          return { handled: true, toast: message, tone: 'success', soundEvent, escaped: true };
        }

        const message = `大门仍被锁死 — ${this.buildRemainingLocksSublabel()}`;
        toast(message, 'warning');
        return { handled: false, toast: message, tone: 'warning' };
      }

      case 'revive':
      case 'check_hide': {
        return { handled: false };
      }
    }
  }

  /**
   * Convenience helper for dropping the selected inventory item safely onto the floor
   * in front of the player (without clipping into walls) and emitting the loud `item_drop`
   * sound wave.
   */
  dropSelectedItem(
    player: PlayerSnapshot,
    world: WorldInstance,
    inventory: InventorySystem,
    cameraDir: Vec3Like,
    callbacks: PuzzleInteractCallbacks,
  ): DropItemResult {
    if (player.hidingType === 'wardrobe' || player.hidingType === 'bed') {
      const message =
        player.hidingType === 'bed'
          ? '床底空间狭窄，无法丢弃物品，请先按 E 爬出'
          : '衣柜内空间狭窄，无法丢弃物品';
      callbacks.onToast?.(message, 'warning');
      return { dropped: null, toast: message };
    }

    if (inventory.getSelectedItem() === null) {
      return { dropped: null };
    }

    const dropPos = this.computeSafeDropPosition(player, world, cameraDir);
    const dropped = inventory.dropSelectedItem(dropPos, player.floor);
    if (!dropped) {
      return { dropped: null };
    }

    callbacks.audio?.playItemDrop();
    const soundEvent: SoundEvent = {
      type: 'item_drop',
      position: { ...dropped.position },
      floor: dropped.floor,
      radius: NOISE_RADII.itemDrop,
      timestamp: nowTimestamp(),
    };
    callbacks.emitSound(soundEvent);

    const meta = ITEM_METADATA[dropped.itemId];
    const message = `丢弃了【${meta.name}】（坠落声响引来了巡逻者注意！）`;
    callbacks.onToast?.(message, 'warning');

    return { dropped, toast: message, soundEvent };
  }

  /**
   * Resets all puzzle flags/locks, resets dynamic world meshes, re-generates validated
   * randomized item placements, and respawns world items cleanly.
   */
  reset(
    world: WorldInstance,
    inventory: InventorySystem,
    rng?: () => number,
  ): ItemPlacement[] {
    this.clearHighlight(inventory);

    this.locks = {
      shutterOpen: false,
      chainCut: false,
      mainUnlocked: false,
    };
    this.fuseInstalled = false;
    this.crateOpened = false;
    this.exitOpened = false;

    world.resetDynamicWorld();
    world.setCrateOpened(false);
    world.setBreakerState(false, false);
    world.setExitLockVisuals(this.getLocks(), false);

    const placements = generateValidatedPlacements(world.itemSpawns, rng);
    this.currentPlacements = placements;

    inventory.spawnItems(placements);
    inventory.syncDrawerItems(world.drawers);

    return placements;
  }

  /**
   * Mirrors remote teammate prying open the 2F sealed crate.
   */
  applyRemoteCrateOpened(world: WorldInstance, inventory: InventorySystem): void {
    if (this.crateOpened) return;
    this.crateOpened = true;
    world.setCrateOpened(true);
    inventory.revealCrateItems();
  }

  /**
   * Mirrors remote teammate installing fuse or pulling the 3F breaker switch.
   */
  applyRemoteBreakerState(
    world: WorldInstance,
    fuseInstalled: boolean,
    shutterOpen: boolean,
  ): void {
    if (fuseInstalled) {
      this.fuseInstalled = true;
    }
    if (shutterOpen) {
      this.locks.shutterOpen = true;
    }
    world.setBreakerState(this.fuseInstalled, this.locks.shutterOpen);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
  }

  /**
   * Mirrors remote teammate unlocking exit locks or opening the main exit door.
   */
  applyRemoteExitLocks(
    world: WorldInstance,
    locks: Partial<ExitLocksState>,
    exitOpened?: boolean,
  ): void {
    if (locks.shutterOpen !== undefined) this.locks.shutterOpen = locks.shutterOpen;
    if (locks.chainCut !== undefined) this.locks.chainCut = locks.chainCut;
    if (locks.mainUnlocked !== undefined) this.locks.mainUnlocked = locks.mainUnlocked;
    if (exitOpened !== undefined) this.exitOpened = exitOpened;
    world.setBreakerState(this.fuseInstalled, this.locks.shutterOpen);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
  }

  /**
   * Restores any highlighted target material back to its original state.
   */
  clearHighlight(inventory?: InventorySystem): void {
    inventory?.setHighlightedItem(null);

    if (this.highlightSwaps.length > 0) {
      for (const swap of this.highlightSwaps) {
        swap.mesh.material = swap.originalMaterial;
        for (const clone of swap.clonedMaterials) {
          clone.dispose();
        }
      }
      this.highlightSwaps = [];
    }
    this.highlightedObject = null;
  }

  dispose(inventory?: InventorySystem): void {
    this.clearHighlight(inventory);
  }

  private buildRemainingLocksSublabel(): string {
    const missing: string[] = [];
    if (!this.locks.shutterOpen) {
      missing.push('防盗铁闸(3F配电箱)');
    }
    if (!this.locks.chainCut) {
      missing.push('铁链挂锁(断线钳)');
    }
    if (!this.locks.mainUnlocked) {
      missing.push('主门锁芯(大门钥匙)');
    }
    return missing.length > 0
      ? `剩余未解：${missing.join(' · ')}`
      : '三道门锁已全部解除';
  }

  private computeSafeDropPosition(
    player: PlayerSnapshot,
    world: WorldInstance,
    cameraDir: Vec3Like,
  ): Vec3Like {
    const groundY = player.position.y + 0.02;
    const horizLen = Math.hypot(cameraDir.x, cameraDir.z);
    const fx = horizLen > 1e-4 ? cameraDir.x / horizLen : -Math.sin(player.yaw);
    const fz = horizLen > 1e-4 ? cameraDir.z / horizLen : -Math.cos(player.yaw);

    // Probe a short distance ahead; step back if blocked by a solid collider.
    const probeDistances = [0.68, 0.44, 0.24, 0];
    for (const d of probeDistances) {
      const candidate: Vec3Like = {
        x: player.position.x + fx * d,
        y: groundY,
        z: player.position.z + fz * d,
      };
      const probeBoxPoint: Vec3Like = {
        x: candidate.x,
        y: groundY + 0.25,
        z: candidate.z,
      };

      const obstructed = world.colliders.some(
        (c) => c.enabled && pointInsideAABB(probeBoxPoint, c, 0.12),
      );
      if (!obstructed) {
        return candidate;
      }
    }

    return {
      x: player.position.x,
      y: groundY,
      z: player.position.z,
    };
  }

  private applyTargetHighlight(
    target: InteractTarget,
    world: WorldInstance,
    inventory: InventorySystem,
  ): void {
    if (target.kind === 'item') {
      this.clearHighlight();
      inventory.setHighlightedItem(target.id);
      return;
    }

    inventory.setHighlightedItem(null);

    if (this.highlightedObject === target.object3D) {
      return;
    }

    this.clearHighlight();

    // Never touch dynamic status indicator materials on breaker/exit rigs.
    const excludedMaterials = new Set<THREE.Material>([
      world.breakerRig.statusLightMat,
      world.exitRig.shutterLightMat,
      world.exitRig.lockLightMat,
    ]);

    const swaps: HighlightSwap[] = [];

    target.object3D.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const original = node.material;

      if (Array.isArray(original)) {
        const clonedArray: THREE.Material[] = [];
        const createdClones: THREE.Material[] = [];
        let changed = false;

        for (const mat of original) {
          if (mat instanceof THREE.MeshStandardMaterial && !excludedMaterials.has(mat)) {
            const clone = mat.clone();
            clone.emissive.lerp(HIGHLIGHT_EMISSIVE, 0.55);
            clone.emissiveIntensity = Math.max(mat.emissiveIntensity + 0.26, 0.34);
            clonedArray.push(clone);
            createdClones.push(clone);
            changed = true;
          } else {
            clonedArray.push(mat);
          }
        }

        if (changed) {
          node.material = clonedArray;
          swaps.push({
            mesh: node,
            originalMaterial: original,
            clonedMaterials: createdClones,
          });
        }
      } else if (
        original instanceof THREE.MeshStandardMaterial &&
        !excludedMaterials.has(original)
      ) {
        const clone = original.clone();
        clone.emissive.lerp(HIGHLIGHT_EMISSIVE, 0.55);
        clone.emissiveIntensity = Math.max(original.emissiveIntensity + 0.26, 0.34);
        node.material = clone;
        swaps.push({
          mesh: node,
          originalMaterial: original,
          clonedMaterials: [clone],
        });
      }
    });

    this.highlightedObject = target.object3D;
    this.highlightSwaps = swaps;
  }
}
