// ============================================================================
// POV-21 AAA HERO MODULE — 1F PROMENADE ESCALATOR ATRIUM VOID & SLATE-BLUE COLUMNS
// Round-30 Phase 2: 100% 360°-Cohesive Real Mall Architecture!
// Torn down: 8.8m dark-navy South corridor wall (ROAM-13), duplicate thin
// escalator cladding planes, fake floor balustrade/steps on solid floor, stray
// x=-34.6 column/mezzanine box, and uncollided mid-walkway standee.
// Kept & upgraded 360°:
//  1. All 4 real 1F Promenade 3D fluted white + 3-tier gloss slate-blue ombre
//     columns ((-7.5/-21.2, ±4.1)) w/ grounded contact AO
//  2. Double-sided geographically accurate hanging '1F' Promenade blade
//     (separate East- & West-facing arrow textures — zero backwards MRT arrow!)
//  3. Real perimeter 'TANGOO' fashion boutique (z <= -9.22) w/ 4 sculpted
//     LatheGeometry couture mannequins, draped resort dresses & track lights
//  4. Symmetrical North & South transverse dark-metal louvered ceiling soffits
//     + continuous glowing linear LED channels + white plaster soffit
//  5. Cohesive non-emissive satin elongated porcelain floor + pale washed-ash
//     timber shopfront borders along BOTH North & South 1F Promenade!
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['F217B'];
export const externalFullFacadeLots = ['F217B'];

function makeTexture(THREE, w, h, drawFn, repeatX = 1, repeatY = 1, isSignage = false) {
  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([220, 215, 206, 255]), 1, 1);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else {
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.anisotropy = 2;
  }
  tex.needsUpdate = true;
  return tex;
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  // Live store lookup for F217B/F217 so signage, blade & bounds stay 1:1 synchronized with ctx.STORES
  const heroStore = Array.isArray(ctx.STORES)
    ? ctx.STORES.find((s) => (s.lot === 'F217B' || s.lot === 'F217') && s.floor === 2)
    : null;
  const heroBrandName = (heroStore && heroStore.name ? String(heroStore.name).trim() : 'TANGOO').toUpperCase();
  const heroBrandSpaced = heroBrandName.length <= 10 ? heroBrandName.split('').join(' ') : heroBrandName;

  const root = new THREE.Group();
  root.name = 'POV21_Promenade1F_Hero';
  group.add(root);

  function addM(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root, renderOrder = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    if (renderOrder) m.renderOrder = renderOrder;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // PROCEDURAL HIGH-RES PBR CANVAS2D TEXTURES
  // ==========================================================================

  // 1. Fine 36-Flute Column White Shaft Texture
  const fluteWhiteTex = makeTexture(THREE, 512, 128, (c, w, h) => {
    const flutes = 36;
    const fw = w / flutes;
    for (let i = 0; i < flutes; i++) {
      const x0 = i * fw;
      const g = c.createLinearGradient(x0, 0, x0 + fw, 0);
      g.addColorStop(0.0, '#c0c8d2');
      g.addColorStop(0.15, '#e8edf2');
      g.addColorStop(0.38, '#ffffff');
      g.addColorStop(0.68, '#eef2f6');
      g.addColorStop(0.88, '#b8c1cc');
      g.addColorStop(1.0, '#cfd6df');
      c.fillStyle = g;
      c.fillRect(x0, 0, fw + 0.6, h);
    }
    const vg = c.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(20, 28, 38, 0.08)');
    vg.addColorStop(0.14, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(0.90, 'rgba(255, 255, 255, 0.0)');
    vg.addColorStop(1.0, 'rgba(15, 25, 38, 0.14)');
    c.fillStyle = vg;
    c.fillRect(0, 0, w, h);
  });

  // 2. Dual-Zone 3-Tier Gloss Ombre Fluted Collar Textures
  //    West/Mid Promenade (x = -21.2, -7.5): Slate-Teal/Blue Ombre
  //    East Promenade / New Wing Link (x = +5.5): Rose/Berry-Pink Ombre (2025 Walkthrough vid-04 verified)
  function makeFlutedOmbreTex(hiHex, midHex, loHex, grooveHex) {
    return makeTexture(THREE, 512, 128, (c, w, h) => {
      const flutes = 36;
      const fw = w / flutes;
      for (let i = 0; i < flutes; i++) {
        const x0 = i * fw;
        const g = c.createLinearGradient(x0, 0, x0 + fw, 0);
        g.addColorStop(0.0, grooveHex);
        g.addColorStop(0.16, midHex);
        g.addColorStop(0.38, hiHex);
        g.addColorStop(0.66, midHex);
        g.addColorStop(0.86, loHex);
        g.addColorStop(1.0, grooveHex);
        c.fillStyle = g;
        c.fillRect(x0, 0, fw + 0.6, h);
      }
      c.fillStyle = 'rgba(255,255,255,0.22)';
      c.fillRect(0, 0, w, 4);
      c.fillStyle = 'rgba(0,12,24,0.24)';
      c.fillRect(0, h - 5, w, 5);
    });
  }
  const blueTierTopTex = makeFlutedOmbreTex('#c0deeb', '#95bed2', '#6e98af', '#557d94');
  const blueTierMidTex = makeFlutedOmbreTex('#69a2be', '#3e7696', '#285874', '#1b4158');
  const blueTierBotTex = makeFlutedOmbreTex('#2a688c', '#154666', '#0b2e47', '#061e30');

  const roseTierTopTex = makeFlutedOmbreTex('#f5d0dc', '#df9eb2', '#c27991', '#a05872');
  const roseTierMidTex = makeFlutedOmbreTex('#dc8aa3', '#b85c79', '#943c59', '#732943');
  const roseTierBotTex = makeFlutedOmbreTex('#a84264', '#7e2544', '#5c1630', '#3f0c20');

  // 3. Double-Sided Geographically Accurate Overhead Slate-Blue '1F' Promenade Hanging Sign (1024x256)
  function makeProm1FSignTex(pills) {
    return makeTexture(THREE, 1024, 256, (c, w, h) => {
      const bgG = c.createLinearGradient(0, 0, w, h);
      bgG.addColorStop(0, '#5a768d');
      bgG.addColorStop(0.28, '#4c6b84');
      bgG.addColorStop(1, '#3f5f78');
      c.fillStyle = bgG;
      c.fillRect(0, 0, w, h);

      c.strokeStyle = '#c5e2f5';
      c.lineWidth = 6;
      c.strokeRect(5, 5, w - 10, h - 10);

      c.fillStyle = 'rgba(20, 42, 62, 0.28)';
      c.fillRect(10, 10, 212, h - 20);

      c.strokeStyle = '#eaf6ff';
      c.lineWidth = 5;
      c.lineCap = 'round';
      for (const wy of [44, 58]) {
        c.beginPath();
        c.moveTo(74, wy);
        c.bezierCurveTo(96, wy - 12, 114, wy + 12, 136, wy);
        c.bezierCurveTo(150, wy - 8, 160, wy + 4, 168, wy - 2);
        c.stroke();
      }

      c.fillStyle = '#e8f4fc';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 22px "Montserrat", "Inter", Arial, sans-serif';
      fitFillText(c, 'PROMENADE', 116, 94, 184);

      c.fillStyle = '#ffffff';
      c.font = '800 96px "Montserrat", "Inter", Arial, sans-serif';
      fitFillText(c, '1F', 116, 174, 184);

      for (const pl of pills) {
        const pG = c.createLinearGradient(pl.x, 22, pl.x, h - 22);
        pG.addColorStop(0, '#224661');
        pG.addColorStop(1, '#19354c');
        c.fillStyle = pG;
        roundRectPath(c, pl.x, 24, pl.w, h - 48, 18);
        c.fill();
        c.strokeStyle = 'rgba(186, 224, 248, 0.45)';
        c.lineWidth = 3;
        c.stroke();

        c.strokeStyle = 'rgba(200, 232, 250, 0.28)';
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(pl.x + 20, h * 0.5);
        c.lineTo(pl.x + pl.w - 20, h * 0.5);
        c.stroke();

        const tx = pl.x + 24;
        const maxPillW = Math.min(pl.w - 48, Math.max(120, Math.floor(w * 0.92 - tx)));
        c.fillStyle = '#ffffff';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.font = '700 28px "Inter", "Segoe UI", Arial, sans-serif';
        fitFillText(c, pl.top, tx, h * 0.31, maxPillW);
        c.fillStyle = '#e0f2fe';
        c.font = '600 23px "Inter", "Segoe UI", Arial, sans-serif';
        fitFillText(c, pl.bot, tx, h * 0.69, maxPillW);
      }
    }, 1, 1, true);
  }
  // East-facing side (seen walking West -X in POV-21: straight ahead = Centre Court/1UE/MRT, right = North Toilet/Lift!)
  const prom1FSignEastTex = makeProm1FSignTex([
    { x: 242, w: 374, top: '↑  1 Utama E  •  MRT', bot: '↑  Centre Court  •  AEON' },
    { x: 632, w: 374, top: '→  Toilet  •  Lift', bot: '←  Escalator  •  2F' }
  ]);
  // West-facing side (seen walking East +X: straight ahead = Rainforest/Oval, left = North Toilet/Lift!)
  const prom1FSignWestTex = makeProm1FSignTex([
    { x: 242, w: 374, top: '←  Toilet  •  Lift', bot: `←  ${heroBrandName}  •  CU` },
    { x: 632, w: 374, top: '↑  Rainforest  •  Oval', bot: '↑  Highstreet  •  Parkson' }
  ]);
  // South walkway companion blade (z = +6.65): geographically mirrored left/right arrows!
  const prom1FSouthEastTex = makeProm1FSignTex([
    { x: 242, w: 374, top: '↑  1 Utama E  •  MRT', bot: '↑  Centre Court  •  AEON' },
    { x: 632, w: 374, top: '→  Escalator  •  2F', bot: '←  Makii Makii  •  DRUM' }
  ]);
  const prom1FSouthWestTex = makeProm1FSignTex([
    { x: 242, w: 374, top: '←  Escalator  •  2F', bot: '→  Sun Paradise  •  ONECARD' },
    { x: 632, w: 374, top: '↑  Rainforest  •  Oval', bot: '↑  Highstreet  •  Parkson' }
  ]);

  // 4. Sleek Frameless Glossy Matte-Black Backlit Boutique Lightbox (1024x512 Hi-DPI, >= 8% margin!)
  const tangooSignTex = makeTexture(THREE, 1024, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#181a1f');
    g.addColorStop(0.5, '#0d0f13');
    g.addColorStop(1, '#07080a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    const sheen = c.createLinearGradient(0, 0, w * 0.7, h * 0.42);
    sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.0)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h * 0.48);

    c.strokeStyle = '#484f5b';
    c.lineWidth = 8;
    c.strokeRect(12, 12, w - 24, h - 24);
    c.strokeStyle = 'rgba(255,255,255,0.16)';
    c.lineWidth = 2;
    c.strokeRect(22, 22, w - 44, h - 44);

    c.save();
    c.shadowColor = 'rgba(255, 252, 242, 0.92)';
    c.shadowBlur = 32;
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 208px "Montserrat", "Impact", "Arial Narrow", sans-serif';
    fitFillText(c, heroBrandName, w * 0.5, h * 0.51, w * 0.82);
    c.restore();
  }, 1, 1, true);

  // 4B. Minimalist Architectural Matte-Cream Upper Fascia Plaque (1024x224 -> 4.57:1 matches 3.85x0.84m!)
  const tangooUpperFasciaTex = makeTexture(THREE, 1024, 224, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#eeebe3');
    g.addColorStop(0.5, '#e5e0d7');
    g.addColorStop(1, '#dbd5cb');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    c.fillStyle = 'rgba(255, 255, 255, 0.50)';
    c.fillRect(0, 0, w, 5);
    c.fillStyle = 'rgba(120, 114, 104, 0.30)';
    c.fillRect(0, h - 6, w, 6);

    c.save();
    c.shadowColor = 'rgba(20, 22, 28, 0.16)';
    c.shadowOffsetY = 4;
    c.shadowBlur = 6;
    c.fillStyle = '#181a1f';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 92px "Montserrat", "Inter", Arial, sans-serif';
    fitFillText(c, heroBrandSpaced, w * 0.5, h * 0.52, w * 0.76);
    c.restore();
  }, 1, 1, true);

  // 4C. Framed Editorial Resort Lookbook Poster for Boutique Inner Pier (512x640 Hi-DPI)
  const lookbookPosterTex = makeTexture(THREE, 512, 640, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f7f1e7');
    bg.addColorStop(0.55, '#ede4d5');
    bg.addColorStop(1.0, '#dfd4c1');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Warm arched gallery backdrop
    const archG = c.createLinearGradient(0, 96, 0, 490);
    archG.addColorStop(0, '#d8c5ad');
    archG.addColorStop(1, '#c5ad90');
    c.fillStyle = archG;
    c.beginPath();
    c.arc(w * 0.5, 224, 148, Math.PI, 0);
    c.lineTo(w * 0.5 + 148, 488);
    c.lineTo(w * 0.5 - 148, 488);
    c.closePath();
    c.fill();

    // Stylized resort couture silhouette
    c.fillStyle = '#1b1d24';
    c.beginPath();
    c.arc(w * 0.5, 198, 26, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.moveTo(w * 0.5 - 30, 232);
    c.lineTo(w * 0.5 + 30, 232);
    c.lineTo(w * 0.5 + 18, 304);
    c.lineTo(w * 0.5 + 88, 476);
    c.lineTo(w * 0.5 - 88, 476);
    c.lineTo(w * 0.5 - 18, 304);
    c.closePath();
    c.fill();

    // Accent gold sash & sunhat brim
    c.fillStyle = '#d4af37';
    c.fillRect(w * 0.5 - 24, 298, 48, 9);
    c.fillStyle = '#2a241f';
    c.beginPath();
    c.ellipse(w * 0.5 + 4, 182, 62, 13, -0.14, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#c9a66b';
    c.lineWidth = 4;
    c.strokeRect(22, 22, w - 44, h - 44);

    c.fillStyle = '#1c1917';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 26px "Montserrat", "Inter", sans-serif';
    fitFillText(c, heroBrandSpaced, w * 0.5, 62, w * 0.80);

    c.fillStyle = '#574c40';
    c.font = 'italic 600 32px Georgia, serif';
    fitFillText(c, 'Resort Collection', w * 0.5, 536, w * 0.80);

    c.fillStyle = '#8b6a44';
    c.font = '700 18px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'NEW ARRIVALS  •  1F PROMENADE', w * 0.5, 580, w * 0.80);
  }, 1, 1, true);

  // 5. Bright Off-White Painted Boutique Brick Wall with Warm Track-Spotlight Scallops (512x512)
  const whiteBrickTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#f2ede4';
    c.fillRect(0, 0, w, h);

    const rows = 20;
    const cols = 6;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tone = 241 + ((r * 11 + col * 7) % 7) - 3;
        c.fillStyle = `rgb(${tone}, ${tone - 3}, ${tone - 9})`;
        c.fillRect(col * cW + xOff + 2, r * rH + 2, cW - 4, rH - 4);
      }
    }

    for (const sx of [w * 0.18, w * 0.48, w * 0.78]) {
      const sg = c.createRadialGradient(sx, h * 0.16, 10, sx, h * 0.34, 170);
      sg.addColorStop(0.0, 'rgba(255, 250, 232, 0.85)');
      sg.addColorStop(0.45, 'rgba(255, 240, 208, 0.42)');
      sg.addColorStop(1.0, 'rgba(255, 238, 202, 0.0)');
      c.fillStyle = sg;
      c.fillRect(0, 0, w, h);
    }

    const topG = c.createLinearGradient(0, 0, 0, h * 0.14);
    topG.addColorStop(0, 'rgba(130, 118, 102, 0.22)');
    topG.addColorStop(1, 'rgba(130, 118, 102, 0.0)');
    c.fillStyle = topG;
    c.fillRect(0, 0, w, h * 0.14);
  });

  // 6. Illuminated TANGOO Boutique Interior Depth Backdrop for Glass Vitrine (1024x512)
  const vitrineBackdropTex = makeTexture(THREE, 1024, 512, (c, w, h) => {
    const wallG = c.createLinearGradient(0, 0, 0, h);
    wallG.addColorStop(0.0, '#ede7dc');
    wallG.addColorStop(0.18, '#faf6ee');
    wallG.addColorStop(0.78, '#f1ebe0');
    wallG.addColorStop(1.0, '#e3dbd0');
    c.fillStyle = wallG;
    c.fillRect(0, 0, w, h);

    c.fillStyle = 'rgba(195, 185, 170, 0.18)';
    for (let y = 24; y < h * 0.82; y += 22) {
      c.fillRect(0, y, w, 1.5);
    }

    const bays = [
      { x: 48, bw: 280, pal: ['#1e222a', '#d8c9b8', '#9a2835', '#f5efe6', '#334e5e'] },
      { x: 372, bw: 280, pal: ['#f4ede2', '#262b33', '#c87058', '#e8dcc8', '#23423a'] },
      { x: 696, bw: 280, pal: ['#222730', '#d4a68e', '#f2eae0', '#8f2532', '#3c5a70'] }
    ];
    for (const bay of bays) {
      const ng = c.createLinearGradient(bay.x, 48, bay.x, 420);
      ng.addColorStop(0.0, '#fff9eb');
      ng.addColorStop(0.22, '#faf3e6');
      ng.addColorStop(1.0, '#e6ded2');
      c.fillStyle = ng;
      c.fillRect(bay.x, 54, bay.bw, 376);

      const glow = c.createRadialGradient(bay.x + bay.bw * 0.5, 68, 12, bay.x + bay.bw * 0.5, 130, 160);
      glow.addColorStop(0.0, 'rgba(255, 248, 224, 0.90)');
      glow.addColorStop(1.0, 'rgba(255, 245, 215, 0.0)');
      c.fillStyle = glow;
      c.fillRect(bay.x, 54, bay.bw, 220);

      c.fillStyle = '#c9b496';
      c.fillRect(bay.x + 12, 118, bay.bw - 24, 10);
      for (let s = 0; s < 3; s++) {
        c.fillStyle = bay.pal[s % bay.pal.length];
        roundRectPath(c, bay.x + 28 + s * 82, 86, 56, 30, 4);
        c.fill();
      }
      c.fillStyle = '#24272e';
      c.fillRect(bay.x + 16, 172, bay.bw - 32, 6);

      const gW = (bay.bw - 52) / bay.pal.length;
      bay.pal.forEach((col, gi) => {
        const gx = bay.x + 26 + gi * gW;
        const gH = 165 + (gi % 3) * 18;
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(gx + 6, 180);
        c.lineTo(gx + gW - 8, 180);
        c.lineTo(gx + gW - 2, 180 + gH);
        c.lineTo(gx, 180 + gH);
        c.closePath();
        c.fill();
        c.fillStyle = 'rgba(0,0,0,0.14)';
        c.fillRect(gx + gW * 0.45, 182, 4, gH - 4);
      });

      c.fillStyle = '#d8cec0';
      c.fillRect(bay.x, 422, bay.bw, 20);
      c.strokeStyle = '#cbc3b6';
      c.lineWidth = 3;
      c.strokeRect(bay.x, 54, bay.bw, 388);
    }

    c.fillStyle = '#ede6da';
    c.fillRect(0, 444, w, h - 444);
  });

  // 7. Painterly Resort Floral Fabric Texture for Sculpted 3D Draped Dresses
  function makeDressFabricTex(baseHex, bloom1, bloom2, leafHex) {
    return makeTexture(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = baseHex;
      c.fillRect(0, 0, w, h);

      for (let x = 0; x < w; x += 28) {
        const pg = c.createLinearGradient(x, 0, x + 28, 0);
        pg.addColorStop(0.0, 'rgba(0,0,0,0.22)');
        pg.addColorStop(0.35, 'rgba(255,255,255,0.08)');
        pg.addColorStop(0.75, 'rgba(0,0,0,0.04)');
        pg.addColorStop(1.0, 'rgba(0,0,0,0.20)');
        c.fillStyle = pg;
        c.fillRect(x, 0, 28, h);
      }

      for (let i = 0; i < 24; i++) {
        const px = ((i * 53 + 19) % (w - 28)) + 14;
        const py = ((i * 71 + 23) % (h - 28)) + 14;
        c.fillStyle = leafHex;
        c.beginPath();
        c.ellipse(px - 8, py + 6, 9, 4, -0.5, 0, Math.PI * 2);
        c.ellipse(px + 9, py - 5, 8, 3.5, 0.6, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = i % 2 === 0 ? bloom1 : bloom2;
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2 + i * 0.3;
          c.beginPath();
          c.ellipse(px + Math.cos(a) * 6, py + Math.sin(a) * 6, 5.5, 3.5, a, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = '#fde68a';
        c.beginPath();
        c.arc(px, py, 2.5, 0, Math.PI * 2);
        c.fill();
      }
    });
  }
  const dressFabricMats = [
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#9f1d28', '#fbd6a8', '#f472b6', '#23533a'), roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#f2eae0', '#d94848', '#2c5b78', '#3c7a57'), roughness: 0.54, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#1d324a', '#f2b866', '#ec6255', '#2c6853'), roughness: 0.52, metalness: 0.06, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#cf5f3c', '#fff3dc', '#f6c453', '#1f523e'), roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#214d40', '#f6d27a', '#f27c62', '#84cc16'), roughness: 0.54, metalness: 0.05, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ map: makeDressFabricTex('#1b1d24', '#e5c17d', '#e05757', '#35664c'), roughness: 0.48, metalness: 0.08, side: THREE.DoubleSide })
  ];

  // 8. Satin-Reflective Warm Elongated Running-Bond Porcelain Floor Texture (0 emissive -> zero whiteout!)
  const satinPorcelainTex = makeTexture(THREE, 1024, 1024, (c, w, h) => {
    c.fillStyle = '#d6cec0';
    c.fillRect(0, 0, w, h);

    const rows = 14;
    const cols = 4;
    const rH = h / rows;
    const cW = w / cols;
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = -1; col <= cols; col++) {
        const delta = ((r * 13 + col * 19 + 41) % 9) - 4;
        const rr = 214 + delta;
        const gg = 207 + delta;
        const bb = 195 + delta;
        c.fillStyle = `rgb(${rr}, ${gg}, ${bb})`;
        c.fillRect(col * cW + xOff + 2, r * rH + 2, cW - 4, rH - 4);
      }
      c.fillStyle = 'rgba(138, 129, 114, 0.68)';
      c.fillRect(0, r * rH, w, 2.4);
    }
    c.fillStyle = 'rgba(142, 133, 118, 0.55)';
    for (let r = 0; r < rows; r++) {
      const xOff = (r % 2) * (cW * 0.5);
      for (let col = 0; col <= cols; col++) {
        c.fillRect(col * cW + xOff, r * rH, 2.2, rH);
      }
    }

    const ledRefl = c.createLinearGradient(0, h * 0.02, 0, h * 0.42);
    ledRefl.addColorStop(0.0, 'rgba(255, 248, 232, 0.24)');
    ledRefl.addColorStop(0.28, 'rgba(255, 253, 246, 0.58)');
    ledRefl.addColorStop(0.50, 'rgba(255, 251, 242, 0.34)');
    ledRefl.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    c.fillStyle = ledRefl;
    c.fillRect(0, 0, w, h * 0.44);

    // Subtle overhead warm corridor sheen + cool slate-blue column reflection band along void rim
    const midRefl = c.createLinearGradient(0, h * 0.40, 0, h * 0.98);
    midRefl.addColorStop(0.0, 'rgba(68, 74, 84, 0.12)');
    midRefl.addColorStop(0.45, 'rgba(255, 254, 248, 0.28)');
    midRefl.addColorStop(0.80, 'rgba(52, 96, 128, 0.16)');
    midRefl.addColorStop(1.0, 'rgba(26, 58, 86, 0.22)');
    c.fillStyle = midRefl;
    c.fillRect(0, h * 0.40, w, h * 0.58);
  }, 5.5, 1.0);

  // 9. Narrow Pale Washed-Ash Timber Shopfront Border Texture
  const paleTimberTex = makeTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#d3cbbd';
    c.fillRect(0, 0, w, h);
    const strips = 10;
    const sH = h / strips;
    for (let i = 0; i < strips; i++) {
      const y0 = i * sH;
      const sh = ((i * 7 + 3) % 5) * 3 - 6;
      c.fillStyle = `rgb(${208 + sh}, ${199 + sh}, ${184 + sh})`;
      c.fillRect(0, y0 + 1.2, w, sH - 2.4);

      c.strokeStyle = 'rgba(142, 130, 114, 0.28)';
      c.lineWidth = 1.2;
      for (let g = 0; g < 4; g++) {
        const gy = y0 + 8 + g * (sH * 0.22);
        c.beginPath();
        c.moveTo(0, gy);
        c.bezierCurveTo(w * 0.35, gy + 2.5, w * 0.7, gy - 2.5, w, gy);
        c.stroke();
      }
      const jx = ((i * 173 + 90) % (w - 60)) + 30;
      c.fillStyle = 'rgba(138, 126, 110, 0.48)';
      c.fillRect(jx, y0, 2, sH);
      c.fillRect(0, y0, w, 1.6);
    }
  }, 7.0, 1.0);

  // 10. Editorial 'Spring' Illuminated Mall Promo Standee Texture (512x1024 Hi-DPI)
  const standeeTex = makeTexture(THREE, 512, 1024, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fff5f7');
    bg.addColorStop(0.28, '#ffffff');
    bg.addColorStop(0.76, '#fbf8f4');
    bg.addColorStop(1.0, '#f1ebe2');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const petals = [
      [52, 64, 32, '#fbcfe8'], [96, 44, 24, '#f9a8d4'], [136, 68, 18, '#fce7f3'],
      [452, 72, 30, '#fbcfe8'], [408, 48, 22, '#f9a8d4'], [368, 76, 16, '#fce7f3']
    ];
    for (const [px, py, pr, col] of petals) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(px, py, pr, 0, Math.PI * 2);
      c.fill();
    }

    c.fillStyle = '#9d174d';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 700 92px Georgia, serif';
    fitFillText(c, 'Spring', w * 0.5, 168, w * 0.82);
    c.fillStyle = '#be185d';
    c.font = '700 36px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'BEAUTY & STYLE', w * 0.5, 244, w * 0.82);

    const cards = [
      { x: 40, y: 300, cw: 204, ch: 244, tint: '#fdf2f8', bottle: '#d97706', cap: '#92400e', lbl: 'ELIXIR' },
      { x: 268, y: 300, cw: 204, ch: 244, tint: '#f0f9ff', bottle: '#be123c', cap: '#18181b', lbl: 'ROSE' },
      { x: 40, y: 572, cw: 204, ch: 244, tint: '#fefce8', bottle: '#0f766e', cap: '#d4af37', lbl: 'SERUM' },
      { x: 268, y: 572, cw: 204, ch: 244, tint: '#f5f3ff', bottle: '#1e3a5f', cap: '#cbd5e1', lbl: 'BLOOM' }
    ];
    for (const cd of cards) {
      c.fillStyle = cd.tint;
      roundRectPath(c, cd.x, cd.y, cd.cw, cd.ch, 20);
      c.fill();
      c.strokeStyle = 'rgba(180, 165, 150, 0.38)';
      c.lineWidth = 3;
      c.stroke();
      const bx = cd.x + cd.cw * 0.5;
      const by = cd.y + 124;
      const bg2 = c.createLinearGradient(bx - 36, by - 52, bx + 36, by + 52);
      bg2.addColorStop(0, '#ffffff');
      bg2.addColorStop(0.28, cd.bottle);
      bg2.addColorStop(1, '#111827');
      c.fillStyle = bg2;
      roundRectPath(c, bx - 36, by - 48, 72, 104, 12);
      c.fill();
      c.fillStyle = cd.cap;
      roundRectPath(c, bx - 18, by - 80, 36, 32, 6);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,0.90)';
      c.fillRect(bx - 24, by - 16, 48, 36);
      c.fillStyle = '#334155';
      c.font = '700 22px "Inter", Arial, sans-serif';
      fitFillText(c, cd.lbl, bx, cd.y + 212, cd.cw - 32);
    }

    const banG = c.createLinearGradient(40, 856, 472, 960);
    banG.addColorStop(0, '#f59e0b');
    banG.addColorStop(1, '#d97706');
    c.fillStyle = banG;
    roundRectPath(c, 40, 856, w - 80, 104, 24);
    c.fill();
    c.fillStyle = '#ffffff';
    c.font = '800 38px "Montserrat", Arial, sans-serif';
    fitFillText(c, 'BUY 2 SAVE 20%', w * 0.5, 910, 384);
  }, 1, 1, true);

  // 11. Grounded Contact AO Shadow Texture
  const aoTex = makeTexture(THREE, 256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.06, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(8, 12, 20, 0.72)');
    g.addColorStop(0.32, 'rgba(8, 12, 20, 0.48)');
    g.addColorStop(0.62, 'rgba(10, 14, 22, 0.18)');
    g.addColorStop(1.0, 'rgba(10, 14, 22, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Standard PBR, zero transmission overhead)
  // ==========================================================================
  const colWhiteMat = new THREE.MeshStandardMaterial({ color: '#f2f4f7', map: fluteWhiteTex, roughness: 0.34, metalness: 0.06 });
  const colBlueTopMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: blueTierTopTex, roughness: 0.22, metalness: 0.14 });
  const colBlueMidMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: blueTierMidTex, roughness: 0.20, metalness: 0.16 });
  const colBlueBotMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: blueTierBotTex, roughness: 0.18, metalness: 0.18 });
  const colRoseTopMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: roseTierTopTex, roughness: 0.22, metalness: 0.12 });
  const colRoseMidMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: roseTierMidTex, roughness: 0.20, metalness: 0.14 });
  const colRoseBotMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: roseTierBotTex, roughness: 0.18, metalness: 0.16 });
  const plinthDarkMat = new THREE.MeshStandardMaterial({ color: '#171d24', roughness: 0.28, metalness: 0.58 });
  const revealSilverMat = new THREE.MeshStandardMaterial({ color: '#cfd7e0', roughness: 0.20, metalness: 0.86 });
  const chromeHandrailMat = new THREE.MeshStandardMaterial({ color: '#e8eef5', roughness: 0.16, metalness: 0.90 });
  const vitrineGlassMat = new THREE.MeshStandardMaterial({
    color: '#e4f0f4',
    roughness: 0.06,
    metalness: 0.18,
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#6e969c',
    roughness: 0.16,
    metalness: 0.45,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({ color: '#14161b', roughness: 0.40, metalness: 0.36 });
  const darkLouverFinMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.36, metalness: 0.52 });
  const darkPlenumMat = new THREE.MeshStandardMaterial({ color: '#13161b', roughness: 0.66, metalness: 0.18 });
  const whiteSoffitMat = new THREE.MeshStandardMaterial({ color: '#dad6ce', roughness: 0.52, metalness: 0.03 });
  const linearLedGlowMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fffdf5', emissiveIntensity: 1.48, roughness: 0.15 });
  const warmTroughGlowMat = new THREE.MeshStandardMaterial({ color: '#f5f1e8', emissive: '#fff6e2', emissiveIntensity: 0.88, roughness: 0.24 });
  const signBacklitTrimMat = new THREE.MeshStandardMaterial({ color: '#cce6f8', emissive: '#9ad4f5', emissiveIntensity: 0.82, roughness: 0.24 });
  const prom1FSignEastMat = new THREE.MeshStandardMaterial({ map: prom1FSignEastTex, emissive: '#d6ecfb', emissiveMap: prom1FSignEastTex, emissiveIntensity: 0.36, roughness: 0.24, metalness: 0.08 });
  const prom1FSignWestMat = new THREE.MeshStandardMaterial({ map: prom1FSignWestTex, emissive: '#d6ecfb', emissiveMap: prom1FSignWestTex, emissiveIntensity: 0.36, roughness: 0.24, metalness: 0.08 });
  const prom1FSouthEastMat = new THREE.MeshStandardMaterial({ map: prom1FSouthEastTex, emissive: '#d6ecfb', emissiveMap: prom1FSouthEastTex, emissiveIntensity: 0.36, roughness: 0.24, metalness: 0.08 });
  const prom1FSouthWestMat = new THREE.MeshStandardMaterial({ map: prom1FSouthWestTex, emissive: '#d6ecfb', emissiveMap: prom1FSouthWestTex, emissiveIntensity: 0.36, roughness: 0.24, metalness: 0.08 });
  const tangooSignMat = new THREE.MeshStandardMaterial({ map: tangooSignTex, emissive: '#fffef8', emissiveMap: tangooSignTex, emissiveIntensity: 0.72, roughness: 0.18, metalness: 0.12 });
  const tangooUpperFasciaMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: tangooUpperFasciaTex, roughness: 0.42, metalness: 0.04 });
  const lookbookPosterMat = new THREE.MeshStandardMaterial({ color: '#f5f1ea', map: lookbookPosterTex, emissive: '#fff8ec', emissiveMap: lookbookPosterTex, emissiveIntensity: 0.12, roughness: 0.34, metalness: 0.04 });
  const travertinePlinthMat = new THREE.MeshStandardMaterial({ color: '#e6dfd4', roughness: 0.34, metalness: 0.05 });
  const warmOakShelfMat = new THREE.MeshStandardMaterial({ color: '#b89268', roughness: 0.46, metalness: 0.06 });
  const whiteBrickMat = new THREE.MeshStandardMaterial({ color: '#dad4c8', map: whiteBrickTex, emissive: '#f5ebd8', emissiveMap: whiteBrickTex, emissiveIntensity: 0.08, roughness: 0.56, metalness: 0.02 });
  const vitrineBackdropMat = new THREE.MeshStandardMaterial({ color: '#dcd6ca', map: vitrineBackdropTex, emissive: '#f5ecd8', emissiveMap: vitrineBackdropTex, emissiveIntensity: 0.10, roughness: 0.48, metalness: 0.02 });
  const boutiqueFloorMat = new THREE.MeshStandardMaterial({ color: '#d8d0c4', roughness: 0.22, metalness: 0.04 });
  const mannequinGlossMat = new THREE.MeshStandardMaterial({ color: '#f0eee9', roughness: 0.22, metalness: 0.06 });
  const mannequinIvoryMat = new THREE.MeshStandardMaterial({ color: '#e6dcd0', roughness: 0.32, metalness: 0.04 });
  const gownBlackMat = new THREE.MeshStandardMaterial({ color: '#14151a', roughness: 0.42, metalness: 0.08, side: THREE.DoubleSide });
  const sequinGreyMat = new THREE.MeshStandardMaterial({ color: '#7c8796', roughness: 0.24, metalness: 0.52 });
  const ivoryDressMat = new THREE.MeshStandardMaterial({ color: '#e6ded1', roughness: 0.46, metalness: 0.04, side: THREE.DoubleSide });
  const walnutWoodMat = new THREE.MeshStandardMaterial({ color: '#5a3a22', roughness: 0.38, metalness: 0.08 });
  const goldNecklaceMat = new THREE.MeshStandardMaterial({ color: '#dcb75e', roughness: 0.22, metalness: 0.84 });
  const taupeBagMat = new THREE.MeshStandardMaterial({ color: '#bfb4a6', roughness: 0.36, metalness: 0.08 });
  const satinPorcelainMat = new THREE.MeshStandardMaterial({ color: '#dfd8cb', map: satinPorcelainTex, roughness: 0.20, metalness: 0.12, envMapIntensity: 0.80 });
  const paleTimberMat = new THREE.MeshStandardMaterial({ color: '#d8d0c2', map: paleTimberTex, roughness: 0.24, metalness: 0.06 });
  const standeeMat = new THREE.MeshStandardMaterial({ color: '#ddd9d2', map: standeeTex, emissive: '#f5ecee', emissiveMap: standeeTex, emissiveIntensity: 0.12, roughness: 0.28 });
  const aoMat = new THREE.MeshStandardMaterial({ map: aoTex, transparent: true, opacity: 0.92, depthWrite: false, roughness: 1.0, metalness: 0.0 });

  // ==========================================================================
  // LAYER 1: ALL 6 REAL 1F PROMENADE 3D FLUTED WHITE COLUMNS WITH DUAL-ZONE
  //          3-TIER GLOSS OMBRE COLLARS & GROUNDED AO (360° SYMMETRY!)
  //          - West/Mid Promenade (x = -21.2, -7.5): Slate-Teal/Blue Ombre
  //          - East New Wing Link (x = +5.5): Rose/Berry-Pink Ombre (vid-04)
  // ==========================================================================
  {
    const colSpecs = [
      { x: -7.5, z: -4.1, ribs: 24, aoR: 1.12, zone: 'slate' },
      { x: -21.2, z: -4.1, ribs: 16, aoR: 1.00, zone: 'slate' },
      { x: -7.5, z: 4.1, ribs: 16, aoR: 1.04, zone: 'slate' },
      { x: -21.2, z: 4.1, ribs: 16, aoR: 1.00, zone: 'slate' },
      { x: 5.5, z: -4.1, ribs: 16, aoR: 1.04, zone: 'rose' },
      { x: 5.5, z: 4.1, ribs: 16, aoR: 1.04, zone: 'rose' }
    ];

    const colTopY = y1F + 5.35;
    const whiteH = colTopY - (y1F + 1.48);
    const whiteCy = y1F + 1.48 + whiteH * 0.5;

    const whiteCoreGeo = new THREE.CylinderGeometry(0.464, 0.464, whiteH, 24, 1, true);
    const tierCoreGeo = new THREE.CylinderGeometry(0.466, 0.466, 0.455, 24, 1, true);
    const tierBotCoreGeo = new THREE.CylinderGeometry(0.466, 0.466, 0.47, 24, 1, true);
    const plinthRingGeo = new THREE.CylinderGeometry(0.448, 0.454, 0.085, 20, 1, true);
    const baseTrimRingGeo = new THREE.CylinderGeometry(0.468, 0.468, 0.016, 24, 1, true);
    const revealRingGeo = new THREE.CylinderGeometry(0.474, 0.474, 0.018, 24, 1, true);
    const capCollarGeo = new THREE.CylinderGeometry(0.505, 0.495, 0.10, 20);
    const whiteRibGeo = new THREE.CylinderGeometry(0.017, 0.017, whiteH, 4, 1, true);
    const tierRibGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.455, 4, 1, true);
    const tierBotRibGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.47, 4, 1, true);
    const aoDiscGeo = new THREE.PlaneGeometry(2.0, 2.0);

    for (const cs of colSpecs) {
      const ao = addM(aoDiscGeo, aoMat, cs.x, y1F + 0.033, cs.z, -Math.PI / 2, 0, 0, root, 4);
      ao.scale.set(cs.aoR, cs.aoR, 1);

      addM(plinthRingGeo, plinthDarkMat, cs.x, y1F + 0.042, cs.z);
      addM(baseTrimRingGeo, revealSilverMat, cs.x, y1F + 0.088, cs.z);

      const isRose = cs.zone === 'rose';
      const tiers = [
        { y: y1F + 0.32, geo: tierBotCoreGeo, ribGeo: tierBotRibGeo, mat: isRose ? colRoseBotMat : colBlueBotMat },
        { y: y1F + 0.785, geo: tierCoreGeo, ribGeo: tierRibGeo, mat: isRose ? colRoseMidMat : colBlueMidMat },
        { y: y1F + 1.245, geo: tierCoreGeo, ribGeo: tierRibGeo, mat: isRose ? colRoseTopMat : colBlueTopMat }
      ];
      for (const t of tiers) {
        addM(t.geo, t.mat, cs.x, t.y, cs.z);
        for (let fi = 0; fi < cs.ribs; fi++) {
          const ang = (fi / cs.ribs) * Math.PI * 2;
          addM(t.ribGeo, t.mat, cs.x + Math.cos(ang) * 0.468, t.y, cs.z + Math.sin(ang) * 0.468);
        }
      }

      for (const ry of [y1F + 0.556, y1F + 1.015, y1F + 1.478]) {
        addM(revealRingGeo, revealSilverMat, cs.x, ry, cs.z);
      }

      addM(whiteCoreGeo, colWhiteMat, cs.x, whiteCy, cs.z);
      for (let fi = 0; fi < cs.ribs; fi++) {
        const ang = (fi / cs.ribs) * Math.PI * 2;
        addM(whiteRibGeo, colWhiteMat, cs.x + Math.cos(ang) * 0.466, whiteCy, cs.z + Math.sin(ang) * 0.466);
      }

      addM(capCollarGeo, whiteSoffitMat, cs.x, colTopY - 0.02, cs.z);
      addM(revealRingGeo, plinthDarkMat, cs.x, colTopY - 0.08, cs.z);
    }
  }

  // ==========================================================================
  // LAYER 2: DOUBLE-SIDED GEOGRAPHICALLY ACCURATE OVERHEAD BACKLIT SLATE-BLUE
  //          HANGING '1F' PROMENADE DIRECTIONAL BLADES (North z=-6.65 & South z=+6.65)
  // ==========================================================================
  {
    const sy = y1F + 4.05;
    const sw = 2.55;
    const sh = 0.58;
    const sd = 0.11;
    const signGeo = new THREE.BoxGeometry(sw, sh, sd);
    const trimGeo = new THREE.BoxGeometry(sd + 0.02, 0.024, sw + 0.02);
    const bracketGeo = new THREE.BoxGeometry(sd + 0.03, 0.045, 0.09);
    const rodTop = y1F + 5.33;
    const rodBot = sy + sh * 0.5 + 0.02;
    const rodH = rodTop - rodBot;
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8, 1, true);
    const escGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.024, 10);

    const bladeSpecs = [
      { sx: -14.6, sz: -6.65, eastMat: prom1FSignEastMat, westMat: prom1FSignWestMat },
      { sx: -10.4, sz: +6.65, eastMat: prom1FSouthEastMat, westMat: prom1FSouthWestMat }
    ];

    for (const b of bladeSpecs) {
      // With rotY = +PI/2: local +Z (mat index 4) faces East (+X, seen walking West), local -Z (mat index 5) faces West (-X)!
      const signBoard = new THREE.Mesh(
        signGeo,
        [revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat, b.eastMat, b.westMat]
      );
      signBoard.position.set(b.sx, sy, b.sz);
      signBoard.rotation.set(0, Math.PI / 2, 0);
      signBoard.castShadow = false;
      signBoard.receiveShadow = false;
      root.add(signBoard);

      addM(trimGeo, signBacklitTrimMat, b.sx, sy + sh * 0.5 + 0.012, b.sz);
      addM(trimGeo, signBacklitTrimMat, b.sx, sy - sh * 0.5 - 0.012, b.sz);

      for (const dz of [-0.88, 0.88]) {
        addM(bracketGeo, revealSilverMat, b.sx, rodBot + 0.01, b.sz + dz);
        addM(rodGeo, chromeHandrailMat, b.sx, rodBot + rodH * 0.5, b.sz + dz);
        addM(escGeo, revealSilverMat, b.sx, rodTop - 0.01, b.sz + dz);
      }
    }
  }

  // ==========================================================================
  // LAYER 3: FULL-FACADE 'TANGOO' FASHION BOUTIQUE (externalFullFacadeLots)
  //          Dynamically aligned 1:1 to live F217B bounds ([-12.92 .. -3.32],
  //          w = 9.60m) — East half = foreground-right open brick entrance,
  //          West half = frameless glass vitrine, sealed full-height to 17.35m!
  //          ZERO straddling into F216 CLARKS West or F217A RIP CURL East!
  // ==========================================================================
  {
    const tangooStore = heroStore;
    const lotCx = tangooStore ? tangooStore.x : -8.12;
    const lotW = tangooStore ? tangooStore.width : 9.60;
    const lotXMin = lotCx - lotW * 0.5; // -12.92
    const lotXMax = lotCx + lotW * 0.5; // -3.32
    const sealXMin = lotXMin - 0.05;    // -12.97 (seals midpoint of 0.12m gap cleanly)
    const sealXMax = lotXMax + 0.05;    // -3.27
    const sealW = sealXMax - sealXMin;  // 9.70
    const sealCx = (sealXMin + sealXMax) * 0.5;

    const eaveH = 3.66;
    const fullH = 5.36; // Seals flush into raised 17.35m soffit (ZERO gap above fascia!)
    const upperH = fullH - eaveH; // 1.70m

    // Partition pier dividing East open entrance bay (foreground-right) from West glass vitrine
    const divX = lotXMax - 4.65; // -7.97 (matches R31-Final -7.98 hero blade anchor!)
    const eastInnerXMax = sealXMax - 0.30; // -3.57
    const eastInnerXMin = divX + 0.21;     // -7.76
    const eastBayW = eastInnerXMax - eastInnerXMin; // 4.19
    const eastBayCx = (eastInnerXMin + eastInnerXMax) * 0.5; // -5.665

    const westInnerXMax = divX - 0.21;     // -8.18
    const westInnerXMin = sealXMin + 0.30; // -12.67
    const westBayW = westInnerXMax - westInnerXMin; // 4.49
    const westBayCx = (westInnerXMin + westInnerXMax) * 0.5; // -10.425

    // 1. Light-tight full-height structural back wall + upper warm-white plaster fascia surround
    addM(new THREE.BoxGeometry(sealW, fullH, 0.10), whiteSoffitMat, sealCx, y1F + fullH * 0.5, -10.22);
    addM(new THREE.BoxGeometry(sealW, upperH, 0.96), whiteSoffitMat, sealCx, y1F + eaveH + upperH * 0.5, -9.74);
    addM(new THREE.BoxGeometry(sealW, 0.045, 0.08), revealSilverMat, sealCx, y1F + eaveH + 0.02, -9.24);
    addM(new THREE.BoxGeometry(sealW, 0.045, 0.08), revealSilverMat, sealCx, y1F + fullH - 0.06, -9.24);

    // Crisp minimalist front-facing 'T A N G O O' upper fascia plaques (1:1 aspect ratio, zero stretch!)
    addM(new THREE.PlaneGeometry(3.85, 0.84), tangooUpperFasciaMat, eastBayCx, y1F + eaveH + 0.78, -9.245);
    addM(new THREE.PlaneGeometry(3.85, 0.84), tangooUpperFasciaMat, westBayCx, y1F + eaveH + 0.78, -9.245);

    // 2. Full-height framing piers (East end, Middle partition, West end — sealing 100% of lot perimeter!)
    addM(new THREE.BoxGeometry(0.32, eaveH, 0.96), whiteSoffitMat, sealXMax - 0.16, y1F + eaveH * 0.5, -9.74);
    addM(new THREE.BoxGeometry(0.05, eaveH, 0.12), revealSilverMat, eastInnerXMax, y1F + eaveH * 0.5, -9.26);

    addM(new THREE.BoxGeometry(0.42, eaveH, 0.96), whiteSoffitMat, divX, y1F + eaveH * 0.5, -9.74);
    addM(new THREE.BoxGeometry(0.05, eaveH, 0.14), revealSilverMat, eastInnerXMin, y1F + eaveH * 0.5, -9.26);

    addM(new THREE.BoxGeometry(0.32, eaveH, 0.96), whiteSoffitMat, sealXMin + 0.16, y1F + eaveH * 0.5, -9.74);
    addM(new THREE.BoxGeometry(0.05, eaveH, 0.12), revealSilverMat, westInnerXMin, y1F + eaveH * 0.5, -9.26);

    // 3. Glossy matte-black backlit 'TANGOO' projecting blade overhead at divX (x = -7.97, z = -8.90)
    const lbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.56, 1.02),
      [tangooSignMat, tangooSignMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    lbMesh.position.set(divX, y1F + 3.55, -8.90);
    lbMesh.castShadow = false;
    lbMesh.receiveShadow = false;
    root.add(lbMesh);
    addM(new THREE.BoxGeometry(0.10, 0.12, 0.36), matteBlackMat, divX, y1F + 3.55, -9.48);

    // 4. Bright off-white painted brick East open entrance bay + boutique floor & ceiling troughs
    addM(new THREE.PlaneGeometry(0.92, eaveH), whiteBrickMat, eastInnerXMin + 0.015, y1F + eaveH * 0.5, -9.70, 0, Math.PI / 2, 0);
    addM(new THREE.PlaneGeometry(0.92, eaveH), whiteBrickMat, eastInnerXMax - 0.015, y1F + eaveH * 0.5, -9.70, 0, -Math.PI / 2, 0);
    addM(new THREE.BoxGeometry(eastBayW + 0.06, eaveH, 0.08), whiteBrickMat, eastBayCx, y1F + eaveH * 0.5, -10.12);

    addM(new THREE.BoxGeometry(sealW - 0.10, 0.048, 0.94), boutiqueFloorMat, sealCx, y1F + 0.034, -9.68);
    addM(new THREE.BoxGeometry(sealW - 0.10, 0.08, 0.94), whiteSoffitMat, sealCx, y1F + eaveH - 0.04, -9.68);

    addM(new THREE.BoxGeometry(eastBayW - 0.30, 0.036, 0.14), warmTroughGlowMat, eastBayCx, y1F + eaveH - 0.09, -9.54);
    addM(new THREE.BoxGeometry(westBayW - 0.30, 0.036, 0.12), warmTroughGlowMat, westBayCx, y1F + eaveH - 0.09, -9.52);

    // Track spotlight bars inside BOTH East open entrance bay & West frameless glass vitrine
    addM(new THREE.BoxGeometry(3.15, 0.038, 0.042), matteBlackMat, eastBayCx - 0.20, y1F + eaveH - 0.14, -9.45);
    addM(new THREE.BoxGeometry(3.40, 0.038, 0.042), matteBlackMat, westBayCx, y1F + eaveH - 0.14, -9.44);
    const spotCanGeo = new THREE.CylinderGeometry(0.038, 0.042, 0.14, 8);
    const spotLensGeo = new THREE.CylinderGeometry(0.033, 0.033, 0.014, 8);
    for (const [dOff, tiltX] of [[0.78, 0.36], [1.34, 0.42], [1.88, 0.40], [2.44, 0.38], [3.00, 0.35]]) {
      const sx = divX + dOff;
      addM(spotCanGeo, matteBlackMat, sx, y1F + eaveH - 0.23, -9.45, tiltX, 0, 0.18);
      addM(spotLensGeo, linearLedGlowMat, sx, y1F + eaveH - 0.29, -9.48, tiltX, 0, 0.18);
    }
    for (const [dOff, tiltX] of [[-0.95, 0.34], [-1.72, 0.38], [-2.55, 0.38], [-3.35, 0.34]]) {
      const sx = divX + dOff;
      addM(spotCanGeo, matteBlackMat, sx, y1F + eaveH - 0.23, -9.44, tiltX, 0, -0.14);
      addM(spotLensGeo, linearLedGlowMat, sx, y1F + eaveH - 0.29, -9.47, tiltX, 0, -0.14);
    }

    // Brushed-stainless recessed entrance threshold strip (strictly at z = -9.22 lot line!)
    addM(new THREE.BoxGeometry(eastBayW, 0.010, 0.055), revealSilverMat, eastBayCx, y1F + 0.034, -9.22);

    // Framed gold-bezel editorial lookbook poster mounted on East partition pier interior wall
    addM(new THREE.BoxGeometry(0.022, 1.06, 0.78), goldNecklaceMat, eastInnerXMin + 0.026, y1F + 1.88, -9.66);
    addM(new THREE.PlaneGeometry(0.72, 1.00), lookbookPosterMat, eastInnerXMin + 0.040, y1F + 1.88, -9.66, 0, Math.PI / 2, 0);

    // Floating warm-oak folded apparel shelves + LED under-glow on East brick back wall (strictly z <= -9.96)
    const shelfGeo = new THREE.BoxGeometry(1.18, 0.038, 0.24);
    const shelfGlowGeo = new THREE.BoxGeometry(1.10, 0.012, 0.032);
    const foldStackGeo = new THREE.BoxGeometry(0.24, 0.095, 0.18);
    const foldMats = [ivoryDressMat, taupeBagMat, gownBlackMat, sequinGreyMat];
    for (const [si, syOff] of [[0, 1.28], [1, 1.82], [2, 2.36]]) {
      const shX = eastInnerXMax - 0.78;
      addM(shelfGeo, warmOakShelfMat, shX, y1F + syOff, -9.98);
      addM(shelfGlowGeo, warmTroughGlowMat, shX, y1F + syOff - 0.025, -9.92);
      for (let fi = 0; fi < 3; fi++) {
        addM(foldStackGeo, foldMats[(si + fi) % foldMats.length], shX - 0.34 + fi * 0.34, y1F + syOff + 0.068, -9.97);
      }
    }

    // 5. Sculpted LatheGeometry High-Fashion Mannequins
    const gownLatheGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.24, 0.00), new THREE.Vector2(0.22, 0.24), new THREE.Vector2(0.18, 0.50),
      new THREE.Vector2(0.155, 0.72), new THREE.Vector2(0.105, 0.90), new THREE.Vector2(0.145, 1.08),
      new THREE.Vector2(0.132, 1.24), new THREE.Vector2(0.045, 1.28)
    ], 16);
    const tieredSkirtGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.255, 0.00), new THREE.Vector2(0.215, 0.24), new THREE.Vector2(0.230, 0.26),
      new THREE.Vector2(0.185, 0.50), new THREE.Vector2(0.198, 0.52), new THREE.Vector2(0.145, 0.72),
      new THREE.Vector2(0.102, 0.80)
    ], 16);
    const bodiceGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.102, 0.00), new THREE.Vector2(0.146, 0.18), new THREE.Vector2(0.136, 0.34), new THREE.Vector2(0.048, 0.39)
    ], 14);
    const headSculptGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.001, 0.00), new THREE.Vector2(0.046, 0.025), new THREE.Vector2(0.072, 0.075),
      new THREE.Vector2(0.080, 0.135), new THREE.Vector2(0.074, 0.195), new THREE.Vector2(0.048, 0.235), new THREE.Vector2(0.001, 0.250)
    ], 12);
    const neckGeo = new THREE.CylinderGeometry(0.036, 0.046, 0.11, 8, 1, true);
    const upperArmGeo = new THREE.CylinderGeometry(0.032, 0.026, 0.30, 6, 1, true);
    const foreArmGeo = new THREE.CylinderGeometry(0.024, 0.020, 0.27, 6, 1, true);
    const legGeo = new THREE.CylinderGeometry(0.044, 0.028, 0.54, 8, 1, true);
    const manBaseGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.018, 14);

    function buildSculptedMannequin({ x, z, rotY, style, baseY = y1F + 0.058 }) {
      const mg = new THREE.Group();
      mg.position.set(x, baseY, z);
      mg.rotation.set(0, rotY, 0);
      root.add(mg);

      addM(new THREE.PlaneGeometry(0.68, 0.68), aoMat, 0, 0.006, 0, -Math.PI / 2, 0, 0, mg, 4);
      const skinMat = style === 'hat-tripod' ? mannequinIvoryMat : mannequinGlossMat;

      if (style === 'hat-tripod') {
        addM(new THREE.CylinderGeometry(0.028, 0.032, 0.34, 8), walnutWoodMat, 0, 0.20, 0, 0, 0, 0, mg);
        const triLegGeo = new THREE.CylinderGeometry(0.018, 0.014, 0.36, 6);
        for (let l = 0; l < 3; l++) {
          const la = (l / 3) * Math.PI * 2 + 0.4;
          addM(triLegGeo, walnutWoodMat, Math.cos(la) * 0.11, 0.13, Math.sin(la) * 0.11, Math.sin(la) * 0.60, 0, -Math.cos(la) * 0.60, mg);
        }
        addM(tieredSkirtGeo, gownBlackMat, 0, 0.24, 0, 0, 0, 0, mg);
        addM(bodiceGeo, sequinGreyMat, 0, 1.03, 0, 0, 0, 0, mg);
        addM(new THREE.TorusGeometry(0.082, 0.014, 6, 14), goldNecklaceMat, 0, 1.38, 0.025, Math.PI / 2.35, 0, 0, mg);
        addM(neckGeo, skinMat, 0, 1.45, 0, 0, 0, 0, mg);
        addM(headSculptGeo, skinMat, 0, 1.49, 0, 0, 0, 0, mg);

        const hatG = new THREE.Group();
        hatG.position.set(0, 1.67, 0.01);
        hatG.rotation.set(-0.16, 0.22, 0.24);
        mg.add(hatG);
        addM(new THREE.CylinderGeometry(0.24, 0.25, 0.015, 16), gownBlackMat, 0, 0, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.092, 0.112, 0.105, 12), gownBlackMat, 0, 0.052, 0, 0, 0, 0, hatG);
        addM(new THREE.CylinderGeometry(0.113, 0.114, 0.022, 12, 1, true), ivoryDressMat, 0, 0.018, 0, 0, 0, 0, hatG);
      } else {
        const dressMat = style === 'ivory-resort' ? ivoryDressMat : gownBlackMat;
        addM(manBaseGeo, revealSilverMat, 0, 0.009, 0, 0, 0, 0, mg);
        addM(legGeo, skinMat, -0.064, 0.28, 0.01, 0.04, 0, 0.02, mg);
        addM(legGeo, skinMat, 0.064, 0.28, -0.02, -0.04, 0, -0.02, mg);
        addM(gownLatheGeo, dressMat, 0, 0.14, 0, 0, 0, 0, mg);
        if (style === 'ivory-resort') {
          addM(new THREE.CylinderGeometry(0.110, 0.110, 0.036, 12, 1, true), gownBlackMat, 0, 1.04, 0, 0, 0, 0, mg);
        }
        addM(upperArmGeo, skinMat, -0.165, 1.22, 0.01, 0.08, 0, 0.15, mg);
        addM(foreArmGeo, skinMat, -0.155, 0.98, 0.07, -0.34, 0, -0.10, mg);
        addM(upperArmGeo, skinMat, 0.165, 1.22, 0.01, 0.05, 0, -0.14, mg);
        addM(foreArmGeo, skinMat, 0.150, 0.98, 0.05, -0.24, 0, 0.12, mg);
        addM(neckGeo, skinMat, 0, 1.44, 0, 0, 0, 0, mg);
        addM(headSculptGeo, skinMat, 0, 1.48, 0, 0, 0, 0, mg);

        if (style === 'glass-handbag') {
          addM(new THREE.BoxGeometry(0.18, 0.14, 0.075), taupeBagMat, -0.16, 0.87, 0.13, 0, 0.25, 0, mg);
          addM(new THREE.TorusGeometry(0.052, 0.008, 5, 10, Math.PI), revealSilverMat, -0.16, 0.94, 0.13, 0, 0.25, 0, mg);
        }
      }
    }

    // Foreground-right East open entrance mannequins + designer handbag on travertine display plinth
    buildSculptedMannequin({ x: divX + 1.15, z: -9.26, rotY: 1.12, style: 'hat-tripod' });
    buildSculptedMannequin({ x: divX + 0.72, z: -9.48, rotY: 1.32, style: 'black-gown' });
    addM(new THREE.BoxGeometry(0.34, 0.40, 0.30), travertinePlinthMat, divX + 0.95, y1F + 0.258, -9.36, 0, 0.92, 0);
    addM(new THREE.BoxGeometry(0.35, 0.016, 0.31), goldNecklaceMat, divX + 0.95, y1F + 0.464, -9.36, 0, 0.92, 0);
    addM(new THREE.BoxGeometry(0.24, 0.22, 0.11), taupeBagMat, divX + 0.95, y1F + 0.582, -9.36, 0, 0.92, 0);
    addM(new THREE.TorusGeometry(0.056, 0.009, 5, 10, Math.PI), goldNecklaceMat, divX + 0.95, y1F + 0.692, -9.36, 0, 0.92, 0);

    // West frameless glass vitrine mannequins standing squarely on tiered travertine boutique risers
    const riserGeo = new THREE.CylinderGeometry(0.34, 0.36, 0.14, 16);
    const riserRimGeo = new THREE.CylinderGeometry(0.345, 0.345, 0.016, 16, 1, true);
    for (const rx of [divX - 1.28, divX - 2.95]) {
      addM(riserGeo, travertinePlinthMat, rx, y1F + 0.128, -9.59);
      addM(riserRimGeo, goldNecklaceMat, rx, y1F + 0.190, -9.59);
    }
    buildSculptedMannequin({ x: divX - 1.28, z: -9.58, rotY: 0.42, style: 'glass-handbag', baseY: y1F + 0.198 });
    buildSculptedMannequin({ x: divX - 2.95, z: -9.60, rotY: 0.28, style: 'ivory-resort', baseY: y1F + 0.198 });

    // Sculpted 3D Draped Resort-Dress Rack inside East open entrance (foreground-right!)
    const hangDressGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.155, 0.00), new THREE.Vector2(0.132, 0.34), new THREE.Vector2(0.095, 0.68),
      new THREE.Vector2(0.105, 0.94), new THREE.Vector2(0.032, 1.02)
    ], 10);
    const hangerGeo = new THREE.TorusGeometry(0.024, 0.004, 4, 8, Math.PI);
    {
      const rg = new THREE.Group();
      rg.position.set(divX + 1.62, y1F + 0.058, -9.74);
      root.add(rg);
      const rLen = 1.56;
      const postGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.52, 6, 1, true);
      addM(postGeo, matteBlackMat, -rLen * 0.5, 0.76, 0, 0, 0, 0, rg);
      addM(postGeo, matteBlackMat, rLen * 0.5, 0.76, 0, 0, 0, 0, rg);
      addM(new THREE.CylinderGeometry(0.015, 0.015, rLen + 0.06, 6, 1, true), matteBlackMat, 0, 1.52, 0, 0, 0, Math.PI / 2, rg);
      addM(new THREE.BoxGeometry(rLen, 0.028, 0.38), matteBlackMat, 0, 0.035, 0, 0, 0, 0, rg);

      for (let i = 0; i < 10; i++) {
        const dx = -rLen * 0.45 + (i / 9) * (rLen * 0.90);
        const dMat = dressFabricMats[i % dressFabricMats.length];
        const yScale = 0.92 + (i % 3) * 0.07;
        const dMesh = addM(hangDressGeo, dMat, dx, 1.46 - 1.02 * yScale, (i % 2 === 0 ? 0.02 : -0.02), 0, i * 0.7, (i % 3 - 1) * 0.03, rg);
        dMesh.scale.set(0.46, yScale, 1.15);
        addM(hangerGeo, revealSilverMat, dx, 1.50, 0, 0, Math.PI / 2, 0, rg);
      }
    }

    addM(new THREE.BoxGeometry(eastBayW, 0.10, 0.24), whiteSoffitMat, eastBayCx, y1F + eaveH - 0.05, -9.26);

    // Floral vase display in lower-left glass window corner (strictly inside West vitrine!)
    {
      const fx = westInnerXMin + 0.56; // -12.11
      const fz = -9.50;
      addM(new THREE.BoxGeometry(0.38, 0.32, 0.32), boutiqueFloorMat, fx, y1F + 0.21, fz);
      const bloomMats = ['#f472b6', '#fb923c', '#facc15', '#3b7a46'].map(
        (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.56 })
      );
      const bloomGeo = new THREE.SphereGeometry(0.072, 6, 5);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const r = 0.065 + (i % 2) * 0.05;
        addM(bloomGeo, bloomMats[i % bloomMats.length], fx + Math.cos(a) * r, y1F + 0.43 + (i % 3) * 0.055, fz + Math.sin(a) * r * 0.85);
      }
    }

    // 6. Frameless tempered glass showcase wall + illuminated interior backdrop (West half of F217B!)
    {
      const gZ = -9.22;
      addM(new THREE.BoxGeometry(westBayW + 0.08, eaveH, 0.06), vitrineBackdropMat, westBayCx, y1F + eaveH * 0.5, -10.10);

      addM(new THREE.BoxGeometry(westBayW, 0.052, 0.055), revealSilverMat, westBayCx, y1F + 0.046, gZ);
      addM(new THREE.BoxGeometry(westBayW, 0.072, 0.072), revealSilverMat, westBayCx, y1F + eaveH - 0.04, gZ);
      addM(new THREE.BoxGeometry(westBayW - 0.04, eaveH - 0.12, 0.020), vitrineGlassMat, westBayCx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
      const patchGeo = new THREE.BoxGeometry(0.11, 0.055, 0.044);
      for (const jx of [westBayCx - westBayW * 0.18, westBayCx + westBayW * 0.18]) {
        addM(new THREE.BoxGeometry(0.012, eaveH - 0.12, 0.026), glassEdgeMat, jx, y1F + eaveH * 0.5, gZ, 0, 0, 0, root, 2);
        addM(patchGeo, chromeHandrailMat, jx, y1F + 0.095, gZ);
        addM(patchGeo, chromeHandrailMat, jx, y1F + eaveH - 0.095, gZ);
      }
    }
  }

  // ==========================================================================
  // LAYER 4: SYMMETRICAL 360° TRANSVERSE DARK-METAL LOUVERED CEILING SOFFITS +
  //          CONTINUOUS GLOWING LINEAR LED CHANNELS + WHITE PLASTER SOFFIT
  //          Strictly >= y1F + 5.28m (17.28m) AND louvers strictly outside
  //          |z| >= 7.80 (8.5cm clear of ±7.65 glowing linear LED strip!)
  // ==========================================================================
  {
    const xMin = -27.2;
    const xMax = -3.12;
    const spanX = xMax - xMin;
    const midX = (xMin + xMax) * 0.5;
    const soffitY = y1F + 5.35;

    const plenumGeo = new THREE.BoxGeometry(spanX, 0.06, 1.88);
    const finGeo = new THREE.BoxGeometry(0.048, 0.07, 1.84);
    const ledHousingGeo = new THREE.BoxGeometry(spanX, 0.055, 0.13);
    const ledBarGeo = new THREE.BoxGeometry(spanX, 0.028, 0.085);
    const walkSoffitGeo = new THREE.BoxGeometry(spanX, 0.08, 3.34);
    const troughGeo = new THREE.BoxGeometry(spanX, 0.04, 0.72);
    const downlightBezelGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.018, 12);
    const downlightLensGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.012, 10);
    const valanceGeo = new THREE.BoxGeometry(spanX, 0.62, 0.10);

    for (const side of [-1, 1]) {
      addM(plenumGeo, darkPlenumMat, midX, soffitY + 0.03, side * 8.74);
      for (let fx = xMin + 0.12; fx <= xMax - 0.10; fx += 0.36) {
        addM(finGeo, darkLouverFinMat, fx, soffitY - 0.035, side * 8.74);
      }
      addM(ledHousingGeo, matteBlackMat, midX, soffitY - 0.025, side * 7.65);
      addM(ledBarGeo, linearLedGlowMat, midX, soffitY - 0.052, side * 7.65);
      addM(walkSoffitGeo, whiteSoffitMat, midX, soffitY + 0.01, side * 5.93);
      addM(troughGeo, warmTroughGlowMat, midX, soffitY - 0.03, side * 3.95);
      addM(valanceGeo, whiteSoffitMat, midX, soffitY + 0.30, side * 3.55);

      // Recessed architectural ceiling downlights spaced cleanly along white plaster walkway soffit
      for (let dx = xMin + 1.4; dx <= xMax - 1.2; dx += 3.2) {
        addM(downlightBezelGeo, matteBlackMat, dx, soffitY - 0.034, side * 5.93);
        addM(downlightLensGeo, linearLedGlowMat, dx, soffitY - 0.040, side * 5.93);
      }
    }
  }

  // ==========================================================================
  // LAYER 5: COHESIVE NON-EMISSIVE SATIN ELONGATED PORCELAIN FLOOR + NARROW
  //          PALE WASHED-TIMBER SHOPFRONT BORDERS (BOTH NORTH & SOUTH!) +
  //          GROUNDED STAINLESS WASTE BIN TUCKED BESIDE COLUMN
  // ==========================================================================
  {
    const xMin = -27.4;
    const xMax = -2.4;
    const lenX = xMax - xMin;
    const midX = (xMin + xMax) * 0.5;

    // Non-emissive satin warm porcelain floor along BOTH North & South 1F walkways (zero whiteout!)
    addM(new THREE.PlaneGeometry(lenX, 4.08), satinPorcelainMat, midX, y1F + 0.028, -6.09, -Math.PI / 2, 0, 0);
    addM(new THREE.PlaneGeometry(lenX, 4.08), satinPorcelainMat, midX, y1F + 0.028, +6.09, -Math.PI / 2, 0, 0);

    // Narrow pale washed-timber shopfront border strip + crisp brushed-silver expansion trim along BOTH North & South
    const trimStripGeo = new THREE.BoxGeometry(lenX, 0.008, 0.024);
    for (const side of [-1, 1]) {
      addM(new THREE.PlaneGeometry(lenX, 1.14), paleTimberMat, midX, y1F + 0.029, side * 8.68, -Math.PI / 2, 0, 0);
      addM(trimStripGeo, revealSilverMat, midX, y1F + 0.030, side * 8.12);
      addM(trimStripGeo, revealSilverMat, midX, y1F + 0.030, side * 4.06);
    }

    // Crisp double-sided 'Spring' editorial promo standee tucked right beside the foreground fluted column (-7.5, -4.1)
    // Strictly along column line z = -4.18 (clear of 4.2m main walkway z∈[-8.8,-4.6] & 2.3m clear of NPC lane z=-6.8!)
    {
      const stX = -8.48;
      const stZ = -4.18;
      addM(new THREE.PlaneGeometry(0.96, 0.72), aoMat, stX, y1F + 0.033, stZ, -Math.PI / 2, 0, 0, root, 4);
      addM(new THREE.BoxGeometry(0.24, 0.052, 0.64), plinthDarkMat, stX, y1F + 0.054, stZ);
      addM(new THREE.BoxGeometry(0.20, 0.020, 0.60), revealSilverMat, stX, y1F + 0.085, stZ);
      const stBoard = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, 1.44, 0.58),
        [standeeMat, standeeMat, revealSilverMat, revealSilverMat, revealSilverMat, revealSilverMat]
      );
      stBoard.position.set(stX, y1F + 0.81, stZ);
      stBoard.castShadow = false;
      stBoard.receiveShadow = false;
      root.add(stBoard);
    }

    // Brushed-stainless cylindrical waste bin neatly tucked right beside the (-21.2, -4.1) column
    {
      const bx = -20.35;
      const bz = -4.10;
      addM(new THREE.PlaneGeometry(0.76, 0.76), aoMat, bx, y1F + 0.033, bz, -Math.PI / 2, 0, 0, root, 4);
      addM(new THREE.CylinderGeometry(0.21, 0.19, 0.78, 14), chromeHandrailMat, bx, y1F + 0.42, bz);
      addM(new THREE.CylinderGeometry(0.214, 0.214, 0.038, 14, 1, true), plinthDarkMat, bx, y1F + 0.66, bz);
      addM(new THREE.CylinderGeometry(0.182, 0.182, 0.04, 14), matteBlackMat, bx, y1F + 0.795, bz);
      addM(new THREE.TorusGeometry(0.20, 0.024, 6, 14), matteBlackMat, bx, y1F + 0.81, bz, Math.PI / 2, 0, 0);
    }
  }

  return { group };
}
