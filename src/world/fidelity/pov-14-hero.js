// Round-31 Phase 3 — 360°-Cohesive AAA Hero Module: POV-14 (G Old Wing Sephora, Bridal Island & Urban Revivo)
// Verified unobstructed POV-14 cam: { floor: 1, x: -87.2, z: 17.6, yaw: 1.60, pitch: 0.01 }
// 100% 360° walkable & collider-synced:
//   1. Real perimeter G139C SEPHORA flagship (x in [-106.12, -88.60], z >= 21.60) — unobstructed Dr.Jart+ & B&W curved floor
//   2. Compact 4-sided Old Wing GF Architectural Retail Island (x in [-100.0, -90.0], z in [12.2, 13.8], synced 1:1 to collisionSystem.js)
//      South: LOVE & CO. blade + soft-focus photographic bridal hoarding + burgundy/3D gold chains + potted Ficus
//      North/East/West: finished champagne-marble Old Wing luxury jewellery vitrines & backlit Level G directory (ZERO blank backfaces!)
//   3. Real West T-junction perimeter G146 dressed as URBAN REVIVO (x in [-125.60, -124.87], z in [9.60, 22.00], ZERO G601 overlap!)
//   4. Clean aligned transverse troffers on real 11.40m ceiling (ZERO 70-cell overlap), raised egg-crate grille (11.31m >= 11.28m) & 360° Level G sign

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['G139C', 'G146'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    srgb = true,
    wrapS = null,
    wrapT = null,
    anisotropy = 2,
    isSignage = false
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
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.wrapS = wrapS || THREE.ClampToEdgeWrapping;
    tex.wrapT = wrapT || THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
  } else {
    tex.anisotropy = anisotropy;
    if (wrapS) tex.wrapS = wrapS;
    if (wrapT) tex.wrapT = wrapT;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = wrapS || THREE.RepeatWrapping;
      tex.wrapT = wrapT || THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
  }
  tex.needsUpdate = true;
  return tex;
}

function withSoftBlur(g, px, fn) {
  g.save();
  if ('filter' in g) g.filter = `blur(${px}px)`;
  fn();
  g.restore();
}

// ============================================================================
// TRUE 3D GEOMETRIC CHANNEL LETTER SHAPES FOR "SEPHORA"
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

function buildSephoraFlameShape(THREE) {
  // Iconic Sephora S-curve flame emblem (normalized height 1.0, width 0.42)
  const s = new THREE.Shape();
  s.moveTo(0.21, 0.00);
  s.bezierCurveTo(0.03, 0.22, 0.01, 0.50, 0.16, 0.72);
  s.bezierCurveTo(0.26, 0.85, 0.27, 0.94, 0.21, 1.00);
  s.bezierCurveTo(0.39, 0.78, 0.41, 0.50, 0.26, 0.28);
  s.bezierCurveTo(0.16, 0.15, 0.15, 0.06, 0.21, 0.00);
  s.closePath();
  return { shape: s, width: 0.42 };
}

function createLotBadgeTexture(THREE, lotCode, brandSub) {
  return makeCanvasTex(THREE, 512, 160, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#181a20');
    bg.addColorStop(1.0, '#0e1014');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = '#c8ccd4';
    g.lineWidth = 4;
    g.strokeRect(8, 8, W - 16, H - 16);

    g.fillStyle = '#e5e7eb';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 54px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, lotCode, W * 0.5, H * 0.42, W - 48);

    g.fillStyle = '#9ca3af';
    g.font = '600 22px "Inter", Arial, sans-serif';
    fitFillText(g, brandSub, W * 0.5, H * 0.77, W - 48);
  }, { isSignage: true });
}

// ============================================================================
// HIGH-RES AAA PROCEDURAL TEXTURES (ZERO green floor bleed, ZERO cartoon lines!)
// ============================================================================

function createFeatheredWarmMarbleSheenTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const base = g.createLinearGradient(0, 0, W, H);
    base.addColorStop(0.0, '#dcc6a2');
    base.addColorStop(0.5, '#d5bd96');
    base.addColorStop(1.0, '#dec8a5');
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);

    for (let i = 0; i < 14; i++) {
      g.strokeStyle = i % 2 === 0 ? 'rgba(182, 152, 114, 0.16)' : 'rgba(255, 248, 232, 0.22)';
      g.lineWidth = 2.0 + (i % 3);
      g.beginPath();
      const vy = (i / 14) * H + 14;
      g.moveTo(-10, vy);
      g.bezierCurveTo(W * 0.32, vy + 18, W * 0.68, vy - 14, W + 10, vy + 6);
      g.stroke();
    }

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

    g.globalCompositeOperation = 'destination-in';
    const maskX = g.createLinearGradient(0, 0, W, 0);
    maskX.addColorStop(0.0, 'rgba(0,0,0,0)');
    maskX.addColorStop(0.10, 'rgba(0,0,0,1)');
    maskX.addColorStop(0.90, 'rgba(0,0,0,1)');
    maskX.addColorStop(1.0, 'rgba(0,0,0,0)');
    g.fillStyle = maskX;
    g.fillRect(0, 0, W, H);

    const maskY = g.createLinearGradient(0, 0, 0, H);
    maskY.addColorStop(0.0, 'rgba(0,0,0,0)');
    maskY.addColorStop(0.16, 'rgba(0,0,0,1)');
    maskY.addColorStop(0.90, 'rgba(0,0,0,1)');
    maskY.addColorStop(1.0, 'rgba(0,0,0,0.45)');
    g.fillStyle = maskY;
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  });
}

function drawEditorialEye(g, cx, cy, rx, ry, isMale) {
  g.save();
  withSoftBlur(g, 3.2, () => {
    g.fillStyle = 'rgba(104, 68, 56, 0.34)';
    g.beginPath();
    g.ellipse(cx, cy - ry * 0.55, rx * 1.55, ry * 1.55, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(122, 82, 68, 0.16)';
    g.beginPath();
    g.ellipse(cx, cy + ry * 1.15, rx * 1.15, ry * 0.85, 0, 0, Math.PI * 2);
    g.fill();
  });

  withSoftBlur(g, 0.8, () => {
    g.fillStyle = 'rgba(226, 214, 206, 0.88)';
    g.beginPath();
    g.ellipse(cx, cy, rx * 0.96, ry * 0.92, 0, 0, Math.PI * 2);
    g.fill();

    const irisR = ry * 1.12;
    g.fillStyle = '#241713';
    g.beginPath();
    g.arc(cx, cy - ry * 0.08, irisR, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = isMale ? 'rgba(34, 22, 18, 0.68)' : 'rgba(26, 16, 16, 0.78)';
    g.beginPath();
    g.ellipse(cx + rx * 0.06, cy - ry * 0.65, rx * 1.05, ry * 0.42, 0, 0, Math.PI * 2);
    g.fill();
  });

  g.fillStyle = 'rgba(255, 248, 244, 0.76)';
  g.beginPath();
  g.arc(cx - rx * 0.14, cy - ry * 0.18, Math.max(0.9, ry * 0.28), 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function createBridalHoardingTexture(THREE) {
  return makeCanvasTex(THREE, 1536, 768, (g, W, H) => {
    const splitX = Math.round(W * 0.545);

    const pinkGrad = g.createLinearGradient(0, 0, splitX, H);
    pinkGrad.addColorStop(0.0, '#d29fb3');
    pinkGrad.addColorStop(0.45, '#e2b5c7');
    pinkGrad.addColorStop(0.82, '#ebc4d4');
    pinkGrad.addColorStop(1.0, '#dca9bc');
    g.fillStyle = pinkGrad;
    g.fillRect(0, 0, splitX, H);

    const sheen = g.createRadialGradient(splitX * 0.52, H * 0.34, 30, splitX * 0.52, H * 0.34, 500);
    sheen.addColorStop(0, 'rgba(255, 244, 248, 0.34)');
    sheen.addColorStop(1, 'rgba(255, 244, 248, 0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, splitX, H);

    g.save();
    g.fillStyle = '#924862';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 600 66px Georgia, "Times New Roman", serif';
    fitFillText(g, 'Love & Co.', splitX * 0.54, 224, splitX * 0.80);
    g.fillStyle = 'rgba(126, 58, 82, 0.78)';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'BESPOKE BRIDAL  •  DIAMOND SOLITAIRES', splitX * 0.54, 286, splitX * 0.80);
    g.fillStyle = 'rgba(148, 72, 98, 0.36)';
    g.fillRect(splitX * 0.54 - 126, 316, 252, 2);
    g.restore();

    // Rose-Gold Geometric Glass Ring Terrarium
    g.save();
    const gx = splitX * 0.54;
    const gy = 510;
    const shGrad = g.createRadialGradient(gx, gy + 88, 12, gx, gy + 88, 145);
    shGrad.addColorStop(0, 'rgba(116, 58, 80, 0.32)');
    shGrad.addColorStop(1, 'rgba(116, 58, 80, 0)');
    g.fillStyle = shGrad;
    g.beginPath();
    g.ellipse(gx, gy + 88, 145, 32, 0, 0, Math.PI * 2);
    g.fill();

    const boxGrad = g.createLinearGradient(gx - 84, gy - 18, gx + 84, gy + 78);
    boxGrad.addColorStop(0, '#f5e1d8');
    boxGrad.addColorStop(0.5, '#e6c1b1');
    boxGrad.addColorStop(1, '#c28e78');
    g.fillStyle = boxGrad;
    g.beginPath();
    g.moveTo(gx - 88, gy + 66);
    g.lineTo(gx - 104, gy + 10);
    g.lineTo(gx, gy - 64);
    g.lineTo(gx + 104, gy + 10);
    g.lineTo(gx + 88, gy + 66);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.42)';
    g.beginPath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx + 104, gy + 10);
    g.lineTo(gx + 22, gy + 36);
    g.closePath();
    g.fill();

    g.strokeStyle = '#be8a68';
    g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx - 104, gy + 10);
    g.lineTo(gx - 88, gy + 66);
    g.lineTo(gx + 88, gy + 66);
    g.lineTo(gx + 104, gy + 10);
    g.closePath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx - 28, gy + 18);
    g.lineTo(gx - 88, gy + 66);
    g.moveTo(gx, gy - 64);
    g.lineTo(gx + 28, gy + 18);
    g.lineTo(gx + 88, gy + 66);
    g.moveTo(gx - 28, gy + 18);
    g.lineTo(gx + 28, gy + 18);
    g.stroke();

    g.strokeStyle = '#fff5e8';
    g.lineWidth = 4.6;
    g.beginPath();
    g.arc(gx, gy + 22, 22, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(gx, gy - 12);
    g.lineTo(gx + 11, gy - 1);
    g.lineTo(gx, gy + 8);
    g.lineTo(gx - 11, gy - 1);
    g.closePath();
    g.fill();
    g.restore();

    g.fillStyle = 'rgba(124, 56, 80, 0.56)';
    g.font = '500 16px "Inter", Arial, sans-serif';
    g.textAlign = 'center';
    fitFillText(g, 'LOT G138 • OLD WING • BRIDAL GALLERY', splitX * 0.54, 646, splitX * 0.80);

    // RIGHT HALF: Soft High-Key Pearl-Platinum Bridal Studio Portrait
    const studioGrad = g.createLinearGradient(splitX, 0, W, H);
    studioGrad.addColorStop(0.0, '#e6e2ea');
    studioGrad.addColorStop(0.50, '#dcd7e2');
    studioGrad.addColorStop(1.0, '#ccc5d4');
    g.fillStyle = studioGrad;
    g.fillRect(splitX, 0, W - splitX, H);

    const softbox = g.createRadialGradient(splitX + 250, 175, 40, splitX + 290, 260, 460);
    softbox.addColorStop(0, 'rgba(252, 248, 250, 0.52)');
    softbox.addColorStop(1, 'rgba(182, 174, 194, 0.16)');
    g.fillStyle = softbox;
    g.fillRect(splitX, 0, W - splitX, H);

    g.fillStyle = 'rgba(136, 114, 126, 0.28)';
    g.fillRect(splitX - 1.5, 0, 3, H);

    g.save();
    g.textAlign = 'left';
    g.fillStyle = '#186a6c';
    g.font = '800 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'LOVE', splitX + 40, 78, 72);
    g.fillStyle = '#b44260';
    g.font = '700 17px "Inter", Arial, sans-serif';
    fitFillText(g, 'ALL OVER AGAIN', splitX + 116, 78, (W - splitX) * 0.65);
    g.restore();

    // BRIDE
    const bx = splitX + 194;
    const by = 286;
    withSoftBlur(g, 22, () => {
      g.fillStyle = 'rgba(128, 114, 134, 0.28)';
      g.beginPath();
      g.ellipse(bx + 22, by + 165, 132, 260, 0.03, 0, Math.PI * 2);
      g.fill();
    });
    withSoftBlur(g, 7, () => {
      const veilGrad = g.createLinearGradient(bx - 135, by - 44, bx + 60, by + 400);
      veilGrad.addColorStop(0.0, 'rgba(255, 252, 255, 0.56)');
      veilGrad.addColorStop(0.48, 'rgba(246, 240, 250, 0.36)');
      veilGrad.addColorStop(1.0, 'rgba(232, 224, 240, 0.08)');
      g.fillStyle = veilGrad;
      g.beginPath();
      g.moveTo(bx - 12, by - 56);
      g.bezierCurveTo(bx - 102, by - 16, bx - 144, by + 130, bx - 156, H);
      g.lineTo(bx + 68, H);
      g.bezierCurveTo(bx + 76, by + 190, bx + 54, by + 18, bx + 28, by - 42);
      g.closePath();
      g.fill();
    });

    const bHairGrad = g.createLinearGradient(bx - 64, by - 78, bx + 62, by + 48);
    bHairGrad.addColorStop(0.0, '#3a2a2b');
    bHairGrad.addColorStop(0.45, '#1d1416');
    bHairGrad.addColorStop(0.85, '#2d1f21');
    bHairGrad.addColorStop(1.0, '#171012');
    withSoftBlur(g, 2.4, () => {
      g.fillStyle = bHairGrad;
      g.beginPath();
      g.ellipse(bx - 3, by - 18, 56, 56, -0.05, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.ellipse(bx - 24, by + 18, 38, 26, 0.12, 0, Math.PI * 2);
      g.fill();
    });

    withSoftBlur(g, 1.5, () => {
      const bNeckGrad = g.createLinearGradient(bx - 26, by + 24, bx + 30, by + 88);
      bNeckGrad.addColorStop(0.0, '#ebd0c2');
      bNeckGrad.addColorStop(0.55, '#d4aa96');
      bNeckGrad.addColorStop(1.0, '#b58470');
      g.fillStyle = bNeckGrad;
      g.beginPath();
      g.moveTo(bx - 20, by + 26);
      g.lineTo(bx + 20, by + 26);
      g.quadraticCurveTo(bx + 26, by + 62, bx + 42, by + 82);
      g.lineTo(bx - 42, by + 82);
      g.quadraticCurveTo(bx - 26, by + 62, bx - 20, by + 26);
      g.closePath();
      g.fill();

      const bShoulGrad = g.createLinearGradient(bx - 96, by + 76, bx + 100, by + 182);
      bShoulGrad.addColorStop(0.0, '#f2d9cc');
      bShoulGrad.addColorStop(0.48, '#deb7a5');
      bShoulGrad.addColorStop(0.88, '#c08f7c');
      bShoulGrad.addColorStop(1.0, '#a67664');
      g.fillStyle = bShoulGrad;
      g.beginPath();
      g.moveTo(bx - 94, by + 158);
      g.quadraticCurveTo(bx - 82, by + 82, bx - 34, by + 74);
      g.lineTo(bx + 42, by + 74);
      g.quadraticCurveTo(bx + 90, by + 84, bx + 104, by + 166);
      g.lineTo(bx + 82, by + 258);
      g.lineTo(bx - 102, by + 258);
      g.closePath();
      g.fill();
    });

    withSoftBlur(g, 1.5, () => {
      const gownGrad = g.createLinearGradient(bx - 110, by + 150, bx + 114, H);
      gownGrad.addColorStop(0.0, '#f4f0f7');
      gownGrad.addColorStop(0.32, '#e4dee9');
      gownGrad.addColorStop(0.72, '#cbc2d6');
      gownGrad.addColorStop(1.0, '#b5abc2');
      g.fillStyle = gownGrad;
      g.beginPath();
      g.moveTo(bx - 84, by + 148);
      g.quadraticCurveTo(bx - 30, by + 138, bx, by + 156);
      g.quadraticCurveTo(bx + 32, by + 138, bx + 80, by + 146);
      g.quadraticCurveTo(bx + 130, by + 325, bx + 144, H);
      g.lineTo(bx - 138, H);
      g.quadraticCurveTo(bx - 126, by + 314, bx - 84, by + 148);
      g.closePath();
      g.fill();
    });

    withSoftBlur(g, 10, () => {
      const folds = [
        [bx - 64, by + 178, bx - 82, by + 340, bx - 108, H, 'rgba(128, 116, 144, 0.44)', 22],
        [bx - 34, by + 172, bx - 44, by + 345, bx - 62, H, 'rgba(255, 252, 255, 0.62)', 18],
        [bx - 4, by + 182, bx - 10, by + 355, bx - 16, H, 'rgba(138, 126, 154, 0.42)', 20],
        [bx + 26, by + 172, bx + 42, by + 345, bx + 56, H, 'rgba(255, 252, 255, 0.54)', 16],
        [bx + 54, by + 182, bx + 78, by + 350, bx + 98, H, 'rgba(126, 114, 142, 0.46)', 22]
      ];
      for (const [x0, y0, cx1, cy1, x1, y1, col, lw] of folds) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x0, y0);
        g.quadraticCurveTo(cx1, cy1, x1, y1);
        g.stroke();
      }
    });

    const bFacePath = () => {
      g.beginPath();
      g.moveTo(bx - 38, by - 24);
      g.bezierCurveTo(bx - 41, by + 4, bx - 32, by + 28, bx - 12, by + 42);
      g.quadraticCurveTo(bx + 4, by + 48, bx + 18, by + 40);
      g.bezierCurveTo(bx + 34, by + 26, bx + 40, by + 2, bx + 36, by - 24);
      g.quadraticCurveTo(bx + 2, by - 48, bx - 38, by - 24);
      g.closePath();
    };
    g.save();
    withSoftBlur(g, 1.4, () => {
      bFacePath();
      const bFaceGrad = g.createRadialGradient(bx - 12, by - 10, 6, bx + 4, by + 6, 56);
      bFaceGrad.addColorStop(0.0, '#f4ddd2');
      bFaceGrad.addColorStop(0.50, '#e3beab');
      bFaceGrad.addColorStop(0.84, '#c79985');
      bFaceGrad.addColorStop(1.0, '#a87966');
      g.fillStyle = bFaceGrad;
      g.fill();
    });
    bFacePath();
    g.clip();
    withSoftBlur(g, 9, () => {
      g.fillStyle = 'rgba(126, 78, 62, 0.36)';
      g.beginPath();
      g.ellipse(bx + 28, by + 10, 20, 42, 0.14, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(206, 118, 126, 0.22)';
      g.beginPath();
      g.ellipse(bx - 18, by + 11, 14, 10, -0.1, 0, Math.PI * 2);
      g.ellipse(bx + 18, by + 11, 12, 9, 0.1, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    drawEditorialEye(g, bx - 13, by - 4, 6.4, 2.5, false);
    drawEditorialEye(g, bx + 16, by - 4, 6.2, 2.4, false);
    withSoftBlur(g, 2.2, () => {
      g.strokeStyle = 'rgba(54, 36, 32, 0.56)';
      g.lineWidth = 3.0;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(bx - 23, by - 12);
      g.quadraticCurveTo(bx - 13, by - 16, bx - 4, by - 12);
      g.moveTo(bx + 6, by - 12);
      g.quadraticCurveTo(bx + 16, by - 16, bx + 25, by - 12);
      g.stroke();
    });
    withSoftBlur(g, 3.5, () => {
      g.fillStyle = 'rgba(126, 80, 64, 0.34)';
      g.beginPath();
      g.moveTo(bx + 2, by - 5);
      g.lineTo(bx + 9, by + 13);
      g.lineTo(bx - 2, by + 15);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 1.5, () => {
      g.fillStyle = '#b46a72';
      g.beginPath();
      g.ellipse(bx + 2, by + 24, 9.5, 3.2, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#c88088';
      g.beginPath();
      g.ellipse(bx + 2, by + 26.5, 8.2, 2.8, 0, 0, Math.PI * 2);
      g.fill();
    });
    withSoftBlur(g, 2.0, () => {
      g.fillStyle = bHairGrad;
      g.beginPath();
      g.moveTo(bx - 50, by - 12);
      g.quadraticCurveTo(bx - 34, by - 62, bx + 2, by - 56);
      g.quadraticCurveTo(bx + 42, by - 58, bx + 48, by - 10);
      g.quadraticCurveTo(bx + 32, by - 36, bx + 5, by - 36);
      g.quadraticCurveTo(bx - 26, by - 34, bx - 40, by - 4);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 1.4, () => {
      const bHandGrad = g.createLinearGradient(bx + 18, by + 50, bx + 70, by + 168);
      bHandGrad.addColorStop(0, '#f3d8ca');
      bHandGrad.addColorStop(0.6, '#dfb6a2');
      bHandGrad.addColorStop(1, '#c08e78');
      g.fillStyle = bHandGrad;
      g.beginPath();
      g.moveTo(bx + 34, by + 164);
      g.quadraticCurveTo(bx + 72, by + 104, bx + 54, by + 54);
      g.quadraticCurveTo(bx + 46, by + 34, bx + 34, by + 38);
      g.quadraticCurveTo(bx + 22, by + 42, bx + 30, by + 78);
      g.quadraticCurveTo(bx + 40, by + 120, bx + 14, by + 164);
      g.closePath();
      g.fill();
    });
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(bx + 39, by + 60, 4.4, 0, Math.PI * 2);
    g.fill();

    // GROOM
    const gx2 = splitX + 466;
    const gy2 = 242;
    withSoftBlur(g, 1.8, () => {
      const tuxGrad = g.createLinearGradient(gx2 - 175, gy2 + 86, gx2 + 210, H);
      tuxGrad.addColorStop(0.0, '#2c303a');
      tuxGrad.addColorStop(0.32, '#16181f');
      tuxGrad.addColorStop(0.72, '#1f222a');
      tuxGrad.addColorStop(1.0, '#0e1015');
      g.fillStyle = tuxGrad;
      g.beginPath();
      g.moveTo(gx2 - 174, H);
      g.quadraticCurveTo(gx2 - 184, gy2 + 162, gx2 - 142, gy2 + 110);
      g.quadraticCurveTo(gx2 - 90, gy2 + 84, gx2 - 44, gy2 + 74);
      g.lineTo(gx2 + 52, gy2 + 74);
      g.quadraticCurveTo(gx2 + 146, gy2 + 92, gx2 + 184, gy2 + 148);
      g.quadraticCurveTo(gx2 + 220, gy2 + 310, gx2 + 224, H);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 1.0, () => {
      const shirtGrad = g.createLinearGradient(gx2 - 48, gy2 + 68, gx2 + 44, gy2 + 298);
      shirtGrad.addColorStop(0, '#f3f5f9');
      shirtGrad.addColorStop(0.65, '#e2e6ef');
      shirtGrad.addColorStop(1, '#cbd1df');
      g.fillStyle = shirtGrad;
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 + 72);
      g.lineTo(gx2 + 44, gy2 + 72);
      g.lineTo(gx2 - 6, gy2 + 306);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 1.4, () => {
      const lapelGrad = g.createLinearGradient(gx2 - 92, gy2 + 76, gx2 + 86, gy2 + 225);
      lapelGrad.addColorStop(0, '#363c4c');
      lapelGrad.addColorStop(0.5, '#1e222c');
      lapelGrad.addColorStop(1, '#313746');
      g.fillStyle = lapelGrad;
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 + 72);
      g.lineTo(gx2 - 96, gy2 + 132);
      g.lineTo(gx2 - 64, gy2 + 158);
      g.lineTo(gx2 - 6, gy2 + 308);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(gx2 + 44, gy2 + 72);
      g.lineTo(gx2 + 88, gy2 + 132);
      g.lineTo(gx2 + 58, gy2 + 158);
      g.lineTo(gx2 - 6, gy2 + 308);
      g.closePath();
      g.fill();
    });
    g.fillStyle = '#e8ebf2';
    g.beginPath();
    g.moveTo(gx2 + 64, gy2 + 206);
    g.lineTo(gx2 + 114, gy2 + 198);
    g.lineTo(gx2 + 110, gy2 + 214);
    g.lineTo(gx2 + 66, gy2 + 218);
    g.closePath();
    g.fill();

    withSoftBlur(g, 1.2, () => {
      g.fillStyle = '#14171f';
      g.beginPath();
      g.moveTo(gx2 - 4, gy2 + 104);
      g.quadraticCurveTo(gx2 - 28, gy2 + 86, gx2 - 44, gy2 + 90);
      g.quadraticCurveTo(gx2 - 48, gy2 + 104, gx2 - 44, gy2 + 118);
      g.quadraticCurveTo(gx2 - 26, gy2 + 118, gx2 - 4, gy2 + 104);
      g.moveTo(gx2 - 4, gy2 + 104);
      g.quadraticCurveTo(gx2 + 20, gy2 + 86, gx2 + 38, gy2 + 90);
      g.quadraticCurveTo(gx2 + 42, gy2 + 104, gx2 + 38, gy2 + 118);
      g.quadraticCurveTo(gx2 + 20, gy2 + 118, gx2 - 4, gy2 + 104);
      g.fill();
      g.fillStyle = '#262a36';
      g.fillRect(gx2 - 11, gy2 + 96, 15, 16);
    });

    withSoftBlur(g, 1.8, () => {
      const gNeckGrad = g.createLinearGradient(gx2 - 34, gy2 + 44, gx2 + 36, gy2 + 86);
      gNeckGrad.addColorStop(0, '#e2b79f');
      gNeckGrad.addColorStop(0.55, '#c8957c');
      gNeckGrad.addColorStop(1, '#a26e58');
      g.fillStyle = gNeckGrad;
      g.beginPath();
      g.moveTo(gx2 - 30, gy2 + 44);
      g.lineTo(gx2 + 32, gy2 + 44);
      g.lineTo(gx2 + 40, gy2 + 82);
      g.lineTo(gx2 - 40, gy2 + 82);
      g.closePath();
      g.fill();
    });

    const gFacePath = () => {
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 - 30);
      g.bezierCurveTo(gx2 - 50, gy2 + 6, gx2 - 42, gy2 + 34, gx2 - 22, gy2 + 52);
      g.quadraticCurveTo(gx2 - 4, gy2 + 60, gx2 + 20, gy2 + 50);
      g.bezierCurveTo(gx2 + 44, gy2 + 34, gx2 + 50, gy2 + 8, gx2 + 48, gy2 - 28);
      g.quadraticCurveTo(gx2 + 4, gy2 - 58, gx2 - 48, gy2 - 30);
      g.closePath();
    };
    g.save();
    withSoftBlur(g, 1.5, () => {
      gFacePath();
      const gFaceGrad = g.createRadialGradient(gx2 - 18, gy2 - 12, 8, gx2 + 6, gy2 + 6, 74);
      gFaceGrad.addColorStop(0.0, '#efd0bc');
      gFaceGrad.addColorStop(0.46, '#dcb097');
      gFaceGrad.addColorStop(0.80, '#ba8870');
      gFaceGrad.addColorStop(1.0, '#96644f');
      g.fillStyle = gFaceGrad;
      g.fill();
    });
    gFacePath();
    g.clip();
    withSoftBlur(g, 11, () => {
      g.fillStyle = 'rgba(108, 64, 48, 0.44)';
      g.beginPath();
      g.ellipse(gx2 + 34, gy2 + 14, 26, 52, 0.14, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    drawEditorialEye(g, gx2 - 20, gy2 - 4, 7.8, 2.8, true);
    drawEditorialEye(g, gx2 + 15, gy2 - 4, 8.0, 2.9, true);
    withSoftBlur(g, 2.8, () => {
      g.strokeStyle = 'rgba(34, 22, 18, 0.64)';
      g.lineWidth = 4.6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(gx2 - 34, gy2 - 13);
      g.quadraticCurveTo(gx2 - 20, gy2 - 18, gx2 - 7, gy2 - 12);
      g.moveTo(gx2 + 3, gy2 - 12);
      g.quadraticCurveTo(gx2 + 16, gy2 - 18, gx2 + 30, gy2 - 13);
      g.stroke();
    });
    withSoftBlur(g, 4.2, () => {
      g.fillStyle = 'rgba(116, 68, 52, 0.40)';
      g.beginPath();
      g.moveTo(gx2 - 1, gy2 - 5);
      g.lineTo(gx2 + 11, gy2 + 18);
      g.lineTo(gx2 - 8, gy2 + 21);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 1.8, () => {
      g.fillStyle = '#a86562';
      g.beginPath();
      g.ellipse(gx2 - 4, gy2 + 33, 14, 4.2, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(244, 236, 228, 0.85)';
      g.beginPath();
      g.ellipse(gx2 - 4, gy2 + 33.5, 9.5, 2.0, 0, 0, Math.PI * 2);
      g.fill();
    });
    const gHairGrad = g.createLinearGradient(gx2 - 66, gy2 - 88, gx2 + 64, gy2 + 12);
    gHairGrad.addColorStop(0.0, '#3a3234');
    gHairGrad.addColorStop(0.40, '#181416');
    gHairGrad.addColorStop(0.80, '#272124');
    gHairGrad.addColorStop(1.0, '#130f11');
    withSoftBlur(g, 2.5, () => {
      g.fillStyle = gHairGrad;
      g.beginPath();
      g.moveTo(gx2 - 54, gy2 - 6);
      g.quadraticCurveTo(gx2 - 68, gy2 - 68, gx2 - 10, gy2 - 82);
      g.quadraticCurveTo(gx2 + 52, gy2 - 88, gx2 + 66, gy2 - 36);
      g.quadraticCurveTo(gx2 + 66, gy2 + 8, gx2 + 48, gy2 + 14);
      g.quadraticCurveTo(gx2 + 46, gy2 - 32, gx2 + 16, gy2 - 46);
      g.quadraticCurveTo(gx2 - 26, gy2 - 48, gx2 - 44, gy2 - 20);
      g.closePath();
      g.fill();
    });
  }, { isSignage: true });
}

function createBurgundyHoardingTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#7c213d');
    bg.addColorStop(0.5, '#892745');
    bg.addColorStop(1.0, '#681931');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const sheen = g.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0.0, 'rgba(255, 210, 224, 0.14)');
    sheen.addColorStop(0.5, 'rgba(30, 6, 14, 0.10)');
    sheen.addColorStop(1.0, 'rgba(255, 210, 224, 0.08)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = 'rgba(42, 6, 18, 0.34)';
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(64, 0);
    g.bezierCurveTo(58, 220, 128, 330, 260, 355);
    g.bezierCurveTo(370, 375, 438, 240, 456, 0);
    g.stroke();
  });
}

function createIslandDirectoryEndcapTexture(THREE, title, subtitle, rows) {
  // Architectural Old Wing backlit directory & luxury jewellery end-cap for West/East faces of Retail Island!
  return makeCanvasTex(THREE, 1024, 1536, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#221c19');
    bg.addColorStop(0.35, '#171311');
    bg.addColorStop(1.0, '#241d18');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = '#c8a662';
    g.lineWidth = 8;
    g.strokeRect(36, 36, W - 72, H - 72);
    g.strokeStyle = 'rgba(200, 166, 98, 0.35)';
    g.lineWidth = 2;
    g.strokeRect(48, 48, W - 96, H - 96);

    // Top maroon Old Wing Level G header band
    const hdrGrad = g.createLinearGradient(0, 52, 0, 286);
    hdrGrad.addColorStop(0.0, '#781e28');
    hdrGrad.addColorStop(1.0, '#5a131c');
    g.fillStyle = hdrGrad;
    g.fillRect(52, 52, W - 104, 232);
    g.fillStyle = '#c8a662';
    g.fillRect(52, 282, W - 104, 4);

    g.fillStyle = '#f8f2e8';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 66px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, title, W * 0.5, 134, (W - 140) * 0.90);
    g.fillStyle = '#f3d59c';
    g.font = '600 34px "Inter", Arial, sans-serif';
    fitFillText(g, subtitle, W * 0.5, 222, (W - 140) * 0.90);

    // Directory listing rows (auto-spaced for 5 or 6 entries)
    const rowCount = Math.max(1, rows.length);
    const startY = 382;
    const usableH = H - 590;
    const stepY = usableH / rowCount;
    const boxH = Math.min(126, stepY - 26);

    g.textAlign = 'left';
    for (let i = 0; i < rows.length; i++) {
      const ry = startY + i * stepY;
      g.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 236, 0.08)' : 'rgba(255, 248, 236, 0.045)';
      g.fillRect(80, ry - boxH * 0.5, W - 160, boxH);
      g.fillStyle = '#c8a662';
      g.fillRect(80, ry - boxH * 0.5, 8, boxH);

      g.fillStyle = '#e0bd6e';
      g.font = '800 42px "Inter", Arial, sans-serif';
      fitFillText(g, rows[i][0], 112, ry + 4, 176);
      g.fillStyle = '#f6f2eb';
      g.font = '700 40px "Inter", Arial, sans-serif';
      fitFillText(g, rows[i][1], 304, ry + 4, W - 404);
    }

    // Footer emblem
    g.fillStyle = 'rgba(200, 166, 98, 0.42)';
    g.fillRect(112, H - 196, W - 224, 3);
    g.textAlign = 'center';
    g.fillStyle = '#e5cfa0';
    g.font = '700 38px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, '1 UTAMA SHOPPING CENTRE', W * 0.5, H - 122, W * 0.80);
  }, { isSignage: true });
}

function createIslandNorthHeaderTexture(THREE) {
  return makeCanvasTex(THREE, 1536, 256, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#121318');
    bg.addColorStop(1.0, '#1b1d24');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.fillStyle = '#c8a662';
    g.fillRect(0, 0, W, 10);
    g.fillRect(0, H - 10, W, 10);
    g.fillStyle = 'rgba(200, 166, 98, 0.32)';
    g.fillRect(28, 22, W - 56, 2);
    g.fillRect(28, H - 24, W - 56, 2);

    g.fillStyle = '#f7f2e8';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 80px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'LOVE & CO.   •   G138   •   FINE JEWELLERY', W * 0.5, H * 0.52, W * 0.86);
  }, { isSignage: true });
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
  });
}

function createDrJartHeaderTexture(THREE) {
  return makeCanvasTex(THREE, 2048, 256, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#0a0b0e');
    bg.addColorStop(1.0, '#14161c');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle metallic top & bottom hairline trims
    g.fillStyle = 'rgba(255, 255, 255, 0.16)';
    g.fillRect(0, 0, W, 4);
    g.fillRect(0, H - 4, W, 4);

    // Central bay divider
    g.fillStyle = '#2d313c';
    g.fillRect(W * 0.50 - 3, 20, 6, H - 40);

    // Left bay: Dr.Jart+ signature medical-derma header
    g.fillStyle = '#fde047';
    g.fillRect(W * 0.055, 36, 14, H - 72);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 108px "Inter", "Helvetica Neue", Arial, sans-serif';
    fitFillText(g, 'Dr.Jart+', W * 0.26, H * 0.44, W * 0.38);

    g.fillStyle = '#fde047';
    g.fillRect(W * 0.14, H - 42, W * 0.24, 7);
    g.fillStyle = '#cbd5e1';
    g.font = '600 26px "Inter", Arial, sans-serif';
    fitFillText(g, 'DERMA SKINCARE  •  SEOUL', W * 0.26, H - 18, W * 0.38);

    // Right bay: SKINCARE • SEPHORA COLLECTION
    g.fillStyle = '#ffffff';
    g.font = '800 72px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'SKINCARE', W * 0.75, H * 0.40, W * 0.42);
    g.fillStyle = '#f9a8d4';
    g.font = '700 30px "Inter", Arial, sans-serif';
    fitFillText(g, 'GLOW RECIPE  •  LANEIGE  •  HYDRATE & REPAIR', W * 0.75, H * 0.76, W * 0.44);
  }, { isSignage: true });
}

function createDrJartBacklitWallTexture(THREE) {
  return makeCanvasTex(THREE, 2048, 512, (g, W, H) => {
    const mid = W * 0.5;
    const leftBg = g.createLinearGradient(0, 0, 0, H);
    leftBg.addColorStop(0.0, '#10141c');
    leftBg.addColorStop(0.24, '#daf7ff');
    leftBg.addColorStop(0.56, '#bdf5e6');
    leftBg.addColorStop(0.82, '#e2f7ff');
    leftBg.addColorStop(1.0, '#b8eef8');
    g.fillStyle = leftBg;
    g.fillRect(0, 0, mid, H);

    const rightBg = g.createLinearGradient(0, 0, 0, H);
    rightBg.addColorStop(0.0, '#18141a');
    rightBg.addColorStop(0.24, '#ffe0ec');
    rightBg.addColorStop(0.58, '#ffcce2');
    rightBg.addColorStop(0.84, '#e2f2ff');
    rightBg.addColorStop(1.0, '#ffd4e6');
    g.fillStyle = rightBg;
    g.fillRect(mid, 0, mid, H);

    const cards = [
      { x: 28, w: 468, stops: ['#facc15', '#86efac', '#38bdf8'], fg: '#0f172a', title: 'CICAPAIR™', sub: 'SOOTHING DERMA CARE' },
      { x: 524, w: 468, stops: ['#bae6fd', '#7dd3fc', '#38bdf8'], fg: '#0c4a6e', title: 'VITAL HYDRA', sub: 'SOLUTION™ BARRIER MASK' },
      { x: 1056, w: 468, stops: ['#f472b6', '#fb7185', '#fda4af'], fg: '#ffffff', title: 'GLOW RECIPE', sub: 'WATERMELON DEW DROPS' },
      { x: 1552, w: 468, stops: ['#93c5fd', '#a5b4fc', '#c4b5fd'], fg: '#1e1b4b', title: 'LANEIGE', sub: 'WATER BANK BLUE HYALURONIC' }
    ];
    for (const c of cards) {
      const cg = g.createLinearGradient(c.x, 12, c.x + c.w, 124);
      cg.addColorStop(0.0, c.stops[0]);
      cg.addColorStop(0.55, c.stops[1]);
      cg.addColorStop(1.0, c.stops[2]);
      g.fillStyle = cg;
      g.fillRect(c.x, 12, c.w, 114);
      g.fillStyle = 'rgba(255, 255, 255, 0.25)';
      g.fillRect(c.x, 12, c.w, 5);
      g.fillStyle = c.fg;
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '800 38px "Inter", Arial, sans-serif';
      fitFillText(g, c.title, c.x + 26, 52, c.w - 52);
      g.font = '700 22px "Inter", Arial, sans-serif';
      fitFillText(g, c.sub, c.x + 26, 94, c.w - 52);
    }

    const shelfYs = [146, 238, 330, 422];
    for (let i = 0; i < shelfYs.length; i++) {
      const sy = shelfYs[i];
      const lgL = g.createLinearGradient(0, sy, 0, sy + 72);
      lgL.addColorStop(0, '#ffffff');
      lgL.addColorStop(0.28, i % 2 === 0 ? '#99f6e4' : '#bae6fd');
      lgL.addColorStop(1, i % 2 === 0 ? '#67e8f9' : '#fef08a');
      g.fillStyle = lgL;
      g.fillRect(24, sy, mid - 48, 76);

      const lgR = g.createLinearGradient(0, sy, 0, sy + 72);
      lgR.addColorStop(0, '#ffffff');
      lgR.addColorStop(0.30, i % 2 === 0 ? '#fbcfe8' : '#e0f2fe');
      lgR.addColorStop(1, i % 2 === 0 ? '#f9a8d4' : '#ddd6fe');
      g.fillStyle = lgR;
      g.fillRect(mid + 24, sy, mid - 48, 76);

      // Subtle shelf price rail & black channel
      g.fillStyle = '#111827';
      g.fillRect(0, sy - 6, W, 6);
      g.fillStyle = 'rgba(255, 255, 255, 0.55)';
      g.fillRect(24, sy + 68, mid - 48, 4);
      g.fillRect(mid + 24, sy + 68, mid - 48, 4);
    }

    // Sub-bay vertical mullions
    g.fillStyle = '#111216';
    g.fillRect(mid - 10, 0, 20, H);
    g.fillStyle = 'rgba(17, 18, 22, 0.55)';
    g.fillRect(mid * 0.5 - 3, 12, 6, H - 12);
    g.fillRect(mid * 1.5 - 3, 12, 6, H - 12);
  }, { isSignage: true });
}

function createSephoraEditorialCampaignTexture(THREE, variant = 'rose') {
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

    g.strokeStyle = variant === 'rose' ? 'rgba(138, 66, 92, 0.36)' : 'rgba(232, 198, 128, 0.42)';
    g.lineWidth = 4;
    g.strokeRect(24, 24, W - 48, H - 48);

    const cx = W * 0.5;
    const cy = H * 0.54;
    const bottleGrad = g.createLinearGradient(cx - 72, cy - 110, cx + 72, cy + 120);
    bottleGrad.addColorStop(0.0, variant === 'rose' ? '#fff7fa' : '#f8e6c8');
    bottleGrad.addColorStop(0.45, variant === 'rose' ? '#f4c6d7' : '#d9ad6c');
    bottleGrad.addColorStop(1.0, variant === 'rose' ? '#c97896' : '#8c6232');
    g.fillStyle = bottleGrad;
    g.fillRect(cx - 68, cy - 72, 136, 174);
    g.fillStyle = '#16161b';
    g.fillRect(cx - 28, cy - 134, 56, 62);
    g.fillStyle = '#e5c176';
    g.fillRect(cx - 32, cy - 82, 64, 12);
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.fillRect(cx - 46, cy - 28, 92, 86);
    g.fillStyle = '#18181b';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'SEPHORA', cx, cy + 4, 80);

    g.fillStyle = variant === 'rose' ? '#5e2038' : '#f8f5f0';
    g.font = '800 38px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'SEPHORA', W * 0.5, 118, (W - 48) * 0.84);
    g.fillStyle = variant === 'rose' ? '#8c3a58' : '#e6c57a';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, variant === 'rose' ? 'SKINCARE  •  ROSE GLOW' : 'LUXURY  •  PARFUMERIE', W * 0.5, 166, (W - 48) * 0.84);
  }, { isSignage: true });
}

function createSephoraCurvedFloorTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    g.fillStyle = '#06070a';
    g.fillRect(0, 0, W, H);

    const bandCols = [
      'rgba(103, 232, 249, 0.44)',
      'rgba(134, 239, 172, 0.38)',
      'rgba(254, 240, 138, 0.30)',
      'rgba(249, 168, 212, 0.40)',
      'rgba(147, 197, 253, 0.36)'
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

    const whiteGrad = g.createRadialGradient(W * 0.56, H * 0.56, 20, W * 0.56, H * 0.56, W * 0.35);
    whiteGrad.addColorStop(0.0, '#eef0f5');
    whiteGrad.addColorStop(0.82, '#e2e6ed');
    whiteGrad.addColorStop(1.0, '#d2d8e2');
    g.fillStyle = whiteGrad;
    g.beginPath();
    g.ellipse(W * 0.56, H * 0.58, W * 0.34, H * 0.25, 0, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = 'rgba(10, 12, 18, 0.62)';
    g.lineWidth = 4;
    g.stroke();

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
      for (let x = 0; x <= W; x += cell) g.fillRect(x, 0, 3.5, H);
      for (let y = 0; y <= H; y += cell) g.fillRect(0, y, W, 3.5);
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
  }, { isSignage: true });
}

function createLevelGMaroonSignTexture(THREE, leftLabel, rightLabel) {
  return makeCanvasTex(THREE, 1536, 288, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#7d202a');
    bg.addColorStop(0.5, '#681821');
    bg.addColorStop(1.0, '#501018');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.fillStyle = 'rgba(255, 226, 214, 0.24)';
    g.fillRect(0, 5, W, 4);
    g.fillStyle = 'rgba(30, 6, 10, 0.48)';
    g.fillRect(0, H - 10, W, 10);

    // Right-side Level G badge box
    g.fillStyle = '#4a0f16';
    g.fillRect(1284, 26, 224, H - 52);
    g.strokeStyle = 'rgba(255, 236, 224, 0.62)';
    g.lineWidth = 4;
    g.strokeRect(1284, 26, 224, H - 52);

    g.fillStyle = '#f8e7df';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 40px "Inter", Arial, sans-serif';
    fitFillText(g, 'Level', 1396, 84, 188);
    g.fillStyle = '#ffffff';
    g.font = '800 124px "Inter", Arial, sans-serif';
    fitFillText(g, 'G', 1396, 184, 188);

    // Left directional arrow
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.font = '800 66px "Inter", Arial, sans-serif';
    fitFillText(g, '←', 48, 138, 80);

    // Distinct 1 Utama pictograms: [restroom, shopping, info] on left; [lift, escalator, concourse] on right
    const drawIconBox = (ix, kind) => {
      const iy = 66;
      const sz = 80;
      g.fillStyle = 'rgba(255, 255, 255, 0.14)';
      g.fillRect(ix, iy, sz, sz);
      g.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      g.lineWidth = 3.5;
      g.strokeRect(ix, iy, sz, sz);

      g.fillStyle = '#ffffff';
      g.strokeStyle = '#ffffff';
      if (kind === 'restroom') {
        // Male + Female silhouette pair
        g.beginPath();
        g.arc(ix + 25, iy + 22, 7, 0, Math.PI * 2);
        g.arc(ix + 55, iy + 22, 7, 0, Math.PI * 2);
        g.fill();
        g.fillRect(ix + 18, iy + 33, 14, 26);
        g.beginPath();
        g.moveTo(ix + 55, iy + 32);
        g.lineTo(ix + 66, iy + 59);
        g.lineTo(ix + 44, iy + 59);
        g.closePath();
        g.fill();
        g.fillRect(ix + 39, iy + 18, 2, 44);
      } else if (kind === 'bag') {
        // Shopping bag icon
        g.fillRect(ix + 22, iy + 30, 36, 34);
        g.lineWidth = 4;
        g.beginPath();
        g.arc(ix + 40, iy + 30, 11, Math.PI, 0);
        g.stroke();
      } else if (kind === 'info') {
        // Information 'i' icon
        g.beginPath();
        g.arc(ix + 40, iy + 22, 6, 0, Math.PI * 2);
        g.fill();
        g.fillRect(ix + 35, iy + 34, 10, 28);
      } else if (kind === 'lift') {
        // Lift cabin + up/down arrows
        g.lineWidth = 3;
        g.strokeRect(ix + 18, iy + 26, 44, 38);
        g.beginPath();
        g.arc(ix + 40, iy + 38, 6, 0, Math.PI * 2);
        g.fill();
        g.fillRect(ix + 33, iy + 46, 14, 14);
        // Up/down chevrons above cabin
        g.beginPath();
        g.moveTo(ix + 32, iy + 20);
        g.lineTo(ix + 36, iy + 12);
        g.lineTo(ix + 40, iy + 20);
        g.moveTo(ix + 44, iy + 12);
        g.lineTo(ix + 48, iy + 20);
        g.lineTo(ix + 52, iy + 12);
        g.stroke();
      } else if (kind === 'escalator') {
        // Diagonal escalator ramp + figure
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(ix + 14, iy + 62);
        g.lineTo(ix + 28, iy + 62);
        g.lineTo(ix + 54, iy + 30);
        g.lineTo(ix + 68, iy + 30);
        g.stroke();
        g.beginPath();
        g.arc(ix + 44, iy + 24, 6, 0, Math.PI * 2);
        g.fill();
      } else {
        // Centre Court atrium diamond emblem
        g.lineWidth = 3.5;
        g.beginPath();
        g.moveTo(ix + 40, iy + 14);
        g.lineTo(ix + 64, iy + 40);
        g.lineTo(ix + 40, iy + 66);
        g.lineTo(ix + 16, iy + 40);
        g.closePath();
        g.stroke();
        g.beginPath();
        g.arc(ix + 40, iy + 40, 8, 0, Math.PI * 2);
        g.fill();
      }
    };

    drawIconBox(152, 'bag');
    drawIconBox(254, 'restroom');
    drawIconBox(356, 'info');

    drawIconBox(708, 'concourse');
    drawIconBox(810, 'lift');
    drawIconBox(912, 'escalator');

    g.fillStyle = '#f9e8df';
    g.font = '700 34px "Inter", Arial, sans-serif';
    fitFillText(g, leftLabel, 152, 212, 460);

    g.fillStyle = 'rgba(255, 255, 255, 0.36)';
    g.fillRect(638, 48, 3, H - 96);

    g.fillStyle = '#ffffff';
    g.font = '800 66px "Inter", Arial, sans-serif';
    fitFillText(g, '→', 1054, 138, 84);
    g.fillStyle = '#fde8d8';
    g.font = '700 34px "Inter", Arial, sans-serif';
    fitFillText(g, rightLabel, 708, 212, 536);
  }, { isSignage: true });
}

function createLoveAndCoBladeTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    g.fillStyle = '#111216';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#333845';
    g.lineWidth = 10;
    g.strokeRect(5, 5, W - 10, H - 10);
    g.fillStyle = '#b93152';
    g.fillRect(20, H - 30, W - 40, 12);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '700 104px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'LOVE & CO.', 62, H * 0.43, W - 290);

    g.fillStyle = '#d4af5e';
    g.font = '600 36px "Inter", Arial, sans-serif';
    fitFillText(g, 'LOT G138  •  BRIDAL JEWELLERY', 66, H * 0.72, W - 290);

    const bx = W - 204;
    const by = H * 0.48 - 68;
    g.fillStyle = '#e0f2fe';
    g.fillRect(bx, by, 60, 60);
    g.fillRect(bx + 72, by, 60, 60);
    g.fillRect(bx, by + 72, 60, 60);
    g.fillStyle = '#f472b6';
    g.fillRect(bx + 72, by + 72, 60, 60);
  }, { isSignage: true });
}

function createUrbanRevivoFasciaTexture(THREE) {
  return makeCanvasTex(THREE, 2048, 512, (g, W, H) => {
    // Bold high-contrast glowing white URBAN REVIVO centered dead-on the South corridor axis (z ~ 16.3)
    // Pure #040507 obsidian fascia + crisp luminous white strokes ensure razor-sharp live upside-down floor reflection!
    g.fillStyle = '#040507';
    g.fillRect(0, 0, W, H);

    // Subtle architectural brushed-obsidian panel joints
    g.fillStyle = 'rgba(255, 255, 255, 0.04)';
    g.fillRect(0, H - 22, W, 3);
    g.fillRect(W * 0.16, 0, 2, H);
    g.fillRect(W * 0.84, 0, 2, H);

    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = 'rgba(255, 255, 255, 0.55)';
    g.shadowBlur = 18;
    g.font = '900 164px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'URBAN REVIVO', W * 0.46, H * 0.60, W * 0.78);
    g.shadowBlur = 0;
    fitFillText(g, 'URBAN REVIVO', W * 0.46, H * 0.60, W * 0.78);

    // Discreet architectural lot tag
    g.fillStyle = 'rgba(226, 232, 240, 0.52)';
    g.textAlign = 'right';
    g.font = '600 28px "Inter", Arial, sans-serif';
    fitFillText(g, 'LOT G146', W - 54, H - 54, 180);
  }, { isSignage: true });
}

function createUrbanRevivoLookbookTexture(THREE, variant = 'runway') {
  return makeCanvasTex(THREE, 512, 1024, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    if (variant === 'runway') {
      bg.addColorStop(0.0, '#f4efe6');
      bg.addColorStop(0.55, '#e7dfd0');
      bg.addColorStop(1.0, '#d7cbb8');
    } else {
      bg.addColorStop(0.0, '#e8ece6');
      bg.addColorStop(0.55, '#d5dfd2');
      bg.addColorStop(1.0, '#becbb9');
    }
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Architectural arch gallery niche
    g.strokeStyle = 'rgba(24, 24, 27, 0.22)';
    g.lineWidth = 4;
    g.strokeRect(24, 24, W - 48, H - 48);

    const archGrad = g.createLinearGradient(0, 170, 0, 820);
    archGrad.addColorStop(0.0, variant === 'runway' ? '#272422' : '#1e2822');
    archGrad.addColorStop(1.0, variant === 'runway' ? '#4a4138' : '#35483a');
    g.fillStyle = archGrad;
    g.beginPath();
    g.arc(W * 0.5, 360, 152, Math.PI, 0);
    g.lineTo(W * 0.5 + 152, 820);
    g.lineTo(W * 0.5 - 152, 820);
    g.closePath();
    g.fill();

    // Minimalist editorial fashion silhouette inside arch
    g.fillStyle = variant === 'runway' ? '#f3ece2' : '#eef4ec';
    g.beginPath();
    g.arc(W * 0.5, 345, 28, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(W * 0.5 - 20, 384);
    g.lineTo(W * 0.5 + 20, 384);
    g.lineTo(W * 0.5 + 74, 520);
    g.lineTo(W * 0.5 + 96, 820);
    g.lineTo(W * 0.5 - 96, 820);
    g.lineTo(W * 0.5 - 74, 520);
    g.closePath();
    g.fill();

    // Editorial coat lapel line
    g.strokeStyle = 'rgba(24, 24, 27, 0.28)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(W * 0.5, 392);
    g.lineTo(W * 0.5, 818);
    g.stroke();

    // Typography header & footer
    g.fillStyle = '#18181b';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 54px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, 'UR', W * 0.5, 96, W - 96);
    g.font = '700 22px "Inter", Arial, sans-serif';
    fitFillText(g, variant === 'runway' ? 'URBAN REVIVO  •  RUNWAY' : 'URBAN REVIVO  •  ATELIER', W * 0.5, 148, W - 80);

    g.fillStyle = '#27272a';
    g.font = '700 26px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(g, variant === 'runway' ? 'NEW SEASON EDIT' : 'CONTEMPORARY TAILORING', W * 0.5, 892, W - 80);
    g.fillStyle = 'rgba(39, 39, 42, 0.65)';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'LOT G146  •  OLD WING GROUND FLOOR', W * 0.5, 944, W - 80);
  }, { isSignage: true });
}

function createUrbanRevivoGreenWallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 1024, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#62b21f');
    bg.addColorStop(0.35, '#96de2f');
    bg.addColorStop(0.75, '#72c224');
    bg.addColorStop(1.0, '#4a8616');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    for (let x = 0; x < W; x += 48) {
      g.fillStyle = x % 96 === 0 ? 'rgba(255, 255, 224, 0.14)' : 'rgba(32, 64, 10, 0.14)';
      g.fillRect(x, 0, 22, H);
    }

    const spot = g.createRadialGradient(W * 0.50, H * 0.30, 32, W * 0.50, H * 0.45, W * 0.58);
    spot.addColorStop(0.0, 'rgba(240, 255, 178, 0.64)');
    spot.addColorStop(0.55, 'rgba(170, 238, 72, 0.25)');
    spot.addColorStop(1.0, 'rgba(42, 82, 12, 0.30)');
    g.fillStyle = spot;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = 'rgba(242, 255, 198, 0.40)';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(W * 0.5, H * 0.42, W * 0.34, Math.PI, 0);
    g.lineTo(W * 0.84, H);
    g.moveTo(W * 0.16, H * 0.42);
    g.lineTo(W * 0.16, H);
    g.stroke();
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

    const spec = g.createLinearGradient(W * 0.16, H * 0.24, W * 0.52, H * 0.55);
    spec.addColorStop(0, 'rgba(182, 224, 168, 0.28)');
    spec.addColorStop(1, 'rgba(182, 224, 168, 0.0)');
    g.fillStyle = spec;
    g.fillRect(0, 0, W * 0.52, H);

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
    rg.addColorStop(0.0, 'rgba(16, 14, 12, 0.46)');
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

  // REAL G139C SEPHORA perimeter lot coordinates (x in [-106.16, -88.56], z=22.2)
  const lotXMin = -106.12;
  const lotXMax = -88.60;
  const lotW = lotXMax - lotXMin; // 17.52m
  const lotCx = (lotXMin + lotXMax) * 0.5; // -97.36

  const zFascia = 21.60;
  const zPilaster = 21.62;
  const zBack = 23.78;

  const realCeilY = fy + 5.395; // 11.395m actual Old Wing GF ceiling slab underside
  const cofferY = fy + 5.340;   // 11.340m matte-white plaster corridor soffit (5.5cm below tan slab, 38cm above storeH=4.96!)
  const fasciaTopY = fy + 5.34;
  const eaveY = fy + 4.06;
  const fasciaH = fasciaTopY - eaveY;
  const fasciaCy = eaveY + fasciaH * 0.5;

  // Sephora outer pilasters: East 3.10m (frames POV-14 near-left + fire bell/FHR cleanly!), West 2.60m
  const eastPilW = 3.10;
  const westPilW = 2.60;
  const xEastInner = lotXMax - eastPilW; // -91.70
  const xWestInner = lotXMin + westPilW; // -103.52

  // Compact 4-Sided Old Wing GF Architectural Retail Island (100% 1:1 synced to collisionSystem.js #496!)
  const islXMin = -100.0;
  const islXMax = -90.0;
  const islW = islXMax - islXMin; // 10.0m
  const islCx = (islXMin + islXMax) * 0.5; // -95.0
  const islZNorth = 12.20;
  const islZSouth = 13.80;
  const islD = islZSouth - islZNorth; // 1.60m
  const islCz = (islZNorth + islZSouth) * 0.5; // 13.00

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const sephoraBlackMat = new THREE.MeshStandardMaterial({ color: '#111216', roughness: 0.26, metalness: 0.16 });
  const sephoraFasciaMat = new THREE.MeshStandardMaterial({ color: '#131419', roughness: 0.34, metalness: 0.22 });
  const sephoraWhiteMat = new THREE.MeshStandardMaterial({ color: '#e5e3de', roughness: 0.30, metalness: 0.04 });
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#e5e2dc',
    emissive: '#ded9cf',
    emissiveIntensity: 0.08,
    roughness: 0.72,
    metalness: 0.02
  });
  const champagneMarbleMat = new THREE.MeshStandardMaterial({ color: '#e2d5be', roughness: 0.34, metalness: 0.06 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1d2026', roughness: 0.38, metalness: 0.72 });
  const darkBronzeMat = new THREE.MeshStandardMaterial({ color: '#3b3126', roughness: 0.34, metalness: 0.72 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.18, metalness: 0.88 });
  const softBezelMat = new THREE.MeshStandardMaterial({ color: '#dcd9d2', roughness: 0.36, metalness: 0.22 });
  const goldChainMat = new THREE.MeshStandardMaterial({ color: '#e5be5c', roughness: 0.24, metalness: 0.88 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: '#c81e1e', roughness: 0.22, metalness: 0.45 });
  const glowWhiteChannelMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f8ff',
    emissiveIntensity: 1.40,
    roughness: 0.16,
    metalness: 0.05
  });
  const coolCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#dcecff',
    emissive: '#a8ccff',
    emissiveIntensity: 0.80,
    roughness: 0.20
  });
  const trofferGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff8ea',
    emissive: '#ffefd0',
    emissiveIntensity: 0.78,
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
  const warmVitrineBackMat = new THREE.MeshStandardMaterial({
    color: '#ead3ac',
    emissive: '#f0c47a',
    emissiveIntensity: 0.34,
    roughness: 0.48
  });
  const warmVitrineLedMat = new THREE.MeshStandardMaterial({
    color: '#fff5dc',
    emissive: '#f5d484',
    emissiveIntensity: 0.82,
    roughness: 0.22
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e8f2fb',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const maroonTrimMat = new THREE.MeshStandardMaterial({ color: '#5a141c', roughness: 0.40, metalness: 0.28 });

  function addBox(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  }

  // ==========================================================================
  // 0. CLEAN WARM CHAMPAGNE MARBLE CORRIDOR FLOOR (ZERO green bleed, ZERO seams!)
  //    Strictly below real-time planar Reflector at y = 6.022 so live upside-down URBAN REVIVO reflections shine!
  // ==========================================================================
  {
    // Subtle feathered warm champagne marble sheen (enhances live Reflector contrast & golden-beige tone!)
    const warmSheenTex = createFeatheredWarmMarbleSheenTexture(THREE);
    const warmSheenMat = new THREE.MeshStandardMaterial({
      map: warmSheenTex,
      roughness: 0.04,
      metalness: 0.14,
      envMapIntensity: 1.45,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    });
    const floorSheen = new THREE.Mesh(new THREE.PlaneGeometry(39.0, 7.8), warmSheenMat);
    floorSheen.rotation.set(-Math.PI * 0.5, 0, 0);
    floorSheen.position.set(-105.5, fy + 0.016, 17.70);
    group.add(floorSheen);
  }

  // ==========================================================================
  // 1. REAL PERIMETER G139C SEPHORA FLAGSHIP (x in [-106.12, -88.60], z >= 21.60)
  //    Bold B&W horizontal pilasters, 3D glowing SEPHORA channel letters, UNOBSTRUCTED
  //    Dr.Jart+ backlit shelves, golden-amber marble frieze & glossy B&W curved floor!
  // ==========================================================================
  {
    const stripeCount = 12;
    const bandH = (eaveY - fy) / stripeCount;
    const pilDepth = 0.76;
    const pilCz = zPilaster + pilDepth * 0.5;

    const pilSpecs = [
      { cx: lotXMax - eastPilW * 0.5, w: eastPilW },
      { cx: lotXMin + westPilW * 0.5, w: westPilW }
    ];
    for (const ps of pilSpecs) {
      for (let i = 0; i < stripeCount; i++) {
        const mat = i % 2 === 0 ? sephoraBlackMat : sephoraWhiteMat;
        const by = fy + (i + 0.5) * bandH;
        addBox(ps.w, bandH - 0.005, pilDepth, mat, ps.cx, by, pilCz);
      }
      addBox(ps.w, 0.075, 0.03, chromeMat, ps.cx, fy + 0.038, zPilaster - 0.005);
    }
    addBox(0.12, eaveY - fy, pilDepth + 0.04, sephoraBlackMat, xEastInner + 0.04, (fy + eaveY) * 0.5, pilCz);
    addBox(0.12, eaveY - fy, pilDepth + 0.04, sephoraBlackMat, xWestInner - 0.04, (fy + eaveY) * 0.5, pilCz);

    // Authentic Malaysian Life-Safety Props on Near-Left East Pilaster (x in [-91.6, -90.7], clear of zone-oldwing pier!)
    const bellPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 16), darkMetalMat);
    bellPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bellPlate.position.set(-91.45, fy + 2.34, zPilaster - 0.012);
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      fireRedMat
    );
    bellDome.rotation.set(-Math.PI * 0.5, 0, 0);
    bellDome.position.set(-91.45, fy + 2.34, zPilaster - 0.024);
    const bellNut = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.02, 10), chromeMat);
    bellNut.rotation.set(Math.PI * 0.5, 0, 0);
    bellNut.position.set(-91.45, fy + 2.34, zPilaster - 0.122);
    group.add(bellPlate, bellDome, bellNut);

    const fhrPlaqueTex = createFireHoseReelPlaqueTexture(THREE);
    const fhrPlaqueMat = new THREE.MeshStandardMaterial({ map: fhrPlaqueTex, roughness: 0.25, metalness: 0.05 });
    const fhrPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.32, 0.020),
      [sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, fhrPlaqueMat]
    );
    fhrPlaque.position.set(-90.92, fy + 1.66, zPilaster - 0.010);
    group.add(fhrPlaque);

    addBox(0.10, 0.12, 0.04, fireRedMat, -91.44, fy + 1.52, zPilaster - 0.020);
    addBox(0.05, 0.05, 0.01, sephoraWhiteMat, -91.44, fy + 1.52, zPilaster - 0.042);

    // Brushed-metal official Lot G139C storefront plaque flush on East pilaster
    const sephLotTex = createLotBadgeTexture(THREE, 'G139C', 'SEPHORA');
    const sephLotMat = new THREE.MeshStandardMaterial({ map: sephLotTex, roughness: 0.28, metalness: 0.35 });
    const sephLotPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.018),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, sephLotMat]
    );
    sephLotPlaque.position.set(-90.92, fy + 2.24, zPilaster - 0.010);
    group.add(sephLotPlaque);

    // Monolithic Matte-Black Sephora Overhead Fascia (z in [21.60, 22.50])
    const fasciaDepth = 0.90;
    addBox(lotW, fasciaH, fasciaDepth, sephoraFasciaMat, lotCx, fasciaCy, zFascia + fasciaDepth * 0.5);
    addBox(lotW, 0.045, 0.14, sephoraBlackMat, lotCx, eaveY - 0.02, zFascia + 0.08);

    // Recessed warm-white LED soffit pin-lights along Sephora eave underside
    const eaveBezelGeo = new THREE.RingGeometry(0.048, 0.070, 12);
    const eaveLensGeo = new THREE.CircleGeometry(0.050, 12);
    for (let ex = xWestInner + 0.9; ex <= xEastInner - 0.8; ex += 1.8) {
      const eb = new THREE.Mesh(eaveBezelGeo, darkMetalMat);
      eb.rotation.set(Math.PI * 0.5, 0, 0);
      eb.position.set(ex, eaveY - 0.004, zFascia + 0.34);
      const el = new THREE.Mesh(eaveLensGeo, downlightGlowMat);
      el.rotation.set(Math.PI * 0.5, 0, 0);
      el.position.set(ex, eaveY - 0.006, zFascia + 0.34);
      group.add(eb, el);
    }

    // TRUE 3D EXTRUDED PROJECTING GLOWING WHITE "SEPHORA" CHANNEL LETTERS + ICONIC S-FLAME EMBLEM
    const letterHeight = 0.66;
    const letterDepth = 0.12;
    const tracking = 0.15;
    const word = 'SEPHORA';
    const letterDefs = word.split('').map((ch) => buildLetterShape(THREE, ch));
    const totalWordW =
      letterDefs.reduce((acc, d) => acc + d.width * letterHeight, 0) +
      tracking * (letterDefs.length - 1);

    const lettersGroup = new THREE.Group();
    lettersGroup.position.set(-96.2, eaveY + (fasciaH - letterHeight) * 0.48, zFascia - 0.005);
    lettersGroup.rotation.set(0, Math.PI, 0);

    // Iconic Sephora 3D extruded S-flame emblem cleanly left of the 'S'
    const flameDef = buildSephoraFlameShape(THREE);
    const flameGeo = new THREE.ExtrudeGeometry(flameDef.shape, {
      depth: letterDepth,
      bevelEnabled: true,
      bevelThickness: 0.011,
      bevelSize: 0.008,
      bevelSegments: 2,
      curveSegments: 8
    });
    const flameH = letterHeight * 1.12;
    flameGeo.scale(flameH, flameH, 1);
    const flameMesh = new THREE.Mesh(flameGeo, [glowWhiteChannelMat, sephoraBlackMat]);
    flameMesh.position.set(-totalWordW * 0.5 - flameDef.width * flameH - 0.24, -letterHeight * 0.06, 0);
    lettersGroup.add(flameMesh);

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

    // UNOBSTRUCTED DEEP RECESSED 3D BACKLIT SEPHORA INTERIOR (ZERO mirror gondolas occluding Dr.Jart+!)
    const intXMin = xWestInner + 0.02; // -103.50
    const intXMax = xEastInner - 0.02; // -91.72
    const intW = intXMax - intXMin; // 11.78m
    const intCx = (intXMin + intXMax) * 0.5;
    const intDepth = zBack - zPilaster; // 2.16m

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

    const threshRamp = new THREE.Mesh(new THREE.BoxGeometry(intW, 0.072, 0.12), sephoraBlackMat);
    threshRamp.position.set(intCx, fy + 0.052, zPilaster + 0.04);
    threshRamp.rotation.set(0.32, 0, 0);
    group.add(threshRamp);

    const intCeilY = fy + 3.95;
    addBox(intW, 0.06, intDepth + 0.16, sephoraCeilWhiteMat, intCx, intCeilY, (zPilaster + zBack) * 0.5);
    for (const slotZ of [zPilaster + 0.62, zPilaster + 1.38]) {
      addBox(intW - 0.6, 0.024, 0.10, sephoraBlackMat, intCx, intCeilY - 0.042, slotZ);
      addBox(intW - 0.8, 0.014, 0.038, downlightGlowMat, intCx, intCeilY - 0.040, slotZ);
    }

    addBox(intW + 0.4, intCeilY - fy, 0.14, sephoraBlackMat, intCx, (fy + intCeilY) * 0.5, zBack + 0.07);
    addBox(0.12, intCeilY - fy, intDepth + 0.14, sephoraBlackMat, intXMin - 0.04, (fy + intCeilY) * 0.5, (zPilaster + zBack) * 0.5);
    addBox(0.12, intCeilY - fy, intDepth + 0.14, sephoraBlackMat, intXMax + 0.04, (fy + intCeilY) * 0.5, (zPilaster + zBack) * 0.5);

    // Subtle Flush Sephora Vestibule Return Graphics (strictly recessed z >= 21.85)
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
    const westCamp = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 2.55), campRoseMat);
    westCamp.rotation.set(0, Math.PI * 0.5, 0);
    westCamp.position.set(intXMin + 0.03, fy + 1.88, returnMidZ);
    group.add(westCamp);
    addBox(0.03, 2.62, 1.58, darkMetalMat, intXMin + 0.01, fy + 1.88, returnMidZ);

    const eastCamp = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 2.55), campNoirMat);
    eastCamp.rotation.set(0, -Math.PI * 0.5, 0);
    eastCamp.position.set(intXMax - 0.03, fy + 1.88, returnMidZ);
    group.add(eastCamp);
    addBox(0.03, 2.62, 1.58, darkMetalMat, intXMax - 0.01, fy + 1.88, returnMidZ);

    // Warm Golden-Amber Backlit Marble Upper Frieze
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

    // Deep Backlit 3D "Dr.Jart+" + Pastel Skincare Shelving Fixture (100% open & unobstructed!)
    const shelfXMin = intXMin + 0.42;
    const shelfXMax = intXMax - 0.42;
    const shelfW = shelfXMax - shelfXMin;
    const shelfCx = (shelfXMin + shelfXMax) * 0.5;
    const shelfDepth = 0.46;
    const shelfFrontZ = zBack - shelfDepth;

    addBox(shelfW, 0.62, shelfDepth + 0.06, sephoraBlackMat, shelfCx, fy + 0.398, zBack - shelfDepth * 0.5);
    addBox(shelfW, 0.025, 0.03, chromeMat, shelfCx, fy + 0.708, shelfFrontZ - 0.03);

    // Sleek countertop acrylic tester risers & mini mirror stands strictly on base cabinet ledge
    const mirrorStandGeo = new THREE.BoxGeometry(0.14, 0.16, 0.018);
    const mirrorBaseGeo = new THREE.BoxGeometry(0.16, 0.016, 0.09);
    for (let mIdx = 0; mIdx < 6; mIdx++) {
      const mx = shelfXMin + 0.95 + mIdx * ((shelfW - 1.90) / 5);
      const mz = shelfFrontZ + 0.12;
      const mBase = new THREE.Mesh(mirrorBaseGeo, sephoraBlackMat);
      mBase.position.set(mx, fy + 0.716, mz);
      const mPane = new THREE.Mesh(mirrorStandGeo, chromeMat);
      mPane.position.set(mx, fy + 0.798, mz + 0.02);
      mPane.rotation.set(-0.14, 0, 0);
      group.add(mBase, mPane);
    }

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
      emissiveIntensity: 0.54,
      roughness: 0.28
    });
    const drWall = new THREE.Mesh(new THREE.PlaneGeometry(shelfW, 1.56), drWallMat);
    drWall.rotation.set(0, Math.PI, 0);
    drWall.position.set(shelfCx, fy + 1.50, zBack - 0.03);
    group.add(drWall);

    for (const vx of [shelfXMin + 0.04, shelfCx, shelfXMax - 0.04]) {
      addBox(0.08, 1.98, shelfDepth + 0.02, sephoraBlackMat, vx, fy + 1.70, zBack - shelfDepth * 0.5);
    }

    const prodBottleGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.15, 6);
    const prodJarGeo = new THREE.CylinderGeometry(0.046, 0.044, 0.078, 6);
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
  }

  // ==========================================================================
  // 2. COMPACT 4-SIDED OLD WING GF ARCHITECTURAL RETAIL ISLAND
  //    Strictly inside x in [-100.0, -90.0], z in [12.2, 13.8] (1:1 synced to collisionSystem.js!)
  //    Wide 7.6m Sephora aisle South, open Centre Court North, open cross-aisles East & West!
  //    ALL 4 FACES finished to AAA Old Wing architectural standards — ZERO blank backfaces!
  // ==========================================================================
  {
    const islH = realCeilY - fy; // 5.395m full floor-to-ceiling architectural mass
    const islCy = fy + islH * 0.5;
    const xBurgSplit = -91.65; // burgundy + 3D gold chains [-91.65, -90.00], bridal portrait [-100.00, -91.65]

    // Structural inner core volume cleanly connecting floor to real Old Wing ceiling slab
    addBox(islW - 0.06, islH, islD - 0.10, champagneMarbleMat, islCx, islCy, islCz);
    // Continuous mitered architectural base plinth & top crown cornice around ALL 4 sides
    addBox(islW + 0.02, 0.10, islD + 0.02, darkBronzeMat, islCx, fy + 0.05, islCz);
    addBox(islW + 0.04, 0.09, islD + 0.04, softBezelMat, islCx, realCeilY - 0.045, islCz);

    // --- 2A. SOUTH FACE (z = 13.80, facing Sephora & POV-14!) ---
    // Foreground Burgundy Panel + 3D Draped Metallic Gold Chains
    const burgW = islXMax - xBurgSplit; // 1.65m
    const burgCx = (islXMax + xBurgSplit) * 0.5;
    const burgTex = createBurgundyHoardingTexture(THREE);
    const burgMat = new THREE.MeshStandardMaterial({
      map: burgTex,
      roughness: 0.36,
      metalness: 0.04,
      envMapIntensity: 0.45
    });
    const burgFace = new THREE.Mesh(new THREE.PlaneGeometry(burgW, islH - 0.18), burgMat);
    burgFace.position.set(burgCx, islCy, islZSouth);
    group.add(burgFace);

    const chainCurves = [
      [
        new THREE.Vector3(-91.50, realCeilY - 0.10, islZSouth + 0.025),
        new THREE.Vector3(-91.45, fy + 3.85, islZSouth + 0.036),
        new THREE.Vector3(-91.34, fy + 2.85, islZSouth + 0.042),
        new THREE.Vector3(-91.16, fy + 2.08, islZSouth + 0.045),
        new THREE.Vector3(-90.82, fy + 1.72, islZSouth + 0.046),
        new THREE.Vector3(-90.48, fy + 2.06, islZSouth + 0.044),
        new THREE.Vector3(-90.28, fy + 2.95, islZSouth + 0.036),
        new THREE.Vector3(-90.18, fy + 4.05, islZSouth + 0.030),
        new THREE.Vector3(-90.12, realCeilY - 0.10, islZSouth + 0.025)
      ],
      [
        new THREE.Vector3(-91.26, realCeilY - 0.10, islZSouth + 0.025),
        new THREE.Vector3(-91.20, fy + 4.18, islZSouth + 0.034),
        new THREE.Vector3(-91.08, fy + 3.35, islZSouth + 0.039),
        new THREE.Vector3(-90.92, fy + 2.82, islZSouth + 0.042),
        new THREE.Vector3(-90.76, fy + 2.68, islZSouth + 0.043),
        new THREE.Vector3(-90.58, fy + 2.86, islZSouth + 0.041),
        new THREE.Vector3(-90.40, fy + 3.45, islZSouth + 0.037),
        new THREE.Vector3(-90.30, fy + 4.25, islZSouth + 0.031),
        new THREE.Vector3(-90.26, realCeilY - 0.10, islZSouth + 0.025)
      ]
    ];
    const beadGeo = new THREE.SphereGeometry(0.026, 8, 6);
    for (const pts of chainCurves) {
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 52, 0.016, 8, false), goldChainMat);
      group.add(tube);
      for (let b = 1; b <= 7; b++) {
        const bp = curve.getPoint(b / 8);
        const bead = new THREE.Mesh(beadGeo, goldChainMat);
        bead.position.set(bp.x, bp.y, bp.z);
        group.add(bead);
      }
    }

    // Main Soft-Focus Photographic Bridal Couple Editorial Hoarding (x in [-100.00, -91.65])
    const hoardW = xBurgSplit - islXMin; // 8.35m
    const hoardCx = (xBurgSplit + islXMin) * 0.5;
    const bridalTex = createBridalHoardingTexture(THREE);
    const bridalMat = new THREE.MeshStandardMaterial({
      map: bridalTex,
      roughness: 0.30,
      metalness: 0.04,
      envMapIntensity: 0.52
    });
    const bridalFace = new THREE.Mesh(new THREE.PlaneGeometry(hoardW, islH - 0.18), bridalMat);
    bridalFace.position.set(hoardCx, islCy, islZSouth);
    group.add(bridalFace);

    // Matte vertical corner trims & subtle divider (zero specular glare!)
    addBox(0.018, islH - 0.16, 0.014, softBezelMat, xBurgSplit, islCy, islZSouth + 0.006);
    addBox(0.06, islH, 0.06, darkBronzeMat, islXMin + 0.02, islCy, islZSouth - 0.02);
    addBox(0.06, islH, 0.06, darkBronzeMat, islXMax - 0.02, islCy, islZSouth - 0.02);

    // Compact Cantilevered Matte-Black "LOVE & CO." Blade Sign (overhead y=9.95m, zero walkway obstruction!)
    const bladeX = islXMin + 0.16; // -99.84
    const bladeY = fy + 3.95; // 9.95m
    const bladeDepth = 0.76;
    const bladeH = 0.36;
    const loveTex = createLoveAndCoBladeTexture(THREE);
    const loveFaceMat = new THREE.MeshStandardMaterial({
      map: loveTex,
      emissive: '#ffffff',
      emissiveMap: loveTex,
      emissiveIntensity: 0.86,
      roughness: 0.26,
      metalness: 0.12
    });
    const loveBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, bladeH, bladeDepth),
      [loveFaceMat, loveFaceMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
    );
    loveBlade.position.set(bladeX, bladeY, islZSouth + bladeDepth * 0.5 + 0.04);
    group.add(loveBlade);
    for (const dy of [-0.11, 0.11]) {
      addBox(0.04, 0.03, 0.08, chromeMat, bladeX, bladeY + dy, islZSouth + 0.03);
    }

    // Lush Potted Ficus Elastica Floor Plant tucked tightly against SE foreground corner (x=-91.42, z=13.98)
    const plantX = -91.42;
    const plantZ = islZSouth + 0.18; // hugs island face tightly (base y <= 6.54, leaves <= 14.48 -> 0 corridor intrusion!)
    const aoDiscTex = createSoftAoDiscTexture(THREE);
    const aoDiscMat = new THREE.MeshBasicMaterial({ map: aoDiscTex, transparent: true, depthWrite: false });
    const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98), aoDiscMat);
    aoDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    aoDisc.position.set(plantX, fy + 0.027, plantZ);
    aoDisc.renderOrder = 4;
    group.add(aoDisc);

    addBox(0.42, 0.48, 0.42, sephoraBlackMat, plantX, fy + 0.268, plantZ);
    addBox(0.44, 0.028, 0.44, goldChainMat, plantX, fy + 0.045, plantZ);
    addBox(0.46, 0.038, 0.46, darkMetalMat, plantX, fy + 0.525, plantZ);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.92 });
    addBox(0.36, 0.035, 0.36, soilMat, plantX, fy + 0.515, plantZ);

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
    const leafGeo = new THREE.PlaneGeometry(0.25, 0.35, 3, 5);
    const lPos = leafGeo.attributes.position;
    for (let vi = 0; vi < lPos.count; vi++) {
      const lx = lPos.getX(vi);
      const ly = lPos.getY(vi);
      const t = Math.max(0, Math.min(1, (ly + 0.175) / 0.35));
      const archZ = Math.sin(t * Math.PI * 0.85) * 0.056 - Math.pow(t, 2.4) * 0.044 - (lx * lx) * 0.68;
      lPos.setZ(vi, archZ);
    }
    leafGeo.computeVertexNormals();
    leafGeo.translate(0, 0.16, 0);

    const stemGeo = new THREE.CylinderGeometry(0.013, 0.020, 1.0, 6);
    const stemConfigs = [
      { dx: 0.0, dz: 0.0, h: 0.64, rx: 0.06, rz: -0.05 },
      { dx: -0.08, dz: 0.08, h: 0.54, rx: 0.20, rz: 0.15 },
      { dx: 0.09, dz: 0.06, h: 0.58, rx: 0.15, rz: -0.18 },
      { dx: -0.04, dz: -0.07, h: 0.48, rx: -0.12, rz: 0.09 }
    ];
    for (const st of stemConfigs) {
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.scale.set(1, st.h, 1);
      stem.position.set(plantX + st.dx, fy + 0.51 + st.h * 0.5, plantZ + st.dz);
      stem.rotation.set(st.rx, 0, st.rz);
      group.add(stem);
    }
    for (let li = 0; li < 22; li++) {
      const tier = li / 22;
      const angle = li * 2.39996 + 0.42;
      const rad = 0.04 + (1 - tier * 0.55) * 0.14;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const sc = 0.80 + (1 - Math.abs(tier - 0.52)) * 0.34;
      leaf.scale.set(sc, sc, sc);
      leaf.position.set(plantX + Math.cos(angle) * rad, fy + 0.58 + tier * 0.54, plantZ + Math.sin(angle) * rad);
      leaf.rotation.set(0.46 + (1 - tier) * 0.66, angle, 0.12 * Math.sin(li * 1.9));
      group.add(leaf);
    }

    // --- 2B. NORTH FACE (z = 12.20, facing Centre Court — finished Old Wing champagne-marble luxury vitrines!) ---
    const northHeaderTex = createIslandNorthHeaderTexture(THREE);
    const northHeaderMat = new THREE.MeshStandardMaterial({
      map: northHeaderTex,
      emissive: '#fff8e6',
      emissiveMap: northHeaderTex,
      emissiveIntensity: 0.32,
      roughness: 0.30
    });
    const northHeader = new THREE.Mesh(new THREE.PlaneGeometry(islW - 0.40, 1.05), northHeaderMat);
    northHeader.rotation.set(0, Math.PI, 0);
    northHeader.position.set(islCx, fy + 4.42, islZNorth - 0.015);
    group.add(northHeader);

    // Three champagne-marble pilasters framing twin warm-lit glazed jewellery vitrines facing Centre Court
    for (const px of [islXMin + 0.40, islCx, islXMax - 0.40]) {
      addBox(0.76, islH - 0.18, 0.18, champagneMarbleMat, px, islCy, islZNorth + 0.05);
      addBox(0.04, islH - 0.18, 0.20, darkBronzeMat, px - 0.38, islCy, islZNorth + 0.05);
      addBox(0.04, islH - 0.18, 0.20, darkBronzeMat, px + 0.38, islCy, islZNorth + 0.05);
    }
    const bustGeo = new THREE.ConeGeometry(0.075, 0.24, 8);
    const riserGeo = new THREE.BoxGeometry(0.32, 0.08, 0.20);
    const ringGemGeo = new THREE.OctahedronGeometry(0.026, 0);
    for (const bayCx of [islCx - 2.30, islCx + 2.30]) {
      const bayW = 3.64;
      // Recessed warm-lit jewellery niche
      addBox(bayW, 2.70, 0.08, warmVitrineBackMat, bayCx, fy + 2.40, islZNorth + 0.38);
      addBox(bayW - 0.16, 0.05, 0.08, warmVitrineLedMat, bayCx, fy + 3.68, islZNorth + 0.20);
      addBox(bayW, 1.02, 0.40, champagneMarbleMat, bayCx, fy + 0.56, islZNorth + 0.20);
      addBox(bayW, 0.045, 0.42, goldChainMat, bayCx, fy + 1.08, islZNorth + 0.20);
      // Brushed-gold vitrine frame mullions (flush inside niche perimeter)
      addBox(bayW - 0.04, 0.036, 0.035, goldChainMat, bayCx, fy + 3.74, islZNorth + 0.025);
      addBox(bayW - 0.04, 0.036, 0.035, goldChainMat, bayCx, fy + 1.11, islZNorth + 0.025);
      for (let b = -1; b <= 1; b++) {
        const bx = bayCx + b * 0.95;
        const riser = new THREE.Mesh(riserGeo, champagneMarbleMat);
        riser.position.set(bx, fy + 1.14, islZNorth + 0.22);
        const bust = new THREE.Mesh(bustGeo, sephoraBlackMat);
        bust.position.set(bx, fy + 1.30, islZNorth + 0.22);
        const gem = new THREE.Mesh(ringGemGeo, glowWhiteChannelMat);
        gem.position.set(bx, fy + 1.30, islZNorth + 0.14);
        group.add(riser, bust, gem);
      }
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.08, 2.66), clearGlassMat);
      glass.rotation.set(0, Math.PI, 0);
      glass.position.set(bayCx, fy + 2.42, islZNorth + 0.01);
      group.add(glass);
    }

    // --- 2C. WEST END FACE (x = -100.00, directly facing ROAM-07!) — Backlit Old Wing Level G Directory ---
    const westDirTex = createIslandDirectoryEndcapTexture(
      THREE,
      'OLD WING  •  LEVEL G',
      'SOUTH CONCOURSE DIRECTORY',
      [
        ['G138', 'LOVE & CO.'],
        ['G139A', 'PARIS BAGUETTE'],
        ['G139B', 'STARBUCKS RESERVE'],
        ['G139C', 'SEPHORA'],
        ['G142', 'M·A·C  •  GUARDIAN (G143A)'],
        ['G146', 'URBAN REVIVO']
      ]
    );
    const westDirMat = new THREE.MeshStandardMaterial({
      map: westDirTex,
      emissive: '#ffffff',
      emissiveMap: westDirTex,
      emissiveIntensity: 0.28,
      roughness: 0.28
    });
    addBox(0.08, islH - 0.18, islD, champagneMarbleMat, islXMin + 0.02, islCy, islCz);
    addBox(0.06, 2.46, 1.18, darkBronzeMat, islXMin - 0.01, fy + 2.18, islCz);
    addBox(0.03, 0.035, 1.18, goldChainMat, islXMin - 0.025, fy + 3.42, islCz);
    const westDirPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 2.36), westDirMat);
    westDirPanel.rotation.set(0, -Math.PI * 0.5, 0);
    westDirPanel.position.set(islXMin - 0.045, fy + 2.18, islCz);
    group.add(westDirPanel);

    // --- 2D. EAST END FACE (x = -90.00, facing Starbucks Reserve / East Old Wing) — Luxury Bridal Directory ---
    const eastDirTex = createIslandDirectoryEndcapTexture(
      THREE,
      'LOVE & CO.  •  G138',
      'BRIDAL GALLERY  •  OLD WING G',
      [
        ['G139C', 'SEPHORA  (LEFT)'],
        ['G146', 'URBAN REVIVO  (AHEAD)'],
        ['G135', 'MUJI  •  CHARLES & KEITH (G130)'],
        ['G136', 'RED ARMY  •  JO MALONE (G136A)'],
        ['G125', 'AEON  •  SUPERMARKET & WELLNESS'],
        ['LIFT', 'CENTRE COURT  (RIGHT)']
      ]
    );
    const eastDirMat = new THREE.MeshStandardMaterial({
      map: eastDirTex,
      emissive: '#ffffff',
      emissiveMap: eastDirTex,
      emissiveIntensity: 0.28,
      roughness: 0.28
    });
    addBox(0.08, islH - 0.18, islD, champagneMarbleMat, islXMax - 0.02, islCy, islCz);
    addBox(0.06, 2.46, 1.18, darkBronzeMat, islXMax + 0.01, fy + 2.18, islCz);
    addBox(0.03, 0.035, 1.18, goldChainMat, islXMax + 0.025, fy + 3.42, islCz);
    const eastDirPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 2.36), eastDirMat);
    eastDirPanel.rotation.set(0, Math.PI * 0.5, 0);
    eastDirPanel.position.set(islXMax + 0.045, fy + 2.18, islCz);
    group.add(eastDirPanel);
  }

  // ==========================================================================
  // 3. REAL WEST PERIMETER T-JUNCTION TENANT (G146) DRESSED AS "URBAN REVIVO"
  //    Strictly inside Old Wing East face of G146 (x in [-125.60, -124.87], z in [9.60, 22.00])!
  //    40cm cleanly East of G601 BHC CHICKEN rear wall (-126.0) -> ZERO G601/G146 straddle!
  // ==========================================================================
  {
    const urFrontX = -125.18;
    const urBackX = -125.56;
    const urZMin = 9.60;
    const urZMax = 22.00;
    const urW = urZMax - urZMin; // 12.40m exact G146 width
    const urCz = (urZMin + urZMax) * 0.5; // 15.80
    const urEaveY = fy + 3.20;
    const urFasciaH = fasciaTopY - urEaveY;

    // 3A. Monolithic Pitch-Black Overhead Fascia w/ Luminous White "URBAN REVIVO" Letters (live marble reflection!)
    const urFasciaTex = createUrbanRevivoFasciaTexture(THREE);
    const urFasciaMat = new THREE.MeshStandardMaterial({
      map: urFasciaTex,
      emissive: '#ffffff',
      emissiveMap: urFasciaTex,
      emissiveIntensity: 1.95,
      roughness: 0.20,
      metalness: 0.14
    });
    const urFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, urFasciaH, urW),
      [urFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat]
    );
    // Overhead fascia strictly in x = [-125.55, -124.87] (cleanly East of G601 rear wall -126.0!)
    urFascia.position.set(-125.21, urEaveY + urFasciaH * 0.5, urCz);
    urFascia.userData.noMerge = true;
    group.add(urFascia);

    // Flanking matte-black obsidian piers strictly inside x = [-125.60, -125.18]
    addBox(0.42, urEaveY - fy, 1.38, sephoraBlackMat, urFrontX - 0.21, (fy + urEaveY) * 0.5, urZMax - 0.69);
    addBox(0.42, urEaveY - fy, 1.38, sephoraBlackMat, urFrontX - 0.21, (fy + urEaveY) * 0.5, urZMin + 0.69);

    // Recessed showcase ceiling & floor plinth (strictly inside x = [-125.60, -125.18]!)
    const urCeilMesh = addBox(0.42, 0.08, urW - 2.6, sephoraCeilWhiteMat, urFrontX - 0.21, urEaveY - 0.04, urCz);
    urCeilMesh.userData.noMerge = true;
    addBox(0.42, 0.16, urW - 2.6, champagneMarbleMat, urFrontX - 0.21, fy + 0.08, urCz);
    addBox(0.42, 0.03, urW - 2.8, trofferGlowMat, urFrontX - 0.21, fy + 0.02, urCz);

    // 3B. Left Sunlit Boutique Bay (z in [18.1, 20.65]): Warm Cream Showcase + Glowing Lightbox + Brass Garment Rail
    const urWarmPortalMat = new THREE.MeshStandardMaterial({
      color: '#ebd9b8',
      emissive: '#f2d39b',
      emissiveIntensity: 0.42,
      roughness: 0.40
    });
    const urLeftBack = new THREE.Mesh(new THREE.PlaneGeometry(2.55, urEaveY - fy), urWarmPortalMat);
    urLeftBack.rotation.set(0, Math.PI * 0.5, 0);
    urLeftBack.position.set(urBackX, (fy + urEaveY) * 0.5, 19.38);
    group.add(urLeftBack);

    const urRunwayTex = createUrbanRevivoLookbookTexture(THREE, 'runway');
    const urLeftGlowMat = new THREE.MeshStandardMaterial({
      map: urRunwayTex,
      emissive: '#fff6e4',
      emissiveMap: urRunwayTex,
      emissiveIntensity: 0.48,
      roughness: 0.26
    });
    const urLeftGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.30), urLeftGlowMat);
    urLeftGlow.rotation.set(0, Math.PI * 0.5, 0);
    urLeftGlow.position.set(urBackX + 0.03, fy + 1.66, 19.42);
    group.add(urLeftGlow);
    // Sleek brushed-gold garment rail & tailored silhouettes inside left boutique recess
    addBox(0.024, 0.024, 1.80, goldChainMat, urFrontX - 0.24, fy + 1.56, 19.38);
    addBox(0.024, 1.40, 0.024, goldChainMat, urFrontX - 0.24, fy + 0.86, 18.50);
    addBox(0.024, 1.40, 0.024, goldChainMat, urFrontX - 0.24, fy + 0.86, 20.26);
    const garmentColors = [sephoraBlackMat, sephoraWhiteMat, champagneMarbleMat, darkBronzeMat];
    for (let gi = 0; gi < 4; gi++) {
      addBox(0.06, 0.82, 0.24, garmentColors[gi], urFrontX - 0.24, fy + 1.12, 18.78 + gi * 0.38);
    }

    // 3C. Center-Right Hero Showcase (z in [13.9, 18.1]): Luminous Botanical-Green Fluted Backdrop + 3 Runway Mannequins!
    const urGreenTex = createUrbanRevivoGreenWallTexture(THREE);
    const urGreenMat = new THREE.MeshStandardMaterial({
      map: urGreenTex,
      emissive: '#84dc24',
      emissiveMap: urGreenTex,
      emissiveIntensity: 0.92,
      roughness: 0.26,
      metalness: 0.04
    });
    const urGreenWall = new THREE.Mesh(new THREE.PlaneGeometry(4.20, urEaveY - fy), urGreenMat);
    urGreenWall.rotation.set(0, Math.PI * 0.5, 0);
    urGreenWall.position.set(urBackX, (fy + urEaveY) * 0.5, 16.00);
    group.add(urGreenWall);

    // Crisp black showcase mullion dividers
    addBox(0.38, urEaveY - fy, 0.14, sephoraBlackMat, urFrontX - 0.18, (fy + urEaveY) * 0.5, 18.12);
    addBox(0.38, urEaveY - fy, 0.14, sephoraBlackMat, urFrontX - 0.18, (fy + urEaveY) * 0.5, 13.88);

    // 3 Sculpted Dressed Runway Mannequins standing cleanly inside the green showcase recess
    const coatCharcoalMat = new THREE.MeshStandardMaterial({ color: '#1b1e26', roughness: 0.55 });
    const coatIvoryMat = new THREE.MeshStandardMaterial({ color: '#f2ece2', roughness: 0.45 });
    const coatOliveMat = new THREE.MeshStandardMaterial({ color: '#3b4a2b', roughness: 0.55 });
    const mannequinSkinMat = new THREE.MeshStandardMaterial({ color: '#e6dfd5', roughness: 0.35 });
    const mBaseGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.045, 10);
    const mLegGeo = new THREE.CylinderGeometry(0.042, 0.034, 0.76, 8);
    const mTorsoGeo = new THREE.CylinderGeometry(0.16, 0.11, 0.54, 10);
    const mSkirtGeo = new THREE.CylinderGeometry(0.12, 0.22, 0.62, 10);
    const mHeadGeo = new THREE.SphereGeometry(0.088, 10, 8);
    const manSpecs = [
      { z: 17.15, h: 1.00, mat: coatCharcoalMat, skirt: false },
      { z: 16.00, h: 1.06, mat: coatIvoryMat, skirt: true },
      { z: 14.88, h: 0.96, mat: coatOliveMat, skirt: false }
    ];
    for (const mc of manSpecs) {
      const mx = urFrontX - 0.18;
      const baseY = fy + 0.16;
      const base = new THREE.Mesh(mBaseGeo, darkMetalMat);
      base.position.set(mx, baseY + 0.022, mc.z);
      group.add(base);
      for (const lz of [-0.065, 0.065]) {
        const leg = new THREE.Mesh(mLegGeo, mc.skirt ? mannequinSkinMat : coatCharcoalMat);
        leg.position.set(mx, baseY + 0.40 * mc.h, mc.z + lz);
        group.add(leg);
      }
      if (mc.skirt) {
        const sk = new THREE.Mesh(mSkirtGeo, mc.mat);
        sk.position.set(mx, baseY + 0.70 * mc.h, mc.z);
        group.add(sk);
      }
      const torso = new THREE.Mesh(mTorsoGeo, mc.mat);
      torso.scale.set(0.72, mc.h, 1.02);
      torso.position.set(mx, baseY + 1.04 * mc.h, mc.z);
      const head = new THREE.Mesh(mHeadGeo, mannequinSkinMat);
      head.position.set(mx, baseY + 1.44 * mc.h, mc.z);
      group.add(torso, head);
    }

    // Flush showcase glazing across center botanical-green window
    const urCenterGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.10, urEaveY - fy - 0.24), clearGlassMat);
    urCenterGlass.rotation.set(0, Math.PI * 0.5, 0);
    urCenterGlass.position.set(urFrontX - 0.01, (fy + urEaveY) * 0.5 + 0.04, 16.00);
    group.add(urCenterGlass);

    // 3D. North Corner Luxury Showcase Bay (z in [10.98, 13.88]) facing Centre Court / 1UE link
    const urNorthBack = new THREE.Mesh(new THREE.PlaneGeometry(2.90, urEaveY - fy), warmVitrineBackMat);
    urNorthBack.rotation.set(0, Math.PI * 0.5, 0);
    urNorthBack.position.set(urBackX, (fy + urEaveY) * 0.5, 12.43);
    group.add(urNorthBack);

    const urAtelierTex = createUrbanRevivoLookbookTexture(THREE, 'atelier');
    const urAtelierMat = new THREE.MeshStandardMaterial({
      map: urAtelierTex,
      emissive: '#eef6ec',
      emissiveMap: urAtelierTex,
      emissiveIntensity: 0.42,
      roughness: 0.26
    });
    const urNorthPoster = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.30), urAtelierMat);
    urNorthPoster.rotation.set(0, Math.PI * 0.5, 0);
    urNorthPoster.position.set(urBackX + 0.03, fy + 1.66, 12.43);
    group.add(urNorthPoster);
    // Minimalist stepped display plinth + structured tote prop inside north recess
    addBox(0.28, 0.52, 0.72, champagneMarbleMat, urFrontX - 0.22, fy + 0.42, 11.70);
    addBox(0.22, 0.03, 0.66, goldChainMat, urFrontX - 0.22, fy + 0.695, 11.70);
    addBox(0.14, 0.24, 0.28, darkBronzeMat, urFrontX - 0.22, fy + 0.83, 11.70);

    const urCorniceLed = addBox(0.16, 0.05, 8.6, trofferGlowMat, urFrontX - 0.14, urEaveY - 0.06, 16.4);
    urCorniceLed.userData.noMerge = true;
  }

  // ==========================================================================
  // 4. MATTE-WHITE PLASTER CORRIDOR SOFFIT (y = 11.34m -> ZERO T-STRIP / TAN SLAB BLEED!),
  //    EGG-CRATE GRILLE (11.31m >= 11.28m), ALIGNED TROFFERS & 360° LEVEL G SIGN
  // ==========================================================================
  {
    // 4A. Matte-White Gallery Plaster Soffit over Sephora Aisle (x in [-124.8, -87.0], z in [13.82, 20.12])
    //     Cleanly 5.5cm below 11.395m tan slab & 38cm above storeH=4.96m (0 clipped stores, 0 T-strip/spotlight bleed!)
    const cofXMin = -124.8;
    const cofXMax = -87.0;
    const cofW = cofXMax - cofXMin; // 37.8m
    const cofCx = (cofXMin + cofXMax) * 0.5;
    const cofZMin = 13.82;
    const cofZMax = 20.12;
    const cofD = cofZMax - cofZMin; // 6.30m
    const cofCz = (cofZMin + cofZMax) * 0.5; // 16.97

    const cofPlane = new THREE.Mesh(new THREE.PlaneGeometry(cofW, cofD), whitePlasterMat);
    cofPlane.rotation.set(Math.PI * 0.5, 0, 0);
    cofPlane.position.set(cofCx, cofferY, cofCz);
    group.add(cofPlane);

    // Neat 5.5cm vertical architectural reveal trim capping North/East/West edges cleanly up into realCeilY (11.395m)
    const revH = realCeilY - cofferY; // 0.055m
    const revCy = cofferY + revH * 0.5;
    addBox(cofW, revH, 0.04, whitePlasterMat, cofCx, revCy, cofZMin);
    const revWest = addBox(0.04, revH, cofD, whitePlasterMat, cofXMin, revCy, cofCz);
    revWest.userData.noMerge = true;
    addBox(0.04, revH, cofD, whitePlasterMat, cofXMax, revCy, cofCz);

    // 4B. Continuous Recessed White Aluminum Egg-Crate Ventilation Grille along Sephora (z in [20.10, 21.58], y = 11.31m >= 11.28m!)
    const grilleW = 1.48;
    const zGrilleFront = 20.10;
    const zGrilleMid = zGrilleFront + grilleW * 0.5;
    const grilleY = fy + 5.31;

    const eggTex = createEggCrateGrilleTexture(THREE);
    const eggMat = new THREE.MeshStandardMaterial({
      map: eggTex,
      emissive: '#b8d4ff',
      emissiveMap: eggTex,
      emissiveIntensity: 0.32,
      roughness: 0.36,
      metalness: 0.28
    });
    const eggPlane = new THREE.Mesh(new THREE.PlaneGeometry(lotW, grilleW), eggMat);
    eggPlane.rotation.set(Math.PI * 0.5, 0, 0);
    eggPlane.position.set(lotCx, grilleY, zGrilleMid);
    group.add(eggPlane);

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

    // 4C. 4 Cleanly Aligned Transverse Recessed Frosted Rectangular Ceiling Troffers + Twin Dark AC Slots + Pin-Spots
    const trofferXs = [-91.6, -97.4, -104.2, -112.0];
    const trofferZ = 17.05;
    const trofferW = 2.40;
    const trofferL = 0.72;
    const trofY = cofferY - 0.008;
    for (const tx of trofferXs) {
      addBox(trofferL + 0.12, 0.024, 0.06, sephoraWhiteMat, tx, trofY, trofferZ - trofferW * 0.5 - 0.03);
      addBox(trofferL + 0.12, 0.024, 0.06, sephoraWhiteMat, tx, trofY, trofferZ + trofferW * 0.5 + 0.03);
      addBox(0.06, 0.024, trofferW + 0.10, sephoraWhiteMat, tx - trofferL * 0.5 - 0.03, trofY, trofferZ);
      addBox(0.06, 0.024, trofferW + 0.10, sephoraWhiteMat, tx + trofferL * 0.5 + 0.03, trofY, trofferZ);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(trofferL, trofferW), trofferGlowMat);
      lens.rotation.set(Math.PI * 0.5, 0, 0);
      lens.position.set(tx, trofY - 0.004, trofferZ);
      group.add(lens);
    }

    for (const ax of [-94.5, -100.8, -108.1]) {
      addBox(0.042, 0.012, 1.65, darkMetalMat, ax - 0.13, cofferY - 0.005, trofferZ);
      addBox(0.042, 0.012, 1.65, darkMetalMat, ax + 0.13, cofferY - 0.005, trofferZ);
    }

    const bezelGeo = new THREE.RingGeometry(0.080, 0.115, 16);
    const lensGeo = new THREE.CircleGeometry(0.082, 16);
    for (let dx = -89.5; dx >= -121.0; dx -= 3.5) {
      for (const dz of [14.95, 19.15]) {
        const bz = new THREE.Mesh(bezelGeo, softBezelMat);
        bz.rotation.set(Math.PI * 0.5, 0, 0);
        bz.position.set(dx, cofferY - 0.006, dz);
        const ln = new THREE.Mesh(lensGeo, downlightGlowMat);
        ln.rotation.set(Math.PI * 0.5, 0, 0);
        ln.position.set(dx, cofferY - 0.008, dz);
        group.add(bz, ln);
      }
    }

    // 4D. Slim Centered 360° Double-Sided Dark-Maroon Old Wing "Level G" Hanging Sign
    //     Separate accurate Westbound (+X) and Eastbound (-X) arrow textures, clear above URBAN REVIVO!
    const signX = -99.8;
    const signY = fy + 4.24; // 10.24m (bottom 10.02m -> 4.02m walkway clearance!)
    const signZ = 17.30;
    const signW = 2.76;
    const signH = 0.44;
    const westFaceTex = createLevelGMaroonSignTexture(THREE, 'SEPHORA  •  RESTROOMS', 'CENTRE COURT  •  LIFT');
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

    const rodH = cofferY - (signY + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.013, 0.013, rodH, 8);
    for (const rzOff of [-signW * 0.36, signW * 0.36]) {
      const rod = new THREE.Mesh(rodGeo, chromeMat);
      rod.position.set(signX, signY + signH * 0.5 + rodH * 0.5, signZ + rzOff);
      group.add(rod);
    }
  }

  // ==========================================================================
  // 5. CALIBRATED LOCAL RETAIL ACCENT LIGHTING (non-shadow, zero glare orbs!)
  // ==========================================================================
  {
    const sephoraBounce = new THREE.PointLight('#fff2e2', 1.25, 10, 2);
    sephoraBounce.position.set(lotCx, fy + 2.85, 22.65);
    sephoraBounce.castShadow = false;
    group.add(sephoraBounce);

    const urbanRevivoGlow = new THREE.PointLight('#eefad6', 1.35, 11, 2);
    urbanRevivoGlow.position.set(-124.2, fy + 2.35, 16.0);
    urbanRevivoGlow.castShadow = false;
    group.add(urbanRevivoGlow);
  }

  return { group };
}
