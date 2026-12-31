import * as THREE from 'three';
import type { Vec3Like } from '../../core/types.ts';
import { FLOOR_HEIGHT } from '../../core/constants.ts';
import type { ManorMaterialSet, ManorTextureSet } from '../textures.ts';
import { mergeGroupChildrenByMaterial } from './geometryBatcher.ts';

export function createDustMotesSystem(dustTex: THREE.CanvasTexture): {
  points: THREE.Points;
  basePositions: Float32Array;
  phases: Float32Array;
  material: THREE.PointsMaterial;
} {
  const count = 240;
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  // Deterministic pseudo-random distribution across 1F, 2F, and 3F interiors
  let seed = 424299;
  const rand = (): number => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const floorIdx = i % 4; // B1 (-4), 1F (0), 2F (4), 3F (8)
    const floorY = (floorIdx - 1) * FLOOR_HEIGHT;
    const x = -11.2 + rand() * 22.4;
    const y = floorY + 0.45 + rand() * 3.1;
    const z = -9.2 + rand() * 18.4;

    basePositions[i * 3] = x;
    basePositions[i * 3 + 1] = y;
    basePositions[i * 3 + 2] = z;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    map: dustTex,
    color: 0xe6dac4,
    size: 0.085,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, material);
  points.name = 'manor_dust_motes';
  points.frustumCulled = false;

  return { points, basePositions, phases, material };
}

export interface VirtualLampLight {
  id: string;
  position: Vec3Like;
  color: number;
  baseIntensity: number;
  intensityScale: number;
  distance: number;
  decay: number;
}

export function addAtmosphericLights(
  root: THREE.Group,
  materials: ManorMaterialSet,
  textures: ManorTextureSet,
  breakerPos: Vec3Like
): {
  virtualLights: VirtualLampLight[];
  lightPool: THREE.PointLight[];
  hemiLight: THREE.HemisphereLight;
  ambientLight: THREE.AmbientLight;
  foyerLampRef: VirtualLampLight;
  breakerLampRef: VirtualLampLight;
  foyerBulbMat: THREE.MeshStandardMaterial;
  foyerHaloMat: THREE.SpriteMaterial;
  extraMaterials: THREE.Material[];
} {
  const extraMaterials: THREE.Material[] = [];
  const virtualLights: VirtualLampLight[] = [];

  // Cool gothic moonlight Hemisphere + Ambient fill (Three.js r172 calibrated, zero shadows)
  const hemi = new THREE.HemisphereLight(0x7086b0, 0x2c2520, 0.92);
  root.add(hemi);

  const ambient = new THREE.AmbientLight(0x283349, 0.36);
  root.add(ambient);

  // Fixed 3-slot dynamic PointLight pool: always lights the 3 closest lamps to the player's
  // position/floor without ever recompiling shaders (cuts PBR fragment light loop by >60%!).
  const lightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 3; i++) {
    const pl = new THREE.PointLight(0xffb870, 0, 16, 1.4);
    pl.castShadow = false;
    pl.name = `pooled_room_light_${i}`;
    root.add(pl);
    lightPool.push(pl);
  }

  const makeHaloSprite = (
    colorHex: number,
    scale: number,
    opacity: number
  ): { sprite: THREE.Sprite; mat: THREE.SpriteMaterial } => {
    const mat = new THREE.SpriteMaterial({
      map: textures.softHalo,
      color: colorHex,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(scale, scale, 1);
    return { sprite, mat };
  };

  const addCeilingLamp = (
    name: string,
    x: number,
    ceilingY: number,
    lightY: number,
    z: number,
    lightColor: number,
    intensity: number,
    distance: number,
    decay: number,
    bulbColor: number,
    bulbEmissive: number,
    withShade: boolean,
    withChandelierRing = false
  ): {
    lamp: VirtualLampLight;
    bulbMat: THREE.MeshStandardMaterial;
    haloMat: THREE.SpriteMaterial;
  } => {
    const fixture = new THREE.Group();
    fixture.name = name;
    fixture.position.set(x, ceilingY, z);

    const drop = Math.max(0.24, ceilingY - lightY);
    const cordLen = Math.max(0.12, drop - 0.12);

    // Sculpted ceiling canopy rosette
    const canopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.08, 0.05, 10),
      materials.rustedIron
    );
    canopy.position.y = -0.025;
    fixture.add(canopy);

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, cordLen, 6),
      materials.rustedIron
    );
    cord.position.y = -cordLen * 0.5;
    fixture.add(cord);

    if (withChandelierRing) {
      // Vintage wrought-iron chandelier ring & brass finial accents for 1F grand hall & foyer
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.018, 6, 16),
        materials.rustedIron
      );
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.y = -cordLen + 0.02;
      fixture.add(hoop);

      for (let spoke = 0; spoke < 4; spoke++) {
        const ang = (spoke * Math.PI) / 2;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 0.016), materials.rustedIron);
        arm.position.set(Math.cos(ang) * 0.18, -cordLen + 0.02, Math.sin(ang) * 0.18);
        arm.rotation.y = -ang;
        fixture.add(arm);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.055, 6), materials.brass);
        cap.position.set(Math.cos(ang) * 0.36, -cordLen + 0.05, Math.sin(ang) * 0.36);
        fixture.add(cap);
      }
    }

    if (withShade) {
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.14, 10, 1, true),
        materials.rustedIron
      );
      shade.position.y = -cordLen + 0.01;
      fixture.add(shade);
    }

    mergeGroupChildrenByMaterial(fixture, false, false);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: bulbColor,
      emissive: new THREE.Color(bulbEmissive),
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), bulbMat);
    bulb.position.y = -cordLen - 0.05;
    fixture.add(bulb);

    // Subtle soft volumetric bloom halo around lit filament
    const { sprite: halo, mat: haloMat } = makeHaloSprite(lightColor, 0.95, 0.36);
    halo.position.y = -cordLen - 0.05;
    fixture.add(halo);

    root.add(fixture);

    const lamp: VirtualLampLight = {
      id: name,
      position: { x, y: lightY, z },
      color: lightColor,
      baseIntensity: intensity,
      intensityScale: 1.0,
      distance,
      decay,
    };
    virtualLights.push(lamp);

    return { lamp, bulbMat, haloMat };
  };

  const addWallSconceVisual = (
    name: string,
    wallX: number,
    y: number,
    z: number,
    inwardSign: 1 | -1,
    glassColor: number,
    glassEmissive: number
  ): void => {
    const sconce = new THREE.Group();
    sconce.name = name;
    sconce.position.set(wallX, y, z);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.15), materials.rustedIron);
    sconce.add(plate);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.04), materials.rustedIron);
    arm.position.set(inwardSign * 0.07, -0.02, 0);
    sconce.add(arm);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.06, 8), materials.rustedIron);
    cap.position.set(inwardSign * 0.12, 0.175, 0);
    sconce.add(cap);

    mergeGroupChildrenByMaterial(sconce, false, false);

    const glassMat = new THREE.MeshStandardMaterial({
      color: glassColor,
      emissive: new THREE.Color(glassEmissive),
      emissiveIntensity: 2.2,
      roughness: 0.22,
    });
    extraMaterials.push(glassMat);

    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.048, 0.18, 10), glassMat);
    glass.position.set(inwardSign * 0.12, 0.06, 0);
    sconce.add(glass);

    const { sprite: halo, mat: haloMat } = makeHaloSprite(glassEmissive, 0.78, 0.34);
    halo.position.set(inwardSign * 0.14, 0.06, 0);
    sconce.add(halo);
    extraMaterials.push(haloMat);

    root.add(sconce);
  };

  // 1. 1F Foyer overhead flickering warm chandelier over Main Exit at (0, 3.12, 8.15)
  const {
    lamp: foyerLampRef,
    bulbMat: foyerBulbMat,
    haloMat: foyerHaloMat,
  } = addCeilingLamp(
    'lamp_1f_foyer',
    0.0,
    3.8,
    3.12,
    8.15,
    0xffb870,
    10.5,
    16,
    1.4,
    0xffd39a,
    0xffa952,
    true,
    true
  );

  // 2. 1F Central Hall dim wrought-iron chandelier at (0, 3.3, -1.8)
  const hallLamp = addCeilingLamp(
    'lamp_1f_central_hall',
    0.0,
    3.8,
    3.3,
    -1.8,
    0xdd9f60,
    10.5,
    15.5,
    1.4,
    0xf2c995,
    0xdd9f60,
    true,
    true
  );
  extraMaterials.push(hallLamp.bulbMat, hallLamp.haloMat);

  // 3. 1F Kitchen dim overhead bulb at (-8.0, 3.3, 4.0)
  const kitchenLamp = addCeilingLamp(
    'lamp_1f_kitchen',
    -8.0,
    3.8,
    3.3,
    4.0,
    0xd8a872,
    9.5,
    14,
    1.4,
    0xf0cca0,
    0xd8a872,
    true
  );
  extraMaterials.push(kitchenLamp.bulbMat, kitchenLamp.haloMat);

  // 4. 1F->2F Stairwell amber sconce at (6.5, 3.25, -1.2)
  virtualLights.push({
    id: 'stair_1f_2f',
    position: { x: 6.5, y: 3.25, z: -1.2 },
    color: 0xe89b52,
    baseIntensity: 13.0,
    intensityScale: 1.0,
    distance: 16,
    decay: 1.4,
  });
  addWallSconceVisual('sconce_1f_2f_stair', 7.86, 3.2, -1.2, -1, 0xffd29a, 0xe89b52);

  // 5. 2F->3F Stairwell amber sconce at (-6.5, 7.2, -2.2)
  virtualLights.push({
    id: 'stair_2f_3f',
    position: { x: -6.5, y: 7.2, z: -2.2 },
    color: 0xe09658,
    baseIntensity: 13.0,
    intensityScale: 1.0,
    distance: 16,
    decay: 1.4,
  });
  addWallSconceVisual('sconce_2f_3f_stair', -7.86, 7.2, -2.2, 1, 0xffcc94, 0xe09658);

  // 6. 2F Central Gallery cool moonlit lamp at (0, 7.2, 2.0)
  const galleryLamp = addCeilingLamp(
    'lamp_2f_gallery',
    0.0,
    7.8,
    7.2,
    2.0,
    0x7d96c4,
    10.5,
    16,
    1.4,
    0xc4d8fa,
    0x7d96c4,
    false,
    true
  );
  extraMaterials.push(galleryLamp.bulbMat, galleryLamp.haloMat);

  // 7. 3F Attic Tool Area warm worklamp at (8.2, 10.8, 5.5)
  const atticLamp = addCeilingLamp(
    'lamp_3f_attic_worklamp',
    8.2,
    11.6,
    10.8,
    5.5,
    0xe0a862,
    11.5,
    15,
    1.4,
    0xf5d09c,
    0xe0a862,
    true
  );
  extraMaterials.push(atticLamp.bulbMat, atticLamp.haloMat);

  // 8. 3F Breaker indicator pooled light
  const breakerLampRef: VirtualLampLight = {
    id: 'breaker_3f',
    position: { x: breakerPos.x, y: breakerPos.y + 0.25, z: breakerPos.z + 0.35 },
    color: 0xff2626,
    baseIntensity: 10.0,
    intensityScale: 1.0,
    distance: 13,
    decay: 1.4,
  };
  virtualLights.push(breakerLampRef);

  // 9. Stage 3 Guide & B1 Basement Pooled Lamps (zero extra active lights; shares 3-slot pool!)
  const b1EntryLamp = addCeilingLamp(
    'lamp_1f_b1_entry',
    10.2,
    3.8,
    3.2,
    2.2,
    0xd84c3c,
    10.0,
    13.5,
    1.4,
    0xff9884,
    0xe04838,
    true
  );
  extraMaterials.push(b1EntryLamp.bulbMat, b1EntryLamp.haloMat);

  const b1BoilerLamp = addCeilingLamp(
    'lamp_b1_boiler',
    8.6,
    -0.2,
    -0.8,
    -4.8,
    0xe86e34,
    12.0,
    16,
    1.35,
    0xffb278,
    0xe86e34,
    true
  );
  extraMaterials.push(b1BoilerLamp.bulbMat, b1BoilerLamp.haloMat);

  const b1CellarLamp = addCeilingLamp(
    'lamp_b1_cellar',
    0.0,
    -0.2,
    -0.8,
    -2.0,
    0x7898a8,
    9.5,
    15,
    1.4,
    0xc4dce8,
    0x7898a8,
    true
  );
  extraMaterials.push(b1CellarLamp.bulbMat, b1CellarLamp.haloMat);

  const b1DungeonLamp = addCeilingLamp(
    'lamp_b1_dungeon',
    -7.5,
    -0.2,
    -0.8,
    -2.5,
    0x6e8fa6,
    9.0,
    14.5,
    1.4,
    0xbcd4e4,
    0x6e8fa6,
    true
  );
  extraMaterials.push(b1DungeonLamp.bulbMat, b1DungeonLamp.haloMat);

  // Cool moonlight guide glow spilling through B1 Sewer Exit Grate
  virtualLights.push({
    id: 'b1_sewer_moon',
    position: { x: -7.8, y: -2.2, z: 8.6 },
    color: 0x5ce0b8,
    baseIntensity: 11.0,
    intensityScale: 1.0,
    distance: 13.5,
    decay: 1.35,
  });

  // Subtle pale cyan guide glow above 3F Escape Chute hatch
  virtualLights.push({
    id: 'chute_3f_guide',
    position: { x: 10.6, y: 10.2, z: -8.5 },
    color: 0x62d8e8,
    baseIntensity: 7.5,
    intensityScale: 1.0,
    distance: 9.0,
    decay: 1.4,
  });

  return {
    virtualLights,
    lightPool,
    hemiLight: hemi,
    ambientLight: ambient,
    foyerLampRef,
    breakerLampRef,
    foyerBulbMat,
    foyerHaloMat,
    extraMaterials,
  };
}

// =========================================================================
// STAGE 3 DYNAMIC MECHANISM RIG BUILDERS
// =========================================================================
