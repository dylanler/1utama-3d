// ============================================================================
// POV-16 HERO MODULE — 1F Old Wing AEON Department Store & Boost Juice Bars
// Locked Camera: floor 2 (1F, y=12.0), (-38.5, 13.68, -16.2), yaw=1.5, pitch=0.01
// Photo-matched to 1 Utama Old Wing 1F walkthrough (turn_248_03443s.jpg):
//  - RIGHT: Wide-open 1F AEON Department Store portal (veined grey-white marble
//    piers w/ dark plinth & BUSINESS HOURS plaque, honey-oak lintel, blush-cream
//    inner jamb, bold 3D glowing magenta-pink AEON channel letters, clear acrylic
//    EAS security gates, brightly lit 3D luggage/apparel sales floor & mannequins)
//  - LEFT: Near-left dark-framed cosmetics/accessory showcase kiosk w/ floral
//    lightbox & vertical white LED edge bar + vibrant lime-green BOOST JUICE BARS
//    island kiosk (rounded lime canopy, fruit-graphic wrapped column, 4 tilted
//    luminous white digital menu TVs, blenders, glass sneeze guard, orange-green
//    BOOST / the way you feel counter, shopper queue & BRANDS OUTLET background)
//  - CENTER TERMINUS: Crisp bright ivory VINCCI portal + left-center dark Old Wing
//    escalator bank + Old Wing maroon hanging directional sign & compact blade sign
//  - CEILING: Warm-white matte plaster soffit w/ transverse recessed linear
//    fluorescent light troughs, round pot lights & continuous white egg-crate grille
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

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const ceilY = fy + 4.22; // True 1 Utama 1F Old Wing plaster ceiling height (~4.22m)

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV16_AEON_BoostJuice_Hero';
  group.add(heroGroup);

  // Separate non-merged group strictly for floor contact shadows (renderOrder=4 above Reflector=2)
  const aoShadowGroup = new THREE.Group();
  aoShadowGroup.name = 'POV16_ContactShadows';
  aoShadowGroup.userData.noMerge = true;
  heroGroup.add(aoShadowGroup);

  // Helpers (NEVER Object.assign on Three.js position/rotation!)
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
  // 1. PROCEDURAL HIGH-RES CANVAS2D TEXTURES
  // ==========================================================================

  // 1A. Soft radial AO contact-shadow texture
  const aoTex = makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48);
    grad.addColorStop(0.0, 'rgba(18, 16, 14, 0.56)');
    grad.addColorStop(0.52, 'rgba(18, 16, 14, 0.24)');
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

  const addContactShadow = (x, z, sx, sz, opacityScale = 1.0) => {
    const m = new THREE.Mesh(aoPlaneGeo, aoMat);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.position.set(x, fy + 0.027, z);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    m.userData.noMerge = true;
    if (opacityScale < 0.99) {
      // Keep shared material for batch efficiency; scale slightly smaller for softer weight
      m.scale.set(sx * opacityScale, sz * opacityScale, 1);
    }
    aoShadowGroup.add(m);
    return m;
  };

  // 1B. Veined Calacatta Grey-White Marble Pier Texture (512x1024)
  const marblePierTex = makeCanvasTex(THREE, 512, 1024, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0.0, '#eae8e4');
    base.addColorStop(0.45, '#e2e0dc');
    base.addColorStop(1.0, '#d8d6d2');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // Subtle cloudy stone mottling
    for (let i = 0; i < 28; i++) {
      const cx = (i * 197 + 41) % w;
      const cy = (i * 313 + 73) % h;
      const rad = 55 + (i % 5) * 28;
      const cg = g.createRadialGradient(cx, cy, 4, cx, cy, rad);
      cg.addColorStop(0, i % 2 === 0 ? 'rgba(130,134,142,0.14)' : 'rgba(255,254,250,0.22)');
      cg.addColorStop(1, 'rgba(200,200,200,0)');
      g.fillStyle = cg;
      g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // Primary organic diagonal Calacatta grey-charcoal mineral veins
    for (let v = 0; v < 16; v++) {
      const sx = ((v * 83) % (w + 140)) - 70;
      const sy = (v * 67) % h;
      g.strokeStyle = v % 3 === 0 ? 'rgba(92, 96, 106, 0.34)' : 'rgba(126, 128, 134, 0.24)';
      g.lineWidth = v % 3 === 0 ? 5.2 : 2.6;
      g.beginPath();
      g.moveTo(sx, sy);
      g.bezierCurveTo(
        sx + 65 + (v % 4) * 24, sy + 115,
        sx - 35 + (v % 3) * 42, sy + 245,
        sx + 92, sy + 390
      );
      g.stroke();
      // Fine secondary mineral branch
      g.strokeStyle = 'rgba(148, 145, 140, 0.19)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(sx + 38, sy + 135);
      g.quadraticCurveTo(sx + 95, sy + 185, sx + 128, sy + 275);
      g.stroke();
    }

    // Crisp architectural horizontal marble slab cladding joints (every ~1m)
    for (let y = 256; y < h; y += 256) {
      g.fillStyle = 'rgba(72, 70, 68, 0.42)';
      g.fillRect(0, y, w, 3);
      g.fillStyle = 'rgba(255, 255, 255, 0.45)';
      g.fillRect(0, y + 3, w, 2);
    }
  });

  // 1C. AEON BUSINESS HOURS Plaque Texture (512x512)
  const bizHoursTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Subtle marble backing behind plaque
    g.fillStyle = '#e5e3df';
    g.fillRect(0, 0, w, h);

    // Upper "BUSINESS HOURS" charcoal header text right on stone
    g.fillStyle = '#2d2926';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 38px "Inter", Arial, sans-serif';
    g.fillText('BUSINESS HOURS', w * 0.5, 62);

    // Recessed brushed-charcoal bronze plaque panel
    g.fillStyle = '#1e1c1a';
    g.fillRect(36, 102, w - 72, 248);
    g.strokeStyle = '#c4b8a4';
    g.lineWidth = 5;
    g.strokeRect(46, 112, w - 92, 228);

    // Crisp schedule typography
    g.fillStyle = '#f8f5ef';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('SUNDAY – THURSDAY', w * 0.5, 158);
    g.fillStyle = '#fde68a';
    g.font = '800 32px "Inter", Arial, sans-serif';
    g.fillText('10:00 AM – 10:00 PM', w * 0.5, 198);

    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(96, 228, w - 192, 2);

    g.fillStyle = '#f8f5ef';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('FRIDAY, SATURDAY & EVE OF P.H.', w * 0.5, 266);
    g.fillStyle = '#fde68a';
    g.font = '800 32px "Inter", Arial, sans-serif';
    g.fillText('10:00 AM – 10:30 PM', w * 0.5, 306);

    // Subtle etched AEON emblem below plaque
    g.fillStyle = '#5a5550';
    g.font = '900 44px "Inter", Arial, sans-serif';
    g.fillText('ÆON', w * 0.5, 422);
    g.font = '600 18px "Inter", Arial, sans-serif';
    g.fillStyle = '#78716c';
    g.fillText('1 UTAMA SHOPPING CENTRE • LEVEL 1', w * 0.5, 464);
  });

  // 1D. AEON Bright Department Store Interior Backwall Panorama (1024x512)
  const aeonInteriorTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Warm luminous ivory department store wall & ceiling
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fffdf7');
    bg.addColorStop(0.24, '#f8f1e4');
    bg.addColorStop(0.84, '#eee4d3');
    bg.addColorStop(1.0, '#dfd4c1');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Recessed bright ceiling light strips inside AEON sales floor
    g.fillStyle = '#ffffff';
    for (let lx = 64; lx < w; lx += 160) {
      g.fillRect(lx, 18, 96, 20);
      g.fillStyle = 'rgba(255, 248, 225, 0.45)';
      g.fillRect(lx - 12, 12, 120, 32);
      g.fillStyle = '#ffffff';
    }

    // 6 Illuminated Luggage & Menswear Department Shelving Bays
    const luggagePalette = ['#1e293b', '#0f172a', '#64748b', '#7f1d1d', '#1e3a8a', '#3f3f46', '#a16207', '#334155'];
    for (let bay = 0; bay < 6; bay++) {
      const bx = 28 + bay * 164;
      const bw = 148;
      // Backlit white architectural niche
      g.fillStyle = '#fffcf5';
      g.fillRect(bx, 78, bw, 354);
      g.strokeStyle = '#d4c9b8';
      g.lineWidth = 4;
      g.strokeRect(bx, 78, bw, 354);

      // Subtle category header strip inside bay
      g.fillStyle = bay % 2 === 0 ? '#27272a' : '#7c2d52';
      g.fillRect(bx + 8, 86, bw - 16, 28);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 13px "Inter", Arial, sans-serif';
      const labels = ['LUGGAGE', 'TRAVEL GEAR', 'SAMSONITE', 'MENSWEAR', 'ESSENTIALS', 'FASHION'];
      g.fillText(labels[bay], bx + bw * 0.5, 100);

      // 3 Shelf rows packed with shaded hard-shell rolling suitcases / folded apparel
      for (let row = 0; row < 3; row++) {
        const sy = 128 + row * 98;
        // Under-shelf warm LED glow
        g.fillStyle = 'rgba(255, 245, 210, 0.85)';
        g.fillRect(bx + 6, sy, bw - 12, 5);
        // Shelf ledge
        g.fillStyle = '#cfc5b4';
        g.fillRect(bx + 4, sy + 84, bw - 8, 8);

        // 3 suitcases per shelf
        for (let s = 0; s < 3; s++) {
          const sx = bx + 12 + s * 43;
          const sh = 62 + ((bay + row + s) % 2) * 10;
          const sw = 34;
          const col = luggagePalette[(bay * 3 + row * 2 + s) % luggagePalette.length];
          g.fillStyle = col;
          g.fillRect(sx, sy + 84 - sh, sw, sh);
          // Suitcase ribbing lines & metallic handle highlight
          g.fillStyle = 'rgba(255,255,255,0.18)';
          g.fillRect(sx + 4, sy + 84 - sh + 6, 4, sh - 12);
          g.fillRect(sx + 14, sy + 84 - sh + 6, 3, sh - 12);
          g.fillStyle = '#cbd5e1';
          g.fillRect(sx + 10, sy + 84 - sh - 6, 14, 6);
        }
      }
    }

    // Warm ivory floor reflection band at base
    g.fillStyle = '#e8dfd0';
    g.fillRect(0, 434, w, 78);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.fillRect(0, 434, w, 6);
  });

  // 1E. Boost Juice Canopy Fascia Texture (1024x160 — generous margins, ZERO clipping!)
  const boostFasciaTex = makeCanvasTex(THREE, 1024, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#7cc400');
    gr.addColorStop(0.55, '#68ad00');
    gr.addColorStop(1, '#559200');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Subtle sunny highlight trim along bottom edge
    g.fillStyle = '#d9f99d';
    g.fillRect(0, h - 10, w, 10);

    // Clean bold unclipped BOOST JUICE BARS typography
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = 'italic 900 58px "Inter", Arial, sans-serif';
    g.fillText('BOOST JUICE BARS', w * 0.5, 64, w - 160);
    g.fillStyle = '#fef9c3';
    g.font = 'italic 700 26px Georgia, serif';
    g.fillText('the way you feel   •   fresh smoothies & juices', w * 0.5, 118, w - 180);
  });

  // 1F. Boost Juice Front Counter Graphic (1024x256 — Orange-Outlined BOOST + "the way you feel"!)
  const boostCounterTex = makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0.0, '#7ec800');
    gr.addColorStop(0.5, '#6cb400');
    gr.addColorStop(1.0, '#589c00');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Playful subtle translucent citrus splash arcs
    g.fillStyle = 'rgba(217, 249, 157, 0.22)';
    g.beginPath(); g.arc(140, 210, 90, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(890, 56, 78, 0, Math.PI * 2); g.fill();

    // Signature stylized chunky orange-with-green-outline "BOOST" logo on left-center
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 900 108px "Inter", Arial, sans-serif';
    g.lineJoin = 'round';
    g.strokeStyle = '#2d5a00';
    g.lineWidth = 16;
    g.strokeText('BOOST', w * 0.34, 132, 420);
    g.strokeStyle = '#fde047';
    g.lineWidth = 7;
    g.strokeText('BOOST', w * 0.34, 132, 420);
    g.fillStyle = '#f97316';
    g.fillText('BOOST', w * 0.34, 132, 420);

    // Crisp white/cream "the way you feel" tagline on right-center (matching real photo!)
    g.textAlign = 'left';
    g.fillStyle = '#ecfccb';
    g.font = 'italic 700 40px Georgia, serif';
    g.fillText('the way', w * 0.59, 106, 340);
    g.fillStyle = '#ffffff';
    g.font = 'italic 800 44px Georgia, serif';
    g.fillText('you feel', w * 0.59, 156, 340);

    // Subtle white pinstripe bottom trim
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(0, h - 12, w, 12);
  });

  // 1G. Boost Juice Structural Column Tropical Fruit Decal (512x512 — Pineapple + Berries + "tasty!")
  const boostPillarTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#5a9c00');
    gr.addColorStop(0.55, '#4b8600');
    gr.addColorStop(1, '#3b6d00');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Soft radial sunburst highlight behind pineapple
    const sun = g.createRadialGradient(w * 0.34, h * 0.48, 12, w * 0.34, h * 0.48, 185);
    sun.addColorStop(0, 'rgba(217, 249, 157, 0.32)');
    sun.addColorStop(1, 'rgba(90, 156, 0, 0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, w, h);

    // Detailed shaded tropical pineapple (left half, matching photo!)
    // Green spiky crown leaves
    g.fillStyle = '#15803d';
    const crownX = 165, crownY = 172;
    for (let lf = -3; lf <= 3; lf++) {
      g.beginPath();
      g.moveTo(crownX + lf * 8, crownY);
      g.quadraticCurveTo(crownX + lf * 24, crownY - 68, crownX + lf * 30, crownY - 98 + Math.abs(lf) * 14);
      g.quadraticCurveTo(crownX + lf * 14, crownY - 36, crownX + lf * 12 + 12, crownY);
      g.closePath();
      g.fill();
    }
    // Golden-amber crosshatched pineapple body
    const pGrad = g.createLinearGradient(96, 172, 232, 360);
    pGrad.addColorStop(0, '#facc15');
    pGrad.addColorStop(0.55, '#eab308');
    pGrad.addColorStop(1, '#b45309');
    g.fillStyle = pGrad;
    g.beginPath();
    g.ellipse(165, 272, 68, 94, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(120, 53, 15, 0.45)';
    g.lineWidth = 3;
    for (let d = -5; d <= 5; d++) {
      g.beginPath();
      g.moveTo(110, 210 + d * 22);
      g.lineTo(220, 320 + d * 22);
      g.stroke();
      g.beginPath();
      g.moveTo(220, 210 + d * 22);
      g.lineTo(110, 320 + d * 22);
      g.stroke();
    }

    // Sliced kiwi & glossy berry cluster lower-right
    g.fillStyle = '#84cc16';
    g.beginPath(); g.arc(356, 366, 52, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ecfccb';
    g.beginPath(); g.arc(356, 366, 20, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#14532d';
    for (let s = 0; s < 10; s++) {
      const a = (s / 10) * Math.PI * 2;
      g.beginPath();
      g.arc(356 + Math.cos(a) * 30, 366 + Math.sin(a) * 30, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    // Glossy red strawberry
    g.fillStyle = '#e11d48';
    g.beginPath(); g.arc(278, 396, 32, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fda4af';
    g.beginPath(); g.arc(268, 386, 8, 0, Math.PI * 2); g.fill();

    // Playful green-white "tasty!" script text (right side, matching real photo!)
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#bef264';
    g.font = 'italic 800 58px Georgia, serif';
    g.fillText('tasty!', 372, 238);
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.font = '700 22px "Inter", Arial, sans-serif';
    g.fillText('100% FRESH FRUIT', 372, 286);
  });

  // 1H. Boost Juice Luminous White Digital Menu TV Texture (512x384 — crisp bright backlit LCD!)
  const makeBoostMenuTex = (variant = 0) => makeCanvasTex(THREE, 512, 384, (g, w, h) => {
    // Pure luminous white LCD background (matching the glowing white screens in photo!)
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);

    const colConfigs = variant === 0
      ? [
          { title: 'MOST POPULAR', bg: '#f97316', items: ['All Berry Bang', 'Mango Magic', 'Soraya’s Fav', 'King William Choc', 'Banana Buzz', 'Blueberry Blast'] },
          { title: 'SUPER SMOOTHIES', bg: '#65a30d', items: ['Green Tea Mango', 'Gym Junkie', 'Immunity Juice', 'Energiser Blend', 'Superfruit Energy', 'Berry Crush'] }
        ]
      : [
          { title: 'FRESH JUICES', bg: '#ec4899', items: ['5 A Day Juice', 'Energiser Juice', 'Immunity Boost', 'Vitality Blend', 'Wild Berry Juice', 'Tropical Crush'] },
          { title: 'CRUSHES & ICED', bg: '#0284c7', items: ['Mango Lychee', 'Passion Mango', 'Strawberry Squeeze', 'Watermelon Lychee', 'Pineapple Mint', 'Cookies & Cream'] }
        ];

    // Top tiny lime bar
    g.fillStyle = '#78be00';
    g.fillRect(0, 0, w, 16);

    colConfigs.forEach((col, ci) => {
      const cx = 16 + ci * 248;
      const cw = 232;
      // Category colored header pill
      g.fillStyle = col.bg;
      g.fillRect(cx, 28, cw, 38);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 18px "Inter", Arial, sans-serif';
      g.fillText(col.title, cx + cw * 0.5, 47);

      // Menu rows with colorful mini cup icon + crisp item + RM price
      col.items.forEach((item, ri) => {
        const ry = 82 + ri * 46;
        if (ri % 2 === 1) {
          g.fillStyle = '#f8fafc';
          g.fillRect(cx, ry - 8, cw, 40);
        }
        // Tiny colorful smoothie cup dot
        g.fillStyle = ri % 3 === 0 ? '#f97316' : ri % 3 === 1 ? '#ec4899' : '#65a30d';
        g.beginPath(); g.arc(cx + 14, ry + 12, 8, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#1e293b';
        g.textAlign = 'left';
        g.font = '700 14px "Inter", Arial, sans-serif';
        g.fillText(item, cx + 28, ry + 12, 145);
        g.fillStyle = '#4d7c0f';
        g.textAlign = 'right';
        g.font = '800 14px "Inter", Arial, sans-serif';
        g.fillText(ri % 2 === 0 ? 'RM14.5' : 'RM15.9', cx + cw - 6, ry + 12);
      });
    });

    // Bottom green footer strip
    g.fillStyle = '#ecfccb';
    g.fillRect(0, h - 24, w, 24);
    g.fillStyle = '#365314';
    g.textAlign = 'center';
    g.font = '700 13px "Inter", Arial, sans-serif';
    g.fillText('ORIGINAL  •  MEDIUM  •  KIDS   |   98% FAT FREE • NO ADDED SUGAR', w * 0.5, h - 12);
  });

  // 1I. Near-Left Dark Accessory Kiosk Floral Cosmetics Lightbox Texture (512x256)
  const floralLightboxTex = makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0.0, '#f5d0fe');
    gr.addColorStop(0.45, '#e8b4f8');
    gr.addColorStop(0.82, '#c084fc');
    gr.addColorStop(1.0, '#a855f7');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);

    // Soft pastel orchid / cherry-blossom petals
    const petals = [
      [88, 165, 58, '#fdf4ff'], [148, 125, 48, '#f0abfc'], [218, 185, 62, '#fae8ff'],
      [310, 118, 56, '#f5d0fe'], [378, 174, 52, '#e9d5ff'], [438, 112, 44, '#fdf4ff'],
      [115, 72, 42, '#e9d5ff'], [265, 76, 46, '#ffffff']
    ];
    for (const [px, py, pr, col] of petals) {
      const pg = g.createRadialGradient(px, py, 4, px, py, pr);
      pg.addColorStop(0, col);
      pg.addColorStop(0.7, 'rgba(232, 121, 249, 0.35)');
      pg.addColorStop(1, 'rgba(232, 121, 249, 0)');
      g.fillStyle = pg;
      g.beginPath(); g.arc(px, py, pr, 0, Math.PI * 2); g.fill();
    }

    // Soft sunlit botanical leaves
    g.fillStyle = 'rgba(134, 239, 172, 0.36)';
    g.beginPath(); g.ellipse(72, 220, 68, 22, -0.35, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(425, 215, 74, 24, 0.3, 0, Math.PI * 2); g.fill();

    // Luxury perfume bottle silhouette on right-side panel
    g.fillStyle = 'rgba(255, 255, 255, 0.78)';
    g.fillRect(392, 92, 62, 102);
    g.strokeStyle = '#d4af37';
    g.lineWidth = 3;
    g.strokeRect(392, 92, 62, 102);
    g.fillStyle = '#1f2937';
    g.fillRect(408, 62, 30, 30);
    g.fillStyle = '#3b0764';
    g.fillRect(402, 124, 42, 40);

    // Subtle editorial fragrance headline
    g.fillStyle = '#4a044e';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = 'italic 700 32px Georgia, serif';
    g.fillText('Bloom Essence', 38, 118);
    g.fillStyle = '#6b21a8';
    g.font = '600 16px "Inter", Arial, sans-serif';
    g.fillText('EAU DE PARFUM  •  BOTANICAL COLLECTION', 38, 156);
  });

  // 1J. Crisp Ivory VINCCI Corridor Terminus Portal Texture (1024x512)
  const vincciPortalTex = makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Warm sunlit cream-ivory facade surround
    g.fillStyle = '#f4eee4';
    g.fillRect(0, 0, w, h);

    // Upper fascia bar with crisp VINCCI serif-sans brand lettering
    g.fillStyle = '#faf6ee';
    g.fillRect(0, 0, w, 124);
    g.fillStyle = '#d6cab8';
    g.fillRect(0, 122, w, 5);
    g.fillStyle = '#29221d';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 66px Georgia, serif';
    g.fillText('V I N C C I', w * 0.5, 64);

    // Warm bright recessed boutique interior visible through wide doorway
    const intBg = g.createLinearGradient(0, 130, 0, h);
    intBg.addColorStop(0, '#fffaf0');
    intBg.addColorStop(0.75, '#f1e7d7');
    intBg.addColorStop(1, '#dfd2be');
    g.fillStyle = intBg;
    g.fillRect(88, 132, w - 176, h - 132);

    // Boutique interior recessed shoe & handbag display niches
    for (let col = 0; col < 5; col++) {
      const nx = 120 + col * 158;
      g.fillStyle = '#fffdf9';
      g.fillRect(nx, 168, 136, 250);
      g.strokeStyle = '#d6c8b2';
      g.lineWidth = 3;
      g.strokeRect(nx, 168, 136, 250);
      for (let sh = 0; sh < 4; sh++) {
        const sy = 216 + sh * 52;
        g.fillStyle = '#c8b89e';
        g.fillRect(nx + 8, sy, 120, 5);
        // Tiny neat footwear/handbag silhouettes
        g.fillStyle = sh % 2 === 0 ? '#78350f' : '#292524';
        g.fillRect(nx + 20, sy - 16, 28, 15);
        g.fillStyle = '#d4af37';
        g.fillRect(nx + 64, sy - 20, 26, 19);
        g.fillStyle = '#92400e';
        g.fillRect(nx + 100, sy - 14, 22, 13);
      }
    }

    // Subtle warm beige pilasters flanking open doorway
    g.fillStyle = '#e7dfd2';
    g.fillRect(0, 128, 88, h - 128);
    g.fillRect(w - 88, 128, 88, h - 128);
  });

  // 1K. Old Wing Maroon Hanging Directional Wayfinding Sign (512x128)
  const maroonSignTex = makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#991b24');
    gr.addColorStop(1, '#73131b');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 0, w, 6);
    g.fillRect(0, h - 6, w, 6);
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '800 32px "Inter", Arial, sans-serif';
    g.fillText('Level 1', 26, h * 0.5);
    g.fillStyle = 'rgba(255,255,255,0.45)';
    g.fillRect(156, 26, 3, h - 52);
    g.fillStyle = '#fef2f2';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('↑  Escalator  •  Old Wing', 176, h * 0.38);
    g.fillStyle = '#fde68a';
    g.font = '600 18px "Inter", Arial, sans-serif';
    g.fillText('Centre Court  •  Lift  •  Restroom', 176, h * 0.72);
  });

  // 1L. Compact Right-of-Center Dark Hanging Blade Sign (256x96)
  const compactBladeTex = makeCanvasTex(THREE, 256, 96, (g, w, h) => {
    g.fillStyle = '#1e1b2c';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 4;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 26px "Inter", Arial, sans-serif';
    g.fillText('←  1F  AEON', w * 0.5, 34);
    g.fillStyle = '#93c5fd';
    g.font = '700 18px "Inter", Arial, sans-serif';
    g.fillText('Lift  •  Toilet', w * 0.5, 68);
  });

  // 1M. Continuous White Aluminum Egg-Crate Ceiling Grille Texture (512x512)
  const eggCrateTex = makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#706c66';
    g.fillRect(0, 0, w, h);
    const step = 32;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        // Recessed cell depth shadow gradient
        const cg = g.createLinearGradient(x, y, x + step, y + step);
        cg.addColorStop(0, '#5a5650');
        cg.addColorStop(1, '#9c978e');
        g.fillStyle = cg;
        g.fillRect(x + 5, y + 5, step - 5, step - 5);
      }
    }
    // Crisp bright satin-white aluminum grid ribs
    g.fillStyle = '#f8f6f2';
    for (let k = 0; k < w; k += step) {
      g.fillRect(k, 0, 6, h);
      g.fillRect(0, k, w, 6);
    }
  }, { repeatX: 14, repeatY: 1 });

  // 1N. BRANDS OUTLET Warm Orange Background Fascia Texture (512x128)
  const brandsOutletTex = makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    g.fillStyle = '#ea580c';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 44px "Inter", Arial, sans-serif';
    g.fillText('BRANDS OUTLET', w * 0.5, h * 0.5, w - 40);
  });

  // ==========================================================================
  // 2. CALIBRATED PBR MATERIALS (ZERO MeshPhysicalMaterial w/ transmission!)
  // ==========================================================================
  const M = {
    marblePier: new THREE.MeshStandardMaterial({ map: marblePierTex, roughness: 0.18, metalness: 0.06 }),
    bizHours: new THREE.MeshStandardMaterial({ map: bizHoursTex, roughness: 0.28, metalness: 0.12 }),
    darkPlinth: new THREE.MeshStandardMaterial({ color: '#2b2826', roughness: 0.34, metalness: 0.28 }),
    honeyOak: new THREE.MeshStandardMaterial({ color: '#c89b66', roughness: 0.42, metalness: 0.04 }),
    blushJamb: new THREE.MeshStandardMaterial({
      color: '#e5c9be',
      emissive: '#d8b4a8',
      emissiveIntensity: 0.12,
      roughness: 0.32,
      metalness: 0.04
    }),
    bronzeTrim: new THREE.MeshStandardMaterial({ color: '#231f1d', roughness: 0.32, metalness: 0.58 }),
    aeonPinkSide: new THREE.MeshStandardMaterial({
      color: '#b81774',
      emissive: '#a01362',
      emissiveIntensity: 0.35,
      roughness: 0.26,
      metalness: 0.15
    }),
    aeonPinkGlow: new THREE.MeshStandardMaterial({
      color: '#ff96d5',
      emissive: '#ee1a94',
      emissiveIntensity: 1.55,
      roughness: 0.18,
      metalness: 0.05
    }),
    aeonHaloGlow: new THREE.MeshBasicMaterial({
      color: '#f472b6',
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    }),
    aeonIntBack: new THREE.MeshStandardMaterial({
      map: aeonInteriorTex,
      emissive: '#fff7e8',
      emissiveMap: aeonInteriorTex,
      emissiveIntensity: 0.52,
      roughness: 0.42
    }),
    aeonFloor: new THREE.MeshStandardMaterial({ color: '#ebe2d4', roughness: 0.24, metalness: 0.05 }),
    satinWhite: new THREE.MeshStandardMaterial({ color: '#f5f2eb', roughness: 0.34, metalness: 0.06 }),
    plasterCeil: new THREE.MeshStandardMaterial({
      color: '#ebe6dd',
      emissive: '#e5dfd4',
      emissiveIntensity: 0.16,
      roughness: 0.78,
      metalness: 0.02
    }),
    plasterCoveBevel: new THREE.MeshStandardMaterial({
      color: '#dcd5ca',
      emissive: '#d8d0c4',
      emissiveIntensity: 0.14,
      roughness: 0.68,
      metalness: 0.02
    }),
    troughLedGlow: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fffaf0',
      emissiveIntensity: 1.28,
      roughness: 0.15
    }),
    potLightGlow: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#fff6e0',
      emissiveIntensity: 1.48,
      roughness: 0.12
    }),
    eggCrate: new THREE.MeshStandardMaterial({
      map: eggCrateTex,
      color: '#f7f5f0',
      roughness: 0.44,
      metalness: 0.22
    }),
    brushedSilver: new THREE.MeshStandardMaterial({ color: '#c4c9cf', roughness: 0.24, metalness: 0.82 }),
    easBaseGrey: new THREE.MeshStandardMaterial({ color: '#a5aab0', roughness: 0.32, metalness: 0.35 }),
    easClearAcrylic: new THREE.MeshStandardMaterial({
      color: '#dff0f8',
      roughness: 0.08,
      metalness: 0.14,
      transparent: true,
      opacity: 0.26,
      depthWrite: false
    }),
    matteBlack: new THREE.MeshStandardMaterial({ color: '#16181c', roughness: 0.38, metalness: 0.36 }),
    charcoalSteel: new THREE.MeshStandardMaterial({ color: '#282b32', roughness: 0.40, metalness: 0.48 }),
    ledWhiteBar: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 1.65,
      roughness: 0.12
    }),
    floralLightbox: new THREE.MeshStandardMaterial({
      map: floralLightboxTex,
      emissive: '#f5d0fe',
      emissiveMap: floralLightboxTex,
      emissiveIntensity: 0.92,
      roughness: 0.22
    }),
    boostLime: new THREE.MeshStandardMaterial({
      color: '#76bc00',
      emissive: '#3d6600',
      emissiveIntensity: 0.16,
      roughness: 0.26,
      metalness: 0.06
    }),
    boostLimeDeep: new THREE.MeshStandardMaterial({ color: '#4d8200', roughness: 0.32, metalness: 0.06 }),
    boostFascia: new THREE.MeshStandardMaterial({
      map: boostFasciaTex,
      emissive: '#ffffff',
      emissiveMap: boostFasciaTex,
      emissiveIntensity: 0.36,
      roughness: 0.24
    }),
    boostCounter: new THREE.MeshStandardMaterial({
      map: boostCounterTex,
      emissive: '#ffffff',
      emissiveMap: boostCounterTex,
      emissiveIntensity: 0.26,
      roughness: 0.26
    }),
    boostPillar: new THREE.MeshStandardMaterial({
      map: boostPillarTex,
      emissive: '#ffffff',
      emissiveMap: boostPillarTex,
      emissiveIntensity: 0.22,
      roughness: 0.30
    }),
    boostMenuA: (() => {
      const t = makeBoostMenuTex(0);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 1.05,
        roughness: 0.16
      });
    })(),
    boostMenuB: (() => {
      const t = makeBoostMenuTex(1);
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 1.05,
        roughness: 0.16
      });
    })(),
    vincciPortal: new THREE.MeshStandardMaterial({
      map: vincciPortalTex,
      emissive: '#fff8ec',
      emissiveMap: vincciPortalTex,
      emissiveIntensity: 0.48,
      roughness: 0.36
    }),
    maroonSign: new THREE.MeshStandardMaterial({
      map: maroonSignTex,
      emissive: '#ff8a8a',
      emissiveMap: maroonSignTex,
      emissiveIntensity: 0.68,
      roughness: 0.26
    }),
    compactBlade: new THREE.MeshStandardMaterial({
      map: compactBladeTex,
      emissive: '#cbd5e1',
      emissiveMap: compactBladeTex,
      emissiveIntensity: 0.72,
      roughness: 0.24
    }),
    brandsOutlet: new THREE.MeshStandardMaterial({
      map: brandsOutletTex,
      emissive: '#fb923c',
      emissiveMap: brandsOutletTex,
      emissiveIntensity: 0.78,
      roughness: 0.28
    }),
    escDarkGlass: new THREE.MeshStandardMaterial({
      color: '#1b2028',
      roughness: 0.14,
      metalness: 0.35,
      transparent: true,
      opacity: 0.74,
      depthWrite: false
    }),
    escStepMetal: new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.32, metalness: 0.76 }),
    goldAccent: new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.26, metalness: 0.80 }),
    smoothieOrange: new THREE.MeshStandardMaterial({ color: '#fb923c', roughness: 0.32 }),
    smoothiePink: new THREE.MeshStandardMaterial({ color: '#f43f5e', roughness: 0.32 }),
    smoothieGreen: new THREE.MeshStandardMaterial({ color: '#84cc16', roughness: 0.32 }),
    luggageMats: [
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.26, metalness: 0.24 }),
      new THREE.MeshStandardMaterial({ color: '#1e3a8a', roughness: 0.24, metalness: 0.28 }),
      new THREE.MeshStandardMaterial({ color: '#881337', roughness: 0.26, metalness: 0.22 }),
      new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.22, metalness: 0.56 }),
      new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.30, metalness: 0.20 })
    ],
    // Shopper & Mannequin attire materials
    skinToneA: new THREE.MeshStandardMaterial({ color: '#d6a484', roughness: 0.62 }),
    skinToneB: new THREE.MeshStandardMaterial({ color: '#e5bea2', roughness: 0.60 }),
    mannequinLime: new THREE.MeshStandardMaterial({ color: '#a3e635', roughness: 0.55 }),
    clothBlack: new THREE.MeshStandardMaterial({ color: '#1c1d21', roughness: 0.74 }),
    clothNavy: new THREE.MeshStandardMaterial({ color: '#1e3150', roughness: 0.72 }),
    clothWhite: new THREE.MeshStandardMaterial({ color: '#f3f1eb', roughness: 0.68 }),
    clothTerracotta: new THREE.MeshStandardMaterial({ color: '#b4532a', roughness: 0.72 }),
    clothOlive: new THREE.MeshStandardMaterial({ color: '#3d4c3b', roughness: 0.74 }),
    clothKhaki: new THREE.MeshStandardMaterial({ color: '#c4b196', roughness: 0.72 }),
    clothDenim: new THREE.MeshStandardMaterial({ color: '#354b6e', roughness: 0.76 }),
    hairDark: new THREE.MeshStandardMaterial({ color: '#181412', roughness: 0.62 })
  };

  // ==========================================================================
  // 3. ZONE 1: RIGHT — GRAND 1F AEON DEPARTMENT STORE PORTAL (sx = 56%..100%)
  //    Front portal line z = -20.55, recessed interior z = -20.65..-21.88
  // ==========================================================================
  {
    const zFront = -20.55;
    const zBack = -21.88;
    const portalH = 3.28;

    // 3A. Near-Right Foreground Veined Marble Pier (x = -42.75..-40.75, sx = 93%..100%)
    addMesh(new THREE.BoxGeometry(2.00, ceilY - fy - 0.16, 1.38), M.marblePier, -41.75, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.22);
    // Dark recessed plinth base
    addMesh(new THREE.BoxGeometry(2.02, 0.16, 1.40), M.darkPlinth, -41.75, fy + 0.08, -21.22);
    // Vertical honey-oak inner opening reveal casing
    addMesh(new THREE.BoxGeometry(0.11, portalH, 0.88), M.honeyOak, -42.77, fy + portalH * 0.5, -20.98);
    // Crisp BUSINESS HOURS dark plaque on corridor-facing front of near pier (sx ~ 95..100%)
    addMesh(new THREE.BoxGeometry(0.62, 0.58, 0.025), M.bizHours, -42.25, fy + 1.54, zFront + 0.025);

    // 3B. Middle Pier: Pale Blush-Cream Inner Jamb + Veined Marble Pier (x = -49.55..-47.62)
    // Cleanly encases legacy zone-oldwing-1f-3f pier at (-48.2, -21.55)!
    // Blush-cream inner jamb facing Bay 1
    addMesh(new THREE.BoxGeometry(0.76, 3.86, 1.38), M.blushJamb, -48.00, fy + 1.93, -21.24);
    addMesh(new THREE.BoxGeometry(0.78, 0.14, 1.40), M.darkPlinth, -48.00, fy + 0.07, -21.24);
    // Crisp slim dark-bronze vertical corner accent trim on blush jamb edge
    addMesh(new THREE.BoxGeometry(0.06, 3.88, 0.07), M.bronzeTrim, -47.62, fy + 1.94, zFront - 0.01);
    // Veined Calacatta grey-white marble pier immediately West of blush jamb
    addMesh(new THREE.BoxGeometry(1.18, ceilY - fy - 0.16, 1.42), M.marblePier, -48.96, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.25);
    addMesh(new THREE.BoxGeometry(1.20, 0.16, 1.44), M.darkPlinth, -48.96, fy + 0.08, -21.25);

    // 3C. Far West AEON Pier flanking Bay 2 (x = -55.45..-54.75)
    addMesh(new THREE.BoxGeometry(0.72, ceilY - fy - 0.16, 1.40), M.marblePier, -55.10, fy + 0.16 + (ceilY - fy - 0.16) * 0.5, -21.24);
    addMesh(new THREE.BoxGeometry(0.74, 0.16, 1.42), M.darkPlinth, -55.10, fy + 0.08, -21.24);

    // 3D. Continuous AEON Upper Transom Bulkhead, Pale Blush Fascia & Honey-Oak Crown Beam
    // Covers legacy zone-oldwing-1f-3f header completely!
    // Pale blush-cream upper fascia band (y = fy+3.28..3.98)
    addMesh(new THREE.BoxGeometry(14.8, 0.70, 1.34), M.blushJamb, -48.10, fy + 3.63, -21.22);
    // Warm honey-oak architectural top lintel crown right under egg-crate grille (y = fy+3.98..4.20)
    addMesh(new THREE.BoxGeometry(14.9, 0.22, 1.38), M.honeyOak, -48.10, fy + 4.09, -21.20);
    // Slim dark-bronze portal opening header rail
    addMesh(new THREE.BoxGeometry(12.2, 0.065, 0.16), M.bronzeTrim, -48.80, fy + portalH, zFront - 0.06);
    // Warm recessed under-lintel wash LED strip along Bay 1 & Bay 2
    addMesh(new THREE.BoxGeometry(4.8, 0.03, 0.10), M.troughLedGlow, -45.2, fy + portalH - 0.03, -20.82);
    addMesh(new THREE.BoxGeometry(5.0, 0.03, 0.10), M.troughLedGlow, -52.2, fy + portalH - 0.03, -20.82);

    // 3E. BOLD 3D SCULPTED GLOWING MAGENTA-PINK "AEON" CHANNEL LETTERS (sx = 72%..80%, sy = 23%..35%)
    // Built from real 3D strokes facing +Z into the corridor (reading left-to-right from camera: A -> E -> O -> N along +X -> -X?
    // WAIT: Check camera orientation! Camera looks -X, right side is -Z (North wall).
    // Standing in corridor facing North (-Z): LEFT is -X (West), RIGHT is +X (East)!
    // So reading left-to-right across the North wall goes from -X (West) to +X (East): A (westmost) -> E -> O -> N (eastmost)!!
    // Let's verify: 'A' at x=-46.55 (sx~71.5%), 'E' at x=-46.02, 'O' at x=-45.45, 'N' at x=-44.88 (sx~80.5%)!
    {
      const lz = zFront + 0.08;
      const ly = fy + 3.64;
      const d = 0.095;
      const t = 0.095;
      const lh = 0.52;

      // Soft magenta glow wash behind letters on blush fascia (sx ~ 71.5%..79%)
      addMesh(new THREE.PlaneGeometry(2.45, 0.72), M.aeonHaloGlow, -45.32, ly, zFront + 0.012);

      const addStroke = (w, h, x, y, rz = 0) => {
        // Side return casing (magenta body)
        addMesh(new THREE.BoxGeometry(w, h, d), M.aeonPinkSide, x, y, lz - 0.015, 0, 0, rz);
        // Luminous glowing pink front face
        addMesh(new THREE.BoxGeometry(w - 0.012, h - 0.012, 0.018), M.aeonPinkGlow, x, y, lz + d * 0.5 - 0.008, 0, 0, rz);
      };

      // Letter 'A' at x = -46.15 (westmost -> leftmost on screen ~71.3%)
      const ax = -46.15;
      addStroke(t, lh * 1.04, ax - 0.11, ly, -0.30);
      addStroke(t, lh * 1.04, ax + 0.11, ly, 0.30);
      addStroke(0.28, t * 0.85, ax, ly - 0.07, 0);

      // Letter 'E' at x = -45.60
      const ex = -45.60;
      addStroke(t, lh, ex - 0.14, ly, 0);
      addStroke(0.32, t * 0.88, ex + 0.01, ly + lh * 0.5 - t * 0.44, 0);
      addStroke(0.27, t * 0.82, ex - 0.01, ly + 0.01, 0);
      addStroke(0.32, t * 0.88, ex + 0.01, ly - lh * 0.5 + t * 0.44, 0);

      // Letter 'O' at x = -45.04 (true 3D torus ring for iconic curved AEON 'O'!)
      const ox = -45.04;
      addMesh(new THREE.TorusGeometry(0.205, 0.052, 6, 16), M.aeonPinkSide, ox, ly, lz - 0.01);
      addMesh(new THREE.TorusGeometry(0.205, 0.042, 6, 16), M.aeonPinkGlow, ox, ly, lz + 0.032);

      // Letter 'N' at x = -44.46 (eastmost -> rightmost on screen ~78.0%)
      const nx = -44.46;
      addStroke(t, lh, nx - 0.15, ly, 0);
      addStroke(t, lh, nx + 0.15, ly, 0);
      addStroke(t * 0.92, lh * 1.08, nx, ly, 0.54);
    }

    // 3F. Translucent Acrylic Anti-Theft EAS Security Gates Across Bay 1 & Bay 2 Thresholds
    // Bay 1 posts at x = -43.20, -44.32, -45.40, -46.52 (cleanly encasing legacy posts at -43.2 & -45.4!)
    const easBaseGeo = new THREE.BoxGeometry(0.16, 0.34, 0.54);
    const easStripeGeo = new THREE.BoxGeometry(0.166, 0.085, 0.548);
    const easStileGeo = new THREE.BoxGeometry(0.036, 1.24, 0.042);
    const easGlassGeo = new THREE.BoxGeometry(0.026, 1.20, 0.44);
    const easCapGeo = new THREE.BoxGeometry(0.044, 0.036, 0.52);

    const addEasGate = (gx, gz, encaseLegacy = false) => {
      // Squat brushed light-grey trapezoidal-feel base plinth + dark recessed sensor band
      addMesh(easBaseGeo, M.easBaseGrey, gx, fy + 0.17, gz);
      addMesh(easStripeGeo, M.darkPlinth, gx, fy + 0.18, gz);
      addContactShadow(gx, gz, 0.42, 0.72);
      if (encaseLegacy) {
        // Sleek brushed-silver detector housing column that cleanly wraps legacy post (0.12 x 1.58 x 0.48)
        addMesh(new THREE.BoxGeometry(0.155, 1.30, 0.50), M.brushedSilver, gx, fy + 0.99, gz);
        // Clear translucent acrylic side wings extending cleanly forward/back
        addMesh(new THREE.BoxGeometry(0.028, 1.18, 0.16), M.easClearAcrylic, gx, fy + 0.98, gz + 0.32);
        addMesh(new THREE.BoxGeometry(0.028, 1.18, 0.16), M.easClearAcrylic, gx, fy + 0.98, gz - 0.32);
        addMesh(new THREE.BoxGeometry(0.162, 0.04, 0.52), M.easBaseGrey, gx, fy + 1.64, gz);
      } else {
        // Ultra-sleek clear acrylic antenna panel w/ twin brushed-silver edge stiles & slim top rail
        addMesh(easGlassGeo, M.easClearAcrylic, gx, fy + 0.96, gz);
        addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.96, gz - 0.24);
        addMesh(easStileGeo, M.brushedSilver, gx, fy + 0.96, gz + 0.24);
        addMesh(easCapGeo, M.brushedSilver, gx, fy + 1.58, gz);
      }
    };

    // Bay 1 gates (z = -21.25 aligns directly over legacy posts at -43.20 & -45.40!)
    addEasGate(-43.20, -21.25, true);
    addEasGate(-44.32, -21.12, false);
    addEasGate(-45.40, -21.25, true);
    addEasGate(-46.52, -21.12, false);
    // Bay 2 gates (clean secondary portal entrance further down)
    addEasGate(-50.85, -21.12, false);
    addEasGate(-52.20, -21.12, false);
    addEasGate(-53.55, -21.12, false);

    // Subtle dark threshold divider track along AEON opening line + stainless floor access trims (strictly y + 0.028)
    addMesh(new THREE.BoxGeometry(4.85, 0.004, 0.06), M.darkPlinth, -45.2, fy + 0.028, -20.66);
    addMesh(new THREE.BoxGeometry(5.15, 0.004, 0.06), M.darkPlinth, -52.2, fy + 0.028, -20.66);
    addMesh(new THREE.BoxGeometry(0.55, 0.003, 0.09), M.charcoalSteel, -44.1, fy + 0.028, -19.25);
    addMesh(new THREE.BoxGeometry(0.55, 0.003, 0.09), M.charcoalSteel, -49.2, fy + 0.028, -19.25);

    // 3G. Brightly Lit 3D AEON Sales Floor Interior (Bay 1 & Bay 2, z = -20.68..-21.88)
    // Clean interior floor pad & illuminated interior ceiling
    addMesh(new THREE.BoxGeometry(4.90, 0.006, 1.24), M.aeonFloor, -45.20, fy + 0.028, -21.28);
    addMesh(new THREE.BoxGeometry(5.20, 0.006, 1.24), M.aeonFloor, -52.20, fy + 0.028, -21.28);
    addMesh(new THREE.BoxGeometry(12.2, 0.06, 1.30), M.satinWhite, -48.80, fy + portalH + 0.01, -21.28);

    // Glowing warm interior downlights inside AEON sales floor ceiling
    const intLedGeo = new THREE.BoxGeometry(0.42, 0.02, 0.24);
    for (const lx of [-43.7, -45.0, -46.3, -47.2, -50.6, -52.2, -53.8]) {
      addMesh(intLedGeo, M.potLightGlow, lx, fy + portalH - 0.02, -21.35);
    }

    // Backlit panoramic luggage/apparel interior wall at z = -21.88 (cleanly hides F120 behind!)
    addMesh(new THREE.PlaneGeometry(5.1, portalH), M.aeonIntBack, -45.20, fy + portalH * 0.5, zBack);
    addMesh(new THREE.PlaneGeometry(5.4, portalH), M.aeonIntBack, -52.20, fy + portalH * 0.5, zBack);

    // 3D Physical Wall Shelving & Rolling Hard-Shell Suitcases inside AEON Bay 1 (z = -21.62)
    const shelfGeo = new THREE.BoxGeometry(4.55, 0.045, 0.36);
    const shelfLedGeo = new THREE.BoxGeometry(4.48, 0.02, 0.04);
    const suitCaseBodyGeo = new THREE.BoxGeometry(0.38, 0.58, 0.22);
    const suitCaseSmGeo = new THREE.BoxGeometry(0.32, 0.46, 0.18);
    const suitHandleGeo = new THREE.BoxGeometry(0.14, 0.10, 0.03);

    for (let tier = 0; tier < 3; tier++) {
      const sy = fy + 0.52 + tier * 0.84;
      addMesh(shelfGeo, M.satinWhite, -45.25, sy, -21.66);
      addMesh(shelfLedGeo, M.troughLedGlow, -45.25, sy - 0.03, -21.52);
      for (let ci = 0; ci < 7; ci++) {
        const sx = -47.15 + ci * 0.62;
        const sm = M.luggageMats[(tier * 3 + ci) % M.luggageMats.length];
        const isTall = (tier + ci) % 2 === 0;
        addMesh(isTall ? suitCaseBodyGeo : suitCaseSmGeo, sm, sx, sy + (isTall ? 0.31 : 0.25), -21.64, 0, (ci % 3 - 1) * 0.14, 0);
        addMesh(suitHandleGeo, M.brushedSilver, sx, sy + (isTall ? 0.65 : 0.53), -21.64);
      }
    }

    // Foreground Travel Luggage Display Plinth & Open Carry-On Cases inside Bay 1
    addMesh(new THREE.BoxGeometry(1.15, 0.56, 0.46), M.matteBlack, -44.82, fy + 0.28, -21.46);
    addMesh(new THREE.BoxGeometry(1.18, 0.035, 0.48), M.satinWhite, -44.82, fy + 0.58, -21.46);
    addMesh(suitCaseSmGeo, M.luggageMats[0], -45.05, fy + 0.83, -21.46, 0, 0.22, 0);
    addMesh(suitCaseBodyGeo, M.luggageMats[2], -44.56, fy + 0.88, -21.46, 0, -0.18, 0);

    // Dressed Retail Mannequin in signature bright lime-green top + cream pants (matching photo sx~77%!)
    {
      const mx = -46.85, mz = -21.42;
      addMesh(new THREE.CylinderGeometry(0.28, 0.30, 0.14, 14), M.satinWhite, mx, fy + 0.07, mz);
      addMesh(new THREE.CylinderGeometry(0.065, 0.055, 0.78, 10), M.clothWhite, mx - 0.08, fy + 0.53, mz);
      addMesh(new THREE.CylinderGeometry(0.065, 0.055, 0.78, 10), M.clothWhite, mx + 0.08, fy + 0.53, mz);
      addMesh(new THREE.CylinderGeometry(0.16, 0.13, 0.56, 12), M.mannequinLime, mx, fy + 1.18, mz);
      addMesh(new THREE.SphereGeometry(0.10, 10, 8), M.satinWhite, mx, fy + 1.58, mz);
    }

    // Apparel Rack inside Bay 2 (x = -51.9, z = -21.52)
    addMesh(new THREE.BoxGeometry(2.4, 0.04, 0.04), M.brushedSilver, -51.9, fy + 1.52, -21.52);
    addMesh(new THREE.BoxGeometry(0.04, 1.52, 0.04), M.brushedSilver, -53.05, fy + 0.76, -21.52);
    addMesh(new THREE.BoxGeometry(0.04, 1.52, 0.04), M.brushedSilver, -50.75, fy + 0.76, -21.52);
    const garmentGeo = new THREE.BoxGeometry(0.11, 0.68, 0.34);
    for (let gi = 0; gi < 8; gi++) {
      const gm = [M.clothWhite, M.clothNavy, M.clothTerracotta, M.clothKhaki][gi % 4];
      addMesh(garmentGeo, gm, -52.85 + gi * 0.27, fy + 1.14, -21.52);
    }
  }

  // ==========================================================================
  // 4. ZONE 2: NEAR-LEFT FOREGROUND DARK ACCESSORY & FRAGRANCE KIOSK
  //    x = -42.55..-40.65, z = -13.48..-11.40 (sx = 0%..15%, sy = 6%..96%)
  // ==========================================================================
  {
    const kx = -41.60, kz = -12.44;
    const kw = 1.90, kd = 2.08;

    // Dark recessed floor mat / plinth border frame (strictly y + 0.028)
    addMesh(new THREE.BoxGeometry(kw + 0.24, 0.012, kd + 0.24), M.darkPlinth, kx, fy + 0.032, kz);
    addContactShadow(kx, kz, kw + 0.55, kd + 0.55);

    // Matte-black steel lower counter cabinet (y = fy+0.04..0.94)
    addMesh(new THREE.BoxGeometry(kw, 0.90, kd), M.matteBlack, kx, fy + 0.49, kz);

    // Glowing floral purple-pink cosmetics lightbox inset on front (+X) & corridor (-Z) faces!
    addMesh(new THREE.PlaneGeometry(1.56, 0.68), M.floralLightbox, kx, fy + 0.48, kz - kd * 0.5 - 0.008, 0, Math.PI, 0);
    addMesh(new THREE.PlaneGeometry(1.74, 0.68), M.floralLightbox, kx + kw * 0.5 + 0.008, fy + 0.48, kz, 0, Math.PI / 2, 0);

    // Iconic Vertical Bright White LED Edge Light Bar on corridor corner (sx ~ 14.5%!)
    addMesh(new THREE.BoxGeometry(0.042, 1.38, 0.042), M.ledWhiteBar, kx - kw * 0.5 - 0.005, fy + 0.72, kz - kd * 0.5 - 0.005);
    addMesh(new THREE.BoxGeometry(0.035, 1.38, 0.035), M.ledWhiteBar, kx + kw * 0.5 + 0.005, fy + 0.72, kz - kd * 0.5 - 0.005);

    // Illuminated Glass Countertop Showcase (y = fy+0.94..1.42)
    addMesh(new THREE.BoxGeometry(kw + 0.04, 0.045, kd + 0.04), M.satinWhite, kx, fy + 0.96, kz);
    // Corner slim black mullions + top frame + bright white interior showcase LED bar
    for (const sx of [-kw * 0.5, kw * 0.5]) {
      for (const sz of [-kd * 0.5, kd * 0.5]) {
        addMesh(new THREE.BoxGeometry(0.035, 0.46, 0.035), M.matteBlack, kx + sx, fy + 1.19, kz + sz);
      }
    }
    addMesh(new THREE.BoxGeometry(kw + 0.02, 0.04, kd + 0.02), M.matteBlack, kx, fy + 1.42, kz);
    addMesh(new THREE.BoxGeometry(kw - 0.14, 0.025, 0.06), M.ledWhiteBar, kx, fy + 1.38, kz - kd * 0.5 + 0.12);
    addMesh(new THREE.BoxGeometry(0.06, 0.025, kd - 0.14), M.ledWhiteBar, kx + kw * 0.5 - 0.12, fy + 1.38, kz);
    // Clear vitrine glass walls
    addMesh(new THREE.BoxGeometry(kw - 0.04, 0.42, kd - 0.04), M.easClearAcrylic, kx, fy + 1.19, kz);

    // Neat rows of glowing cosmetics & perfume bottles inside glass showcase
    const bottleGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.15, 8);
    const boxProdGeo = new THREE.BoxGeometry(0.075, 0.13, 0.055);
    for (let bi = 0; bi < 7; bi++) {
      const bx = kx - 0.68 + bi * 0.22;
      const matB = bi % 3 === 0 ? M.goldAccent : bi % 3 === 1 ? M.satinWhite : M.smoothiePink;
      addMesh(bi % 2 === 0 ? bottleGeo : boxProdGeo, matB, bx, fy + 1.07, kz - 0.72);
      addMesh(bottleGeo, M.satinWhite, bx, fy + 1.14, kz - 0.42);
    }

    // Overhead Matte-Black Architectural Track-Light Gantry Frame (sx = 0%..15%, sy = 6%..29%)
    const gy = fy + 2.86;
    addMesh(new THREE.BoxGeometry(kw + 0.12, 0.16, 0.12), M.matteBlack, kx, gy, kz - kd * 0.5);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx + kw * 0.5, gy, kz);
    addMesh(new THREE.BoxGeometry(0.12, 0.16, kd + 0.12), M.matteBlack, kx - kw * 0.5, gy, kz);
    // Thin black steel ceiling suspension rods
    for (const sx of [-kw * 0.48, kw * 0.48]) {
      addMesh(new THREE.CylinderGeometry(0.022, 0.022, ceilY - gy, 8), M.matteBlack, kx + sx, (gy + ceilY) * 0.5, kz - kd * 0.5);
    }
    // 5 Angled Matte-Black Cylindrical Track Spotlights aiming downward
    const spotGeo = new THREE.CylinderGeometry(0.045, 0.052, 0.16, 10);
    const spotLensGeo = new THREE.CircleGeometry(0.046, 10);
    for (let sp = 0; sp < 5; sp++) {
      const sx = kx - 0.68 + sp * 0.34;
      addMesh(spotGeo, M.matteBlack, sx, gy - 0.15, kz - kd * 0.5 + 0.06, 0.38, 0, 0);
      addMesh(spotLensGeo, M.potLightGlow, sx, gy - 0.22, kz - kd * 0.5 + 0.09, Math.PI * 0.5 + 0.38, 0, 0);
    }
  }

  // ==========================================================================
  // 5. ZONE 3: LEFT-OF-CENTER HERO VIBRANT LIME-GREEN "BOOST JUICE BARS" KIOSK
  //    x = -50.65..-46.15, z = -13.42..-8.60 (wraps structural col at -49,-11.3!)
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

    // Main core slabs inset by corner fillet radius + 4 smooth cylindrical bullnose corners!
    addMesh(new THREE.BoxGeometry(canW - canR * 2, canH, canD), M.boostLime, canCx, canY, canCz);
    addMesh(new THREE.BoxGeometry(canW, canH, canD - canR * 2), M.boostLime, canCx, canY, canCz);
    const cornerGeo = new THREE.CylinderGeometry(canR, canR, canH, 14);
    for (const sx of [cxMin + canR, cxMax - canR]) {
      for (const sz of [czMin + canR, czMax - canR]) {
        addMesh(cornerGeo, M.boostLime, sx, canY, sz);
      }
    }
    // Crisp white-lime recessed under-canopy ceiling soffit + 6 warm LED downlights
    addMesh(new THREE.BoxGeometry(canW - 0.36, 0.03, canD - 0.36), M.satinWhite, canCx, fy + 2.94, canCz);
    const canSpotGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.02, 12);
    for (const dx of [-49.6, -48.2, -46.8]) {
      for (const dz of [-12.85, -11.65]) {
        addMesh(canSpotGeo, M.potLightGlow, dx, fy + 2.92, dz);
      }
    }

    // Unclipped BOOST JUICE BARS Fascia Graphics on East (+X) and North (-Z) canopy faces!
    addMesh(new THREE.PlaneGeometry(canD - 0.72, canH - 0.06), M.boostFascia, cxMax + 0.012, canY, canCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(canW - 0.72, canH - 0.06), M.boostFascia, canCx, canY, czMin - 0.012, 0, Math.PI, 0);

    // 5B. Fruit-Graphic Wrapped Structural Column Pillar (completely encases Old Wing col at -49,-11.3!)
    // Column at (-49, -11.3) has r = 0.562 -> box from x=-49.68..-48.32, z=-12.02..-10.58 covers it 100%!
    const pilX = -49.00, pilZ = -11.30;
    addMesh(new THREE.BoxGeometry(1.38, 1.94, 1.44), M.boostPillar, pilX, fy + 2.00, pilZ);
    // Clean matte warm-white architectural ceiling collar above canopy hiding upper chrome shaft flush into ceilY!
    addMesh(new THREE.BoxGeometry(1.42, ceilY - (fy + 3.36) + 0.04, 1.48), M.plasterCeil, pilX, (fy + 3.36 + ceilY) * 0.5, pilZ);
    // Secondary rear lime structural support post on West side
    addMesh(new THREE.BoxGeometry(0.32, 1.92, 0.32), M.boostLimeDeep, -50.25, fy + 2.00, -12.95);
    addMesh(new THREE.BoxGeometry(0.24, 1.92, 0.24), M.boostLimeDeep, -46.48, fy + 2.00, -10.65);

    // 5C. 4 TILTED LUMINOUS WHITE DIGITAL MENU TVs (sx = 21%..33%, sy = 34%..45%)
    // Mounted cleanly under the front-right canopy edge, tilted outward & downward toward viewers!
    {
      const tvFrameGeo = new THREE.BoxGeometry(0.68, 0.52, 0.045);
      const tvScrGeo = new THREE.PlaneGeometry(0.62, 0.46);
      const tvPoleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.42, 8);

      // Pair 1 & 2 angled cleanly along the East-facing serving front (facing camera + shoppers!)
      const tvSpecs = [
        { x: -46.34, y: fy + 2.58, z: -12.98, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuA },
        { x: -46.38, y: fy + 2.58, z: -12.24, ry: Math.PI * 0.5 + 0.28, rx: 0.24, mat: M.boostMenuB },
        // Pair 3 & 4 angled cleanly 3/4 toward corridor approach so all 4 luminous white menu TVs read crisply!
        { x: -47.02, y: fy + 2.58, z: -13.30, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuB },
        { x: -47.76, y: fy + 2.58, z: -13.30, ry: Math.PI - 0.62, rx: 0.24, mat: M.boostMenuA }
      ];
      for (const tv of tvSpecs) {
        const tvG = new THREE.Group();
        tvG.position.set(tv.x, tv.y, tv.z);
        tvG.rotation.set(0, tv.ry, 0);
        // Inner tilted screen pivot
        const tiltG = new THREE.Group();
        tiltG.rotation.set(tv.rx, 0, 0);
        addMesh(tvFrameGeo, M.matteBlack, 0, 0, 0, 0, 0, 0, tiltG);
        addMesh(tvScrGeo, tv.mat, 0, 0, 0.026, 0, 0, 0, tiltG);
        tvG.add(tiltG);
        // Slim black ceiling suspension stem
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

    // Grounded soft contact shadow & recessed dark charcoal toe-kick plinth
    addContactShadow(cntCx, cntCz, cntW + 0.8, cntD + 0.8);
    addMesh(new THREE.BoxGeometry(cntW - 0.10, 0.12, cntD - 0.10), M.darkPlinth, cntCx, fy + 0.06, cntCz);

    // Main curved-corner lime counter body (y = fy+0.12..1.03)
    addMesh(new THREE.BoxGeometry(cntW - cntR * 2, 0.91, cntD), M.boostLime, cntCx, fy + 0.575, cntCz);
    addMesh(new THREE.BoxGeometry(cntW, 0.91, cntD - cntR * 2), M.boostLime, cntCx, fy + 0.575, cntCz);
    const cntCornerGeo = new THREE.CylinderGeometry(cntR, cntR, 0.91, 12);
    for (const sx of [cntXMin + cntR, cntXMax - cntR]) {
      for (const sz of [cntZMin + cntR, cntZMax - cntR]) {
        addMesh(cntCornerGeo, M.boostLime, sx, fy + 0.575, sz);
      }
    }

    // Iconic Orange-Green BOOST + "the way you feel" Counter Graphics (East +X & North -Z faces!)
    addMesh(new THREE.PlaneGeometry(cntD - 0.44, 0.84), M.boostCounter, cntXMax + 0.012, fy + 0.57, cntCz, 0, Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(cntW - 0.44, 0.84), M.boostCounter, cntCx, fy + 0.57, cntZMin - 0.012, 0, Math.PI, 0);

    // Brushed stainless-steel countertop deck (y = fy+1.06)
    addMesh(new THREE.BoxGeometry(cntW + 0.08, 0.055, cntD + 0.08), M.brushedSilver, cntCx, fy + 1.055, cntCz);

    // Clear Tempered Glass Sneeze Guard along East & North serving edges
    addMesh(new THREE.BoxGeometry(0.024, 0.44, cntD - 0.56), M.easClearAcrylic, cntXMax - 0.04, fy + 1.30, cntCz);
    addMesh(new THREE.BoxGeometry(cntW - 0.56, 0.44, 0.024), M.easClearAcrylic, cntCx, fy + 1.30, cntZMin + 0.04);
    const stanchionGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.46, 8);
    for (const sz of [cntZMin + 0.30, cntCz, cntZMax - 0.30]) {
      addMesh(stanchionGeo, M.brushedSilver, cntXMax - 0.04, fy + 1.30, sz);
    }
    for (const sx of [cntXMin + 0.35, cntCx, cntXMax - 0.35]) {
      addMesh(stanchionGeo, M.brushedSilver, sx, fy + 1.30, cntZMin + 0.04);
    }

    // 4 Commercial Smoothie Blenders w/ Acoustic Hoods & Colorful Smoothie Pitchers + POS + Fruit Bowls!
    const blendBaseGeo = new THREE.BoxGeometry(0.20, 0.16, 0.22);
    const blendPitchGeo = new THREE.CylinderGeometry(0.075, 0.058, 0.24, 10);
    const blendHoodGeo = new THREE.BoxGeometry(0.26, 0.38, 0.26);
    const smoothieMats = [M.smoothieOrange, M.smoothiePink, M.smoothieGreen, M.smoothieOrange];
    for (let bi = 0; bi < 4; bi++) {
      const bz = -12.85 + bi * 0.54;
      const bx = -47.05;
      addMesh(blendBaseGeo, M.matteBlack, bx, fy + 1.16, bz);
      addMesh(blendPitchGeo, smoothieMats[bi], bx, fy + 1.32, bz);
      addMesh(blendHoodGeo, M.easClearAcrylic, bx, fy + 1.29, bz);
    }
    // POS Touchscreen terminal on serving counter corner
    addMesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), M.matteBlack, -46.58, fy + 1.17, -13.02);
    addMesh(new THREE.BoxGeometry(0.28, 0.24, 0.04), M.matteBlack, -46.58, fy + 1.32, -13.02, -0.25, 0.6, 0);
    // Fresh tropical fruit display basket & stacked green Boost cups
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.62), M.easClearAcrylic, -46.58, fy + 1.15, -12.05);
    const fruitGeo = new THREE.SphereGeometry(0.055, 8, 6);
    for (let fi = 0; fi < 6; fi++) {
      addMesh(fruitGeo, smoothieMats[fi % 3], -46.62 + (fi % 2) * 0.10, fy + 1.17, -12.26 + Math.floor(fi / 2) * 0.18);
    }
    const cupStackGeo = new THREE.CylinderGeometry(0.048, 0.036, 0.34, 10);
    addMesh(cupStackGeo, M.boostLime, -47.65, fy + 1.25, -13.12);
    addMesh(cupStackGeo, M.satinWhite, -47.82, fy + 1.25, -13.12);

    // 5E. Glowing Orange-Red BRANDS OUTLET Storefront Background Peek (left of Boost, sx = 0%..12%)
    addMesh(new THREE.BoxGeometry(5.6, 0.92, 0.22), M.brandsOutlet, -49.8, fy + 2.75, -7.8, 0, 0.28, 0);
    addMesh(new THREE.BoxGeometry(5.4, 2.25, 0.18), M.satinWhite, -49.9, fy + 1.15, -7.65, 0, 0.28, 0);
  }

  // ==========================================================================
  // 6. ZONE 4: CORRIDOR TERMINUS — VINCCI PORTAL + OLD WING DARK ESCALATOR BANK
  //    + MAROON HANGING WAYFINDING SIGN + COMPACT RIGHT BLADE (x = -55.70)
  //    Cleanly occludes legacy misaligned k-boost (-58.5) & background void!
  // ==========================================================================
  {
    const tx = -55.70;

    // 6A. Dead-Center Crisp Bright Ivory VINCCI Flagship Portal (z = -20.60..-15.30, sx = 44.5%..56.5%)
    const vinW = 5.30;
    const vinCz = -17.95;
    addMesh(new THREE.BoxGeometry(0.32, ceilY - fy, vinW), M.satinWhite, tx - 0.16, (fy + ceilY) * 0.5, vinCz);
    addMesh(new THREE.PlaneGeometry(vinW - 0.08, ceilY - fy - 0.08), M.vincciPortal, tx + 0.012, (fy + ceilY) * 0.5, vinCz, 0, Math.PI / 2, 0);
    // Warm architectural archway frame molding proud of Vincci facade
    addMesh(new THREE.BoxGeometry(0.24, 0.14, vinW), M.honeyOak, tx + 0.08, fy + 3.16, vinCz);
    addMesh(new THREE.BoxGeometry(0.22, 3.16, 0.26), M.satinWhite, tx + 0.08, fy + 1.58, -20.42);
    addMesh(new THREE.BoxGeometry(0.22, 3.16, 0.26), M.satinWhite, tx + 0.08, fy + 1.58, -15.46);
    addMesh(new THREE.BoxGeometry(0.06, 0.03, vinW - 0.5), M.troughLedGlow, tx + 0.12, fy + 3.08, vinCz);

    // 6B. Left-of-Center Dark Old Wing Ascending Escalator Bank (z = -15.30..-10.60, sx = 32%..44.5%)
    const escW = 4.70;
    const escCz = -12.95;
    // Deep matte-charcoal architectural escalator surround wall
    addMesh(new THREE.BoxGeometry(0.38, ceilY - fy, escW), M.matteBlack, tx - 0.18, (fy + ceilY) * 0.5, escCz);
    // Left & right dark-cladding escalator balustrades + handrails sloping upward (-X -> +Y)
    for (const ez of [-14.85, -13.15, -11.45]) {
      // Dark steel side truss cheek
      addMesh(new THREE.BoxGeometry(1.45, 0.92, 0.16), M.charcoalSteel, tx + 0.26, fy + 0.95, ez, 0, 0, -0.52);
      // Tinted glass balustrade panel above truss
      addMesh(new THREE.BoxGeometry(1.42, 0.86, 0.04), M.escDarkGlass, tx + 0.26, fy + 1.66, ez, 0, 0, -0.52);
      // Matte-black curved handrail cap
      addMesh(new THREE.BoxGeometry(1.52, 0.075, 0.095), M.matteBlack, tx + 0.26, fy + 2.10, ez, 0, 0, -0.52);
    }
    // 14 Stepped metallic ribbed escalator treads ascending cleanly between dark balustrades!
    const stepGeo = new THREE.BoxGeometry(0.24, 0.16, 1.48);
    for (let st = 0; st < 12; st++) {
      const sy = fy + 0.18 + st * 0.24;
      const sx = tx + 0.62 - st * 0.065;
      addMesh(stepGeo, M.escStepMetal, sx, sy, -14.00);
      addMesh(stepGeo, M.escStepMetal, sx, sy, -12.30);
    }
    // Warm recessed comb-plate threshold glow bar at escalator entry
    addMesh(new THREE.BoxGeometry(0.10, 0.02, 3.30), M.troughLedGlow, tx + 0.72, fy + 0.032, -13.15);

    // 6C. Old Wing Maroon Hanging Directional Wayfinding Sign (directly in front of escalator header!)
    const msX = -54.60, msZ = -13.60, msY = fy + 3.38;
    addMesh(new THREE.BoxGeometry(0.10, 0.44, 2.48), [
      M.maroonSign, M.maroonSign, M.brushedSilver, M.brushedSilver, M.brushedSilver, M.brushedSilver
    ], msX, msY, msZ);
    // Twin thin chrome ceiling suspension rods
    addMesh(new THREE.CylinderGeometry(0.014, 0.014, ceilY - msY - 0.22, 8), M.brushedSilver, msX, (msY + 0.22 + ceilY) * 0.5, msZ - 0.92);
    addMesh(new THREE.CylinderGeometry(0.014, 0.014, ceilY - msY - 0.22, 8), M.brushedSilver, msX, (msY + 0.22 + ceilY) * 0.5, msZ + 0.92);

    // 6D. Compact Dark Hanging Directory Blade Sign Right-of-Center (sx = 51.5%..55%, sy = 40%..43%)
    const cbX = -52.65, cbZ = -18.25, cbY = fy + 3.34;
    addMesh(new THREE.BoxGeometry(0.09, 0.36, 1.06), [
      M.compactBlade, M.compactBlade, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack
    ], cbX, cbY, cbZ);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - cbY - 0.18, 8), M.brushedSilver, cbX, (cbY + 0.18 + ceilY) * 0.5, cbZ - 0.36);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, ceilY - cbY - 0.18, 8), M.brushedSilver, cbX, (cbY + 0.18 + ceilY) * 0.5, cbZ + 0.36);
  }

  // ==========================================================================
  // 7. ZONE 5: WARM-WHITE PLASTER CEILING, TRANSVERSE RECESSED FLUORESCENT
  //    LIGHT TROUGHS, ROUND POT LIGHTS & CONTINUOUS WHITE EGG-CRATE GRILLE
  // ==========================================================================
  {
    // 7A. Smooth Matte Warm-White Plaster Ceiling Canopy (spans corridor x=-56.1..-36.5, z=-19.25..-7.5)
    addMesh(new THREE.BoxGeometry(19.6, 0.08, 11.8), M.plasterCeil, -46.30, ceilY + 0.04, -13.35);

    // 7B. Continuous White Aluminum Egg-Crate Ventilation Grille along AEON Soffit (z = -20.62..-19.20)
    addMesh(new THREE.BoxGeometry(19.6, 0.04, 1.44), M.eggCrate, -46.30, ceilY + 0.01, -19.92);
    // Crisp satin-white extruded aluminum frame rails bounding the egg-crate grille
    addMesh(new THREE.BoxGeometry(19.6, 0.055, 0.065), M.satinWhite, -46.30, ceilY - 0.005, -19.20);
    addMesh(new THREE.BoxGeometry(19.6, 0.055, 0.065), M.satinWhite, -46.30, ceilY - 0.005, -20.62);

    // 7C. 4 Iconic ELONGATED TRANSVERSE RECESSED LINEAR FLUORESCENT LIGHT TROUGHS (running along Z!)
    const troughXs = [-44.35, -47.75, -51.15, -54.15];
    const trZ = -15.45;
    const trLen = 6.90;
    const trW = 0.62;
    const trFrameEdgeGeo = new THREE.BoxGeometry(0.06, 0.07, trLen + 0.12);
    const trEndCapGeo = new THREE.BoxGeometry(trW + 0.12, 0.07, 0.06);
    const trLensGeo = new THREE.PlaneGeometry(trW, trLen);
    const acSlotGeo = new THREE.BoxGeometry(0.04, 0.018, 2.2);

    for (const tx of troughXs) {
      // Beveled recessed plaster cove rim framing each transverse light trough
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx - trW * 0.5 - 0.03, ceilY - 0.025, trZ);
      addMesh(trFrameEdgeGeo, M.plasterCoveBevel, tx + trW * 0.5 + 0.03, ceilY - 0.025, trZ);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.025, trZ - trLen * 0.5 - 0.03);
      addMesh(trEndCapGeo, M.plasterCoveBevel, tx, ceilY - 0.025, trZ + trLen * 0.5 + 0.03);
      // Glowing recessed frosted-white fluorescent diffuser lens
      addMesh(trLensGeo, M.troughLedGlow, tx, ceilY - 0.012, trZ, Math.PI / 2, 0, 0);
      // Thin dark architectural linear AC diffuser slot flanking trough
      addMesh(acSlotGeo, M.charcoalSteel, tx + 0.54, ceilY - 0.005, -17.85);
    }

    // 7D. Crisp Recessed Circular Pot-Light Downlights + Micro Sprinkler Heads (lean flush RingGeometry!)
    const bezelGeo = new THREE.RingGeometry(0.095, 0.128, 12);
    const lensGeo = new THREE.CircleGeometry(0.098, 12);
    const sprGeo = new THREE.CylinderGeometry(0.016, 0.022, 0.045, 5);

    const potRowsX = [-41.2, -43.0, -46.0, -49.4, -52.7];
    const potColsZ = [-18.75, -16.15, -13.45];
    for (const px of potRowsX) {
      for (const pz of potColsZ) {
        addMesh(bezelGeo, M.satinWhite, px, ceilY - 0.008, pz, Math.PI / 2, 0, 0);
        addMesh(lensGeo, M.potLightGlow, px, ceilY - 0.012, pz, Math.PI / 2, 0, 0);
      }
      // Subtle fire sprinkler nozzle between pot lights
      addMesh(sprGeo, M.charcoalSteel, px + 0.65, ceilY - 0.025, -17.45);
      addMesh(sprGeo, M.charcoalSteel, px + 0.65, ceilY - 0.025, -14.80);
    }
  }

  // ==========================================================================
  // 8. ZONE 6: LIVELY GROUNDED MALL SHOPPERS (BOOST JUICE QUEUE + AEON PORTAL)
  //    Smoothly sculpted human proportions + natural Malaysian mall outfits +
  //    grounded AO contact shadows (lean shared geometries -> high FPS!)
  // ==========================================================================
  {
    const legGeo = new THREE.CylinderGeometry(0.068, 0.052, 0.80, 7);
    const shoeGeo = new THREE.BoxGeometry(0.10, 0.075, 0.22);
    const torsoGeo = new THREE.CylinderGeometry(0.185, 0.145, 0.56, 8);
    const shoulderGeo = new THREE.SphereGeometry(0.085, 6, 5);
    const armGeo = new THREE.CylinderGeometry(0.048, 0.038, 0.52, 6);
    const headGeo = new THREE.SphereGeometry(0.105, 8, 6);
    const hairGeo = new THREE.SphereGeometry(0.112, 8, 6);
    const hijabCapGeo = new THREE.SphereGeometry(0.118, 8, 6);
    const hijabDrapeGeo = new THREE.CylinderGeometry(0.11, 0.16, 0.24, 8);
    const bagGeo = new THREE.BoxGeometry(0.28, 0.30, 0.11);

    const addShopper = ({
      x, z, rotY = 0, scale = 1.0,
      topMat, pantsMat, skinMat = M.skinToneA, hairMat = M.hairDark,
      hasHijab = false, hijabMat = M.clothWhite, hasBag = false, bagMat = M.clothKhaki
    }) => {
      const sg = new THREE.Group();
      sg.position.set(x, fy, z);
      sg.rotation.set(0, rotY, 0);
      sg.scale.set(scale, scale, scale);

      // Grounded soft contact shadow
      addContactShadow(x, z, 0.56 * scale, 0.52 * scale);

      // Shoes & tapered legs
      addMesh(shoeGeo, M.clothWhite, -0.085, 0.042, 0.03, 0, 0, 0, sg);
      addMesh(shoeGeo, M.clothWhite, 0.085, 0.042, -0.02, 0, 0, 0, sg);
      addMesh(legGeo, pantsMat, -0.085, 0.45, 0.01, 0.04, 0, 0, sg);
      addMesh(legGeo, pantsMat, 0.085, 0.45, -0.01, -0.04, 0, 0, sg);

      // Contoured torso & shoulders
      addMesh(torsoGeo, topMat, 0, 1.10, 0, 0, 0, 0, sg);
      addMesh(shoulderGeo, topMat, -0.19, 1.32, 0, 0, 0, 0, sg);
      addMesh(shoulderGeo, topMat, 0.19, 1.32, 0, 0, 0, 0, sg);

      // Natural slightly relaxed arms
      addMesh(armGeo, topMat, -0.21, 1.06, 0.02, 0.08, 0, 0.06, sg);
      addMesh(armGeo, topMat, 0.21, 1.06, -0.01, -0.04, 0, -0.06, sg);

      // Head & hair or hijab drape
      addMesh(headGeo, skinMat, 0, 1.52, 0, 0, 0, 0, sg);
      if (hasHijab) {
        addMesh(hijabCapGeo, hijabMat, 0, 1.535, -0.018, 0, 0, 0, sg);
        addMesh(hijabDrapeGeo, hijabMat, 0, 1.38, -0.01, 0, 0, 0, sg);
      } else {
        addMesh(hairGeo, hairMat, 0, 1.555, -0.022, 0, 0, 0, sg);
      }

      if (hasBag) {
        addMesh(bagGeo, bagMat, 0.25, 0.72, 0.06, 0, 0.2, 0, sg);
      }

      heroGroup.add(sg);
    };

    // Boost Juice Baristas behind counter (lime uniform & apron)
    addShopper({ x: -47.25, z: -12.35, rotY: Math.PI * 0.4, scale: 0.96, topMat: M.boostLime, pantsMat: M.clothBlack });
    addShopper({ x: -48.20, z: -12.55, rotY: Math.PI * 0.1, scale: 0.94, topMat: M.boostLime, pantsMat: M.clothBlack });

    // Foreground standing shopper beside Boost Juice (mirrors iconic dark-clad shopper at sx~29% in photo!)
    addShopper({ x: -45.35, z: -13.95, rotY: -Math.PI * 0.42, scale: 1.04, topMat: M.clothBlack, pantsMat: M.clothBlack, skinMat: M.skinToneA });

    // Lively Boost Juice shopper queue receding slightly behind (sx = 32%..48%, clear of counter logo & menu TVs!)
    addShopper({ x: -47.25, z: -14.15, rotY: Math.PI * 0.2, scale: 0.94, topMat: M.clothTerracotta, pantsMat: M.clothBlack, hasHijab: true, hijabMat: M.clothKhaki });
    addShopper({ x: -48.10, z: -14.42, rotY: Math.PI * 0.35, scale: 1.00, topMat: M.clothBlack, pantsMat: M.clothDenim, skinMat: M.skinToneB });
    addShopper({ x: -49.15, z: -14.78, rotY: -Math.PI * 0.15, scale: 0.97, topMat: M.clothOlive, pantsMat: M.clothBlack, hasBag: true, bagMat: M.clothKhaki });
    addShopper({ x: -49.95, z: -15.32, rotY: -Math.PI * 0.3, scale: 0.95, topMat: M.clothWhite, pantsMat: M.clothNavy, hasHijab: true, hijabMat: M.clothBlack });

    // Couple stepping out of AEON Bay 1 portal (mirrors photo couple at sx = 68%..74%!)
    addShopper({ x: -46.85, z: -20.12, rotY: Math.PI * 0.18, scale: 1.02, topMat: M.clothBlack, pantsMat: M.clothWhite, skinMat: M.skinToneB, hasBag: true, bagMat: M.clothKhaki });
    addShopper({ x: -46.22, z: -20.18, rotY: Math.PI * 0.12, scale: 0.94, topMat: M.clothBlack, pantsMat: M.clothWhite, skinMat: M.skinToneB });
    // Shopper stepping into right side of AEON Bay 1 near BUSINESS HOURS pier (sx ~ 89%!)
    addShopper({ x: -43.92, z: -20.85, rotY: Math.PI * 0.92, scale: 1.02, topMat: M.clothBlack, pantsMat: M.clothDenim, skinMat: M.skinToneA });
  }

  return { group };
}
