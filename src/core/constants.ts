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
  minX: -18.0,
  maxX: 18.0,
  minZ: -18.0,
  maxZ: 14.0,
  mainMinZ: -10.0,
} as const;

export const PLAYER_CONFIG = {
  radius: 0.36,
  standHeight: 1.75,
  standEyeHeight: 1.60,
  crouchHeight: 0.96,
  crouchEyeHeight: 0.84,
  walkSpeed: 3.45,
  sprintSpeed: 5.75,
  crouchSpeed: 1.9,
  gravity: 22.0,
  maxStepUp: 0.65,
  maxStamina: 100,
  staminaDrainPerSec: 26,
  staminaRegenPerSec: 18,
  staminaResumeThreshold: 18,
  interactDistance: 2.7,
  spawnPosition: { x: 0.0, y: 0.0, z: 10.2 },
  spawnYaw: Math.PI, // Facing +Z directly toward 1F Main Exit Door at z = +13.85
  spawnPitch: -0.04,
} as const;

export const STALKER_CONFIG = {
  radius: 0.42,
  height: 2.18,
  eyeHeight: 1.88,
  patrolSpeed: 2.45,
  investigateSpeed: 3.35,
  chaseSpeed: 4.2,
  searchSpeed: 2.7,
  visionRange: 14.5,
  visionRangeCrouch: 9.2,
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
  glassCrunch: 18.0,
  alarmRing: 30.0,
  wellWinch: 14.0,
  safeOpen: 11.0,
  plankPlace: 13.0,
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
    shortDesc: '撬开木箱、封路木板或 B1 排水铁网',
    color: 0x5c728a,
    isWeapon: false,
  },
  exit_key: {
    id: 'exit_key',
    name: '大门钥匙',
    shortDesc: '解开 1F 南侧正大门主锁芯',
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
  hammer: {
    id: 'hammer',
    name: '重铁锤',
    shortDesc: '砸碎 2F 玻璃展柜、破封路木板或砸断后院大铁门横梁',
    color: 0x7b8ea3,
    isWeapon: false,
  },
  winch_handle: {
    id: 'winch_handle',
    name: '手摇曲柄',
    shortDesc: '摇起后院古井水桶，并摇升后院大铁门配重绞盘',
    color: 0xb38b59,
    isWeapon: false,
  },
  wooden_plank: {
    id: 'wooden_plank',
    name: '搭桥木板',
    shortDesc: '铺设于 3F 塌陷断桥深坑，通行至南侧阁楼秘库',
    color: 0x9c7b56,
    isWeapon: false,
  },
  safe_key: {
    id: 'safe_key',
    name: '保险箱钥匙',
    shortDesc: '开启 B1 保险箱秘室重型铸铁保险箱',
    color: 0x89a8c4,
    isWeapon: false,
  },
  courtyard_key: {
    id: 'courtyard_key',
    name: '后院铁门钥匙',
    shortDesc: '解开北侧迷雾后院逃生大铁门主锁',
    color: 0x78c7a3,
    isWeapon: false,
  },
  alarm_clock: {
    id: 'alarm_clock',
    name: '发条闹钟',
    shortDesc: '选中按左键/空格投放，3秒后响铃 8 秒引开追猎者',
    color: 0xc97b63,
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
    shortDesc: '强力击退昏厥并轰碎木板/展柜（巨响/2发）',
    color: 0x5a463a,
    isWeapon: true,
  },
} as const;
