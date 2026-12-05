// ============================================================================
// POV-16 HERO MODULE — 1F Old Wing Boost Juice Bars & Luxury Fragrance Island
// Round-32 360° Cohesion & Zero-Straddle Repair:
//  - Locked Cam: floor 2 (1F, y=12.0), (-38.5, 13.68, -16.2), yaw=1.5, pitch=0.01
//  - REMOVED straddling fake North AEON overlay pasted over F120 VINCCI &
//    F121 CHRISTY NG AND removed fake VINCCI overlay over F118 BRANDS OUTLET
//    so every real perimeter lot (F118, F120, F121, F125 AEON) renders cleanly
//    1:1 from mallLayout.js + mallArchitecture.js!
//  - ISLANDS (100% 360°-finished, strictly North of z = -10.55 under solid 2F slab):
//    * Near-left luxury fragrance showcase kiosk (-41.60, -12.44) w/ 4-sided editorial
//      lightboxes, crystal perfume flacons & 4-sided cantilevered track-light gantry.
//    * Vibrant lime-green BOOST JUICE BARS island kiosk (-48.15, -11.98) wrapping real
//      col (-49.0, -11.3) w/ 4-sided fascias & counters, tropical fruit pillar, 4 vivid
//      menu TVs, glass sneeze guards & blenders (7.8m N, 3.75m E, 100% open W & S!).
//  - CEILING: Mounted flush on real 17.395m mallArchitecture.js structural slab
//    (y >= 17.32m >= floorY + 5.28m, ZERO dropped plaster bay or duplicate egg-crate
//    overlap w/ zone-oldwing-1f-3f.js!): 4 beveled transverse recessed fluorescent
//    troughs & 15 feathered recessed pot downlights.
//  - SIGNAGE: 100% fitFillText (maxW <= 0.84*w) + isSignage anisotropy=8 contract.
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false, isSignage = false } = {}) {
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
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (alpha) g.clearRect(0, 0, w, h);
  drawFn(g, w, h);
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
  const ceilY = fy + 5.39; // Flush to real 17.395m structural slab (>= floorY + 5.28m, 0 clipped signs!)

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV16_AEON_BoostJuice_Hero';
  group.add(heroGroup);

  // Separate non-merged group strictly for floor contact shadows (renderOrder=4 above Reflector=2)
  const aoShadowGroup = new THREE.Group();
  aoShadowGroup.name = 'POV16_ContactShadows';
  aoShadowGroup.userData.noMerge = true;
  heroGroup.add(aoShadowGroup);

  const defaultParent = heroGroup;

  // Safe mesh helper (NEVER Object.assign on Three.js position/rotation!)
  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = defaultParent) => {
    const m = new THREE.Mesh(geo, mat);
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

  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const aoPlaneGeo = new THREE.PlaneGeometry(1, 1);

  const addContactShadow = (x, z, sx, sz) => {
    const m = new THREE.Mesh(aoPlaneGeo, aoMat);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.position.set(x, fy + 0.027, z);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    m.userData.noMerge = true;
    aoShadowGroup.add(m);
    return m;
  };

  // 1B. Boost Juice Canopy Fascia Texture (1024x160 — rich deep-to-bright lime w/ fitFillText)
  const boostFasciaTex = makeCanvasTex(THREE, 1024, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#72b800');
    gr.addColorStop(0.55, '#5fa100');
    gr.addColorStop(1, '#487f00');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Soft sunny specular rim along top & crisp yellow-lime trim at bottom
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.fillRect(0, 0, w, 8);
    g.fillStyle = '#bef264';
    g.fillRect(0, h - 8, w, 8);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = 'rgba(20, 48, 0, 0.45)';
    g.shadowBlur = 6;
    g.shadowOffsetY = 3;
    g.fillStyle = '#ffffff';
    g.font = 'italic 900 58px "Inter", Arial, sans-serif';
    fitFillText(g, 'BOOST JUICE BARS', w * 0.5, 64, Math.floor(w * 0.82));
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.fillStyle = '#fef9c3';
    g.font = 'italic 700 25px Georgia, serif';
    fitFillText(g, 'the way you feel   •   fresh smoothies & juices', w * 0.5, 118, Math.floor(w * 0.82));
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

    // Authentic chunky orange-with-deep-green-and-gold-outline BOOST logo
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 900 96px "Inter", Arial, sans-serif';
    g.lineJoin = 'round';
    g.strokeStyle = '#1f4200';
    g.lineWidth = 18;
    g.strokeText('BOOST', w * 0.34, 134, 400);
    g.strokeStyle = '#facc15';
    g.lineWidth = 7;
    g.strokeText('BOOST', w * 0.34, 134, 400);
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

  // 1E. Vivid Color-Blocked Boost Juice Digital Menu TV Texture (512x384 — rich photographic contrast, fitFillText!)
  const makeBoostMenuTex = (variant = 0) => makeCanvasTex(THREE, 512, 384, (g, w, h) => {
    // Soft muted sage-cream LCD base (prevents bloom washout while making vivid color blocks pop!)
    g.fillStyle = '#dde6d2';
    g.fillRect(0, 0, w, h);

    // Rich top Boost brand banner
    g.fillStyle = '#3f7300';
    g.fillRect(0, 0, w, 40);
    g.fillStyle = '#bef264';
    g.fillRect(0, 36, w, 4);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = 'italic 900 20px "Inter", Arial, sans-serif';
    fitFillText(g, 'BOOST JUICE', 20, 19, 190);
    g.textAlign = 'right';
    g.fillStyle = '#fef08a';
    g.font = '800 13px "Inter", Arial, sans-serif';
    fitFillText(g, variant === 0 ? 'SMOOTHIES • SUPERFOODS' : 'FRESH JUICES • CRUSHES', w - 20, 19, 240);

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
      // Lime straw
      g.strokeStyle = '#bef264';
      g.lineWidth = 6;
      g.beginPath(); g.moveTo(cx + 4, ty + 14); g.lineTo(cx - 2, ty + 48); g.stroke();
      // Translucent dome lid
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath(); g.arc(cx, ty + 48, 28, Math.PI, 0); g.fill();
      // Tapered smoothie cup filled w/ rich fruit gradient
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
      // Glossy cup highlight & white Boost band
      g.fillStyle = 'rgba(255,255,255,0.34)';
      g.fillRect(cx - 18, ty + 54, 7, 50);
      g.fillStyle = '#ffffff';
      g.fillRect(cx - 22, ty + 74, 44, 14);
      g.fillStyle = '#4d7c0f';
      g.textAlign = 'center';
      g.font = 'italic 900 10px "Inter", Arial, sans-serif';
      fitFillText(g, 'BOOST', cx, ty + 81, 38);

      // Bold white title & sunny yellow price badge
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
    g.fillRect(0, h - 24, w, 24);
    g.fillStyle = '#d9f99d';
    g.textAlign = 'center';
    g.font = '700 12px "Inter", Arial, sans-serif';
    fitFillText(g, 'ORIGINAL • MEDIUM • KIDS   |   98% FAT FREE • REAL FRUIT', w * 0.5, h - 12, Math.floor(w * 0.84));
  }, { isSignage: true });

  // 1J. Sophisticated Luxury Fragrance Editorial Campaign Lightbox (512x256 — ZERO clip-art daisies!)
  const floralLightboxTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    // Moody luxury velvet studio backdrop (deep obsidian-plum -> warm rose-violet -> champagne glow!)
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1a0e24');
    bg.addColorStop(0.42, '#3b1848');
    bg.addColorStop(0.78, '#6b2768');
    bg.addColorStop(1.0, '#2a1230');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Warm golden-rose studio spotlight aura behind editorial perfume hero
    const aura = g.createRadialGradient(365, 132, 16, 365, 132, 185);
    aura.addColorStop(0.0, 'rgba(253, 224, 178, 0.72)');
    aura.addColorStop(0.38, 'rgba(232, 140, 200, 0.34)');
    aura.addColorStop(0.75, 'rgba(139, 52, 148, 0.12)');
    aura.addColorStop(1.0, 'rgba(26, 14, 36, 0)');
    g.fillStyle = aura;
    g.fillRect(0, 0, w, h);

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

    // Delicate organic sweeping silk-petal botanical shadow ribbons (painterly luxury, ZERO daisies!)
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
    const surf = g.createLinearGradient(0, 194, 0, h);
    surf.addColorStop(0, 'rgba(18, 10, 24, 0.78)');
    surf.addColorStop(1, 'rgba(10, 6, 14, 0.96)');
    g.fillStyle = surf;
    g.fillRect(0, 194, w, h - 194);
    g.fillStyle = 'rgba(253, 224, 178, 0.26)';
    g.fillRect(0, 194, w, 2);

    // Photorealistic sculpted faceted crystal luxury perfume flacon (right hero subject)
    const fx = 342, fy0 = 66, fw = 76, fh = 128;
    // Mirrored reflection on glossy dark surface below bottle
    const refG = g.createLinearGradient(fx, 196, fx, 248);
    refG.addColorStop(0, 'rgba(243, 198, 128, 0.36)');
    refG.addColorStop(1, 'rgba(243, 198, 128, 0)');
    g.fillStyle = refG;
    g.fillRect(fx + 6, 196, fw - 12, 46);

    // Outer bevelled crystal glass walls
    const glG = g.createLinearGradient(fx, fy0, fx + fw, fy0 + fh);
    glG.addColorStop(0.0, '#fff7ed');
    glG.addColorStop(0.18, '#f3d2a2');
    glG.addColorStop(0.55, '#c98842');
    glG.addColorStop(0.85, '#7c3c22');
    glG.addColorStop(1.0, '#3a1a12');
    g.fillStyle = glG;
    g.fillRect(fx, fy0, fw, fh);

    // Inner glowing golden-amber Eau de Parfum liquid core w/ sharp crystal facet highlights
    const liqG = g.createLinearGradient(fx + 8, fy0 + 18, fx + fw - 8, fy0 + fh - 10);
    liqG.addColorStop(0.0, '#fde68a');
    liqG.addColorStop(0.45, '#d97706');
    liqG.addColorStop(1.0, '#78350f');
    g.fillStyle = liqG;
    g.fillRect(fx + 9, fy0 + 18, fw - 18, fh - 28);
    // Razor-sharp glass specular vertical facet catches
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.fillRect(fx + 5, fy0 + 6, 6, fh - 12);
    g.fillStyle = 'rgba(255, 255, 255, 0.28)';
    g.fillRect(fx + fw - 12, fy0 + 8, 4, fh - 16);

    // Couture matte-ivory & gold embossed perfume label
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

    // Brushed gold collar + sculpted black obsidian faceted cap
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

    // Refined editorial gold & ivory campaign typography on left (strict 8%+ margin)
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

    // Sleek fine gold editorial inner border frame
    g.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    g.lineWidth = 2;
    g.strokeRect(10, 10, w - 20, h - 20);
  }, { isSignage: true });

  // 1G. Sleek Old Wing Maroon Hanging Directional Wayfinding Sign (512x128 — fitFillText >= 8% margin!)
  const maroonSignTex = makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#881b24');
    gr.addColorStop(1, '#631018');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.24)';
    g.lineWidth = 3;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '800 30px "Inter", Arial, sans-serif';
    fitFillText(g, 'Level 1', 40, h * 0.5, 104);
    g.fillStyle = 'rgba(255,255,255,0.42)';
    g.fillRect(158, 26, 2, h - 52);
    g.fillStyle = '#fef2f2';
    g.font = '700 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'AEON  •  Old Wing', 176, h * 0.39, 294);
    g.fillStyle = '#fde68a';
    g.font = '600 17px "Inter", Arial, sans-serif';
    fitFillText(g, 'Centre Court  •  Escalator  •  Lift', 176, h * 0.72, 294);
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

  // ==========================================================================
  // 2. CALIBRATED PBR MATERIALS (ZERO transmissive/high-cost glass shaders!)
  // ==========================================================================
  const M = {
    darkPlinth: new THREE.MeshStandardMaterial({ color: '#272422', roughness: 0.36, metalness: 0.28 }),
    bronzeTrim: new THREE.MeshStandardMaterial({ color: '#221e1c', roughness: 0.32, metalness: 0.56 }),
    satinWhite: new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.36, metalness: 0.06 }),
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
    easClearAcrylic: new THREE.MeshStandardMaterial({
      color: '#e0f2fa',
      roughness: 0.06,
      metalness: 0.16,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    }),
    matteBlack: new THREE.MeshStandardMaterial({ color: '#15171b', roughness: 0.36, metalness: 0.38 }),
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
    smoothieGreen: new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.32 })
  };

  // ==========================================================================
  // 3. NEAR-LEFT 360°-FINISHED LUXURY FRAGRANCE & ACCESSORY KIOSK
  //    x = -42.55..-40.65, z = -13.48..-11.40 (strictly under solid 2F slab!)
  //    (Round-32: deleted straddling North AEON over F120/F121 & VINCCI over F118
  //     so real F118 BRANDS OUTLET, F120 VINCCI & F121 CHRISTY NG render cleanly!)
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
    const spotGeo = new THREE.CylinderGeometry(0.044, 0.050, 0.15, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.044, 8);
    for (let sp = 0; sp < 5; sp++) {
      const sx = kx - 0.68 + sp * 0.34;
      addMesh(spotGeo, M.matteBlack, sx, gy - 0.14, kz - kd * 0.5 + 0.06, 0.36, 0, 0);
      addMesh(spotLensGeo, M.potLightGlow, sx, gy - 0.21, kz - kd * 0.5 + 0.09, Math.PI * 0.5 + 0.36, 0, 0);
    }
  }

  // ==========================================================================
  // 5. ZONE 3: 360°-FINISHED OPEN "BOOST JUICE BARS" ISLAND KIOSK
  //    x = -50.00..-46.30, z = -13.40..-10.55 (wraps real column -49.0/-11.3 cleanly!)
  //    100% UNDER SOLID 2F FLOOR SLAB (North of z=-10.5 & East of x=-50.0) ->
  //    ZERO poke into 2F Centre Court void, ZERO onFloorChange pop-in, 360° walkable!
  // ==========================================================================
  {
    const canY = fy + 3.16;
    const canH = 0.44;
    const canR = 0.30;
    const cxMin = -50.00, cxMax = -46.30;
    const czMin = -13.40, czMax = -10.55;
    const canW = cxMax - cxMin; // 3.70m
    const canD = czMax - czMin; // 2.85m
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
    const canSpotGeo = new THREE.CircleGeometry(0.072, 10);
    for (const dx of [-49.3, -48.1, -46.9]) {
      for (const dz of [-12.75, -11.35]) {
        addMesh(canSpotGeo, M.potLightGlow, dx, fy + 2.92, dz, Math.PI / 2, 0, 0);
      }
    }

    // 360° Unclipped BOOST JUICE BARS Fascia Graphics on ALL 4 canopy faces (+X, -X, -Z, +Z)!
    addMesh(new THREE.PlaneGeometry(canD - 0.64, canH - 0.06), M.boostFascia, cxMax + 0.012, canY, canCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canD - 0.64, canH - 0.06), M.boostFascia, cxMin - 0.012, canY, canCz, 0, -Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.64, canH - 0.06), M.boostFascia, canCx, canY, czMin - 0.012, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.64, canH - 0.06), M.boostFascia, canCx, canY, czMax + 0.012);

    // 5B. Painterly Shaded Fruit-Graphic Wrapped Structural Column + Sleek Brushed-Chrome Cylindrical Column Above Roof!
    //     Replaces giant plain white cube monolith w/ authentic Old Wing cylindrical brushed-chrome column & ceiling bezel!
    const pilX = -49.00, pilZ = -11.30;
    addMesh(new THREE.BoxGeometry(1.38, 1.94, 1.40), M.boostPillar, pilX, fy + 2.00, pilZ);
    const upperColH = ceilY - (fy + 3.38) + 0.02;
    addMesh(new THREE.CylinderGeometry(0.56, 0.56, upperColH, 24), M.warmChromeCol, pilX, fy + 3.38 + upperColH * 0.5, pilZ);
    addMesh(new THREE.CylinderGeometry(0.64, 0.68, 0.08, 24), M.bronzeTrim, pilX, fy + 3.41, pilZ);
    addMesh(new THREE.TorusGeometry(0.60, 0.036, 8, 24), M.brushedSilver, pilX, ceilY - 0.015, pilZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.BoxGeometry(0.28, 1.92, 0.28), M.boostLimeDeep, -49.68, fy + 2.00, -12.95);
    addMesh(new THREE.BoxGeometry(0.24, 1.92, 0.24), M.boostLimeDeep, -46.62, fy + 2.00, -10.90);

    // 5C. 4 TILTED CRISP COLORFUL BACKLIT DIGITAL MENU TVs
    {
      const tvFrameGeo = new THREE.BoxGeometry(0.68, 0.52, 0.042);
      const tvScrGeo = new THREE.PlaneGeometry(0.62, 0.46);
      const tvPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6);

      const tvSpecs = [
        { x: -46.46, y: fy + 2.58, z: -12.88, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuA },
        { x: -46.50, y: fy + 2.58, z: -12.14, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuB },
        { x: -47.14, y: fy + 2.58, z: -13.26, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuB },
        { x: -47.88, y: fy + 2.58, z: -13.26, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuA }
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
    }

    // 5D. 360°-Finished Curved-Corner Vibrant Lime-Green Counter (x = -49.85..-46.48, z = -13.28..-10.65)
    const cntXMin = -49.85, cntXMax = -46.48;
    const cntZMin = -13.28, cntZMax = -10.65;
    const cntW = cntXMax - cntXMin;
    const cntD = cntZMax - cntZMin;
    const cntCx = (cntXMin + cntXMax) * 0.5;
    const cntCz = (cntZMin + cntZMax) * 0.5;
    const cntR = 0.24;

    addContactShadow(cntCx, -12.02, cntW + 0.44, cntD + 0.18);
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
      const bx = -47.18;
      addMesh(blendBaseGeo, M.matteBlack, bx, fy + 1.16, bz);
      addMesh(blendPitchGeo, smoothieMats[bi], bx, fy + 1.31, bz);
      addMesh(blendHoodGeo, M.easClearAcrylic, bx, fy + 1.28, bz);
    }
    addMesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), M.matteBlack, -46.72, fy + 1.17, -12.95);
    addMesh(new THREE.BoxGeometry(0.28, 0.24, 0.04), M.matteBlack, -46.72, fy + 1.32, -12.95, -0.25, 0.6, 0);
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.62), M.easClearAcrylic, -46.72, fy + 1.15, -12.02);
    const fruitGeo = new THREE.SphereGeometry(0.054, 7, 5);
    for (let fi = 0; fi < 6; fi++) {
      addMesh(fruitGeo, smoothieMats[fi % 3], -46.76 + (fi % 2) * 0.10, fy + 1.17, -12.24 + Math.floor(fi / 2) * 0.18);
    }
    const cupStackGeo = new THREE.CylinderGeometry(0.046, 0.035, 0.34, 8);
    addMesh(cupStackGeo, M.boostLime, -47.78, fy + 1.25, -13.05);
    addMesh(cupStackGeo, M.satinWhite, -47.95, fy + 1.25, -13.05);
  }

  // ==========================================================================
  // 6. OVERHEAD HANGING WAYFINDING SIGNS ONLY (ZERO CORRIDOR-BLOCKING WALLS!)
  //    Suspended cleanly above y = fy + 3.65m -> 100% unobstructed 360° Old Wing flow!
  // ==========================================================================
  {
    const msX = -52.80, msZ = -15.10, msY = fy + 3.84;
    addMesh(new THREE.BoxGeometry(0.09, 0.38, 2.28), [
      M.maroonSign, M.maroonSign, M.brushedSilver, M.brushedSilver, M.brushedSilver, M.brushedSilver
    ], msX, msY, msZ);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.19, 6), M.brushedSilver, msX, (msY + 0.19 + ceilY) * 0.5, msZ - 0.84);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.19, 6), M.brushedSilver, msX, (msY + 0.19 + ceilY) * 0.5, msZ + 0.84);

    const cbX = -52.20, cbZ = -19.40, cbY = fy + 3.96;
    addMesh(new THREE.BoxGeometry(0.08, 0.34, 0.94), [
      M.compactBlade, M.compactBlade, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack
    ], cbX, cbY, cbZ);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ - 0.32);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ + 0.32);

    // Subtle warm honey-cream satin marble floor wash strictly BELOW planar Reflector (y = fy + 0.014 < 0.022)
    // Warms pale sterile corridor tile toward honey-cream marble while preserving crisp live planar reflections!
    addMesh(new THREE.PlaneGeometry(30.0, 10.82), M.honeyFloorSheen, -51.50, fy + 0.014, -16.00, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 7. FLUSH TRANSVERSE RECESSED FLUORESCENT TROUGHS & FEATHERED POT LIGHTS
  //    Mounted cleanly on real 17.395m mallArchitecture.js ceiling slab (y >= 17.32m
  //    >= floorY + 5.28m; removed redundant 20m plaster slab & egg-crate duplicate!)
  // ==========================================================================
  {
    // 7A. 4 Iconic ELONGATED TRANSVERSE RECESSED LINEAR FLUORESCENT LIGHT TROUGHS (along Z!)
    const troughXs = [-44.35, -47.75, -51.15, -54.15];
    const trZ = -15.40;
    const trLen = 7.40;
    const trW = 0.62;
    const trFrameEdgeGeo = new THREE.BoxGeometry(0.055, 0.068, trLen + 0.11);
    const trEndCapGeo = new THREE.BoxGeometry(trW + 0.11, 0.068, 0.055);
    const trLensGeo = new THREE.PlaneGeometry(trW, trLen);

    for (const tx of troughXs) {
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx - trW * 0.5 - 0.028, ceilY - 0.034, trZ); // 17.322..17.390m!
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx + trW * 0.5 + 0.028, ceilY - 0.034, trZ);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.034, trZ - trLen * 0.5 - 0.028);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.034, trZ + trLen * 0.5 + 0.028);
      addMesh(trLensGeo, M.troughLedGlow, tx, ceilY - 0.014, trZ, Math.PI / 2, 0, 0);
    }

    // 7B. Soft Feathered Recessed Circular Pot-Light Downlights + Subtle Silver Escutcheons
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
  }

  return { group };
}
