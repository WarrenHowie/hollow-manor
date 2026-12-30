export const FLOOR_HEIGHT = 4.0;
export const FLOOR_ELEVATIONS: Record<1 | 2 | 3, number> = {
  1: 0.0,
  2: 4.0,
  3: 8.0,
};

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
} as const;

export const ITEM_METADATA = {
  fuse: {
    id: 'fuse',
    name: '保险丝',
    shortDesc: '装入 3F 配电箱以恢复电力',
    color: 0xd99b26,
  },
  bolt_cutters: {
    id: 'bolt_cutters',
    name: '断线钳',
    shortDesc: '剪断 1F 大门上的铁链挂锁',
    color: 0xb83a2d,
  },
  crowbar: {
    id: 'crowbar',
    name: '撬棍',
    shortDesc: '撬开 2F 书房封死的木箱',
    color: 0x5c728a,
  },
  exit_key: {
    id: 'exit_key',
    name: '大门钥匙',
    shortDesc: '解开 1F 主大门锁芯',
    color: 0xe6c86e,
  },
} as const;
