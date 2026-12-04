// ============================================================================
// FIDELITY HERO SCENE MODULE — POV-20 (GF PROMENADE: PUTIEN G213A, GONG CHA & JOHNNY'S)
// Round-29 Phase 4 Convergence Polish — Photo-matched to turn_492_06900s.jpg & Locked Cam:
//   floor: 1 (y = 6.0), x: -17.6, z: -2.5, yaw: -0.04, pitch: 0.02
// Strictly additive & self-contained: encapsulates all legacy GF Promenade blades,
// waiting chairs, lectern, pillar & soffit louvers while preserving live Reflector (y=6.022).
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
function createPutienLetterShape(THREE, ch, h = 0.74) {
  const s = h * 0.178;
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
    color: '#f5ead6',
    emissive: '#ffedd0',
    emissiveIntensity: 0.40,
    roughness: 0.46,
    metalness: 0.02
  });
  const warmCreamSoftGlowMat = new THREE.MeshStandardMaterial({
    color: '#faf0dc',
    emissive: '#ffe9be',
    emissiveIntensity: 0.52,
    roughness: 0.44,
    metalness: 0.02
  });
  const charcoalFasciaMat = new THREE.MeshStandardMaterial({
    color: '#2c3036',
    roughness: 0.50,
    metalness: 0.22
  });
  const charcoalDeepMat = new THREE.MeshStandardMaterial({
    color: '#1b1e23',
    roughness: 0.44,
    metalness: 0.30
  });

  // High-res troweled architectural concrete-plaster matte-grey pier texture w/ warm top bounce & base AO fade
  const matteGreyPierTex = makeCanvasTexture(THREE, 512, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, '#b5b2ac'); // warm soft light wash from PUTIEN under-fascia LED!
    g.addColorStop(0.14, '#9c9fa4');
    g.addColorStop(0.55, '#8f949a');
    g.addColorStop(0.90, '#7d8289');
    g.addColorStop(1.00, '#696e75');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle horizontal edge lighting to round beveled architectural stone pier
    const hShade = c.createLinearGradient(0, 0, w, 0);
    hShade.addColorStop(0.00, 'rgba(20,24,28,0.22)');
    hShade.addColorStop(0.10, 'rgba(255,255,255,0.08)');
    hShade.addColorStop(0.50, 'rgba(255,255,255,0.00)');
    hShade.addColorStop(0.90, 'rgba(255,255,255,0.05)');
    hShade.addColorStop(1.00, 'rgba(20,24,28,0.24)');
    c.fillStyle = hShade;
    c.fillRect(0, 0, w, h);

    // Soft Venetian/mineral plaster mottling clouds
    for (let i = 0; i < 42; i++) {
      const cx = ((i * 113 + 37) % w);
      const cy = ((i * 227 + 61) % h);
      const r = 32 + (i % 5) * 22;
      const rg = c.createRadialGradient(cx, cy, 4, cx, cy, r);
      const isLight = i % 2 === 0;
      rg.addColorStop(0, isLight ? 'rgba(255,252,245,0.055)' : 'rgba(30,34,40,0.05)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = rg;
      c.fillRect(cx - r, cy - r, r * 2, r * 2);
    }

    // Fine mineral speckle & 3 crisp architectural plaster reveal joints
    c.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 1100; i++) {
      c.fillRect((i * 89) % w, (i * 173) % h, 2, 2);
    }
    for (const frac of [0.26, 0.52, 0.78]) {
      const jy = Math.round(h * frac);
      c.fillStyle = 'rgba(18,22,28,0.22)';
      c.fillRect(0, jy, w, 3);
      c.fillStyle = 'rgba(255,255,255,0.12)';
      c.fillRect(0, jy + 3, w, 2);
    }
  });
  const matteGreyPierMat = new THREE.MeshStandardMaterial({
    color: '#a3a7ad',
    map: matteGreyPierTex,
    roughness: 0.58,
    metalness: 0.06
  });
  const matteGreyBevelMat = new THREE.MeshStandardMaterial({
    color: '#888d94',
    roughness: 0.54,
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
    color: '#cca678',
    roughness: 0.46,
    metalness: 0.04
  });
  const lightOakAltMat = new THREE.MeshStandardMaterial({
    color: '#bd9666',
    roughness: 0.48,
    metalness: 0.04
  });
  const warmTimberMullionMat = new THREE.MeshStandardMaterial({
    color: '#7c4f29',
    roughness: 0.40,
    metalness: 0.06
  });
  const warmHoneyTeakMat = new THREE.MeshStandardMaterial({
    color: '#936236',
    roughness: 0.42,
    metalness: 0.05
  });
  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: '#4c301b',
    roughness: 0.44,
    metalness: 0.06
  });
  const brushedSilverMat = new THREE.MeshStandardMaterial({
    color: '#dce2e8',
    roughness: 0.20,
    metalness: 0.88
  });
  const brushedBrassMat = new THREE.MeshStandardMaterial({
    color: '#cfa85c',
    roughness: 0.26,
    metalness: 0.82
  });
  const bronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#5c4b3a',
    roughness: 0.32,
    metalness: 0.72
  });
  const whiteQuartzMat = new THREE.MeshStandardMaterial({
    color: '#f7f4ee',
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
    emissive: '#ffefc2',
    emissiveIntensity: 1.85,
    roughness: 0.14
  });
  const warmCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff8e8',
    emissive: '#ffe3a2',
    emissiveIntensity: 1.58,
    roughness: 0.18
  });
  const pureWhiteSignGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffef8',
    emissiveIntensity: 1.58,
    roughness: 0.16
  });
  const lanternBulbMat = new THREE.MeshStandardMaterial({
    color: '#fff6dc',
    emissive: '#ffd278',
    emissiveIntensity: 1.66,
    roughness: 0.20
  });
  const clearCurvedGlassMat = new THREE.MeshStandardMaterial({
    color: '#eef7fa',
    roughness: 0.07,
    metalness: 0.16,
    transparent: true,
    opacity: 0.21,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const redWelcomeMat = new THREE.MeshStandardMaterial({
    color: '#9f1d24',
    roughness: 0.88,
    metalness: 0.02
  });
  const foliageGreenMat = new THREE.MeshStandardMaterial({
    color: '#2e6a3c',
    roughness: 0.68,
    metalness: 0.02
  });

  // ==========================================================================
  // 2. PROCEDURAL HIGH-RES CANVAS2D TEXTURES (ALL { willReadFrequently: true })
  // ==========================================================================

  // 2A. PUTIEN Beveled Matte Dark-Charcoal Fascia Texture w/ CRISP UNCROPPED "LOT G213A" left tag
  const putienFasciaTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#363b42');
    g.addColorStop(0.58, '#2b2f36');
    g.addColorStop(0.88, '#24282e');
    g.addColorStop(1.0, '#302d28'); // subtle warm underside light bounce!
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle vertical composite aluminum panel joints
    c.fillStyle = 'rgba(0,0,0,0.28)';
    for (let sx = 128; sx < w; sx += 128) {
      c.fillRect(sx, 0, 2, h);
    }
    // Lower architectural groove line cleanly BELOW LOT G213A
    c.fillStyle = 'rgba(0,0,0,0.48)';
    c.fillRect(0, h - 22, w, 4);
    c.fillStyle = 'rgba(255,244,218,0.14)';
    c.fillRect(0, h - 18, w, 2);
    // Crisp, uncropped "LOT G213A" tag raised cleanly to h - 48 (y ≈ 10.12m, 100% clear of lower lip & 'P'!)
    c.fillStyle = '#dfe4ec';
    c.font = '800 28px "Montserrat", "Inter", "Segoe UI", sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('LOT G213A', 18, h - 46);
  });
  const putienFasciaFrontMat = new THREE.MeshStandardMaterial({
    map: putienFasciaTex,
    roughness: 0.48,
    metalness: 0.22
  });

  // 2B. HERO TURQUOISE-TEAL (#1797a8) PIER CALLIGRAPHY TEXTURE + SELECTIVE GOLD EMISSIVE MAP
  function drawPutienTealPier(c, w, h, emissiveOnly) {
    if (emissiveOnly) {
      c.fillStyle = '#072227';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1db4c8');
      bg.addColorStop(0.28, '#1797a8');
      bg.addColorStop(0.75, '#138595');
      bg.addColorStop(1, '#0f6f7d');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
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

    c.shadowBlur = 0;
    if (!emissiveOnly) {
      c.fillStyle = '#c82829';
      roundRectPath(c, w * 0.73, h * 0.44, 48, 48, 5);
      c.fill();
      c.fillStyle = '#fff5e6';
      c.font = '700 26px "KaiTi", "SimSun", serif';
      c.fillText('味', w * 0.73 + 24, h * 0.44 + 25);
    }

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
    emissiveIntensity: 1.30,
    roughness: 0.32,
    metalness: 0.08
  });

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
    c.fillStyle = '#1797a8';
    c.fillRect(18, 18, w - 36, 98);
    c.fillStyle = '#fde047';
    c.font = '700 44px "KaiTi", "Noto Serif SC", serif';
    c.textAlign = 'center';
    c.fillText('莆田  PUTIEN', w * 0.5, 68);
    c.fillStyle = '#e0f7fa';
    c.font = '600 18px "Montserrat", "Inter", sans-serif';
    c.fillText('MICHELIN ONE-STAR  •  FUJIAN CUISINE', w * 0.5, 100);

    c.fillStyle = '#1e293b';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    c.fillText('PLEASE WAIT TO BE SEATED', w * 0.5, 152);
    c.fillStyle = '#1797a8';
    c.fillRect(116, 170, w - 232, 3);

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
      c.fillStyle = '#15803d';
      c.fillRect(cxP - 6, cyP - 5, 8, 5);
      c.fillRect(cxP + 4, cyP + 3, 7, 4);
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

    c.fillStyle = '#b91c1c';
    roundRectPath(c, 42, 26, w - 84, 58, 28);
    c.fill();
    c.fillStyle = '#fef08a';
    c.font = '800 26px "Microsoft YaHei", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('福建哆头蛏节  •  DUO TOU CLAMS', w * 0.5, 56);

    c.fillStyle = '#5c2d0c';
    c.font = '900 164px "STKaiti", "KaiTi", "Microsoft YaHei", serif';
    c.fillText('蛏霸', w * 0.5 + 4, 210 + 5);
    const titleG = c.createLinearGradient(0, 110, 0, 290);
    titleG.addColorStop(0, '#fff7d6');
    titleG.addColorStop(0.45, '#d97706');
    titleG.addColorStop(1, '#7c2d12');
    c.fillStyle = titleG;
    c.fillText('蛏霸', w * 0.5, 210);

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
      c.fillStyle = '#fffbeb';
      for (let k = -2; k <= 2; k++) {
        c.fillRect(cxP + k * 22 - 8, 352 + (k % 2) * 8, 16, 8);
      }
      c.fillStyle = '#16a34a';
      c.fillRect(cxP - 22, 344, 14, 6);
      c.fillRect(cxP + 10, 364, 16, 6);
    }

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
    emissiveIntensity: 0.38,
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
      c.fillStyle = 'rgba(0,0,0,0.12)';
      c.beginPath();
      c.arc(cx + 4, cy + 6, 62, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(cx, cy, 60, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#d6cfc2';
      c.lineWidth = 3;
      c.stroke();
      const dg = c.createRadialGradient(cx - 12, cy - 12, 8, cx, cy, 46);
      dg.addColorStop(0, '#fde68a');
      dg.addColorStop(0.5, platePalette[i]);
      dg.addColorStop(1, '#451a03');
      c.fillStyle = dg;
      c.beginPath();
      c.arc(cx, cy, 46, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#22c55e';
      c.fillRect(cx - 14, cy - 8, 12, 5);
      c.fillStyle = '#ef4444';
      c.fillRect(cx + 6, cy + 4, 10, 6);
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
    emissiveIntensity: 0.24,
    roughness: 0.32
  });

  // 2F. PUTIEN Editorial Culinary Lightbox (replaces cartoon sky ovals w/ moody studio Fujian banquet photography!)
  const putienGalleryTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const bg = c.createRadialGradient(w * 0.45, h * 0.48, 24, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, '#3a2b20');
    bg.addColorStop(0.6, '#231913');
    bg.addColorStop(1, '#120d0a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Warm tabletop bokeh highlight & brushed dark slate surface
    const tableG = c.createLinearGradient(0, h * 0.58, 0, h);
    tableG.addColorStop(0, '#2e2219');
    tableG.addColorStop(1, '#1a120d');
    c.fillStyle = tableG;
    c.fillRect(0, h * 0.58, w, h * 0.42);

    // Subtle warm Michelin studio rim glow behind centerpiece porcelain bowl
    const halo = c.createRadialGradient(w * 0.36, h * 0.52, 10, w * 0.36, h * 0.52, 130);
    halo.addColorStop(0, 'rgba(253, 224, 148, 0.36)');
    halo.addColorStop(1, 'rgba(253, 224, 148, 0)');
    c.fillStyle = halo;
    c.fillRect(0, 0, w, h);

    // Centerpiece ceramic bowl of golden Putian Lor Mee & seafood
    c.fillStyle = 'rgba(0,0,0,0.45)';
    c.beginPath();
    c.ellipse(186, 226, 98, 26, 0, 0, Math.PI * 2);
    c.fill();
    const bowlG = c.createLinearGradient(96, 165, 276, 225);
    bowlG.addColorStop(0, '#f8f5ef');
    bowlG.addColorStop(0.6, '#dfd8cc');
    bowlG.addColorStop(1, '#a89f91');
    c.fillStyle = bowlG;
    c.beginPath();
    c.ellipse(186, 186, 92, 46, 0, 0, Math.PI);
    c.closePath();
    c.fill();
    const soupG = c.createRadialGradient(170, 174, 10, 186, 182, 82);
    soupG.addColorStop(0, '#fef3c7');
    soupG.addColorStop(0.55, '#e7c894');
    soupG.addColorStop(1, '#a16207');
    c.fillStyle = soupG;
    c.beginPath();
    c.ellipse(186, 182, 86, 28, 0, 0, Math.PI * 2);
    c.fill();
    // Prawn & clam accents inside bowl
    c.fillStyle = '#ea580c';
    c.beginPath();
    c.ellipse(156, 180, 18, 9, -0.3, 0, Math.PI * 2);
    c.ellipse(212, 184, 16, 8, 0.4, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#15803d';
    c.fillRect(178, 174, 16, 6);
    c.fillRect(194, 184, 12, 5);

    // Delicate rising warm steam wisps
    c.strokeStyle = 'rgba(255, 248, 232, 0.24)';
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (const sx of [154, 186, 214]) {
      c.beginPath();
      c.moveTo(sx, 148);
      c.bezierCurveTo(sx - 12, 118, sx + 12, 92, sx - 4, 62);
      c.stroke();
    }

    // Editorial gold typography right panel
    c.textAlign = 'left';
    c.fillStyle = '#fde68a';
    c.font = '700 42px "STKaiti", "KaiTi", "Noto Serif SC", serif';
    c.fillText('莆田福建菜', 302, 104);
    c.fillStyle = '#1797a8';
    c.fillRect(302, 124, 152, 3);
    c.fillStyle = '#f8f5ef';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    c.fillText('PUTIEN', 302, 160);
    c.fillStyle = '#d6c8b4';
    c.font = '500 15px "Inter", sans-serif';
    c.fillText('MICHELIN ONE-STAR', 302, 188);
    c.fillText('PURE FUJIAN FLAVOURS', 302, 212);
    c.fillStyle = '#c82829';
    roundRectPath(c, 302, 234, 134, 30, 5);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.font = '700 14px "Inter", sans-serif';
    c.fillText('★  EST. 2000', 318, 254);

    // Thin brushed gold inner frame
    c.strokeStyle = 'rgba(207, 168, 92, 0.55)';
    c.lineWidth = 3;
    c.strokeRect(10, 10, w - 20, h - 20);
  });
  const putienGalleryMat = new THREE.MeshStandardMaterial({
    map: putienGalleryTex,
    emissive: '#fff2d8',
    emissiveMap: putienGalleryTex,
    emissiveIntensity: 0.72,
    roughness: 0.20
  });

  // 2G. PUTIEN Warm Fluted Wood Interior Paneling Texture (512x512)
  const putienWoodPanelTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#9c6c3e');
    bg.addColorStop(0.5, '#86582f');
    bg.addColorStop(1, '#6c4422');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const slats = 24;
    const sw = w / slats;
    for (let i = 0; i < slats; i++) {
      const x = i * sw;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,235,205,0.08)' : 'rgba(28,16,8,0.08)';
      c.fillRect(x, 0, sw, h);
      c.fillStyle = 'rgba(30,16,6,0.38)';
      c.fillRect(x, 0, 3, h);
      c.fillStyle = 'rgba(255,238,210,0.12)';
      c.fillRect(x + 3, 0, 2, h);
    }
  });
  const putienWoodPanelMat = new THREE.MeshStandardMaterial({
    map: putienWoodPanelTex,
    roughness: 0.44,
    metalness: 0.05
  });

  // 2H. GONG CHA Hero Transom Fascia ("Gong cha" crisp white + glowing crimson-red "貢茶" — ZERO slicing bar!)
  function drawGongChaSign(c, w, h, emissiveOnly) {
    c.fillStyle = emissiveOnly ? '#000000' : '#181a1e';
    c.fillRect(0, 0, w, h);
    if (!emissiveOnly) {
      const gl = c.createLinearGradient(0, 0, 0, h);
      gl.addColorStop(0, '#242830');
      gl.addColorStop(0.5, '#17191e');
      gl.addColorStop(1, '#111317');
      c.fillStyle = gl;
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.07)';
      c.fillRect(0, 0, w, 10);
      // Clean slim left framing mullion strictly WELL LEFT of 'G' (zero bar anywhere near 'Gong cha 貢茶'!)
      c.fillStyle = '#0c0d10';
      c.fillRect(Math.round(w * 0.56), 0, 6, h);
      // Small lot badge cleanly above right margin
      c.fillStyle = '#b4bcc6';
      c.font = '700 17px "Inter", sans-serif';
      c.textAlign = 'right';
      c.fillText('LOT G213B', w - 16, 26);
    }

    c.textAlign = 'left';
    c.textBaseline = 'middle';
    const textY = h * 0.56;

    // White glowing serif "Gong cha" (starts at u=0.608 -> sx=+4.0% at FOV 68, +0.3% at FOV 64!)
    c.save();
    c.shadowColor = 'rgba(255, 255, 255, 0.90)';
    c.shadowBlur = emissiveOnly ? 22 : 10;
    c.fillStyle = '#ffffff';
    c.font = '700 58px "Georgia", "Times New Roman", "Noto Serif", serif';
    c.fillText('Gong cha', w * 0.608, textY);
    c.restore();

    // Glowing Crimson-Red Traditional "貢茶" (completely clear of any vertical bar!)
    c.save();
    c.shadowColor = 'rgba(239, 35, 60, 0.98)';
    c.shadowBlur = emissiveOnly ? 26 : 14;
    c.fillStyle = emissiveOnly ? '#ff2a44' : '#e6192e';
    c.font = '900 56px "STKaiti", "KaiTi", "Noto Serif SC", "Microsoft YaHei", serif';
    c.fillText('貢茶', w * 0.870, textY + 2);
    c.restore();
  }
  const gongChaSignColorTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => drawGongChaSign(c, w, h, false));
  const gongChaSignEmissiveTex = makeCanvasTexture(THREE, 1024, 256, (c, w, h) => drawGongChaSign(c, w, h, true));
  const gongChaSignMat = new THREE.MeshStandardMaterial({
    map: gongChaSignColorTex,
    emissive: '#ffffff',
    emissiveMap: gongChaSignEmissiveTex,
    emissiveIntensity: 1.52,
    roughness: 0.22,
    metalness: 0.14
  });

  // 2I. GONG CHA Vibrant Glowing Magenta LCD Menu Screen (512x320)
  const gongChaMagentaTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#ec1c79');
    g.addColorStop(0.55, '#c2186e');
    g.addColorStop(1, '#7c1055');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255, 180, 220, 0.26)';
    c.beginPath();
    c.arc(130, 175, 92, 0, Math.PI * 2);
    c.arc(390, 120, 74, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fde047';
    roundRectPath(c, 24, 20, 236, 40, 18);
    c.fill();
    c.fillStyle = '#831843';
    c.font = '900 20px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('SEASONAL BERRY SERIES', 142, 41);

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
      c.fillStyle = '#29150b';
      for (let p = -14; p <= 14; p += 10) {
        c.beginPath();
        c.arc(cx + p, 242, 4.5, 0, Math.PI * 2);
        c.fill();
      }
      c.strokeStyle = '#ffffff';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(cx, 122, 34, Math.PI, 0);
      c.stroke();
      c.fillStyle = '#ef4444';
      c.fillRect(cx + 6, 76, 8, 56);
    }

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
    emissiveIntensity: 1.34,
    roughness: 0.14
  });

  // 2J. GONG CHA Vibrant Glowing Cyan LCD Menu Screen (512x320)
  const gongChaCyanTex = makeCanvasTexture(THREE, 512, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#5ee7ff');
    g.addColorStop(0.52, '#22d3ee');
    g.addColorStop(1, '#0891b2');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    c.fillStyle = 'rgba(8, 47, 73, 0.85)';
    c.fillRect(16, 16, w - 32, 48);
    c.fillStyle = '#ffffff';
    c.font = '800 24px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('SIGNATURE MILK FOAM & BREWED TEA', w * 0.5, 40);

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

  // 2K. GONG CHA Natural Light-Oak Wood Counter Planks (512x256)
  const gongChaWoodTex = makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#d8b282');
    bg.addColorStop(0.5, '#cca270');
    bg.addColorStop(1, '#bd915f');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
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

  // 2L. JOHNNY'S Emerald Fascia with Bold Glowing White "JOHNNY'S" Letters (512x160)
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
    c.shadowColor = 'rgba(255,255,255,0.92)';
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
    emissiveIntensity: 1.54,
    roughness: 0.26,
    metalness: 0.08
  });

  // 2M. JOHNNY'S Glowing Neon-Green Steaming-Bowl Icon on Darker Portal Surround (256x256)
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

    c.beginPath();
    c.moveTo(42, 128);
    c.lineTo(214, 128);
    c.stroke();
    c.beginPath();
    c.arc(128, 128, 80, 0.06 * Math.PI, 0.94 * Math.PI);
    c.stroke();
    c.beginPath();
    c.moveTo(92, 214);
    c.lineTo(164, 214);
    c.stroke();
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(148, 122);
    c.lineTo(222, 66);
    c.moveTo(168, 122);
    c.lineTo(230, 86);
    c.stroke();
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

  // 2N. JOHNNY'S Dark Lintel "G215-G216" Crisp Tag (256x64)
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

  // 2O. Crisp White Egg-Crate Return Grille Texture for Promenade Ceiling (256x256)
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

  // 2P. Warm-Ivory Mirror-Gloss Marble Tile Sheen Overlay (preserves live planar Reflector!)
  const ivoryMarbleGlazeTex = makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f3e7d1';
    c.fillRect(0, 0, w, h);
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

  // 2Q. Soft Radial Dark Grounded Contact AO Shadow Texture (256x256)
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

  // 2R. Soft Warm Under-Fascia Emissive Glow Halo Gradient (soft downward wash onto cream soffit & pier!)
  const warmGlowWashTex = makeCanvasTexture(THREE, 256, 64, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255, 240, 198, 0.82)');
    g.addColorStop(0.45, 'rgba(255, 232, 178, 0.34)');
    g.addColorStop(1, 'rgba(255, 224, 160, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const warmGlowWashMat = new THREE.MeshBasicMaterial({
    map: warmGlowWashTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // 2S. Glowing POS Touchscreen UI Texture for PUTIEN Host Desk & Gong Cha Counter (128x128)
  const posScreenTex = makeCanvasTexture(THREE, 128, 128, (c, w, h) => {
    c.fillStyle = '#0f172a';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1797a8';
    c.fillRect(6, 6, w - 12, 22);
    c.fillStyle = '#fde68a';
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 3; col++) {
        c.fillStyle = (r + col) % 2 === 0 ? '#1e3a5f' : '#254a73';
        c.fillRect(8 + col * 38, 36 + r * 28, 32, 22);
      }
    }
  });
  const posScreenMat = new THREE.MeshStandardMaterial({
    map: posScreenTex,
    emissive: '#ffffff',
    emissiveMap: posScreenTex,
    emissiveIntensity: 1.05,
    roughness: 0.16
  });

  // ==========================================================================
  // 3. BRIGHT WHITE PROMENADE GALLERY CEILING SOFFIT (y = floorY + 5.14 = 11.14)
  // ==========================================================================
  {
    const ceilY = floorY + 5.14;
    addStatic(new THREE.BoxGeometry(19.6, 0.08, 3.25), whitePlasterMat, -16.8, ceilY + 0.04, -8.10);
    addStatic(new THREE.PlaneGeometry(1.55, 1.05), eggCrateMat, -17.4, ceilY - 0.004, -7.86, Math.PI / 2, 0, 0);
    const dlRingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16);
    const dlLensGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.025, 14);
    for (const [dx, dz] of [
      [-23.2, -7.45], [-20.4, -7.35], [-14.2, -7.35], [-11.0, -7.55], [-15.8, -7.60], [-19.0, -7.60]
    ]) {
      addStatic(dlRingGeo, brushedSilverMat, dx, ceilY - 0.006, dz);
      addStatic(dlLensGeo, warmUnderLedMat, dx, ceilY - 0.010, dz);
    }
    addStatic(new THREE.CylinderGeometry(0.065, 0.075, 0.04, 12), whitePlasterMat, -13.15, ceilY - 0.02, -7.92);
    addStatic(new THREE.SphereGeometry(0.052, 10, 8), charcoalDeepMat, -13.15, ceilY - 0.055, -7.92);
  }

  // ==========================================================================
  // 4. LEFT 25% — GONG CHA 貢茶 (x ∈ [-26.35 .. -21.85]) + BEVELED MATTE-GREY DIVIDING PIER
  // ==========================================================================
  {
    const gcMinX = -26.35;
    const gcMaxX = -21.85;
    const gcW = gcMaxX - gcMinX; // 4.50m
    const gcCX = (gcMinX + gcMaxX) * 0.5; // -24.10

    // 4A. Warm Light-Oak Vertical Timber-Slat Valance (z = -8.37, cleanly forward of legacy blade -8.44!)
    addStatic(new THREE.BoxGeometry(gcW, 0.92, 1.02), charcoalDeepMat, gcCX, floorY + 4.68, -8.92);
    const slatCount = 38;
    const slatGeo = new THREE.BoxGeometry(0.064, 0.90, 0.072);
    for (let i = 0; i < slatCount; i++) {
      const sx = gcMinX + 0.08 + (i / (slatCount - 1)) * (gcW - 0.16);
      addStatic(slatGeo, i % 3 === 0 ? lightOakAltMat : lightOakSlatMat, sx, floorY + 4.68, -8.37);
    }
    addStatic(new THREE.BoxGeometry(gcW, 0.05, 1.06), charcoalDeepMat, gcCX, floorY + 4.21, -8.88);

    // 4B. Dark-Charcoal Transom Sign Band (zFront = -8.35 -> 9cm PROUD of PUTIEN legacy blade -8.44, ZERO slicing!)
    addStatic(new THREE.BoxGeometry(gcW, 0.96, 1.32), charcoalDeepMat, gcCX, floorY + 3.72, -9.01);
    addStatic(new THREE.PlaneGeometry(gcW - 0.04, 0.92), gongChaSignMat, gcCX, floorY + 3.72, -8.346);
    // Slim dark lower fascia lip + bright warm recessed task LED strip bathing the counter!
    addStatic(new THREE.BoxGeometry(gcW, 0.06, 0.12), charcoalDeepMat, gcCX, floorY + 3.24, -8.38);
    addStatic(new THREE.BoxGeometry(gcW - 0.26, 0.036, 0.08), warmUnderLedMat, gcCX, floorY + 3.22, -8.76);
    addStatic(new THREE.BoxGeometry(gcW - 0.50, 0.032, 0.06), warmCoveGlowMat, gcCX, floorY + 3.22, -9.35);

    // 4C. Recessed Barista Backwall, Bright Task-Lit White Tile Wall & Right Cup-Storage Shelf Wall
    addStatic(new THREE.BoxGeometry(gcW, 3.24, 0.18), charcoalDeepMat, gcCX, floorY + 1.62, -9.96);
    addStatic(new THREE.PlaneGeometry(gcW - 0.72, 1.72), whiteTileTrimMat, gcCX - 0.30, floorY + 1.94, -9.865);
    // Stainless overhead prep shelf w/ glowing warm under-shelf task LED bar + syrup bottles & tea canisters!
    addStatic(new THREE.BoxGeometry(2.85, 0.05, 0.30), brushedSilverMat, -23.85, floorY + 1.88, -9.72);
    addStatic(new THREE.BoxGeometry(2.75, 0.025, 0.045), warmUnderLedMat, -23.85, floorY + 1.845, -9.62);
    const canisterGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10);
    for (let k = 0; k < 6; k++) {
      addStatic(canisterGeo, k % 2 === 0 ? brushedSilverMat : redWelcomeMat, -24.85 + k * 0.34, floorY + 2.02, -9.70);
    }

    // Right-side dark shelf return wall (swallows legacy cream pilaster & sconce!) w/ neat cup stacks
    addStatic(new THREE.BoxGeometry(0.66, 3.26, 1.18), charcoalDeepMat, -22.18, floorY + 1.63, -9.62);
    const cupStackGeo = new THREE.CylinderGeometry(0.045, 0.038, 0.28, 10);
    for (let s = 0; s < 3; s++) {
      addStatic(new THREE.BoxGeometry(0.56, 0.035, 0.28), brushedSilverMat, -22.22, floorY + 1.38 + s * 0.42, -9.28);
      for (let cIdx = -1; cIdx <= 1; cIdx++) {
        addStatic(cupStackGeo, whiteQuartzMat, -22.22 + cIdx * 0.14, floorY + 1.54 + s * 0.42, -9.26);
      }
    }

    // 4D. Vibrant Glowing Magenta & Cyan LCD Digital Menu Screens (y = 8.12 .. 9.08, z = -9.42)
    addStatic(new THREE.BoxGeometry(1.12, 0.94, 0.07), charcoalDeepMat, -23.93, floorY + 2.60, -9.46, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.06, 0.88), gongChaMagentaMat, -23.93, floorY + 2.60, -9.42, 0.08, 0, 0);
    addStatic(new THREE.BoxGeometry(1.10, 0.94, 0.07), charcoalDeepMat, -22.78, floorY + 2.60, -9.46, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.04, 0.88), gongChaCyanMat, -22.78, floorY + 2.60, -9.42, 0.08, 0, 0);
    addStatic(new THREE.BoxGeometry(0.46, 0.84, 0.07), charcoalDeepMat, -22.06, floorY + 2.58, -9.44, 0.08, 0, 0);

    // 4E. Light Natural-Wood Order Counter DRESSED w/ Tea-Shakers, Brew Urns, POS, Cup Stacks & Acrylic Shield
    const ctrW = 3.28;
    const ctrX = -24.16;
    addStatic(new THREE.BoxGeometry(ctrW - 0.04, 0.12, 0.62), charcoalDeepMat, ctrX, floorY + 0.06, -9.52);
    addStatic(new THREE.BoxGeometry(ctrW, 0.92, 0.68), gongChaWoodMat, ctrX, floorY + 0.58, -9.50);
    addStatic(new THREE.BoxGeometry(ctrW + 0.08, 0.065, 0.76), whiteQuartzMat, ctrX, floorY + 1.07, -9.48);

    // Brushed-stainless double-head bubble-tea shaker machine (left counter)
    addStatic(new THREE.BoxGeometry(0.48, 0.44, 0.36), brushedSilverMat, -24.68, floorY + 1.32, -9.52);
    addStatic(new THREE.CylinderGeometry(0.06, 0.055, 0.24, 10), charcoalDeepMat, -24.78, floorY + 1.44, -9.36);
    addStatic(new THREE.CylinderGeometry(0.06, 0.055, 0.24, 10), charcoalDeepMat, -24.58, floorY + 1.44, -9.36);
    // Twin thermal stainless brewed-tea urn barrels w/ black lids & tap spigots
    const urnGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.46, 12);
    const urnLidGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 12);
    for (const ux of [-24.12, -23.82]) {
      addStatic(urnGeo, brushedSilverMat, ux, floorY + 1.33, -9.58);
      addStatic(urnLidGeo, charcoalDeepMat, ux, floorY + 1.58, -9.58);
      addStatic(new THREE.BoxGeometry(0.03, 0.05, 0.09), charcoalDeepMat, ux, floorY + 1.24, -9.44);
    }
    // Dual POS touchscreen terminal w/ glowing screen + QR payment stand
    addStatic(new THREE.BoxGeometry(0.08, 0.16, 0.08), charcoalDeepMat, -23.36, floorY + 1.16, -9.40);
    addStatic(new THREE.BoxGeometry(0.34, 0.24, 0.045), charcoalDeepMat, -23.36, floorY + 1.28, -9.36, -0.32, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.30, 0.20), posScreenMat, -23.36, floorY + 1.28, -9.334, -0.32, 0, 0);
    addStatic(new THREE.BoxGeometry(0.12, 0.16, 0.04), whiteQuartzMat, -23.06, floorY + 1.18, -9.24, -0.22, 0, 0);
    // Tall neat bubble-tea cup stacks & crimson-banded acrylic cup/straw caddy (right counter)
    addStatic(new THREE.BoxGeometry(0.38, 0.22, 0.28), charcoalDeepMat, -22.74, floorY + 1.21, -9.48);
    for (let cs = 0; cs < 3; cs++) {
      addStatic(cupStackGeo, whiteQuartzMat, -22.84 + cs * 0.10, floorY + 1.38 + (cs % 2) * 0.04, -9.48);
    }
    // Sleek clear acrylic pickup sneeze guard w/ stainless corner clips
    addStatic(new THREE.BoxGeometry(0.84, 0.36, 0.025), clearCurvedGlassMat, -24.08, floorY + 1.28, -9.16);
    addStatic(new THREE.BoxGeometry(0.03, 0.36, 0.03), brushedSilverMat, -24.50, floorY + 1.28, -9.16);
    addStatic(new THREE.BoxGeometry(0.03, 0.36, 0.03), brushedSilverMat, -23.66, floorY + 1.28, -9.16);
    // Interior tiled floor behind counter
    addStatic(new THREE.BoxGeometry(gcW, 0.03, 0.90), whiteTileTrimMat, gcCX, floorY + 0.015, -9.55);

    // 4F. BEVELED & MICRO-PLASTER TEXTURED MATTE-GREY DIVIDING PIER (x ∈ [-21.85 .. -21.12], z = -10.35 .. -8.34)
    const pierX = -21.485;
    const pierW = 0.73;
    const pierD = 2.00;
    // Main recessed core slightly inset at front corners so 45° chamfered stone arrises sit cleanly!
    addStatic(new THREE.BoxGeometry(pierW - 0.08, 3.84, pierD), matteGreyPierMat, pierX, floorY + 2.00, -9.34);
    addStatic(new THREE.BoxGeometry(pierW, 3.84, pierD - 0.08), matteGreyPierMat, pierX, floorY + 2.00, -9.38);
    // Crisp 45° beveled architectural corner arrises on BOTH front vertical edges!
    const chamferGeo = new THREE.BoxGeometry(0.058, 3.84, 0.058);
    addStatic(chamferGeo, matteGreyBevelMat, -21.81, floorY + 2.00, -8.38, 0, Math.PI / 4, 0);
    addStatic(chamferGeo, matteGreyBevelMat, -21.16, floorY + 2.00, -8.38, 0, Math.PI / 4, 0);
    // Dark recessed shadow-gap base plinth & top reveal under PUTIEN fascia
    addStatic(new THREE.BoxGeometry(pierW - 0.04, 0.09, 1.94), charcoalDeepMat, pierX, floorY + 0.045, -9.35);
    addStatic(new THREE.BoxGeometry(pierW - 0.04, 0.08, 1.94), charcoalDeepMat, pierX, floorY + 3.92, -9.35);
    // Slim crisp white vertical tile edge reveal where Gong cha meets the grey dividing pier
    addStatic(new THREE.BoxGeometry(0.05, 3.84, 0.96), whiteTileTrimMat, -21.86, floorY + 2.00, -8.84);
  }

  // ==========================================================================
  // 5. CENTER 50% — PUTIEN (LOT G213A): CHAMFERED DARK FASCIA, 3D WHITE LETTERS,
  //    WARM BLOOM LED WASH, TURQUOISE PIER, CURVED GLASS BAY & DRESSED INTERIOR
  // ==========================================================================
  {
    // 5A. Beveled Matte Dark-Charcoal PUTIEN Fascia (TRIMMED -0.55m on right: x ∈ [-21.85 .. -13.05], chamfering cleanly to (-12.48, -9.18)!)
    const fMinX = -21.85;
    const fMaxX = -13.05;
    const fW = fMaxX - fMinX; // 8.80m
    const fCX = (fMinX + fMaxX) * 0.5; // -17.45
    const fH = 1.235;
    const fCY = floorY + 3.90 + fH * 0.5; // 10.5175

    // Main dark-charcoal fascia bulkhead + crisp right-angled miter chamfer (zero protruding block obstructing JOHNNY'S!)
    addStatic(new THREE.BoxGeometry(fW, fH, 2.08), charcoalFasciaMat, fCX, fCY, -9.26);
    addStatic(new THREE.PlaneGeometry(fW, fH), putienFasciaFrontMat, fCX, fCY, -8.216);
    // Sleek lower architectural drip lip strictly at y = 9.89..9.93 (100% BELOW uncropped LOT G213A at y=10.10!)
    addStatic(new THREE.BoxGeometry(fW + 0.04, 0.040, 0.14), charcoalDeepMat, fCX, floorY + 3.91, -8.21);
    addStatic(new THREE.BoxGeometry(fW + 0.04, 0.045, 0.10), charcoalDeepMat, fCX, floorY + 5.12, -8.21);

    // Clean 45° beveled right chamfer angling smoothly from (-13.05, -8.22) back to (-12.48, -9.18)
    // Built as a clean triangular prism (ExtrudeGeometry) so zero boxy overhang blocks JOHNNY'S!
    const chamfShape = new THREE.Shape();
    chamfShape.moveTo(-13.05, 8.22); // map (x, -z) in XY plane -> rotateX(-PI/2)
    chamfShape.lineTo(-12.48, 9.18);
    chamfShape.lineTo(-12.48, 10.30);
    chamfShape.lineTo(-13.05, 10.30);
    chamfShape.closePath();
    const chamfGeo = new THREE.ExtrudeGeometry(chamfShape, { depth: fH, bevelEnabled: false });
    chamfGeo.rotateX(-Math.PI / 2);
    addStatic(chamfGeo, charcoalFasciaMat, 0, floorY + 3.90, 0);

    // 5B. Continuous Glowing Warm-White Recessed Under-Fascia LED Strip + Soft Warm Soffit Glow Wash!
    addStatic(new THREE.BoxGeometry(fW - 0.04, 0.045, 0.10), warmUnderLedMat, fCX, floorY + 3.882, -8.28);
    // Continue glowing warm LED strip seamlessly along the chamfered right edge (-13.05,-8.28) -> (-12.50,-9.16)
    const chLen = Math.hypot(0.55, 0.88);
    const chYaw = -Math.atan2(0.88, 0.55);
    addStatic(new THREE.BoxGeometry(chLen, 0.045, 0.09), warmUnderLedMat, -12.775, floorY + 3.882, -8.72, 0, chYaw, 0);
    // Soft warm downward glow-wash curtain kissing the front soffit & upper grey pier!
    addStatic(new THREE.PlaneGeometry(fW - 0.10, 0.42), warmGlowWashMat, fCX, floorY + 3.68, -8.30);

    // 5C. Bold 3D Extruded Backlit Pure-White Channel Letters "P U T I E N"
    const letterHeight = 0.74;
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
    const letterMats = [pureWhiteSignGlowMat, charcoalDeepMat];
    let curX = -20.82;
    for (const ch of letterChars) {
      const { shape, width } = createPutienLetterShape(THREE, ch, letterHeight);
      const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
      const mesh = new THREE.Mesh(geo, letterMats);
      mesh.position.set(curX, floorY + 4.24, -8.214);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      group.add(mesh);
      curX += width + letterSpacing;
    }

    // 5D. HERO RICH VIBRANT TURQUOISE-TEAL (#1797a8) CLAD FEATURE PIER + FLUSH GREY CYLINDER TOP
    const px = -14.25;
    const pz = -8.93;
    const pw = 1.32; // x ∈ [-14.91 .. -13.59]
    const pd = 1.28; // z ∈ [-9.57 .. -8.29]
    const tealH = 3.50; // y ∈ [6.03 .. 9.53]

    addStatic(new THREE.BoxGeometry(pw - 0.04, 0.04, pd - 0.04), charcoalDeepMat, px, floorY + 0.02, pz);
    addStatic(
      new THREE.BoxGeometry(pw, tealH, pd),
      [putienPierCheekMat, putienPierCheekMat, putienTealSideMat, putienTealSideMat, putienPierFrontMat, putienTealSideMat],
      px,
      floorY + 0.03 + tealH * 0.5,
      pz
    );
    for (const sx of [-pw * 0.5 - 0.008, pw * 0.5 + 0.008]) {
      addStatic(new THREE.BoxGeometry(0.024, tealH + 0.02, 0.045), bronzeTrimMat, px + sx, floorY + 0.03 + tealH * 0.5, pz + pd * 0.5 - 0.01);
    }
    addStatic(new THREE.BoxGeometry(pw + 0.03, 0.035, pd + 0.03), bronzeTrimMat, px, floorY + 3.545, pz);

    // Flush Recessed Matte-Grey Cylindrical Column Top (y = 9.53 .. 9.76 -> terminates 100% FLUSH into y=9.75 soffit, ZERO protruding square nub!)
    addStatic(new THREE.CylinderGeometry(0.624, 0.624, 0.24, 22), greyColumnDrumMat, -14.25, floorY + 3.65, -8.95);
    addStatic(new THREE.CylinderGeometry(0.640, 0.640, 0.035, 22), charcoalDeepMat, -14.25, floorY + 3.745, -8.95);

    // 5E. SLIM BRUSHED-SILVER MENU STAND (Left of Turquoise Pier, x = -15.13, z = -9.22 — swallows legacy lectern!)
    const mx = -15.13;
    const mz = -9.22;
    addStatic(new THREE.BoxGeometry(0.56, 0.055, 0.44), brushedSilverMat, mx, floorY + 0.028, mz - 0.02);
    addStatic(new THREE.BoxGeometry(0.11, 1.12, 0.11), brushedSilverMat, mx, floorY + 0.60, mz - 0.02);
    addStatic(new THREE.BoxGeometry(0.68, 0.56, 0.12), brushedSilverMat, mx, floorY + 1.22, mz + 0.02, -0.45, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.60, 0.48), putienMenuCardMat, mx, floorY + 1.255, mz + 0.082, -0.45, 0, 0);

    // 5F. WARM-WOOD PROMO STANDEE NUDGED +0.36m RIGHT (x = -12.68, z = -8.72 — 100% unoccluded from turquoise pier!)
    const sxP = -12.68;
    const szP = -8.72;
    const swP = 0.96;
    const sdP = 0.46;
    addStatic(new THREE.BoxGeometry(swP - 0.06, 0.08, sdP - 0.06), charcoalDeepMat, sxP, floorY + 0.04, szP);
    addStatic(new THREE.BoxGeometry(swP - 0.04, 1.04, sdP - 0.04), darkWalnutMat, sxP, floorY + 0.60, szP);
    const pSlatGeo = new THREE.BoxGeometry(0.040, 1.04, 0.030);
    for (let i = 0; i < 15; i++) {
      const slX = sxP - swP * 0.48 + (i / 14) * (swP * 0.96);
      addStatic(pSlatGeo, i % 2 === 0 ? lightOakSlatMat : lightOakAltMat, slX, floorY + 0.60, szP + sdP * 0.5 - 0.01);
    }
    const pSideSlatGeo = new THREE.BoxGeometry(0.030, 1.04, 0.040);
    for (let i = 0; i < 6; i++) {
      const slZ = szP - sdP * 0.42 + (i / 5) * (sdP * 0.84);
      addStatic(pSideSlatGeo, lightOakSlatMat, sxP + swP * 0.5 - 0.01, floorY + 0.60, slZ);
      addStatic(pSideSlatGeo, lightOakSlatMat, sxP - swP * 0.5 + 0.01, floorY + 0.60, slZ);
    }
    addStatic(new THREE.BoxGeometry(swP + 0.04, 0.05, sdP + 0.04), lightOakSlatMat, sxP, floorY + 1.135, szP);
    addStatic(new THREE.BoxGeometry(0.74, 0.84, 0.025), whiteQuartzMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.012);
    addStatic(new THREE.PlaneGeometry(0.70, 0.80), promoGridMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.027);

    const cutShape = new THREE.Shape();
    cutShape.moveTo(-0.46, 0);
    cutShape.lineTo(0.46, 0);
    cutShape.lineTo(0.46, 0.64);
    cutShape.quadraticCurveTo(0.44, 0.84, 0.22, 0.84);
    cutShape.quadraticCurveTo(0, 0.90, -0.22, 0.84);
    cutShape.quadraticCurveTo(-0.44, 0.84, -0.46, 0.64);
    cutShape.closePath();
    const cutGeo = new THREE.ExtrudeGeometry(cutShape, { depth: 0.052, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 8 });
    addStatic(cutGeo, lightOakSlatMat, sxP, floorY + 1.15, szP - 0.028);
    addStatic(new THREE.PlaneGeometry(0.88, 0.80), promoTopMat, sxP, floorY + 1.56, szP + 0.034);

    // 5G. FULL-HEIGHT CURVED WARM-TIMBER MULLIONED GLASS DINING BAY (x ∈ [-13.62 .. -12.14], Checklist #5!)
    // Sweeps in a prominent 6-node architectural curve wrapping behind & right of the turquoise pier!
    const curvePts = [
      [-13.62, -9.04],
      [-13.24, -8.88],
      [-12.82, -8.90],
      [-12.46, -9.08],
      [-12.16, -9.42]
    ];
    const glassH = 3.12;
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

      addStatic(new THREE.PlaneGeometry(segLen, glassH), clearCurvedGlassMat, midX, glassBaseY + glassH * 0.5, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.14, 0.10), warmHoneyTeakMat, midX, floorY + 0.07, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.065, 0.095), warmHoneyTeakMat, midX, floorY + 2.86, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.05, 0.10, 0.115), warmHoneyTeakMat, midX, floorY + 3.24, midZ, 0, segYaw, 0);
    }
    const mullionGeo = new THREE.BoxGeometry(0.088, 3.28, 0.115);
    for (const [mxC, mzC] of curvePts) {
      addStatic(mullionGeo, warmHoneyTeakMat, mxC, floorY + 1.64, mzC);
    }

    // Sculpted Warm-Cream & Warm-Walnut Curved Canopy Bulkhead crowning the curved glass bay (y = 9.22 .. 9.82)
    // CLEANLY SWALLOWS legacy projecting green JOHNNY'S blade (x=-12.58±0.04, y=9.27..9.79, z=-9.40..-8.44) while staying strictly BELOW JOHNNY'S letters (y=9.96..10.52)!
    addStatic(new THREE.BoxGeometry(1.16, 0.58, 1.24), warmCreamPlasterMat, -13.06, floorY + 3.53, -8.99);
    addStatic(new THREE.BoxGeometry(1.18, 0.09, 0.14), warmHoneyTeakMat, -13.06, floorY + 3.26, -8.40);
    addStatic(new THREE.BoxGeometry(1.12, 0.04, 0.06), warmCoveGlowMat, -13.06, floorY + 3.22, -8.52);

    // Bright Warmly Lit Curved Dining Room Backdrop behind curved glass (y = 6.00 .. 9.24, hides legacy slats/mullions!)
    addStatic(new THREE.BoxGeometry(1.70, 3.24, 0.14), warmCreamSoftGlowMat, -12.90, floorY + 1.62, -9.88);
    addStatic(new THREE.BoxGeometry(1.68, 1.32, 0.06), putienWoodPanelMat, -12.90, floorY + 0.66, -9.79);
    addStatic(new THREE.BoxGeometry(1.62, 0.05, 0.08), warmCoveGlowMat, -12.90, floorY + 3.08, -9.74);

    // 5H. CURVED WARM-LIT BACKLIT COVE CEILING, DRESSED PUTIEN DINING HALL & HANGING LANTERN PENDANTS
    // Outer upper warm-cream soffit cleanly extending to z = -8.25 (seals top of grey cylinder flush at y=9.75 -> ZERO nub!)
    addStatic(new THREE.BoxGeometry(8.85, 0.16, 1.65), warmCreamPlasterMat, -16.88, floorY + 3.83, -9.075);
    // Sweeping Curved 7-Segment Backlit Plaster Cove Arch (replaces flat straight steps w/ authentic curved PUTIEN cove!)
    const coveArcPts = [
      [-21.12, -8.85],
      [-20.10, -9.12],
      [-18.85, -9.32],
      [-17.50, -9.38],
      [-16.15, -9.30],
      [-14.95, -9.06]
    ];
    for (let i = 0; i < coveArcPts.length - 1; i++) {
      const [x1, z1] = coveArcPts[i];
      const [x2, z2] = coveArcPts[i + 1];
      const segLen = Math.hypot(x2 - x1, z2 - z1);
      const midX = (x1 + x2) * 0.5;
      const midZ = (z1 + z2) * 0.5;
      const segYaw = -Math.atan2(z2 - z1, x2 - x1);
      // Curved soffit fascia drop rim (y = 9.04 .. 9.75)
      addStatic(new THREE.BoxGeometry(segLen + 0.08, 0.68, 0.24), warmCreamPlasterMat, midX, floorY + 3.40, midZ, 0, segYaw, 0);
      // Continuous glowing warm-gold recessed curved cove LED strip tracing the arc!
      addStatic(new THREE.BoxGeometry(segLen + 0.06, 0.055, 0.10), warmCoveGlowMat, midX, floorY + 3.06, midZ + 0.08, 0, segYaw, 0);
    }
    // Solid upper plenum cover behind the curved cove arch (hides legacy floating oak slats & black cones cleanly!)
    addStatic(new THREE.BoxGeometry(8.95, 0.72, 1.12), warmCreamPlasterMat, -16.75, floorY + 3.42, -9.75);
    // Recessed inner dining hall ceiling tier covering legacy doorTransomBar (y = 8.66, z = -10.00)
    addStatic(new THREE.BoxGeometry(8.95, 0.42, 1.78), warmCreamSoftGlowMat, -16.75, floorY + 2.78, -10.68);
    addStatic(new THREE.BoxGeometry(6.30, 0.055, 0.09), warmCoveGlowMat, -17.95, floorY + 2.58, -9.82);

    // Warm pin-spot architectural downlights across curved foyer & dining ceiling
    const intDlGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.02, 12);
    for (const [lx, lz, ly] of [
      [-20.1, -9.42, floorY + 3.05], [-18.3, -9.55, floorY + 3.05], [-16.5, -9.50, floorY + 3.05],
      [-19.2, -10.35, floorY + 2.56], [-17.4, -10.35, floorY + 2.56], [-15.8, -10.35, floorY + 2.56],
      [-13.0, -9.38, floorY + 3.16], [-12.45, -9.48, floorY + 3.16]
    ]) {
      addStatic(intDlGeo, warmUnderLedMat, lx, ly, lz);
    }

    // Hanging Woven-Bronze & Frosted-Glass Lantern Pendants (prominent inside Curved Glass Bay & Main Dining Hall!)
    const cordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.56, 6);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.115, 0.095, 0.25, 12);
    const lanternCapGeo = new THREE.CylinderGeometry(0.08, 0.125, 0.05, 12);
    const lanternRingGeo = new THREE.TorusGeometry(0.126, 0.012, 6, 14);
    const lanternSpots = [
      // Right curved timber-mullioned glass bay (gleaming clearly ABOVE the 蛏霸 standee!)
      [-13.26, floorY + 2.56, -9.32],
      [-12.82, floorY + 2.66, -9.30],
      [-12.38, floorY + 2.52, -9.46],
      // Main open cream-and-wood dining hall
      [-18.85, floorY + 2.16, -10.65],
      [-17.45, floorY + 2.22, -10.75],
      [-16.15, floorY + 2.16, -10.65]
    ];
    for (const [lx, ly, lz] of lanternSpots) {
      addStatic(cordGeo, charcoalDeepMat, lx, ly + 0.36, lz);
      addStatic(lanternCapGeo, bronzeTrimMat, lx, ly + 0.14, lz);
      addStatic(lanternGlassGeo, lanternBulbMat, lx, ly, lz);
      addStatic(lanternRingGeo, bronzeTrimMat, lx, ly - 0.06, lz, Math.PI / 2, 0, 0);
      addStatic(lanternRingGeo, bronzeTrimMat, lx, ly + 0.06, lz, Math.PI / 2, 0, 0);
    }

    // LEFT WARM-WOOD ARCHITECTURAL FEATURE WALL (z = -9.58 -> 100% ENCAPSULATES BOTH legacy red waiting chairs zMax=-9.70 & left black mullion!)
    addStatic(new THREE.BoxGeometry(2.14, 3.04, 0.68), putienWoodPanelMat, -20.07, floorY + 1.52, -9.92);
    // Warm cream plaster upper frieze & glowing warm architectural cove molding
    addStatic(new THREE.BoxGeometry(2.14, 0.42, 0.72), warmCreamPlasterMat, -20.07, floorY + 2.84, -9.90);
    addStatic(new THREE.BoxGeometry(2.06, 0.04, 0.05), warmCoveGlowMat, -20.07, floorY + 2.62, -9.55);
    // Brushed-brass framed editorial Fujian culinary lightbox (replaces cartoon sky!)
    addStatic(new THREE.BoxGeometry(1.36, 0.88, 0.055), brushedBrassMat, -20.02, floorY + 1.82, -9.57);
    addStatic(new THREE.PlaneGeometry(1.28, 0.80), putienGalleryMat, -20.02, floorY + 1.82, -9.538);
    // Crisp dark architectural baseboard & 3 slim honey-oak vertical privacy louvers on far left edge
    addStatic(new THREE.BoxGeometry(2.14, 0.10, 0.70), darkWalnutMat, -20.07, floorY + 0.05, -9.92);
    for (let s = 0; s < 3; s++) {
      addStatic(new THREE.BoxGeometry(0.065, 3.02, 0.11), warmHoneyTeakMat, -21.02 + s * 0.19, floorY + 1.51, -9.48);
    }

    // Warm-Oak Architectural Interior Column cleanly sheathing legacy black right door stile (-15.78, -10.00)!
    addStatic(new THREE.BoxGeometry(0.24, 2.98, 0.24), putienWoodPanelMat, -15.78, floorY + 1.49, -10.00);
    addStatic(new THREE.BoxGeometry(0.28, 0.08, 0.28), brushedBrassMat, -15.78, floorY + 0.04, -10.00);

    // Main Warm Cream-and-Wood Open Dining Hall Floor & Panelized Rear Wall (z = -11.42)
    addStatic(new THREE.BoxGeometry(7.20, 0.032, 2.15), gongChaWoodMat, -17.55, floorY + 0.016, -10.45);
    addStatic(new THREE.BoxGeometry(6.80, 2.86, 0.14), warmCreamPlasterMat, -17.45, floorY + 1.43, -11.42);
    // Warm honey-wood vertical wainscoting across lower rear wall + warm backlit upper picture cove!
    addStatic(new THREE.BoxGeometry(6.60, 1.38, 0.08), putienWoodPanelMat, -17.45, floorY + 0.69, -11.34);
    addStatic(new THREE.BoxGeometry(6.62, 0.06, 0.11), brushedBrassMat, -17.45, floorY + 1.39, -11.33);
    addStatic(new THREE.BoxGeometry(6.40, 0.06, 0.08), warmCoveGlowMat, -17.45, floorY + 2.54, -11.32);
    // Twin framed warm Fujian heritage art plaques on rear cream wall
    for (const ax of [-18.35, -16.75]) {
      addStatic(new THREE.BoxGeometry(1.18, 0.72, 0.04), warmTimberMullionMat, ax, floorY + 1.98, -11.34);
      addStatic(new THREE.PlaneGeometry(1.10, 0.64), putienGalleryMat, ax, floorY + 1.98, -11.315);
    }

    // DRESSED HERO WARM-WALNUT & CREAM-MARBLE RECEPTION DESK (x ∈ [-17.31..-14.89], yMax=7.21 -> 100% swallows legacy hostLectern -15.51..-14.95!)
    const rxD = -16.10;
    const rzD = -9.96;
    const rwD = 2.42;
    addStatic(new THREE.BoxGeometry(rwD, 1.16, 0.68), putienWoodPanelMat, rxD, floorY + 0.59, rzD);
    addStatic(new THREE.BoxGeometry(rwD + 0.08, 0.08, 0.74), whiteQuartzMat, rxD, floorY + 1.19, rzD);
    addStatic(new THREE.BoxGeometry(rwD - 0.12, 0.04, 0.06), warmCoveGlowMat, rxD, floorY + 0.06, rzD + 0.33);
    // Brushed-brass front trim accent molding
    addStatic(new THREE.BoxGeometry(rwD + 0.02, 0.035, 0.04), brushedBrassMat, rxD, floorY + 1.10, rzD + 0.34);
    // Host desk 3D props: Angled POS touchscreen, stacked teal/gold PUTIEN menu binders, brass table lamp & foliage vase!
    addStatic(new THREE.BoxGeometry(0.07, 0.16, 0.07), charcoalDeepMat, rxD - 0.55, floorY + 1.26, rzD - 0.04);
    addStatic(new THREE.BoxGeometry(0.32, 0.24, 0.04), charcoalDeepMat, rxD - 0.55, floorY + 1.38, rzD, -0.32, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.28, 0.20), posScreenMat, rxD - 0.55, floorY + 1.38, rzD + 0.024, -0.32, 0, 0);
    // Stacked teal PUTIEN menu folders
    for (let mf = 0; mf < 3; mf++) {
      addStatic(new THREE.BoxGeometry(0.28, 0.024, 0.36), mf % 2 === 0 ? putienTealSideMat : darkWalnutMat, rxD + 0.05, floorY + 1.22 + mf * 0.026, rzD + 0.04, 0, 0.12 * mf, 0);
    }
    // Warm brushed-brass host desk dome lamp + ceramic bud vase w/ greenery
    addStatic(new THREE.CylinderGeometry(0.07, 0.085, 0.03, 12), brushedBrassMat, rxD + 0.62, floorY + 1.22, rzD - 0.04);
    addStatic(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 8), brushedBrassMat, rxD + 0.62, floorY + 1.36, rzD - 0.04);
    addStatic(new THREE.SphereGeometry(0.095, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), lanternBulbMat, rxD + 0.62, floorY + 1.46, rzD - 0.04);
    addStatic(new THREE.CylinderGeometry(0.045, 0.06, 0.18, 10), putienTealSideMat, rxD - 0.18, floorY + 1.29, rzD - 0.12);
    addStatic(new THREE.SphereGeometry(0.08, 8, 6), foliageGreenMat, rxD - 0.18, floorY + 1.43, rzD - 0.12);

    // REAL SCULPTED DINING TABLES & GROUNDED 4-LEG CHAIRS (open dining hall + right curved glass bay!)
    const tblTopGeo = new THREE.CylinderGeometry(0.50, 0.50, 0.05, 16);
    const tblLegGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.72, 10);
    const tblBaseGeo = new THREE.CylinderGeometry(0.26, 0.28, 0.04, 12);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.06, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.42, 0.05);
    const chairLegGeo = new THREE.CylinderGeometry(0.018, 0.015, 0.44, 6);
    const bowlGeo = new THREE.CylinderGeometry(0.085, 0.055, 0.055, 10);
    for (const [tx, tz] of [[-18.35, -10.65], [-17.15, -10.82], [-12.90, -9.42]]) {
      addStatic(tblTopGeo, lightOakSlatMat, tx, floorY + 0.76, tz);
      addStatic(tblLegGeo, darkWalnutMat, tx, floorY + 0.39, tz);
      addStatic(tblBaseGeo, darkWalnutMat, tx, floorY + 0.04, tz);
      // Porcelain lazy-susan bowl & place settings
      addStatic(new THREE.CylinderGeometry(0.14, 0.10, 0.06, 12), whiteQuartzMat, tx, floorY + 0.815, tz);
      addStatic(bowlGeo, whiteQuartzMat, tx - 0.24, floorY + 0.81, tz + 0.12);
      addStatic(bowlGeo, whiteQuartzMat, tx + 0.24, floorY + 0.81, tz - 0.10);
      for (const side of [-1, 1]) {
        const cx = tx + side * 0.58;
        addStatic(chairSeatGeo, warmCreamPlasterMat, cx, floorY + 0.46, tz);
        addStatic(chairBackGeo, warmTimberMullionMat, cx + side * 0.18, floorY + 0.67, tz, 0, Math.PI / 2, 0);
        for (const [lx, lz] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) {
          addStatic(chairLegGeo, darkWalnutMat, cx + lx, floorY + 0.22, tz + lz);
        }
      }
    }
  }

  // ==========================================================================
  // 6. RIGHT 25% — JOHNNY'S (G215-G216): UNCROPPED "JOHNNY'S", DARKER PORTAL SURROUND &
  //    GLOWING NEON-GREEN STEAMING-BOWL ICON (x ∈ [-12.14 .. -7.80])
  // ==========================================================================
  {
    const jMinX = -12.14;
    const jMaxX = -7.80;
    const jW = jMaxX - jMinX; // 4.34m
    const jCX = (jMinX + jMaxX) * 0.5; // -9.97

    // 6A. Clean Bright-White Plaster Upper Bulkhead above Johnny's green fascia
    addStatic(new THREE.BoxGeometry(jW, 0.46, 0.92), whitePlasterMat, jCX, floorY + 4.91, -9.70);

    // 6B. Stepped Emerald/Forest-Green Fascia (y = 9.60 .. 10.68, zFront = -9.24)
    addStatic(new THREE.BoxGeometry(jW, 1.08, 1.02), johnnyGreenMat, jCX, floorY + 4.14, -9.75);
    // Bold glowing white "JOHNNY'S" channel lettering shifted cleanly right (x = -11.52..-9.60 -> 100% UNCROPPED & CLEAR of PUTIEN chamfer!)
    addStatic(new THREE.PlaneGeometry(1.92, 0.60), johnnySignMat, -10.56, floorY + 4.22, -9.234);
    addStatic(new THREE.BoxGeometry(jW, 0.045, 0.08), charcoalDeepMat, jCX, floorY + 4.68, -9.24);
    addStatic(new THREE.BoxGeometry(jW, 0.055, 0.12), charcoalDeepMat, jCX, floorY + 3.60, -9.24);

    // 6C. Darker Matte-Charcoal Portal Surround (y = 6.00 .. 9.60, zFront = -9.24)
    addStatic(new THREE.BoxGeometry(0.56, 3.60, 0.96), charcoalDeepMat, -11.86, floorY + 1.80, -9.72);
    addStatic(new THREE.BoxGeometry(jW, 0.42, 0.96), charcoalDeepMat, jCX, floorY + 3.39, -9.72);
    // Crisp "G215-G216" white lot tag cleanly on left dark lintel
    addStatic(new THREE.PlaneGeometry(0.60, 0.16), johnnyLotMat, -11.66, floorY + 3.38, -9.234);

    // Right dark feature pier mounting the GLOWING NEON-GREEN STEAMING-BOWL ICON
    addStatic(new THREE.BoxGeometry(0.68, 3.18, 0.96), charcoalDeepMat, -10.10, floorY + 1.59, -9.72);
    addStatic(new THREE.PlaneGeometry(0.54, 0.54), johnnyBowlMat, -10.12, floorY + 2.40, -9.232);
    addStatic(new THREE.BoxGeometry(0.50, 3.18, 0.96), charcoalDeepMat, -8.05, floorY + 1.59, -9.72);

    // 6D. Recessed Warm-Lit Johnny's Restaurant Interior
    addStatic(new THREE.BoxGeometry(3.80, 0.10, 2.30), charcoalFasciaMat, -10.10, floorY + 3.16, -10.50);
    addStatic(new THREE.BoxGeometry(2.60, 0.44, 0.12), johnnyGreenMat, -10.75, floorY + 2.45, -11.20);
    addStatic(new THREE.BoxGeometry(2.40, 0.05, 0.08), warmCoveGlowMat, -10.75, floorY + 2.20, -11.16);
    addStatic(new THREE.BoxGeometry(3.75, 3.15, 0.14), warmCreamPlasterMat, -10.10, floorY + 1.58, -11.58);
    addStatic(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), warmUnderLedMat, -11.00, floorY + 3.08, -9.90);
    addStatic(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), warmUnderLedMat, -11.00, floorY + 3.08, -10.75);
    addStatic(new THREE.BoxGeometry(0.42, 1.06, 0.32), darkWalnutMat, -10.64, floorY + 0.54, -9.75);
    addStatic(new THREE.BoxGeometry(0.50, 0.04, 0.38), lightOakSlatMat, -10.64, floorY + 1.08, -9.75);
    addStatic(new THREE.BoxGeometry(1.06, 0.018, 0.64), redWelcomeMat, -11.00, floorY + 0.036, -9.62);
  }

  // ==========================================================================
  // 7. WARM-IVORY MIRROR-GLOSS MARBLE FLOOR POLISH GLAZE & CRISP CONTACT AO SHADOWS
  //    Sits cleanly above y = floorY + 0.022 planar Reflector (zero Z-fighting, preserves live reflections!)
  // ==========================================================================
  {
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

    // Batched single-draw-call AO contact-shadow pads (y = floorY + 0.030, renderOrder = 4)
    const aoPads = [
      [-14.25, -8.86, 1.88, 1.76], // Turquoise-teal PUTIEN hero pier
      [-15.13, -9.20, 0.92, 0.78], // Slim brushed-silver menu stand
      [-12.68, -8.70, 1.44, 0.92], // Nudged warm-wood 蛏霸 promo standee
      [-21.48, -8.92, 1.24, 1.68], // Beveled matte-grey dividing pier
      [-24.16, -9.28, 3.68, 0.96], // Gong cha natural-wood counter toe-kick
      [-12.90, -9.06, 1.85, 0.76], // PUTIEN curved timber-mullioned glass bay sill
      [-11.86, -9.34, 0.96, 0.88], // Johnny's left dark portal pier
      [-10.10, -9.34, 1.05, 0.88]  // Johnny's right dark portal pier
    ];
    const aoPos = [];
    const aoNorm = [];
    const aoUv = [];
    const aoIdx = [];
    let vOff = 0;
    const aoY = floorY + 0.030;
    for (const [ax, az, aw, ad] of aoPads) {
      const hw = aw * 0.5;
      const hd = ad * 0.5;
      aoPos.push(
        ax - hw, aoY, az + hd,
        ax + hw, aoY, az + hd,
        ax + hw, aoY, az - hd,
        ax - hw, aoY, az - hd
      );
      aoNorm.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
      aoUv.push(0, 0, 1, 0, 1, 1, 0, 1);
      aoIdx.push(vOff, vOff + 1, vOff + 2, vOff, vOff + 2, vOff + 3);
      vOff += 4;
    }
    const aoGeo = new THREE.BufferGeometry();
    aoGeo.setAttribute('position', new THREE.Float32BufferAttribute(aoPos, 3));
    aoGeo.setAttribute('normal', new THREE.Float32BufferAttribute(aoNorm, 3));
    aoGeo.setAttribute('uv', new THREE.Float32BufferAttribute(aoUv, 2));
    aoGeo.setIndex(aoIdx);
    const aoMesh = new THREE.Mesh(aoGeo, aoShadowMat);
    aoMesh.name = 'POV20_ContactAO_Batched';
    aoMesh.renderOrder = 4;
    aoMesh.userData.noMerge = true;
    aoMesh.castShadow = false;
    aoMesh.receiveShadow = false;
    group.add(aoMesh);
  }

  return { group };
}
