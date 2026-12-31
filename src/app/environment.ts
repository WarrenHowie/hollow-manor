import * as THREE from 'three';

/**
 * Bakes a lightweight procedural gothic-manor PBR environment map via PMREMGenerator
 * so metallic/glossy materials (brass, rusted iron, keys, tools, axe blade, ceramic tiles)
 * reflect warm amber sconces and cool midnight-blue window bounce instead of looking flat.
 */
export function createManorEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileCubemapShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x090c13);

  const unitPlane = new THREE.PlaneGeometry(1, 1);
  const tempMaterials: THREE.Material[] = [];

  const makeCardMat = (hex: number, radiance = 1.0): THREE.MeshBasicMaterial => {
    const color = new THREE.Color(hex).multiplyScalar(radiance);
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    tempMaterials.push(mat);
    return mat;
  };

  const addOrientedCard = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    hex: number,
    radiance: number,
    rotX?: number,
    rotY?: number,
  ): void => {
    const mesh = new THREE.Mesh(unitPlane, makeCardMat(hex, radiance));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, 1);
    if (rotX !== undefined || rotY !== undefined) {
      mesh.rotation.set(rotX ?? 0, rotY ?? 0, 0);
    } else {
      mesh.lookAt(0, 0, 0);
    }
    envScene.add(mesh);
  };

  // Dark timber floor, shadowy plaster ceiling, and wainscoting walls
  addOrientedCard(0, -3.2, 0, 14, 14, 0x19120d, 1.0, -Math.PI * 0.5, 0);
  addOrientedCard(0, 4.4, 0, 14, 14, 0x10131a, 1.0, Math.PI * 0.5, 0);
  addOrientedCard(0, 0.6, -6.6, 14, 8, 0x141317, 1.0, 0, 0);
  addOrientedCard(0, 0.6, 6.6, 14, 8, 0x161214, 1.0, 0, Math.PI);
  addOrientedCard(-6.6, 0.6, 0, 14, 8, 0x11151e, 1.0, 0, Math.PI * 0.5);
  addOrientedCard(6.6, 0.6, 0, 14, 8, 0x181310, 1.0, 0, -Math.PI * 0.5);

  // Subtle warm dark-oak floor bounce so undersides of brass/iron props retain definition
  addOrientedCard(0, -3.05, 0.4, 5.4, 5.4, 0x2c2016, 0.9, -Math.PI * 0.5, 0);

  // Warm amber ceiling chandelier & stairwell sconce bounce cards (HDR radiance for specular glints)
  addOrientedCard(0, 4.15, -0.7, 2.3, 2.3, 0xffbe72, 4.2, Math.PI * 0.5, 0);
  addOrientedCard(4.0, 2.5, 2.4, 1.35, 1.65, 0xffa855, 2.8);
  addOrientedCard(-4.1, 1.9, -2.6, 1.15, 1.35, 0xf29f50, 2.2);

  // Cool midnight-blue window moonlight bounce cards for chiaroscuro metal contrast
  addOrientedCard(-6.25, 1.5, 1.8, 2.4, 3.6, 0x6c92d8, 2.6);
  addOrientedCard(5.9, 1.7, -3.1, 2.0, 3.0, 0x5a7ec2, 2.0);
  addOrientedCard(0.3, 2.3, -6.25, 3.2, 1.8, 0x7599dc, 1.6);

  const envTarget = pmrem.fromScene(envScene, 0.04);
  const envTexture = envTarget.texture;

  envScene.clear();
  unitPlane.dispose();
  for (const mat of tempMaterials) {
    mat.dispose();
  }
  pmrem.dispose();

  let targetDisposed = false;
  const onTextureDispose = (): void => {
    if (targetDisposed) return;
    targetDisposed = true;
    envTexture.removeEventListener('dispose', onTextureDispose);
    envTarget.dispose();
  };
  envTexture.addEventListener('dispose', onTextureDispose);

  return envTexture;
}
