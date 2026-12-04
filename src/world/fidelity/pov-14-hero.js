// Round-30 360°-Cohesive AAA Hero Module — POV-14 (G Old Wing Sephora Portal & Gloss Marble Concourse)
// Strictly flush perimeter retail architecture inside real lot G139C (x in [-106.16, -88.56], z >= 21.60)
// ZERO corridor-blocking walls, ZERO dead-end terminus boxes, ZERO pale lime-green floor bleed!
// Leaves GF Old Wing South 100% wide open and seamlessly connected into GF Centre Court from all 360° viewpoints!

export const externalShowcaseLots = ['G139C'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    srgb = true,
    wrapS = null,
    wrapT = null,
    anisotropy = 2
  } = opts;

  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([240, 240, 240, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    drawFn(ctx, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (wrapS) tex.wrapS = wrapS;
  if (wrapT) tex.wrapT = wrapT;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = wrapS || THREE.RepeatWrapping;
    tex.wrapT = wrapT || THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// TRUE 3D GEOMETRIC CHANNEL LETTER SHAPES FOR "SEPHORA"
// Normalized to height = 1.0 (y in [0, 1]), origin at bottom-left of letter
// ============================================================================
function buildLetterShape(THREE, ch) {
  const s = new THREE.Shape();
  const T = 0.145;

  if (ch === 'E') {
    const W = 0.56;
    s.moveTo(0, 0);
    s.lineTo(W, 0);
    s.lineTo(W, T);
    s.lineTo(T, T);
    s.lineTo(T, 0.5 - T * 0.45);
    s.lineTo(W * 0.86, 0.5 - T * 0.45);
    s.lineTo(W * 0.86, 0.5 + T * 0.45);
    s.lineTo(T, 0.5 + T * 0.45);
    s.lineTo(T, 1 - T);
    s.lineTo(W, 1 - T);
    s.lineTo(W, 1);
    s.lineTo(0, 1);
    s.closePath();
    return { shape: s, width: W };
  }

  if (ch === 'H') {
    const W = 0.64;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, 0.5 - T * 0.48);
    s.lineTo(W - T, 0.5 - T * 0.48);
    s.lineTo(W - T, 0);
    s.lineTo(W, 0);
    s.lineTo(W, 1);
    s.lineTo(W - T, 1);
    s.lineTo(W - T, 0.5 + T * 0.48);
    s.lineTo(T, 0.5 + T * 0.48);
    s.lineTo(T, 1);
    s.lineTo(0, 1);
    s.closePath();
    return { shape: s, width: W };
  }

  if (ch === 'O') {
    const W = 0.76;
    const rx = W * 0.5;
    const ry = 0.5;
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = rx + Math.cos(a) * rx;
      const y = ry + Math.sin(a) * ry;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    const hole = new THREE.Path();
    const irx = rx - T;
    const iry = ry - T;
    for (let i = 0; i < segs; i++) {
      const a = -(i / segs) * Math.PI * 2;
      const x = rx + Math.cos(a) * irx;
      const y = ry + Math.sin(a) * iry;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'P') {
    const W = 0.58;
    const bowlBot = 0.42;
    const r = (1 - bowlBot) * 0.5;
    const cy = bowlBot + r;
    const cx = W - r;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, bowlBot);
    s.lineTo(cx, bowlBot);
    const arcSegs = 12;
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      s.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    s.lineTo(0, 1);
    s.closePath();

    const hole = new THREE.Path();
    const ir = Math.max(0.06, r - T);
    hole.moveTo(T, bowlBot + T);
    hole.lineTo(cx, bowlBot + T);
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      hole.lineTo(cx + Math.cos(a) * ir, cy + Math.sin(a) * ir);
    }
    hole.lineTo(T, 1 - T);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'R') {
    const W = 0.62;
    const bowlBot = 0.44;
    const r = (1 - bowlBot) * 0.5;
    const cy = bowlBot + r;
    const cx = W - r - 0.02;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, bowlBot);
    s.lineTo(cx - 0.05, bowlBot);
    s.lineTo(W - T * 1.05, 0);
    s.lineTo(W + 0.02, 0);
    s.lineTo(cx + 0.11, bowlBot + 0.03);
    const arcSegs = 12;
    for (let i = 2; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      s.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    s.lineTo(0, 1);
    s.closePath();

    const hole = new THREE.Path();
    const ir = Math.max(0.055, r - T);
    hole.moveTo(T, bowlBot + T);
    hole.lineTo(cx, bowlBot + T);
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      hole.lineTo(cx + Math.cos(a) * ir, cy + Math.sin(a) * ir);
    }
    hole.lineTo(T, 1 - T);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'A') {
    const W = 0.70;
    const barY = 0.28;
    s.moveTo(0, 0);
    s.lineTo(T * 1.05, 0);
    s.lineTo(T * 1.05 + barY * 0.28, barY);
    s.lineTo(W - (T * 1.05 + barY * 0.28), barY);
    s.lineTo(W - T * 1.05, 0);
    s.lineTo(W, 0);
    s.lineTo(W * 0.5 + T * 0.52, 1);
    s.lineTo(W * 0.5 - T * 0.52, 1);
    s.closePath();

    const hole = new THREE.Path();
    const hb = barY + T * 0.92;
    const xL = T * 1.02 + hb * 0.27;
    hole.moveTo(xL, hb);
    hole.lineTo(W - xL, hb);
    hole.lineTo(W * 0.5, 1 - T * 1.38);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  // 'S': smooth ribbon offset along clean geometric S centerline
  const W = 0.58;
  const halfT = T * 0.49;
  const spine = [];
  const n1 = 10;
  for (let i = 0; i <= n1; i++) {
    const t = i / n1;
    const a = 0.30 + t * (Math.PI * 1.25 - 0.30);
    spine.push([W * 0.50 + Math.cos(a) * (W * 0.41), 0.74 + Math.sin(a) * 0.20]);
  }
  const n2 = 10;
  for (let i = 1; i <= n2; i++) {
    const t = i / n2;
    const a = Math.PI * 0.60 - t * (Math.PI * 1.35);
    spine.push([W * 0.50 + Math.cos(a) * (W * 0.42), 0.27 + Math.sin(a) * 0.21]);
  }

  const leftPts = [];
  const rightPts = [];
  for (let i = 0; i < spine.length; i++) {
    const prev = spine[Math.max(0, i - 1)];
    const next = spine[Math.min(spine.length - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;
    leftPts.push([spine[i][0] + nx * halfT, spine[i][1] + ny * halfT]);
    rightPts.push([spine[i][0] - nx * halfT, spine[i][1] - ny * halfT]);
  }
  s.moveTo(leftPts[0][0], leftPts[0][1]);
  for (let i = 1; i < leftPts.length; i++) s.lineTo(leftPts[i][0], leftPts[i][1]);
  for (let i = rightPts.length - 1; i >= 0; i--) s.lineTo(rightPts[i][0], rightPts[i][1]);
  s.closePath();
  return { shape: s, width: W };
}

// ============================================================================
// HIGH-RES AAA PROCEDURAL TEXTURE PAINTERS (100% pure warm champagne / Sephora — ZERO green tint!)
// ============================================================================

function createFeatheredWarmMarbleSheenTexture(THREE) {
  // Subtle warm champagne travertine floor warmth glaze with smooth feathered alpha fade on all 4 edges!
  // Blends seamlessly into Old Wing GF marble & Centre Court with ZERO rectangular seam and ZERO lime-green bleed!
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);

    // Base warm champagne travertine veins
    const base = g.createLinearGradient(0, 0, W, H);
    base.addColorStop(0.0, '#e5d3b4');
    base.addColorStop(0.5, '#dfcca8');
    base.addColorStop(1.0, '#e6d5b8');
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);

    // Subtle organic warm travertine veining
    for (let i = 0; i < 14; i++) {
      g.strokeStyle = i % 2 === 0 ? 'rgba(182, 152, 114, 0.16)' : 'rgba(255, 248, 232, 0.22)';
      g.lineWidth = 2.0 + (i % 3);
      g.beginPath();
      const vy = (i / 14) * H + 14;
      g.moveTo(-10, vy);
      g.bezierCurveTo(W * 0.32, vy + 18, W * 0.68, vy - 14, W + 10, vy + 6);
      g.stroke();
    }

    // Fine warm marble tile joints
    g.strokeStyle = 'rgba(166, 144, 112, 0.18)';
    g.lineWidth = 1.2;
    for (let i = 1; i < 8; i++) {
      const p = (i / 8) * W;
      g.beginPath();
      g.moveTo(p, 0);
      g.lineTo(p, H);
      g.stroke();
    }
    for (let j = 1; j < 4; j++) {
      const q = (j / 4) * H;
      g.beginPath();
      g.moveTo(0, q);
      g.lineTo(W, q);
      g.stroke();
    }

    // Feathered edge alpha mask (destination-in) -> 0 hard seams against adjacent Old Wing marble!
    g.globalCompositeOperation = 'destination-in';
    const maskX = g.createLinearGradient(0, 0, W, 0);
    maskX.addColorStop(0.0, 'rgba(0,0,0,0)');
    maskX.addColorStop(0.16, 'rgba(0,0,0,1)');
    maskX.addColorStop(0.84, 'rgba(0,0,0,1)');
    maskX.addColorStop(1.0, 'rgba(0,0,0,0)');
    g.fillStyle = maskX;
    g.fillRect(0, 0, W, H);

    const maskY = g.createLinearGradient(0, 0, 0, H);
    maskY.addColorStop(0.0, 'rgba(0,0,0,0)');
    maskY.addColorStop(0.24, 'rgba(0,0,0,1)');
    maskY.addColorStop(0.90, 'rgba(0,0,0,1)');
    maskY.addColorStop(1.0, 'rgba(0,0,0,0.45)');
    g.fillStyle = maskY;
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  });
}

function createAmberMarbleFriezeTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#ffe8b8');
    bg.addColorStop(0.35, '#fbd284');
    bg.addColorStop(0.70, '#f3b75c');
    bg.addColorStop(1.0, '#ffe4ae');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const waves = [
      { y: 58, amp: 32, freq: 0.011, ph: 0.4, w: 38, col: 'rgba(255, 251, 238, 0.58)' },
      { y: 126, amp: 44, freq: 0.0085, ph: 1.8, w: 46, col: 'rgba(236, 154, 52, 0.40)' },
      { y: 186, amp: 28, freq: 0.013, ph: 3.1, w: 34, col: 'rgba(255, 248, 226, 0.54)' },
      { y: 92, amp: 36, freq: 0.015, ph: 4.5, w: 18, col: 'rgba(218, 128, 34, 0.34)' },
      { y: 158, amp: 38, freq: 0.010, ph: 2.3, w: 22, col: 'rgba(255, 255, 245, 0.46)' }
    ];
    for (const wv of waves) {
      g.strokeStyle = wv.col;
      g.lineWidth = wv.w;
      g.lineCap = 'round';
      g.beginPath();
      for (let x = -20; x <= W + 20; x += 16) {
        const y = wv.y + Math.sin(x * wv.freq + wv.ph) * wv.amp + Math.cos(x * wv.freq * 0.5) * 14;
        if (x === -20) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }

    const glow = g.createRadialGradient(W * 0.48, H * 0.5, 20, W * 0.48, H * 0.5, W * 0.52);
    glow.addColorStop(0, 'rgba(255, 252, 236, 0.48)');
    glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
  });
}

function createDrJartHeaderTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    g.fillStyle = '#0c0d10';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#252830';
    g.fillRect(W * 0.50, 14, 3, H - 28);

    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 72px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.fillText('Dr.Jart+', W * 0.25, H * 0.52);

    g.fillStyle = '#fde047';
    g.fillRect(W * 0.14, H - 18, W * 0.22, 6);

    g.fillStyle = '#f8fafc';
    g.font = '700 44px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.fillText('SKINCARE', W * 0.75, H * 0.46);
    g.fillStyle = '#f9a8d4';
    g.font = '600 22px "Inter", Arial, sans-serif';
    g.fillText('GLOW  •  HYDRATE  •  REPAIR', W * 0.75, H * 0.78);
  });
}

function createDrJartBacklitWallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    const leftBg = g.createLinearGradient(0, 0, 0, H);
    leftBg.addColorStop(0.0, '#10141c');
    leftBg.addColorStop(0.24, '#daf7ff');
    leftBg.addColorStop(0.56, '#bdf5e6');
    leftBg.addColorStop(0.82, '#e2f7ff');
    leftBg.addColorStop(1.0, '#b8eef8');
    g.fillStyle = leftBg;
    g.fillRect(0, 0, 512, H);

    const rightBg = g.createLinearGradient(0, 0, 0, H);
    rightBg.addColorStop(0.0, '#18141a');
    rightBg.addColorStop(0.24, '#ffe0ec');
    rightBg.addColorStop(0.58, '#ffcce2');
    rightBg.addColorStop(0.84, '#e2f2ff');
    rightBg.addColorStop(1.0, '#ffd4e6');
    g.fillStyle = rightBg;
    g.fillRect(512, 0, 512, H);

    const c1 = g.createLinearGradient(16, 12, 240, 122);
    c1.addColorStop(0, '#facc15');
    c1.addColorStop(0.55, '#86efac');
    c1.addColorStop(1, '#38bdf8');
    g.fillStyle = c1;
    g.fillRect(16, 12, 232, 112);
    g.fillStyle = '#0f172a';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.textAlign = 'left';
    g.fillText('CICAPAIR™', 30, 52);
    g.font = '700 15px "Inter", Arial, sans-serif';
    g.fillText('SOOTHING DERMA CARE', 30, 82);

    const c2 = g.createLinearGradient(264, 12, 496, 122);
    c2.addColorStop(0, '#bae6fd');
    c2.addColorStop(1, '#38bdf8');
    g.fillStyle = c2;
    g.fillRect(264, 12, 232, 112);
    g.fillStyle = '#0c4a6e';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('VITAL HYDRA', 278, 52);
    g.font = '700 15px "Inter", Arial, sans-serif';
    g.fillText('SOLUTION™ MASK', 278, 82);

    const c3 = g.createLinearGradient(528, 12, 760, 122);
    c3.addColorStop(0, '#f472b6');
    c3.addColorStop(1, '#fda4af');
    g.fillStyle = c3;
    g.fillRect(528, 12, 232, 112);
    g.fillStyle = '#ffffff';
    g.font = '800 24px "Inter", Arial, sans-serif';
    g.fillText('GLOW RECIPE', 544, 58);
    g.font = '600 14px "Inter", Arial, sans-serif';
    g.fillText('WATERMELON DEW DROPS', 544, 86);

    const c4 = g.createLinearGradient(776, 12, 1008, 122);
    c4.addColorStop(0, '#93c5fd');
    c4.addColorStop(1, '#c4b5fd');
    g.fillStyle = c4;
    g.fillRect(776, 12, 232, 112);
    g.fillStyle = '#1e1b4b';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('LANEIGE', 794, 58);
    g.font = '600 14px "Inter", Arial, sans-serif';
    g.fillText('WATER BANK BLUE', 794, 86);

    const shelfYs = [146, 238, 330, 422];
    for (let i = 0; i < shelfYs.length; i++) {
      const sy = shelfYs[i];
      const lgL = g.createLinearGradient(0, sy, 0, sy + 72);
      lgL.addColorStop(0, '#ffffff');
      lgL.addColorStop(0.28, i % 2 === 0 ? '#99f6e4' : '#bae6fd');
      lgL.addColorStop(1, i % 2 === 0 ? '#67e8f9' : '#fef08a');
      g.fillStyle = lgL;
      g.fillRect(14, sy, 484, 76);

      const lgR = g.createLinearGradient(0, sy, 0, sy + 72);
      lgR.addColorStop(0, '#ffffff');
      lgR.addColorStop(0.30, i % 2 === 0 ? '#fbcfe8' : '#e0f2fe');
      lgR.addColorStop(1, i % 2 === 0 ? '#f9a8d4' : '#ddd6fe');
      g.fillStyle = lgR;
      g.fillRect(526, sy, 484, 76);

      g.fillStyle = '#1f2937';
      g.fillRect(0, sy - 6, W, 6);
    }

    g.fillStyle = '#111216';
    g.fillRect(506, 0, 12, H);
  });
}

function createSephoraEditorialCampaignTexture(THREE, variant = 'rose') {
  // Subtle flush perimeter campaign graphics strictly recessed inside Sephora's inner vestibule returns (z >= 21.85)
  return makeCanvasTex(THREE, 512, 768, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    if (variant === 'rose') {
      bg.addColorStop(0.0, '#efd5df');
      bg.addColorStop(0.50, '#e3b8c9');
      bg.addColorStop(1.0, '#cf9ab0');
    } else {
      bg.addColorStop(0.0, '#181920');
      bg.addColorStop(0.55, '#111218');
      bg.addColorStop(1.0, '#231a24');
    }
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle luxury perimeter gold / satin border
    g.strokeStyle = variant === 'rose' ? 'rgba(138, 66, 92, 0.36)' : 'rgba(232, 198, 128, 0.42)';
    g.lineWidth = 4;
    g.strokeRect(24, 24, W - 48, H - 48);

    // Soft studio radial highlight
    const hl = g.createRadialGradient(W * 0.5, H * 0.44, 24, W * 0.5, H * 0.44, 220);
    hl.addColorStop(0, variant === 'rose' ? 'rgba(255, 250, 252, 0.52)' : 'rgba(248, 220, 232, 0.24)');
    hl.addColorStop(1, 'rgba(255, 255, 255, 0)');
    g.fillStyle = hl;
    g.fillRect(24, 24, W - 48, H - 48);

    // Sculpted editorial perfume / serum bottle silhouette
    g.save();
    const cx = W * 0.5;
    const cy = H * 0.54;
    const bottleGrad = g.createLinearGradient(cx - 72, cy - 110, cx + 72, cy + 120);
    bottleGrad.addColorStop(0.0, variant === 'rose' ? '#fff7fa' : '#f8e6c8');
    bottleGrad.addColorStop(0.45, variant === 'rose' ? '#f4c6d7' : '#d9ad6c');
    bottleGrad.addColorStop(1.0, variant === 'rose' ? '#c97896' : '#8c6232');
    g.fillStyle = bottleGrad;
    g.fillRect(cx - 68, cy - 72, 136, 174);
    g.fillStyle = variant === 'rose' ? '#1c191d' : '#101116';
    g.fillRect(cx - 28, cy - 134, 56, 62);
    g.fillStyle = '#e5c176';
    g.fillRect(cx - 32, cy - 82, 64, 12);
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.fillRect(cx - 46, cy - 28, 92, 86);
    g.fillStyle = '#18181b';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 18px "Inter", Arial, sans-serif';
    g.fillText('SEPHORA', cx, cy + 4);
    g.font = '600 12px "Inter", Arial, sans-serif';
    g.fillText(variant === 'rose' ? 'COLLECTION' : 'FRAGRANCE', cx, cy + 28);
    g.restore();

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = variant === 'rose' ? '#5e2038' : '#f8f5f0';
    g.font = '800 38px "Montserrat", "Inter", Arial, sans-serif';
    g.fillText('SEPHORA', W * 0.5, 118);
    g.fillStyle = variant === 'rose' ? '#8c3a58' : '#e6c57a';
    g.font = '600 18px "Inter", Arial, sans-serif';
    g.fillText(variant === 'rose' ? 'SKINCARE  •  ROSE GLOW' : 'LUXURY  •  PARFUMERIE', W * 0.5, 166);
    g.fillStyle = variant === 'rose' ? 'rgba(94, 32, 56, 0.72)' : 'rgba(248, 245, 240, 0.70)';
    g.font = '600 15px "Inter", Arial, sans-serif';
    g.fillText('LOT G139C  •  OLD WING GROUND FLOOR', W * 0.5, H - 78);
  });
}

function createSephoraCurvedFloorTexture(THREE) {
  // Mirror-gloss JET-BLACK granite border framing a crisp pure-white sweeping curved inlay
  // with subtle vertical cyan/mint/rose Dr.Jart+ shelf reflections along the glossy black border!
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    g.fillStyle = '#06070a';
    g.fillRect(0, 0, W, H);

    const bandCols = [
      'rgba(103, 232, 249, 0.42)',
      'rgba(134, 239, 172, 0.36)',
      'rgba(254, 240, 138, 0.28)',
      'rgba(249, 168, 212, 0.38)',
      'rgba(147, 197, 253, 0.34)'
    ];
    for (let i = 0; i < 10; i++) {
      const bx = W * (0.04 + i * 0.09);
      const rg = g.createLinearGradient(bx, H * 0.06, bx, H * 0.94);
      rg.addColorStop(0.0, 'rgba(10, 14, 22, 0.14)');
      rg.addColorStop(0.30, bandCols[i % bandCols.length]);
      rg.addColorStop(0.74, bandCols[(i + 1) % bandCols.length]);
      rg.addColorStop(1.0, 'rgba(8, 10, 14, 0.30)');
      g.fillStyle = rg;
      g.fillRect(bx, H * 0.06, W * 0.072, H * 0.88);
    }

    // Crisp pure-white sweeping curved Sephora inlay cleanly inset behind bold mirror-gloss jet-black doorway border
    const whiteGrad = g.createRadialGradient(W * 0.50, H * 0.56, 20, W * 0.50, H * 0.56, W * 0.34);
    whiteGrad.addColorStop(0.0, '#eef0f5');
    whiteGrad.addColorStop(0.82, '#e2e6ed');
    whiteGrad.addColorStop(1.0, '#d2d8e2');
    g.fillStyle = whiteGrad;
    g.beginPath();
    g.ellipse(W * 0.50, H * 0.58, W * 0.34, H * 0.26, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(10, 12, 18, 0.62)';
    g.lineWidth = 4;
    g.stroke();

    // Fine polished granite tile joint grid
    g.strokeStyle = 'rgba(165, 175, 190, 0.14)';
    g.lineWidth = 1.5;
    for (let x = 128; x < W; x += 128) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H);
      g.stroke();
    }
    for (let y = 128; y < H; y += 128) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W, y);
      g.stroke();
    }
  });
}

function createEggCrateGrilleTexture(THREE) {
  return makeCanvasTex(
    THREE,
    512,
    256,
    (g, W, H) => {
      const plenum = g.createLinearGradient(0, 0, 0, H);
      plenum.addColorStop(0.0, '#c8dcfa');
      plenum.addColorStop(0.5, '#dceaff');
      plenum.addColorStop(1.0, '#b5ccf0');
      g.fillStyle = plenum;
      g.fillRect(0, 0, W, H);

      const cell = 16;
      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < W; x += cell) {
          g.fillStyle = 'rgba(84, 104, 138, 0.34)';
          g.fillRect(x + 3, y + 3, cell - 5, cell - 5);
          g.fillStyle = 'rgba(232, 242, 255, 0.62)';
          g.fillRect(x + 5, y + 5, cell - 8, cell - 8);
        }
      }

      g.fillStyle = '#f8f9fb';
      for (let x = 0; x <= W; x += cell) {
        g.fillRect(x, 0, 3.5, H);
      }
      for (let y = 0; y <= H; y += cell) {
        g.fillRect(0, y, W, 3.5);
      }

      g.fillStyle = '#edf0f5';
      g.fillRect(W * 0.5 - 3, 0, 6, H);
      g.fillRect(0, 0, W, 6);
      g.fillRect(0, H - 6, W, 6);
    },
    { repeatX: 10, repeatY: 1 }
  );
}

function createFireHoseReelPlaqueTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, W, H) => {
    g.fillStyle = '#f8f7f4';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#d6d3ce';
    g.lineWidth = 8;
    g.strokeRect(4, 4, W - 8, H - 8);

    const cx = W * 0.50;
    const cy = H * 0.46;
    g.strokeStyle = '#c81e1e';
    g.lineWidth = 14;
    g.lineCap = 'round';
    for (const r of [68, 44, 22]) {
      g.beginPath();
      g.arc(cx, cy, r, -Math.PI * 0.3, Math.PI * 1.65);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(cx + 50, cy + 48);
    g.lineTo(cx + 76, cy + 78);
    g.stroke();
    g.fillStyle = '#c81e1e';
    g.fillRect(cx - 58, H - 44, 116, 12);
  });
}

function createLevelGMaroonSignTexture(THREE, leftLabel, rightLabel) {
  // Separate directional textures for +X (westbound) and -X (eastbound) faces so arrows are 100% accurate from 360°!
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#7a1f28');
    bg.addColorStop(0.5, '#681821');
    bg.addColorStop(1.0, '#541219');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.fillStyle = 'rgba(255, 226, 214, 0.22)';
    g.fillRect(0, 4, W, 3);
    g.fillStyle = 'rgba(30, 6, 10, 0.45)';
    g.fillRect(0, H - 7, W, 7);

    // Compact "Level G" badge cleanly on RIGHT end
    g.fillStyle = '#4e1017';
    g.fillRect(856, 18, 150, H - 36);
    g.strokeStyle = 'rgba(255, 236, 224, 0.58)';
    g.lineWidth = 3;
    g.strokeRect(856, 18, 150, H - 36);

    g.fillStyle = '#f8e7df';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 28px "Inter", Arial, sans-serif';
    g.fillText('Level', 931, 56);
    g.fillStyle = '#ffffff';
    g.font = '800 84px "Inter", Arial, sans-serif';
    g.fillText('G', 931, 124);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('←', 34, 94);

    const iconXs = [104, 174, 244, 472, 542, 612];
    for (let i = 0; i < iconXs.length; i++) {
      const ix = iconXs[i];
      g.fillStyle = 'rgba(255, 255, 255, 0.16)';
      g.fillRect(ix, 46, 54, 54);
      g.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      g.lineWidth = 2.5;
      g.strokeRect(ix, 46, 54, 54);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ix + 27, 63, 7, 0, Math.PI * 2);
      g.fill();
      g.fillRect(ix + 20, 73, 14, 19);
    }

    g.fillStyle = '#f9e8df';
    g.font = '700 23px "Inter", Arial, sans-serif';
    g.fillText(leftLabel, 104, 142);

    g.fillStyle = 'rgba(255, 255, 255, 0.35)';
    g.fillRect(424, 34, 2, H - 68);

    g.fillStyle = '#ffffff';
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('→', 706, 94);
    g.fillStyle = '#fde8d8';
    g.font = '700 23px "Inter", Arial, sans-serif';
    g.fillText(rightLabel, 472, 142);
  });
}

function createFicusLeafTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const traceLeaf = () => {
      g.beginPath();
      g.moveTo(W * 0.50, H * 0.03);
      g.bezierCurveTo(W * 0.88, H * 0.18, W * 0.94, H * 0.72, W * 0.50, H * 0.97);
      g.bezierCurveTo(W * 0.06, H * 0.72, W * 0.12, H * 0.18, W * 0.50, H * 0.03);
      g.closePath();
    };
    g.save();
    traceLeaf();
    const grad = g.createLinearGradient(W * 0.15, H * 0.10, W * 0.85, H * 0.90);
    grad.addColorStop(0.0, '#2c5f3a');
    grad.addColorStop(0.35, '#1e4a2c');
    grad.addColorStop(0.72, '#173822');
    grad.addColorStop(1.0, '#2d3b26');
    g.fillStyle = grad;
    g.fill();

    g.clip();
    const edgeTint = g.createRadialGradient(W * 0.5, H * 0.5, W * 0.24, W * 0.5, H * 0.5, W * 0.48);
    edgeTint.addColorStop(0, 'rgba(92, 42, 48, 0.0)');
    edgeTint.addColorStop(1, 'rgba(110, 42, 54, 0.34)');
    g.fillStyle = edgeTint;
    g.fillRect(0, 0, W, H);

    const ribGrad = g.createLinearGradient(0, H * 0.06, 0, H * 0.95);
    ribGrad.addColorStop(0, 'rgba(168, 198, 146, 0.42)');
    ribGrad.addColorStop(0.65, 'rgba(186, 152, 136, 0.58)');
    ribGrad.addColorStop(1, 'rgba(176, 118, 108, 0.72)');
    g.strokeStyle = ribGrad;
    g.lineWidth = 6.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(W * 0.50, H * 0.08);
    g.lineTo(W * 0.50, H * 0.95);
    g.stroke();
    g.restore();
  });
}

function createSoftAoDiscTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const rg = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, W * 0.48);
    rg.addColorStop(0.0, 'rgba(16, 14, 12, 0.44)');
    rg.addColorStop(0.55, 'rgba(16, 14, 12, 0.20)');
    rg.addColorStop(1.0, 'rgba(16, 14, 12, 0.0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  });
}

// ============================================================================
// MAIN MODULE ENTRYPOINT
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // REAL G139C SEPHORA perimeter lot coordinates (mallLayout.js: x=-97.36, w=17.6 -> [-106.16, -88.56], z=22.2)
  // Collision boundary ow-south-storefronts starts at z=21.40; ALL architectural geometry sits strictly z >= 21.60!
  const lotXMin = -106.12;
  const lotXMax = -88.60;
  const lotW = lotXMax - lotXMin; // 17.52m (clean 4cm inset from GUARDIAN west & STARBUCKS RESERVE east!)
  const lotCx = (lotXMin + lotXMax) * 0.5; // -97.36

  const zFascia = 21.60; // 4cm proud of mallArchitecture.js fasciaBox (21.64) -> zero Z-fighting, strictly >= 21.60!
  const zPilaster = 21.62; // 8cm proud of mallArchitecture.js piers (21.70) -> clean perimeter flush alignment!
  const zBack = 23.78; // 7cm in front of mallArchitecture.js skHeader/mkHeader (23.85), 80cm behind ledScreen (22.98)!

  const realCeilY = fy + 5.395; // 11.395m actual Old Wing GF ceiling slab underside
  const fasciaTopY = fy + 5.26; // 11.26m flush with mallArchitecture.js storeH=5.25
  const eaveY = fy + 4.06; // 10.06m flush with mallArchitecture.js eaveY=4.07
  const fasciaH = fasciaTopY - eaveY; // 1.20m
  const fasciaCy = eaveY + fasciaH * 0.5;

  // Wide B&W striped outer pilasters framing an expansive 12.32m flagship Sephora portal
  const pilW = 2.60;
  const xEastInner = lotXMax - pilW; // -91.20
  const xWestInner = lotXMin + pilW; // -103.52

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const sephoraBlackMat = new THREE.MeshStandardMaterial({
    color: '#111216',
    roughness: 0.26,
    metalness: 0.16
  });
  const sephoraFasciaMat = new THREE.MeshStandardMaterial({
    color: '#131419',
    roughness: 0.34,
    metalness: 0.22
  });
  const sephoraWhiteMat = new THREE.MeshStandardMaterial({
    color: '#e5e3de',
    roughness: 0.30,
    metalness: 0.04
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#1d2026',
    roughness: 0.38,
    metalness: 0.72
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#d8dee6',
    roughness: 0.18,
    metalness: 0.88
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: '#dfc074',
    roughness: 0.26,
    metalness: 0.82
  });
  const fireRedMat = new THREE.MeshStandardMaterial({
    color: '#c81e1e',
    roughness: 0.22,
    metalness: 0.45
  });
  const glowWhiteChannelMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f8ff',
    emissiveIntensity: 1.38,
    roughness: 0.16,
    metalness: 0.05
  });
  const coolCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#dcecff',
    emissive: '#a8ccff',
    emissiveIntensity: 0.78,
    roughness: 0.20
  });
  const trofferGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff8ea',
    emissive: '#ffefd0',
    emissiveIntensity: 0.76,
    roughness: 0.22,
    metalness: 0.02
  });
  const downlightGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffdf8',
    emissive: '#fff4dc',
    emissiveIntensity: 0.86,
    roughness: 0.16
  });
  const shelfCyanGlowMat = new THREE.MeshStandardMaterial({
    color: '#ddf9ff',
    emissive: '#7eeaf8',
    emissiveIntensity: 0.60,
    roughness: 0.22
  });
  const shelfPinkGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe6f0',
    emissive: '#f8b4d9',
    emissiveIntensity: 0.56,
    roughness: 0.22
  });
  const sephoraCeilWhiteMat = new THREE.MeshStandardMaterial({
    color: '#e2e6ec',
    emissive: '#dbe4f0',
    emissiveIntensity: 0.18,
    roughness: 0.46
  });
  const maroonTrimMat = new THREE.MeshStandardMaterial({
    color: '#5a141c',
    roughness: 0.40,
    metalness: 0.28
  });

  function addBox(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  }

  // ==========================================================================
  // 0. SEAMLESS FEATHERED WARM CHAMPAGNE MARBLE FLOOR SHEEN (ZERO green bleed, ZERO seams!)
  //    Sits cleanly at y = fy + 0.014 (above 6.008 border/stripe, below 6.022 planar Reflector!)
  // ==========================================================================
  {
    const warmSheenTex = createFeatheredWarmMarbleSheenTexture(THREE);
    const warmSheenMat = new THREE.MeshStandardMaterial({
      map: warmSheenTex,
      roughness: 0.08,
      metalness: 0.06,
      envMapIntensity: 1.10,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const floorSheen = new THREE.Mesh(new THREE.PlaneGeometry(22.0, 7.2), warmSheenMat);
    floorSheen.rotation.set(-Math.PI * 0.5, 0, 0);
    floorSheen.position.set(lotCx, fy + 0.014, 17.95);
    group.add(floorSheen);
  }

  // ==========================================================================
  // 1. REAL PERIMETER G139C SEPHORA PORTAL (x in [-106.12, -88.60], z >= 21.60!)
  //    B&W horizontal striped pilasters, monolithic matte-black fascia, 3D glowing
  //    SEPHORA channel letters, Dr.Jart+ interior, amber marble frieze & flush return graphics!
  // ==========================================================================
  {
    // 1A. 14-Band Horizontal B&W Striped Outer Pilasters (phase-matched to zone-oldwing-lg-g.js!)
    const stripeCount = 14;
    const bandH = (eaveY - fy) / stripeCount;
    const pilDepth = 0.76; // z in [21.62, 22.38]
    const pilCz = zPilaster + pilDepth * 0.5;

    for (const pilCx of [lotXMax - pilW * 0.5, lotXMin + pilW * 0.5]) {
      for (let i = 0; i < stripeCount; i++) {
        const mat = i % 2 === 0 ? sephoraBlackMat : sephoraWhiteMat;
        const by = fy + (i + 0.5) * bandH;
        addBox(pilW, bandH - 0.005, pilDepth, mat, pilCx, by, pilCz);
      }
      // Crisp brushed-stainless perimeter skirting reveal
      addBox(pilW, 0.075, 0.03, chromeMat, pilCx, fy + 0.038, zPilaster - 0.005);
    }
    // Crisp matte-black inner door jambs
    addBox(0.12, eaveY - fy, pilDepth + 0.04, sephoraBlackMat, xEastInner + 0.04, (fy + eaveY) * 0.5, pilCz);
    addBox(0.12, eaveY - fy, pilDepth + 0.04, sephoraBlackMat, xWestInner - 0.04, (fy + eaveY) * 0.5, pilCz);

    // Authentic Malaysian Life-Safety Props mounted flush on inner half of East B&W pilaster
    // (x in [-91.12, -90.35], clear of zone-oldwing-lg-g.js pier at [-90.085, -88.935], strictly z >= 21.50!)
    const bellPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 16), darkMetalMat);
    bellPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bellPlate.position.set(-90.96, fy + 2.34, zPilaster - 0.012);
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      fireRedMat
    );
    bellDome.rotation.set(-Math.PI * 0.5, 0, 0);
    bellDome.position.set(-90.96, fy + 2.34, zPilaster - 0.024);
    const bellNut = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.02, 10), chromeMat);
    bellNut.rotation.set(Math.PI * 0.5, 0, 0);
    bellNut.position.set(-90.96, fy + 2.34, zPilaster - 0.122);
    group.add(bellPlate, bellDome, bellNut);

    const fhrPlaqueTex = createFireHoseReelPlaqueTexture(THREE);
    const fhrPlaqueMat = new THREE.MeshStandardMaterial({ map: fhrPlaqueTex, roughness: 0.25, metalness: 0.05 });
    const fhrPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.32, 0.020),
      [sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, fhrPlaqueMat]
    );
    fhrPlaque.position.set(-90.42, fy + 1.66, zPilaster - 0.010);
    group.add(fhrPlaque);

    addBox(0.10, 0.12, 0.04, fireRedMat, -90.94, fy + 1.52, zPilaster - 0.020);
    addBox(0.05, 0.05, 0.01, sephoraWhiteMat, -90.94, fy + 1.52, zPilaster - 0.042);

    // 1B. Sleek Monolithic Matte-Black Sephora Overhead Fascia (z in [21.60, 22.50], strictly inside G139C!)
    const fasciaDepth = 0.90;
    addBox(lotW, fasciaH, fasciaDepth, sephoraFasciaMat, lotCx, fasciaCy, zFascia + fasciaDepth * 0.5);
    addBox(lotW, 0.045, 0.14, sephoraBlackMat, lotCx, eaveY - 0.02, zFascia + 0.08);

    // 1C. TRUE 3D EXTRUDED PROJECTING GLOWING WHITE "SEPHORA" CHANNEL LETTERS (centered at real lotCx = -97.36!)
    const letterHeight = 0.66;
    const letterDepth = 0.12;
    const tracking = 0.16;
    const word = 'SEPHORA';
    const letterDefs = word.split('').map((ch) => buildLetterShape(THREE, ch));
    const totalWordW =
      letterDefs.reduce((acc, d) => acc + d.width * letterHeight, 0) +
      tracking * (letterDefs.length - 1);

    const lettersGroup = new THREE.Group();
    lettersGroup.position.set(lotCx, eaveY + (fasciaH - letterHeight) * 0.48, zFascia - 0.005);
    lettersGroup.rotation.set(0, Math.PI, 0);

    let cursorX = -totalWordW * 0.5;
    for (let i = 0; i < letterDefs.length; i++) {
      const def = letterDefs[i];
      const geo = new THREE.ExtrudeGeometry(def.shape, {
        depth: letterDepth,
        bevelEnabled: true,
        bevelThickness: 0.011,
        bevelSize: 0.008,
        bevelSegments: 2,
        curveSegments: 6
      });
      geo.scale(letterHeight, letterHeight, 1);
      const mesh = new THREE.Mesh(geo, [glowWhiteChannelMat, sephoraBlackMat]);
      mesh.position.set(cursorX, 0, 0);
      lettersGroup.add(mesh);
      cursorX += def.width * letterHeight + tracking;
    }
    group.add(lettersGroup);

    // 1D. DEEP RECESSED 3D BACKLIT SEPHORA INTERIOR (x in [-103.50, -91.22], z in [21.62, 23.78])
    const intXMin = xWestInner + 0.02; // -103.50
    const intXMax = xEastInner - 0.02; // -91.22
    const intW = intXMax - intXMin; // 12.28m
    const intCx = (intXMin + intXMax) * 0.5;
    const intDepth = zBack - zPilaster; // 2.16m

    // Mirror-Gloss Black & Sweeping Pure-White Curved Sephora Interior Floor (y = 6.088 > ovalInlay 6.075!)
    const sephFloorTex = createSephoraCurvedFloorTexture(THREE);
    const sephFloorMat = new THREE.MeshStandardMaterial({
      map: sephFloorTex,
      roughness: 0.05,
      metalness: 0.24,
      envMapIntensity: 1.40
    });
    const sephFloor = new THREE.Mesh(new THREE.PlaneGeometry(intW, intDepth + 0.06), sephFloorMat);
    sephFloor.rotation.set(-Math.PI * 0.5, 0, 0);
    sephFloor.position.set(intCx, fy + 0.088, (zPilaster + zBack) * 0.5);
    group.add(sephFloor);

    // Sleek dark-granite doorway threshold bevel strip (hides 6cm floor elevation transition cleanly!)
    const threshRamp = new THREE.Mesh(new THREE.BoxGeometry(intW, 0.072, 0.12), sephoraBlackMat);
    threshRamp.position.set(intCx, fy + 0.052, zPilaster + 0.04);
    threshRamp.rotation.set(0.32, 0, 0);
    group.add(threshRamp);

    // Recessed Bright White Interior Ceiling w/ Twin Dark Recessed Linear LED Slots (y = 9.95 < intCeil 9.97!)
    const intCeilY = fy + 3.95;
    addBox(intW, 0.06, intDepth + 0.16, sephoraCeilWhiteMat, intCx, intCeilY, (zPilaster + zBack) * 0.5);
    for (const slotZ of [zPilaster + 0.62, zPilaster + 1.38]) {
      addBox(intW - 0.6, 0.024, 0.10, sephoraBlackMat, intCx, intCeilY - 0.042, slotZ);
      addBox(intW - 0.8, 0.014, 0.038, downlightGlowMat, intCx, intCeilY - 0.040, slotZ);
    }

    // Solid rear & inner-side enclosure walls strictly inside G139C (zBack = 23.78)
    addBox(intW + 0.4, intCeilY - fy, 0.14, sephoraBlackMat, intCx, (fy + intCeilY) * 0.5, zBack + 0.07);
    addBox(0.12, intCeilY - fy, intDepth + 0.14, sephoraBlackMat, intXMin - 0.04, (fy + intCeilY) * 0.5, (zPilaster + zBack) * 0.5);
    addBox(0.12, intCeilY - fy, intDepth + 0.14, sephoraBlackMat, intXMax + 0.04, (fy + intCeilY) * 0.5, (zPilaster + zBack) * 0.5);

    // Subtle Flush Perimeter Campaign Graphics recessed strictly inside Sephora's East & West vestibule return walls (z >= 21.85!)
    const campRoseTex = createSephoraEditorialCampaignTexture(THREE, 'rose');
    const campNoirTex = createSephoraEditorialCampaignTexture(THREE, 'noir');
    const campRoseMat = new THREE.MeshStandardMaterial({
      map: campRoseTex,
      emissive: '#ffffff',
      emissiveMap: campRoseTex,
      emissiveIntensity: 0.14,
      roughness: 0.30,
      metalness: 0.06
    });
    const campNoirMat = new THREE.MeshStandardMaterial({
      map: campNoirTex,
      emissive: '#ffffff',
      emissiveMap: campNoirTex,
      emissiveIntensity: 0.14,
      roughness: 0.30,
      metalness: 0.06
    });
    const returnMidZ = zPilaster + intDepth * 0.52;
    // West return graphic facing +X (visible walking West in POV-14!)
    const westCamp = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 2.55), campRoseMat);
    westCamp.rotation.set(0, Math.PI * 0.5, 0);
    westCamp.position.set(intXMin + 0.03, fy + 1.88, returnMidZ);
    group.add(westCamp);
    addBox(0.03, 2.62, 1.58, darkMetalMat, intXMin + 0.01, fy + 1.88, returnMidZ);

    // East return graphic facing -X (visible walking East in ROAM-07!)
    const eastCamp = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 2.55), campNoirMat);
    eastCamp.rotation.set(0, -Math.PI * 0.5, 0);
    eastCamp.position.set(intXMax - 0.03, fy + 1.88, returnMidZ);
    group.add(eastCamp);
    addBox(0.03, 2.62, 1.58, darkMetalMat, intXMax - 0.01, fy + 1.88, returnMidZ);

    // Warm Golden-Amber Backlit Marble Upper Frieze spanning full interior backwall (y in [8.80, 9.88])
    const amberFriezeTex = createAmberMarbleFriezeTexture(THREE);
    const amberFriezeMat = new THREE.MeshStandardMaterial({
      map: amberFriezeTex,
      emissive: '#f5bd62',
      emissiveMap: amberFriezeTex,
      emissiveIntensity: 0.50,
      roughness: 0.26,
      metalness: 0.04
    });
    const amberFrieze = new THREE.Mesh(new THREE.PlaneGeometry(intW - 0.12, 1.08), amberFriezeMat);
    amberFrieze.rotation.set(0, Math.PI, 0);
    amberFrieze.position.set(intCx, fy + 3.34, zBack - 0.02);
    group.add(amberFrieze);

    // Deep Backlit 3D "Dr.Jart+" + Pastel Skincare Shelving Fixture along Sephora Backwall (11.4m wide!)
    const shelfXMin = intXMin + 0.44;
    const shelfXMax = intXMax - 0.44;
    const shelfW = shelfXMax - shelfXMin; // 11.40m
    const shelfCx = (shelfXMin + shelfXMax) * 0.5;
    const shelfDepth = 0.46;
    const shelfFrontZ = zBack - shelfDepth;

    addBox(shelfW, 0.62, shelfDepth + 0.06, sephoraBlackMat, shelfCx, fy + 0.398, zBack - shelfDepth * 0.5);
    addBox(shelfW, 0.025, 0.03, chromeMat, shelfCx, fy + 0.708, shelfFrontZ - 0.03);

    const drJartHeaderTex = createDrJartHeaderTexture(THREE);
    const drJartHeaderMat = new THREE.MeshStandardMaterial({
      map: drJartHeaderTex,
      emissive: '#ffffff',
      emissiveMap: drJartHeaderTex,
      emissiveIntensity: 0.70,
      roughness: 0.26
    });
    const drJartHeader = new THREE.Mesh(
      new THREE.BoxGeometry(shelfW, 0.40, shelfDepth + 0.04),
      [sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, drJartHeaderMat]
    );
    drJartHeader.position.set(shelfCx, fy + 2.52, zBack - shelfDepth * 0.5);
    group.add(drJartHeader);

    const drWallTex = createDrJartBacklitWallTexture(THREE);
    const drWallMat = new THREE.MeshStandardMaterial({
      map: drWallTex,
      emissive: '#ffffff',
      emissiveMap: drWallTex,
      emissiveIntensity: 0.52,
      roughness: 0.28
    });
    const drWall = new THREE.Mesh(new THREE.PlaneGeometry(shelfW, 1.56), drWallMat);
    drWall.rotation.set(0, Math.PI, 0);
    drWall.position.set(shelfCx, fy + 1.50, zBack - 0.03);
    group.add(drWall);

    for (const vx of [shelfXMin + 0.04, shelfCx, shelfXMax - 0.04]) {
      addBox(0.08, 1.98, shelfDepth + 0.02, sephoraBlackMat, vx, fy + 1.70, zBack - shelfDepth * 0.5);
    }

    // 3D Skincare Product Bottles, Jars & Boxes across 4 Illuminated Translucent Shelf Tiers
    const prodBottleGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.15, 8);
    const prodJarGeo = new THREE.CylinderGeometry(0.046, 0.044, 0.078, 8);
    const prodBoxGeo = new THREE.BoxGeometry(0.078, 0.14, 0.058);
    const prodPalette = [
      new THREE.MeshStandardMaterial({ color: '#34d399', roughness: 0.22, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.24, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.20, metalness: 0.12 }),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.18, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.22, metalness: 0.10 }),
      new THREE.MeshStandardMaterial({ color: '#fda4af', roughness: 0.24, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#c4b5fd', roughness: 0.22, metalness: 0.10 })
    ];

    const shelfTierYs = [fy + 0.84, fy + 1.14, fy + 1.44, fy + 1.74];
    const halfBayW = shelfW * 0.5 - 0.10;
    for (let t = 0; t < shelfTierYs.length; t++) {
      const sy = shelfTierYs[t];
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfCyanGlowMat, shelfCx + shelfW * 0.25, sy, zBack - shelfDepth * 0.48);
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfPinkGlowMat, shelfCx - shelfW * 0.25, sy, zBack - shelfDepth * 0.48);

      for (let bay = 0; bay < 2; bay++) {
        const bayStart = bay === 0 ? shelfCx + 0.16 : shelfXMin + 0.16;
        for (let pIdx = 0; pIdx < 12; pIdx++) {
          const px = bayStart + (pIdx + 0.5) * ((halfBayW - 0.22) / 12);
          const pz = zBack - 0.24 - (pIdx % 2) * 0.08;
          const kind = (t + pIdx) % 3;
          const matIdx = bay === 0 ? (t + Math.floor(pIdx / 3)) % 4 : 3 + ((t + Math.floor(pIdx / 3)) % 4);
          const geo = kind === 0 ? prodBottleGeo : kind === 1 ? prodBoxGeo : prodJarGeo;
          const hOff = kind === 0 ? 0.088 : kind === 1 ? 0.083 : 0.054;
          const item = new THREE.Mesh(geo, prodPalette[matIdx]);
          item.position.set(px, sy + hOff, pz);
          group.add(item);
        }
      }
    }

    // 1E. Twin Sleek Glossy-Black Sephora Beauty Tester Gondolas Flanking Center LED Screen (strictly inside z >= 22.30!)
    // Center BEAUTY PASS screen sits at x = -97.36, z = 22.98 (width 1.42m); gondolas sit cleanly at x = -100.4 & -94.3!
    const mirrorHaloGeo = new THREE.TorusGeometry(0.18, 0.015, 8, 20);
    const mirrorGlassGeo = new THREE.CircleGeometry(0.165, 18);
    for (const gx of [lotCx - 3.05, lotCx + 3.05]) {
      const gz = 22.66;
      addBox(1.85, 0.88, 0.72, sephoraBlackMat, gx, fy + 0.528, gz);
      addBox(1.89, 0.045, 0.76, sephoraWhiteMat, gx, fy + 0.99, gz);
      addBox(1.87, 0.03, 0.74, trofferGlowMat, gx, fy + 0.105, gz);
      addBox(1.56, 0.48, 0.06, sephoraBlackMat, gx, fy + 1.25, gz);
      for (const mOff of [-0.42, 0.42]) {
        const halo = new THREE.Mesh(mirrorHaloGeo, downlightGlowMat);
        halo.position.set(gx + mOff, fy + 1.26, gz - 0.036);
        const disc = new THREE.Mesh(mirrorGlassGeo, chromeMat);
        disc.rotation.set(0, Math.PI, 0);
        disc.position.set(gx + mOff, fy + 1.26, gz - 0.039);
        group.add(halo, disc);
      }
      for (let p = -2; p <= 2; p++) {
        const item = new THREE.Mesh(p % 2 === 0 ? prodBottleGeo : prodJarGeo, prodPalette[(p + 4) % prodPalette.length]);
        item.position.set(gx + p * 0.30, fy + 1.07, gz - 0.22);
        group.add(item);
      }
    }

    // 1F. Twin Compact Luxury Ficus Elastica Planters tucked strictly inside Sephora portal flanks (z >= 21.66!)
    const aoDiscTex = createSoftAoDiscTexture(THREE);
    const aoDiscMat = new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, depthWrite: false });
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.92 });
    const stemMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.80 });
    const leafTex = createFicusLeafTexture(THREE);
    const leafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      transparent: true,
      alphaTest: 0.32,
      roughness: 0.24,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    const leafGeo = new THREE.PlaneGeometry(0.24, 0.34, 3, 5);
    const lPos = leafGeo.attributes.position;
    for (let vi = 0; vi < lPos.count; vi++) {
      const lx = lPos.getX(vi);
      const ly = lPos.getY(vi);
      const t = Math.max(0, Math.min(1, (ly + 0.17) / 0.34));
      const archZ = Math.sin(t * Math.PI * 0.85) * 0.052 - Math.pow(t, 2.4) * 0.042 - (lx * lx) * 0.65;
      lPos.setZ(vi, archZ);
    }
    leafGeo.computeVertexNormals();
    leafGeo.translate(0, 0.15, 0);
    const stemGeo = new THREE.CylinderGeometry(0.012, 0.018, 0.52, 6);

    for (const px of [intXMin + 0.36, intXMax - 0.36]) {
      const pz = 21.96; // planter box z in [21.74, 22.18] -> strictly inside perimeter z >= 21.60!
      const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.76), aoDiscMat);
      aoDisc.rotation.set(-Math.PI * 0.5, 0, 0);
      aoDisc.position.set(px, fy + 0.092, pz);
      aoDisc.renderOrder = 4;
      group.add(aoDisc);

      addBox(0.42, 0.44, 0.42, sephoraBlackMat, px, fy + 0.31, pz);
      addBox(0.44, 0.025, 0.44, goldTrimMat, px, fy + 0.11, pz);
      addBox(0.46, 0.036, 0.46, darkMetalMat, px, fy + 0.54, pz);
      addBox(0.36, 0.03, 0.36, soilMat, px, fy + 0.53, pz);

      for (let s = 0; s < 3; s++) {
        const ang = s * 2.1 + 0.3;
        const st = new THREE.Mesh(stemGeo, stemMat);
        st.position.set(px + Math.cos(ang) * 0.06, fy + 0.76, pz + Math.sin(ang) * 0.06);
        st.rotation.set(Math.sin(ang) * 0.16, 0, Math.cos(ang) * 0.16);
        group.add(st);
      }
      for (let li = 0; li < 14; li++) {
        const tier = li / 14;
        const angle = li * 2.39996 + 0.35;
        const rad = 0.04 + (1 - tier * 0.52) * 0.13;
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        const sc = 0.80 + (1 - Math.abs(tier - 0.5)) * 0.32;
        leaf.scale.set(sc, sc, sc);
        leaf.position.set(px + Math.cos(angle) * rad, fy + 0.62 + tier * 0.46, pz + Math.sin(angle) * rad);
        leaf.rotation.set(0.50 + (1 - tier) * 0.68, angle, 0.12 * Math.sin(li * 1.7));
        group.add(leaf);
      }
    }
  }

  // ==========================================================================
  // 2. FLUSH CEILING EGG-CRATE GRILLE, FLUSH TROFFERS & 360° DOUBLE-SIDED LEVEL G SIGN
  //    Strictly flush with real Old Wing GF ceiling (y = 11.395m) — ZERO dropped floating ceiling!
  // ==========================================================================
  {
    const grilleW = 1.48; // spans cleanly from z = 20.10 to 21.58 against Sephora fascia!
    const zGrilleFront = 20.10;
    const zGrilleMid = zGrilleFront + grilleW * 0.5; // 20.84
    const grilleY = fy + 5.12; // 11.12m (1cm cleanly below zone-oldwing-lg-g.js flat strip at 11.13m!)

    const eggTex = createEggCrateGrilleTexture(THREE);
    const eggMat = new THREE.MeshStandardMaterial({
      map: eggTex,
      emissive: '#b8d4ff',
      emissiveMap: eggTex,
      emissiveIntensity: 0.30,
      roughness: 0.36,
      metalness: 0.28
    });
    const eggPlane = new THREE.Mesh(new THREE.PlaneGeometry(lotW, grilleW), eggMat);
    eggPlane.rotation.set(Math.PI * 0.5, 0, 0);
    eggPlane.position.set(lotCx, grilleY, zGrilleMid);
    group.add(eggPlane);

    // Crisp recessed white aluminum surround frame & subtle cool-white cove LED edge strip
    addBox(lotW, 0.06, 0.055, sephoraWhiteMat, lotCx, grilleY + 0.02, zGrilleFront);
    addBox(lotW, 0.06, 0.055, sephoraWhiteMat, lotCx, grilleY + 0.02, zGrilleFront + grilleW);
    addBox(lotW, 0.028, 0.04, coolCoveGlowMat, lotCx, grilleY + 0.015, zGrilleFront + 0.05);

    const ribGeo = new THREE.BoxGeometry(0.03, 0.036, grilleW);
    for (let rx = lotXMax - 0.8; rx >= lotXMin + 0.6; rx -= 1.25) {
      const rib = new THREE.Mesh(ribGeo, sephoraWhiteMat);
      rib.position.set(rx, grilleY - 0.008, zGrilleMid);
      group.add(rib);
    }
    addBox(lotW, 0.036, 0.032, sephoraWhiteMat, lotCx, grilleY - 0.008, zGrilleMid);

    // 3 Flush Recessed Frosted Rectangular Ceiling Troffers anchored strictly against real Old Wing ceiling (y = 11.375)
    const trofferXs = [-91.6, -97.36, -103.1];
    const trofferZ = 17.50;
    const trofferW = 2.35;
    const trofferL = 0.68;
    const trofY = realCeilY - 0.02; // 11.375m -> flush on real ceiling slab!
    for (const tx of trofferXs) {
      addBox(trofferL + 0.12, 0.028, 0.06, sephoraWhiteMat, tx, trofY, trofferZ - trofferW * 0.5 - 0.03);
      addBox(trofferL + 0.12, 0.028, 0.06, sephoraWhiteMat, tx, trofY, trofferZ + trofferW * 0.5 + 0.03);
      addBox(0.06, 0.028, trofferW + 0.10, sephoraWhiteMat, tx - trofferL * 0.5 - 0.03, trofY, trofferZ);
      addBox(0.06, 0.028, trofferW + 0.10, sephoraWhiteMat, tx + trofferL * 0.5 + 0.03, trofY, trofferZ);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(trofferL, trofferW), trofferGlowMat);
      lens.rotation.set(Math.PI * 0.5, 0, 0);
      lens.position.set(tx, trofY - 0.004, trofferZ);
      group.add(lens);
    }

    // Slim Centered Dark-Maroon Old Wing "Level G" Hanging Sign (360° accurate directional arrows on BOTH faces!)
    // Placed at x = -99.8 (11.3m west of sys-signage-wayfinding sign at -88.5 -> zero overlap!), rods anchored to realCeilY!
    const signX = -99.8;
    const signY = fy + 4.22; // 10.22m (bottom 10.00m -> 4.0m clean walkway headroom!)
    const signZ = 17.50;
    const signW = 2.76;
    const signH = 0.44;
    // Face 0 (+X, seen walking West in POV-14): Left is +Z (Sephora), Right is -Z (Centre Court)
    const westFaceTex = createLevelGMaroonSignTexture(THREE, 'SEPHORA  •  RESTROOMS', 'CENTRE COURT  •  LIFT');
    // Face 1 (-X, seen walking East in ROAM-07): Left is -Z (Centre Court), Right is +Z (Sephora / Starbucks)
    const eastFaceTex = createLevelGMaroonSignTexture(THREE, 'CENTRE COURT  •  AEON', 'SEPHORA  •  STARBUCKS');

    const westFaceMat = new THREE.MeshStandardMaterial({
      map: westFaceTex,
      emissive: '#ffffff',
      emissiveMap: westFaceTex,
      emissiveIntensity: 0.42,
      roughness: 0.34,
      metalness: 0.08
    });
    const eastFaceMat = new THREE.MeshStandardMaterial({
      map: eastFaceTex,
      emissive: '#ffffff',
      emissiveMap: eastFaceTex,
      emissiveIntensity: 0.42,
      roughness: 0.34,
      metalness: 0.08
    });

    const levelGBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, signH, signW),
      [westFaceMat, eastFaceMat, maroonTrimMat, maroonTrimMat, maroonTrimMat, maroonTrimMat]
    );
    levelGBoard.position.set(signX, signY, signZ);
    group.add(levelGBoard);

    const rodH = realCeilY - (signY + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.013, 0.013, rodH, 8);
    for (const rzOff of [-signW * 0.36, signW * 0.36]) {
      const rod = new THREE.Mesh(rodGeo, chromeMat);
      rod.position.set(signX, signY + signH * 0.5 + rodH * 0.5, signZ + rzOff);
      group.add(rod);
    }
  }

  // ==========================================================================
  // 3. CALIBRATED SEPHORA FLAGSHIP SHOWROOM BOUNCE LIGHT (non-shadow, zero glare!)
  // ==========================================================================
  {
    const sephoraBounce = new THREE.PointLight('#fff2e2', 1.25, 10, 2);
    sephoraBounce.position.set(lotCx, fy + 2.85, 22.65);
    sephoraBounce.castShadow = false;
    group.add(sephoraBounce);
  }

  return { group };
}
