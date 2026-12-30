import type { FloorNumber, ItemId, WeaponItemId } from './types.ts';

export const FLOOR_HEIGHT = 4.0;
export const FLOOR_ELEVATIONS: Record<FloorNumber, number> = {
  0: -4.0,
  1: 0.0,
  2: 4.0,
  3: 8.0,
};

export function isWeaponItem(itemId: ItemId | null | undefined): itemId is WeaponItemId {
  return itemId === 'crossbow' || itemId === 'shotgun';
}

export const MANOR_BOUNDS = {
  minX: -12.0,
  maxX: 12.0,
  minZ: -10.0,
  maxZ: 10.0,
} as const;

export const PLAYER_CONFIG = {
  radius: 0.36,
  standHeight: 1.75,
  standEyeHeight: 1.60,
  crouchHeight: 0.96,
  crouchEyeHeight: 0.84,
  walkSpeed: 3.3,
  sprintSpeed: 5.5,
  crouchSpeed: 1.75,
  gravity: 22.0,
  maxStepUp: 0.65,
  maxStamina: 100,
  staminaDrainPerSec: 28,
  staminaRegenPerSec: 17,
  staminaResumeThreshold: 18,
  interactDistance: 2.65,
  spawnPosition: { x: 0.0, y: 0.0, z: 6.4 },
  spawnYaw: Math.PI, // Facing +Z directly toward 1F Main Exit Door at z = +9.85
  spawnPitch: -0.04,
} as const;

export const STALKER_CONFIG = {
  radius: 0.42,
  height: 2.18,
  eyeHeight: 1.88,
  patrolSpeed: 2.2,
  investigateSpeed: 3.15,
  chaseSpeed: 4.05,
  searchSpeed: 2.55,
  visionRange: 14.5,
  visionRangeFlashlightBonus: 3.5,
  visionFovDeg: 104,
  attackRange: 1.75,
  attackWindupSec: 0.42,
  investigatePauseSec: 3.0,
  searchDurationSec: 5.5,
  doorOpenDistance: 1.65,
  spawnProtectionSec: 5.0,
} as const;

export const VERSUS_CONFIG = {
  survivorMaxHp: 2,
  headstartSeconds: 5.0,
  stalkerWalkSpeed: 3.65,
  stalkerSprintSpeed: 4.75,
  stalkerStaminaDrain: 24,
  stalkerStaminaRegen: 20,
  stalkerEyeHeight: 1.9,
  stalkerAttackRange: 2.25,
  stalkerAttackCooldown: 1.35,
  stalkerHitRecoverySec: 1.75,
  stalkerHitRecoverySpeedMult: 0.52,
  survivorHitBoostSec: 2.35,
  survivorHitBoostMult: 1.24,
  stalkerSenseCooldown: 16.0,
  stalkerSenseDuration: 3.5,
  stalkerHideCheckCooldown: 1.1,
} as const;

export const WEAPON_CONFIG = {
  crossbow: {
    initialAmmo: 2,
    maxAmmo: 2,
    range: 19.0,
    cooldownSec: 1.5,
    noiseRadius: 5.0,
    aiStunSec: 12.0,
    aiHeadshotStunSec: 16.0,
    versusStunSec: 3.0,
    versusSlowSec: 2.5,
    versusImmunitySec: 15.0,
  },
  shotgun: {
    initialAmmo: 2,
    maxAmmo: 2,
    range: 11.5,
    spreadDot: 0.905,
    cooldownSec: 1.85,
    noiseRadius: 34.0,
    aiStunSec: 18.0,
    versusStunSec: 3.8,
    versusSlowSec: 3.0,
    versusImmunitySec: 15.0,
    knockbackDist: 2.4,
  },
  breakerDelaySec: 1.8,
} as const;

export const NOISE_RADII = {
  crouchStep: 0,
  walkStep: 4.5,
  sprintStep: 13.5,
  doorCreak: 8.5,
  drawerSlide: 6.0,
  itemDrop: 17.0,
  pryCrate: 19.0,
  breakerSwitch: 20.0,
  cutChain: 19.0,
  unlockDoor: 10.0,
  chuteDrop: 10.5,
  secretDoor: 7.0,
  steamValve: 14.5,
  breakBoard: 17.5,
  sewerGate: 11.0,
  crossbowShot: 5.0,
  shotgunBlast: 34.0,
} as const;

export const ITEM_METADATA = {
  fuse: {
    id: 'fuse',
    name: '保险丝',
    shortDesc: '装入 3F 配电箱以恢复电力',
    color: 0xd99b26,
    isWeapon: false,
  },
  bolt_cutters: {
    id: 'bolt_cutters',
    name: '断线钳',
    shortDesc: '剪断 1F 大门铁链或 B1 排水铁网',
    color: 0xb83a2d,
    isWeapon: false,
  },
  crowbar: {
    id: 'crowbar',
    name: '撬棍',
    shortDesc: '撬开木箱、木板封路或 B1 排水铁网',
    color: 0x5c728a,
    isWeapon: false,
  },
  exit_key: {
    id: 'exit_key',
    name: '大门钥匙',
    shortDesc: '解开 1F 主大门锁芯',
    color: 0xe6c86e,
    isWeapon: false,
  },
  valve_wheel: {
    id: 'valve_wheel',
    name: '阀门手轮',
    shortDesc: '装入 B1 锅炉房关闭高压蒸汽总阀',
    color: 0xc25432,
    isWeapon: false,
  },
  cellar_key: {
    id: 'cellar_key',
    name: '地牢钥匙',
    shortDesc: '开启 B1 排水暗渠锈蚀铁栅栏门',
    color: 0x6ba68e,
    isWeapon: false,
  },
  crossbow: {
    id: 'crossbow',
    name: '麻醉手弩',
    shortDesc: '静音精准射击，令追猎者昏厥（2发）',
    color: 0x8f6b3e,
    isWeapon: true,
  },
  shotgun: {
    id: 'shotgun',
    name: '双管猎枪',
    shortDesc: '强力击退昏厥并轰碎木板（巨响/2发）',
    color: 0x5a463a,
    isWeapon: true,
  },
} as const;
