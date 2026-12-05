// ============================================================================
// FIDELITY HERO SCENE MODULE — POV-20 (GF PROMENADE: PUTIEN G213A & GONG CHA)
// Round-32 Polish:
//   - Raised GF Promenade gallery ceiling soffit from 11.14m -> 11.30m (>= 11.28m)
//   - Removed all 3 straddling duplicate brand fascias (G213B, G213A, G215-G216)
//     so mallArchitecture.js renders clean 1:1 Hi-DPI fascias across real lots;
//     aligned Gong Cha counter/LCDs strictly inside G213B [-27.50..-22.50] and
//     PUTIEN turquoise pier/standee/curved dining bay strictly inside G213A [-22.38..-12.78]
//   - Applied shared fitFillText (<= 0.84*w) + signage anisotropy=8 tags!
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['G213B', 'G213A'];

function makeCanvasTexture(THREE, w, h, drawFn, { srgb = true, wrapS = null, wrapT = null, repeatX = 1, repeatY = 1, isSignage = false } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else {
    tex.anisotropy = 2;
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
      fitFillText(c, '莆', w * 0.5 + 5, h * 0.235 + 6, w * 0.76);
      fitFillText(c, '田', w * 0.5 + 5, h * 0.435 + 6, w * 0.76);
    }

    c.shadowColor = emissiveOnly ? 'rgba(253, 224, 71, 0.92)' : 'rgba(254, 240, 138, 0.65)';
    c.shadowBlur = emissiveOnly ? 26 : 16;
    c.fillStyle = goldGrad;
    c.font = '700 206px "STKaiti", "KaiTi", "DFKai-SB", "Noto Serif SC", "SimSun", serif';
    fitFillText(c, '莆', w * 0.5, h * 0.235, w * 0.76);
    fitFillText(c, '田', w * 0.5, h * 0.435, w * 0.76);

    c.shadowBlur = 0;
    if (!emissiveOnly) {
      c.fillStyle = '#c82829';
      roundRectPath(c, w * 0.73, h * 0.44, 48, 48, 5);
      c.fill();
      c.fillStyle = '#fff5e6';
      c.font = '700 26px "KaiTi", "SimSun", serif';
      fitFillText(c, '味', w * 0.73 + 24, h * 0.44 + 25, 38);
    }

    c.shadowColor = 'rgba(254, 240, 138, 0.72)';
    c.shadowBlur = emissiveOnly ? 14 : 8;
    c.fillStyle = emissiveOnly ? '#fef08a' : '#fef9c3';
    c.font = '800 50px "Montserrat", "Inter", "Segoe UI", sans-serif';
    const letters = ['P', 'U', 'T', 'I', 'E', 'N'];
    const span = w * 0.62;
    const x0 = (w - span) * 0.5;
    letters.forEach((ch, idx) => {
      fitFillText(c, ch, x0 + (idx / (letters.length - 1)) * span, h * 0.575, 58);
    });

    c.shadowBlur = 0;
    c.fillStyle = emissiveOnly ? '#bae6fd' : '#e0f7fa';
    c.font = '600 26px "Microsoft YaHei", "Noto Sans SC", sans-serif';
    fitFillText(c, '福建菜  •  兴化美食', w * 0.5, h * 0.635, w * 0.84);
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

  const putienPierColorTex = makeCanvasTexture(THREE, 512, 1024, (c, w, h) => drawPutienTealPier(c, w, h, false), { isSignage: true });
  const putienPierEmissiveTex = makeCanvasTexture(THREE, 512, 1024, (c, w, h) => drawPutienTealPier(c, w, h, true), { isSignage: true });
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
    fitFillText(c, '莆田  PUTIEN', w * 0.5, 68, w * 0.80);
    c.fillStyle = '#e0f7fa';
    c.font = '600 18px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'MICHELIN ONE-STAR  •  FUJIAN CUISINE', w * 0.5, 100, w * 0.80);

    c.fillStyle = '#1e293b';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'PLEASE WAIT TO BE SEATED', w * 0.5, 152, w * 0.84);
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
      fitFillText(c, d.title, bx + 102, by + 54, 98, 8);
      c.fillStyle = '#1797a8';
      c.font = '800 16px "Inter", sans-serif';
      fitFillText(c, d.price, bx + 102, by + 84, 98, 9);
    });
  }, { isSignage: true });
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
    fitFillText(c, '福建哆头蛏节  •  DUO TOU CLAMS', w * 0.5, 56, 384);

    c.fillStyle = '#5c2d0c';
    c.font = '900 164px "STKaiti", "KaiTi", "Microsoft YaHei", serif';
    fitFillText(c, '蛏霸', w * 0.5 + 4, 210 + 5, w * 0.80);
    const titleG = c.createLinearGradient(0, 110, 0, 290);
    titleG.addColorStop(0, '#fff7d6');
    titleG.addColorStop(0.45, '#d97706');
    titleG.addColorStop(1, '#7c2d12');
    c.fillStyle = titleG;
    fitFillText(c, '蛏霸', w * 0.5, 210, w * 0.80);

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
    fitFillText(c, '8种吃法  •  8 WAYS TO ENJOY', w * 0.5, 463, 326);
  }, { isSignage: true });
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
    fitFillText(c, '铁板盐焗 • 蒜蓉蒸 • 椒盐 • 老酒', w * 0.5, 30, w * 0.84);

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
      fitFillText(c, `STYLE #${i + 1}`, cx, cy + 80, 92);
    }
  }, { isSignage: true });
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

    // Editorial gold typography right panel (strictly fitted inside gold border w/ >= 8% margin!)
    c.textAlign = 'left';
    c.fillStyle = '#fde68a';
    c.font = '700 38px "STKaiti", "KaiTi", "Noto Serif SC", serif';
    fitFillText(c, '莆田福建菜', 296, 104, 174);
    c.fillStyle = '#1797a8';
    c.fillRect(296, 124, 152, 3);
    c.fillStyle = '#f8f5ef';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'PUTIEN', 296, 160, 174);
    c.fillStyle = '#d6c8b4';
    c.font = '500 15px "Inter", sans-serif';
    fitFillText(c, 'MICHELIN ONE-STAR', 296, 188, 174);
    fitFillText(c, 'PURE FUJIAN FLAVOURS', 296, 212, 174);
    c.fillStyle = '#c82829';
    roundRectPath(c, 296, 234, 134, 30, 5);
    c.fill();
    c.fillStyle = '#fef3c7';
    c.font = '700 14px "Inter", sans-serif';
    fitFillText(c, '★  EST. 2000', 310, 254, 108);

    // Thin brushed gold inner frame
    c.strokeStyle = 'rgba(207, 168, 92, 0.55)';
    c.lineWidth = 3;
    c.strokeRect(10, 10, w - 20, h - 20);
  }, { isSignage: true });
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
    roundRectPath(c, 28, 20, 232, 40, 18);
    c.fill();
    c.fillStyle = '#831843';
    c.font = '900 18px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, 'SEASONAL BERRY SERIES', 144, 41, 202, 9);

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
    c.font = '800 28px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'STRAWBERRY', 284, 114, 184);
    fitFillText(c, 'TARO MILK TEA', 284, 150, 184);
    c.fillStyle = '#fde047';
    c.font = '900 40px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'RM 13.90', 284, 214, 184);
    c.fillStyle = '#fce7f3';
    c.font = '600 18px "Inter", sans-serif';
    fitFillText(c, '• Fresh Milk Foam • Brown Sugar Pearls', 42, 290, w * 0.84);
  }, { isSignage: true });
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
    fitFillText(c, 'SIGNATURE MILK FOAM & BREWED TEA', w * 0.5, 40, w * 0.82);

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
      fitFillText(c, name, rx + 12, ry + 22, 204);
      c.fillStyle = '#dc2626';
      c.font = '800 17px "Inter", sans-serif';
      fitFillText(c, price, rx + 12, ry + 44, 204);
    });
  }, { isSignage: true });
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
  // 3. BRIGHT WHITE PROMENADE GALLERY CEILING SOFFIT (y = floorY + 5.30 = 11.30m >= 11.28m!)
  // ==========================================================================
  {
    const ceilY = floorY + 5.30;
    addStatic(new THREE.BoxGeometry(19.6, 0.08, 3.25), whitePlasterMat, -16.8, ceilY + 0.04, -8.10);
    addStatic(new THREE.PlaneGeometry(1.55, 1.05), eggCrateMat, -17.4, ceilY - 0.004, -7.86, Math.PI / 2, 0, 0);
    const dlRingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.016, 16);
    const dlLensGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.020, 14);
    for (const [dx, dz] of [
      [-23.2, -7.45], [-20.4, -7.35], [-14.2, -7.35], [-11.0, -7.55], [-15.8, -7.60], [-19.0, -7.60]
    ]) {
      addStatic(dlRingGeo, brushedSilverMat, dx, ceilY - 0.006, dz);
      addStatic(dlLensGeo, warmUnderLedMat, dx, ceilY - 0.009, dz);
    }
    addStatic(new THREE.CylinderGeometry(0.065, 0.075, 0.025, 12), whitePlasterMat, -13.15, ceilY - 0.01, -7.92);
    addStatic(new THREE.SphereGeometry(0.042, 10, 8), charcoalDeepMat, -13.15, ceilY - 0.035, -7.92);
  }

  // ==========================================================================
  // 4. LEFT — GONG CHA 貢茶 INTERIOR COUNTER & DIGITAL MENUS
  //    Strictly inside real lot G213B (x ∈ [-27.50 .. -22.50], y <= eaveY 9.65m)!
  //    Straddling duplicate valance/transom fascia REMOVED so mallArchitecture.js
  //    renders G213B's Hi-DPI fascia 1:1 with ZERO straddling into PUTIEN!
  // ==========================================================================
  {
    const gcMinX = -27.20;
    const gcMaxX = -22.70;
    const gcW = gcMaxX - gcMinX; // 4.50m
    const gcCX = (gcMinX + gcMaxX) * 0.5; // -24.95

    // Subtle warm under-eave task LED strip tucked inside G213B doorway (strictly below eaveY!)
    addStatic(new THREE.BoxGeometry(gcW - 0.26, 0.036, 0.08), warmUnderLedMat, gcCX, floorY + 3.42, -9.40);

    // 4C. Recessed Barista Backwall, Bright Task-Lit White Tile Wall & Right Cup-Storage Shelf Wall
    addStatic(new THREE.BoxGeometry(gcW, 3.44, 0.18), charcoalDeepMat, gcCX, floorY + 1.72, -10.18);
    addStatic(new THREE.PlaneGeometry(gcW - 0.72, 1.72), whiteTileTrimMat, gcCX - 0.28, floorY + 1.94, -10.085);
    // Stainless overhead prep shelf w/ glowing warm under-shelf task LED bar + syrup bottles & tea canisters!
    addStatic(new THREE.BoxGeometry(2.85, 0.05, 0.30), brushedSilverMat, -24.75, floorY + 1.88, -9.94);
    addStatic(new THREE.BoxGeometry(2.75, 0.025, 0.045), warmUnderLedMat, -24.75, floorY + 1.845, -9.84);
    const canisterGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10);
    for (let k = 0; k < 6; k++) {
      addStatic(canisterGeo, k % 2 === 0 ? brushedSilverMat : redWelcomeMat, -25.75 + k * 0.34, floorY + 2.02, -9.92);
    }

    // Right-side dark shelf return wall tucked inside G213B (x <= -22.70) w/ neat cup stacks
    addStatic(new THREE.BoxGeometry(0.56, 3.44, 1.05), charcoalDeepMat, -23.02, floorY + 1.72, -9.82);
    const cupStackGeo = new THREE.CylinderGeometry(0.045, 0.038, 0.28, 10);
    for (let s = 0; s < 3; s++) {
      addStatic(new THREE.BoxGeometry(0.48, 0.035, 0.26), brushedSilverMat, -23.04, floorY + 1.38 + s * 0.42, -9.52);
      for (let cIdx = -1; cIdx <= 1; cIdx++) {
        addStatic(cupStackGeo, whiteQuartzMat, -23.04 + cIdx * 0.13, floorY + 1.54 + s * 0.42, -9.50);
      }
    }

    // 4D. Vibrant Glowing Magenta & Cyan LCD Digital Menu Screens (strictly inside G213B!)
    addStatic(new THREE.BoxGeometry(1.12, 0.94, 0.07), charcoalDeepMat, -25.18, floorY + 2.60, -9.68, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.06, 0.88), gongChaMagentaMat, -25.18, floorY + 2.60, -9.64, 0.08, 0, 0);
    addStatic(new THREE.BoxGeometry(1.10, 0.94, 0.07), charcoalDeepMat, -24.02, floorY + 2.60, -9.68, 0.08, 0, 0);
    addStatic(new THREE.PlaneGeometry(1.04, 0.88), gongChaCyanMat, -24.02, floorY + 2.60, -9.64, 0.08, 0, 0);

    // 4E. Light Natural-Wood Order Counter DRESSED w/ Tea-Shakers, Brew Urns, POS, Cup Stacks & Acrylic Shield
    const ctrW = 3.28;
    const ctrX = -25.02;
    addStatic(new THREE.BoxGeometry(ctrW - 0.04, 0.12, 0.62), charcoalDeepMat, ctrX, floorY + 0.06, -9.74);
    addStatic(new THREE.BoxGeometry(ctrW, 0.92, 0.68), gongChaWoodMat, ctrX, floorY + 0.58, -9.72);
    addStatic(new THREE.BoxGeometry(ctrW + 0.08, 0.065, 0.76), whiteQuartzMat, ctrX, floorY + 1.07, -9.70);

    // Brushed-stainless double-head bubble-tea shaker machine (left counter)
    addStatic(new THREE.BoxGeometry(0.48, 0.44, 0.36), brushedSilverMat, -25.54, floorY + 1.32, -9.74);
    addStatic(new THREE.CylinderGeometry(0.06, 0.055, 0.24, 10), charcoalDeepMat, -25.64, floorY + 1.44, -9.58);
    addStatic(new THREE.CylinderGeometry(0.06, 0.055, 0.24, 10), charcoalDeepMat, -25.44, floorY + 1.44, -9.58);
    // Twin thermal stainless brewed-tea urn barrels w/ black lids & tap spigots
    const urnGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.46, 12);
    const urnLidGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 12);
    for (const ux of [-24.98, -24.68]) {
      addStatic(urnGeo, brushedSilverMat, ux, floorY + 1.33, -9.80);
      addStatic(urnLidGeo, charcoalDeepMat, ux, floorY + 1.58, -9.80);
      addStatic(new THREE.BoxGeometry(0.03, 0.05, 0.09), charcoalDeepMat, ux, floorY + 1.24, -9.66);
    }
    // Dual POS touchscreen terminal w/ glowing screen + QR payment stand
    addStatic(new THREE.BoxGeometry(0.08, 0.16, 0.08), charcoalDeepMat, -24.22, floorY + 1.16, -9.62);
    addStatic(new THREE.BoxGeometry(0.34, 0.24, 0.045), charcoalDeepMat, -24.22, floorY + 1.28, -9.58, -0.32, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.30, 0.20), posScreenMat, -24.22, floorY + 1.28, -9.554, -0.32, 0, 0);
    addStatic(new THREE.BoxGeometry(0.12, 0.16, 0.04), whiteQuartzMat, -23.92, floorY + 1.18, -9.46, -0.22, 0, 0);
    // Tall neat bubble-tea cup stacks & crimson-banded acrylic cup/straw caddy (right counter)
    addStatic(new THREE.BoxGeometry(0.38, 0.22, 0.28), charcoalDeepMat, -23.60, floorY + 1.21, -9.70);
    for (let cs = 0; cs < 3; cs++) {
      addStatic(cupStackGeo, whiteQuartzMat, -23.70 + cs * 0.10, floorY + 1.38 + (cs % 2) * 0.04, -9.70);
    }
    // Sleek clear acrylic pickup sneeze guard w/ stainless corner clips
    addStatic(new THREE.BoxGeometry(0.84, 0.36, 0.025), clearCurvedGlassMat, -24.94, floorY + 1.28, -9.38);
    addStatic(new THREE.BoxGeometry(0.03, 0.36, 0.03), brushedSilverMat, -25.36, floorY + 1.28, -9.38);
    addStatic(new THREE.BoxGeometry(0.03, 0.36, 0.03), brushedSilverMat, -24.52, floorY + 1.28, -9.38);
    // Interior tiled floor behind counter
    addStatic(new THREE.BoxGeometry(gcW, 0.03, 0.90), whiteTileTrimMat, gcCX, floorY + 0.015, -9.77);

    // 4F. BEVELED MATTE-GREY DIVIDING PIER aligned squarely on G213B/G213A demising line (x = -22.44),
    //     capped cleanly at eaveY (floorY + 3.65m) so it NEVER pierces overhead store fascias!
    const pierX = -22.44;
    const pierW = 0.56;
    const pierD = 1.12;
    addStatic(new THREE.BoxGeometry(pierW - 0.06, 3.54, pierD), matteGreyPierMat, pierX, floorY + 1.84, -9.56);
    addStatic(new THREE.BoxGeometry(pierW, 3.54, pierD - 0.06), matteGreyPierMat, pierX, floorY + 1.84, -9.58);
    const chamferGeo = new THREE.BoxGeometry(0.048, 3.54, 0.048);
    addStatic(chamferGeo, matteGreyBevelMat, pierX - pierW * 0.45, floorY + 1.84, -9.02, 0, Math.PI / 4, 0);
    addStatic(chamferGeo, matteGreyBevelMat, pierX + pierW * 0.45, floorY + 1.84, -9.02, 0, Math.PI / 4, 0);
    addStatic(new THREE.BoxGeometry(pierW - 0.04, 0.08, pierD - 0.04), charcoalDeepMat, pierX, floorY + 0.04, -9.56);
    addStatic(new THREE.BoxGeometry(pierW + 0.02, 0.06, pierD + 0.02), charcoalDeepMat, pierX, floorY + 3.64, -9.56);
  }

  // ==========================================================================
  // 5. CENTER — PUTIEN (REAL LOT G213A: x ∈ [-22.38 .. -12.78]):
  //    TURQUOISE CALLIGRAPHY PIER, CURVED GLASS BAY & DRESSED DINING INTERIOR
  //    Straddling duplicate overhead fascia & 3D letters REMOVED so G213A's
  //    single Hi-DPI fascia from mallArchitecture.js shines unobstructed!
  // ==========================================================================
  {
    // 5D. HERO RICH VIBRANT TURQUOISE-TEAL (#1797a8) CLAD FEATURE PIER + FLUSH GREY CYLINDER TOP
    // Strictly inside G213A (x ∈ [-14.91..-13.59]) & capped cleanly below eaveY (<= floorY + 3.68m)!
    const px = -14.25;
    const pz = -8.93;
    const pw = 1.32; // x ∈ [-14.91 .. -13.59]
    const pd = 1.28; // z ∈ [-9.57 .. -8.29]
    const tealH = 3.44; // y ∈ [6.03 .. 9.47]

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
    addStatic(new THREE.BoxGeometry(pw + 0.03, 0.035, pd + 0.03), bronzeTrimMat, px, floorY + 3.485, pz);
    addStatic(new THREE.CylinderGeometry(0.624, 0.624, 0.18, 22), greyColumnDrumMat, -14.25, floorY + 3.59, -8.95);
    addStatic(new THREE.CylinderGeometry(0.640, 0.640, 0.03, 22), charcoalDeepMat, -14.25, floorY + 3.67, -8.95);

    // 5E. SLIM BRUSHED-SILVER MENU STAND (Left of Turquoise Pier, x = -15.13, z = -9.22 — strictly inside G213A!)
    const mx = -15.13;
    const mz = -9.22;
    addStatic(new THREE.BoxGeometry(0.56, 0.055, 0.44), brushedSilverMat, mx, floorY + 0.028, mz - 0.02);
    addStatic(new THREE.BoxGeometry(0.11, 1.12, 0.11), brushedSilverMat, mx, floorY + 0.60, mz - 0.02);
    addStatic(new THREE.BoxGeometry(0.68, 0.56, 0.12), brushedSilverMat, mx, floorY + 1.22, mz + 0.02, -0.45, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.60, 0.48), putienMenuCardMat, mx, floorY + 1.255, mz + 0.082, -0.45, 0, 0);

    // 5F. WARM-WOOD PROMO STANDEE STRICTLY INSIDE G213A (x = -13.22, spans [-13.70..-12.74] — zero straddle into JOHNNY'S!)
    const sxP = -13.22;
    const szP = -8.76;
    const swP = 0.88;
    const sdP = 0.44;
    addStatic(new THREE.BoxGeometry(swP - 0.06, 0.08, sdP - 0.06), charcoalDeepMat, sxP, floorY + 0.04, szP);
    addStatic(new THREE.BoxGeometry(swP - 0.04, 1.04, sdP - 0.04), darkWalnutMat, sxP, floorY + 0.60, szP);
    const pSlatGeo = new THREE.BoxGeometry(0.038, 1.04, 0.030);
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
    addStatic(new THREE.BoxGeometry(0.70, 0.84, 0.025), whiteQuartzMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.012);
    addStatic(new THREE.PlaneGeometry(0.66, 0.80), promoGridMat, sxP, floorY + 0.62, szP + sdP * 0.5 + 0.027);

    const cutShape = new THREE.Shape();
    cutShape.moveTo(-0.42, 0);
    cutShape.lineTo(0.42, 0);
    cutShape.lineTo(0.42, 0.64);
    cutShape.quadraticCurveTo(0.40, 0.84, 0.20, 0.84);
    cutShape.quadraticCurveTo(0, 0.90, -0.20, 0.84);
    cutShape.quadraticCurveTo(-0.40, 0.84, -0.42, 0.64);
    cutShape.closePath();
    const cutGeo = new THREE.ExtrudeGeometry(cutShape, { depth: 0.052, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 8 });
    addStatic(cutGeo, lightOakSlatMat, sxP, floorY + 1.15, szP - 0.028);
    addStatic(new THREE.PlaneGeometry(0.80, 0.78), promoTopMat, sxP, floorY + 1.56, szP + 0.034);

    // 5G. FULL-HEIGHT CURVED WARM-TIMBER MULLIONED GLASS DINING BAY STRICTLY INSIDE G213A (x ∈ [-13.62 .. -12.82]!)
    const curvePts = [
      [-13.62, -9.12],
      [-13.34, -9.04],
      [-13.06, -9.12],
      [-12.82, -9.42]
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

    // Bright Warmly Lit Curved Dining Room Backdrop strictly inside G213A (x ∈ [-13.65..-12.85])
    addStatic(new THREE.BoxGeometry(0.84, 3.24, 0.14), warmCreamSoftGlowMat, -13.25, floorY + 1.62, -9.92);
    addStatic(new THREE.BoxGeometry(0.82, 1.32, 0.06), putienWoodPanelMat, -13.25, floorY + 0.66, -9.83);
    addStatic(new THREE.BoxGeometry(0.76, 0.05, 0.08), warmCoveGlowMat, -13.25, floorY + 3.08, -9.78);

    // 5H. CURVED WARM-LIT BACKLIT COVE CEILING, DRESSED PUTIEN DINING HALL & HANGING LANTERN PENDANTS
    // Strictly inside G213A (x ∈ [-22.12 .. -12.92], y <= floorY + 3.66m < eaveY)!
    const coveArcPts = [
      [-21.40, -9.15],
      [-20.10, -9.32],
      [-18.85, -9.45],
      [-17.50, -9.50],
      [-16.15, -9.42],
      [-14.95, -9.22]
    ];
    for (let i = 0; i < coveArcPts.length - 1; i++) {
      const [x1, z1] = coveArcPts[i];
      const [x2, z2] = coveArcPts[i + 1];
      const segLen = Math.hypot(x2 - x1, z2 - z1);
      const midX = (x1 + x2) * 0.5;
      const midZ = (z1 + z2) * 0.5;
      const segYaw = -Math.atan2(z2 - z1, x2 - x1);
      addStatic(new THREE.BoxGeometry(segLen + 0.08, 0.56, 0.24), warmCreamPlasterMat, midX, floorY + 3.36, midZ, 0, segYaw, 0);
      addStatic(new THREE.BoxGeometry(segLen + 0.06, 0.055, 0.10), warmCoveGlowMat, midX, floorY + 3.06, midZ + 0.08, 0, segYaw, 0);
    }
    addStatic(new THREE.BoxGeometry(8.90, 0.58, 1.12), warmCreamPlasterMat, -17.50, floorY + 3.36, -9.85);
    addStatic(new THREE.BoxGeometry(8.90, 0.42, 1.78), warmCreamSoftGlowMat, -17.50, floorY + 2.78, -10.68);
    addStatic(new THREE.BoxGeometry(6.30, 0.055, 0.09), warmCoveGlowMat, -18.05, floorY + 2.58, -9.82);

    // Warm pin-spot architectural downlights across curved foyer & dining ceiling
    const intDlGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.02, 12);
    for (const [lx, lz, ly] of [
      [-20.1, -9.55, floorY + 3.05], [-18.3, -9.65, floorY + 3.05], [-16.5, -9.60, floorY + 3.05],
      [-19.2, -10.35, floorY + 2.56], [-17.4, -10.35, floorY + 2.56], [-15.8, -10.35, floorY + 2.56],
      [-13.30, -9.45, floorY + 3.16]
    ]) {
      addStatic(intDlGeo, warmUnderLedMat, lx, ly, lz);
    }

    // Hanging Woven-Bronze & Frosted-Glass Lantern Pendants (strictly inside G213A!)
    const cordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.56, 6);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.115, 0.095, 0.25, 12);
    const lanternCapGeo = new THREE.CylinderGeometry(0.08, 0.125, 0.05, 12);
    const lanternRingGeo = new THREE.TorusGeometry(0.126, 0.012, 6, 14);
    const lanternSpots = [
      [-13.42, floorY + 2.56, -9.42],
      [-13.06, floorY + 2.66, -9.46],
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

    // LEFT WARM-WOOD ARCHITECTURAL FEATURE WALL (strictly inside G213A!)
    addStatic(new THREE.BoxGeometry(2.14, 3.04, 0.68), putienWoodPanelMat, -20.55, floorY + 1.52, -9.96);
    addStatic(new THREE.BoxGeometry(2.14, 0.42, 0.72), warmCreamPlasterMat, -20.55, floorY + 2.84, -9.94);
    addStatic(new THREE.BoxGeometry(2.06, 0.04, 0.05), warmCoveGlowMat, -20.55, floorY + 2.62, -9.59);
    addStatic(new THREE.BoxGeometry(1.36, 0.88, 0.055), brushedBrassMat, -20.50, floorY + 1.82, -9.61);
    addStatic(new THREE.PlaneGeometry(1.28, 0.80), putienGalleryMat, -20.50, floorY + 1.82, -9.578);
    addStatic(new THREE.BoxGeometry(2.14, 0.10, 0.70), darkWalnutMat, -20.55, floorY + 0.05, -9.96);
    for (let s = 0; s < 3; s++) {
      addStatic(new THREE.BoxGeometry(0.065, 3.02, 0.11), warmHoneyTeakMat, -21.50 + s * 0.19, floorY + 1.51, -9.52);
    }

    // Warm-Oak Architectural Interior Column cleanly sheathing interior stile (-15.78, -10.00)
    addStatic(new THREE.BoxGeometry(0.24, 2.98, 0.24), putienWoodPanelMat, -15.78, floorY + 1.49, -10.00);
    addStatic(new THREE.BoxGeometry(0.28, 0.08, 0.28), brushedBrassMat, -15.78, floorY + 0.04, -10.00);

    // Main Warm Cream-and-Wood Open Dining Hall Floor & Panelized Rear Wall (strictly inside G213A!)
    addStatic(new THREE.BoxGeometry(7.20, 0.032, 2.15), gongChaWoodMat, -17.58, floorY + 0.016, -10.45);
    addStatic(new THREE.BoxGeometry(6.80, 2.86, 0.14), warmCreamPlasterMat, -17.58, floorY + 1.43, -11.42);
    addStatic(new THREE.BoxGeometry(6.60, 1.38, 0.08), putienWoodPanelMat, -17.58, floorY + 0.69, -11.34);
    addStatic(new THREE.BoxGeometry(6.62, 0.06, 0.11), brushedBrassMat, -17.58, floorY + 1.39, -11.33);
    addStatic(new THREE.BoxGeometry(6.40, 0.06, 0.08), warmCoveGlowMat, -17.58, floorY + 2.54, -11.32);
    for (const ax of [-18.45, -16.85]) {
      addStatic(new THREE.BoxGeometry(1.18, 0.72, 0.04), warmTimberMullionMat, ax, floorY + 1.98, -11.34);
      addStatic(new THREE.PlaneGeometry(1.10, 0.64), putienGalleryMat, ax, floorY + 1.98, -11.315);
    }

    // DRESSED HERO WARM-WALNUT & CREAM-MARBLE RECEPTION DESK (strictly inside G213A!)
    const rxD = -16.10;
    const rzD = -9.96;
    const rwD = 2.42;
    addStatic(new THREE.BoxGeometry(rwD, 1.16, 0.68), putienWoodPanelMat, rxD, floorY + 0.59, rzD);
    addStatic(new THREE.BoxGeometry(rwD + 0.08, 0.08, 0.74), whiteQuartzMat, rxD, floorY + 1.19, rzD);
    addStatic(new THREE.BoxGeometry(rwD - 0.12, 0.04, 0.06), warmCoveGlowMat, rxD, floorY + 0.06, rzD + 0.33);
    addStatic(new THREE.BoxGeometry(rwD + 0.02, 0.035, 0.04), brushedBrassMat, rxD, floorY + 1.10, rzD + 0.34);
    addStatic(new THREE.BoxGeometry(0.07, 0.16, 0.07), charcoalDeepMat, rxD - 0.55, floorY + 1.26, rzD - 0.04);
    addStatic(new THREE.BoxGeometry(0.32, 0.24, 0.04), charcoalDeepMat, rxD - 0.55, floorY + 1.38, rzD, -0.32, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.28, 0.20), posScreenMat, rxD - 0.55, floorY + 1.38, rzD + 0.024, -0.32, 0, 0);
    for (let mf = 0; mf < 3; mf++) {
      addStatic(new THREE.BoxGeometry(0.28, 0.024, 0.36), mf % 2 === 0 ? putienTealSideMat : darkWalnutMat, rxD + 0.05, floorY + 1.22 + mf * 0.026, rzD + 0.04, 0, 0.12 * mf, 0);
    }
    addStatic(new THREE.CylinderGeometry(0.07, 0.085, 0.03, 12), brushedBrassMat, rxD + 0.62, floorY + 1.22, rzD - 0.04);
    addStatic(new THREE.CylinderGeometry(0.015, 0.015, 0.28, 8), brushedBrassMat, rxD + 0.62, floorY + 1.36, rzD - 0.04);
    addStatic(new THREE.SphereGeometry(0.095, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), lanternBulbMat, rxD + 0.62, floorY + 1.46, rzD - 0.04);
    addStatic(new THREE.CylinderGeometry(0.045, 0.06, 0.18, 10), putienTealSideMat, rxD - 0.18, floorY + 1.29, rzD - 0.12);
    addStatic(new THREE.SphereGeometry(0.08, 8, 6), foliageGreenMat, rxD - 0.18, floorY + 1.43, rzD - 0.12);

    // REAL SCULPTED DINING TABLES & GROUNDED 4-LEG CHAIRS (strictly inside G213A!)
    const tblTopGeo = new THREE.CylinderGeometry(0.50, 0.50, 0.05, 16);
    const tblLegGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.72, 10);
    const tblBaseGeo = new THREE.CylinderGeometry(0.26, 0.28, 0.04, 12);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.06, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.42, 0.05);
    const chairLegGeo = new THREE.CylinderGeometry(0.018, 0.015, 0.44, 6);
    const bowlGeo = new THREE.CylinderGeometry(0.085, 0.055, 0.055, 10);
    for (const [tx, tz] of [[-18.35, -10.65], [-17.15, -10.82]]) {
      addStatic(tblTopGeo, lightOakSlatMat, tx, floorY + 0.76, tz);
      addStatic(tblLegGeo, darkWalnutMat, tx, floorY + 0.39, tz);
      addStatic(tblBaseGeo, darkWalnutMat, tx, floorY + 0.04, tz);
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
      [-13.22, -8.74, 1.32, 0.88], // Warm-wood 蛏霸 promo standee (strictly inside G213A!)
      [-22.44, -9.35, 0.96, 1.38], // Beveled matte-grey dividing pier on G213B/G213A boundary
      [-25.02, -9.50, 3.68, 0.96], // Gong cha natural-wood counter toe-kick (strictly inside G213B!)
      [-13.25, -9.20, 1.10, 0.72]  // PUTIEN curved timber-mullioned glass bay sill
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
