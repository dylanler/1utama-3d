// ============================================================================
// POV-27 HERO MODULE (PHASE 4 AAA) — GF LUXE G:
//   CHANEL PORTAL, M&S CORNER FLAGSHIP, ALDO & CHAMPAGNE-TITANIUM COLUMNS
// Aligned mathematically with locked POV-27 camera:
//   floor: 1 (gfY = 6.0), x: 98.2, z: -1.8, yaw: 1.6067, pitch: 0.0, fov: 64°
// Strictly clear of POV-26 (z <= 6.2), zero Z-fighting above gfY + 0.022 reflector,
// high-res painterly Canvas2D textures ({ willReadFrequently: true }), < 12k tris.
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

// Deterministic pseudo-random helper for painterly hair strands & micro-grain
function hashRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// ============================================================================
// PAINTERLY PHOTOREALISTIC EDITORIAL PORTRAIT — CHANEL N°1 CAMPAIGN (512x1024)
// Soft multi-pass studio beauty lighting, warm porcelain/peach/umber modeling,
// feathered brows & organic strand-rendered hair, translucent ruby glass flacon.
// ============================================================================
function paintChanelPortrait(c, w, h) {
  // 1. Soft photographic studio background with deep velvet-crimson top vignette
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.00, '#2e050b');
  bg.addColorStop(0.11, '#68101c');
  bg.addColorStop(0.24, '#b86c70');
  bg.addColorStop(0.38, '#efe3dc');
  bg.addColorStop(0.72, '#f5ece6');
  bg.addColorStop(1.00, '#e3d5cc');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Velvet crimson upper-corner editorial aura (matches real Chanel N°1 lightbox)
  for (const [gx, gy, r1] of [[w * 0.04, h * 0.05, w * 0.56], [w * 0.96, h * 0.05, w * 0.56]]) {
    const rg = c.createRadialGradient(gx, gy, 14, gx, gy, r1);
    rg.addColorStop(0.0, 'rgba(138, 14, 28, 0.92)');
    rg.addColorStop(0.45, 'rgba(116, 12, 24, 0.52)');
    rg.addColorStop(1.0, 'rgba(116, 12, 24, 0)');
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h * 0.45);
  }

  // 2. Lush Organic Dark Hair Base Silhouette (tight editorial crop filling frame width!)
  c.save();
  const hairBase = c.createLinearGradient(0, h * 0.04, w, h * 0.92);
  hairBase.addColorStop(0.00, '#0d090a');
  hairBase.addColorStop(0.30, '#1e1616');
  hairBase.addColorStop(0.55, '#130e0f');
  hairBase.addColorStop(0.82, '#211817');
  hairBase.addColorStop(1.00, '#090708');
  c.fillStyle = hairBase;
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.025);
  c.bezierCurveTo(w * 0.90, h * 0.03, w * 1.05, h * 0.24, w * 1.05, h * 0.52);
  c.lineTo(w * 1.05, h * 0.98);
  c.lineTo(-w * 0.05, h * 0.98);
  c.lineTo(-w * 0.05, h * 0.52);
  c.bezierCurveTo(-w * 0.05, h * 0.24, w * 0.10, h * 0.03, w * 0.50, h * 0.025);
  c.closePath();
  c.fill();

  // Soft studio highlight sheen across hair crown & sides (broad soft gradient, NOT sharp stripes!)
  for (const [hx, hy, rx, ry, a] of [
    [w * 0.24, h * 0.16, w * 0.18, h * 0.07, 0.24],
    [w * 0.76, h * 0.16, w * 0.18, h * 0.07, 0.22],
    [w * 0.09, h * 0.44, w * 0.10, h * 0.16, 0.16],
    [w * 0.91, h * 0.44, w * 0.10, h * 0.16, 0.16]
  ]) {
    const hg = c.createRadialGradient(hx, hy, 4, hx, hy, Math.max(rx, ry));
    hg.addColorStop(0.0, `rgba(128, 96, 86, ${a})`);
    hg.addColorStop(0.55, `rgba(74, 52, 48, ${a * 0.45})`);
    hg.addColorStop(1.0, 'rgba(42, 30, 28, 0)');
    c.fillStyle = hg;
    c.fillRect(hx - rx * 1.5, hy - ry * 1.5, rx * 3.0, ry * 3.0);
  }

  // 110 fine layered organic hair strands curving naturally around crown & temples
  c.lineCap = 'round';
  for (let i = 0; i < 110; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const t = (i / 110);
    const jitter = (hashRand(i * 3.1) - 0.5) * 0.06;
    const lum = hashRand(i * 7.7);
    c.strokeStyle = lum > 0.72
      ? `rgba(176, 146, 136, ${0.06 + lum * 0.08})`
      : lum > 0.35
        ? `rgba(68, 48, 44, ${0.18 + lum * 0.15})`
        : `rgba(14, 9, 10, ${0.35 + lum * 0.25})`;
    c.lineWidth = 1.0 + hashRand(i * 5.3) * 2.2;
    c.beginPath();
    c.moveTo(w * (0.50 + side * (0.01 + t * 0.08)), h * (0.04 + t * 0.08));
    c.bezierCurveTo(
      w * (0.50 + side * (0.28 + t * 0.24 + jitter)),
      h * (0.12 + t * 0.14),
      w * (0.50 + side * (0.44 + t * 0.12 - jitter)),
      h * (0.34 + t * 0.20),
      w * (0.50 + side * (0.42 + t * 0.14)),
      h * (0.68 + t * 0.24)
    );
    c.stroke();
  }

  // Subtle natural center part scalp glow
  const partG = c.createLinearGradient(w * 0.49, h * 0.04, w * 0.50, h * 0.195);
  partG.addColorStop(0, 'rgba(180, 140, 128, 0.12)');
  partG.addColorStop(0.6, 'rgba(235, 206, 194, 0.48)');
  partG.addColorStop(1, 'rgba(246, 224, 212, 0.85)');
  c.strokeStyle = partG;
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(w * 0.494, h * 0.045);
  c.quadraticCurveTo(w * 0.490, h * 0.12, w * 0.497, h * 0.195);
  c.stroke();
  c.restore();

  // 3. Soft Studio Neck, Bare Shoulders & Clavicle Modeling
  const neckGrad = c.createLinearGradient(w * 0.12, h * 0.65, w * 0.86, h * 0.99);
  neckGrad.addColorStop(0.00, '#e9cfc2');
  neckGrad.addColorStop(0.32, '#f6e4da');
  neckGrad.addColorStop(0.68, '#dfbfb2');
  neckGrad.addColorStop(1.00, '#c2998c');
  c.fillStyle = neckGrad;
  c.beginPath();
  c.moveTo(w * 0.23, h * 0.64);
  c.lineTo(w * 0.77, h * 0.64);
  c.bezierCurveTo(w * 0.80, h * 0.80, w * 0.94, h * 0.88, w * 1.02, h);
  c.lineTo(-w * 0.02, h);
  c.bezierCurveTo(w * 0.06, h * 0.88, w * 0.20, h * 0.80, w * 0.23, h * 0.64);
  c.closePath();
  c.fill();

  // Soft studio rim along lower-left shoulder
  const shoulderHi = c.createRadialGradient(w * 0.14, h * 0.89, 10, w * 0.18, h * 0.90, w * 0.30);
  shoulderHi.addColorStop(0, 'rgba(255, 245, 238, 0.65)');
  shoulderHi.addColorStop(1, 'rgba(255, 245, 238, 0)');
  c.fillStyle = shoulderHi;
  c.fillRect(0, h * 0.76, w * 0.48, h * 0.24);

  // Deep realistic cast shadow under jawline onto neck
  const jawShadow = c.createRadialGradient(w * 0.50, h * 0.72, 16, w * 0.50, h * 0.76, w * 0.34);
  jawShadow.addColorStop(0.0, 'rgba(132, 84, 74, 0.58)');
  jawShadow.addColorStop(0.55, 'rgba(156, 106, 94, 0.28)');
  jawShadow.addColorStop(1.0, 'rgba(156, 106, 94, 0)');
  c.fillStyle = jawShadow;
  c.fillRect(w * 0.12, h * 0.66, w * 0.76, h * 0.24);

  // Subtle neck sternocleidomastoid & collarbone contour shadows
  for (const [cx, cy, rw, rh, a] of [
    [w * 0.34, h * 0.83, 62, 46, 0.22],
    [w * 0.64, h * 0.83, 62, 46, 0.24],
    [w * 0.48, h * 0.91, 95, 22, 0.18]
  ]) {
    const sg = c.createRadialGradient(cx, cy, 4, cx, cy, rw);
    sg.addColorStop(0, `rgba(148, 100, 90, ${a})`);
    sg.addColorStop(1, 'rgba(148, 100, 90, 0)');
    c.fillStyle = sg;
    c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  }

  // 4. Sculpted Painterly Beauty-Photography Face (warm porcelain/peach/umber modeling!)
  c.save();
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.175);
  c.bezierCurveTo(w * 0.79, h * 0.182, w * 0.93, h * 0.31, w * 0.90, h * 0.49);
  c.bezierCurveTo(w * 0.86, h * 0.635, w * 0.68, h * 0.742, w * 0.50, h * 0.748);
  c.bezierCurveTo(w * 0.32, h * 0.742, w * 0.14, h * 0.635, w * 0.10, h * 0.49);
  c.bezierCurveTo(w * 0.07, h * 0.31, w * 0.21, h * 0.182, w * 0.50, h * 0.175);
  c.closePath();
  c.clip();

  // Warm luminous editorial foundation gradient (NEVER pure stark white!)
  const skinBase = c.createRadialGradient(w * 0.47, h * 0.39, 18, w * 0.50, h * 0.47, w * 0.54);
  skinBase.addColorStop(0.00, '#fbf0e8');
  skinBase.addColorStop(0.38, '#f5dfd2');
  skinBase.addColorStop(0.68, '#e6c5b6');
  skinBase.addColorStop(0.88, '#cfA394');
  skinBase.addColorStop(1.00, '#b58476');
  c.fillStyle = skinBase;
  c.fillRect(0, h * 0.15, w, h * 0.62);

  // Soft studio forehead & cheekbone specular glow (dewy luxury skincare look!)
  for (const [hx, hy, hr, a] of [
    [w * 0.48, h * 0.28, w * 0.24, 0.42],
    [w * 0.27, h * 0.48, w * 0.15, 0.34],
    [w * 0.73, h * 0.48, w * 0.14, 0.30],
    [w * 0.50, h * 0.70, w * 0.11, 0.32]
  ]) {
    const hi = c.createRadialGradient(hx, hy, 4, hx, hy, hr);
    hi.addColorStop(0, `rgba(255, 249, 244, ${a})`);
    hi.addColorStop(0.6, `rgba(255, 243, 236, ${a * 0.4})`);
    hi.addColorStop(1, 'rgba(255, 243, 236, 0)');
    c.fillStyle = hi;
    c.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }

  // Sculpted temple, cheek-hollow & jawline volumetric shadow contours
  for (const [sx, sy, sr, a] of [
    [w * 0.08, h * 0.34, w * 0.24, 0.44],
    [w * 0.92, h * 0.34, w * 0.24, 0.46],
    [w * 0.14, h * 0.58, w * 0.22, 0.34],
    [w * 0.86, h * 0.58, w * 0.22, 0.36],
    [w * 0.50, h * 0.76, w * 0.26, 0.26]
  ]) {
    const sh = c.createRadialGradient(sx, sy, 6, sx, sy, sr);
    sh.addColorStop(0, `rgba(138, 92, 82, ${a})`);
    sh.addColorStop(0.6, `rgba(164, 114, 102, ${a * 0.38})`);
    sh.addColorStop(1, 'rgba(164, 114, 102, 0)');
    c.fillStyle = sh;
    c.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
  }

  // Soft warm rose-peach cheekbone blush
  for (const [bx, by] of [[w * 0.26, h * 0.515], [w * 0.74, h * 0.515]]) {
    const bl = c.createRadialGradient(bx, by, 8, bx, by, w * 0.17);
    bl.addColorStop(0, 'rgba(218, 122, 122, 0.26)');
    bl.addColorStop(0.55, 'rgba(222, 138, 134, 0.11)');
    bl.addColorStop(1, 'rgba(222, 138, 134, 0)');
    c.fillStyle = bl;
    c.fillRect(bx - w * 0.18, by - w * 0.18, w * 0.36, w * 0.36);
  }

  // Orbital eye-socket volumetric depth shading
  for (const ex of [w * 0.30, w * 0.70]) {
    const orb = c.createRadialGradient(ex, h * 0.415, 8, ex, h * 0.42, w * 0.16);
    orb.addColorStop(0, 'rgba(146, 98, 88, 0.32)');
    orb.addColorStop(0.65, 'rgba(168, 118, 108, 0.14)');
    orb.addColorStop(1, 'rgba(168, 118, 108, 0)');
    c.fillStyle = orb;
    c.fillRect(ex - w * 0.18, h * 0.34, w * 0.36, h * 0.16);
  }

  // Softly modeled 3D nose (bilateral shading, subtle tip highlight, soft alar wings & nostrils)
  for (const [nx, dir] of [[w * 0.435, -1], [w * 0.565, 1]]) {
    const ns = c.createRadialGradient(nx, h * 0.475, 4, nx, h * 0.475, w * 0.075);
    ns.addColorStop(0, `rgba(148, 100, 90, ${dir < 0 ? 0.30 : 0.26})`);
    ns.addColorStop(1, 'rgba(148, 100, 90, 0)');
    c.fillStyle = ns;
    c.fillRect(nx - 45, h * 0.38, 90, h * 0.19);
  }
  const nBridge = c.createLinearGradient(w * 0.495, h * 0.39, w * 0.495, h * 0.545);
  nBridge.addColorStop(0, 'rgba(255, 248, 242, 0.12)');
  nBridge.addColorStop(0.65, 'rgba(255, 250, 246, 0.56)');
  nBridge.addColorStop(1, 'rgba(255, 252, 248, 0.76)');
  c.strokeStyle = nBridge;
  c.lineWidth = 10;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.498, h * 0.405);
  c.lineTo(w * 0.498, h * 0.534);
  c.stroke();

  // Soft under-nose shadow, philtrum dimple & subtle feathered nostrils
  const noseBase = c.createRadialGradient(w * 0.50, h * 0.556, 4, w * 0.50, h * 0.558, w * 0.088);
  noseBase.addColorStop(0, 'rgba(138, 88, 80, 0.40)');
  noseBase.addColorStop(0.65, 'rgba(156, 108, 98, 0.15)');
  noseBase.addColorStop(1, 'rgba(156, 108, 98, 0)');
  c.fillStyle = noseBase;
  c.fillRect(w * 0.38, h * 0.52, w * 0.24, h * 0.08);
  for (const [nx, ang] of [[w * 0.464, -0.28], [w * 0.536, 0.28]]) {
    const nos = c.createRadialGradient(nx, h * 0.552, 1, nx, h * 0.552, 11);
    nos.addColorStop(0, 'rgba(98, 56, 52, 0.56)');
    nos.addColorStop(0.65, 'rgba(128, 78, 72, 0.22)');
    nos.addColorStop(1, 'rgba(128, 78, 72, 0)');
    c.fillStyle = nos;
    c.save();
    c.translate(nx, h * 0.552);
    c.rotate(ang);
    c.scale(1.2, 0.55);
    c.beginPath();
    c.arc(0, 0, 10, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  // Philtrum vertical soft shadow & highlight
  c.fillStyle = 'rgba(158, 112, 104, 0.16)';
  c.fillRect(w * 0.486, h * 0.564, w * 0.028, h * 0.036);

  // Feathered natural editorial eyebrows (built from 36 soft hair micro-strokes per brow!)
  const drawFeatheredBrow = (dir) => {
    const x0 = w * (0.50 + dir * 0.085);
    const x1 = w * (0.50 + dir * 0.225);
    const x2 = w * (0.50 + dir * 0.345);
    const y0 = h * 0.362;
    const y1 = h * 0.342;
    const y2 = h * 0.368;
    // Soft misty under-shadow
    c.strokeStyle = 'rgba(72, 52, 46, 0.24)';
    c.lineWidth = 10;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(x1, y1, x2, y2);
    c.stroke();
    // Individual feathered hair strokes
    for (let s = 0; s < 32; s++) {
      const t = s / 31;
      const omt = 1 - t;
      const bx = omt * omt * x0 + 2 * omt * t * x1 + t * t * x2;
      const by = omt * omt * y0 + 2 * omt * t * y1 + t * t * y2;
      const alpha = 0.22 + Math.sin(t * Math.PI) * 0.42;
      c.strokeStyle = `rgba(38, 26, 23, ${alpha.toFixed(2)})`;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(bx - dir * 3, by + 3.5);
      c.lineTo(bx + dir * 4.5, by - 3.0);
      c.stroke();
    }
  };
  drawFeatheredBrow(-1);
  drawFeatheredBrow(1);

  // Photorealistic softly-shaded almond eyes
  const drawEditorialEye = (cx, dir) => {
    const cy = h * 0.425;
    const ew = w * 0.112;
    const eh = h * 0.023;

    // Soft upper eyelid crease shadow
    c.strokeStyle = 'rgba(128, 84, 76, 0.36)';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(cx - ew * 0.88, cy - eh * 0.72);
    c.quadraticCurveTo(cx, cy - eh * 1.80, cx + ew * 0.92, cy - eh * 0.55);
    c.stroke();

    // Almond aperture with 3D curved shaded sclera (NOT flat stark white!)
    c.save();
    c.beginPath();
    c.moveTo(cx - ew, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.24, cx + ew, cy + eh * 0.04);
    c.quadraticCurveTo(cx, cy + eh * 1.02, cx - ew, cy + eh * 0.12);
    c.closePath();
    const scG = c.createRadialGradient(cx, cy + 2, 4, cx, cy, ew);
    scG.addColorStop(0.0, '#f7f3f2');
    scG.addColorStop(0.68, '#e3d5d2');
    scG.addColorStop(1.0, '#bd9c96');
    c.fillStyle = scG;
    c.fill();
    c.clip();

    // Multi-ring warm espresso-hazel iris + soft limbal ring + pupil
    const ix = cx - dir * 2.0;
    const ir = eh * 0.96;
    const irisG = c.createRadialGradient(ix, cy + 3, 2, ix, cy, ir);
    irisG.addColorStop(0.00, '#0a0707');
    irisG.addColorStop(0.32, '#140d0c');
    irisG.addColorStop(0.66, '#3d2822');
    irisG.addColorStop(0.86, '#231614');
    irisG.addColorStop(1.00, '#120b0a');
    c.fillStyle = irisG;
    c.beginPath();
    c.arc(ix, cy + 1, ir, 0, Math.PI * 2);
    c.fill();

    // Upper eyelid cast shadow over top third of iris & sclera (instant 3D realism!)
    const lidCast = c.createLinearGradient(cx, cy - eh * 1.2, cx, cy + eh * 0.1);
    lidCast.addColorStop(0, 'rgba(28, 16, 16, 0.56)');
    lidCast.addColorStop(1, 'rgba(28, 16, 16, 0)');
    c.fillStyle = lidCast;
    c.fillRect(cx - ew, cy - eh * 1.3, ew * 2, eh * 1.4);

    // Soft studio softbox catchlights
    c.fillStyle = 'rgba(255, 252, 250, 0.88)';
    c.beginPath();
    c.ellipse(ix - 5, cy - 4.5, 4.6, 3.2, -0.3, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 245, 240, 0.42)';
    c.beginPath();
    c.arc(ix + 6, cy + 5, 2.0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Feathered smoky upper lash line (soft blur shadow + crisp core)
    c.strokeStyle = 'rgba(38, 24, 22, 0.34)';
    c.lineWidth = 7.0;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - ew * 1.02, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.30, cx + ew * 1.06, cy + eh * 0.0);
    c.stroke();

    c.strokeStyle = '#1b1211';
    c.lineWidth = 3.2;
    c.beginPath();
    c.moveTo(cx - ew * 1.00, cy + eh * 0.12);
    c.quadraticCurveTo(cx, cy - eh * 1.28, cx + ew * 1.04, cy + eh * 0.0);
    c.stroke();

    // Delicate smoky lower-lid tint
    c.strokeStyle = 'rgba(132, 88, 82, 0.30)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - ew * 0.82, cy + eh * 0.22);
    c.quadraticCurveTo(cx, cy + eh * 1.05, cx + ew * 0.82, cy + eh * 0.14);
    c.stroke();
  };
  drawEditorialEye(w * 0.295, -1);
  drawEditorialEye(w * 0.705, 1);

  // Softly Feathered Chanel Rose-Coral Editorial Lips (ZERO sharp sticker edges!)
  const ly = h * 0.618;
  // Outer feathered rose halo blending lips smoothly into skin
  const lipHalo = c.createRadialGradient(w * 0.50, ly + 8, 14, w * 0.50, ly + 8, w * 0.18);
  lipHalo.addColorStop(0, 'rgba(218, 108, 118, 0.32)');
  lipHalo.addColorStop(0.7, 'rgba(212, 128, 130, 0.12)');
  lipHalo.addColorStop(1, 'rgba(212, 128, 130, 0)');
  c.fillStyle = lipHalo;
  c.fillRect(w * 0.28, ly - 32, w * 0.44, 84);

  // Soft under-lip chin hollow shadow
  const subLip = c.createRadialGradient(w * 0.50, ly + 36, 4, w * 0.50, ly + 36, w * 0.11);
  subLip.addColorStop(0, 'rgba(138, 88, 82, 0.36)');
  subLip.addColorStop(1, 'rgba(138, 88, 82, 0)');
  c.fillStyle = subLip;
  c.fillRect(w * 0.35, ly + 22, w * 0.30, 32);

  // Upper lip w/ sculpted Cupid's bow
  const upLip = c.createLinearGradient(w * 0.50, ly - 18, w * 0.50, ly + 6);
  upLip.addColorStop(0.0, '#dc727e');
  upLip.addColorStop(0.6, '#c95765');
  upLip.addColorStop(1.0, '#aa3e4d');
  c.fillStyle = upLip;
  c.beginPath();
  c.moveTo(w * 0.350, ly + 2);
  c.quadraticCurveTo(w * 0.435, ly - 18, w * 0.470, ly - 14);
  c.quadraticCurveTo(w * 0.500, ly - 8, w * 0.530, ly - 14);
  c.quadraticCurveTo(w * 0.565, ly - 18, w * 0.650, ly + 2);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.350, ly + 2);
  c.closePath();
  c.fill();

  // Fuller lower glossy lip
  const loLip = c.createLinearGradient(w * 0.50, ly + 2, w * 0.50, ly + 32);
  loLip.addColorStop(0.0, '#ea828d');
  loLip.addColorStop(0.5, '#dd6976');
  loLip.addColorStop(1.0, '#b94c5a');
  c.fillStyle = loLip;
  c.beginPath();
  c.moveTo(w * 0.355, ly + 3);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.645, ly + 3);
  c.bezierCurveTo(w * 0.620, ly + 28, w * 0.555, ly + 33, w * 0.500, ly + 33);
  c.bezierCurveTo(w * 0.445, ly + 33, w * 0.380, ly + 28, w * 0.355, ly + 3);
  c.closePath();
  c.fill();

  // Softly shaded lip parting line + dewy lower-lip sheen
  c.strokeStyle = 'rgba(116, 28, 42, 0.52)';
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(w * 0.358, ly + 2.5);
  c.quadraticCurveTo(w * 0.500, ly + 6.5, w * 0.642, ly + 2.5);
  c.stroke();

  const lipGloss = c.createRadialGradient(w * 0.49, ly + 16, 2, w * 0.49, ly + 16, 28);
  lipGloss.addColorStop(0, 'rgba(255, 236, 240, 0.56)');
  lipGloss.addColorStop(0.6, 'rgba(255, 224, 230, 0.20)');
  lipGloss.addColorStop(1, 'rgba(255, 224, 230, 0)');
  c.fillStyle = lipGloss;
  c.fillRect(w * 0.40, ly + 6, w * 0.18, 22);
  c.restore();

  // Wispy hair strands framing cheekbones naturally
  for (let s = 0; s < 14; s++) {
    const side = s % 2 === 0 ? -1 : 1;
    const off = (s * 0.008);
    c.strokeStyle = `rgba(22, 15, 14, ${(0.22 + hashRand(s * 9) * 0.45).toFixed(2)})`;
    c.lineWidth = 1.2 + hashRand(s * 4) * 1.6;
    c.beginPath();
    c.moveTo(w * (0.50 + side * (0.34 + off)), h * 0.24);
    c.bezierCurveTo(
      w * (0.50 + side * (0.41 + off)),
      h * 0.44,
      w * (0.50 + side * (0.36 + off)),
      h * 0.60,
      w * (0.50 + side * (0.28 + off)),
      h * 0.74
    );
    c.stroke();
  }

  // 5. Delicate porcelain fingers & slender glass serum dropper near bottle
  c.save();
  const pipGrad = c.createLinearGradient(w * 0.44, h * 0.98, w * 0.59, h * 0.76);
  pipGrad.addColorStop(0, '#c82034');
  pipGrad.addColorStop(0.6, '#ef475a');
  pipGrad.addColorStop(1, '#ffd4da');
  c.strokeStyle = pipGrad;
  c.lineWidth = 6.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.46, h * 0.98);
  c.lineTo(w * 0.58, h * 0.775);
  c.stroke();
  c.strokeStyle = 'rgba(255, 255, 255, 0.80)';
  c.lineWidth = 2.0;
  c.beginPath();
  c.moveTo(w * 0.466, h * 0.98);
  c.lineTo(w * 0.584, h * 0.775);
  c.stroke();
  c.restore();

  // 6. Photorealistic Translucent Ruby-Glass 'N°1 DE CHANEL' Flacon (bottom-right!)
  const bx = w * 0.555;
  const bw = w * 0.39;
  const capTop = h * 0.708;
  const capH = h * 0.114;
  const bodyTop = capTop + capH;
  const bodyH = h * 0.168;

  // Soft studio contact drop shadow behind bottle
  const bSh = c.createRadialGradient(bx + bw * 0.45, bodyTop + bodyH * 0.55, 20, bx + bw * 0.45, bodyTop + bodyH * 0.55, bw * 0.72);
  bSh.addColorStop(0, 'rgba(32, 6, 10, 0.44)');
  bSh.addColorStop(1, 'rgba(32, 6, 10, 0)');
  c.fillStyle = bSh;
  c.fillRect(bx - 28, bodyTop - 10, bw + 44, bodyH + 30);

  // Glossy jet-black architectural cap w/ softbox vertical studio reflections
  const capG = c.createLinearGradient(bx + bw * 0.13, capTop, bx + bw * 0.87, capTop);
  capG.addColorStop(0.00, '#070709');
  capG.addColorStop(0.16, '#1f2128');
  capG.addColorStop(0.28, '#585c68');
  capG.addColorStop(0.36, '#848894');
  capG.addColorStop(0.45, '#131418');
  capG.addColorStop(0.76, '#181a20');
  capG.addColorStop(0.88, '#4a4e5a');
  capG.addColorStop(1.00, '#08080a');
  c.fillStyle = capG;
  c.fillRect(bx + bw * 0.13, capTop, bw * 0.74, capH);
  // Crisp metallic cap rim highlight
  c.fillStyle = 'rgba(255, 255, 255, 0.24)';
  c.fillRect(bx + bw * 0.13, capTop, bw * 0.74, 3);

  // Ruby glass neck collar
  c.fillStyle = '#a81224';
  c.fillRect(bx + bw * 0.21, bodyTop - 5, bw * 0.58, 7);

  // Layered translucent ruby-crimson glass body w/ thick dark-glass sidewalls & glowing liquid core!
  const glassG = c.createLinearGradient(bx, bodyTop, bx + bw, bodyTop);
  glassG.addColorStop(0.00, '#3e0208');
  glassG.addColorStop(0.09, '#9e0a1a');
  glassG.addColorStop(0.22, '#db1c30');
  glassG.addColorStop(0.36, '#ef3246');
  glassG.addColorStop(0.54, '#be0d20');
  glassG.addColorStop(0.76, '#d91a2e');
  glassG.addColorStop(0.91, '#7c0713');
  glassG.addColorStop(1.00, '#3a0207');
  c.fillStyle = glassG;
  c.fillRect(bx, bodyTop, bw, bodyH);

  // Internal refractive crimson caustic glow
  const caustic = c.createRadialGradient(bx + bw * 0.44, bodyTop + bodyH * 0.46, 8, bx + bw * 0.44, bodyTop + bodyH * 0.46, bw * 0.46);
  caustic.addColorStop(0, 'rgba(255, 148, 160, 0.48)');
  caustic.addColorStop(0.6, 'rgba(235, 58, 76, 0.20)');
  caustic.addColorStop(1, 'rgba(235, 58, 76, 0)');
  c.fillStyle = caustic;
  c.fillRect(bx, bodyTop, bw, bodyH);

  // Thick refractive glass base bevel + studio softbox specular stripes
  c.fillStyle = 'rgba(255, 232, 236, 0.62)';
  c.fillRect(bx + 11, bodyTop + 6, 9, bodyH - 22);
  c.fillStyle = 'rgba(255, 232, 236, 0.28)';
  c.fillRect(bx + 24, bodyTop + 8, 3, bodyH - 26);
  c.fillStyle = 'rgba(255, 224, 230, 0.34)';
  c.fillRect(bx + bw - 18, bodyTop + 6, 6, bodyH - 22);
  c.fillStyle = 'rgba(255, 210, 218, 0.42)';
  c.fillRect(bx + 4, bodyTop + 2, bw - 8, 5);
  c.fillStyle = 'rgba(42, 2, 8, 0.58)';
  c.fillRect(bx, bodyTop + bodyH - 12, bw, 12);

  // Razor-sharp silk-screened white typography: N°1 / DE / CHANEL
  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '700 33px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('N°1', bx + bw * 0.5, bodyTop + bodyH * 0.34);
  c.font = '600 13px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('DE', bx + bw * 0.5, bodyTop + bodyH * 0.52);
  c.font = '700 22px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('CHANEL', bx + bw * 0.5, bodyTop + bodyH * 0.70);

  // 7. Subtle photographic lightbox edge vignette (depth & lens authenticity)
  const vig = c.createRadialGradient(w * 0.5, h * 0.48, w * 0.34, w * 0.5, h * 0.50, h * 0.64);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(18, 8, 10, 0.22)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
}

// ============================================================================
// WARM SUNLIT EDITORIAL LIFESTYLE BACKDROP FOR M&S VITRINE (1024x512)
// Replaces flat ovals w/ lush sunlit British-spring fashion photography panels
// + luminous emerald-teal M&S vertical feature screen on right flank!
// ============================================================================
function paintMSBackdrop(c, w, h) {
  // Warm architectural travertine-linen wall base
  const bg = c.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0.0, '#c9b497');
  bg.addColorStop(0.5, '#b09674');
  bg.addColorStop(1.0, '#6c563f');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Two richly shaded golden-hour editorial fashion lifestyle posters
  const posters = [
    { x: 16, w: 316, bgA: '#d9c6a8', bgB: '#8e7152', skinA: '#ebc6a8', skinB: '#b98360', skinC: '#7b4d36', hair: '#231712', outfitA: '#5b4634', outfitB: '#2d2118', sunX: 0.72 },
    { x: 348, w: 332, bgA: '#d4bfa0', bgB: '#86694c', skinA: '#f2d3b8', skinB: '#c99674', skinC: '#8b5d44', hair: '#2e1f17', outfitA: '#e8decb', outfitB: '#b6a388', sunX: 0.32 }
  ];

  for (const p of posters) {
    c.save();
    c.beginPath();
    c.rect(p.x, 12, p.w, h - 24);
    c.clip();

    // Sunlit warm studio / Mediterranean terrace background w/ soft dappled bokeh
    const pg = c.createLinearGradient(p.x, 12, p.x + p.w, h - 12);
    pg.addColorStop(0.0, p.bgA);
    pg.addColorStop(0.6, '#aa8d6b');
    pg.addColorStop(1.0, p.bgB);
    c.fillStyle = pg;
    c.fillRect(p.x, 12, p.w, h - 24);

    // Architectural sunlit diagonal blind/foliage shadows & golden bokeh orbs
    const sunG = c.createRadialGradient(p.x + p.w * p.sunX, h * 0.22, 16, p.x + p.w * p.sunX, h * 0.22, p.w * 0.78);
    sunG.addColorStop(0, 'rgba(255, 246, 224, 0.56)');
    sunG.addColorStop(0.5, 'rgba(248, 226, 188, 0.22)');
    sunG.addColorStop(1, 'rgba(248, 226, 188, 0)');
    c.fillStyle = sunG;
    c.fillRect(p.x, 12, p.w, h - 24);

    for (let k = 0; k < 7; k++) {
      const bx = p.x + 28 + hashRand(p.x + k * 13) * (p.w - 56);
      const by = 44 + hashRand(p.x + k * 29) * (h * 0.52);
      const br = 22 + hashRand(k * 7) * 38;
      const bG = c.createRadialGradient(bx, by, 2, bx, by, br);
      bG.addColorStop(0, k % 2 === 0 ? 'rgba(255, 244, 218, 0.24)' : 'rgba(68, 76, 48, 0.18)');
      bG.addColorStop(1, 'rgba(255, 244, 218, 0)');
      c.fillStyle = bG;
      c.fillRect(bx - br, by - br, br * 2, br * 2);
    }

    // Painterly shaded editorial fashion portrait (softly blended light & shadow, ZERO flat ovals!)
    const cx = p.x + p.w * 0.52;
    const headY = h * 0.285;

    // Soft voluminous dark hair silhouette w/ sunlit rim highlights
    const hG = c.createRadialGradient(cx + 12, headY - 12, 10, cx, headY + 12, 86);
    hG.addColorStop(0, '#443025');
    hG.addColorStop(0.55, p.hair);
    hG.addColorStop(1, '#120c09');
    c.fillStyle = hG;
    c.beginPath();
    c.moveTo(cx, headY - 72);
    c.bezierCurveTo(cx + 68, headY - 68, cx + 82, headY + 24, cx + 64, headY + 108);
    c.lineTo(cx - 64, headY + 108);
    c.bezierCurveTo(cx - 82, headY + 24, cx - 68, headY - 68, cx, headY - 72);
    c.closePath();
    c.fill();

    // Sculpted neck & shoulders
    const nkG = c.createLinearGradient(cx - 32, headY + 42, cx + 32, headY + 108);
    nkG.addColorStop(0, p.skinA);
    nkG.addColorStop(0.6, p.skinB);
    nkG.addColorStop(1, p.skinC);
    c.fillStyle = nkG;
    c.fillRect(cx - 20, headY + 46, 40, 56);

    // Draped editorial tailoring / linen dress with realistic fold shading
    const outG = c.createLinearGradient(cx - 115, headY + 86, cx + 115, h);
    outG.addColorStop(0.0, p.outfitA);
    outG.addColorStop(0.55, p.outfitB);
    outG.addColorStop(1.0, '#221812');
    c.fillStyle = outG;
    c.beginPath();
    c.moveTo(cx - 30, headY + 84);
    c.bezierCurveTo(cx - 112, headY + 102, cx - 128, h * 0.72, cx - 134, h);
    c.lineTo(cx + 134, h);
    c.bezierCurveTo(cx + 128, h * 0.72, cx + 112, headY + 102, cx + 30, headY + 84);
    c.closePath();
    c.fill();
    // Draped fabric folds
    c.strokeStyle = 'rgba(255, 246, 232, 0.14)';
    c.lineWidth = 4;
    for (const dx of [-42, -12, 22, 54]) {
      c.beginPath();
      c.moveTo(cx + dx * 0.4, headY + 102);
      c.quadraticCurveTo(cx + dx, h * 0.74, cx + dx * 1.25, h);
      c.stroke();
    }

    // Painterly shaded face w/ golden-hour cheek highlight & natural jaw shadow
    const fG = c.createRadialGradient(cx - 12, headY - 8, 6, cx, headY + 4, 58);
    fG.addColorStop(0.0, p.skinA);
    fG.addColorStop(0.58, p.skinB);
    fG.addColorStop(1.0, p.skinC);
    c.fillStyle = fG;
    c.beginPath();
    c.moveTo(cx, headY - 54);
    c.bezierCurveTo(cx + 42, headY - 52, cx + 48, headY + 8, cx + 30, headY + 42);
    c.quadraticCurveTo(cx, headY + 62, cx - 30, headY + 42);
    c.bezierCurveTo(cx - 48, headY + 8, cx - 42, headY - 52, cx, headY - 54);
    c.closePath();
    c.fill();

    // Soft warm painterly eyes, brows, nose shadow & smiling editorial lips
    c.strokeStyle = 'rgba(44, 28, 20, 0.55)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - 26, headY - 12);
    c.quadraticCurveTo(cx - 15, headY - 17, cx - 6, headY - 12);
    c.moveTo(cx + 6, headY - 12);
    c.quadraticCurveTo(cx + 15, headY - 17, cx + 26, headY - 12);
    c.stroke();

    c.fillStyle = 'rgba(38, 22, 16, 0.72)';
    c.beginPath();
    c.ellipse(cx - 15, headY - 2, 5.2, 2.6, 0, 0, Math.PI * 2);
    c.ellipse(cx + 15, headY - 2, 5.2, 2.6, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(130, 76, 62, 0.28)';
    c.beginPath();
    c.ellipse(cx, headY + 14, 7, 3.5, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(168, 76, 70, 0.72)';
    c.beginPath();
    c.ellipse(cx, headY + 28, 14, 5.5, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 240, 232, 0.35)';
    c.fillRect(cx - 8, headY + 26, 16, 2.2);

    // Subtle warm sunlight glaze & refined dark frame reveal
    const glaze = c.createLinearGradient(p.x, 12, p.x, h - 12);
    glaze.addColorStop(0, 'rgba(255, 244, 220, 0.14)');
    glaze.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
    glaze.addColorStop(1, 'rgba(32, 22, 14, 0.28)');
    c.fillStyle = glaze;
    c.fillRect(p.x, 12, p.w, h - 24);
    c.restore();

    c.strokeStyle = 'rgba(34, 28, 22, 0.36)';
    c.lineWidth = 3;
    c.strokeRect(p.x, 12, p.w, h - 24);
  }

  // Rightmost signature luminous emerald-teal M&S vertical feature display (exact photo match!)
  const tx = 696;
  const tw = 310;
  const tealGrad = c.createLinearGradient(tx, 0, tx + tw, h);
  tealGrad.addColorStop(0.0, '#0d565e');
  tealGrad.addColorStop(0.45, '#16969e');
  tealGrad.addColorStop(0.82, '#0d6d76');
  tealGrad.addColorStop(1.0, '#073c44');
  c.fillStyle = tealGrad;
  c.fillRect(tx, 14, tw, h - 28);

  const flare = c.createRadialGradient(tx + tw * 0.45, h * 0.42, 16, tx + tw * 0.45, h * 0.42, 195);
  flare.addColorStop(0, 'rgba(186, 248, 255, 0.56)');
  flare.addColorStop(1, 'rgba(186, 248, 255, 0)');
  c.fillStyle = flare;
  c.fillRect(tx, 14, tw, h - 28);

  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '800 58px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('M&S', tx + tw * 0.5, h * 0.40);
  c.font = '500 22px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillStyle = '#ccfbf1';
  c.fillText('NEW SEASON', tx + tw * 0.5, h * 0.52);
  c.font = 'italic 400 24px Georgia, serif';
  c.fillStyle = '#ffffff';
  c.fillText('Love that.', tx + tw * 0.5, h * 0.64);
}

// Helper: build a sculpted 3D dressed fashion mannequin (reuses shared geometries)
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

// Helper: build a single merged flat BufferGeometry of horizontal quads (for 1-draw-call batched AO / glow pools!)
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
    // Two CCW triangles facing +Y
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
  const ceilY = gfY + 4.44; // 10.44m — low continuous warm-white LUXE G luxury gallery ceiling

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

  const aoQuads = [];
  const floorPoolQuads = [];

  // ==========================================================================
  // 1. HIGH-RES PROCEDURAL TEXTURES & CALIBRATED PBR MATERIALS
  // ==========================================================================

  // 1A. Velvety Rich Satin-Gloss Dark Espresso-Walnut Runner Texture (1024x512 — ZERO pale streaking!)
  const satinWalnutTex = makeCanvasTex(THREE, 1024, 512, (c, w, h) => {
    const baseGrad = c.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, '#3a2517');
    baseGrad.addColorStop(0.5, '#2e1d12');
    baseGrad.addColorStop(1.0, '#26170e');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, w, h);

    // Subtle deep satin espresso-walnut hardwood planks with gentle natural tone modulation
    const plankCount = 10;
    const ph = h / plankCount;
    const tones = ['#382416', '#311f13', '#3d2819', '#2b1b10', '#352215', '#301e12'];
    for (let i = 0; i < plankCount; i++) {
      const py = i * ph;
      c.fillStyle = tones[i % tones.length];
      c.fillRect(0, py, w, ph);

      // Silky subtle walnut grain fibers (low contrast for rich satin luxury polish!)
      for (let g = 0; g < 14; g++) {
        const gy = py + ((g + 0.5) / 14) * ph;
        c.strokeStyle = g % 3 === 0 ? 'rgba(18, 9, 4, 0.16)' : 'rgba(92, 62, 38, 0.08)';
        c.lineWidth = 1.2 + (g % 2) * 0.7;
        c.beginPath();
        c.moveTo(0, gy);
        const amp = 1.6 + (i % 3);
        c.bezierCurveTo(w * 0.33, gy + amp, w * 0.66, gy - amp, w, gy);
        c.stroke();
      }
      // Ultra-fine dark satin plank joint (barely perceptible, zero grid lines!)
      c.fillStyle = 'rgba(14, 7, 3, 0.24)';
      c.fillRect(0, py, w, 1.0);
    }
    // Soft warm luxury gallery reflection glow wash across satin walnut sheen
    const sheen = c.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0.0, 'rgba(255, 232, 198, 0.06)');
    sheen.addColorStop(0.5, 'rgba(255, 224, 184, 0.02)');
    sheen.addColorStop(1.0, 'rgba(255, 232, 198, 0.05)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h);
  }, { repeatX: 2.0, repeatY: 1.6, wrap: true });

  // 1B. Silky Smooth Brushed Dark Champagne-Titanium Metal Cladding (1024x512 — ZERO abrupt ribbing!)
  const titaniumColorTex = makeCanvasTex(THREE, 1024, 512, (c, w, h) => {
    // Seamless smooth cosine-blended cylindrical reflection sheen (authentic smoked champagne-titanium!)
    for (let x = 0; x < w; x += 2) {
      const a = (x / w) * Math.PI * 2;
      const specA = Math.pow(0.5 + 0.5 * Math.cos(a - 0.8), 2.2);
      const specB = Math.pow(0.5 + 0.5 * Math.cos(a - 3.6), 2.8) * 0.78;
      const val = Math.min(1, 0.20 + specA * 0.56 + specB * 0.36);
      const r = Math.round(78 + val * 108);
      const g = Math.round(70 + val * 96);
      const b = Math.round(58 + val * 78);
      c.fillStyle = `rgb(${r},${g},${b})`;
      c.fillRect(x, 0, 2, h);
    }

    // Soft vertical luxury lighting falloff (slightly deeper at ceiling & marble plinth)
    const vGrad = c.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(24, 18, 14, 0.22)');
    vGrad.addColorStop(0.22, 'rgba(255, 246, 228, 0.06)');
    vGrad.addColorStop(0.75, 'rgba(255, 242, 218, 0.04)');
    vGrad.addColorStop(1.00, 'rgba(20, 15, 11, 0.28)');
    c.fillStyle = vGrad;
    c.fillRect(0, 0, w, h);

    // Delicate silky micro-brushed horizontal metallic grain (subtle, never noisy!)
    for (let y = 0; y < h; y += 3) {
      const a = 0.014 + hashRand(y * 1.9) * 0.022;
      c.fillStyle = y % 6 === 0 ? `rgba(255,248,236,${a.toFixed(3)})` : `rgba(20,16,12,${a.toFixed(3)})`;
      c.fillRect(0, y, w, 1);
    }

    // Barely-visible precision architectural curved cladding seams (ultra-refined, NOT harsh bars!)
    for (let p = 0; p < 4; p++) {
      const px = Math.round((p / 4) * w);
      c.fillStyle = 'rgba(24, 18, 12, 0.14)';
      c.fillRect(px, 0, 1.5, h);
      c.fillStyle = 'rgba(235, 224, 200, 0.09)';
      c.fillRect(px + 1.5, 0, 1, h);
    }
  }, { wrap: true });

  // 1C. Veined Grey-White Calacatta Marble Plinth (512x256)
  const veinedMarbleTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#dedbd4');
    g.addColorStop(0.5, '#d1cec7');
    g.addColorStop(1, '#dbd8d1');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 22; i++) {
      const sx = ((i * 63) % w);
      const sy = ((i * 31) % h);
      c.strokeStyle = i % 3 === 0 ? 'rgba(84, 86, 90, 0.36)' : 'rgba(136, 134, 130, 0.24)';
      c.lineWidth = i % 4 === 0 ? 4.0 : 1.8;
      c.beginPath();
      c.moveTo(sx - 40, sy - 20);
      c.bezierCurveTo(sx + 50, sy + 28, sx + 110, sy - 18, sx + 190, sy + 52);
      c.stroke();
    }
    c.fillStyle = 'rgba(24, 20, 18, 0.24)';
    c.fillRect(0, h - 14, w, 14);
  }, { repeatX: 2, repeatY: 1, wrap: true });

  // 1D. Warm Creamy Travertine-Beige Floor Glaze Texture (512x512 transparent warm marble tint!)
  const travertineGlazeTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = 'rgba(232, 212, 178, 0.38)';
    c.fillRect(0, 0, w, h);
    // Subtle travertine tile grout hairlines & organic creamy veining
    c.strokeStyle = 'rgba(176, 152, 118, 0.24)';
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
      c.strokeStyle = 'rgba(248, 238, 218, 0.22)';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(w * 0.3, y + 14, w * 0.7, y - 12, w, y + 4);
      c.stroke();
    }
  }, { repeatX: 6, repeatY: 6, transparent: true, wrap: true });

  // 1E. Warm Architectural LUXE G Ceiling Plaster Lightmap Texture (512x512 — breaks flat shading!)
  const ceilLightmapTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, '#e8dfd1');
    g.addColorStop(0.45, '#efe7da');
    g.addColorStop(0.85, '#dfd4c4');
    g.addColorStop(1.0, '#d2c6b4');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle warm gallery cove bounce pools across ceiling plaster
    for (const [cx, cy, r, a] of [
      [w * 0.45, h * 0.35, 190, 0.24],
      [w * 0.55, h * 0.65, 200, 0.22],
      [w * 0.28, h * 0.50, 160, 0.18]
    ]) {
      const wg = c.createRadialGradient(cx, cy, 12, cx, cy, r);
      wg.addColorStop(0, `rgba(255, 246, 224, ${a})`);
      wg.addColorStop(1, 'rgba(255, 246, 224, 0)');
      c.fillStyle = wg;
      c.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  });

  // 1F. Warm Honey-Walnut Showcase Deck Texture for M&S Vitrine (512x256)
  const msWoodFloorTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#8b6a48';
    c.fillRect(0, 0, w, h);
    const rows = 8;
    const rh = h / rows;
    const cols = ['#8f6e4c', '#826242', '#977654', '#7b5b3c'];
    for (let i = 0; i < rows; i++) {
      c.fillStyle = cols[i % cols.length];
      c.fillRect(0, i * rh, w, rh);
      c.fillStyle = 'rgba(42, 26, 12, 0.22)';
      c.fillRect(0, i * rh, w, 1.5);
    }
    // 5 warm overhead showcase spotlight pools illuminating each mannequin bay!
    for (let s = 0; s < 5; s++) {
      const sx = (0.12 + s * 0.19) * w;
      const sg = c.createRadialGradient(sx, h * 0.48, 8, sx, h * 0.48, 66);
      sg.addColorStop(0, 'rgba(255, 244, 214, 0.48)');
      sg.addColorStop(0.6, 'rgba(255, 236, 194, 0.18)');
      sg.addColorStop(1, 'rgba(255, 236, 194, 0)');
      c.fillStyle = sg;
      c.fillRect(sx - 72, 0, 144, h);
    }
  });

  // 1G. Subtle Diagonal Specular Glass Reflection Sheen (512x512 transparent!)
  const glassSheenTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = 'rgba(225, 240, 250, 0.12)';
    c.fillRect(0, 0, w, h);
    // Soft diagonal architectural gallery reflection streaks across clear tempered glass
    const s1 = c.createLinearGradient(0, 0, w, h * 0.75);
    s1.addColorStop(0.00, 'rgba(255, 255, 255, 0)');
    s1.addColorStop(0.24, 'rgba(255, 250, 240, 0.16)');
    s1.addColorStop(0.32, 'rgba(255, 255, 255, 0.04)');
    s1.addColorStop(0.62, 'rgba(255, 248, 234, 0.14)');
    s1.addColorStop(0.72, 'rgba(255, 255, 255, 0)');
    s1.addColorStop(1.00, 'rgba(255, 255, 255, 0)');
    c.fillStyle = s1;
    c.fillRect(0, 0, w, h);
  }, { transparent: true });

  // 1H. Soft Radial Emissive Downlight Halo & Floor Spotlight Pool Textures (256x256 transparent!)
  const warmHaloTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(255, 246, 218, 0.72)');
    g.addColorStop(0.35, 'rgba(255, 236, 192, 0.28)');
    g.addColorStop(1.0, 'rgba(255, 236, 192, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true });

  // 1I. Grounded Architectural AO Contact Shadow Texture (256x256 rich core + soft feather!)
  const aoShadowTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 22, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.00, 'rgba(10, 7, 5, 0.78)');
    g.addColorStop(0.42, 'rgba(12, 9, 6, 0.48)');
    g.addColorStop(0.72, 'rgba(14, 10, 7, 0.18)');
    g.addColorStop(1.00, 'rgba(14, 10, 7, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // 1J. CHANEL Editorial Portrait Lightbox Texture (512x1024 painterly photoreal!)
  const chanelPortraitTex = makeCanvasTex(THREE, 512, 1024, paintChanelPortrait);

  // 1K. CHANEL Clean Upper White Fascia Texture + Backlit Halo Glow Map (1024x256)
  const drawChanelWord = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#e8e1d5');
      bg.addColorStop(0.14, '#f5f1e9');
      bg.addColorStop(0.86, '#f1ece2');
      bg.addColorStop(1, '#e2dacd');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#18181b';
      c.fillRect(0, h - 8, w, 8);
    }

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 88px "Montserrat", "Futura", "Helvetica Neue", Arial, sans-serif';
    const textX = w * 0.72;
    const textY = h * 0.56;

    c.save();
    c.shadowColor = '#ffffff';
    c.shadowBlur = glowOnly ? 26 : 18;
    c.fillStyle = glowOnly ? '#ffffff' : 'rgba(255,255,255,0.95)';
    c.fillText('C H A N E L', textX, textY, w * 0.44);
    c.fillText('C H A N E L', textX, textY, w * 0.44);
    c.restore();

    if (glowOnly) {
      c.fillStyle = '#121215';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.strokeText('C H A N E L', textX, textY, w * 0.44);
    } else {
      c.fillStyle = '#0c0d10';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
      c.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      c.lineWidth = 2.0;
      c.strokeText('C H A N E L', textX, textY, w * 0.44);

      c.fillStyle = '#52525b';
      c.textAlign = 'right';
      c.font = '600 13px "Inter", Arial, sans-serif';
      c.fillText('DIMILIKI OLEH : CHANEL (M) SDN BHD  •  G330', w - 20, h - 20);
    }
  };
  const chanelFasciaTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, false));
  const chanelFasciaGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, true));

  // 1L. M&S Short East-Facing Corner Fascia (512x256) — SHIFTED RIGHT (+0.55m -> mx=0.64) SO ZERO CLIPPING OF 'M'!
  const drawMSShort = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#dcd4c6');
      bg.addColorStop(0.16, '#ede7dc');
      bg.addColorStop(0.88, '#e8e1d5');
      bg.addColorStop(1, '#d8d0c2');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    // Shifted cleanly right (0.64 instead of 0.44) so Chanel's right frame NEVER clips 'M' -> full crisp 'M&S'!
    const mx = w * 0.64;
    const my = h * 0.56;
    if (!glowOnly) {
      c.fillStyle = '#1e242c';
      c.fillText('M&S', mx + 4, my + 4);
      c.strokeStyle = '#262d38';
      c.lineWidth = 6;
      c.strokeText('M&S', mx, my);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 26 : 16;
    c.fillStyle = '#ffffff';
    c.fillText('M&S', mx, my);
    c.restore();
  };
  const msShortTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, false));
  const msShortGlowTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, true));

  // 1M. M&S Long North-Facing Gallery Fascia ('PASAR RAYA G-332-336' + crisp backlit 'MARKS & SPENCER')
  const drawMSLong = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#dcd4c6');
      bg.addColorStop(0.16, '#efe9de');
      bg.addColorStop(0.88, '#ebe4d8');
      bg.addColorStop(1, '#dad2c4');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      c.fillStyle = '#33363d';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '700 34px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillText('PASAR RAYA', 44, h * 0.42);
      c.font = '600 24px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillStyle = '#4b4f58';
      c.fillText('G-332-336', 44, h * 0.66);
    }

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 56px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const sx = w * 0.72;
    const sy = h * 0.56;
    if (!glowOnly) {
      c.fillStyle = '#1e242c';
      c.fillText('MARKS & SPENCER', sx + 3, sy + 3, w * 0.48);
      c.strokeStyle = '#262d38';
      c.lineWidth = 4.5;
      c.strokeText('MARKS & SPENCER', sx, sy, w * 0.48);
    }
    c.save();
    c.shadowColor = '#bae6fd';
    c.shadowBlur = glowOnly ? 24 : 14;
    c.fillStyle = '#ffffff';
    c.fillText('MARKS & SPENCER', sx, sy, w * 0.48);
    c.restore();
  };
  const msLongTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, false));
  const msLongGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, true));

  // 1N. M&S Editorial Backdrop + Transparent Glass Typography Decal ('Love that.')
  const msBackdropTex = makeCanvasTex(THREE, 1024, 512, paintMSBackdrop);
  const msGlassDecalTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    c.fillStyle = 'rgba(255, 255, 255, 0.74)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 600 44px Georgia, "Times New Roman", serif';
    c.fillText('Love that.   Love that.   Love that.   Love that.', w * 0.5, h * 0.52, w - 36);
  }, { transparent: true });

  // 1O. Far-Center Crisp Black-Fascia 'ALDO' Storefront + Bright '20%' Flank Poster
  const aldoFasciaTex = makeCanvasTex(THREE, 512, 160, (c, w, h) => {
    c.fillStyle = '#0b0c0f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    c.shadowColor = 'rgba(255,255,255,0.65)';
    c.shadowBlur = 10;
    c.fillText('A L D O', w * 0.5, h * 0.54);
  });
  const aldoBackwallTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f4efe6');
    bg.addColorStop(0.72, '#e4ddd0');
    bg.addColorStop(1, '#cfc6b6');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    for (let bay = 0; bay < 3; bay++) {
      const bx = 24 + bay * 162;
      const wg = c.createLinearGradient(bx, 48, bx, 368);
      wg.addColorStop(0, '#fffcf5');
      wg.addColorStop(1, '#ede7da');
      c.fillStyle = wg;
      c.fillRect(bx, 48, 140, 320);
      c.strokeStyle = '#18181b';
      c.lineWidth = 4;
      c.strokeRect(bx, 48, 140, 320);
      for (let sh = 0; sh < 5; sh++) {
        const sy = 96 + sh * 54;
        c.fillStyle = '#27272a';
        c.fillRect(bx + 8, sy, 124, 4);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = (sh + k) % 2 === 0 ? '#18181b' : '#78350f';
          c.fillRect(bx + 18 + k * 38, sy - 16, 26, 15);
        }
      }
    }
    c.fillStyle = '#f2ede4';
    c.fillRect(108, 376, 296, 112);
    c.strokeStyle = '#c8bfb0';
    c.lineWidth = 3;
    c.strokeRect(108, 376, 296, 112);
  });

  const promo20Tex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f8fafc');
    g.addColorStop(1, '#e6ecf2');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#64748b';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '300 72px "Montserrat", Arial, sans-serif';
    c.fillText('20%', w * 0.5, h * 0.54);
    c.font = '600 18px "Montserrat", Arial, sans-serif';
    c.fillStyle = '#94a3b8';
    c.fillText('SPRING OFFER', w * 0.5, h * 0.65);
  });

  // 1P. Glowing Green Malaysian '← KELUAR' Exit Sign Texture (512x192)
  const keluarTex = makeCanvasTex(THREE, 512, 192, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#047857');
    g.addColorStop(0.5, '#059669');
    g.addColorStop(1, '#046c4e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#ecfdf5';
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
    c.fillStyle = '#047857';
    c.beginPath();
    c.arc(449, 58, 9, 0, Math.PI * 2);
    c.fill();
    c.lineWidth = 7;
    c.strokeStyle = '#047857';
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

  // 1Q. Far-Right Warm Luxury Boutique Vista Texture (512x512)
  const rightBoutiqueTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#b99970');
    bg.addColorStop(0.55, '#967650');
    bg.addColorStop(1.0, '#4e3b28');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const ax = 28 + i * 118;
      const ag = c.createLinearGradient(ax, 60, ax, 390);
      ag.addColorStop(0, '#fff2d6');
      ag.addColorStop(0.6, '#e0c292');
      ag.addColorStop(1, '#a68256');
      c.fillStyle = ag;
      c.fillRect(ax, 74, 96, 300);
      c.fillStyle = 'rgba(84, 58, 34, 0.24)';
      for (let s = 0; s < 5; s++) {
        c.fillRect(ax + 12 + s * 18, 74, 3, 300);
      }
      c.strokeStyle = '#6c5030';
      c.lineWidth = 4;
      c.strokeRect(ax, 74, 96, 300);
    }
    // Warm dressed boutique mannequin silhouette on left
    const mg = c.createLinearGradient(68, 224, 126, 422);
    mg.addColorStop(0, '#d89678');
    mg.addColorStop(1, '#9c5e46');
    c.fillStyle = mg;
    c.fillRect(68, 224, 58, 198);
    c.fillStyle = '#efe2d2';
    c.beginPath();
    c.ellipse(97, 194, 16, 22, 0, 0, Math.PI * 2);
    c.fill();
  });

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Standard PBR only, zero transmission!)
  // ==========================================================================
  const plasterCeilMat = new THREE.MeshStandardMaterial({
    color: '#f2ece2',
    map: ceilLightmapTex,
    emissive: '#3e3528',
    emissiveIntensity: 0.22,
    roughness: 0.74,
    metalness: 0.02
  });
  const creamFasciaMat = new THREE.MeshStandardMaterial({
    color: '#ebe4d8',
    emissive: '#28221a',
    emissiveIntensity: 0.14,
    roughness: 0.44,
    metalness: 0.04
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#f3efe6',
    emissive: '#221e18',
    emissiveIntensity: 0.12,
    roughness: 0.36,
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
    color: '#8f877b',
    roughness: 0.36,
    metalness: 0.52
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
    color: '#dce2ea',
    roughness: 0.16,
    metalness: 0.94,
    envMapIntensity: 1.40
  });
  const titaniumColMat = new THREE.MeshStandardMaterial({
    color: '#ded4be',
    map: titaniumColorTex,
    roughness: 0.26,
    metalness: 0.86,
    emissive: '#1c1710',
    emissiveIntensity: 0.14,
    envMapIntensity: 1.38
  });
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: '#f2ce63',
    roughness: 0.18,
    metalness: 0.92,
    emissive: '#4f3809',
    emissiveIntensity: 0.30,
    envMapIntensity: 1.45
  });
  const veinedMarbleMat = new THREE.MeshStandardMaterial({
    color: '#ebe8e1',
    map: veinedMarbleTex,
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 0.96
  });
  const walnutRunnerMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: satinWalnutTex,
    roughness: 0.16,
    metalness: 0.10,
    envMapIntensity: 1.42
  });
  const msWoodFloorMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: msWoodFloorTex,
    roughness: 0.26,
    metalness: 0.06,
    envMapIntensity: 0.95
  });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: '#fffcf0',
    emissive: '#ffe9b8',
    emissiveIntensity: 1.65,
    roughness: 0.18
  });
  const softShelfLedMat = new THREE.MeshStandardMaterial({
    color: '#fff7e6',
    emissive: '#ffdfa8',
    emissiveIntensity: 1.25,
    roughness: 0.22
  });
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: '#a80f22',
    emissive: '#38040b',
    emissiveIntensity: 0.26,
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
    opacity: 0.78,
    depthWrite: false
  });
  const floorPoolMat = new THREE.MeshBasicMaterial({
    map: warmHaloTex,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    depthWrite: false
  });
  const travertineGlazeMat = new THREE.MeshStandardMaterial({
    color: '#f2dec0',
    map: travertineGlazeTex,
    roughness: 0.18,
    metalness: 0.06,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    envMapIntensity: 1.05
  });

  // ==========================================================================
  // 2. WIDE SWEEPING CURVED SATIN DARK ESPRESSO-WALNUT FLOOR RUNNER
  //    + RAZOR-CRISP BRUSHED-CHROME EDGE TRIM + WARM TRAVERTINE MARBLE GLAZE!
  //    Sits cleanly at gfY + 0.028 (above planar Reflector at gfY + 0.022!)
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

    // Rich satin dark espresso-walnut sweeping runner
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
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      uvAttr.setXY(i, (px - 80.0) * 0.14, (py + 2.0) * 0.14);
    }
    uvAttr.needsUpdate = true;

    const walnutRunnerMesh = new THREE.Mesh(runnerGeo, walnutRunnerMat);
    walnutRunnerMesh.rotation.set(-Math.PI / 2, 0, 0);
    walnutRunnerMesh.position.set(0, gfY + 0.028, 0);
    addStatic(walnutRunnerMesh);

    // Subtle creamy travertine-beige translucent marble glaze on the LEFT walkway (warms cool grey tiles
    // while letting live planar Floor Reflector reflections of Chanel's crimson bottle & M&S shine through!)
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

    // Crisp slim brushed-chrome metallic curved edge divider trim (0.030m wide — precision luxury detail!)
    const divShape = new THREE.Shape();
    const stripW = 0.030;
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

    // Warm gallery floor spotlight pools down the creamy travertine concourse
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
  //    Sleek darkened glossy-black luxury boutique interior w/ smoked-glass
  //    shelves, warm pin-spots, crimson accent niche, sloped makeup tester bar
  //    w/ 3D lipsticks & compacts, clean white upper fascia w/ backlit 'CHANEL',
  //    and painterly photorealistic editorial portrait + crimson N°1 bottle!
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

    // 3A. Clean Upper White Architectural Fascia Trim + Glowing Backlit 'CHANEL' Channel Letters
    const chFasciaMat = new THREE.MeshStandardMaterial({
      map: chanelFasciaTex,
      emissive: '#ffffff',
      emissiveMap: chanelFasciaGlowTex,
      emissiveIntensity: 1.38,
      roughness: 0.34,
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

    const chanelPortraitMat = new THREE.MeshStandardMaterial({
      map: chanelPortraitTex,
      emissive: '#fffbf8',
      emissiveMap: chanelPortraitTex,
      emissiveIntensity: 0.86,
      roughness: 0.14,
      metalness: 0.04
    });
    const portraitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(lightboxW - frameThick * 2.08, lbH - 0.02),
      chanelPortraitMat
    );
    portraitPlane.rotation.set(0, Math.PI, 0);
    portraitPlane.position.set(lbCx, lbCy, -0.045);
    addStatic(portraitPlane, chGrp);

    // 3C. Left Bay (x = 1.44..3.59): DARKENED SLEEK GLOSS-BLACK CHANEL BEAUTY INTERIOR!
    //     Replaces blown-out white wall w/ dark lacquer display bay, smoked-glass shelves & warm shelf LEDs!
    const openCx = lightboxW + openPortalW * 0.5;
    const chFloor = new THREE.Mesh(new THREE.PlaneGeometry(openPortalW + 0.6, interiorDepth + 0.35), glossBlackMat);
    chFloor.rotation.set(-Math.PI / 2, 0, 0);
    chFloor.position.set(openCx, 0.029, interiorDepth * 0.5 - 0.10);
    addStatic(chFloor, chGrp);

    const chIntCeil = new THREE.Mesh(new THREE.BoxGeometry(openPortalW + 0.6, 0.10, interiorDepth), glossBlackMat);
    chIntCeil.position.set(openCx, portalH - 0.05, interiorDepth * 0.5);
    addStatic(chIntCeil, chGrp);

    // Warm recessed interior pin-spots casting refined highlights onto gloss-black displays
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

    // Dark Sleek Gloss-Black Fragrance Niche w/ Slim Warm Under-Shelf LED Accent Strips (NOT blown-out white!)
    const nicheFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.58, 0.12), glossBlackMat);
    nicheFrame.position.set(lightboxW + 0.58, 1.82, interiorDepth - 0.12);
    const nicheDarkBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.46, 0.06), darkCharcoalInteriorMat);
    nicheDarkBack.position.set(lightboxW + 0.58, 1.82, interiorDepth - 0.16);
    // Twin slim vertical champagne-warm showcase light coves flanking the dark fragrance niche
    for (const dx of [-0.41, 0.41]) {
      const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.022, 2.38, 0.022), softShelfLedMat);
      vLed.position.set(lightboxW + 0.58 + dx, 1.82, interiorDepth - 0.18);
      addStatic(vLed, chGrp);
    }
    addStatic(nicheFrame, chGrp);
    addStatic(nicheDarkBack, chGrp);

    // Left rear niche: dark framed boutique mirror/display screen above rich crimson lacquer shelf (photo-matched!)
    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.96, 0.08), glossBlackMat);
    screenFrame.position.set(lightboxW + 1.62, 2.38, interiorDepth - 0.14);
    const crimsonPanel = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.42, 0.07), crimsonLacquerMat);
    crimsonPanel.position.set(lightboxW + 1.62, 1.56, interiorDepth - 0.13);
    const warmAccentLip = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.03, 0.04), softShelfLedMat);
    warmAccentLip.position.set(lightboxW + 1.62, 1.80, interiorDepth - 0.14);
    addStatic(screenFrame, chGrp);
    addStatic(crimsonPanel, chGrp);
    addStatic(warmAccentLip, chGrp);

    // 4 Smoked-Glass Perfume Display Shelves w/ Slim Warm Under-Shelf LEDs & 3D Flacons
    const shelfGeo = new THREE.BoxGeometry(0.82, 0.024, 0.28);
    const shelfLedGeo = new THREE.BoxGeometry(0.78, 0.014, 0.022);
    const bottleRectGeo = new THREE.BoxGeometry(0.064, 0.12, 0.048);
    const bottleCylGeo = new THREE.CylinderGeometry(0.031, 0.031, 0.11, 8);
    const capMiniGeo = new THREE.BoxGeometry(0.040, 0.042, 0.040);
    const amberPerfMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', emissive: '#5c3c08', emissiveIntensity: 0.30, roughness: 0.12, metalness: 0.18 });
    const blushPerfMat = new THREE.MeshStandardMaterial({ color: '#f3b7c2', emissive: '#592330', emissiveIntensity: 0.24, roughness: 0.14, metalness: 0.12 });

    for (let sh = 0; sh < 4; sh++) {
      const sy = 1.14 + sh * 0.46;
      const shelf = new THREE.Mesh(shelfGeo, smokedGlassShelfMat);
      shelf.position.set(lightboxW + 0.58, sy, interiorDepth - 0.26);
      const sLed = new THREE.Mesh(shelfLedGeo, softShelfLedMat);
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

    // 3D Sloped Gloss-Black Makeup Tester Counter Bar in Foreground of Open Portal!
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
    const deckRimLed = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.10, 0.020, 0.024), softShelfLedMat);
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

    // Queue Chanel base contact AO into single batched AO mesh!
    const chAoLocal = new THREE.Vector3(totalW * 0.5, 0, -0.12);
    const chMat4 = new THREE.Matrix4()
      .makeTranslation(chRight.x, gfY, chRight.z)
      .multiply(new THREE.Matrix4().makeRotationY(chYaw));
    chAoLocal.applyMatrix4(chMat4);
    aoQuads.push({ x: chAoLocal.x, y: gfY + 0.0315, z: chAoLocal.z, w: totalW + 0.45, d: 0.95, rotY: chYaw });
  }

  // ==========================================================================
  // 4. MIDGROUND LEFT-CENTER: PROMINENT BRIGHT CREAM-WHITE CORNER
  //    'M&S / PASAR RAYA G-332-336 / MARKS & SPENCER' FLAGSHIP
  //    Unclipped 'M&S' sign, warm wood showcase floor w/ spotlight pools,
  //    sleek frameless glass w/ specular sheen, 5 lit dressed mannequins,
  //    and lush sunlit editorial lifestyle backdrop!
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

    // 4A. Cream-White Upper Corner Fascia (Unclipped 'M&S' + 'PASAR RAYA G-332-336' + 'MARKS & SPENCER')
    const msShortMat = new THREE.MeshStandardMaterial({
      map: msShortTex,
      emissive: '#ffffff',
      emissiveMap: msShortGlowTex,
      emissiveIntensity: 1.50,
      roughness: 0.38,
      metalness: 0.04
    });
    const msLongMat = new THREE.MeshStandardMaterial({
      map: msLongTex,
      emissive: '#ffffff',
      emissiveMap: msLongGlowTex,
      emissiveIntensity: 1.52,
      roughness: 0.38,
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

    const msTopCove = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, longW + 0.1), warmLedMat);
    msTopCove.position.set(-0.04, fasTop + 0.03, -longW * 0.5);
    const msShortCove = new THREE.Mesh(new THREE.BoxGeometry(shortW, 0.055, 0.08), warmLedMat);
    msShortCove.position.set(-shortW * 0.5, fasTop + 0.03, -0.04);
    addStatic(msTopCove, msGrp);
    addStatic(msShortCove, msGrp);

    const msLeftPier = new THREE.Mesh(new THREE.BoxGeometry(shortW - vitShortW, fasBot, 0.46), creamFasciaMat);
    msLeftPier.position.set(-(vitShortW + (shortW - vitShortW) * 0.5), fasBot * 0.5, -0.23);
    addStatic(msLeftPier, msGrp);

    // 4B. Full-Height Frameless Glass Showcase Vitrine w/ Warm Wood Showcase Floor & Slim Channels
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

    // Slimmer recessed jet-black glazing channels (refined architectural proportions!)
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

    // Warm interior showcase spotlights + continuous warm soffit LED bar illuminating the 5 mannequins!
    const vitLedBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.022, vitLongW - 0.2), warmLedMat);
    vitLedBar.position.set(-0.22, fasBot - 0.085, -vitLongW * 0.5);
    addStatic(vitLedBar, msGrp);
    const trackSpotGeo = new THREE.CircleGeometry(0.062, 8);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(trackSpotGeo, warmLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(-0.72, fasBot - 0.085, -(0.55 + i * 0.88));
      addStatic(sp, msGrp);
    }

    // Lush Warm Sunlit Editorial Lifestyle Backdrop + Glowing Emerald-Teal M&S Feature Panel
    const msBackdropMat = new THREE.MeshStandardMaterial({
      map: msBackdropTex,
      emissive: '#fff4de',
      emissiveMap: msBackdropTex,
      emissiveIntensity: 0.48,
      roughness: 0.36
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

    // 4C. 5 LIT DRESSED 3D MANNEQUINS inside the M&S Frameless Glass Showcase!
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
    const mHeadMat = new THREE.MeshStandardMaterial({ color: '#f3ede3', roughness: 0.34 });
    const mSkinMat = new THREE.MeshStandardMaterial({ color: '#eadcc9', roughness: 0.38 });
    const mOliveMat = new THREE.MeshStandardMaterial({ color: '#585339', roughness: 0.58 });
    const mEspressoMat = new THREE.MeshStandardMaterial({ color: '#3b261a', roughness: 0.52 });
    const mCamelMat = new THREE.MeshStandardMaterial({ color: '#b59268', roughness: 0.54 });
    const mCreamLinenMat = new THREE.MeshStandardMaterial({ color: '#efe8da', roughness: 0.46 });
    const mSandMat = new THREE.MeshStandardMaterial({ color: '#d8c8b0', roughness: 0.50 });
    const mIvoryBagMat = new THREE.MeshStandardMaterial({ color: '#f6f2ea', roughness: 0.30 });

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

    // Frameless Clear Tempered Glass Showcase Panes w/ Subtle Specular Sheen + 'Love that.' Window Decal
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

    // 4D. Open Warm-Lit M&S Boutique Entrance Bay + Far Pier w/ Small 'M&S' Plaque + A-Frame Easel!
    const entW = longW - vitLongW;
    const entBack = new THREE.Mesh(new THREE.BoxGeometry(0.16, fasBot, entW), creamFasciaMat);
    entBack.position.set(-1.85, fasBot * 0.5, -(vitLongW + entW * 0.5));
    const entCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.85, entW), warmLedMat);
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

    // Queue M&S vitrine long + short + easel contact AO shadows into single batched AO mesh!
    const msMat4 = new THREE.Matrix4()
      .makeTranslation(msCorner.x, gfY, msCorner.z)
      .multiply(new THREE.Matrix4().makeRotationY(msRotY));
    const msAoL = new THREE.Vector3(0.16, 0, -vitLongW * 0.5).applyMatrix4(msMat4);
    const msAoS = new THREE.Vector3(-vitShortW * 0.5, 0, 0.16).applyMatrix4(msMat4);
    const msAoE = new THREE.Vector3(0.22, 0, -(vitLongW + 0.34)).applyMatrix4(msMat4);
    aoQuads.push(
      { x: msAoL.x, y: gfY + 0.0315, z: msAoL.z, w: 0.78, d: vitLongW + 0.4, rotY: msRotY },
      { x: msAoS.x, y: gfY + 0.0315, z: msAoS.z, w: vitShortW + 0.4, d: 0.78, rotY: msRotY },
      { x: msAoE.x, y: gfY + 0.0315, z: msAoE.z, w: 0.75, d: 0.75, rotY: msRotY }
    );
  }

  // ==========================================================================
  // 5. FAR-CENTER OPEN GALLERY SIGHTLINE TO CRISP BLACK-FASCIA 'ALDO' STOREFRONT
  //    + Bright '20%' White Flank + Warm Right Luxury Boutique Vista
  //    (Extended header screens stray yellow legacy North-wall sign completely!)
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
      emissiveIntensity: 1.52,
      roughness: 0.28
    });
    const aldoFascia = new THREE.Mesh(
      new THREE.BoxGeometry(aldoW, aldoFasTop - aldoFasBot, 0.34),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, aldoFasciaMat, matteBlackMat]
    );
    aldoFascia.position.set(0, (aldoFasBot + aldoFasTop) * 0.5, 0);
    addStatic(aldoFascia, aldoGrp);

    // Wide continuous warm-white upper gallery header spanning cleanly past sx=110% (hides yellow legacy bleed!)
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
      emissive: '#fff6e6',
      emissiveMap: aldoBackwallTex,
      emissiveIntensity: 0.54,
      roughness: 0.34
    });
    const aldoBack = new THREE.Mesh(new THREE.PlaneGeometry(aldoW - 0.3, aldoFasBot), aldoBackMat);
    aldoBack.position.set(0, aldoFasBot * 0.5, -2.35);
    const aldoIntCeil = new THREE.Mesh(new THREE.PlaneGeometry(aldoW, 2.4), warmLedMat);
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
      // Tiny dark display footwear/handbag accents atop tables
      const prop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.22), matteBlackMat);
      prop.position.set(tx, 0.87, -1.12);
      addStatic(prop, aldoGrp);
    }

    const promo20Mat = new THREE.MeshStandardMaterial({
      map: promo20Tex,
      emissive: '#ffffff',
      emissiveMap: promo20Tex,
      emissiveIntensity: 0.68,
      roughness: 0.25
    });
    const leftBayWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, aldoFasTop, 0.32), whiteTrimMat);
    leftBayWall.position.set(-aldoW * 0.5 - 1.72, aldoFasTop * 0.5, -0.35);
    const promo20Panel = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.68), promo20Mat);
    promo20Panel.position.set(-aldoW * 0.5 - 0.58, 1.48, -0.17);
    addStatic(leftBayWall, aldoGrp);
    addStatic(promo20Panel, aldoGrp);

    // Far-Right Warm Gold-and-Oak Luxury Boutique Vista (right of hero column, sx=80%..108%)
    const rightBoutiqueMat = new THREE.MeshStandardMaterial({
      map: rightBoutiqueTex,
      emissive: '#ffe6b8',
      emissiveMap: rightBoutiqueTex,
      emissiveIntensity: 0.44,
      roughness: 0.34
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
  //    4 flush drum segments separated by TRUE 3D RECESSED BRIGHT-GOLD BANDS
  //    (zero bulging bands or thick black stripes!), smooth veined marble plinth
  //    + rich grounded AO contact shadow + second receding column!
  // ==========================================================================
  {
    const addChampagneColumn = (cx, cz, r) => {
      const colGrp = new THREE.Group();
      colGrp.position.set(cx, gfY, cz);
      group.add(colGrp);

      const plinthH = 0.35;
      const topH = ceilY - gfY + 0.02;
      const bandYs = [1.08, 2.24, 3.40];
      const bandH = 0.076;
      const halfB = bandH * 0.5;

      // 4 sleek flush brushed dark champagne-titanium drum segments leaving 3 true recessed channels!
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

      // 3 True Physically Recessed Gleaming Champagne-Gold Bands (slightly inset r - 0.010 w/ slim beveled gold lip!)
      for (const by of bandYs) {
        const gBand = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.010, r - 0.010, bandH + 0.008, 30), goldBandMat);
        gBand.position.set(0, by, 0);
        addStatic(gBand, colGrp);
      }

      // Subtle architectural ceiling reveal line flush with plaster (NO bulbous cap!)
      const ceilGroove = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.006, r - 0.006, 0.016, 24), matteBlackMat);
      ceilGroove.position.set(0, ceilY - gfY - 0.008, 0);
      addStatic(ceilGroove, colGrp);

      // Veined grey-white Calacatta marble plinth (beveled top shoulder + slim dark shadow collar!)
      const plinthBody = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.022, r + 0.032, plinthH - 0.03, 28), veinedMarbleMat);
      plinthBody.position.set(0, 0.03 + (plinthH - 0.03) * 0.5, 0);
      const plinthChamfer = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.022, 0.030, 28), veinedMarbleMat);
      plinthChamfer.position.set(0, plinthH + 0.010, 0);
      addStatic(plinthBody, colGrp);
      addStatic(plinthChamfer, colGrp);

      // Queue rich grounded contact AO shadow ring on satin dark-walnut runner
      aoQuads.push({ x: cx, y: gfY + 0.0315, z: cz, w: r * 2.85, d: r * 2.85 });
    };

    const heroColPos = screenToWorld(5.15, 73.2, gfY);
    addChampagneColumn(heroColPos.x, heroColPos.z, 0.78);

    const bgColPos = screenToWorld(10.6, 81.8, gfY);
    addChampagneColumn(bgColPos.x, bgColPos.z, 0.54);
  }

  // ==========================================================================
  // 7. SMOOTH WARM-WHITE LUXE G CEILING, GENTLY CURVED TOP-RIGHT SOFFIT,
  //    SOFT-HALO RECESSED PIN-SPOTS (NO HARD BLACK RINGS!), LINEAR AC DIFFUSERS
  //    & 2 GLOWING GREEN MALAYSIAN '← KELUAR' HANGING EXIT SIGNS!
  // ==========================================================================
  {
    const ceilPlane = new THREE.Mesh(new THREE.PlaneGeometry(22.0, 23.0), plasterCeilMat);
    ceilPlane.rotation.set(Math.PI / 2, 0, 0);
    ceilPlane.position.set(88.6, ceilY, -5.2);
    addStatic(ceilPlane);

    // Refined slim longitudinal architectural ceiling shadow slot above Chanel -> M&S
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

    // Gently Curved Smooth 20-Segment Sweeping Oval Atrium Soffit Edge at Top-Right (replaces blocky box!)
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

    // Soft warm concealed cove light hugging the curved top-right soffit edge!
    const covePts = sampledPts.map((p) => new THREE.Vector3(p.x, ceilY - 0.025, p.z));
    const coveTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(covePts), 18, 0.022, 6, false),
      warmLedMat
    );
    addStatic(coveTube);

    // Soft-Halo Recessed Pin-Spot Downlights (delicate satin trim + glowing warm lens + soft ceiling halo!)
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

    // Slender Linear Black Multi-Slot AC Diffusers flush in ceiling plaster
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

    // 2 Glowing Green Malaysian '← KELUAR' Hanging Exit Signs down the LUXE G gallery!
    const keluarMat = new THREE.MeshStandardMaterial({
      map: keluarTex,
      emissive: '#ffffff',
      emissiveMap: keluarTex,
      emissiveIntensity: 1.46,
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
  //    Sleek frameless glass panels w/ subtle specular reflection sheen, mirror-
  //    chrome tubular top handrail, and slim bottom-only stainless clamp spigots!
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

      // Frameless clear tempered glass panel catching subtle diagonal specular sheen
      const pane = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.94, 0.016), clearGlassSheenMat);
      pane.position.set(midX, gfY + 0.55, midZ);
      pane.rotation.set(0, segYaw, 0);
      addStatic(pane);

      // Low bottom-only stainless glass-clamp spigot (keeps upper glass 100% frameless!)
      const spigot = new THREE.Mesh(spigotGeo, mirrorChromeMat);
      spigot.position.set(a.x, gfY + 0.11, a.z);
      addStatic(spigot);

      aoQuads.push({ x: midX, y: gfY + 0.0315, z: midZ, w: segLen + 0.15, d: 0.36, rotY: segYaw });
    }
  }

  // ==========================================================================
  // 9. SINGLE-DRAW-CALL BATCHED CONTACT AO SHADOWS & FLOOR SPOTLIGHT POOLS
  //    (renderOrder = 4 & 3, strictly above gfY + 0.022 planar Reflector!)
  // ==========================================================================
  if (aoQuads.length > 0) {
    const aoMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, aoQuads), aoShadowMat);
    aoMesh.renderOrder = 4;
    aoMesh.userData.noMerge = true;
    group.add(aoMesh);
  }
  if (floorPoolQuads.length > 0) {
    const poolMesh = new THREE.Mesh(buildBatchedGroundQuads(THREE, floorPoolQuads), floorPoolMat);
    poolMesh.renderOrder = 3;
    poolMesh.userData.noMerge = true;
    group.add(poolMesh);
  }

  return { group };
}
