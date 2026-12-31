import * as THREE from 'three';
import type {
  BoardedShortcutRig,
  BreakerBoxRig,
  ColliderBox,
  CourtyardEscapeState,
  CourtyardExitRig,
  DisplayCaseRig,
  DoorObject,
  DrawerObject,
  EscapeChuteRig,
  ExitDoorRig,
  ExitLocksState,
  FloorSlab,
  GlassHazardZone,
  GraphicsQuality,
  HideSpot,
  ItemSpawnSpot,
  PlankBridgeRig,
  SafeRig,
  SealedCrateRig,
  SecretBookcaseRig,
  SewerExitRig,
  SewerGateRig,
  SlopeZone,
  SteamValveRig,
  Vec3Like,
  WaypointNode,
  WellRig,
  WorldInstance,
} from '../core/types.ts';
import { clamp, lerp } from '../core/math.ts';
import {
  buildManorLayoutData,
  type ManorLayoutData,
} from './layoutData.ts';
import {
  createManorMaterials,
  createManorTextures,
  type ManorMaterialSet,
  type ManorTextureSet,
} from './textures.ts';
import {
  buildStaticWorldGeometry,
  mergeGroupChildrenByMaterial,
  smoothstep,
  StaticGeometryBatcher,
} from './builders/geometryBatcher.ts';
import {
  addAtmosphericLights,
  createDustMotesSystem,
  type VirtualLampLight,
} from './builders/atmosphere.ts';
import {
  buildBedHideSpot,
  buildBoardedShortcutRig,
  buildBreakerBoxRig,
  buildCourtyardExitRig,
  buildDisplayCaseRig,
  buildDrawerObject,
  buildEscapeChuteRig,
  buildExitDoorRig,
  buildInteriorDoor,
  buildPlankBridgeRig,
  buildSafeRig,
  buildSealedCrateRig,
  buildSecretBookcaseRig,
  buildSewerExitRig,
  buildSewerGateRig,
  buildSteamValveRig,
  buildUnderFurnitureHideSpot,
  buildWardrobeHideSpot,
  buildWellRig,
} from './builders/interactiveRigs.ts';

export class ManorWorld implements WorldInstance {
  readonly root: THREE.Group;
  readonly floorSlabs: FloorSlab[];
  readonly slopes: SlopeZone[];
  readonly colliders: ColliderBox[];
  readonly doors: DoorObject[];
  readonly drawers: DrawerObject[];
  readonly hideSpots: HideSpot[];
  readonly itemSpawns: ItemSpawnSpot[];
  readonly waypoints: WaypointNode[];
  readonly exitRig: ExitDoorRig;
  readonly breakerRig: BreakerBoxRig;
  readonly crateRig: SealedCrateRig;
  readonly secretBookcase: SecretBookcaseRig;
  readonly secretDoors: SecretBookcaseRig[];
  readonly boardedShortcuts: BoardedShortcutRig[];
  readonly chuteRig: EscapeChuteRig;
  readonly chuteRigs: EscapeChuteRig[];
  readonly steamValveRig: SteamValveRig;
  readonly sewerGateRig: SewerGateRig;
  readonly sewerExitRig: SewerExitRig;
  readonly wellRig: WellRig;
  readonly safeRig: SafeRig;
  readonly plankBridgeRig: PlankBridgeRig;
  readonly displayCaseRig: DisplayCaseRig;
  readonly courtyardExitRig: CourtyardExitRig;
  readonly glassHazards: GlassHazardZone[];

  private readonly textures: ManorTextureSet;
  private readonly materials: ManorMaterialSet;
  private readonly colliderById: Map<string, ColliderBox>;
  private readonly doorById: Map<string, DoorObject>;
  private readonly drawerById: Map<string, DrawerObject>;
  private readonly clockPendulumPivot: THREE.Group;

  private readonly virtualLights: VirtualLampLight[];
  private readonly lightPool: THREE.PointLight[];
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly ambientLight: THREE.AmbientLight;
  private readonly foyerLampRef: VirtualLampLight;
  private readonly breakerLampRef: VirtualLampLight;
  private readonly foyerBulbMat: THREE.MeshStandardMaterial;
  private readonly foyerHaloMat: THREE.SpriteMaterial;
  private readonly fixtureMaterials: THREE.Material[];
  private readonly dustPoints: THREE.Points;
  private readonly dustBasePositions: Float32Array;
  private readonly dustPhases: Float32Array;
  private readonly savedBumpMaps = new Map<THREE.MeshStandardMaterial, THREE.Texture | null>();
  private qualityProfile: GraphicsQuality = 'medium';
  private dustUpdateAccum = 0;
  private lightSyncAccum = 0;

  private elapsedTime = 0;
  private crateOpened = false;
  private crateOpenProgress = 0;
  private breakerPowerOn = false;
  private breakerLeverProgress = 0;
  private exitShutterTarget = false;
  private exitShutterProgress = 0;
  private exitDoorOpened = false;
  private exitDoorProgress = 0;

  constructor(scene?: THREE.Scene, layout: ManorLayoutData = buildManorLayoutData()) {
    this.root = new THREE.Group();
    this.root.name = 'hollow_manor_world';

    this.textures = createManorTextures();
    this.materials = createManorMaterials(this.textures);

    this.floorSlabs = layout.floorSlabs.map((s) => ({ ...s }));
    this.slopes = layout.slopes.map((s) => ({ ...s }));
    this.colliders = layout.staticColliders.map((c) => ({ ...c }));
    this.itemSpawns = layout.itemSpawns.map((s) => ({
      ...s,
      allowedItems: [...s.allowedItems],
      position: { ...s.position },
    }));
    this.waypoints = layout.waypoints.map((w) => ({
      ...w,
      neighbors: [...w.neighbors],
    }));
    this.glassHazards = layout.glassHazards.map((g) => ({ ...g }));

    this.colliderById = new Map(this.colliders.map((c) => [c.id, c]));

    // Build merged static geometry (0 shadow casting — cold pale Granny lighting!)
    const batcher = new StaticGeometryBatcher();
    buildStaticWorldGeometry(batcher, layout);
    this.root.add(batcher.buildMeshes(this.materials));

    // Build dynamic interior doors
    this.doors = layout.doors.map((def) => {
      const door = buildInteriorDoor(def, this.materials);
      this.root.add(door.pivot);
      return door;
    });
    this.doorById = new Map(this.doors.map((d) => [d.id, d]));

    // Build dynamic openable drawers
    this.drawers = layout.drawers.map((def) => {
      const drawer = buildDrawerObject(def, this.materials);
      this.root.add(drawer.mesh);
      return drawer;
    });
    this.drawerById = new Map(this.drawers.map((d) => [d.id, d]));

    // Build hiding spots
    const bedMaterials: THREE.Material[] = [];
    this.hideSpots = layout.hideSpots.map((def) => {
      const spot =
        def.type === 'wardrobe'
          ? buildWardrobeHideSpot(def, this.materials)
          : def.type === 'bed'
            ? buildBedHideSpot(def, this.materials, bedMaterials)
            : buildUnderFurnitureHideSpot(def, this.materials);
      this.root.add(spot.mesh);
      return spot;
    });

    // Stage 3 & Stage 4 interactive rig extra materials tracked for full GPU disposal
    const rigExtraMats: THREE.Material[] = [];

    // Core interactive puzzle rigs
    this.exitRig = buildExitDoorRig(layout.exitDoorPos, this.materials);
    this.root.add(this.exitRig.group);

    this.breakerRig = buildBreakerBoxRig(layout.breakerBoxPos, this.materials, rigExtraMats);
    this.root.add(this.breakerRig.group);

    this.crateRig = buildSealedCrateRig(
      layout.sealedCratePos,
      layout.sealedCrateKeyAnchor,
      this.materials
    );
    this.root.add(this.crateRig.group);

    this.secretDoors = layout.secretDoors.map((def) => {
      const rig = buildSecretBookcaseRig(def, this.materials);
      this.root.add(rig.pivot);
      return rig;
    });
    this.secretBookcase = this.secretDoors[0];

    this.boardedShortcuts = layout.boardedShortcuts.map((def) => {
      const rig = buildBoardedShortcutRig(def, this.materials);
      this.root.add(rig.group);
      return rig;
    });

    this.chuteRigs = layout.escapeChutes.map((def) => {
      const rig = buildEscapeChuteRig(def, this.materials, rigExtraMats);
      this.root.add(rig.group);
      return rig;
    });
    this.chuteRig = this.chuteRigs[0];

    this.steamValveRig = buildSteamValveRig(
      layout.steamValvePos,
      layout.steamBarrierPos,
      this.materials,
      rigExtraMats
    );
    this.root.add(this.steamValveRig.group);

    this.sewerGateRig = buildSewerGateRig(layout.sewerGatePos, this.materials);
    this.root.add(this.sewerGateRig.group);

    this.sewerExitRig = buildSewerExitRig(layout.sewerExitPos, this.materials, rigExtraMats);
    this.root.add(this.sewerExitRig.group);

    // Stage 4 New Rigs: Backyard Well, B1 Safe, 3F Plank Bridge, 2F Display Case, Backyard Iron Gate (Ending C)
    this.wellRig = buildWellRig(layout.wellPos, this.materials);
    this.root.add(this.wellRig.group);

    this.safeRig = buildSafeRig(layout.safePos, this.materials);
    this.root.add(this.safeRig.group);

    this.plankBridgeRig = buildPlankBridgeRig(
      layout.plankBridgePos,
      layout.plankBridgeSlab,
      this.materials
    );
    this.root.add(this.plankBridgeRig.group);

    this.displayCaseRig = buildDisplayCaseRig(layout.displayCasePos, this.materials, rigExtraMats);
    this.root.add(this.displayCaseRig.group);

    this.courtyardExitRig = buildCourtyardExitRig(
      layout.courtyardExitPos,
      this.materials,
      rigExtraMats
    );
    this.root.add(this.courtyardExitRig.group);

    // Animated swinging brass pendulum on 1F North Foyer Grandfather Clock (-3.05, 1.72, -9.2)
    this.clockPendulumPivot = new THREE.Group();
    this.clockPendulumPivot.position.set(-3.05, 1.72, -9.2);
    const pendRod = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.72, 0.02), this.materials.brass);
    pendRod.position.y = -0.36;
    const pendBob = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 12), this.materials.brass);
    pendBob.rotation.x = Math.PI * 0.5;
    pendBob.position.y = -0.74;
    this.clockPendulumPivot.add(pendRod, pendBob);
    mergeGroupChildrenByMaterial(this.clockPendulumPivot, false, false);
    this.root.add(this.clockPendulumPivot);

    // Pale moon disc high in the night sky above the enclosed Backyard!
    const moonMat = new THREE.MeshBasicMaterial({ color: 0xdcebf7, fog: false });
    rigExtraMats.push(moonMat);
    const moonMesh = new THREE.Mesh(new THREE.CircleGeometry(2.8, 20), moonMat);
    moonMesh.position.set(-10, 22, -48);
    this.root.add(moonMesh);

    // Cold-Pale Zero-Shadow Atmospheric Lighting
    const {
      virtualLights,
      lightPool,
      hemiLight,
      ambientLight,
      foyerLampRef,
      breakerLampRef,
      foyerBulbMat,
      foyerHaloMat,
      extraMaterials,
    } = addAtmosphericLights(
      this.root,
      this.materials,
      this.textures,
      layout.breakerBoxPos
    );
    this.virtualLights = virtualLights;
    this.lightPool = lightPool;
    this.hemiLight = hemiLight;
    this.ambientLight = ambientLight;
    this.foyerLampRef = foyerLampRef;
    this.breakerLampRef = breakerLampRef;
    this.foyerBulbMat = foyerBulbMat;
    this.foyerHaloMat = foyerHaloMat;

    for (const door of this.doors) {
      this.syncDoorCollider(door);
    }
    this.syncPooledLights({ x: 0, y: 1.6, z: 10.2 });

    // Cache original bumpMaps for low-tier quality toggle
    for (const mat of Object.values(this.materials)) {
      if (mat instanceof THREE.MeshStandardMaterial && mat.bumpMap) {
        this.savedBumpMaps.set(mat, mat.bumpMap);
      }
    }

    // Floating dust motes across all 4 floors + Backyard
    const dust = createDustMotesSystem(this.textures.dustMote);
    this.dustPoints = dust.points;
    this.dustBasePositions = dust.basePositions;
    this.dustPhases = dust.phases;
    this.root.add(this.dustPoints);

    this.fixtureMaterials = [...extraMaterials, ...bedMaterials, ...rigExtraMats, dust.material];

    // Cold-pale Granny overcast mist & slate-blue night background
    if (scene) {
      scene.background = new THREE.Color(0x141d26);
      scene.fog = new THREE.FogExp2(0x141d26, 0.042);
      scene.add(this.root);
    }
  }

  setQualityProfile(quality: GraphicsQuality): void {
    this.qualityProfile = quality;
    const enableBump = quality !== 'low';
    for (const [mat, origBump] of this.savedBumpMaps.entries()) {
      const targetBump = enableBump ? origBump : null;
      if (mat.bumpMap !== targetBump) {
        mat.bumpMap = targetBump;
        mat.needsUpdate = true;
      }
    }
    this.dustPoints.visible = quality !== 'low';

    // 1 pooled cold lamp on low quality, 2 on medium/high (0 shadows across all tiers!)
    const maxActiveLights = quality === 'low' ? 1 : this.lightPool.length;
    for (let i = 0; i < this.lightPool.length; i++) {
      this.lightPool[i].visible = i < maxActiveLights;
      if (!this.lightPool[i].visible) {
        this.lightPool[i].intensity = 0;
      }
    }

    this.hemiLight.intensity = quality === 'low' ? 1.32 : 1.18;
    this.ambientLight.intensity = quality === 'low' ? 0.44 : 0.34;
    this.lightSyncAccum = 99;
  }

  private syncPooledLights(focusPos: Vec3Like): void {
    const activeCount = this.qualityProfile === 'low' ? 1 : this.lightPool.length;
    const lamps = this.virtualLights;
    const n = lamps.length;

    let idx0 = -1;
    let idx1 = -1;
    let s0 = Infinity;
    let s1 = Infinity;

    for (let i = 0; i < n; i++) {
      const p = lamps[i].position;
      const dx = p.x - focusPos.x;
      const dy = (p.y - focusPos.y) * 2.5;
      const dz = p.z - focusPos.z;
      const score = dx * dx + dy * dy + dz * dz;
      if (score < s0) {
        s1 = s0;
        idx1 = idx0;
        s0 = score;
        idx0 = i;
      } else if (score < s1) {
        s1 = score;
        idx1 = i;
      }
    }

    const picked = [idx0, idx1];
    for (let i = 0; i < this.lightPool.length; i++) {
      const pl = this.lightPool[i];
      const lampIdx = i < activeCount ? picked[i] : -1;
      if (lampIdx >= 0) {
        const lamp = lamps[lampIdx];
        pl.visible = true;
        pl.position.set(lamp.position.x, lamp.position.y, lamp.position.z);
        pl.color.setHex(lamp.color);
        pl.intensity = lamp.baseIntensity * lamp.intensityScale;
        pl.distance = lamp.distance;
        pl.decay = lamp.decay;
      } else {
        pl.visible = false;
        pl.intensity = 0;
      }
    }
  }

  update(dt: number, focusPos?: Vec3Like): void {
    const step = clamp(dt, 0, 0.1);
    this.elapsedTime += step;

    const t = this.elapsedTime;
    const flickerWave =
      0.88 +
      0.08 * Math.sin(t * 7.3) +
      0.05 * Math.sin(t * 23.7) +
      (Math.sin(t * 3.1) > 0.965 ? -0.34 : 0);
    const bulbScale = clamp(flickerWave, 0.5, 1.06);
    this.foyerLampRef.intensityScale = bulbScale;
    this.foyerBulbMat.emissiveIntensity = 1.9 * bulbScale;
    this.foyerHaloMat.opacity = 0.34 * bulbScale;
    this.lightSyncAccum += step;
    if (this.lightSyncAccum >= 0.1) {
      this.lightSyncAccum = 0;
      this.syncPooledLights(focusPos ?? { x: 0, y: 1.6, z: 10.2 });
    }

    if (this.dustPoints.visible) {
      this.dustUpdateAccum += step;
      if (this.dustUpdateAccum >= 0.045) {
        this.dustUpdateAccum = 0;
        const posAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const base = this.dustBasePositions;
        const phases = this.dustPhases;
        const count = phases.length;
        for (let i = 0; i < count; i++) {
          const p = phases[i];
          const idx = i * 3;
          arr[idx] = base[idx] + Math.sin(t * 0.28 + p) * 0.18;
          arr[idx + 1] = base[idx + 1] + Math.cos(t * 0.21 + p * 1.3) * 0.14;
          arr[idx + 2] = base[idx + 2] + Math.sin(t * 0.24 + p * 0.7) * 0.18;
        }
        posAttr.needsUpdate = true;
      }
    }

    const doorSpeed = 3.6;
    for (const door of this.doors) {
      const target = door.isOpen ? 1 : 0;
      if (door.openProgress !== target) {
        const delta = target - door.openProgress;
        const maxMove = doorSpeed * step;
        door.openProgress =
          Math.abs(delta) <= maxMove ? target : door.openProgress + Math.sign(delta) * maxMove;
        door.pivot.rotation.y = lerp(door.closedYaw, door.openYaw, smoothstep(door.openProgress));
        this.syncDoorCollider(door);
      }
    }

    const drawerSpeed = 4.2;
    for (const dr of this.drawers) {
      const target = dr.isOpen ? 1 : 0;
      if (dr.openProgress !== target) {
        const delta = target - dr.openProgress;
        const maxMove = drawerSpeed * step;
        dr.openProgress =
          Math.abs(delta) <= maxMove ? target : dr.openProgress + Math.sign(delta) * maxMove;
        const eased = smoothstep(dr.openProgress);
        dr.mesh.position.set(
          dr.closedPos.x + dr.openOffset.x * eased,
          dr.closedPos.y + dr.openOffset.y * eased,
          dr.closedPos.z + dr.openOffset.z * eased
        );
      }
    }

    const crateTarget = this.crateOpened ? 1 : 0;
    if (this.crateOpenProgress !== crateTarget) {
      const delta = crateTarget - this.crateOpenProgress;
      const maxMove = 3.0 * step;
      this.crateOpenProgress =
        Math.abs(delta) <= maxMove
          ? crateTarget
          : this.crateOpenProgress + Math.sign(delta) * maxMove;
      this.applyCrateLidPose(this.crateOpenProgress);
    }

    const leverTarget = this.breakerPowerOn ? 1 : 0;
    if (this.breakerLeverProgress !== leverTarget) {
      const delta = leverTarget - this.breakerLeverProgress;
      const maxMove = 5.0 * step;
      this.breakerLeverProgress =
        Math.abs(delta) <= maxMove
          ? leverTarget
          : this.breakerLeverProgress + Math.sign(delta) * maxMove;
      this.breakerRig.leverPivot.rotation.x = lerp(0.65, -0.65, smoothstep(this.breakerLeverProgress));
    }

    const shutterTarget = this.exitShutterTarget ? 1 : 0;
    if (this.exitShutterProgress !== shutterTarget) {
      const delta = shutterTarget - this.exitShutterProgress;
      const maxMove = 1.35 * step;
      this.exitShutterProgress =
        Math.abs(delta) <= maxMove
          ? shutterTarget
          : this.exitShutterProgress + Math.sign(delta) * maxMove;
      this.applyShutterPose(this.exitShutterProgress);
    }

    const exitTarget = this.exitDoorOpened ? 1 : 0;
    if (this.exitDoorProgress !== exitTarget) {
      const delta = exitTarget - this.exitDoorProgress;
      const maxMove = 1.8 * step;
      this.exitDoorProgress =
        Math.abs(delta) <= maxMove
          ? exitTarget
          : this.exitDoorProgress + Math.sign(delta) * maxMove;
      this.exitRig.doorPivot.rotation.y = lerp(0, -1.45, smoothstep(this.exitDoorProgress));
    }

    this.clockPendulumPivot.rotation.z = Math.sin(t * 2.15) * 0.22;

    // All 3 Secret Doors (2F Bookcase, 1F Fireplace, 2F Wardrobe Wall Cavity)
    for (const sd of this.secretDoors) {
      const target = sd.isOpen ? 1 : 0;
      if (sd.openProgress !== target) {
        const delta = target - sd.openProgress;
        const maxMove = 2.2 * step;
        sd.openProgress =
          Math.abs(delta) <= maxMove ? target : sd.openProgress + Math.sign(delta) * maxMove;
        const closedYaw = (sd.pivot.userData.closedYaw as number) ?? 0;
        const openDelta = (sd.pivot.userData.openYawDelta as number) ?? 1.52;
        sd.pivot.rotation.y = lerp(closedYaw, closedYaw + openDelta, smoothstep(sd.openProgress));
        const col = this.colliderById.get(sd.colliderId);
        if (col) {
          const solid = sd.openProgress < 0.45;
          col.enabled = solid;
          col.blocksVision = solid;
        }
      }
    }

    for (const chute of this.chuteRigs) {
      if (chute.hatchProgress > 0) {
        chute.hatchProgress = Math.max(0, chute.hatchProgress - step * 1.4);
        chute.hatchPivot.rotation.x = -1.35 * smoothstep(chute.hatchProgress);
      }
    }

    if (this.steamValveRig.wheelInstalled) {
      const valveTarget = this.steamValveRig.steamCleared ? 1 : 0;
      if (this.steamValveRig.turnProgress !== valveTarget) {
        const delta = valveTarget - this.steamValveRig.turnProgress;
        const maxMove = 2.4 * step;
        this.steamValveRig.turnProgress =
          Math.abs(delta) <= maxMove
            ? valveTarget
            : this.steamValveRig.turnProgress + Math.sign(delta) * maxMove;
        this.steamValveRig.wheelPivot.rotation.x = this.steamValveRig.turnProgress * Math.PI * 3.0;
      }
    }

    if (!this.steamValveRig.steamCleared && this.steamValveRig.steamBarrierGroup.visible) {
      for (const child of this.steamValveRig.steamBarrierGroup.children) {
        const ph = child.userData.steamPhase as number | undefined;
        if (ph !== undefined) {
          const pulse = 0.88 + 0.16 * Math.sin(t * 6.5 + ph);
          child.scale.set(pulse, 1, pulse);
        }
      }
    }

    const sgTarget = this.sewerGateRig.unlocked ? 1 : 0;
    if (this.sewerGateRig.openProgress !== sgTarget) {
      const delta = sgTarget - this.sewerGateRig.openProgress;
      const maxMove = 2.6 * step;
      this.sewerGateRig.openProgress =
        Math.abs(delta) <= maxMove
          ? sgTarget
          : this.sewerGateRig.openProgress + Math.sign(delta) * maxMove;
      this.sewerGateRig.pivot.rotation.y = lerp(0, 1.55, smoothstep(this.sewerGateRig.openProgress));
    }

    const seTarget = this.sewerExitRig.grateBroken ? 1 : 0;
    if (this.sewerExitRig.openProgress !== seTarget) {
      const delta = seTarget - this.sewerExitRig.openProgress;
      const maxMove = 2.2 * step;
      this.sewerExitRig.openProgress =
        Math.abs(delta) <= maxMove
          ? seTarget
          : this.sewerExitRig.openProgress + Math.sign(delta) * maxMove;
      this.sewerExitRig.gratePivot.rotation.y = lerp(0, -1.55, smoothstep(this.sewerExitRig.openProgress));
    }

    // Stage 4 animations: Backyard Well hoist, B1 Safe door, Courtyard Iron Escape Gates
    const wellTarget = this.wellRig.raised ? 1 : 0;
    if (this.wellRig.raiseProgress !== wellTarget) {
      const delta = wellTarget - this.wellRig.raiseProgress;
      const maxMove = 1.6 * step;
      this.wellRig.raiseProgress =
        Math.abs(delta) <= maxMove
          ? wellTarget
          : this.wellRig.raiseProgress + Math.sign(delta) * maxMove;
      const e = smoothstep(this.wellRig.raiseProgress);
      this.wellRig.bucketGroup.position.y = lerp(-0.35, 0.92, e);
      this.wellRig.crankPivot.rotation.x = e * Math.PI * 5.0;
    }

    const safeTarget = this.safeRig.opened ? 1 : 0;
    if (this.safeRig.openProgress !== safeTarget) {
      const delta = safeTarget - this.safeRig.openProgress;
      const maxMove = 2.4 * step;
      this.safeRig.openProgress =
        Math.abs(delta) <= maxMove
          ? safeTarget
          : this.safeRig.openProgress + Math.sign(delta) * maxMove;
      this.safeRig.doorPivot.rotation.y = lerp(0, -1.72, smoothstep(this.safeRig.openProgress));
    }

    const cyTarget = this.courtyardExitRig.exitOpened ? 1 : 0;
    if (this.courtyardExitRig.openProgress !== cyTarget) {
      const delta = cyTarget - this.courtyardExitRig.openProgress;
      const maxMove = 1.6 * step;
      this.courtyardExitRig.openProgress =
        Math.abs(delta) <= maxMove
          ? cyTarget
          : this.courtyardExitRig.openProgress + Math.sign(delta) * maxMove;
      const e = smoothstep(this.courtyardExitRig.openProgress);
      this.courtyardExitRig.gateLeftPivot.rotation.y = lerp(0, 1.48, e);
      this.courtyardExitRig.gateRightPivot.rotation.y = lerp(0, -1.48, e);
    }
    if (this.courtyardExitRig.winchRaised) {
      this.courtyardExitRig.winchCrankPivot.rotation.z = lerp(
        this.courtyardExitRig.winchCrankPivot.rotation.z,
        Math.PI * 3.0,
        clamp(step * 4.0, 0, 1)
      );
    }
  }

  private syncDoorCollider(door: DoorObject): void {
    const col = this.colliderById.get(door.colliderId);
    if (!col) return;
    const solid = door.openProgress < 0.5;
    col.enabled = solid;
    col.blocksVision = solid;
  }

  private applyCrateLidPose(progress: number): void {
    const e = smoothstep(progress);
    this.crateRig.lidMesh.position.set(lerp(0, 0.72, e), lerp(0.92, 0.44, e), lerp(0, 0.16, e));
    this.crateRig.lidMesh.rotation.z = lerp(0, -1.18, e);
  }

  private applyShutterPose(progress: number): void {
    const e = smoothstep(progress);
    this.exitRig.shutterMesh.position.y = lerp(
      this.exitRig.shutterClosedY,
      this.exitRig.shutterOpenY,
      e
    );
    this.exitRig.shutterMesh.scale.y = lerp(1.0, 0.14, e);
  }

  setDoorOpen(doorId: string, open: boolean): void {
    const door = this.doorById.get(doorId);
    if (!door) return;
    door.isOpen = open;
    this.syncDoorCollider(door);
  }

  toggleDrawer(drawerId: string): boolean {
    const drawer = this.drawerById.get(drawerId);
    if (!drawer) return false;
    drawer.isOpen = !drawer.isOpen;
    return drawer.isOpen;
  }

  setCrateOpened(opened: boolean): void {
    this.crateOpened = opened;
    this.crateRig.planksGroup.visible = !opened;
  }

  setBreakerState(fuseInstalled: boolean, powerOn: boolean): void {
    this.breakerRig.fuseMesh.visible = fuseInstalled;
    this.breakerPowerOn = powerOn;

    if (powerOn) {
      this.breakerRig.statusLightMat.color.setHex(0x28e868);
      this.breakerRig.statusLightMat.emissive.setHex(0x22e864);
      this.breakerLampRef.color = 0x2ae86a;
    } else if (fuseInstalled) {
      this.breakerRig.statusLightMat.color.setHex(0xf0b830);
      this.breakerRig.statusLightMat.emissive.setHex(0xeeaa22);
      this.breakerLampRef.color = 0xf0a828;
    } else {
      this.breakerRig.statusLightMat.color.setHex(0xff3b3b);
      this.breakerRig.statusLightMat.emissive.setHex(0xff2828);
      this.breakerLampRef.color = 0xff3b3b;
    }
  }

  setExitLockVisuals(locks: ExitLocksState, exitOpened: boolean): void {
    this.exitShutterTarget = locks.shutterOpen;
    this.exitRig.chainGroup.visible = !locks.chainCut;
    this.exitDoorOpened = exitOpened;

    if (locks.shutterOpen) {
      this.exitRig.shutterLightMat.color.setHex(0x22ee66);
      this.exitRig.shutterLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.shutterLightMat.color.setHex(0xcc2222);
      this.exitRig.shutterLightMat.emissive.setHex(0xff2222);
    }

    if (locks.mainUnlocked) {
      this.exitRig.lockLightMat.color.setHex(0x22ee66);
      this.exitRig.lockLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.lockLightMat.color.setHex(0xcc2222);
      this.exitRig.lockLightMat.emissive.setHex(0xff2a22);
    }

    const exitCol = this.colliderById.get('col_exit_door_blocker');
    if (exitCol) {
      exitCol.enabled = !exitOpened;
      exitCol.blocksVision = !exitOpened;
    }
  }

  setBookcaseOpen(open: boolean): void {
    this.setSecretDoorOpen(this.secretBookcase.id, open);
  }

  setSecretDoorOpen(doorId: string, open: boolean): void {
    const sd = this.secretDoors.find((d) => d.id === doorId);
    if (!sd) return;
    sd.isOpen = open;
    const col = this.colliderById.get(sd.colliderId);
    if (col && open && sd.openProgress >= 0.45) {
      col.enabled = false;
      col.blocksVision = false;
    }
  }

  setBoardedBroken(shortcutId: string, broken: boolean): void {
    const rig = this.boardedShortcuts.find((b) => b.id === shortcutId);
    if (!rig) return;
    rig.broken = broken;
    rig.group.visible = !broken;
    const col = this.colliderById.get(rig.colliderId);
    if (col) {
      col.enabled = !broken;
      col.blocksVision = !broken;
    }
  }

  setSteamValveState(wheelInstalled: boolean, steamCleared: boolean): void {
    this.steamValveRig.wheelInstalled = wheelInstalled;
    this.steamValveRig.steamCleared = steamCleared;
    this.steamValveRig.wheelPivot.visible = wheelInstalled;
    this.steamValveRig.steamBarrierGroup.visible = !steamCleared;
    const col = this.colliderById.get(this.steamValveRig.steamColliderId);
    if (col) {
      col.enabled = !steamCleared;
    }
    if (steamCleared) {
      this.steamValveRig.statusLightMat.color.setHex(0x28e868);
      this.steamValveRig.statusLightMat.emissive.setHex(0x22e864);
    } else if (wheelInstalled) {
      this.steamValveRig.statusLightMat.color.setHex(0xf0b830);
      this.steamValveRig.statusLightMat.emissive.setHex(0xeeaa22);
    } else {
      this.steamValveRig.statusLightMat.color.setHex(0xff3024);
      this.steamValveRig.statusLightMat.emissive.setHex(0xff2818);
    }
  }

  setSewerGateUnlocked(unlocked: boolean): void {
    this.sewerGateRig.unlocked = unlocked;
    const col = this.colliderById.get(this.sewerGateRig.colliderId);
    if (col) {
      col.enabled = !unlocked;
    }
  }

  setSewerExitState(grateBroken: boolean, opened: boolean): void {
    this.sewerExitRig.grateBroken = grateBroken;
    this.sewerExitRig.exitOpened = opened;
    const col = this.colliderById.get(this.sewerExitRig.colliderId);
    if (col) {
      col.enabled = !opened;
    }
    if (grateBroken) {
      this.sewerExitRig.statusLightMat.color.setHex(0x34f0a8);
      this.sewerExitRig.statusLightMat.emissive.setHex(0x26e89a);
    } else {
      this.sewerExitRig.statusLightMat.color.setHex(0xe68828);
      this.sewerExitRig.statusLightMat.emissive.setHex(0xe67c18);
    }
  }

  setWellRaised(raised: boolean): void {
    this.wellRig.raised = raised;
  }

  setSafeOpened(opened: boolean): void {
    this.safeRig.opened = opened;
  }

  setPlankBridgePlaced(placed: boolean): void {
    this.plankBridgeRig.placed = placed;
    this.plankBridgeRig.plankMesh.visible = placed;
    const gapCol = this.colliderById.get(this.plankBridgeRig.gapColliderId);
    if (gapCol) {
      gapCol.enabled = !placed;
    }
    const slabIdx = this.floorSlabs.findIndex((s) => s.id === this.plankBridgeRig.bridgeSlab.id);
    if (placed && slabIdx === -1) {
      this.floorSlabs.push({ ...this.plankBridgeRig.bridgeSlab });
    } else if (!placed && slabIdx !== -1) {
      this.floorSlabs.splice(slabIdx, 1);
    }
  }

  setDisplayCaseBroken(broken: boolean): void {
    this.displayCaseRig.broken = broken;
    this.displayCaseRig.glassGroup.visible = !broken;
  }

  setCourtyardExitState(state: CourtyardEscapeState, opened: boolean): void {
    this.courtyardExitRig.barBroken = state.barBroken;
    this.courtyardExitRig.winchRaised = state.winchRaised;
    this.courtyardExitRig.gateUnlocked = state.gateUnlocked;
    this.courtyardExitRig.exitOpened = opened;
    this.courtyardExitRig.woodenBarMesh.visible = !state.barBroken;

    const col = this.colliderById.get(this.courtyardExitRig.colliderId);
    if (col) {
      col.enabled = !opened;
    }
    if (state.barBroken && state.winchRaised && state.gateUnlocked) {
      this.courtyardExitRig.statusLightMat.color.setHex(0x38f29e);
      this.courtyardExitRig.statusLightMat.emissive.setHex(0x2ce890);
    } else if (state.barBroken || state.winchRaised || state.gateUnlocked) {
      this.courtyardExitRig.statusLightMat.color.setHex(0xf0b838);
      this.courtyardExitRig.statusLightMat.emissive.setHex(0xe8a824);
    } else {
      this.courtyardExitRig.statusLightMat.color.setHex(0xff4242);
      this.courtyardExitRig.statusLightMat.emissive.setHex(0xff3030);
    }
  }

  triggerChuteHatch(chuteId?: string): void {
    const target =
      (chuteId ? this.chuteRigs.find((c) => c.id === chuteId) : null) ?? this.chuteRig;
    target.hatchProgress = 1.0;
    target.hatchPivot.rotation.x = -1.35;
  }

  getOpenShortcutIds(): Set<string> {
    const ids = new Set<string>();
    for (const sd of this.secretDoors) {
      if (sd.isOpen) ids.add(sd.id);
    }
    for (const b of this.boardedShortcuts) {
      if (b.broken) ids.add(b.id);
    }
    if (this.steamValveRig.steamCleared) ids.add('steam_valve_b1');
    if (this.sewerGateRig.unlocked) ids.add('sewer_gate_b1');
    if (this.plankBridgeRig.placed) ids.add('plank_bridge_3f');
    return ids;
  }

  resetDynamicWorld(): void {
    for (const door of this.doors) {
      door.isOpen = false;
      door.openProgress = 0;
      door.pivot.rotation.y = door.closedYaw;
      this.syncDoorCollider(door);
    }

    for (const dr of this.drawers) {
      dr.isOpen = false;
      dr.openProgress = 0;
      dr.mesh.position.set(dr.closedPos.x, dr.closedPos.y, dr.closedPos.z);
    }

    for (const spot of this.hideSpots) {
      if (spot.doorPivot) {
        spot.doorPivot.rotation.y = 0;
      }
    }

    this.crateOpened = false;
    this.crateOpenProgress = 0;
    this.crateRig.planksGroup.visible = true;
    this.applyCrateLidPose(0);

    this.breakerPowerOn = false;
    this.breakerLeverProgress = 0;
    this.breakerRig.leverPivot.rotation.x = 0.65;
    this.setBreakerState(false, false);

    this.exitShutterTarget = false;
    this.exitShutterProgress = 0;
    this.applyShutterPose(0);

    this.exitDoorOpened = false;
    this.exitDoorProgress = 0;
    this.exitRig.doorPivot.rotation.y = 0;
    this.setExitLockVisuals(
      { shutterOpen: false, chainCut: false, mainUnlocked: false, coopBoltReleased: true },
      false
    );

    for (const sd of this.secretDoors) {
      sd.isOpen = false;
      sd.openProgress = 0;
      const closedYaw = (sd.pivot.userData.closedYaw as number) ?? 0;
      sd.pivot.rotation.y = closedYaw;
      const col = this.colliderById.get(sd.colliderId);
      if (col) {
        col.enabled = true;
        col.blocksVision = true;
      }
    }

    for (const b of this.boardedShortcuts) {
      this.setBoardedBroken(b.id, false);
    }

    for (const chute of this.chuteRigs) {
      chute.hatchProgress = 0;
      chute.hatchPivot.rotation.x = 0;
    }

    this.steamValveRig.turnProgress = 0;
    this.steamValveRig.wheelPivot.rotation.x = 0;
    this.setSteamValveState(false, false);

    this.sewerGateRig.openProgress = 0;
    this.sewerGateRig.pivot.rotation.y = 0;
    this.setSewerGateUnlocked(false);

    this.sewerExitRig.openProgress = 0;
    this.sewerExitRig.gratePivot.rotation.y = 0;
    this.setSewerExitState(false, false);

    // Reset Stage 4 mechanisms
    this.wellRig.raiseProgress = 0;
    this.wellRig.bucketGroup.position.y = -0.35;
    this.wellRig.crankPivot.rotation.x = 0;
    this.setWellRaised(false);

    this.safeRig.openProgress = 0;
    this.safeRig.doorPivot.rotation.y = 0;
    this.setSafeOpened(false);

    this.setPlankBridgePlaced(false);
    this.setDisplayCaseBroken(false);

    this.courtyardExitRig.openProgress = 0;
    this.courtyardExitRig.gateLeftPivot.rotation.y = 0;
    this.courtyardExitRig.gateRightPivot.rotation.y = 0;
    this.courtyardExitRig.winchCrankPivot.rotation.z = 0;
    this.setCourtyardExitState({ barBroken: false, winchRaised: false, gateUnlocked: false }, false);
  }

  dispose(): void {
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
      }
    });
    this.exitRig.shutterLightMat.dispose();
    this.exitRig.lockLightMat.dispose();
    this.breakerRig.statusLightMat.dispose();
    this.foyerBulbMat.dispose();
    this.foyerHaloMat.dispose();
    for (const mat of this.fixtureMaterials) {
      mat.dispose();
    }
    this.materials.dispose();
    this.textures.dispose();
  }
}

export function createManorWorld(scene?: THREE.Scene): ManorWorld {
  return new ManorWorld(scene);
}
