import * as THREE from 'three';

export interface ManorTextureSet {
  woodFloor: THREE.CanvasTexture;
  woodFloorBump: THREE.CanvasTexture;
  woodFloorRoughness: THREE.CanvasTexture;
  wallpaper: THREE.CanvasTexture;
  wallpaperBump: THREE.CanvasTexture;
  wallpaperRoughness: THREE.CanvasTexture;
  wainscot: THREE.CanvasTexture;
  wainscotBump: THREE.CanvasTexture;
  plasterCeiling: THREE.CanvasTexture;
  plasterCeilingBump: THREE.CanvasTexture;
  rustedIron: THREE.CanvasTexture;
  rustedIronBump: THREE.CanvasTexture;
  rustedIronRoughness: THREE.CanvasTexture;
  darkOak: THREE.CanvasTexture;
  darkOakBump: THREE.CanvasTexture;
  darkOakRoughness: THREE.CanvasTexture;
  bathroomTile: THREE.CanvasTexture;
  bathroomTileBump: THREE.CanvasTexture;
  bathroomTileRoughness: THREE.CanvasTexture;
  atticPlanks: THREE.CanvasTexture;
  atticPlanksBump: THREE.CanvasTexture;
  crateWood: THREE.CanvasTexture;
  crateWoodBump: THREE.CanvasTexture;
  carpet: THREE.CanvasTexture;
  carpetBump: THREE.CanvasTexture;
  mattress: THREE.CanvasTexture;
  mattressBump: THREE.CanvasTexture;
  stoneBrick: THREE.CanvasTexture;
  stoneBrickBump: THREE.CanvasTexture;
  stoneBrickRoughness: THREE.CanvasTexture;
  stoneFloor: THREE.CanvasTexture;
  stoneFloorBump: THREE.CanvasTexture;
  stoneFloorRoughness: THREE.CanvasTexture;
  bookshelf: THREE.CanvasTexture;
  bookshelfBump: THREE.CanvasTexture;
  kitchenTile: THREE.CanvasTexture;
  kitchenTileBump: THREE.CanvasTexture;
  portrait: THREE.CanvasTexture;
  mirrorGlass: THREE.CanvasTexture;
  courtyardGround: THREE.CanvasTexture;
  courtyardGroundBump: THREE.CanvasTexture;
  brokenGlass: THREE.CanvasTexture;
  softHalo: THREE.CanvasTexture;
  dustMote: THREE.CanvasTexture;
  dispose(): void;
}

export interface ManorMaterialSet {
  woodFloor: THREE.MeshStandardMaterial;
  atticFloor: THREE.MeshStandardMaterial;
  bathroomFloor: THREE.MeshStandardMaterial;
  stoneFloor: THREE.MeshStandardMaterial;
  courtyardGround: THREE.MeshStandardMaterial;
  brokenGlass: THREE.MeshStandardMaterial;
  wallpaper: THREE.MeshStandardMaterial;
  wainscot: THREE.MeshStandardMaterial;
  atticWall: THREE.MeshStandardMaterial;
  bathroomWall: THREE.MeshStandardMaterial;
  stoneBrick: THREE.MeshStandardMaterial;
  kitchenWall: THREE.MeshStandardMaterial;
  bookshelf: THREE.MeshStandardMaterial;
  plasterCeiling: THREE.MeshStandardMaterial;
  darkOak: THREE.MeshStandardMaterial;
  rustedIron: THREE.MeshStandardMaterial;
  crateWood: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  antiqueBronze: THREE.MeshStandardMaterial;
  matteBlack: THREE.MeshStandardMaterial;
  carpet: THREE.MeshStandardMaterial;
  mattress: THREE.MeshStandardMaterial;
  porcelain: THREE.MeshStandardMaterial;
  portrait: THREE.MeshStandardMaterial;
  mirrorGlass: THREE.MeshStandardMaterial;
  dispose(): void;
}

/** Deterministic PRNG (Mulberry32) so procedural PBR textures look identical every run */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to obtain 2D canvas context for procedural texture generation');
  }
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor = true,
  repeat = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draw seamlessly tiled radial grime/stain blotches by wrapping around canvas boundaries.
 */
function addSeamlessBlotches(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rng: () => number,
  count: number,
  colorRgb: string,
  maxAlpha: number,
  minRadius = 18,
  maxRadius = 82
): void {
  for (let i = 0; i < count; i++) {
    const cx = rng() * w;
    const cy = rng() * h;
    const r = minRadius + rng() * (maxRadius - minRadius);
    const alpha = (0.28 + rng() * 0.72) * maxAlpha;

    for (const ox of [-w, 0, w]) {
      const x = cx + ox;
      if (x + r < 0 || x - r > w) continue;
      for (const oy of [-h, 0, h]) {
        const y = cy + oy;
        if (y + r < 0 || y - r > h) continue;
        const grad = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
        grad.addColorStop(0, `rgba(${colorRgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(${colorRgb}, ${(alpha * 0.36).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${colorRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

/**
 * Draw subtle woven micro-grain speckles for surface tactile realism.
 */
function addMicroNoise(
  ctx: CanvasRenderingContext2D,
  size: number,
  rng: () => number,
  count: number,
  darkAlpha: number,
  lightAlpha: number
): void {
  for (let i = 0; i < count; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const s = 1 + (rng() > 0.7 ? 1 : 0);
    if (rng() > 0.5) {
      ctx.fillStyle = `rgba(12, 10, 9, ${(rng() * darkAlpha).toFixed(3)})`;
    } else {
      ctx.fillStyle = `rgba(235, 224, 206, ${(rng() * lightAlpha).toFixed(3)})`;
    }
    ctx.fillRect(x, y, s, s);
  }
}

// ============================================================================
// 1. AGED HARDWOOD FLOOR (Albedo + Bump + Roughness)
// ============================================================================
function createWoodFloorSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(104729);

  ctx.fillStyle = '#2d1e15';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  // Roughness: lighter = rougher (matte), darker = glossier worn varnish
  rCtx.fillStyle = '#b4b4b4';
  rCtx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;

  for (let row = 0; row < plankCount; row++) {
    const y0 = row * plankH;
    const jointX = Math.floor((row * 179 + 67) % size);
    const segments = [
      { x: 0, w: jointX },
      { x: jointX, w: size - jointX },
    ];

    for (const seg of segments) {
      if (seg.w <= 0) continue;
      const tone = Math.floor(rng() * 24) - 12;
      const warm = Math.floor(rng() * 10) - 5;
      const r = 82 + tone + warm;
      const g = 56 + Math.floor(tone * 0.78);
      const b = 38 + Math.floor(tone * 0.56);

      // Subtle vertical bevel gradient across each plank
      const pGrad = ctx.createLinearGradient(0, y0, 0, y0 + plankH);
      pGrad.addColorStop(0, `rgb(${Math.max(20, r - 18)},${Math.max(14, g - 13)},${Math.max(10, b - 9)})`);
      pGrad.addColorStop(0.12, `rgb(${r},${g},${b})`);
      pGrad.addColorStop(0.88, `rgb(${Math.max(24, r - 6)},${Math.max(16, g - 5)},${Math.max(12, b - 4)})`);
      pGrad.addColorStop(1, `rgb(${Math.max(18, r - 22)},${Math.max(12, g - 16)},${Math.max(8, b - 11)})`);
      ctx.fillStyle = pGrad;
      ctx.fillRect(seg.x, y0 + 1.5, seg.w, plankH - 3);

      // Plank height crown in bump map
      const bGrad = bCtx.createLinearGradient(0, y0, 0, y0 + plankH);
      bGrad.addColorStop(0, '#444444');
      bGrad.addColorStop(0.1, '#a4a4a4');
      bGrad.addColorStop(0.9, '#9c9c9c');
      bGrad.addColorStop(1, '#3e3e3e');
      bCtx.fillStyle = bGrad;
      bCtx.fillRect(seg.x, y0 + 1.5, seg.w, plankH - 3);

      // Satin worn varnish variation per plank in roughness map
      const rVal = 112 + Math.floor(rng() * 44);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(seg.x, y0 + 1.5, seg.w, plankH - 3);

      // Fine organic wood fibers
      for (let s = 0; s < 36; s++) {
        const sy = y0 + 3 + rng() * (plankH - 6);
        const dark = rng() > 0.36;
        const wCtrl1 = (rng() - 0.5) * 4.2;
        const wCtrl2 = (rng() - 0.5) * 4.2;
        const lw = 0.7 + rng() * 1.5;

        ctx.strokeStyle = dark
          ? `rgba(22, 13, 8, ${(0.14 + rng() * 0.22).toFixed(2)})`
          : `rgba(142, 102, 66, ${(0.09 + rng() * 0.16).toFixed(2)})`;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(seg.x, sy);
        ctx.bezierCurveTo(
          seg.x + seg.w * 0.33,
          sy + wCtrl1,
          seg.x + seg.w * 0.66,
          sy + wCtrl2,
          seg.x + seg.w,
          sy
        );
        ctx.stroke();

        bCtx.strokeStyle = dark ? 'rgba(65,65,65,0.28)' : 'rgba(190,190,190,0.22)';
        bCtx.lineWidth = lw * 0.9;
        bCtx.beginPath();
        bCtx.moveTo(seg.x, sy);
        bCtx.bezierCurveTo(
          seg.x + seg.w * 0.33,
          sy + wCtrl1,
          seg.x + seg.w * 0.66,
          sy + wCtrl2,
          seg.x + seg.w,
          sy
        );
        bCtx.stroke();
      }

      // Realistic elliptical wood knot with concentric rings
      if (rng() > 0.58 && seg.w > 54) {
        const kx = seg.x + 24 + rng() * (seg.w - 48);
        const ky = y0 + 13 + rng() * (plankH - 26);
        const rx = 5 + rng() * 5.5;
        const ry = 2.4 + rng() * 2.4;
        const rot = (rng() - 0.5) * 0.25;
        ctx.fillStyle = 'rgba(20, 12, 7, 0.72)';
        ctx.beginPath();
        ctx.ellipse(kx, ky, rx, ry, rot, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(42, 26, 15, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(kx, ky, rx + 3.5, ry + 2.2, rot, 0, Math.PI * 2);
        ctx.stroke();

        bCtx.fillStyle = '#383838';
        bCtx.beginPath();
        bCtx.ellipse(kx, ky, rx, ry, rot, 0, Math.PI * 2);
        bCtx.fill();
      }
    }

    // Deep recessed horizontal plank seam
    ctx.fillStyle = '#140c07';
    ctx.fillRect(0, y0, size, 3);
    bCtx.fillStyle = '#0c0c0c';
    bCtx.fillRect(0, y0, size, 3.5);
    rCtx.fillStyle = '#f2f2f2';
    rCtx.fillRect(0, y0, size, 4);

    // End joint + recessed dark nail heads
    ctx.fillStyle = '#150d08';
    ctx.fillRect(jointX - 1, y0, 2.5, plankH);
    bCtx.fillStyle = '#141414';
    bCtx.fillRect(jointX - 1, y0, 2.8, plankH);
    rCtx.fillStyle = '#ebebeb';
    rCtx.fillRect(jointX - 1.5, y0, 3.5, plankH);

    for (const ny of [y0 + 12, y0 + plankH - 12]) {
      for (const nx of [(jointX + 7) % size, (jointX - 7 + size) % size]) {
        ctx.fillStyle = '#241b15';
        ctx.beginPath();
        ctx.arc(nx, ny, 2.1, 0, Math.PI * 2);
        ctx.fill();
        bCtx.fillStyle = '#282828';
        bCtx.beginPath();
        bCtx.arc(nx, ny, 2.3, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  }

  // Seamless damp grime & dusty scuff patches (matte in roughness)
  addSeamlessBlotches(ctx, size, size, rng, 14, '16, 12, 9', 0.28, 22, 86);
  addSeamlessBlotches(ctx, size, size, rng, 6, '44, 48, 30', 0.14, 24, 68);
  addSeamlessBlotches(rCtx, size, size, rng, 16, '230, 230, 230', 0.48, 26, 92);
  addMicroNoise(ctx, size, rng, 1600, 0.12, 0.06);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 2. VICTORIAN DAMASK WALLPAPER (Seamless Albedo + Embossed Bump + Roughness)
// ============================================================================
function drawDamaskMedallion(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  strokeColor: string,
  fillColor: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Outer ogee botanical frame
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = fillColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.bezierCurveTo(13, -18, 17, -7, 11, 0);
  ctx.bezierCurveTo(17, 7, 13, 18, 0, 24);
  ctx.bezierCurveTo(-13, 18, -17, 7, -11, 0);
  ctx.bezierCurveTo(-17, -7, -13, -18, 0, -24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner gothic fleur-de-lis crest
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.bezierCurveTo(4, -7, 5, -2, 0, 6);
  ctx.bezierCurveTo(-5, -2, -4, -7, 0, -14);
  ctx.closePath();
  ctx.stroke();

  // Side scrolling leaves
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(dir * 6, -4, dir * 10, -2, dir * 7, 6);
    ctx.bezierCurveTo(dir * 5, 10, dir * 2, 12, 0, 14);
    ctx.stroke();
  }

  ctx.restore();
}

function createWallpaperSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(223007);

  // Rich atmospheric antique slate-sage plaster base (100% seamlessly tileable!)
  ctx.fillStyle = '#474c41';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#787878';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#dedede';
  rCtx.fillRect(0, 0, size, size);

  // Fine Victorian damask vertical stripes + pinstripe borders (8 stripes across 512px = 64px each)
  const stripeW = 64;
  for (let x = 0; x < size; x += stripeW) {
    const idx = x / stripeW;
    const isDark = idx % 2 === 0;
    ctx.fillStyle = isDark ? 'rgba(54, 62, 52, 0.84)' : 'rgba(78, 79, 64, 0.78)';
    ctx.fillRect(x, 0, stripeW, size);

    // Subtle silk satin sheen on alternating stripes
    rCtx.fillStyle = isDark ? '#c6c6c6' : '#e0e0e0';
    rCtx.fillRect(x, 0, stripeW, size);

    // Delicate double pinstripes flanking each damask band
    ctx.fillStyle = 'rgba(34, 38, 30, 0.42)';
    ctx.fillRect(x, 0, 2, size);
    ctx.fillStyle = 'rgba(136, 134, 108, 0.16)';
    ctx.fillRect(x + 3, 0, 1.5, size);
    ctx.fillRect(x + stripeW - 4.5, 0, 1.5, size);

    bCtx.fillStyle = '#5e5e5e';
    bCtx.fillRect(x, 0, 2, size);
    bCtx.fillStyle = '#929292';
    bCtx.fillRect(x + 3, 0, 1.5, size);

    // Embossed Victorian damask medallions staggered cleanly (period = 128px -> 4 rows in 512px)
    const yOffset = isDark ? 0 : 64;
    for (let y = yOffset; y < size + 64; y += 128) {
      const cx = x + stripeW * 0.5;
      const cy = y % size;
      for (const wy of [cy - size, cy, cy + size]) {
        if (wy < -40 || wy > size + 40) continue;
        drawDamaskMedallion(
          ctx,
          cx,
          wy,
          1.15,
          isDark ? 'rgba(128, 128, 102, 0.30)' : 'rgba(42, 46, 36, 0.34)',
          isDark ? 'rgba(44, 52, 42, 0.22)' : 'rgba(98, 96, 76, 0.16)'
        );
        // Raised embossed damask thread in bump map + subtle satin sheen in roughness map
        drawDamaskMedallion(bCtx, cx, wy, 1.15, 'rgba(218,218,218,0.52)', 'rgba(155,155,155,0.28)');
        drawDamaskMedallion(rCtx, cx, wy, 1.15, 'rgba(148,148,148,0.55)', 'rgba(176,176,176,0.3)');
      }
    }
  }

  // Fine woven linen-fabric horizontal + vertical micro-thread texture
  ctx.fillStyle = 'rgba(24, 24, 20, 0.055)';
  for (let y = 0; y < size; y += 4) {
    ctx.fillRect(0, y, size, 1);
  }
  bCtx.fillStyle = 'rgba(110, 110, 110, 0.16)';
  for (let y = 0; y < size; y += 4) {
    bCtx.fillRect(0, y, size, 1);
  }

  // Organic damp plaster water-stains, subtle mildew patina & aged yellowing (100% seamless!)
  addSeamlessBlotches(ctx, size, size, rng, 18, '26, 28, 22', 0.28, 28, 96);
  addSeamlessBlotches(ctx, size, size, rng, 12, '66, 56, 38', 0.20, 26, 84);
  addSeamlessBlotches(ctx, size, size, rng, 8, '18, 20, 16', 0.24, 20, 62);

  // Subtle organic vertical water seepage streaks (soft feathered, zero hard boxes!)
  for (let i = 0; i < 24; i++) {
    const dx = rng() * size;
    const dy = rng() * size;
    const dl = 70 + rng() * 160;
    const dw = 2 + rng() * 4.5;
    for (const oy of [-size, 0, size]) {
      const y = dy + oy;
      if (y + dl < 0 || y > size) continue;
      const grad = ctx.createLinearGradient(dx, y, dx, y + dl);
      grad.addColorStop(0, 'rgba(24, 22, 16, 0)');
      grad.addColorStop(0.22, 'rgba(24, 22, 16, 0.24)');
      grad.addColorStop(1, 'rgba(24, 22, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(dx, y, dw, dl);
    }
  }

  // Very subtle aged plaster blisters / hairline cracks (natural, NOT chunky paper polygons!)
  for (let c = 0; c < 6; c++) {
    let px = rng() * size;
    let py = rng() * size;
    ctx.strokeStyle = 'rgba(24, 22, 18, 0.36)';
    ctx.lineWidth = 1.0;
    bCtx.strokeStyle = 'rgba(30, 30, 30, 0.65)';
    bCtx.lineWidth = 1.5;
    ctx.beginPath();
    bCtx.beginPath();
    ctx.moveTo(px, py);
    bCtx.moveTo(px, py);
    for (let s = 0; s < 5; s++) {
      px += (rng() - 0.5) * 32;
      py += 10 + rng() * 26;
      ctx.lineTo(px, py);
      bCtx.lineTo(px, py);
    }
    ctx.stroke();
    bCtx.stroke();
  }

  // Make damp grime patches rougher in roughness map
  addSeamlessBlotches(rCtx, size, size, rng, 16, '248, 248, 248', 0.42, 28, 96);
  addMicroNoise(ctx, size, rng, 2200, 0.1, 0.06);
  addMicroNoise(bCtx, size, rng, 2200, 0.14, 0.14);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 3. CARVED VICTORIAN WAINSCOTING PANELING (Albedo + Bump)
// ============================================================================
function createWainscotSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(311909);

  ctx.fillStyle = '#382418';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#8e8e8e';
  bCtx.fillRect(0, 0, size, size);

  // Fine vertical antique oak wood grain
  for (let i = 0; i < 160; i++) {
    const x = rng() * size;
    const dark = rng() > 0.35;
    ctx.strokeStyle = dark
      ? `rgba(22, 13, 8, ${(0.16 + rng() * 0.22).toFixed(2)})`
      : `rgba(104, 68, 42, ${(0.10 + rng() * 0.15).toFixed(2)})`;
    ctx.lineWidth = 0.8 + rng() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + (rng() - 0.5) * 3, size);
    ctx.stroke();
  }

  // Two recessed Victorian beveled wainscoting panels per 512px horizontal tile
  const panels = 2;
  const pw = size / panels;
  for (let p = 0; p < panels; p++) {
    const x0 = p * pw;
    const padX = 24;
    const padY = 34;
    const rw = pw - padX * 2;
    const rh = size - padY * 2;

    // Recessed inner panel field
    ctx.fillStyle = 'rgba(32, 20, 13, 0.52)';
    ctx.fillRect(x0 + padX, padY, rw, rh);
    bCtx.fillStyle = '#525252';
    bCtx.fillRect(x0 + padX, padY, rw, rh);

    // Raised inner beveled center tablet
    const inPad = 14;
    ctx.fillStyle = 'rgba(66, 42, 27, 0.58)';
    ctx.fillRect(x0 + padX + inPad, padY + inPad, rw - inPad * 2, rh - inPad * 2);
    bCtx.fillStyle = '#b6b6b6';
    bCtx.fillRect(x0 + padX + inPad, padY + inPad, rw - inPad * 2, rh - inPad * 2);

    // Crisp molding shadow & highlight lines
    ctx.strokeStyle = 'rgba(14, 8, 5, 0.78)';
    ctx.lineWidth = 4;
    ctx.strokeRect(x0 + padX, padY, rw, rh);
    ctx.strokeStyle = 'rgba(128, 86, 54, 0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x0 + padX + inPad, padY + inPad, rw - inPad * 2, rh - inPad * 2);

    bCtx.strokeStyle = '#181818';
    bCtx.lineWidth = 5;
    bCtx.strokeRect(x0 + padX, padY, rw, rh);
    bCtx.strokeStyle = '#e0e0e0';
    bCtx.lineWidth = 3;
    bCtx.strokeRect(x0 + padX + inPad, padY + inPad, rw - inPad * 2, rh - inPad * 2);
  }

  addSeamlessBlotches(ctx, size, size, rng, 10, '18, 12, 8', 0.25, 24, 72);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 4. SEAMLESS AGED PLASTER CEILING (512x512 Albedo + Bump)
// ============================================================================
function createPlasterCeilingSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(339211);

  ctx.fillStyle = '#4e4b44';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Soft trowel plaster clouds (seamlessly wrapped, zero visible tile grid!)
  addSeamlessBlotches(ctx, size, size, rng, 28, '64, 58, 48', 0.22, 34, 110);
  addSeamlessBlotches(ctx, size, size, rng, 22, '38, 34, 28', 0.24, 30, 95);
  addSeamlessBlotches(ctx, size, size, rng, 12, '24, 24, 20', 0.22, 22, 74);

  addSeamlessBlotches(bCtx, size, size, rng, 26, '175, 175, 175', 0.25, 28, 95);
  addSeamlessBlotches(bCtx, size, size, rng, 22, '75, 75, 75', 0.25, 24, 88);

  // Delicate subtle plaster cracks (far softer & finer than previous jagged lines)
  for (let c = 0; c < 6; c++) {
    let x = rng() * size;
    let y = rng() * size;
    ctx.strokeStyle = 'rgba(26, 23, 19, 0.34)';
    ctx.lineWidth = 0.9;
    bCtx.strokeStyle = 'rgba(32, 32, 32, 0.60)';
    bCtx.lineWidth = 1.4;
    ctx.beginPath();
    bCtx.beginPath();
    ctx.moveTo(x, y);
    bCtx.moveTo(x, y);
    for (let s = 0; s < 7; s++) {
      x += (rng() - 0.5) * 32;
      y += (rng() - 0.5) * 32;
      ctx.lineTo(x, y);
      bCtx.lineTo(x, y);
    }
    ctx.stroke();
    bCtx.stroke();
  }

  addMicroNoise(ctx, size, rng, 3400, 0.11, 0.08);
  addMicroNoise(bCtx, size, rng, 3400, 0.18, 0.18);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 5. RUSTED CORRUGATED IRON (512x512 Albedo + Bump + Roughness)
// ============================================================================
function createRustedIronSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(448813);

  ctx.fillStyle = '#34383d';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7e7e7e';
  bCtx.fillRect(0, 0, size, size);
  // Bare forged steel has crisp metallic gloss (~0.38 = #626262), rust is matte (#e6e6e6)
  rCtx.fillStyle = '#6c6c6c';
  rCtx.fillRect(0, 0, size, size);

  // Horizontal rolled steel corrugations
  for (let y = 0; y < size; y += 32) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 32);
    grad.addColorStop(0, 'rgba(14, 16, 20, 0.45)');
    grad.addColorStop(0.22, 'rgba(104, 112, 120, 0.18)');
    grad.addColorStop(0.55, 'rgba(42, 46, 52, 0.06)');
    grad.addColorStop(1, 'rgba(12, 14, 18, 0.36)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, size, 32);

    const bg = bCtx.createLinearGradient(0, y, 0, y + 32);
    bg.addColorStop(0, '#2a2a2a');
    bg.addColorStop(0.28, '#bababa');
    bg.addColorStop(0.75, '#787878');
    bg.addColorStop(1, '#2a2a2a');
    bCtx.fillStyle = bg;
    bCtx.fillRect(0, y, size, 32);
  }

  // Multi-tone oxidized rust blooms (matte in roughness, pitted in bump!)
  addSeamlessBlotches(ctx, size, size, rng, 28, '124, 56, 26', 0.48, 16, 76);
  addSeamlessBlotches(ctx, size, size, rng, 22, '78, 36, 18', 0.44, 14, 62);
  addSeamlessBlotches(ctx, size, size, rng, 14, '22, 24, 28', 0.34, 18, 66);

  addSeamlessBlotches(rCtx, size, size, rng, 34, '235, 235, 235', 0.78, 16, 78);
  addSeamlessBlotches(bCtx, size, size, rng, 26, '52, 52, 52', 0.35, 14, 52);

  // Metallic wear scratches (bright steel edge, smooth in roughness)
  for (let i = 0; i < 42; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const dx = (rng() - 0.5) * 68;
    const dy = (rng() - 0.5) * 18;
    ctx.strokeStyle = `rgba(176, 186, 196, ${(0.18 + rng() * 0.22).toFixed(2)})`;
    ctx.lineWidth = 0.8 + rng() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();

    rCtx.strokeStyle = 'rgba(42, 42, 42, 0.7)';
    rCtx.lineWidth = 1.2;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + dx, y + dy);
    rCtx.stroke();
  }

  // Raised steel rivets along horizontal seams
  for (let x = 24; x < size; x += 64) {
    for (let y = 16; y < size; y += 64) {
      ctx.fillStyle = '#1b1f23';
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(154, 114, 84, 0.55)';
      ctx.beginPath();
      ctx.arc(x - 1, y - 1, 1.8, 0, Math.PI * 2);
      ctx.fill();

      bCtx.fillStyle = '#ececec';
      bCtx.beginPath();
      bCtx.arc(x, y, 4.2, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  addMicroNoise(ctx, size, rng, 2000, 0.14, 0.08);
  addMicroNoise(bCtx, size, rng, 2000, 0.18, 0.18);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 6. CARVED ANTIQUE DARK OAK (512x512 Seamless Albedo + Bump + Roughness)
// ============================================================================
function createDarkOakSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(559103);

  ctx.fillStyle = '#432a1c';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#848484';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#a4a4a4';
  rCtx.fillRect(0, 0, size, size);

  // Subtle vertical staved timber boards (cleanly tiled without fake painted box borders!)
  const staves = 4;
  const staveW = size / staves;
  for (let s = 0; s < staves; s++) {
    const x0 = s * staveW;
    const delta = Math.floor(rng() * 14) - 7;
    ctx.fillStyle = `rgb(${68 + delta}, ${43 + Math.floor(delta * 0.7)}, ${28 + Math.floor(delta * 0.5)})`;
    ctx.fillRect(x0, 0, staveW, size);

    ctx.fillStyle = 'rgba(18, 10, 6, 0.55)';
    ctx.fillRect(x0, 0, 2, size);
    bCtx.fillStyle = '#363636';
    bCtx.fillRect(x0, 0, 2.5, size);
  }

  // Rich flowing antique walnut/oak vertical grain
  for (let i = 0; i < 240; i++) {
    const x = rng() * size;
    const dark = rng() > 0.34;
    const c1 = (rng() - 0.5) * 10;
    const c2 = (rng() - 0.5) * 10;
    const lw = 0.8 + rng() * 2.0;

    ctx.strokeStyle = dark
      ? `rgba(24, 14, 8, ${(0.16 + rng() * 0.24).toFixed(2)})`
      : `rgba(120, 78, 48, ${(0.10 + rng() * 0.16).toFixed(2)})`;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + c1, size * 0.33, x + c2, size * 0.66, x, size);
    ctx.stroke();

    bCtx.strokeStyle = dark ? 'rgba(56,56,56,0.3)' : 'rgba(180,180,180,0.22)';
    bCtx.lineWidth = lw * 0.85;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(x + c1, size * 0.33, x + c2, size * 0.66, x, size);
    bCtx.stroke();
  }

  addSeamlessBlotches(ctx, size, size, rng, 14, '18, 11, 7', 0.24, 22, 74);
  addSeamlessBlotches(rCtx, size, size, rng, 14, '215, 215, 215', 0.45, 26, 84);
  addMicroNoise(ctx, size, rng, 1500, 0.1, 0.05);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 7. CRACKED VICTORIAN BATHROOM TILE (512x512 Albedo + Bump + Roughness)
// ============================================================================
function createBathroomTileSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(662381);

  // Recessed mildewed mortar grout
  ctx.fillStyle = '#202421';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#f2f2f2';
  rCtx.fillRect(0, 0, size, size);

  const tiles = 8;
  const step = size / tiles;

  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const tx = gx * step + 2.5;
      const ty = gy * step + 2.5;
      const tw = step - 5;
      const th = step - 5;

      const delta = Math.floor(rng() * 18) - 9;
      const r = 108 + delta;
      const g = 118 + delta;
      const b = 112 + delta;

      const grad = ctx.createLinearGradient(tx, ty, tx + tw, ty + th);
      grad.addColorStop(0, `rgb(${r + 8},${g + 8},${b + 6})`);
      grad.addColorStop(1, `rgb(${r - 10},${g - 8},${b - 8})`);
      ctx.fillStyle = grad;
      ctx.fillRect(tx, ty, tw, th);

      // Raised glazed ceramic tile face in bump & glossy glaze in roughness
      bCtx.fillStyle = '#d4d4d4';
      bCtx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      bCtx.strokeStyle = '#929292';
      bCtx.lineWidth = 2;
      bCtx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);

      const glazeRough = 56 + Math.floor(rng() * 28);
      rCtx.fillStyle = `rgb(${glazeRough},${glazeRough},${glazeRough})`;
      rCtx.fillRect(tx, ty, tw, th);

      // Ceramic bevel sheen
      ctx.strokeStyle = 'rgba(204, 216, 210, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx + 1, ty + 1, tw - 2, th - 2);

      // Occasional organic hairline ceramic crack
      if (rng() > 0.78) {
        const sx = tx + rng() * tw;
        const mx = tx + tw * (0.3 + rng() * 0.4);
        const my = ty + th * (0.35 + rng() * 0.35);
        const ex = tx + rng() * tw;
        ctx.strokeStyle = 'rgba(22, 24, 22, 0.72)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(sx, ty);
        ctx.lineTo(mx, my);
        ctx.lineTo(ex, ty + th);
        ctx.stroke();

        bCtx.strokeStyle = '#1a1a1a';
        bCtx.lineWidth = 2;
        bCtx.beginPath();
        bCtx.moveTo(sx, ty);
        bCtx.lineTo(mx, my);
        bCtx.lineTo(ex, ty + th);
        bCtx.stroke();
      }
    }
  }

  // Damp mildew & rust water stains (roughen glazed tiles organically)
  addSeamlessBlotches(ctx, size, size, rng, 18, '34, 46, 30', 0.34, 20, 74);
  addSeamlessBlotches(ctx, size, size, rng, 12, '88, 50, 24', 0.26, 16, 58);
  addSeamlessBlotches(rCtx, size, size, rng, 20, '230, 230, 230', 0.56, 18, 72);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 8. WEATHERED ATTIC PLANKS (512x512 Albedo + Bump)
// ============================================================================
function createAtticPlanksSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(771527);

  ctx.fillStyle = '#2c231b';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;

  for (let row = 0; row < plankCount; row++) {
    const y0 = row * plankH;
    const tone = Math.floor(rng() * 22) - 11;
    const r = 88 + tone;
    const g = 71 + Math.floor(tone * 0.8);
    const b = 55 + Math.floor(tone * 0.7);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y0 + 2, size, plankH - 4);
    bCtx.fillStyle = '#9a9a9a';
    bCtx.fillRect(0, y0 + 2, size, plankH - 4);

    for (let s = 0; s < 38; s++) {
      const sy = y0 + 3 + rng() * (plankH - 6);
      const dark = rng() > 0.4;
      const lw = 0.9 + rng() * 1.8;
      ctx.strokeStyle = dark
        ? `rgba(28, 21, 15, ${(0.18 + rng() * 0.24).toFixed(2)})`
        : `rgba(150, 132, 108, ${(0.12 + rng() * 0.16).toFixed(2)})`;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(size, sy + (rng() - 0.5) * 4);
      ctx.stroke();

      bCtx.strokeStyle = dark ? 'rgba(48,48,48,0.34)' : 'rgba(186,186,186,0.24)';
      bCtx.lineWidth = lw;
      bCtx.beginPath();
      bCtx.moveTo(0, sy);
      bCtx.lineTo(size, sy + (rng() - 0.5) * 4);
      bCtx.stroke();
    }

    ctx.fillStyle = '#18120c';
    ctx.fillRect(0, y0, size, 3.5);
    bCtx.fillStyle = '#0c0c0c';
    bCtx.fillRect(0, y0, size, 4);
  }

  addSeamlessBlotches(ctx, size, size, rng, 18, '124, 118, 108', 0.2, 24, 86);
  addSeamlessBlotches(ctx, size, size, rng, 14, '22, 18, 13', 0.28, 22, 78);
  addMicroNoise(ctx, size, rng, 2000, 0.14, 0.08);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 9. CRATE WOOD (256x256 Albedo + Bump)
// ============================================================================
function createCrateWoodSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(884209);

  ctx.fillStyle = '#62472d';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#8a8a8a';
  bCtx.fillRect(0, 0, size, size);

  const slats = 5;
  const slatH = size / slats;
  for (let i = 0; i < slats; i++) {
    const y0 = i * slatH;
    const delta = Math.floor(rng() * 16) - 8;
    ctx.fillStyle = `rgb(${108 + delta}, ${80 + delta}, ${52 + delta})`;
    ctx.fillRect(0, y0 + 1, size, slatH - 2);
    ctx.fillStyle = '#24180e';
    ctx.fillRect(0, y0, size, 2.5);
    bCtx.fillStyle = '#181818';
    bCtx.fillRect(0, y0, size, 3);
  }

  // Raised shipping crate perimeter & diagonal bracing
  ctx.strokeStyle = 'rgba(68, 48, 28, 0.78)';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, size - 18, size - 18);
  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.lineTo(size - 14, size - 14);
  ctx.stroke();

  bCtx.strokeStyle = '#cfcfcf';
  bCtx.lineWidth = 18;
  bCtx.strokeRect(9, 9, size - 18, size - 18);
  bCtx.beginPath();
  bCtx.moveTo(14, 14);
  bCtx.lineTo(size - 14, size - 14);
  bCtx.stroke();

  addSeamlessBlotches(ctx, size, size, rng, 12, '24, 18, 12', 0.28, 14, 48);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 10. ORNATE VICTORIAN CARPET (512x512 Albedo + Woven Bump)
// ============================================================================
function createCarpetSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(991231);

  ctx.fillStyle = '#531b20';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7c7c7c';
  bCtx.fillRect(0, 0, size, size);

  // Subtle deeper woven crimson center field
  ctx.fillStyle = '#47151a';
  ctx.fillRect(42, 24, size - 84, size - 48);

  // Ornate faded gold-ochre geometric borders
  ctx.strokeStyle = 'rgba(182, 144, 78, 0.62)';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 12, size - 40, size - 24);
  ctx.strokeStyle = 'rgba(148, 112, 56, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(36, 22, size - 72, size - 44);

  bCtx.strokeStyle = '#bcbcbc';
  bCtx.lineWidth = 8;
  bCtx.strokeRect(20, 12, size - 40, size - 24);

  // Repeating ornamental corner/runner diamond medallions
  for (let y = 64; y < size; y += 128) {
    drawDamaskMedallion(
      ctx,
      size * 0.5,
      y,
      2.2,
      'rgba(176, 136, 72, 0.34)',
      'rgba(96, 28, 34, 0.32)'
    );
    drawDamaskMedallion(bCtx, size * 0.5, y, 2.2, 'rgba(192,192,192,0.45)', 'rgba(140,140,140,0.2)');
  }

  // Dense woven textile thread grain
  for (let i = 0; i < 6500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(130, 42, 48, 0.24)' : 'rgba(34, 12, 15, 0.28)';
    ctx.fillRect(x, y, 2, 2);
    bCtx.fillStyle = rng() > 0.5 ? 'rgba(190,190,190,0.2)' : 'rgba(70,70,70,0.2)';
    bCtx.fillRect(x, y, 2, 2);
  }

  addSeamlessBlotches(ctx, size, size, rng, 14, '22, 10, 11', 0.3, 24, 82);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 11. AGED LINEN MATTRESS FABRIC (256x256 Albedo + Bump)
// ============================================================================
function createMattressSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(112233);

  ctx.fillStyle = '#8b8071';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Vintage ticking stripes
  for (let x = 0; x < size; x += 16) {
    ctx.fillStyle = 'rgba(66, 62, 56, 0.22)';
    ctx.fillRect(x, 0, 3, size);
    ctx.fillStyle = 'rgba(176, 166, 150, 0.16)';
    ctx.fillRect(x + 4, 0, 1.5, size);
  }

  // Tufted mattress dimples
  for (let gx = 32; gx < size; gx += 64) {
    for (let gy = 32; gy < size; gy += 64) {
      const grad = ctx.createRadialGradient(gx, gy, 1, gx, gy, 12);
      grad.addColorStop(0, 'rgba(32, 28, 22, 0.5)');
      grad.addColorStop(1, 'rgba(32, 28, 22, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, 12, 0, Math.PI * 2);
      ctx.fill();

      const bGrad = bCtx.createRadialGradient(gx, gy, 1, gx, gy, 14);
      bGrad.addColorStop(0, '#222222');
      bGrad.addColorStop(1, '#808080');
      bCtx.fillStyle = bGrad;
      bCtx.beginPath();
      bCtx.arc(gx, gy, 14, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  addSeamlessBlotches(ctx, size, size, rng, 10, '56, 46, 34', 0.24, 16, 48);
  addMicroNoise(ctx, size, rng, 1200, 0.1, 0.08);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 11B. B1 DAMP CELLAR STONE BRICK WALL (512x512 Albedo + Bump + Roughness)
// ============================================================================
function createStoneBrickSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(882101);

  ctx.fillStyle = '#1f2326';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#ececec';
  rCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const rowH = size / rows;
  const cols = 4;
  const colW = size / cols;

  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x0 = c * colW + offset;
      const tone = Math.floor(rng() * 26) - 13;
      const cool = Math.floor(rng() * 10);
      const R = clampByte(66 + tone);
      const G = clampByte(72 + tone + Math.floor(cool * 0.4));
      const B = clampByte(76 + tone + cool);

      const g = ctx.createLinearGradient(x0, y0, x0, y0 + rowH);
      g.addColorStop(0, `rgb(${clampByte(R + 12)},${clampByte(G + 12)},${clampByte(B + 12)})`);
      g.addColorStop(0.5, `rgb(${R},${G},${B})`);
      g.addColorStop(1, `rgb(${clampByte(R - 16)},${clampByte(G - 16)},${clampByte(B - 14)})`);
      ctx.fillStyle = g;
      ctx.fillRect(x0 + 3, y0 + 3, colW - 6, rowH - 6);

      const bVal = 152 + Math.floor(rng() * 44);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(x0 + 4, y0 + 4, colW - 8, rowH - 8);

      // Damp sheen variation per stone block
      const rVal = 135 + Math.floor(rng() * 85);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(x0 + 3, y0 + 3, colW - 6, rowH - 6);

      // Chiseled stone grain lines
      for (let k = 0; k < 10; k++) {
        const lx = x0 + 6 + rng() * (colW - 12);
        const ly = y0 + 6 + rng() * (rowH - 12);
        ctx.fillStyle = rng() > 0.5 ? 'rgba(18, 22, 24, 0.25)' : 'rgba(142, 152, 158, 0.14)';
        ctx.fillRect(lx, ly, 8 + rng() * 20, 1.5);
      }
    }
  }

  // Mossy seepage & damp glossy water streaks (dark in roughness = wet shine!)
  addSeamlessBlotches(ctx, size, size, rng, 18, '24, 46, 32', 0.34, 20, 72);
  addSeamlessBlotches(ctx, size, size, rng, 16, '14, 18, 22', 0.36, 22, 76);
  addSeamlessBlotches(rCtx, size, size, rng, 20, '58, 58, 58', 0.65, 24, 84);
  addMicroNoise(ctx, size, rng, 2400, 0.14, 0.08);
  addMicroNoise(bCtx, size, rng, 2200, 0.18, 0.18);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

// ============================================================================
// 11C. B1 WET FLAGSTONE & DRAINAGE FLOOR (512x512 Albedo + Bump + Roughness)
// ============================================================================
function createStoneFloorSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const [cRgh, rCtx] = makeCanvas(size, size);
  const rng = createRng(882209);

  ctx.fillStyle = '#181c1f';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#242424';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#dcdcdc';
  rCtx.fillRect(0, 0, size, size);

  const grid = 4;
  const cell = size / grid;
  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      const x0 = gx * cell;
      const y0 = gy * cell;
      const delta = Math.floor(rng() * 22) - 11;
      ctx.fillStyle = `rgb(${54 + delta},${58 + delta},${62 + delta})`;
      ctx.fillRect(x0 + 4, y0 + 4, cell - 8, cell - 8);
      bCtx.fillStyle = `rgb(${156 + delta},${156 + delta},${156 + delta})`;
      bCtx.fillRect(x0 + 5, y0 + 5, cell - 10, cell - 10);
      const rVal = 110 + Math.floor(rng() * 75);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(x0 + 4, y0 + 4, cell - 8, cell - 8);
    }
  }

  // Wet standing puddle gloss patches (very low roughness = specular flashlight shimmer!)
  addSeamlessBlotches(ctx, size, size, rng, 14, '18, 28, 30', 0.34, 30, 96);
  addSeamlessBlotches(rCtx, size, size, rng, 18, '36, 36, 36', 0.78, 28, 92);
  addMicroNoise(ctx, size, rng, 2000, 0.14, 0.08);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
    roughness: finalizeTexture(cRgh, false),
  };
}

// ============================================================================
// 11D. 2F STUDY ANTIQUE BOOKSHELF SPINES (512x512 Albedo + Bump)
// ============================================================================
function createBookshelfSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(914021);

  // Dark recessed oak back panel
  ctx.fillStyle = '#1b110b';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#282828';
  bCtx.fillRect(0, 0, size, size);

  const spineColors = [
    '#5e1d20', '#233b2e', '#1e2c44', '#6b4d26',
    '#432a1d', '#3a2238', '#4f3b26', '#2e3338',
  ];

  const shelves = 4;
  const shelfH = size / shelves;
  for (let s = 0; s < shelves; s++) {
    const sy = s * shelfH;
    // Books sitting on shelf
    let bx = 10;
    while (bx < size - 16) {
      if (rng() < 0.08) {
        bx += 14 + rng() * 14; // Occasional eerie empty gap
        continue;
      }
      const bw = 11 + Math.floor(rng() * 14);
      const bh = shelfH * (0.58 + rng() * 0.28);
      const by = sy + shelfH - 14 - bh;
      const col = spineColors[Math.floor(rng() * spineColors.length)];

      ctx.fillStyle = col;
      ctx.fillRect(bx, by, bw - 1, bh);
      // Spine shadow & highlight bevel
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.fillRect(bx + bw - 3, by, 2, bh);
      ctx.fillStyle = 'rgba(255, 238, 200, 0.14)';
      ctx.fillRect(bx + 1, by, 2, bh);

      // Tarnished gold foil title bands
      ctx.fillStyle = 'rgba(202, 168, 92, 0.55)';
      ctx.fillRect(bx + 2, by + 10, bw - 5, 2.5);
      ctx.fillRect(bx + 2, by + bh - 14, bw - 5, 2.5);
      if (rng() > 0.45) {
        ctx.fillRect(bx + 2, by + 16, bw - 5, 1.5);
      }

      const bVal = 155 + Math.floor(rng() * 55);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(bx + 1, by, bw - 2, bh);

      bx += bw + 1;
    }

    // Thick dark oak horizontal shelf plank
    ctx.fillStyle = '#3f2617';
    ctx.fillRect(0, sy + shelfH - 14, size, 14);
    ctx.fillStyle = 'rgba(130, 86, 52, 0.35)';
    ctx.fillRect(0, sy + shelfH - 14, size, 2.5);
    ctx.fillStyle = 'rgba(12, 7, 4, 0.72)';
    ctx.fillRect(0, sy + shelfH - 3, size, 3);
    bCtx.fillStyle = '#e0e0e0';
    bCtx.fillRect(0, sy + shelfH - 14, size, 14);
  }

  // Side vertical frame stiles
  ctx.fillStyle = '#341f13';
  ctx.fillRect(0, 0, 10, size);
  ctx.fillRect(size - 10, 0, 10, size);
  bCtx.fillStyle = '#ebebeb';
  bCtx.fillRect(0, 0, 10, size);
  bCtx.fillRect(size - 10, 0, 10, size);

  addSeamlessBlotches(ctx, size, size, rng, 10, '12, 9, 7', 0.28, 22, 68);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 11E. 1F KITCHEN AGED SOOTY CERAMIC TILE WALL (256x256 Albedo + Bump)
// ============================================================================
function createKitchenTileSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(771451);

  ctx.fillStyle = '#2d2922';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#343434';
  bCtx.fillRect(0, 0, size, size);

  const step = 32;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const tone = Math.floor(rng() * 18) - 9;
      ctx.fillStyle = `rgb(${112 + tone},${102 + tone},${84 + tone})`;
      ctx.fillRect(x + 1.5, y + 1.5, step - 3, step - 3);
      bCtx.fillStyle = '#c8c8c8';
      bCtx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  addSeamlessBlotches(ctx, size, size, rng, 14, '34, 24, 16', 0.34, 14, 52);
  addMicroNoise(ctx, size, rng, 900, 0.1, 0.06);

  return {
    albedo: finalizeTexture(cCol, true),
    bump: finalizeTexture(cBmp, false),
  };
}

// ============================================================================
// 12. 6-PAINTING GOTHIC OIL ATLAS (768x512 = 3 cols x 2 rows, 1 Draw Call!)
// ============================================================================
function drawPortraitCellBorder(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  s: number,
  rng: () => number
): void {
  // Aged oil varnish + fine craquelure + vignette per cell
  ctx.fillStyle = 'rgba(40, 28, 15, 0.18)';
  ctx.fillRect(ox, oy, s, s);

  ctx.strokeStyle = 'rgba(14, 11, 8, 0.38)';
  ctx.lineWidth = 0.85;
  for (let i = 0; i < 16; i++) {
    let cx = ox + rng() * s;
    let cy = oy + rng() * s;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let k = 0; k < 3; k++) {
      cx = Math.max(ox, Math.min(ox + s, cx + (rng() - 0.5) * 28));
      cy = Math.max(oy, Math.min(oy + s, cy + (rng() - 0.5) * 28));
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  const vig = ctx.createRadialGradient(ox + s * 0.5, oy + s * 0.48, s * 0.24, ox + s * 0.5, oy + s * 0.5, s * 0.68);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,5,4,0.78)');
  ctx.fillStyle = vig;
  ctx.fillRect(ox, oy, s, s);
}

function createPortraitTexture(): THREE.CanvasTexture {
  const cell = 256;
  const width = cell * 3; // 768
  const height = cell * 2; // 512
  const [canvas, ctx] = makeCanvas(width, height);
  const rng = createRng(666131);

  const drawCell = (col: number, row: number, fn: (ox: number, oy: number, s: number) => void): void => {
    const ox = col * cell;
    const oy = row * cell;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox, oy, cell, cell);
    ctx.clip();
    fn(ox, oy, cell);
    drawPortraitCellBorder(ctx, ox, oy, cell, rng);
    ctx.restore();
  };

  // --- Cell 0 (0, 0): Gaunt Manor Master Portrait ---
  drawCell(0, 0, (ox, oy, s) => {
    const bg = ctx.createRadialGradient(ox + s * 0.5, oy + s * 0.34, 12, ox + s * 0.5, oy + s * 0.5, s * 0.72);
    bg.addColorStop(0, '#3d3024');
    bg.addColorStop(0.5, '#1e1813');
    bg.addColorStop(1, '#090807');
    ctx.fillStyle = bg;
    ctx.fillRect(ox, oy, s, s);

    ctx.fillStyle = '#0e0c0d';
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.12, oy + s);
    ctx.bezierCurveTo(ox + s * 0.18, oy + s * 0.66, ox + s * 0.32, oy + s * 0.55, ox + s * 0.42, oy + s * 0.52);
    ctx.lineTo(ox + s * 0.58, oy + s * 0.52);
    ctx.bezierCurveTo(ox + s * 0.68, oy + s * 0.55, ox + s * 0.82, oy + s * 0.66, ox + s * 0.88, oy + s);
    ctx.closePath();
    ctx.fill();

    // Ivory cravat
    ctx.fillStyle = 'rgba(156, 142, 118, 0.74)';
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.45, oy + s * 0.54);
    ctx.lineTo(ox + s * 0.55, oy + s * 0.54);
    ctx.lineTo(ox + s * 0.5, oy + s * 0.72);
    ctx.closePath();
    ctx.fill();

    // Chiaroscuro gaunt face
    const fg = ctx.createRadialGradient(ox + s * 0.46, oy + s * 0.34, 4, ox + s * 0.5, oy + s * 0.4, s * 0.17);
    fg.addColorStop(0, '#b5a288');
    fg.addColorStop(0.58, '#776552');
    fg.addColorStop(1, '#1e1813');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(ox + s * 0.5, oy + s * 0.38, s * 0.105, s * 0.145, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#120f0e';
    ctx.beginPath();
    ctx.ellipse(ox + s * 0.5, oy + s * 0.27, s * 0.115, s * 0.08, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Sunken eyes & pinprick pupils
    ctx.fillStyle = 'rgba(10, 7, 7, 0.9)';
    ctx.beginPath();
    ctx.ellipse(ox + s * 0.455, oy + s * 0.365, 7, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(ox + s * 0.545, oy + s * 0.365, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(214, 192, 154, 0.8)';
    ctx.beginPath();
    ctx.arc(ox + s * 0.456, oy + s * 0.365, 1.5, 0, Math.PI * 2);
    ctx.arc(ox + s * 0.544, oy + s * 0.365, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- Cell 1 (1, 0): Veiled Lady with Clawed-Out Eyes ---
  drawCell(1, 0, (ox, oy, s) => {
    const bg = ctx.createRadialGradient(ox + s * 0.52, oy + s * 0.36, 10, ox + s * 0.5, oy + s * 0.5, s * 0.72);
    bg.addColorStop(0, '#30232b');
    bg.addColorStop(0.55, '#191318');
    bg.addColorStop(1, '#080608');
    ctx.fillStyle = bg;
    ctx.fillRect(ox, oy, s, s);

    // Dark mourning gown & wide lace collar
    ctx.fillStyle = '#100c11';
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.14, oy + s);
    ctx.quadraticCurveTo(ox + s * 0.28, oy + s * 0.58, ox + s * 0.5, oy + s * 0.54);
    ctx.quadraticCurveTo(ox + s * 0.72, oy + s * 0.58, ox + s * 0.86, oy + s);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(182, 168, 152, 0.46)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ox + s * 0.5, oy + s * 0.54, s * 0.11, 0.15, Math.PI - 0.15);
    ctx.stroke();

    // Pale portrait face & black mourning veil
    const face = ctx.createRadialGradient(ox + s * 0.5, oy + s * 0.36, 4, ox + s * 0.5, oy + s * 0.39, s * 0.15);
    face.addColorStop(0, '#c6bdb2');
    face.addColorStop(0.7, '#7c736b');
    face.addColorStop(1, '#262022');
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.ellipse(ox + s * 0.5, oy + s * 0.38, s * 0.095, s * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Flowing dark veil draping sides of head
    ctx.fillStyle = 'rgba(14, 10, 14, 0.86)';
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.3, oy + s * 0.65);
    ctx.quadraticCurveTo(ox + s * 0.32, oy + s * 0.18, ox + s * 0.5, oy + s * 0.17);
    ctx.quadraticCurveTo(ox + s * 0.68, oy + s * 0.18, ox + s * 0.7, oy + s * 0.65);
    ctx.lineTo(ox + s * 0.61, oy + s * 0.55);
    ctx.quadraticCurveTo(ox + s * 0.61, oy + s * 0.25, ox + s * 0.5, oy + s * 0.25);
    ctx.quadraticCurveTo(ox + s * 0.39, oy + s * 0.25, ox + s * 0.39, oy + s * 0.55);
    ctx.closePath();
    ctx.fill();

    // Three violent scratched crimson-rust claw slashes across eyes
    for (let k = -1; k <= 1; k++) {
      ctx.strokeStyle = 'rgba(110, 22, 18, 0.82)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(ox + s * 0.34, oy + s * (0.31 + k * 0.032));
      ctx.lineTo(ox + s * 0.67, oy + s * (0.42 + k * 0.032));
      ctx.stroke();

      ctx.strokeStyle = 'rgba(18, 12, 10, 0.9)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ox + s * 0.35, oy + s * (0.315 + k * 0.032));
      ctx.lineTo(ox + s * 0.66, oy + s * (0.425 + k * 0.032));
      ctx.stroke();
    }
  });

  // --- Cell 2 (2, 0): Stormy Hollow Manor Exterior Under Pale Moon ---
  drawCell(2, 0, (ox, oy, s) => {
    const sky = ctx.createLinearGradient(ox, oy, ox, oy + s);
    sky.addColorStop(0, '#0d1422');
    sky.addColorStop(0.55, '#1c2635');
    sky.addColorStop(1, '#090a0c');
    ctx.fillStyle = sky;
    ctx.fillRect(ox, oy, s, s);

    // Pale moon + mist halo
    const moon = ctx.createRadialGradient(ox + s * 0.72, oy + s * 0.24, 6, ox + s * 0.72, oy + s * 0.24, 54);
    moon.addColorStop(0, '#ebe3cc');
    moon.addColorStop(0.24, 'rgba(205, 198, 178, 0.45)');
    moon.addColorStop(1, 'rgba(30, 42, 62, 0)');
    ctx.fillStyle = moon;
    ctx.fillRect(ox, oy, s, s);

    // Jagged hill & gothic manor silhouette
    ctx.fillStyle = '#0c0d10';
    ctx.beginPath();
    ctx.moveTo(ox, oy + s);
    ctx.lineTo(ox, oy + s * 0.72);
    ctx.quadraticCurveTo(ox + s * 0.5, oy + s * 0.58, ox + s, oy + s * 0.74);
    ctx.lineTo(ox + s, oy + s);
    ctx.closePath();
    ctx.fill();

    // Manor walls & gabled attic roof
    ctx.fillStyle = '#14161a';
    ctx.fillRect(ox + s * 0.26, oy + s * 0.46, s * 0.48, s * 0.24);
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.22, oy + s * 0.46);
    ctx.lineTo(ox + s * 0.5, oy + s * 0.28);
    ctx.lineTo(ox + s * 0.78, oy + s * 0.46);
    ctx.closePath();
    ctx.fill();
    // Chimneys & bare dead tree
    ctx.fillRect(ox + s * 0.34, oy + s * 0.28, s * 0.05, s * 0.14);
    ctx.fillRect(ox + s * 0.62, oy + s * 0.30, s * 0.05, s * 0.12);

    // Single eerie glowing amber attic window!
    ctx.fillStyle = '#e8a23e';
    ctx.fillRect(ox + s * 0.475, oy + s * 0.365, s * 0.05, s * 0.065);
    ctx.fillStyle = 'rgba(232, 162, 62, 0.22)';
    ctx.beginPath();
    ctx.arc(ox + s * 0.5, oy + s * 0.395, 22, 0, Math.PI * 2);
    ctx.fill();

    // Dead twisted tree branches on left
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox + s * 0.14, oy + s * 0.78);
    ctx.quadraticCurveTo(ox + s * 0.16, oy + s * 0.54, ox + s * 0.22, oy + s * 0.4);
    ctx.moveTo(ox + s * 0.16, oy + s * 0.56);
    ctx.lineTo(ox + s * 0.07, oy + s * 0.42);
    ctx.stroke();
  });

  // --- Cell 3 (0, 1): Gothic Vanitas Still Life (Skull, Candle & Key) ---
  drawCell(0, 1, (ox, oy, s) => {
    const bg = ctx.createRadialGradient(ox + s * 0.44, oy + s * 0.42, 10, ox + s * 0.5, oy + s * 0.5, s * 0.72);
    bg.addColorStop(0, '#3a2a1c');
    bg.addColorStop(0.55, '#1a130e');
    bg.addColorStop(1, '#080605');
    ctx.fillStyle = bg;
    ctx.fillRect(ox, oy, s, s);

    // Heavy wooden table ledge
    ctx.fillStyle = '#251710';
    ctx.fillRect(ox, oy + s * 0.7, s, s * 0.3);

    // Aged ivory skull on left
    ctx.fillStyle = '#afa188';
    ctx.beginPath();
    ctx.arc(ox + s * 0.36, oy + s * 0.56, s * 0.115, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(ox + s * 0.31, oy + s * 0.63, s * 0.1, s * 0.07);
    ctx.fillStyle = '#15100c';
    ctx.beginPath();
    ctx.arc(ox + s * 0.325, oy + s * 0.565, 9, 0, Math.PI * 2);
    ctx.arc(ox + s * 0.395, oy + s * 0.565, 9, 0, Math.PI * 2);
    ctx.fill();

    // Brass candlestick & dying ember flame on right
    ctx.fillStyle = '#8b6a32';
    ctx.fillRect(ox + s * 0.64, oy + s * 0.54, s * 0.045, s * 0.17);
    ctx.fillRect(ox + s * 0.59, oy + s * 0.69, s * 0.145, s * 0.03);
    ctx.fillStyle = '#cbbca0';
    ctx.fillRect(ox + s * 0.645, oy + s * 0.38, s * 0.035, s * 0.16);
    const fl = ctx.createRadialGradient(ox + s * 0.662, oy + s * 0.35, 2, ox + s * 0.662, oy + s * 0.35, 26);
    fl.addColorStop(0, '#ffd478');
    fl.addColorStop(0.35, 'rgba(232, 134, 42, 0.55)');
    fl.addColorStop(1, 'rgba(232, 134, 42, 0)');
    ctx.fillStyle = fl;
    ctx.beginPath();
    ctx.arc(ox + s * 0.662, oy + s * 0.35, 26, 0, Math.PI * 2);
    ctx.fill();

    // Tarnished key resting in foreground
    ctx.strokeStyle = '#c8a556';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(ox + s * 0.48, oy + s * 0.79, 9, 0, Math.PI * 2);
    ctx.moveTo(ox + s * 0.52, oy + s * 0.79);
    ctx.lineTo(ox + s * 0.69, oy + s * 0.79);
    ctx.moveTo(ox + s * 0.64, oy + s * 0.79);
    ctx.lineTo(ox + s * 0.64, oy + s * 0.84);
    ctx.moveTo(ox + s * 0.68, oy + s * 0.79);
    ctx.lineTo(ox + s * 0.68, oy + s * 0.83);
    ctx.stroke();
  });

  // --- Cell 4 (1, 1): Charred & Slashed Ruined Canvas ---
  drawCell(1, 1, (ox, oy, s) => {
    ctx.fillStyle = '#1b1613';
    ctx.fillRect(ox, oy, s, s);
    // Faint ghost of ruined red drapery
    const dr = ctx.createLinearGradient(ox, oy, ox + s, oy + s);
    dr.addColorStop(0, '#3a1c1c');
    dr.addColorStop(0.6, '#1c1212');
    dr.addColorStop(1, '#0b0908');
    ctx.fillStyle = dr;
    ctx.fillRect(ox + 12, oy + 12, s - 24, s - 24);

    // Charred soot burn patch
    const burn = ctx.createRadialGradient(ox + s * 0.55, oy + s * 0.55, 8, ox + s * 0.55, oy + s * 0.55, s * 0.42);
    burn.addColorStop(0, 'rgba(7, 6, 6, 0.94)');
    burn.addColorStop(0.7, 'rgba(18, 14, 12, 0.65)');
    burn.addColorStop(1, 'rgba(18, 14, 12, 0)');
    ctx.fillStyle = burn;
    ctx.fillRect(ox, oy, s, s);

    // Deep diagonal blade tears exposing dark canvas backing
    for (const offset of [-18, 4, 24]) {
      ctx.strokeStyle = '#050404';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ox + s * 0.2 + offset, oy + s * 0.18);
      ctx.lineTo(ox + s * 0.72 + offset, oy + s * 0.82);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(168, 146, 118, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ox + s * 0.2 + offset + 3.5, oy + s * 0.18);
      ctx.lineTo(ox + s * 0.72 + offset + 3.5, oy + s * 0.82);
      ctx.stroke();
    }
  });

  // --- Cell 5 (2, 1): Sepia Architect's Secret Blueprint Clue (Bookcase + B1 Valve/Sewer!) ---
  drawCell(2, 1, (ox, oy, s) => {
    const parch = ctx.createRadialGradient(ox + s * 0.5, oy + s * 0.5, 16, ox + s * 0.5, oy + s * 0.5, s * 0.72);
    parch.addColorStop(0, '#7d6c52');
    parch.addColorStop(0.65, '#4b3f2f');
    parch.addColorStop(1, '#201a14');
    ctx.fillStyle = parch;
    ctx.fillRect(ox, oy, s, s);

    // Architectural double border
    ctx.strokeStyle = 'rgba(26, 19, 13, 0.72)';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + 16, oy + 16, s - 32, s - 32);

    // Top half sketch: 2F Pivoting Bookcase + Duct arrow
    ctx.strokeStyle = 'rgba(24, 18, 12, 0.82)';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + 34, oy + 36, 78, 56);
    ctx.beginPath();
    ctx.moveTo(ox + 34, oy + 54); ctx.lineTo(ox + 112, oy + 54);
    ctx.moveTo(ox + 34, oy + 72); ctx.lineTo(ox + 112, oy + 72);
    ctx.stroke();
    // Curved swing arrow indicating rotating bookcase
    ctx.strokeStyle = 'rgba(138, 34, 24, 0.86)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(ox + 112, oy + 92, 34, -Math.PI * 0.5, 0);
    ctx.stroke();

    // Bottom half sketch: B1 Valve Wheel -> Sewer Grate
    ctx.strokeStyle = 'rgba(22, 16, 11, 0.84)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ox + 68, oy + 178, 24, 0, Math.PI * 2);
    ctx.moveTo(ox + 44, oy + 178); ctx.lineTo(ox + 92, oy + 178);
    ctx.moveTo(ox + 68, oy + 154); ctx.lineTo(ox + 68, oy + 202);
    ctx.stroke();

    // Dotted secret tunnel line to sewer bars
    ctx.strokeStyle = 'rgba(138, 34, 24, 0.85)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(ox + 98, oy + 178);
    ctx.lineTo(ox + 160, oy + 178);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sewer exit grate icon on bottom-right
    ctx.strokeStyle = 'rgba(22, 16, 11, 0.85)';
    ctx.strokeRect(ox + 166, oy + 148, 52, 60);
    for (let gx = 178; gx <= 206; gx += 12) {
      ctx.beginPath();
      ctx.moveTo(ox + gx, oy + 148);
      ctx.lineTo(ox + gx, oy + 208);
      ctx.stroke();
    }
  });

  return finalizeTexture(canvas, true, false);
}

function createMirrorGlassTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(733199);

  // Tarnished mercury-silver antique mirror gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#4f5d66');
  grad.addColorStop(0.5, '#66747c');
  grad.addColorStop(1, '#3b454c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Desilvered dark foxing patina around mirror edges
  const vig = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.22, size * 0.5, size * 0.5, size * 0.68);
  vig.addColorStop(0, 'rgba(18, 22, 24, 0)');
  vig.addColorStop(0.72, 'rgba(22, 24, 22, 0.35)');
  vig.addColorStop(1, 'rgba(14, 15, 13, 0.85)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

  addSeamlessBlotches(ctx, size, size, rng, 14, '24, 28, 24', 0.32, 10, 36);

  // Diagonal hairline mirror crack in upper-right corner
  ctx.strokeStyle = 'rgba(14, 18, 20, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(size * 0.88, 0);
  ctx.lineTo(size * 0.72, size * 0.28);
  ctx.lineTo(size * 0.78, size * 0.44);
  ctx.lineTo(size, size * 0.62);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(216, 232, 240, 0.45)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(size * 0.88 + 1.5, 0);
  ctx.lineTo(size * 0.72 + 1.5, size * 0.28);
  ctx.lineTo(size * 0.78 + 1.5, size * 0.44);
  ctx.stroke();

  return finalizeTexture(canvas, true, false);
}

// ============================================================================
// 13. SOFT VOLUMETRIC LAMP HALO & FLOATING DUST MOTE SPRITES
// ============================================================================
function createSoftHaloTexture(): THREE.CanvasTexture {
  const size = 128;
  const [canvas, ctx] = makeCanvas(size, size);
  const c = size * 0.5;
  const grad = ctx.createRadialGradient(c, c, 2, c, c, c);
  grad.addColorStop(0, 'rgba(255, 244, 218, 0.92)');
  grad.addColorStop(0.22, 'rgba(255, 210, 146, 0.48)');
  grad.addColorStop(0.55, 'rgba(232, 162, 88, 0.14)');
  grad.addColorStop(1, 'rgba(232, 162, 88, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return finalizeTexture(canvas, true, false);
}

function createDustMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const [canvas, ctx] = makeCanvas(size, size);
  const c = size * 0.5;
  const grad = ctx.createRadialGradient(c, c, 1, c, c, c);
  grad.addColorStop(0, 'rgba(245, 236, 218, 0.95)');
  grad.addColorStop(0.35, 'rgba(225, 216, 198, 0.48)');
  grad.addColorStop(1, 'rgba(225, 216, 198, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return finalizeTexture(canvas, true, false);
}

function createCourtyardGroundSet(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBmp, bCtx] = makeCanvas(size, size);
  const rng = createRng(884211);

  ctx.fillStyle = '#242d33';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#484848';
  bCtx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 8;
  const cw = size / cols;
  const ch = size / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * ch;
      const shade = 52 + Math.floor(rng() * 24);
      ctx.fillStyle = `rgb(${shade},${shade + 5},${shade + 11})`;
      ctx.beginPath();
      ctx.roundRect(x + 3, y + 3, cw - 6, ch - 6, 8);
      ctx.fill();

      const bv = 155 + Math.floor(rng() * 45);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.beginPath();
      bCtx.roundRect(x + 4, y + 4, cw - 8, ch - 8, 7);
      bCtx.fill();
    }
  }
  addSeamlessBlotches(ctx, size, size, rng, 18, '36, 52, 48', 0.42, 18, 68);
  addSeamlessBlotches(ctx, size, size, rng, 14, '16, 22, 28', 0.35, 22, 76);
  addMicroNoise(ctx, size, rng, 1800, 0.16, 0.08);
  return {
    albedo: finalizeTexture(cCol, true, true),
    bump: finalizeTexture(cBmp, false, true),
  };
}

function createBrokenGlassTexture(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const rng = createRng(619044);
  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 64; i++) {
    const cx = 18 + rng() * (size - 36);
    const cy = 18 + rng() * (size - 36);
    const rad = 6 + rng() * 16;
    const sides = 3 + Math.floor(rng() * 2);
    const baseAng = rng() * Math.PI * 2;
    ctx.beginPath();
    for (let s = 0; s < sides; s++) {
      const a = baseAng + (s * Math.PI * 2) / sides + (rng() - 0.5) * 0.65;
      const rr = rad * (0.55 + rng() * 0.55);
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const alpha = 0.42 + rng() * 0.44;
    ctx.fillStyle =
      rng() > 0.45
        ? `rgba(210, 236, 250, ${alpha.toFixed(2)})`
        : `rgba(155, 198, 222, ${alpha.toFixed(2)})`;
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 250, 255, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  return finalizeTexture(c, true, true);
}

export function createManorTextures(): ManorTextureSet {
  const wood = createWoodFloorSet();
  const wall = createWallpaperSet();
  const wain = createWainscotSet();
  const ceil = createPlasterCeilingSet();
  const iron = createRustedIronSet();
  const oak = createDarkOakSet();
  const tile = createBathroomTileSet();
  const attic = createAtticPlanksSet();
  const crate = createCrateWoodSet();
  const carp = createCarpetSet();
  const matt = createMattressSet();
  const stoneBrick = createStoneBrickSet();
  const stoneFloor = createStoneFloorSet();
  const bookshelf = createBookshelfSet();
  const kitchenTile = createKitchenTileSet();
  const portrait = createPortraitTexture();
  const mirrorGlass = createMirrorGlassTexture();
  const courtyard = createCourtyardGroundSet();
  const brokenGlass = createBrokenGlassTexture();
  const softHalo = createSoftHaloTexture();
  const dustMote = createDustMoteTexture();

  const all: THREE.CanvasTexture[] = [
    wood.albedo,
    wood.bump,
    wood.roughness,
    wall.albedo,
    wall.bump,
    wall.roughness,
    wain.albedo,
    wain.bump,
    ceil.albedo,
    ceil.bump,
    iron.albedo,
    iron.bump,
    iron.roughness,
    oak.albedo,
    oak.bump,
    oak.roughness,
    tile.albedo,
    tile.bump,
    tile.roughness,
    attic.albedo,
    attic.bump,
    crate.albedo,
    crate.bump,
    carp.albedo,
    carp.bump,
    matt.albedo,
    matt.bump,
    stoneBrick.albedo,
    stoneBrick.bump,
    stoneBrick.roughness,
    stoneFloor.albedo,
    stoneFloor.bump,
    stoneFloor.roughness,
    bookshelf.albedo,
    bookshelf.bump,
    kitchenTile.albedo,
    kitchenTile.bump,
    portrait,
    mirrorGlass,
    courtyard.albedo,
    courtyard.bump,
    brokenGlass,
    softHalo,
    dustMote,
  ];

  return {
    woodFloor: wood.albedo,
    woodFloorBump: wood.bump,
    woodFloorRoughness: wood.roughness,
    wallpaper: wall.albedo,
    wallpaperBump: wall.bump,
    wallpaperRoughness: wall.roughness,
    wainscot: wain.albedo,
    wainscotBump: wain.bump,
    plasterCeiling: ceil.albedo,
    plasterCeilingBump: ceil.bump,
    rustedIron: iron.albedo,
    rustedIronBump: iron.bump,
    rustedIronRoughness: iron.roughness,
    darkOak: oak.albedo,
    darkOakBump: oak.bump,
    darkOakRoughness: oak.roughness,
    bathroomTile: tile.albedo,
    bathroomTileBump: tile.bump,
    bathroomTileRoughness: tile.roughness,
    atticPlanks: attic.albedo,
    atticPlanksBump: attic.bump,
    crateWood: crate.albedo,
    crateWoodBump: crate.bump,
    carpet: carp.albedo,
    carpetBump: carp.bump,
    mattress: matt.albedo,
    mattressBump: matt.bump,
    stoneBrick: stoneBrick.albedo,
    stoneBrickBump: stoneBrick.bump,
    stoneBrickRoughness: stoneBrick.roughness,
    stoneFloor: stoneFloor.albedo,
    stoneFloorBump: stoneFloor.bump,
    stoneFloorRoughness: stoneFloor.roughness,
    bookshelf: bookshelf.albedo,
    bookshelfBump: bookshelf.bump,
    kitchenTile: kitchenTile.albedo,
    kitchenTileBump: kitchenTile.bump,
    portrait,
    mirrorGlass,
    courtyardGround: courtyard.albedo,
    courtyardGroundBump: courtyard.bump,
    brokenGlass,
    softHalo,
    dustMote,
    dispose() {
      for (const tex of all) {
        tex.dispose();
      }
    },
  };
}

export function createManorMaterials(textures: ManorTextureSet): ManorMaterialSet {
  // Granny cold-pale desaturated material tuning (zero shadow maps, crisp contrast!)
  const woodFloor = new THREE.MeshStandardMaterial({
    map: textures.woodFloor,
    bumpMap: textures.woodFloorBump,
    bumpScale: 0.032,
    roughnessMap: textures.woodFloorRoughness,
    color: new THREE.Color(0xb6c2ce),
    roughness: 0.88,
    metalness: 0.06,
  });

  const atticFloor = new THREE.MeshStandardMaterial({
    map: textures.atticPlanks,
    bumpMap: textures.atticPlanksBump,
    bumpScale: 0.036,
    color: new THREE.Color(0xb2beca),
    roughness: 0.94,
    metalness: 0.02,
  });

  const bathroomFloor = new THREE.MeshStandardMaterial({
    map: textures.bathroomTile,
    bumpMap: textures.bathroomTileBump,
    bumpScale: 0.028,
    roughnessMap: textures.bathroomTileRoughness,
    color: new THREE.Color(0xc8d9e2),
    roughness: 0.72,
    metalness: 0.08,
  });

  const stoneFloor = new THREE.MeshStandardMaterial({
    map: textures.stoneFloor,
    bumpMap: textures.stoneFloorBump,
    bumpScale: 0.038,
    roughnessMap: textures.stoneFloorRoughness,
    color: new THREE.Color(0xbfcedb),
    roughness: 0.74,
    metalness: 0.08,
  });

  const courtyardGround = new THREE.MeshStandardMaterial({
    map: textures.courtyardGround,
    bumpMap: textures.courtyardGroundBump,
    bumpScale: 0.044,
    color: new THREE.Color(0xc6d8e8),
    roughness: 0.88,
    metalness: 0.05,
  });

  const brokenGlass = new THREE.MeshStandardMaterial({
    map: textures.brokenGlass,
    color: new THREE.Color(0xdcf0ff),
    emissive: new THREE.Color(0x4b7796),
    emissiveIntensity: 0.55,
    roughness: 0.14,
    metalness: 0.35,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });

  const wallpaper = new THREE.MeshStandardMaterial({
    map: textures.wallpaper,
    bumpMap: textures.wallpaperBump,
    bumpScale: 0.024,
    roughnessMap: textures.wallpaperRoughness,
    color: new THREE.Color(0xc0ccd8),
    roughness: 0.92,
    metalness: 0.02,
  });

  const wainscot = new THREE.MeshStandardMaterial({
    map: textures.wainscot,
    bumpMap: textures.wainscotBump,
    bumpScale: 0.038,
    color: new THREE.Color(0xaab8c4),
    roughness: 0.72,
    metalness: 0.08,
  });

  const atticWall = new THREE.MeshStandardMaterial({
    map: textures.atticPlanks,
    bumpMap: textures.atticPlanksBump,
    bumpScale: 0.036,
    color: new THREE.Color(0xc4baaa),
    roughness: 0.95,
    metalness: 0.02,
  });

  const bathroomWall = new THREE.MeshStandardMaterial({
    map: textures.bathroomTile,
    bumpMap: textures.bathroomTileBump,
    bumpScale: 0.026,
    roughnessMap: textures.bathroomTileRoughness,
    color: new THREE.Color(0xd2dcd8),
    roughness: 0.72,
    metalness: 0.06,
  });

  const stoneBrick = new THREE.MeshStandardMaterial({
    map: textures.stoneBrick,
    bumpMap: textures.stoneBrickBump,
    bumpScale: 0.042,
    roughnessMap: textures.stoneBrickRoughness,
    roughness: 0.84,
    metalness: 0.06,
  });

  const kitchenWall = new THREE.MeshStandardMaterial({
    map: textures.kitchenTile,
    bumpMap: textures.kitchenTileBump,
    bumpScale: 0.024,
    roughness: 0.76,
    metalness: 0.05,
  });

  const bookshelf = new THREE.MeshStandardMaterial({
    map: textures.bookshelf,
    bumpMap: textures.bookshelfBump,
    bumpScale: 0.034,
    roughness: 0.78,
    metalness: 0.06,
  });

  const plasterCeiling = new THREE.MeshStandardMaterial({
    map: textures.plasterCeiling,
    bumpMap: textures.plasterCeilingBump,
    bumpScale: 0.022,
    roughness: 0.96,
    metalness: 0.0,
  });

  const darkOak = new THREE.MeshStandardMaterial({
    map: textures.darkOak,
    bumpMap: textures.darkOakBump,
    bumpScale: 0.028,
    roughnessMap: textures.darkOakRoughness,
    roughness: 0.82,
    metalness: 0.08,
  });

  const rustedIron = new THREE.MeshStandardMaterial({
    map: textures.rustedIron,
    bumpMap: textures.rustedIronBump,
    bumpScale: 0.036,
    roughnessMap: textures.rustedIronRoughness,
    roughness: 0.82,
    metalness: 0.68,
  });

  const crateWood = new THREE.MeshStandardMaterial({
    map: textures.crateWood,
    bumpMap: textures.crateWoodBump,
    bumpScale: 0.032,
    roughness: 0.9,
    metalness: 0.04,
  });

  const brass = new THREE.MeshStandardMaterial({
    color: 0xb68a3c,
    emissive: new THREE.Color(0x221706),
    emissiveIntensity: 0.16,
    roughness: 0.34,
    metalness: 0.84,
  });

  const antiqueBronze = new THREE.MeshStandardMaterial({
    color: 0x5c4322,
    roughness: 0.58,
    metalness: 0.72,
  });

  const matteBlack = new THREE.MeshStandardMaterial({
    color: 0x0a0b0e,
    roughness: 0.96,
    metalness: 0.08,
  });

  const carpet = new THREE.MeshStandardMaterial({
    map: textures.carpet,
    bumpMap: textures.carpetBump,
    bumpScale: 0.022,
    roughness: 0.96,
    metalness: 0.0,
  });

  const mattress = new THREE.MeshStandardMaterial({
    map: textures.mattress,
    bumpMap: textures.mattressBump,
    bumpScale: 0.026,
    roughness: 0.92,
    metalness: 0.0,
  });

  const porcelain = new THREE.MeshStandardMaterial({
    color: 0x9aa49e,
    roughness: 0.32,
    metalness: 0.1,
  });

  const portrait = new THREE.MeshStandardMaterial({
    map: textures.portrait,
    roughness: 0.64,
    metalness: 0.06,
  });

  const mirrorGlass = new THREE.MeshStandardMaterial({
    map: textures.mirrorGlass,
    roughness: 0.16,
    metalness: 0.86,
  });

  const all = [
    woodFloor,
    atticFloor,
    bathroomFloor,
    stoneFloor,
    courtyardGround,
    brokenGlass,
    wallpaper,
    wainscot,
    atticWall,
    bathroomWall,
    stoneBrick,
    kitchenWall,
    bookshelf,
    plasterCeiling,
    darkOak,
    rustedIron,
    crateWood,
    brass,
    antiqueBronze,
    matteBlack,
    carpet,
    mattress,
    porcelain,
    portrait,
    mirrorGlass,
  ];

  return {
    woodFloor,
    atticFloor,
    bathroomFloor,
    stoneFloor,
    courtyardGround,
    brokenGlass,
    wallpaper,
    wainscot,
    atticWall,
    bathroomWall,
    stoneBrick,
    kitchenWall,
    bookshelf,
    plasterCeiling,
    darkOak,
    rustedIron,
    crateWood,
    brass,
    antiqueBronze,
    matteBlack,
    carpet,
    mattress,
    porcelain,
    portrait,
    mirrorGlass,
    dispose() {
      for (const mat of all) {
        mat.dispose();
      }
    },
  };
}
