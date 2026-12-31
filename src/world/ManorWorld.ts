import * as THREE from 'three';
import type {
  BoardedShortcutRig,
  BreakerBoxRig,
  ColliderBox,
  DoorObject,
  DrawerObject,
  EscapeChuteRig,
  ExitDoorRig,
  ExitLocksState,
  FloorSlab,
  GraphicsQuality,
  HideSpot,
  ItemSpawnSpot,
  SealedCrateRig,
  SecretBookcaseRig,
  SewerExitRig,
  SewerGateRig,
  SlopeZone,
  SteamValveRig,
  Vec3Like,
  WaypointNode,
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
  buildDrawerObject,
  buildEscapeChuteRig,
  buildExitDoorRig,
  buildInteriorDoor,
  buildSealedCrateRig,
  buildSecretBookcaseRig,
  buildSewerExitRig,
  buildSewerGateRig,
  buildSteamValveRig,
  buildUnderFurnitureHideSpot,
  buildWardrobeHideSpot,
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
  readonly boardedShortcuts: BoardedShortcutRig[];
  readonly chuteRig: EscapeChuteRig;
  readonly steamValveRig: SteamValveRig;
  readonly sewerGateRig: SewerGateRig;
  readonly sewerExitRig: SewerExitRig;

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

    // Clone mutable data arrays so each ManorWorld instance has independent state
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

    this.colliderById = new Map(this.colliders.map((c) => [c.id, c]));

    // Build merged static geometry (floors, ceilings, walls, moldings, beams, portraits, stairs, props)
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

    // Build hiding spots (hollow slatted wardrobes, interactive gothic bed & crawl-under tables)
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

    // Build key interactive puzzle rigs
    this.exitRig = buildExitDoorRig(layout.exitDoorPos, this.materials);
    this.root.add(this.exitRig.group);

    this.breakerRig = buildBreakerBoxRig(layout.breakerBoxPos, this.materials);
    this.root.add(this.breakerRig.group);

    this.crateRig = buildSealedCrateRig(
      layout.sealedCratePos,
      layout.sealedCrateKeyAnchor,
      this.materials
    );
    this.root.add(this.crateRig.group);

    // Stage 3 Interactive Rigs (Secret Bookcase, Boarded Shortcuts, 3F Escape Chute, B1 Steam/Gate/Sewer Exit)
    const stage3ExtraMats: THREE.Material[] = [];
    this.secretBookcase = buildSecretBookcaseRig(layout.secretBookcase, this.materials);
    this.root.add(this.secretBookcase.pivot);

    this.boardedShortcuts = layout.boardedShortcuts.map((def) => {
      const rig = buildBoardedShortcutRig(def, this.materials);
      this.root.add(rig.group);
      return rig;
    });

    this.chuteRig = buildEscapeChuteRig(layout.escapeChute, this.materials, stage3ExtraMats);
    this.root.add(this.chuteRig.group);

    this.steamValveRig = buildSteamValveRig(
      layout.steamValvePos,
      layout.steamBarrierPos,
      this.materials,
      stage3ExtraMats
    );
    this.root.add(this.steamValveRig.group);

    this.sewerGateRig = buildSewerGateRig(layout.sewerGatePos, this.materials);
    this.root.add(this.sewerGateRig.group);

    this.sewerExitRig = buildSewerExitRig(layout.sewerExitPos, this.materials, stage3ExtraMats);
    this.root.add(this.sewerExitRig.group);

    // Animated swinging brass pendulum on 1F North Corridor Grandfather Clock
    this.clockPendulumPivot = new THREE.Group();
    this.clockPendulumPivot.position.set(0, 1.72, -9.2);
    const pendRod = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.72, 0.02), this.materials.brass);
    pendRod.position.y = -0.36;
    const pendBob = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 12), this.materials.brass);
    pendBob.rotation.x = Math.PI * 0.5;
    pendBob.position.y = -0.74;
    this.clockPendulumPivot.add(pendRod, pendBob);
    mergeGroupChildrenByMaterial(this.clockPendulumPivot, false, false);
    this.root.add(this.clockPendulumPivot);

    // Atmospheric lighting (hemisphere + ambient + 3-slot nearest-lamp pool + halos)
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
    this.syncPooledLights({ x: 0, y: 1.6, z: 6.4 });

    // Cache original bumpMaps so low-tier mobile quality can toggle expensive bump sampling cleanly
    for (const mat of Object.values(this.materials)) {
      if (mat instanceof THREE.MeshStandardMaterial && mat.bumpMap) {
        this.savedBumpMaps.set(mat, mat.bumpMap);
      }
    }

    // Lightweight 1-draw-call floating dust motes across all 4 floors
    const dust = createDustMotesSystem(this.textures.dustMote);
    this.dustPoints = dust.points;
    this.dustBasePositions = dust.basePositions;
    this.dustPhases = dust.phases;
    this.root.add(this.dustPoints);

    this.fixtureMaterials = [...extraMaterials, ...bedMaterials, ...stage3ExtraMats, dust.material];

    // Configure dark atmospheric fog & background on target scene
    if (scene) {
      scene.background = new THREE.Color(0x090c14);
      scene.fog = new THREE.FogExp2(0x090c14, 0.038);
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

    // Trim active PointLights by quality tier (visible=false removes them from PBR fragment loop!)
    const maxActiveLights = quality === 'low' ? 1 : quality === 'medium' ? 2 : this.lightPool.length;
    for (let i = 0; i < this.lightPool.length; i++) {
      this.lightPool[i].visible = i < maxActiveLights;
      if (!this.lightPool[i].visible) {
        this.lightPool[i].intensity = 0;
      }
    }

    // Slightly lift hemisphere/ambient fill on low tier to compensate cleanly for disabling PMREM IBL
    this.hemiLight.intensity = quality === 'low' ? 1.18 : 0.92;
    this.ambientLight.intensity = quality === 'low' ? 0.5 : 0.36;
    this.lightSyncAccum = 99;
  }

  private syncPooledLights(focusPos: Vec3Like): void {
    const activeCount =
      this.qualityProfile === 'low' ? 1 : this.qualityProfile === 'medium' ? 2 : this.lightPool.length;
    const lamps = this.virtualLights;
    const n = lamps.length;

    // Zero-allocation selection of up to 3 nearest lamps (prioritizing the player's current floor)
    let idx0 = -1;
    let idx1 = -1;
    let idx2 = -1;
    let s0 = Infinity;
    let s1 = Infinity;
    let s2 = Infinity;

    for (let i = 0; i < n; i++) {
      const p = lamps[i].position;
      const dx = p.x - focusPos.x;
      const dy = (p.y - focusPos.y) * 2.4;
      const dz = p.z - focusPos.z;
      const score = dx * dx + dy * dy + dz * dz;
      if (score < s0) {
        s2 = s1;
        idx2 = idx1;
        s1 = s0;
        idx1 = idx0;
        s0 = score;
        idx0 = i;
      } else if (score < s1) {
        s2 = s1;
        idx2 = idx1;
        s1 = score;
        idx1 = i;
      } else if (score < s2) {
        s2 = score;
        idx2 = i;
      }
    }

    const picked = [idx0, idx1, idx2];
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

    // 1. Subtle eerie flickering on the 1F Foyer overhead chandelier & glow halo
    const t = this.elapsedTime;
    const flickerWave =
      0.86 +
      0.1 * Math.sin(t * 7.3) +
      0.06 * Math.sin(t * 23.7) +
      (Math.sin(t * 3.1) > 0.96 ? -0.38 : 0);
    const bulbScale = clamp(flickerWave, 0.45, 1.08);
    this.foyerLampRef.intensityScale = bulbScale;
    this.foyerBulbMat.emissiveIntensity = 1.8 * bulbScale;
    this.foyerHaloMat.opacity = 0.36 * bulbScale;
    this.lightSyncAccum += step;
    if (this.lightSyncAccum >= 0.1) {
      this.lightSyncAccum = 0;
      this.syncPooledLights(focusPos ?? { x: 0, y: 1.6, z: 6.4 });
    }

    // 1b. Gentle slow drift for atmospheric 3D dust motes (throttled & skipped on low mobile quality)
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

    // 2. Smooth interior door swing animations & dynamic collider sync (only when actively swinging)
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

    // 3. Smooth drawer slide animations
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

    // 4. Sealed crate lid animation when pried open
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

    // 5. Breaker lever throw animation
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

    // 6. Main exit electric shutter roll-up animation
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

    // 7. Main exit door swing animation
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

    // 8. Stage 3 Dynamic Animations: Clock Pendulum, Secret Bookcase, Chute Hatch, B1 Steam/Gate/Sewer Exit
    this.clockPendulumPivot.rotation.z = Math.sin(t * 2.15) * 0.22;

    const bcTarget = this.secretBookcase.isOpen ? 1 : 0;
    if (this.secretBookcase.openProgress !== bcTarget) {
      const delta = bcTarget - this.secretBookcase.openProgress;
      const maxMove = 2.0 * step;
      this.secretBookcase.openProgress =
        Math.abs(delta) <= maxMove
          ? bcTarget
          : this.secretBookcase.openProgress + Math.sign(delta) * maxMove;
      this.secretBookcase.pivot.rotation.y = lerp(0, 1.78, smoothstep(this.secretBookcase.openProgress));
      const col = this.colliderById.get(this.secretBookcase.colliderId);
      if (col) {
        const solid = this.secretBookcase.openProgress < 0.45;
        col.enabled = solid;
        col.blocksVision = solid;
      }
    }

    if (this.chuteRig.hatchProgress > 0) {
      this.chuteRig.hatchProgress = Math.max(0, this.chuteRig.hatchProgress - step * 1.4);
      this.chuteRig.hatchPivot.rotation.x = -1.35 * smoothstep(this.chuteRig.hatchProgress);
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
      this.sewerGateRig.pivot.rotation.y = lerp(0, 1.65, smoothstep(this.sewerGateRig.openProgress));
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
    // Compress vertically as the shutter retracts into the overhead drum so it never pokes into 2F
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
      this.breakerRig.indicatorLight.color.setHex(0x2ae86a);
      this.breakerLampRef.color = 0x2ae86a;
    } else if (fuseInstalled) {
      this.breakerRig.statusLightMat.color.setHex(0xf0b830);
      this.breakerRig.statusLightMat.emissive.setHex(0xeeaa22);
      this.breakerRig.indicatorLight.color.setHex(0xf0a828);
      this.breakerLampRef.color = 0xf0a828;
    } else {
      this.breakerRig.statusLightMat.color.setHex(0xff2626);
      this.breakerRig.statusLightMat.emissive.setHex(0xff2222);
      this.breakerRig.indicatorLight.color.setHex(0xff2626);
      this.breakerLampRef.color = 0xff2626;
    }
  }

  setExitLockVisuals(locks: ExitLocksState, exitOpened: boolean): void {
    this.exitShutterTarget = locks.shutterOpen;
    this.exitRig.chainGroup.visible = !locks.chainCut;
    this.exitDoorOpened = exitOpened;

    // Update shutter power LED
    if (locks.shutterOpen) {
      this.exitRig.shutterLightMat.color.setHex(0x22ee66);
      this.exitRig.shutterLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.shutterLightMat.color.setHex(0xcc2222);
      this.exitRig.shutterLightMat.emissive.setHex(0xff2222);
    }

    // Update main lock cylinder LED
    if (locks.mainUnlocked) {
      this.exitRig.lockLightMat.color.setHex(0x22ee66);
      this.exitRig.lockLightMat.emissive.setHex(0x22ee66);
    } else {
      this.exitRig.lockLightMat.color.setHex(0xcc2222);
      this.exitRig.lockLightMat.emissive.setHex(0xff2a22);
    }

    // Disable exit collider once main exit door opens
    const exitCol = this.colliderById.get('col_exit_door');
    if (exitCol) {
      exitCol.enabled = !exitOpened;
      exitCol.blocksVision = !exitOpened;
    }
  }

  setBookcaseOpen(open: boolean): void {
    this.secretBookcase.isOpen = open;
    const col = this.colliderById.get(this.secretBookcase.colliderId);
    if (col && open && this.secretBookcase.openProgress >= 0.45) {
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
      col.blocksVision = false;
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

  triggerChuteHatch(): void {
    this.chuteRig.hatchProgress = 1.0;
    this.chuteRig.hatchPivot.rotation.x = -1.35;
  }

  getOpenShortcutIds(): Set<string> {
    const ids = new Set<string>();
    if (this.secretBookcase.isOpen) ids.add(this.secretBookcase.id);
    for (const b of this.boardedShortcuts) {
      if (b.broken) ids.add(b.id);
    }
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

    // Reset Stage 3 dynamic mechanisms
    this.secretBookcase.isOpen = false;
    this.secretBookcase.openProgress = 0;
    this.secretBookcase.pivot.rotation.y = 0;
    const bcCol = this.colliderById.get(this.secretBookcase.colliderId);
    if (bcCol) {
      bcCol.enabled = true;
      bcCol.blocksVision = true;
    }

    for (const b of this.boardedShortcuts) {
      this.setBoardedBroken(b.id, false);
    }

    this.chuteRig.hatchProgress = 0;
    this.chuteRig.hatchPivot.rotation.x = 0;

    this.steamValveRig.turnProgress = 0;
    this.steamValveRig.wheelPivot.rotation.x = 0;
    this.setSteamValveState(false, false);

    this.sewerGateRig.openProgress = 0;
    this.sewerGateRig.pivot.rotation.y = 0;
    this.setSewerGateUnlocked(false);

    this.sewerExitRig.openProgress = 0;
    this.sewerExitRig.gratePivot.rotation.y = 0;
    this.setSewerExitState(false, false);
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

