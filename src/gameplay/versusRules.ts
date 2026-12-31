import { FLOOR_ELEVATIONS, PLAYER_CONFIG, VERSUS_CONFIG, WEAPON_CONFIG } from '../core/constants.ts';
import { clamp, dist2D, dist3D, lerp, normalizeAngle } from '../core/math.ts';
import type {
  ColliderBox,
  DoorObject,
  InteractTarget,
  PlayerSnapshot,
  SoundEvent,
  Vec3Like,
  WeaponItemId,
  WorldInstance,
} from '../core/types.ts';
import { hasLineOfSight } from '../entities/collision.ts';

/**
 * Converts PlayerController camera yaw (0 looks toward -Z) to StalkerAI mesh yaw
 * (0 looks toward +Z).
 */
export function cameraYawToStalkerMeshYaw(cameraYaw: number): number {
  return normalizeAngle(cameraYaw + Math.PI);
}

/**
 * Pure hit-validation helper for a human Stalker's cleaver slash against a human Survivor.
 * Survivors hidden inside a closed wardrobe or under the antique bed must be caught via
 * Stalker hide-spot inspection rather than cleaved through wood.
 */
export function evaluateStalkerSlashHit(
  stalkerPos: Vec3Like,
  stalkerEye: Vec3Like,
  stalkerCameraYaw: number,
  survivorPos: Vec3Like,
  survivorEye: Vec3Like,
  survivorHidingType: 'wardrobe' | 'bed' | 'under_furniture' | null,
  colliders: ColliderBox[],
): boolean {
  if (
    survivorHidingType === 'wardrobe' ||
    survivorHidingType === 'bed' ||
    survivorHidingType === 'under_furniture'
  ) {
    return false;
  }

  const dy = Math.abs(stalkerPos.y - survivorPos.y);
  if (dy > 1.35) {
    return false;
  }

  const horizDist = dist2D(stalkerPos, survivorPos);
  if (horizDist > VERSUS_CONFIG.stalkerAttackRange) {
    return false;
  }

  if (horizDist > 0.78) {
    const fwdX = -Math.sin(stalkerCameraYaw);
    const fwdZ = -Math.cos(stalkerCameraYaw);
    const dx = survivorPos.x - stalkerPos.x;
    const dz = survivorPos.z - stalkerPos.z;
    const dot = (fwdX * dx + fwdZ * dz) / horizDist;
    if (dot < 0.42) {
      return false;
    }
  }

  return hasLineOfSight(stalkerEye, survivorEye, colliders);
}

function getDoorCenterCurrent(door: DoorObject): Vec3Like {
  const currentYaw = lerp(door.closedYaw, door.openYaw, clamp(door.openProgress, 0, 1));
  const deltaYaw = currentYaw - door.closedYaw;
  const dx = door.centerPos.x - door.hingePos.x;
  const dz = door.centerPos.z - door.hingePos.z;
  const cos = Math.cos(deltaYaw);
  const sin = Math.sin(deltaYaw);
  return {
    x: door.hingePos.x + (dx * cos + dz * sin),
    y: FLOOR_ELEVATIONS[door.floor] + 1.15,
    z: door.hingePos.z + (-dx * sin + dz * cos),
  };
}

/**
 * Finds doors and concealable hide spots (wardrobes / 2F antique bed) that a human
 * Stalker can open or search in 1v1 Versus mode.
 */
export function findStalkerInteractTarget(
  stalker: PlayerSnapshot,
  world: WorldInstance,
  camDir: Vec3Like,
  hideCheckCooldown: number,
): InteractTarget | null {
  const len = Math.hypot(camDir.x, camDir.y, camDir.z);
  if (len < 1e-6) return null;
  const dir = { x: camDir.x / len, y: camDir.y / len, z: camDir.z / len };
  const eye = stalker.eyePosition;
  const maxDist = PLAYER_CONFIG.interactDistance + 0.25;

  let best: { target: InteractTarget; score: number } | null = null;

  const consider = (
    target: InteractTarget,
    point: Vec3Like,
    minY: number,
    maxY: number,
    priorityBonus = 0,
  ): void => {
    // Evaluate against the object's vertical span so the tall 1.90m Stalker aiming
    // straight ahead at a wardrobe, bed, or door matches naturally without looking down.
    const horizDist = Math.hypot(point.x - eye.x, point.z - eye.z);
    const projectedY = eye.y + dir.y * Math.min(horizDist, maxDist);
    const closestY = clamp(projectedY, minY, maxY);

    const dx = point.x - eye.x;
    const dy = closestY - eye.y;
    const dz = point.z - eye.z;
    const d = Math.hypot(dx, dy, dz);
    if (d > maxDist || d < 0.05) return;
    const dot = (dx * dir.x + dy * dir.y + dz * dir.z) / d;
    if (dot < 0.72) return;

    const score = dot * 2.0 - (d / maxDist) * 0.35 + priorityBonus;
    if (!best || score > best.score) {
      best = { target: { ...target, distance: d }, score };
    }
  };

  // 1. Inspect wardrobes, 2F antique bed & crawl-under furniture hiding spots for hiding survivor
  for (const spot of world.hideSpots) {
    const floorY = FLOOR_ELEVATIONS[spot.floor];
    if (Math.abs(floorY - stalker.position.y) > 2.0) continue;

    const isBed = spot.type === 'bed';
    const isUnder = spot.type === 'under_furniture';
    const point: Vec3Like = {
      x: spot.anchorPos.x,
      y: floorY + (isBed || isUnder ? 0.65 : 1.15),
      z: spot.anchorPos.z,
    };
    const ready = hideCheckCooldown <= 0;
    consider(
      {
        kind: 'check_hide',
        id: spot.id,
        label: isBed ? '[E] 搜查床底' : isUnder ? '[E] 搜查桌底' : '[E] 搜查衣柜',
        sublabel: ready
          ? `${spot.name} · 若藏有猎物将当场擒杀`
          : `搜查冷却中 (${hideCheckCooldown.toFixed(1)}s)`,
        distance: dist3D(eye, point),
        canAct: ready,
        object3D: spot.mesh,
      },
      point,
      floorY + 0.1,
      floorY + (isBed || isUnder ? 1.55 : 2.15),
      0.08,
    );
  }

  // 2. Open/close regular room doors
  for (const door of world.doors) {
    const floorY = FLOOR_ELEVATIONS[door.floor];
    if (Math.abs(floorY - stalker.position.y) > 2.0) continue;

    const center = getDoorCenterCurrent(door);
    consider(
      {
        kind: 'door',
        id: door.id,
        label: door.isOpen ? '[E] 关上房门' : '[E] 推开房门',
        sublabel: door.name,
        distance: dist3D(eye, center),
        canAct: true,
        object3D: door.mesh,
      },
      center,
      floorY + 0.2,
      floorY + 2.15,
      0.02,
    );
  }

  return best ? (best as { target: InteractTarget; score: number }).target : null;
}

export interface WeaponShotResult {
  hitStalker: boolean;
  headshot: boolean;
  distance: number;
}

/**
 * Pure ray/cone hit-validation for Survivor weapons (Tranquilizer Crossbow & Double-Barrel Shotgun)
 * against either an AI Stalker or a human 1v1 Stalker.
 */
export function evaluateWeaponShot(
  weapon: WeaponItemId,
  shooterEye: Vec3Like,
  aimDir: Vec3Like,
  stalkerFootPos: Vec3Like,
  colliders: ColliderBox[],
): WeaponShotResult {
  const len = Math.hypot(aimDir.x, aimDir.y, aimDir.z);
  if (len < 1e-6) return { hitStalker: false, headshot: false, distance: Infinity };
  const dir = { x: aimDir.x / len, y: aimDir.y / len, z: aimDir.z / len };

  const cfg = WEAPON_CONFIG[weapon];
  const bodyCenter: Vec3Like = { x: stalkerFootPos.x, y: stalkerFootPos.y + 1.15, z: stalkerFootPos.z };
  const headCenter: Vec3Like = { x: stalkerFootPos.x, y: stalkerFootPos.y + 1.85, z: stalkerFootPos.z };

  const checkSphere = (center: Vec3Like, radius: number, minDot?: number): number | null => {
    const dx = center.x - shooterEye.x;
    const dy = center.y - shooterEye.y;
    const dz = center.z - shooterEye.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist > cfg.range || dist < 0.15) return null;
    const dot = (dx * dir.x + dy * dir.y + dz * dir.z) / dist;
    if (minDot !== undefined && dot < minDot) return null;
    // Perpendicular distance from ray to target center
    const proj = dx * dir.x + dy * dir.y + dz * dir.z;
    if (proj <= 0) return null;
    const perpSq = Math.max(0, dist * dist - proj * proj);
    if (minDot === undefined && perpSq > radius * radius) return null;
    if (!hasLineOfSight(shooterEye, center, colliders)) return null;
    return dist;
  };

  if (weapon === 'crossbow') {
    const headDist = checkSphere(headCenter, 0.34);
    if (headDist !== null) {
      return { hitStalker: true, headshot: true, distance: headDist };
    }
    const bodyDist = checkSphere(bodyCenter, 0.56);
    if (bodyDist !== null) {
      return { hitStalker: true, headshot: false, distance: bodyDist };
    }
    return { hitStalker: false, headshot: false, distance: Infinity };
  }

  // Shotgun: wide forgiving close-mid cone!
  const shotDist = checkSphere(bodyCenter, 0.95, WEAPON_CONFIG.shotgun.spreadDot);
  if (shotDist !== null) {
    return { hitStalker: true, headshot: false, distance: shotDist };
  }
  const headDist = checkSphere(headCenter, 0.75, WEAPON_CONFIG.shotgun.spreadDot);
  if (headDist !== null) {
    return { hitStalker: true, headshot: true, distance: headDist };
  }
  return { hitStalker: false, headshot: false, distance: Infinity };
}

export function describeSoundForStalker(type: SoundEvent['type']): string {
  switch (type) {
    case 'footstep_sprint':
      return '急促奔跑脚步';
    case 'footstep_walk':
      return '脚步动静';
    case 'door_creak':
      return '房门吱呀作响';
    case 'drawer_slide':
      return '翻找抽屉声';
    case 'item_drop':
      return '金属物件坠落';
    case 'pry_crate':
      return '撬开木箱巨响';
    case 'breaker_switch':
      return '拉下配电闸巨响';
    case 'cut_chain':
      return '剪断大门铁链声';
    case 'unlock_door':
      return '主门开锁声';
    case 'voice_shout':
      return '惊呼声响';
    case 'chute_drop':
      return '布草滑道落地闷响';
    case 'secret_door':
      return '暗门书柜转动声';
    case 'steam_valve':
      return '锅炉蒸汽泄压轰鸣';
    case 'break_board':
      return '木板碎裂巨响';
    case 'sewer_gate':
      return '暗渠铁门开启声';
    case 'crossbow_shot':
      return '弓弦轻颤声';
    case 'shotgun_blast':
      return '震耳猎枪枪声';
    case 'stalker_stunned':
      return '追猎者受创哀嚎';
    case 'glass_crunch':
      return '碎玻璃脆响声';
    case 'alarm_ring':
      return '刺耳闹钟铃声';
    case 'well_winch':
      return '后院古井辘轳声';
    case 'safe_open':
      return '保险箱重铁门声';
    case 'plank_place':
      return '阁楼铺木板重响';
  }
}
