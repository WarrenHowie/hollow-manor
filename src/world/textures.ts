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
  portrait: THREE.CanvasTexture;
  mirrorGlass: THREE.CanvasTexture;
  softHalo: THREE.CanvasTexture;
  dustMote: THREE.CanvasTexture;
  dispose(): void;
}

export interface ManorMaterialSet {
  woodFloor: THREE.MeshStandardMaterial;
  atticFloor: THREE.MeshStandardMaterial;
  bathroomFloor: THREE.MeshStandardMaterial;
  wallpaper: THREE.MeshStandardMaterial;
  wainscot: THREE.MeshStandardMaterial;
  atticWall: THREE.MeshStandardMaterial;
  bathroomWall: THREE.MeshStandardMaterial;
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
  tex.anisotropy = 8;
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
// 12. HAUNTED VICTORIAN OIL PORTRAIT (512x512 Canvas Painting)
// ============================================================================
function createPortraitTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(666131);

  // Deep baroque burnt-umber & charcoal oil background
  const bg = ctx.createRadialGradient(size * 0.5, size * 0.34, 24, size * 0.5, size * 0.5, size * 0.74);
  bg.addColorStop(0, '#3d3024');
  bg.addColorStop(0.45, '#1f1914');
  bg.addColorStop(1, '#090807');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Textured oil brushstrokes in background
  for (let i = 0; i < 72; i++) {
    const x = rng() * size;
    const y = rng() * size * 0.75;
    const rx = 20 + rng() * 64;
    const ry = 8 + rng() * 20;
    ctx.fillStyle =
      rng() > 0.45
        ? `rgba(68, 54, 40, ${(0.05 + rng() * 0.08).toFixed(3)})`
        : `rgba(14, 11, 9, ${(0.08 + rng() * 0.1).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tall Victorian velvet coat silhouette with high upturned lapels
  ctx.fillStyle = '#0e0c0d';
  ctx.beginPath();
  ctx.moveTo(size * 0.12, size);
  ctx.bezierCurveTo(size * 0.17, size * 0.67, size * 0.31, size * 0.56, size * 0.41, size * 0.52);
  ctx.lineTo(size * 0.59, size * 0.52);
  ctx.bezierCurveTo(size * 0.69, size * 0.56, size * 0.83, size * 0.67, size * 0.88, size);
  ctx.closePath();
  ctx.fill();

  // Subtle folded coat shoulder sheen
  ctx.strokeStyle = 'rgba(72, 60, 50, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.24, size * 0.94);
  ctx.quadraticCurveTo(size * 0.36, size * 0.66, size * 0.43, size * 0.54);
  ctx.moveTo(size * 0.76, size * 0.94);
  ctx.quadraticCurveTo(size * 0.64, size * 0.66, size * 0.57, size * 0.54);
  ctx.stroke();

  // Aged ivory silk cravat / Victorian jabot with subtle shadow pleats
  const cravatGrad = ctx.createLinearGradient(size * 0.45, size * 0.54, size * 0.55, size * 0.74);
  cravatGrad.addColorStop(0, 'rgba(154, 140, 118, 0.72)');
  cravatGrad.addColorStop(1, 'rgba(54, 46, 38, 0.25)');
  ctx.fillStyle = cravatGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.445, size * 0.54);
  ctx.lineTo(size * 0.555, size * 0.54);
  ctx.lineTo(size * 0.53, size * 0.73);
  ctx.lineTo(size * 0.5, size * 0.68);
  ctx.lineTo(size * 0.47, size * 0.73);
  ctx.closePath();
  ctx.fill();

  // Shadowed neck
  ctx.fillStyle = '#3c3128';
  ctx.fillRect(size * 0.46, size * 0.48, size * 0.08, size * 0.08);

  // Sculpted gaunt Victorian face (chiaroscuro directional oil lighting from upper-left)
  const faceGrad = ctx.createRadialGradient(
    size * 0.46,
    size * 0.34,
    6,
    size * 0.51,
    size * 0.4,
    78
  );
  faceGrad.addColorStop(0, '#b5a288');
  faceGrad.addColorStop(0.55, '#7c6a56');
  faceGrad.addColorStop(0.86, '#3b3026');
  faceGrad.addColorStop(1, '#1a1511');
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.24);
  ctx.bezierCurveTo(size * 0.61, size * 0.25, size * 0.615, size * 0.41, size * 0.57, size * 0.48);
  ctx.bezierCurveTo(size * 0.54, size * 0.525, size * 0.46, size * 0.525, size * 0.43, size * 0.48);
  ctx.bezierCurveTo(size * 0.385, size * 0.41, size * 0.39, size * 0.25, size * 0.5, size * 0.24);
  ctx.closePath();
  ctx.fill();

  // Swept dark Victorian hair framing temples & forehead
  ctx.fillStyle = '#13100f';
  ctx.beginPath();
  ctx.moveTo(size * 0.39, size * 0.38);
  ctx.bezierCurveTo(size * 0.36, size * 0.26, size * 0.42, size * 0.19, size * 0.5, size * 0.195);
  ctx.bezierCurveTo(size * 0.59, size * 0.19, size * 0.64, size * 0.26, size * 0.61, size * 0.39);
  ctx.bezierCurveTo(size * 0.59, size * 0.31, size * 0.555, size * 0.265, size * 0.5, size * 0.27);
  ctx.bezierCurveTo(size * 0.445, size * 0.265, size * 0.41, size * 0.31, size * 0.39, size * 0.38);
  ctx.closePath();
  ctx.fill();

  // Gaunt sunken cheekbone & brow ridge shadows
  ctx.fillStyle = 'rgba(20, 15, 12, 0.45)';
  ctx.beginPath();
  ctx.ellipse(size * 0.435, size * 0.425, 14, 22, 0.25, 0, Math.PI * 2);
  ctx.ellipse(size * 0.565, size * 0.425, 16, 24, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Deep-set shadowed eye hollows & haunting pale pinprick gaze
  ctx.fillStyle = 'rgba(11, 8, 8, 0.88)';
  ctx.beginPath();
  ctx.ellipse(size * 0.455, size * 0.365, 14, 8, -0.05, 0, Math.PI * 2);
  ctx.ellipse(size * 0.548, size * 0.365, 14, 8, 0.05, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(206, 184, 150, 0.72)';
  ctx.beginPath();
  ctx.arc(size * 0.457, size * 0.364, 2.2, 0, Math.PI * 2);
  ctx.arc(size * 0.546, size * 0.364, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Subtle nose bridge highlight & gaunt grim lips
  ctx.strokeStyle = 'rgba(176, 158, 132, 0.38)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(size * 0.496, size * 0.355);
  ctx.lineTo(size * 0.492, size * 0.42);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(24, 16, 14, 0.76)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(size * 0.468, size * 0.462);
  ctx.quadraticCurveTo(size * 0.5, size * 0.452, size * 0.532, size * 0.464);
  ctx.stroke();

  // Aged amber oil varnish glaze & fine craquelure cracks
  ctx.fillStyle = 'rgba(42, 30, 16, 0.24)';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(14, 11, 8, 0.44)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 30; i++) {
    let cx = rng() * size;
    let cy = rng() * size;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 4; s++) {
      cx += (rng() - 0.5) * 44;
      cy += (rng() - 0.5) * 44;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // Deep tarnished inner frame vignette
  const vig = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.24, size * 0.5, size * 0.5, size * 0.66);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,5,4,0.78)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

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
  const portrait = createPortraitTexture();
  const mirrorGlass = createMirrorGlassTexture();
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
    portrait,
    mirrorGlass,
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
    portrait,
    mirrorGlass,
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
  const woodFloor = new THREE.MeshStandardMaterial({
    map: textures.woodFloor,
    bumpMap: textures.woodFloorBump,
    bumpScale: 0.032,
    roughnessMap: textures.woodFloorRoughness,
    roughness: 0.88,
    metalness: 0.06,
  });

  const atticFloor = new THREE.MeshStandardMaterial({
    map: textures.atticPlanks,
    bumpMap: textures.atticPlanksBump,
    bumpScale: 0.036,
    roughness: 0.94,
    metalness: 0.02,
  });

  const bathroomFloor = new THREE.MeshStandardMaterial({
    map: textures.bathroomTile,
    bumpMap: textures.bathroomTileBump,
    bumpScale: 0.028,
    roughnessMap: textures.bathroomTileRoughness,
    roughness: 0.78,
    metalness: 0.08,
  });

  const wallpaper = new THREE.MeshStandardMaterial({
    map: textures.wallpaper,
    bumpMap: textures.wallpaperBump,
    bumpScale: 0.024,
    roughnessMap: textures.wallpaperRoughness,
    roughness: 0.94,
    metalness: 0.02,
  });

  const wainscot = new THREE.MeshStandardMaterial({
    map: textures.wainscot,
    bumpMap: textures.wainscotBump,
    bumpScale: 0.038,
    roughness: 0.68,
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
    wallpaper,
    wainscot,
    atticWall,
    bathroomWall,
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
    wallpaper,
    wainscot,
    atticWall,
    bathroomWall,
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
