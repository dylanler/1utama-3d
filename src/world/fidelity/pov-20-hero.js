// ============================================================================
// FIDELITY HERO SCENE MODULE — POV-20 (GF PROMENADE: PUTIEN G213A, GONG CHA & JOHNNY'S)
// Photo-matched to 2025 1 Utama Walkthrough (turn_492_06900s.jpg) & Locked Cam:
//   floor: 1 (y = 6.0), x: -17.6, z: -2.5, yaw: -0.04, pitch: 0.02
// Strictly additive & self-contained: cleanly encapsulates legacy GF Promenade
// placeholders while preserving the live real-time planar floor Reflector (y=6.022).
// ============================================================================

function makeCanvasTexture(THREE, w, h, drawFn, { srgb = true, wrapS = null, wrapT = null, repeatX = 1, repeatY = 1 } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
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

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

// Crisp geometric 3D channel-letter shapes for "P U T I E N" (zero font fallback risk!)
function createPutienLetterShape(THREE, ch, h = 0.76) {
  const s = h * 0.178; // crisp even architectural stroke width
  const shape = new THREE.Shape();

  if (ch === 'I') {
    const w = s * 1.04;
    shape.moveTo(0, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.closePath();
    return { shape, width: w };
  }

  if (ch === 'T') {
    const w = h * 0.68;
    const xL = (w - s) * 0.5;
    const xR = (w + s) * 0.5;
    shape.moveTo(xL, 0);
    shape.lineTo(xR, 0);
    shape.lineTo(xR, h - s);
    shape.lineTo(w, h - s);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.lineTo(0, h - s);
    shape.lineTo(xL, h - s);
    shape.closePath();
    return { shape, width: w };
  }

  if (ch === 'E') {
    const w = h * 0.58;
    const midW = w * 0.86;
    const midY0 = (h - s) * 0.5;
    const midY1 = midY0 + s;
    shape.moveTo(0, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, s);
    shape.lineTo(s, s);
    shape.lineTo(s, midY0);
    shape.lineTo(midW, midY0);
    shape.lineTo(midW, midY1);
    shape.lineTo(s, midY1);
    shape.lineTo(s, h - s);
    shape.lineTo(w, h - s);
    shape.lineTo(w, h);
    shape.lineTo(0, h);
    shape.closePath();
    return { shape, width: w };
  }

  if (ch === 'N') {
    const w = h * 0.68;
    const diagShift = s * 1.08;
    shape.moveTo(0, 0);
    shape.lineTo(s, 0);
    shape.lineTo(s, h - diagShift * 1.38);
    shape.lineTo(w - s, 0);
    shape.lineTo(w, 0);
    shape.lineTo(w, h);
    shape.lineTo(w - s, h);
    shape.lineTo(w - s, diagShift * 1.38);
    shape.lineTo(s, h);
    shape.lineTo(0, h);
    shape.closePath();
    return { shape, width: w };
  }

  if (ch === 'U') {
    const w = h * 0.68;
    const rOut = w * 0.5;
    const rIn = rOut - s;
    const cy = rOut;
    shape.moveTo(0, h);
    shape.lineTo(0, cy);
    shape.absarc(rOut, cy, rOut, Math.PI, 0, false);
    shape.lineTo(w, h);
    shape.lineTo(w - s, h);
    shape.lineTo(w - s, cy);
    shape.absarc(rOut, cy, rIn, 0, Math.PI, true);
    shape.lineTo(s, h);
    shape.closePath();
    return { shape, width: w };
  }

  // 'P'
  const w = h * 0.62;
  const bowlBottom = h * 0.42;
  const rOut = (h - bowlBottom) * 0.5;
  const cy = bowlBottom + rOut;
  const flatX = w - rOut;
  shape.moveTo(0, 0);
  shape.lineTo(s, 0);
  shape.lineTo(s, bowlBottom);
  shape.lineTo(flatX, bowlBottom);
  shape.absarc(flatX, cy, rOut, -Math.PI * 0.5, Math.PI * 0.5, false);
  shape.lineTo(0, h);
  shape.closePath();

  const rIn = Math.max(0.03, rOut - s);
  const hole = new THREE.Path();
  hole.moveTo(s, bowlBottom + s);
  hole.lineTo(flatX, bowlBottom + s);
  hole.absarc(flatX, cy, rIn, -Math.PI * 0.5, Math.PI * 0.5, false);
  hole.lineTo(s, h - s);
  hole.closePath();
  shape.holes.push(hole);
  return { shape, width: w };
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  function addStatic(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // 1. SHARED ARCHITECTURAL PBR MATERIALS
  // ==========================================================================
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#f3f0ea',
    emissive: '#fffaf0',
    emissiveIntensity: 0.24,
    roughness: 0.52,
    metalness: 0.03
  });
  const warmCreamPlasterMat = new THREE.MeshStandardMaterial({
    color: '#f3e7d2',
    emissive: '#ffeed0',
    emissiveIntensity: 0.34,
    roughness: 0.48,
    metalness: 0.02
  });
  const charcoalFasciaMat = new THREE.MeshStandardMaterial({
    color: '#2c3036',
    roughness: 0.52,
    metalness: 0.22
  });
  const charcoalDeepMat = new THREE.MeshStandardMaterial({
    color: '#1b1e23',
    roughness: 0.44,
    metalness: 0.30
  });
  const matteGreyPierTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#9ea3a9');
    g.addColorStop(0.5, '#91969c');
    g.addColorStop(1, '#82878e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle architectural panel seam hairlines + mineral plaster grain
    c.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 600; i++) {
      const px = (i * 73) % w;
      const py = (i * 137) % h;
      c.fillRect(px, py, 2, 2);
    }
    c.fillStyle = 'rgba(20,24,30,0.08)';
    c.fillRect(0, Math.round(h * 0.33), w, 2);
    c.fillRect(0, Math.round(h * 0.66), w, 2);
  });
  const matteGreyPierMat = new THREE.MeshStandardMaterial({
    color: '#9a9fa5',
    map: matteGreyPierTex,
    roughness: 0.56,
    metalness: 0.08
  });
  const greyColumnDrumMat = new THREE.MeshStandardMaterial({
    color: '#5b6068',
    roughness: 0.48,
    metalness: 0.16
  });
  const whiteTileTrimMat = new THREE.MeshStandardMaterial({
    color: '#f5f4f0',
    roughness: 0.28,
    metalness: 0.04
  });
  const lightOakSlatMat = new THREE.MeshStandardMaterial({
    color: '#c9a476',
    roughness: 0.48,
    metalness: 0.04
  });
  const lightOakAltMat = new THREE.MeshStandardMaterial({
    color: '#ba9465',
    roughness: 0.50,
    metalness: 0.04
  });
  const warmTimberMullionMat = new THREE.MeshStandardMaterial({
    color: '#734a27',
    roughness: 0.42,
    metalness: 0.06
  });
  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: '#462c18',
    roughness: 0.46,
    metalness: 0.06
  });
  const brushedSilverMat = new THREE.MeshStandardMaterial({
    color: '#d8dee4',
    roughness: 0.22,
    metalness: 0.86
  });
  const bronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#5c4b3a',
    roughness: 0.32,
    metalness: 0.72
  });
  const whiteQuartzMat = new THREE.MeshStandardMaterial({
    color: '#f6f3ed',
    roughness: 0.18,
    metalness: 0.04
  });
  const putienTealSideMat = new THREE.MeshStandardMaterial({
    color: '#1797a8',
    roughness: 0.34,
    metalness: 0.08
  });
  const johnnyGreenMat = new THREE.MeshStandardMaterial({
    color: '#146d38',
    roughness: 0.36,
    metalness: 0.10
  });
  const warmUnderLedMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff1c8',
    emissiveIntensity: 1.68,
    roughness: 0.16
  });
  const warmCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff8e8',
    emissive: '#ffe4a8',
    emissiveIntensity: 1.48,
    roughness: 0.20
  });
  const pureWhiteSignGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffef8',
    emissiveIntensity: 1.56,
    roughness: 0.16
  });
  const lanternBulbMat = new THREE.MeshStandardMaterial({
    color: '#fff6dc',
    emissive: '#ffd480',
    emissiveIntensity: 1.62,
    roughness: 0.22
  });
  const clearCurvedGlassMat = new THREE.MeshStandardMaterial({
    color: '#eef6f8',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const redWelcomeMat = new THREE.MeshStandardMaterial({
    color: '#9f1d24',
    roughness: 0.88,
    metalness: 0.02
  });

  // ==========================================================================
  // 2. PROCEDURAL HIGH-RES CANVAS2D TEXTURES (ALL { willReadFrequently: true })
  // ==========================================================================

  // 2A. PUTIEN Beveled Matte Dark-Charcoal Fascia Texture (with subtle seams & LOT G213A left tag)
  const putienFasciaTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#34383f');
    g.addColorStop(0.55, '#2b2f35');
    g.addColorStop(1, '#21252a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle vertical composite aluminum panel joints
    c.fillStyle = 'rgba(0,0,0,0.28)';
    for (let sx = 128; sx < w; sx += 128) {
      c.fillRect(sx, 0, 2, h);
    }
    // Lower architectural groove line
    c.fillStyle = 'rgba(0,0,0,0.42)';
    c.fillRect(0, h - 38, w, 4);
    c.fillStyle = 'rgba(255,255,255,0.08)';
    c.fillRect(0, h - 34, w, 2);
    // Crisp "LOT G213A" tag on bottom-left corner right above the grey dividing pier
    c.fillStyle = '#d4dae2';
    c.font = '800 26px "Montserrat", "Inter", "Segoe UI", sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('LOT G213A', 16, h - 18);
  });
  const putienFasciaFrontMat = new THREE.MeshStandardMaterial({
    map: putienFasciaTex,
    roughness: 0.50,
    metalness: 0.22
  });

  // 2B. HERO TURQUOISE-TEAL (#1797a8) PIER CALLIGRAPHY TEXTURE + SELECTIVE GOLD EMISSIVE MAP
  function drawPutienTealPier(c, w, h, emissiveOnly) {
    if (emissiveOnly) {
      c.fillStyle = '#072227';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1db3c6');
      bg.addColorStop(0.28, '#1797a8');
      bg.addColorStop(0.75, '#138595');
      bg.addColorStop(1, '#0f6f7d');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      // Subtle satin sheen reflection gradient across vertical pier
      const sheen = c.createLinearGradient(0, 0, w, 0);
      sheen.addColorStop(0, 'rgba(0,0,0,0.16)');
      sheen.addColorStop(0.18, 'rgba(255,255,255,0.10)');
      sheen.addColorStop(0.55, 'rgba(255,255,255,0.03)');
      sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
      c.fillStyle = sheen;
      c.fillRect(0, 0, w, h);
    }

    // Luminous Gold-Yellow Vertical Chinese Calligraphy "莆田"
    c.save();
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const goldGrad = c.createLinearGradient(w * 0.25, h * 0.14, w * 0.75, h * 0.52);
    goldGrad.addColorStop(0, '#fff3a8');
    goldGrad.addColorStop(0.42, '#fde047');
    goldGrad.addColorStop(0.85, '#f5b822');
    goldGrad.addColorStop(1, '#eab308');

    // Soft teal carved shadow behind gold lettering for crisp 3D relief
    if (!emissiveOnly) {
      c.fillStyle = 'rgba(7, 52, 60, 0.45)';
      c.font = '700 206px "STKaiti", "KaiTi", "DFKai-SB", "Noto Serif SC", "SimSun", serif';
      c.fillText('莆', w * 0.5 + 5, h * 0.235 + 6);
      c.fillText('田', w * 0.5 + 5, h * 0.435 + 6);
    }

    c.shadowColor = emissiveOnly ? 'rgba(253, 224, 71, 0.92)' : 'rgba(254, 240, 138, 0.65)';
    c.shadowBlur = emissiveOnly ? 26 : 16;
    c.fillStyle = goldGrad;
    c.font = '700 206px "STKaiti", "KaiTi", "DFKai-SB", "Noto Serif SC", "SimSun", serif';
    c.fillText('莆', w * 0.5, h * 0.235);
    c.fillText('田', w * 0.5, h * 0.435);

    // Traditional red Michelin chop seal beside 田
    c.shadowBlur = 0;
    if (!emissiveOnly) {
      c.fillStyle = '#c82829';
      roundRectPath(c, w * 0.73, h * 0.44, 48, 48, 5);
      c.fill();
      c.fillStyle = '#fff5e6';
      c.font = '700 26px "KaiTi", "SimSun", serif';
      c.fillText('味', w * 0.73 + 24, h * 0.44 + 25);
    }

    // Crisp spaced "P U T I E N" + Fujian tagline
    c.shadowColor = 'rgba(254, 240, 138, 0.72)';
    c.shadowBlur = emissiveOnly ? 14 : 8;
    c.fillStyle = emissiveOnly ? '#fef08a' : '#fef9c3';
    c.font = '800 50px "Montserrat", "Inter", "Segoe UI", sans-serif';
    const letters = ['P', 'U', 'T', 'I', 'E', 'N'];
    const span = w * 0.62;
    const x0 = (w - span) * 0.5;
    letters.forEach((ch, idx) => {
      c.fillText(ch, x0 + (idx / (letters.length - 1)) * span, h * 0.575);
    });

    c.shadowBlur = 0;
    c.fillStyle = emissiveOnly ? '#bae6fd' : '#e0f7fa';
    c.font = '600 26px "Microsoft YaHei", "Noto Sans SC", sans-serif';
    c.fillText('福建菜  •  兴化美食', w * 0.5, h * 0.635);
    c.restore();

    // Crisp White & Turquoise-Teal Geometric Chevron Wave Base (bottom 19%)
    const waveTop = Math.round(h * 0.805);
    const bandCount = 4;
    const bandH = (h - waveTop - 16) / bandCount;
    const teeth = 5;
    const toothW = w / teeth;

    if (!emissiveOnly) {
      c.fillStyle = '#117e8e';
      c.fillRect(0, waveTop - 10, w, h - waveTop + 10);
    }

    for (let b = 0; b < bandCount; b++) {
      const yBase = waveTop + b * bandH + bandH * 0.55;
      const amp = bandH * 0.34;
      c.beginPath();
      for (let t = 0; t <= teeth * 2; t++) {
        const px = (t * toothW) * 0.5;
        const py = yBase + (t % 2 === 0 ? amp : -amp);
        if (t === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.strokeStyle = emissiveOnly ? '#386b73' : '#f8fafc';
      c.lineWidth = Math.round(bandH * 0.36);
      c.lineCap = 'square';
      c.lineJoin = 'miter';
      c.stroke();
    }

    // Subtle dark architectural base shadow kick
    if (!emissiveOnly) {
      c.fillStyle = 'rgba(8, 32, 38, 0.55)';
      c.fillRect(0, h - 14, w, 14);
    }
  }

  const putienPierColorTex = makeCanvasTexture(THREE, 512, 1024, (c, w, h) => drawPutienTealPier(c, w, h, false));
  const putienPierEmissiveTex = makeCanvasTexture(THREE, 512, 1024, (c, w, h) => drawPutienTealPier(c, w, h, true));
  const putienPierFrontMat = new THREE.MeshStandardMaterial({
    map: putienPierColorTex,
    emissive: '#ffffff',
    emissiveMap: putienPierEmissiveTex,
    emissiveIntensity: 1.28,
    roughness: 0.32,
    metalness: 0.08
  });

  // Side cheek of turquoise pier (subtle teal + matching crisp white chevron waves at base!)
  const putienPierCheekTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1aa5b8');
    bg.addColorStop(0.72, '#138292');
    bg.addColorStop(1, '#0e6976');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const waveTop = Math.round(h * 0.805);
    const bandCount = 4;
    const bandH = (h - waveTop - 8) / bandCount;
    const teeth = 4;
    const toothW = w / teeth;
    for (let b = 0; b < bandCount; b++) {
      const yBase = waveTop + b * bandH + bandH * 0.55;
      const amp = bandH * 0.34;
      c.beginPath();
      for (let t = 0; t <= teeth * 2; t++) {
        const px = (t * toothW) * 0.5;
        const py = yBase + (t % 2 === 0 ? amp : -amp);
        if (t === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.strokeStyle = '#f1f5f9';
      c.lineWidth = Math.round(bandH * 0.36);
      c.lineJoin = 'miter';
      c.stroke();
    }
  });
  const putienPierCheekMat = new THREE.MeshStandardMaterial({
    map: putienPierCheekTex,
    roughness: 0.36,
    metalness: 0.08
  });

  // 2C. PUTIEN Brushed-Silver Menu Stand Card (512x512)
  const putienMenuCardTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#fcfaf5';
    c.fillRect(0, 0, w, h);
    // Teal top header banner
    c.fillStyle = '#1797a8';
    c.fillRect(18, 18, w - 36, 98);
    c.fillStyle = '#fde047';
    c.font = '700 44px "KaiTi", "Noto Serif SC", serif';
    c.textAlign = 'center';
    c.fillText('莆田  PUTIEN', w * 0.5, 68);
    c.fillStyle = '#e0f7fa';
    c.font = '600 18px "Montserrat", "Inter", sans-serif';
    c.fillText('MICHELIN ONE-STAR  •  FUJIAN CUISINE', w * 0.5, 100);

    // Subtle divider & welcoming message
    c.fillStyle = '#1e293b';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    c.fillText('PLEASE WAIT TO BE SEATED', w * 0.5, 152);
    c.fillStyle = '#1797a8';
    c.fillRect(116, 170, w - 232, 3);

    // Illustrated signature dish thumbnails (2x2 grid)
    const dishes = [
      { title: 'DUO TOU CLAMS', price: 'RM 48', col: '#d97706', rim: '#f59e0b' },
      { title: 'PUTIEN LOR MEE', price: 'RM 32', col: '#e7d7be', rim: '#b45309' },
      { title: 'FRIED BEE HOON', price: 'RM 30', col: '#ca8a04', rim: '#78350f' },
      { title: 'SWEET & SOUR PORK', price: 'RM 38', col: '#b91c1c', rim: '#ea580c' }
    ];
    dishes.forEach((d, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 34 + col * 232;
      const by = 192 + row * 144;
      c.fillStyle = '#f5efe4';
      roundRectPath(c, bx, by, 212, 128, 10);
      c.fill();
      c.strokeStyle = '#e2d7c3';
      c.lineWidth = 2;
      c.stroke();
      // Ceramic plate + appetizing food shading
      const cxP = bx + 54;
      const cyP = by + 64;
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(cxP, cyP, 40, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#cbd5e1';
      c.lineWidth = 2;
      c.stroke();
      const fg = c.createRadialGradient(cxP - 8, cyP - 8, 4, cxP, cyP, 30);
      fg.addColorStop(0, d.rim);
      fg.addColorStop(1, d.col);
      c.fillStyle = fg;
      c.beginPath();
      c.arc(cxP, cyP, 29, 0, Math.PI * 2);
      c.fill();
      // Garnish flecks
      c.fillStyle = '#15803d';
      c.fillRect(cxP - 6, cyP - 5, 8, 5);
      c.fillRect(cxP + 4, cyP + 3, 7, 4);
      // Labels
      c.textAlign = 'left';
      c.fillStyle = '#1e293b';
      c.font = '700 14px "Inter", sans-serif';
      c.fillText(d.title, bx + 102, by + 54);
      c.fillStyle = '#1797a8';
      c.font = '800 16px "Inter", sans-serif';
      c.fillText(d.price, bx + 102, by + 84);
    });
  });
  const putienMenuCardMat = new THREE.MeshStandardMaterial({
    map: putienMenuCardTex,
    emissive: '#fffbf0',
    emissiveMap: putienMenuCardTex,
    emissiveIntensity: 0.30,
    roughness: 0.28
  });

  // 2D. PUTIEN Warm-Wood Promo Standee Upper Cutout ("蛏霸 DUO TOU CLAMS • 8种吃法")
  const promoTopTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fef3c7');
    bg.addColorStop(0.55, '#f6d692');
    bg.addColorStop(1, '#e6b45c');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Red-gold festive top ribbon
    c.fillStyle = '#b91c1c';
    roundRectPath(c, 42, 26, w - 84, 58, 28);
    c.fill();
    c.fillStyle = '#fef08a';
    c.font = '800 26px "Microsoft YaHei", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('福建哆头蛏节  •  DUO TOU CLAMS', w * 0.5, 56);

    // Bold golden-bronze brush headline "蛏霸"
    c.fillStyle = '#5c2d0c';
    c.font = '900 164px "STKaiti", "KaiTi", "Microsoft YaHei", serif';
    c.fillText('蛏霸', w * 0.5 + 4, 210 + 5);
    const titleG = c.createLinearGradient(0, 110, 0, 290);
    titleG.addColorStop(0, '#fff7d6');
    titleG.addColorStop(0.45, '#d97706');
    titleG.addColorStop(1, '#7c2d12');
    c.fillStyle = titleG;
    c.fillText('蛏霸', w * 0.5, 210);

    // Illustrated twin sizzling clam claypots at bottom
    for (const cxP of [w * 0.32, w * 0.68]) {
      c.fillStyle = '#3b2416';
      c.beginPath();
      c.ellipse(cxP, 365, 86, 48, 0, 0, Math.PI * 2);
      c.fill();
      const clamG = c.createRadialGradient(cxP - 14, 355, 8, cxP, 365, 74);
      clamG.addColorStop(0, '#fde68a');
      clamG.addColorStop(0.55, '#d97706');
      clamG.addColorStop(1, '#92400e');
      c.fillStyle = clamG;
      c.beginPath();
      c.ellipse(cxP, 362, 74, 38, 0, 0, Math.PI * 2);
      c.fill();
      // Razor clam shells + green scallions
      c.fillStyle = '#fffbeb';
      for (let k = -2; k <= 2; k++) {
        c.fillRect(cxP + k * 22 - 8, 352 + (k % 2) * 8, 16, 8);
      }
      c.fillStyle = '#16a34a';
      c.fillRect(cxP - 22, 344, 14, 6);
      c.fillRect(cxP + 10, 364, 16, 6);
    }

    // Bottom badge "8种吃法 • 8 WAYS TO ENJOY"
    c.fillStyle = '#1797a8';
    roundRectPath(c, 74, 434, w - 148, 56, 12);
    c.fill();
    c.fillStyle = '#ffffff';
    c.font = '800 28px "Microsoft YaHei", "Inter", sans-serif';
    c.fillText('8种吃法  •  8 WAYS TO ENJOY', w * 0.5, 463);
  });
  const promoTopMat = new THREE.MeshStandardMaterial({
    map: promoTopTex,
    emissive: '#fff4d6',
    emissiveMap: promoTopTex,
    emissiveIntensity: 0.36,
    roughness: 0.34
  });

  // 2E. PUTIEN Promo Standee Lower 6-Dish Menu Grid Collage (512x512)
  const promoGridTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f8f5ee';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#78350f';
    c.fillRect(0, 0, w, 58);
    c.fillStyle = '#fef3c7';
    c.font = '800 26px "Microsoft YaHei", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('铁板盐焗 • 蒜蓉蒸 • 椒盐 • 老酒', w * 0.5, 30);

    const platePalette = ['#d97706', '#b91c1c', '#ca8a04', '#0f766e', '#9a3412', '#a16207'];
    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = 88 + col * 168;
      const cy = 152 + row * 188;
      // Soft plate shadow
      c.fillStyle = 'rgba(0,0,0,0.12)';
      c.beginPath();
      c.arc(cx + 4, cy + 6, 62, 0, Math.PI * 2);
      c.fill();
      // Porcelain plate
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(cx, cy, 60, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#d6cfc2';
      c.lineWidth = 3;
      c.stroke();
      // Rich shaded dish interior
      const dg = c.createRadialGradient(cx - 12, cy - 12, 8, cx, cy, 46);
      dg.addColorStop(0, '#fde68a');
      dg.addColorStop(0.5, platePalette[i]);
      dg.addColorStop(1, '#451a03');
      c.fillStyle = dg;
      c.beginPath();
      c.arc(cx, cy, 46, 0, Math.PI * 2);
      c.fill();
      // Garnish
      c.fillStyle = '#22c55e';
      c.fillRect(cx - 14, cy - 8, 12, 5);
      c.fillStyle = '#ef4444';
      c.fillRect(cx + 6, cy + 4, 10, 6);
      // Caption pill
      c.fillStyle = '#1797a8';
      roundRectPath(c, cx - 54, cy + 66, 108, 26, 6);
      c.fill();
      c.fillStyle = '#ffffff';
      c.font = '700 15px "Inter", sans-serif';
      c.fillText(`STYLE #${i + 1}`, cx, cy + 80);
    }
  });
  const promoGridMat = new THREE.MeshStandardMaterial({
    map: promoGridTex,
    emissive: '#ffffff',
    emissiveMap: promoGridTex,
    emissiveIntensity: 0.22,
    roughness: 0.32
  });

  // 2F. PUTIEN Interior Scenic Coastal Fujian Digital Wall Screen (512x320)
  const putienScenicTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, '#0284c7');
    sky.addColorStop(0.55, '#38bdf8');
    sky.addColorStop(1, '#bae6fd');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h * 0.65);
    const sea = c.createLinearGradient(0, h * 0.62, 0, h);
    sea.addColorStop(0, '#0e7490');
    sea.addColorStop(1, '#155e75');
    c.fillStyle = sea;
    c.fillRect(0, h * 0.62, w, h * 0.38);
    // Distant Putian island hills
    c.fillStyle = '#0f766e';
    c.beginPath();
    c.moveTo(0, h * 0.64);
    c.quadraticCurveTo(w * 0.24, h * 0.44, w * 0.48, h * 0.64);
    c.quadraticCurveTo(w * 0.74, h * 0.46, w, h * 0.64);
    c.closePath();
    c.fill();
    // Sunlit clouds & sea shimmer
    c.fillStyle = 'rgba(255,255,255,0.72)';
    c.beginPath();
    c.ellipse(w * 0.28, h * 0.24, 72, 22, 0, 0, Math.PI * 2);
    c.ellipse(w * 0.72, h * 0.20, 88, 24, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffffff';
    c.font = '800 30px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('PUTIEN  •  FRESH FROM FUJIAN', w * 0.5, h * 0.84);
  });
  const putienScenicMat = new THREE.MeshStandardMaterial({
    map: putienScenicTex,
    emissive: '#ffffff',
    emissiveMap: putienScenicTex,
    emissiveIntensity: 0.95,
    roughness: 0.16
  });

  // 2G. GONG CHA Hero Transom Fascia ("Gong cha" crisp white + glowing crimson-red "貢茶")
  function drawGongChaSign(c, w, h, emissiveOnly) {
    c.fillStyle = emissiveOnly ? '#000000' : '#181a1e';
    c.fillRect(0, 0, w, h);
    if (!emissiveOnly) {
      // Subtle dark-glass transom reflection sheen & slim matte-black mullion lines
      const gl = c.createLinearGradient(0, 0, 0, h);
      gl.addColorStop(0, '#23272e');
      gl.addColorStop(0.5, '#17191e');
      gl.addColorStop(1, '#111317');
      c.fillStyle = gl;
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.06)';
      c.fillRect(0, 0, w, 12);
      c.fillStyle = '#0c0d10';
      c.fillRect(Math.round(w * 0.57), 0, 7, h);
      c.fillRect(Math.round(w * 0.86), 0, 7, h);
      // Small lot badge on far right
      c.fillStyle = '#b4bcc6';
      c.font = '700 17px "Inter", sans-serif';
      c.textAlign = 'right';
      c.fillText('LOT G213B', w - 14, 28);
    }

    // Position "Gong cha 貢茶" squarely in u ∈ [0.612 .. 0.985] (x = -23.60..-21.92 -> 100% uncropped full 'G' & glowing red '貢茶' at BOTH fov 64 & 68!)
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    const textY = h * 0.56;

    // White glowing serif "Gong cha"
    c.save();
    c.shadowColor = 'rgba(255, 255, 255, 0.88)';
    c.shadowBlur = emissiveOnly ? 20 : 10;
    c.fillStyle = '#ffffff';
    c.font = '700 58px "Georgia", "Times New Roman", "Noto Serif", serif';
    c.fillText('Gong cha', w * 0.612, textY);
    c.restore();

    // Glowing Crimson-Red Traditional "貢茶" Seal Characters
    c.save();
    c.shadowColor = 'rgba(239, 35, 60, 0.96)';
    c.shadowBlur = emissiveOnly ? 24 : 14;
    c.fillStyle = emissiveOnly ? '#ff2a44' : '#e6192e';
    c.font = '900 56px "STKaiti", "KaiTi", "Noto Serif SC", "Microsoft YaHei", serif';
    c.fillText('貢茶', w * 0.872, textY + 2);
    c.restore();
  }
  const gongChaSignColorTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => drawGongChaSign(c, w, h, false));
  const gongChaSignEmissiveTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => drawGongChaSign(c, w, h, true));
  const gongChaSignMat = new THREE.MeshStandardMaterial({
    map: gongChaSignColorTex,
    emissive: '#ffffff',
    emissiveMap: gongChaSignEmissiveTex,
    emissiveIntensity: 1.48,
    roughness: 0.22,
    metalness: 0.14
  });

  // 2H. GONG CHA Vibrant Glowing Magenta LCD Menu Screen (512x320)
  const gongChaMagentaTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#ec1c79');
    g.addColorStop(0.55, '#c2186e');
    g.addColorStop(1, '#7c1055');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Decorative bright pink/lavender promo glow orbs
    c.fillStyle = 'rgba(255, 180, 220, 0.26)';
    c.beginPath();
    c.arc(130, 175, 92, 0, Math.PI * 2);
    c.arc(390, 120, 74, 0, Math.PI * 2);
    c.fill();
    // Top badge
    c.fillStyle = '#fde047';
    roundRectPath(c, 24, 20, 236, 40, 18);
    c.fill();
    c.fillStyle = '#831843';
    c.font = '900 20px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('SEASONAL BERRY SERIES', 142, 41);

    // Two stylized illustrated bubble-tea cups with dark tapioca pearls & milk foam cap
    for (const [cx, capCol, drinkCol] of [[116, '#fff8f0', '#fb7185'], [214, '#fef3c7', '#c084fc']]) {
      c.fillStyle = drinkCol;
      c.beginPath();
      c.moveTo(cx - 34, 122);
      c.lineTo(cx + 34, 122);
      c.lineTo(cx + 25, 254);
      c.lineTo(cx - 25, 254);
      c.closePath();
      c.fill();
      c.fillStyle = capCol;
      c.fillRect(cx - 34, 122, 68, 28);
      // Pearls at cup base
      c.fillStyle = '#29150b';
      for (let p = -14; p <= 14; p += 10) {
        c.beginPath();
        c.arc(cx + p, 242, 4.5, 0, Math.PI * 2);
        c.fill();
      }
      // Dome lid & straw
      c.strokeStyle = '#ffffff';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(cx, 122, 34, Math.PI, 0);
      c.stroke();
      c.fillStyle = '#ef4444';
      c.fillRect(cx + 6, 76, 8, 56);
    }

    // Menu text right column
    c.textAlign = 'left';
    c.fillStyle = '#ffffff';
    c.font = '800 30px "Montserrat", "Inter", sans-serif';
    c.fillText('STRAWBERRY', 284, 114);
    c.fillText('TARO MILK TEA', 284, 150);
    c.fillStyle = '#fde047';
    c.font = '900 42px "Montserrat", "Inter", sans-serif';
    c.fillText('RM 13.90', 284, 214);
    c.fillStyle = '#fce7f3';
    c.font = '600 18px "Inter", sans-serif';
    c.fillText('• Fresh Milk Foam • Brown Sugar Pearls', 26, 290);
  });
  const gongChaMagentaMat = new THREE.MeshStandardMaterial({
    map: gongChaMagentaTex,
    emissive: '#ffffff',
    emissiveMap: gongChaMagentaTex,
    emissiveIntensity: 1.32,
    roughness: 0.14
  });

  // 2I. GONG CHA Vibrant Glowing Cyan LCD Menu Screen (512x320)
  const gongChaCyanTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#5ee7ff');
    g.addColorStop(0.52, '#22d3ee');
    g.addColorStop(1, '#0891b2');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Header bar
    c.fillStyle = 'rgba(8, 47, 73, 0.85)';
    c.fillRect(16, 16, w - 32, 48);
    c.fillStyle = '#ffffff';
    c.font = '800 24px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('SIGNATURE MILK FOAM & BREWED TEA', w * 0.5, 40);

    // Clean bright 2-column price table
    const items = [
      ['Milk Foam Green Tea', 'RM 10.50'],
      ['Pearl Milk Tea', 'RM 11.00'],
      ['Brown Sugar Pearl', 'RM 12.90'],
      ['Wintermelon Tea', 'RM 9.90'],
      ['Mango Alisan Tea', 'RM 11.90'],
      ['Matcha Latte', 'RM 13.50']
    ];
    items.forEach(([name, price], i) => {
      const col = i < 3 ? 0 : 1;
      const row = i % 3;
      const rx = 20 + col * 240;
      const ry = 82 + row * 72;
      c.fillStyle = 'rgba(255,255,255,0.88)';
      roundRectPath(c, rx, ry, 230, 58, 8);
      c.fill();
      c.textAlign = 'left';
      c.fillStyle = '#0c4a6e';
      c.font = '700 15px "Inter", sans-serif';
      c.fillText(name, rx + 12, ry + 22);
      c.fillStyle = '#dc2626';
      c.font = '800 17px "Inter", sans-serif';
      c.fillText(price, rx + 12, ry + 44);
    });
  });
  const gongChaCyanMat = new THREE.MeshStandardMaterial({
    map: gongChaCyanTex,
    emissive: '#ffffff',
    emissiveMap: gongChaCyanTex,
    emissiveIntensity: 1.38,
    roughness: 0.14
  });

  // 2J. GONG CHA Natural Light-Oak Wood Counter Planks (512x256)
  const gongChaWoodTex = makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#d8b282');
    bg.addColorStop(0.5, '#cca270');
    bg.addColorStop(1, '#bd915f');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    // Horizontal natural oak plank seams + fine woodgrain fibers
    const planks = 6;
    const ph = h / planks;
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      c.fillStyle = p % 2 === 0 ? 'rgba(255,244,224,0.09)' : 'rgba(92,58,24,0.07)';
      c.fillRect(0, y0, w, ph);
      c.fillStyle = 'rgba(84, 52, 24, 0.28)';
      c.fillRect(0, y0, w, 2);
      c.strokeStyle = 'rgba(116, 76, 36, 0.16)';
      c.lineWidth = 1.5;
      for (let g = 0; g < 5; g++) {
        c.beginPath();
        c.moveTo(0, y0 + 8 + g * 7);
        c.bezierCurveTo(w * 0.3, y0 + 5 + g * 7, w * 0.7, y0 + 11 + g * 7, w, y0 + 7 + g * 7);
        c.stroke();
      }
    }
  });
  const gongChaWoodMat = new THREE.MeshStandardMaterial({
    map: gongChaWoodTex,
    roughness: 0.44,
    metalness: 0.04
  });

  // 2K. JOHNNY'S Emerald Fascia with Bold Glowing White "JOHNNY'S" Letters (512x160)
  function drawJohnnysFascia(c, w, h, emissiveOnly) {
    c.fillStyle = emissiveOnly ? '#021509' : '#136b36';
    c.fillRect(0, 0, w, h);
    if (!emissiveOnly) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#198243');
      g.addColorStop(0.6, '#136b36');
      g.addColorStop(1, '#0d5027');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }
    c.save();
    c.shadowColor = 'rgba(255,255,255,0.90)';
    c.shadowBlur = emissiveOnly ? 18 : 8;
    c.fillStyle = '#ffffff';
    c.font = '900 84px "Montserrat", "Arial Black", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText("JOHNNY'S", w * 0.5, h * 0.54);
    c.restore();
  }
  const johnnySignTex = makeCanvasTexture(THREE, 512, 160, (c, w, h) => drawJohnnysFascia(c, w, h, false));
  const johnnySignEmissiveTex = makeCanvasTexture(THREE, 512, 160, (c, w, h) => drawJohnnysFascia(c, w, h, true));
  const johnnySignMat = new THREE.MeshStandardMaterial({
    map: johnnySignTex,
    emissive: '#ffffff',
    emissiveMap: johnnySignEmissiveTex,
    emissiveIntensity: 1.52,
    roughness: 0.26,
    metalness: 0.08
  });

  // 2L. JOHNNY'S Glowing Neon-Green Steaming-Bowl Icon on Darker Portal Surround (256x256)
  function drawJohnnysBowl(c, w, h, emissiveOnly) {
    c.fillStyle = emissiveOnly ? '#000000' : '#1b1f24';
    c.fillRect(0, 0, w, h);
    c.save();
    c.strokeStyle = emissiveOnly ? '#4ade80' : '#22c55e';
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = '#22c55e';
    c.shadowBlur = emissiveOnly ? 28 : 16;

    // Semicircular glowing neon bowl
    c.beginPath();
    c.moveTo(42, 128);
    c.lineTo(214, 128);
    c.stroke();
    c.beginPath();
    c.arc(128, 128, 80, 0.06 * Math.PI, 0.94 * Math.PI);
    c.stroke();
    // Foot base
    c.beginPath();
    c.moveTo(92, 214);
    c.lineTo(164, 214);
    c.stroke();
    // Pair of angled chopsticks resting on bowl rim
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(148, 122);
    c.lineTo(222, 66);
    c.moveTo(168, 122);
    c.lineTo(230, 86);
    c.stroke();
    // Rising steam waves above bowl
    c.lineWidth = 7;
    for (const sx of [86, 118, 148]) {
      c.beginPath();
      c.moveTo(sx, 106);
      c.bezierCurveTo(sx - 12, 86, sx + 12, 70, sx, 46);
      c.stroke();
    }
    c.restore();
  }
  const johnnyBowlTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => drawJohnnysBowl(c, w, h, false));
  const johnnyBowlEmissiveTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => drawJohnnysBowl(c, w, h, true));
  const johnnyBowlMat = new THREE.MeshStandardMaterial({
    map: johnnyBowlTex,
    emissive: '#4ade80',
    emissiveMap: johnnyBowlEmissiveTex,
    emissiveIntensity: 1.78,
    roughness: 0.24
  });

  // 2M. JOHNNY'S Dark Lintel "G215-G216" Crisp Tag (256x64)
  const johnnyLotTex = makeCanvasTexture(THREE, 256, 64, (c, w, h) => {
    c.fillStyle = '#1b1f24';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e5e7eb';
    c.font = '700 28px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('G215–G216', 14, h * 0.52);
  });
  const johnnyLotMat = new THREE.MeshStandardMaterial({
    map: johnnyLotTex,
    emissive: '#ffffff',
    emissiveMap: johnnyLotTex,
    emissiveIntensity: 0.42,
    roughness: 0.42
  });

  // 2N. Crisp White Egg-Crate Return Grille Texture for Promenade Ceiling (256x256)
  const eggCrateTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = '#c8cbd0';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#f5f4f0';
    const step = 16;
    for (let x = 0; x < w; x += step) c.fillRect(x, 0, 5, h);
    for (let y = 0; y < h; y += step) c.fillRect(0, y, w, 5);
    c.strokeStyle = '#e4e2dc';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
  });
  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: eggCrateTex,
    roughness: 0.48,
    metalness: 0.12
  });

  // 2O. Warm-Ivory Mirror-Gloss Marble Tile Sheen Overlay (transparent, preserves live planar Reflector!)
  const ivoryMarbleGlazeTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f3e7d1';
    c.fillRect(0, 0, w, h);
    // Large-format 2x2 polished travertine-ivory marble tiles with warm veins & crisp micro-grout
    const cell = 256;
    c.strokeStyle = 'rgba(182, 158, 126, 0.34)';
    c.lineWidth = 2;
    for (let gx = 0; gx <= w; gx += cell) {
      c.beginPath();
      c.moveTo(gx, 0);
      c.lineTo(gx, h);
      c.stroke();
    }
    for (let gy = 0; gy <= h; gy += cell) {
      c.beginPath();
      c.moveTo(0, gy);
      c.lineTo(w, gy);
      c.stroke();
    }
    c.strokeStyle = 'rgba(196, 174, 142, 0.20)';
    c.lineWidth = 3;
    for (let v = 0; v < 8; v++) {
      c.beginPath();
      c.moveTo(0, 32 + v * 62);
      c.bezierCurveTo(w * 0.32, 16 + v * 62, w * 0.68, 52 + v * 62, w, 28 + v * 62);
      c.stroke();
    }
  }, { repeatX: 6, repeatY: 3 });

  // 2P. Soft Radial Dark Grounded Contact AO Shadow Texture (256x256)
  const aoShadowTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const rg = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0, 'rgba(18, 14, 10, 0.52)');
    rg.addColorStop(0.55, 'rgba(18, 14, 10, 0.26)');
    rg.addColorStop(1, 'rgba(18, 14, 10, 0.0)');
    c.fillStyle = rg;
    c.fillRect(0, 0, w, h);
  });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    opacity: 0.88,
    depthWrite: false
  });

  // ==========================================================================
  // 3. BRIGHT WHITE PROMENADE GALLERY CEILING SOFFIT (y = floorY + 5.14 = 11.14)
  //    Cleanly conceals legacy dark ceiling louvers above POV-20 & matches real photo!
  // ==========================================================================
  {
    const ceilY = floorY + 5.14;
    // Main white plaster ceiling soffit spanning across Gong cha, PUTIEN & Johnny's foreground
    addStatic(new THREE.BoxGeometry(19.6, 0.08, 3.25), whitePlasterMat, -16.8, ceilY + 0.04, -8.10);
    // Recessed white aluminum egg-crate return vent directly above PUTIEN fascia (top-center of POV-20!)
    addStatic(new THREE.PlaneGeometry(1.55, 1.05), eggCrateMat, -17.4, ceilY - 0.004, -7.86, Math.PI / 2, 0, 0);
    // Recessed brushed-silver architectural pin-spot downlights with glowing warm lenses
    const dlRingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16);
    const dlLensGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.025, 14);
    for (const [dx, dz] of [
      [-23.2, -7.45], [-20.4, -7.35], [-14.2, -7.35], [-11.0, -7.55], [-15.8, -7.60], [-19.0, -7.60]
    ]) {
      addStatic(dlRingGeo, brushedSilverMat, dx, ceilY - 0.006, dz);
      addStatic(dlLensGeo, warmUnderLedMat, dx, ceilY - 0.010, dz);
    }
    // Authentic tiny white CCTV security dome camera near PUTIEN's right fascia ceiling edge
    addStatic(new THREE.CylinderGeometry(0.065, 0.075, 0.04, 12), whitePlasterMat, -13.15, ceilY - 0.02, -7.92);
    addStatic(new THREE.SphereGeometry(0.052, 10, 8), charcoalDeepMat, -13.15, ceilY - 0.055, -7.92);
  }

  // ==========================================================================
  // 4. LEFT 25% — GONG CHA 貢茶 (x ∈ [-26.35 .. -21.85]) + CLEAN MATTE-GREY DIVIDING PIER
  // ==========================================================================
  {
    const gcMinX = -26.35;
    const gcMaxX = -21.85;
    const gcW = gcMaxX - gcMinX; // 4.50m
    const gcCX = (gcMinX + gcMaxX) * 0.5; // -24.10

    // 4A. Warm Light-Oak Vertical Timber-Slat Valance (y = 10.22 .. 11.14, z = -8.50)
    addStatic(new THREE.BoxGeometry(gcW, 0.92, 0.88), charcoalDeepMat, gcCX, floorY + 4.68, -8.98);
    const slatCount = 38;
    const slatGeo = new THREE.BoxGeometry(0.064, 0.90, 0.072);
    for (let i = 0; i < slatCount; i++) {
      const sx = gcMinX + 0.08 + (i / (slatCount - 1)) * (gcW - 0.16);
      addStatic(slatGeo, i % 3 === 0 ? lightOakAltMat : lightOakSlatMat, sx, floorY + 4.68, -8.50);
    }
    // Crisp dark horizontal reveal trim between timber slats and Gong cha glass transom
    addStatic(new THREE.BoxGeometry(gcW, 0.05, 0.96), charcoalDeepMat, gcCX, floorY + 4.21, -8.94);

    // 4B. Dark-Charcoal Transom Sign Band (y = 9.24 .. 10.20, zFront = -8.48, swallows legacy cream awning!)
    addStatic(new THREE.BoxGeometry(gcW, 0.96, 1.18), charcoalDeepMat, gcCX, floorY + 3.72, -9.07);
    addStatic(new THREE.PlaneGeometry(gcW - 0.04, 0.92), gongChaSignMat, gcCX, floorY + 3.72, -8.475);
    // Slim dark lower fascia lip + warm recessed counter downlight strip under transom
    addStatic(new THREE.BoxGeometry(gcW, 0.06, 0.12), charcoalDeepMat, gcCX, floorY + 3.24, -8.50);
    addStatic(new THREE.BoxGeometry(gcW - 0.30, 0.03, 0.06), warmUnderLedMat, gcCX, floorY + 3.22, -8.78);

    // 4C. Recessed Barista Backwall & Right Shelf Return Wall (swallows legacy mullions, red counter & cream pilaster!)
    addStatic(new THREE.BoxGeometry(gcW, 3.24, 0.18), charcoalDeepMat, gcCX, floorY + 1.62, -9.96);
    // Clean bright white-tile barista prep backsplash behind counter
    addStatic(new THREE.PlaneGeometry(gcW - 0.72, 1.56), whiteTileTrimMat, gcCX - 0.30, floorY + 1.88, -9.865);
    // Stainless overhead prep shelf + cup stacks
    addStatic(new THREE.BoxGeometry(2.60, 0.05, 0.30), brushedSilverMat, -23.75, floorY + 1.86, -9.72);
    // Right-side dark shelf return wall (x ∈ [-22.50 .. -21.85]) cleanly swallowing legacy cream pilaster & sconce!
    addStatic(new THREE.BoxGeometry(0.66, 3.26, 1.18), charcoalDeepMat, -22.18, floorY + 1.63, -9.62);
    // Neat white bubble-tea cup stacks on right side shelves
    const cupStackGeo = new THREE.CylinderGeometry(0.045, 0.038, 0.24, 10);
    for (let s = 0; s < 3; s++) {
      addStatic(new THREE.BoxGeometry(0.56, 0.035, 0.28), brushedSilverMat, -22.22, floorY + 1.38 + s * 0.42, -9.28);
      for (let cIdx = -1; cIdx <= 1; cIdx++) {
        addStatic(cupStackGeo, whiteQuartzMat, -22.22 + cIdx * 0.14, floorY + 1.52 + s * 0.42, -9.26);
      }
    }

    // 4D. Vibrant Glowing Magenta & Cyan LCD Digital Menu Screens (y = 8.12 .. 9.08, z = -9.42)
    const lcdBezelMat = charcoalDeepMat;
    // Left Magenta LCD (x = -24.48 .. -23.38)
    addStatic(new THREE.BoxGeometry(1.12, 0.94, 0.07), lcdBezelMat, -23.93, floorY + 2.60, -9.46, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.06, 0.88), gongChaMagentaMat, -23.93, floorY + 2.60, -9.42, 0.08, 0, 0);
    // Center Electric-Cyan LCD (x = -23.32 .. -22.25)
    addStatic(new THREE.BoxGeometry(1.10, 0.94, 0.07), lcdBezelMat, -22.78, floorY + 2.60, -9.46, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.04, 0.88), gongChaCyanMat, -22.78, floorY + 2.60, -9.42, 0.08, 0, 0);
    // Slim dark right order-status monitor tucked cleanly against right wall
    addStatic(new THREE.BoxGeometry(0.46, 0.84, 0.07), lcdBezelMat, -22.06, floorY + 2.58, -9.44, 0.08, 0, 0);

    // 4E. Light Natural-Wood Horizontal-Plank Order Counter (y = 6.00 .. 7.10, z = -9.85 .. -9.16)
    const ctrW = 3.24;
    const ctrX = -24.14;
    // Recessed dark matte-black toe-kick plinth
    addStatic(new THREE.BoxGeometry(ctrW - 0.04, 0.12, 0.62), charcoalDeepMat, ctrX, floorY + 0.06, -9.52);
    // Warm natural-oak planked counter cabinet
    addStatic(new THREE.BoxGeometry(ctrW, 0.92, 0.68), gongChaWoodMat, ctrX, floorY + 0.58, -9.50);
    // Crisp satin-white quartz order countertop
    addStatic(new THREE.BoxGeometry(ctrW + 0.08, 0.065, 0.76), whiteQuartzMat, ctrX, floorY + 1.07, -9.48);
    // Brushed-stainless tea-brewing espresso station, POS screen & clear acrylic pickup shield on counter
    addStatic(new THREE.BoxGeometry(0.62, 0.44, 0.42), brushedSilverMat, -24.65, floorY + 1.32, -9.54);
    addStatic(new THREE.BoxGeometry(0.32, 0.24, 0.05), charcoalDeepMat, -23.58, floorY + 1.24, -9.36, -0.32, 0, 0);
    addStatic(new THREE.CylinderGeometry(0.055, 0.055, 0.36, 10), brushedSilverMat, -23.12, floorY + 1.28, -9.50);
    addStatic(new THREE.BoxGeometry(0.76, 0.34, 0.03), clearCurvedGlassMat, -24.05, floorY + 1.28, -9.16);
    // Interior tiled floor behind counter (z = -9.90 .. -9.15)
    addStatic(new THREE.BoxGeometry(gcW, 0.03, 0.90), whiteTileTrimMat, gcCX, floorY + 0.015, -9.55);

    // 4F. CLEAN MATTE-GREY ARCHITECTURAL DIVIDING PIER (x ∈ [-21.85 .. -21.12], y = 6.00 .. 9.92, z = -10.35 .. -8.34)
    // Cleanly conceals PUTIEN's misplaced brown vertical slats & forms the iconic crisp boundary!
    const pierX = -21.485;
    const pierW = 0.73;
    addStatic(new THREE.BoxGeometry(pierW, 3.84, 2.00), matteGreyPierMat, pierX, floorY + 2.00, -9.34);
    // Dark architectural shadow-gap base plinth & top reveal under PUTIEN fascia
    addStatic(new THREE.BoxGeometry(pierW - 0.03, 0.09, 1.96), charcoalDeepMat, pierX, floorY + 0.045, -9.35);
    addStatic(new THREE.BoxGeometry(pierW - 0.02, 0.08, 1.96), charcoalDeepMat, pierX, floorY + 3.92, -9.35);
    // Slim crisp white vertical tile edge reveal where Gong cha meets the grey dividing pier
    addStatic(new THREE.BoxGeometry(0.06, 3.84, 0.96), whiteTileTrimMat, -21.86, floorY + 2.00, -8.84);
  }

  // ==========================================================================
  // 5. CENTER 50% — PUTIEN (LOT G213A): BEVELED DARK FASCIA, 3D WHITE LETTERS,
  //    CONTINUOUS WARM LED STRIP, VIBRANT TURQUOISE PIER & CURVED GLASS DINING HALL
  // ==========================================================================
  {
    // 5A. Beveled Matte Dark-Charcoal PUTIEN Fascia (x ∈ [-21.85 .. -12.50], y = 9.90 .. 11.135, zFront = -8.22)
    // Completely swallows legacy steel canopy, top of old zone-promenade pillar & gold crown trim!
    const fMinX = -21.85;
    const fMaxX = -12.50;
    const fW = fMaxX - fMinX; // 9.35m
    const fCX = (fMinX + fMaxX) * 0.5; // -17.175
    const fH = 1.235;
    const fCY = floorY + 3.90 + fH * 0.5; // 10.5175

    // Main extruded fascia bulkhead
    addStatic(new THREE.BoxGeometry(fW, fH, 2.08), charcoalFasciaMat, fCX, fCY, -9.26);
    // Front high-res panelized charcoal face w/ "LOT G213A" tag on bottom-left
    addStatic(new THREE.PlaneGeometry(fW, fH), putienFasciaFrontMat, fCX, fCY, -8.216);
    // Sculpted beveled lower architectural overhang drip lip
    addStatic(new THREE.BoxGeometry(fW + 0.04, 0.065, 0.14), charcoalDeepMat, fCX, floorY + 3.925, -8.21);
    // Subtle top architectural shadow-reveal bead where fascia meets white ceiling
    addStatic(new THREE.BoxGeometry(fW + 0.04, 0.045, 0.10), charcoalDeepMat, fCX, floorY + 5.12, -8.21);

    // Angled/chamfered right return wing of PUTIEN's dark fascia curving back smoothly toward Johnny's!
    // Spans from (-12.50, -8.22) -> (-12.06, -9.18): length = 1.056m, yaw = -1.14 rad
    const wingLen = 1.06;
    const wingAngle = -Math.atan2(0.96, 0.44); // angles back into -Z as X increases
    addStatic(new THREE.BoxGeometry(wingLen, fH, 0.22), charcoalFasciaMat, -12.28, fCY, -8.70, 0, wingAngle, 0);
    // Fill soffit cap behind angled fascia wing so zero gap leaks upward
    addStatic(new THREE.BoxGeometry(0.60, fH, 1.15), charcoalFasciaMat, -12.38, fCY, -9.22);

    // 5B. Continuous Glowing Warm-White Recessed Under-Fascia LED Strip (Selective Bloom hero!)
    addStatic(new THREE.BoxGeometry(fW - 0.08, 0.042, 0.095), warmUnderLedMat, fCX, floorY + 3.882, -8.30);
    // Continue continuous glowing warm-white LED strip cleanly around the angled right return wing!
    addStatic(new THREE.BoxGeometry(wingLen - 0.06, 0.042, 0.085), warmUnderLedMat, -12.29, floorY + 3.882, -8.72, 0, wingAngle, 0);

    // 5C. Bold 3D Extruded Backlit Pure-White Channel Letters "P U T I E N"
    // Placed authentically across left-center of fascia (x ≈ -21.05 .. -15.35, y = 10.22 .. 10.98)
    const letterHeight = 0.76;
    const letterChars = ['P', 'U', 'T', 'I', 'E', 'N'];
    const letterSpacing = 0.42;
    const extrudeOpts = {
      depth: 0.072,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 1,
      curveSegments: 10
    };
    const letterMats = [pureWhiteSignGlowMat, charcoalDeepMat]; // face 0 = glowing front/back, face 1 = dark charcoal extruded sides
    let curX = -20.88;
    for (const ch of letterChars) {
      const { shape, width } = createPutienLetterShape(THREE, ch, letterHeight);
      const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
      const mesh = new THREE.Mesh(geo, letterMats);
      mesh.position.set(curX, floorY + 4.21, -8.214);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      group.add(mesh);
      curX += width + letterSpacing;
    }

    // 5D. HERO RICH VIBRANT TURQUOISE-TEAL (#1797a8) CLAD FEATURE PIER + RECESSED GREY CYLINDER TOP
    // Cleanly swallows 100% of legacy zone-promenade.js pillar ([-14.76..-13.74], [-9.41..-8.49], y=6..10.26)
    const px = -14.25;
    const pz = -8.93;
    const pw = 1.32; // x ∈ [-14.91 .. -13.59]
    const pd = 1.28; // z ∈ [-9.57 .. -8.29]
    const tealH = 3.50; // y ∈ [6.03 .. 9.53]

    // Recessed dark charcoal base shadow reveal
    addStatic(new THREE.BoxGeometry(pw - 0.04, 0.04, pd - 0.04), charcoalDeepMat, px, floorY + 0.02, pz);
    // Main turquoise pier structural block (left/right cheeks carry matching wave bands!)
    addStatic(
      new THREE.BoxGeometry(pw, tealH, pd),
      [putienPierCheekMat, putienPierCheekMat, putienTealSideMat, putienTealSideMat, putienPierFrontMat, putienTealSideMat],
      px,
      floorY + 0.03 + tealH * 0.5,
      pz
    );
    // Sleek dark-bronze vertical beveled edge trim beads framing the turquoise front slab
    for (const sx of [-pw * 0.5 - 0.008, pw * 0.5 + 0.008]) {
      addStatic(new THREE.BoxGeometry(0.024, tealH + 0.02, 0.045), bronzeTrimMat, px + sx, floorY + 0.03 + tealH * 0.5, pz + pd * 0.5 - 0.01);
    }
    // Thin brushed-bronze top cap frame crowning the turquoise cladding before the grey cylinder
    addStatic(new THREE.BoxGeometry(pw + 0.03, 0.035, pd + 0.03), bronzeTrimMat, px, floorY + 3.545, pz);

    // Recessed Matte-Grey Cylindrical Column Top (y = 9.54 .. 9.94) — radius 0.624m > 0.616m swallows ALL 4 legacy corners!
    addStatic(new THREE.CylinderGeometry(0.624, 0.624, 0.42, 20), greyColumnDrumMat, -14.25, floorY + 3.74, -8.95);
    // Crisp dark architectural shadow collar where grey cylindrical top enters the PUTIEN fascia soffit
    addStatic(new THREE.CylinderGeometry(0.642, 0.642, 0.055, 20), charcoalDeepMat, -14.25, floorY + 3.91, -8.95);

    // 5E. SLIM BRUSHED-SILVER MENU STAND (Left of Turquoise Pier, x = -15.13, z = -9.22)
    // Cleanly encapsulates legacy dark oak lectern at (-15.13, -9.22) — zero duplicate stands!
    const mx = -15.13;
    const mz = -9.22;
    addStatic(new THREE.BoxGeometry(0.56, 0.055, 0.44), brushedSilverMat, mx, floorY + 0.028, mz - 0.02);
    addStatic(new THREE.BoxGeometry(0.11, 1.12, 0.11), brushedSilverMat, mx, floorY + 0.60, mz - 0.02);
    // Crisp beveled brushed-silver angled menu case housing high-res PUTIEN Michelin menu card
    addStatic(new THREE.BoxGeometry(0.68, 0.56, 0.12), brushedSilverMat, mx, floorY + 1.22, mz + 0.02, -0.45, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.60, 0.48), putienMenuCardMat, mx, floorY + 1.255, mz + 0.082, -0.45, 0, 0);

    // 5F. WARM-WOOD PROMO STANDEE / FOOD DISPLAY COUNTER (Right of Turquoise Pier, x = -13.04, z = -8.84)
    const sxP = -13.04;
    const szP = -8.84;
    const swP = 1.00;
    const sdP = 0.48;
    // Recessed dark kick base
    addStatic(new THREE.BoxGeometry(swP - 0.06, 0.08, sdP - 0.06), charcoalDeepMat, sxP, floorY + 0.04, szP);
    // Warm natural-oak vertical-slatted wood display pedestal (y = 6.08 .. 7.12)
    addStatic(new THREE.BoxGeometry(swP - 0.04, 1.04, sdP - 0.04), darkWalnutMat, sxP, floorY + 0.60, szP);
    const pSlatGeo = new THREE.BoxGeometry(0.042, 1.04, 0.032);
    for (let i = 0; i < 15; i++) {
      const slX = sxP - swP * 0.48 + (i / 14) * (swP * 0.96);
      addStatic(pSlatGeo, i % 2 === 0 ? lightOakSlatMat : lightOakAltMat, slX, floorY + 0.60, szP + sdP * 0.5 - 0.01);
    }
    // Side vertical oak slats
    const pSideSlatGeo = new THREE.BoxGeometry(0.032, 1.04, 0.042);
    for (let i = 0; i < 6; i++) {
      const slZ = szP - sdP * 0.42 + (i / 5) * (sdP * 0.84);
      addStatic(pSideSlatGeo, lightOakSlatMat, sxP + swP * 0.5 - 0.01, floorY + 0.60, slZ);
      addStatic(pSideSlatGeo, lightOakSlatMat, sxP - swP * 0.5 + 0.01, floorY + 0.60, slZ);
    }
    // Top warm-oak cap ledge
    addStatic(new THREE.BoxGeometry(swP + 0.04, 0.05, sdP + 0.04), lightOakSlatMat, sxP, floorY + 1.135, szP);
    // Front inset 6-dish culinary photo collage mounted over pedestal slats
    addStatic(new THREE.BoxGeometry(0.76, 0.84, 0.025), whiteQuartzMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.012);
    addStatic(new THREE.PlaneGeometry(0.72, 0.80), promoGridMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.027);

    // Sculpted Upper Shaped Promo Cutout Board ("蛏霸 DUO TOU CLAMS • 8 WAYS TO ENJOY", y = 7.14 .. 7.98)
    const cutShape = new THREE.Shape();
    cutShape.moveTo(-0.48, 0);
    cutShape.lineTo(0.48, 0);
    cutShape.lineTo(0.48, 0.64);
    cutShape.quadraticCurveTo(0.46, 0.84, 0.24, 0.84);
    cutShape.quadraticCurveTo(0, 0.90, -0.24, 0.84);
    cutShape.quadraticCurveTo(-0.46, 0.84, -0.48, 0.64);
    cutShape.closePath();
    const cutGeo = new THREE.ExtrudeGeometry(cutShape, { depth: 0.055, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 8 });
    addStatic(cutGeo, lightOakSlatMat, sxP, floorY + 1.15, szP - 0.03);
    addStatic(new THREE.PlaneGeometry(0.90, 0.80), promoTopMat, sxP, floorY + 1.56, szP + 0.035);

    // 5G. FULL-HEIGHT CURVED WARM-TIMBER MULLIONED GLASS SCREEN (Right Dining Bay, x ∈ [-13.58 .. -12.10])
    // Sweeps in a graceful architectural curve from behind the turquoise pier around to Johnny's!
    const curvePts = [
      [-13.58, -9.16],
      [-13.12, -9.04],
      [-12.66, -9.08],
      [-12.28, -9.28],
      [-12.08, -9.56]
    ];
    const glassH = 3.74;
    const glassBaseY = floorY + 0.14;
    for (let i = 0; i < curvePts.length - 1; i++) {
      const [x1, z1] = curvePts[i];
      const [x2, z2] = curvePts[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const segLen = Math.hypot(dx, dz);
      const midX = (x1 + x2) * 0.5;
      const midZ = (z1 + z2) * 0.5;
      const segYaw = -Math.atan2(dz, dx);

      // Curved glass panel segment
      addStatic(new THREE.PlaneGeometry(segLen, glassH), clearCurvedGlassMat, midX, glassBaseY + glassH * 0.5, midZ, 0, segYaw, 0);
      // Warm-walnut curved bottom kick sill, upper transom rail & top crown beam
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.14, 0.10), warmTimberMullionMat, midX, floorY + 0.07, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.075, 0.095), warmTimberMullionMat, midX, floorY + 3.46, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.10, 0.11), warmTimberMullionMat, midX, floorY + 3.86, midZ, 0, segYaw, 0);
    }
    // Tall sculpted vertical warm-timber mullions at every curve node
    const mullionGeo = new THREE.BoxGeometry(0.085, 3.88, 0.115);
    for (const [mxC, mzC] of curvePts) {
      addStatic(mullionGeo, warmTimberMullionMat, mxC, floorY + 1.94, mzC);
    }

    // 5H. WARMLY LIT CREAM-AND-WOOD PUTIEN DINING HALL, CURVED COVE CEILING & HANGING LANTERN PENDANTS
    // Sculpted Two-Tier Curved Warm-Cream Cove Ceiling (y = 8.96 outer / y = 8.56 inner -> swallows legacy floating oak slats, black cones & door transom!)
    // Outer upper warm-cream plaster soffit directly behind PUTIEN's dark fascia
    addStatic(new THREE.BoxGeometry(9.10, 0.14, 1.55), warmCreamPlasterMat, -16.65, floorY + 3.82, -9.12);
    // Sculpted stepped sweeping warm-cream cove ceiling tier (hides legacy zone-promenade slats y=9.08..10.22 & black cones y=9.21..9.89!)
    addStatic(new THREE.BoxGeometry(9.05, 0.92, 0.96), warmCreamPlasterMat, -16.65, floorY + 3.44, -9.58);
    // Inner dining ceiling tier stepping cleanly over legacy doorTransomBar (y=8.66, z=-10.00)
    addStatic(new THREE.BoxGeometry(9.05, 0.42, 1.72), warmCreamPlasterMat, -16.65, floorY + 2.78, -10.68);
    // Curved luminous warm-gold recessed cove LED strips sweeping gracefully across the cream ceiling!
    addStatic(new THREE.BoxGeometry(6.30, 0.06, 0.10), warmCoveGlowMat, -18.00, floorY + 3.00, -9.08);
    addStatic(new THREE.BoxGeometry(6.30, 0.055, 0.09), warmCoveGlowMat, -18.00, floorY + 2.60, -9.82);
    // Warm pin-spot ceiling downlights inside the open PUTIEN foyer & right curved bay
    const intDlGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.02, 12);
    for (const [lx, lz, ly] of [
      [-20.1, -9.28, floorY + 2.97], [-18.4, -9.28, floorY + 2.97], [-16.6, -9.28, floorY + 2.97],
      [-19.2, -10.35, floorY + 2.56], [-17.4, -10.35, floorY + 2.56], [-15.8, -10.35, floorY + 2.56],
      [-13.0, -9.42, floorY + 2.97], [-12.4, -9.55, floorY + 2.97]
    ]) {
      addStatic(intDlGeo, warmUnderLedMat, lx, ly, lz);
    }

    // Right Curved Glass Bay Interior Backdrop (z = -9.92, hides legacy right slats & black mullions behind!)
    addStatic(new THREE.BoxGeometry(1.75, 3.02, 0.14), warmCreamPlasterMat, -12.88, floorY + 1.51, -9.92);
    // Vertical warm-timber wainscoting slats inside right curved bay
    for (let s = 0; s < 10; s++) {
      addStatic(new THREE.BoxGeometry(0.05, 1.42, 0.05), lightOakSlatMat, -13.62 + s * 0.16, floorY + 0.72, -9.84);
    }
    // Hanging Woven-Bronze & Warm-Glass Cage Lantern Pendants inside Curved Glass Bay & Dining Hall!
    const cordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.56, 6);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.115, 0.095, 0.24, 12);
    const lanternCapGeo = new THREE.CylinderGeometry(0.08, 0.125, 0.05, 12);
    const lanternRingGeo = new THREE.TorusGeometry(0.125, 0.012, 6, 14);
    const lanternSpots = [
      // Right curved glass bay (clearly gleaming through the curved timber mullions!)
      [-13.18, floorY + 2.48, -9.38],
      [-12.68, floorY + 2.60, -9.36],
      [-12.30, floorY + 2.44, -9.54],
      // Main open cream-and-wood dining hall
      [-18.85, floorY + 2.16, -10.65],
      [-17.25, floorY + 2.22, -10.75],
      [-15.75, floorY + 2.16, -10.65]
    ];
    for (const [lx, ly, lz] of lanternSpots) {
      addStatic(cordGeo, charcoalDeepMat, lx, ly + 0.36, lz);
      addStatic(lanternCapGeo, bronzeTrimMat, lx, ly + 0.14, lz);
      addStatic(lanternGlassGeo, lanternBulbMat, lx, ly, lz);
      addStatic(lanternRingGeo, bronzeTrimMat, lx, ly - 0.06, lz, Math.PI / 2, 0, 0);
      addStatic(lanternRingGeo, bronzeTrimMat, lx, ly + 0.06, lz, Math.PI / 2, 0, 0);
    }

    // Left Curved Feature Wall & Backlit Fujian Coastal Display Screen (x ∈ [-21.12 .. -19.22], z = -9.84, masks legacy left mullions!)
    addStatic(new THREE.BoxGeometry(1.94, 3.00, 0.18), darkWalnutMat, -20.16, floorY + 1.50, -9.88);
    // Warm cream upper cove cornice above left dark-wood wall
    addStatic(new THREE.BoxGeometry(1.94, 0.36, 0.24), warmCreamPlasterMat, -20.16, floorY + 2.76, -9.82);
    addStatic(new THREE.BoxGeometry(1.84, 0.04, 0.05), warmCoveGlowMat, -20.16, floorY + 2.57, -9.74);
    // Bright framed coastal Fujian digital display screen inside left dining entrance (matches turn_492_06900s.jpg!)
    addStatic(new THREE.BoxGeometry(1.36, 0.88, 0.06), charcoalDeepMat, -20.16, floorY + 1.82, -9.76);
    addStatic(new THREE.PlaneGeometry(1.28, 0.80), putienScenicMat, -20.16, floorY + 1.82, -9.725);
    // Left curved warm-timber vertical screen louver accent framing entrance
    for (let s = 0; s < 4; s++) {
      addStatic(new THREE.BoxGeometry(0.065, 2.98, 0.10), warmTimberMullionMat, -21.02 + s * 0.22, floorY + 1.49, -9.62 - s * 0.04);
    }

    // Main Warm Cream-and-Wood Open Dining Hall Floor, Rear Louvered Partition, Host Desk & Tables (z = -11.45 .. -9.45)
    addStatic(new THREE.BoxGeometry(7.20, 0.032, 2.15), gongChaWoodMat, -17.55, floorY + 0.016, -10.45);
    // Deep warm-cream & horizontal walnut-louvered rear dining backdrop (z = -11.42, masks legacy red benches behind!)
    addStatic(new THREE.BoxGeometry(6.80, 2.86, 0.14), warmCreamPlasterMat, -17.45, floorY + 1.43, -11.42);
    for (let r = 0; r < 7; r++) {
      addStatic(new THREE.BoxGeometry(4.20, 0.045, 0.07), warmTimberMullionMat, -17.55, floorY + 1.52 + r * 0.14, -11.33);
    }
    // Glowing warm backlit rear cove strip washing the cream dining hall
    addStatic(new THREE.BoxGeometry(6.40, 0.06, 0.08), warmCoveGlowMat, -17.45, floorY + 2.56, -11.32);

    // Sculpted Warm-Walnut Host Reception Desk inside PUTIEN Entrance (x = -16.75, z = -10.22)
    addStatic(new THREE.BoxGeometry(1.36, 1.02, 0.56), darkWalnutMat, -16.75, floorY + 0.53, -10.22);
    addStatic(new THREE.BoxGeometry(1.42, 0.06, 0.62), whiteQuartzMat, -16.75, floorY + 1.07, -10.22);
    addStatic(new THREE.BoxGeometry(1.26, 0.04, 0.05), warmCoveGlowMat, -16.75, floorY + 0.08, -9.93);
    // Warm oak dining tables + cream-cushioned chairs visible deeper inside
    const tblTopGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.05, 16);
    const tblLegGeo = new THREE.CylinderGeometry(0.045, 0.06, 0.72, 10);
    const chairSeatGeo = new THREE.BoxGeometry(0.38, 0.06, 0.38);
    const chairBackGeo = new THREE.BoxGeometry(0.38, 0.42, 0.05);
    for (const [tx, tz] of [[-18.65, -10.72], [-15.85, -10.82], [-12.75, -9.45]]) {
      addStatic(tblTopGeo, lightOakSlatMat, tx, floorY + 0.76, tz);
      addStatic(tblLegGeo, darkWalnutMat, tx, floorY + 0.39, tz);
      // Porcelain bowl centerpiece on table
      addStatic(new THREE.CylinderGeometry(0.11, 0.07, 0.07, 10), whiteQuartzMat, tx, floorY + 0.82, tz);
      for (const side of [-1, 1]) {
        addStatic(chairSeatGeo, warmCreamPlasterMat, tx + side * 0.54, floorY + 0.46, tz);
        addStatic(chairBackGeo, warmTimberMullionMat, tx + side * 0.71, floorY + 0.66, tz, 0, Math.PI / 2, 0);
      }
    }
  }

  // ==========================================================================
  // 6. RIGHT 25% — JOHNNY'S (G215-G216): GREEN FASCIA, DARKER PORTAL SURROUND &
  //    GLOWING NEON-GREEN STEAMING-BOWL ICON (x ∈ [-12.10 .. -7.80])
  // ==========================================================================
  {
    const jMinX = -12.10;
    const jMaxX = -7.80;
    const jW = jMaxX - jMinX; // 4.30m
    const jCX = (jMinX + jMaxX) * 0.5; // -9.95

    // 6A. Clean Bright-White Plaster Upper Bulkhead above Johnny's green fascia (y = 10.68 .. 11.14)
    addStatic(new THREE.BoxGeometry(jW, 0.46, 0.92), whitePlasterMat, jCX, floorY + 4.91, -9.70);

    // 6B. Stepped Emerald/Forest-Green Fascia (y = 9.60 .. 10.68, zFront = -9.24, swallows legacy green/lime bars!)
    addStatic(new THREE.BoxGeometry(jW, 1.08, 1.02), johnnyGreenMat, jCX, floorY + 4.14, -9.75);
    // Bold glowing white "JOHNNY'S" channel lettering cleanly positioned inside the right 20% visible window
    addStatic(new THREE.PlaneGeometry(1.96, 0.62), johnnySignMat, -10.95, floorY + 4.15, -9.234);
    // Crisp dark top & bottom fascia reveal beads
    addStatic(new THREE.BoxGeometry(jW, 0.045, 0.08), charcoalDeepMat, jCX, floorY + 4.68, -9.24);
    addStatic(new THREE.BoxGeometry(jW, 0.055, 0.12), charcoalDeepMat, jCX, floorY + 3.60, -9.24);

    // 6C. Darker Matte-Charcoal Portal Surround (y = 6.00 .. 9.60, zFront = -9.24)
    // Left dark portal pier (x ∈ [-12.10 .. -11.56], swallows legacy Johnny's left brown slats!)
    addStatic(new THREE.BoxGeometry(0.54, 3.60, 0.96), charcoalDeepMat, -11.83, floorY + 1.80, -9.72);
    // Upper dark portal lintel (y = 9.18 .. 9.60)
    addStatic(new THREE.BoxGeometry(jW, 0.42, 0.96), charcoalDeepMat, jCX, floorY + 3.39, -9.72);
    // Crisp "G215-G216" white lot tag on far-left corner of Johnny's dark lintel
    addStatic(new THREE.PlaneGeometry(0.60, 0.16), johnnyLotMat, -11.72, floorY + 3.38, -9.234);

    // Right dark feature pier framing the entrance & mounting the GLOWING GREEN BOWL ICON!
    // Placed at x ∈ [-10.44 .. -9.76] so the neon green bowl icon sits cleanly at sx ≈ 92..95% (unclipped at BOTH fov 64 & 68!)
    addStatic(new THREE.BoxGeometry(0.68, 3.18, 0.96), charcoalDeepMat, -10.10, floorY + 1.59, -9.72);
    // Glowing Neon-Green Steaming-Bowl Icon mounted prominently on the dark feature pier!
    addStatic(new THREE.PlaneGeometry(0.54, 0.54), johnnyBowlMat, -10.12, floorY + 2.40, -9.232);
    // Secondary far-right pier continuing Johnny's storefront cleanly east
    addStatic(new THREE.BoxGeometry(0.50, 3.18, 0.96), charcoalDeepMat, -8.05, floorY + 1.59, -9.72);

    // 6D. Recessed Warm-Lit Johnny's Restaurant Interior (x ∈ [-11.56 .. -10.44], z = -11.65 .. -9.32)
    addStatic(new THREE.BoxGeometry(3.80, 0.10, 2.30), charcoalFasciaMat, -10.10, floorY + 3.16, -10.50);
    // Bright emerald-green interior kitchen/menu header glowing deep inside Johnny's portal
    addStatic(new THREE.BoxGeometry(2.60, 0.44, 0.12), johnnyGreenMat, -10.75, floorY + 2.45, -11.20);
    addStatic(new THREE.BoxGeometry(2.40, 0.05, 0.08), warmCoveGlowMat, -10.75, floorY + 2.20, -11.16);
    // Recessed warm interior wall & pin-spot lights
    addStatic(new THREE.BoxGeometry(3.75, 3.15, 0.14), warmCreamPlasterMat, -10.10, floorY + 1.58, -11.58);
    addStatic(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), warmUnderLedMat, -11.00, floorY + 3.08, -9.90);
    addStatic(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), warmUnderLedMat, -11.00, floorY + 3.08, -10.75);
    // Dark wood host stand inside entrance + authentic crimson-red entrance welcome mat on threshold!
    addStatic(new THREE.BoxGeometry(0.42, 1.06, 0.32), darkWalnutMat, -10.64, floorY + 0.54, -9.75);
    addStatic(new THREE.BoxGeometry(0.50, 0.04, 0.38), lightOakSlatMat, -10.64, floorY + 1.08, -9.75);
    addStatic(new THREE.BoxGeometry(1.06, 0.018, 0.64), redWelcomeMat, -11.00, floorY + 0.036, -9.62);
  }

  // ==========================================================================
  // 7. WARM-IVORY MIRROR-GLOSS MARBLE FLOOR POLISH GLAZE & CRISP CONTACT AO SHADOWS
  //    Sits cleanly above y = floorY + 0.022 planar Reflector (zero Z-fighting, preserves live reflections!)
  // ==========================================================================
  {
    // Subtle translucent warm-ivory satin marble tile sheen (opacity 0.16 lets 84% of live planar Reflector shine through!)
    const floorGlazeMat = new THREE.MeshStandardMaterial({
      color: '#f5ead6',
      map: ivoryMarbleGlazeTex,
      roughness: 0.10,
      metalness: 0.04,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    const floorGlaze = new THREE.Mesh(new THREE.PlaneGeometry(21.0, 5.8), floorGlazeMat);
    floorGlaze.rotation.set(-Math.PI / 2, 0, 0);
    floorGlaze.position.set(-16.8, floorY + 0.026, -6.55);
    floorGlaze.renderOrder = 1;
    floorGlaze.userData.noMerge = true;
    floorGlaze.castShadow = false;
    floorGlaze.receiveShadow = false;
    group.add(floorGlaze);

    // Crisp grounded soft dark AO contact-shadow pads (y = floorY + 0.030, renderOrder = 4)
    const aoGroup = new THREE.Group();
    aoGroup.name = 'POV20_ContactAO';
    aoGroup.userData.noMerge = true;
    const aoPads = [
      // Turquoise-teal PUTIEN hero pier
      [-14.25, -8.86, 1.88, 1.76],
      // Slim brushed-silver menu stand (left of pier)
      [-15.13, -9.20, 0.92, 0.78],
      // Warm-wood promo standee (right of pier)
      [-13.04, -8.82, 1.48, 0.96],
      // Matte-grey dividing pier between Gong cha & PUTIEN
      [-21.48, -8.92, 1.24, 1.68],
      // Gong cha natural-wood counter base toe-kick AO
      [-24.14, -9.28, 3.65, 0.96],
      // PUTIEN curved timber-mullioned glass bay sill AO
      [-12.68, -9.14, 1.75, 0.76],
      // Johnny's dark portal piers AO
      [-11.83, -9.34, 0.96, 0.88],
      [-10.10, -9.34, 1.05, 0.88]
    ];
    const unitQuadGeo = new THREE.PlaneGeometry(1, 1);
    for (const [ax, az, aw, ad] of aoPads) {
      const ao = new THREE.Mesh(unitQuadGeo, aoShadowMat);
      ao.position.set(ax, floorY + 0.030, az);
      ao.rotation.set(-Math.PI / 2, 0, 0);
      ao.scale.set(aw, ad, 1);
      ao.renderOrder = 4;
      ao.userData.noMerge = true;
      ao.castShadow = false;
      ao.receiveShadow = false;
      aoGroup.add(ao);
    }
    group.add(aoGroup);
  }

  return { group };
}
