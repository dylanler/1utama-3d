// ============================================================================
// POV-16 HERO MODULE — 1F Old Wing AEON Department Store & Boost Juice Bars
// Round-33 Phase 3 Full-Facade Convergence (externalFullFacadeLots=['F120','F121']):
//  - Locked Cam: floor 2 (1F, y=12.0), (-38.5, 13.68, -16.2), yaw=1.5, pitch=0.01
//  - RIGHT: Wide-open canonical 1F AEON Department Store portal owning F120+F121
//    (fBm veined Carrara marble piers, brushed-bronze BUSINESS HOURS plaque,
//    honey-oak crown at storeH=4.96, blush-cream fascia, bold 3D glowing magenta
//    AEON channel letters, clear acrylic EAS gates & deep sunlit 3D luggage &
//    menswear sales floor; ZERO overlap with shifted native VINCCI / CHRISTY NG!).
//  - ISLANDS (100% 360°-finished, strictly North of z = -10.55 under solid 2F slab):
//    * Near-left luxury fragrance showcase kiosk (-41.60, -12.44) w/ 4-sided editorial
//      lightboxes, crystal perfume flacons & 4-sided cantilevered track-light gantry.
//    * Vibrant lime-green BOOST JUICE BARS island kiosk (-48.10..-44.75, -13.40..-10.65)
//      strictly East of real col (-49.0, -11.3) (0.00m column overlap, 0% void overhang,
//      2.20m open aisle to Fragrance Kiosk) + flush white ceiling collar on (-49.0, -11.3)!
//  - CEILING: Smooth warm-white plaster soffit bay strictly at y = 17.34m (>= 17.28m,
//    stopping South of z=-20.46 so ZERO duplicate egg-crate!) concealing base tan
//    ceiling / perpendicular light strips, w/ 4 transverse troughs & 15 pot lights.
//  - SIGNAGE: 100% fitFillText (../../graphics/textFit.js) + isSignage anisotropy=8.
// ============================================================================

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['F120', 'F121'];
export const externalFullFacadeLots = ['F120', 'F121'];

function hash2(ix, iy) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}
function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function fbm(x, y) {
  let val = 0;
  let amp = 0.52;
  let freq = 1.0;
  for (let i = 0; i < 4; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.08;
    amp *= 0.48;
  }
  return val;
}

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false, isSignage = false, logicalW = w, logicalH = h } = {}) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array(16).fill(255);
    const dt = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
    if (isSignage) {
      dt.wrapS = THREE.ClampToEdgeWrapping;
      dt.wrapT = THREE.ClampToEdgeWrapping;
      dt.anisotropy = 8;
      dt.userData = { ...(dt.userData || {}), isSignage: true };
    }
    dt.needsUpdate = true;
    return dt;
  }
  const c = document.createElement('canvas');
  const scale = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((w * scale) / 8) * 8);
  const rh = Math.max(64, Math.round((h * scale) / 8) * 8);
  c.width = rw;
  c.height = rh;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (alpha) g.clearRect(0, 0, rw, rh);
  if (rw !== logicalW || rh !== logicalH) {
    g.save();
    g.scale(rw / logicalW, rh / logicalH);
    drawFn(g, logicalW, logicalH);
    g.restore();
  } else {
    drawFn(g, logicalW, logicalH);
  }
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isSignage ? 8 : 2;
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const ceilY = fy + 5.34; // Smooth matte plaster soffit at 17.34m (>= 17.28m, 38cm above storeH=4.96!)

  // Sync AEON 1F North Portal X-bounds dynamically to canonical F120+F121 lots in ctx.STORES (exact canonical -55.88..-39.36!)
  let aeonXMin = -55.88;
  let aeonXMax = -39.36;
  if (Array.isArray(ctx.STORES)) {
    const aeonLots = ctx.STORES.filter((s) => s.floor === 2 && (s.lot === 'F120' || s.lot === 'F121'));
    if (aeonLots.length > 0) {
      aeonXMin = Math.min(...aeonLots.map((s) => s.x - s.width * 0.5));
      aeonXMax = Math.max(...aeonLots.map((s) => s.x + s.width * 0.5));
    }
  }

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV16_AEON_BoostJuice_Hero';
  group.add(heroGroup);

  // Separate group for floor contact shadows (renderOrder=4 above Reflector=2; batched into 1 draw call!)
  const aoShadowGroup = new THREE.Group();
  aoShadowGroup.name = 'POV16_ContactShadows';
  heroGroup.add(aoShadowGroup);

  const defaultParent = heroGroup;

  // Safe mesh helper (NEVER Object.assign on Three.js position/rotation!)
  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = defaultParent) => {
    const internedMat = Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat);
    const m = new THREE.Mesh(geo, internedMat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ==========================================================================
  // 1. PHOTOREALISTIC PROCEDURAL CANVAS2D TEXTURES
  // ==========================================================================

  // 1A. Soft radial AO contact-shadow texture
  const aoTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    grad.addColorStop(0.0, 'rgba(18, 16, 14, 0.50)');
    grad.addColorStop(0.54, 'rgba(18, 16, 14, 0.20)');
    grad.addColorStop(1.0, 'rgba(18, 16, 14, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });

  const aoMat = internMaterial(new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  }));
  const aoPlaneGeo = new THREE.PlaneGeometry(1, 1);

  const addContactShadow = (x, z, sx, sz) => {
    const m = new THREE.Mesh(aoPlaneGeo, aoMat);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.position.set(x, fy + 0.027, z);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    aoShadowGroup.add(m);
    return m;
  };

  // 1B. Boost Juice Canopy Fascia Texture (1024x192 — rich deep-to-bright lime w/ fitFillText)
  const boostFasciaTex = makeCanvasTex(THREE, 1024, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#78c000');
    gr.addColorStop(0.52, '#5fa100');
    gr.addColorStop(1, '#447800');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle diagonal citrus sheen + crisp top specular rim & yellow-lime bottom trim
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.fillRect(0, 0, w, 9);
    g.fillStyle = 'rgba(217, 249, 157, 0.14)';
    g.beginPath();
    g.moveTo(0, h);
    g.lineTo(240, 0);
    g.lineTo(360, 0);
    g.lineTo(120, h);
    g.closePath();
    g.fill();
    g.fillStyle = '#bef264';
    g.fillRect(0, h - 10, w, 10);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = 'rgba(20, 48, 0, 0.48)';
    g.shadowBlur = 7;
    g.shadowOffsetY = 3;
    g.fillStyle = '#ffffff';
    g.font = 'italic 900 66px "Inter", Arial, sans-serif';
    fitFillText(g, 'BOOST JUICE BARS', w * 0.5, 76, Math.floor(w * 0.82));
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.fillStyle = '#fef9c3';
    g.font = 'italic 700 28px Georgia, serif';
    fitFillText(g, 'the way you feel   •   fresh smoothies & juices', w * 0.5, 140, Math.floor(w * 0.82));
  }, { isSignage: true });

  // 1C. Boost Juice Front Counter Graphic (1024x256 — AO shaded + chunky orange BOOST + "the way you feel")
  const boostCounterTex = makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0.0, '#5a9900');
    gr.addColorStop(0.18, '#6eb400');
    gr.addColorStop(0.82, '#62a400');
    gr.addColorStop(1.0, '#447600');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle organic citrus bokeh waves
    const bk1 = g.createRadialGradient(145, 200, 10, 145, 200, 120);
    bk1.addColorStop(0, 'rgba(217, 249, 157, 0.24)');
    bk1.addColorStop(1, 'rgba(217, 249, 157, 0)');
    g.fillStyle = bk1;
    g.fillRect(0, 0, 320, h);

    // Authentic chunky orange-with-deep-green-and-gold-outline BOOST logo (fitStrokeText + fitFillText synced!)
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 900 96px "Inter", Arial, sans-serif';
    g.lineJoin = 'round';
    g.strokeStyle = '#1f4200';
    g.lineWidth = 18;
    fitStrokeText(g, 'BOOST', w * 0.34, 134, 400);
    g.strokeStyle = '#facc15';
    g.lineWidth = 7;
    fitStrokeText(g, 'BOOST', w * 0.34, 134, 400);
    const bGrad = g.createLinearGradient(0, 82, 0, 186);
    bGrad.addColorStop(0, '#fb923c');
    bGrad.addColorStop(0.55, '#f97316');
    bGrad.addColorStop(1, '#dc4c08');
    g.fillStyle = bGrad;
    fitFillText(g, 'BOOST', w * 0.34, 134, 400);

    // Crisp "the way you feel" tagline
    g.textAlign = 'left';
    g.fillStyle = '#e4f9b8';
    g.font = 'italic 700 39px Georgia, serif';
    fitFillText(g, 'the way', w * 0.59, 106, 320);
    g.fillStyle = '#ffffff';
    g.font = 'italic 800 43px Georgia, serif';
    fitFillText(g, 'you feel', w * 0.59, 156, 320);

    // Soft realistic countertop overhang shadow at top + kickplate AO at bottom
    const topSh = g.createLinearGradient(0, 0, 0, 28);
    topSh.addColorStop(0, 'rgba(15, 32, 0, 0.42)');
    topSh.addColorStop(1, 'rgba(15, 32, 0, 0)');
    g.fillStyle = topSh;
    g.fillRect(0, 0, w, 28);
  }, { isSignage: true });

  // 1H. Painterly Studio-Lit Boost Juice Tropical Fruit Pillar Decal (512x512 — ZERO flat clip-art!)
  const boostPillarTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Rich deep orchard green backdrop with studio vignette
    const bg = g.createRadialGradient(w * 0.45, h * 0.46, 20, w * 0.5, h * 0.5, 360);
    bg.addColorStop(0.0, '#5a9c08');
    bg.addColorStop(0.60, '#447c04');
    bg.addColorStop(1.0, '#2c5402');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Layered botanical shadow leaves behind fruit
    for (let l = 0; l < 7; l++) {
      const lx = 80 + l * 62;
      const ly = 130 + (l % 3) * 115;
      g.fillStyle = l % 2 === 0 ? 'rgba(20, 62, 10, 0.32)' : 'rgba(132, 204, 22, 0.14)';
      g.beginPath();
      g.ellipse(lx, ly, 76, 28, -0.5 + (l % 3) * 0.45, 0, Math.PI * 2);
      g.fill();
    }

    // Rich volumetrically shaded tropical pineapple (left-center, matching photo!)
    const px = 162, py = 278;
    // Layered spiky deep-emerald & lime-highlighted crown fronds
    for (let lf = -4; lf <= 4; lf++) {
      const ang = lf * 0.19;
      const len = 115 - Math.abs(lf) * 10;
      const fg = g.createLinearGradient(px, py - 85, px + Math.sin(ang) * len, py - 85 - len);
      fg.addColorStop(0, '#14532d');
      fg.addColorStop(0.6, '#228b22');
      fg.addColorStop(1, '#84cc16');
      g.fillStyle = fg;
      g.beginPath();
      g.moveTo(px + lf * 7, py - 76);
      g.quadraticCurveTo(px + lf * 18, py - 132, px + Math.sin(ang) * len, py - 84 - Math.cos(ang) * len);
      g.quadraticCurveTo(px + lf * 10 + 10, py - 118, px + lf * 7 + 12, py - 76);
      g.closePath();
      g.fill();
    }

    // Cast shadow beneath pineapple
    const pSh = g.createRadialGradient(px + 12, py + 88, 8, px + 12, py + 88, 76);
    pSh.addColorStop(0, 'rgba(12, 28, 0, 0.55)');
    pSh.addColorStop(1, 'rgba(12, 28, 0, 0)');
    g.fillStyle = pSh;
    g.fillRect(px - 70, py + 30, 170, 120);

    // 3D-shaded spherical golden pineapple body w/ individual shaded diamond eyes
    g.save();
    g.beginPath();
    g.ellipse(px, py, 66, 92, 0, 0, Math.PI * 2);
    g.clip();
    const bodyG = g.createRadialGradient(px - 24, py - 32, 10, px, py, 102);
    bodyG.addColorStop(0.0, '#fef08a');
    bodyG.addColorStop(0.42, '#eab308');
    bodyG.addColorStop(0.78, '#b45309');
    bodyG.addColorStop(1.0, '#6b2f06');
    g.fillStyle = bodyG;
    g.fillRect(px - 70, py - 96, 140, 192);
    // Shaded diamond scale facets
    for (let row = -5; row <= 5; row++) {
      for (let col = -4; col <= 4; col++) {
        const dx = px + col * 24 + (row % 2) * 12;
        const dy = py + row * 22;
        g.strokeStyle = 'rgba(92, 38, 6, 0.42)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(dx, dy - 11); g.lineTo(dx + 12, dy); g.lineTo(dx, dy + 11); g.lineTo(dx - 12, dy);
        g.closePath();
        g.stroke();
        g.fillStyle = 'rgba(255, 250, 200, 0.24)';
        g.beginPath(); g.arc(dx - 3, dy - 3, 3.2, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();

    // Rich juicy sliced citrus orange & glossy crimson berries lower-right
    const ox = 352, oy = 374;
    const oGrad = g.createRadialGradient(ox - 10, oy - 10, 6, ox, oy, 56);
    oGrad.addColorStop(0, '#fed7aa');
    oGrad.addColorStop(0.72, '#f97316');
    oGrad.addColorStop(0.88, '#fff7ed');
    oGrad.addColorStop(1, '#c2410c');
    g.fillStyle = oGrad;
    g.beginPath(); g.arc(ox, oy, 54, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255, 247, 237, 0.72)';
    g.lineWidth = 3;
    for (let seg = 0; seg < 8; seg++) {
      const a = (seg / 8) * Math.PI * 2;
      g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Math.cos(a) * 44, oy + Math.sin(a) * 44); g.stroke();
    }

    // Glossy shaded ripe strawberry & blueberries
    const sbG = g.createRadialGradient(264, 392, 4, 274, 404, 34);
    sbG.addColorStop(0, '#fda4af');
    sbG.addColorStop(0.35, '#e11d48');
    sbG.addColorStop(1, '#881337');
    g.fillStyle = sbG;
    g.beginPath(); g.ellipse(274, 404, 28, 32, -0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.beginPath(); g.ellipse(264, 392, 6, 3.5, -0.5, 0, Math.PI * 2); g.fill();

    // Crisp softly shadowed "tasty!" brand script
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = 'rgba(14, 34, 0, 0.50)';
    g.shadowBlur = 10;
    g.fillStyle = '#d9f99d';
    g.font = 'italic 800 56px Georgia, serif';
    fitFillText(g, 'tasty!', 366, 224, 210);
    g.shadowBlur = 0;
    g.fillStyle = 'rgba(236, 252, 203, 0.90)';
    g.font = '700 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'LOVE LIFE  •  FRESH FRUIT', 366, 272, 210);

    // Top & bottom ambient occlusion shading where pillar meets canopy & counter
    const topAO = g.createLinearGradient(0, 0, 0, 56);
    topAO.addColorStop(0, 'rgba(10, 22, 0, 0.55)');
    topAO.addColorStop(1, 'rgba(10, 22, 0, 0)');
    g.fillStyle = topAO;
    g.fillRect(0, 0, w, 56);
    const botAO = g.createLinearGradient(0, h - 42, 0, h);
    botAO.addColorStop(0, 'rgba(10, 22, 0, 0)');
    botAO.addColorStop(1, 'rgba(10, 22, 0, 0.35)');
    g.fillStyle = botAO;
    g.fillRect(0, h - 42, w, 42);
  }, { isSignage: true });

  // 1E. Vivid Color-Blocked Boost Juice Digital Menu TV Texture (768x576 Hi-DPI — rich photographic contrast, fitFillText!)
  const makeBoostMenuTex = (variant = 0) => makeCanvasTex(THREE, 768, 576, (g, w, h) => {
    g.save();
    g.scale(w / 512, h / 384);
    const vw = 512;
    const vh = 384;
    // Soft muted sage-cream LCD base (prevents bloom washout while making vivid color blocks pop!)
    g.fillStyle = '#dde6d2';
    g.fillRect(0, 0, vw, vh);

    // Rich top Boost brand banner
    g.fillStyle = '#3f7300';
    g.fillRect(0, 0, vw, 40);
    g.fillStyle = '#bef264';
    g.fillRect(0, 36, vw, 4);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = 'italic 900 20px "Inter", Arial, sans-serif';
    fitFillText(g, 'BOOST JUICE', 20, 19, 190);
    g.textAlign = 'right';
    g.fillStyle = '#fef08a';
    g.font = '800 13px "Inter", Arial, sans-serif';
    fitFillText(g, variant === 0 ? 'SMOOTHIES • SUPERFOODS' : 'FRESH JUICES • CRUSHES', vw - 20, 19, 240);

    // Top-half VIBRANT COLOR-BLOCKED HERO SMOOTHIE PHOTOGRAPHY TILES (readable from 8m!)
    const heroes = variant === 0
      ? [
          { x: 12, bg1: '#f97316', bg2: '#c2410c', cup1: '#fdba74', cup2: '#ea580c', title: 'MANGO MAGIC', price: 'RM15.5' },
          { x: 176, bg1: '#ec4899', bg2: '#9d174d', cup1: '#fbcfe8', cup2: '#db2777', title: 'ALL BERRY BANG', price: 'RM15.5' },
          { x: 340, bg1: '#65a30d', bg2: '#365314', cup1: '#d9f99d', cup2: '#4d7c0f', title: 'GREEN TEA MANGO', price: 'RM16.5' }
        ]
      : [
          { x: 12, bg1: '#e11d48', bg2: '#881337', cup1: '#fda4af', cup2: '#be123c', title: 'BERRY CRUSH', price: 'RM14.5' },
          { x: 176, bg1: '#0284c7', bg2: '#075985', cup1: '#bae6fd', cup2: '#0369a1', title: 'WONDER MELON', price: 'RM14.9' },
          { x: 340, bg1: '#d97706', bg2: '#92400e', cup1: '#fde68a', cup2: '#b45309', title: '5 A DAY JUICE', price: 'RM14.5' }
        ];

    for (const hr of heroes) {
      const tw = 158, th = 148, ty = 48;
      const tg = g.createLinearGradient(hr.x, ty, hr.x, ty + th);
      tg.addColorStop(0, hr.bg1);
      tg.addColorStop(1, hr.bg2);
      g.fillStyle = tg;
      g.fillRect(hr.x, ty, tw, th);

      // Soft studio highlight burst behind smoothie cup
      const burst = g.createRadialGradient(hr.x + tw * 0.5, ty + 70, 6, hr.x + tw * 0.5, ty + 70, 58);
      burst.addColorStop(0, 'rgba(255,255,255,0.48)');
      burst.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = burst;
      g.fillRect(hr.x, ty, tw, th);

      // Large shaded glossy Boost smoothie cup w/ dome lid & signature lime straw
      const cx = hr.x + tw * 0.5;
      g.strokeStyle = '#bef264';
      g.lineWidth = 6;
      g.beginPath(); g.moveTo(cx + 4, ty + 14); g.lineTo(cx - 2, ty + 48); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath(); g.arc(cx, ty + 48, 28, Math.PI, 0); g.fill();
      const cg = g.createLinearGradient(cx - 26, ty + 48, cx + 26, ty + 110);
      cg.addColorStop(0, hr.cup1);
      cg.addColorStop(0.55, hr.cup2);
      cg.addColorStop(1, hr.bg2);
      g.fillStyle = cg;
      g.beginPath();
      g.moveTo(cx - 28, ty + 48); g.lineTo(cx + 28, ty + 48);
      g.lineTo(cx + 20, ty + 112); g.lineTo(cx - 20, ty + 112);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.34)';
      g.fillRect(cx - 18, ty + 54, 7, 50);
      g.fillStyle = '#ffffff';
      g.fillRect(cx - 22, ty + 74, 44, 14);
      g.fillStyle = '#4d7c0f';
      g.textAlign = 'center';
      g.font = 'italic 900 10px "Inter", Arial, sans-serif';
      fitFillText(g, 'BOOST', cx, ty + 81, 38);

      g.fillStyle = '#ffffff';
      g.font = '900 13px "Inter", Arial, sans-serif';
      fitFillText(g, hr.title, cx, ty + 126, tw - 16);
      g.fillStyle = '#fef08a';
      g.font = '800 12px "Inter", Arial, sans-serif';
      fitFillText(g, hr.price, cx, ty + 140, tw - 16);
    }

    // Bottom-half crisp high-contrast two-column menu listing
    const cols = variant === 0
      ? [
          { title: 'MOST POPULAR', bg: '#ea580c', items: [['Soraya’s Fav', 'RM15.9'], ['King William Choc', 'RM16.5'], ['Banana Buzz', 'RM14.9'], ['Blueberry Blast', 'RM15.9']] },
          { title: 'SUPER SMOOTHIES', bg: '#4d7c0f', items: [['Gym Junkie', 'RM16.9'], ['Superfruit Energy', 'RM16.5'], ['Immunity Juice', 'RM15.5'], ['Energiser Blend', 'RM14.9']] }
        ]
      : [
          { title: 'BERRY & TROPICAL', bg: '#be123c', items: [['Strawberry Squeeze', 'RM14.9'], ['Wild Berry Juice', 'RM15.5'], ['Raspberry Ripple', 'RM15.9'], ['Lychee Berry', 'RM15.5']] },
          { title: 'CRUSHES & ICED', bg: '#0369a1', items: [['Mango Lychee', 'RM15.5'], ['Passion Mango', 'RM14.9'], ['Pineapple Mint', 'RM14.9'], ['Tropical Crush', 'RM14.9']] }
        ];

    cols.forEach((col, ci) => {
      const cx = 12 + ci * 248;
      const cw = 240;
      g.fillStyle = col.bg;
      g.fillRect(cx, 204, cw, 28);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '800 15px "Inter", Arial, sans-serif';
      fitFillText(g, col.title, cx + cw * 0.5, 218, cw - 20);

      col.items.forEach(([name, price], ri) => {
        const ry = 236 + ri * 30;
        g.fillStyle = ri % 2 === 0 ? '#f4f7f0' : '#d5e0ca';
        g.fillRect(cx, ry, cw, 27);
        g.fillStyle = '#0f172a';
        g.textAlign = 'left';
        g.font = '800 13px "Inter", Arial, sans-serif';
        fitFillText(g, name, cx + 10, ry + 14, 152);
        g.fillStyle = '#365314';
        g.textAlign = 'right';
        g.font = '900 13px "Inter", Arial, sans-serif';
        fitFillText(g, price, cx + cw - 8, ry + 14, 62);
      });
    });

    // Dark green footer strip (strict fitFillText <= 0.84*w margin!)
    g.fillStyle = '#2c5200';
    g.fillRect(0, vh - 24, vw, 24);
    g.fillStyle = '#d9f99d';
    g.textAlign = 'center';
    g.font = '700 12px "Inter", Arial, sans-serif';
    fitFillText(g, 'ORIGINAL • MEDIUM • KIDS   |   98% FAT FREE • REAL FRUIT', vw * 0.5, vh - 12, Math.floor(vw * 0.84));
    g.restore();
  }, { isSignage: true });

  // 1F. Boost Juice Counter Micro-Tabs & Cashless QR POS Screen (256x96 & 256x192)
  const makeBoostTabTex = (label, bgHex) => makeCanvasTex(THREE, 256, 96, (g, w, h) => {
    g.fillStyle = bgHex;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#bef264';
    g.lineWidth = 4;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 30px "Inter", Arial, sans-serif';
    fitFillText(g, label, w * 0.5, h * 0.5, Math.floor(w * 0.82));
  }, { isSignage: true });
  const boostOrderTabTex = makeBoostTabTex('ORDER HERE', '#3f7300');
  const boostCollectTabTex = makeBoostTabTex('COLLECT HERE', '#ea580c');

  const boostPosQrTex = makeCanvasTex(THREE, 256, 192, (g, w, h) => {
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#65a30d';
    g.fillRect(0, 0, w, 38);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 900 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'BOOST • CASHLESS', w * 0.5, 19, w - 24);
    g.fillStyle = '#ffffff';
    g.fillRect(26, 52, 92, 92);
    g.fillStyle = '#0f172a';
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c * 2) % 3 === 0 || (r < 2 && c < 2) || (r > 3 && c < 2) || (r < 2 && c > 3)) {
          g.fillRect(34 + c * 12, 60 + r * 12, 9, 9);
        }
      }
    }
    g.textAlign = 'left';
    g.fillStyle = '#ec4899';
    g.font = '800 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'DuitNow QR', 132, 78, 108);
    g.fillStyle = '#cbd5e1';
    g.font = '700 13px "Inter", Arial, sans-serif';
    fitFillText(g, 'SCAN TO PAY', 132, 106, 108);
    g.fillStyle = '#bef264';
    g.font = '700 12px "Inter", Arial, sans-serif';
    fitFillText(g, 'VIBE CLUB', 132, 130, 108);
    g.textAlign = 'center';
    g.fillStyle = '#94a3b8';
    g.font = '600 11px "Inter", Arial, sans-serif';
    fitFillText(g, 'VISA • MASTERCARD • TNG eWALLET', w * 0.5, 172, w - 24);
  }, { isSignage: true });

  // 1J. Sophisticated Luxury Fragrance Editorial Campaign Lightbox (1024x512 Hi-DPI — ZERO clip-art daisies!)
  const floralLightboxTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    g.save();
    g.scale(w / 512, h / 256);
    const vw = 512;
    const vh = 256;
    // Moody luxury velvet studio backdrop (deep obsidian-plum -> warm rose-violet -> champagne glow!)
    const bg = g.createLinearGradient(0, 0, vw, vh);
    bg.addColorStop(0.0, '#1a0e24');
    bg.addColorStop(0.42, '#3b1848');
    bg.addColorStop(0.78, '#6b2768');
    bg.addColorStop(1.0, '#2a1230');
    g.fillStyle = bg;
    g.fillRect(0, 0, vw, vh);

    // Warm golden-rose studio spotlight aura behind editorial perfume hero
    const aura = g.createRadialGradient(365, 132, 16, 365, 132, 185);
    aura.addColorStop(0.0, 'rgba(253, 224, 178, 0.72)');
    aura.addColorStop(0.38, 'rgba(232, 140, 200, 0.34)');
    aura.addColorStop(0.75, 'rgba(139, 52, 148, 0.12)');
    aura.addColorStop(1.0, 'rgba(26, 14, 36, 0)');
    g.fillStyle = aura;
    g.fillRect(0, 0, vw, vh);

    // Soft out-of-focus cinematic champagne & rose bokeh orbs (luxury perfume commercial aesthetic!)
    const orbs = [
      [54, 48, 44, 'rgba(244, 180, 218, 0.18)'], [128, 198, 58, 'rgba(253, 216, 162, 0.16)'],
      [226, 56, 36, 'rgba(255, 245, 220, 0.22)'], [274, 182, 48, 'rgba(216, 140, 232, 0.18)'],
      [464, 54, 42, 'rgba(253, 224, 178, 0.22)'], [478, 196, 52, 'rgba(232, 121, 200, 0.16)']
    ];
    for (const [ox, oy, or, col] of orbs) {
      const oG = g.createRadialGradient(ox, oy, 2, ox, oy, or);
      oG.addColorStop(0, col);
      oG.addColorStop(0.7, col.replace(/0\.\d+\)/, '0.05)'));
      oG.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = oG;
      g.beginPath(); g.arc(ox, oy, or, 0, Math.PI * 2); g.fill();
    }

    // Delicate organic sweeping silk-petal botanical shadow ribbons
    g.save();
    for (let s = 0; s < 4; s++) {
      const sx = 36 + s * 56;
      const sy = 235 - s * 14;
      const rG = g.createLinearGradient(sx, sy - 95, sx + 90, sy + 20);
      rG.addColorStop(0, 'rgba(248, 196, 224, 0.28)');
      rG.addColorStop(0.6, 'rgba(192, 92, 162, 0.16)');
      rG.addColorStop(1, 'rgba(60, 18, 72, 0)');
      g.fillStyle = rG;
      g.beginPath();
      g.moveTo(sx, sy);
      g.bezierCurveTo(sx - 18, sy - 76, sx + 54, sy - 108, sx + 88, sy - 42);
      g.bezierCurveTo(sx + 68, sy - 14, sx + 22, sy + 12, sx, sy);
      g.fill();
    }
    g.restore();

    // Glossy dark marble reflection surface at bottom of photo
    const surf = g.createLinearGradient(0, 194, 0, vh);
    surf.addColorStop(0, 'rgba(18, 10, 24, 0.78)');
    surf.addColorStop(1, 'rgba(10, 6, 14, 0.96)');
    g.fillStyle = surf;
    g.fillRect(0, 194, vw, vh - 194);
    g.fillStyle = 'rgba(253, 224, 178, 0.26)';
    g.fillRect(0, 194, vw, 2);

    // Photorealistic sculpted faceted crystal luxury perfume flacon (right hero subject)
    const fx = 342, fy0 = 66, fw = 76, fh = 128;
    const refG = g.createLinearGradient(fx, 196, fx, 248);
    refG.addColorStop(0, 'rgba(243, 198, 128, 0.36)');
    refG.addColorStop(1, 'rgba(243, 198, 128, 0)');
    g.fillStyle = refG;
    g.fillRect(fx + 6, 196, fw - 12, 46);

    const glG = g.createLinearGradient(fx, fy0, fx + fw, fy0 + fh);
    glG.addColorStop(0.0, '#fff7ed');
    glG.addColorStop(0.18, '#f3d2a2');
    glG.addColorStop(0.55, '#c98842');
    glG.addColorStop(0.85, '#7c3c22');
    glG.addColorStop(1.0, '#3a1a12');
    g.fillStyle = glG;
    g.fillRect(fx, fy0, fw, fh);

    const liqG = g.createLinearGradient(fx + 8, fy0 + 18, fx + fw - 8, fy0 + fh - 10);
    liqG.addColorStop(0.0, '#fde68a');
    liqG.addColorStop(0.45, '#d97706');
    liqG.addColorStop(1.0, '#78350f');
    g.fillStyle = liqG;
    g.fillRect(fx + 9, fy0 + 18, fw - 18, fh - 28);
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.fillRect(fx + 5, fy0 + 6, 6, fh - 12);
    g.fillStyle = 'rgba(255, 255, 255, 0.28)';
    g.fillRect(fx + fw - 12, fy0 + 8, 4, fh - 16);

    g.fillStyle = '#faf6ee';
    g.fillRect(fx + 14, fy0 + 42, fw - 28, 52);
    g.strokeStyle = '#c89e3c';
    g.lineWidth = 2;
    g.strokeRect(fx + 17, fy0 + 45, fw - 34, 46);
    g.fillStyle = '#1c1917';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 10px Georgia, serif';
    fitFillText(g, 'VELOURS', fx + fw * 0.5, fy0 + 62, fw - 38);
    g.font = '600 7px "Inter", Arial, sans-serif';
    g.fillStyle = '#78716c';
    fitFillText(g, 'PARFUM', fx + fw * 0.5, fy0 + 76, fw - 38);

    const colG = g.createLinearGradient(fx + 24, fy0 - 12, fx + 52, fy0);
    colG.addColorStop(0, '#fef08a');
    colG.addColorStop(0.5, '#d4af37');
    colG.addColorStop(1, '#854d0e');
    g.fillStyle = colG;
    g.fillRect(fx + 26, fy0 - 11, 24, 11);
    g.fillStyle = '#141218';
    g.fillRect(fx + 18, fy0 - 38, 40, 27);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(fx + 22, fy0 - 36, 6, 23);

    g.textAlign = 'left';
    g.fillStyle = '#f3d98b';
    g.font = '600 13px "Inter", Arial, sans-serif';
    fitFillText(g, 'HAUTE PARFUMERIE', 42, 72, 260);
    g.fillStyle = '#ffffff';
    g.font = 'italic 700 34px Georgia, serif';
    fitFillText(g, 'L’Atelier', 42, 112, 260);
    g.fillStyle = '#f5d0fe';
    g.font = '400 22px Georgia, serif';
    fitFillText(g, 'Velours de Rose', 42, 146, 260);
    g.fillStyle = '#d4af37';
    g.fillRect(42, 166, 84, 2);

    g.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    g.lineWidth = 2;
    g.strokeRect(10, 10, vw - 20, vh - 20);
    g.restore();
  }, { isSignage: true });

  // 1J2. Luxury Fragrance Showcase Top Crest Plaque (512x64 — fitFillText!)
  const fragranceCrestTex = makeCanvasTex(THREE, 512, 64, (g, w, h) => {
    g.fillStyle = '#141218';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d4af37';
    g.lineWidth = 2;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#f3d98b';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 26px Georgia, serif';
    fitFillText(g, 'L’ATELIER  •  HAUTE PARFUMERIE', w * 0.5, h * 0.5, Math.floor(w * 0.84));
  }, { isSignage: true });

  // 1G. Authentic 1 Utama 1F Old Wing Maroon Hanging Directional Wayfinding Sign (1024x256 — vid-04 3-block layout!)
  const maroonSignTex = makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#8d1b26');
    gr.addColorStop(0.55, '#76141e');
    gr.addColorStop(1, '#5b0e16');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle satin metallic inner border
    g.strokeStyle = 'rgba(255,255,255,0.28)';
    g.lineWidth = 4;
    g.strokeRect(6, 6, w - 12, h - 12);

    // Left block: "You are at CENTRE COURT" (vid-04 00:55:30 / 00:56:29 / 00:59:23)
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fillRect(14, 14, 232, h - 28);
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#fde68a';
    g.font = '600 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'You are at', 34, 72, 194);
    g.fillStyle = '#ffffff';
    g.font = '900 34px "Inter", Arial, sans-serif';
    fitFillText(g, 'CENTRE', 34, 126, 194);
    fitFillText(g, 'COURT', 34, 172, 194);

    // Dividers
    g.fillStyle = 'rgba(255,255,255,0.44)';
    g.fillRect(256, 30, 3, h - 60);
    g.fillRect(824, 30, 3, h - 60);

    // Center multi-line zone directory with crisp directional arrows
    g.fillStyle = '#ffffff';
    g.font = '700 25px "Inter", Arial, sans-serif';
    fitFillText(g, '←  ONECARD CONCIERGE  •  PROMENADE', 278, 66, 526);
    g.fillStyle = '#fef2f2';
    g.font = '700 25px "Inter", Arial, sans-serif';
    fitFillText(g, '↑  RAINFOREST  •  HIGHSTREET  •  OVAL', 278, 128, 526);
    g.fillStyle = '#fde68a';
    g.font = '700 24px "Inter", Arial, sans-serif';
    fitFillText(g, '→  AEON  •  TGV CINEMAS  •  LIFT', 278, 190, 526);

    // Right block: "Level 1"
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fillRect(834, 14, w - 848, h - 28);
    g.textAlign = 'center';
    g.fillStyle = '#fde68a';
    g.font = '700 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'Level', 922, 84, 150);
    g.fillStyle = '#ffffff';
    g.font = '900 72px "Inter", Arial, sans-serif';
    fitFillText(g, '1', 922, 158, 150);
  }, { isSignage: true });

  // 1G2. Small Projecting '1F' Maroon Ceiling Tab Texture (256x128 — vid-04 00:58:25!)
  const ceilingTab1FTex = makeCanvasTex(THREE, 256, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#8d1b26');
    gr.addColorStop(1, '#611018');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.34)';
    g.lineWidth = 4;
    g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 68px "Inter", Arial, sans-serif';
    fitFillText(g, '1F', w * 0.5, h * 0.52, Math.floor(w * 0.78));
  }, { isSignage: true });

  // 1H. Compact Right-Edge Dark Hanging Directory Blade (256x96 — fitFillText!)
  const compactBladeTex = makeCanvasTex(THREE, 256, 96, (g, w, h) => {
    g.fillStyle = '#1b1d2c';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(203, 213, 225, 0.55)';
    g.lineWidth = 3;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 25px "Inter", Arial, sans-serif';
    fitFillText(g, '↑  1F  Lift', w * 0.5, 34, Math.floor(w * 0.82));
    g.fillStyle = '#93c5fd';
    g.font = '700 17px "Inter", Arial, sans-serif';
    fitFillText(g, 'Restroom • Surau', w * 0.5, 68, Math.floor(w * 0.82));
  }, { isSignage: true });

  // 1I. Soft Feathered Recessed Ceiling Downlight Halo Texture (128x128 — ZERO harsh black ring!)
  const potHaloTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.48);
    gr.addColorStop(0.0, 'rgba(255, 252, 240, 1.0)');
    gr.addColorStop(0.28, 'rgba(255, 248, 228, 0.96)');
    gr.addColorStop(0.36, 'rgba(232, 226, 216, 0.72)');
    gr.addColorStop(0.55, 'rgba(255, 244, 218, 0.24)');
    gr.addColorStop(1.0, 'rgba(255, 244, 218, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, { alpha: true });

  // 1J. Photorealistic Fine-Grain Veined Carrara Marble Texture (256x256 fBm synthesis)
  const marblePierTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    if (typeof g.createImageData === 'function') {
      const img = g.createImageData(w, h);
      const data = img.data;
      for (let py = 0; py < h; py++) {
        for (let px = 0; px < w; px++) {
          const u = px / w;
          const v = py / h;
          const turb1 = fbm(u * 5.2 + 1.3, v * 5.2 + 2.7);
          const turb2 = fbm(u * 10.5 + turb1 * 2.1, v * 10.5 + turb1 * 1.7);
          const cloud = fbm(u * 3.0 + 7.4, v * 2.8 + 4.1);
          const band1 = Math.abs(Math.sin((u * 3.6 + v * 2.1 + turb1 * 2.55) * Math.PI));
          const veinPrimary = Math.pow(1.0 - band1, 7.5);
          const band2 = Math.abs(Math.sin((u * 7.8 - v * 3.4 + turb2 * 2.8) * Math.PI));
          const veinFine = Math.pow(1.0 - band2, 13.0) * 0.65;
          const smoke = Math.max(0, cloud - 0.38) * 0.42;
          const darkAmt = Math.min(0.46, veinPrimary * 0.34 + veinFine * 0.24 + smoke * 0.28);
          const grain = (hash2(px * 0.9, py * 0.9) - 0.5) * 4.0;
          const idx = (py * w + px) * 4;
          data[idx] = Math.max(0, Math.min(255, 237 - darkAmt * 98 + grain));
          data[idx + 1] = Math.max(0, Math.min(255, 235 - darkAmt * 94 + grain));
          data[idx + 2] = Math.max(0, Math.min(255, 231 - darkAmt * 86 + grain));
          data[idx + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
    } else {
      g.fillStyle = '#e4e2de';
      g.fillRect(0, 0, w, h);
    }
    for (let y = 64; y < h; y += 64) {
      g.fillStyle = 'rgba(82, 80, 78, 0.36)';
      g.fillRect(0, y, w, 1.5);
      g.fillStyle = 'rgba(255, 255, 255, 0.45)';
      g.fillRect(0, y + 1.5, w, 1);
    }
    const topAO = g.createLinearGradient(0, 0, 0, 18);
    topAO.addColorStop(0, 'rgba(30,28,26,0.16)');
    topAO.addColorStop(1, 'rgba(30,28,26,0)');
    g.fillStyle = topAO;
    g.fillRect(0, 0, w, 18);
  }, { repeatX: 1, repeatY: 2 });

  // 1K. AEON BUSINESS HOURS Brushed-Bronze Plaque Texture (512x512 — fitFillText & isSignage!)
  const bizHoursTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#e2e0dc';
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(130, 134, 140, 0.08)';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#262320';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 36px "Inter", Arial, sans-serif';
    fitFillText(g, 'BUSINESS HOURS', w * 0.5, 64, Math.floor(w * 0.82));

    const pGrad = g.createLinearGradient(36, 102, w - 36, 350);
    pGrad.addColorStop(0, '#272422');
    pGrad.addColorStop(0.5, '#1c1917');
    pGrad.addColorStop(1, '#141210');
    g.fillStyle = pGrad;
    g.fillRect(36, 102, w - 72, 248);
    g.strokeStyle = '#c8bca6';
    g.lineWidth = 4;
    g.strokeRect(46, 112, w - 92, 228);

    const innerMax = w - 124;
    g.fillStyle = '#f5f2eb';
    g.font = '700 22px "Inter", Arial, sans-serif';
    fitFillText(g, 'SUNDAY – THURSDAY', w * 0.5, 158, innerMax);
    g.fillStyle = '#fde68a';
    g.font = '800 31px "Inter", Arial, sans-serif';
    fitFillText(g, '10:00 AM – 10:00 PM', w * 0.5, 198, innerMax);

    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(96, 228, w - 192, 2);

    g.fillStyle = '#f5f2eb';
    g.font = '700 22px "Inter", Arial, sans-serif';
    fitFillText(g, 'FRIDAY, SATURDAY & EVE OF P.H.', w * 0.5, 266, innerMax);
    g.fillStyle = '#fde68a';
    g.font = '800 31px "Inter", Arial, sans-serif';
    fitFillText(g, '10:00 AM – 10:30 PM', w * 0.5, 306, innerMax);

    g.fillStyle = '#57534e';
    g.font = '900 42px "Inter", Arial, sans-serif';
    fitFillText(g, 'ÆON', w * 0.5, 420, Math.floor(w * 0.80));
    g.font = '600 17px "Inter", Arial, sans-serif';
    g.fillStyle = '#78716c';
    fitFillText(g, '1 UTAMA SHOPPING CENTRE • LEVEL 1', w * 0.5, 462, Math.floor(w * 0.82));
  }, { isSignage: true });

  // 1L. Vertically Ribbed Polycarbonate Suitcase Texture (128x128, drawn in 256x256 logical space)
  const makeSuitcaseTex = (baseHex, hiHex, darkHex) => makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0.0, hiHex);
    gr.addColorStop(0.45, baseHex);
    gr.addColorStop(1.0, darkHex);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    for (let x = 22; x < w - 18; x += 24) {
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.fillRect(x, 18, 5, h - 36);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(x + 6, 18, 4, h - 36);
    }
    g.strokeStyle = 'rgba(0,0,0,0.34)';
    g.lineWidth = 8;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#d4d8de';
    g.fillRect(w * 0.36, 44, w * 0.28, 16);
    g.fillStyle = '#1e293b';
    g.fillRect(w * 0.40, 49, w * 0.20, 6);
  }, { logicalW: 256, logicalH: 256 });

  // 1M. Sunlit AEON Department Store Interior Depth Panorama (512x256, logical 1024x512 — fitFillText!)
  const aeonInteriorTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f4ecde');
    bg.addColorStop(0.20, '#efe5d4');
    bg.addColorStop(0.65, '#dfd3be');
    bg.addColorStop(1.0, '#c9baa2');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    for (let lx = 84; lx < w; lx += 168) {
      const lg = g.createRadialGradient(lx, 36, 4, lx, 36, 62);
      lg.addColorStop(0, 'rgba(255, 252, 238, 0.95)');
      lg.addColorStop(0.45, 'rgba(255, 244, 214, 0.40)');
      lg.addColorStop(1, 'rgba(255, 240, 200, 0)');
      g.fillStyle = lg;
      g.fillRect(lx - 62, 0, 124, 96);
    }

    const bayLabels = ['LUGGAGE', 'TRAVEL GEAR', 'SAMSONITE', 'MENSWEAR', 'LEATHER', 'CASUAL'];
    const caseCols = ['#1e2530', '#2b3445', '#5a232e', '#6f7782', '#3c3631', '#1f2937'];
    for (let bay = 0; bay < 6; bay++) {
      const bx = 22 + bay * 166;
      const bw = 152;
      const nGrad = g.createLinearGradient(bx, 76, bx, 428);
      nGrad.addColorStop(0, '#f9f3e8');
      nGrad.addColorStop(0.55, '#eee5d5');
      nGrad.addColorStop(1, '#d8ccba');
      g.fillStyle = nGrad;
      g.fillRect(bx, 76, bw, 352);

      g.fillStyle = '#3d352e';
      g.fillRect(bx, 76, 5, 352);
      g.fillRect(bx + bw - 5, 76, 5, 352);

      g.fillStyle = bay % 2 === 0 ? '#272320' : '#4a2538';
      g.fillRect(bx + 6, 82, bw - 12, 26);
      g.fillStyle = '#f8f4ec';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 12px "Inter", Arial, sans-serif';
      fitFillText(g, bayLabels[bay], bx + bw * 0.5, 95, bw - 26);

      for (let row = 0; row < 3; row++) {
        const sy = 128 + row * 98;
        const wash = g.createLinearGradient(bx, sy, bx, sy + 28);
        wash.addColorStop(0, 'rgba(255, 246, 218, 0.72)');
        wash.addColorStop(1, 'rgba(255, 246, 218, 0)');
        g.fillStyle = wash;
        g.fillRect(bx + 6, sy, bw - 12, 28);
        g.fillStyle = '#b99364';
        g.fillRect(bx + 5, sy + 82, bw - 10, 7);
        g.fillStyle = 'rgba(30, 22, 16, 0.16)';
        g.fillRect(bx + 5, sy + 89, bw - 10, 5);
        for (let s = 0; s < 3; s++) {
          const sx = bx + 14 + s * 43;
          const sw = 32;
          const sh = 54 + ((bay + row + s) % 2) * 10;
          const cy = sy + 82 - sh;
          g.fillStyle = caseCols[(bay * 2 + row + s) % caseCols.length];
          g.fillRect(sx, cy, sw, sh);
          g.fillStyle = 'rgba(255,255,255,0.16)';
          g.fillRect(sx + 5, cy + 5, 3, sh - 10);
          g.fillRect(sx + 15, cy + 5, 2, sh - 10);
          g.fillStyle = '#94a3b8';
          g.fillRect(sx + 9, cy - 5, 14, 5);
        }
      }
    }
    g.fillStyle = '#d6cab6';
    g.fillRect(0, 428, w, 84);
    const flAO = g.createLinearGradient(0, 428, 0, 456);
    flAO.addColorStop(0, 'rgba(28, 22, 18, 0.25)');
    flAO.addColorStop(1, 'rgba(28, 22, 18, 0)');
    g.fillStyle = flAO;
    g.fillRect(0, 428, w, 28);
  }, { logicalW: 1024, logicalH: 512 });

  // 1N. Illuminated AEON Promo Stand Texture (512x1024 Hi-DPI — fitFillText & isSignage!)
  const aeonPromoTex = makeCanvasTex(THREE, 512, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#fbf8f2');
    gr.addColorStop(0.52, '#f2e8df');
    gr.addColorStop(1, '#e6d6c8');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Top AEON magenta brand header
    g.fillStyle = '#b41b72';
    g.fillRect(0, 0, w, 148);
    g.fillStyle = '#f472b6';
    g.fillRect(0, 144, w, 6);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const maxW = Math.floor(w * 0.82);
    g.font = '900 76px "Inter", Arial, sans-serif';
    fitFillText(g, 'ÆON', w * 0.5, 76, maxW);

    g.fillStyle = '#292524';
    g.font = '800 42px "Inter", Arial, sans-serif';
    fitFillText(g, 'TRAVEL &', w * 0.5, 242, maxW);
    fitFillText(g, 'LUGGAGE FAIR', w * 0.5, 296, maxW);

    // Stylized sculpted polycarbonate carry-on suitcase illustration
    const sx = w * 0.5 - 86, sy = 368, sw = 172, sh = 246;
    g.fillStyle = 'rgba(28, 25, 23, 0.16)';
    g.beginPath(); g.ellipse(w * 0.5, sy + sh + 16, 94, 14, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#94a3b8';
    g.fillRect(w * 0.5 - 32, sy - 44, 10, 46);
    g.fillRect(w * 0.5 + 22, sy - 44, 10, 46);
    g.fillStyle = '#1e293b';
    g.fillRect(w * 0.5 - 38, sy - 54, 76, 14);
    const scG = g.createLinearGradient(sx, sy, sx + sw, sy + sh);
    scG.addColorStop(0, '#334155');
    scG.addColorStop(0.5, '#1e293b');
    scG.addColorStop(1, '#0f172a');
    g.fillStyle = scG;
    g.fillRect(sx, sy, sw, sh);
    for (let rx = sx + 22; rx < sx + sw - 16; rx += 26) {
      g.fillStyle = 'rgba(255,255,255,0.14)';
      g.fillRect(rx, sy + 18, 6, sh - 36);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(rx + 6, sy + 18, 4, sh - 36);
    }
    g.fillStyle = '#b41b72';
    g.fillRect(sx + 48, sy + 46, 76, 22);

    // Offer badge
    g.fillStyle = '#b41b72';
    g.fillRect(46, 672, w - 92, 92);
    g.fillStyle = '#ffffff';
    g.font = '900 52px "Inter", Arial, sans-serif';
    fitFillText(g, 'UP TO 30% OFF', w * 0.5, 718, w - 128);

    g.fillStyle = '#44403c';
    g.font = '700 26px "Inter", Arial, sans-serif';
    fitFillText(g, 'AEON MEMBER EXTRA 10%', w * 0.5, 816, maxW);
    g.fillStyle = '#78716c';
    g.font = '600 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'LEVEL 1  •  OLD WING', w * 0.5, 932, maxW);
    g.strokeStyle = 'rgba(180, 27, 114, 0.28)';
    g.lineWidth = 4;
    g.strokeRect(18, 166, w - 36, h - 184);
  }, { isSignage: true });

  // 1O. AEON Bay 2 Backlit Department Fascia Header & Internal Hanging Directory (1024x128 & 512x128)
  const aeonDeptFasciaTex = makeCanvasTex(THREE, 1024, 128, (g, w, h) => {
    g.fillStyle = '#e5cbc0';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b41670';
    g.fillRect(44, h - 12, w - 88, 6);
    g.fillStyle = '#3b242c';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 34px "Inter", Arial, sans-serif';
    fitFillText(g, 'DEPARTMENT STORE   •   MENSWEAR & LUGGAGE', w * 0.5, h * 0.46, Math.floor(w * 0.84));
  }, { isSignage: true });

  const makeAeonIntSignTex = (title, sub) => makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    g.fillStyle = '#262120';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b41b72';
    g.fillRect(0, h - 8, w, 8);
    g.fillStyle = '#f8f4ec';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 32px "Inter", Arial, sans-serif';
    fitFillText(g, title, w * 0.5, 48, Math.floor(w * 0.84));
    g.fillStyle = '#e7d5c0';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, sub, w * 0.5, 88, Math.floor(w * 0.84));
  }, { isSignage: true });
  const aeonIntLuggageTex = makeAeonIntSignTex('LUGGAGE & TRAVEL', 'SAMSONITE  •  AMERICAN TOURISTER  •  LOJEL');
  const aeonIntMenswearTex = makeAeonIntSignTex('MENSWEAR & LEATHER', 'FORMAL  •  SMART CASUAL  •  ACCESSORIES');

  // ==========================================================================
  // 2. CALIBRATED PBR MATERIALS (ZERO transmissive/high-cost glass shaders!)
  // ==========================================================================
  const M = {
    marblePier: new THREE.MeshStandardMaterial({ map: marblePierTex, roughness: 0.22, metalness: 0.05 }),
    bizHours: new THREE.MeshStandardMaterial({ map: bizHoursTex, roughness: 0.28, metalness: 0.14 }),
    darkPlinth: new THREE.MeshStandardMaterial({ color: '#272422', roughness: 0.36, metalness: 0.28 }),
    honeyOak: new THREE.MeshStandardMaterial({ color: '#c49660', roughness: 0.44, metalness: 0.04 }),
    darkOak: new THREE.MeshStandardMaterial({ color: '#3b2c22', roughness: 0.46, metalness: 0.08 }),
    blushJamb: new THREE.MeshStandardMaterial({
      color: '#e3c7bc',
      emissive: '#d6b2a6',
      emissiveIntensity: 0.10,
      roughness: 0.34,
      metalness: 0.04
    }),
    bronzeTrim: new THREE.MeshStandardMaterial({ color: '#221e1c', roughness: 0.32, metalness: 0.56 }),
    aeonPinkSide: new THREE.MeshStandardMaterial({
      color: '#b41670',
      emissive: '#94115a',
      emissiveIntensity: 0.32,
      roughness: 0.26,
      metalness: 0.16
    }),
    aeonPinkGlow: new THREE.MeshStandardMaterial({
      color: '#ff90d2',
      emissive: '#ec1c92',
      emissiveIntensity: 1.52,
      roughness: 0.16,
      metalness: 0.05
    }),
    aeonHaloGlow: new THREE.MeshBasicMaterial({
      color: '#f472b6',
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    }),
    aeonIntBack: new THREE.MeshStandardMaterial({
      map: aeonInteriorTex,
      emissive: '#fff4de',
      emissiveMap: aeonInteriorTex,
      emissiveIntensity: 0.38,
      roughness: 0.46
    }),
    aeonPromo: new THREE.MeshStandardMaterial({
      map: aeonPromoTex,
      emissive: '#fff5e6',
      emissiveMap: aeonPromoTex,
      emissiveIntensity: 0.30,
      roughness: 0.32
    }),
    aeonFloor: new THREE.MeshStandardMaterial({ color: '#e6dccb', roughness: 0.26, metalness: 0.05 }),
    satinWhite: new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.36, metalness: 0.06 }),
    plasterCeil: new THREE.MeshStandardMaterial({
      color: '#eae4db',
      emissive: '#e2dbd0',
      emissiveIntensity: 0.15,
      roughness: 0.80,
      metalness: 0.02
    }),
    plasterCoveBevel: new THREE.MeshStandardMaterial({
      color: '#d8d0c4',
      emissive: '#d2c9bc',
      emissiveIntensity: 0.12,
      roughness: 0.72,
      metalness: 0.02
    }),
    troughLedGlow: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fff8ea',
      emissiveIntensity: 1.12,
      roughness: 0.16
    }),
    potHaloMat: new THREE.MeshBasicMaterial({
      map: potHaloTex,
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    }),
    potLightGlow: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fff4dc',
      emissiveIntensity: 1.38,
      roughness: 0.14
    }),
    brushedSilver: new THREE.MeshStandardMaterial({ color: '#c8cdd3', roughness: 0.22, metalness: 0.86 }),
    easBaseGrey: new THREE.MeshStandardMaterial({ color: '#a8adb4', roughness: 0.30, metalness: 0.38 }),
    easClearAcrylic: new THREE.MeshStandardMaterial({
      color: '#e0f2fa',
      roughness: 0.06,
      metalness: 0.16,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    }),
    matteBlack: new THREE.MeshStandardMaterial({ color: '#15171b', roughness: 0.36, metalness: 0.38 }),
    charcoalSteel: new THREE.MeshStandardMaterial({ color: '#262930', roughness: 0.38, metalness: 0.50 }),
    ledWhiteBar: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 1.55,
      roughness: 0.12
    }),
    floralLightbox: new THREE.MeshStandardMaterial({
      map: floralLightboxTex,
      emissive: '#e9c8f5',
      emissiveMap: floralLightboxTex,
      emissiveIntensity: 0.30,
      roughness: 0.22
    }),
    boostLime: new THREE.MeshStandardMaterial({
      color: '#6eb400',
      emissive: '#355c00',
      emissiveIntensity: 0.14,
      roughness: 0.28,
      metalness: 0.06
    }),
    boostLimeDeep: new THREE.MeshStandardMaterial({ color: '#467800', roughness: 0.34, metalness: 0.06 }),
    boostFascia: new THREE.MeshStandardMaterial({
      map: boostFasciaTex,
      emissive: '#ffffff',
      emissiveMap: boostFasciaTex,
      emissiveIntensity: 0.22,
      roughness: 0.26
    }),
    boostCounter: new THREE.MeshStandardMaterial({
      map: boostCounterTex,
      emissive: '#ffffff',
      emissiveMap: boostCounterTex,
      emissiveIntensity: 0.18,
      roughness: 0.28
    }),
    boostPillar: new THREE.MeshStandardMaterial({
      map: boostPillarTex,
      emissive: '#ffffff',
      emissiveMap: boostPillarTex,
      emissiveIntensity: 0.16,
      roughness: 0.32
    }),
    // Calibrated emissiveIntensity=0.30 -> vivid colorful smoothie boards, ZERO whiteout clipping!
    boostMenuA: (() => {
      const t = makeBoostMenuTex(0);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 0.30,
        roughness: 0.22
      });
    })(),
    boostMenuB: (() => {
      const t = makeBoostMenuTex(1);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 0.30,
        roughness: 0.22
      });
    })(),
    maroonSign: new THREE.MeshStandardMaterial({
      map: maroonSignTex,
      emissive: '#ff9696',
      emissiveMap: maroonSignTex,
      emissiveIntensity: 0.48,
      roughness: 0.26
    }),
    ceilingTab1F: new THREE.MeshStandardMaterial({
      map: ceilingTab1FTex,
      emissive: '#ff9696',
      emissiveMap: ceilingTab1FTex,
      emissiveIntensity: 0.44,
      roughness: 0.28
    }),
    aeonDeptFascia: new THREE.MeshStandardMaterial({
      map: aeonDeptFasciaTex,
      emissive: '#e8d0c4',
      emissiveMap: aeonDeptFasciaTex,
      emissiveIntensity: 0.14,
      roughness: 0.30
    }),
    aeonIntLuggage: new THREE.MeshStandardMaterial({
      map: aeonIntLuggageTex,
      emissive: '#fff4e4',
      emissiveMap: aeonIntLuggageTex,
      emissiveIntensity: 0.32,
      roughness: 0.28
    }),
    aeonIntMenswear: new THREE.MeshStandardMaterial({
      map: aeonIntMenswearTex,
      emissive: '#fff4e4',
      emissiveMap: aeonIntMenswearTex,
      emissiveIntensity: 0.32,
      roughness: 0.28
    }),
    boostOrderTab: new THREE.MeshStandardMaterial({
      map: boostOrderTabTex,
      emissive: '#d9f99d',
      emissiveMap: boostOrderTabTex,
      emissiveIntensity: 0.28,
      roughness: 0.28
    }),
    boostCollectTab: new THREE.MeshStandardMaterial({
      map: boostCollectTabTex,
      emissive: '#fed7aa',
      emissiveMap: boostCollectTabTex,
      emissiveIntensity: 0.28,
      roughness: 0.28
    }),
    boostPosQr: new THREE.MeshStandardMaterial({
      map: boostPosQrTex,
      emissive: '#ffffff',
      emissiveMap: boostPosQrTex,
      emissiveIntensity: 0.42,
      roughness: 0.22
    }),
    fragranceCrest: new THREE.MeshStandardMaterial({
      map: fragranceCrestTex,
      emissive: '#fde68a',
      emissiveMap: fragranceCrestTex,
      emissiveIntensity: 0.26,
      roughness: 0.24
    }),
    boostCrownTrim: new THREE.MeshStandardMaterial({
      color: '#bef264',
      emissive: '#84cc16',
      emissiveIntensity: 0.24,
      roughness: 0.24,
      metalness: 0.08
    }),
    charcoalInlay: new THREE.MeshStandardMaterial({
      color: '#2e3138',
      roughness: 0.22,
      metalness: 0.10,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    }),
    welcomeMat: new THREE.MeshStandardMaterial({ color: '#2b282c', roughness: 0.88, metalness: 0.02 }),
    compactBlade: new THREE.MeshStandardMaterial({
      map: compactBladeTex,
      emissive: '#cbd5e1',
      emissiveMap: compactBladeTex,
      emissiveIntensity: 0.48,
      roughness: 0.24
    }),
    warmChromeCol: new THREE.MeshStandardMaterial({
      color: '#ded8ce',
      roughness: 0.16,
      metalness: 0.88,
      envMapIntensity: 1.45
    }),
    honeyFloorSheen: new THREE.MeshStandardMaterial({
      color: '#e5d4b7',
      roughness: 0.14,
      metalness: 0.08,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    }),
    goldAccent: new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.20, metalness: 0.90 }),
    flaconAmber: new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.08, metalness: 0.42 }),
    flaconRose: new THREE.MeshStandardMaterial({ color: '#9d174d', roughness: 0.08, metalness: 0.38 }),
    flaconCrystal: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.08, metalness: 0.62 }),
    flaconGlassShell: new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      roughness: 0.06,
      metalness: 0.25,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    }),
    smoothieOrange: new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.32 }),
    smoothiePink: new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.32 }),
    smoothieGreen: new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.32 }),
    luggageMats: [
      new THREE.MeshStandardMaterial({ map: makeSuitcaseTex('#1c222d', '#333d4f', '#0d1016'), roughness: 0.24, metalness: 0.34 }),
      new THREE.MeshStandardMaterial({ map: makeSuitcaseTex('#1e3252', '#355382', '#101d32'), roughness: 0.22, metalness: 0.32 }),
      new THREE.MeshStandardMaterial({ map: makeSuitcaseTex('#6e1d30', '#963048', '#420f1c'), roughness: 0.24, metalness: 0.28 }),
      new THREE.MeshStandardMaterial({ map: makeSuitcaseTex('#9ca3af', '#cfd5dc', '#6b7280'), roughness: 0.20, metalness: 0.64 }),
      new THREE.MeshStandardMaterial({ map: makeSuitcaseTex('#786858', '#9e8d7c', '#4e4236'), roughness: 0.26, metalness: 0.36 })
    ],
    garmentMats: [
      new THREE.MeshStandardMaterial({ color: '#f1ede6', roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: '#263854', roughness: 0.70 }),
      new THREE.MeshStandardMaterial({ color: '#8b4634', roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: '#425243', roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: '#c4b196', roughness: 0.70 })
    ]
  };

  // ==========================================================================
  // 3. ZONE 1: CANONICAL 1F AEON DEPARTMENT STORE PORTAL (Owns F120 + F121!)
  //    Aligned 1:1 with canonical F120+F121 footprint [aeonXMin..aeonXMax],
  //    strictly recessed z <= -21.48 -> ZERO overlap with shifted VINCCI / CHRISTY NG!
  // ==========================================================================
  {
    const zFront = -21.48;
    const zBack = -24.10;
    const portalH = 3.60;
    const storeTop = 4.96; // matches mallArchitecture.js storeH = 4.96!
    const pierD = 1.48;
    const pierCz = zFront - pierD * 0.5; // -22.22 -> spans -22.96..-21.48
    const aeonW = aeonXMax - aeonXMin;
    const aeonCx = (aeonXMin + aeonXMax) * 0.5;

    // 3A. Near-Right Veined Carrara Marble Pier (x = -43.55..aeonXMax, seals flush to F123!)
    const rPierMin = -43.55;
    const rPierMax = Math.max(-40.65, aeonXMax);
    const rPierW = rPierMax - rPierMin;
    const rPierCx = (rPierMin + rPierMax) * 0.5;
    addMesh(new THREE.BoxGeometry(rPierW, storeTop - 0.16, pierD), M.marblePier, rPierCx, fy + 0.16 + (storeTop - 0.16) * 0.5, pierCz);
    addMesh(new THREE.BoxGeometry(rPierW + 0.02, 0.16, pierD + 0.02), M.darkPlinth, rPierCx, fy + 0.08, pierCz);
    addMesh(new THREE.BoxGeometry(0.11, portalH, pierD - 0.04), M.honeyOak, -43.57, fy + portalH * 0.5, pierCz);
    // Crisp brushed-bronze BUSINESS HOURS plaque + beveled bronze picture frame centered cleanly inside right Carrara marble pier
    addMesh(new THREE.BoxGeometry(0.62, 0.58, 0.018), M.bronzeTrim, -43.10, fy + 1.56, zFront + 0.010);
    addMesh(new THREE.BoxGeometry(0.58, 0.54, 0.024), M.bizHours, -43.10, fy + 1.56, zFront + 0.016);
    // Subtle vertical bronze reveal trim along right Carrara pier inner edge
    addMesh(new THREE.BoxGeometry(0.038, storeTop - 0.18, 0.036), M.bronzeTrim, -43.52, fy + 0.16 + (storeTop - 0.18) * 0.5, zFront + 0.008);

    // 3B. Middle Pier: Pale Blush-Cream Inner Jamb + Veined Carrara Marble Pier (x = -49.55..-47.52)
    addMesh(new THREE.BoxGeometry(0.78, 4.46, pierD), M.blushJamb, -47.92, fy + 2.23, pierCz);
    addMesh(new THREE.BoxGeometry(0.80, 0.14, pierD + 0.02), M.darkPlinth, -47.92, fy + 0.07, pierCz);
    addMesh(new THREE.BoxGeometry(0.055, 4.48, 0.065), M.bronzeTrim, -47.53, fy + 2.24, zFront + 0.005);
    addMesh(new THREE.BoxGeometry(1.22, storeTop - 0.16, pierD + 0.02), M.marblePier, -48.94, fy + 0.16 + (storeTop - 0.16) * 0.5, pierCz);
    addMesh(new THREE.BoxGeometry(1.24, 0.16, pierD + 0.04), M.darkPlinth, -48.94, fy + 0.08, pierCz);

    // 3C. Far-West AEON Carrara Marble End Pier (aeonXMin..-54.75, seals flush to shifted VINCCI!)
    const wPierMin = Math.min(-55.55, aeonXMin);
    const wPierMax = -54.75;
    const wPierW = wPierMax - wPierMin;
    const wPierCx = (wPierMin + wPierMax) * 0.5;
    addMesh(new THREE.BoxGeometry(wPierW, storeTop - 0.16, pierD + 0.02), M.marblePier, wPierCx, fy + 0.16 + (storeTop - 0.16) * 0.5, pierCz);
    addMesh(new THREE.BoxGeometry(wPierW + 0.02, 0.16, pierD + 0.04), M.darkPlinth, wPierCx, fy + 0.08, pierCz);

    // 3D. Continuous AEON Upper Transom Bulkhead, Pale Blush Fascia, Honey-Oak Crown (top=4.96) & Slab Bulkhead (4.96..5.40)
    const fasciaFront = -21.22;
    const fasciaD = 1.74;
    const fasciaCz = fasciaFront - fasciaD * 0.5;
    addMesh(new THREE.BoxGeometry(aeonW, 1.16, fasciaD), M.blushJamb, aeonCx, fy + 4.20, fasciaCz);
    addMesh(new THREE.BoxGeometry(aeonW + 0.04, 0.18, fasciaD + 0.04), M.honeyOak, aeonCx, fy + 4.87, fasciaCz); // top = fy + 4.96!
    // Neutral plaster upper bulkhead sealing 4.96..5.40 cleanly up into 17.40m slab (ZERO gap & ZERO clipped signs!)
    addMesh(new THREE.BoxGeometry(aeonW + 0.04, 0.44, 0.24), M.plasterCeil, aeonCx, fy + 5.18, zFront - 0.12);
    // Warm bronze + honey-oak lintel trim underlining the blush fascia
    addMesh(new THREE.BoxGeometry(11.30, 0.055, 0.22), M.bronzeTrim, -49.15, fy + portalH, zFront - 0.02);
    addMesh(new THREE.BoxGeometry(11.30, 0.035, 0.18), M.honeyOak, -49.15, fy + portalH + 0.045, fasciaFront - 0.08);
    // Warm recessed under-lintel wash LED strips along Bay 1 & Bay 2
    addMesh(new THREE.BoxGeometry(3.85, 0.03, 0.10), M.troughLedGlow, -45.55, fy + portalH - 0.025, zFront - 0.28);
    addMesh(new THREE.BoxGeometry(5.05, 0.03, 0.10), M.troughLedGlow, -52.15, fy + portalH - 0.025, zFront - 0.28);

    // 3E. BOLD 3D SCULPTED GLOWING MAGENTA-PINK "AEON" CHANNEL LETTERS
    {
      const lz = fasciaFront + 0.065;
      const ly = fy + 4.24;
      const d = 0.090;
      const t = 0.090;
      const lh = 0.52;

      addMesh(new THREE.PlaneGeometry(2.42, 0.70), M.aeonHaloGlow, -45.52, ly, fasciaFront + 0.010);

      const addStroke = (w, h, x, y, rz = 0) => {
        addMesh(new THREE.BoxGeometry(w, h, d), M.aeonPinkSide, x, y, lz - 0.014, 0, 0, rz);
        addMesh(new THREE.BoxGeometry(w - 0.012, h - 0.012, 0.018), M.aeonPinkGlow, x, y, lz + d * 0.5 - 0.008, 0, 0, rz);
      };

      const ax = -46.35;
      addStroke(t, lh * 1.04, ax - 0.105, ly, -0.30);
      addStroke(t, lh * 1.04, ax + 0.105, ly, 0.30);
      addStroke(0.27, t * 0.85, ax, ly - 0.065, 0);

      const ex = -45.80;
      addStroke(t, lh, ex - 0.135, ly, 0);
      addStroke(0.31, t * 0.86, ex + 0.01, ly + lh * 0.5 - t * 0.43, 0);
      addStroke(0.26, t * 0.80, ex - 0.01, ly + 0.01, 0);
      addStroke(0.31, t * 0.86, ex + 0.01, ly - lh * 0.5 + t * 0.43, 0);

      const ox = -45.24;
      addMesh(new THREE.TorusGeometry(0.198, 0.050, 6, 16), M.aeonPinkSide, ox, ly, lz - 0.01);
      addMesh(new THREE.TorusGeometry(0.198, 0.040, 6, 16), M.aeonPinkGlow, ox, ly, lz + 0.030);

      const nx = -44.68;
      addStroke(t, lh, nx - 0.145, ly, 0);
      addStroke(t, lh, nx + 0.145, ly, 0);
      addStroke(t * 0.90, lh * 1.08, nx, ly, 0.54);

      // Subtle Æ ligature bridge bar connecting A and E + Bay 2 balanced backlit Department Store header
      addStroke(0.16, t * 0.72, -46.08, ly + lh * 0.5 - t * 0.43, 0);
      addMesh(new THREE.BoxGeometry(4.44, 0.54, 0.024), M.bronzeTrim, -52.15, ly, fasciaFront + 0.006);
      addMesh(new THREE.PlaneGeometry(4.36, 0.48), M.aeonDeptFascia, -52.15, ly, fasciaFront + 0.020);
    }

    // 3F. ULTRA-SLEEK CLEAR ACRYLIC CHROME-FRAMED EAS SECURITY GATES strictly inside threshold (z = -21.66)
    const easBaseGeo = new THREE.BoxGeometry(0.11, 0.26, 0.46);
    const easStripeGeo = new THREE.BoxGeometry(0.116, 0.055, 0.468);
    const easStileGeo = new THREE.BoxGeometry(0.024, 1.24, 0.030);
    const easGlassGeo = new THREE.BoxGeometry(0.016, 1.20, 0.40);
    const easCapGeo = new THREE.BoxGeometry(0.030, 0.026, 0.45);

    const addSleekEasGate = (gx, gz) => {
      addMesh(easBaseGeo, M.easBaseGrey, gx, fy + 0.13, gz);
      addMesh(easStripeGeo, M.darkPlinth, gx, fy + 0.13, gz);
      addMesh(easGlassGeo, M.easClearAcrylic, gx, fy + 0.88, gz);
      addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.88, gz - 0.205);
      addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.88, gz + 0.205);
      addMesh(easCapGeo, M.brushedSilver, gx, fy + 1.50, gz);
      addContactShadow(gx, gz, 0.34, 0.62);
    };

    for (const gx of [-44.22, -45.08, -45.94, -46.80]) {
      addSleekEasGate(gx, -21.66);
    }
    for (const gx of [-50.85, -52.20, -53.55]) {
      addSleekEasGate(gx, -21.66);
    }

    addMesh(new THREE.BoxGeometry(3.92, 0.004, 0.05), M.darkPlinth, -45.55, fy + 0.028, zFront - 0.06);
    addMesh(new THREE.BoxGeometry(5.20, 0.004, 0.05), M.darkPlinth, -52.15, fy + 0.028, zFront - 0.06);
    // Recessed ribbed charcoal AEON threshold entrance mats strictly inside Bay 1 & Bay 2
    addMesh(new THREE.BoxGeometry(3.40, 0.006, 0.86), M.welcomeMat, -45.55, fy + 0.031, zFront - 0.58);
    addMesh(new THREE.BoxGeometry(4.60, 0.006, 0.86), M.welcomeMat, -52.15, fy + 0.031, zFront - 0.58);
    addMesh(new THREE.BoxGeometry(3.40, 0.007, 0.045), M.aeonPinkSide, -45.55, fy + 0.032, zFront - 0.17);
    addMesh(new THREE.BoxGeometry(4.60, 0.007, 0.045), M.aeonPinkSide, -52.15, fy + 0.032, zFront - 0.17);

    // 3G. Deep Warmly Lit 3D AEON Sales Floor Interior (Bay 1 & Bay 2, z = -21.52..-24.10)
    const intD = zFront - zBack; // 2.62m
    const intCz = (zFront + zBack) * 0.5;
    addMesh(new THREE.BoxGeometry(3.96, 0.006, intD), M.aeonFloor, -45.55, fy + 0.028, intCz);
    addMesh(new THREE.BoxGeometry(5.25, 0.006, intD), M.aeonFloor, -52.15, fy + 0.028, intCz);
    addMesh(new THREE.BoxGeometry(12.6, 0.06, intD + 0.04), M.satinWhite, -49.15, fy + portalH + 0.01, intCz);
    // Clean enclosing side walls behind West & East marble piers
    addMesh(new THREE.BoxGeometry(0.16, portalH, intD + 0.1), M.satinWhite, -54.82, fy + portalH * 0.5, intCz);
    addMesh(new THREE.BoxGeometry(0.16, portalH, intD + 0.1), M.satinWhite, -43.48, fy + portalH * 0.5, intCz);

    const intPotHaloGeo = new THREE.PlaneGeometry(0.55, 0.55);
    const intPotLensGeo = new THREE.CircleGeometry(0.085, 12);
    for (const lx of [-44.3, -45.6, -46.9, -50.6, -52.1, -53.6]) {
      addMesh(intPotHaloGeo, M.potHaloMat, lx, fy + portalH - 0.018, intCz, Math.PI / 2, 0, 0);
      addMesh(intPotLensGeo, M.potLightGlow, lx, fy + portalH - 0.022, intCz, Math.PI / 2, 0, 0);
    }

    addMesh(new THREE.PlaneGeometry(11.6, portalH), M.aeonIntBack, -49.15, fy + portalH * 0.5, zBack);

    const shelfGeo = new THREE.BoxGeometry(3.80, 0.045, 0.36);
    const shelfLedGeo = new THREE.BoxGeometry(3.72, 0.018, 0.036);
    const wheelGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.025, 6);
    const rodGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.14, 6);
    const gripGeo = new THREE.BoxGeometry(0.11, 0.022, 0.022);

    const addRidgedSuitcase = (sx, sy, sz, w, h, d, mat, ry = 0) => {
      const sg = new THREE.Group();
      sg.position.set(sx, sy, sz);
      if (ry) sg.rotation.set(0, ry, 0);
      for (const wx of [-w * 0.36, w * 0.36]) {
        for (const wz of [-d * 0.32, d * 0.32]) {
          addMesh(wheelGeo, M.matteBlack, wx, 0.022, wz, 0, 0, Math.PI / 2, sg);
        }
      }
      addMesh(new THREE.BoxGeometry(w, h, d), mat, 0, 0.04 + h * 0.5, 0, 0, 0, 0, sg);
      addMesh(new THREE.BoxGeometry(w + 0.008, h + 0.006, 0.022), M.brushedSilver, 0, 0.04 + h * 0.5, 0, 0, 0, 0, sg);
      addMesh(rodGeo, M.brushedSilver, -0.048, 0.04 + h + 0.06, 0, 0, 0, 0, sg);
      addMesh(rodGeo, M.brushedSilver, 0.048, 0.04 + h + 0.06, 0, 0, 0, 0, sg);
      addMesh(gripGeo, M.matteBlack, 0, 0.04 + h + 0.13, 0, 0, 0, 0, sg);
      heroGroup.add(sg);
    };

    for (let tier = 0; tier < 2; tier++) {
      const sy = fy + 0.78 + tier * 0.92;
      addMesh(shelfGeo, M.honeyOak, -45.55, sy, zBack + 0.24);
      addMesh(shelfLedGeo, M.troughLedGlow, -45.55, sy - 0.028, zBack + 0.38);
      for (let ci = 0; ci < 5; ci++) {
        const sx = -47.00 + ci * 0.72;
        const sm = M.luggageMats[(tier * 2 + ci) % M.luggageMats.length];
        const isLarge = (tier + ci) % 2 === 0;
        addRidgedSuitcase(
          sx, sy + 0.022, zBack + 0.26,
          isLarge ? 0.34 : 0.28,
          isLarge ? 0.50 : 0.40,
          isLarge ? 0.20 : 0.17,
          sm,
          (ci % 3 - 1) * 0.16
        );
      }
    }

    {
      const gx = -45.55, gz = -22.85;
      addMesh(new THREE.BoxGeometry(1.18, 0.68, 0.56), M.darkOak, gx, fy + 0.34, gz);
      addMesh(new THREE.BoxGeometry(1.22, 0.04, 0.60), M.satinWhite, gx, fy + 0.70, gz);
      addMesh(new THREE.BoxGeometry(0.18, 0.94, 0.54), M.darkOak, gx, fy + 1.19, gz);
      addMesh(new THREE.BoxGeometry(0.20, 0.04, 0.56), M.brushedSilver, gx, fy + 1.66, gz);
      addRidgedSuitcase(gx - 0.36, fy + 0.72, gz, 0.32, 0.46, 0.19, M.luggageMats[0], 0.20);
      addRidgedSuitcase(gx + 0.36, fy + 0.72, gz, 0.32, 0.46, 0.19, M.luggageMats[2], -0.18);
      addContactShadow(gx, gz, 1.48, 0.82);
    }

    addMesh(new THREE.BoxGeometry(0.24, 1.68, 0.56), M.charcoalSteel, -43.82, fy + 0.84, -22.55);
    addMesh(new THREE.BoxGeometry(0.26, 0.035, 0.58), M.brushedSilver, -43.82, fy + 1.69, -22.55);
    addMesh(new THREE.PlaneGeometry(0.50, 1.56), M.aeonPromo, -43.95, fy + 0.84, -22.55, 0, -Math.PI / 2, 0);

    // Suspended internal AEON department directional signs inside Bay 1 & Bay 2 (deep 3D parallax!)
    const intSignRodGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.24, 6);
    const intSignBoxGeo = new THREE.BoxGeometry(1.76, 0.34, 0.06);
    for (const [isx, isMat] of [[-45.55, M.aeonIntLuggage], [-52.15, M.aeonIntMenswear]]) {
      addMesh(intSignBoxGeo, [
        M.charcoalSteel, M.charcoalSteel, M.charcoalSteel, M.charcoalSteel, isMat, isMat
      ], isx, fy + 3.24, -22.72);
      addMesh(intSignRodGeo, M.brushedSilver, isx - 0.68, fy + 3.48, -22.72);
      addMesh(intSignRodGeo, M.brushedSilver, isx + 0.68, fy + 3.48, -22.72);
    }

    // Bay 2 Menswear Display Table w/ Folded Garment Stacks & Sculpted Torso Mannequins on Bronze Pedestals
    {
      const tx = -51.85, tz = -22.42;
      addMesh(new THREE.BoxGeometry(1.68, 0.72, 0.68), M.darkOak, tx, fy + 0.36, tz);
      addMesh(new THREE.BoxGeometry(1.74, 0.045, 0.74), M.satinWhite, tx, fy + 0.74, tz);
      addContactShadow(tx, tz, 1.98, 0.94);
      const foldGeo = new THREE.BoxGeometry(0.26, 0.065, 0.30);
      for (let st = 0; st < 4; st++) {
        const fx = tx - 0.54 + st * 0.36;
        for (let lv = 0; lv < 3; lv++) {
          addMesh(foldGeo, M.garmentMats[(st + lv) % M.garmentMats.length], fx, fy + 0.795 + lv * 0.068, tz + 0.08);
        }
      }
      // 2 Sculpted Menswear Torso Busts on Brushed-Bronze Risers flanking the table
      const pedGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.06, 10);
      const poleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8);
      const torsoGeo = new THREE.CylinderGeometry(0.15, 0.11, 0.44, 10);
      const shoulderGeo = new THREE.BoxGeometry(0.36, 0.10, 0.16);
      const neckGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.09, 8);
      for (const [mx, gm] of [[tx - 0.56, M.garmentMats[1]], [tx + 0.56, M.garmentMats[4]]]) {
        addMesh(pedGeo, M.bronzeTrim, mx, fy + 0.79, tz - 0.16);
        addMesh(poleGeo, M.goldAccent, mx, fy + 0.96, tz - 0.16);
        addMesh(torsoGeo, gm, mx, fy + 1.32, tz - 0.16);
        addMesh(shoulderGeo, gm, mx, fy + 1.48, tz - 0.16);
        addMesh(neckGeo, M.satinWhite, mx, fy + 1.56, tz - 0.16);
      }
    }

    const addApparelRack = (rx, rz, len = 1.6) => {
      addMesh(new THREE.BoxGeometry(len, 0.036, 0.036), M.brushedSilver, rx, fy + 1.48, rz);
      addMesh(new THREE.BoxGeometry(0.036, 1.48, 0.036), M.brushedSilver, rx - len * 0.48, fy + 0.74, rz);
      addMesh(new THREE.BoxGeometry(0.036, 1.48, 0.036), M.brushedSilver, rx + len * 0.48, fy + 0.74, rz);
      addMesh(new THREE.BoxGeometry(len, 0.036, 0.44), M.darkPlinth, rx, fy + 0.045, rz);
      const gGeo = new THREE.BoxGeometry(0.09, 0.64, 0.34);
      const count = Math.floor((len - 0.24) / 0.19);
      for (let gi = 0; gi < count; gi++) {
        const gx = rx - (count - 1) * 0.095 + gi * 0.19;
        addMesh(gGeo, M.garmentMats[gi % M.garmentMats.length], gx, fy + 1.12, rz);
      }
    };
    addApparelRack(-46.85, -23.10, 1.25);
    addApparelRack(-51.85, -23.15, 2.25);
  }

  // ==========================================================================
  // 4. ZONE 2: NEAR-LEFT 360°-FINISHED LUXURY FRAGRANCE & ACCESSORY KIOSK
  //    x = -42.55..-40.65, z = -13.48..-11.40 (strictly under solid 2F slab!)
  // ==========================================================================
  {
    const kx = -41.60, kz = -12.44;
    const kw = 1.90, kd = 2.08;

    addMesh(new THREE.BoxGeometry(kw + 0.22, 0.012, kd + 0.22), M.darkPlinth, kx, fy + 0.032, kz);
    addContactShadow(kx, kz, kw + 0.52, kd + 0.52);

    addMesh(new THREE.BoxGeometry(kw, 0.90, kd), M.matteBlack, kx, fy + 0.49, kz);

    // 360° Backlit Botanical-Luxury Cosmetics Campaign Lightboxes on ALL 4 faces!
    addMesh(new THREE.PlaneGeometry(1.56, 0.68), M.floralLightbox, kx, fy + 0.48, kz - kd * 0.5 - 0.008, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(1.56, 0.68), M.floralLightbox, kx, fy + 0.48, kz + kd * 0.5 + 0.008);
    addMesh(new THREE.PlaneGeometry(1.74, 0.68), M.floralLightbox, kx + kw * 0.5 + 0.008, fy + 0.48, kz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(1.74, 0.68), M.floralLightbox, kx - kw * 0.5 - 0.008, fy + 0.48, kz, 0, -Math.PI / 2, 0);

    // Signature Vertical Bright White LED Edge Bars on ALL 4 corners
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addMesh(new THREE.BoxGeometry(0.034, 1.38, 0.034), M.ledWhiteBar, kx + sx * (kw * 0.5 + 0.005), fy + 0.72, kz + sz * (kd * 0.5 + 0.005));
      }
    }

    addMesh(new THREE.BoxGeometry(kw + 0.04, 0.045, kd + 0.04), M.satinWhite, kx, fy + 0.96, kz);
    addMesh(new THREE.BoxGeometry(kw - 0.26, 0.07, 0.55), M.matteBlack, kx, fy + 1.02, kz - 0.45);
    for (const sx of [-kw * 0.5, kw * 0.5]) {
      for (const sz of [-kd * 0.5, kd * 0.5]) {
        addMesh(new THREE.BoxGeometry(0.032, 0.46, 0.032), M.matteBlack, kx + sx, fy + 1.19, kz + sz);
      }
    }
    addMesh(new THREE.BoxGeometry(kw + 0.02, 0.038, kd + 0.02), M.matteBlack, kx, fy + 1.42, kz);
    // Illuminated L'ATELIER crest plaques on North & East top showcase rims + brushed-gold tester blotter cup
    addMesh(new THREE.PlaneGeometry(1.12, 0.13), M.fragranceCrest, kx, fy + 1.44, kz - kd * 0.5 - 0.014, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(1.12, 0.13), M.fragranceCrest, kx + kw * 0.5 + 0.014, fy + 1.44, kz, 0, Math.PI / 2, 0);
    addMesh(new THREE.CylinderGeometry(0.034, 0.028, 0.09, 8), M.goldAccent, kx + 0.72, fy + 1.028, kz - 0.76);
    addMesh(new THREE.BoxGeometry(0.012, 0.12, 0.004), M.satinWhite, kx + 0.72, fy + 1.09, kz - 0.76, 0, 0.25, 0.18);
    addMesh(new THREE.BoxGeometry(0.012, 0.12, 0.004), M.satinWhite, kx + 0.73, fy + 1.09, kz - 0.75, 0, -0.35, -0.14);
    addMesh(new THREE.BoxGeometry(kw - 0.14, 0.022, 0.05), M.ledWhiteBar, kx, fy + 1.38, kz - kd * 0.5 + 0.12);
    addMesh(new THREE.BoxGeometry(0.05, 0.022, kd - 0.14), M.ledWhiteBar, kx + kw * 0.5 - 0.12, fy + 1.38, kz);
    addMesh(new THREE.BoxGeometry(kw - 0.04, 0.42, kd - 0.04), M.easClearAcrylic, kx, fy + 1.19, kz);

    const coreBoxGeo = new THREE.BoxGeometry(0.052, 0.088, 0.032);
    const shellBoxGeo = new THREE.BoxGeometry(0.070, 0.114, 0.046);
    const coreHexGeo = new THREE.CylinderGeometry(0.025, 0.028, 0.090, 6);
    const shellHexGeo = new THREE.CylinderGeometry(0.036, 0.039, 0.116, 6);
    const collarGeo = new THREE.CylinderGeometry(0.014, 0.015, 0.024, 6);
    const capGeo = new THREE.BoxGeometry(0.036, 0.036, 0.036);
    const tagGeo = new THREE.BoxGeometry(0.056, 0.018, 0.016);
    const plinthMiniGeo = new THREE.BoxGeometry(0.11, 0.024, 0.08);
    const flaconMats = [M.flaconAmber, M.flaconCrystal, M.flaconRose, M.flaconAmber];

    addMesh(new THREE.BoxGeometry(kw - 0.24, 0.012, 0.018), M.goldAccent, kx, fy + 1.056, kz - 0.72);
    addMesh(new THREE.BoxGeometry(kw - 0.24, 0.012, 0.018), M.goldAccent, kx, fy + 1.056, kz - 0.18);

    for (let bi = 0; bi < 7; bi++) {
      const bx = kx - 0.68 + bi * 0.225;
      const fm = flaconMats[bi % flaconMats.length];
      const isHex = bi % 2 === 1;
      addMesh(plinthMiniGeo, M.matteBlack, bx, fy + 0.992, kz - 0.78);
      addMesh(isHex ? coreHexGeo : coreBoxGeo, fm, bx, fy + 1.052, kz - 0.78);
      addMesh(isHex ? shellHexGeo : shellBoxGeo, M.flaconGlassShell, bx, fy + 1.062, kz - 0.78);
      addMesh(collarGeo, M.goldAccent, bx, fy + 1.132, kz - 0.78);
      addMesh(capGeo, bi % 2 === 0 ? M.matteBlack : M.goldAccent, bx, fy + 1.160, kz - 0.78);
      addMesh(tagGeo, M.goldAccent, bx + 0.05, fy + 1.002, kz - 0.85, -0.45, 0, 0);

      const fm2 = flaconMats[(bi + 2) % 4];
      if (bi % 3 === 0) {
        addMesh(new THREE.BoxGeometry(0.076, 0.140, 0.048), M.matteBlack, bx, fy + 1.130, kz - 0.44);
        addMesh(new THREE.BoxGeometry(0.078, 0.022, 0.050), M.goldAccent, bx, fy + 1.145, kz - 0.44);
      } else {
        addMesh(coreBoxGeo, fm2, bx, fy + 1.106, kz - 0.44);
        addMesh(shellBoxGeo, M.flaconGlassShell, bx, fy + 1.116, kz - 0.44);
        addMesh(collarGeo, M.goldAccent, bx, fy + 1.186, kz - 0.44);
        addMesh(capGeo, M.goldAccent, bx, fy + 1.214, kz - 0.44);
      }
    }

    // Closed 4-Sided Matte-Black Architectural Overhead Track-Light Gantry Frame
    // Slim twin rear hanger rods tucked along z=-11.55 (clears sx=15% foreground!) w/ capped rosettes!
    const gy = fy + 3.08;
    addMesh(new THREE.BoxGeometry(kw + 0.12, 0.16, 0.12), M.matteBlack, kx, gy, kz - kd * 0.5);
    addMesh(new THREE.BoxGeometry(kw + 0.12, 0.16, 0.12), M.matteBlack, kx, gy, kz + kd * 0.5);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx + kw * 0.5, gy, kz);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx - kw * 0.5, gy, kz);
    const capFlangeGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.026, 10);
    const hangerGeo = new THREE.CylinderGeometry(0.015, 0.015, ceilY - gy, 8);
    const rearRodZ = kz + kd * 0.5 - 0.12; // -11.52 (cleanly tucked behind gantry, zero foreground rod slice!)
    for (const sx of [-kw * 0.42, kw * 0.42]) {
      addMesh(hangerGeo, M.matteBlack, kx + sx, (gy + ceilY) * 0.5, rearRodZ);
      addMesh(capFlangeGeo, M.matteBlack, kx + sx, ceilY - 0.013, rearRodZ);
      addMesh(capFlangeGeo, M.matteBlack, kx + sx, gy + 0.085, rearRodZ);
    }
    // Fine brushed-gold inner accent trim along the matte-black overhead gantry + 360° spotlights on N, E & W rails
    addMesh(new THREE.BoxGeometry(kw - 0.02, 0.018, 0.016), M.goldAccent, kx, gy - 0.072, kz - kd * 0.5 - 0.058);
    addMesh(new THREE.BoxGeometry(0.016, 0.018, kd - 0.02), M.goldAccent, kx + kw * 0.5 + 0.058, gy - 0.072, kz);
    const spotGeo = new THREE.CylinderGeometry(0.044, 0.050, 0.15, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.044, 8);
    for (let sp = 0; sp < 5; sp++) {
      const sx = kx - 0.68 + sp * 0.34;
      addMesh(spotGeo, M.matteBlack, sx, gy - 0.14, kz - kd * 0.5 + 0.06, 0.36, 0, 0);
      addMesh(spotLensGeo, M.potLightGlow, sx, gy - 0.21, kz - kd * 0.5 + 0.09, Math.PI * 0.5 + 0.36, 0, 0);
    }
    for (let sp = 0; sp < 4; sp++) {
      const sz = kz - 0.66 + sp * 0.44;
      addMesh(spotGeo, M.matteBlack, kx + kw * 0.5 - 0.06, gy - 0.14, sz, 0, 0, -0.36);
      addMesh(spotLensGeo, M.potLightGlow, kx + kw * 0.5 - 0.09, gy - 0.21, sz, Math.PI * 0.5, 0.36, 0);
      addMesh(spotGeo, M.matteBlack, kx - kw * 0.5 + 0.06, gy - 0.14, sz, 0, 0, 0.36);
      addMesh(spotLensGeo, M.potLightGlow, kx - kw * 0.5 + 0.09, gy - 0.21, sz, Math.PI * 0.5, -0.36, 0);
    }
  }

  // ==========================================================================
  // 5. ZONE 3: 360°-FINISHED OPEN "BOOST JUICE BARS" ISLAND KIOSK
  //    x = -48.10..-44.75, z = -13.40..-10.65 (strictly East of ow-cc-col--49-n
  //    (-49.0, -11.3, r=0.64 -> maxX=-48.36): 0.00m column overlap, 2.20m open
  //    pedestrian aisle to Fragrance Kiosk (-42.55), 0.15m North of void rim!)
  //    100% UNDER SOLID 2F FLOOR SLAB -> ZERO poke into 2F Centre Court void,
  //    ZERO onFloorChange pop-in, 360° walkable!
  // ==========================================================================
  {
    const canY = fy + 3.16;
    const canH = 0.44;
    const canR = 0.30;
    const cxMin = -48.10, cxMax = -44.75;
    const czMin = -13.40, czMax = -10.65;
    const canW = cxMax - cxMin; // 3.35m
    const canD = czMax - czMin; // 2.75m
    const canCx = (cxMin + cxMax) * 0.5;
    const canCz = (czMin + czMax) * 0.5;

    addMesh(new THREE.BoxGeometry(canW - canR * 2, canH, canD), M.boostLime, canCx, canY, canCz);
    addMesh(new THREE.BoxGeometry(canW, canH, canD - canR * 2), M.boostLime, canCx, canY, canCz);
    const cornerGeo = new THREE.CylinderGeometry(canR, canR, canH, 12);
    for (const sx of [cxMin + canR, cxMax - canR]) {
      for (const sz of [czMin + canR, czMax - canR]) {
        addMesh(cornerGeo, M.boostLime, sx, canY, sz);
      }
    }
    addMesh(new THREE.BoxGeometry(canW - 0.36, 0.03, canD - 0.36), M.satinWhite, canCx, fy + 2.94, canCz);
    // Crisp lime-yellow upper crown trim & recessed warm-white under-canopy perimeter LED cove strips
    addMesh(new THREE.BoxGeometry(canW - canR * 2 + 0.04, 0.032, canD + 0.02), M.boostCrownTrim, canCx, canY + canH * 0.5 + 0.012, canCz);
    addMesh(new THREE.BoxGeometry(canW - 0.56, 0.018, 0.036), M.troughLedGlow, canCx, fy + 2.926, czMin + 0.20);
    addMesh(new THREE.BoxGeometry(0.036, 0.018, canD - 0.56), M.troughLedGlow, cxMax - 0.20, fy + 2.926, canCz);
    const canSpotGeo = new THREE.CircleGeometry(0.072, 10);
    for (const dx of [-47.50, -46.42, -45.35]) {
      for (const dz of [-12.75, -11.35]) {
        addMesh(canSpotGeo, M.potLightGlow, dx, fy + 2.92, dz, Math.PI / 2, 0, 0);
      }
    }
    // 4 compact matte-black cylindrical pendant downlights hanging just under the canopy over the service counter
    const pendBodyGeo = new THREE.CylinderGeometry(0.048, 0.056, 0.14, 10);
    const pendLensGeo = new THREE.CircleGeometry(0.048, 10);
    for (const [pdx, pdz] of [[-45.10, -12.60], [-45.10, -11.55], [-46.10, -13.05], [-47.10, -13.05]]) {
      addMesh(pendBodyGeo, M.matteBlack, pdx, fy + 2.86, pdz);
      addMesh(pendLensGeo, M.potLightGlow, pdx, fy + 2.788, pdz, Math.PI / 2, 0, 0);
    }

    // 360° Unclipped BOOST JUICE BARS Fascia Graphics on ALL 4 canopy faces (+X, -X, -Z, +Z)!
    addMesh(new THREE.PlaneGeometry(canD - 0.64, canH - 0.06), M.boostFascia, cxMax + 0.012, canY, canCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canD - 0.64, canH - 0.06), M.boostFascia, cxMin - 0.012, canY, canCz, 0, -Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.64, canH - 0.06), M.boostFascia, canCx, canY, czMin - 0.012, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.64, canH - 0.06), M.boostFascia, canCx, canY, czMax + 0.012);

    // 5B. Painterly Shaded Fruit-Graphic Interior Feature Pillar (centered strictly inside Boost, 0.54m+ East of col -49/-11.3!)
    const pilX = -47.25, pilZ = -11.55;
    addMesh(new THREE.BoxGeometry(1.14, 1.94, 1.14), M.boostPillar, pilX, fy + 2.00, pilZ);
    // Brushed-aluminum base & canopy collars + stainless corner trim guards on feature pillar
    addMesh(new THREE.BoxGeometry(1.18, 0.06, 1.18), M.brushedSilver, pilX, fy + 1.08, pilZ);
    addMesh(new THREE.BoxGeometry(1.18, 0.06, 1.18), M.brushedSilver, pilX, fy + 2.93, pilZ);
    const pilGuardGeo = new THREE.BoxGeometry(0.032, 1.88, 0.032);
    for (const gx of [-0.57, 0.57]) {
      for (const gz of [-0.57, 0.57]) {
        addMesh(pilGuardGeo, M.brushedSilver, pilX + gx, fy + 2.00, pilZ + gz);
      }
    }
    addMesh(new THREE.BoxGeometry(0.24, 1.92, 0.24), M.boostLimeDeep, -47.85, fy + 2.00, -12.95);
    addMesh(new THREE.BoxGeometry(0.24, 1.92, 0.24), M.boostLimeDeep, -45.05, fy + 2.00, -10.90);
    // Flush stepped satin-white ceiling collar strictly at ceiling height (y=17.04..17.36m) seating real col (-49.0, -11.3) seamlessly into 17.34m plaster soffit!
    const capH = (ceilY + 0.02) - (fy + 5.04);
    addMesh(new THREE.CylinderGeometry(0.73, 0.71, capH, 24), M.plasterCeil, -49.00, fy + 5.04 + capH * 0.5, -11.30);
    addMesh(new THREE.TorusGeometry(0.71, 0.018, 8, 24), M.brushedSilver, -49.00, fy + 5.04, -11.30, Math.PI / 2, 0, 0);

    // 5C. 4 TILTED CRISP COLORFUL BACKLIT DIGITAL MENU TVs
    {
      const tvFrameGeo = new THREE.BoxGeometry(0.68, 0.52, 0.042);
      const tvScrGeo = new THREE.PlaneGeometry(0.62, 0.46);
      const tvPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6);

      const tvSpecs = [
        { x: -44.92, y: fy + 2.58, z: -12.86, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuA },
        { x: -44.96, y: fy + 2.58, z: -12.12, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuB },
        { x: -45.62, y: fy + 2.58, z: -13.26, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuB },
        { x: -46.36, y: fy + 2.58, z: -13.26, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuA }
      ];
      for (const tv of tvSpecs) {
        const tvG = new THREE.Group();
        tvG.position.set(tv.x, tv.y, tv.z);
        tvG.rotation.set(0, tv.ry, 0);
        const tiltG = new THREE.Group();
        tiltG.rotation.set(tv.rx, 0, 0);
        addMesh(tvFrameGeo, M.matteBlack, 0, 0, 0, 0, 0, 0, tiltG);
        addMesh(tvScrGeo, tv.mat, 0, 0, 0.025, 0, 0, 0, tiltG);
        tvG.add(tiltG);
        addMesh(tvPoleGeo, M.matteBlack, 0, 0.26, -0.06, 0, 0, 0, tvG);
        heroGroup.add(tvG);
      }

      // Crisp micro "ORDER HERE" & "COLLECT HERE" suspended customer guide tabs cleanly beneath the menu TVs
      const tabBoxGeo = new THREE.BoxGeometry(0.46, 0.14, 0.024);
      addMesh(tabBoxGeo, [
        M.boostLimeDeep, M.boostLimeDeep, M.boostLimeDeep, M.boostLimeDeep, M.boostOrderTab, M.boostOrderTab
      ], -44.94, fy + 2.22, -12.84, 0, Math.PI * 0.5 + 0.28, 0);
      addMesh(tabBoxGeo, [
        M.boostLimeDeep, M.boostLimeDeep, M.boostLimeDeep, M.boostLimeDeep, M.boostCollectTab, M.boostCollectTab
      ], -45.98, fy + 2.22, -13.24, 0, Math.PI - 0.62, 0);
    }

    // 5D. 360°-Finished Curved-Corner Vibrant Lime-Green Counter (x = -48.00..-44.85, z = -13.28..-10.65)
    const cntXMin = -48.00, cntXMax = -44.85;
    const cntZMin = -13.28, cntZMax = -10.65;
    const cntW = cntXMax - cntXMin;
    const cntD = cntZMax - cntZMin;
    const cntCx = (cntXMin + cntXMax) * 0.5;
    const cntCz = (cntZMin + cntZMax) * 0.5;
    const cntR = 0.24;

    addContactShadow(cntCx, -11.98, cntW + 0.24, cntD + 0.14);
    addMesh(new THREE.BoxGeometry(cntW - 0.10, 0.12, cntD - 0.10), M.darkPlinth, cntCx, fy + 0.06, cntCz);

    addMesh(new THREE.BoxGeometry(cntW - cntR * 2, 0.91, cntD), M.boostLime, cntCx, fy + 0.575, cntCz);
    addMesh(new THREE.BoxGeometry(cntW, 0.91, cntD - cntR * 2), M.boostLime, cntCx, fy + 0.575, cntCz);
    const cntCornerGeo = new THREE.CylinderGeometry(cntR, cntR, 0.91, 10);
    for (const sx of [cntXMin + cntR, cntXMax - cntR]) {
      for (const sz of [cntZMin + cntR, cntZMax - cntR]) {
        addMesh(cntCornerGeo, M.boostLime, sx, fy + 0.575, sz);
      }
    }

    // 360° AO-Shaded Orange-Green BOOST + "the way you feel" Counter Graphics on ALL 4 faces!
    addMesh(new THREE.PlaneGeometry(cntD - 0.44, 0.84), M.boostCounter, cntXMax + 0.012, fy + 0.57, cntCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(cntD - 0.44, 0.84), M.boostCounter, cntXMin - 0.012, fy + 0.57, cntCz, 0, -Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(cntW - 0.44, 0.84), M.boostCounter, cntCx, fy + 0.57, cntZMin - 0.012, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(cntW - 0.44, 0.84), M.boostCounter, cntCx, fy + 0.57, cntZMax + 0.012);

    // Brushed stainless-steel countertop deck
    addMesh(new THREE.BoxGeometry(cntW + 0.08, 0.055, cntD + 0.08), M.brushedSilver, cntCx, fy + 1.055, cntCz);

    // Clear Tempered Glass Sneeze Guards on East, North & West customer sides
    addMesh(new THREE.BoxGeometry(0.022, 0.44, cntD - 0.56), M.easClearAcrylic, cntXMax - 0.04, fy + 1.30, cntCz);
    addMesh(new THREE.BoxGeometry(0.022, 0.44, cntD - 0.56), M.easClearAcrylic, cntXMin + 0.04, fy + 1.30, cntCz);
    addMesh(new THREE.BoxGeometry(cntW - 0.56, 0.44, 0.022), M.easClearAcrylic, cntCx, fy + 1.30, cntZMin + 0.04);
    const stanchionGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.46, 6);
    for (const sz of [cntZMin + 0.30, cntCz, cntZMax - 0.30]) {
      addMesh(stanchionGeo, M.brushedSilver, cntXMax - 0.04, fy + 1.30, sz);
      addMesh(stanchionGeo, M.brushedSilver, cntXMin + 0.04, fy + 1.30, sz);
    }
    for (const sx of [cntXMin + 0.35, cntCx, cntXMax - 0.35]) {
      addMesh(stanchionGeo, M.brushedSilver, sx, fy + 1.30, cntZMin + 0.04);
    }

    // 4 Commercial Smoothie Blenders w/ Acoustic Hoods, Colorful Pitchers, POS & Fresh Fruit Display
    const blendBaseGeo = new THREE.BoxGeometry(0.20, 0.16, 0.22);
    const blendPitchGeo = new THREE.CylinderGeometry(0.072, 0.055, 0.24, 8);
    const blendHoodGeo = new THREE.BoxGeometry(0.25, 0.36, 0.25);
    const smoothieMats = [M.smoothieOrange, M.smoothiePink, M.smoothieGreen, M.smoothieOrange];
    for (let bi = 0; bi < 4; bi++) {
      const bz = -12.80 + bi * 0.52;
      const bx = -45.62;
      addMesh(blendBaseGeo, M.matteBlack, bx, fy + 1.16, bz);
      addMesh(blendPitchGeo, smoothieMats[bi], bx, fy + 1.31, bz);
      addMesh(blendHoodGeo, M.easClearAcrylic, bx, fy + 1.28, bz);
    }
    addMesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), M.matteBlack, -45.16, fy + 1.17, -12.95);
    addMesh(new THREE.BoxGeometry(0.28, 0.24, 0.04), M.matteBlack, -45.16, fy + 1.32, -12.95, -0.25, 0.6, 0);
    // Customer-facing DuitNow QR / Cashless POS screen + Boost green straw/napkin caddy
    addMesh(new THREE.PlaneGeometry(0.24, 0.19), M.boostPosQr, -45.14, fy + 1.32, -12.974, 0.25, Math.PI + 0.6, 0);
    addMesh(new THREE.BoxGeometry(0.18, 0.14, 0.14), M.boostLimeDeep, -45.16, fy + 1.15, -12.64);
    addMesh(new THREE.CylinderGeometry(0.028, 0.028, 0.16, 8), M.boostCrownTrim, -45.16, fy + 1.24, -12.64);
    // Chilled grab-and-go acrylic display vitrine w/ fresh fruit & bottled cold-pressed juices
    addMesh(new THREE.BoxGeometry(0.42, 0.24, 0.62), M.easClearAcrylic, -45.16, fy + 1.20, -12.02);
    addMesh(new THREE.BoxGeometry(0.38, 0.016, 0.58), M.satinWhite, -45.16, fy + 1.18, -12.02);
    const fruitGeo = new THREE.SphereGeometry(0.054, 7, 5);
    const juiceBottleGeo = new THREE.CylinderGeometry(0.024, 0.026, 0.11, 8);
    for (let fi = 0; fi < 6; fi++) {
      addMesh(fruitGeo, smoothieMats[fi % 3], -45.20 + (fi % 2) * 0.10, fy + 1.13, -12.24 + Math.floor(fi / 2) * 0.18);
      addMesh(juiceBottleGeo, smoothieMats[(fi + 1) % 3], -45.22 + (fi % 2) * 0.12, fy + 1.245, -12.22 + Math.floor(fi / 2) * 0.17);
    }
    const cupStackGeo = new THREE.CylinderGeometry(0.046, 0.035, 0.34, 8);
    addMesh(cupStackGeo, M.boostLime, -46.22, fy + 1.25, -13.05);
    addMesh(cupStackGeo, M.satinWhite, -46.39, fy + 1.25, -13.05);
  }

  // ==========================================================================
  // 6. OVERHEAD HANGING WAYFINDING SIGNS ONLY (ZERO CORRIDOR-BLOCKING WALLS!)
  //    Suspended cleanly above y = fy + 3.65m -> 100% unobstructed 360° Old Wing flow!
  // ==========================================================================
  {
    const msX = -52.80, msZ = -15.10, msY = fy + 3.84;
    addMesh(new THREE.BoxGeometry(0.09, 0.44, 2.52), [
      M.maroonSign, M.maroonSign, M.brushedSilver, M.brushedSilver, M.brushedSilver, M.brushedSilver
    ], msX, msY, msZ);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.22, 6), M.brushedSilver, msX, (msY + 0.22 + ceilY) * 0.5, msZ - 0.96);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.22, 6), M.brushedSilver, msX, (msY + 0.22 + ceilY) * 0.5, msZ + 0.96);

    // Authentic 1F Old Wing small projecting '1F' maroon ceiling tabs (vid-04 00:58:25, strictly flush under soffit y=17.16m!)
    const tab1FGeo = new THREE.BoxGeometry(0.05, 0.26, 0.52);
    for (const tx of [-42.40, -49.50]) {
      addMesh(tab1FGeo, [
        M.ceilingTab1F, M.ceilingTab1F, M.brushedSilver, M.brushedSilver, M.brushedSilver, M.brushedSilver
      ], tx, ceilY - 0.14, -15.40);
    }

    const cbX = -52.20, cbZ = -19.40, cbY = fy + 3.96;
    addMesh(new THREE.BoxGeometry(0.08, 0.34, 0.94), [
      M.compactBlade, M.compactBlade, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack
    ], cbX, cbY, cbZ);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ - 0.32);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ + 0.32);

    // Subtle warm honey-cream satin marble floor wash + authentic 1F Old Wing periodic dark-charcoal rectangular accent inlay strips
    // (vid-04 00:54:32-01:00:22, strictly BELOW planar Reflector y = fy + 0.022 so live reflections stay 100% crisp!)
    addMesh(new THREE.PlaneGeometry(30.0, 10.82), M.honeyFloorSheen, -51.50, fy + 0.014, -16.00, -Math.PI / 2, 0, 0);
    const inlayStripGeo = new THREE.PlaneGeometry(1.85, 0.26);
    for (const ix of [-39.6, -44.2, -48.8, -53.4]) {
      addMesh(inlayStripGeo, M.charcoalInlay, ix, fy + 0.016, -14.35, -Math.PI / 2, 0, 0);
      addMesh(inlayStripGeo, M.charcoalInlay, ix, fy + 0.016, -18.55, -Math.PI / 2, 0, 0);
    }
  }

  // ==========================================================================
  // 7. SMOOTH MATTE WARM-WHITE PLASTER CEILING BAY (y = 17.34m >= 17.28m,
  //    concealing base tan ceiling & perpendicular light strips at sx=55..60%
  //    while stopping strictly South of z=-20.46 egg-crate strip!),
  //    4 BEVELED TRANSVERSE FLUORESCENT TROUGHS & 15 FEATHERED POT DOWNLIGHTS
  // ==========================================================================
  {
    // 7A. Smooth Matte Warm-White Plaster Ceiling Bay (x=-56.5..-36.5, z=-20.46..-10.55)
    //     Underside y = 17.34m (>= floorY + 5.28m, 0 clipped store signs!) + closed 6cm risers into 17.40m slab!
    const bayW = 20.0, bayCx = -46.50;
    const bayZMin = -20.46, bayZMax = -10.55;
    const bayD = bayZMax - bayZMin;
    const bayCz = (bayZMin + bayZMax) * 0.5;
    const riserH = 0.065;
    const riserY = ceilY + riserH * 0.5;

    addMesh(new THREE.BoxGeometry(bayW, 0.04, bayD), M.plasterCeil, bayCx, ceilY + 0.02, bayCz);
    addMesh(new THREE.BoxGeometry(bayW + 0.04, riserH, 0.06), M.plasterCeil, bayCx, riserY, bayZMax - 0.03);
    addMesh(new THREE.BoxGeometry(0.06, riserH, bayD), M.plasterCeil, bayCx - bayW * 0.5 + 0.03, riserY, bayCz);
    addMesh(new THREE.BoxGeometry(0.06, riserH, bayD), M.plasterCeil, bayCx + bayW * 0.5 - 0.03, riserY, bayCz);

    // 7B. 4 Iconic ELONGATED TRANSVERSE RECESSED LINEAR FLUORESCENT LIGHT TROUGHS (along Z!)
    const troughXs = [-44.35, -47.75, -51.15, -54.15];
    const trZ = -15.40;
    const trLen = 7.40;
    const trW = 0.62;
    const trFrameEdgeGeo = new THREE.BoxGeometry(0.055, 0.048, trLen + 0.11);
    const trEndCapGeo = new THREE.BoxGeometry(trW + 0.11, 0.048, 0.055);
    const trLensGeo = new THREE.PlaneGeometry(trW, trLen);

    for (const tx of troughXs) {
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx - trW * 0.5 - 0.028, ceilY - 0.018, trZ); // bottom = 17.298m >= 17.28m!
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx + trW * 0.5 + 0.028, ceilY - 0.018, trZ);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.018, trZ - trLen * 0.5 - 0.028);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.018, trZ + trLen * 0.5 + 0.028);
      addMesh(trLensGeo, M.troughLedGlow, tx, ceilY - 0.008, trZ, Math.PI / 2, 0, 0);
    }

    // 7C. Soft Feathered Recessed Circular Pot-Light Downlights + Linear AC Slot Diffusers + Subtle Silver Escutcheons
    const potHaloGeo = new THREE.PlaneGeometry(0.56, 0.56);
    const potLensGeo = new THREE.CircleGeometry(0.088, 12);
    const microSprGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.008, 6);

    const potRowsX = [-41.2, -43.0, -46.0, -49.4, -52.7];
    const potColsZ = [-19.20, -16.40, -13.60];
    for (const px of potRowsX) {
      for (const pz of potColsZ) {
        addMesh(potHaloGeo, M.potHaloMat, px, ceilY - 0.005, pz, Math.PI / 2, 0, 0);
        addMesh(potLensGeo, M.potLightGlow, px, ceilY - 0.009, pz, Math.PI / 2, 0, 0);
      }
      addMesh(microSprGeo, M.brushedSilver, px + 0.65, ceilY - 0.004, -17.80);
    }

    // Flush linear brushed-silver & dark-slot AC ceiling diffusers running parallel to corridor (strictly at ceilY - 0.004!)
    const acTrimGeo = new THREE.BoxGeometry(16.8, 0.008, 0.09);
    const acSlotGeo = new THREE.BoxGeometry(16.6, 0.010, 0.036);
    for (const acZ of [-19.85, -11.95]) {
      addMesh(acTrimGeo, M.brushedSilver, bayCx, ceilY - 0.004, acZ);
      addMesh(acSlotGeo, M.matteBlack, bayCx, ceilY - 0.005, acZ);
    }
  }

  // Intern all remaining materials on heroGroup
  heroGroup.traverse((obj) => {
    if (!obj.isMesh) return;
    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(internMaterial);
    } else if (obj.material) {
      obj.material = internMaterial(obj.material);
    }
  });

  return { group };
}
