// ============================================================================
// POV-16 HERO MODULE — 1F Old Wing AEON Department Store & Boost Juice Bars
// Phase 4 AAA Polish — Locked Cam: floor 2 (1F, y=12.0), (-38.5, 13.68, -16.2),
// yaw=1.5, pitch=0.01 | Photo-matched to turn_248_03443s.jpg:
//  - RIGHT: Wide-open 1F AEON portal (fBm veined Carrara marble piers w/ dark
//    plinth & brushed-bronze BUSINESS HOURS plaque, honey-oak crown, blush-cream
//    inner jamb, bold 3D glowing magenta-pink AEON channel letters, 4 ultra-sleek
//    clear acrylic chrome-framed EAS gates, sunlit 3D sales floor w/ detailed
//    ridged hard-shell rolling suitcases, dark-oak travel gondola & apparel racks)
//  - LEFT: Near-left dark-framed luxury fragrance showcase kiosk (lush backlit
//    botanical beauty campaign, faceted crystal perfume flacons, capped matte-
//    black cantilevered track-light gantry) + hero lime-green BOOST JUICE BARS
//    island kiosk (rounded bullnose canopy, painterly shaded pineapple/berry fruit
//    pillar wrapping col -49/-11.3, 4 crisp colorful backlit digital menu TVs,
//    glass sneeze guard, blenders, orange-green BOOST / the way you feel counter,
//    warm BRANDS OUTLET background storefront sealing far-left cleanly)
//  - CENTER TERMINUS: Unobstructed sunlit ivory VINCCI boutique archway + deep
//    3.4m perspective-receding 3D diagonal Old Wing dark escalator bank w/ yellow
//    safety comb trims & diagonal LED skirt glow + maroon Level 1 hanging sign +
//    relocated compact right-edge blade sign (zero overlap w/ VINCCI!)
//  - CEILING: Smooth warm-white plaster w/ 4 soft beveled transverse recessed
//    fluorescent light troughs, feathered glowing recessed pot lights & fine
//    continuous white aluminum egg-crate grille along AEON soffit
//  - ZERO primitive stick-figure/peg placeholder NPCs!
// ============================================================================

export const externalShowcaseLots = ['F120', 'F121'];

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, alpha = false } = {}) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array(16).fill(255);
    const dt = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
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
  tex.anisotropy = 2;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// Fast deterministic value noise + fBm turbulence for photorealistic Carrara marble veining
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

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const ceilY = fy + 4.22; // True 1 Utama 1F Old Wing plaster ceiling height

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV16_AEON_BoostJuice_Hero';
  group.add(heroGroup);

  // Separate non-merged group strictly for floor contact shadows (renderOrder=4 above Reflector=2)
  const aoShadowGroup = new THREE.Group();
  aoShadowGroup.name = 'POV16_ContactShadows';
  aoShadowGroup.userData.noMerge = true;
  heroGroup.add(aoShadowGroup);

  // Safe mesh helper (NEVER Object.assign on Three.js position/rotation!)
  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = heroGroup) => {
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

  // 1B. TRUE Photorealistic Fine-Grain Veined Carrara Marble Texture (256x256 fast fBm pixel synthesis!)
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

          const baseR = 237 - darkAmt * 98 + grain;
          const baseG = 235 - darkAmt * 94 + grain;
          const baseB = 231 - darkAmt * 86 + grain;

          const idx = (py * w + px) * 4;
          data[idx] = Math.max(0, Math.min(255, baseR));
          data[idx + 1] = Math.max(0, Math.min(255, baseG));
          data[idx + 2] = Math.max(0, Math.min(255, baseB));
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

  // 1C. AEON BUSINESS HOURS Brushed-Bronze Plaque Texture (512x512)
  const bizHoursTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#e2e0dc';
    g.fillRect(0, 0, w, h);

    // Subtle stone texture continuity
    g.fillStyle = 'rgba(130, 134, 140, 0.08)';
    g.fillRect(0, 0, w, h);

    g.fillStyle = '#262320';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 36px "Inter", Arial, sans-serif';
    g.fillText('BUSINESS HOURS', w * 0.5, 64);

    // Recessed brushed-bronze charcoal plaque w/ beveled gold-silver border
    const pGrad = g.createLinearGradient(36, 102, w - 36, 350);
    pGrad.addColorStop(0, '#272422');
    pGrad.addColorStop(0.5, '#1c1917');
    pGrad.addColorStop(1, '#141210');
    g.fillStyle = pGrad;
    g.fillRect(36, 102, w - 72, 248);
    g.strokeStyle = '#c8bca6';
    g.lineWidth = 4;
    g.strokeRect(46, 112, w - 92, 228);

    g.fillStyle = '#f5f2eb';
    g.font = '700 22px "Inter", Arial, sans-serif';
    g.fillText('SUNDAY – THURSDAY', w * 0.5, 158);
    g.fillStyle = '#fde68a';
    g.font = '800 31px "Inter", Arial, sans-serif';
    g.fillText('10:00 AM – 10:00 PM', w * 0.5, 198);

    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(96, 228, w - 192, 2);

    g.fillStyle = '#f5f2eb';
    g.font = '700 22px "Inter", Arial, sans-serif';
    g.fillText('FRIDAY, SATURDAY & EVE OF P.H.', w * 0.5, 266);
    g.fillStyle = '#fde68a';
    g.font = '800 31px "Inter", Arial, sans-serif';
    g.fillText('10:00 AM – 10:30 PM', w * 0.5, 306);

    // Subtle etched AEON emblem below plaque
    g.fillStyle = '#57534e';
    g.font = '900 42px "Inter", Arial, sans-serif';
    g.fillText('ÆON', w * 0.5, 420);
    g.font = '600 17px "Inter", Arial, sans-serif';
    g.fillStyle = '#78716c';
    g.fillText('1 UTAMA SHOPPING CENTRE • LEVEL 1', w * 0.5, 462);
  });

  // 1D. Detailed Vertically Ribbed Hard-Shell Polycarbonate Suitcase Texture (256x256)
  const makeSuitcaseTex = (baseHex, hiHex, darkHex) => makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0.0, hiHex);
    gr.addColorStop(0.45, baseHex);
    gr.addColorStop(1.0, darkHex);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Precision vertical molded polycarbonate ribs w/ specular catchlights
    for (let x = 22; x < w - 18; x += 24) {
      g.fillStyle = 'rgba(255,255,255,0.16)';
      g.fillRect(x, 18, 5, h - 36);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(x + 6, 18, 4, h - 36);
    }
    // Molded perimeter bumper frame & metallic brand emblem plate
    g.strokeStyle = 'rgba(0,0,0,0.34)';
    g.lineWidth = 8;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#d4d8de';
    g.fillRect(w * 0.36, 44, w * 0.28, 16);
    g.fillStyle = '#1e293b';
    g.fillRect(w * 0.40, 49, w * 0.20, 6);
  });

  // 1E. Warm Softly-Lit AEON Department Store Interior Depth Panorama (1024x512)
  const aeonInteriorTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Warm golden-ivory sunlit department store depth gradient (NOT stark flat white!)
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f4ecde');
    bg.addColorStop(0.20, '#efe5d4');
    bg.addColorStop(0.65, '#dfd3be');
    bg.addColorStop(1.0, '#c9baa2');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Soft warm recessed ceiling light halos receding deep into store
    for (let lx = 84; lx < w; lx += 168) {
      const lg = g.createRadialGradient(lx, 36, 4, lx, 36, 62);
      lg.addColorStop(0, 'rgba(255, 252, 238, 0.95)');
      lg.addColorStop(0.45, 'rgba(255, 244, 214, 0.40)');
      lg.addColorStop(1, 'rgba(255, 240, 200, 0)');
      g.fillStyle = lg;
      g.fillRect(lx - 62, 0, 124, 96);
    }

    // Warm wood-trimmed department store wall bays w/ soft gallery lighting & refined merchandise silhouettes
    const bayLabels = ['LUGGAGE', 'TRAVEL GEAR', 'SAMSONITE', 'MENSWEAR', 'LEATHER', 'CASUAL'];
    const caseCols = ['#1e2530', '#2b3445', '#5a232e', '#6f7782', '#3c3631', '#1f2937'];
    for (let bay = 0; bay < 6; bay++) {
      const bx = 22 + bay * 166;
      const bw = 152;
      // Recessed softly lit niche w/ warm upper cove shadow
      const nGrad = g.createLinearGradient(bx, 76, bx, 428);
      nGrad.addColorStop(0, '#f9f3e8');
      nGrad.addColorStop(0.55, '#eee5d5');
      nGrad.addColorStop(1, '#d8ccba');
      g.fillStyle = nGrad;
      g.fillRect(bx, 76, bw, 352);

      // Slim dark-bronze vertical niche pilasters
      g.fillStyle = '#3d352e';
      g.fillRect(bx, 76, 5, 352);
      g.fillRect(bx + bw - 5, 76, 5, 352);

      // Refined brushed-charcoal department header
      g.fillStyle = bay % 2 === 0 ? '#272320' : '#4a2538';
      g.fillRect(bx + 6, 82, bw - 12, 26);
      g.fillStyle = '#f8f4ec';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 12px "Inter", Arial, sans-serif';
      g.fillText(bayLabels[bay], bx + bw * 0.5, 95);

      // 3 Refined wood-trimmed display shelves w/ softly shaded luggage & folded garments
      for (let row = 0; row < 3; row++) {
        const sy = 128 + row * 98;
        // Soft warm under-shelf light wash
        const wash = g.createLinearGradient(bx, sy, bx, sy + 28);
        wash.addColorStop(0, 'rgba(255, 246, 218, 0.72)');
        wash.addColorStop(1, 'rgba(255, 246, 218, 0)');
        g.fillStyle = wash;
        g.fillRect(bx + 6, sy, bw - 12, 28);

        // Warm oak shelf ledge + cast shadow below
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
          // Subtle suitcase rib highlights + handle
          g.fillStyle = 'rgba(255,255,255,0.16)';
          g.fillRect(sx + 5, cy + 5, 3, sh - 10);
          g.fillRect(sx + 15, cy + 5, 2, sh - 10);
          g.fillStyle = '#94a3b8';
          g.fillRect(sx + 9, cy - 5, 14, 5);
        }
      }
    }

    // Soft warm limestone aisle floor & subtle contact shadow base
    g.fillStyle = '#d6cab6';
    g.fillRect(0, 428, w, 84);
    const flAO = g.createLinearGradient(0, 428, 0, 456);
    flAO.addColorStop(0, 'rgba(28, 22, 18, 0.25)');
    flAO.addColorStop(1, 'rgba(28, 22, 18, 0)');
    g.fillStyle = flAO;
    g.fillRect(0, 428, w, 28);
  });

  // 1F. Boost Juice Canopy Fascia Texture (1024x160 — rich deep-to-bright lime w/ unclipped typography)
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
    g.fillText('BOOST JUICE BARS', w * 0.5, 64, w - 160);
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
    g.fillStyle = '#fef9c3';
    g.font = 'italic 700 25px Georgia, serif';
    g.fillText('the way you feel   •   fresh smoothies & juices', w * 0.5, 118, w - 180);
  });

  // 1G. Boost Juice Front Counter Graphic (1024x256 — AO shaded + chunky orange BOOST + "the way you feel")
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
    g.font = 'italic 900 106px "Inter", Arial, sans-serif';
    g.lineJoin = 'round';
    g.strokeStyle = '#1f4200';
    g.lineWidth = 18;
    g.strokeText('BOOST', w * 0.34, 134, 420);
    g.strokeStyle = '#facc15';
    g.lineWidth = 7;
    g.strokeText('BOOST', w * 0.34, 134, 420);
    const bGrad = g.createLinearGradient(0, 82, 0, 186);
    bGrad.addColorStop(0, '#fb923c');
    bGrad.addColorStop(0.55, '#f97316');
    bGrad.addColorStop(1, '#dc4c08');
    g.fillStyle = bGrad;
    g.fillText('BOOST', w * 0.34, 134, 420);

    // Crisp "the way you feel" tagline
    g.textAlign = 'left';
    g.fillStyle = '#e4f9b8';
    g.font = 'italic 700 39px Georgia, serif';
    g.fillText('the way', w * 0.59, 106, 340);
    g.fillStyle = '#ffffff';
    g.font = 'italic 800 43px Georgia, serif';
    g.fillText('you feel', w * 0.59, 156, 340);

    // Soft realistic countertop overhang shadow at top + kickplate AO at bottom
    const topSh = g.createLinearGradient(0, 0, 0, 28);
    topSh.addColorStop(0, 'rgba(15, 32, 0, 0.42)');
    topSh.addColorStop(1, 'rgba(15, 32, 0, 0)');
    g.fillStyle = topSh;
    g.fillRect(0, 0, w, 28);
  });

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
    g.fillText('tasty!', 366, 224);
    g.shadowBlur = 0;
    g.fillStyle = 'rgba(236, 252, 203, 0.90)';
    g.font = '700 18px "Inter", Arial, sans-serif';
    g.fillText('LOVE LIFE  •  FRESH FRUIT', 366, 272);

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
  });

  // 1I. Vibrant High-Contrast Boost Juice Digital Menu TV Texture (512x384 — ZERO whiteout clipping!)
  const makeBoostMenuTex = (variant = 0) => makeCanvasTex(THREE, 512, 384, (g, w, h) => {
    // Soft crisp light-cream LCD backdrop (reads vividly at calibrated emissiveIntensity=0.40!)
    g.fillStyle = '#f2f6ee';
    g.fillRect(0, 0, w, h);

    // Top Boost green brand header strip
    g.fillStyle = '#5ca100';
    g.fillRect(0, 0, w, 34);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = 'italic 900 18px "Inter", Arial, sans-serif';
    g.fillText('BOOST MENU', 16, 17);
    g.textAlign = 'right';
    g.fillStyle = '#fef08a';
    g.font = '700 13px "Inter", Arial, sans-serif';
    g.fillText(variant === 0 ? 'SMOOTHIES & SUPERFOODS' : 'FRESH JUICES & CRUSHES', w - 16, 17);

    const colConfigs = variant === 0
      ? [
          {
            title: 'MOST POPULAR', bg: '#ea580c', cupCol: '#fb923c',
            items: [['All Berry Bang', 'RM15.5'], ['Mango Magic', 'RM15.5'], ['Soraya’s Fav', 'RM15.9'], ['King William Choc', 'RM16.5'], ['Banana Buzz', 'RM14.9']]
          },
          {
            title: 'SUPER SMOOTHIES', bg: '#4d8b00', cupCol: '#84cc16',
            items: [['Green Tea Mango', 'RM16.5'], ['Gym Junkie', 'RM16.9'], ['Superfruit Energy', 'RM16.5'], ['Blueberry Blast', 'RM15.9'], ['Wonder Melon', 'RM14.9']]
          }
        ]
      : [
          {
            title: 'BERRY CRUSH', bg: '#db2777', cupCol: '#f43f5e',
            items: [['Berry Crush', 'RM14.5'], ['Strawberry Squeeze', 'RM14.9'], ['Wild Berry Juice', 'RM15.5'], ['Raspberry Ripple', 'RM15.9'], ['Lychee Berry', 'RM15.5']]
          },
          {
            title: 'FRESH JUICES', bg: '#0284c7', cupCol: '#38bdf8',
            items: [['5 A Day Juice', 'RM14.5'], ['Energiser Blend', 'RM14.9'], ['Immunity Juice', 'RM15.5'], ['Mango Lychee', 'RM15.5'], ['Tropical Crush', 'RM14.9']]
          }
        ];

    colConfigs.forEach((col, ci) => {
      const cx = 14 + ci * 246;
      const cw = 236;
      // Rich saturated category header banner
      g.fillStyle = col.bg;
      g.fillRect(cx, 44, cw, 38);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 18px "Inter", Arial, sans-serif';
      g.fillText(col.title, cx + cw * 0.5, 63);

      // Menu rows w/ illustrated mini smoothie cup + high-contrast text + bold price pill
      col.items.forEach(([name, price], ri) => {
        const ry = 92 + ri * 50;
        g.fillStyle = ri % 2 === 0 ? '#ffffff' : '#e4ecd8';
        g.fillRect(cx, ry, cw, 44);
        // Mini colorful shaded smoothie cup w/ dome lid & straw
        g.fillStyle = col.cupCol;
        g.beginPath();
        g.moveTo(cx + 12, ry + 14); g.lineTo(cx + 28, ry + 14);
        g.lineTo(cx + 25, ry + 36); g.lineTo(cx + 15, ry + 36);
        g.closePath();
        g.fill();
        g.fillStyle = '#334155';
        g.fillRect(cx + 19, ry + 5, 3, 10);
        // Item title
        g.fillStyle = '#0f172a';
        g.textAlign = 'left';
        g.font = '800 14px "Inter", Arial, sans-serif';
        g.fillText(name, cx + 36, ry + 22, 134);
        // Bold dark-green price
        g.fillStyle = '#365314';
        g.textAlign = 'right';
        g.font = '900 14px "Inter", Arial, sans-serif';
        g.fillText(price, cx + cw - 8, ry + 22);
      });
    });

    // Crisp bottom nutrition & sizes bar
    g.fillStyle = '#365314';
    g.fillRect(0, h - 30, w, 30);
    g.fillStyle = '#ecfccb';
    g.textAlign = 'center';
    g.font = '700 13px "Inter", Arial, sans-serif';
    g.fillText('ORIGINAL • MEDIUM • KIDS   |   98% FAT FREE • NO ARTIFICIAL COLOURS', w * 0.5, h - 15);
  });

  // 1J. Lush Dreamy Botanical-Luxury Cosmetics Campaign Lightbox (512x256 — ZERO clip-art!)
  const floralLightboxTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    // Soft luminous sunlit studio floral gradient (dusty lavender, blush rose & soft cream bokeh)
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#fdf2f8');
    bg.addColorStop(0.32, '#f3d5f7');
    bg.addColorStop(0.68, '#d8b4fe');
    bg.addColorStop(1.0, '#a78bfa');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Soft dreamlike out-of-focus sunlit bokeh circles
    const bokeh = [
      [74, 52, 62, 'rgba(255,255,255,0.45)'], [186, 44, 54, 'rgba(253,230,138,0.22)'],
      [310, 68, 66, 'rgba(255,255,255,0.36)'], [445, 58, 52, 'rgba(244,114,182,0.24)'],
      [255, 198, 74, 'rgba(255,255,255,0.28)'], [42, 185, 64, 'rgba(232,121,249,0.28)']
    ];
    for (const [bx, by, br, col] of bokeh) {
      const bG = g.createRadialGradient(bx, by, 4, bx, by, br);
      bG.addColorStop(0, col);
      bG.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = bG;
      g.beginPath(); g.arc(bx, by, br, 0, Math.PI * 2); g.fill();
    }

    // Lush layered multi-petal orchid / peony floral clusters across left & center
    const drawBloom = (cx, cy, r, innerCol, outerCol) => {
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2 + 0.25;
        const px = cx + Math.cos(a) * r * 0.54;
        const py = cy + Math.sin(a) * r * 0.48;
        const pG = g.createRadialGradient(px, py, 2, px, py, r * 0.62);
        pG.addColorStop(0, innerCol);
        pG.addColorStop(0.65, outerCol);
        pG.addColorStop(1, 'rgba(192, 132, 252, 0)');
        g.fillStyle = pG;
        g.beginPath(); g.ellipse(px, py, r * 0.62, r * 0.44, a, 0, Math.PI * 2); g.fill();
      }
      // Golden floral stamen heart
      const cG = g.createRadialGradient(cx, cy, 1, cx, cy, r * 0.22);
      cG.addColorStop(0, '#fef08a');
      cG.addColorStop(0.6, '#f472b6');
      cG.addColorStop(1, 'rgba(244,114,182,0)');
      g.fillStyle = cG;
      g.beginPath(); g.arc(cx, cy, r * 0.22, 0, Math.PI * 2); g.fill();
    };
    drawBloom(92, 152, 54, '#ffffff', 'rgba(244, 180, 238, 0.85)');
    drawBloom(174, 188, 48, '#fff1f2', 'rgba(232, 121, 249, 0.72)');
    drawBloom(146, 98, 42, '#ffffff', 'rgba(216, 180, 254, 0.78)');
    drawBloom(258, 136, 52, '#fdf4ff', 'rgba(240, 171, 252, 0.76)');
    drawBloom(334, 182, 46, '#ffffff', 'rgba(196, 181, 253, 0.78)');

    // Delicate botanical sage stems & leaves
    g.fillStyle = 'rgba(74, 132, 92, 0.28)';
    g.beginPath(); g.ellipse(62, 224, 62, 18, -0.32, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(294, 228, 66, 16, 0.24, 0, Math.PI * 2); g.fill();

    // Softly shaded luxury faceted glass perfume flacon (right side, photorealistic glass sheen!)
    const fx = 398, fy0 = 84, fw = 64, fh = 114;
    // Soft glass reflection underneath
    const fSh = g.createRadialGradient(fx + fw * 0.5, fy0 + fh + 6, 4, fx + fw * 0.5, fy0 + fh + 6, 48);
    fSh.addColorStop(0, 'rgba(68, 22, 96, 0.36)');
    fSh.addColorStop(1, 'rgba(68, 22, 96, 0)');
    g.fillStyle = fSh;
    g.fillRect(fx - 20, fy0 + fh - 6, fw + 40, 34);
    // Faceted crystal body w/ warm amber-rose perfume essence & diagonal highlight
    const flG = g.createLinearGradient(fx, fy0, fx + fw, fy0 + fh);
    flG.addColorStop(0.0, 'rgba(255, 255, 255, 0.92)');
    flG.addColorStop(0.28, 'rgba(245, 208, 254, 0.80)');
    flG.addColorStop(0.65, 'rgba(217, 158, 220, 0.78)');
    flG.addColorStop(1.0, 'rgba(147, 86, 172, 0.85)');
    g.fillStyle = flG;
    g.fillRect(fx, fy0, fw, fh);
    // Specular glass edge highlight & cream couture label
    g.fillStyle = 'rgba(255, 255, 255, 0.62)';
    g.fillRect(fx + 5, fy0 + 6, 9, fh - 12);
    g.fillStyle = '#faf7f2';
    g.fillRect(fx + 10, fy0 + 34, fw - 20, 46);
    g.strokeStyle = '#c8a456';
    g.lineWidth = 1.5;
    g.strokeRect(fx + 13, fy0 + 37, fw - 26, 40);
    // Gold brushed collar & sculpted obsidian cap
    const capG = g.createLinearGradient(fx + 16, fy0 - 30, fx + 48, fy0);
    capG.addColorStop(0, '#f3d98b');
    capG.addColorStop(0.5, '#c89e3c');
    capG.addColorStop(1, '#7c5d19');
    g.fillStyle = capG;
    g.fillRect(fx + 22, fy0 - 10, 20, 10);
    g.fillStyle = '#1e1b24';
    g.fillRect(fx + 16, fy0 - 34, 32, 24);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(fx + 19, fy0 - 32, 5, 20);

    // Subtle soft editorial dark-plum edge vignette
    const vig = g.createLinearGradient(0, 0, 0, h);
    vig.addColorStop(0, 'rgba(46, 16, 68, 0.14)');
    vig.addColorStop(0.5, 'rgba(46, 16, 68, 0)');
    vig.addColorStop(1, 'rgba(46, 16, 68, 0.24)');
    g.fillStyle = vig;
    g.fillRect(0, 0, w, h);
  });

  // 1K. Atmospheric Sunlit Ivory VINCCI Corridor Terminus Boutique Texture (1024x512 — ZERO flat grid!)
  const vincciPortalTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Warm sunlit champagne-ivory architectural stone surround
    g.fillStyle = '#f2ece1';
    g.fillRect(0, 0, w, h);

    // Upper luxury fascia bar w/ crisp refined VINCCI logotype centered cleanly (ZERO obstruction!)
    const fGrad = g.createLinearGradient(0, 0, 0, 120);
    fGrad.addColorStop(0, '#faf6ee');
    fGrad.addColorStop(1, '#ede5d7');
    g.fillStyle = fGrad;
    g.fillRect(0, 0, w, 118);
    g.fillStyle = '#c8b89e';
    g.fillRect(0, 116, w, 4);
    g.fillStyle = '#241e1a';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 66px Georgia, serif';
    g.fillText('V I N C C I', w * 0.5, 62);

    // Deep atmospheric recessed boutique interior (warm perspective vignette, NOT flat grid!)
    const intBg = g.createRadialGradient(w * 0.5, 260, 40, w * 0.5, 280, 440);
    intBg.addColorStop(0.0, '#fffaf0');
    intBg.addColorStop(0.55, '#e8dcc8');
    intBg.addColorStop(1.0, '#c6b49c');
    g.fillStyle = intBg;
    g.fillRect(82, 122, w - 164, h - 122);

    // Overhead warm recessed spotlight beams spilling down the boutique back wall
    for (const sx of [250, 420, 595, 765]) {
      const cone = g.createRadialGradient(sx, 140, 8, sx, 230, 140);
      cone.addColorStop(0, 'rgba(255, 248, 224, 0.85)');
      cone.addColorStop(1, 'rgba(255, 244, 210, 0)');
      g.fillStyle = cone;
      g.fillRect(sx - 130, 122, 260, 260);
    }

    // Perspective side boutique walls receding inward toward rear feature wall
    g.fillStyle = '#ddd0bc';
    g.beginPath(); g.moveTo(82, 122); g.lineTo(188, 165); g.lineTo(188, 418); g.lineTo(82, h); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(w - 82, 122); g.lineTo(w - 188, 165); g.lineTo(w - 188, 418); g.lineTo(w - 82, h); g.closePath(); g.fill();

    // Rear feature architectural wall w/ 3 tall arched luxury handbag display alcoves
    for (let a = 0; a < 3; a++) {
      const ax = 246 + a * 188;
      const aw = 148;
      const aG = g.createLinearGradient(ax, 174, ax, 402);
      aG.addColorStop(0, '#fffdf7');
      aG.addColorStop(1, '#e7dac6');
      g.fillStyle = aG;
      g.fillRect(ax, 186, aw, 212);
      g.beginPath(); g.arc(ax + aw * 0.5, 186, aw * 0.5, Math.PI, 0); g.fill();
      g.strokeStyle = '#c4a878';
      g.lineWidth = 3;
      g.strokeRect(ax + 2, 186, aw - 4, 212);
      // Warm shelves w/ refined handbag & heel silhouettes
      for (let sh = 0; sh < 3; sh++) {
        const sy = 236 + sh * 52;
        g.fillStyle = '#b99c72';
        g.fillRect(ax + 14, sy, aw - 28, 4);
        g.fillStyle = sh === 1 ? '#7c3f24' : '#2c2521';
        g.fillRect(ax + 26, sy - 22, 28, 21);
        g.fillStyle = '#d4b27c';
        g.fillRect(ax + 86, sy - 18, 30, 17);
      }
    }

    // Foreground polished warm limestone boutique floor w/ perspective reflection sheen
    const flG = g.createLinearGradient(0, 406, 0, h);
    flG.addColorStop(0, '#d8c9b2');
    flG.addColorStop(0.45, '#e8dcc9');
    flG.addColorStop(1, '#cfc0a9');
    g.fillStyle = flG;
    g.fillRect(82, 406, w - 164, h - 406);

    // Two sculpted ivory central display tables inside entrance
    for (const tx of [330, 620]) {
      g.fillStyle = 'rgba(40,30,20,0.22)';
      g.fillRect(tx - 6, 446, 98, 12);
      g.fillStyle = '#f5efe4';
      g.fillRect(tx, 392, 86, 56);
      g.fillStyle = '#c4a878';
      g.fillRect(tx - 2, 390, 90, 5);
    }

    // Flanking stone archway pilasters
    g.fillStyle = '#e6ddd0';
    g.fillRect(0, 120, 82, h - 120);
    g.fillRect(w - 82, 120, 82, h - 120);
  });

  // 1L. Sleek Old Wing Maroon Hanging Directional Wayfinding Sign (512x128)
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
    g.font = '800 32px "Inter", Arial, sans-serif';
    g.fillText('Level 1', 28, h * 0.5);
    g.fillStyle = 'rgba(255,255,255,0.42)';
    g.fillRect(156, 26, 2, h - 52);
    g.fillStyle = '#fef2f2';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('↑  Escalator  •  Old Wing', 176, h * 0.39);
    g.fillStyle = '#fde68a';
    g.font = '600 17px "Inter", Arial, sans-serif';
    g.fillText('Centre Court  •  Lift  •  Restroom', 176, h * 0.72);
  });

  // 1M. Compact Right-Edge Dark Hanging Directory Blade (256x96)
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
    g.fillText('↑  1F  Lift', w * 0.5, 34);
    g.fillStyle = '#93c5fd';
    g.font = '700 17px "Inter", Arial, sans-serif';
    g.fillText('Restroom • Surau', w * 0.5, 68);
  });

  // 1N. Fine Crisp Continuous White Aluminum Egg-Crate Ceiling Grille (512x512)
  const eggCrateTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#68645e';
    g.fillRect(0, 0, w, h);
    const step = 32;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const cg = g.createLinearGradient(x, y, x + step, y + step);
        cg.addColorStop(0, '#504c46');
        cg.addColorStop(1, '#928d84');
        g.fillStyle = cg;
        g.fillRect(x + 5, y + 5, step - 5, step - 5);
      }
    }
    g.fillStyle = '#f8f6f2';
    for (let k = 0; k < w; k += step) {
      g.fillRect(k, 0, 6, h);
      g.fillRect(0, k, w, 6);
    }
  }, { repeatX: 22, repeatY: 2 });

  // 1O. Soft Feathered Recessed Ceiling Downlight Halo Texture (128x128 — ZERO harsh black ring!)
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

  // 1P. Warm Bright BRANDS OUTLET Left-Background Storefront Texture (512x256)
  const brandsOutletTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    // Vibrant orange BRANDS OUTLET upper fascia
    const fG = g.createLinearGradient(0, 0, 0, 92);
    fG.addColorStop(0, '#f97316');
    fG.addColorStop(1, '#dd4d08');
    g.fillStyle = fG;
    g.fillRect(0, 0, w, 92);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 42px "Inter", Arial, sans-serif';
    g.fillText('BRANDS OUTLET', w * 0.5, 48, w - 48);

    // Warm sunlit retail apparel window interior below fascia
    const wG = g.createLinearGradient(0, 92, 0, h);
    wG.addColorStop(0, '#fffaf0');
    wG.addColorStop(0.65, '#ece2d2');
    wG.addColorStop(1, '#d2c5b2');
    g.fillStyle = wG;
    g.fillRect(0, 92, w, h - 92);
    // Warm folded apparel stacks & clothing racks inside window
    const stackCols = ['#1e3a8a', '#f8fafc', '#b91c1c', '#334155', '#d97706', '#e2e8f0'];
    for (let c = 0; c < 6; c++) {
      const sx = 28 + c * 78;
      g.fillStyle = '#d6c8b4';
      g.fillRect(sx, 118, 62, 118);
      for (let r = 0; r < 4; r++) {
        g.fillStyle = stackCols[(c + r) % stackCols.length];
        g.fillRect(sx + 6, 126 + r * 26, 50, 18);
      }
    }
  });

  // 1Q. Subtle AEON Interior Promo Stand Texture (256x512 — cleanly wraps legacy -43.2 post!)
  const aeonPromoTex = makeCanvasTex(THREE, 256, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#f9f5ee');
    gr.addColorStop(0.5, '#f2e8df');
    gr.addColorStop(1, '#e7d8cc');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#b41b72';
    g.fillRect(0, 0, w, 78);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 40px "Inter", Arial, sans-serif';
    g.fillText('ÆON', w * 0.5, 40);
    g.fillStyle = '#292524';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('TRAVEL &', w * 0.5, 148);
    g.fillText('LUGGAGE FAIR', w * 0.5, 180);
    g.fillStyle = '#b41b72';
    g.font = '800 32px "Inter", Arial, sans-serif';
    g.fillText('UP TO 30% OFF', w * 0.5, 248);
    g.fillStyle = '#57534e';
    g.font = '600 16px "Inter", Arial, sans-serif';
    g.fillText('LEVEL 1 • OLD WING', w * 0.5, 456);
  });

  // 1R. Escalator Step Tread Metallic Texture w/ Bright Yellow Side & Front Safety Borders (256x256)
  // On BoxGeometry(0.32, 0.06, 1.38), top +Y maps u->X (depth) and v->Z (width)!
  const escTreadTex = makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    g.fillStyle = '#363b44';
    g.fillRect(0, 0, w, h);
    // Fine metallic comb grooves running front-to-back along step depth (u/X)
    for (let y = 20; y < h - 20; y += 8) {
      g.fillStyle = '#606773';
      g.fillRect(0, y, w, 3);
      g.fillStyle = '#1b1f26';
      g.fillRect(0, y + 3, w, 2);
    }
    // Signature Malaysian mall bright safety-yellow LEFT & RIGHT side borders (v=0 & v=1 -> ±Z edges!)
    g.fillStyle = '#eab308';
    g.fillRect(0, 0, w, 18);
    g.fillRect(0, h - 18, w, 18);
    // Yellow front step nosing highlight (+X edge facing camera)
    g.fillStyle = '#facc15';
    g.fillRect(w - 16, 0, 16, h);
  });

  // ==========================================================================
  // 2. CALIBRATED PBR MATERIALS (ZERO MeshPhysicalMaterial w/ transmission!)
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
    eggCrate: new THREE.MeshStandardMaterial({
      map: eggCrateTex,
      color: '#f7f5f0',
      roughness: 0.44,
      metalness: 0.22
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
    warmEscLed: new THREE.MeshStandardMaterial({
      color: '#fef3c7',
      emissive: '#fde68a',
      emissiveIntensity: 1.15,
      roughness: 0.18
    }),
    floralLightbox: new THREE.MeshStandardMaterial({
      map: floralLightboxTex,
      emissive: '#f5d0fe',
      emissiveMap: floralLightboxTex,
      emissiveIntensity: 0.54,
      roughness: 0.24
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
      emissiveIntensity: 0.28,
      roughness: 0.26
    }),
    boostCounter: new THREE.MeshStandardMaterial({
      map: boostCounterTex,
      emissive: '#ffffff',
      emissiveMap: boostCounterTex,
      emissiveIntensity: 0.20,
      roughness: 0.28
    }),
    boostPillar: new THREE.MeshStandardMaterial({
      map: boostPillarTex,
      emissive: '#ffffff',
      emissiveMap: boostPillarTex,
      emissiveIntensity: 0.18,
      roughness: 0.32
    }),
    // Calibrated emissiveIntensity=0.40 -> crisp colorful menu columns, ZERO whiteout clipping!
    boostMenuA: (() => {
      const t = makeBoostMenuTex(0);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 0.40,
        roughness: 0.18
      });
    })(),
    boostMenuB: (() => {
      const t = makeBoostMenuTex(1);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 0.40,
        roughness: 0.18
      });
    })(),
    vincciPortal: new THREE.MeshStandardMaterial({
      map: vincciPortalTex,
      emissive: '#fff6e6',
      emissiveMap: vincciPortalTex,
      emissiveIntensity: 0.36,
      roughness: 0.38
    }),
    maroonSign: new THREE.MeshStandardMaterial({
      map: maroonSignTex,
      emissive: '#ff9696',
      emissiveMap: maroonSignTex,
      emissiveIntensity: 0.56,
      roughness: 0.26
    }),
    compactBlade: new THREE.MeshStandardMaterial({
      map: compactBladeTex,
      emissive: '#cbd5e1',
      emissiveMap: compactBladeTex,
      emissiveIntensity: 0.58,
      roughness: 0.24
    }),
    brandsOutlet: new THREE.MeshStandardMaterial({
      map: brandsOutletTex,
      emissive: '#fff0dd',
      emissiveMap: brandsOutletTex,
      emissiveIntensity: 0.34,
      roughness: 0.32
    }),
    escDarkGlass: new THREE.MeshStandardMaterial({
      color: '#171c24',
      roughness: 0.12,
      metalness: 0.38,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    }),
    escTreadMat: new THREE.MeshStandardMaterial({
      map: escTreadTex,
      roughness: 0.34,
      metalness: 0.68
    }),
    goldAccent: new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.22, metalness: 0.86 }),
    flaconAmber: new THREE.MeshStandardMaterial({ color: '#d99b52', roughness: 0.14, metalness: 0.24 }),
    flaconRose: new THREE.MeshStandardMaterial({ color: '#e5a3b8', roughness: 0.14, metalness: 0.22 }),
    flaconCrystal: new THREE.MeshStandardMaterial({ color: '#dcecf6', roughness: 0.10, metalness: 0.28 }),
    smoothieOrange: new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.32 }),
    smoothiePink: new THREE.MeshStandardMaterial({ color: '#ec4899', roughness: 0.32 }),
    smoothieGreen: new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.32 }),
    // Sculpted vertically-ribbed polycarbonate luggage materials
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
  // 3. ZONE 1: RIGHT — GRAND 1F AEON DEPARTMENT STORE PORTAL (sx = 56%..100%)
  //    zFront = -20.35 cleanly swallows F121 projecting blade (-20.50)!
  // ==========================================================================
  {
    const zFront = -20.35;
    const zBack = -21.92;
    const portalH = 3.28;

    // 3A. Near-Right Foreground Fine-Grain Veined Carrara Marble Pier (x = -42.55..-40.65)
    addMesh(new THREE.BoxGeometry(1.90, ceilY - fy - 0.16, 1.58), M.marblePier, -41.60, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.14);
    addMesh(new THREE.BoxGeometry(1.92, 0.16, 1.60), M.darkPlinth, -41.60, fy + 0.08, -21.14);
    // Warm honey-oak vertical inner opening reveal casing
    addMesh(new THREE.BoxGeometry(0.11, portalH, 1.54), M.honeyOak, -42.57, fy + portalH * 0.5, -21.14);
    // Crisp brushed-bronze BUSINESS HOURS wall plaque (sx = 94%..100%, sy = 47%..58%)
    addMesh(new THREE.BoxGeometry(0.60, 0.56, 0.024), M.bizHours, -42.08, fy + 1.54, zFront + 0.018);

    // 3B. Middle Pier: Pale Blush-Cream Inner Jamb + Veined Carrara Marble Pier (x = -49.55..-47.52)
    // Cleanly encases legacy zone-oldwing-1f-3f pier at (-48.2, -21.55)!
    addMesh(new THREE.BoxGeometry(0.78, 3.86, 1.58), M.blushJamb, -47.92, fy + 1.93, -21.14);
    addMesh(new THREE.BoxGeometry(0.80, 0.14, 1.60), M.darkPlinth, -47.92, fy + 0.07, -21.14);
    addMesh(new THREE.BoxGeometry(0.055, 3.88, 0.065), M.bronzeTrim, -47.53, fy + 1.94, zFront + 0.005);
    // Veined Carrara marble middle pier
    addMesh(new THREE.BoxGeometry(1.22, ceilY - fy - 0.16, 1.60), M.marblePier, -48.94, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.14);
    addMesh(new THREE.BoxGeometry(1.24, 0.16, 1.62), M.darkPlinth, -48.94, fy + 0.08, -21.14);

    // 3C. Far West AEON Pier flanking Bay 2 (x = -55.55..-54.75)
    addMesh(new THREE.BoxGeometry(0.80, ceilY - fy - 0.16, 1.60), M.marblePier, -55.15, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.14);
    addMesh(new THREE.BoxGeometry(0.82, 0.16, 1.62), M.darkPlinth, -55.15, fy + 0.08, -21.14);

    // 3D. Continuous AEON Upper Transom Bulkhead, Pale Blush Fascia & Honey-Oak Crown Beam
    // Front face at z = -20.35 completely swallows F121 projecting blade (-20.50) & legacy header!
    addMesh(new THREE.BoxGeometry(14.95, 0.70, 1.58), M.blushJamb, -48.10, fy + 3.63, -21.14);
    addMesh(new THREE.BoxGeometry(15.05, 0.22, 1.62), M.honeyOak, -48.10, fy + 4.09, -21.12);
    addMesh(new THREE.BoxGeometry(12.40, 0.065, 0.16), M.bronzeTrim, -48.80, fy + portalH, zFront - 0.04);
    // Warm recessed under-lintel wash LED strip along Bay 1 & Bay 2
    addMesh(new THREE.BoxGeometry(4.85, 0.03, 0.10), M.troughLedGlow, -45.05, fy + portalH - 0.025, -20.66);
    addMesh(new THREE.BoxGeometry(5.05, 0.03, 0.10), M.troughLedGlow, -52.20, fy + portalH - 0.025, -20.66);

    // 3E. BOLD 3D SCULPTED GLOWING MAGENTA-PINK "AEON" CHANNEL LETTERS (sx = 71%..78.5%, sy = 23%..34%)
    {
      const lz = zFront + 0.065;
      const ly = fy + 3.64;
      const d = 0.090;
      const t = 0.090;
      const lh = 0.50;

      // Soft magenta glow wash behind letters on blush fascia
      addMesh(new THREE.PlaneGeometry(2.38, 0.68), M.aeonHaloGlow, -45.12, ly, zFront + 0.010);

      const addStroke = (w, h, x, y, rz = 0) => {
        addMesh(new THREE.BoxGeometry(w, h, d), M.aeonPinkSide, x, y, lz - 0.014, 0, 0, rz);
        addMesh(new THREE.BoxGeometry(w - 0.012, h - 0.012, 0.018), M.aeonPinkGlow, x, y, lz + d * 0.5 - 0.008, 0, 0, rz);
      };

      const ax = -45.95;
      addStroke(t, lh * 1.04, ax - 0.105, ly, -0.30);
      addStroke(t, lh * 1.04, ax + 0.105, ly, 0.30);
      addStroke(0.27, t * 0.85, ax, ly - 0.065, 0);

      const ex = -45.40;
      addStroke(t, lh, ex - 0.135, ly, 0);
      addStroke(0.31, t * 0.86, ex + 0.01, ly + lh * 0.5 - t * 0.43, 0);
      addStroke(0.26, t * 0.80, ex - 0.01, ly + 0.01, 0);
      addStroke(0.31, t * 0.86, ex + 0.01, ly - lh * 0.5 + t * 0.43, 0);

      const ox = -44.84;
      addMesh(new THREE.TorusGeometry(0.198, 0.050, 6, 16), M.aeonPinkSide, ox, ly, lz - 0.01);
      addMesh(new THREE.TorusGeometry(0.198, 0.040, 6, 16), M.aeonPinkGlow, ox, ly, lz + 0.030);

      const nx = -44.28;
      addStroke(t, lh, nx - 0.145, ly, 0);
      addStroke(t, lh, nx + 0.145, ly, 0);
      addStroke(t * 0.90, lh * 1.08, nx, ly, 0.54);
    }

    // 3F. ULTRA-SLEEK CLEAR ACRYLIC CHROME-FRAMED EAS SECURITY GATES (ZERO opaque grey pillar!)
    const easBaseGeo = new THREE.BoxGeometry(0.14, 0.32, 0.50);
    const easStripeGeo = new THREE.BoxGeometry(0.146, 0.075, 0.508);
    const easStileGeo = new THREE.BoxGeometry(0.028, 1.22, 0.034);
    const easGlassGeo = new THREE.BoxGeometry(0.018, 1.18, 0.43);
    const easCapGeo = new THREE.BoxGeometry(0.034, 0.030, 0.48);

    const addSleekEasGate = (gx, gz) => {
      addMesh(easBaseGeo, M.easBaseGrey, gx, fy + 0.16, gz);
      addMesh(easStripeGeo, M.darkPlinth, gx, fy + 0.17, gz);
      addMesh(easGlassGeo, M.easClearAcrylic, gx, fy + 0.92, gz);
      addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.92, gz - 0.22);
      addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.92, gz + 0.22);
      addMesh(easCapGeo, M.brushedSilver, gx, fy + 1.53, gz);
      addContactShadow(gx, gz, 0.36, 0.68);
    };

    // 4 Sleek open clear-acrylic EAS gates across Bay 1 threshold (z = -20.54)
    for (const gx of [-43.55, -44.62, -45.68, -46.75]) {
      addSleekEasGate(gx, -20.54);
    }
    // 3 Sleek clear-acrylic EAS gates across Bay 2 threshold
    for (const gx of [-50.85, -52.20, -53.55]) {
      addSleekEasGate(gx, -20.54);
    }

    // Clean subtle threshold joint along AEON entry (strictly y + 0.028, ZERO stray black dashes on walkway!)
    addMesh(new THREE.BoxGeometry(4.90, 0.004, 0.05), M.darkPlinth, -45.05, fy + 0.028, -20.42);
    addMesh(new THREE.BoxGeometry(5.20, 0.004, 0.05), M.darkPlinth, -52.15, fy + 0.028, -20.42);

    // 3G. Warmly Lit 3D AEON Sales Floor Interior (Bay 1 & Bay 2, z = -20.45..-21.92)
    addMesh(new THREE.BoxGeometry(4.95, 0.006, 1.48), M.aeonFloor, -45.05, fy + 0.028, -21.18);
    addMesh(new THREE.BoxGeometry(5.25, 0.006, 1.48), M.aeonFloor, -52.15, fy + 0.028, -21.18);
    addMesh(new THREE.BoxGeometry(12.6, 0.06, 1.54), M.satinWhite, -48.80, fy + portalH + 0.01, -21.18);

    // Warm recessed circular interior downlights inside AEON sales floor ceiling
    const intPotHaloGeo = new THREE.PlaneGeometry(0.55, 0.55);
    const intPotLensGeo = new THREE.CircleGeometry(0.085, 12);
    for (const lx of [-43.5, -44.8, -46.1, -47.0, -50.6, -52.1, -53.6]) {
      addMesh(intPotHaloGeo, M.potHaloMat, lx, fy + portalH - 0.018, -21.20, Math.PI / 2, 0, 0);
      addMesh(intPotLensGeo, M.potLightGlow, lx, fy + portalH - 0.022, -21.20, Math.PI / 2, 0, 0);
    }

    // Continuous sunlit AEON interior panorama backwall spanning x=-55.5..-42.5 (ZERO brass seam!)
    addMesh(new THREE.PlaneGeometry(13.0, portalH), M.aeonIntBack, -49.00, fy + portalH * 0.5, zBack);

    // Sculpted 3D Ridged Hard-Shell Rolling Suitcases on illuminated wood-trimmed wall shelving (z = -21.66)
    const shelfGeo = new THREE.BoxGeometry(4.65, 0.045, 0.36);
    const shelfLedGeo = new THREE.BoxGeometry(4.56, 0.018, 0.036);
    const wheelGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.025, 6);
    const rodGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.14, 6);
    const gripGeo = new THREE.BoxGeometry(0.11, 0.022, 0.022);

    const addRidgedSuitcase = (sx, sy, sz, w, h, d, mat, ry = 0) => {
      const sg = new THREE.Group();
      sg.position.set(sx, sy, sz);
      if (ry) sg.rotation.set(0, ry, 0);
      // 4 subtle spinner caster wheels
      for (const wx of [-w * 0.36, w * 0.36]) {
        for (const wz of [-d * 0.32, d * 0.32]) {
          addMesh(wheelGeo, M.matteBlack, wx, 0.022, wz, 0, 0, Math.PI / 2, sg);
        }
      }
      // Molded ribbed hard-shell polycarbonate case body + subtle brushed-aluminum center frame
      addMesh(new THREE.BoxGeometry(w, h, d), mat, 0, 0.04 + h * 0.5, 0, 0, 0, 0, sg);
      addMesh(new THREE.BoxGeometry(w + 0.008, h + 0.006, 0.022), M.brushedSilver, 0, 0.04 + h * 0.5, 0, 0, 0, 0, sg);
      // Dual-tube brushed-chrome telescoping pull handle
      addMesh(rodGeo, M.brushedSilver, -0.048, 0.04 + h + 0.06, 0, 0, 0, 0, sg);
      addMesh(rodGeo, M.brushedSilver, 0.048, 0.04 + h + 0.06, 0, 0, 0, 0, sg);
      addMesh(gripGeo, M.matteBlack, 0, 0.04 + h + 0.13, 0, 0, 0, 0, sg);
      heroGroup.add(sg);
    };

    // 2 Refined mid-level wall shelving tiers inside Bay 1 (realistic luggage scale, varied carry-on & check-in!)
    for (let tier = 0; tier < 2; tier++) {
      const sy = fy + 0.72 + tier * 0.88;
      addMesh(shelfGeo, M.honeyOak, -45.05, sy, -21.68);
      addMesh(shelfLedGeo, M.troughLedGlow, -45.05, sy - 0.028, -21.54);
      for (let ci = 0; ci < 6; ci++) {
        const sx = -46.95 + ci * 0.68;
        const sm = M.luggageMats[(tier * 2 + ci) % M.luggageMats.length];
        const isLarge = (tier + ci) % 2 === 0;
        addRidgedSuitcase(
          sx, sy + 0.022, -21.66,
          isLarge ? 0.34 : 0.28,
          isLarge ? 0.50 : 0.40,
          isLarge ? 0.20 : 0.17,
          sm,
          (ci % 3 - 1) * 0.16
        );
      }
    }

    // Refined Dark-Oak & Brushed-Chrome Luggage Merchandising Gondola deeper inside Bay 1
    // (Cleanly masks legacy zone-oldwing-1f-3f post at x=-45.40, z=-21.25 behind the clear EAS gates!)
    {
      const gx = -45.40, gz = -21.25;
      addMesh(new THREE.BoxGeometry(1.18, 0.68, 0.56), M.darkOak, gx, fy + 0.34, gz);
      addMesh(new THREE.BoxGeometry(1.22, 0.04, 0.60), M.satinWhite, gx, fy + 0.70, gz);
      // Slim central dark-oak brushed-chrome merchandise backing divider (covers legacy 0.12x1.58x0.48 post cleanly!)
      addMesh(new THREE.BoxGeometry(0.18, 0.94, 0.54), M.darkOak, gx, fy + 1.19, gz);
      addMesh(new THREE.BoxGeometry(0.20, 0.04, 0.56), M.brushedSilver, gx, fy + 1.66, gz);
      // Designer carry-on rolling suitcases flanking the merchandising divider
      addRidgedSuitcase(gx - 0.36, fy + 0.72, gz, 0.32, 0.46, 0.19, M.luggageMats[0], 0.20);
      addRidgedSuitcase(gx + 0.36, fy + 0.72, gz, 0.32, 0.46, 0.19, M.luggageMats[2], -0.18);
      addContactShadow(gx, gz, 1.48, 0.82);
    }

    // Sleek Illuminated Vertical AEON Promo Stand flush against inner near-right pier
    // (Cleanly wraps legacy post at x=-43.20, z=-21.25 right inside the right pier alcove!)
    addMesh(new THREE.BoxGeometry(0.24, 1.68, 0.56), M.charcoalSteel, -43.20, fy + 0.84, -21.25);
    addMesh(new THREE.PlaneGeometry(0.50, 1.56), M.aeonPromo, -43.33, fy + 0.84, -21.25, 0, -Math.PI / 2, 0);

    // Sculpted Brushed-Chrome Hanging Apparel Racks inside Bay 1 Left & Bay 2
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
    addApparelRack(-46.85, -21.38, 1.25);
    addApparelRack(-51.85, -21.45, 2.25);
  }

  // ==========================================================================
  // 4. ZONE 2: NEAR-LEFT FOREGROUND LUXURY FRAGRANCE & ACCESSORY KIOSK
  //    x = -42.55..-40.65, z = -13.48..-11.40 (sx = 0%..16%, sy = 6%..96%)
  // ==========================================================================
  {
    const kx = -41.60, kz = -12.44;
    const kw = 1.90, kd = 2.08;

    // Dark recessed floor plinth border
    addMesh(new THREE.BoxGeometry(kw + 0.22, 0.012, kd + 0.22), M.darkPlinth, kx, fy + 0.032, kz);
    addContactShadow(kx, kz, kw + 0.52, kd + 0.52);

    // Matte-black steel lower counter cabinet (y = fy+0.04..0.94)
    addMesh(new THREE.BoxGeometry(kw, 0.90, kd), M.matteBlack, kx, fy + 0.49, kz);

    // Lush Backlit Botanical-Luxury Cosmetics Campaign Lightbox (both visible corridor faces!)
    addMesh(new THREE.PlaneGeometry(1.56, 0.68), M.floralLightbox, kx, fy + 0.48, kz - kd * 0.5 - 0.008, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(1.74, 0.68), M.floralLightbox, kx + kw * 0.5 + 0.008, fy + 0.48, kz, 0, Math.PI / 2, 0);

    // Signature Vertical Bright White LED Edge Bar on corridor corner (sx ~ 14.8%)
    addMesh(new THREE.BoxGeometry(0.038, 1.38, 0.038), M.ledWhiteBar, kx - kw * 0.5 - 0.005, fy + 0.72, kz - kd * 0.5 - 0.005);
    addMesh(new THREE.BoxGeometry(0.034, 1.38, 0.034), M.ledWhiteBar, kx + kw * 0.5 + 0.005, fy + 0.72, kz - kd * 0.5 - 0.005);

    // Illuminated Glass Countertop Showcase (y = fy+0.94..1.42)
    addMesh(new THREE.BoxGeometry(kw + 0.04, 0.045, kd + 0.04), M.satinWhite, kx, fy + 0.96, kz);
    // Stepped glossy-black internal luxury display riser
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

    // Sculpted Faceted Crystal Fragrance Flacons (crystal body + gold collar + black/gold cap + gift boxes!)
    const flaconBodyGeo = new THREE.BoxGeometry(0.068, 0.115, 0.042);
    const flaconOctGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.12, 6);
    const collarGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.022, 6);
    const capGeo = new THREE.BoxGeometry(0.036, 0.036, 0.036);
    const giftBoxGeo = new THREE.BoxGeometry(0.072, 0.135, 0.048);
    const flaconMats = [M.flaconAmber, M.flaconCrystal, M.flaconRose, M.flaconCrystal];

    for (let bi = 0; bi < 7; bi++) {
      const bx = kx - 0.68 + bi * 0.225;
      const fm = flaconMats[bi % flaconMats.length];
      // Front tier flacon
      addMesh(bi % 2 === 0 ? flaconBodyGeo : flaconOctGeo, fm, bx, fy + 1.05, kz - 0.78);
      addMesh(collarGeo, M.goldAccent, bx, fy + 1.12, kz - 0.78);
      addMesh(capGeo, bi % 2 === 0 ? M.matteBlack : M.goldAccent, bx, fy + 1.148, kz - 0.78);
      // Raised back tier flacon & luxury gift box
      addMesh(bi % 3 === 0 ? giftBoxGeo : flaconBodyGeo, bi % 3 === 0 ? M.satinWhite : flaconMats[(bi + 1) % 4], bx, fy + 1.125, kz - 0.44);
      if (bi % 3 !== 0) {
        addMesh(collarGeo, M.goldAccent, bx, fy + 1.195, kz - 0.44);
        addMesh(capGeo, M.matteBlack, bx, fy + 1.222, kz - 0.44);
      }
    }

    // Overhead Matte-Black Architectural Cantilevered Track-Light Gantry Frame
    // (Removed dangling front vertical pole! Cleanly anchored w/ capped ceiling flanges toward back-left!)
    const gy = fy + 2.86;
    addMesh(new THREE.BoxGeometry(kw + 0.12, 0.16, 0.12), M.matteBlack, kx, gy, kz - kd * 0.5);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx + kw * 0.5, gy, kz);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx - kw * 0.5, gy, kz);
    // Clean rear-left suspension struts capped flush into ceilY with circular mounting rosettes
    const capFlangeGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.024, 10);
    for (const sx of [-kw * 0.46, kw * 0.46]) {
      addMesh(new THREE.CylinderGeometry(0.022, 0.022, ceilY - gy, 8), M.matteBlack, kx + sx, (gy + ceilY) * 0.5, kz + 0.35);
      addMesh(capFlangeGeo, M.matteBlack, kx + sx, ceilY - 0.012, kz + 0.35);
    }
    // 5 Angled Matte-Black Cylindrical Track Spotlights aiming cleanly down onto fragrance case
    const spotGeo = new THREE.CylinderGeometry(0.044, 0.050, 0.15, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.044, 8);
    for (let sp = 0; sp < 5; sp++) {
      const sx = kx - 0.68 + sp * 0.34;
      addMesh(spotGeo, M.matteBlack, sx, gy - 0.14, kz - kd * 0.5 + 0.06, 0.36, 0, 0);
      addMesh(spotLensGeo, M.potLightGlow, sx, gy - 0.21, kz - kd * 0.5 + 0.09, Math.PI * 0.5 + 0.36, 0, 0);
    }
  }

  // ==========================================================================
  // 5. ZONE 3: LEFT-OF-CENTER HERO VIBRANT LIME-GREEN "BOOST JUICE BARS" KIOSK
  //    x = -50.65..-46.15, z = -13.42..-8.60 (wraps col -49,-11.3 cleanly!)
  // ==========================================================================
  {
    // 5A. Rounded Cantilevered Vibrant Lime-Green Canopy Roof (y = fy+2.94..3.38)
    const canY = fy + 3.16;
    const canH = 0.44;
    const canR = 0.32;
    const cxMin = -50.65, cxMax = -46.15;
    const czMin = -13.42, czMax = -8.60;
    const canW = cxMax - cxMin;
    const canD = czMax - czMin;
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
    // Crisp recessed under-canopy white soffit + 6 warm LED downlights
    addMesh(new THREE.BoxGeometry(canW - 0.36, 0.03, canD - 0.36), M.satinWhite, canCx, fy + 2.94, canCz);
    const canSpotGeo = new THREE.CircleGeometry(0.072, 10);
    for (const dx of [-49.6, -48.2, -46.8]) {
      for (const dz of [-12.85, -11.65]) {
        addMesh(canSpotGeo, M.potLightGlow, dx, fy + 2.92, dz, Math.PI / 2, 0, 0);
      }
    }

    // Unclipped BOOST JUICE BARS Fascia Graphics on East (+X) and North (-Z) canopy faces!
    addMesh(new THREE.PlaneGeometry(canD - 0.72, canH - 0.06), M.boostFascia, cxMax + 0.012, canY, canCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.72, canH - 0.06), M.boostFascia, canCx, canY, czMin - 0.012, 0, Math.PI, 0);

    // 5B. Painterly Shaded Fruit-Graphic Wrapped Structural Column Pillar (encases col -49,-11.3!)
    const pilX = -49.00, pilZ = -11.30;
    addMesh(new THREE.BoxGeometry(1.38, 1.94, 1.44), M.boostPillar, pilX, fy + 2.00, pilZ);
    // Clean matte warm-white architectural ceiling collar above canopy connecting flush into ceilY
    addMesh(new THREE.BoxGeometry(1.42, ceilY - (fy + 3.36) + 0.04, 1.48), M.plasterCeil, pilX, (fy + 3.36 + ceilY) * 0.5, pilZ);
    // Secondary structural green posts
    addMesh(new THREE.BoxGeometry(0.30, 1.92, 0.30), M.boostLimeDeep, -50.25, fy + 2.00, -12.95);
    addMesh(new THREE.BoxGeometry(0.24, 1.92, 0.24), M.boostLimeDeep, -46.48, fy + 2.00, -10.65);

    // 5C. 4 TILTED CRISP COLORFUL BACKLIT DIGITAL MENU TVs (ZERO overexposed whiteout!)
    {
      const tvFrameGeo = new THREE.BoxGeometry(0.68, 0.52, 0.042);
      const tvScrGeo = new THREE.PlaneGeometry(0.62, 0.46);
      const tvPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6);

      const tvSpecs = [
        { x: -46.34, y: fy + 2.58, z: -12.98, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuA },
        { x: -46.38, y: fy + 2.58, z: -12.24, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuB },
        { x: -47.02, y: fy + 2.58, z: -13.30, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuB },
        { x: -47.76, y: fy + 2.58, z: -13.30, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuA }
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

    // 5D. Curved-Corner Vibrant Lime-Green Counter (x = -50.25..-46.30, z = -13.36..-10.45)
    const cntXMin = -50.25, cntXMax = -46.30;
    const cntZMin = -13.36, cntZMax = -10.45;
    const cntW = cntXMax - cntXMin;
    const cntD = cntZMax - cntZMin;
    const cntCx = (cntXMin + cntXMax) * 0.5;
    const cntCz = (cntZMin + cntZMax) * 0.5;
    const cntR = 0.24;

    addContactShadow(cntCx, cntCz, cntW + 0.78, cntD + 0.78);
    addMesh(new THREE.BoxGeometry(cntW - 0.10, 0.12, cntD - 0.10), M.darkPlinth, cntCx, fy + 0.06, cntCz);

    addMesh(new THREE.BoxGeometry(cntW - cntR * 2, 0.91, cntD), M.boostLime, cntCx, fy + 0.575, cntCz);
    addMesh(new THREE.BoxGeometry(cntW, 0.91, cntD - cntR * 2), M.boostLime, cntCx, fy + 0.575, cntCz);
    const cntCornerGeo = new THREE.CylinderGeometry(cntR, cntR, 0.91, 10);
    for (const sx of [cntXMin + cntR, cntXMax - cntR]) {
      for (const sz of [cntZMin + cntR, cntZMax - cntR]) {
        addMesh(cntCornerGeo, M.boostLime, sx, fy + 0.575, sz);
      }
    }

    // AO-Shaded Iconic Orange-Green BOOST + "the way you feel" Counter Graphics
    addMesh(new THREE.PlaneGeometry(cntD - 0.44, 0.84), M.boostCounter, cntXMax + 0.012, fy + 0.57, cntCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(cntW - 0.44, 0.84), M.boostCounter, cntCx, fy + 0.57, cntZMin - 0.012, 0, Math.PI, 0);

    // Brushed stainless-steel countertop deck
    addMesh(new THREE.BoxGeometry(cntW + 0.08, 0.055, cntD + 0.08), M.brushedSilver, cntCx, fy + 1.055, cntCz);

    // Clear Tempered Glass Sneeze Guard w/ slim chrome stanchions
    addMesh(new THREE.BoxGeometry(0.022, 0.44, cntD - 0.56), M.easClearAcrylic, cntXMax - 0.04, fy + 1.30, cntCz);
    addMesh(new THREE.BoxGeometry(cntW - 0.56, 0.44, 0.022), M.easClearAcrylic, cntCx, fy + 1.30, cntZMin + 0.04);
    const stanchionGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.46, 6);
    for (const sz of [cntZMin + 0.30, cntCz, cntZMax - 0.30]) {
      addMesh(stanchionGeo, M.brushedSilver, cntXMax - 0.04, fy + 1.30, sz);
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
      const bz = -12.85 + bi * 0.54;
      const bx = -47.05;
      addMesh(blendBaseGeo, M.matteBlack, bx, fy + 1.16, bz);
      addMesh(blendPitchGeo, smoothieMats[bi], bx, fy + 1.31, bz);
      addMesh(blendHoodGeo, M.easClearAcrylic, bx, fy + 1.28, bz);
    }
    addMesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), M.matteBlack, -46.58, fy + 1.17, -13.02);
    addMesh(new THREE.BoxGeometry(0.28, 0.24, 0.04), M.matteBlack, -46.58, fy + 1.32, -13.02, -0.25, 0.6, 0);
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.62), M.easClearAcrylic, -46.58, fy + 1.15, -12.05);
    const fruitGeo = new THREE.SphereGeometry(0.054, 7, 5);
    for (let fi = 0; fi < 6; fi++) {
      addMesh(fruitGeo, smoothieMats[fi % 3], -46.62 + (fi % 2) * 0.10, fy + 1.17, -12.26 + Math.floor(fi / 2) * 0.18);
    }
    const cupStackGeo = new THREE.CylinderGeometry(0.046, 0.035, 0.34, 8);
    addMesh(cupStackGeo, M.boostLime, -47.65, fy + 1.25, -13.12);
    addMesh(cupStackGeo, M.satinWhite, -47.82, fy + 1.25, -13.12);

    // 5E. Warm Illuminated BRANDS OUTLET Left-Background Storefront + Clean White Ceiling Bulkhead
    // Completely seals off stray "G185, GF" sign & distant misaligned railing behind Boost's left wing!
    addMesh(new THREE.BoxGeometry(9.6, 3.25, 0.22), M.brandsOutlet, -49.5, fy + 1.625, -8.35);
    // Clean warm-white plaster upper soffit fascia connecting flush from BRANDS OUTLET to ceilY
    addMesh(new THREE.BoxGeometry(10.6, ceilY - (fy + 3.22) + 0.08, 0.28), M.plasterCeil, -49.5, (fy + 3.22 + ceilY) * 0.5, -8.32);
    // Side return wing sealing left edge smoothly back toward escalator bay
    addMesh(new THREE.BoxGeometry(0.24, ceilY - fy + 0.06, 2.8), M.plasterCeil, -54.5, (fy + ceilY) * 0.5, -9.6);
  }

  // ==========================================================================
  // 6. ZONE 4: CORRIDOR TERMINUS — UNOBSTRUCTED IVORY VINCCI BOUTIQUE ARCHWAY
  //    + DEEP 3.4m 3D PERSPECTIVE-RECEDING DIAGONAL OLD WING ESCALATOR BANK
  //    + MAROON LEVEL 1 HANGING SIGN + RELOCATED RIGHT-EDGE BLADE SIGN!
  // ==========================================================================
  {
    const tx = -55.70;

    // 6A. Dead-Center Unobstructed Sunlit Ivory VINCCI Boutique Portal (z = -20.55..-15.25, sx = 45..55%)
    const vinW = 5.30;
    const vinCz = -17.90;
    addMesh(new THREE.BoxGeometry(0.32, ceilY - fy, vinW), M.satinWhite, tx - 0.16, (fy + ceilY) * 0.5, vinCz);
    addMesh(new THREE.PlaneGeometry(vinW - 0.08, ceilY - fy - 0.06), M.vincciPortal, tx + 0.012, (fy + ceilY) * 0.5, vinCz, 0, Math.PI / 2, 0);
    // Sculpted 3D champagne-ivory archway surround framing VINCCI entrance
    addMesh(new THREE.BoxGeometry(0.24, 0.12, vinW), M.honeyOak, tx + 0.08, fy + 3.20, vinCz);
    addMesh(new THREE.BoxGeometry(0.24, 3.20, 0.28), M.satinWhite, tx + 0.08, fy + 1.60, -20.42);
    addMesh(new THREE.BoxGeometry(0.24, 3.20, 0.28), M.satinWhite, tx + 0.08, fy + 1.60, -15.38);
    addMesh(new THREE.BoxGeometry(0.05, 0.025, vinW - 0.56), M.troughLedGlow, tx + 0.12, fy + 3.12, vinCz);

    // 6B. Architectural Divider Pier between VINCCI & Deep Escalator Bay (z = -15.28..-14.15)
    // Cleanly seals off legacy k-boost (-56.22, z=-16.73..-14.27) behind VINCCI!
    addMesh(new THREE.BoxGeometry(0.62, ceilY - fy, 1.15), M.charcoalSteel, tx + 0.12, (fy + ceilY) * 0.5, -14.72);
    addMesh(new THREE.BoxGeometry(0.64, 0.16, 1.18), M.darkPlinth, tx + 0.12, fy + 0.08, -14.72);

    // 6C. TRUE DEEP 3.4m 3D PERSPECTIVE-RECEDING DIAGONAL OLD WING ESCALATOR BANK
    // Strictly z = -14.15..-10.60 (100% clear of legacy k-boost!) receding deep from x=-55.1 to x=-58.6!
    {
      const escZMin = -14.15;
      const escZMax = -10.60;
      const escCz = (escZMin + escZMax) * 0.5;
      const escW = escZMax - escZMin;

      // Deep dark stairwell alcove enclosing ceiling, side walls & sunlit warm upper 2F landing back!
      // Left & right inner dark stairwell walls (x = -58.6..-55.2)
      addMesh(new THREE.BoxGeometry(3.5, ceilY - fy, 0.14), M.matteBlack, -56.9, (fy + ceilY) * 0.5, escZMin + 0.05);
      addMesh(new THREE.BoxGeometry(3.5, ceilY - fy, 0.14), M.matteBlack, -56.9, (fy + ceilY) * 0.5, escZMax - 0.05);
      // Warm-lit upper 2F landing back wall at x = -58.6 (creates true receding illuminated perspective depth!)
      addMesh(new THREE.BoxGeometry(0.16, ceilY - fy, escW), M.matteBlack, -58.6, (fy + ceilY) * 0.5, escCz);
      addMesh(new THREE.PlaneGeometry(escW - 0.4, 1.55), M.satinWhite, -58.48, fy + 3.40, escCz, 0, Math.PI / 2, 0);
      addMesh(new THREE.BoxGeometry(0.08, 0.06, escW - 0.6), M.troughLedGlow, -58.35, ceilY - 0.18, escCz);
      // Dark upper ceiling hood over escalator entrance
      addMesh(new THREE.BoxGeometry(3.6, 0.36, escW + 0.2), M.matteBlack, -56.9, ceilY - 0.18, escCz);

      // Twin side-by-side diagonal ascending 3D escalators (incline 31 deg receding along -X into +Y!)
      // Left lane z = -12.35..-10.85, Right lane z = -13.95..-12.45
      const incAng = -0.54; // Tilts -X end UP (+Y) cleanly in Z-rotation, matching step slope!
      const railLen = 4.20;
      const newelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 10);

      for (const bz of [-13.98, -12.38, -10.78]) {
        // Sloped matte-charcoal structural side truss cheek receding upward
        addMesh(new THREE.BoxGeometry(railLen, 0.68, 0.16), M.charcoalSteel, -56.75, fy + 1.00, bz, 0, 0, incAng);
        // Brushed-aluminum diagonal skirt guard along step edges
        addMesh(new THREE.BoxGeometry(railLen, 0.18, 0.18), M.brushedSilver, -56.75, fy + 1.32, bz, 0, 0, incAng);
        // Continuous warm-white diagonal under-handrail LED light strip (unmistakable 3D perspective cue!)
        addMesh(new THREE.BoxGeometry(railLen - 0.2, 0.032, 0.19), M.warmEscLed, -56.75, fy + 1.44, bz, 0, 0, incAng);
        // Smoked-glass diagonal balustrade panel
        addMesh(new THREE.BoxGeometry(railLen - 0.1, 0.72, 0.04), M.escDarkGlass, -56.75, fy + 1.78, bz, 0, 0, incAng);
        // Matte-black moving rubber handrail flowing seamlessly from front newel nose!
        addMesh(new THREE.BoxGeometry(railLen + 0.15, 0.075, 0.095), M.matteBlack, -56.75, fy + 2.16, bz, 0, 0, incAng);
        // Rounded front entry newel nose protruding cleanly at landing (x = -54.92)
        addMesh(newelGeo, M.matteBlack, -54.92, fy + 0.88, bz, Math.PI / 2, 0, 0);
        addMesh(new THREE.BoxGeometry(0.45, 0.88, 0.16), M.charcoalSteel, -55.02, fy + 0.44, bz);
      }

      // True stepped perspective-receding metallic escalator steps w/ bright yellow side safety borders!
      const stepTreadGeo = new THREE.BoxGeometry(0.32, 0.06, 1.38);
      const stepRiserGeo = new THREE.BoxGeometry(0.05, 0.22, 1.38);
      for (let st = 0; st < 12; st++) {
        const sx = -55.12 - st * 0.28;
        const sy = fy + 0.14 + st * 0.175;
        for (const laneZ of [-13.18, -11.58]) {
          addMesh(stepTreadGeo, M.escTreadMat, sx, sy, laneZ);
          addMesh(stepRiserGeo, M.matteBlack, sx + 0.16, sy - 0.10, laneZ);
        }
      }
      // Illuminated silver comb-plate landing deck at entry
      addMesh(new THREE.BoxGeometry(0.55, 0.012, escW - 0.2), M.brushedSilver, -54.85, fy + 0.032, escCz);
      addMesh(new THREE.BoxGeometry(0.07, 0.016, escW - 0.4), M.warmEscLed, -55.08, fy + 0.034, escCz);
    }

    // 6D. Sleek Old Wing Maroon Hanging Directional Wayfinding Sign above Escalator Entry
    const msX = -54.50, msZ = -13.10, msY = fy + 3.44;
    addMesh(new THREE.BoxGeometry(0.09, 0.40, 2.52), [
      M.maroonSign, M.maroonSign, M.brushedSilver, M.brushedSilver, M.brushedSilver, M.brushedSilver
    ], msX, msY, msZ);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.20, 6), M.brushedSilver, msX, (msY + 0.20 + ceilY) * 0.5, msZ - 0.94);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - msY - 0.20, 6), M.brushedSilver, msX, (msY + 0.20 + ceilY) * 0.5, msZ + 0.94);

    // 6E. Relocated Compact Dark Hanging Directory Blade Sign cleanly to the RIGHT of VINCCI!
    // (x = -52.20, z = -19.40, y = fy + 3.60 -> sx = 55.7..58.7%, ZERO overlap w/ VINCCI at sx = 47..52%!)
    const cbX = -52.20, cbZ = -19.40, cbY = fy + 3.60;
    addMesh(new THREE.BoxGeometry(0.08, 0.34, 0.94), [
      M.compactBlade, M.compactBlade, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack
    ], cbX, cbY, cbZ);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ - 0.32);
    addMesh(new THREE.CylinderGeometry(0.011, 0.011, ceilY - cbY - 0.17, 6), M.brushedSilver, cbX, (cbY + 0.17 + ceilY) * 0.5, cbZ + 0.32);
  }

  // ==========================================================================
  // 7. ZONE 5: SMOOTH WARM-WHITE PLASTER CEILING, 4 BEVELED TRANSVERSE RECESSED
  //    FLUORESCENT TROUGHS, SOFT FEATHERED POT LIGHTS & FINE EGG-CRATE GRILLE
  //    (ZERO harsh dark-outlined pot lights, ZERO stray black slot dashes!)
  // ==========================================================================
  {
    // 7A. Smooth Matte Warm-White Plaster Ceiling Canopy (extended to z=-5.5 so ZERO left gap!)
    addMesh(new THREE.BoxGeometry(20.0, 0.08, 13.8), M.plasterCeil, -46.50, ceilY + 0.04, -12.35);

    // 7B. Continuous Fine White Aluminum Egg-Crate Ventilation Grille along AEON Soffit (z = -20.52..-19.16)
    addMesh(new THREE.BoxGeometry(19.8, 0.04, 1.38), M.eggCrate, -46.40, ceilY + 0.01, -19.84);
    addMesh(new THREE.BoxGeometry(19.8, 0.048, 0.060), M.satinWhite, -46.40, ceilY - 0.004, -19.16);
    addMesh(new THREE.BoxGeometry(19.8, 0.048, 0.060), M.satinWhite, -46.40, ceilY - 0.004, -20.52);

    // 7C. 4 Iconic ELONGATED TRANSVERSE RECESSED LINEAR FLUORESCENT LIGHT TROUGHS (along Z!)
    const troughXs = [-44.35, -47.75, -51.15, -54.15];
    const trZ = -15.40;
    const trLen = 6.95;
    const trW = 0.62;
    const trFrameEdgeGeo = new THREE.BoxGeometry(0.055, 0.062, trLen + 0.11);
    const trEndCapGeo = new THREE.BoxGeometry(trW + 0.11, 0.062, 0.055);
    const trLensGeo = new THREE.PlaneGeometry(trW, trLen);

    for (const tx of troughXs) {
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx - trW * 0.5 - 0.028, ceilY - 0.022, trZ);
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx + trW * 0.5 + 0.028, ceilY - 0.022, trZ);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.022, trZ - trLen * 0.5 - 0.028);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.022, trZ + trLen * 0.5 + 0.028);
      addMesh(trLensGeo, M.troughLedGlow, tx, ceilY - 0.010, trZ, Math.PI / 2, 0, 0);
    }

    // 7D. Soft Feathered Recessed Circular Pot-Light Downlights + Subtle Silver Escutcheons
    // (ZERO dark-outlined rings, ZERO black ceiling slot dashes, ZERO hanging black pegs!)
    const potHaloGeo = new THREE.PlaneGeometry(0.56, 0.56);
    const potLensGeo = new THREE.CircleGeometry(0.088, 12);
    const microSprGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.008, 6);

    const potRowsX = [-41.2, -43.0, -46.0, -49.4, -52.7];
    const potColsZ = [-18.70, -16.15, -13.55];
    for (const px of potRowsX) {
      for (const pz of potColsZ) {
        addMesh(potHaloGeo, M.potHaloMat, px, ceilY - 0.005, pz, Math.PI / 2, 0, 0);
        addMesh(potLensGeo, M.potLightGlow, px, ceilY - 0.009, pz, Math.PI / 2, 0, 0);
      }
      // Subtle flush brushed-silver micro fire-sprinkler escutcheon
      addMesh(microSprGeo, M.brushedSilver, px + 0.65, ceilY - 0.004, -17.45);
    }
  }

  return { group };
}
