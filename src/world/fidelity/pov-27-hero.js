// ============================================================================
// POV-27 HERO MODULE — GF LUXE G: CHANEL PORTAL, M&S CORNER, ALDO & CHAMPAGNE COLUMN
// Aligned mathematically with locked POV-27 camera:
//   floor: 1 (gfY = 6.0), x: 98.2, z: -1.8, yaw: 1.6067, pitch: 0.0, fov: 64°
// Strictly clear of POV-26 (z <= 6.2), zero Z-fighting above gfY + 0.022 reflector,
// high-res procedural Canvas2D textures ({ willReadFrequently: true }), < 12k tris.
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

// Helper: paint Chanel N°1 editorial luxury portrait (512x1024)
function paintChanelPortrait(c, w, h) {
  // 1. Radiant pearl-white studio backdrop with deep crimson editorial upper vignette
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#460812');
  bg.addColorStop(0.14, '#7d1220');
  bg.addColorStop(0.32, '#f5ece9');
  bg.addColorStop(0.68, '#fbf8f6');
  bg.addColorStop(1, '#e7dfda');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Deep ruby upper-corner framing aura behind model's crown (photo-matched)
  for (const [gx, gy, r0, r1] of [
    [w * 0.08, h * 0.06, 20, w * 0.62],
    [w * 0.92, h * 0.06, 20, w * 0.62]
  ]) {
    const rg = c.createRadialGradient(gx, gy, r0, gx, gy, r1);
    rg.addColorStop(0, 'rgba(130, 14, 28, 0.92)');
    rg.addColorStop(0.55, 'rgba(110, 12, 24, 0.45)');
    rg.addColorStop(1, 'rgba(110, 12, 24, 0)');
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h * 0.48);
  }

  // Soft studio rim glow behind lower jawline & shoulders
  const studioRim = c.createRadialGradient(w * 0.48, h * 0.46, 30, w * 0.48, h * 0.46, w * 0.68);
  studioRim.addColorStop(0, 'rgba(255, 252, 250, 0.96)');
  studioRim.addColorStop(0.65, 'rgba(249, 242, 238, 0.55)');
  studioRim.addColorStop(1, 'rgba(249, 242, 238, 0)');
  c.fillStyle = studioRim;
  c.fillRect(0, h * 0.16, w, h * 0.84);

  // 2. Sculpted center-parted sleek dark hair volume
  c.save();
  const hairGrad = c.createLinearGradient(w * 0.1, h * 0.08, w * 0.9, h * 0.88);
  hairGrad.addColorStop(0, '#100d0e');
  hairGrad.addColorStop(0.35, '#1d1718');
  hairGrad.addColorStop(0.65, '#141011');
  hairGrad.addColorStop(1, '#090809');
  c.fillStyle = hairGrad;
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.03);
  c.bezierCurveTo(w * 0.88, h * 0.04, w * 1.02, h * 0.28, w * 1.02, h * 0.54);
  c.lineTo(w * 1.02, h * 0.96);
  c.lineTo(w * 0.0, h * 0.96);
  c.lineTo(w * 0.0, h * 0.52);
  c.bezierCurveTo(-w * 0.02, h * 0.26, w * 0.12, h * 0.04, w * 0.50, h * 0.03);
  c.closePath();
  c.fill();

  // Soft ivory negative space framing the bare neck/shoulders in lower half
  c.fillStyle = '#f8f2ee';
  c.beginPath();
  c.moveTo(0, h * 0.72);
  c.quadraticCurveTo(w * 0.14, h * 0.84, w * 0.16, h);
  c.lineTo(0, h);
  c.closePath();
  c.fill();

  // Glossy hair highlight ribbons along crown and sides
  c.strokeStyle = 'rgba(255, 244, 240, 0.14)';
  c.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    c.lineWidth = 2.5 + (i % 3) * 1.5;
    c.beginPath();
    c.moveTo(w * (0.48 - t * 0.06), h * (0.045 + t * 0.02));
    c.bezierCurveTo(
      w * (0.22 - t * 0.08),
      h * (0.14 + t * 0.05),
      w * (0.08 - t * 0.03),
      h * (0.34 + t * 0.08),
      w * (0.04 + t * 0.04),
      h * (0.64 + t * 0.05)
    );
    c.stroke();

    c.beginPath();
    c.moveTo(w * (0.52 + t * 0.06), h * (0.045 + t * 0.02));
    c.bezierCurveTo(
      w * (0.78 + t * 0.08),
      h * (0.14 + t * 0.05),
      w * (0.92 + t * 0.03),
      h * (0.34 + t * 0.08),
      w * (0.96 - t * 0.04),
      h * (0.64 + t * 0.05)
    );
    c.stroke();
  }
  // Crisp natural center hair part highlight
  const partGrad = c.createLinearGradient(w * 0.49, h * 0.04, w * 0.51, h * 0.19);
  partGrad.addColorStop(0, 'rgba(235, 210, 200, 0.36)');
  partGrad.addColorStop(1, 'rgba(255, 240, 232, 0.85)');
  c.strokeStyle = partGrad;
  c.lineWidth = 3.2;
  c.beginPath();
  c.moveTo(w * 0.495, h * 0.05);
  c.quadraticCurveTo(w * 0.49, h * 0.12, w * 0.496, h * 0.19);
  c.stroke();
  c.restore();

  // 3. Neck, shoulders & collarbone shading (porcelain studio beauty lighting)
  const neckGrad = c.createLinearGradient(w * 0.2, h * 0.65, w * 0.82, h * 0.98);
  neckGrad.addColorStop(0, '#f7e5dc');
  neckGrad.addColorStop(0.45, '#fff6f2');
  neckGrad.addColorStop(0.85, '#e8cbc0');
  neckGrad.addColorStop(1, '#d9b5a8');
  c.fillStyle = neckGrad;
  c.beginPath();
  c.moveTo(w * 0.25, h * 0.66);
  c.lineTo(w * 0.75, h * 0.66);
  c.bezierCurveTo(w * 0.78, h * 0.80, w * 0.92, h * 0.88, w * 0.98, h);
  c.lineTo(w * 0.02, h);
  c.bezierCurveTo(w * 0.08, h * 0.88, w * 0.22, h * 0.80, w * 0.25, h * 0.66);
  c.closePath();
  c.fill();

  // Soft under-chin cast shadow onto neck
  const chinShadow = c.createRadialGradient(w * 0.50, h * 0.72, 18, w * 0.50, h * 0.75, w * 0.30);
  chinShadow.addColorStop(0, 'rgba(170, 118, 108, 0.42)');
  chinShadow.addColorStop(0.65, 'rgba(182, 132, 122, 0.16)');
  chinShadow.addColorStop(1, 'rgba(182, 132, 122, 0)');
  c.fillStyle = chinShadow;
  c.fillRect(w * 0.15, h * 0.66, w * 0.70, h * 0.22);

  // 4. Sculpted heart-oval editorial face silhouette (multi-pass soft shading)
  c.save();
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.175);
  c.bezierCurveTo(w * 0.76, h * 0.18, w * 0.90, h * 0.31, w * 0.87, h * 0.49);
  c.bezierCurveTo(w * 0.84, h * 0.62, w * 0.67, h * 0.742, w * 0.50, h * 0.748);
  c.bezierCurveTo(w * 0.33, h * 0.742, w * 0.16, h * 0.62, w * 0.13, h * 0.49);
  c.bezierCurveTo(w * 0.10, h * 0.31, w * 0.24, h * 0.18, w * 0.50, h * 0.175);
  c.closePath();
  c.clip();

  // Base porcelain complexion radial glow (bright key light center-forehead/cheeks)
  const faceBase = c.createRadialGradient(w * 0.48, h * 0.41, 24, w * 0.50, h * 0.46, w * 0.50);
  faceBase.addColorStop(0, '#fffaf7');
  faceBase.addColorStop(0.50, '#fcf0ea');
  faceBase.addColorStop(0.80, '#efd7cc');
  faceBase.addColorStop(1, '#d8b7aa');
  c.fillStyle = faceBase;
  c.fillRect(0, h * 0.15, w, h * 0.62);

  // Soft studio blush on cheekbones
  for (const [bx, by] of [[w * 0.27, h * 0.50], [w * 0.73, h * 0.50]]) {
    const blush = c.createRadialGradient(bx, by, 6, bx, by, w * 0.16);
    blush.addColorStop(0, 'rgba(235, 138, 138, 0.24)');
    blush.addColorStop(0.6, 'rgba(235, 152, 148, 0.09)');
    blush.addColorStop(1, 'rgba(235, 152, 148, 0)');
    c.fillStyle = blush;
    c.fillRect(bx - w * 0.18, by - w * 0.18, w * 0.36, w * 0.36);
  }

  // Delicate temple & jawline shading
  for (const [sx, sy] of [[w * 0.10, h * 0.36], [w * 0.90, h * 0.36]]) {
    const tSh = c.createRadialGradient(sx, sy, 8, sx, sy, w * 0.22);
    tSh.addColorStop(0, 'rgba(130, 92, 84, 0.30)');
    tSh.addColorStop(1, 'rgba(130, 92, 84, 0)');
    c.fillStyle = tSh;
    c.fillRect(0, h * 0.18, w, h * 0.46);
  }

  // Soft brow-bone & nose bridge modeling
  const noseSideL = c.createLinearGradient(w * 0.41, h * 0.46, w * 0.48, h * 0.46);
  noseSideL.addColorStop(0, 'rgba(176, 132, 122, 0)');
  noseSideL.addColorStop(0.55, 'rgba(176, 132, 122, 0.22)');
  noseSideL.addColorStop(1, 'rgba(176, 132, 122, 0)');
  c.fillStyle = noseSideL;
  c.fillRect(w * 0.41, h * 0.38, w * 0.08, h * 0.17);

  const noseSideR = c.createLinearGradient(w * 0.52, h * 0.46, w * 0.59, h * 0.46);
  noseSideR.addColorStop(0, 'rgba(176, 132, 122, 0)');
  noseSideR.addColorStop(0.45, 'rgba(176, 132, 122, 0.20)');
  noseSideR.addColorStop(1, 'rgba(176, 132, 122, 0)');
  c.fillStyle = noseSideR;
  c.fillRect(w * 0.51, h * 0.38, w * 0.08, h * 0.17);

  // Nose bridge highlight & subtle tip highlight
  const noseHi = c.createLinearGradient(w * 0.50, h * 0.39, w * 0.50, h * 0.55);
  noseHi.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
  noseHi.addColorStop(0.6, 'rgba(255, 255, 255, 0.58)');
  noseHi.addColorStop(1, 'rgba(255, 255, 255, 0.72)');
  c.strokeStyle = noseHi;
  c.lineWidth = 7;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.50, h * 0.40);
  c.lineTo(w * 0.50, h * 0.535);
  c.stroke();

  // Subtle nose base shadow & delicate nostrils
  const noseUnder = c.createRadialGradient(w * 0.50, h * 0.555, 4, w * 0.50, h * 0.555, w * 0.07);
  noseUnder.addColorStop(0, 'rgba(172, 122, 114, 0.34)');
  noseUnder.addColorStop(1, 'rgba(172, 122, 114, 0)');
  c.fillStyle = noseUnder;
  c.fillRect(w * 0.41, h * 0.52, w * 0.18, h * 0.07);
  c.fillStyle = 'rgba(128, 82, 76, 0.50)';
  c.beginPath();
  c.ellipse(w * 0.468, h * 0.552, 7.5, 3.2, -0.25, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(w * 0.532, h * 0.552, 7.5, 3.2, 0.25, 0, Math.PI * 2);
  c.fill();

  // Delicate feathered eyebrows
  c.strokeStyle = 'rgba(42, 31, 28, 0.72)';
  c.lineCap = 'round';
  const drawBrow = (dir) => {
    const x0 = w * (0.50 + dir * 0.075);
    const x1 = w * (0.50 + dir * 0.21);
    const x2 = w * (0.50 + dir * 0.32);
    c.lineWidth = 7.5;
    c.strokeStyle = 'rgba(54, 40, 36, 0.32)';
    c.beginPath();
    c.moveTo(x0, h * 0.362);
    c.quadraticCurveTo(x1, h * 0.342, x2, h * 0.368);
    c.stroke();
    c.lineWidth = 3.5;
    c.strokeStyle = 'rgba(34, 24, 22, 0.72)';
    c.beginPath();
    c.moveTo(x0, h * 0.361);
    c.quadraticCurveTo(x1, h * 0.343, x2, h * 0.367);
    c.stroke();
  };
  drawBrow(-1);
  drawBrow(1);

  // Softly shaded editorial almond eyes
  const drawEye = (cx, dir) => {
    const cy = h * 0.422;
    const ew = w * 0.105;
    const eh = h * 0.024;
    // Soft eyeshadow wash
    const lidWash = c.createRadialGradient(cx, cy - 6, 4, cx, cy, ew * 1.35);
    lidWash.addColorStop(0, 'rgba(170, 126, 118, 0.30)');
    lidWash.addColorStop(1, 'rgba(170, 126, 118, 0)');
    c.fillStyle = lidWash;
    c.fillRect(cx - ew * 1.4, cy - eh * 2.5, ew * 2.8, eh * 5);

    // Subtle upper eyelid crease
    c.strokeStyle = 'rgba(142, 98, 92, 0.42)';
    c.lineWidth = 2.0;
    c.beginPath();
    c.moveTo(cx - ew * 0.85, cy - eh * 0.8);
    c.quadraticCurveTo(cx, cy - eh * 1.85, cx + ew * 0.90, cy - eh * 0.55);
    c.stroke();

    // Almond eye aperture + sclera
    c.save();
    c.beginPath();
    c.moveTo(cx - ew, cy + eh * 0.15);
    c.quadraticCurveTo(cx, cy - eh * 1.25, cx + ew, cy + eh * 0.05);
    c.quadraticCurveTo(cx, cy + eh * 1.05, cx - ew, cy + eh * 0.15);
    c.closePath();
    c.fillStyle = '#f8f5f5';
    c.fill();
    c.clip();

    // Rich dark espresso iris & pupil
    const ix = cx - dir * 2.5;
    const irisGrad = c.createRadialGradient(ix, cy + 2, 2, ix, cy, eh * 1.05);
    irisGrad.addColorStop(0, '#0c090a');
    irisGrad.addColorStop(0.55, '#2b1c19');
    irisGrad.addColorStop(0.85, '#191110');
    irisGrad.addColorStop(1, '#090707');
    c.fillStyle = irisGrad;
    c.beginPath();
    c.arc(ix, cy, eh * 0.98, 0, Math.PI * 2);
    c.fill();

    // Studio softbox catchlights
    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.beginPath();
    c.arc(ix - 5, cy - 5, 4.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255, 255, 255, 0.50)';
    c.beginPath();
    c.arc(ix + 6, cy + 5, 2.0, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Crisp upper lash line
    c.strokeStyle = '#191212';
    c.lineWidth = 4.2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - ew * 1.02, cy + eh * 0.15);
    c.quadraticCurveTo(cx, cy - eh * 1.32, cx + ew * 1.06, cy + eh * 0.02);
    c.stroke();

    // Soft lower lash contour
    c.strokeStyle = 'rgba(120, 86, 82, 0.32)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(cx - ew * 0.85, cy + eh * 0.25);
    c.quadraticCurveTo(cx, cy + eh * 1.05, cx + ew * 0.85, cy + eh * 0.15);
    c.stroke();
  };
  drawEye(w * 0.305, -1);
  drawEye(w * 0.695, 1);

  // Softly contoured Chanel rose-coral editorial lips
  const ly = h * 0.618;
  // Upper lip with Cupid's bow
  const upLip = c.createLinearGradient(w * 0.50, ly - 18, w * 0.50, ly + 4);
  upLip.addColorStop(0, '#dd5d6b');
  upLip.addColorStop(1, '#c84858');
  c.fillStyle = upLip;
  c.beginPath();
  c.moveTo(w * 0.355, ly + 2);
  c.quadraticCurveTo(w * 0.435, ly - 18, w * 0.472, ly - 15);
  c.quadraticCurveTo(w * 0.500, ly - 9, w * 0.528, ly - 15);
  c.quadraticCurveTo(w * 0.565, ly - 18, w * 0.645, ly + 2);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.355, ly + 2);
  c.closePath();
  c.fill();

  // Lower fuller glossy lip
  const loLip = c.createLinearGradient(w * 0.50, ly + 2, w * 0.50, ly + 28);
  loLip.addColorStop(0, '#ee7682');
  loLip.addColorStop(0.55, '#e26270');
  loLip.addColorStop(1, '#c74c5b');
  c.fillStyle = loLip;
  c.beginPath();
  c.moveTo(w * 0.360, ly + 3);
  c.quadraticCurveTo(w * 0.500, ly + 7, w * 0.640, ly + 3);
  c.bezierCurveTo(w * 0.615, ly + 28, w * 0.55, ly + 32, w * 0.500, ly + 32);
  c.bezierCurveTo(w * 0.45, ly + 32, w * 0.385, ly + 28, w * 0.360, ly + 3);
  c.closePath();
  c.fill();

  // Lip parting line & glossy highlight
  c.strokeStyle = 'rgba(130, 32, 46, 0.55)';
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(w * 0.362, ly + 2.5);
  c.quadraticCurveTo(w * 0.500, ly + 6.5, w * 0.638, ly + 2.5);
  c.stroke();

  c.fillStyle = 'rgba(255, 240, 242, 0.52)';
  c.beginPath();
  c.ellipse(w * 0.485, ly + 16, 22, 5.5, -0.05, 0, Math.PI * 2);
  c.fill();

  // Subtle chin highlight
  const chinHi = c.createRadialGradient(w * 0.50, h * 0.70, 4, w * 0.50, h * 0.70, 38);
  chinHi.addColorStop(0, 'rgba(255, 250, 248, 0.55)');
  chinHi.addColorStop(1, 'rgba(255, 250, 248, 0)');
  c.fillStyle = chinHi;
  c.fillRect(w * 0.38, h * 0.65, w * 0.24, h * 0.10);
  c.restore();

  // Soft delicate stray hair strands curving gently across cheeks
  c.strokeStyle = 'rgba(22, 16, 16, 0.72)';
  c.lineWidth = 3.2;
  c.beginPath();
  c.moveTo(w * 0.17, h * 0.26);
  c.bezierCurveTo(w * 0.12, h * 0.44, w * 0.16, h * 0.58, w * 0.23, h * 0.70);
  c.stroke();
  c.beginPath();
  c.moveTo(w * 0.83, h * 0.26);
  c.bezierCurveTo(w * 0.88, h * 0.44, w * 0.84, h * 0.58, w * 0.77, h * 0.70);
  c.stroke();

  // 5. Delicate hand & glass serum pipette angled toward bottle
  c.save();
  c.strokeStyle = '#d93848';
  c.lineWidth = 6;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(w * 0.47, h * 0.96);
  c.lineTo(w * 0.58, h * 0.77);
  c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.75)';
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(w * 0.48, h * 0.96);
  c.lineTo(w * 0.585, h * 0.77);
  c.stroke();
  c.restore();

  // 6. Iconic Translucent Crimson Glass 'N°1 DE CHANEL' Flacon (bottom-right!)
  const bx = w * 0.56;
  const bw = w * 0.38;
  const capTop = h * 0.71;
  const capH = h * 0.112;
  const bodyTop = capTop + capH;
  const bodyH = h * 0.165;

  // Soft cast shadow behind bottle
  c.fillStyle = 'rgba(28, 8, 12, 0.26)';
  c.fillRect(bx - 8, bodyTop + 10, bw + 12, bodyH);

  // Glossy jet-black lacquer cap
  const capGrad = c.createLinearGradient(bx + bw * 0.14, capTop, bx + bw * 0.86, capTop);
  capGrad.addColorStop(0, '#0d0d10');
  capGrad.addColorStop(0.22, '#2a2b32');
  capGrad.addColorStop(0.32, '#5c5e68');
  capGrad.addColorStop(0.45, '#111216');
  capGrad.addColorStop(0.78, '#191a20');
  capGrad.addColorStop(0.90, '#444650');
  capGrad.addColorStop(1, '#09090b');
  c.fillStyle = capGrad;
  c.fillRect(bx + bw * 0.14, capTop, bw * 0.72, capH);

  // Slim metallic neck collar
  c.fillStyle = '#c42032';
  c.fillRect(bx + bw * 0.22, bodyTop - 6, bw * 0.56, 8);

  // Translucent ruby-crimson glass body
  const bGrad = c.createLinearGradient(bx, bodyTop, bx + bw, bodyTop);
  bGrad.addColorStop(0, '#690610');
  bGrad.addColorStop(0.14, '#c41022');
  bGrad.addColorStop(0.30, '#e52538');
  bGrad.addColorStop(0.52, '#be0e20');
  bGrad.addColorStop(0.76, '#da1e31');
  bGrad.addColorStop(0.90, '#960a18');
  bGrad.addColorStop(1, '#58050d');
  c.fillStyle = bGrad;
  c.fillRect(bx, bodyTop, bw, bodyH);

  // Refractive inner glass highlights & bevel shoulders
  const innerGlow = c.createRadialGradient(bx + bw * 0.45, bodyTop + bodyH * 0.45, 8, bx + bw * 0.45, bodyTop + bodyH * 0.45, bw * 0.48);
  innerGlow.addColorStop(0, 'rgba(255, 130, 145, 0.36)');
  innerGlow.addColorStop(1, 'rgba(255, 130, 145, 0)');
  c.fillStyle = innerGlow;
  c.fillRect(bx, bodyTop, bw, bodyH);

  c.fillStyle = 'rgba(255, 228, 232, 0.55)';
  c.fillRect(bx + 10, bodyTop + 6, 8, bodyH - 18);
  c.fillStyle = 'rgba(255, 228, 232, 0.30)';
  c.fillRect(bx + bw - 18, bodyTop + 6, 6, bodyH - 18);
  c.fillStyle = 'rgba(255, 200, 208, 0.35)';
  c.fillRect(bx + 4, bodyTop + 2, bw - 8, 5);

  // Crisp centered white 'N°1 / DE / CHANEL' label on bottle
  c.fillStyle = '#ffffff';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '700 32px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('N°1', bx + bw * 0.5, bodyTop + bodyH * 0.36);
  c.font = '600 13px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('DE', bx + bw * 0.5, bodyTop + bodyH * 0.54);
  c.font = '700 22px "Montserrat", "Helvetica Neue", Arial, sans-serif';
  c.fillText('CHANEL', bx + bw * 0.5, bodyTop + bodyH * 0.72);
}

// Helper: paint warm editorial lifestyle fashion backdrop for M&S vitrine (1024x512)
function paintMSBackdrop(c, w, h) {
  // Warm sunlit ivory-linen gallery wall base
  const bg = c.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#c8b498');
  bg.addColorStop(0.45, '#b69e7d');
  bg.addColorStop(0.75, '#9d8567');
  bg.addColorStop(1, '#6c5a46');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);

  // Left & Center warm sunlit editorial fashion photography panels
  const panels = [
    { x: 18, w: 310, skin: '#c48f6e', dress: '#4b382a', bgTop: '#d7c4a6', bgBot: '#947858' },
    { x: 344, w: 330, skin: '#d8aa89', dress: '#e8dfd0', bgTop: '#cbb694', bgBot: '#8b7152' }
  ];
  for (const p of panels) {
    const pg = c.createLinearGradient(p.x, 0, p.x, h);
    pg.addColorStop(0, p.bgTop);
    pg.addColorStop(1, p.bgBot);
    c.fillStyle = pg;
    c.fillRect(p.x, 12, p.w, h - 24);

    // Sunlit warm bokeh glow
    const sun = c.createRadialGradient(p.x + p.w * 0.65, h * 0.25, 14, p.x + p.w * 0.65, h * 0.25, p.w * 0.65);
    sun.addColorStop(0, 'rgba(255, 244, 218, 0.42)');
    sun.addColorStop(1, 'rgba(255, 244, 218, 0)');
    c.fillStyle = sun;
    c.fillRect(p.x, 12, p.w, h - 24);

    // Softly shaded editorial fashion figure silhouette in warm natural light
    const cx = p.x + p.w * 0.48;
    // Hair
    c.fillStyle = '#2d201a';
    c.beginPath();
    c.ellipse(cx, h * 0.29, 54, 68, 0, 0, Math.PI * 2);
    c.fill();
    // Face with warm skin gradient
    const sk = c.createRadialGradient(cx - 8, h * 0.28, 6, cx, h * 0.29, 48);
    sk.addColorStop(0, '#efd0b6');
    sk.addColorStop(0.65, p.skin);
    sk.addColorStop(1, '#8c5e44');
    c.fillStyle = sk;
    c.beginPath();
    c.ellipse(cx, h * 0.29, 36, 48, 0, 0, Math.PI * 2);
    c.fill();
    // Subtle shaded features
    c.fillStyle = 'rgba(42, 26, 20, 0.65)';
    c.beginPath();
    c.ellipse(cx - 13, h * 0.285, 5, 2.5, 0, 0, Math.PI * 2);
    c.ellipse(cx + 13, h * 0.285, 5, 2.5, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(130, 62, 54, 0.68)';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(cx, h * 0.325, 12, 0.15, Math.PI - 0.15);
    c.stroke();

    // Neck & stylish tailored shoulders / linen garment
    c.fillStyle = p.skin;
    c.fillRect(cx - 14, h * 0.37, 28, 34);
    const dr = c.createLinearGradient(cx - 85, h * 0.42, cx + 85, h * 0.96);
    dr.addColorStop(0, p.dress);
    dr.addColorStop(1, '#30251c');
    c.fillStyle = dr;
    c.beginPath();
    c.moveTo(cx - 24, h * 0.42);
    c.quadraticCurveTo(cx - 95, h * 0.48, cx - 105, h * 0.96);
    c.lineTo(cx + 105, h * 0.96);
    c.quadraticCurveTo(cx + 95, h * 0.48, cx + 24, h * 0.42);
    c.closePath();
    c.fill();

    // Subtle dark panel reveal edge
    c.strokeStyle = 'rgba(28, 24, 20, 0.42)';
    c.lineWidth = 4;
    c.strokeRect(p.x, 12, p.w, h - 24);
  }

  // Rightmost signature luminous emerald-teal M&S vertical feature screen (exact photo match!)
  const tx = 696;
  const tw = 310;
  const tealGrad = c.createLinearGradient(tx, 0, tx + tw, h);
  tealGrad.addColorStop(0, '#0f5c63');
  tealGrad.addColorStop(0.45, '#179ba2');
  tealGrad.addColorStop(0.82, '#0e6f78');
  tealGrad.addColorStop(1, '#083f47');
  c.fillStyle = tealGrad;
  c.fillRect(tx, 16, tw, h - 32);

  // Soft diagonal light flare across teal screen
  const flare = c.createRadialGradient(tx + tw * 0.45, h * 0.42, 16, tx + tw * 0.45, h * 0.42, 190);
  flare.addColorStop(0, 'rgba(165, 243, 252, 0.55)');
  flare.addColorStop(1, 'rgba(165, 243, 252, 0)');
  c.fillStyle = flare;
  c.fillRect(tx, 16, tw, h - 32);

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
function createDressedMannequin(THREE, geos, mats, cfg) {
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

  mg.rotation.y = rotY;

  // Sleek circular brushed-metal base & upright support rod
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
    // Graceful ankles + flowing midi skirt/dress + sculpted waist/bust torso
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

  // Shoulders, slender angled arms, neck & smooth ovoid mannequin head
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

  // ==========================================================================
  // 1. HIGH-RES PROCEDURAL TEXTURES & CALIBRATED PBR MATERIALS
  // ==========================================================================

  // 1A. Smooth Satin Dark-Walnut Floor Runner Texture (1024x512 — NO grid lines!)
  const satinWalnutTex = makeCanvasTex(THREE, 1024, 512, (c, w, h) => {
    const baseGrad = c.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0, '#4d3523');
    baseGrad.addColorStop(0.5, '#432d1d');
    baseGrad.addColorStop(1, '#3b2618');
    c.fillStyle = baseGrad;
    c.fillRect(0, 0, w, h);

    // Subtle longitudinal architectural hardwood plank ribbons (smooth satin walnut)
    const plankCount = 12;
    const ph = h / plankCount;
    const tones = ['#4e3624', '#452f1e', '#543b27', '#3f2a1b', '#4b3322', '#473120'];
    for (let i = 0; i < plankCount; i++) {
      const py = i * ph;
      c.fillStyle = tones[i % tones.length];
      c.fillRect(0, py, w, ph);

      // Fine organic walnut grain fibers flowing smoothly along plank length
      for (let g = 0; g < 18; g++) {
        const gy = py + ((g + 0.5) / 18) * ph;
        c.strokeStyle = g % 3 === 0 ? 'rgba(24, 13, 6, 0.16)' : 'rgba(116, 82, 52, 0.12)';
        c.lineWidth = 1.0 + (g % 2) * 0.8;
        c.beginPath();
        c.moveTo(0, gy);
        const amp = 1.8 + (i % 3);
        c.bezierCurveTo(w * 0.33, gy + amp, w * 0.66, gy - amp, w, gy);
        c.stroke();
      }
      // Ultra-subtle satin bevel seam between planks
      c.fillStyle = 'rgba(22, 12, 6, 0.24)';
      c.fillRect(0, py, w, 1.2);
      c.fillStyle = 'rgba(148, 112, 78, 0.08)';
      c.fillRect(0, py + 1.2, w, 1.0);
    }
  }, { repeatX: 2.2, repeatY: 1.8, wrap: true });

  // 1B. Brushed Dark Champagne-Titanium Column Cladding (512x512 map + roughnessMap)
  const titaniumColorTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    // Rich anisotropic cylindrical reflection bands (dark bronze-titanium shadow + brushed champagne sheen)
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.00, '#5a5042');
    g.addColorStop(0.14, '#7d715e');
    g.addColorStop(0.24, '#a69880');
    g.addColorStop(0.34, '#6a5e4e');
    g.addColorStop(0.50, '#8d806a');
    g.addColorStop(0.62, '#b9ab92');
    g.addColorStop(0.74, '#635849');
    g.addColorStop(0.88, '#7f725f');
    g.addColorStop(1.00, '#5a5042');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle vertical brushed metallic grain & warm overhead reflection gradient
    const vGrad = c.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0, 'rgba(32, 26, 20, 0.22)');
    vGrad.addColorStop(0.32, 'rgba(255, 245, 224, 0.08)');
    vGrad.addColorStop(0.70, 'rgba(255, 244, 220, 0.04)');
    vGrad.addColorStop(1, 'rgba(28, 22, 16, 0.26)');
    c.fillStyle = vGrad;
    c.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 2) {
      const alpha = ((x * 29) % 13) * 0.006;
      c.fillStyle = x % 4 === 0 ? `rgba(255,248,232,${alpha})` : `rgba(24,20,16,${alpha})`;
      c.fillRect(x, 0, 1, h);
    }
    // Hairline architectural stainless cladding panel joints (6 curved vertical sheets)
    for (let p = 0; p < 6; p++) {
      const px = Math.round((p / 6) * w);
      c.fillStyle = 'rgba(24, 18, 12, 0.38)';
      c.fillRect(px, 0, 2, h);
      c.fillStyle = 'rgba(235, 220, 192, 0.18)';
      c.fillRect(px + 2, 0, 1, h);
    }
  }, { wrap: true });

  // 1C. Veined Grey-White Calacatta Marble Plinth (512x256)
  const veinedMarbleTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#e3e1dc');
    g.addColorStop(0.5, '#d7d5d0');
    g.addColorStop(1, '#e1dfda');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Organic layered soft grey & charcoal marble veins
    for (let i = 0; i < 18; i++) {
      const sx = ((i * 67) % w);
      const sy = ((i * 29) % h);
      c.strokeStyle = i % 3 === 0 ? 'rgba(96, 98, 102, 0.34)' : 'rgba(148, 146, 142, 0.26)';
      c.lineWidth = i % 4 === 0 ? 4.5 : 2.0;
      c.beginPath();
      c.moveTo(sx - 40, sy - 20);
      c.bezierCurveTo(sx + 50, sy + 28, sx + 110, sy - 18, sx + 190, sy + 52);
      c.stroke();
    }
    // Subtle dark top/bottom bevel shade
    c.fillStyle = 'rgba(30, 28, 26, 0.16)';
    c.fillRect(0, h - 10, w, 10);
  }, { repeatX: 2, repeatY: 1, wrap: true });

  // 1D. CHANEL Editorial Portrait Lightbox Texture (512x1024)
  const chanelPortraitTex = makeCanvasTex(THREE, 512, 1024, paintChanelPortrait);

  // 1E. CHANEL Clean Upper White Fascia Texture + Backlit Halo Glow Map (1024x256)
  const drawChanelWord = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ebe5da');
      bg.addColorStop(0.14, '#f6f3ed');
      bg.addColorStop(0.86, '#f4f0e8');
      bg.addColorStop(1, '#e5ded2');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      // Slim dark shadow line at bottom edge meeting black portal transom
      c.fillStyle = '#18181b';
      c.fillRect(0, h - 8, w, 8);
    }

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const fontStr = '700 88px "Montserrat", "Futura", "Helvetica Neue", Arial, sans-serif';
    c.font = fontStr;
    // BoxGeometry face 5 (-Z) maps u=0 -> local +X (screen left) and u=1 -> local -X (screen right),
    // so textX = w * 0.72, maxWidth = w * 0.44 spans u=[0.50..0.94] -> sx=[4.5%..25.8%], sy=[4%..20%] (100% unclipped!).
    const textX = w * 0.72;
    const textY = h * 0.56;

    // Bright backlit halo behind CHANEL letters
    c.save();
    c.shadowColor = '#ffffff';
    c.shadowBlur = glowOnly ? 26 : 18;
    c.fillStyle = glowOnly ? '#ffffff' : 'rgba(255,255,255,0.95)';
    c.fillText('C H A N E L', textX, textY, w * 0.44);
    c.fillText('C H A N E L', textX, textY, w * 0.44);
    c.restore();

    if (glowOnly) {
      // Mask out the solid obsidian letter core so only the crisp white backlit halo & rim glows!
      c.fillStyle = '#121215';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.strokeText('C H A N E L', textX, textY, w * 0.44);
    } else {
      // Crisp obsidian-black 3D Chanel channel letters with sharp white halo outline
      c.fillStyle = '#0c0d10';
      c.fillText('C H A N E L', textX, textY, w * 0.44);
      c.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      c.lineWidth = 2.0;
      c.strokeText('C H A N E L', textX, textY, w * 0.44);

      // Authentic Malaysian subtle licensing micro-text on lower right of white fascia
      c.fillStyle = '#52525b';
      c.textAlign = 'right';
      c.font = '600 13px "Inter", Arial, sans-serif';
      c.fillText('DIMILIKI OLEH : CHANEL (M) SDN BHD  •  G330', w - 20, h - 20);
    }
  };
  const chanelFasciaTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, false));
  const chanelFasciaGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawChanelWord(c, w, h, true));

  // 1F. M&S Short East-Facing Corner Fascia (512x256) + Glow Map
  const drawMSShort = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#dfd8cc');
      bg.addColorStop(0.16, '#efeae0');
      bg.addColorStop(0.88, '#ece6db');
      bg.addColorStop(1, '#ded7ca');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 94px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const mx = w * 0.44;
    const my = h * 0.56;
    if (!glowOnly) {
      // Subtle dark 3D channel return behind white illuminated M&S letters
      c.fillStyle = '#272a30';
      c.fillText('M&S', mx + 4, my + 4);
      c.strokeStyle = '#3f444e';
      c.lineWidth = 4;
      c.strokeText('M&S', mx, my);
    }
    c.save();
    c.shadowColor = '#e0f2fe';
    c.shadowBlur = glowOnly ? 24 : 14;
    c.fillStyle = '#ffffff';
    c.fillText('M&S', mx, my);
    c.restore();
  };
  const msShortTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, false));
  const msShortGlowTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => drawMSShort(c, w, h, true));

  // 1G. M&S Long North-Facing Gallery Fascia ('PASAR RAYA G-332-336' + glowing 'MARKS & SPENCER', 1024x256)
  const drawMSLong = (c, w, h, glowOnly) => {
    if (glowOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#dfd8cc');
      bg.addColorStop(0.16, '#f1ece2');
      bg.addColorStop(0.88, '#eee8dd');
      bg.addColorStop(1, '#dfd8cb');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      // Near left architectural dark-grey lot lettering: PASAR RAYA / G-332-336
      c.fillStyle = '#3f3f46';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '700 34px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillText('PASAR RAYA', 44, h * 0.42);
      c.font = '600 24px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillStyle = '#52525b';
      c.fillText('G-332-336', 44, h * 0.66);
    }

    // Far right glowing white backlit 'MARKS & SPENCER' channel letters
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 56px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    const sx = w * 0.72;
    const sy = h * 0.56;
    if (!glowOnly) {
      c.fillStyle = '#272a30';
      c.fillText('MARKS & SPENCER', sx + 3, sy + 3, w * 0.48);
      c.strokeStyle = '#3f444e';
      c.lineWidth = 3;
      c.strokeText('MARKS & SPENCER', sx, sy, w * 0.48);
    }
    c.save();
    c.shadowColor = '#e0f2fe';
    c.shadowBlur = glowOnly ? 22 : 12;
    c.fillStyle = '#ffffff';
    c.fillText('MARKS & SPENCER', sx, sy, w * 0.48);
    c.restore();
  };
  const msLongTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, false));
  const msLongGlowTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => drawMSLong(c, w, h, true));

  // 1H. M&S Editorial Backdrop + Transparent Glass Typography Decal ('Love that.')
  const msBackdropTex = makeCanvasTex(THREE, 1024, 512, paintMSBackdrop);
  const msGlassDecalTex = makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    c.fillStyle = 'rgba(255, 255, 255, 0.74)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 600 44px Georgia, "Times New Roman", serif';
    c.fillText('Love that.   Love that.   Love that.   Love that.', w * 0.5, h * 0.52, w - 36);
  }, { transparent: true });

  // 1I. Far-Center Crisp Black-Fascia 'ALDO' Storefront + Bright '20%' Flank Poster
  const aldoFasciaTex = makeCanvasTex(THREE, 512, 160, (c, w, h) => {
    c.fillStyle = '#0c0d10';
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
    bg.addColorStop(0, '#f8f6f2');
    bg.addColorStop(0.75, '#eae5dc');
    bg.addColorStop(1, '#d8d2c6');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Crisp dark architectural bays & glowing backlit shoe shelving
    for (let bay = 0; bay < 3; bay++) {
      const bx = 24 + bay * 162;
      c.fillStyle = '#ffffff';
      c.fillRect(bx, 48, 140, 320);
      c.strokeStyle = '#18181b';
      c.lineWidth = 5;
      c.strokeRect(bx, 48, 140, 320);
      for (let sh = 0; sh < 5; sh++) {
        const sy = 96 + sh * 54;
        c.fillStyle = '#27272a';
        c.fillRect(bx + 8, sy, 124, 5);
        for (let k = 0; k < 3; k++) {
          c.fillStyle = (sh + k) % 2 === 0 ? '#18181b' : '#78350f';
          c.fillRect(bx + 18 + k * 38, sy - 16, 26, 15);
        }
      }
    }
    // Lower white display console
    c.fillStyle = '#f5f2ec';
    c.fillRect(108, 376, 296, 112);
    c.strokeStyle = '#d4cdc0';
    c.lineWidth = 3;
    c.strokeRect(108, 376, 296, 112);
  });

  const promo20Tex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f8fafc');
    g.addColorStop(1, '#e8eef5');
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

  // 1J. Glowing Green Malaysian '← KELUAR' Exit Sign Texture (512x192)
  const keluarTex = makeCanvasTex(THREE, 512, 192, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#047857');
    g.addColorStop(0.5, '#059669');
    g.addColorStop(1, '#046c4e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Crisp luminous white inner border
    c.strokeStyle = '#ecfdf5';
    c.lineWidth = 8;
    c.strokeRect(10, 10, w - 20, h - 20);

    // Bold left arrow + 'KELUAR'
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '900 84px "Inter", "Helvetica Neue", Arial, sans-serif';
    c.fillText('←', 28, h * 0.52);
    c.font = '900 74px "Montserrat", "Helvetica Neue", Arial, sans-serif';
    c.fillText('KELUAR', 120, h * 0.54, 290);

    // Running-man exit door pictogram on right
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

  // 1K. Far-Right Warm Luxury Boutique Vista Texture (512x512)
  const rightBoutiqueTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#c8aa82');
    bg.addColorStop(0.55, '#a8875f');
    bg.addColorStop(1, '#584430');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Illuminated warm wood-fluted display arches
    for (let i = 0; i < 4; i++) {
      const ax = 28 + i * 118;
      const ag = c.createLinearGradient(ax, 60, ax, 390);
      ag.addColorStop(0, '#fff4dc');
      ag.addColorStop(0.6, '#e8cfa4');
      ag.addColorStop(1, '#b89464');
      c.fillStyle = ag;
      c.fillRect(ax, 74, 96, 300);
      c.fillStyle = 'rgba(92, 66, 40, 0.25)';
      for (let s = 0; s < 5; s++) {
        c.fillRect(ax + 12 + s * 18, 74, 3, 300);
      }
      c.strokeStyle = '#785a38';
      c.lineWidth = 5;
      c.strokeRect(ax, 74, 96, 300);
    }
    // Warm dressed boutique mannequin silhouette on left
    c.fillStyle = '#d99a7c';
    c.fillRect(68, 224, 58, 198);
    c.fillStyle = '#f3e7d8';
    c.beginPath();
    c.ellipse(97, 194, 16, 22, 0, 0, Math.PI * 2);
    c.fill();
  });

  // 1L. Soft Radial AO Contact Shadow Texture (256x256 transparent)
  const aoShadowTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0, 'rgba(12, 10, 8, 0.52)');
    g.addColorStop(0.55, 'rgba(12, 10, 8, 0.24)');
    g.addColorStop(1, 'rgba(12, 10, 8, 0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { transparent: true, srgb: false });

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Zero MeshPhysicalMaterial transmission!)
  // ==========================================================================
  const plasterCeilMat = new THREE.MeshStandardMaterial({
    color: '#ece6db',
    emissive: '#3b3328',
    emissiveIntensity: 0.22,
    roughness: 0.72,
    metalness: 0.02
  });
  const creamFasciaMat = new THREE.MeshStandardMaterial({
    color: '#eee8dd',
    emissive: '#28231c',
    emissiveIntensity: 0.14,
    roughness: 0.42,
    metalness: 0.04
  });
  const whiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#f5f2eb',
    emissive: '#24211c',
    emissiveIntensity: 0.14,
    roughness: 0.36,
    metalness: 0.04
  });
  const glossBlackMat = new THREE.MeshStandardMaterial({
    color: '#0e0f12',
    roughness: 0.14,
    metalness: 0.22,
    envMapIntensity: 1.25
  });
  const bevelGraphiteMat = new THREE.MeshStandardMaterial({
    color: '#22242a',
    roughness: 0.22,
    metalness: 0.65,
    envMapIntensity: 1.15
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#141518',
    roughness: 0.52,
    metalness: 0.28
  });
  const acDarkSlotMat = new THREE.MeshStandardMaterial({
    color: '#18181b',
    roughness: 0.85,
    metalness: 0.12
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#d8dee6',
    roughness: 0.16,
    metalness: 0.90,
    envMapIntensity: 1.35
  });
  const metallicDividerMat = new THREE.MeshStandardMaterial({
    color: '#c9beaa',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 1.25
  });
  const titaniumColMat = new THREE.MeshStandardMaterial({
    color: '#d8ceb8',
    map: titaniumColorTex,
    roughness: 0.24,
    metalness: 0.86,
    emissive: '#1e1912',
    emissiveIntensity: 0.14,
    envMapIntensity: 1.35
  });
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: '#f2cc59',
    roughness: 0.18,
    metalness: 0.90,
    emissive: '#4d370a',
    emissiveIntensity: 0.28,
    envMapIntensity: 1.40
  });
  const veinedMarbleMat = new THREE.MeshStandardMaterial({
    color: '#f0eee9',
    map: veinedMarbleTex,
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 0.95
  });
  const walnutRunnerMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: satinWalnutTex,
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 1.05
  });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#ffefc8',
    emissiveIntensity: 1.45,
    roughness: 0.20
  });
  const coolLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f8fafc',
    emissiveIntensity: 1.35,
    roughness: 0.18
  });
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: '#a80f22',
    emissive: '#38040b',
    emissiveIntensity: 0.25,
    roughness: 0.18,
    metalness: 0.14
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e6f0f7',
    roughness: 0.06,
    metalness: 0.24,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  });
  const glassDecalMat = new THREE.MeshStandardMaterial({
    map: msGlassDecalTex,
    transparent: true,
    opacity: 0.85,
    roughness: 0.25,
    depthWrite: false
  });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    depthWrite: false
  });

  // ==========================================================================
  // 2. WIDE SWEEPING CURVED SATIN DARK-WALNUT FLOOR RUNNER + METALLIC DIVIDER
  //    Sits cleanly at gfY + 0.028 (above planar Floor Reflector at gfY + 0.022!)
  // ==========================================================================
  {
    // Curved inner edge sweeps broadly from bottom-left-center (sx=33%) up-right past hero column (sx=60%..70%)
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

    // Build wide curved dark-walnut ShapeGeometry in world XZ (shape y = -z when rotated -PI/2 around X)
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
    // Normalize UVs in world meters so smooth walnut planks flow organically without stretch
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

    // Crisp metallic divider strip (0.065m wide) tracing the exact marble-to-walnut seam!
    const divShape = new THREE.Shape();
    const stripW = 0.068;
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

    const divMesh = new THREE.Mesh(new THREE.ShapeGeometry(divShape, 1), metallicDividerMat);
    divMesh.rotation.set(-Math.PI / 2, 0, 0);
    divMesh.position.set(0, gfY + 0.0295, 0);
    addStatic(divMesh);
  }

  // ==========================================================================
  // 3. FOREGROUND-LEFT RECESSED GLOSS-BLACK 'CHANEL' BOUTIQUE PORTAL
  //    Open lit interior (sloped makeup tester counter, 3D lipsticks/compacts,
  //    backlit glass perfume display shelves, dark lacquered floor), crisp
  //    glowing white-backlit 'CHANEL' on clean upper white fascia trim, and
  //    tall beveled backlit editorial portrait lightbox w/ crimson N°1 bottle!
  // ==========================================================================
  {
    const chRight = screenToWorld(4.92, 27.4, gfY);
    const chYaw = -0.60; // Angled cleanly along left foreground (matches photo perspective!)
    const chGrp = new THREE.Group();
    chGrp.position.set(chRight.x, gfY, chRight.z);
    chGrp.rotation.set(0, chYaw, 0);
    group.add(chGrp);

    // Local coordinates inside chGrp:
    //   x = 0 is right corner of portrait lightbox; +x runs LEFT along storefront toward camera-left!
    //   z = 0 is front plane; -z faces camera/gallery; +z goes DEEP inside the Chanel boutique!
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
      emissiveIntensity: 1.35,
      roughness: 0.34,
      metalness: 0.04
    });
    const whiteFasciaBox = new THREE.Mesh(
      new THREE.BoxGeometry(totalW + 0.14, fasciaTop - fasciaBot, 0.36),
      [whiteTrimMat, whiteTrimMat, whiteTrimMat, glossBlackMat, whiteTrimMat, chFasciaMat]
    );
    whiteFasciaBox.position.set(totalW * 0.5, (fasciaBot + fasciaTop) * 0.5, 0.10);
    addStatic(whiteFasciaBox, chGrp);

    // Clean warm-white stepped ceiling bulkhead seamlessly connecting Chanel fascia up to ceilY (4.44)
    const chCrown = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.28, 0.38, 0.54), creamFasciaMat);
    chCrown.position.set(totalW * 0.5, fasciaTop + 0.19, 0.16);
    addStatic(chCrown, chGrp);

    // Sleek gloss-black structural portal header transom below white fascia
    const chTransom = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.08, 0.16, 0.44), glossBlackMat);
    chTransom.position.set(totalW * 0.5, portalH - 0.08, 0.14);
    addStatic(chTransom, chGrp);

    // 3B. Right Bay (x = 0..1.44): Tall Full-Height Beveled Backlit Editorial Portrait Lightbox!
    const lbCx = lightboxW * 0.5;
    const lbH = 3.00;
    const lbCy = 0.16 + lbH * 0.5;

    // Gloss-black structural enclosure + solid right return wall (turning smoothly toward M&S!)
    const lbBack = new THREE.Mesh(new THREE.BoxGeometry(lightboxW + 0.04, portalH, 0.42), glossBlackMat);
    lbBack.position.set(lbCx, portalH * 0.5, 0.24);
    addStatic(lbBack, chGrp);

    const chRightReturn = new THREE.Mesh(new THREE.BoxGeometry(0.18, fasciaTop, interiorDepth), glossBlackMat);
    chRightReturn.position.set(-0.06, fasciaTop * 0.5, interiorDepth * 0.5);
    addStatic(chRightReturn, chGrp);

    // Precision-milled beveled gloss-black & dark-graphite perimeter frame around the portrait lightbox
    const frameThick = 0.095;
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

    // Inner angled graphite metallic bevel strips catching crisp gallery specular highlights
    const bevelW = 0.026;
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

    // Radiant backlit high-detail Chanel portrait face (512x1024)
    const chanelPortraitMat = new THREE.MeshStandardMaterial({
      map: chanelPortraitTex,
      emissive: '#ffffff',
      emissiveMap: chanelPortraitTex,
      emissiveIntensity: 0.94,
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

    // 3C. Left Bay (x = 1.44..3.59): OPEN RECESSED LIT CHANEL BEAUTY INTERIOR!
    const openCx = lightboxW + openPortalW * 0.5;
    // Gloss-black lacquered boutique floor (gfY + 0.029 — zero Z-fighting with reflector!)
    const chFloor = new THREE.Mesh(new THREE.PlaneGeometry(openPortalW + 0.6, interiorDepth + 0.35), glossBlackMat);
    chFloor.rotation.set(-Math.PI / 2, 0, 0);
    chFloor.position.set(openCx, 0.029, interiorDepth * 0.5 - 0.10);
    addStatic(chFloor, chGrp);

    // Recessed boutique interior ceiling + 6 warm glowing downlight pin-spots
    const chIntCeil = new THREE.Mesh(new THREE.BoxGeometry(openPortalW + 0.6, 0.10, interiorDepth), glossBlackMat);
    chIntCeil.position.set(openCx, portalH - 0.05, interiorDepth * 0.5);
    addStatic(chIntCeil, chGrp);

    const chSpotGeo = new THREE.CircleGeometry(0.055, 10);
    for (const sx of [lightboxW + 0.48, lightboxW + 1.12, lightboxW + 1.76]) {
      for (const sz of [0.55, 1.48]) {
        const sp = new THREE.Mesh(chSpotGeo, warmLedMat);
        sp.rotation.set(Math.PI / 2, 0, 0);
        sp.position.set(sx, portalH - 0.105, sz);
        addStatic(sp, chGrp);
      }
    }

    // Recessed boutique interior dividing walls (right interior wall behind lightbox, left enclosure wall, lit rear wall)
    const chIntRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, portalH, interiorDepth), glossBlackMat);
    chIntRightWall.position.set(lightboxW + 0.04, portalH * 0.5, interiorDepth * 0.5);
    const chIntLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, portalH, interiorDepth), glossBlackMat);
    chIntLeftWall.position.set(totalW + 0.24, portalH * 0.5, interiorDepth * 0.5);
    const chRearWall = new THREE.Mesh(new THREE.BoxGeometry(openPortalW + 0.6, portalH, 0.16), glossBlackMat);
    chRearWall.position.set(openCx, portalH * 0.5, interiorDepth);
    addStatic(chIntRightWall, chGrp);
    addStatic(chIntLeftWall, chGrp);
    addStatic(chRearWall, chGrp);

    // Illuminated White-and-Crimson Rear Display Niche + Backlit Glass Perfume Display Shelves!
    // Right rear niche: crisp white backlit vertical fragrance showcase
    const nicheBack = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 2.55), coolLedMat);
    nicheBack.rotation.set(0, Math.PI, 0);
    nicheBack.position.set(lightboxW + 0.58, 1.82, interiorDepth - 0.09);
    addStatic(nicheBack, chGrp);

    // Left rear niche: dark framed screen above rich crimson-red Chanel accent band (photo-matched!)
    const screenFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.96, 0.08), matteBlackMat);
    screenFrame.position.set(lightboxW + 1.62, 2.38, interiorDepth - 0.12);
    const crimsonPanel = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.42, 0.06), crimsonLacquerMat);
    crimsonPanel.position.set(lightboxW + 1.62, 1.56, interiorDepth - 0.11);
    const whiteBackStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.14), coolLedMat);
    whiteBackStrip.rotation.set(0, Math.PI, 0);
    whiteBackStrip.position.set(lightboxW + 1.62, 1.82, interiorDepth - 0.09);
    addStatic(screenFrame, chGrp);
    addStatic(crimsonPanel, chGrp);
    addStatic(whiteBackStrip, chGrp);

    // 4 Glass Perfume Display Shelves + Miniature 3D Perfume Flacons (amber N°5, crimson N°1, blush Chance!)
    const shelfGeo = new THREE.BoxGeometry(0.84, 0.025, 0.28);
    const bottleRectGeo = new THREE.BoxGeometry(0.065, 0.12, 0.048);
    const bottleCylGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.11, 10);
    const capMiniGeo = new THREE.BoxGeometry(0.040, 0.042, 0.040);
    const amberPerfMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', emissive: '#5c3c08', emissiveIntensity: 0.25, roughness: 0.12, metalness: 0.15 });
    const blushPerfMat = new THREE.MeshStandardMaterial({ color: '#f3b7c2', emissive: '#592330', emissiveIntensity: 0.20, roughness: 0.14, metalness: 0.12 });

    for (let sh = 0; sh < 4; sh++) {
      const sy = 1.18 + sh * 0.46;
      const shelf = new THREE.Mesh(shelfGeo, clearGlassMat);
      shelf.position.set(lightboxW + 0.58, sy, interiorDepth - 0.22);
      addStatic(shelf, chGrp);

      for (let b = 0; b < 5; b++) {
        const bx = lightboxW + 0.26 + b * 0.16;
        const bMat = b % 3 === 0 ? crimsonLacquerMat : b % 3 === 1 ? amberPerfMat : blushPerfMat;
        const flacon = new THREE.Mesh(b % 2 === 0 ? bottleRectGeo : bottleCylGeo, bMat);
        flacon.position.set(bx, sy + 0.075, interiorDepth - 0.22);
        const cap = new THREE.Mesh(capMiniGeo, glossBlackMat);
        cap.position.set(bx, sy + 0.145, interiorDepth - 0.22);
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

    // Angled makeup tester deck (tilted toward the corridor so every lipstick & palette reads cleanly!)
    const deckGrp = new THREE.Group();
    deckGrp.position.set(counterCx, 0.90, 0.86);
    deckGrp.rotation.set(0.36, 0, 0);
    chGrp.add(deckGrp);

    const deckPlate = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.06, 0.05, 0.68), glossBlackMat);
    const deckRimLed = new THREE.Mesh(new THREE.BoxGeometry(counterW - 0.10, 0.022, 0.026), warmLedMat);
    deckRimLed.position.set(0, 0.032, -0.32);
    addStatic(deckPlate, deckGrp);
    addStatic(deckRimLed, deckGrp);

    // 3D Miniature Lipstick Tubes (20 tubes in 2 neat Chanel rows) + Open Eyeshadow Compacts + Vanity Mirror!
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

    // 6 Open 3D Chanel Eyeshadow / Blush Lacquer Compacts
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

    // Small sleek backlit vanity mirror + makeup promo card on right side of tester bar
    const mirrorStand = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.03), glossBlackMat);
    mirrorStand.position.set(0.56, 0.19, 0.04);
    mirrorStand.rotation.set(-0.22, -0.18, 0);
    const mirrorFace = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.28), chromeMat);
    mirrorFace.rotation.set(-0.22, Math.PI - 0.18, 0);
    mirrorFace.position.set(0.552, 0.19, 0.02);
    addStatic(mirrorStand, deckGrp);
    addStatic(mirrorFace, deckGrp);

    // Grounded soft dark AO contact shadow under Chanel portal threshold
    const chAo = new THREE.Mesh(new THREE.PlaneGeometry(totalW + 0.4, 0.85), aoShadowMat);
    chAo.rotation.set(-Math.PI / 2, 0, 0);
    chAo.position.set(totalW * 0.5, 0.031, -0.18);
    chAo.renderOrder = 4;
    chAo.userData.noMerge = true;
    chGrp.add(chAo);
  }

  // ==========================================================================
  // 4. MIDGROUND LEFT-CENTER: PROMINENT BRIGHT CREAM-WHITE CORNER
  //    'M&S / PASAR RAYA G-332-336 / MARKS & SPENCER' FLAGSHIP
  //    Full-height frameless glass showcase vitrine housing 5 lit dressed
  //    mannequins & warm editorial lifestyle backdrop!
  // ==========================================================================
  {
    // Crisp 90° L-shaped architectural corner protruding into the gallery behind Chanel.
    // Right-handed local frame rotated by rotY = +68.5° (1.1955 rad):
    //   local +X = (+0.366, 0, -0.930) -> OUTWARD normal of LONG gallery wall (facing concourse/north!)
    //   local -X = (-0.366, 0, +0.930) -> goes LEFT (+Z) along SHORT east-facing return wall (behind Chanel!)
    //   local +Z = (+0.930, 0, +0.366) -> OUTWARD normal of SHORT east-facing wall (facing camera!)
    //   local -Z = (-0.930, 0, -0.366) -> runs along LONG receding gallery wall (sx=39.2% -> 54.6%!)
    const msCorner = screenToWorld(8.18, 39.2, gfY);
    const msRotY = (68.5 * Math.PI) / 180;
    const msGrp = new THREE.Group();
    msGrp.position.set(msCorner.x, gfY, msCorner.z);
    msGrp.rotation.set(0, msRotY, 0);
    group.add(msGrp);

    const shortW = 3.10;  // runs from x = 0 to x = -shortW (camera-left behind Chanel!)
    const longW = 8.95;   // runs from z = 0 to z = -longW (receding down gallery to sx=54.6%!)
    const vitLongW = 5.45; // frameless glass showcase runs z = 0..-5.45
    const vitShortW = 1.95; // frameless glass showcase wraps x = 0..-1.95
    const fasBot = 3.08;
    const fasTop = 4.22;
    const fasH = fasTop - fasBot;

    // 4A. Cream-White Upper Corner Fascia (Short East Face 'M&S' + Long Gallery Face 'PASAR RAYA / MARKS & SPENCER')
    const msShortMat = new THREE.MeshStandardMaterial({
      map: msShortTex,
      emissive: '#ffffff',
      emissiveMap: msShortGlowTex,
      emissiveIntensity: 1.42,
      roughness: 0.38,
      metalness: 0.04
    });
    const msLongMat = new THREE.MeshStandardMaterial({
      map: msLongTex,
      emissive: '#ffffff',
      emissiveMap: msLongGlowTex,
      emissiveIntensity: 1.45,
      roughness: 0.38,
      metalness: 0.04
    });

    // Short east-facing cream bulkhead fascia (x = -shortW..0, z = -0.42..0; face 4 (+Z) faces camera & reads L->R!)
    const msShortFascia = new THREE.Mesh(
      new THREE.BoxGeometry(shortW, fasH, 0.42),
      [creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, msShortMat, creamFasciaMat]
    );
    msShortFascia.position.set(-shortW * 0.5, fasBot + fasH * 0.5, -0.21);
    addStatic(msShortFascia, msGrp);

    // Long north-facing cream bulkhead fascia (x = -0.42..0, z = -longW..0; face 0 (+X) faces concourse & reads L->R!)
    const msLongFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, fasH, longW),
      [msLongMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat, creamFasciaMat]
    );
    msLongFascia.position.set(-0.21, fasBot + fasH * 0.5, -longW * 0.5);
    addStatic(msLongFascia, msGrp);

    // Warm architectural LED cove wash glowing along top edge of M&S cream bulkhead!
    const msTopCove = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, longW + 0.1), warmLedMat);
    msTopCove.position.set(-0.04, fasTop + 0.03, -longW * 0.5);
    const msShortCove = new THREE.Mesh(new THREE.BoxGeometry(shortW, 0.055, 0.08), warmLedMat);
    msShortCove.position.set(-shortW * 0.5, fasTop + 0.03, -0.04);
    addStatic(msTopCove, msGrp);
    addStatic(msShortCove, msGrp);

    // Left cream-white pier beside Chanel (x = -shortW..-vitShortW)
    const msLeftPier = new THREE.Mesh(new THREE.BoxGeometry(shortW - vitShortW, fasBot, 0.46), creamFasciaMat);
    msLeftPier.position.set(-(vitShortW + (shortW - vitShortW) * 0.5), fasBot * 0.5, -0.23);
    addStatic(msLeftPier, msGrp);

    // 4B. Full-Height Frameless Glass Showcase Vitrine (wrapping cleanly around the 90° corner!)
    const vitDepth = 2.15; // interior spans x = 0..-vitDepth, z = 0..-vitLongW
    const vitDeck = new THREE.Mesh(new THREE.BoxGeometry(vitDepth, 0.09, vitLongW), whiteTrimMat);
    vitDeck.position.set(-vitDepth * 0.5, 0.045, -vitLongW * 0.5);
    const vitCeil = new THREE.Mesh(new THREE.BoxGeometry(vitDepth, 0.08, vitLongW), whiteTrimMat);
    vitCeil.position.set(-vitDepth * 0.5, fasBot - 0.04, -vitLongW * 0.5);
    addStatic(vitDeck, msGrp);
    addStatic(vitCeil, msGrp);

    // Slim jet-black floor & ceiling glazing channel rails
    const botRailLong = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.085, vitLongW + 0.04), matteBlackMat);
    botRailLong.position.set(-0.03, 0.045, -vitLongW * 0.5);
    const botRailShort = new THREE.Mesh(new THREE.BoxGeometry(vitShortW + 0.04, 0.085, 0.07), matteBlackMat);
    botRailShort.position.set(-vitShortW * 0.5, 0.045, -0.03);
    const topRailLong = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, vitLongW + 0.04), matteBlackMat);
    topRailLong.position.set(-0.03, fasBot - 0.03, -vitLongW * 0.5);
    const topRailShort = new THREE.Mesh(new THREE.BoxGeometry(vitShortW + 0.04, 0.06, 0.07), matteBlackMat);
    topRailShort.position.set(-vitShortW * 0.5, fasBot - 0.03, -0.03);
    // Razor-thin vertical corner butt-joint seam (frameless glass edge!)
    const cornerSeam = new THREE.Mesh(new THREE.BoxGeometry(0.022, fasBot - 0.12, 0.022), matteBlackMat);
    cornerSeam.position.set(-0.02, fasBot * 0.5, -0.02);
    const rightGlassPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, fasBot, 0.055), matteBlackMat);
    rightGlassPost.position.set(-0.03, fasBot * 0.5, -vitLongW);
    addStatic(botRailLong, msGrp);
    addStatic(botRailShort, msGrp);
    addStatic(topRailLong, msGrp);
    addStatic(topRailShort, msGrp);
    addStatic(cornerSeam, msGrp);
    addStatic(rightGlassPost, msGrp);

    // Interior warm ceiling track spotlights illuminating the 5 mannequins cleanly
    const trackSpotGeo = new THREE.CircleGeometry(0.065, 8);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(trackSpotGeo, warmLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(-0.72, fasBot - 0.085, -(0.55 + i * 0.88));
      addStatic(sp, msGrp);
    }

    // Warm Sunlit Editorial Lifestyle Backdrop Wall + Glowing Emerald-Teal M&S Feature Panel (facing +X!)
    const msBackdropMat = new THREE.MeshStandardMaterial({
      map: msBackdropTex,
      emissive: '#fff5e4',
      emissiveMap: msBackdropTex,
      emissiveIntensity: 0.44,
      roughness: 0.36
    });
    const vitBackLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.08, fasBot - 0.14), msBackdropMat);
    vitBackLong.rotation.set(0, Math.PI / 2, 0);
    vitBackLong.position.set(-(vitDepth - 0.04), 0.08 + (fasBot - 0.14) * 0.5, -vitLongW * 0.5);
    addStatic(vitBackLong, msGrp);

    // Warm solid structural enclosure backing behind vitrine so zero light leaks through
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
    const mOliveMat = new THREE.MeshStandardMaterial({ color: '#5b563c', roughness: 0.62 });
    const mEspressoMat = new THREE.MeshStandardMaterial({ color: '#3b271c', roughness: 0.56 });
    const mCamelMat = new THREE.MeshStandardMaterial({ color: '#b5946e', roughness: 0.58 });
    const mCreamLinenMat = new THREE.MeshStandardMaterial({ color: '#efe9dd', roughness: 0.48 });
    const mSandMat = new THREE.MeshStandardMaterial({ color: '#d8cab4', roughness: 0.54 });
    const mIvoryBagMat = new THREE.MeshStandardMaterial({ color: '#f6f3ec', roughness: 0.32 });

    const mannequinSpecs = [
      // 1. Front-left corner mannequin (olive blazer + wide cream trousers, framed in front east glass bay!)
      { x: -1.26, z: -0.68, rotY: 0.45, style: 'trousers', topMat: mOliveMat, bottomMat: mCreamLinenMat },
      // 2. Second mannequin (espresso-brown midi dress + structured cream tote bag!)
      { x: -0.96, z: -1.58, rotY: 1.15, style: 'dress', dressMat: mEspressoMat, bagMat: mIvoryBagMat },
      // 3. Third center mannequin (warm camel vest + flowing cream pleated midi skirt)
      { x: -0.88, z: -2.56, rotY: 1.38, style: 'dress', topMat: mCamelMat, bottomMat: mCreamLinenMat },
      // 4. Fourth mannequin (crisp warm-white linen blazer + sand-beige dress)
      { x: -0.96, z: -3.56, rotY: 1.48, style: 'dress', topMat: mCreamLinenMat, bottomMat: mSandMat },
      // 5. Fifth rightmost mannequin (ivory silk blouse + taupe skirt + dark espresso shoulder bag)
      { x: -0.86, z: -4.58, rotY: 1.62, style: 'dress', topMat: mCreamLinenMat, bottomMat: mCamelMat, bagMat: mEspressoMat }
    ];

    for (const ms of mannequinSpecs) {
      const m = createDressedMannequin(THREE, mGeos, null, {
        ...ms,
        headMat: mHeadMat,
        skinMat: mSkinMat,
        standMat: matteBlackMat
      });
      m.position.set(ms.x, 0.09, ms.z);
      msGrp.add(m);
    }

    // Frameless Clear Tempered Glass Showcase Panes + Subtle White 'Love that.' Window Decal (facing +X & +Z!)
    const glassLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.06, fasBot - 0.14), clearGlassMat);
    glassLong.rotation.set(0, Math.PI / 2, 0);
    glassLong.position.set(-0.025, 0.08 + (fasBot - 0.14) * 0.5, -vitLongW * 0.5);
    const glassShort = new THREE.Mesh(new THREE.PlaneGeometry(vitShortW - 0.06, fasBot - 0.14), clearGlassMat);
    glassShort.position.set(-vitShortW * 0.5, 0.08 + (fasBot - 0.14) * 0.5, -0.025);
    const decalLong = new THREE.Mesh(new THREE.PlaneGeometry(vitLongW - 0.35, 0.42), glassDecalMat);
    decalLong.rotation.set(0, Math.PI / 2, 0);
    decalLong.position.set(-0.014, 1.15, -vitLongW * 0.5);
    addStatic(glassLong, msGrp);
    addStatic(glassShort, msGrp);
    addStatic(decalLong, msGrp);

    // 4D. Open Warm-Lit M&S Boutique Entrance Bay (z = -5.45..-8.95) + Far Pier w/ Small 'M&S' Plaque + A-Frame Easel!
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

    // Small glowing M&S vertical entrance plaque on far cream pier (facing +X!)
    const smallMSPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.28), msShortMat);
    smallMSPlaque.rotation.set(0, Math.PI / 2, 0);
    smallMSPlaque.position.set(0.015, 1.88, -(longW - 0.44));
    addStatic(smallMSPlaque, msGrp);

    // Sleek dark-framed small retail A-frame easel sign beside the vitrine corner (exact photo touch!)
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

    // Grounded AO contact shadow strip hugging the M&S glass showcase plinth
    const msAo = new THREE.Mesh(new THREE.PlaneGeometry(0.65, vitLongW + 0.5), aoShadowMat);
    msAo.rotation.set(-Math.PI / 2, 0, 0);
    msAo.position.set(0.12, 0.031, -vitLongW * 0.5);
    msAo.renderOrder = 4;
    msAo.userData.noMerge = true;
    msGrp.add(msAo);
  }

  // ==========================================================================
  // 5. FAR-CENTER OPEN GALLERY SIGHTLINE TO CRISP BLACK-FASCIA 'ALDO' STOREFRONT
  //    + Bright '20%' White Left Flank + Warm Right Luxury Boutique Vista!
  //    Cleanly frames the far gallery end at d = 17.8m (screening distant clutter)
  // ==========================================================================
  {
    const galleryDepth = 17.9;
    const aldoCenter = screenToWorld(galleryDepth, 62.0, gfY);
    const aldoGrp = new THREE.Group();
    aldoGrp.position.set(aldoCenter.x, gfY, aldoCenter.z);
    // Face directly back toward POV-27 camera (+X / slightly -Z): local +Z points along -fwd!
    aldoGrp.rotation.set(0, YAW, 0);
    group.add(aldoGrp);

    // Local +X = camera right, -X = camera left, +Z = toward camera, -Z = deeper into far storefronts!
    const aldoW = 4.35;
    const aldoFasBot = 2.98;
    const aldoFasTop = 3.68;

    // 5A. Crisp Matte-Black 'ALDO' Fascia Box w/ Bright Glowing White Channel Letters
    const aldoFasciaMat = new THREE.MeshStandardMaterial({
      map: aldoFasciaTex,
      emissive: '#ffffff',
      emissiveMap: aldoFasciaTex,
      emissiveIntensity: 1.50,
      roughness: 0.28
    });
    const aldoFascia = new THREE.Mesh(
      new THREE.BoxGeometry(aldoW, aldoFasTop - aldoFasBot, 0.34),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, aldoFasciaMat, matteBlackMat]
    );
    aldoFascia.position.set(0, (aldoFasBot + aldoFasTop) * 0.5, 0);
    addStatic(aldoFascia, aldoGrp);

    // Clean warm-white upper bulkhead header smoothly joining the LUXE G plaster ceiling (y = 3.68..4.48)
    const farHeader = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.86, 0.42), plasterCeilMat);
    farHeader.position.set(1.6, 4.08, -0.04);
    addStatic(farHeader, aldoGrp);

    // Open bright-lit ALDO footwear boutique interior behind slim black portal jambs
    for (const px of [-aldoW * 0.5 + 0.14, aldoW * 0.5 - 0.14]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.28, aldoFasBot, 0.38), matteBlackMat);
      jamb.position.set(px, aldoFasBot * 0.5, 0);
      addStatic(jamb, aldoGrp);
    }
    const aldoBackMat = new THREE.MeshStandardMaterial({
      map: aldoBackwallTex,
      emissive: '#fff8ec',
      emissiveMap: aldoBackwallTex,
      emissiveIntensity: 0.52,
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

    // 2 White Shoe Display Pedestal Tables inside ALDO
    for (const tx of [-0.75, 0.78]) {
      const tbl = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.78, 0.62), whiteTrimMat);
      tbl.position.set(tx, 0.39, -1.12);
      addStatic(tbl, aldoGrp);
    }

    // 5B. Bright Sunlit Cream-White '20%' Portal Flank Immediately Left of ALDO (photo-matched!)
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

    // 5C. Far-Right Warm Gold-and-Oak Luxury Boutique Vista (right of hero column, sx=80%..104%)
    const rightBoutiqueMat = new THREE.MeshStandardMaterial({
      map: rightBoutiqueTex,
      emissive: '#ffe9bf',
      emissiveMap: rightBoutiqueTex,
      emissiveIntensity: 0.44,
      roughness: 0.34
    });
    const rPier = new THREE.Mesh(new THREE.BoxGeometry(1.05, aldoFasTop, 0.55), creamFasciaMat);
    rPier.position.set(aldoW * 0.5 + 3.45, aldoFasTop * 0.5, 0.22);
    const rVista = new THREE.Mesh(new THREE.PlaneGeometry(12.5, aldoFasTop), rightBoutiqueMat);
    rVista.position.set(aldoW * 0.5 + 10.2, aldoFasTop * 0.5, -0.35);
    // Warm brushed-chrome cylindrical gallery bin beside the far-right pier (photo-matched!)
    const farBin = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.72, 12), chromeMat);
    farBin.position.set(aldoW * 0.5 + 3.65, 0.36, 0.65);
    addStatic(rPier, aldoGrp);
    addStatic(rVista, aldoGrp);
    addStatic(farBin, aldoGrp);
  }

  // ==========================================================================
  // 6. MID-RIGHT HERO BRUSHED DARK CHAMPAGNE-TITANIUM COLUMN
  //    Flush ceiling integration (ZERO bulbous cap!), 3 thin recessed bright-gold
  //    metallic horizontal bands, veined grey-white marble plinth, + second
  //    receding champagne column peeking behind its right silhouette!
  // ==========================================================================
  {
    const addChampagneColumn = (cx, cz, r) => {
      const colGrp = new THREE.Group();
      colGrp.position.set(cx, gfY, cz);
      group.add(colGrp);

      const plinthH = 0.35;
      const shaftBot = plinthH;
      const shaftTop = ceilY - gfY + 0.02; // Rises 100% FLUSH into warm-white plaster ceiling!
      const shaftH = shaftTop - shaftBot;

      // Brushed dark champagne-titanium cylindrical shaft
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, shaftH, 28), titaniumColMat);
      shaft.position.set(0, shaftBot + shaftH * 0.5, 0);
      addStatic(shaft, colGrp);

      // Razor-slim dark ceiling shadow reveal seam (architectural flush cladding joint — NO bulbous cap!)
      const ceilGroove = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.008, r + 0.008, 0.022, 24), matteBlackMat);
      ceilGroove.position.set(0, ceilY - gfY - 0.011, 0);
      addStatic(ceilGroove, colGrp);

      // Veined grey-white Calacatta marble plinth (beveled top shoulder!)
      const plinthBody = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.024, r + 0.036, plinthH - 0.03, 28), veinedMarbleMat);
      plinthBody.position.set(0, 0.03 + (plinthH - 0.03) * 0.5, 0);
      const plinthChamfer = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.024, 0.032, 28), veinedMarbleMat);
      plinthChamfer.position.set(0, plinthH + 0.012, 0);
      addStatic(plinthBody, colGrp);
      addStatic(plinthChamfer, colGrp);

      // 3 Crisp Recessed Bright-Gold Horizontal Metallic Bands (with micro shadow reveals top & bottom!)
      const bandYs = [1.08, 2.24, 3.40];
      const bandH = 0.082;
      const grooveH = 0.012;
      for (const by of bandYs) {
        const gBand = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.006, r + 0.006, bandH, 28), goldBandMat);
        gBand.position.set(0, by, 0);
        const topRecess = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.009, r + 0.009, grooveH, 24), matteBlackMat);
        topRecess.position.set(0, by + bandH * 0.5 + grooveH * 0.4, 0);
        const botRecess = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.009, r + 0.009, grooveH, 24), matteBlackMat);
        botRecess.position.set(0, by - bandH * 0.5 - grooveH * 0.4, 0);
        addStatic(gBand, colGrp);
        addStatic(topRecess, colGrp);
        addStatic(botRecess, colGrp);
      }

      // Grounded soft dark AO contact shadow ring on the satin dark-walnut runner
      const colAo = new THREE.Mesh(new THREE.PlaneGeometry(r * 3.1, r * 3.1), aoShadowMat);
      colAo.rotation.set(-Math.PI / 2, 0, 0);
      colAo.position.set(0, 0.031, 0);
      colAo.renderOrder = 4;
      colAo.userData.noMerge = true;
      colGrp.add(colAo);
    };

    // Hero foreground champagne-titanium column: d=5.15m, sx=73.2% (spans sx=66.3%..80.2%, cleanly occluding existing col (85,-6.8)!)
    const heroColPos = screenToWorld(5.15, 73.2, gfY);
    addChampagneColumn(heroColPos.x, heroColPos.z, 0.78);

    // Second receding champagne-titanium column peeking behind hero column's right edge (d=10.6m, sx=81.8%)
    const bgColPos = screenToWorld(10.6, 81.8, gfY);
    addChampagneColumn(bgColPos.x, bgColPos.z, 0.54);
  }

  // ==========================================================================
  // 7. SMOOTH WARM-WHITE LUXE G CEILING, STEPPED COVE, RECESSED PIN-SPOTS,
  //    LINEAR BLACK AC SLOT DIFFUSERS & 2 GLOWING GREEN '← KELUAR' EXIT SIGNS!
  //    (Strictly z <= 6.1 so 100% clear of POV-26!)
  // ==========================================================================
  {
    // Continuous smooth warm-white LUXE G gallery ceiling slab (x=78.5..98.8, z=-16.5..+6.1)
    const ceilPlane = new THREE.Mesh(new THREE.PlaneGeometry(21.5, 22.8), plasterCeilMat);
    ceilPlane.rotation.set(Math.PI / 2, 0, 0);
    ceilPlane.position.set(88.6, ceilY, -5.2);
    addStatic(ceilPlane);

    // Longitudinal recessed dark architectural shadow-slot ceiling reveal above Chanel -> M&S -> KELUAR (photo-matched!)
    const slotStart = screenToWorld(4.9, 27.2, ceilY - 0.014);
    const slotEnd = screenToWorld(15.5, 53.5, ceilY - 0.014);
    const slotDx = slotEnd.x - slotStart.x;
    const slotDz = slotEnd.z - slotStart.z;
    const slotLen = Math.hypot(slotDx, slotDz);
    const slotYaw = -Math.atan2(slotDz, slotDx);
    const ceilSlot = new THREE.Mesh(new THREE.BoxGeometry(slotLen, 0.028, 0.095), matteBlackMat);
    ceilSlot.position.set((slotStart.x + slotEnd.x) * 0.5, ceilY - 0.014, (slotStart.z + slotEnd.z) * 0.5);
    ceilSlot.rotation.set(0, slotYaw, 0);
    addStatic(ceilSlot);

    // Sweeping curved warm-white Oval perimeter ceiling bulkhead entering top-right (sx=88%..100%, sy=0%..24%)
    const ovBulkPts = [
      screenToWorld(3.8, 92.0, ceilY),
      screenToWorld(5.4, 88.5, ceilY),
      screenToWorld(7.6, 87.5, ceilY),
      screenToWorld(10.5, 89.5, ceilY),
      screenToWorld(14.5, 93.0, ceilY)
    ];
    const bulkShape = new THREE.Shape();
    for (let i = 0; i < ovBulkPts.length; i++) {
      const p = ovBulkPts[i];
      if (i === 0) bulkShape.moveTo(p.x, -p.z);
      else bulkShape.lineTo(p.x, -p.z);
    }
    for (let i = ovBulkPts.length - 1; i >= 0; i--) {
      const p = ovBulkPts[i];
      bulkShape.lineTo(p.x + RIGHT_X * 4.2, -(p.z + RIGHT_Z * 4.2));
    }
    bulkShape.closePath();
    const bulkGeo = new THREE.ExtrudeGeometry(bulkShape, { depth: 0.42, bevelEnabled: false });
    const bulkMesh = new THREE.Mesh(bulkGeo, creamFasciaMat);
    bulkMesh.rotation.set(-Math.PI / 2, 0, 0);
    bulkMesh.position.set(0, ceilY - 0.42, 0);
    addStatic(bulkMesh);

    // Recessed Dark-Bezel Circular Pin-Spot Downlights in crisp architectural gallery grid
    const pinBezelGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.022, 12);
    const pinLensGeo = new THREE.CircleGeometry(0.056, 10);
    const pinSpotCoords = [
      [5.2, 53.5], [5.2, 81.0],
      [7.4, 41.0], [7.4, 62.0], [7.4, 82.0],
      [10.0, 46.0], [10.0, 62.0], [10.0, 78.0],
      [13.0, 52.0], [13.0, 66.0], [13.0, 79.0],
      [15.8, 57.0], [15.8, 69.0]
    ];
    for (const [pd, psx] of pinSpotCoords) {
      const pt = screenToWorld(pd, psx, ceilY);
      const bezel = new THREE.Mesh(pinBezelGeo, matteBlackMat);
      bezel.position.set(pt.x, ceilY - 0.010, pt.z);
      const lens = new THREE.Mesh(pinLensGeo, warmLedMat);
      lens.rotation.set(Math.PI / 2, 0, 0);
      lens.position.set(pt.x, ceilY - 0.022, pt.z);
      addStatic(bezel);
      addStatic(lens);
    }

    // Slender Linear Black Multi-Slot AC Diffusers flush in ceiling plaster (exact photo positions!)
    const acFrameGeo = new THREE.BoxGeometry(1.38, 0.024, 0.16);
    const acLouverGeo = new THREE.BoxGeometry(1.32, 0.028, 0.022);
    const acSpecs = [
      { d: 5.4, sx: 61.5, rotY: YAW - Math.PI * 0.5 },
      { d: 6.2, sx: 24.5, rotY: YAW - Math.PI * 0.5 },
      { d: 9.8, sx: 47.0, rotY: YAW - Math.PI * 0.5 },
      { d: 13.6, sx: 60.5, rotY: YAW - Math.PI * 0.5 }
    ];
    for (const ac of acSpecs) {
      const pt = screenToWorld(ac.d, ac.sx, ceilY);
      const acGrp = new THREE.Group();
      acGrp.position.set(pt.x, ceilY - 0.012, pt.z);
      acGrp.rotation.set(0, ac.rotY, 0);
      const frame = new THREE.Mesh(acFrameGeo, whiteTrimMat);
      addStatic(frame, acGrp);
      for (const lz of [-0.045, 0, 0.045]) {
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
      emissiveIntensity: 1.42,
      roughness: 0.24
    });
    const keluarRimMat = new THREE.MeshStandardMaterial({ color: '#065f46', roughness: 0.35, metalness: 0.3 });
    const rodGeo = new THREE.CylinderGeometry(0.010, 0.010, 1.0, 6);

    const keluarDefs = [
      // Near '← KELUAR' dead-center upper gallery (sx=50.5%, sy≈18%)
      { d: 6.85, sx: 50.5, y: ceilY - 0.34, w: 0.86, h: 0.30 },
      // Far '← KELUAR' further down gallery toward M&S / ALDO (sx=58.8%, sy≈28%)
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
        const rod = new THREE.Mesh(rodGeo, chromeMat);
        rod.scale.set(1, rodH, 1);
        rod.position.set(rx, kd.h * 0.5 + rodH * 0.5, 0);
        addStatic(rod, kg);
      }
      group.add(kg);
    }
  }

  // ==========================================================================
  // 8. FOREGROUND-RIGHT CURVED OVAL FRAMELESS GLASS & CHROME BALUSTRADE RIM
  //    Subtle curved glass railing + mirror-polished cylindrical top rail
  //    entering bottom-far-right (sx=91%..104%, sy=62%..95%) — exact photo cue!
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

    // Mirror-chrome top tubular handrail + lower brushed-steel floor shoe + curved clear glass panes
    const topPts = railPts.map((p) => new THREE.Vector3(p.x, gfY + 1.06, p.z));
    const shoePts = railPts.map((p) => new THREE.Vector3(p.x, gfY + 0.06, p.z));
    const topRailGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts), 16, 0.032, 6, false);
    const shoeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(shoePts), 14, 0.042, 6, false);
    addStatic(new THREE.Mesh(topRailGeo, chromeMat));
    addStatic(new THREE.Mesh(shoeGeo, metallicDividerMat));

    const postGeo = new THREE.CylinderGeometry(0.020, 0.020, 1.04, 8);
    for (let i = 0; i < railPts.length - 1; i++) {
      const a = railPts[i];
      const b = railPts[i + 1];
      const segLen = a.distanceTo(b);
      const midX = (a.x + b.x) * 0.5;
      const midZ = (a.z + b.z) * 0.5;
      const segYaw = -Math.atan2(b.z - a.z, b.x - a.x);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.96, 0.022), clearGlassMat);
      pane.position.set(midX, gfY + 0.55, midZ);
      pane.rotation.set(0, segYaw, 0);
      addStatic(pane);

      const post = new THREE.Mesh(postGeo, chromeMat);
      post.position.set(a.x, gfY + 0.54, a.z);
      addStatic(post);
    }
  }

  return { group };
}
