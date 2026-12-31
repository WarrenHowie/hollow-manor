import * as THREE from 'three';
import {
  FLOOR_ELEVATIONS,
  isWeaponItem,
  ITEM_METADATA,
  NOISE_RADII,
  PLAYER_CONFIG,
  WEAPON_CONFIG,
} from '../core/constants.ts';
import { clamp, dist3D, lerp } from '../core/math.ts';
import type {
  ColliderBox,
  CourtyardEscapeState,
  DoorObject,
  EscapeEnding,
  ExitLocksState,
  FloorNumber,
  HideSpot,
  HorrorAudioEngine,
  InteractTarget,
  PlayerSnapshot,
  SewerEscapeState,
  SoundEvent,
  Vec3Like,
  WorldInstance,
  WorldItemInstance,
} from '../core/types.ts';
import { MANOR_LAYOUT } from '../world/layoutData.ts';
import type { InventorySystem } from './InventorySystem.ts';
import { generateValidatedPlacements, type ItemPlacement } from './spawnValidator.ts';

export interface PuzzleStateSnapshot {
  locks: ExitLocksState;
  sewerState: SewerEscapeState;
  courtyardState: CourtyardEscapeState;
  coopBoltRequired: boolean;
  fuseInstalled: boolean;
  wheelInstalled: boolean;
  crateOpened: boolean;
  wellRaised: boolean;
  safeOpened: boolean;
  plankBridgePlaced: boolean;
  displayCaseBroken: boolean;
  exitOpened: boolean;
  sewerOpened: boolean;
  courtyardOpened: boolean;
  breakerDelayRemaining: number;
}

export interface PuzzleInteractCallbacks {
  emitSound: (event: SoundEvent) => void;
  audio?: HorrorAudioEngine | null;
  onToggleWardrobe?: (spot: HideSpot) => boolean | void;
  onUseChute?: (entryPos: Vec3Like, landingPos: Vec3Like) => boolean | void;
  onEnterCrawl?: () => void;
  onToast?: (message: string, tone?: 'info' | 'warning' | 'success') => void;
  onEscaped?: (ending: EscapeEnding) => void;
}

export interface InteractResult {
  handled: boolean;
  toast?: string;
  tone?: 'info' | 'warning' | 'success';
  soundEvent?: SoundEvent;
  escaped?: boolean;
  escapeEnding?: EscapeEnding;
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
    } else if (targetKind === 'sewer_exit' && collider.tag === 'exit') {
      continue;
    } else if (targetKind === 'sewer_gate' && collider.tag === 'sewer_gate') {
      continue;
    } else if ((targetKind === 'bookcase' || targetKind === 'secret_door') && collider.tag === 'secret_door') {
      continue;
    } else if (targetKind === 'boarded' && collider.tag === 'boarded') {
      continue;
    } else if (targetKind === 'safe' && collider.tag === 'safe') {
      continue;
    } else if (targetKind === 'display_case' && collider.tag === 'display_case') {
      continue;
    } else if (targetKind === 'courtyard_exit' && collider.tag === 'courtyard_exit') {
      continue;
    } else if (targetKind === 'plank_bridge' && collider.tag === 'chasm_gate') {
      continue;
    } else if (targetKind === 'chute' && collider.tag === 'railing' && pointDistanceToAABB(targetPoint, collider) <= 1.2) {
      continue;
    } else if (targetKind === 'well' && collider.tag === 'furniture' && pointDistanceToAABB(targetPoint, collider) <= 1.2) {
      continue;
    } else if (targetKind === 'item') {
      if (collider.tag === 'crate' || collider.tag === 'safe' || collider.tag === 'display_case') {
        continue;
      }
      if (collider.tag === 'furniture' && pointDistanceToAABB(targetPoint, collider) <= 0.65) {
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
    coopBoltReleased: true,
  };
  private sewerState: SewerEscapeState = {
    steamCleared: false,
    gateUnlocked: false,
    grateBroken: false,
  };
  private courtyardState: CourtyardEscapeState = {
    barBroken: false,
    winchRaised: false,
    gateUnlocked: false,
  };
  private coopBoltRequired = false;
  private fuseInstalled = false;
  private wheelInstalled = false;
  private crateOpened = false;
  private wellRaised = false;
  private safeOpened = false;
  private plankBridgePlaced = false;
  private displayCaseBroken = false;
  private exitOpened = false;
  private sewerOpened = false;
  private courtyardOpened = false;
  private breakerDelayRemaining = 0;
  private pendingBreakerCallbacks: PuzzleInteractCallbacks | null = null;
  private currentPlacements: ItemPlacement[] = [];

  private highlightedObject: THREE.Object3D | null = null;
  private highlightSwaps: HighlightSwap[] = [];

  setCoopBoltRequired(required: boolean): void {
    this.coopBoltRequired = required;
    this.locks.coopBoltReleased = !required || this.sewerState.steamCleared;
  }

  isCoopBoltRequired(): boolean {
    return this.coopBoltRequired;
  }

  getLocks(): ExitLocksState {
    return {
      shutterOpen: this.locks.shutterOpen,
      chainCut: this.locks.chainCut,
      mainUnlocked: this.locks.mainUnlocked,
      coopBoltReleased: this.locks.coopBoltReleased,
    };
  }

  getSewerState(): SewerEscapeState {
    return {
      steamCleared: this.sewerState.steamCleared,
      gateUnlocked: this.sewerState.gateUnlocked,
      grateBroken: this.sewerState.grateBroken,
    };
  }

  getCourtyardState(): CourtyardEscapeState {
    return {
      barBroken: this.courtyardState.barBroken,
      winchRaised: this.courtyardState.winchRaised,
      gateUnlocked: this.courtyardState.gateUnlocked,
    };
  }

  isFuseInstalled(): boolean {
    return this.fuseInstalled;
  }

  isWheelInstalled(): boolean {
    return this.wheelInstalled;
  }

  isCrateOpened(): boolean {
    return this.crateOpened;
  }

  isWellRaised(): boolean {
    return this.wellRaised;
  }

  isSafeOpened(): boolean {
    return this.safeOpened;
  }

  isPlankBridgePlaced(): boolean {
    return this.plankBridgePlaced;
  }

  isDisplayCaseBroken(): boolean {
    return this.displayCaseBroken;
  }

  isExitOpened(): boolean {
    return this.exitOpened;
  }

  isSewerOpened(): boolean {
    return this.sewerOpened;
  }

  isCourtyardOpened(): boolean {
    return this.courtyardOpened;
  }

  getBreakerDelayRemaining(): number {
    return this.breakerDelayRemaining;
  }

  getState(): PuzzleStateSnapshot {
    return {
      locks: this.getLocks(),
      sewerState: this.getSewerState(),
      courtyardState: this.getCourtyardState(),
      coopBoltRequired: this.coopBoltRequired,
      fuseInstalled: this.fuseInstalled,
      wheelInstalled: this.wheelInstalled,
      crateOpened: this.crateOpened,
      wellRaised: this.wellRaised,
      safeOpened: this.safeOpened,
      plankBridgePlaced: this.plankBridgePlaced,
      displayCaseBroken: this.displayCaseBroken,
      exitOpened: this.exitOpened,
      sewerOpened: this.sewerOpened,
      courtyardOpened: this.courtyardOpened,
      breakerDelayRemaining: this.breakerDelayRemaining,
    };
  }

  /**
   * Advances the 1.8s 3F Breaker alarm lead-in delay so pulling the 3F switch gives
   * Survivors time to dive into the NE Chute or hop into the 3F Electrical Locker
   * before the loud 20m acoustic broadcast rings out.
   */
  update(dt: number, world: WorldInstance): boolean {
    if (this.breakerDelayRemaining <= 0) return false;
    this.breakerDelayRemaining = Math.max(0, this.breakerDelayRemaining - Math.max(0, dt));
    if (this.breakerDelayRemaining > 0) return false;

    this.locks.shutterOpen = true;
    world.setBreakerState(true, true);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
    const cb = this.pendingBreakerCallbacks;
    this.pendingBreakerCallbacks = null;
    if (cb) {
      cb.audio?.playBreakerSwitch(true);
      cb.emitSound({
        type: 'breaker_switch',
        position: { ...world.breakerRig.position },
        floor: 3,
        radius: NOISE_RADII.breakerSwitch,
        timestamp: nowTimestamp(),
      });
      cb.onToast?.('1F 防盗铁闸轰鸣升起！警报已响彻全宅，立刻撤离！', 'success');
    }
    return true;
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
    for (const item of inventory.getWorldItems()) {
      if (!inventory.isItemPickable(item, world.drawers)) continue;
      if (Math.abs(item.position.y - eye.y) > 2.25) continue;

      const meta = ITEM_METADATA[item.itemId];
      const canCarry = inventory.hasEmptySlotFor(item.itemId);
      const fullHint = isWeaponItem(item.itemId)
        ? '武器槽已有武器（切至槽4按 G 丢弃）'
        : '解谜道具槽已满（按 G 丢弃当前物品）';
      const p = item.position;
      consider(
        'item',
        item.uid,
        `[E] 拾取 ${meta.name}`,
        canCarry ? meta.shortDesc : fullHint,
        canCarry,
        item.mesh,
        {
          minX: p.x - 0.2,
          maxX: p.x + 0.2,
          minY: p.y - 0.04,
          maxY: p.y + 0.26,
          minZ: p.z - 0.2,
          maxZ: p.z + 0.2,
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
      } else if (this.breakerDelayRemaining > 0) {
        label = `配电箱正在通电 (${this.breakerDelayRemaining.toFixed(1)}s)...`;
        sublabel = '趁 1.8 秒预警速冲东北滑道或躲入配电铁柜！';
        canAct = false;
      } else if (!this.locks.shutterOpen) {
        label = '[E] 拉下配电闸（1.8秒后通电升闸）';
        sublabel = '拉闸后有 1.8 秒撤离预警，随后警报响彻全宅！';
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
      const allUnlocked = this.isMainExitUnlocked();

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

    // 9. All 3 Secret Doors (2F Rotating Bookcase, 1F Dining Fireplace, 2F Double-Backed Wardrobe Cavity)
    for (const sd of world.secretDoors) {
      if (Math.abs(FLOOR_ELEVATIONS[sd.floor] - player.position.y) > 2.2) continue;
      const p = sd.position;
      const isBookcase = sd.id === 'secret_bookcase_2f';
      const isFireplace = sd.id === 'secret_fireplace_1f';
      const label = sd.isOpen
        ? `[E] 合上${sd.name}`
        : isBookcase
          ? '[E] 扳动机关书开启暗室'
          : isFireplace
            ? '[E] 拉动壁炉铁钩开启暗道'
            : '[E] 推开衣柜背板进入夹墙秘道';
      const sub = sd.isOpen
        ? `${sd.name}已敞开`
        : isBookcase
          ? '似乎有一本倾斜的铜色古书可以扳动…'
          : isFireplace
            ? '直通西冷库与 B1 旧地牢地下暗阶！'
            : '贯穿 2F 东西两翼 20 米长的隐蔽夹墙暗廊！';
      consider(
        isBookcase ? 'bookcase' : 'secret_door',
        sd.id,
        label,
        sub,
        true,
        sd.pivot,
        {
          minX: p.x - 0.65,
          maxX: p.x + 0.65,
          minY: FLOOR_ELEVATIONS[sd.floor] + 0.2,
          maxY: FLOOR_ELEVATIONS[sd.floor] + 2.3,
          minZ: p.z - 0.85,
          maxZ: p.z + 0.85,
        },
      );
    }

    // 10. Boarded Shortcuts (breakable with Hammer, Crowbar, or Shotgun)
    for (const b of world.boardedShortcuts) {
      if (b.broken) continue;
      const bFloorY = FLOOR_ELEVATIONS[b.floor];
      if (Math.abs(bFloorY - player.position.y) > 2.2) continue;
      const hasHammer = inventory.hasItem('hammer');
      const hasCrowbar = inventory.hasItem('crowbar');
      const canBreak = hasHammer || hasCrowbar;
      const p = b.position;
      consider(
        'boarded',
        b.id,
        canBreak ? `[E] 破开 ${b.name}` : '[E] 钉死的木板封路',
        canBreak
          ? `使用【${hasHammer ? '重铁锤' : '撬棍'}】打通永久捷径（会惊动附近追猎者）`
          : '需要【重铁锤】/【撬棍】破开，或用【双管猎枪】一枪轰碎',
        canBreak,
        b.group,
        {
          minX: p.x - 1.05,
          maxX: p.x + 1.05,
          minY: bFloorY + 0.15,
          maxY: bFloorY + 2.25,
          minZ: p.z - 0.9,
          maxZ: p.z + 0.9,
        },
      );
    }

    // 11. Dual Vertical Escape Chutes (3F -> 1F NE Chute & 2F -> B1 SW Laundry Chute)
    for (const chute of world.chuteRigs) {
      if (Math.abs(FLOOR_ELEVATIONS[chute.fromFloor] - player.position.y) > 2.2) continue;
      const p = chute.entryPos;
      const destLabel = chute.toFloor === 0 ? 'B1 洗衣与酒窖' : '1F 东礼拜堂';
      consider(
        'chute',
        chute.id,
        `[E] 钻入${chute.name}（直降 ${chute.toFloor === 0 ? 'B1' : `${chute.toFloor}F`}）`,
        `单向速撤至 ${destLabel}软垫（落地发出中等闷响）`,
        true,
        chute.group,
        {
          minX: p.x - 0.72,
          maxX: p.x + 0.72,
          minY: p.y + 0.1,
          maxY: p.y + 1.55,
          minZ: p.z - 0.72,
          maxZ: p.z + 0.72,
        },
      );
    }

    // 12. B1 Boiler High-Pressure Steam Valve
    const valve = world.steamValveRig;
    if (Math.abs(FLOOR_ELEVATIONS[0] - player.position.y) <= 2.2) {
      const p = valve.position;
      const hasWheel = inventory.hasItem('valve_wheel');
      let vLabel: string;
      let vSub: string;
      let vAct: boolean;
      if (!this.wheelInstalled && hasWheel) {
        vLabel = '[E] 装上阀门手轮并关闭蒸汽';
        vSub = this.coopBoltRequired
          ? '消除 B1 暗渠蒸汽屏障，同时释放 1F 大门地下总栓'
          : '熄灭 B1 排水暗渠中的滚烫高压蒸汽屏障';
        vAct = true;
      } else if (!this.wheelInstalled) {
        vLabel = '[E] B1 高压蒸汽总阀（缺手轮）';
        vSub = '需在宅内或后院找到【阀门手轮】才能关闭';
        vAct = false;
      } else if (!this.sewerState.steamCleared) {
        vLabel = '[E] 旋紧关闭高压蒸汽总阀';
        vSub = '泄压声响会惊动附近追猎者';
        vAct = true;
      } else {
        vLabel = '[蒸汽已关闭] B1 暗渠通道已安全';
        vSub = this.coopBoltRequired ? '1F 地下总栓亦已同步释放' : '可前往 B1 中南暗渠探索结局 B';
        vAct = false;
      }
      consider('steam_valve', valve.id, vLabel, vSub, vAct, valve.group, {
        minX: p.x - 0.65,
        maxX: p.x + 0.65,
        minY: p.y - 0.55,
        maxY: p.y + 0.65,
        minZ: p.z - 0.65,
        maxZ: p.z + 0.65,
      });
    }

    // 13. B1 Sewer Iron Gate (requires cellar_key)
    const gate = world.sewerGateRig;
    if (!this.sewerState.gateUnlocked && Math.abs(FLOOR_ELEVATIONS[0] - player.position.y) <= 2.2) {
      const p = gate.position;
      const hasKey = inventory.hasItem('cellar_key');
      consider(
        'sewer_gate',
        gate.id,
        hasKey ? '[E] 用地牢钥匙打开暗渠铁栅栏' : '[E] 锁死的暗渠铁栅栏门',
        hasKey ? '通往 B1 地下暗渠逃生出口！' : '需要【地牢钥匙】才能打开',
        hasKey,
        gate.group,
        {
          minX: p.x - 1.15,
          maxX: p.x + 1.15,
          minY: p.y + 0.2,
          maxY: p.y + 2.35,
          minZ: p.z - 0.42,
          maxZ: p.z + 0.42,
        },
      );
    }

    // 14. B1 Sewer Escape Grate (Escape Ending B!)
    const sexit = world.sewerExitRig;
    if (!this.sewerOpened && Math.abs(FLOOR_ELEVATIONS[0] - player.position.y) <= 2.2) {
      const p = sexit.position;
      const hasTool = inventory.hasItem('bolt_cutters') || inventory.hasItem('crowbar');
      let sLabel: string;
      let sSub: string;
      let sAct: boolean;
      if (!this.sewerState.grateBroken && hasTool) {
        sLabel = '[E] 破开 B1 排水铁网（撬棍/断线钳）';
        sSub = '结局 B：破网即可钻出地下暗渠逃生！';
        sAct = true;
      } else if (!this.sewerState.grateBroken) {
        sLabel = '【B1 排水逃生铁网已封死】';
        sSub = '需要【断线钳】或【撬棍】破开铁网';
        sAct = false;
      } else {
        sLabel = '[E] 钻出地下暗渠逃生！';
        sSub = '冷雾自由就在眼前，立刻离开空谷凶宅！';
        sAct = true;
      }
      consider('sewer_exit', sexit.id, sLabel, sSub, sAct, sexit.group, {
        minX: p.x - 0.95,
        maxX: p.x + 0.95,
        minY: p.y + 0.2,
        maxY: p.y + 2.25,
        minZ: p.z - 0.4,
        maxZ: p.z + 0.4,
      });
    }

    // 15. Stage 4 — Backyard Stone Well (requires winch_handle, reusable!)
    const well = world.wellRig;
    if (!this.wellRaised && Math.abs(FLOOR_ELEVATIONS[1] - player.position.y) <= 2.2) {
      const p = well.position;
      const hasHandle = inventory.hasItem('winch_handle');
      consider(
        'well',
        well.id,
        hasHandle ? '[E] 用手摇曲柄摇起古井水桶' : '[E] 后院石砌古井（水桶沉底）',
        hasHandle
          ? '摇起水桶取出隐藏关键道具（曲柄可继续用于后院大铁门绞盘）'
          : '需要【手摇曲柄】才能把井底水桶摇上来',
        hasHandle,
        well.group,
        {
          minX: p.x - 1.05,
          maxX: p.x + 1.05,
          minY: p.y + 0.2,
          maxY: p.y + 2.1,
          minZ: p.z - 1.05,
          maxZ: p.z + 1.05,
        },
      );
    }

    // 16. Stage 4 — B1 Heavy Cast-Iron Safe (requires safe_key)
    const safe = world.safeRig;
    if (!this.safeOpened && Math.abs(FLOOR_ELEVATIONS[0] - player.position.y) <= 2.2) {
      const p = safe.position;
      const hasSafeKey = inventory.hasItem('safe_key');
      consider(
        'safe',
        safe.id,
        hasSafeKey ? '[E] 用保险箱钥匙开启铸铁保险箱' : '[E] 重型铸铁保险箱（已上锁）',
        hasSafeKey ? '打开厚重铁门获取内部藏匿的关键道具！' : '需要【保险箱钥匙】才能打开',
        hasSafeKey,
        safe.group,
        {
          minX: p.x - 0.65,
          maxX: p.x + 0.65,
          minY: p.y + 0.1,
          maxY: p.y + 1.3,
          minZ: p.z - 0.65,
          maxZ: p.z + 0.65,
        },
      );
    }

    // 17. Stage 4 — 3F Collapsed Chasm Plank Bridge (requires wooden_plank)
    const bridge = world.plankBridgeRig;
    if (!this.plankBridgePlaced && Math.abs(FLOOR_ELEVATIONS[3] - player.position.y) <= 2.2) {
      const hasPlank = inventory.hasItem('wooden_plank');
      consider(
        'plank_bridge',
        bridge.id,
        hasPlank ? '[E] 铺设搭桥木板跨越断层深坑' : '[E] 3F 塌陷断层深坑（无法直接跨越）',
        hasPlank ? '铺通后可安全步行进入正南【3F 阁楼秘库】！' : '需要在大宅或后院找到【搭桥木板】铺设',
        hasPlank,
        bridge.group,
        {
          minX: -0.9,
          maxX: 2.1,
          minY: 7.8,
          maxY: 9.6,
          minZ: 4.3,
          maxZ: 5.5,
        },
      );
    }

    // 18. Stage 4 — 2F Trophy Glass Display Case (smash with hammer / crowbar / shotgun)
    const dcase = world.displayCaseRig;
    if (!this.displayCaseBroken && Math.abs(FLOOR_ELEVATIONS[2] - player.position.y) <= 2.2) {
      const p = dcase.position;
      const hasTool = inventory.hasItem('hammer') || inventory.hasItem('crowbar');
      consider(
        'display_case',
        dcase.id,
        hasTool ? '[E] 砸碎玻璃展柜取出展品' : '[E] 密封防盗玻璃展柜',
        hasTool
          ? '砸碎玻璃会发出清脆巨响，做好甩怪准备！'
          : '需要【重铁锤】/【撬棍】砸碎，或用【双管猎枪】击碎',
        hasTool,
        dcase.group,
        {
          minX: p.x - 0.62,
          maxX: p.x + 0.62,
          minY: p.y + 0.9,
          maxY: p.y + 2.0,
          minZ: p.z - 0.62,
          maxZ: p.z + 0.62,
        },
      );
    }

    // 19. Stage 4 — Ending C: North Backyard Iron Escape Gate!
    const cyExit = world.courtyardExitRig;
    if (!this.courtyardOpened && Math.abs(FLOOR_ELEVATIONS[1] - player.position.y) <= 2.2) {
      const p = cyExit.position;
      const hasHammer = inventory.hasItem('hammer');
      const hasWinch = inventory.hasItem('winch_handle');
      const hasCyKey = inventory.hasItem('courtyard_key');
      const ready = this.isCourtyardExitUnlocked();

      let cyLabel: string;
      let cySub: string;
      let cyAct: boolean;
      if (!this.courtyardState.barBroken && hasHammer) {
        cyLabel = '[E] 用重铁锤砸断后院大铁门横梁';
        cySub = '结局 C（1/3）：破除铁门腐朽横木门闩（声响极大）';
        cyAct = true;
      } else if (!this.courtyardState.winchRaised && hasWinch) {
        cyLabel = '[E] 用手摇曲柄摇升铁门配重绞盘';
        cySub = '结局 C（2/3）：解除老旧铁门配重机构';
        cyAct = true;
      } else if (!this.courtyardState.gateUnlocked && hasCyKey) {
        cyLabel = '[E] 用后院铁门钥匙打开主锁';
        cySub = '结局 C（3/3）：打开北侧后院铁门主锁芯！';
        cyAct = true;
      } else if (ready) {
        cyLabel = '[E] 推开后院逃生大铁门！';
        cySub = '结局 C：冲入冷雾荒野，逃离空谷凶宅！';
        cyAct = true;
      } else {
        cyLabel = '【后院逃生大铁门已封锁】';
        cySub = this.buildRemainingCourtyardSublabel();
        cyAct = false;
      }
      consider('courtyard_exit', cyExit.id, cyLabel, cySub, cyAct, cyExit.group, {
        minX: p.x - 1.55,
        maxX: p.x + 1.55,
        minY: p.y + 0.2,
        maxY: p.y + 2.8,
        minZ: p.z - 0.55,
        maxZ: p.z + 0.65,
      });
    }

    // 20. Auto-generated Crouch-Only Crawl Tunnel Prompts for ALL 8 Tunnels
    if (!player.isCrouching && candidates.length === 0) {
      for (const ct of MANOR_LAYOUT.crawlTunnels) {
        if (Math.abs(ct.floor - player.floor) > 0) continue;
        consider(
          'crawl_tunnel',
          ct.id,
          '[E] 蹲下钻入爬行暗道（也可按 C 蹲伏）',
          `${ct.name} · ${ct.destinationHint}（追猎者无法进入）`,
          true,
          world.root,
          {
            minX: ct.testPos.x - 0.72,
            maxX: ct.testPos.x + 0.72,
            minY: ct.testPos.y + 0.08,
            maxY: ct.testPos.y + 1.38,
            minZ: ct.testPos.z - 0.72,
            maxZ: ct.testPos.z + 0.72,
          },
        );
      }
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
          const message = '封死的木箱需要【撬棍】才能撬开（搜寻 1F 厨房/储藏室/礼拜堂）';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }

        // Crowbar stays reusable across boards, crate, and sewer grate!
        this.crateOpened = true;
        world.setCrateOpened(true);
        inventory.revealCrateItems();
        this.clearHighlight(inventory);
        callbacks.audio?.playPryCrate();
        const soundEvent = emit('pry_crate', world.crateRig.position, 2, NOISE_RADII.pryCrate);
        const message = '撬开了木箱！里面藏着【大门钥匙】！（撬棍仍可继续撬木板/铁网）';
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
          const message = '已装入【保险丝】！再次按 E 拉下配电闸（1.8 秒预警延迟）';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (!this.locks.shutterOpen && this.breakerDelayRemaining <= 0) {
          this.breakerDelayRemaining = WEAPON_CONFIG.breakerDelaySec;
          this.pendingBreakerCallbacks = callbacks;
          world.setBreakerState(true, true);
          callbacks.audio?.playBreakerCharge?.();
          const message = '继电器充能中（1.8s）！快冲向东北滑道或躲入配电铁柜！';
          toast(message, 'warning');
          return { handled: true, toast: message, tone: 'warning' };
        }

        const message =
          this.breakerDelayRemaining > 0
            ? '配电箱正在充能通电，快撤离！'
            : '配电箱已通电，1F 防盗铁闸已升起';
        toast(message, 'info');
        return { handled: false, toast: message, tone: 'info' };
      }

      case 'exit': {
        if (this.exitOpened) {
          return { handled: false };
        }

        if (!this.locks.chainCut && inventory.hasItem('bolt_cutters')) {
          this.locks.chainCut = true;
          world.setExitLockVisuals(this.getLocks(), this.exitOpened);
          callbacks.audio?.playCutChain();
          const soundEvent = emit('cut_chain', world.exitRig.position, 1, NOISE_RADII.cutChain);
          const allReady = this.isMainExitUnlocked();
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
          const allReady = this.isMainExitUnlocked();
          const message = allReady
            ? '解开了主大门锁芯！所有门锁已解除，再次按 E 推开大门逃生！'
            : '用大门钥匙解开了主大门锁芯！';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (this.isMainExitUnlocked()) {
          this.exitOpened = true;
          world.setExitLockVisuals(this.getLocks(), true);
          this.clearHighlight(inventory);
          callbacks.audio?.playDoorCreak(0.5);
          callbacks.audio?.playEscapeChime();
          const soundEvent = emit('door_creak', world.exitRig.position, 1, NOISE_RADII.doorCreak);
          const message = '正门敞开！你成功从 1F 主大门逃出了空谷凶宅！';
          toast(message, 'success');
          callbacks.onEscaped?.('main_exit');
          return {
            handled: true,
            toast: message,
            tone: 'success',
            soundEvent,
            escaped: true,
            escapeEnding: 'main_exit',
          };
        }

        const message = `大门仍被锁死 — ${this.buildRemainingLocksSublabel()}`;
        toast(message, 'warning');
        return { handled: false, toast: message, tone: 'warning' };
      }

      case 'bookcase':
      case 'secret_door': {
        const sd = world.secretDoors.find((d) => d.id === target.id) ?? world.secretBookcase;
        const nextOpen = !sd.isOpen;
        world.setSecretDoorOpen(sd.id, nextOpen);
        callbacks.audio?.playBookcaseSlide?.();
        const soundEvent = emit('secret_door', sd.position, sd.floor, NOISE_RADII.secretDoor);
        const message = nextOpen ? `机关轰鸣！${sd.name}已开启！` : `合上了${sd.name}`;
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'boarded': {
        const rig = world.boardedShortcuts.find((b) => b.id === target.id);
        if (!rig || rig.broken) return { handled: false };
        const hasHammer = inventory.hasItem('hammer');
        const hasCrowbar = inventory.hasItem('crowbar');
        if (!hasHammer && !hasCrowbar) {
          const message = '木板封得很死，需要【重铁锤】/【撬棍】破开或用【双管猎枪】轰碎';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        world.setBoardedBroken(rig.id, true);
        this.clearHighlight(inventory);
        callbacks.audio?.playBoardBreak?.();
        const soundEvent = emit('break_board', rig.position, rig.floor, NOISE_RADII.breakBoard);
        const message = `用${hasHammer ? '重铁锤砸碎' : '撬棍撬开'}了${rig.name}！永久捷径已打通！`;
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'chute': {
        const rig = world.chuteRigs.find((c) => c.id === target.id) ?? world.chuteRig;
        const used = callbacks.onUseChute?.(rig.entryPos, rig.landingPos);
        if (used === false) return { handled: false };
        world.triggerChuteHatch(rig.id);
        callbacks.audio?.playChuteSlide?.();
        const soundEvent = emit(
          'chute_drop',
          rig.landingPos,
          rig.toFloor,
          NOISE_RADII.chuteDrop,
        );
        const destName = rig.toFloor === 0 ? 'B1 洗衣与酒窖' : '1F 东礼拜堂';
        const message = `顺着${rig.name}直降 ${destName}！（发出中等落地声）`;
        toast(message, 'info');
        return { handled: true, toast: message, tone: 'info', soundEvent };
      }

      case 'steam_valve': {
        if (this.sewerState.steamCleared) {
          toast('高压蒸汽总阀已关闭，B1 暗渠已安全通行', 'info');
          return { handled: false };
        }
        if (!this.wheelInstalled) {
          if (!inventory.hasItem('valve_wheel')) {
            const message = '缺少【阀门手轮】，请搜寻宅内台架或 B1 储煤厅';
            toast(message, 'warning');
            return { handled: false, toast: message, tone: 'warning' };
          }
          inventory.consumeItem('valve_wheel');
          this.wheelInstalled = true;
        }
        this.sewerState.steamCleared = true;
        this.locks.coopBoltReleased = true;
        world.setSteamValveState(true, true);
        world.setExitLockVisuals(this.getLocks(), this.exitOpened);
        callbacks.audio?.playSteamValveShut?.();
        const soundEvent = emit(
          'steam_valve',
          world.steamValveRig.position,
          0,
          NOISE_RADII.steamValve,
        );
        const message = this.coopBoltRequired
          ? '高压蒸汽已切断！B1 暗渠畅通，且 1F 大门地下机械总栓已同步释放！'
          : '高压蒸汽已切断！B1 排水暗渠滚烫蒸汽消散！';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'sewer_gate': {
        if (this.sewerState.gateUnlocked) return { handled: false };
        if (!inventory.hasItem('cellar_key')) {
          const message = '暗渠铁栅栏锁死了，需要找到【地牢钥匙】';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        inventory.consumeItem('cellar_key');
        this.sewerState.gateUnlocked = true;
        world.setSewerGateUnlocked(true);
        this.clearHighlight(inventory);
        callbacks.audio?.playUnlockDoor();
        const soundEvent = emit(
          'sewer_gate',
          world.sewerGateRig.position,
          0,
          NOISE_RADII.sewerGate,
        );
        const message = '用地牢钥匙打开了暗渠铁栅栏！前方就是 B1 排水出口！';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'sewer_exit': {
        if (this.sewerOpened) return { handled: false };
        if (!this.sewerState.grateBroken) {
          const hasCutters = inventory.hasItem('bolt_cutters');
          const hasCrowbar = inventory.hasItem('crowbar');
          if (!hasCutters && !hasCrowbar) {
            const message = 'B1 排水出口铁网锈死，需要【断线钳】或【撬棍】破开';
            toast(message, 'warning');
            return { handled: false, toast: message, tone: 'warning' };
          }
          this.sewerState.grateBroken = true;
          world.setSewerExitState(true, false);
          if (hasCutters) callbacks.audio?.playCutChain();
          else callbacks.audio?.playPryCrate();
          const soundEvent = emit(
            'cut_chain',
            world.sewerExitRig.position,
            0,
            NOISE_RADII.cutChain,
          );
          const message = '破开了排水井铁网！再次按 E 立刻钻出地下暗渠逃生！';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        this.sewerOpened = true;
        world.setSewerExitState(true, true);
        this.clearHighlight(inventory);
        callbacks.audio?.playEscapeChime();
        const message = '【第二结局】你顺着冰冷的地下暗渠逃出生天！';
        toast(message, 'success');
        callbacks.onEscaped?.('sewer_exit');
        return {
          handled: true,
          toast: message,
          tone: 'success',
          escaped: true,
          escapeEnding: 'sewer_exit',
        };
      }

      case 'well': {
        if (this.wellRaised) return { handled: false };
        if (!inventory.hasItem('winch_handle')) {
          const message = '古井水桶沉在井底，需要【手摇曲柄】才能摇上来';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        // Keep winch_handle reusable so player can also crank the Backyard Iron Escape Gate!
        this.wellRaised = true;
        world.setWellRaised(true);
        inventory.revealWellItems();
        this.clearHighlight(inventory);
        callbacks.audio?.playWellWinch?.();
        const soundEvent = emit('well_winch', world.wellRig.position, 1, NOISE_RADII.wellWinch);
        const message = '辘轳作响！水桶已从古井底摇起，里面藏着关键道具！（手摇曲柄仍保留）';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'safe': {
        if (this.safeOpened) return { handled: false };
        if (!inventory.hasItem('safe_key')) {
          const message = '重型铸铁保险箱紧锁着，需要找到【保险箱钥匙】';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        inventory.consumeItem('safe_key');
        this.safeOpened = true;
        world.setSafeOpened(true);
        inventory.revealSafeItems();
        this.clearHighlight(inventory);
        callbacks.audio?.playSafeOpen?.();
        const soundEvent = emit('safe_open', world.safeRig.position, 0, NOISE_RADII.safeOpen);
        const message = '厚重铁门弹开！B1 保险箱内藏着关键道具！';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'plank_bridge': {
        if (this.plankBridgePlaced) return { handled: false };
        if (!inventory.hasItem('wooden_plank')) {
          const message = '深坑太宽无法跨过，需要先找到【搭桥木板】';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        inventory.consumeItem('wooden_plank');
        this.plankBridgePlaced = true;
        world.setPlankBridgePlaced(true);
        this.clearHighlight(inventory);
        callbacks.audio?.playPlankPlace?.();
        const soundEvent = emit('plank_place', world.plankBridgeRig.position, 3, NOISE_RADII.plankPlace);
        const message = '搭桥木板稳稳横跨断层！现在可以直接走入【3F 阁楼秘库】！';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'display_case': {
        if (this.displayCaseBroken) return { handled: false };
        const hasHammer = inventory.hasItem('hammer');
        const hasCrowbar = inventory.hasItem('crowbar');
        if (!hasHammer && !hasCrowbar) {
          const message = '玻璃展柜很结实，需要【重铁锤】/【撬棍】砸碎，或用【双管猎枪】轰碎';
          toast(message, 'warning');
          return { handled: false, toast: message, tone: 'warning' };
        }
        this.displayCaseBroken = true;
        world.setDisplayCaseBroken(true);
        inventory.revealDisplayCaseItems();
        this.clearHighlight(inventory);
        callbacks.audio?.playGlassCrunch?.();
        const soundEvent = emit('glass_crunch', world.displayCaseRig.position, 2, NOISE_RADII.glassCrunch);
        const message = '哗啦一声砸碎了玻璃展柜！快拿走里面的道具撤离！';
        toast(message, 'success');
        return { handled: true, toast: message, tone: 'success', soundEvent };
      }

      case 'courtyard_exit': {
        if (this.courtyardOpened) return { handled: false };

        if (!this.courtyardState.barBroken && inventory.hasItem('hammer')) {
          this.courtyardState.barBroken = true;
          world.setCourtyardExitState(this.getCourtyardState(), false);
          callbacks.audio?.playBoardBreak?.();
          const soundEvent = emit('break_board', world.courtyardExitRig.position, 1, NOISE_RADII.breakBoard);
          const ready = this.isCourtyardExitUnlocked();
          const message = ready
            ? '砸断了铁门横梁！后院大铁门所有障碍已解除，再次按 E 推门逃生！'
            : '用重铁锤砸断了后院大铁门的腐朽横梁！（巨响惊动全宅）';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (!this.courtyardState.winchRaised && inventory.hasItem('winch_handle')) {
          this.courtyardState.winchRaised = true;
          world.setCourtyardExitState(this.getCourtyardState(), false);
          callbacks.audio?.playWellWinch?.();
          const soundEvent = emit('well_winch', world.courtyardExitRig.position, 1, NOISE_RADII.wellWinch);
          const ready = this.isCourtyardExitUnlocked();
          const message = ready
            ? '配重绞盘升起！后院大铁门所有障碍已解除，再次按 E 推门逃生！'
            : '摇升了后院大铁门的配重绞盘！';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (!this.courtyardState.gateUnlocked && inventory.hasItem('courtyard_key')) {
          inventory.consumeItem('courtyard_key');
          this.courtyardState.gateUnlocked = true;
          world.setCourtyardExitState(this.getCourtyardState(), false);
          callbacks.audio?.playUnlockDoor();
          const soundEvent = emit('unlock_door', world.courtyardExitRig.position, 1, NOISE_RADII.unlockDoor);
          const ready = this.isCourtyardExitUnlocked();
          const message = ready
            ? '解开了后院铁门主锁！再次按 E 推开大铁门冲出雾夜逃生！'
            : '用后院铁门钥匙解开了大铁门主锁！';
          toast(message, 'success');
          return { handled: true, toast: message, tone: 'success', soundEvent };
        }

        if (this.isCourtyardExitUnlocked()) {
          this.courtyardOpened = true;
          world.setCourtyardExitState(this.getCourtyardState(), true);
          this.clearHighlight(inventory);
          callbacks.audio?.playDoorCreak(0.5);
          callbacks.audio?.playEscapeChime();
          const message = '【结局 C】后院大铁门轰然敞开，你冲入冷雾荒野逃出生天！';
          toast(message, 'success');
          callbacks.onEscaped?.('courtyard_exit');
          return {
            handled: true,
            toast: message,
            tone: 'success',
            escaped: true,
            escapeEnding: 'courtyard_exit',
          };
        }

        const message = `后院逃生大铁门仍被封锁 — ${this.buildRemainingCourtyardSublabel()}`;
        toast(message, 'warning');
        return { handled: false, toast: message, tone: 'warning' };
      }

      case 'crawl_tunnel': {
        callbacks.onEnterCrawl?.();
        const message = '已蹲下！向前移动即可钻过暗道（追猎者无法进入）';
        toast(message, 'info');
        return { handled: true, toast: message, tone: 'info' };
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
    coopBoltRequired = false,
  ): ItemPlacement[] {
    this.clearHighlight(inventory);

    this.coopBoltRequired = coopBoltRequired;
    this.locks = {
      shutterOpen: false,
      chainCut: false,
      mainUnlocked: false,
      coopBoltReleased: !coopBoltRequired,
    };
    this.sewerState = {
      steamCleared: false,
      gateUnlocked: false,
      grateBroken: false,
    };
    this.courtyardState = {
      barBroken: false,
      winchRaised: false,
      gateUnlocked: false,
    };
    this.fuseInstalled = false;
    this.wheelInstalled = false;
    this.crateOpened = false;
    this.wellRaised = false;
    this.safeOpened = false;
    this.plankBridgePlaced = false;
    this.displayCaseBroken = false;
    this.exitOpened = false;
    this.sewerOpened = false;
    this.courtyardOpened = false;
    this.breakerDelayRemaining = 0;
    this.pendingBreakerCallbacks = null;

    world.resetDynamicWorld();
    world.setCrateOpened(false);
    world.setBreakerState(false, false);
    world.setExitLockVisuals(this.getLocks(), false);

    const placements = generateValidatedPlacements(world.itemSpawns, rng, world.waypoints);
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
      this.breakerDelayRemaining = 0;
      this.pendingBreakerCallbacks = null;
    }
    world.setBreakerState(this.fuseInstalled, this.locks.shutterOpen);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
  }

  /**
   * Mirrors remote teammate unlocking exit locks or opening the main exit door.
   * Monotonic (false -> true only) so a slightly delayed 15Hz Host tick never rolls back
   * a lock the Guest just opened locally.
   */
  applyRemoteExitLocks(
    world: WorldInstance,
    locks: Partial<ExitLocksState>,
    exitOpened?: boolean,
  ): void {
    if (locks.shutterOpen) this.locks.shutterOpen = true;
    if (locks.chainCut) this.locks.chainCut = true;
    if (locks.mainUnlocked) this.locks.mainUnlocked = true;
    if (locks.coopBoltReleased) this.locks.coopBoltReleased = true;
    if (exitOpened) this.exitOpened = true;
    world.setBreakerState(this.fuseInstalled, this.locks.shutterOpen);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
  }

  applyRemoteSteamValve(world: WorldInstance, steamCleared: boolean): void {
    if (!steamCleared) return;
    this.wheelInstalled = true;
    this.sewerState.steamCleared = true;
    this.locks.coopBoltReleased = true;
    world.setSteamValveState(true, true);
    world.setExitLockVisuals(this.getLocks(), this.exitOpened);
  }

  applyRemoteSewerGate(world: WorldInstance, unlocked: boolean): void {
    if (!unlocked) return;
    this.sewerState.gateUnlocked = true;
    world.setSewerGateUnlocked(true);
  }

  applyRemoteSewerExit(world: WorldInstance, grateBroken: boolean, opened?: boolean): void {
    if (grateBroken) this.sewerState.grateBroken = true;
    if (opened !== undefined) this.sewerOpened = opened;
    world.setSewerExitState(this.sewerState.grateBroken, this.sewerOpened);
  }

  applyRemoteWellRaised(world: WorldInstance, inventory: InventorySystem): void {
    if (this.wellRaised) return;
    this.wellRaised = true;
    world.setWellRaised(true);
    inventory.revealWellItems();
  }

  applyRemoteSafeOpened(world: WorldInstance, inventory: InventorySystem): void {
    if (this.safeOpened) return;
    this.safeOpened = true;
    world.setSafeOpened(true);
    inventory.revealSafeItems();
  }

  applyRemotePlankBridgePlaced(world: WorldInstance): void {
    if (this.plankBridgePlaced) return;
    this.plankBridgePlaced = true;
    world.setPlankBridgePlaced(true);
  }

  applyRemoteDisplayCaseBroken(world: WorldInstance, inventory: InventorySystem): void {
    if (this.displayCaseBroken) return;
    this.displayCaseBroken = true;
    world.setDisplayCaseBroken(true);
    inventory.revealDisplayCaseItems();
  }

  applyRemoteCourtyardExit(
    world: WorldInstance,
    state: Partial<CourtyardEscapeState>,
    opened?: boolean,
  ): void {
    if (state.barBroken) this.courtyardState.barBroken = true;
    if (state.winchRaised) this.courtyardState.winchRaised = true;
    if (state.gateUnlocked) this.courtyardState.gateUnlocked = true;
    if (opened) this.courtyardOpened = true;
    world.setCourtyardExitState(this.getCourtyardState(), this.courtyardOpened);
  }

  private isCourtyardExitUnlocked(): boolean {
    return (
      this.courtyardState.barBroken &&
      this.courtyardState.winchRaised &&
      this.courtyardState.gateUnlocked
    );
  }

  private buildRemainingCourtyardSublabel(): string {
    const missing: string[] = [];
    if (!this.courtyardState.barBroken) missing.push('横木门闩(重铁锤)');
    if (!this.courtyardState.winchRaised) missing.push('配重绞盘(手摇曲柄)');
    if (!this.courtyardState.gateUnlocked) missing.push('主门锁芯(后院铁门钥匙)');
    return missing.length > 0 ? `剩余未解：${missing.join(' · ')}` : '后院大铁门全部障碍已解除';
  }

  private isMainExitUnlocked(): boolean {
    return (
      this.locks.shutterOpen &&
      this.locks.chainCut &&
      this.locks.mainUnlocked &&
      (!this.coopBoltRequired || Boolean(this.locks.coopBoltReleased))
    );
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
    if (this.coopBoltRequired && !this.locks.coopBoltReleased) {
      missing.push('地下总栓(B1锅炉总阀)');
    }
    return missing.length > 0
      ? `剩余未解：${missing.join(' · ')}`
      : '全部门锁已解除';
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
    if (target.kind === 'crawl_tunnel') {
      this.clearHighlight(inventory);
      return;
    }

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

    // Never touch dynamic status indicator materials on breaker/exit/valve/sewer rigs.
    const excludedMaterials = new Set<THREE.Material>([
      world.breakerRig.statusLightMat,
      world.exitRig.shutterLightMat,
      world.exitRig.lockLightMat,
      world.steamValveRig.statusLightMat,
      world.sewerExitRig.statusLightMat,
      world.courtyardExitRig.statusLightMat,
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
