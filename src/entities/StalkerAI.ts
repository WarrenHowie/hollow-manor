import * as THREE from 'three';
import {
  FLOOR_HEIGHT,
  PLAYER_CONFIG,
  STALKER_CONFIG,
} from '../core/constants.ts';
import {
  clamp,
  dist2D,
  dist3D,
  getFloorFromY,
  lerp,
  normalizeAngle,
} from '../core/math.ts';
import type {
  DoorObject,
  FloorNumber,
  HideSpot,
  PlayerSnapshot,
  SoundEvent,
  StalkerSnapshot,
  StalkerState,
  Vec3Like,
  WaypointNode,
  WorldInstance,
} from '../core/types.ts';
import {
  hasLineOfSight,
  resolveCylinderCollisions,
  resolveGroundY,
} from './collision.ts';
import {
  computePathLength,
  findNearestWaypoint,
  findWaypointPath,
} from './pathfinding.ts';

export interface StalkerCallbacks {
  onFootstep?: (position: Vec3Like, floor: FloorNumber) => void;
  onDoorOpened?: (door: DoorObject, distanceToPlayer: number) => void;
  onPlayerSpotted?: () => void;
  onPullPlayerFromHide?: (spot: HideSpot, stalkerFacePos: Vec3Like) => void;
  onAttackStart?: (stalkerFacePos: Vec3Like) => void;
  onPlayerKilled?: () => void;
}

interface StalkerRig {
  pelvisPivot: THREE.Group;
  headPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  leftForearmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  rightForearmPivot: THREE.Group;
  coatBackPivot: THREE.Group;
  coatLeftPivot: THREE.Group;
  coatRightPivot: THREE.Group;
  eyeMaterial: THREE.MeshStandardMaterial;
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
}

const MIN_SPAWN_PATH_LENGTH = 18.0;
const FLOOR_HEARING_PENALTY = 4.0;
const WAYPOINT_REACH_DIST = 0.38;
const REPATH_CHASE_INTERVAL = 0.35;
const DIRECT_CHASE_RANGE = 3.2;
const SIGHT_MEMORY_WINDOW = 0.85;
const MAX_DELTA_TIME = 0.05;

function buildStalkerModel(): { root: THREE.Group; rig: StalkerRig } {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const coatMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a2c32,
      emissive: 0x0b0d12,
      emissiveIntensity: 0.55,
      roughness: 0.86,
      metalness: 0.08,
      side: THREE.DoubleSide,
    }),
  );
  const darkClothMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c1d22,
      roughness: 0.94,
      metalness: 0.03,
      side: THREE.DoubleSide,
    }),
  );
  const leatherMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x34241c,
      roughness: 0.82,
      metalness: 0.12,
    }),
  );
  const skinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xaba398,
      emissive: 0x161411,
      emissiveIntensity: 0.35,
      roughness: 0.8,
      metalness: 0.02,
    }),
  );
  const socketMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x090708,
      roughness: 0.98,
    }),
  );
  const eyeMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xff3b24,
      emissive: 0xff2614,
      emissiveIntensity: 2.6,
      roughness: 0.2,
      metalness: 0.08,
    }),
  );
  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4e3422,
      roughness: 0.88,
      metalness: 0.05,
    }),
  );
  const rustedSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9aa4ae,
      emissive: 0x181c20,
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.78,
    }),
  );
  const bloodEdgeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x961414,
      emissive: 0x360606,
      emissiveIntensity: 0.75,
      roughness: 0.28,
      metalness: 0.24,
    }),
  );

  const addShadowMesh = (
    parent: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    castShadow = true,
  ): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const root = new THREE.Group();
  root.name = 'stalker_root';

  // --- Articulated Legs (hips at y = 0.94, soles at y = 0.0) ---
  const thighGeo = trackGeo(new THREE.CylinderGeometry(0.088, 0.072, 0.46, 8));
  const shinGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.056, 0.44, 8));
  const bootGeo = trackGeo(new THREE.BoxGeometry(0.13, 0.11, 0.27));

  const createLeg = (hipX: number): THREE.Group => {
    const legPivot = new THREE.Group();
    legPivot.position.set(hipX, 0.94, 0);
    addShadowMesh(legPivot, thighGeo, darkClothMat, 0, -0.22, 0);
    addShadowMesh(legPivot, shinGeo, darkClothMat, 0, -0.65, -0.01);
    addShadowMesh(legPivot, bootGeo, leatherMat, 0, -0.885, 0.05);
    root.add(legPivot);
    return legPivot;
  };

  const leftLegPivot = createLeg(0.155);
  const rightLegPivot = createLeg(-0.155);

  // --- Pelvis / Hunched Torso Pivot (y = 0.94) ---
  const pelvisPivot = new THREE.Group();
  pelvisPivot.position.set(0, 0.94, 0);
  root.add(pelvisPivot);

  // Inner torso core
  const torsoGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.18, 0.72, 10));
  addShadowMesh(pelvisPivot, torsoGeo, darkClothMat, 0, 0.36, 0);

  // Broad hunched upper shoulders & capelet mantle
  const shouldersGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.22, 0.32));
  const shoulders = addShadowMesh(
    pelvisPivot,
    shouldersGeo,
    coatMat,
    0,
    0.66,
    0.03,
  );
  shoulders.rotation.x = 0.16;

  const hunchGeo = trackGeo(new THREE.SphereGeometry(0.24, 10, 8));
  const hunch = addShadowMesh(pelvisPivot, hunchGeo, coatMat, 0, 0.7, -0.07);
  hunch.scale.set(1.25, 0.72, 0.95);

  const mantleGeo = trackGeo(
    new THREE.CylinderGeometry(0.24, 0.42, 0.36, 10, 1, true),
  );
  addShadowMesh(pelvisPivot, mantleGeo, coatMat, 0, 0.56, 0);

  // High upturned tattered collar
  const collarGeo = trackGeo(
    new THREE.CylinderGeometry(0.19, 0.16, 0.18, 10, 1, true, Math.PI * 0.25, Math.PI * 1.5),
  );
  const collar = addShadowMesh(pelvisPivot, collarGeo, coatMat, 0, 0.78, -0.01);
  collar.rotation.y = Math.PI * 0.5;

  // Worn waist belt & buckle
  const beltGeo = trackGeo(new THREE.CylinderGeometry(0.205, 0.205, 0.075, 10));
  addShadowMesh(pelvisPivot, beltGeo, leatherMat, 0, 0.07, 0);
  const buckleGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.065, 0.04));
  addShadowMesh(pelvisPivot, buckleGeo, rustedSteelMat, 0, 0.07, 0.2);

  // Tattered Trench Coat Skirt Panels (articulated pivots so coat sways while stalking)
  const coatBackPivot = new THREE.Group();
  coatBackPivot.position.set(0, 0.06, -0.17);
  pelvisPivot.add(coatBackPivot);
  const coatBackGeo = trackGeo(new THREE.BoxGeometry(0.46, 0.74, 0.035));
  addShadowMesh(coatBackPivot, coatBackGeo, coatMat, 0, -0.37, -0.02);
  // Ragged hem strips on coat back
  const ragGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.18, 0.025));
  addShadowMesh(coatBackPivot, ragGeo, darkClothMat, -0.16, -0.78, -0.02);
  addShadowMesh(coatBackPivot, ragGeo, coatMat, 0.01, -0.82, -0.02);
  addShadowMesh(coatBackPivot, ragGeo, darkClothMat, 0.17, -0.76, -0.02);

  const coatSideGeo = trackGeo(new THREE.BoxGeometry(0.035, 0.72, 0.36));
  const coatLeftPivot = new THREE.Group();
  coatLeftPivot.position.set(0.22, 0.06, 0.02);
  pelvisPivot.add(coatLeftPivot);
  const leftPanel = addShadowMesh(
    coatLeftPivot,
    coatSideGeo,
    coatMat,
    0.02,
    -0.36,
    0,
  );
  leftPanel.rotation.z = 0.08;

  const coatRightPivot = new THREE.Group();
  coatRightPivot.position.set(-0.22, 0.06, 0.02);
  pelvisPivot.add(coatRightPivot);
  const rightPanel = addShadowMesh(
    coatRightPivot,
    coatSideGeo,
    coatMat,
    -0.02,
    -0.36,
    0,
  );
  rightPanel.rotation.z = -0.08;

  // Front coat lapels
  const lapelGeo = trackGeo(new THREE.BoxGeometry(0.17, 0.54, 0.04));
  addShadowMesh(pelvisPivot, lapelGeo, coatMat, 0.12, 0.34, 0.18);
  addShadowMesh(pelvisPivot, lapelGeo, coatMat, -0.12, 0.34, 0.18);

  // --- Elongated Pale Gaunt Head (world eye height = 0.94 + 0.70 + 0.24 = 1.88m, top ~2.18m) ---
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.7, 0.05);
  pelvisPivot.add(headPivot);

  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.062, 0.075, 0.15, 8));
  addShadowMesh(headPivot, neckGeo, skinMat, 0, 0.06, -0.01);

  const craniumGeo = trackGeo(new THREE.SphereGeometry(0.14, 12, 10));
  const cranium = addShadowMesh(headPivot, craniumGeo, skinMat, 0, 0.29, 0.01);
  cranium.scale.set(0.84, 1.38, 0.94);

  // Gaunt sunken jaw
  const jawGeo = trackGeo(new THREE.BoxGeometry(0.145, 0.14, 0.15));
  const jaw = addShadowMesh(headPivot, jawGeo, skinMat, 0, 0.15, 0.03);
  jaw.rotation.x = 0.08;

  // Matted dark hair crown
  const hairGeo = trackGeo(new THREE.SphereGeometry(0.142, 10, 8));
  const hair = addShadowMesh(headPivot, hairGeo, darkClothMat, 0, 0.35, -0.03);
  hair.scale.set(0.88, 1.12, 0.96);

  // Sunken dark eye sockets (facing +Z)
  const socketGeo = trackGeo(new THREE.SphereGeometry(0.032, 8, 8));
  const leftSocket = addShadowMesh(
    headPivot,
    socketGeo,
    socketMat,
    0.046,
    0.24,
    0.118,
    false,
  );
  leftSocket.scale.set(1.05, 0.78, 0.5);
  const rightSocket = addShadowMesh(
    headPivot,
    socketGeo,
    socketMat,
    -0.046,
    0.24,
    0.118,
    false,
  );
  rightSocket.scale.set(1.05, 0.78, 0.5);

  // Faint glowing red-amber eyes inside sockets
  const eyeGeo = trackGeo(new THREE.SphereGeometry(0.015, 8, 8));
  addShadowMesh(headPivot, eyeGeo, eyeMaterial, 0.046, 0.24, 0.132, false);
  addShadowMesh(headPivot, eyeGeo, eyeMaterial, -0.046, 0.24, 0.132, false);

  // Hollow mouth gash
  const mouthGeo = trackGeo(new THREE.BoxGeometry(0.075, 0.024, 0.03));
  addShadowMesh(headPivot, mouthGeo, socketMat, 0, 0.135, 0.105, false);

  // --- Articulated Arms ---
  const upperArmGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.056, 0.42, 8));
  const forearmGeo = trackGeo(new THREE.CylinderGeometry(0.054, 0.042, 0.4, 8));
  const handGeo = trackGeo(new THREE.BoxGeometry(0.072, 0.11, 0.055));

  // Left arm (+X side when facing +Z)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(0.35, 0.65, 0.02);
  pelvisPivot.add(leftArmPivot);
  addShadowMesh(leftArmPivot, upperArmGeo, coatMat, 0, -0.2, 0);

  const leftForearmPivot = new THREE.Group();
  leftForearmPivot.position.set(0, -0.4, 0);
  leftArmPivot.add(leftForearmPivot);
  addShadowMesh(leftForearmPivot, forearmGeo, coatMat, 0, -0.19, 0);
  addShadowMesh(leftForearmPivot, handGeo, skinMat, 0, -0.41, 0.01);

  // Right arm (-X side when facing +Z) + Prominent Rusty Cleaver / Heavy Axe
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(-0.35, 0.65, 0.02);
  pelvisPivot.add(rightArmPivot);
  addShadowMesh(rightArmPivot, upperArmGeo, coatMat, 0, -0.2, 0);

  const rightForearmPivot = new THREE.Group();
  rightForearmPivot.position.set(0, -0.4, 0);
  rightArmPivot.add(rightForearmPivot);
  addShadowMesh(rightForearmPivot, forearmGeo, coatMat, 0, -0.19, 0);
  addShadowMesh(rightForearmPivot, handGeo, skinMat, 0, -0.41, 0.02);

  // Heavy Rusty Cleaver / Butcher Axe mounted in right hand
  const weaponGroup = new THREE.Group();
  weaponGroup.name = 'stalker_cleaver';
  weaponGroup.position.set(0, -0.42, 0.04);
  rightForearmPivot.add(weaponGroup);

  // Dark weathered wooden handle projecting forward (+Z)
  const handleGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.024, 0.78, 8));
  const handle = addShadowMesh(weaponGroup, handleGeo, woodMat, 0, 0, 0.24);
  handle.rotation.x = Math.PI * 0.5;

  // Leather handle grip wrapping
  const gripGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.18, 8));
  const grip = addShadowMesh(weaponGroup, gripGeo, leatherMat, 0, 0, 0.02);
  grip.rotation.x = Math.PI * 0.5;

  // Wide rusted steel cleaver / heavy axe blade
  const bladeGeo = trackGeo(new THREE.BoxGeometry(0.024, 0.23, 0.36));
  addShadowMesh(weaponGroup, bladeGeo, rustedSteelMat, 0, -0.075, 0.5);

  // Thick iron spine along top of blade
  const spineGeo = trackGeo(new THREE.BoxGeometry(0.036, 0.042, 0.38));
  addShadowMesh(weaponGroup, spineGeo, darkClothMat, 0, 0.035, 0.5);

  // Stained crimson cutting edge along bottom & front face of cleaver
  const bottomEdgeGeo = trackGeo(new THREE.BoxGeometry(0.016, 0.045, 0.37));
  addShadowMesh(weaponGroup, bottomEdgeGeo, bloodEdgeMat, 0, -0.195, 0.5);

  const frontEdgeGeo = trackGeo(new THREE.BoxGeometry(0.018, 0.22, 0.038));
  addShadowMesh(weaponGroup, frontEdgeGeo, bloodEdgeMat, 0, -0.085, 0.685);

  // Crimson stain patch on blade flanks
  const stainGeo = trackGeo(new THREE.BoxGeometry(0.028, 0.09, 0.18));
  addShadowMesh(weaponGroup, stainGeo, bloodEdgeMat, 0, -0.13, 0.56, false);

  return {
    root,
    rig: {
      pelvisPivot,
      headPivot,
      leftLegPivot,
      rightLegPivot,
      leftArmPivot,
      leftForearmPivot,
      rightArmPivot,
      rightForearmPivot,
      coatBackPivot,
      coatLeftPivot,
      coatRightPivot,
      eyeMaterial,
      geometries,
      materials,
    },
  };
}

export class StalkerAI {
  public readonly mesh: THREE.Group;

  private readonly rig: StalkerRig;
  private readonly callbacks: StalkerCallbacks;

  private position: Vec3Like = { x: 0, y: 4, z: 0 };
  private yaw = 0;
  private floor: FloorNumber = 2;
  private state: StalkerState = 'patrol';

  private path: WaypointNode[] = [];
  private pathIndex = 0;

  private distanceToPlayer = 20;
  private hasDirectLOS = false;
  private witnessedHideSpotId: string | null = null;
  private lastPlayerHidingSpotId: string | null = null;
  private hadDirectSightRecentlyTimer = 0;

  private lastKnownPlayerPos: Vec3Like | null = null;
  private investigateTargetPos: Vec3Like | null = null;
  private investigatePriorityRadius = 0;
  private investigateTimestamp = -Infinity;
  private investigatePauseTimer = 0;
  private investigateArrived = false;

  private searchTimer = 0;
  private patrolIdleTimer = 0;
  private repathCooldown = 0;

  private attackTimer = 0;
  private attackKillFired = false;

  private stridePhase = 0;
  private lastStepHalfCycle = 0;
  private animTime = 0;
  private twitchSeed = 0;

  private stuckCheckTimer = 0;
  private lastStuckPos: Vec3Like = { x: 0, y: 4, z: 0 };

  private lastWorld: WorldInstance | null = null;
  private lastElapsedSec = 0;
  private hasUpdated = false;
  private rng: () => number = Math.random;

  constructor(callbacks?: StalkerCallbacks) {
    this.callbacks = callbacks ?? {};
    const built = buildStalkerModel();
    this.mesh = built.root;
    this.rig = built.rig;
  }

  public reset(world: WorldInstance, rng: () => number = Math.random): void {
    this.lastWorld = world;
    this.rng = rng;

    this.state = 'patrol';
    this.path = [];
    this.pathIndex = 0;

    this.hasDirectLOS = false;
    this.witnessedHideSpotId = null;
    this.lastPlayerHidingSpotId = null;
    this.hadDirectSightRecentlyTimer = 0;

    this.lastKnownPlayerPos = null;
    this.investigateTargetPos = null;
    this.investigatePriorityRadius = 0;
    this.investigateTimestamp = -Infinity;
    this.investigatePauseTimer = 0;
    this.investigateArrived = false;

    this.searchTimer = 0;
    this.patrolIdleTimer = 0;
    this.repathCooldown = 0;

    this.attackTimer = 0;
    this.attackKillFired = false;

    this.stridePhase = 0;
    this.lastStepHalfCycle = 0;
    this.animTime = 0;
    this.twitchSeed = 0;

    this.stuckCheckTimer = 0;
    this.lastElapsedSec = 0;
    this.hasUpdated = false;

    const spawnWp = this.pickSpawnWaypoint(world, rng);
    if (spawnWp) {
      const groundY =
        world.floorSlabs.length > 0 || world.slopes.length > 0
          ? resolveGroundY(
              spawnWp.x,
              spawnWp.y,
              spawnWp.z,
              world.floorSlabs,
              world.slopes,
              0.85,
            )
          : spawnWp.y;
      this.position = { x: spawnWp.x, y: groundY, z: spawnWp.z };
    } else {
      this.position = { x: 0, y: FLOOR_HEIGHT, z: -6 };
    }

    this.floor = getFloorFromY(this.position.y);
    this.yaw = 0;
    this.lastStuckPos = { ...this.position };
    this.distanceToPlayer = dist3D(this.position, PLAYER_CONFIG.spawnPosition);

    // Choose initial patrol route
    this.assignNextPatrolPath(world);
    this.syncMeshAndAnimate(0, 0);
  }

  public onSoundEvent(event: SoundEvent): void {
    if (this.state === 'attacking') return;
    if (
      this.hasUpdated &&
      this.lastElapsedSec < STALKER_CONFIG.spawnProtectionSec
    ) {
      return;
    }

    // Do not break off an active visual chase or witnessed hide hunt
    if (
      this.state === 'chase' &&
      (this.hasDirectLOS || this.witnessedHideSpotId !== null)
    ) {
      return;
    }

    const effectiveDist =
      dist2D(this.position, event.position) +
      Math.abs(this.floor - event.floor) * FLOOR_HEARING_PENALTY;

    if (effectiveDist > event.radius) return;

    // Avoid letting a tiny walk step override a major recent loud disturbance
    const eventTime = event.timestamp;
    if (
      this.state === 'investigate' &&
      event.radius < this.investigatePriorityRadius &&
      eventTime - this.investigateTimestamp < 1.5
    ) {
      return;
    }

    this.investigateTargetPos = { ...event.position };
    this.investigatePriorityRadius = event.radius;
    this.investigateTimestamp = eventTime;
    this.investigatePauseTimer = 0;
    this.investigateArrived = false;

    if (this.state === 'chase') {
      // Lost visual line of sight, but heard the player nearby — redirect chase
      this.lastKnownPlayerPos = { ...event.position };
      if (this.lastWorld) {
        this.computePathToPosition(this.lastWorld, event.position);
      }
      return;
    }

    this.state = 'investigate';
    if (this.lastWorld) {
      this.computePathToPosition(this.lastWorld, event.position);
    }
  }

  public update(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
    elapsedSec: number,
  ): void {
    const safeDt = clamp(dt, 0, MAX_DELTA_TIME);
    this.lastWorld = world;
    this.lastElapsedSec = elapsedSec;
    this.hasUpdated = true;
    this.animTime += safeDt;

    this.floor = getFloorFromY(this.position.y);
    this.distanceToPlayer = dist3D(this.position, player.position);

    // Always allow automatic door opening when walking near a closed door
    this.tryOpenNearbyDoors(world, player);

    // Attacking state: dramatic overhead windup + downward slash -> kill
    if (this.state === 'attacking') {
      this.facePosition(player.position, safeDt, 16);
      this.attackTimer += safeDt;
      if (
        this.attackTimer >= STALKER_CONFIG.attackWindupSec &&
        !this.attackKillFired
      ) {
        this.attackKillFired = true;
        this.callbacks.onPlayerKilled?.();
      }
      this.syncMeshAndAnimate(safeDt, 0);
      return;
    }

    // Spawn protection grace period: calm patrol only, never aggro/attack
    if (elapsedSec < STALKER_CONFIG.spawnProtectionSec) {
      this.hasDirectLOS = false;
      this.witnessedHideSpotId = null;
      this.lastPlayerHidingSpotId = player.hidingSpotId;
      this.hadDirectSightRecentlyTimer = 0;
      const movedSpeed = this.updatePatrol(safeDt, world);
      this.syncMeshAndAnimate(safeDt, movedSpeed);
      return;
    }

    // --- Perception & Hiding Witness Logic ---
    this.updatePerception(safeDt, world, player);

    // Check lethal attack initiation before movement
    if (this.tryStartLethalAttack(world, player)) {
      this.syncMeshAndAnimate(safeDt, 0);
      return;
    }

    // --- State Execution ---
    let movedSpeed = 0;
    switch (this.state) {
      case 'chase':
        movedSpeed = this.updateChase(safeDt, world, player);
        break;
      case 'investigate':
        movedSpeed = this.updateInvestigate(safeDt, world);
        break;
      case 'search':
        movedSpeed = this.updateSearch(safeDt, world);
        break;
      case 'patrol':
      default:
        movedSpeed = this.updatePatrol(safeDt, world);
        break;
    }

    // Re-check lethal attack right after closing distance this frame
    this.distanceToPlayer = dist3D(this.position, player.position);
    this.tryStartLethalAttack(world, player);

    this.syncMeshAndAnimate(safeDt, movedSpeed);
  }

  public getFaceWorldPosition(): Vec3Like {
    const fwdX = Math.sin(this.yaw);
    const fwdZ = Math.cos(this.yaw);
    return {
      x: this.position.x + fwdX * 0.14,
      y: this.position.y + STALKER_CONFIG.eyeHeight,
      z: this.position.z + fwdZ * 0.14,
    };
  }

  public getSnapshot(): StalkerSnapshot {
    const remainingPath =
      this.pathIndex < this.path.length
        ? this.path.slice(this.pathIndex)
        : [];
    let pathLen = computePathLength(remainingPath);
    if (remainingPath.length > 0) {
      pathLen += dist3D(this.position, remainingPath[0]);
    }

    return {
      position: { ...this.position },
      yaw: this.yaw,
      floor: this.floor,
      state: this.state,
      distanceToPlayer: this.distanceToPlayer,
      hasLineOfSight: this.hasDirectLOS,
      pathLength: pathLen,
      witnessedHideSpotId: this.witnessedHideSpotId,
    };
  }

  public setPositionForTest(pos: Vec3Like, yaw?: number): void {
    this.position = { x: pos.x, y: Math.max(0, pos.y), z: pos.z };
    this.floor = getFloorFromY(this.position.y);
    if (yaw !== undefined) {
      this.yaw = normalizeAngle(yaw);
    }
    this.lastStuckPos = { ...this.position };
    this.syncMeshAndAnimate(0, 0);
  }

  public dispose(): void {
    for (let i = 0; i < this.rig.geometries.length; i++) {
      this.rig.geometries[i].dispose();
    }
    for (let i = 0; i < this.rig.materials.length; i++) {
      this.rig.materials[i].dispose();
    }
  }

  private pickSpawnWaypoint(
    world: WorldInstance,
    rng: () => number,
  ): WaypointNode | null {
    if (world.waypoints.length === 0) return null;

    const playerStartWp = findNearestWaypoint(
      PLAYER_CONFIG.spawnPosition,
      world.waypoints,
      true,
    );

    const flagged = world.waypoints.filter(
      (wp) => wp.stalkerSpawnCandidate && (wp.floor === 2 || wp.floor === 3),
    );
    const upperFloorFallback = world.waypoints.filter(
      (wp) => wp.floor === 2 || wp.floor === 3,
    );
    const pool =
      flagged.length > 0
        ? flagged
        : upperFloorFallback.length > 0
          ? upperFloorFallback
          : world.waypoints;

    const MIN_SPAWN_EUCLIDEAN = 15.0;
    const farCandidates: WaypointNode[] = [];
    let farthestWp: WaypointNode = pool[0];
    let farthestScore = -1;

    for (let i = 0; i < pool.length; i++) {
      const candidate = pool[i];
      const euclidean = dist3D(PLAYER_CONFIG.spawnPosition, candidate);
      const path = findWaypointPath(
        playerStartWp.id,
        candidate.id,
        world.waypoints,
      );
      const length =
        path.length > 0 ? computePathLength(path) : euclidean;

      if (
        path.length > 0 &&
        length >= MIN_SPAWN_PATH_LENGTH &&
        euclidean >= MIN_SPAWN_EUCLIDEAN
      ) {
        farCandidates.push(candidate);
      }
      const score = euclidean + length * 0.5;
      if (score > farthestScore) {
        farthestScore = score;
        farthestWp = candidate;
      }
    }

    if (farCandidates.length > 0) {
      const index = Math.min(
        farCandidates.length - 1,
        Math.floor(rng() * farCandidates.length),
      );
      return farCandidates[index];
    }

    return farthestWp;
  }

  private updatePerception(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
  ): void {
    const justEnteredHide =
      player.hidingSpotId !== null &&
      player.hidingSpotId !== this.lastPlayerHidingSpotId;

    if (player.hidingSpotId === null) {
      this.witnessedHideSpotId = null;
      const sees = this.canSeePoint(
        world,
        player.position,
        player.eyePosition,
        player.flashlightOn,
      );
      this.hasDirectLOS = sees;

      if (sees) {
        this.hadDirectSightRecentlyTimer = SIGHT_MEMORY_WINDOW;
        this.lastKnownPlayerPos = { ...player.position };
        this.enterChase(world, player.position);
      } else {
        this.hadDirectSightRecentlyTimer = Math.max(
          0,
          this.hadDirectSightRecentlyTimer - dt,
        );
      }
    } else {
      // Player is currently hidden inside a wardrobe or under furniture
      if (justEnteredHide) {
        const spot = world.hideSpots.find((s) => s.id === player.hidingSpotId);
        const sawEnterSpot =
          spot !== undefined &&
          this.canSeePoint(
            world,
            spot.exitPos,
            {
              x: spot.exitPos.x,
              y: spot.exitPos.y + 1.15,
              z: spot.exitPos.z,
            },
            player.flashlightOn,
          );

        if (this.hadDirectSightRecentlyTimer > 0 || sawEnterSpot) {
          this.witnessedHideSpotId = player.hidingSpotId;
          const target = spot ? spot.exitPos : player.position;
          this.lastKnownPlayerPos = { ...target };
          this.enterChase(world, target);
        } else {
          this.witnessedHideSpotId = null;
        }
      }

      if (this.witnessedHideSpotId === player.hidingSpotId) {
        this.hasDirectLOS = true;
        const spot = world.hideSpots.find(
          (s) => s.id === this.witnessedHideSpotId,
        );
        if (spot) {
          this.lastKnownPlayerPos = { ...spot.exitPos };
        }
      } else {
        // Hidden unseen — Stalker cannot spot the player
        this.hasDirectLOS = false;
        this.hadDirectSightRecentlyTimer = 0;
      }
    }

    this.lastPlayerHidingSpotId = player.hidingSpotId;
  }

  private canSeePoint(
    world: WorldInstance,
    targetFootPos: Vec3Like,
    targetEyePos: Vec3Like,
    flashlightOn: boolean,
  ): boolean {
    const stalkerEye = this.getEyePosition();
    const maxRange =
      STALKER_CONFIG.visionRange +
      (flashlightOn ? STALKER_CONFIG.visionRangeFlashlightBonus : 0);

    const dist = dist3D(stalkerEye, targetEyePos);
    if (dist > maxRange) return false;

    if (Math.abs(this.position.y - targetFootPos.y) > 2.8) {
      return false;
    }

    const dx = targetFootPos.x - this.position.x;
    const dz = targetFootPos.z - this.position.z;
    const horizDist = Math.hypot(dx, dz);

    // Allow close-quarters peripheral awareness within 1.35m when unhidden
    if (horizDist > 1.35) {
      const fwdX = Math.sin(this.yaw);
      const fwdZ = Math.cos(this.yaw);
      const dot = (fwdX * dx + fwdZ * dz) / horizDist;
      const cosHalfFov = Math.cos(
        ((STALKER_CONFIG.visionFovDeg * 0.5) * Math.PI) / 180,
      );
      if (dot < cosHalfFov) return false;
    }

    return hasLineOfSight(stalkerEye, targetEyePos, world.colliders);
  }

  private enterChase(world: WorldInstance, targetPos: Vec3Like): void {
    const wasChasing = this.state === 'chase';
    this.state = 'chase';
    this.patrolIdleTimer = 0;
    this.investigatePauseTimer = 0;

    if (!wasChasing) {
      this.repathCooldown = 0;
      this.computePathToPosition(world, targetPos);
      this.callbacks.onPlayerSpotted?.();
    }
  }

  private tryStartLethalAttack(
    world: WorldInstance,
    player: PlayerSnapshot,
  ): boolean {
    if (this.state === 'attacking') return true;

    // Case 1: Witnessed hiding spot — pull player out and kill
    if (
      player.hidingSpotId !== null &&
      this.witnessedHideSpotId === player.hidingSpotId
    ) {
      const spot = world.hideSpots.find(
        (s) => s.id === this.witnessedHideSpotId,
      );
      const targetPos = spot ? spot.exitPos : player.position;
      const dHoriz = dist2D(this.position, targetPos);
      const dVert = Math.abs(this.position.y - targetPos.y);
      const dAnchor = spot ? dist2D(this.position, spot.anchorPos) : dHoriz;

      if (
        Math.min(dHoriz, dAnchor) <= STALKER_CONFIG.attackRange &&
        dVert < 1.3
      ) {
        this.facePosition(targetPos, 1, 100);
        const facePos = this.getFaceWorldPosition();
        if (spot) {
          this.callbacks.onPullPlayerFromHide?.(spot, facePos);
        }
        this.beginAttack(facePos);
        return true;
      }
      return false;
    }

    // Case 2: Unhidden player in close range with unobstructed line of sight
    if (player.hidingSpotId === null) {
      const dHoriz = dist2D(this.position, player.position);
      const dVert = Math.abs(this.position.y - player.position.y);
      if (dHoriz <= STALKER_CONFIG.attackRange && dVert < 1.3) {
        const clear =
          this.hasDirectLOS ||
          hasLineOfSight(
            this.getEyePosition(),
            player.eyePosition,
            world.colliders,
          );
        if (clear) {
          this.facePosition(player.position, 1, 100);
          this.beginAttack(this.getFaceWorldPosition());
          return true;
        }
      }
    }

    return false;
  }

  private beginAttack(facePos: Vec3Like): void {
    this.state = 'attacking';
    this.attackTimer = 0;
    this.attackKillFired = false;
    this.path = [];
    this.pathIndex = 0;
    this.callbacks.onAttackStart?.(facePos);
  }

  private updatePatrol(dt: number, world: WorldInstance): number {
    if (this.patrolIdleTimer > 0) {
      this.patrolIdleTimer -= dt;
      return 0;
    }

    if (this.pathIndex >= this.path.length) {
      this.patrolIdleTimer = 0.6 + this.rng() * 0.7;
      this.assignNextPatrolPath(world);
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.patrolSpeed);
  }

  private updateInvestigate(dt: number, world: WorldInstance): number {
    if (!this.investigateTargetPos) {
      this.state = 'patrol';
      this.assignNextPatrolPath(world);
      return 0;
    }

    const distToTarget = dist2D(this.position, this.investigateTargetPos);
    const sameFloor =
      Math.abs(this.position.y - this.investigateTargetPos.y) < 1.5;

    if (
      !this.investigateArrived &&
      (this.pathIndex >= this.path.length || (sameFloor && distToTarget < 1.0))
    ) {
      this.investigateArrived = true;
      this.investigatePauseTimer = STALKER_CONFIG.investigatePauseSec;
      this.path = [];
      this.pathIndex = 0;
    }

    if (this.investigateArrived) {
      this.investigatePauseTimer -= dt;
      // Slow suspicious scan left and right while pausing at sound origin
      this.yaw = normalizeAngle(
        this.yaw + Math.sin(this.animTime * 2.1) * 0.85 * dt,
      );
      if (this.investigatePauseTimer <= 0) {
        this.enterSearch(world, this.investigateTargetPos);
      }
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.investigateSpeed);
  }

  private updateChase(
    dt: number,
    world: WorldInstance,
    player: PlayerSnapshot,
  ): number {
    let chaseTarget: Vec3Like | null = null;

    if (this.witnessedHideSpotId !== null) {
      const spot = world.hideSpots.find(
        (s) => s.id === this.witnessedHideSpotId,
      );
      chaseTarget = spot ? spot.exitPos : this.lastKnownPlayerPos;
    } else if (this.hasDirectLOS && player.hidingSpotId === null) {
      chaseTarget = player.position;
      this.lastKnownPlayerPos = { ...player.position };
    } else {
      chaseTarget = this.lastKnownPlayerPos;
    }

    if (!chaseTarget) {
      this.enterSearch(world, this.position);
      return 0;
    }

    const sameFloor = Math.abs(this.position.y - chaseTarget.y) < 0.9;
    const horizDist = dist2D(this.position, chaseTarget);

    // Direct close-range pursuit on the same floor when unobstructed
    const canDirectPursue =
      sameFloor &&
      (horizDist < DIRECT_CHASE_RANGE || this.pathIndex >= this.path.length) &&
      (this.hasDirectLOS ||
        this.witnessedHideSpotId !== null ||
        hasLineOfSight(
          this.getEyePosition(),
          { x: chaseTarget.x, y: chaseTarget.y + 1.1, z: chaseTarget.z },
          world.colliders,
        ));

    if (canDirectPursue) {
      const moved = this.moveTowardPoint(
        chaseTarget,
        STALKER_CONFIG.chaseSpeed,
        dt,
        world,
        STALKER_CONFIG.radius,
      );
      if (
        !this.hasDirectLOS &&
        this.witnessedHideSpotId === null &&
        dist2D(this.position, chaseTarget) < 0.85
      ) {
        this.enterSearch(world, chaseTarget);
      }
      return moved;
    }

    // Periodic A* repathing while actively chasing
    this.repathCooldown -= dt;
    if (
      this.repathCooldown <= 0 &&
      (this.hasDirectLOS || this.witnessedHideSpotId !== null)
    ) {
      this.repathCooldown = REPATH_CHASE_INTERVAL;
      this.computePathToPosition(world, chaseTarget);
    }

    if (this.pathIndex >= this.path.length) {
      if (this.hasDirectLOS || this.witnessedHideSpotId !== null) {
        this.computePathToPosition(world, chaseTarget);
        return this.moveTowardPoint(
          chaseTarget,
          STALKER_CONFIG.chaseSpeed,
          dt,
          world,
          STALKER_CONFIG.radius,
        );
      }
      this.enterSearch(world, chaseTarget);
      return 0;
    }

    return this.followPath(dt, world, STALKER_CONFIG.chaseSpeed);
  }

  private enterSearch(world: WorldInstance, originPos: Vec3Like): void {
    this.state = 'search';
    this.searchTimer = STALKER_CONFIG.searchDurationSec;
    this.investigateTargetPos = null;
    this.assignLocalSearchPath(world, originPos);
  }

  private updateSearch(dt: number, world: WorldInstance): number {
    this.searchTimer -= dt;
    if (this.searchTimer <= 0) {
      this.state = 'patrol';
      this.lastKnownPlayerPos = null;
      this.assignNextPatrolPath(world);
      return 0;
    }

    if (this.pathIndex >= this.path.length) {
      this.assignLocalSearchPath(
        world,
        this.lastKnownPlayerPos ?? this.position,
      );
    }

    return this.followPath(dt, world, STALKER_CONFIG.searchSpeed);
  }

  private followPath(dt: number, world: WorldInstance, speed: number): number {
    if (this.pathIndex >= this.path.length) return 0;

    let targetWp = this.path[this.pathIndex];
    while (
      this.pathIndex < this.path.length &&
      dist2D(this.position, targetWp) < WAYPOINT_REACH_DIST &&
      Math.abs(this.position.y - targetWp.y) < 1.35
    ) {
      this.pathIndex++;
      if (this.pathIndex < this.path.length) {
        targetWp = this.path[this.pathIndex];
      }
    }

    if (this.pathIndex >= this.path.length) return 0;

    // Use a slightly slimmed radius on authored centerline waypoints so narrow
    // doorways and stair railings never snag the Stalker while still blocking walls.
    const movedSpeed = this.moveTowardPoint(
      targetWp,
      speed,
      dt,
      world,
      0.32,
    );

    // Stuck recovery guard
    this.stuckCheckTimer += dt;
    if (this.stuckCheckTimer >= 0.9) {
      const progress = dist3D(this.position, this.lastStuckPos);
      this.lastStuckPos = { ...this.position };
      this.stuckCheckTimer = 0;

      if (progress < 0.1) {
        if (this.pathIndex + 1 < this.path.length) {
          this.pathIndex++;
        } else {
          this.assignNextPatrolPath(world);
        }
      }
    }

    return movedSpeed;
  }

  private moveTowardPoint(
    target: Vec3Like,
    speed: number,
    dt: number,
    world: WorldInstance,
    collisionRadius: number,
  ): number {
    const dx = target.x - this.position.x;
    const dz = target.z - this.position.z;
    const horizDist = Math.hypot(dx, dz);

    if (horizDist < 1e-4) return 0;

    this.facePosition(target, dt, 10);

    const step = Math.min(horizDist, speed * dt);
    const nextX = this.position.x + (dx / horizDist) * step;
    const nextZ = this.position.z + (dz / horizDist) * step;

    const resolved =
      world.colliders.length > 0
        ? resolveCylinderCollisions(
            { x: nextX, y: this.position.y, z: nextZ },
            collisionRadius,
            STALKER_CONFIG.height,
            world.colliders,
            3,
          )
        : { x: nextX, y: this.position.y, z: nextZ };

    let nextY = this.position.y;
    if (world.floorSlabs.length > 0 || world.slopes.length > 0) {
      nextY = resolveGroundY(
        resolved.x,
        this.position.y,
        resolved.z,
        world.floorSlabs,
        world.slopes,
        0.85,
      );
    } else if (horizDist > 1e-4) {
      const frac = clamp(step / horizDist, 0, 1);
      nextY = lerp(this.position.y, target.y, frac);
    }

    const actualMoved = Math.hypot(
      resolved.x - this.position.x,
      resolved.z - this.position.z,
    );

    this.position.x = resolved.x;
    this.position.y = Math.max(0, nextY);
    this.position.z = resolved.z;
    this.floor = getFloorFromY(this.position.y);

    return dt > 0 ? actualMoved / dt : 0;
  }

  private facePosition(target: Vec3Like, dt: number, turnRate: number): void {
    const dx = target.x - this.position.x;
    const dz = target.z - this.position.z;
    if (dx * dx + dz * dz < 1e-6) return;

    const desiredYaw = Math.atan2(dx, dz);
    const diff = normalizeAngle(desiredYaw - this.yaw);
    const t = dt >= 1 ? 1 : 1 - Math.exp(-turnRate * dt);
    this.yaw = normalizeAngle(this.yaw + diff * t);
  }

  private tryOpenNearbyDoors(
    world: WorldInstance,
    player: PlayerSnapshot,
  ): void {
    const stalkerCenter: Vec3Like = {
      x: this.position.x,
      y: this.position.y + STALKER_CONFIG.height * 0.5,
      z: this.position.z,
    };

    for (let i = 0; i < world.doors.length; i++) {
      const door = world.doors[i];
      if (door.isOpen) continue;

      const doorFloorY = (door.floor - 1) * FLOOR_HEIGHT;
      if (Math.abs(this.position.y - doorFloorY) > 1.8) continue;

      const dFeet = dist3D(this.position, door.centerPos);
      const dCenter = dist3D(stalkerCenter, door.centerPos);
      if (Math.min(dFeet, dCenter) < STALKER_CONFIG.doorOpenDistance) {
        world.setDoorOpen(door.id, true);
        const distPlayer = dist3D(door.centerPos, player.position);
        this.callbacks.onDoorOpened?.(door, distPlayer);
      }
    }
  }

  private computePathToPosition(world: WorldInstance, targetPos: Vec3Like): void {
    if (world.waypoints.length === 0) {
      this.path = [];
      this.pathIndex = 0;
      return;
    }

    const startWp = findNearestWaypoint(this.position, world.waypoints, true);
    const goalWp = findNearestWaypoint(targetPos, world.waypoints, true);
    const computed = findWaypointPath(startWp.id, goalWp.id, world.waypoints);

    this.path = computed;
    this.pathIndex = 0;

    // Avoid backtracking slightly to startWp when already closer to the next node
    if (
      this.path.length >= 2 &&
      dist2D(this.position, this.path[0]) < 0.85
    ) {
      this.pathIndex = 1;
    }
  }

  private assignNextPatrolPath(world: WorldInstance): void {
    if (world.waypoints.length === 0) {
      this.path = [];
      this.pathIndex = 0;
      return;
    }

    const startWp = findNearestWaypoint(this.position, world.waypoints, true);
    const farNodes = world.waypoints.filter(
      (wp) => wp.id !== startWp.id && dist3D(this.position, wp) >= 7.5,
    );
    const pool = farNodes.length > 0 ? farNodes : world.waypoints;

    for (let attempt = 0; attempt < 6; attempt++) {
      const pick =
        pool[Math.min(pool.length - 1, Math.floor(this.rng() * pool.length))];
      const computed = findWaypointPath(startWp.id, pick.id, world.waypoints);
      if (computed.length >= 2) {
        this.path = computed;
        this.pathIndex = 1;
        return;
      }
    }

    this.path = [startWp];
    this.pathIndex = 0;
  }

  private assignLocalSearchPath(
    world: WorldInstance,
    originPos: Vec3Like,
  ): void {
    if (world.waypoints.length === 0) return;

    const currentWp = findNearestWaypoint(this.position, world.waypoints, true);
    const nearby = world.waypoints.filter(
      (wp) =>
        wp.id !== currentWp.id &&
        Math.abs(wp.y - originPos.y) < 1.8 &&
        dist2D(wp, originPos) <= 8.5,
    );

    const pool = nearby.length > 0 ? nearby : world.waypoints;
    const pick =
      pool[Math.min(pool.length - 1, Math.floor(this.rng() * pool.length))];
    const computed = findWaypointPath(currentWp.id, pick.id, world.waypoints);

    this.path = computed;
    this.pathIndex = computed.length >= 2 ? 1 : 0;
  }

  private getEyePosition(): Vec3Like {
    return {
      x: this.position.x,
      y: this.position.y + STALKER_CONFIG.eyeHeight,
      z: this.position.z,
    };
  }

  private syncMeshAndAnimate(dt: number, movedSpeed: number): void {
    this.mesh.position.set(this.position.x, this.position.y, this.position.z);
    this.mesh.rotation.set(0, this.yaw, 0);

    const { rig } = this;

    // --- Attacking Animation: Dramatic overhead windup + vicious downward slash ---
    if (this.state === 'attacking') {
      const p = clamp(
        this.attackTimer / STALKER_CONFIG.attackWindupSec,
        0,
        1,
      );

      rig.eyeMaterial.emissiveIntensity = 3.8;
      rig.leftLegPivot.rotation.x = -0.22;
      rig.rightLegPivot.rotation.x = 0.28;

      if (p < 0.52) {
        // Overhead windup
        const w = p / 0.52;
        const eased = 1 - Math.pow(1 - w, 2);
        rig.pelvisPivot.position.y = 0.94 + eased * 0.05;
        rig.pelvisPivot.rotation.x = lerp(0.18, -0.2, eased);
        rig.pelvisPivot.rotation.y = lerp(0, -0.24, eased);

        rig.rightArmPivot.rotation.x = lerp(-0.9, -2.78, eased);
        rig.rightArmPivot.rotation.z = lerp(0, -0.22, eased);
        rig.rightForearmPivot.rotation.x = lerp(-0.45, -0.28, eased);

        rig.leftArmPivot.rotation.x = lerp(-0.4, -1.15, eased);
        rig.leftForearmPivot.rotation.x = -0.5;

        rig.headPivot.rotation.set(-0.18 * eased, 0.14 * eased, 0.22 * eased);
      } else {
        // Explosive downward slash
        const s = (p - 0.52) / 0.48;
        const slashCurve = s * s * (3 - 2 * s);
        rig.pelvisPivot.position.y = 0.99 - slashCurve * 0.1;
        rig.pelvisPivot.rotation.x = lerp(-0.2, 0.36, slashCurve);
        rig.pelvisPivot.rotation.y = lerp(-0.24, 0.3, slashCurve);

        rig.rightArmPivot.rotation.x = lerp(-2.78, -0.2, slashCurve);
        rig.rightArmPivot.rotation.z = lerp(-0.22, 0.14, slashCurve);
        rig.rightForearmPivot.rotation.x = lerp(-0.28, -0.65, slashCurve);

        rig.leftArmPivot.rotation.x = lerp(-1.15, -0.4, slashCurve);
        rig.leftForearmPivot.rotation.x = -0.6;

        rig.headPivot.rotation.set(0.16 * slashCurve, -0.1 * slashCurve, -0.26 * slashCurve);
      }
      return;
    }

    // --- Locomotion Stride & Footstep Cadence ---
    const isMoving = movedSpeed > 0.15;
    if (isMoving) {
      const cadence = 2.4 + movedSpeed * 1.45;
      this.stridePhase += cadence * dt;

      const halfCycle = Math.floor(this.stridePhase / Math.PI);
      if (halfCycle > this.lastStepHalfCycle) {
        this.lastStepHalfCycle = halfCycle;
        this.callbacks.onFootstep?.({ ...this.position }, this.floor);
      }
    }

    const speedRatio = clamp(movedSpeed / STALKER_CONFIG.chaseSpeed, 0, 1);
    const legAmp = isMoving ? 0.26 + speedRatio * 0.34 : 0;
    const strideSin = Math.sin(this.stridePhase);
    const strideBob = isMoving ? Math.abs(Math.sin(this.stridePhase)) * 0.045 : 0;

    const blend = dt > 0 ? 1 - Math.exp(-12 * dt) : 1;

    rig.leftLegPivot.rotation.x = lerp(
      rig.leftLegPivot.rotation.x,
      strideSin * legAmp,
      blend,
    );
    rig.rightLegPivot.rotation.x = lerp(
      rig.rightLegPivot.rotation.x,
      -strideSin * legAmp,
      blend,
    );

    // Coat flare & sway with movement
    rig.coatBackPivot.rotation.x = lerp(
      rig.coatBackPivot.rotation.x,
      -0.06 - speedRatio * 0.22 - Math.abs(strideSin) * 0.08,
      blend,
    );
    rig.coatLeftPivot.rotation.z = lerp(
      rig.coatLeftPivot.rotation.z,
      0.06 + strideSin * 0.07 * speedRatio,
      blend,
    );
    rig.coatRightPivot.rotation.z = lerp(
      rig.coatRightPivot.rotation.z,
      -0.06 - strideSin * 0.07 * speedRatio,
      blend,
    );

    // Torso predatory hunch
    const targetHunch =
      this.state === 'chase'
        ? 0.28
        : this.state === 'investigate'
          ? 0.2
          : 0.14;
    rig.pelvisPivot.position.y = lerp(
      rig.pelvisPivot.position.y,
      0.94 + strideBob,
      blend,
    );
    rig.pelvisPivot.rotation.x = lerp(
      rig.pelvisPivot.rotation.x,
      targetHunch,
      blend,
    );
    rig.pelvisPivot.rotation.y = lerp(
      rig.pelvisPivot.rotation.y,
      isMoving ? strideSin * 0.08 : 0,
      blend,
    );
    rig.pelvisPivot.rotation.z = lerp(
      rig.pelvisPivot.rotation.z,
      isMoving ? Math.cos(this.stridePhase) * 0.035 : 0,
      blend,
    );

    // Arms & Cleaver posture per state
    const leftArmTargetX =
      this.state === 'chase'
        ? -0.65 - strideSin * 0.42
        : -0.1 - strideSin * legAmp * 0.7;
    rig.leftArmPivot.rotation.x = lerp(
      rig.leftArmPivot.rotation.x,
      leftArmTargetX,
      blend,
    );
    rig.leftForearmPivot.rotation.x = lerp(
      rig.leftForearmPivot.rotation.x,
      this.state === 'chase' ? -0.65 : -0.25,
      blend,
    );

    const rightArmTargetX =
      this.state === 'chase'
        ? -1.12 + strideSin * 0.2
        : this.state === 'investigate'
          ? -0.58 + strideSin * 0.12
          : this.state === 'search'
            ? -0.45 + Math.sin(this.animTime * 2.4) * 0.1
            : -0.28 + strideSin * legAmp * 0.45;
    rig.rightArmPivot.rotation.x = lerp(
      rig.rightArmPivot.rotation.x,
      rightArmTargetX,
      blend,
    );
    rig.rightArmPivot.rotation.z = lerp(rig.rightArmPivot.rotation.z, 0, blend);
    rig.rightForearmPivot.rotation.x = lerp(
      rig.rightForearmPivot.rotation.x,
      this.state === 'chase' ? -0.45 : -0.35,
      blend,
    );

    // Eye glow intensity scales with threat state (vivid crimson >= 2.6 even in patrol)
    const targetEmissive =
      this.state === 'chase'
        ? 3.3
        : this.state === 'investigate' || this.state === 'search'
          ? 2.9
          : 2.6;
    rig.eyeMaterial.emissiveIntensity = lerp(
      rig.eyeMaterial.emissiveIntensity,
      targetEmissive,
      blend,
    );

    // Head animation: erratic twitch during `search`, eerie locked stare during `chase`
    if (this.state === 'search') {
      this.twitchSeed += dt;
      const snapPulse =
        Math.sin(this.twitchSeed * 19.0) * Math.sin(this.twitchSeed * 7.3);
      const sharpTwitch = snapPulse > 0.65 ? (snapPulse - 0.65) * 1.35 : 0;
      const headYaw =
        Math.sin(this.animTime * 2.6) * 0.48 +
        Math.sin(this.animTime * 13.7) * 0.14;
      const headRoll =
        Math.cos(this.animTime * 3.1) * 0.18 +
        (Math.sin(this.animTime * 23.0) > 0 ? sharpTwitch : -sharpTwitch);
      const headPitch = Math.sin(this.animTime * 4.2) * 0.1;

      rig.headPivot.rotation.set(headPitch, headYaw, headRoll);
    } else if (this.state === 'chase') {
      rig.headPivot.rotation.x = lerp(rig.headPivot.rotation.x, -0.14, blend);
      rig.headPivot.rotation.y = lerp(rig.headPivot.rotation.y, 0, blend);
      rig.headPivot.rotation.z = lerp(
        rig.headPivot.rotation.z,
        Math.sin(this.animTime * 9.5) * 0.08,
        blend,
      );
    } else {
      rig.headPivot.rotation.x = lerp(rig.headPivot.rotation.x, -0.05, blend);
      rig.headPivot.rotation.y = lerp(
        rig.headPivot.rotation.y,
        Math.sin(this.animTime * 1.4) * 0.18,
        blend,
      );
      rig.headPivot.rotation.z = lerp(
        rig.headPivot.rotation.z,
        Math.sin(this.animTime * 0.9) * 0.06,
        blend,
      );
    }
  }
}
