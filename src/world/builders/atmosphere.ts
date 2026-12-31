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
  const count = 260;
  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const phases = new Float32Array(count);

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
    const x = -17.0 + rand() * 34.0;
    const y = floorY + 0.45 + rand() * 3.1;
    const z = floorIdx === 1 ? -17.2 + rand() * 30.4 : -9.2 + rand() * 22.4;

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
    color: 0xcfe2f5,
    size: 0.088,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.28,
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

/**
 * Granny-inspired Cold-Pale Zero-Shadow Lighting Rig:
 * - ZERO shadow-casting lights across the entire scene (eliminates GPU Shadow Pass for 60 FPS!)
 * - Cold overcast blue-white HemisphereLight + subtle raking no-shadow DirectionalLight for
 *   crisp wall-face shading contrast + compact 2-slot dynamic cold-white PointLight pool.
 */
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

  // 1. Cold pale overcast HemisphereLight (sky cold pale blue-white vs dark charcoal floor bounce)
  const hemi = new THREE.HemisphereLight(0xc2d5e8, 0x222b36, 1.18);
  root.add(hemi);

  // 2. Subtle raking moonlight DirectionalLight (castShadow = false) so X/Z wall planes read with 3D depth
  const moonDir = new THREE.DirectionalLight(0xd4e5f7, 0.44);
  moonDir.position.set(-16, 26, -20);
  moonDir.castShadow = false;
  root.add(moonDir);

  // 3. Soft cold slate ambient base so shadows remain creepy yet readable without any flashlight
  const ambient = new THREE.AmbientLight(0x3a4a5c, 0.34);
  root.add(ambient);

  // 4. Compact 2-slot dynamic PointLight pool (castShadow = false!) — together with player's
  //    soft local cold fill light, total active PointLights stay <= 3 across the entire 36x32m estate!
  const lightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 2; i++) {
    const pl = new THREE.PointLight(0xd2e4f5, 0, 18, 1.35);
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
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.018, 6, 16),
        materials.rustedIron
      );
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.y = -cordLen + 0.02;
      fixture.add(hoop);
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
      emissiveIntensity: 2.1,
      roughness: 0.2,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), bulbMat);
    bulb.position.y = -cordLen - 0.05;
    fixture.add(bulb);

    const { sprite: halo, mat: haloMat } = makeHaloSprite(lightColor, 0.95, 0.34);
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

  // === 1F Cold Pale Ceiling Lamps ===
  const {
    lamp: foyerLampRef,
    bulbMat: foyerBulbMat,
    haloMat: foyerHaloMat,
  } = addCeilingLamp('lamp_1f_foyer', 0.0, 3.8, 3.12, 11.2, 0xd4e6f7, 11.5, 19, 1.35, 0xeef6ff, 0xc4ddf5, true, true);

  // Batch all 19 non-flickering ceiling lamp fixtures & cold-white bulbs into 2 merged draw calls!
  const batchedLampFixtures = new THREE.Group();
  batchedLampFixtures.name = 'batched_ceiling_lamps';
  const sharedColdBulbMat = new THREE.MeshStandardMaterial({
    color: 0xeaf5ff,
    emissive: new THREE.Color(0xc2dcf4),
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });
  extraMaterials.push(sharedColdBulbMat);

  const extraLamps: Array<[string, number, number, number, number, number, number, number, boolean]> = [
    ['lamp_1f_central_hall', 0.0, 3.8, 3.25, -1.5, 0xc6dcf0, 11.0, 19, true],
    ['lamp_1f_dining', -12.4, 3.8, 3.25, -4.5, 0xbcd2e6, 9.5, 16, false],
    ['lamp_1f_kitchen', -14.0, 3.8, 3.25, 8.2, 0xcadff2, 10.0, 16, false],
    ['lamp_1f_chapel', 14.0, 3.8, 3.25, -4.2, 0xb0cde6, 10.0, 16, false],
    ['lamp_1f_garage', 13.6, 3.8, 3.25, 7.6, 0xc8dced, 10.5, 16, false],
    // 2F
    ['lamp_2f_gallery', 0.0, 7.8, 7.2, 1.2, 0xc6dcf2, 11.5, 19, true],
    ['lamp_2f_master', -14.0, 7.8, 7.2, 8.2, 0xbcd0e6, 9.5, 16, false],
    ['lamp_2f_nursery', -14.0, 7.8, 7.2, -4.2, 0xb2c8e0, 9.0, 15, false],
    ['lamp_2f_study', 12.6, 7.8, 7.2, 7.4, 0xc4d8ec, 10.0, 16, false],
    ['lamp_2f_trophy', 14.5, 7.8, 7.2, -4.2, 0xcce2f0, 10.0, 16, false],
    // 3F
    ['lamp_3f_west', -11.5, 11.6, 10.8, 1.5, 0xc2d6e8, 10.5, 18, false],
    ['lamp_3f_bridge', 0.6, 11.6, 10.8, -2.5, 0xbcd2e6, 10.0, 17, false],
    ['lamp_3f_east', 12.5, 11.6, 10.8, 3.0, 0xcce0f0, 11.0, 18, false],
    // B1
    ['lamp_b1_crypt', -1.8, -0.2, -0.8, 0.8, 0xa8c4d9, 10.0, 17, false],
    ['lamp_b1_dungeon', -13.0, -0.2, -0.8, -4.0, 0x9bb8cf, 9.5, 16, false],
    ['lamp_b1_laundry', -13.0, -0.2, -0.8, 8.0, 0xa4c0d6, 9.5, 16, false],
    ['lamp_b1_vault', -2.0, -0.2, -0.8, -6.0, 0xb8d4e8, 10.0, 15, false],
    ['lamp_b1_boiler', 11.0, -0.2, -0.8, -4.2, 0xbcd2e0, 10.5, 17, false],
    ['lamp_b1_coal', 11.8, -0.2, -0.8, 8.0, 0xa8c2d6, 9.5, 16, false],
  ];

  for (const [id, x, cy, ly, z, col, inten, dist, ring] of extraLamps) {
    const drop = Math.max(0.24, cy - ly);
    const cordLen = Math.max(0.12, drop - 0.12);

    const canopy = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.08, 0.05, 8),
      materials.rustedIron
    );
    canopy.position.set(x, cy - 0.025, z);
    batchedLampFixtures.add(canopy);

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, cordLen, 5),
      materials.rustedIron
    );
    cord.position.set(x, cy - cordLen * 0.5, z);
    batchedLampFixtures.add(cord);

    if (ring) {
      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.018, 6, 14),
        materials.rustedIron
      );
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(x, cy - cordLen + 0.02, z);
      batchedLampFixtures.add(hoop);
    }

    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.14, 8, 1, true),
      materials.rustedIron
    );
    shade.position.set(x, cy - cordLen + 0.01, z);
    batchedLampFixtures.add(shade);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 7, 5), sharedColdBulbMat);
    bulb.position.set(x, cy - cordLen - 0.05, z);
    batchedLampFixtures.add(bulb);

    // Keep soft additive halo sprite only on hero chandelier lamps to stay lean on draw calls
    if (ring) {
      const { sprite: halo, mat: haloMat } = makeHaloSprite(col, 0.95, 0.32);
      halo.position.set(x, cy - cordLen - 0.05, z);
      root.add(halo);
      extraMaterials.push(haloMat);
    }

    virtualLights.push({
      id,
      position: { x, y: ly, z },
      color: col,
      baseIntensity: inten,
      intensityScale: 1.0,
      distance: dist,
      decay: 1.35,
    });
  }

  mergeGroupChildrenByMaterial(batchedLampFixtures, false, false);
  root.add(batchedLampFixtures);

  // 3F Breaker indicator pooled light
  const breakerLampRef: VirtualLampLight = {
    id: 'breaker_3f',
    position: { x: breakerPos.x - 0.35, y: breakerPos.y + 0.25, z: breakerPos.z },
    color: 0xff3b3b,
    baseIntensity: 9.0,
    intensityScale: 1.0,
    distance: 13,
    decay: 1.4,
  };
  virtualLights.push(breakerLampRef);

  // Outdoor Backyard pale cold moonlit guide glow over Well & Backyard Escape Gate
  virtualLights.push(
    {
      id: 'yard_moon_gate',
      position: { x: 0.0, y: 3.4, z: -15.6 },
      color: 0xaed4f2,
      baseIntensity: 13.0,
      intensityScale: 1.0,
      distance: 20,
      decay: 1.25,
    },
    {
      id: 'yard_moon_greenhouse',
      position: { x: -14.0, y: 3.2, z: -14.0 },
      color: 0x9ec6e6,
      baseIntensity: 10.5,
      intensityScale: 1.0,
      distance: 17,
      decay: 1.3,
    },
    {
      id: 'b1_sewer_moon',
      position: { x: 0.0, y: -2.2, z: 12.6 },
      color: 0x7ce6d2,
      baseIntensity: 11.0,
      intensityScale: 1.0,
      distance: 14,
      decay: 1.35,
    },
    {
      id: 'chute_3f_guide',
      position: { x: 16.5, y: 10.1, z: -8.6 },
      color: 0x78e4f5,
      baseIntensity: 7.5,
      intensityScale: 1.0,
      distance: 9.5,
      decay: 1.4,
    },
    {
      id: 'chute_2f_guide',
      position: { x: -16.5, y: 6.1, z: 12.6 },
      color: 0x78e4f5,
      baseIntensity: 7.5,
      intensityScale: 1.0,
      distance: 9.5,
      decay: 1.4,
    }
  );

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
