// ============================================================================
// POV-27 HERO MODULE (ROUND-32 360° COHESIVE LOT-ALIGNED AAA RESTORATION)
//   GF LUXE G -> NORTH OVAL GALLERY:
//   1. Sweeping curved satin espresso-walnut floor runner + brushed-chrome trim
//      curving smoothly from LUXE G (x=68) along the North Oval gallery (x=145)
//   2. All 6 LUXE G + 4 North Oval real collided structural columns upgraded w/
//      brushed dark champagne-titanium cladding, 3 true recessed gold bands,
//      honed Calacatta veined marble plinths, grounded AO & floor reflections!
//   3. Zero-overlap GF ceiling fixtures (slots, soft-halo pin-spots, AC louvers
//      & 2 glowing green '← KELUAR' exit signs at y = 11.33m >= 11.28m)
//   4. Strictly 1:1 mallLayout.js-aligned North perimeter luxury portals
//      (0 straddling brand overlays, 0 ceiling-clipped fascias, fitFillText!):
//      • G330 CHANEL (x=97.74..108.42): gloss-black beauty portal, backlit
//        makeup shelves & tester counter, twin N°1 DE CHANEL portrait lightboxes
//      • G332-G336 MARKS & SPENCER (x=108.66..124.14): corner M&S + PASAR RAYA
//        G-332-336 + MARKS & SPENCER fascia, frameless glass vitrine w/ 5 lit
//        dressed mannequins, warm editorial backdrop & 'Love that.' decal
//      • G340 ALDO (x=124.38..130.26): matte-black fascia, lit shoe wall & 20%
// ============================================================================

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['G330', 'G332-G336', 'G322', 'G322-G339', 'G340'];
export const externalFullFacadeLots = ['G330', 'G332-G336', 'G322', 'G322-G339', 'G340'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    srgb = true,
    transparent = false,
    wrap = false,
    isSignage = false
  } = opts;

  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 214, 204, transparent ? 0 : 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    fallback.needsUpdate = true;
    return fallback;
  }

  const s = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((w * s) / 8) * 8);
  const rh = Math.max(64, Math.round((h * s) / 8) * 8);
  const canvas = document.createElement('canvas');
  canvas.width = rw;
  canvas.height = rh;
  const c = canvas.getContext('2d', { willReadFrequently: true });
  c.save();
  if (rw !== w || rh !== h) {
    c.scale(rw / w, rh / h);
  }
  if (!transparent) {
    c.fillStyle = '#18181b';
    c.fillRect(0, 0, w, h);
  } else {
    c.clearRect(0, 0, w, h);
  }
  drawFn(c, w, h);
  c.restore();

  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (!isSignage && (wrap || repeatX !== 1 || repeatY !== 1)) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = isSignage ? 8 : 2;
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  tex.needsUpdate = true;
  return tex;
}

function hashRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// ============================================================================
// PAINTERLY HIGH-FASHION EDITORIAL PORTRAIT — CHANEL N°1 CAMPAIGN (512x1024)
// ============================================================================
function paintChanelPortrait(c, w, h) {
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.00, '#2a0409');
  bg.addColorStop(0.12, '#690d1a');
  bg.addColorStop(0.26, '#8f1b28');
  bg.addColorStop(0.45, '#e0cfc8');
  bg.addColorStop(0.78, '#ede0d8');
  bg.addColorStop(1.00, '#d5c2b8');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  const lowerGlow = c.createRadialGradient(w * 0.42, h * 0.80, 18, w * 0.42, h * 0.80, w * 0.65);
  lowerGlow.addColorStop(0.0, 'rgba(248, 236, 228, 0.92)');
  lowerGlow.addColorStop(0.6, 'rgba(232, 212, 202, 0.48)');
  lowerGlow.addColorStop(1.0, 'rgba(232, 212, 202, 0)');
  c.fillStyle = lowerGlow;
  c.fillRect(0, h * 0.45, w, h * 0.55);

  c.save();
  const hairBase = c.createLinearGradient(0, h * 0.02, w, h * 0.95);
  hairBase.addColorStop(0.00, '#090607');
  hairBase.addColorStop(0.26, '#1a1212');
  hairBase.addColorStop(0.50, '#0e0a0b');
  hairBase.addColorStop(0.78, '#1e1514');
  hairBase.addColorStop(1.00, '#070506');
  c.fillStyle = hairBase;
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.015);
  c.bezierCurveTo(w * 0.94, h * 0.02, w * 1.04, h * 0.22, w * 1.04, h * 0.50);
  c.lineTo(w * 1.04, h * 0.98);
  c.lineTo(-w * 0.04, h * 0.98);
  c.lineTo(-w * 0.04, h * 0.50);
  c.bezierCurveTo(-w * 0.04, h * 0.22, w * 0.06, h * 0.02, w * 0.50, h * 0.015);
  c.closePath();
  c.fill();

  for (const [rx, ry] of [[w * 0.05, h * 0.14], [w * 0.95, h * 0.14]]) {
    const rim = c.createRadialGradient(rx, ry, 8, rx, ry, w * 0.34);
    rim.addColorStop(0.0, 'rgba(165, 28, 42, 0.42)');
    rim.addColorStop(0.5, 'rgba(110, 18, 28, 0.16)');
    rim.addColorStop(1.0, 'rgba(110, 18, 28, 0)');
    c.fillStyle = rim;
    c.fillRect(0, 0, w, h * 0.38);
  }

  for (const [hx, hy, hr, a] of [
    [w * 0.25, h * 0.13, w * 0.22, 0.30],
    [w * 0.75, h * 0.13, w * 0.22, 0.28],
    [w * 0.06, h * 0.42, w * 0.14, 0.20],
    [w * 0.94, h * 0.42, w * 0.14, 0.20]
  ]) {
    const hg = c.createRadialGradient(hx, hy, 4, hx, hy, hr);
    hg.addColorStop(0.0, `rgba(142, 108, 98, ${a})`);
    hg.addColorStop(0.55, `rgba(74, 52, 48, ${a * 0.45})`);
    hg.addColorStop(1.0, 'rgba(32, 22, 20, 0)');
    c.fillStyle = hg;
    c.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }

  c.lineCap = 'round';
  for (let i = 0; i < 140; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const t = i / 140;
    const j = (hashRand(i * 4.3) - 0.5) * 0.05;
    const lum = hashRand(i * 8.1);
    c.strokeStyle = lum > 0.78
      ? `rgba(196, 166, 154, ${(0.08 + lum * 0.11).toFixed(2)})`
      : lum > 0.40
        ? `rgba(76, 54, 48, ${(0.20 + lum * 0.16).toFixed(2)})`
        : `rgba(12, 8, 9, ${(0.38 + lum * 0.24).toFixed(2)})`;
    c.lineWidth = 0.9 + hashRand(i * 6.7) * 2.1;
    c.beginPath();
    c.moveTo(w * (0.50 + side * (0.01 + t * 0.09)), h * (0.025 + t * 0.07));
    c.bezierCurveTo(
      w * (0.50 + side * (0.30 + t * 0.24 + j)),
      h * (0.10 + t * 0.12),
      w * (0.50 + side * (0.46 + t * 0.10 - j)),
      h * (0.32 + t * 0.18),
      w * (0.50 + side * (0.44 + t * 0.12)),
      h * (0.68 + t * 0.25)
    );
    c.stroke();
  }

  const partG = c.createLinearGradient(w * 0.495, h * 0.025, w * 0.50, h * 0.165);
  partG.addColorStop(0.0, 'rgba(175, 134, 122, 0.16)');
  partG.addColorStop(0.6, 'rgba(226, 192, 178, 0.55)');
  partG.addColorStop(1.0, 'rgba(238, 210, 196, 0.88)');
  c.strokeStyle = partG;
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(w * 0.495, h * 0.03);
  c.quadraticCurveTo(w * 0.491, h * 0.10, w * 0.497, h * 0.168);
  c.stroke();
  c.restore();

  const neckG = c.createLinearGradient(w * 0.10, h * 0.62, w * 0.88, h * 0.99);
  neckG.addColorStop(0.00, '#d8b4a4');
  neckG.addColorStop(0.30, '#edd4c6');
  neckG.addColorStop(0.65, '#cfa696');
  neckG.addColorStop(1.00, '#aa7d70');
  c.fillStyle = neckG;
  c.beginPath();
  c.moveTo(w * 0.20, h * 0.60);
  c.lineTo(w * 0.80, h * 0.60);
  c.bezierCurveTo(w * 0.84, h * 0.78, w * 0.96, h * 0.86, w * 1.02, h);
  c.lineTo(-w * 0.02, h);
  c.bezierCurveTo(w * 0.04, h * 0.86, w * 0.16, h * 0.78, w * 0.20, h * 0.60);
  c.closePath();
  c.fill();

  const jawSh = c.createRadialGradient(w * 0.50, h * 0.68, 16, w * 0.50, h * 0.73, w * 0.36);
  jawSh.addColorStop(0.0, 'rgba(110, 64, 56, 0.68)');
  jawSh.addColorStop(0.55, 'rgba(136, 86, 76, 0.34)');
  jawSh.addColorStop(1.0, 'rgba(136, 86, 76, 0)');
  c.fillStyle = jawSh;
  c.fillRect(w * 0.08, h * 0.62, w * 0.84, h * 0.26);

  const shHi = c.createRadialGradient(w * 0.16, h * 0.88, 8, w * 0.18, h * 0.89, w * 0.28);
  shHi.addColorStop(0, 'rgba(250, 236, 226, 0.56)');
  shHi.addColorStop(1, 'rgba(250, 236, 226, 0)');
  c.fillStyle = shHi;
  c.fillRect(0, h * 0.74, w * 0.46, h * 0.26);

  for (const [cx, cy, rw, rh, a] of [
    [w * 0.32, h * 0.81, 66, 48, 0.28],
    [w * 0.66, h * 0.81, 66, 48, 0.30],
    [w * 0.44, h * 0.90, 96, 24, 0.24]
  ]) {
    const sg = c.createRadialGradient(cx, cy, 4, cx, cy, rw);
    sg.addColorStop(0, `rgba(126, 78, 68, ${a})`);
    sg.addColorStop(1, 'rgba(126, 78, 68, 0)');
    c.fillStyle = sg;
    c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  }

  c.save();
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.145);
  c.bezierCurveTo(w * 0.82, h * 0.155, w * 0.95, h * 0.28, w * 0.92, h * 0.46);
  c.bezierCurveTo(w * 0.88, h * 0.60, w * 0.68, h * 0.705, w * 0.50, h * 0.712);
  c.bezierCurveTo(w * 0.32, h * 0.705, w * 0.12, h * 0.60, w * 0.08, h * 0.46);
  c.bezierCurveTo(w * 0.05, h * 0.28, w * 0.18, h * 0.155, w * 0.50, h * 0.145);
  c.closePath();
  c.clip();

  const skinBase = c.createRadialGradient(w * 0.47, h * 0.36, 16, w * 0.50, h * 0.44, w * 0.56);
  skinBase.addColorStop(0.00, '#f2ded2');
  skinBase.addColorStop(0.35, '#e8c9ba');
  skinBase.addColorStop(0.66, '#d6ac9c');
  skinBase.addColorStop(0.86, '#ba8a7b');
  skinBase.addColorStop(1.00, '#96665b');
  c.fillStyle = skinBase;
  c.fillRect(0, h * 0.12, w, h * 0.62);

  const hairCast = c.createLinearGradient(0, h * 0.13, 0, h * 0.25);
  hairCast.addColorStop(0.0, 'rgba(68, 38, 34, 0.52)');
  hairCast.addColorStop(0.45, 'rgba(118, 76, 68, 0.22)');
  hairCast.addColorStop(1.0, 'rgba(118, 76, 68, 0)');
  c.fillStyle = hairCast;
  c.fillRect(0, h * 0.12, w, h * 0.14);

  for (const [hx, hy, hr, a] of [
    [w * 0.48, h * 0.255, w * 0.22, 0.44],
    [w * 0.26, h * 0.455, w * 0.16, 0.38],
    [w * 0.74, h * 0.455, w * 0.15, 0.34],
    [w * 0.50, h * 0.665, w * 0.11, 0.36]
  ]) {
    const hi = c.createRadialGradient(hx, hy, 4, hx, hy, hr);
    hi.addColorStop(0, `rgba(255, 245, 238, ${a})`);
    hi.addColorStop(0.6, `rgba(248, 232, 222, ${a * 0.42})`);
    hi.addColorStop(1, 'rgba(248, 232, 222, 0)');
    c.fillStyle = hi;
    c.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }

  for (const [sx, sy, sr, a] of [
    [w * 0.06, h * 0.32, w * 0.26, 0.56],
    [w * 0.94, h * 0.32, w * 0.26, 0.58],
    [w * 0.12, h * 0.56, w * 0.24, 0.46],
    [w * 0.88, h * 0.56, w * 0.24, 0.48],
    [w * 0.50, h * 0.73, w * 0.28, 0.36]
  ]) {
    const sh = c.createRadialGradient(sx, sy, 6, sx, sy, sr);
    sh.addColorStop(0, `rgba(116, 68, 60, ${a})`);
    sh.addColorStop(0.58, `rgba(146, 94, 84, ${a * 0.44})`);
    sh.addColorStop(1, 'rgba(146, 94, 84, 0)');
    c.fillStyle = sh;
    c.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
  }

  for (const [bx, by] of [[w * 0.24, h * 0.485], [w * 0.76, h * 0.485]]) {
    const bl = c.createRadialGradient(bx, by, 8, bx, by, w * 0.18);
    bl.addColorStop(0, 'rgba(208, 106, 108, 0.34)');
    bl.addColorStop(0.55, 'rgba(212, 122, 118, 0.15)');
    bl.addColorStop(1, 'rgba(212, 122, 118, 0)');
    c.fillStyle = bl;
    c.fillRect(bx - w * 0.19, by - w * 0.19, w * 0.38, w * 0.38);
  }

  for (const ex of [w * 0.29, w * 0.71]) {
    const orb = c.createRadialGradient(ex, h * 0.385, 8, ex, h * 0.395, w * 0.17);
    orb.addColorStop(0, 'rgba(122, 74, 66, 0.44)');
    orb.addColorStop(0.62, 'rgba(148, 98, 88, 0.20)');
    orb.addColorStop(1, 'rgba(148, 98, 88, 0)');
    c.fillStyle = orb;
    c.fillRect(ex - w * 0.19, h * 0.31, w * 0.38, h * 0.17);
  }

  for (const [nx, a] of [[w * 0.432, 0.42], [w * 0.568, 0.36]]) {
    const ns = c.createRadialGradient(nx, h * 0.448, 4, nx, h * 0.448, w * 0.082);
    ns.addColorStop(0, `rgba(124, 76, 68, ${a})`);
    ns.addColorStop(1, 'rgba(124, 76, 68, 0)');
    c.fillStyle = ns;
    c.fillRect(nx - 48, h * 0.35, 96, h * 0.19);
  }
  const nBridge = c.createLinearGradient(w * 0.495, h * 0.36, w * 0.495, h * 0.515);
  nBridge.addColorStop(0, 'rgba(255, 245, 238, 0.16)');
  nBridge.addColorStop(0.65, 'rgba(255, 248, 242, 0.62)');
  nBridge.addColorStop(1, 'rgba(255, 250, 245, 0.82)');
  c.strokeStyle = nBridge;
  c.lineWidth = 10;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.498, h * 0.375);
  c.lineTo(w * 0.498, h * 0.504);
  c.stroke();

  const noseBase = c.createRadialGradient(w * 0.50, h * 0.524, 4, w * 0.50, h * 0.526, w * 0.094);
  noseBase.addColorStop(0, 'rgba(118, 70, 62, 0.52)');
  noseBase.addColorStop(0.65, 'rgba(142, 92, 82, 0.20)');
  noseBase.addColorStop(1, 'rgba(142, 92, 82, 0)');
  c.fillStyle = noseBase;
  c.fillRect(w * 0.38, h * 0.49, w * 0.24, h * 0.08);

  for (const [nx, ang] of [[w * 0.460, -0.28], [w * 0.540, 0.28]]) {
    const nos = c.createRadialGradient(nx, h * 0.520, 1, nx, h * 0.520, 12);
    nos.addColorStop(0, 'rgba(84, 44, 40, 0.68)');
    nos.addColorStop(0.65, 'rgba(116, 68, 62, 0.28)');
    nos.addColorStop(1, 'rgba(116, 68, 62, 0)');
    c.fillStyle = nos;
    c.save();
    c.translate(nx, h * 0.520);
    c.rotate(ang);
    c.scale(1.25, 0.55);
    c.beginPath();
    c.arc(0, 0, 11, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  c.fillStyle = 'rgba(136, 88, 80, 0.22)';
  c.fillRect(w * 0.486, h * 0.532, w * 0.028, h * 0.036);

  const drawFeatheredBrow = (dir) => {
    const x0 = w * (0.50 + dir * 0.088);
    const x1 = w * (0.50 + dir * 0.235);
    const x2 = w * (0.50 + dir * 0.365);
    const y0 = h * 0.334;
    const y1 = h * 0.312;
    const y2 = h * 0.338;
    c.strokeStyle = 'rgba(54, 36, 32, 0.36)';
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(x1, y1, x2, y2);
    c.stroke();
    for (let s = 0; s < 38; s++) {
      const t = s / 37;
      const omt = 1 - t;
      const bx = omt * omt * x0 + 2 * omt * t * x1 + t * t * x2;
      const by = omt * omt * y0 + 2 * omt * t * y1 + t * t * y2;
      const alpha = 0.34 + Math.sin(t * Math.PI) * 0.52;
      c.strokeStyle = `rgba(26, 17, 15, ${alpha.toFixed(2)})`;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(bx - dir * 3.5, by + 3.8);
      c.lineTo(bx + dir * 5.0, by - 3.2);
      c.stroke();
    }
  };
  drawFeatheredBrow(-1);
  drawFeatheredBrow(1);

  const drawEditorialEye = (cx, dir) => {
    const cy = h * 0.398;
    const ew = w * 0.118;
    const eh = h * 0.024;
    c.strokeStyle = 'rgba(104, 62, 56, 0.48)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - ew * 0.90, cy - eh * 0.72);
    c.quadraticCurveTo(cx, cy - eh * 1.85, cx + ew * 0.94, cy - eh * 0.55);
    c.stroke();

    c.save();
    c.beginPath();
    c.moveTo(cx - ew, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.26, cx + ew, cy + eh * 0.04);
    c.quadraticCurveTo(cx, cy + eh * 1.04, cx - ew, cy + eh * 0.12);
    c.closePath();
    const scG = c.createRadialGradient(cx, cy + 2, 4, cx, cy, ew);
    scG.addColorStop(0.0, '#f2ecea');
    scG.addColorStop(0.65, '#d6c4c0');
    scG.addColorStop(1.0, '#aa8680');
    c.fillStyle = scG;
    c.fill();
    c.clip();

    const ix = cx - dir * 2.0;
    const ir = eh * 0.98;
    const irisG = c.createRadialGradient(ix, cy + 3, 2, ix, cy, ir);
    irisG.addColorStop(0.00, '#070505');
    irisG.addColorStop(0.32, '#110a0a');
    irisG.addColorStop(0.68, '#3b241e');
    irisG.addColorStop(0.88, '#1e1210');
    irisG.addColorStop(1.00, '#0c0707');
    c.fillStyle = irisG;
    c.beginPath();
    c.arc(ix, cy + 1, ir, 0, Math.PI * 2);
    c.fill();

    const lidCast = c.createLinearGradient(cx, cy - eh * 1.2, cx, cy + eh * 0.12);
    lidCast.addColorStop(0, 'rgba(22, 12, 12, 0.64)');
    lidCast.addColorStop(1, 'rgba(22, 12, 12, 0)');
    c.fillStyle = lidCast;
    c.fillRect(cx - ew, cy - eh * 1.3, ew * 2, eh * 1.45);

    c.fillStyle = 'rgba(255, 250, 248, 0.94)';
    c.beginPath();
    c.ellipse(ix - 5.5, cy - 4.5, 5.0, 3.4, -0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 244, 238, 0.48)';
    c.beginPath();
    c.arc(ix + 6.5, cy + 5.5, 2.2, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.strokeStyle = 'rgba(32, 18, 16, 0.44)';
    c.lineWidth = 8.0;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - ew * 1.04, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.32, cx + ew * 1.08, cy - eh * 0.04);
    c.stroke();

    c.strokeStyle = '#140c0c';
    c.lineWidth = 3.8;
    c.beginPath();
    c.moveTo(cx - ew * 1.00, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.30, cx + ew * 1.06, cy - eh * 0.04);
    c.stroke();

    c.strokeStyle = 'rgba(116, 72, 66, 0.40)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - ew * 0.84, cy + eh * 0.22);
    c.quadraticCurveTo(cx, cy + eh * 1.05, cx + ew * 0.84, cy + eh * 0.14);
    c.stroke();
  };
  drawEditorialEye(w * 0.290, -1);
  drawEditorialEye(w * 0.710, 1);

  const ly = h * 0.584;
  const lipHalo = c.createRadialGradient(w * 0.50, ly + 8, 14, w * 0.50, ly + 8, w * 0.19);
  lipHalo.addColorStop(0, 'rgba(196, 86, 98, 0.36)');
  lipHalo.addColorStop(0.7, 'rgba(196, 108, 112, 0.14)');
  lipHalo.addColorStop(1, 'rgba(196, 108, 112, 0)');
  c.fillStyle = lipHalo;
  c.fillRect(w * 0.28, ly - 32, w * 0.44, 86);

  const subLip = c.createRadialGradient(w * 0.50, ly + 36, 4, w * 0.50, ly + 36, w * 0.12);
  subLip.addColorStop(0, 'rgba(118, 70, 64, 0.48)');
  subLip.addColorStop(1, 'rgba(118, 70, 64, 0)');
  c.fillStyle = subLip;
  c.fillRect(w * 0.34, ly + 22, w * 0.32, 34);

  const upLip = c.createLinearGradient(w * 0.50, ly - 18, w * 0.50, ly + 6);
  upLip.addColorStop(0.0, '#d05b6a');
  upLip.addColorStop(0.6, '#b84252');
  upLip.addColorStop(1.0, '#912b3a');
  c.fillStyle = upLip;
  c.beginPath();
  c.moveTo(w * 0.345, ly + 2);
  c.quadraticCurveTo(w * 0.432, ly - 18, w * 0.468, ly - 14);
  c.quadraticCurveTo(w * 0.500, ly - 8, w * 0.532, ly - 14);
  c.quadraticCurveTo(w * 0.568, ly - 18, w * 0.655, ly + 2);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.345, ly + 2);
  c.closePath();
  c.fill();

  const loLip = c.createLinearGradient(w * 0.50, ly + 2, w * 0.50, ly + 34);
  loLip.addColorStop(0.0, '#e26f7e');
  loLip.addColorStop(0.5, '#cf5363');
  loLip.addColorStop(1.0, '#a43645');
  c.fillStyle = loLip;
  c.beginPath();
  c.moveTo(w * 0.350, ly + 3);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.650, ly + 3);
  c.bezierCurveTo(w * 0.624, ly + 29, w * 0.556, ly + 34, w * 0.500, ly + 34);
  c.bezierCurveTo(w * 0.444, ly + 34, w * 0.376, ly + 29, w * 0.350, ly + 3);
  c.closePath();
  c.fill();

  c.strokeStyle = 'rgba(92, 18, 30, 0.65)';
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(w * 0.352, ly + 2.5);
  c.quadraticCurveTo(w * 0.500, ly + 6.8, w * 0.648, ly + 2.5);
  c.stroke();

  const lipGloss = c.createRadialGradient(w * 0.485, ly + 17, 2, w * 0.485, ly + 17, 30);
  lipGloss.addColorStop(0, 'rgba(255, 232, 236, 0.62)');
  lipGloss.addColorStop(0.6, 'rgba(255, 214, 222, 0.24)');
  lipGloss.addColorStop(1, 'rgba(255, 214, 222, 0)');
  c.fillStyle = lipGloss;
  c.fillRect(w * 0.39, ly + 7, w * 0.20, 22);
  c.restore();

  for (let s = 0; s < 18; s++) {
    const side = s % 2 === 0 ? -1 : 1;
    const off = s * 0.007;
    c.strokeStyle = `rgba(18, 12, 12, ${(0.28 + hashRand(s * 11) * 0.48).toFixed(2)})`;
    c.lineWidth = 1.2 + hashRand(s * 5) * 1.8;
    c.beginPath();
    c.moveTo(w * (0.50 + side * (0.36 + off)), h * 0.20);
    c.bezierCurveTo(
      w * (0.50 + side * (0.44 + off)),
      h * 0.40,
      w * (0.50 + side * (0.39 + off)),
      h * 0.58,
      w * (0.50 + side * (0.30 + off)),
      h * 0.72
    );
    c.stroke();
  }

  c.save();
  const pipG = c.createLinearGradient(w * 0.42, h * 0.98, w * 0.58, h * 0.75);
  pipG.addColorStop(0, '#a81426');
  pipG.addColorStop(0.6, '#e23a4d');
  pipG.addColorStop(1, '#ffd0d8');
  c.strokeStyle = pipG;
  c.lineWidth = 6.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.44, h * 0.98);
  c.lineTo(w * 0.575, h * 0.76);
  c.stroke();
  c.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  c.lineWidth = 2.0;
  c.beginPath();
  c.moveTo(w * 0.446, h * 0.98);
  c.lineTo(w * 0.579, h * 0.76);
  c.stroke();
  c.restore();

  const bx = w * 0.545;
  const bw = w * 0.40;
  const capTop = h * 0.696;
  const capH = h * 0.116;
  const bodyTop = capTop + capH;
  const bodyH = h * 0.178;

  const bSh = c.createRadialGradient(bx + bw * 0.45, bodyTop + bodyH * 0.55, 20, bx + bw * 0.45, bodyTop + bodyH * 0.55, bw * 0.74);
  bSh.addColorStop(0, 'rgba(28, 4, 8, 0.52)');
  bSh.addColorStop(1, 'rgba(28, 4, 8, 0)');
  c.fillStyle = bSh;
  c.fillRect(bx - 30, bodyTop - 10, bw + 46, bodyH + 30);

  const capG = c.createLinearGradient(bx + bw * 0.13, capTop, bx + bw * 0.87, capTop);
  capG.addColorStop(0.00, '#050507');
  capG.addColorStop(0.16, '#1b1d24');
  capG.addColorStop(0.28, '#5c616e');
  capG.addColorStop(0.35, '#9297a4');
  capG.addColorStop(0.44, '#111216');
  capG.addColorStop(0.76, '#16181e');
  capG.addColorStop(0.88, '#4e5260');
  capG.addColorStop(1.00, '#060608');
  c.fillStyle = capG;
  c.fillRect(bx + bw * 0.13, capTop, bw * 0.74, capH);
  c.fillStyle = 'rgba(255, 255, 255, 0.28)';
  c.fillRect(bx + bw * 0.13, capTop, bw * 0.74, 3);

  c.fillStyle = '#990e1f';
  c.fillRect(bx + bw * 0.21, bodyTop - 5, bw * 0.58, 7);

  const glassG = c.createLinearGradient(bx, bodyTop, bx + bw, bodyTop);
  glassG.addColorStop(0.00, '#360207');
  glassG.addColorStop(0.09, '#940817');
  glassG.addColorStop(0.22, '#d4162a');
  glassG.addColorStop(0.36, '#eb2c40');
  glassG.addColorStop(0.54, '#b80b1d');
  glassG.addColorStop(0.76, '#d4162a');
  glassG.addColorStop(0.91, '#750611');
  glassG.addColorStop(1.00, '#320206');
  c.fillStyle = glassG;
  c.fillRect(bx, bodyTop, bw, bodyH);

  const caustic = c.createRadialGradient(bx + bw * 0.44, bodyTop + bodyH * 0.45, 8, bx + bw * 0.44, bodyTop + bodyH * 0.45, bw * 0.46);
  caustic.addColorStop(0, 'rgba(255, 146, 158, 0.50)');
  caustic.addColorStop(0.6, 'rgba(232, 52, 70, 0.20)');
  caustic.addColorStop(1, 'rgba(232, 52, 70, 0)');
  c.fillStyle = caustic;
  c.fillRect(bx, bodyTop, bw, bodyH);

  c.fillStyle = 'rgba(255, 232, 236, 0.68)';
  c.fillRect(bx + 11, bodyTop + 6, 9, bodyH - 22);
  c.fillStyle = 'rgba(255, 232, 236, 0.30)';
  c.fillRect(bx + 24, bodyTop + 8, 3, bodyH - 26);
  c.fillStyle = 'rgba(255, 224, 230, 0.36)';
  c.fillRect(bx + bw - 18, bodyTop + 6, 6, bodyH - 22);
  c.fillStyle = 'rgba(255, 212, 220, 0.45)';
  c.fillRect(bx + 4, bodyTop + 2, bw - 8, 5);
  c.fillStyle = 'rgba(38, 2, 7, 0.62)';
  c.fillRect(bx, bodyTop + bodyH - 12, bw, 12);

  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '700 33px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  fitFillText(c, 'N°1', bx + bw * 0.5, bodyTop + bodyH * 0.34, bw * 0.80, 12);
  c.font = '600 13px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  fitFillText(c, 'DE', bx + bw * 0.5, bodyTop + bodyH * 0.52, bw * 0.72, 9);
  c.font = '700 22px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  fitFillText(c, 'CHANEL', bx + bw * 0.5, bodyTop + bodyH * 0.70, bw * 0.80, 10);

  const vig = c.createRadialGradient(w * 0.5, h * 0.48, w * 0.32, w * 0.5, h * 0.50, h * 0.62);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(18, 8, 10, 0.28)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
}

// ============================================================================
// WARM SUNLIT EDITORIAL LOOKBOOK PHOTOGRAPHY BACKDROP FOR M&S VITRINE (1024x512)
// Tasteful high-fashion architectural studio panels + M&S heritage teal feature
// ============================================================================
function paintMSBackdrop(c, w, h) {
  const bg = c.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#dfd4c2');
  bg.addColorStop(0.5, '#cbbca6');
  bg.addColorStop(1.0, '#b2a089');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Panel 1 (Left): Sunlit Limestone Arch & Draped Autumn Coat Lookbook Print
  // Panel 2 (Center): Warm Travertine Studio & Tailored Cashmere Lookbook Print
  const editorialPanels = [
    {
      x: 14, w: 320,
      bgTop: '#f5ede0', bgMid: '#e5d4bc', bgBot: '#c6af92',
      archFill: '#fbf6ee', archShadow: '#d8c5aa',
      silhouetteA: '#4a3a2b', silhouetteB: '#8e6d4b', accent: '#ede4d5',
      sunX: 0.78, title: 'AUTUMN EDIT', sub: 'LONDON  •  EST. 1884'
    },
    {
      x: 348, w: 334,
      bgTop: '#f1e7d7', bgMid: '#dfd0ba', bgBot: '#bfa98d',
      archFill: '#f8f2e8', archShadow: '#d2bfa4',
      silhouetteA: '#352c25', silhouetteB: '#6d5c49', accent: '#dfd3be',
      sunX: 0.24, title: 'THE TAILORING EDIT', sub: 'EFFORTLESS BRITISH STYLE'
    }
  ];

  for (const p of editorialPanels) {
    c.save();
    c.beginPath();
    c.rect(p.x, 12, p.w, h - 24);
    c.clip();

    // Warm gallery plaster studio backdrop
    const pg = c.createLinearGradient(p.x, 12, p.x + p.w, h - 12);
    pg.addColorStop(0.0, p.bgTop);
    pg.addColorStop(0.55, p.bgMid);
    pg.addColorStop(1.0, p.bgBot);
    c.fillStyle = pg;
    c.fillRect(p.x, 12, p.w, h - 24);

    // Architectural recessed Mediterranean limestone arch niche
    const ax = p.x + p.w * 0.50;
    const archR = p.w * 0.34;
    const archTopY = h * 0.34;
    c.fillStyle = p.archShadow;
    c.beginPath();
    c.arc(ax + 6, archTopY + 4, archR, Math.PI, 0, false);
    c.lineTo(ax + 6 + archR, h - 24);
    c.lineTo(ax + 6 - archR, h - 24);
    c.closePath();
    c.fill();

    const archGrad = c.createLinearGradient(ax - archR, archTopY - archR, ax + archR, h);
    archGrad.addColorStop(0.0, p.archFill);
    archGrad.addColorStop(0.65, p.bgTop);
    archGrad.addColorStop(1.0, p.bgMid);
    c.fillStyle = archGrad;
    c.beginPath();
    c.arc(ax, archTopY, archR, Math.PI, 0, false);
    c.lineTo(ax + archR, h - 24);
    c.lineTo(ax - archR, h - 24);
    c.closePath();
    c.fill();

    // Soft natural daylight sunbeam raking across the studio wall
    const sx = p.x + p.w * p.sunX;
    const sunG = c.createRadialGradient(sx, h * 0.18, 12, sx, h * 0.22, p.w * 0.92);
    sunG.addColorStop(0.0, 'rgba(255, 250, 236, 0.72)');
    sunG.addColorStop(0.48, 'rgba(246, 228, 198, 0.28)');
    sunG.addColorStop(1.0, 'rgba(246, 228, 198, 0)');
    c.fillStyle = sunG;
    c.fillRect(p.x, 12, p.w, h - 24);

    // Subtle Venetian blind architectural shadow bands for authentic magazine depth
    c.fillStyle = 'rgba(72, 54, 36, 0.08)';
    for (let b = 0; b < 5; b++) {
      c.beginPath();
      c.moveTo(p.x - 16, 36 + b * 96);
      c.lineTo(p.x + p.w + 16, -18 + b * 96);
      c.lineTo(p.x + p.w + 16, 12 + b * 96);
      c.lineTo(p.x - 16, 66 + b * 96);
      c.closePath();
      c.fill();
    }

    // Tasteful minimalist gallery fashion drape / sculpted editorial garment study (ZERO cartoon faces!)
    const px = ax;
    // Soft stone plinth shadow
    c.fillStyle = 'rgba(54, 40, 28, 0.14)';
    c.beginPath();
    c.ellipse(px, h * 0.86, p.w * 0.24, 14, 0, 0, Math.PI * 2);
    c.fill();

    // Flowing pleated editorial fabric backdrop ribbons in camel / ivory / espresso
    const drapeGrad = c.createLinearGradient(px - 75, h * 0.26, px + 75, h * 0.86);
    drapeGrad.addColorStop(0.0, p.silhouetteB);
    drapeGrad.addColorStop(0.5, p.silhouetteA);
    drapeGrad.addColorStop(1.0, '#231b14');
    c.fillStyle = drapeGrad;
    c.beginPath();
    c.moveTo(px - 22, h * 0.28);
    c.bezierCurveTo(px - 62, h * 0.42, px - 74, h * 0.68, px - 86, h * 0.86);
    c.lineTo(px + 82, h * 0.86);
    c.bezierCurveTo(px + 68, h * 0.66, px + 56, h * 0.42, px + 24, h * 0.28);
    c.closePath();
    c.fill();

    // Crisp tailored ivory silk lapel / scarf fold highlight catching studio light
    const silkGrad = c.createLinearGradient(px - 28, h * 0.28, px + 36, h * 0.78);
    silkGrad.addColorStop(0.0, '#ffffff');
    silkGrad.addColorStop(0.45, p.accent);
    silkGrad.addColorStop(1.0, 'rgba(218, 202, 178, 0.22)');
    c.fillStyle = silkGrad;
    c.beginPath();
    c.moveTo(px - 14, h * 0.28);
    c.bezierCurveTo(px + 12, h * 0.46, px - 18, h * 0.64, px + 18, h * 0.84);
    c.lineTo(px + 38, h * 0.84);
    c.bezierCurveTo(px + 8, h * 0.62, px + 32, h * 0.44, px + 10, h * 0.28);
    c.closePath();
    c.fill();

    // Refined thin gold gallery frame inset + tasteful serif editorial caption
    c.strokeStyle = 'rgba(154, 126, 82, 0.55)';
    c.lineWidth = 2;
    c.strokeRect(p.x + 14, 26, p.w - 28, h - 52);

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#3a2d20';
    c.font = '600 22px Georgia, "Times New Roman", serif';
    fitFillText(c, p.title, ax, h * 0.14, p.w * 0.78, 12);
    c.fillStyle = '#6c5842';
    c.font = '600 12px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, p.sub, ax, h * 0.91, p.w * 0.78, 9);

    const pVig = c.createLinearGradient(p.x, 12, p.x, h - 12);
    pVig.addColorStop(0.0, 'rgba(32, 24, 16, 0.10)');
    pVig.addColorStop(0.50, 'rgba(0, 0, 0, 0)');
    pVig.addColorStop(1.0, 'rgba(32, 24, 16, 0.18)');
    c.fillStyle = pVig;
    c.fillRect(p.x, 12, p.w, h - 24);
    c.restore();

    c.strokeStyle = 'rgba(42, 34, 26, 0.45)';
    c.lineWidth = 3;
    c.strokeRect(p.x, 12, p.w, h - 24);
  }

  const tx = 696;
  const tw = 314;
  const tealGrad = c.createLinearGradient(tx, 0, tx + tw, h);
  tealGrad.addColorStop(0.0, '#0a4850');
  tealGrad.addColorStop(0.45, '#12848c');
  tealGrad.addColorStop(0.82, '#0a5e66');
  tealGrad.addColorStop(1.0, '#06323a');
  c.fillStyle = tealGrad;
  c.fillRect(tx, 12, tw, h - 24);

  const flare = c.createRadialGradient(tx + tw * 0.45, h * 0.42, 16, tx + tw * 0.45, h * 0.42, 190);
  flare.addColorStop(0, 'rgba(165, 240, 248, 0.42)');
  flare.addColorStop(1, 'rgba(165, 240, 248, 0)');
  c.fillStyle = flare;
  c.fillRect(tx, 12, tw, h - 24);

  c.strokeStyle = 'rgba(222, 198, 148, 0.55)';
  c.lineWidth = 2;
  c.strokeRect(tx + 14, 26, tw - 28, h - 52);

  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '800 56px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  fitFillText(c, 'M&S', tx + tw * 0.5, h * 0.40, tw * 0.80, 16);
  c.font = '500 21px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillStyle = '#ccfbf1';
  fitFillText(c, 'NEW SEASON', tx + tw * 0.5, h * 0.52, tw * 0.82, 11);
  c.font = 'italic 400 23px Georgia, serif';
  c.fillStyle = '#ffffff';
  fitFillText(c, 'Love that.', tx + tw * 0.5, h * 0.64, tw * 0.80, 11);
}

// Helper: build sculpted 3D dressed fashion mannequin (reuses shared geometries)
function createDressedMannequin(THREE, geos, cfg) {
  const mg = new THREE.Group();
  const {
    dressMat,
    topMat,
    bottomMat,
    headMat,
    skinMat,
    standMat,
    bagMat = null,
    style = 'dress',
    rotY = 0
  } = cfg;

  mg.rotation.set(0, rotY, 0);

  const base = new THREE.Mesh(geos.standBase, standMat);
  base.position.set(0, 0.015, 0);
  mg.add(base);

  if (style === 'trousers') {
    for (const sx of [-0.085, 0.085]) {
      const leg = new THREE.Mesh(geos.trouserLeg, bottomMat || dressMat);
      leg.position.set(sx, 0.46, 0);
      mg.add(leg);
    }
    const hips = new THREE.Mesh(geos.hips, bottomMat || dressMat);
    hips.position.set(0, 0.90, 0);
    mg.add(hips);
    const jacket = new THREE.Mesh(geos.blazerTorso, topMat || dressMat);
    jacket.position.set(0, 1.18, 0);
    mg.add(jacket);
  } else {
    for (const sx of [-0.068, 0.068]) {
      const calf = new THREE.Mesh(geos.calf, skinMat);
      calf.position.set(sx, 0.22, 0);
      mg.add(calf);
    }
    const skirt = new THREE.Mesh(geos.midiSkirt, bottomMat || dressMat);
    skirt.position.set(0, 0.68, 0);
    mg.add(skirt);
    const torso = new THREE.Mesh(geos.fittedTorso, topMat || dressMat);
    torso.position.set(0, 1.19, 0);
    mg.add(torso);
  }

  const shoulders = new THREE.Mesh(geos.shoulders, topMat || dressMat);
  shoulders.position.set(0, 1.38, 0);
  shoulders.scale.set(1.0, 0.45, 0.58);
  mg.add(shoulders);

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(geos.arm, style === 'trousers' ? (topMat || dressMat) : skinMat);
    arm.position.set(side * 0.20, 1.13, 0.01);
    arm.rotation.set(0.06, 0, side * 0.14);
    mg.add(arm);
  }

  const neck = new THREE.Mesh(geos.neck, headMat);
  neck.position.set(0, 1.47, 0);
  const head = new THREE.Mesh(geos.head, headMat);
  head.position.set(0, 1.61, 0);
  head.scale.set(0.88, 1.14, 0.94);
  mg.add(neck, head);

  if (bagMat) {
    const bag = new THREE.Mesh(geos.toteBag, bagMat);
    bag.position.set(0.24, 0.86, 0.08);
    bag.rotation.set(0, 0.28, -0.06);
    const strap = new THREE.Mesh(geos.bagHandle, bagMat);
    strap.position.set(0.24, 1.00, 0.08);
    mg.add(bag, strap);
  }

  return mg;
}

// Helper: build a single merged flat BufferGeometry of horizontal quads (1-draw-call batched AO / pools)
function buildBatchedGroundQuads(THREE, quads) {
  const positions = [];
  const normals = [];
  const uvs = [];
  for (const q of quads) {
    const { x, y, z, w, d, rotY = 0 } = q;
    const hw = w * 0.5;
    const hd = d * 0.5;
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    const pt = (lx, lz) => [x + lx * c + lz * s, y, z - lx * s + lz * c];
    const p0 = pt(-hw, -hd);
    const p1 = pt(hw, -hd);
    const p2 = pt(hw, hd);
    const p3 = pt(-hw, hd);
    positions.push(...p0, ...p3, ...p2, ...p0, ...p2, ...p1);
    normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    uvs.push(0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geo;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const gfY = FLOORS?.[1]?.y ?? 6.0;
  const ceilY = gfY + 5.33; // Strictly >= gfY + 5.28m (cleanly 2.5cm below 1F slab underside 11.355m, 0 overlap!)

  const addStatic = (mesh, parent = group) => {
    if (mesh.material) {
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map((m) => internMaterial(m))
        : internMaterial(mesh.material);
    }
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const colAoQuads = [];
  const wallAoQuads = [];
  const floorPoolQuads = [];

  // ==========================================================================
  // 1. HIGH-RES PROCEDURAL TEXTURES & CALIBRATED BLOOM-SAFE PBR MATERIALS
  // ==========================================================================

  // 1A. Glossy Honed Calacatta-Veined Ivory Marble Floor Gallery Texture (512x256, logical 1024x512 PR#2 veins!)
  const satinWalnutTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    const baseGrad = c.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0.0, '#efeae1');
    baseGrad.addColorStop(0.45, '#f6f2eb');
    baseGrad.addColorStop(0.85, '#eae4d9');
    baseGrad.addColorStop(1.0, '#f2ede4');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, w, h);

    // Subtle large-format polished marble slab grid joints
    c.strokeStyle = 'rgba(150, 140, 126, 0.22)';
    c.lineWidth = 1.0;
    for (let x = 0; x < w; x += 128) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let y = 0; y < h; y += 128) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }

    // Soft natural Calacatta grey & warm champagne mineral veins
    for (let i = 0; i < 36; i++) {
      const sx = hashRand(i * 5.7) * w;
      const sy = hashRand(i * 9.3) * h;
      const warm = i % 3 === 0;
      c.strokeStyle = warm
        ? `rgba(176, 152, 118, ${(0.09 + hashRand(i * 2.1) * 0.10).toFixed(3)})`
        : `rgba(118, 122, 130, ${(0.10 + hashRand(i * 3.7) * 0.12).toFixed(3)})`;
      c.lineWidth = i % 5 === 0 ? 1.8 : 0.9;
      c.beginPath();
      c.moveTo(sx - 30, sy - 15);
      c.bezierCurveTo(
        sx + 30 + hashRand(i * 1.3) * 40,
        sy + (hashRand(i * 4.1) - 0.5) * 45,
        sx + 80,
        sy + (hashRand(i * 6.9) - 0.5) * 45,
        sx + 130,
        sy + 24
      );
      c.stroke();
    }

    // Subtle glossy overhead specular reflection wash
    const sheen = c.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0.0, 'rgba(255, 252, 245, 0.14)');
    sheen.addColorStop(0.5, 'rgba(255, 248, 236, 0.04)');
    sheen.addColorStop(1.0, 'rgba(255, 252, 245, 0.12)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h);
  }, { repeatX: 2.5, repeatY: 1.5, wrap: true });

  // 1B. Silky Smooth Brushed Dark Champagne-Titanium Metal Cladding (512x256)
  const titaniumColorTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    for (let x = 0; x < w; x += 2) {
      const a = (x / w) * Math.PI * 2;
      const specA = Math.pow(0.5 + 0.5 * Math.cos(a - 0.8), 2.2);
      const specB = Math.pow(0.5 + 0.5 * Math.cos(a - 3.6), 2.8) * 0.78;
      const val = Math.min(1, 0.18 + specA * 0.56 + specB * 0.36);
      const r = Math.round(74 + val * 106);
      const g = Math.round(66 + val * 94);
      const b = Math.round(54 + val * 76);
      c.fillStyle = `rgb(${r},${g},${b})`;
      c.fillRect(x, 0, 2, h);
    }
    const vGrad = c.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(22, 16, 12, 0.24)');
    vGrad.addColorStop(0.22, 'rgba(255, 246, 228, 0.06)');
    vGrad.addColorStop(0.75, 'rgba(255, 242, 218, 0.04)');
    vGrad.addColorStop(1.00, 'rgba(18, 14, 10, 0.30)');
    c.fillStyle = vGrad;
    c.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 2) {
      const a = 0.014 + hashRand(y * 1.9) * 0.022;
      c.fillStyle = y % 4 === 0 ? `rgba(255,248,236,${a.toFixed(3)})` : `rgba(20,16,12,${a.toFixed(3)})`;
      c.fillRect(0, y, w, 1);
    }
    for (let p = 0; p < 4; p++) {
      const px = Math.round((p / 4) * w);
      c.fillStyle = 'rgba(24, 18, 12, 0.14)';
      c.fillRect(px, 0, 1, h);
      c.fillStyle = 'rgba(235, 224, 200, 0.08)';
      c.fillRect(px + 1, 0, 1, h);
    }
  }, { wrap: true });

  // 1C. Honed Veined Grey-White Calacatta Marble Plinth (512x256)
  const veinedMarbleTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#d6d3cc');
    g.addColorStop(0.5, '#c8c5be');
    g.addColorStop(1, '#d3d0c9');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) {
      const sx = (i * 61) % w;
      const sy = (i * 29) % h;
      c.strokeStyle = i % 3 === 0 ? 'rgba(72, 74, 78, 0.40)' : 'rgba(124, 122, 118, 0.28)';
      c.lineWidth = i % 4 === 0 ? 4.2 : 1.8;
      c.beginPath();
      c.moveTo(sx - 40, sy - 20);
      c.bezierCurveTo(sx + 50, sy + 28, sx + 110, sy - 18, sx + 190, sy + 52);
      c.stroke();
    }
    const botOc = c.createLinearGradient(0, h - 38, 0, h);
    botOc.addColorStop(0, 'rgba(18, 15, 12, 0)');
    botOc.addColorStop(1, 'rgba(18, 15, 12, 0.42)');
    c.fillStyle = botOc;
    c.fillRect(0, h - 38, w, 38);
  }, { repeatX: 2, repeatY: 1, wrap: true });

  // 1D. Warm Creamy Travertine-Beige Marble Glaze (512x512 transparent)
  const travertineGlazeTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = 'rgba(226, 204, 168, 0.34)';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(164, 140, 108, 0.22)';
    c.lineWidth = 2;
    for (let p = 0; p < w; p += 128) {
      c.beginPath();
      c.moveTo(p, 0);
      c.lineTo(p, h);
      c.moveTo(0, p);
      c.lineTo(w, p);
      c.stroke();
    }
  }, { repeatX: 6, repeatY: 4, transparent: true, wrap: true });

  // 1E. Warm Architectural LUXE G Ceiling Plaster Lightmap (512x512)
  const ceilLightmapTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, '#e4dacb');
    g.addColorStop(0.45, '#ebe2d4');
    g.addColorStop(0.85, '#dbd0be');
    g.addColorStop(1.0, '#cec2b0');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (const [cx, cy, r, a] of [
      [w * 0.45, h * 0.35, 190, 0.22],
      [w * 0.55, h * 0.65, 200, 0.20],
      [w * 0.28, h * 0.50, 160, 0.16]
    ]) {
      const wg = c.createRadialGradient(cx, cy, 12, cx, cy, r);
      wg.addColorStop(0, `rgba(255, 244, 220, ${a})`);
      wg.addColorStop(1, 'rgba(255, 244, 220, 0)');
      c.fillStyle = wg;
      c.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  });

  // 1F. Warm Honey-Walnut Showcase Deck Texture for M&S Vitrine (512x256)
  const msWoodFloorTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#826140';
    c.fillRect(0, 0, w, h);
    const rows = 8;
    const rh = h / rows;
    const cols = ['#886644', '#7b5b3b', '#906e4c', '#745436'];
    for (let i = 0; i < rows; i++) {
      c.fillStyle = cols[i % cols.length];
      c.fillRect(0, i * rh, w, rh);
      c.fillStyle = 'rgba(38, 22, 10, 0.24)';
      c.fillRect(0, i * rh, w, 1.5);
    }
    for (let s = 0; s < 5; s++) {
      const sx = (0.12 + s * 0.19) * w;
      const sg = c.createRadialGradient(sx, h * 0.48, 8, sx, h * 0.48, 66);
      sg.addColorStop(0, 'rgba(255, 240, 204, 0.44)');
      sg.addColorStop(0.6, 'rgba(255, 232, 186, 0.16)');
      sg.addColorStop(1, 'rgba(255, 232, 186, 0)');
      c.fillStyle = sg;
      c.fillRect(sx - 72, 0, 144, h);
    }
  });

  // 1G. Subtle Diagonal Specular Glass Reflection Sheen (512x512 transparent)
  const glassSheenTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = 'rgba(225, 240, 250, 0.10)';
    c.fillRect(0, 0, w, h);
    const s1 = c.createLinearGradient(0, 0, w, h * 0.75);
    s1.addColorStop(0.00, 'rgba(255, 255, 255, 0)');
    s1.addColorStop(0.24, 'rgba(255, 250, 240, 0.15)');
    s1.addColorStop(0.32, 'rgba(255, 255, 255, 0.04)');
    s1.addColorStop(0.62, 'rgba(255, 248, 234, 0.13)');
    s1.addColorStop(0.72, 'rgba(255, 255, 255, 0)');
    s1.addColorStop(1.00, 'rgba(255, 255, 255, 0)');
    c.fillStyle = s1;
    c.fillRect(0, 0, w, h);
  }, { transparent: true });

  // 1H. Soft Warm Downlight Halo & Spotlight Pool Texture (256x256 transparent)
  const warmHaloTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(255, 244, 214, 0.65)');
    g.addColorStop(0.35, 'rgba(255, 234, 188, 0.24)');
    g.addColorStop(1.0, 'rgba(255, 234, 188, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true });

  // 1I. Strong Ringed Column Plinth Contact AO Shadow (256x256)
  const colAoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.00, 'rgba(4, 3, 2, 0.88)');
    g.addColorStop(0.56, 'rgba(6, 4, 3, 0.74)');
    g.addColorStop(0.76, 'rgba(8, 6, 4, 0.42)');
    g.addColorStop(0.90, 'rgba(10, 7, 5, 0.16)');
    g.addColorStop(1.00, 'rgba(10, 7, 5, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // 1J. Crisp Linear Wall-Base Contact AO Strip (256x256)
  const wallAoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, 'rgba(8, 6, 4, 0)');
    g.addColorStop(0.24, 'rgba(8, 6, 4, 0.34)');
    g.addColorStop(0.50, 'rgba(6, 4, 3, 0.76)');
    g.addColorStop(0.76, 'rgba(8, 6, 4, 0.34)');
    g.addColorStop(1.00, 'rgba(8, 6, 4, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // 1K. Blurred Bronze-Gold Column Reflection Smear on Satin Walnut Runner (256x512)
  const colReflTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const hg = c.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, 'rgba(0, 0, 0, 0)');
    hg.addColorStop(0.22, 'rgba(82, 68, 48, 0.22)');
    hg.addColorStop(0.50, 'rgba(154, 132, 92, 0.34)');
    hg.addColorStop(0.78, 'rgba(82, 68, 48, 0.22)');
    hg.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
    c.fillStyle = hg;
    c.fillRect(0, 0, w, h);

    const bandG = c.createRadialGradient(w * 0.5, h * 0.42, 6, w * 0.5, h * 0.42, w * 0.44);
    bandG.addColorStop(0, 'rgba(235, 198, 96, 0.26)');
    bandG.addColorStop(1, 'rgba(235, 198, 96, 0)');
    c.fillStyle = bandG;
    c.fillRect(0, h * 0.24, w, h * 0.36);

    c.globalCompositeOperation = 'destination-in';
    const mask = c.createLinearGradient(0, 0, 0, h);
    mask.addColorStop(0.00, 'rgba(255,255,255,0)');
    mask.addColorStop(0.18, 'rgba(255,255,255,0.85)');
    mask.addColorStop(0.72, 'rgba(255,255,255,0.45)');
    mask.addColorStop(1.00, 'rgba(255,255,255,0)');
    c.fillStyle = mask;
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
  }, { transparent: true });

  // 1L. CHANEL Painterly Photoreal Editorial Portrait Lightbox (512x1024)
  const chanelPortraitTex = makeCanvasTex(THREE, 512, 1024, paintChanelPortrait, { isSignage: true });

  // 1M. CHANEL Clean Upper White Fascia (centered crisp C H A N E L wordmark w/ >=14% margin!)
  const drawChanelWord = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#e2dacd');
      bg.addColorStop(0.16, '#ede7dc');
      bg.addColorStop(0.86, '#eae3d7');
      bg.addColorStop(1, '#dcd3c5');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#141518';
      c.fillRect(0, h - 8, w, 8);
    }

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 120px "Montserrat", "Futura", "Helvetica Neue", Arial, sans-serif';
    const tx = w * 0.60;
    const ty = h * 0.50;
    const maxTitleW = w * 0.62;
    if (glowOnly) {
      c.save();
      c.shadowColor = '#ffffff';
      c.shadowBlur = 16;
      c.strokeStyle = '#ffffff';
      c.lineWidth = 4.5;
      fitStrokeText(c, 'C H A N E L', tx, ty, maxTitleW, 24);
      c.restore();
      c.fillStyle = '#000000';
      fitFillText(c, 'C H A N E L', tx, ty, maxTitleW, 24);
    } else {
      c.save();
      c.shadowColor = 'rgba(255, 255, 255, 0.85)';
      c.shadowBlur = 12;
      c.fillStyle = '#090a0d';
      fitFillText(c, 'C H A N E L', tx, ty, maxTitleW, 24);
      c.restore();
      c.fillStyle = '#090a0d';
      fitFillText(c, 'C H A N E L', tx, ty, maxTitleW, 24);
    }
    if (!glowOnly) {
      c.fillStyle = '#4b4b52';
      c.textAlign = 'right';
      c.font = '600 18px "Inter", Arial, sans-serif';
      fitFillText(c, 'DIMILIKI OLEH : CHANEL (M) SDN BHD  •  G330', w - 56, h - 22, w * 0.72, 10);
    }
  };
  const chanelFasciaTex = makeCanvasTex(THREE, 1536, 256, (c, w, h) => drawChanelWord(c, w, h, false), { isSignage: true });
  const chanelFasciaGlowTex = makeCanvasTex(THREE, 1536, 256, (c, w, h) => drawChanelWord(c, w, h, true), { isSignage: true });

  // 1N. M&S Short Corner Return Fascia ('M&S') + Long Gallery Fascia ('PASAR RAYA G-332-336' + 'MARKS & SPENCER')
  const drawMSShort = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d5ccbe');
      bg.addColorStop(0.18, '#e8e1d5');
      bg.addColorStop(0.88, '#e3dcd0');
      bg.addColorStop(1, '#d4cbbd');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 94px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    if (!glowOnly) {
      c.fillStyle = '#181d24';
      fitFillText(c, 'M&S', w * 0.5 + 3, h * 0.54 + 3, w * 0.78, 22);
      c.strokeStyle = '#1e242e';
      c.lineWidth = 7;
      fitStrokeText(c, 'M&S', w * 0.5, h * 0.54, w * 0.78, 24);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 16 : 10;
    c.fillStyle = '#ffffff';
    fitFillText(c, 'M&S', w * 0.5, h * 0.54, w * 0.78, 22);
    c.restore();
  };
  const msShortTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, false), { isSignage: true });
  const msShortGlowTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, true), { isSignage: true });

  const drawMSLong = (c, w, h, glowOnly) => {
    // True 1:1 aspect ratio on 12.24 x 1.28m fascia (world 9.56:1 vs canvas 2048x224 9.14:1 -> corrX = 0.956)
    const corrX = (w / h) / (12.24 / 1.28);
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d5ccbe');
      bg.addColorStop(0.18, '#e8e1d5');
      bg.addColorStop(0.88, '#e3dcd0');
      bg.addColorStop(1, '#d4cbbd');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      c.save();
      c.translate(450, 0);
      c.scale(corrX, 1);
      c.fillStyle = '#2b2e35';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '700 42px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'PASAR RAYA', 0, h * 0.40, 380, 16);
      c.font = '600 30px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillStyle = '#40444d';
      fitFillText(c, 'G322 • G332-339', 0, h * 0.68, 340, 14);
      c.restore();
    }

    c.save();
    c.translate(240, 0);
    c.scale(corrX, 1);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 104px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    if (!glowOnly) {
      c.fillStyle = '#181d24';
      fitFillText(c, 'M&S', 3, h * 0.54 + 3, 290, 24);
      c.strokeStyle = '#1e242e';
      c.lineWidth = 6.5;
      fitStrokeText(c, 'M&S', 0, h * 0.54, 290, 24);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 16 : 10;
    c.fillStyle = '#ffffff';
    fitFillText(c, 'M&S', 0, h * 0.54, 290, 24);
    c.restore();
    c.restore();

    c.save();
    c.translate(w * 0.675, 0);
    c.scale(corrX, 1);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 92px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const sy = h * 0.54;
    if (!glowOnly) {
      c.fillStyle = '#181d24';
      fitFillText(c, 'MARKS & SPENCER', 3, sy + 3, 1080, 24);
      c.strokeStyle = '#1e242e';
      c.lineWidth = 6;
      fitStrokeText(c, 'MARKS & SPENCER', 0, sy, 1080, 24);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 16 : 10;
    c.fillStyle = '#ffffff';
    fitFillText(c, 'MARKS & SPENCER', 0, sy, 1080, 24);
    c.restore();
    c.restore();
  };
  const msLongTex = makeCanvasTex(THREE, 2048, 224, (c, w, h) => drawMSLong(c, w, h, false), { isSignage: true });
  const msLongGlowTex = makeCanvasTex(THREE, 2048, 224, (c, w, h) => drawMSLong(c, w, h, true), { isSignage: true });

  const msPlaqueTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
    c.fillStyle = '#e5ddd0';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#25282e';
    c.lineWidth = 4;
    c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = '#141518';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 58px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, 'M&S', w * 0.5, h * 0.54, w * 0.78, 16);
  }, { isSignage: true });

  // 1O. M&S Editorial Photography Backdrop + Transparent Glass Decal
  const msBackdropTex = makeCanvasTex(THREE, 1024, 512, paintMSBackdrop, { isSignage: true });
  const msGlassDecalTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    c.fillStyle = 'rgba(255, 255, 255, 0.76)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 600 44px Georgia, "Times New Roman", serif';
    fitFillText(c, 'Love that.   Love that.   Love that.   Love that.', w * 0.5, h * 0.52, w * 0.84, 16);
  }, { transparent: true, isSignage: true });

  // 1P. Crisp Black-Fascia 'ALDO' (1024x224 = 4.57:1 matching 5.88x1.28m 1:1!) + Lit Shoe Backwall + '20%' Card
  const aldoFasciaTex = makeCanvasTex(THREE, 1024, 224, (c, w, h) => {
    c.fillStyle = '#090a0d';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 120px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, 'A L D O', w * 0.5, h * 0.54, w * 0.78, 24);
  }, { isSignage: true });
  const aldoBackwallTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#e5dfd4');
    bg.addColorStop(0.72, '#d6cec0');
    bg.addColorStop(1, '#bfb5a4');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    for (let bay = 0; bay < 3; bay++) {
      const bx = 24 + bay * 162;
      const wg = c.createLinearGradient(bx, 48, bx, 368);
      wg.addColorStop(0, '#f4efe6');
      wg.addColorStop(1, '#ded7c9');
      c.fillStyle = wg;
      c.fillRect(bx, 48, 140, 320);
      c.strokeStyle = '#18181b';
      c.lineWidth = 5;
      c.strokeRect(bx, 48, 140, 320);
      for (let sh = 0; sh < 5; sh++) {
        const sy = 96 + sh * 54;
        c.fillStyle = '#222226';
        c.fillRect(bx + 8, sy, 124, 5);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = (sh + k) % 2 === 0 ? '#141418' : '#71320d';
          c.fillRect(bx + 18 + k * 38, sy - 16, 26, 15);
        }
      }
    }
    c.fillStyle = '#e4ddd0';
    c.fillRect(108, 376, 296, 112);
    c.strokeStyle = '#b4aa9a';
    c.lineWidth = 3;
    c.strokeRect(108, 376, 296, 112);
  });
  const promo20Tex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#e9edf2');
    g.addColorStop(1, '#d8e0e8');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#334155';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '500 72px "Montserrat", Arial, sans-serif';
    fitFillText(c, '20%', w * 0.5, h * 0.54, w * 0.80, 18);
    c.font = '600 18px "Montserrat", Arial, sans-serif';
    c.fillStyle = '#64748b';
    fitFillText(c, 'SPRING OFFER', w * 0.5, h * 0.65, w * 0.80, 10);
  }, { isSignage: true });

  // 1Q. Glowing Green Malaysian '← KELUAR' Exit Sign Texture (512x192)
  const keluarTex = makeCanvasTex(THREE, 512, 192, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#046c4e');
    g.addColorStop(0.5, '#058660');
    g.addColorStop(1, '#035e43');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#d1fae5';
    c.lineWidth = 8;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '900 84px "Inter", "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, '←', 28, h * 0.52, 80, 24);
    c.font = '900 74px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, 'KELUAR', 120, h * 0.54, 286, 22);

    c.fillStyle = '#ecfdf5';
    c.fillRect(424, 34, 54, 124);
    c.fillStyle = '#046c4e';
    c.beginPath();
    c.arc(449, 58, 9, 0, Math.PI * 2);
    c.fill();
    c.lineWidth = 7;
    c.strokeStyle = '#046c4e';
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(449, 70);
    c.lineTo(444, 106);
    c.lineTo(432, 136);
    c.moveTo(444, 106);
    c.lineTo(464, 134);
    c.moveTo(430, 86);
    c.lineTo(449, 78);
    c.lineTo(468, 90);
    c.stroke();
  }, { isSignage: true });

  // ==========================================================================
  // SHARED BLOOM-SAFE CALIBRATED PBR MATERIALS
  // ==========================================================================
  const plasterCeilMat = new THREE.MeshStandardMaterial({
    color: '#ece5d9',
    map: ceilLightmapTex,
    emissive: '#342c22',
    emissiveIntensity: 0.16,
    roughness: 0.76,
    metalness: 0.02
  });
  const creamFasciaMat = new THREE.MeshStandardMaterial({
    color: '#e5ddd0',
    emissive: '#221c15',
    emissiveIntensity: 0.10,
    roughness: 0.46,
    metalness: 0.04
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#ebe5da',
    emissive: '#1a1612',
    emissiveIntensity: 0.08,
    roughness: 0.40,
    metalness: 0.04
  });
  const glossBlackMat = new THREE.MeshStandardMaterial({
    color: '#0c0d10',
    roughness: 0.14,
    metalness: 0.26,
    envMapIntensity: 1.30
  });
  const darkCharcoalInteriorMat = new THREE.MeshStandardMaterial({
    color: '#17181d',
    roughness: 0.28,
    metalness: 0.22,
    envMapIntensity: 1.05
  });
  const bevelGraphiteMat = new THREE.MeshStandardMaterial({
    color: '#25272e',
    roughness: 0.20,
    metalness: 0.72,
    envMapIntensity: 1.25
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#16171b',
    roughness: 0.50,
    metalness: 0.28
  });
  const softPinTrimMat = new THREE.MeshStandardMaterial({
    color: '#8c8478',
    roughness: 0.38,
    metalness: 0.48
  });
  const ceilSlotMat = new THREE.MeshStandardMaterial({
    color: '#342e27',
    roughness: 0.68,
    metalness: 0.12
  });
  const acDarkSlotMat = new THREE.MeshStandardMaterial({
    color: '#1a1b1f',
    roughness: 0.84,
    metalness: 0.12
  });
  const mirrorChromeMat = new THREE.MeshStandardMaterial({
    color: '#b8c2ce',
    roughness: 0.10,
    metalness: 0.96,
    envMapIntensity: 1.50
  });
  const brushedChromeTrimMat = new THREE.MeshStandardMaterial({
    color: '#dfe5ed',
    roughness: 0.16,
    metalness: 0.94,
    envMapIntensity: 1.45
  });
  const titaniumColMat = new THREE.MeshStandardMaterial({
    color: '#dcd6ca',
    map: titaniumColorTex,
    roughness: 0.24,
    metalness: 0.88,
    emissive: '#181510',
    emissiveIntensity: 0.11,
    envMapIntensity: 1.38
  });
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: '#e6c56e',
    roughness: 0.22,
    metalness: 0.90,
    emissive: '#3e2d0a',
    emissiveIntensity: 0.22,
    envMapIntensity: 1.40
  });
  const veinedMarbleMat = new THREE.MeshStandardMaterial({
    color: '#ece9e2',
    map: veinedMarbleTex,
    roughness: 0.36,
    metalness: 0.04,
    envMapIntensity: 0.62
  });
  const walnutRunnerMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: satinWalnutTex,
    roughness: 0.16,
    metalness: 0.06,
    envMapIntensity: 1.25
  });
  const burgundyInlayMat = new THREE.MeshStandardMaterial({
    color: '#6e1828',
    roughness: 0.18,
    metalness: 0.10,
    envMapIntensity: 1.15
  });
  const cofferGypsumMat = new THREE.MeshStandardMaterial({
    color: '#f2ede4',
    emissive: '#2e271e',
    emissiveIntensity: 0.14,
    roughness: 0.62,
    metalness: 0.02
  });
  const pebbleWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2efe9',
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 0.95
  });
  const pebbleBronzeMat = new THREE.MeshStandardMaterial({
    color: '#735a42',
    roughness: 0.26,
    metalness: 0.82,
    envMapIntensity: 1.32
  });
  const planterStoneMat = new THREE.MeshStandardMaterial({
    color: '#6e7178',
    roughness: 0.56,
    metalness: 0.08
  });
  const foliageLeafMat = new THREE.MeshStandardMaterial({
    color: '#2d5a34',
    roughness: 0.54,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const msWoodFloorMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: msWoodFloorTex,
    roughness: 0.28,
    metalness: 0.06,
    envMapIntensity: 0.90
  });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#ffe8b4',
    emissiveIntensity: 1.28,
    roughness: 0.20
  });
  const softCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fff6e4',
    emissive: '#ffdfa8',
    emissiveIntensity: 0.92,
    roughness: 0.24
  });
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: '#a80f22',
    emissive: '#38040b',
    emissiveIntensity: 0.22,
    roughness: 0.18,
    metalness: 0.16
  });
  const clearGlassSheenMat = new THREE.MeshStandardMaterial({
    color: '#eef6fc',
    map: glassSheenTex,
    roughness: 0.06,
    metalness: 0.34,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    envMapIntensity: 1.40
  });
  const smokedGlassShelfMat = new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.10,
    metalness: 0.35,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const glassDecalMat = new THREE.MeshStandardMaterial({
    map: msGlassDecalTex,
    transparent: true,
    opacity: 0.86,
    roughness: 0.25,
    depthWrite: false
  });
  const warmHaloMat = new THREE.MeshBasicMaterial({
    map: warmHaloTex,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const floorPoolMat = new THREE.MeshBasicMaterial({
    map: warmHaloTex,
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  });
  const colAoMat = new THREE.MeshBasicMaterial({
    map: colAoTex,
    transparent: true,
    depthWrite: false
  });
  const wallAoMat = new THREE.MeshBasicMaterial({
    map: wallAoTex,
    transparent: true,
    depthWrite: false
  });
  const colReflMat = new THREE.MeshBasicMaterial({
    map: colReflTex,
    transparent: true,
    depthWrite: false
  });
  const travertineGlazeMat = new THREE.MeshStandardMaterial({
    color: '#eed6b2',
    map: travertineGlazeTex,
    roughness: 0.20,
    metalness: 0.06,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    envMapIntensity: 0.95
  });

  // ==========================================================================
  // 2. GLOSSY CALACATTA-VEINED MARBLE FLOOR GALLERY RIBBON + CONTINUOUS
  //    CRIMSON/BURGUNDY LINEAR PERIMETER INLAY STRIPE ALONG COLUMN LINES
  //    Sweeps seamlessly from LUXE G (x=64) along North & South LUXE G / Oval
  //    column lines, strictly outside ovalVoid (rx=19.5, rz=12.8) & clear of POV-26!
  // ==========================================================================
  {
    const runnerSpine = [
      { x: 64.0, zN: -13.4, zS: -8.2 },
      { x: 78.0, zN: -12.6, zS: -7.4 },
      { x: 89.0, zN: -12.0, zS: -6.8 },
      { x: 100.0, zN: -12.6, zS: -7.4 },
      { x: 109.0, zN: -14.0, zS: -8.8 },
      { x: 115.5, zN: -15.6, zS: -9.8 },
      { x: 120.0, zN: -16.2, zS: -9.4 },
      { x: 124.0, zN: -16.8, zS: -10.1 },
      { x: 128.0, zN: -17.3, zS: -11.5 },
      { x: 132.0, zN: -17.8, zS: -12.6 },
      { x: 138.0, zN: -18.2, zS: -13.3 },
      { x: 145.0, zN: -17.6, zS: -12.4 }
    ];

    const runnerShape = new THREE.Shape();
    for (let i = 0; i < runnerSpine.length; i++) {
      const p = runnerSpine[i];
      if (i === 0) runnerShape.moveTo(p.x, -p.zN);
      else runnerShape.lineTo(p.x, -p.zN);
    }
    for (let i = runnerSpine.length - 1; i >= 0; i--) {
      const p = runnerSpine[i];
      runnerShape.lineTo(p.x, -p.zS);
    }
    runnerShape.closePath();

    const runnerGeo = new THREE.ShapeGeometry(runnerShape, 1);
    const uvAttr = runnerGeo.attributes.uv;
    const posAttr = runnerGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(i, (posAttr.getX(i) - 64.0) * 0.14, (posAttr.getY(i) - 7.0) * 0.18);
    }
    uvAttr.needsUpdate = true;

    const marbleGalleryMesh = new THREE.Mesh(runnerGeo, walnutRunnerMat);
    marbleGalleryMesh.rotation.set(-Math.PI / 2, 0, 0);
    marbleGalleryMesh.position.set(0, gfY + 0.028, 0);
    addStatic(marbleGalleryMesh);

    // Thin continuous crimson/burgundy linear perimeter inlay stripe flanked by brushed-brass hairlines along column line
    const inlayW = 0.12;
    const brassHairW = 0.026;
    for (const edge of ['zN', 'zS']) {
      const sign = edge === 'zN' ? -1 : 1;
      const inlayShape = new THREE.Shape();
      for (let i = 0; i < runnerSpine.length; i++) {
        const p = runnerSpine[i];
        if (i === 0) inlayShape.moveTo(p.x, -p[edge]);
        else inlayShape.lineTo(p.x, -p[edge]);
      }
      for (let i = runnerSpine.length - 1; i >= 0; i--) {
        const p = runnerSpine[i];
        inlayShape.lineTo(p.x, -(p[edge] + sign * inlayW));
      }
      inlayShape.closePath();
      const inlayMesh = new THREE.Mesh(new THREE.ShapeGeometry(inlayShape, 1), burgundyInlayMat);
      inlayMesh.rotation.set(-Math.PI / 2, 0, 0);
      inlayMesh.position.set(0, gfY + 0.0298, 0);
      addStatic(inlayMesh);

      const trimShape = new THREE.Shape();
      for (let i = 0; i < runnerSpine.length; i++) {
        const p = runnerSpine[i];
        if (i === 0) trimShape.moveTo(p.x, -(p[edge] + sign * inlayW));
        else trimShape.lineTo(p.x, -(p[edge] + sign * inlayW));
      }
      for (let i = runnerSpine.length - 1; i >= 0; i--) {
        const p = runnerSpine[i];
        trimShape.lineTo(p.x, -(p[edge] + sign * (inlayW + brassHairW)));
      }
      trimShape.closePath();
      const trimMesh = new THREE.Mesh(new THREE.ShapeGeometry(trimShape, 1), goldBandMat);
      trimMesh.rotation.set(-Math.PI / 2, 0, 0);
      trimMesh.position.set(0, gfY + 0.0302, 0);
      addStatic(trimMesh);
    }

    // Continuous crimson/burgundy linear perimeter inlay stripe along Central LUXE G North & South column lines (z = ±6.8, x = 64..104)
    const luxeInlayGeo = new THREE.PlaneGeometry(40.0, 0.13);
    const luxeBrassGeo = new THREE.PlaneGeometry(40.0, 0.026);
    for (const cz of [-6.8, 6.8]) {
      const band = new THREE.Mesh(luxeInlayGeo, burgundyInlayMat);
      band.rotation.set(-Math.PI / 2, 0, 0);
      band.position.set(84.0, gfY + 0.0298, cz);
      addStatic(band);
      for (const dz of [-0.078, 0.078]) {
        const hair = new THREE.Mesh(luxeBrassGeo, goldBandMat);
        hair.rotation.set(-Math.PI / 2, 0, 0);
        hair.position.set(84.0, gfY + 0.0302, cz + dz);
        addStatic(hair);
      }
    }

    // South Oval curved crimson/burgundy perimeter inlay arc tracing the South Oval column ring (rx=20.4, rz=13.7)
    {
      const sArcSteps = 22;
      const aStart = 0.14 * Math.PI * 2;
      const aEnd = 0.44 * Math.PI * 2;
      const sInlayShape = new THREE.Shape();
      for (let i = 0; i <= sArcSteps; i++) {
        const a = aStart + (i / sArcSteps) * (aEnd - aStart);
        const px = 138.0 + Math.cos(a) * 20.46;
        const py = -Math.sin(a) * 13.76;
        if (i === 0) sInlayShape.moveTo(px, py);
        else sInlayShape.lineTo(px, py);
      }
      for (let i = sArcSteps; i >= 0; i--) {
        const a = aStart + (i / sArcSteps) * (aEnd - aStart);
        sInlayShape.lineTo(138.0 + Math.cos(a) * 20.33, -Math.sin(a) * 13.63);
      }
      sInlayShape.closePath();
      const sInlayMesh = new THREE.Mesh(new THREE.ShapeGeometry(sInlayShape, 1), burgundyInlayMat);
      sInlayMesh.rotation.set(-Math.PI / 2, 0, 0);
      sInlayMesh.position.set(0, gfY + 0.0298, 0);
      addStatic(sInlayMesh);
    }

    // Creamy travertine glaze strip along the North boutique promenade directly fronting Chanel/M&S/ALDO (115.4..141.0)!
    const northGlaze = new THREE.Mesh(new THREE.PlaneGeometry(34.0, 5.4), internMaterial(travertineGlazeMat));
    northGlaze.rotation.set(-Math.PI / 2, 0, 0);
    northGlaze.position.set(128.0, gfY + 0.0265, -19.2);
    northGlaze.renderOrder = 3;
    northGlaze.castShadow = false;
    northGlaze.receiveShadow = false;
    group.add(northGlaze);

    for (const [px, pz, rw] of [
      [121.0, -18.8, 3.0],
      [128.5, -18.8, 3.2],
      [136.5, -19.0, 3.0]
    ]) {
      floorPoolQuads.push({ x: px, y: gfY + 0.0275, z: pz, w: rw, d: rw });
    }
  }

  // ==========================================================================
  // 3. REAL COLLIDED GF LUXE G & OVAL STRUCTURAL COLUMNS UPGRADED TO
  //    BRUSHED STAINLESS-PEWTER/TITANIUM w/ 4 BRUSHED-BRASS ACCENT RINGS
  //    (INCLUDING TOP CEILING-CAPITAL RING) & WHITE VEINED CALACATTA PLINTHS
  //    + SCULPTED WHITE & METALLIC-BRONZE PEBBLE SEATING PODS & LOW PLANTERS
  //    100% concentric with existing structural columns (ZERO phantom columns!)
  // ==========================================================================
  {
    const addChampagneColumn = (cx, cz, r, reflAngle = null) => {
      const colGrp = new THREE.Group();
      colGrp.position.set(cx, gfY, cz);
      group.add(colGrp);

      const plinthH = 0.36;
      const topH = ceilY - gfY + 0.02;
      // 4 horizontal brushed-brass accent rings (including top ceiling-capital ring!)
      const bandYs = [1.22, 2.48, 3.74, 5.14];
      const bandH = 0.072;
      const halfB = bandH * 0.5;

      const segRanges = [
        [plinthH, bandYs[0] - halfB],
        [bandYs[0] + halfB, bandYs[1] - halfB],
        [bandYs[1] + halfB, bandYs[2] - halfB],
        [bandYs[2] + halfB, bandYs[3] - halfB],
        [bandYs[3] + halfB, topH]
      ];
      for (const [y0, y1] of segRanges) {
        const segH = y1 - y0;
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(r, r, segH, 16, 1, true), titaniumColMat);
        seg.position.set(0, y0 + segH * 0.5, 0);
        addStatic(seg, colGrp);
      }

      for (let bi = 0; bi < bandYs.length; bi++) {
        const by = bandYs[bi];
        const isCapital = bi === bandYs.length - 1;
        const bRad = isCapital ? r + 0.004 : r - 0.008;
        const bHeight = isCapital ? bandH + 0.018 : bandH + 0.008;
        const gBand = new THREE.Mesh(new THREE.CylinderGeometry(bRad, bRad, bHeight, 16, 1, true), goldBandMat);
        gBand.position.set(0, by, 0);
        addStatic(gBand, colGrp);
      }

      const ceilGroove = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.006, r - 0.006, 0.018, 14, 1, true), matteBlackMat);
      ceilGroove.position.set(0, ceilY - gfY - 0.009, 0);
      addStatic(ceilGroove, colGrp);

      const plinthBody = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.028, r + 0.034, plinthH - 0.03, 16), veinedMarbleMat);
      plinthBody.position.set(0, 0.03 + (plinthH - 0.03) * 0.5, 0);
      const plinthCollar = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.010, r + 0.010, 0.018, 14, 1, true), matteBlackMat);
      plinthCollar.position.set(0, plinthH + 0.006, 0);
      addStatic(plinthBody, colGrp);
      addStatic(plinthCollar, colGrp);

      colAoQuads.push({ x: cx, y: gfY + 0.0315, z: cz, w: (r + 0.36) * 2, d: (r + 0.36) * 2 });

      if (reflAngle !== null) {
        const reflMesh = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.1, 2.35), internMaterial(colReflMat));
        reflMesh.rotation.set(-Math.PI / 2, 0, reflAngle);
        reflMesh.position.set(cx - Math.sin(reflAngle) * 1.48, gfY + 0.0294, cz - Math.cos(reflAngle) * 1.48);
        reflMesh.renderOrder = 3;
        reflMesh.castShadow = false;
        reflMesh.receiveShadow = false;
        group.add(reflMesh);
      }
    };

    // 6 Central LUXE G + 2 East LUXE G/Parkson + 3 West LUXE G/Rainforest real structural columns
    // (strictly concentric with mallArchitecture.js L3880-3888; [52.5, -15.8] intentionally omitted per R34 #694)
    const realLuxeColumns = [
      [20.5, -15.8, 0.515, null], [20.5, 15.8, 0.515, null],
      [52.5, 15.8, 0.515, null],
      [70.2, -6.8, 0.608, 0], [70.2, 6.8, 0.608, null],
      [85.0, -6.8, 0.608, 0], [85.0, 6.8, 0.608, null],
      [99.8, -6.8, 0.608, 0], [99.8, 6.8, 0.608, null],
      [162.8, -11.6, 0.515, null], [162.8, 11.6, 0.515, null]
    ];
    for (const [cx, cz, r, ra] of realLuxeColumns) {
      addChampagneColumn(cx, cz, r, ra);
    }

    // All 8 Real Oval GF structural columns (South-Arc 1..4 + North-Arc 5..8 including HERO POV-27 Col6 at 126.01, -11.08!)
    for (const colIdx of [1, 2, 3, 4, 5, 6, 7, 8]) {
      const a = ((colIdx + 0.5) / 10) * Math.PI * 2;
      const cx = 138.0 + Math.cos(a) * 20.4;
      const cz = Math.sin(a) * 13.7;
      addChampagneColumn(cx, cz, 0.622, colIdx === 6 ? 1.18 : null);
    }

    // 3B. Sculpted White & Metallic-Bronze Oval Pebble Seating Pods w/ Low Grey Rectangular Planters
    //     Strictly tucked along the z = ±6.8 column axis (ZERO circulation, escalator, lift, or threshold obstruction!)
    const pebbleMainGeo = new THREE.CylinderGeometry(0.54, 0.48, 0.42, 16);
    const pebbleTopCapGeo = new THREE.SphereGeometry(0.54, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const pebbleBronzeGeo = new THREE.CylinderGeometry(0.36, 0.32, 0.36, 14);
    const planterBoxGeo = new THREE.BoxGeometry(0.86, 0.40, 0.54);
    const planterSoilGeo = new THREE.BoxGeometry(0.76, 0.04, 0.44);
    const leafGeo = new THREE.PlaneGeometry(0.18, 0.54);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b241d', roughness: 0.92 });

    const pebblePods = [
      { x: 77.6, z: -6.8, rotY: 0.0 },
      { x: 92.4, z: -6.8, rotY: Math.PI },
      { x: 92.4, z: 6.8, rotY: 0.0 }
    ];
    for (const pod of pebblePods) {
      const pg = new THREE.Group();
      pg.position.set(pod.x, gfY, pod.z);
      pg.rotation.set(0, pod.rotY, 0);
      group.add(pg);

      // Sculpted oval glossy-white main pebble bench
      const wBody = new THREE.Mesh(pebbleMainGeo, pebbleWhiteMat);
      wBody.scale.set(1.55, 1.0, 0.88);
      wBody.position.set(-0.34, 0.21, 0);
      const wCrown = new THREE.Mesh(pebbleTopCapGeo, pebbleWhiteMat);
      wCrown.scale.set(1.55, 0.16, 0.88);
      wCrown.position.set(-0.34, 0.41, 0);
      addStatic(wBody, pg);
      addStatic(wCrown, pg);

      // Nested metallic-bronze oval pebble ottoman
      const bBody = new THREE.Mesh(pebbleBronzeGeo, pebbleBronzeMat);
      bBody.scale.set(1.28, 1.0, 0.86);
      bBody.position.set(0.56, 0.18, 0.16);
      addStatic(bBody, pg);

      // Low honed-grey rectangular stone planter with indoor tropical foliage
      const planter = new THREE.Mesh(planterBoxGeo, planterStoneMat);
      planter.position.set(0.84, 0.20, -0.22);
      const soil = new THREE.Mesh(planterSoilGeo, soilMat);
      soil.position.set(0.84, 0.39, -0.22);
      addStatic(planter, pg);
      addStatic(soil, pg);

      for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2 + 0.35;
        const leaf = new THREE.Mesh(leafGeo, foliageLeafMat);
        leaf.position.set(0.84 + Math.cos(ang) * 0.16, 0.64, -0.22 + Math.sin(ang) * 0.10);
        leaf.rotation.set(0.24 * Math.sin(ang), ang, 0.26 * Math.cos(ang));
        addStatic(leaf, pg);
      }

      colAoQuads.push({ x: pod.x, y: gfY + 0.0312, z: pod.z, w: 2.95, d: 1.55 });
    }
  }

  // ==========================================================================
  // 4. LUXE G MAIN CONCOURSE CEILING (x=60..160): CONTINUOUS RECESSED CHANNEL
  //    w/ SQUARE FLOATING BACKLIT GYPSUM COFFERS (WARM PERIMETER COVE + TWIN
  //    RECESSED DOWNLIGHTS), FLANKING LINEAR AC SLOT DIFFUSERS & 2 GLOWING
  //    GREEN '← KELUAR' EXIT SIGNS (y = 11.19..11.33m, ZERO void/sign clipping!)
  // ==========================================================================
  {
    // 4A. Continuous Recessed Ceiling Channel along Central LUXE G (x=62..108, z=0) + Flanking Linear AC Slot Diffusers
    const mainChannel = new THREE.Mesh(new THREE.BoxGeometry(46.0, 0.022, 3.30), ceilSlotMat);
    mainChannel.position.set(85.0, ceilY - 0.011, 0.0);
    addStatic(mainChannel);

    const flankAcFrameGeo = new THREE.BoxGeometry(42.0, 0.018, 0.14);
    const flankAcSlotGeo = new THREE.BoxGeometry(41.8, 0.022, 0.038);
    for (const fz of [-2.05, 2.05]) {
      const fFrame = new THREE.Mesh(flankAcFrameGeo, whiteTrimMat);
      fFrame.position.set(85.0, ceilY - 0.009, fz);
      const fSlot = new THREE.Mesh(flankAcSlotGeo, acDarkSlotMat);
      fSlot.position.set(85.0, ceilY - 0.014, fz);
      addStatic(fFrame);
      addStatic(fSlot);
    }

    // Shared geometry cache for square floating backlit gypsum coffers (warm perimeter cove + centered twin recessed downlights)
    const cofferPinTrimGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.014, 8, 1, true);
    const cofferPinLensGeo = new THREE.CircleGeometry(0.056, 8);
    const cofferGeoCache = new Map();
    const getCofferGeos = (size, depth) => {
      const key = `${size}:${depth}`;
      if (!cofferGeoCache.has(key)) {
        const coveW = size + 0.08;
        cofferGeoCache.set(key, {
          panel: new THREE.BoxGeometry(size, depth, size),
          coveX: new THREE.BoxGeometry(coveW, 0.026, 0.042),
          coveZ: new THREE.BoxGeometry(0.042, 0.026, coveW)
        });
      }
      return cofferGeoCache.get(key);
    };

    const addFloatingCoffer = (cx, cz, size, depth = 0.13) => {
      const cg = new THREE.Group();
      cg.position.set(cx, ceilY - depth * 0.5 - 0.01, cz);
      group.add(cg);

      const geos = getCofferGeos(size, depth);
      const panel = new THREE.Mesh(geos.panel, cofferGypsumMat);
      addStatic(panel, cg);

      // Warm perimeter backlit cove strips around all 4 edges
      for (const s of [-1, 1]) {
        const cxStrip = new THREE.Mesh(geos.coveX, softCoveLedMat);
        cxStrip.position.set(0, depth * 0.5 - 0.012, s * (size * 0.5 + 0.022));
        const czStrip = new THREE.Mesh(geos.coveZ, softCoveLedMat);
        czStrip.position.set(s * (size * 0.5 + 0.022), depth * 0.5 - 0.012, 0);
        addStatic(cxStrip, cg);
        addStatic(czStrip, cg);
      }

      // Centered twin recessed downlights
      const dlOff = size * 0.16;
      for (const dx of [-dlOff, dlOff]) {
        const dTrim = new THREE.Mesh(cofferPinTrimGeo, softPinTrimMat);
        dTrim.position.set(dx, -depth * 0.5 - 0.004, 0);
        const dLens = new THREE.Mesh(cofferPinLensGeo, warmLedMat);
        dLens.rotation.set(Math.PI / 2, 0, 0);
        dLens.position.set(dx, -depth * 0.5 - 0.012, 0);
        addStatic(dTrim, cg);
        addStatic(dLens, cg);
      }
    };

    // 7 Central LUXE G spine square floating backlit gypsum coffers (x=65.6..104.0, z=0)
    for (const cx of [65.6, 72.0, 78.4, 84.8, 91.2, 97.6, 104.0]) {
      addFloatingCoffer(cx, 0.0, 2.65, 0.13);
    }
    // North LUXE G side gallery coffers (z=-12.6) + South LUXE G side gallery coffers (z=+11.2, skipping Valet Hall x=76..83!)
    for (const cx of [65.6, 72.0, 78.4, 84.8, 91.2, 97.6]) {
      addFloatingCoffer(cx, -12.6, 2.15, 0.11);
    }
    for (const cx of [65.6, 72.0, 88.0, 94.4]) {
      addFloatingCoffer(cx, 11.2, 2.15, 0.11);
    }
    // North & South Oval Gallery coffers (strictly outside ovalVoid rz=12.8 & clear of KELUAR signs at x=123.6, 134.8!)
    for (const cx of [119.4, 127.6, 131.6, 138.6]) {
      addFloatingCoffer(cx, -17.4, 2.10, 0.11);
    }
    for (const cx of [119.4, 125.6, 131.8, 138.0, 144.2]) {
      addFloatingCoffer(cx, 17.4, 2.10, 0.11);
    }

    // Recessed architectural shadow slots & soft warm cove along North gallery ceiling (115.4..141.0)
    const ceilSlot = new THREE.Mesh(new THREE.BoxGeometry(25.6, 0.022, 0.055), ceilSlotMat);
    ceilSlot.position.set(128.2, ceilY - 0.011, -18.8);
    const northCove = new THREE.Mesh(new THREE.BoxGeometry(25.6, 0.028, 0.042), softCoveLedMat);
    northCove.position.set(128.2, ceilY - 0.018, -19.1);
    const centralSlot = new THREE.Mesh(new THREE.BoxGeometry(34.5, 0.022, 0.06), ceilSlotMat);
    centralSlot.position.set(84.5, ceilY - 0.011, -14.8);
    addStatic(ceilSlot);
    addStatic(northCove);
    addStatic(centralSlot);

    const pinTrimGeo = new THREE.CylinderGeometry(0.066, 0.066, 0.014, 8, 1, true);
    const pinLensGeo = new THREE.CircleGeometry(0.052, 8);
    const pinHaloGeo = new THREE.PlaneGeometry(0.72, 0.72);
    const pinSpots = [
      // Central LUXE G
      [74.0, -11.0], [84.5, -11.0], [95.0, -11.0],
      [78.0, 2.0], [92.0, 2.0],
      // North LUXE G -> Oval Gallery (directly overhead in POV-27!)
      [118.4, -17.6], [118.4, -14.0],
      [122.4, -18.4], [122.4, -15.2], [122.4, -12.4],
      [126.8, -18.4], [126.8, -15.4], [126.8, -12.8],
      [131.4, -18.4], [131.4, -15.6],
      [136.0, -18.4], [136.0, -15.6]
    ];
    for (const [px, pz] of pinSpots) {
      const trim = new THREE.Mesh(pinTrimGeo, softPinTrimMat);
      trim.position.set(px, ceilY - 0.007, pz);
      const lens = new THREE.Mesh(pinLensGeo, warmLedMat);
      lens.rotation.set(Math.PI / 2, 0, 0);
      lens.position.set(px, ceilY - 0.016, pz);
      const halo = new THREE.Mesh(pinHaloGeo, warmHaloMat);
      halo.rotation.set(Math.PI / 2, 0, 0);
      halo.position.set(px, ceilY - 0.004, pz);
      addStatic(trim);
      addStatic(lens);
      addStatic(halo);
    }

    const acFrameGeo = new THREE.BoxGeometry(1.42, 0.018, 0.14);
    const acLouverGeo = new THREE.BoxGeometry(1.36, 0.022, 0.018);
    for (const [ax, az] of [
      [120.8, -15.0],
      [124.2, -16.8],
      [127.8, -16.0],
      [88.0, -11.0]
    ]) {
      const acGrp = new THREE.Group();
      acGrp.position.set(ax, ceilY - 0.009, az);
      const frame = new THREE.Mesh(acFrameGeo, whiteTrimMat);
      addStatic(frame, acGrp);
      for (const lz of [-0.040, 0, 0.040]) {
        const slot = new THREE.Mesh(acLouverGeo, acDarkSlotMat);
        slot.position.set(0, -0.004, lz);
        addStatic(slot, acGrp);
      }
      group.add(acGrp);
    }

    // 2 Double-Sided Glowing Green Malaysian '← KELUAR' Hanging Exit Signs overhead along North gallery!
    const keluarMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#ffffff',
      emissiveMap: keluarTex,
      emissiveIntensity: 0.96,
      roughness: 0.24
    });
    const keluarRimMat = new THREE.MeshStandardMaterial({ color: '#065f46', roughness: 0.35, metalness: 0.3 });
    const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, 1.0, 6);

    const keluarDefs = [
      { x: 123.6, z: -18.1, y: ceilY - 0.62, w: 0.92, h: 0.32 },
      { x: 134.8, z: -18.0, y: ceilY - 0.58, w: 0.90, h: 0.31 }
    ];
    for (const kd of keluarDefs) {
      const kg = new THREE.Group();
      kg.position.set(kd.x, kd.y, kd.z);
      kg.rotation.set(0, Math.PI * 0.5, 0);
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(kd.w, kd.h, 0.068),
        [keluarRimMat, keluarRimMat, keluarRimMat, keluarRimMat, keluarMat, keluarMat]
      );
      addStatic(box, kg);

      const rodH = Math.max(0.08, ceilY - (kd.y + kd.h * 0.5));
      for (const rx of [-kd.w * 0.34, kd.w * 0.34]) {
        const rod = new THREE.Mesh(rodGeo, mirrorChromeMat);
        rod.scale.set(1, rodH, 1);
        rod.position.set(rx, kd.h * 0.5 + rodH * 0.5, 0);
        addStatic(rod, kg);
      }
      group.add(kg);
    }
  }

  // ==========================================================================
  // 5. FLUSH NORTH PERIMETER BOUTIQUE #1: REAL LOT G330 'CHANEL'
  //    Strictly 1:1 inside mallLayout.js G330 [115.40..122.40]: x = 115.42..122.38!
  //    East of nw-up-1 (xEnd=114.5) -> ZERO escalator occlusion in POV-27!
  //    Recessed depth 1.26m (z = -21.82..-23.08, 12cm cleanly IN FRONT of
  //    mallArchitecture.js @ -23.20 -> ZERO stray legacy mullions poking through!)
  // ==========================================================================
  {
    const xMin = 115.42;
    const xMax = 122.38;
    const totalW = xMax - xMin; // 6.96m
    const cx = (xMin + xMax) * 0.5; // 118.90
    const zFront = -21.82;
    const interiorDepth = 1.26;
    const portalH = 3.68;
    const fasciaBot = 3.68;
    const fasciaTop = 4.96;

    const chGrp = new THREE.Group();
    chGrp.position.set(cx, gfY, zFront);
    group.add(chGrp);

    // 5A. Clean Upper Cream-White Fascia w/ Crisp Backlit Obsidian 'C H A N E L'
    const chFasciaMat = new THREE.MeshStandardMaterial({
      map: chanelFasciaTex,
      emissive: '#ffffff',
      emissiveMap: chanelFasciaGlowTex,
      emissiveIntensity: 0.55,
      roughness: 0.36,
      metalness: 0.04
    });
    const whiteFasciaBox = new THREE.Mesh(
      new THREE.BoxGeometry(totalW, fasciaTop - fasciaBot, 0.38),
      [whiteTrimMat, whiteTrimMat, whiteTrimMat, glossBlackMat, chFasciaMat, whiteTrimMat]
    );
    whiteFasciaBox.position.set(0, (fasciaBot + fasciaTop) * 0.5, -0.19);
    addStatic(whiteFasciaBox, chGrp);

    const chCrown = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.04, 0.38, 0.52), creamFasciaMat);
    chCrown.position.set(0, fasciaTop + 0.19, -0.26);
    addStatic(chCrown, chGrp);

    const chTransom = new THREE.Mesh(new THREE.BoxGeometry(totalW, 0.16, 0.42), glossBlackMat);
    chTransom.position.set(0, portalH - 0.08, -0.21);
    addStatic(chTransom, chGrp);

    // 5B. Sleek West Gloss-Black Jamb + Hero East Beveled Backlit Editorial Portrait Lightbox (120.72..122.38!)
    const westJambW = 0.36;
    const lbW = 1.66;
    const lbH = 3.24;
    const lbCy = 0.18 + lbH * 0.5;
    const frameThick = 0.095;
    const chanelPortraitMat = new THREE.MeshStandardMaterial({
      color: '#dcd6d0',
      map: chanelPortraitTex,
      emissive: '#fff9f4',
      emissiveMap: chanelPortraitTex,
      emissiveIntensity: 0.46,
      roughness: 0.20,
      metalness: 0.04
    });

    const westJamb = new THREE.Mesh(new THREE.BoxGeometry(westJambW, portalH, interiorDepth), glossBlackMat);
    westJamb.position.set(-totalW * 0.5 + westJambW * 0.5, portalH * 0.5, -interiorDepth * 0.5);
    addStatic(westJamb, chGrp);

    {
      const bayCx = totalW * 0.5 - lbW * 0.5; // +2.65 -> world 121.55 (120.72..122.38)
      const lbBody = new THREE.Mesh(new THREE.BoxGeometry(lbW, portalH, interiorDepth), glossBlackMat);
      lbBody.position.set(bayCx, portalH * 0.5, -interiorDepth * 0.5);
      addStatic(lbBody, chGrp);

      const fTop = new THREE.Mesh(new THREE.BoxGeometry(lbW - 0.04, frameThick, 0.06), bevelGraphiteMat);
      fTop.position.set(bayCx, lbCy + lbH * 0.5 + frameThick * 0.4, 0.01);
      const fBot = new THREE.Mesh(new THREE.BoxGeometry(lbW - 0.04, 0.16, 0.06), bevelGraphiteMat);
      fBot.position.set(bayCx, 0.08, 0.01);
      const fL = new THREE.Mesh(new THREE.BoxGeometry(frameThick, lbH + 0.20, 0.06), bevelGraphiteMat);
      fL.position.set(bayCx - lbW * 0.5 + frameThick * 0.5 + 0.02, lbCy, 0.01);
      const fR = new THREE.Mesh(new THREE.BoxGeometry(frameThick, lbH + 0.20, 0.06), bevelGraphiteMat);
      fR.position.set(bayCx + lbW * 0.5 - frameThick * 0.5 - 0.02, lbCy, 0.01);
      addStatic(fTop, chGrp);
      addStatic(fBot, chGrp);
      addStatic(fL, chGrp);
      addStatic(fR, chGrp);

      const portraitPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(lbW - frameThick * 2.25, lbH - 0.02),
        chanelPortraitMat
      );
      portraitPlane.position.set(bayCx, lbCy, 0.022);
      addStatic(portraitPlane, chGrp);
    }

    // 5C. Recessed Gloss-Black Chanel Beauté Interior spanning open portal (4.94m wide: world 115.78..120.72!)
    const openW = totalW - westJambW - lbW; // 4.94m
    const openCx = (-totalW * 0.5 + westJambW + (totalW * 0.5 - lbW)) * 0.5; // -0.65 (world 118.25)
    const chFloor = new THREE.Mesh(new THREE.PlaneGeometry(openW + 0.1, interiorDepth), glossBlackMat);
    chFloor.rotation.set(-Math.PI / 2, 0, 0);
    chFloor.position.set(openCx, 0.029, -interiorDepth * 0.5);
    addStatic(chFloor, chGrp);

    const chIntCeil = new THREE.Mesh(new THREE.BoxGeometry(openW + 0.1, 0.10, interiorDepth), glossBlackMat);
    chIntCeil.position.set(openCx, portalH - 0.05, -interiorDepth * 0.5);
    addStatic(chIntCeil, chGrp);

    const chRearWall = new THREE.Mesh(new THREE.BoxGeometry(openW + 0.2, portalH, 0.14), darkCharcoalInteriorMat);
    chRearWall.position.set(openCx, portalH * 0.5, -interiorDepth + 0.07);
    addStatic(chRearWall, chGrp);

    const chSpotGeo = new THREE.CircleGeometry(0.050, 8);
    for (const sx of [openCx - 1.55, openCx, openCx + 1.55]) {
      for (const sz of [-0.36, -0.88]) {
        const sp = new THREE.Mesh(chSpotGeo, warmLedMat);
        sp.rotation.set(Math.PI / 2, 0, 0);
        sp.position.set(sx, portalH - 0.105, sz);
        addStatic(sp, chGrp);
      }
    }

    // Illuminated perfume & skincare wall niches cleanly inside G330 open bay (East niche directly in POV-27 left foreground!)
    const shelfGeo = new THREE.BoxGeometry(1.36, 0.024, 0.22);
    const shelfLedGeo = new THREE.BoxGeometry(1.30, 0.014, 0.020);
    const bottleRectGeo = new THREE.BoxGeometry(0.068, 0.13, 0.048);
    const bottleCylGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.12, 6);
    const capMiniGeo = new THREE.BoxGeometry(0.042, 0.044, 0.042);
    const amberPerfMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', emissive: '#5c3c08', emissiveIntensity: 0.25, roughness: 0.14, metalness: 0.18 });
    const blushPerfMat = new THREE.MeshStandardMaterial({ color: '#f3b7c2', emissive: '#592330', emissiveIntensity: 0.20, roughness: 0.16, metalness: 0.12 });

    for (const nx of [openCx - 1.52, openCx + 1.52]) {
      const nFrame = new THREE.Mesh(new THREE.BoxGeometry(1.54, 2.68, 0.10), glossBlackMat);
      nFrame.position.set(nx, 1.84, -interiorDepth + 0.16);
      addStatic(nFrame, chGrp);
      for (const dx of [-0.70, 0.70]) {
        const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.020, 2.48, 0.020), softCoveLedMat);
        vLed.position.set(nx + dx, 1.84, -interiorDepth + 0.22);
        addStatic(vLed, chGrp);
      }
      for (let sh = 0; sh < 4; sh++) {
        const sy = 1.06 + sh * 0.48;
        const shelf = new THREE.Mesh(shelfGeo, smokedGlassShelfMat);
        shelf.position.set(nx, sy, -interiorDepth + 0.28);
        const sLed = new THREE.Mesh(shelfLedGeo, softCoveLedMat);
        sLed.position.set(nx, sy - 0.018, -interiorDepth + 0.23);
        addStatic(shelf, chGrp);
        addStatic(sLed, chGrp);

        for (let b = 0; b < 5; b++) {
          const bx = nx - 0.48 + b * 0.24;
          const bMat = b % 3 === 0 ? crimsonLacquerMat : b % 3 === 1 ? amberPerfMat : blushPerfMat;
          const flacon = new THREE.Mesh(b % 2 === 0 ? bottleRectGeo : bottleCylGeo, bMat);
          flacon.position.set(bx, sy + 0.08, -interiorDepth + 0.28);
          const cap = new THREE.Mesh(capMiniGeo, glossBlackMat);
          cap.position.set(bx, sy + 0.155, -interiorDepth + 0.28);
          addStatic(flacon, chGrp);
          addStatic(cap, chGrp);
        }
      }
    }

    // Centered crimson lacquer accent & tilted makeup tester island counter inside G330!
    const crimsonPanel = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.56, 0.07), crimsonLacquerMat);
    crimsonPanel.position.set(openCx, 2.25, -interiorDepth + 0.18);
    const warmAccentLip = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.028, 0.04), softCoveLedMat);
    warmAccentLip.position.set(openCx, 2.56, -interiorDepth + 0.19);
    addStatic(crimsonPanel, chGrp);
    addStatic(warmAccentLip, chGrp);

    const counterCx = openCx + 0.48; // Shifted slightly East so tilted lipstick bar shines right beside East portrait in POV-27!
    const counterW = 1.96;
    const counterBase = new THREE.Mesh(new THREE.BoxGeometry(counterW, 0.80, 0.56), glossBlackMat);
    counterBase.position.set(counterCx, 0.40, -0.58);
    const counterKick = new THREE.Mesh(new THREE.BoxGeometry(counterW + 0.02, 0.08, 0.52), bevelGraphiteMat);
    counterKick.position.set(counterCx, 0.05, -0.58);
    addStatic(counterBase, chGrp);
    addStatic(counterKick, chGrp);

    const deckGrp = new THREE.Group();
    deckGrp.position.set(counterCx, 0.90, -0.56);
    deckGrp.rotation.set(-0.28, 0, 0);
    chGrp.add(deckGrp);

    const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.06, 0.05, 0.52), glossBlackMat);
    const deckRimLed = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.10, 0.018, 0.022), softCoveLedMat);
    deckRimLed.position.set(0, 0.032, 0.24);
    addStatic(deckPlate, deckGrp);
    addStatic(deckRimLed, deckGrp);

    const lipBaseGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.068, 6);
    const lipTipGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.036, 6);
    const lipColors = ['#b91c1c', '#dc2626', '#e11d48', '#be185d', '#f43f5e', '#9f1239'];
    const lipMats = lipColors.map((hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22, metalness: 0.08 }));
    const goldTubeMat = new THREE.MeshStandardMaterial({ color: '#dfc068', roughness: 0.22, metalness: 0.85 });

    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 8; i++) {
        const lx = -0.78 + i * 0.13;
        const lz = -0.11 + row * 0.14;
        const tube = new THREE.Mesh(lipBaseGeo, i % 3 === 0 ? goldTubeMat : glossBlackMat);
        tube.position.set(lx, 0.058, lz);
        const tip = new THREE.Mesh(lipTipGeo, lipMats[(i + row * 2) % lipMats.length]);
        tip.position.set(lx, 0.104, lz);
        addStatic(tube, deckGrp);
        addStatic(tip, deckGrp);
      }
    }

    const mirrorStand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.03), glossBlackMat);
    mirrorStand.position.set(0.68, 0.20, -0.04);
    mirrorStand.rotation.set(0.18, -0.16, 0);
    const mirrorFace = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.30), mirrorChromeMat);
    mirrorFace.rotation.set(0.18, -0.16, 0);
    mirrorFace.position.set(0.685, 0.20, -0.02);
    addStatic(mirrorStand, deckGrp);
    addStatic(mirrorFace, deckGrp);

    wallAoQuads.push({ x: cx, y: gfY + 0.0315, z: zFront + 0.18, w: totalW + 0.2, d: 0.56, rotY: 0 });
  }

  // ==========================================================================
  // 6. FLUSH NORTH PERIMETER BOUTIQUE #2: REAL LOT G332-G336 'MARKS & SPENCER'
  //    Strictly 1:1 inside mallLayout.js G332-G336 [122.52..134.80]: x = 122.54..134.78!
  //    vitDepth = 1.52m (z = -21.54..-23.06 -> 14cm cleanly IN FRONT of
  //    mallArchitecture.js @ -23.20 -> ZERO stray legacy poles poking through!).
  //    2-Zone AAA Flagship dressed end-to-end:
  //      - West Hero Glass Showcase (122.72..129.80 — DEAD CENTER IN POV-27!):
  //        4 sculpted 3D dressed mannequins, sunlit high-fashion lookbook backdrop & glass decal
  //      - East Luminous Open Boutique Portal (129.80..134.20): oak/brass backlit knitwear
  //        shelving, folded apparel table, brass hanging coat rack & dressed mannequin #5!
  // ==========================================================================
  {
    const xMin = 122.54;
    const xMax = 134.78;
    const totalW = xMax - xMin; // 12.24m
    const cx = (xMin + xMax) * 0.5; // 128.66
    const zCorner = -21.54; // Proud 28cm architectural corner fascia return (still |z| >= 21.54!)
    const vitDepth = 1.52;
    const fasBot = 3.68;
    const fasTop = 4.96;
    const fasH = fasTop - fasBot;

    // Local X layout across [-6.12 .. +6.12] (world [122.54 .. 134.78]):
    const lxLeftEnd = -totalW * 0.5 + 0.18;  // -5.94 (world 122.72)
    const lxSplit = 1.14;                    // +1.14 (world 129.80)
    const lxRightEnd = totalW * 0.5 - 0.58;  // +5.54 (world 134.20)
    const westVitW = lxSplit - lxLeftEnd;    // 7.08m
    const westVitCx = (lxLeftEnd + lxSplit) * 0.5;
    const portalW = lxRightEnd - lxSplit;    // 4.40m
    const portalCx = (lxSplit + lxRightEnd) * 0.5;

    const msGrp = new THREE.Group();
    msGrp.position.set(cx, gfY, zCorner);
    group.add(msGrp);

    const msShortMat = new THREE.MeshStandardMaterial({
      map: msShortTex,
      emissive: '#ffffff',
      emissiveMap: msShortGlowTex,
      emissiveIntensity: 0.80,
      roughness: 0.40,
      metalness: 0.04
    });
    const msLongMat = new THREE.MeshStandardMaterial({
      map: msLongTex,
      emissive: '#ffffff',
      emissiveMap: msLongGlowTex,
      emissiveIntensity: 0.82,
      roughness: 0.40,
      metalness: 0.04
    });

    // Main cream-white upper fascia (South face = M&S / PASAR RAYA / MARKS & SPENCER; West corner face = M&S!)
    const msFascia = new THREE.Mesh(
      new THREE.BoxGeometry(totalW, fasH, 0.56),
      [creamFasciaMat, msShortMat, creamFasciaMat, creamFasciaMat, msLongMat, creamFasciaMat]
    );
    msFascia.position.set(0, fasBot + fasH * 0.5, -0.28);
    addStatic(msFascia, msGrp);

    const msTopCove = new THREE.Mesh(new THREE.BoxGeometry(totalW - 0.1, 0.045, 0.06), softCoveLedMat);
    msTopCove.position.set(0, fasTop + 0.025, -0.04);
    const msCrown = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.04, 0.38, 0.64), creamFasciaMat);
    msCrown.position.set(0, fasTop + 0.19, -0.32);
    addStatic(msTopCove, msGrp);
    addStatic(msCrown, msGrp);

    // Continuous solid rear backing wall strictly at localZ = -1.48 (world z = -23.02, 18cm IN FRONT of mallArchitecture @ -23.20!)
    const msSolidBack = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.04, fasTop, 0.12), creamFasciaMat);
    msSolidBack.position.set(0, fasTop * 0.5, -vitDepth + 0.04);
    addStatic(msSolidBack, msGrp);

    // Outer West & East cream architectural end piers
    const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, fasBot, vitDepth), creamFasciaMat);
    leftPost.position.set(-totalW * 0.5 + 0.09, fasBot * 0.5, -vitDepth * 0.5);
    const entPierR = new THREE.Mesh(new THREE.BoxGeometry(0.58, fasTop, vitDepth), creamFasciaMat);
    entPierR.position.set(totalW * 0.5 - 0.29, fasTop * 0.5, -vitDepth * 0.5);
    addStatic(leftPost, msGrp);
    addStatic(entPierR, msGrp);

    // Slim black-anodized glass-edge mullion cleanly dividing West Showcase & East Open Portal
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.075, fasBot, 0.09), matteBlackMat);
    mullion.position.set(lxSplit, fasBot * 0.5, -0.045);
    addStatic(mullion, msGrp);

    const msBackdropMat = new THREE.MeshStandardMaterial({
      map: msBackdropTex,
      emissive: '#fff2d8',
      emissiveMap: msBackdropTex,
      emissiveIntensity: 0.30,
      roughness: 0.38
    });
    const oakShelfMat = new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.42, metalness: 0.06 });
    const brassRackMat = new THREE.MeshStandardMaterial({ color: '#d7b46a', roughness: 0.24, metalness: 0.84 });
    const trackSpotGeo = new THREE.CircleGeometry(0.056, 8);

    // Shared mannequin geometry & luxury British autumn wardrobe materials
    const mGeos = {
      standBase: new THREE.CylinderGeometry(0.18, 0.19, 0.03, 10),
      trouserLeg: new THREE.CylinderGeometry(0.064, 0.052, 0.88, 8),
      hips: new THREE.CylinderGeometry(0.135, 0.155, 0.22, 10),
      blazerTorso: new THREE.CylinderGeometry(0.165, 0.140, 0.54, 10),
      calf: new THREE.CylinderGeometry(0.034, 0.026, 0.42, 6),
      midiSkirt: new THREE.CylinderGeometry(0.125, 0.22, 0.68, 10),
      fittedTorso: new THREE.CylinderGeometry(0.155, 0.115, 0.48, 10),
      shoulders: new THREE.SphereGeometry(0.195, 8, 6),
      arm: new THREE.CylinderGeometry(0.036, 0.028, 0.52, 6),
      neck: new THREE.CylinderGeometry(0.046, 0.052, 0.11, 8),
      head: new THREE.SphereGeometry(0.102, 10, 8),
      toteBag: new THREE.BoxGeometry(0.24, 0.22, 0.10),
      bagHandle: new THREE.TorusGeometry(0.065, 0.012, 5, 10, Math.PI)
    };
    const mHeadMat = new THREE.MeshStandardMaterial({ color: '#ece5d9', roughness: 0.36 });
    const mSkinMat = new THREE.MeshStandardMaterial({ color: '#e2d2be', roughness: 0.40 });
    const mOliveMat = new THREE.MeshStandardMaterial({ color: '#555037', roughness: 0.58 });
    const mEspressoMat = new THREE.MeshStandardMaterial({ color: '#392519', roughness: 0.52 });
    const mCamelMat = new THREE.MeshStandardMaterial({ color: '#b28e64', roughness: 0.54 });
    const mCreamLinenMat = new THREE.MeshStandardMaterial({ color: '#e8e0d2', roughness: 0.48 });
    const mSandMat = new THREE.MeshStandardMaterial({ color: '#d2c2aa', roughness: 0.50 });
    const mIvoryBagMat = new THREE.MeshStandardMaterial({ color: '#eeeae0', roughness: 0.34 });
    const mNavyMat = new THREE.MeshStandardMaterial({ color: '#24344d', roughness: 0.54 });
    const mBurgundyMat = new THREE.MeshStandardMaterial({ color: '#7c2d3a', roughness: 0.52 });

    // West Full-Height Frameless Glass Display Vitrine (122.72..129.80 — hero showcase in POV-27!)
    {
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(westVitW, 0.09, vitDepth - 0.08),
        [matteBlackMat, matteBlackMat, msWoodFloorMat, matteBlackMat, matteBlackMat, matteBlackMat]
      );
      deck.position.set(westVitCx, 0.045, -(vitDepth - 0.08) * 0.5);
      const ceil = new THREE.Mesh(new THREE.BoxGeometry(westVitW, 0.08, vitDepth - 0.08), whiteTrimMat);
      ceil.position.set(westVitCx, fasBot - 0.04, -(vitDepth - 0.08) * 0.5);
      const bRail = new THREE.Mesh(new THREE.BoxGeometry(westVitW, 0.056, 0.046), matteBlackMat);
      bRail.position.set(westVitCx, 0.036, -0.024);
      const tRail = new THREE.Mesh(new THREE.BoxGeometry(westVitW, 0.042, 0.046), matteBlackMat);
      tRail.position.set(westVitCx, fasBot - 0.021, -0.024);
      const ledBar = new THREE.Mesh(new THREE.BoxGeometry(westVitW - 0.24, 0.020, 0.040), softCoveLedMat);
      ledBar.position.set(westVitCx, fasBot - 0.085, -0.22);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(westVitW - 0.06, fasBot - 0.14), msBackdropMat);
      back.position.set(westVitCx, 0.08 + (fasBot - 0.14) * 0.5, -vitDepth + 0.115);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(westVitW - 0.08, fasBot - 0.10), clearGlassSheenMat);
      glass.position.set(westVitCx, 0.06 + (fasBot - 0.10) * 0.5, -0.020);
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 0.38), glassDecalMat);
      decal.position.set(westVitCx, 1.16, -0.010);
      addStatic(deck, msGrp);
      addStatic(ceil, msGrp);
      addStatic(bRail, msGrp);
      addStatic(tRail, msGrp);
      addStatic(ledBar, msGrp);
      addStatic(back, msGrp);
      addStatic(glass, msGrp);
      addStatic(decal, msGrp);
      for (let i = 0; i < 4; i++) {
        const sp = new THREE.Mesh(trackSpotGeo, warmLedMat);
        sp.rotation.set(Math.PI / 2, 0, 0);
        const sx = westVitCx - westVitW * 0.38 + (i / 3) * (westVitW * 0.76);
        sp.position.set(sx, fasBot - 0.085, -0.62);
        addStatic(sp, msGrp);
      }
    }

    // 5 Sculpted 3D Dressed Mannequins: 4 in West Hero Showcase + 1 welcoming inside East Portal
    const mannequinSpecs = [
      { lx: westVitCx - 2.40, lz: -0.70, rotY: -0.22, style: 'trousers', topMat: mOliveMat, bottomMat: mCreamLinenMat },
      { lx: westVitCx - 0.82, lz: -0.82, rotY: -0.28, style: 'dress',    dressMat: mEspressoMat, bagMat: mIvoryBagMat },
      { lx: westVitCx + 0.80, lz: -0.72, rotY: -0.26, style: 'dress',    topMat: mCamelMat, bottomMat: mCreamLinenMat },
      { lx: westVitCx + 2.38, lz: -0.80, rotY: -0.34, style: 'dress',    topMat: mCreamLinenMat, bottomMat: mSandMat, bagMat: mEspressoMat },
      { lx: lxSplit + 0.78,   lz: -0.68, rotY: -0.32, style: 'trousers', topMat: mNavyMat, bottomMat: mCreamLinenMat }
    ];
    for (const ms of mannequinSpecs) {
      const m = createDressedMannequin(THREE, mGeos, {
        ...ms,
        headMat: mHeadMat,
        skinMat: mSkinMat,
        standMat: matteBlackMat
      });
      m.position.set(ms.lx, 0.09, ms.lz);
      msGrp.add(m);
    }

    // East Luminous Open Boutique Portal (129.80..134.20 — warm oak parquet, backlit oak/brass fashion shelving, table & coat rack!)
    const entFloor = new THREE.Mesh(new THREE.PlaneGeometry(portalW, vitDepth - 0.08), msWoodFloorMat);
    entFloor.rotation.set(-Math.PI / 2, 0, 0);
    entFloor.position.set(portalCx, 0.029, -(vitDepth - 0.08) * 0.5);
    const entCeil = new THREE.Mesh(new THREE.BoxGeometry(portalW, 0.08, vitDepth - 0.08), whiteTrimMat);
    entCeil.position.set(portalCx, fasBot - 0.04, -(vitDepth - 0.08) * 0.5);
    const entLed = new THREE.Mesh(new THREE.BoxGeometry(portalW - 0.24, 0.022, 0.045), softCoveLedMat);
    entLed.position.set(portalCx, fasBot - 0.086, -0.35);
    const entBackPanel = new THREE.Mesh(new THREE.PlaneGeometry(portalW - 0.08, fasBot - 0.14), msBackdropMat);
    entBackPanel.position.set(portalCx, 0.08 + (fasBot - 0.14) * 0.5, -vitDepth + 0.115);
    addStatic(entFloor, msGrp);
    addStatic(entCeil, msGrp);
    addStatic(entLed, msGrp);
    addStatic(entBackPanel, msGrp);
    for (const dx of [-1.20, 0.0, 1.20]) {
      const sp = new THREE.Mesh(trackSpotGeo, warmLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(portalCx + dx, fasBot - 0.086, -0.78);
      addStatic(sp, msGrp);
    }

    // Backlit Oak & Brushed-Brass Apparel Wall Unit inside East Portal
    const shelfUnitCx = portalCx + 0.22;
    const shelfUnitW = 2.68;
    const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(shelfUnitW, 2.86, 0.06), creamFasciaMat);
    shelfBack.position.set(shelfUnitCx, 1.56, -vitDepth + 0.17);
    addStatic(shelfBack, msGrp);
    for (const sOff of [-shelfUnitW * 0.48, 0, shelfUnitW * 0.48]) {
      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.036, 2.86, 0.30), brassRackMat);
      upright.position.set(shelfUnitCx + sOff, 1.56, -vitDepth + 0.31);
      addStatic(upright, msGrp);
    }
    const knitMats = [mCreamLinenMat, mCamelMat, mOliveMat, mNavyMat, mSandMat, mBurgundyMat];
    const foldGeo = new THREE.BoxGeometry(0.30, 0.13, 0.24);
    const msShelfGeo = new THREE.BoxGeometry(shelfUnitW - 0.04, 0.036, 0.30);
    const msShelfLedGeo = new THREE.BoxGeometry(shelfUnitW - 0.10, 0.016, 0.022);
    for (let sh = 0; sh < 4; sh++) {
      const sy = 0.92 + sh * 0.52;
      const shBoard = new THREE.Mesh(msShelfGeo, oakShelfMat);
      shBoard.position.set(shelfUnitCx, sy, -vitDepth + 0.32);
      const shGlow = new THREE.Mesh(msShelfLedGeo, softCoveLedMat);
      shGlow.position.set(shelfUnitCx, sy - 0.026, -vitDepth + 0.24);
      addStatic(shBoard, msGrp);
      addStatic(shGlow, msGrp);
      for (let col = 0; col < 5; col++) {
        const fx = shelfUnitCx - shelfUnitW * 0.38 + col * (shelfUnitW * 0.19);
        const stack = new THREE.Mesh(foldGeo, knitMats[(sh * 2 + col) % knitMats.length]);
        stack.position.set(fx, sy + 0.085, -vitDepth + 0.33);
        addStatic(stack, msGrp);
      }
    }

    // Freestanding Warm-Oak & Brass Fashion Display Table in East Portal
    const tblTop = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.055, 0.62), oakShelfMat);
    tblTop.position.set(shelfUnitCx, 0.80, -0.62);
    const tblBase = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.76, 0.50), creamFasciaMat);
    tblBase.position.set(shelfUnitCx, 0.38, -0.62);
    addStatic(tblTop, msGrp);
    addStatic(tblBase, msGrp);
    for (let k = 0; k < 3; k++) {
      const fStack = new THREE.Mesh(foldGeo, knitMats[(k + 1) % knitMats.length]);
      fStack.position.set(shelfUnitCx - 0.42 + k * 0.42, 0.895, -0.62);
      addStatic(fStack, msGrp);
    }

    // Brushed-Brass Garment Rack w/ Hanging Wool Coats at East Return
    const rackX = lxRightEnd - 0.26;
    const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.96, 8), brassRackMat);
    rackBar.rotation.set(Math.PI / 2, 0, 0);
    rackBar.position.set(rackX, 1.56, -0.78);
    for (const rz of [-0.34, -1.22]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.48, 6), brassRackMat);
      leg.position.set(rackX, 0.82, rz);
      addStatic(leg, msGrp);
    }
    addStatic(rackBar, msGrp);
    const coatGeo = new THREE.BoxGeometry(0.32, 0.92, 0.07);
    for (let c = 0; c < 4; c++) {
      const coat = new THREE.Mesh(coatGeo, knitMats[(c + 2) % knitMats.length]);
      coat.position.set(rackX, 1.08, -0.48 - c * 0.20);
      addStatic(coat, msGrp);
    }

    const smallMSPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(0.50, 0.26),
      new THREE.MeshStandardMaterial({ map: msPlaqueTex, roughness: 0.35 })
    );
    smallMSPlaque.position.set(totalW * 0.5 - 0.29, 1.92, 0.012);
    addStatic(smallMSPlaque, msGrp);

    wallAoQuads.push({ x: cx, y: gfY + 0.0315, z: zCorner + 0.18, w: totalW + 0.2, d: 0.56, rotY: 0 });
  }

  // ==========================================================================
  // 7. FLUSH NORTH PERIMETER BOUTIQUE #3: REAL LOT G340 'ALDO'
  //    Strictly 1:1 inside mallLayout.js G340 [134.92..141.04]: x = 134.94..141.02!
  //    depth = 1.26m (z = -21.82..-23.08, 12cm cleanly IN FRONT of
  //    mallArchitecture.js @ -23.20 -> ZERO stray black pilasters poking through!)
  // ==========================================================================
  {
    const xMin = 134.94;
    const xMax = 141.02;
    const aldoW = xMax - xMin; // 6.08m
    const cx = (xMin + xMax) * 0.5; // 137.98
    const zFront = -21.82;
    const depth = 1.26;
    const aldoFasBot = 3.68;
    const aldoFasTop = 4.96;

    const aldoGrp = new THREE.Group();
    aldoGrp.position.set(cx, gfY, zFront);
    group.add(aldoGrp);

    const aldoFasciaMat = new THREE.MeshStandardMaterial({
      map: aldoFasciaTex,
      emissive: '#ffffff',
      emissiveMap: aldoFasciaTex,
      emissiveIntensity: 0.96,
      roughness: 0.30
    });
    const aldoFascia = new THREE.Mesh(
      new THREE.BoxGeometry(aldoW, aldoFasTop - aldoFasBot, 0.38),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, aldoFasciaMat, matteBlackMat]
    );
    aldoFascia.position.set(0, (aldoFasBot + aldoFasTop) * 0.5, -0.19);
    const aldoHeader = new THREE.Mesh(new THREE.BoxGeometry(aldoW + 0.04, 0.38, 0.48), creamFasciaMat);
    aldoHeader.position.set(0, aldoFasTop + 0.19, -0.24);
    addStatic(aldoFascia, aldoGrp);
    addStatic(aldoHeader, aldoGrp);

    for (const px of [-aldoW * 0.5 + 0.18, aldoW * 0.5 - 0.18]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.36, aldoFasBot, depth), matteBlackMat);
      jamb.position.set(px, aldoFasBot * 0.5, -depth * 0.5);
      addStatic(jamb, aldoGrp);
    }

    const aldoBackMat = new THREE.MeshStandardMaterial({
      map: aldoBackwallTex,
      emissive: '#fff4e0',
      emissiveMap: aldoBackwallTex,
      emissiveIntensity: 0.28,
      roughness: 0.38
    });
    const aldoBack = new THREE.Mesh(new THREE.PlaneGeometry(aldoW - 0.65, aldoFasBot), aldoBackMat);
    aldoBack.position.set(0, aldoFasBot * 0.5, -depth + 0.11);
    const aldoSolidRear = new THREE.Mesh(new THREE.BoxGeometry(aldoW, aldoFasTop, 0.12), matteBlackMat);
    aldoSolidRear.position.set(0, aldoFasTop * 0.5, -depth + 0.04);
    const aldoIntCeil = new THREE.Mesh(new THREE.PlaneGeometry(aldoW - 0.5, depth), softCoveLedMat);
    aldoIntCeil.rotation.set(Math.PI / 2, 0, 0);
    aldoIntCeil.position.set(0, aldoFasBot - 0.04, -depth * 0.5);
    const aldoIntFloor = new THREE.Mesh(new THREE.PlaneGeometry(aldoW - 0.5, depth), whiteTrimMat);
    aldoIntFloor.rotation.set(-Math.PI / 2, 0, 0);
    aldoIntFloor.position.set(0, 0.029, -depth * 0.5);
    addStatic(aldoBack, aldoGrp);
    addStatic(aldoSolidRear, aldoGrp);
    addStatic(aldoIntCeil, aldoGrp);
    addStatic(aldoIntFloor, aldoGrp);

    const tanLeatherMat = new THREE.MeshStandardMaterial({ color: '#9c6638', roughness: 0.34, metalness: 0.08 });
    const shoeGeo = new THREE.BoxGeometry(0.24, 0.11, 0.11);
    const bagGeo = new THREE.BoxGeometry(0.26, 0.22, 0.12);
    for (const [tx, accentMat] of [[-0.95, tanLeatherMat], [0.95, crimsonLacquerMat]]) {
      const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.78, 0.52), whiteTrimMat);
      tbl.position.set(tx, 0.39, -0.66);
      const shoeL = new THREE.Mesh(shoeGeo, matteBlackMat);
      shoeL.position.set(tx - 0.26, 0.84, -0.60);
      shoeL.rotation.set(0, 0.28, 0);
      const shoeR = new THREE.Mesh(shoeGeo, accentMat);
      shoeR.position.set(tx + 0.26, 0.84, -0.62);
      shoeR.rotation.set(0, -0.24, 0);
      const bag = new THREE.Mesh(bagGeo, accentMat);
      bag.position.set(tx, 0.89, -0.74);
      addStatic(tbl, aldoGrp);
      addStatic(shoeL, aldoGrp);
      addStatic(shoeR, aldoGrp);
      addStatic(bag, aldoGrp);
    }

    const promo20Mat = new THREE.MeshStandardMaterial({
      map: promo20Tex,
      emissive: '#ffffff',
      emissiveMap: promo20Tex,
      emissiveIntensity: 0.18,
      roughness: 0.32
    });
    const promo20Panel = new THREE.Mesh(new THREE.PlaneGeometry(0.90, 2.40), promo20Mat);
    promo20Panel.position.set(-aldoW * 0.5 + 0.84, 1.48, -0.10);
    addStatic(promo20Panel, aldoGrp);

    wallAoQuads.push({ x: cx, y: gfY + 0.0315, z: zFront + 0.18, w: aldoW + 0.15, d: 0.54, rotY: 0 });
  }

  // ==========================================================================
  // 8. BATCHED CONTACT AO SHADOWS & FLOOR SPOTLIGHT POOLS
  // ==========================================================================
  if (colAoQuads.length > 0) {
    const colAoMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, colAoQuads), internMaterial(colAoMat));
    colAoMesh.renderOrder = 4;
    colAoMesh.castShadow = false;
    colAoMesh.receiveShadow = false;
    group.add(colAoMesh);
  }
  if (wallAoQuads.length > 0) {
    const wallAoMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, wallAoQuads), internMaterial(wallAoMat));
    wallAoMesh.renderOrder = 4;
    wallAoMesh.castShadow = false;
    wallAoMesh.receiveShadow = false;
    group.add(wallAoMesh);
  }
  if (floorPoolQuads.length > 0) {
    const poolMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, floorPoolQuads), internMaterial(floorPoolMat));
    poolMesh.renderOrder = 3;
    poolMesh.castShadow = false;
    poolMesh.receiveShadow = false;
    group.add(poolMesh);
  }

  return { group };
}
