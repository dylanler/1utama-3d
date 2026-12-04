// ============================================================================
// POV-27 HERO MODULE (PHASE 5 FINAL AAA) — GF LUXE G:
//   CHANEL PORTAL, M&S CORNER FLAGSHIP, ALDO & CHAMPAGNE-TITANIUM COLUMNS
// Aligned mathematically with locked POV-27 camera:
//   floor: 1 (gfY = 6.0), x: 98.2, z: -1.8, yaw: 1.6067, pitch: 0.0, fov: 64°
// Calibrated for crisp 1.25 / 0.14 selective bloom (portrait emissive <= 0.44),
// lush painterly close-up portraits, rich grounded contact AO, silky walnut gloss,
// honed veined marble plinths (zero specular glint), strictly z <= 6.2 (< 12k tris).
// ============================================================================

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    srgb = true,
    transparent = false,
    wrap = false
  } = opts;

  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 214, 204, transparent ? 0 : 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    fallback.needsUpdate = true;
    return fallback;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d', { willReadFrequently: true });
  if (!transparent) {
    c.fillStyle = '#18181b';
    c.fillRect(0, 0, w, h);
  } else {
    c.clearRect(0, 0, w, h);
  }
  drawFn(c, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (wrap || repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function hashRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// ============================================================================
// PAINTERLY HIGH-FASHION EDITORIAL PORTRAIT — CHANEL N°1 CAMPAIGN (512x1024)
// Tight luxury beauty close-up (photo-matched to turn_394_05533s.jpg) with
// rich midtone/shadow skin modeling (never flat white!), realistic feathered
// brows, expressive almond eyes, specular silk hair strands & ruby glass flacon.
// ============================================================================
function paintChanelPortrait(c, w, h) {
  // 1. Rich deep velvet-crimson upper studio aura fading into warm pearlescent studio backdrop
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.00, '#2a0409');
  bg.addColorStop(0.12, '#690d1a');
  bg.addColorStop(0.26, '#8f1b28');
  bg.addColorStop(0.45, '#e0cfc8');
  bg.addColorStop(0.78, '#ede0d8');
  bg.addColorStop(1.00, '#d5c2b8');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Soft studio rim glow behind lower neck/shoulders
  const lowerGlow = c.createRadialGradient(w * 0.42, h * 0.80, 18, w * 0.42, h * 0.80, w * 0.65);
  lowerGlow.addColorStop(0.0, 'rgba(248, 236, 228, 0.92)');
  lowerGlow.addColorStop(0.6, 'rgba(232, 212, 202, 0.48)');
  lowerGlow.addColorStop(1.0, 'rgba(232, 212, 202, 0)');
  c.fillStyle = lowerGlow;
  c.fillRect(0, h * 0.45, w, h * 0.55);

  // 2. Full-Width Sleek Center-Parted Dark Hair Draping Close Around Cheeks (photo-matched crop!)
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

  // Warm ruby studio bounce light along top outer silhouette of hair
  for (const [rx, ry] of [[w * 0.05, h * 0.14], [w * 0.95, h * 0.14]]) {
    const rim = c.createRadialGradient(rx, ry, 8, rx, ry, w * 0.34);
    rim.addColorStop(0.0, 'rgba(165, 28, 42, 0.42)');
    rim.addColorStop(0.5, 'rgba(110, 18, 28, 0.16)');
    rim.addColorStop(1.0, 'rgba(110, 18, 28, 0)');
    c.fillStyle = rim;
    c.fillRect(0, 0, w, h * 0.38);
  }

  // Broad silk specular hair sheen bands across crown & temples (natural studio reflection)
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

  // 140 fine organic hair strands with warm chestnut/silk highlights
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

  // Subtle realistic center part scalp highlight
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

  // 3. Sculpted Neck, Bare Shoulder & Clavicle Shadow Modeling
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

  // Deep realistic cast shadow under jawline onto neck
  const jawSh = c.createRadialGradient(w * 0.50, h * 0.68, 16, w * 0.50, h * 0.73, w * 0.36);
  jawSh.addColorStop(0.0, 'rgba(110, 64, 56, 0.68)');
  jawSh.addColorStop(0.55, 'rgba(136, 86, 76, 0.34)');
  jawSh.addColorStop(1.0, 'rgba(136, 86, 76, 0)');
  c.fillStyle = jawSh;
  c.fillRect(w * 0.08, h * 0.62, w * 0.84, h * 0.26);

  // Subtle shoulder light rim on lower-left + clavicle shadows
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

  // 4. Sculpted High-Fashion Editorial Face (Tight Close-Up w/ Rich Volumetric Shading!)
  c.save();
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.145);
  c.bezierCurveTo(w * 0.82, h * 0.155, w * 0.95, h * 0.28, w * 0.92, h * 0.46);
  c.bezierCurveTo(w * 0.88, h * 0.60, w * 0.68, h * 0.705, w * 0.50, h * 0.712);
  c.bezierCurveTo(w * 0.32, h * 0.705, w * 0.12, h * 0.60, w * 0.08, h * 0.46);
  c.bezierCurveTo(w * 0.05, h * 0.28, w * 0.18, h * 0.155, w * 0.50, h * 0.145);
  c.closePath();
  c.clip();

  // Calibrated warm porcelain-peach skin tone base (NEVER stark #FFFFFF — rich midtone dynamic range!)
  const skinBase = c.createRadialGradient(w * 0.47, h * 0.36, 16, w * 0.50, h * 0.44, w * 0.56);
  skinBase.addColorStop(0.00, '#f2ded2');
  skinBase.addColorStop(0.35, '#e8c9ba');
  skinBase.addColorStop(0.66, '#d6ac9c');
  skinBase.addColorStop(0.86, '#ba8a7b');
  skinBase.addColorStop(1.00, '#96665b');
  c.fillStyle = skinBase;
  c.fillRect(0, h * 0.12, w, h * 0.62);

  // Soft hairline cast shadow across top forehead so forehead sits organically under hair!
  const hairCast = c.createLinearGradient(0, h * 0.13, 0, h * 0.25);
  hairCast.addColorStop(0.0, 'rgba(68, 38, 34, 0.52)');
  hairCast.addColorStop(0.45, 'rgba(118, 76, 68, 0.22)');
  hairCast.addColorStop(1.0, 'rgba(118, 76, 68, 0)');
  c.fillStyle = hairCast;
  c.fillRect(0, h * 0.12, w, h * 0.14);

  // Dewy beauty key highlights on forehead, cheekbones & chin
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

  // Deep sculptural temple, cheekbone hollow & jawline shadow planes (eliminates flat egg look!)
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

  // Lush warm rose-coral editorial cheekbone blush
  for (const [bx, by] of [[w * 0.24, h * 0.485], [w * 0.76, h * 0.485]]) {
    const bl = c.createRadialGradient(bx, by, 8, bx, by, w * 0.18);
    bl.addColorStop(0, 'rgba(208, 106, 108, 0.34)');
    bl.addColorStop(0.55, 'rgba(212, 122, 118, 0.15)');
    bl.addColorStop(1, 'rgba(212, 122, 118, 0)');
    c.fillStyle = bl;
    c.fillRect(bx - w * 0.19, by - w * 0.19, w * 0.38, w * 0.38);
  }

  // Deep realistic orbital eye-socket shadows beneath brow ridge
  for (const ex of [w * 0.29, w * 0.71]) {
    const orb = c.createRadialGradient(ex, h * 0.385, 8, ex, h * 0.395, w * 0.17);
    orb.addColorStop(0, 'rgba(122, 74, 66, 0.44)');
    orb.addColorStop(0.62, 'rgba(148, 98, 88, 0.20)');
    orb.addColorStop(1, 'rgba(148, 98, 88, 0)');
    c.fillStyle = orb;
    c.fillRect(ex - w * 0.19, h * 0.31, w * 0.38, h * 0.17);
  }

  // Sculpted 3D Nose (strong bilateral bridge modeling, luminous ridge, subtle nostrils & alar crease)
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

  // Rich Feathered Natural Eyebrows (40 micro-strokes per brow w/ crisp dark editorial presence!)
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

  // Expressive Photorealistic Almond Eyes (defined eyelid fold, shaded 3D sclera, deep iris & softbox gleam!)
  const drawEditorialEye = (cx, dir) => {
    const cy = h * 0.398;
    const ew = w * 0.118;
    const eh = h * 0.024;

    // Sculpted upper eyelid fold crease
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

    // Curved upper-lid shadow cast across top third of iris & sclera
    const lidCast = c.createLinearGradient(cx, cy - eh * 1.2, cx, cy + eh * 0.12);
    lidCast.addColorStop(0, 'rgba(22, 12, 12, 0.64)');
    lidCast.addColorStop(1, 'rgba(22, 12, 12, 0)');
    c.fillStyle = lidCast;
    c.fillRect(cx - ew, cy - eh * 1.3, ew * 2, eh * 1.45);

    // Crisp studio softbox catchlights
    c.fillStyle = 'rgba(255, 250, 248, 0.94)';
    c.beginPath();
    c.ellipse(ix - 5.5, cy - 4.5, 5.0, 3.4, -0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 244, 238, 0.48)';
    c.beginPath();
    c.arc(ix + 6.5, cy + 5.5, 2.2, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Lush smoky dark lash line w/ soft feathered wing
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

    // Subtle lower-lid contour
    c.strokeStyle = 'rgba(116, 72, 66, 0.40)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - ew * 0.84, cy + eh * 0.22);
    c.quadraticCurveTo(cx, cy + eh * 1.05, cx + ew * 0.84, cy + eh * 0.14);
    c.stroke();
  };
  drawEditorialEye(w * 0.290, -1);
  drawEditorialEye(w * 0.710, 1);

  // Sculpted High-Fashion Coral-Rose Chanel Lips w/ Natural Depth & Sheen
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

  // Organic wispy hair strands softly framing temples & jawline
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

  // 5. Delicate serum glass pipette angled gracefully beside bottle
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

  // 6. Photorealistic Translucent Ruby-Glass 'N°1 DE CHANEL' Flacon (bottom-right!)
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

  // Glossy black cap w/ crisp dual softbox reflections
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

  // Translucent ruby glass body w/ dark thick refractive edges & luminous crimson core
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
  c.fillText('N°1', bx + bw * 0.5, bodyTop + bodyH * 0.34);
  c.font = '600 13px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('DE', bx + bw * 0.5, bodyTop + bodyH * 0.52);
  c.font = '700 22px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('CHANEL', bx + bw * 0.5, bodyTop + bodyH * 0.70);

  // Subtle photographic lightbox edge vignette
  const vig = c.createRadialGradient(w * 0.5, h * 0.48, w * 0.32, w * 0.5, h * 0.50, h * 0.62);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(18, 8, 10, 0.28)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
}

// ============================================================================
// WARM SUNLIT EDITORIAL PHOTOGRAPHY BACKDROP FOR M&S VITRINE (1024x512)
// Tightly cropped warm bronze/sepia luxury magazine photography panels filling
// each architectural bay (ZERO small lollipop oval heads!) + teal M&S screen!
// ============================================================================
function paintMSBackdrop(c, w, h) {
  const bg = c.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#7c6449');
  bg.addColorStop(0.5, '#5d4935');
  bg.addColorStop(1.0, '#3a2d20');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Two large tightly-cropped warm sepia-bronze sunlit editorial fashion photography panels
  const panels = [
    { x: 14, w: 320, baseA: '#9a7a56', baseB: '#4a3524', skinHi: '#dca982', skinMid: '#a8704e', skinDark: '#5b3724', hairCol: '#1b110c', garment: '#2e2218', sunLeft: false },
    { x: 348, w: 334, baseA: '#a68762', baseB: '#523b28', skinHi: '#e6b892', skinMid: '#b67e5a', skinDark: '#69402b', hairCol: '#241710', garment: '#dfd2bc', sunLeft: true }
  ];

  for (const p of panels) {
    c.save();
    c.beginPath();
    c.rect(p.x, 10, p.w, h - 20);
    c.clip();

    // Rich warm golden-hour Mediterranean architectural backdrop w/ sunlit bokeh
    const pg = c.createLinearGradient(p.x, 10, p.x + p.w, h - 10);
    pg.addColorStop(0.0, p.baseA);
    pg.addColorStop(0.55, '#72563c');
    pg.addColorStop(1.0, p.baseB);
    c.fillStyle = pg;
    c.fillRect(p.x, 10, p.w, h - 20);

    // Dappled golden sunlight beams & botanical shadow bands (authentic editorial location lighting!)
    const sx = p.sunLeft ? p.x + p.w * 0.25 : p.x + p.w * 0.78;
    const sunG = c.createRadialGradient(sx, h * 0.20, 12, sx, h * 0.20, p.w * 0.85);
    sunG.addColorStop(0.0, 'rgba(255, 238, 200, 0.52)');
    sunG.addColorStop(0.5, 'rgba(232, 198, 148, 0.22)');
    sunG.addColorStop(1.0, 'rgba(232, 198, 148, 0)');
    c.fillStyle = sunG;
    c.fillRect(p.x, 10, p.w, h - 20);

    // Tightly cropped dramatic editorial close-up filling ~85% of the panel width!
    const cx = p.x + p.w * (p.sunLeft ? 0.56 : 0.48);
    const fy = h * 0.34;

    // Flowing wind-swept editorial dark hair framing full upper corners
    const hG = c.createRadialGradient(cx, fy - 18, 20, cx, fy + 24, p.w * 0.58);
    hG.addColorStop(0.0, '#3a271c');
    hG.addColorStop(0.55, p.hairCol);
    hG.addColorStop(1.0, '#100a07');
    c.fillStyle = hG;
    c.beginPath();
    c.moveTo(cx - p.w * 0.44, h * 0.04);
    c.bezierCurveTo(cx, h * 0.0, cx + p.w * 0.48, h * 0.08, cx + p.w * 0.46, h * 0.58);
    c.lineTo(cx - p.w * 0.46, h * 0.58);
    c.closePath();
    c.fill();

    // Draped sunlit fashion collar/blazer across lower half of panel
    const gG = c.createLinearGradient(p.x, h * 0.56, p.x + p.w, h);
    gG.addColorStop(0.0, p.garment);
    gG.addColorStop(0.65, '#3b2c20');
    gG.addColorStop(1.0, '#1b140f');
    c.fillStyle = gG;
    c.beginPath();
    c.moveTo(p.x - 10, h * 0.66);
    c.quadraticCurveTo(cx, h * 0.54, p.x + p.w + 10, h * 0.68);
    c.lineTo(p.x + p.w + 10, h);
    c.lineTo(p.x - 10, h);
    c.closePath();
    c.fill();

    // Sculpted sunlit neck
    const nG = c.createLinearGradient(cx - 42, fy + 62, cx + 42, fy + 146);
    nG.addColorStop(0, p.skinDark);
    nG.addColorStop(0.5, p.skinMid);
    nG.addColorStop(1, p.skinHi);
    c.fillStyle = nG;
    c.fillRect(cx - 34, fy + 68, 68, 96);

    // Large cropped painterly editorial face (rich warm bronze chiaroscuro lighting!)
    c.save();
    c.beginPath();
    c.moveTo(cx, fy - 94);
    c.bezierCurveTo(cx + 84, fy - 88, cx + 96, fy + 18, cx + 62, fy + 76);
    c.quadraticCurveTo(cx, fy + 108, cx - 62, fy + 76);
    c.bezierCurveTo(cx - 96, fy + 18, cx - 84, fy - 88, cx, fy - 94);
    c.closePath();
    c.clip();

    const keyX = p.sunLeft ? cx - 28 : cx + 28;
    const faceG = c.createRadialGradient(keyX, fy - 14, 10, cx, fy + 6, 114);
    faceG.addColorStop(0.00, p.skinHi);
    faceG.addColorStop(0.52, p.skinMid);
    faceG.addColorStop(0.86, p.skinDark);
    faceG.addColorStop(1.00, '#3d2216');
    c.fillStyle = faceG;
    c.fillRect(cx - 110, fy - 105, 220, 225);

    // Soft cheek warmth, orbital shadows, nose plane & natural smiling editorial features
    for (const ex of [cx - 32, cx + 32]) {
      const orb = c.createRadialGradient(ex, fy - 8, 4, ex, fy - 8, 26);
      orb.addColorStop(0, 'rgba(62, 32, 20, 0.45)');
      orb.addColorStop(1, 'rgba(62, 32, 20, 0)');
      c.fillStyle = orb;
      c.fillRect(ex - 28, fy - 36, 56, 56);
    }
    c.strokeStyle = 'rgba(28, 16, 11, 0.72)';
    c.lineWidth = 4.2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - 52, fy - 24);
    c.quadraticCurveTo(cx - 32, fy - 32, cx - 12, fy - 22);
    c.moveTo(cx + 12, fy - 22);
    c.quadraticCurveTo(cx + 32, fy - 32, cx + 52, fy - 24);
    c.stroke();

    c.fillStyle = '#1c100b';
    c.beginPath();
    c.ellipse(cx - 31, fy - 4, 10.5, 5.2, 0, 0, Math.PI * 2);
    c.ellipse(cx + 31, fy - 4, 10.5, 5.2, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 240, 224, 0.75)';
    c.beginPath();
    c.arc(cx - 34, fy - 6, 2.4, 0, Math.PI * 2);
    c.arc(cx + 28, fy - 6, 2.4, 0, Math.PI * 2);
    c.fill();

    // Sculpted nose bridge & soft sunlit smile
    c.strokeStyle = 'rgba(248, 214, 182, 0.44)';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(cx, fy - 8);
    c.lineTo(cx, fy + 24);
    c.stroke();
    c.fillStyle = 'rgba(84, 42, 30, 0.42)';
    c.beginPath();
    c.ellipse(cx, fy + 30, 14, 6, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(156, 62, 58, 0.82)';
    c.beginPath();
    c.ellipse(cx, fy + 54, 24, 9.5, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 244, 236, 0.72)';
    c.fillRect(cx - 14, fy + 51, 28, 3.6);
    c.restore();

    // Diagonal dappled palm-frond shadow overlay across entire poster (instant photographic realism!)
    c.fillStyle = 'rgba(28, 18, 10, 0.22)';
    for (let b = 0; b < 4; b++) {
      c.beginPath();
      c.moveTo(p.x - 20, 40 + b * 115);
      c.lineTo(p.x + p.w + 20, -20 + b * 115);
      c.lineTo(p.x + p.w + 20, 14 + b * 115);
      c.lineTo(p.x - 20, 74 + b * 115);
      c.closePath();
      c.fill();
    }

    // Subtle warm gallery vignette
    const pVig = c.createLinearGradient(p.x, 10, p.x, h - 10);
    pVig.addColorStop(0.0, 'rgba(20, 14, 10, 0.24)');
    pVig.addColorStop(0.45, 'rgba(0, 0, 0, 0)');
    pVig.addColorStop(1.0, 'rgba(18, 12, 8, 0.42)');
    c.fillStyle = pVig;
    c.fillRect(p.x, 10, p.w, h - 20);
    c.restore();

    c.strokeStyle = 'rgba(24, 18, 14, 0.55)';
    c.lineWidth = 4;
    c.strokeRect(p.x, 10, p.w, h - 20);
  }

  // Rightmost signature luminous emerald-teal M&S vertical feature display (photo-matched!)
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

  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '800 56px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('M&S', tx + tw * 0.5, h * 0.40);
  c.font = '500 21px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillStyle = '#ccfbf1';
  c.fillText('NEW SEASON', tx + tw * 0.5, h * 0.52);
  c.font = 'italic 400 23px Georgia, serif';
  c.fillStyle = '#ffffff';
  c.fillText('Love that.', tx + tw * 0.5, h * 0.64);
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

// Helper: build a single merged flat BufferGeometry of horizontal quads (1-draw-call batched AO / pools!)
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
  const ceilY = gfY + 4.44;

  // Camera reference basis (locked POV-27: x=98.2, z=-1.8, yaw=1.6067, pitch=0)
  const CAM_X = 98.2;
  const CAM_Z = -1.8;
  const YAW = 1.6067;
  const FWD_X = -Math.sin(YAW);
  const FWD_Z = -Math.cos(YAW);
  const RIGHT_X = Math.cos(YAW);
  const RIGHT_Z = -Math.sin(YAW);
  const TAN_H = Math.tan((64 * Math.PI) / 360);
  const ASPECT = 16 / 9;

  const screenToWorld = (depth, sxPct, y = gfY) => {
    const ndcX = sxPct / 50 - 1;
    const rx = ndcX * depth * TAN_H * ASPECT;
    return {
      x: CAM_X + FWD_X * depth + RIGHT_X * rx,
      y,
      z: CAM_Z + FWD_Z * depth + RIGHT_Z * rx
    };
  };

  const addStatic = (mesh, parent = group) => {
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

  // 1A. Velvety Satin-Gloss Dark Espresso-Walnut Floor Runner (1024x512)
  const satinWalnutTex = makeCanvasTex(THREE, 1024, 512, (c, w, h) => {
    const baseGrad = c.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, '#362214');
    baseGrad.addColorStop(0.5, '#2b1a0f');
    baseGrad.addColorStop(1.0, '#22140b');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, w, h);

    const plankCount = 10;
    const ph = h / plankCount;
    const tones = ['#342113', '#2d1c10', '#392516', '#28180e', '#321f12', '#2c1b10'];
    for (let i = 0; i < plankCount; i++) {
      const py = i * ph;
      c.fillStyle = tones[i % tones.length];
      c.fillRect(0, py, w, ph);
      for (let g = 0; g < 14; g++) {
        const gy = py + ((g + 0.5) / 14) * ph;
        c.strokeStyle = g % 3 === 0 ? 'rgba(14, 7, 3, 0.18)' : 'rgba(88, 58, 34, 0.08)';
        c.lineWidth = 1.2 + (g % 2) * 0.7;
        c.beginPath();
        c.moveTo(0, gy);
        const amp = 1.6 + (i % 3);
        c.bezierCurveTo(w * 0.33, gy + amp, w * 0.66, gy - amp, w, gy);
        c.stroke();
      }
      c.fillStyle = 'rgba(12, 6, 2, 0.26)';
      c.fillRect(0, py, w, 1.0);
    }
    // Subtle satin bronze-warm specular reflection sheen across walnut planks
    const sheen = c.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0.0, 'rgba(220, 188, 146, 0.08)');
    sheen.addColorStop(0.5, 'rgba(200, 168, 128, 0.03)');
    sheen.addColorStop(1.0, 'rgba(220, 188, 146, 0.07)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h);
  }, { repeatX: 2.0, repeatY: 1.6, wrap: true });

  // 1B. Silky Smooth Brushed Dark Champagne-Titanium Metal Cladding (1024x512)
  const titaniumColorTex = makeCanvasTex(THREE, 1024, 512, (c, w, h) => {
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

    for (let y = 0; y < h; y += 3) {
      const a = 0.014 + hashRand(y * 1.9) * 0.022;
      c.fillStyle = y % 6 === 0 ? `rgba(255,248,236,${a.toFixed(3)})` : `rgba(20,16,12,${a.toFixed(3)})`;
      c.fillRect(0, y, w, 1);
    }
    for (let p = 0; p < 4; p++) {
      const px = Math.round((p / 4) * w);
      c.fillStyle = 'rgba(24, 18, 12, 0.14)';
      c.fillRect(px, 0, 1.5, h);
      c.fillStyle = 'rgba(235, 224, 200, 0.08)';
      c.fillRect(px + 1.5, 0, 1, h);
    }
  }, { wrap: true });

  // 1C. Honed Veined Grey-White Calacatta Marble Plinth (512x256 — rich veins, zero specular hotspot!)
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
    // Dark base occlusion rim at bottom edge of marble plinth
    const botOc = c.createLinearGradient(0, h - 38, 0, h);
    botOc.addColorStop(0, 'rgba(18, 15, 12, 0)');
    botOc.addColorStop(1, 'rgba(18, 15, 12, 0.42)');
    c.fillStyle = botOc;
    c.fillRect(0, h - 38, w, 38);
  }, { repeatX: 2, repeatY: 1, wrap: true });

  // 1D. Warm Creamy Travertine-Beige Marble Glaze (512x512 transparent warm floor tint!)
  const travertineGlazeTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = 'rgba(226, 204, 168, 0.42)';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(164, 140, 108, 0.26)';
    c.lineWidth = 2;
    for (let p = 0; p < w; p += 128) {
      c.beginPath();
      c.moveTo(p, 0);
      c.lineTo(p, h);
      c.moveTo(0, p);
      c.lineTo(w, p);
      c.stroke();
    }
    for (let i = 0; i < 16; i++) {
      const y = (i * 37) % h;
      c.strokeStyle = 'rgba(246, 234, 212, 0.22)';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(w * 0.3, y + 14, w * 0.7, y - 12, w, y + 4);
      c.stroke();
    }
  }, { repeatX: 6, repeatY: 6, transparent: true, wrap: true });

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

  // 1I. Strong Ringed Column Plinth Contact AO Shadow (256x256 — dark ALL THE WAY to plinth rim r=0.68, then rich feather!)
  const colAoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.00, 'rgba(4, 3, 2, 0.90)');
    g.addColorStop(0.56, 'rgba(6, 4, 3, 0.78)');
    g.addColorStop(0.76, 'rgba(8, 6, 4, 0.44)');
    g.addColorStop(0.90, 'rgba(10, 7, 5, 0.16)');
    g.addColorStop(1.00, 'rgba(10, 7, 5, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // 1J. Crisp Linear Wall-Base Contact AO Strip (256x256 — dark tight crease fading smoothly outward!)
  const wallAoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, 'rgba(8, 6, 4, 0)');
    g.addColorStop(0.24, 'rgba(8, 6, 4, 0.34)');
    g.addColorStop(0.50, 'rgba(6, 4, 3, 0.78)');
    g.addColorStop(0.76, 'rgba(8, 6, 4, 0.34)');
    g.addColorStop(1.00, 'rgba(8, 6, 4, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // 1K. Blurred Bronze-Gold Column Reflection Smear on Satin Walnut Runner (256x512 transparent!)
  const colReflTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const hg = c.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, 'rgba(0, 0, 0, 0)');
    hg.addColorStop(0.22, 'rgba(82, 68, 48, 0.24)');
    hg.addColorStop(0.50, 'rgba(154, 132, 92, 0.36)');
    hg.addColorStop(0.78, 'rgba(82, 68, 48, 0.24)');
    hg.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
    c.fillStyle = hg;
    c.fillRect(0, 0, w, h);

    // Subtle blurred golden horizontal band reflection inside the bronze reflection smear!
    const bandG = c.createRadialGradient(w * 0.5, h * 0.42, 6, w * 0.5, h * 0.42, w * 0.44);
    bandG.addColorStop(0, 'rgba(235, 198, 96, 0.26)');
    bandG.addColorStop(1, 'rgba(235, 198, 96, 0)');
    c.fillStyle = bandG;
    c.fillRect(0, h * 0.24, w, h * 0.36);

    // Fade smoothly toward far end of reflection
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
  const chanelPortraitTex = makeCanvasTex(THREE, 512, 1024, paintChanelPortrait);

  // 1M. CHANEL Clean Upper White Fascia (razor-crisp obsidian letters + subtle backlit white rim halo!)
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
    c.font = '800 88px "Montserrat", "Futura", "Helvetica Neue", Arial, sans-serif';
    const textX = w * 0.72;
    const textY = h * 0.56;

    if (glowOnly) {
      // Subtle clean backlight halo strictly behind letter rims (keeps obsidian letters jet-black under bloom!)
      c.save();
      c.shadowColor = '#ffffff';
      c.shadowBlur = 16;
      c.strokeStyle = '#ffffff';
      c.lineWidth = 4.5;
      c.strokeText('C H A N E L', textX, textY, w * 0.44);
      c.restore();
      c.fillStyle = '#000000';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
    } else {
      c.save();
      c.shadowColor = 'rgba(255, 255, 255, 0.85)';
      c.shadowBlur = 12;
      c.fillStyle = '#090a0d';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
      c.restore();
      c.fillStyle = '#090a0d';
      c.fillText('C H A N E L', textX, textY, w * 0.44);

      c.fillStyle = '#4b4b52';
      c.textAlign = 'right';
      c.font = '600 13px "Inter", Arial, sans-serif';
      c.fillText('DIMILIKI OLEH : CHANEL (M) SDN BHD  •  G330', w - 20, h - 20);
    }
  };
  const chanelFasciaTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, false));
  const chanelFasciaGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, true));

  // 1N. M&S Short East-Facing Corner Fascia (unclipped 'M&S' at mx=0.64, bloom-safe crisp contrast!)
  const drawMSShort = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d5ccbe');
      bg.addColorStop(0.18, '#e6dfd3');
      bg.addColorStop(0.88, '#e1dacc');
      bg.addColorStop(1, '#d2c9ba');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const mx = w * 0.64;
    const my = h * 0.56;
    if (!glowOnly) {
      c.fillStyle = '#181d24';
      c.fillText('M&S', mx + 4, my + 4);
      c.strokeStyle = '#1e242e';
      c.lineWidth = 7;
      c.strokeText('M&S', mx, my);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 16 : 10;
    c.fillStyle = '#ffffff';
    c.fillText('M&S', mx, my);
    c.restore();
  };
  const msShortTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, false));
  const msShortGlowTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, true));

  // 1O. M&S Long North-Facing Gallery Fascia ('PASAR RAYA G-332-336' + crisp 'MARKS & SPENCER')
  const drawMSLong = (c, w, h, glowOnly) => {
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

      c.fillStyle = '#2b2e35';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '700 34px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillText('PASAR RAYA', 44, h * 0.42);
      c.font = '600 24px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillStyle = '#40444d';
      c.fillText('G-332-336', 44, h * 0.66);
    }

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 56px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const sx = w * 0.72;
    const sy = h * 0.56;
    if (!glowOnly) {
      c.fillStyle = '#181d24';
      c.fillText('MARKS & SPENCER', sx + 3, sy + 3, w * 0.48);
      c.strokeStyle = '#1e242e';
      c.lineWidth = 5.5;
      c.strokeText('MARKS & SPENCER', sx, sy, w * 0.48);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 16 : 10;
    c.fillStyle = '#ffffff';
    c.fillText('MARKS & SPENCER', sx, sy, w * 0.48);
    c.restore();
  };
  const msLongTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, false));
  const msLongGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, true));

  // 1P. M&S Tightly-Cropped Editorial Photography Backdrop + Transparent Glass Decal
  const msBackdropTex = makeCanvasTex(THREE, 1024, 512, paintMSBackdrop);
  const msGlassDecalTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    c.fillStyle = 'rgba(255, 255, 255, 0.74)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 600 44px Georgia, "Times New Roman", serif';
    c.fillText('Love that.   Love that.   Love that.   Love that.', w * 0.5, h * 0.52, w - 36);
  }, { transparent: true });

  // 1Q. Far-Center Crisp Black-Fascia 'ALDO' + Bloom-Safe Lit Interior + '20%' Flank
  const aldoFasciaTex = makeCanvasTex(THREE, 512, 160, (c, w, h) => {
    c.fillStyle = '#090a0d';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    c.fillText('A L D O', w * 0.5, h * 0.54);
  });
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
    c.fillText('20%', w * 0.5, h * 0.54);
    c.font = '600 18px "Montserrat", Arial, sans-serif';
    c.fillStyle = '#64748b';
    c.fillText('SPRING OFFER', w * 0.5, h * 0.65);
  });

  // 1R. Glowing Green Malaysian '← KELUAR' Exit Sign Texture (512x192)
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
    c.fillText('←', 28, h * 0.52);
    c.font = '900 74px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    c.fillText('KELUAR', 120, h * 0.54, 290);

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
  });

  // 1S. Far-Right Warm Luxury Boutique Vista Texture (512x512)
  const rightBoutiqueTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#aa8a64');
    bg.addColorStop(0.55, '#866844');
    bg.addColorStop(1.0, '#443322');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const ax = 28 + i * 118;
      const ag = c.createLinearGradient(ax, 60, ax, 390);
      ag.addColorStop(0, '#f5e4c2');
      ag.addColorStop(0.6, '#d2b282');
      ag.addColorStop(1, '#967248');
      c.fillStyle = ag;
      c.fillRect(ax, 74, 96, 300);
      c.fillStyle = 'rgba(74, 50, 28, 0.26)';
      for (let s = 0; s < 5; s++) {
        c.fillRect(ax + 12 + s * 18, 74, 3, 300);
      }
      c.strokeStyle = '#5e4428';
      c.lineWidth = 4;
      c.strokeRect(ax, 74, 96, 300);
    }
    const mg = c.createLinearGradient(68, 224, 126, 422);
    mg.addColorStop(0, '#ce8a6c');
    mg.addColorStop(1, '#8c523c');
    c.fillStyle = mg;
    c.fillRect(68, 224, 58, 198);
    c.fillStyle = '#e5d6c4';
    c.beginPath();
    c.ellipse(97, 194, 16, 22, 0, 0, Math.PI * 2);
    c.fill();
  });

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
    color: '#d8ceb8',
    map: titaniumColorTex,
    roughness: 0.26,
    metalness: 0.86,
    emissive: '#18140e',
    emissiveIntensity: 0.12,
    envMapIntensity: 1.35
  });
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: '#eec85c',
    roughness: 0.20,
    metalness: 0.90,
    emissive: '#453108',
    emissiveIntensity: 0.24,
    envMapIntensity: 1.38
  });
  // Honed Calacatta marble plinth (roughness 0.52 & envMapIntensity 0.42 -> ZERO white specular hotspot!)
  const veinedMarbleMat = new THREE.MeshStandardMaterial({
    color: '#dedad2',
    map: veinedMarbleTex,
    roughness: 0.52,
    metalness: 0.03,
    envMapIntensity: 0.42
  });
  // Rich satin-gloss dark espresso-walnut runner (roughness 0.22 catches subtle warm metallic reflections!)
  const walnutRunnerMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: satinWalnutTex,
    roughness: 0.22,
    metalness: 0.08,
    envMapIntensity: 1.25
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
    opacity: 0.85,
    roughness: 0.25,
    depthWrite: false
  });
  const warmHaloMat = new THREE.MeshBasicMaterial({
    map: warmHaloTex,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });
  const floorPoolMat = new THREE.MeshBasicMaterial({
    map: warmHaloTex,
    transparent: true,
    opacity: 0.20,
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
    opacity: 0.44,
    depthWrite: false,
    envMapIntensity: 0.95
  });

  // ==========================================================================
  // 2. WIDE SWEEPING CURVED SATIN DARK ESPRESSO-WALNUT FLOOR RUNNER
  //    + RAZOR-CRISP BRUSHED-CHROME EDGE TRIM + WARM TRAVERTINE MARBLE GLAZE!
  // ==========================================================================
  {
    const curveSpecs = [
      { d: 2.35, sx: 29.0 },
      { d: 3.10, sx: 36.5 },
      { d: 4.10, sx: 45.0 },
      { d: 5.30, sx: 53.0 },
      { d: 6.80, sx: 59.5 },
      { d: 8.80, sx: 64.0 },
      { d: 11.4, sx: 67.2 },
      { d: 14.5, sx: 69.5 },
      { d: 18.2, sx: 71.2 }
    ];
    const innerPts = curveSpecs.map((s) => screenToWorld(s.d, s.sx, gfY));
    const outerPts = curveSpecs.map((s) => screenToWorld(s.d, 138.0, gfY));
    // Clamp left edge of marble glaze strictly to z <= 5.8 (100% clear of POV-26 Valet corridor!)
    const leftPts = curveSpecs.map((s) => {
      const p = screenToWorld(s.d, -18.0, gfY);
      return { x: p.x, y: p.y, z: Math.min(p.z, 5.8) };
    });

    const runnerShape = new THREE.Shape();
    for (let i = 0; i < innerPts.length; i++) {
      const p = innerPts[i];
      if (i === 0) runnerShape.moveTo(p.x, -p.z);
      else runnerShape.lineTo(p.x, -p.z);
    }
    for (let i = outerPts.length - 1; i >= 0; i--) {
      const p = outerPts[i];
      runnerShape.lineTo(p.x, -p.z);
    }
    runnerShape.closePath();

    const runnerGeo = new THREE.ShapeGeometry(runnerShape, 1);
    const uvAttr = runnerGeo.attributes.uv;
    const posAttr = runnerGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(i, (posAttr.getX(i) - 80.0) * 0.14, (posAttr.getY(i) + 2.0) * 0.14);
    }
    uvAttr.needsUpdate = true;

    const walnutRunnerMesh = new THREE.Mesh(runnerGeo, walnutRunnerMat);
    walnutRunnerMesh.rotation.set(-Math.PI / 2, 0, 0);
    walnutRunnerMesh.position.set(0, gfY + 0.028, 0);
    addStatic(walnutRunnerMesh);

    const marbleShape = new THREE.Shape();
    for (let i = 0; i < leftPts.length; i++) {
      const p = leftPts[i];
      if (i === 0) marbleShape.moveTo(p.x, -p.z);
      else marbleShape.lineTo(p.x, -p.z);
    }
    for (let i = innerPts.length - 1; i >= 0; i--) {
      const p = innerPts[i];
      marbleShape.lineTo(p.x, -p.z);
    }
    marbleShape.closePath();
    const marbleGeo = new THREE.ShapeGeometry(marbleShape, 1);
    const mPos = marbleGeo.attributes.position;
    const mUv = marbleGeo.attributes.uv;
    for (let i = 0; i < mPos.count; i++) {
      mUv.setXY(i, (mPos.getX(i) - 80.0) * 0.08, (mPos.getY(i) + 2.0) * 0.08);
    }
    mUv.needsUpdate = true;
    const marbleGlaze = new THREE.Mesh(marbleGeo, travertineGlazeMat);
    marbleGlaze.rotation.set(-Math.PI / 2, 0, 0);
    marbleGlaze.position.set(0, gfY + 0.0265, 0);
    marbleGlaze.renderOrder = 3;
    marbleGlaze.userData.noMerge = true;
    group.add(marbleGlaze);

    // Crisp slim brushed-chrome metallic curved edge divider trim (0.032m wide)
    const divShape = new THREE.Shape();
    const stripW = 0.032;
    for (let i = 0; i < innerPts.length; i++) {
      const p = innerPts[i];
      if (i === 0) divShape.moveTo(p.x, -p.z);
      else divShape.lineTo(p.x, -p.z);
    }
    for (let i = innerPts.length - 1; i >= 0; i--) {
      const p = innerPts[i];
      divShape.lineTo(p.x + RIGHT_X * stripW, -(p.z + RIGHT_Z * stripW));
    }
    divShape.closePath();

    const divMesh = new THREE.Mesh(new THREE.ShapeGeometry(divShape, 1), brushedChromeTrimMat);
    divMesh.rotation.set(-Math.PI / 2, 0, 0);
    divMesh.position.set(0, gfY + 0.0298, 0);
    addStatic(divMesh);

    for (const [pd, psx, rw] of [
      [5.5, 36.0, 2.8],
      [9.5, 50.0, 3.2],
      [13.8, 57.0, 3.4]
    ]) {
      const pt = screenToWorld(pd, psx, gfY + 0.0275);
      floorPoolQuads.push({ x: pt.x, y: pt.y, z: pt.z, w: rw, d: rw });
    }
  }

  // ==========================================================================
  // 3. FOREGROUND-LEFT RECESSED GLOSS-BLACK 'CHANEL' BOUTIQUE PORTAL
  //    Bloom-safe portrait emissive (0.42 <= 0.55) so EVERY painterly brushstroke
  //    & crimson N°1 glass reflection reads cleanly with zero whiteout!
  // ==========================================================================
  {
    const chRight = screenToWorld(4.92, 27.4, gfY);
    const chYaw = -0.60;
    const chGrp = new THREE.Group();
    chGrp.position.set(chRight.x, gfY, chRight.z);
    chGrp.rotation.set(0, chYaw, 0);
    group.add(chGrp);

    const lightboxW = 1.44;
    const openPortalW = 2.15;
    const totalW = lightboxW + openPortalW;
    const portalH = 3.30;
    const fasciaBot = 3.30;
    const fasciaTop = 4.10;
    const interiorDepth = 2.45;

    // 3A. Clean Upper White Fascia w/ Crisp Obsidian 'CHANEL' + Subtle Backlit White Rim Glow
    const chFasciaMat = new THREE.MeshStandardMaterial({
      map: chanelFasciaTex,
      emissive: '#ffffff',
      emissiveMap: chanelFasciaGlowTex,
      emissiveIntensity: 0.55,
      roughness: 0.36,
      metalness: 0.04
    });
    const whiteFasciaBox = new THREE.Mesh(
      new THREE.BoxGeometry(totalW + 0.14, fasciaTop - fasciaBot, 0.36),
      [whiteTrimMat, whiteTrimMat, whiteTrimMat, glossBlackMat, whiteTrimMat, chFasciaMat]
    );
    whiteFasciaBox.position.set(totalW * 0.5, (fasciaBot + fasciaTop) * 0.5, 0.10);
    addStatic(whiteFasciaBox, chGrp);

    const chCrown = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.28, 0.38, 0.54), creamFasciaMat);
    chCrown.position.set(totalW * 0.5, fasciaTop + 0.19, 0.16);
    addStatic(chCrown, chGrp);

    const chTransom = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.08, 0.16, 0.44), glossBlackMat);
    chTransom.position.set(totalW * 0.5, portalH - 0.08, 0.14);
    addStatic(chTransom, chGrp);

    // 3B. Right Bay (x = 0..1.44): Tall Full-Height Beveled Backlit Editorial Portrait Lightbox!
    const lbCx = lightboxW * 0.5;
    const lbH = 3.00;
    const lbCy = 0.16 + lbH * 0.5;

    const lbBack = new THREE.Mesh(new THREE.BoxGeometry(lightboxW + 0.04, portalH, 0.42), glossBlackMat);
    lbBack.position.set(lbCx, portalH * 0.5, 0.24);
    addStatic(lbBack, chGrp);

    const chRightReturn = new THREE.Mesh(new THREE.BoxGeometry(0.18, fasciaTop, interiorDepth), glossBlackMat);
    chRightReturn.position.set(-0.06, fasciaTop * 0.5, interiorDepth * 0.5);
    addStatic(chRightReturn, chGrp);

    const frameThick = 0.092;
    const frameDepth = 0.14;
    const fTop = new THREE.Mesh(new THREE.BoxGeometry(lightboxW, frameThick, frameDepth), glossBlackMat);
    fTop.position.set(lbCx, lbCy + lbH * 0.5 + frameThick * 0.45, -0.02);
    const fBot = new THREE.Mesh(new THREE.BoxGeometry(lightboxW, 0.16, frameDepth + 0.02), glossBlackMat);
    fBot.position.set(lbCx, 0.08, -0.01);
    const fRight = new THREE.Mesh(new THREE.BoxGeometry(frameThick, lbH + 0.26, frameDepth), glossBlackMat);
    fRight.position.set(frameThick * 0.5, lbCy, -0.02);
    const fLeft = new THREE.Mesh(new THREE.BoxGeometry(frameThick + 0.03, lbH + 0.26, frameDepth + 0.04), glossBlackMat);
    fLeft.position.set(lightboxW - frameThick * 0.5, lbCy, -0.02);
    addStatic(fTop, chGrp);
    addStatic(fBot, chGrp);
    addStatic(fRight, chGrp);
    addStatic(fLeft, chGrp);

    const bevelW = 0.024;
    const bR = new THREE.Mesh(new THREE.BoxGeometry(bevelW, lbH + 0.02, 0.05), bevelGraphiteMat);
    bR.position.set(frameThick + 0.008, lbCy, -0.055);
    bR.rotation.set(0, 0.55, 0);
    const bL = new THREE.Mesh(new THREE.BoxGeometry(bevelW, lbH + 0.02, 0.05), bevelGraphiteMat);
    bL.position.set(lightboxW - frameThick - 0.015, lbCy, -0.055);
    bL.rotation.set(0, -0.55, 0);
    const bT = new THREE.Mesh(new THREE.BoxGeometry(lightboxW - frameThick * 2, bevelW, 0.05), bevelGraphiteMat);
    bT.position.set(lbCx, lbCy + lbH * 0.5 - 0.006, -0.055);
    bT.rotation.set(0.55, 0, 0);
    addStatic(bR, chGrp);
    addStatic(bL, chGrp);
    addStatic(bT, chGrp);

    // Bloom-safe calibrated backlit lightbox (emissiveIntensity 0.42 <= 0.55 -> ZERO face blowout!)
    const chanelPortraitMat = new THREE.MeshStandardMaterial({
      color: '#dcd6d0',
      map: chanelPortraitTex,
      emissive: '#fff9f4',
      emissiveMap: chanelPortraitTex,
      emissiveIntensity: 0.42,
      roughness: 0.20,
      metalness: 0.04
    });
    const portraitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(lightboxW - frameThick * 2.08, lbH - 0.02),
      chanelPortraitMat
    );
    portraitPlane.rotation.set(0, Math.PI, 0);
    portraitPlane.position.set(lbCx, lbCy, -0.045);
    addStatic(portraitPlane, chGrp);

    // 3C. Left Bay (x = 1.44..3.59): Sleek Darkened Gloss-Black Chanel Beauty Interior
    const openCx = lightboxW + openPortalW * 0.5;
    const chFloor = new THREE.Mesh(new THREE.PlaneGeometry(openPortalW + 0.6, interiorDepth + 0.35), glossBlackMat);
    chFloor.rotation.set(-Math.PI / 2, 0, 0);
    chFloor.position.set(openCx, 0.029, interiorDepth * 0.5 - 0.10);
    addStatic(chFloor, chGrp);

    const chIntCeil = new THREE.Mesh(new THREE.BoxGeometry(openPortalW + 0.6, 0.10, interiorDepth), glossBlackMat);
    chIntCeil.position.set(openCx, portalH - 0.05, interiorDepth * 0.5);
    addStatic(chIntCeil, chGrp);

    const chSpotGeo = new THREE.CircleGeometry(0.046, 8);
    for (const sx of [lightboxW + 0.48, lightboxW + 1.12, lightboxW + 1.76]) {
      for (const sz of [0.55, 1.48]) {
        const sp = new THREE.Mesh(chSpotGeo, warmLedMat);
        sp.rotation.set(Math.PI / 2, 0, 0);
        sp.position.set(sx, portalH - 0.105, sz);
        addStatic(sp, chGrp);
      }
    }

    const chIntRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, portalH, interiorDepth), darkCharcoalInteriorMat);
    chIntRightWall.position.set(lightboxW + 0.04, portalH * 0.5, interiorDepth * 0.5);
    const chIntLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, portalH, interiorDepth), glossBlackMat);
    chIntLeftWall.position.set(totalW + 0.24, portalH * 0.5, interiorDepth * 0.5);
    const chRearWall = new THREE.Mesh(new THREE.BoxGeometry(openPortalW + 0.6, portalH, 0.16), darkCharcoalInteriorMat);
    chRearWall.position.set(openCx, portalH * 0.5, interiorDepth);
    addStatic(chIntRightWall, chGrp);
    addStatic(chIntLeftWall, chGrp);
    addStatic(chRearWall, chGrp);

    const nicheFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.58, 0.12), glossBlackMat);
    nicheFrame.position.set(lightboxW + 0.58, 1.82, interiorDepth - 0.12);
    const nicheDarkBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.46, 0.06), darkCharcoalInteriorMat);
    nicheDarkBack.position.set(lightboxW + 0.58, 1.82, interiorDepth - 0.16);
    for (const dx of [-0.41, 0.41]) {
      const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.020, 2.38, 0.020), softCoveLedMat);
      vLed.position.set(lightboxW + 0.58 + dx, 1.82, interiorDepth - 0.18);
      addStatic(vLed, chGrp);
    }
    addStatic(nicheFrame, chGrp);
    addStatic(nicheDarkBack, chGrp);

    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.96, 0.08), glossBlackMat);
    screenFrame.position.set(lightboxW + 1.62, 2.38, interiorDepth - 0.14);
    const crimsonPanel = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.42, 0.07), crimsonLacquerMat);
    crimsonPanel.position.set(lightboxW + 1.62, 1.56, interiorDepth - 0.13);
    const warmAccentLip = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.028, 0.04), softCoveLedMat);
    warmAccentLip.position.set(lightboxW + 1.62, 1.80, interiorDepth - 0.14);
    addStatic(screenFrame, chGrp);
    addStatic(crimsonPanel, chGrp);
    addStatic(warmAccentLip, chGrp);

    const shelfGeo = new THREE.BoxGeometry(0.82, 0.024, 0.28);
    const shelfLedGeo = new THREE.BoxGeometry(0.78, 0.014, 0.020);
    const bottleRectGeo = new THREE.BoxGeometry(0.064, 0.12, 0.048);
    const bottleCylGeo = new THREE.CylinderGeometry(0.031, 0.031, 0.11, 8);
    const capMiniGeo = new THREE.BoxGeometry(0.040, 0.042, 0.040);
    const amberPerfMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', emissive: '#5c3c08', emissiveIntensity: 0.25, roughness: 0.14, metalness: 0.18 });
    const blushPerfMat = new THREE.MeshStandardMaterial({ color: '#f3b7c2', emissive: '#592330', emissiveIntensity: 0.20, roughness: 0.16, metalness: 0.12 });

    for (let sh = 0; sh < 4; sh++) {
      const sy = 1.14 + sh * 0.46;
      const shelf = new THREE.Mesh(shelfGeo, smokedGlassShelfMat);
      shelf.position.set(lightboxW + 0.58, sy, interiorDepth - 0.26);
      const sLed = new THREE.Mesh(shelfLedGeo, softCoveLedMat);
      sLed.position.set(lightboxW + 0.58, sy - 0.018, interiorDepth - 0.20);
      addStatic(shelf, chGrp);
      addStatic(sLed, chGrp);

      for (let b = 0; b < 5; b++) {
        const bx = lightboxW + 0.26 + b * 0.16;
        const bMat = b % 3 === 0 ? crimsonLacquerMat : b % 3 === 1 ? amberPerfMat : blushPerfMat;
        const flacon = new THREE.Mesh(b % 2 === 0 ? bottleRectGeo : bottleCylGeo, bMat);
        flacon.position.set(bx, sy + 0.075, interiorDepth - 0.26);
        const cap = new THREE.Mesh(capMiniGeo, glossBlackMat);
        cap.position.set(bx, sy + 0.145, interiorDepth - 0.26);
        addStatic(flacon, chGrp);
        addStatic(cap, chGrp);
      }
    }

    const counterW = 1.72;
    const counterCx = lightboxW + 1.06;
    const counterBase = new THREE.Mesh(new THREE.BoxGeometry(counterW, 0.78, 0.76), glossBlackMat);
    counterBase.position.set(counterCx, 0.39, 0.88);
    const counterKick = new THREE.Mesh(new THREE.BoxGeometry(counterW + 0.02, 0.08, 0.72), bevelGraphiteMat);
    counterKick.position.set(counterCx, 0.05, 0.88);
    addStatic(counterBase, chGrp);
    addStatic(counterKick, chGrp);

    const deckGrp = new THREE.Group();
    deckGrp.position.set(counterCx, 0.90, 0.86);
    deckGrp.rotation.set(0.36, 0, 0);
    chGrp.add(deckGrp);

    const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.06, 0.05, 0.68), glossBlackMat);
    const deckRimLed = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.10, 0.018, 0.022), softCoveLedMat);
    deckRimLed.position.set(0, 0.032, -0.32);
    addStatic(deckPlate, deckGrp);
    addStatic(deckRimLed, deckGrp);

    const lipBaseGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.065, 6);
    const lipTipGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.034, 6);
    const lipColors = ['#b91c1c', '#dc2626', '#e11d48', '#be185d', '#f43f5e', '#9f1239', '#ea580c', '#fb7185'];
    const lipMats = lipColors.map((hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.22, metalness: 0.08 }));
    const goldTubeMat = new THREE.MeshStandardMaterial({ color: '#dfc068', roughness: 0.22, metalness: 0.85 });

    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 10; i++) {
        const lx = -0.68 + i * 0.095;
        const lz = -0.18 + row * 0.13;
        const tube = new THREE.Mesh(lipBaseGeo, i % 3 === 0 ? goldTubeMat : glossBlackMat);
        tube.position.set(lx, 0.058, lz);
        const tip = new THREE.Mesh(lipTipGeo, lipMats[(i + row * 3) % lipMats.length]);
        tip.position.set(lx, 0.102, lz);
        addStatic(tube, deckGrp);
        addStatic(tip, deckGrp);
      }
    }

    const compactGeo = new THREE.BoxGeometry(0.11, 0.022, 0.11);
    const panGeo = new THREE.BoxGeometry(0.085, 0.010, 0.085);
    const blushPanMat = new THREE.MeshStandardMaterial({ color: '#e5a39e', roughness: 0.52 });
    const nudePanMat = new THREE.MeshStandardMaterial({ color: '#d8beaa', roughness: 0.56 });
    for (let k = 0; k < 6; k++) {
      const kx = -0.62 + k * 0.17;
      const comp = new THREE.Mesh(compactGeo, glossBlackMat);
      comp.position.set(kx, 0.036, 0.14);
      const pan = new THREE.Mesh(panGeo, k % 2 === 0 ? blushPanMat : nudePanMat);
      pan.position.set(kx, 0.048, 0.14);
      const lid = new THREE.Mesh(compactGeo, glossBlackMat);
      lid.position.set(kx, 0.088, 0.19);
      lid.rotation.set(-1.15, 0, 0);
      addStatic(comp, deckGrp);
      addStatic(pan, deckGrp);
      addStatic(lid, deckGrp);
    }

    const mirrorStand = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.03), glossBlackMat);
    mirrorStand.position.set(0.56, 0.19, 0.04);
    mirrorStand.rotation.set(-0.22, -0.18, 0);
    const mirrorFace = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.28), mirrorChromeMat);
    mirrorFace.rotation.set(-0.22, Math.PI - 0.18, 0);
    mirrorFace.position.set(0.552, 0.19, 0.02);
    addStatic(mirrorStand, deckGrp);
    addStatic(mirrorFace, deckGrp);

    // Rich crisp linear contact AO hugging Chanel's entire front threshold!
    const chMat4 = new THREE.Matrix4()
      .makeTranslation(chRight.x, gfY, chRight.z)
      .multiply(new THREE.Matrix4().makeRotationY(chYaw));
    const chAoPos = new THREE.Vector3(totalW * 0.5, 0, -0.10).applyMatrix4(chMat4);
    wallAoQuads.push({ x: chAoPos.x, y: gfY + 0.0315, z: chAoPos.z, w: totalW + 0.35, d: 0.62, rotY: chYaw });
  }

  // ==========================================================================
  // 4. MIDGROUND LEFT-CENTER: PROMINENT BRIGHT CREAM-WHITE CORNER
  //    'M&S / PASAR RAYA G-332-336 / MARKS & SPENCER' FLAGSHIP
  //    Crisp bloom-safe channel letters, warm wood showcase floor, 5 dressed
  //    mannequins & tightly-cropped warm sunlit editorial photography backdrop!
  // ==========================================================================
  {
    const msCorner = screenToWorld(8.18, 39.2, gfY);
    const msRotY = (68.5 * Math.PI) / 180;
    const msGrp = new THREE.Group();
    msGrp.position.set(msCorner.x, gfY, msCorner.z);
    msGrp.rotation.set(0, msRotY, 0);
    group.add(msGrp);

    const shortW = 3.10;
    const longW = 8.95;
    const vitLongW = 5.45;
    const vitShortW = 1.95;
    const fasBot = 3.08;
    const fasTop = 4.22;
    const fasH = fasTop - fasBot;

    const msShortMat = new THREE.MeshStandardMaterial({
      map: msShortTex,
      emissive: '#ffffff',
      emissiveMap: msShortGlowTex,
      emissiveIntensity: 0.78,
      roughness: 0.40,
      metalness: 0.04
    });
    const msLongMat = new THREE.MeshStandardMaterial({
      map: msLongTex,
      emissive: '#ffffff',
      emissiveMap: msLongGlowTex,
      emissiveIntensity: 0.80,
      roughness: 0.40,
      metalness: 0.04
    });

    const msShortFascia = new THREE.Mesh(
      new THREE.BoxGeometry(shortW, fasH, 0.42),
      [creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, msShortMat, creamFasciaMat]
    );
    msShortFascia.position.set(-shortW * 0.5, fasBot + fasH * 0.5, -0.21);
    addStatic(msShortFascia, msGrp);

    const msLongFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, fasH, longW),
      [msLongMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat]
    );
    msLongFascia.position.set(-0.21, fasBot + fasH * 0.5, -longW * 0.5);
    addStatic(msLongFascia, msGrp);

    const msTopCove = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, longW + 0.1), softCoveLedMat);
    msTopCove.position.set(-0.04, fasTop + 0.025, -longW * 0.5);
    const msShortCove = new THREE.Mesh(new THREE.BoxGeometry(shortW, 0.045, 0.06), softCoveLedMat);
    msShortCove.position.set(-shortW * 0.5, fasTop + 0.025, -0.04);
    addStatic(msTopCove, msGrp);
    addStatic(msShortCove, msGrp);

    const msLeftPier = new THREE.Mesh(new THREE.BoxGeometry(shortW - vitShortW, fasBot, 0.46), creamFasciaMat);
    msLeftPier.position.set(-(vitShortW + (shortW - vitShortW) * 0.5), fasBot * 0.5, -0.23);
    addStatic(msLeftPier, msGrp);

    const vitDepth = 2.15;
    const vitDeck = new THREE.Mesh(
      new THREE.BoxGeometry(vitDepth, 0.09, vitLongW),
      [matteBlackMat, matteBlackMat, msWoodFloorMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    vitDeck.position.set(-vitDepth * 0.5, 0.045, -vitLongW * 0.5);
    const vitCeil = new THREE.Mesh(new THREE.BoxGeometry(vitDepth, 0.08, vitLongW), whiteTrimMat);
    vitCeil.position.set(-vitDepth * 0.5, fasBot - 0.04, -vitLongW * 0.5);
    addStatic(vitDeck, msGrp);
    addStatic(vitCeil, msGrp);

    const botRailLong = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.058, vitLongW + 0.02), matteBlackMat);
    botRailLong.position.set(-0.024, 0.038, -vitLongW * 0.5);
    const botRailShort = new THREE.Mesh(new THREE.BoxGeometry(vitShortW + 0.02, 0.058, 0.048), matteBlackMat);
    botRailShort.position.set(-vitShortW * 0.5, 0.038, -0.024);
    const topRailLong = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.042, vitLongW + 0.02), matteBlackMat);
    topRailLong.position.set(-0.024, fasBot - 0.022, -vitLongW * 0.5);
    const topRailShort = new THREE.Mesh(new THREE.BoxGeometry(vitShortW + 0.02, 0.042, 0.048), matteBlackMat);
    topRailShort.position.set(-vitShortW * 0.5, fasBot - 0.022, -0.024);
    const cornerSeam = new THREE.Mesh(new THREE.BoxGeometry(0.014, fasBot - 0.08, 0.014), matteBlackMat);
    cornerSeam.position.set(-0.012, fasBot * 0.5, -0.012);
    const rightGlassPost = new THREE.Mesh(new THREE.BoxGeometry(0.048, fasBot, 0.045), matteBlackMat);
    rightGlassPost.position.set(-0.024, fasBot * 0.5, -vitLongW);
    addStatic(botRailLong, msGrp);
    addStatic(botRailShort, msGrp);
    addStatic(topRailLong, msGrp);
    addStatic(topRailShort, msGrp);
    addStatic(cornerSeam, msGrp);
    addStatic(rightGlassPost, msGrp);

    const vitLedBar = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.020, vitLongW - 0.2), softCoveLedMat);
    vitLedBar.position.set(-0.22, fasBot - 0.085, -vitLongW * 0.5);
    addStatic(vitLedBar, msGrp);
    const trackSpotGeo = new THREE.CircleGeometry(0.058, 8);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(trackSpotGeo, warmLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(-0.72, fasBot - 0.085, -(0.55 + i * 0.88));
      addStatic(sp, msGrp);
    }

    // Bloom-safe tightly-cropped warm sepia editorial photography backdrop (emissive 0.26 -> lush deep prints!)
    const msBackdropMat = new THREE.MeshStandardMaterial({
      map: msBackdropTex,
      emissive: '#fff2d8',
      emissiveMap: msBackdropTex,
      emissiveIntensity: 0.26,
      roughness: 0.38
    });
    const vitBackLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.08, fasBot - 0.14), msBackdropMat);
    vitBackLong.rotation.set(0, Math.PI / 2, 0);
    vitBackLong.position.set(-(vitDepth - 0.04), 0.08 + (fasBot - 0.14) * 0.5, -vitLongW * 0.5);
    addStatic(vitBackLong, msGrp);

    const vitSolidShell = new THREE.Mesh(new THREE.BoxGeometry(0.18, fasTop, vitLongW + 0.1), creamFasciaMat);
    vitSolidShell.position.set(-(vitDepth + 0.09), fasTop * 0.5, -vitLongW * 0.5);
    const vitSideReturn = new THREE.Mesh(new THREE.BoxGeometry(vitDepth, fasBot, 0.16), creamFasciaMat);
    vitSideReturn.position.set(-vitDepth * 0.5, fasBot * 0.5, -(vitLongW + 0.08));
    addStatic(vitSolidShell, msGrp);
    addStatic(vitSideReturn, msGrp);

    // 5 Sculpted 3D Dressed Mannequins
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

    const mannequinSpecs = [
      { x: -1.26, z: -0.68, rotY: 0.45, style: 'trousers', topMat: mOliveMat, bottomMat: mCreamLinenMat },
      { x: -0.96, z: -1.58, rotY: 1.15, style: 'dress', dressMat: mEspressoMat, bagMat: mIvoryBagMat },
      { x: -0.88, z: -2.56, rotY: 1.38, style: 'dress', topMat: mCamelMat, bottomMat: mCreamLinenMat },
      { x: -0.96, z: -3.56, rotY: 1.48, style: 'dress', topMat: mCreamLinenMat, bottomMat: mSandMat },
      { x: -0.86, z: -4.58, rotY: 1.62, style: 'dress', topMat: mCreamLinenMat, bottomMat: mCamelMat, bagMat: mEspressoMat }
    ];

    for (const ms of mannequinSpecs) {
      const m = createDressedMannequin(THREE, mGeos, {
        ...ms,
        headMat: mHeadMat,
        skinMat: mSkinMat,
        standMat: matteBlackMat
      });
      m.position.set(ms.x, 0.09, ms.z);
      msGrp.add(m);
    }

    const glassLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.06, fasBot - 0.10), clearGlassSheenMat);
    glassLong.rotation.set(0, Math.PI / 2, 0);
    glassLong.position.set(-0.022, 0.06 + (fasBot - 0.10) * 0.5, -vitLongW * 0.5);
    const glassShort = new THREE.Mesh(new THREE.PlaneGeometry(vitShortW - 0.06, fasBot - 0.10), clearGlassSheenMat);
    glassShort.position.set(-vitShortW * 0.5, 0.06 + (fasBot - 0.10) * 0.5, -0.022);
    const decalLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.35, 0.42), glassDecalMat);
    decalLong.rotation.set(0, Math.PI / 2, 0);
    decalLong.position.set(-0.012, 1.15, -vitLongW * 0.5);
    addStatic(glassLong, msGrp);
    addStatic(glassShort, msGrp);
    addStatic(decalLong, msGrp);

    const entW = longW - vitLongW;
    const entBack = new THREE.Mesh(new THREE.BoxGeometry(0.16, fasBot, entW), creamFasciaMat);
    entBack.position.set(-1.85, fasBot * 0.5, -(vitLongW + entW * 0.5));
    const entCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.85, entW), softCoveLedMat);
    entCeil.rotation.set(Math.PI / 2, 0, 0);
    entCeil.position.set(-0.92, fasBot - 0.04, -(vitLongW + entW * 0.5));
    const entPierR = new THREE.Mesh(new THREE.BoxGeometry(0.65, fasTop, 0.88), creamFasciaMat);
    entPierR.position.set(-0.32, fasTop * 0.5, -(longW - 0.44));
    addStatic(entBack, msGrp);
    addStatic(entCeil, msGrp);
    addStatic(entPierR, msGrp);

    const smallMSPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.28), msShortMat);
    smallMSPlaque.rotation.set(0, Math.PI / 2, 0);
    smallMSPlaque.position.set(0.015, 1.88, -(longW - 0.44));
    addStatic(smallMSPlaque, msGrp);

    const easel = new THREE.Group();
    easel.position.set(0.22, 0, -(vitLongW + 0.34));
    easel.rotation.set(0, 1.25, 0);
    const eBoardA = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.03), matteBlackMat);
    eBoardA.position.set(0, 0.40, -0.08);
    eBoardA.rotation.set(0.18, 0, 0);
    const eBoardB = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.03), matteBlackMat);
    eBoardB.position.set(0, 0.40, 0.08);
    eBoardB.rotation.set(-0.18, 0, 0);
    const eCard = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.54), whiteTrimMat);
    eCard.rotation.set(0.18, Math.PI, 0);
    eCard.position.set(0, 0.42, -0.105);
    easel.add(eBoardA, eBoardB, eCard);
    msGrp.add(easel);

    // Rich linear contact AO strips along M&S showcase plinths + easel circular AO
    const msMat4 = new THREE.Matrix4()
      .makeTranslation(msCorner.x, gfY, msCorner.z)
      .multiply(new THREE.Matrix4().makeRotationY(msRotY));
    const msAoL = new THREE.Vector3(0.08, 0, -vitLongW * 0.5).applyMatrix4(msMat4);
    const msAoS = new THREE.Vector3(-vitShortW * 0.5, 0, 0.08).applyMatrix4(msMat4);
    const msAoE = new THREE.Vector3(0.22, 0, -(vitLongW + 0.34)).applyMatrix4(msMat4);
    wallAoQuads.push(
      { x: msAoL.x, y: gfY + 0.0315, z: msAoL.z, w: vitLongW + 0.25, d: 0.56, rotY: msRotY + Math.PI / 2 },
      { x: msAoS.x, y: gfY + 0.0315, z: msAoS.z, w: vitShortW + 0.25, d: 0.56, rotY: msRotY }
    );
    colAoQuads.push({ x: msAoE.x, y: gfY + 0.0315, z: msAoE.z, w: 0.82, d: 0.82 });
  }

  // ==========================================================================
  // 5. FAR-CENTER OPEN GALLERY SIGHTLINE TO CRISP BLACK-FASCIA 'ALDO' STOREFRONT
  //    Bloom-safe exposure (0.20..0.95) so ALDO & '20%' stay razor sharp!
  // ==========================================================================
  {
    const galleryDepth = 17.9;
    const aldoCenter = screenToWorld(galleryDepth, 62.0, gfY);
    const aldoGrp = new THREE.Group();
    aldoGrp.position.set(aldoCenter.x, gfY, aldoCenter.z);
    aldoGrp.rotation.set(0, YAW, 0);
    group.add(aldoGrp);

    const aldoW = 4.35;
    const aldoFasBot = 2.98;
    const aldoFasTop = 3.68;

    const aldoFasciaMat = new THREE.MeshStandardMaterial({
      map: aldoFasciaTex,
      emissive: '#ffffff',
      emissiveMap: aldoFasciaTex,
      emissiveIntensity: 0.96,
      roughness: 0.30
    });
    const aldoFascia = new THREE.Mesh(
      new THREE.BoxGeometry(aldoW, aldoFasTop - aldoFasBot, 0.34),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, aldoFasciaMat, matteBlackMat]
    );
    aldoFascia.position.set(0, (aldoFasBot + aldoFasTop) * 0.5, 0);
    addStatic(aldoFascia, aldoGrp);

    const farHeader = new THREE.Mesh(new THREE.BoxGeometry(36.0, 0.92, 0.48), plasterCeilMat);
    farHeader.position.set(6.8, 4.10, -0.02);
    addStatic(farHeader, aldoGrp);

    for (const px of [-aldoW * 0.5 + 0.14, aldoW * 0.5 - 0.14]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.28, aldoFasBot, 0.38), matteBlackMat);
      jamb.position.set(px, aldoFasBot * 0.5, 0);
      addStatic(jamb, aldoGrp);
    }
    const aldoBackMat = new THREE.MeshStandardMaterial({
      map: aldoBackwallTex,
      emissive: '#fff4e0',
      emissiveMap: aldoBackwallTex,
      emissiveIntensity: 0.22,
      roughness: 0.38
    });
    const aldoBack = new THREE.Mesh(new THREE.PlaneGeometry(aldoW - 0.3, aldoFasBot), aldoBackMat);
    aldoBack.position.set(0, aldoFasBot * 0.5, -2.35);
    const aldoIntCeil = new THREE.Mesh(new THREE.PlaneGeometry(aldoW, 2.4), softCoveLedMat);
    aldoIntCeil.rotation.set(Math.PI / 2, 0, 0);
    aldoIntCeil.position.set(0, aldoFasBot - 0.04, -1.18);
    const aldoIntFloor = new THREE.Mesh(new THREE.PlaneGeometry(aldoW, 2.4), whiteTrimMat);
    aldoIntFloor.rotation.set(-Math.PI / 2, 0, 0);
    aldoIntFloor.position.set(0, 0.030, -1.18);
    addStatic(aldoBack, aldoGrp);
    addStatic(aldoIntCeil, aldoGrp);
    addStatic(aldoIntFloor, aldoGrp);

    for (const tx of [-0.75, 0.78]) {
      const tbl = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.78, 0.62), whiteTrimMat);
      tbl.position.set(tx, 0.39, -1.12);
      addStatic(tbl, aldoGrp);
      const prop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.22), matteBlackMat);
      prop.position.set(tx, 0.87, -1.12);
      addStatic(prop, aldoGrp);
    }

    const promo20Mat = new THREE.MeshStandardMaterial({
      map: promo20Tex,
      emissive: '#ffffff',
      emissiveMap: promo20Tex,
      emissiveIntensity: 0.18,
      roughness: 0.32
    });
    const leftBayWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, aldoFasTop, 0.32), whiteTrimMat);
    leftBayWall.position.set(-aldoW * 0.5 - 1.72, aldoFasTop * 0.5, -0.35);
    const promo20Panel = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.68), promo20Mat);
    promo20Panel.position.set(-aldoW * 0.5 - 0.58, 1.48, -0.17);
    addStatic(leftBayWall, aldoGrp);
    addStatic(promo20Panel, aldoGrp);

    const rightBoutiqueMat = new THREE.MeshStandardMaterial({
      map: rightBoutiqueTex,
      emissive: '#ffe4b4',
      emissiveMap: rightBoutiqueTex,
      emissiveIntensity: 0.24,
      roughness: 0.38
    });
    const rPier = new THREE.Mesh(new THREE.BoxGeometry(1.05, aldoFasTop, 0.55), creamFasciaMat);
    rPier.position.set(aldoW * 0.5 + 3.45, aldoFasTop * 0.5, 0.22);
    const rVista = new THREE.Mesh(new THREE.PlaneGeometry(14.0, aldoFasTop), rightBoutiqueMat);
    rVista.position.set(aldoW * 0.5 + 10.8, aldoFasTop * 0.5, -0.35);
    const farBin = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.72, 12), mirrorChromeMat);
    farBin.position.set(aldoW * 0.5 + 3.65, 0.36, 0.65);
    addStatic(rPier, aldoGrp);
    addStatic(rVista, aldoGrp);
    addStatic(farBin, aldoGrp);
  }

  // ==========================================================================
  // 6. MID-RIGHT HERO SILKY BRUSHED DARK CHAMPAGNE-TITANIUM COLUMN
  //    Honed marble plinth (ZERO white specular hotspot!), 3 physically recessed
  //    gold reveal bands, rich grounded contact AO ring + subtle bronze floor
  //    reflection smear on satin espresso-walnut runner!
  // ==========================================================================
  {
    const addChampagneColumn = (cx, cz, r, withRefl = false) => {
      const colGrp = new THREE.Group();
      colGrp.position.set(cx, gfY, cz);
      group.add(colGrp);

      const plinthH = 0.35;
      const topH = ceilY - gfY + 0.02;
      const bandYs = [1.08, 2.24, 3.40];
      const bandH = 0.076;
      const halfB = bandH * 0.5;

      const segRanges = [
        [plinthH, bandYs[0] - halfB],
        [bandYs[0] + halfB, bandYs[1] - halfB],
        [bandYs[1] + halfB, bandYs[2] - halfB],
        [bandYs[2] + halfB, topH]
      ];
      for (const [y0, y1] of segRanges) {
        const segH = y1 - y0;
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(r, r, segH, 30), titaniumColMat);
        seg.position.set(0, y0 + segH * 0.5, 0);
        addStatic(seg, colGrp);
      }

      for (const by of bandYs) {
        const gBand = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.010, r - 0.010, bandH + 0.008, 30), goldBandMat);
        gBand.position.set(0, by, 0);
        addStatic(gBand, colGrp);
      }

      const ceilGroove = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.006, r - 0.006, 0.016, 24), matteBlackMat);
      ceilGroove.position.set(0, ceilY - gfY - 0.008, 0);
      addStatic(ceilGroove, colGrp);

      // Honed veined Calacatta marble plinth (flat top w/ slim recessed dark shadow collar — ZERO glare glint!)
      const plinthBody = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.026, r + 0.032, plinthH - 0.03, 28), veinedMarbleMat);
      plinthBody.position.set(0, 0.03 + (plinthH - 0.03) * 0.5, 0);
      const plinthCollar = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.008, r + 0.008, 0.016, 24), matteBlackMat);
      plinthCollar.position.set(0, plinthH + 0.006, 0);
      addStatic(plinthBody, colGrp);
      addStatic(plinthCollar, colGrp);

      // Rich grounded dark contact AO ring extending cleanly ~24cm beyond plinth edge!
      colAoQuads.push({ x: cx, y: gfY + 0.0315, z: cz, w: (r + 0.34) * 2, d: (r + 0.34) * 2 });

      // Subtle blurred bronze-gold cylindrical reflection cast forward onto satin espresso-walnut runner!
      if (withRefl) {
        const reflMesh = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.1, 2.35), colReflMat);
        reflMesh.rotation.set(-Math.PI / 2, 0, YAW);
        reflMesh.position.set(cx - FWD_X * 1.48, gfY + 0.0294, cz - FWD_Z * 1.48);
        reflMesh.renderOrder = 3;
        reflMesh.userData.noMerge = true;
        group.add(reflMesh);
      }
    };

    const heroColPos = screenToWorld(5.15, 73.2, gfY);
    addChampagneColumn(heroColPos.x, heroColPos.z, 0.78, true);

    const bgColPos = screenToWorld(10.6, 81.8, gfY);
    addChampagneColumn(bgColPos.x, bgColPos.z, 0.54, false);
  }

  // ==========================================================================
  // 7. SMOOTH WARM-WHITE LUXE G CEILING, GENTLY CURVED TOP-RIGHT SOFFIT,
  //    SOFT-HALO PIN-SPOTS, LINEAR AC DIFFUSERS & 2 GLOWING GREEN '← KELUAR'!
  // ==========================================================================
  {
    const ceilPlane = new THREE.Mesh(new THREE.PlaneGeometry(22.0, 23.0), plasterCeilMat);
    ceilPlane.rotation.set(Math.PI / 2, 0, 0);
    ceilPlane.position.set(88.6, ceilY, -5.2);
    addStatic(ceilPlane);

    const slotStart = screenToWorld(4.9, 27.2, ceilY - 0.010);
    const slotEnd = screenToWorld(15.5, 53.5, ceilY - 0.010);
    const slotDx = slotEnd.x - slotStart.x;
    const slotDz = slotEnd.z - slotStart.z;
    const slotLen = Math.hypot(slotDx, slotDz);
    const slotYaw = -Math.atan2(slotDz, slotDx);
    const ceilSlot = new THREE.Mesh(new THREE.BoxGeometry(slotLen, 0.020, 0.052), ceilSlotMat);
    ceilSlot.position.set((slotStart.x + slotEnd.x) * 0.5, ceilY - 0.010, (slotStart.z + slotEnd.z) * 0.5);
    ceilSlot.rotation.set(0, slotYaw, 0);
    addStatic(ceilSlot);

    const soffitCtrl = [
      screenToWorld(3.4, 96.5, ceilY),
      screenToWorld(4.8, 90.8, ceilY),
      screenToWorld(6.8, 88.2, ceilY),
      screenToWorld(9.8, 88.8, ceilY),
      screenToWorld(14.8, 93.2, ceilY)
    ].map((p) => new THREE.Vector3(p.x, ceilY, p.z));
    const smoothSoffitCurve = new THREE.CatmullRomCurve3(soffitCtrl);
    const sampledPts = smoothSoffitCurve.getPoints(20);

    const bulkShape = new THREE.Shape();
    for (let i = 0; i < sampledPts.length; i++) {
      const p = sampledPts[i];
      if (i === 0) bulkShape.moveTo(p.x, -p.z);
      else bulkShape.lineTo(p.x, -p.z);
    }
    for (let i = sampledPts.length - 1; i >= 0; i--) {
      const p = sampledPts[i];
      bulkShape.lineTo(p.x + RIGHT_X * 4.8, -(p.z + RIGHT_Z * 4.8));
    }
    bulkShape.closePath();
    const bulkGeo = new THREE.ExtrudeGeometry(bulkShape, { depth: 0.24, bevelEnabled: false });
    const bulkMesh = new THREE.Mesh(bulkGeo, creamFasciaMat);
    bulkMesh.rotation.set(-Math.PI / 2, 0, 0);
    bulkMesh.position.set(0, ceilY - 0.24, 0);
    addStatic(bulkMesh);

    const covePts = sampledPts.map((p) => new THREE.Vector3(p.x, ceilY - 0.025, p.z));
    const coveTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(covePts), 18, 0.020, 6, false),
      softCoveLedMat
    );
    addStatic(coveTube);

    const pinTrimGeo = new THREE.CylinderGeometry(0.064, 0.064, 0.014, 10);
    const pinLensGeo = new THREE.CircleGeometry(0.050, 10);
    const pinHaloGeo = new THREE.PlaneGeometry(0.68, 0.68);
    const pinSpotCoords = [
      [5.2, 53.5], [5.2, 81.0],
      [7.4, 41.0], [7.4, 62.0], [7.4, 82.0],
      [10.0, 46.0], [10.0, 62.0], [10.0, 78.0],
      [13.0, 52.0], [13.0, 66.0], [13.0, 79.0],
      [15.8, 57.0], [15.8, 69.0]
    ];
    for (const [pd, psx] of pinSpotCoords) {
      const pt = screenToWorld(pd, psx, ceilY);
      const trim = new THREE.Mesh(pinTrimGeo, softPinTrimMat);
      trim.position.set(pt.x, ceilY - 0.007, pt.z);
      const lens = new THREE.Mesh(pinLensGeo, warmLedMat);
      lens.rotation.set(Math.PI / 2, 0, 0);
      lens.position.set(pt.x, ceilY - 0.016, pt.z);
      const halo = new THREE.Mesh(pinHaloGeo, warmHaloMat);
      halo.rotation.set(Math.PI / 2, 0, 0);
      halo.position.set(pt.x, ceilY - 0.004, pt.z);
      addStatic(trim);
      addStatic(lens);
      addStatic(halo);
    }

    const acFrameGeo = new THREE.BoxGeometry(1.38, 0.018, 0.14);
    const acLouverGeo = new THREE.BoxGeometry(1.32, 0.022, 0.018);
    const acSpecs = [
      { d: 5.4, sx: 61.5, rotY: YAW - Math.PI * 0.5 },
      { d: 6.2, sx: 24.5, rotY: YAW - Math.PI * 0.5 },
      { d: 9.8, sx: 47.0, rotY: YAW - Math.PI * 0.5 },
      { d: 13.6, sx: 60.5, rotY: YAW - Math.PI * 0.5 }
    ];
    for (const ac of acSpecs) {
      const pt = screenToWorld(ac.d, ac.sx, ceilY);
      const acGrp = new THREE.Group();
      acGrp.position.set(pt.x, ceilY - 0.009, pt.z);
      acGrp.rotation.set(0, ac.rotY, 0);
      const frame = new THREE.Mesh(acFrameGeo, whiteTrimMat);
      addStatic(frame, acGrp);
      for (const lz of [-0.040, 0, 0.040]) {
        const slot = new THREE.Mesh(acLouverGeo, acDarkSlotMat);
        slot.position.set(0, -0.004, lz);
        addStatic(slot, acGrp);
      }
      group.add(acGrp);
    }

    const keluarMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#ffffff',
      emissiveMap: keluarTex,
      emissiveIntensity: 0.96,
      roughness: 0.24
    });
    const keluarRimMat = new THREE.MeshStandardMaterial({ color: '#065f46', roughness: 0.35, metalness: 0.3 });
    const rodGeo = new THREE.CylinderGeometry(0.010, 0.010, 1.0, 6);

    const keluarDefs = [
      { d: 6.85, sx: 50.5, y: ceilY - 0.34, w: 0.86, h: 0.30 },
      { d: 11.4, sx: 58.8, y: ceilY - 0.32, w: 0.84, h: 0.29 }
    ];
    for (const kd of keluarDefs) {
      const pt = screenToWorld(kd.d, kd.sx, kd.y);
      const kg = new THREE.Group();
      kg.position.set(pt.x, kd.y, pt.z);
      kg.rotation.set(0, YAW, 0);
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(kd.w, kd.h, 0.065),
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
  // 8. FOREGROUND-RIGHT CURVED OVAL FRAMELESS GLASS & MIRROR-CHROME BALUSTRADE
  // ==========================================================================
  {
    const railSpecs = [
      { d: 3.1, sx: 103.5 },
      { d: 4.1, sx: 96.0 },
      { d: 5.4, sx: 92.5 },
      { d: 7.0, sx: 91.5 },
      { d: 8.8, sx: 93.2 }
    ];
    const railPts = railSpecs.map((s) => {
      const w = screenToWorld(s.d, s.sx, gfY);
      return new THREE.Vector3(w.x, gfY, w.z);
    });

    const topPts = railPts.map((p) => new THREE.Vector3(p.x, gfY + 1.04, p.z));
    const shoePts = railPts.map((p) => new THREE.Vector3(p.x, gfY + 0.055, p.z));
    const topRailGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts), 16, 0.028, 6, false);
    const shoeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(shoePts), 14, 0.036, 6, false);
    addStatic(new THREE.Mesh(topRailGeo, mirrorChromeMat));
    addStatic(new THREE.Mesh(shoeGeo, bevelGraphiteMat));

    const spigotGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.16, 6);
    for (let i = 0; i < railPts.length - 1; i++) {
      const a = railPts[i];
      const b = railPts[i + 1];
      const segLen = a.distanceTo(b);
      const midX = (a.x + b.x) * 0.5;
      const midZ = (a.z + b.z) * 0.5;
      const segYaw = -Math.atan2(b.z - a.z, b.x - a.x);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.94, 0.016), clearGlassSheenMat);
      pane.position.set(midX, gfY + 0.55, midZ);
      pane.rotation.set(0, segYaw, 0);
      addStatic(pane);

      const spigot = new THREE.Mesh(spigotGeo, mirrorChromeMat);
      spigot.position.set(a.x, gfY + 0.11, a.z);
      addStatic(spigot);

      wallAoQuads.push({ x: midX, y: gfY + 0.0315, z: midZ, w: segLen + 0.12, d: 0.34, rotY: segYaw });
    }
  }

  // ==========================================================================
  // 9. BATCHED CONTACT AO SHADOWS & FLOOR SPOTLIGHT POOLS (minimal draw calls!)
  // ==========================================================================
  if (colAoQuads.length > 0) {
    const colAoMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, colAoQuads), colAoMat);
    colAoMesh.renderOrder = 4;
    colAoMesh.userData.noMerge = true;
    group.add(colAoMesh);
  }
  if (wallAoQuads.length > 0) {
    const wallAoMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, wallAoQuads), wallAoMat);
    wallAoMesh.renderOrder = 4;
    wallAoMesh.userData.noMerge = true;
    group.add(wallAoMesh);
  }
  if (floorPoolQuads.length > 0) {
    const poolMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, floorPoolQuads), floorPoolMat);
    poolMesh.renderOrder = 3;
    poolMesh.userData.noMerge = true;
    group.add(poolMesh);
  }

  return { group };
}
