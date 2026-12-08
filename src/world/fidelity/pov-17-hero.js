// ============================================================================
// POV-17 AAA HERO MODULE — 2F OLD WING CENTRE COURT 3-STORY ATRIUM (ROUND-33)
// 360°-Cohesive Real Mall Architecture (externalFullFacadeLots=['S120A']):
//  1. Centered Jewel-Tone Cathedral Stained-Glass Compass-Rose Oculus (1024x1024,
//     oculusZ = 0.00) & Symmetric Turquoise Arched Glass Gable (archZ = [-5.4..+5.4])
//  2. Double-Sided Photographic 1024x2048 'Treetop Adventure' Rope-Course
//     Atrium Banner (bz = -1.45, minY = 20.80m -> 100% clear of BOTH centered
//     oculus rim in POV-17 AND 1F ceiling sightline in POV-16!)
//  3. Canonical 2F North 'WONDERMAMA' Flagship owning unified lot S120A
//     (x = -54.78..-43.38, glowing cyan sign at storeH=4.96 + warm wood dining room,
//     ZERO center pilaster, ZERO low soffit < 23.28m!)
//  4. Overhead 3F Grey Square-Cutout Atrium Fascia (>= 23.28m), High Clerestory,
//     1F/2F Balcony Ribbons (>= floorY + 5.28m), 6 Matte-Black 3-Head Under-Slab
//     Track Spotlight Rigs, Curved White 3F Escalator Drum Cladding (>= 23.28m)
//     w/ overhead glowing 'Wi Fi' header, & Flush East Bulkhead 'AEON STYLE • LIVING'
//     anchor fascia mounted cleanly onto real x=-28.0 East portal beam (0 floating!)
//  5. Open-Sided Dark-Steel Pergola 1F North-Rim Atrium Cafe (x=-63.4..-55.8,
//     z=-12.8..-10.68 -> 100% clear of ow-up/dn-2 East escalator aprons, 0% void
//     overhang, clear of k-boost teleport!), Varnished-Oak + Dark Diamond-Lattice
//     Void-Rim Balustrades, Smooth Chrome Columns & 2F South Troughs (>= 23.28m)
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['S120A'];
export const externalFullFacadeLots = ['S120A'];

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  return { c, g };
}

function traceRoundRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr);
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr);
  g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

function finalizeTex(THREE, canvas, { repeatX = 1, repeatY = 1, anisotropy = 2, isSignage = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isSignage ? 8 : anisotropy;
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

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL CANVAS2D ARTWORK FACTORIES
// ----------------------------------------------------------------------------

// Saturated Cathedral Jewel-Tone Stained-Glass Compass-Rose Oculus (1024x1024)
function createCompassRoseOculusTex(THREE) {
  const { c, g } = makeCanvas(1024, 1024);
  const cx = 512;
  const cy = 512;
  g.clearRect(0, 0, 1024, 1024);

  // Outer recessed dark-slate architectural mullion frame w/ crisp inner shadow
  const frameGrad = g.createRadialGradient(cx, cy, 424, cx, cy, 508);
  frameGrad.addColorStop(0.0, '#0f172a');
  frameGrad.addColorStop(0.32, '#273242');
  frameGrad.addColorStop(0.66, '#cbd5e1');
  frameGrad.addColorStop(0.86, '#e2e8f0');
  frameGrad.addColorStop(1.0, '#475569');
  g.beginPath();
  g.arc(cx, cy, 508, 0, Math.PI * 2);
  g.fillStyle = frameGrad;
  g.fill();

  // Saturated jewel turquoise-teal backlit cathedral base
  const bgGrad = g.createRadialGradient(cx - 24, cy - 36, 20, cx, cy, 440);
  bgGrad.addColorStop(0.0, '#f0fdff');
  bgGrad.addColorStop(0.28, '#22d3ee');
  bgGrad.addColorStop(0.68, '#0096a6');
  bgGrad.addColorStop(1.0, '#005f73');
  g.beginPath();
  g.arc(cx, cy, 440, 0, Math.PI * 2);
  g.fillStyle = bgGrad;
  g.fill();

  // 16 outer saturated turquoise & burnished amber-gold scalloped cathedral panes
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2 - Math.PI / 2;
    const am = (a0 + a1) * 0.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 438, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#00a8b5' : '#ffb703';
    g.fill();
    g.strokeStyle = '#090d14';
    g.lineWidth = 8;
    g.stroke();

    // Inner backlit stained-glass scallop jewels
    g.beginPath();
    g.arc(cx + Math.cos(am) * 380, cy + Math.sin(am) * 380, 50, 0, Math.PI * 2);
    g.fillStyle = i % 2 === 0 ? '#67e8f9' : '#fde047';
    g.fill();
    g.strokeStyle = '#090d14';
    g.lineWidth = 7;
    g.stroke();
  }

  // Deep burnished golden-amber sunburst ring
  const goldRing = g.createRadialGradient(cx, cy, 286, cx, cy, 372);
  goldRing.addColorStop(0.0, '#fde047');
  goldRing.addColorStop(0.50, '#f59e0b');
  goldRing.addColorStop(1.0, '#9a3412');
  g.beginPath();
  g.arc(cx, cy, 372, 0, Math.PI * 2);
  g.fillStyle = goldRing;
  g.fill();
  g.strokeStyle = '#090d14';
  g.lineWidth = 10;
  g.stroke();

  // Deep sapphire-cobalt & turquoise inner stained-glass field
  const seaGrad = g.createRadialGradient(cx, cy, 38, cx, cy, 332);
  seaGrad.addColorStop(0.0, '#38bdf8');
  seaGrad.addColorStop(0.42, '#0284c7');
  seaGrad.addColorStop(0.78, '#0353a4');
  seaGrad.addColorStop(1.0, '#02306b');
  g.beginPath();
  g.arc(cx, cy, 332, 0, Math.PI * 2);
  g.fillStyle = seaGrad;
  g.fill();
  g.strokeStyle = '#090d14';
  g.lineWidth = 9;
  g.stroke();

  // 8 secondary faceted burnished-gold & deep-orange compass rays
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 15;
    const aR = a + Math.PI / 15;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 368, cy + Math.sin(a) * 368);
    g.lineTo(cx + Math.cos(aL) * 160, cy + Math.sin(aL) * 160);
    g.closePath();
    g.fillStyle = '#ffca28';
    g.fill();
    g.strokeStyle = '#090d14';
    g.lineWidth = 8;
    g.stroke();

    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 368, cy + Math.sin(a) * 368);
    g.lineTo(cx + Math.cos(aR) * 160, cy + Math.sin(aR) * 160);
    g.closePath();
    g.fillStyle = '#c2410c';
    g.fill();
    g.stroke();
  }

  // 8 razor-sharp primary cathedral scarlet & deep ruby compass-rose starburst needles
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 14;
    const aR = a + Math.PI / 14;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 426, cy + Math.sin(a) * 426);
    g.lineTo(cx + Math.cos(aL) * 166, cy + Math.sin(aL) * 166);
    g.closePath();
    g.fillStyle = '#e60026';
    g.fill();
    g.strokeStyle = '#090d14';
    g.lineWidth = 9;
    g.stroke();

    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 426, cy + Math.sin(a) * 426);
    g.lineTo(cx + Math.cos(aR) * 166, cy + Math.sin(aR) * 166);
    g.closePath();
    g.fillStyle = '#8b001c';
    g.fill();
    g.stroke();
  }

  // Inner cobalt & electric-cyan faceted rosette ring
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 130, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#00c4d4' : '#1d4ed8';
    g.fill();
    g.strokeStyle = '#090d14';
    g.lineWidth = 7;
    g.stroke();
  }

  // Deep ruby & brilliant white starburst center jewel
  g.beginPath();
  g.arc(cx, cy, 72, 0, Math.PI * 2);
  g.fillStyle = '#b91c1c';
  g.fill();
  g.strokeStyle = '#fbbf24';
  g.lineWidth = 8;
  g.stroke();

  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 56 : 23;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = '#fffdf0';
  g.fill();
  g.strokeStyle = '#7f1d1d';
  g.lineWidth = 5;
  g.stroke();

  // Fine burnished-gold inner filigree ring + cathedral glass light mottling
  g.strokeStyle = 'rgba(253, 224, 71, 0.72)';
  g.lineWidth = 4;
  g.beginPath();
  g.arc(cx, cy, 244, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    const rr = 290 + (i % 3) * 38;
    const gx = cx + Math.cos(a) * rr;
    const gy = cy + Math.sin(a) * rr;
    const mot = g.createRadialGradient(gx, gy, 2, gx, gy, 26);
    mot.addColorStop(0.0, 'rgba(255, 252, 230, 0.24)');
    mot.addColorStop(1.0, 'rgba(255, 252, 230, 0.0)');
    g.fillStyle = mot;
    g.beginPath();
    g.arc(gx, gy, 26, 0, Math.PI * 2);
    g.fill();
  }

  // Heavy black structural lead cames + deep recessed outer AO shadow ring
  g.strokeStyle = '#090d14';
  g.lineWidth = 11;
  for (const r of [244, 332, 438]) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
  }

  const aoEdge = g.createRadialGradient(cx, cy, 325, cx, cy, 448);
  aoEdge.addColorStop(0.0, 'rgba(9, 13, 20, 0.0)');
  aoEdge.addColorStop(0.72, 'rgba(9, 13, 20, 0.18)');
  aoEdge.addColorStop(1.0, 'rgba(9, 13, 20, 0.58)');
  g.beginPath();
  g.arc(cx, cy, 448, 0, Math.PI * 2);
  g.fillStyle = aoEdge;
  g.fill();

  return finalizeTex(THREE, c);
}

function createArchedGableGlassTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  // Saturated cool aqua-turquoise daylight curtain glass w/ strong upper vault AO vignette
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#4a8e99');
  grad.addColorStop(0.16, '#7ac4cb');
  grad.addColorStop(0.52, '#a2dcde');
  grad.addColorStop(0.86, '#badedf');
  grad.addColorStop(1.0, '#8db5bc');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);

  const sun = g.createRadialGradient(256, 175, 22, 256, 185, 280);
  sun.addColorStop(0.0, 'rgba(245, 255, 255, 0.56)');
  sun.addColorStop(0.48, 'rgba(175, 236, 238, 0.22)');
  sun.addColorStop(1.0, 'rgba(18, 42, 56, 0.28)');
  g.fillStyle = sun;
  g.fillRect(0, 0, 512, 512);

  // Crisp dual-tone dark-slate + satin-white mullions
  for (let x = 64; x < 512; x += 64) {
    g.fillStyle = 'rgba(26, 40, 50, 0.54)';
    g.fillRect(x - 5, 0, 10, 512);
    g.fillStyle = 'rgba(232, 240, 244, 0.90)';
    g.fillRect(x - 2, 0, 4, 512);
  }
  for (let y = 64; y < 512; y += 64) {
    g.fillStyle = 'rgba(26, 40, 50, 0.54)';
    g.fillRect(0, y - 5, 512, 10);
    g.fillStyle = 'rgba(232, 240, 244, 0.90)';
    g.fillRect(0, y - 2, 512, 4);
  }
  return finalizeTex(THREE, c);
}

// Photorealistic 1024x2048 'Treetop Adventure' Rope-Course Vertical Banner
// Photographic depth-of-field layering, foreground occluding braided ropes,
// dynamic 3/4 shaded climber silhouette & organic sunlit Manila cargo net!
function createTreetopAdventureBannerTex(THREE) {
  const { c, g } = makeCanvas(1024, 2048);

  // Helper: rich braided sunlit Manila rope with shadow, twisted fiber & highlight
  const drawBraidedRope = (x0, y0, cx1, cy1, x1, y1, thick, shadowAlpha = 0.62) => {
    g.lineCap = 'round';
    g.strokeStyle = `rgba(10, 8, 5, ${shadowAlpha})`;
    g.lineWidth = thick + 7;
    g.beginPath();
    g.moveTo(x0 + 6, y0 + 6);
    g.quadraticCurveTo(cx1 + 6, cy1 + 6, x1 + 6, y1 + 6);
    g.stroke();

    g.strokeStyle = '#7c5d36';
    g.lineWidth = thick;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx1, cy1, x1, y1);
    g.stroke();

    g.strokeStyle = '#b99662';
    g.lineWidth = thick * 0.68;
    g.beginPath();
    g.moveTo(x0 - 1, y0 - 1);
    g.quadraticCurveTo(cx1 - 1, cy1 - 1, x1 - 1, y1 - 1);
    g.stroke();

    g.strokeStyle = '#ebd5ac';
    g.lineWidth = Math.max(2, thick * 0.28);
    g.setLineDash([thick * 0.95, thick * 0.72]);
    g.beginPath();
    g.moveTo(x0 - 2, y0 - 2);
    g.quadraticCurveTo(cx1 - 2, cy1 - 2, x1 - 2, y1 - 2);
    g.stroke();
    g.setLineDash([]);
  };

  // 1. Deep Atmospheric Indoor Rainforest Atrium Photograph Backdrop
  const bg = g.createLinearGradient(0, 0, 1024, 2048);
  bg.addColorStop(0.00, '#141e12');
  bg.addColorStop(0.24, '#24351c');
  bg.addColorStop(0.46, '#362d1c');
  bg.addColorStop(0.74, '#3d2c19');
  bg.addColorStop(1.00, '#1b140d');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1024, 2048);

  // Soft sunlit atrium canopy bokeh & warm skylight sunbeams (natural photography lighting!)
  const sunShafts = [
    [760, 110, 360, 'rgba(255, 248, 214, 0.52)'],
    [540, 260, 290, 'rgba(214, 236, 168, 0.30)'],
    [320, 420, 260, 'rgba(164, 198, 112, 0.20)'],
    [860, 480, 240, 'rgba(240, 224, 172, 0.24)'],
    [620, 740, 320, 'rgba(218, 192, 134, 0.18)']
  ];
  for (const [bx, by, br, col] of sunShafts) {
    const gr = g.createRadialGradient(bx, by, 14, bx, by, br);
    gr.addColorStop(0, col);
    gr.addColorStop(1, 'rgba(20, 28, 16, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 1024, 1200);
  }

  // Far recessed wooden ropes-course masts & blurred palm canopy silhouettes (NOT a flat grid!)
  const masts = [
    { x: 56, w: 62, ang: -0.02 },
    { x: 248, w: 46, ang: 0.015 },
    { x: 774, w: 54, ang: -0.01 },
    { x: 938, w: 74, ang: 0.02 }
  ];
  for (const m of masts) {
    g.save();
    g.translate(m.x, 0);
    g.rotate(m.ang);
    const mg = g.createLinearGradient(0, 0, m.w, 0);
    mg.addColorStop(0.0, '#16100a');
    mg.addColorStop(0.36, '#523e27');
    mg.addColorStop(0.64, '#6d5336');
    mg.addColorStop(1.0, '#140e09');
    g.fillStyle = mg;
    g.fillRect(0, 0, m.w, 1220);
    g.restore();
  }

  // Deep multi-layer dappled rainforest leaves & shaded branches (180 organic overlapping strokes)
  for (let i = 0; i < 180; i++) {
    const lx = ((i * 197 + 41) % 1080) - 28;
    const ly = 16 + ((i * 113) % 980);
    const rx = 28 + (i % 6) * 18;
    const ry = 9 + (i % 4) * 6;
    const ang = ((i * 43) % 180) * (Math.PI / 180);
    g.save();
    g.translate(lx, ly);
    g.rotate(ang);
    const palette = [
      'rgba(16, 34, 15, 0.72)',
      'rgba(34, 62, 24, 0.58)',
      'rgba(66, 98, 34, 0.44)',
      'rgba(128, 156, 62, 0.30)',
      'rgba(196, 214, 118, 0.16)'
    ];
    g.fillStyle = palette[i % palette.length];
    g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // Background diagonal suspension cables & wooden sky-bridge steps behind the climber
  drawBraidedRope(90, 260, 520, 440, 990, 210, 14, 0.45);
  drawBraidedRope(40, 560, 490, 680, 980, 460, 16, 0.50);
  drawBraidedRope(120, 820, 560, 910, 990, 740, 18, 0.55);
  for (let s = 0; s < 5; s++) {
    const tx = 180 + s * 155;
    const ty = 435 + Math.sin(s * 0.7) * 58;
    g.save();
    g.translate(tx, ty);
    g.rotate(-0.18 + s * 0.05);
    const wg = g.createLinearGradient(0, -14, 0, 18);
    wg.addColorStop(0, '#9a784c');
    wg.addColorStop(0.55, '#5c4124');
    wg.addColorStop(1, '#2a1c0e');
    g.fillStyle = wg;
    g.fillRect(-52, -10, 104, 24);
    g.restore();
  }

  // Softly blurred companion climber far-left (natural camera bokeh!)
  g.save();
  g.globalAlpha = 0.54;
  g.fillStyle = '#25313a';
  g.beginPath();
  g.ellipse(274, 520, 46, 94, 0.18, 0, Math.PI * 2);
  g.fill();
  const bgHelm = g.createRadialGradient(258, 396, 6, 268, 408, 44);
  bgHelm.addColorStop(0, '#d9f99d');
  bgHelm.addColorStop(0.65, '#65a30d');
  bgHelm.addColorStop(1, '#2c4610');
  g.fillStyle = bgHelm;
  g.beginPath();
  g.arc(268, 408, 36, Math.PI * 0.85, Math.PI * 2.15);
  g.closePath();
  g.fill();
  g.restore();

  // 2. DYNAMIC 3/4 OFF-CENTER PHOTOGRAPHIC CLIMBER (Natural Folded Lighting + Foreground Rope Occlusion!)
  g.save();
  // Soft depth shadow behind climber
  const clAO = g.createRadialGradient(640, 460, 45, 640, 480, 265);
  clAO.addColorStop(0, 'rgba(10, 14, 10, 0.56)');
  clAO.addColorStop(1, 'rgba(10, 14, 10, 0.0)');
  g.fillStyle = clAO;
  g.fillRect(360, 140, 560, 760);

  // Extended right arm reaching diagonally up-right to grab upper climbing cable
  const skinR = g.createLinearGradient(640, 110, 790, 340);
  skinR.addColorStop(0.0, '#f2c4a0');
  skinR.addColorStop(0.50, '#cc8e67');
  skinR.addColorStop(1.0, '#7d4d31');
  g.fillStyle = skinR;
  g.beginPath();
  g.moveTo(656, 294);
  g.quadraticCurveTo(724, 212, 764, 102);
  g.quadraticCurveTo(788, 96, 798, 122);
  g.quadraticCurveTo(766, 242, 706, 336);
  g.closePath();
  g.fill();

  // Bent left elbow gripping forward balance rope
  g.beginPath();
  g.moveTo(574, 342);
  g.quadraticCurveTo(516, 404, 528, 476);
  g.quadraticCurveTo(552, 488, 568, 468);
  g.quadraticCurveTo(574, 418, 608, 374);
  g.closePath();
  g.fill();

  // Natural athletic white-sky t-shirt with sunlit upper-right rim & deep under-arm folds
  const shirtG = g.createLinearGradient(548, 262, 738, 535);
  shirtG.addColorStop(0.00, '#fbfdff');
  shirtG.addColorStop(0.32, '#dbe4ef');
  shirtG.addColorStop(0.66, '#96a5b8');
  shirtG.addColorStop(1.00, '#4f5d70');
  g.fillStyle = shirtG;
  g.beginPath();
  g.moveTo(570, 304);
  g.quadraticCurveTo(640, 256, 704, 272);
  g.quadraticCurveTo(738, 366, 718, 522);
  g.quadraticCurveTo(632, 542, 566, 514);
  g.quadraticCurveTo(544, 412, 570, 304);
  g.closePath();
  g.fill();
  // Diagonal organic fabric creases catching skylight
  g.strokeStyle = 'rgba(42, 56, 74, 0.36)';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(582, 364);
  g.quadraticCurveTo(646, 396, 708, 356);
  g.moveTo(576, 444);
  g.quadraticCurveTo(638, 472, 706, 434);
  g.stroke();

  // Dynamic bent climbing legs in dark navy-charcoal shorts/leggings (NOT straight vertical boxes!)
  const legG = g.createLinearGradient(554, 510, 774, 810);
  legG.addColorStop(0.0, '#4f5c70');
  legG.addColorStop(0.45, '#2e3848');
  legG.addColorStop(1.0, '#181e28');
  g.fillStyle = legG;
  g.beginPath();
  g.moveTo(570, 514);
  g.lineTo(714, 512);
  g.quadraticCurveTo(796, 594, 782, 686);
  g.quadraticCurveTo(752, 756, 694, 766);
  g.lineTo(662, 732);
  g.quadraticCurveTo(702, 672, 684, 620);
  g.lineTo(636, 614);
  g.quadraticCurveTo(614, 718, 588, 812);
  g.lineTo(526, 796);
  g.quadraticCurveTo(540, 654, 570, 514);
  g.closePath();
  g.fill();

  // Contoured black climbing harness straps, leg loops & metallic belay carabiner
  g.strokeStyle = '#11151c';
  g.lineWidth = 17;
  g.beginPath();
  g.moveTo(562, 502);
  g.quadraticCurveTo(642, 524, 720, 498);
  g.stroke();
  g.lineWidth = 13;
  g.beginPath();
  g.moveTo(596, 286);
  g.quadraticCurveTo(604, 396, 612, 512);
  g.moveTo(680, 276);
  g.quadraticCurveTo(676, 392, 674, 508);
  g.moveTo(568, 608);
  g.quadraticCurveTo(608, 626, 638, 606);
  g.moveTo(678, 610);
  g.quadraticCurveTo(732, 640, 768, 612);
  g.stroke();
  // Red belay lanyard rising up to top anchor
  g.strokeStyle = '#dc2626';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(646, 488);
  g.quadraticCurveTo(688, 304, 738, 54);
  g.stroke();

  // Sculpted 3/4 head, dark hair & tilted glossy lime-yellow climbing helmet
  g.fillStyle = '#c28660';
  g.beginPath();
  g.ellipse(618, 240, 44, 52, -0.14, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#1d1612';
  g.beginPath();
  g.arc(604, 246, 40, Math.PI * 0.55, Math.PI * 1.48);
  g.fill();
  const helmG = g.createRadialGradient(594, 174, 10, 616, 204, 76);
  helmG.addColorStop(0.0, '#f7fee7');
  helmG.addColorStop(0.28, '#d9f99d');
  helmG.addColorStop(0.70, '#84cc16');
  helmG.addColorStop(1.0, '#365314');
  g.fillStyle = helmG;
  g.beginPath();
  g.ellipse(616, 206, 66, 54, -0.20, Math.PI * 0.88, Math.PI * 2.15);
  g.closePath();
  g.fill();
  g.strokeStyle = '#1e293b';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(566, 216);
  g.lineTo(606, 278);
  g.lineTo(648, 228);
  g.stroke();
  g.restore();

  // FOREGROUND OCCLUDING VERTICAL & DIAGONAL ROPES IN FRONT OF CLIMBER (true photographic depth!)
  drawBraidedRope(462, 0, 446, 520, 418, 1060, 15, 0.72);
  drawBraidedRope(790, 0, 778, 500, 756, 1060, 16, 0.72);
  drawBraidedRope(904, 0, 892, 520, 868, 1060, 18, 0.75);
  drawBraidedRope(430, 340, 680, 390, 960, 290, 11, 0.58);

  // 3. LOWER HALF: SUNLIT PERSPECTIVE-WARPED ORGANIC BRAIDED MANILA CARGO ROPE NET!
  const netTop = 1020;
  const netBg = g.createLinearGradient(0, netTop, 1024, 2048);
  netBg.addColorStop(0.0, 'rgba(38, 27, 17, 0.86)');
  netBg.addColorStop(0.45, 'rgba(66, 47, 29, 0.74)');
  netBg.addColorStop(0.85, 'rgba(54, 38, 22, 0.84)');
  netBg.addColorStop(1.0, 'rgba(24, 17, 11, 0.94)');
  g.fillStyle = netBg;
  g.fillRect(0, netTop, 1024, 2048 - netTop);

  // Warm sunlit wood & shaded climber hand/shoe glimpsed naturally behind the lower rope mesh
  const lowerSun = g.createRadialGradient(780, 1590, 35, 760, 1610, 290);
  lowerSun.addColorStop(0.0, 'rgba(232, 184, 144, 0.68)');
  lowerSun.addColorStop(0.55, 'rgba(146, 104, 68, 0.36)');
  lowerSun.addColorStop(1.0, 'rgba(24, 17, 11, 0.0)');
  g.fillStyle = lowerSun;
  g.fillRect(420, 1280, 604, 660);

  // Organic sweeping curved perspective catenary braided ropes (varying thickness & sag!)
  for (let i = -7; i <= 11; i++) {
    const xStart = i * 112 + (i % 2) * 14;
    const xEnd = xStart + 650 + i * 28;
    const sag = 34 + (i % 3) * 18;
    const thick = 16 + Math.max(0, (i + 3) * 1.1);
    drawBraidedRope(xStart, netTop - 20, (xStart + xEnd) * 0.5 + sag, 1520, xEnd, 2048, thick, 0.68);
  }
  for (let i = -5; i <= 13; i++) {
    const xStart = i * 114 + 420;
    const xEnd = xStart - 710 + i * 20;
    const sag = -28 - (i % 3) * 16;
    const thick = 16 + Math.max(0, (10 - i) * 1.0);
    drawBraidedRope(xStart, netTop - 20, (xStart + xEnd) * 0.5 + sag, 1540, xEnd, 2048, thick, 0.68);
  }

  // Hand-tied rope knots catching warm skylight highlights
  for (let ny = netTop + 78; ny < 1940; ny += 126) {
    const sc = 0.86 + ((ny - netTop) / 1024) * 0.56;
    for (let nx = 56 + ((ny % 252) === 0 ? 58 : 0); nx < 980; nx += 114) {
      g.fillStyle = 'rgba(20, 13, 8, 0.72)';
      g.beginPath();
      g.arc(nx + 4, ny + 4, 13 * sc, 0, Math.PI * 2);
      g.fill();
      const kn = g.createRadialGradient(nx - 4, ny - 4, 2, nx, ny, 13 * sc);
      kn.addColorStop(0, '#f4dfc0');
      kn.addColorStop(0.62, '#b68c54');
      kn.addColorStop(1, '#52381c');
      g.fillStyle = kn;
      g.beginPath();
      g.arc(nx, ny, 12 * sc, 0, Math.PI * 2);
      g.fill();
    }
  }

  // 4. TOP-LEFT 1 UTAMA CREST & TREETOP ADVENTURE BADGE
  g.beginPath();
  g.arc(116, 132, 58, 0, Math.PI * 2);
  g.fillStyle = '#ffffff';
  g.fill();
  g.beginPath();
  g.arc(116, 132, 49, 0, Math.PI * 2);
  g.fillStyle = '#c81e1e';
  g.fill();
  g.fillStyle = '#fde047';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 54px Georgia, serif';
  fitFillText(g, '1', 116, 129, 72);
  g.fillStyle = '#ffffff';
  g.font = '800 18px Arial, sans-serif';
  fitFillText(g, '1 UTAMA', 116, 210, 120);

  g.fillStyle = '#15803d';
  traceRoundRect(g, 200, 76, 272, 120, 26);
  g.fill();
  g.strokeStyle = '#bef264';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#fef08a';
  g.font = '900 36px "Inter", Arial, sans-serif';
  fitFillText(g, 'TREETOP', 336, 118, 232);
  g.fillStyle = '#ffffff';
  g.font = '800 30px "Inter", Arial, sans-serif';
  fitFillText(g, 'ADVENTURE', 336, 162, 232);

  // 5. CENTER URL PILL ('www.treetopadventure.my') & SHADOWED HEADLINE
  const bandGrad = g.createLinearGradient(0, 820, 0, 1170);
  bandGrad.addColorStop(0.0, 'rgba(12, 16, 10, 0.0)');
  bandGrad.addColorStop(0.22, 'rgba(12, 16, 10, 0.66)');
  bandGrad.addColorStop(0.80, 'rgba(12, 16, 10, 0.68)');
  bandGrad.addColorStop(1.0, 'rgba(12, 16, 10, 0.0)');
  g.fillStyle = bandGrad;
  g.fillRect(0, 820, 1024, 350);

  g.fillStyle = '#f8fafc';
  traceRoundRect(g, 152, 876, 720, 96, 48);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 6;
  g.stroke();
  g.beginPath();
  g.arc(208, 924, 24, 0, Math.PI * 2);
  g.fillStyle = '#dc2626';
  g.fill();
  g.fillStyle = '#ffffff';
  g.font = '900 28px Arial, sans-serif';
  fitFillText(g, 'Q', 208, 926, 36);

  g.fillStyle = '#111827';
  g.font = '800 42px "Inter", Arial, sans-serif';
  fitFillText(g, 'www.treetopadventure.my', 540, 926, 580);

  g.shadowColor = 'rgba(0, 0, 0, 0.94)';
  g.shadowBlur = 18;
  g.fillStyle = '#ffffff';
  g.font = '800 62px "Inter", Arial, sans-serif';
  fitFillText(g, 'Rope Course Adventure for', 512, 1036, 860);
  g.fillStyle = '#fef9c3';
  g.font = '800 62px "Inter", Arial, sans-serif';
  fitFillText(g, 'Kids to Explore', 512, 1110, 860);
  g.shadowBlur = 0;

  // 6. BOTTOM-LEFT SHADED MATTE-SILVER LOCATION MEDALLION & FOOTER
  g.save();
  const medGrad = g.createRadialGradient(252, 1620, 20, 278, 1664, 210);
  medGrad.addColorStop(0.0, '#eceef0');
  medGrad.addColorStop(0.75, '#cbd0d6');
  medGrad.addColorStop(1.0, '#969da6');
  g.fillStyle = medGrad;
  g.strokeStyle = '#334155';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(276, 1664, 178, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.beginPath();
  g.moveTo(440, 1630);
  g.lineTo(686, 1708);
  g.lineTo(652, 1794);
  g.lineTo(410, 1726);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = '#1e293b';
  g.font = '900 42px "Inter", Arial, sans-serif';
  fitFillText(g, 'G FLOOR', 276, 1638, 280);
  g.font = '700 32px "Inter", Arial, sans-serif';
  fitFillText(g, 'RAINFOREST', 276, 1692, 280);
  g.restore();

  g.fillStyle = 'rgba(18, 15, 12, 0.90)';
  g.fillRect(0, 1928, 1024, 120);
  g.fillStyle = '#f1f5f9';
  g.font = '700 34px "Inter", Arial, sans-serif';
  fitFillText(g, 'G163, GF Rainforest, 1 Utama Shopping Centre', 512, 1988, 860);

  // Subtle fabric skylight edge falloff & vertical tonal contrast
  const vig = g.createLinearGradient(0, 0, 1024, 0);
  vig.addColorStop(0.0, 'rgba(0, 0, 0, 0.28)');
  vig.addColorStop(0.09, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.91, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(1.0, 'rgba(0, 0, 0, 0.28)');
  g.fillStyle = vig;
  g.fillRect(0, 0, 1024, 2048);

  return finalizeTex(THREE, c, { isSignage: true });
}

// Mirror-Brushed Anisotropic Stainless-Steel Chrome Reflection Texture
function createBrushedChromeColTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  const refl = g.createLinearGradient(0, 0, 512, 0);
  refl.addColorStop(0.00, '#505a68');
  refl.addColorStop(0.10, '#e6edf5');
  refl.addColorStop(0.18, '#f8fafc');
  refl.addColorStop(0.28, '#7c8796');
  refl.addColorStop(0.42, '#242a33');
  refl.addColorStop(0.54, '#667180');
  refl.addColorStop(0.66, '#f1f5f9');
  refl.addColorStop(0.74, '#c4cfd9');
  refl.addColorStop(0.86, '#303844');
  refl.addColorStop(0.95, '#94a0b0');
  refl.addColorStop(1.00, '#505a68');
  g.fillStyle = refl;
  g.fillRect(0, 0, 512, 512);

  const vert = g.createLinearGradient(0, 0, 0, 512);
  vert.addColorStop(0.0, 'rgba(255, 255, 255, 0.22)');
  vert.addColorStop(0.45, 'rgba(15, 20, 28, 0.14)');
  vert.addColorStop(1.0, 'rgba(210, 186, 152, 0.18)');
  g.fillStyle = vert;
  g.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 3) {
    g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(15,20,28,0.06)';
    g.fillRect(0, y, 512, 1);
  }
  return finalizeTex(THREE, c, { repeatX: 2, repeatY: 1 });
}

function createVarnishedOakTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  const base = g.createLinearGradient(0, 0, 0, 128);
  base.addColorStop(0.0, '#c68a4c');
  base.addColorStop(0.35, '#a0632f');
  base.addColorStop(0.70, '#824b20');
  base.addColorStop(1.0, '#5c3112');
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 128);

  for (let i = 0; i < 48; i++) {
    const y = (i / 48) * 128;
    g.strokeStyle = i % 3 === 0 ? 'rgba(54, 24, 8, 0.32)' : 'rgba(246, 204, 148, 0.18)';
    g.lineWidth = 1.5 + (i % 3);
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(170, y + Math.sin(i * 0.7) * 8, 340, y - Math.cos(i * 0.6) * 8, 512, y);
    g.stroke();
  }
  const gloss = g.createLinearGradient(0, 14, 0, 44);
  gloss.addColorStop(0.0, 'rgba(255, 246, 228, 0.0)');
  gloss.addColorStop(0.5, 'rgba(255, 246, 228, 0.36)');
  gloss.addColorStop(1.0, 'rgba(255, 246, 228, 0.0)');
  g.fillStyle = gloss;
  g.fillRect(0, 14, 512, 30);

  return finalizeTex(THREE, c, { repeatX: 6, repeatY: 1 });
}

function createDiamondColumnWrapTex(THREE) {
  const { c, g } = makeCanvas(1024, 1024);
  const bgGrad = g.createLinearGradient(0, 0, 1024, 0);
  bgGrad.addColorStop(0.0, '#8f1d18');
  bgGrad.addColorStop(0.25, '#ab261e');
  bgGrad.addColorStop(0.50, '#b92b22');
  bgGrad.addColorStop(0.75, '#ab261e');
  bgGrad.addColorStop(1.0, '#8f1d18');
  g.fillStyle = bgGrad;
  g.fillRect(0, 0, 1024, 1024);

  const drawDiamondBand = (yStart) => {
    const d = 52;
    const rows = 4;
    g.fillStyle = '#f5f2eb';
    g.fillRect(0, yStart, 1024, rows * d);
    g.fillStyle = '#a81f18';
    for (let r = 0; r < rows; r++) {
      for (let col = -1; col <= Math.ceil(1024 / d) + 1; col++) {
        const x = col * d + (r % 2) * (d * 0.5);
        const y = yStart + r * d + d * 0.5;
        g.beginPath();
        g.moveTo(x, y - d * 0.5);
        g.lineTo(x + d * 0.5, y);
        g.lineTo(x, y + d * 0.5);
        g.lineTo(x - d * 0.5, y);
        g.closePath();
        g.fill();
      }
    }
    g.fillStyle = '#d4af37';
    g.fillRect(0, yStart, 1024, 7);
    g.fillRect(0, yStart + rows * d - 7, 1024, 7);
  };
  drawDiamondBand(12);
  drawDiamondBand(1024 - 12 - 208);

  // Subtle vertical architectural flute stripes flanking the Centre Court crest
  g.fillStyle = 'rgba(248, 245, 238, 0.88)';
  for (let i = 0; i < 4; i++) {
    g.fillRect(108 + i * 32, 344, 14, 336);
    g.fillRect(796 + i * 32, 344, 14, 336);
  }
  g.strokeStyle = 'rgba(253, 224, 71, 0.55)';
  g.lineWidth = 4;
  traceRoundRect(g, 254, 340, 516, 344, 24);
  g.stroke();

  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 66px "Inter", Arial, sans-serif';
  fitFillText(g, 'CENTRE COURT', 512, 468, 464);
  g.fillStyle = '#fde68a';
  g.font = '800 36px "Inter", Arial, sans-serif';
  fitFillText(g, '1 UTAMA  •  OLD WING', 512, 558, 464);
  g.fillStyle = 'rgba(255, 255, 255, 0.78)';
  g.font = '700 24px "Inter", Arial, sans-serif';
  fitFillText(g, 'ATRIUM CONCOURSE', 512, 622, 420);

  return finalizeTex(THREE, c, { repeatX: 2, repeatY: 1, anisotropy: 8 });
}

function createWifiPortalSignTex(THREE) {
  const { c, g } = makeCanvas(512, 192);
  g.fillStyle = '#0e1116';
  g.fillRect(0, 0, 512, 192);

  g.fillStyle = '#f4f6f8';
  traceRoundRect(g, 16, 16, 480, 160, 44);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 10;
  g.stroke();

  g.save();
  g.translate(112, 114);
  g.fillStyle = '#dc2626';
  g.beginPath();
  g.arc(0, 8, 12, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 12;
  g.lineCap = 'round';
  for (const r of [28, 48, 68]) {
    g.beginPath();
    g.arc(0, 8, r, -Math.PI * 0.78, -Math.PI * 0.22);
    g.stroke();
  }
  g.restore();

  g.fillStyle = '#090d14';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = '900 90px "Inter", Arial, sans-serif';
  fitFillText(g, 'Wi Fi', 190, 86, 282);
  g.fillStyle = '#475569';
  g.font = '800 20px "Inter", Arial, sans-serif';
  fitFillText(g, 'FREE HIGH-SPEED • 1 UTAMA', 192, 142, 276);

  return finalizeTex(THREE, c, { isSignage: true });
}

function createWondermamaSignTex(THREE) {
  const { c, g } = makeCanvas(1024, 256);
  // Warm natural-oak vertical-slat flanking fascia framing an obsidian recessed signboard
  const oakBg = g.createLinearGradient(0, 0, 0, 256);
  oakBg.addColorStop(0.0, '#b8905c');
  oakBg.addColorStop(0.5, '#9d7545');
  oakBg.addColorStop(1.0, '#78552e');
  g.fillStyle = oakBg;
  g.fillRect(0, 0, 1024, 256);
  for (let x = 0; x < 1024; x += 20) {
    g.fillStyle = 'rgba(38, 22, 10, 0.28)';
    g.fillRect(x, 0, 5, 256);
  }

  // Recessed matte-obsidian central plaque with crisp cyan-teal edge trim
  g.fillStyle = '#090e17';
  traceRoundRect(g, 92, 18, 840, 220, 14);
  g.fill();
  g.strokeStyle = '#0e7490';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#0891b2';
  g.fillRect(108, 222, 808, 10);

  // Subtle top-left lot identifier
  g.fillStyle = '#fef3c7';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = '700 18px "Inter", Arial, sans-serif';
  fitFillText(g, 'LOT S120A • LEVEL 2', 120, 44, 240);

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const maxW = Math.floor(840 * 0.84);
  g.font = '900 104px "Inter", Arial, sans-serif';
  g.shadowColor = '#06b6d4';
  g.shadowBlur = 24;
  g.fillStyle = '#06b6d4';
  fitFillText(g, 'WONDERMAMA', 512, 114, maxW);
  g.shadowBlur = 8;
  g.fillStyle = '#67e8f9';
  fitFillText(g, 'WONDERMAMA', 512, 114, maxW);
  g.shadowBlur = 0;

  g.fillStyle = '#cbd5e1';
  g.font = '700 26px "Inter", Arial, sans-serif';
  fitFillText(g, 'MODERN MALAYSIAN DINING  •  EST. 2012', 512, 190, maxW);

  return finalizeTex(THREE, c, { isSignage: true });
}

function createWondermamaInteriorTex(THREE) {
  const { c, g } = makeCanvas(1024, 512);
  const bg = g.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0.0, '#462814');
  bg.addColorStop(0.52, '#623a1e');
  bg.addColorStop(1.0, '#2c190d');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1024, 512);

  // Warm vertical teak slats across upper dining wall
  for (let x = 0; x < 1024; x += 28) {
    g.fillStyle = x % 56 === 0 ? 'rgba(255,214,158,0.11)' : 'rgba(20,10,4,0.26)';
    g.fillRect(x, 0, 12, 336);
  }

  // Warm overhead pendant light cones
  for (const lx of [168, 398, 628, 858]) {
    const gr = g.createRadialGradient(lx, 110, 16, lx, 195, 210);
    gr.addColorStop(0.0, 'rgba(255,234,178,0.62)');
    gr.addColorStop(0.5, 'rgba(245,190,112,0.22)');
    gr.addColorStop(1.0, 'rgba(245,190,112,0)');
    g.fillStyle = gr;
    g.fillRect(lx - 210, 0, 420, 410);
  }

  // Center glowing cyan neon feature wall plaque ("Eat • Drink • Celebrate")
  g.fillStyle = '#0c2734';
  traceRoundRect(g, 356, 86, 312, 152, 14);
  g.fill();
  g.strokeStyle = '#67e8f9';
  g.lineWidth = 5;
  g.stroke();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = '#22d3ee';
  g.shadowBlur = 16;
  g.fillStyle = '#a5f3fc';
  g.font = '800 34px Georgia, serif';
  fitFillText(g, 'Eat • Drink • Celebrate', 512, 138, 276);
  g.shadowBlur = 0;
  g.fillStyle = '#fef3c7';
  g.font = '700 22px "Inter", Arial, sans-serif';
  fitFillText(g, 'NASI LEMAK • NYONYA LAKSA', 512, 196, 276);

  // Flanking framed Malaysian heritage dish posters
  const posters = [
    { x: 108, title: 'NASI LEMAK', sub: 'AYAM BEREMPAH', accent: '#f59e0b' },
    { x: 736, title: 'CURRY LAKSA', sub: 'SIGNATURE BROTH', accent: '#ef4444' }
  ];
  for (const p of posters) {
    g.fillStyle = '#18181b';
    g.fillRect(p.x, 96, 180, 138);
    g.strokeStyle = '#d4af37';
    g.lineWidth = 4;
    g.strokeRect(p.x, 96, 180, 138);
    g.fillStyle = p.accent;
    g.beginPath();
    g.arc(p.x + 90, 150, 34, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fffbeb';
    g.beginPath();
    g.arc(p.x + 90, 150, 24, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fef3c7';
    g.font = '800 18px "Inter", Arial, sans-serif';
    fitFillText(g, p.title, p.x + 90, 202, 156);
    g.fillStyle = '#cbd5e1';
    g.font = '600 13px "Inter", Arial, sans-serif';
    fitFillText(g, p.sub, p.x + 90, 222, 156);
  }

  // Peranakan teal-and-cream diamond ceramic tile wainscot dado along lower wall
  g.fillStyle = '#155e75';
  g.fillRect(0, 336, 1024, 176);
  const tile = 32;
  for (let ty = 342; ty < 512; ty += tile) {
    for (let tx = 0; tx < 1024; tx += tile) {
      g.fillStyle = ((tx / tile + Math.floor((ty - 342) / tile)) % 2 === 0) ? '#0e7490' : '#164e63';
      g.fillRect(tx, ty, tile - 2, tile - 2);
      g.fillStyle = 'rgba(254, 243, 199, 0.36)';
      g.beginPath();
      g.moveTo(tx + tile * 0.5, ty + 6);
      g.lineTo(tx + tile - 6, ty + tile * 0.5);
      g.lineTo(tx + tile * 0.5, ty + tile - 6);
      g.lineTo(tx + 6, ty + tile * 0.5);
      g.closePath();
      g.fill();
    }
  }
  g.fillStyle = '#b47b44';
  g.fillRect(0, 330, 1024, 10);
  return finalizeTex(THREE, c, { isSignage: true });
}

function createWondermamaMenuTex(THREE) {
  const { c, g } = makeCanvas(256, 384);
  g.fillStyle = '#111827';
  g.fillRect(0, 0, 256, 384);
  g.strokeStyle = '#22d3ee';
  g.lineWidth = 6;
  g.strokeRect(10, 10, 236, 364);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#67e8f9';
  g.font = '900 26px "Inter", Arial, sans-serif';
  fitFillText(g, 'WONDERMAMA', 128, 52, 200);
  g.fillStyle = '#fde68a';
  g.font = '700 18px "Inter", Arial, sans-serif';
  fitFillText(g, 'ALL-DAY MENU', 128, 86, 200);
  g.fillStyle = '#334155';
  g.fillRect(36, 106, 184, 2);
  const items = [
    'Nasi Lemak Ayam',
    'Nyonya Curry Laksa',
    'Mee Siam Istimewa',
    'Char Kuey Teow',
    'Cendol Gula Melaka',
    'Kopi O Kaw'
  ];
  g.fillStyle = '#f1f5f9';
  g.font = '600 18px "Inter", Arial, sans-serif';
  items.forEach((item, idx) => {
    fitFillText(g, item, 128, 142 + idx * 36, 200);
  });
  return finalizeTex(THREE, c, { isSignage: true });
}

function createAeonStyleFasciaTex(THREE) {
  const { c, g } = makeCanvas(1024, 256);
  const bg = g.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0.0, '#a3164a');
  bg.addColorStop(0.5, '#881337');
  bg.addColorStop(1.0, '#6b0f2b');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1024, 256);
  g.fillStyle = '#f8fafc';
  g.fillRect(0, 0, 1024, 12);
  g.fillRect(0, 244, 1024, 12);
  g.fillStyle = '#fbcfe8';
  g.fillRect(88, 28, 848, 3);
  g.fillRect(88, 224, 848, 3);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 84px "Inter", Arial, sans-serif';
  fitFillText(g, 'AEON  STYLE  •  LIVING', 512, 108, Math.floor(1024 * 0.82));
  g.fillStyle = '#fce7f3';
  g.font = '700 32px "Inter", Arial, sans-serif';
  fitFillText(g, 'HOME  •  TABLEWARE  •  KIDS WORLD  •  LEVEL 2', 512, 184, Math.floor(1024 * 0.80));
  return finalizeTex(THREE, c, { isSignage: true });
}

function createAtriumCafeSignTex(THREE) {
  const { c, g } = makeCanvas(1024, 160);
  g.fillStyle = '#111419';
  g.fillRect(0, 0, 1024, 160);
  g.strokeStyle = '#7dd3fc';
  g.lineWidth = 4;
  g.strokeRect(10, 10, 1004, 140);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#f8fafc';
  g.font = '800 54px "Inter", Arial, sans-serif';
  fitFillText(g, 'ATRIUM ESPRESSO BAR', 512, 62, 860);
  g.fillStyle = '#fde68a';
  g.font = '700 28px "Inter", Arial, sans-serif';
  fitFillText(g, 'ARTISAN COFFEE  •  FRENCH PASTRIES  •  1F CENTRE COURT', 512, 118, 860);
  return finalizeTex(THREE, c, { isSignage: true });
}

function createFlutedWalnutTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  g.fillStyle = '#4a2f1d';
  g.fillRect(0, 0, 512, 128);
  for (let x = 0; x < 512; x += 16) {
    const slat = g.createLinearGradient(x, 0, x + 16, 0);
    slat.addColorStop(0.0, '#2a180d');
    slat.addColorStop(0.28, '#5e3c24');
    slat.addColorStop(0.62, '#6d472c');
    slat.addColorStop(1.0, '#22130a');
    g.fillStyle = slat;
    g.fillRect(x, 0, 16, 128);
  }
  return finalizeTex(THREE, c, { repeatX: 4, repeatY: 1 });
}

function createContactShadowTex(THREE) {
  const { c, g } = makeCanvas(128, 128);
  const gr = g.createRadialGradient(64, 64, 8, 64, 64, 62);
  gr.addColorStop(0.0, 'rgba(12, 14, 18, 0.50)');
  gr.addColorStop(0.55, 'rgba(12, 14, 18, 0.22)');
  gr.addColorStop(1.0, 'rgba(12, 14, 18, 0.0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return finalizeTex(THREE, c);
}

// ----------------------------------------------------------------------------
// 2. MAIN BUILD EXPORT
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;

  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;
  const y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;

  // Multi-floor atrium hero group (noMerge=true so high vault/oculus y>27 and
  // hanging Centre Court banner NEVER get floor-culled when viewed from 1F/2F!)
  const atriumUnclipped = new THREE.Group();
  atriumUnclipped.name = 'POV17_AtriumHero_Unclipped';
  atriumUnclipped.userData.noMerge = true;
  group.add(atriumUnclipped);

  // Batchable 1F/2F/3F hero group (auto-coalesced by src/world/fidelity/index.js)
  const midLevelHero = new THREE.Group();
  midLevelHero.name = 'POV17_MidLevelHero';
  group.add(midLevelHero);

  const addTo = (parent, mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  };

  // ---- Calibrated Non-Blowout PBR Materials (<= 0.85 white albedo, 0 haze!) ----
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#d6d3cb',
    roughness: 0.54,
    metalness: 0.04
  });
  const spandrelPlasterMat = new THREE.MeshStandardMaterial({
    color: '#d6d3cb',
    roughness: 0.54,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const brightWhiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#dcd9d1',
    roughness: 0.38,
    metalness: 0.06
  });
  const coolGreyFasciaMat = new THREE.MeshStandardMaterial({
    color: '#7a828c',
    roughness: 0.46,
    metalness: 0.08
  });
  const deepSlateRecessMat = new THREE.MeshStandardMaterial({
    color: '#262d36',
    roughness: 0.52,
    metalness: 0.24,
    side: THREE.DoubleSide
  });
  const squareCutoutGlassMat = new THREE.MeshStandardMaterial({
    color: '#d4dee8',
    emissive: '#c4d6e6',
    emissiveIntensity: 0.32,
    roughness: 0.28,
    metalness: 0.06,
    side: THREE.DoubleSide
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#dce3ec',
    roughness: 0.16,
    metalness: 0.90
  });
  const brushedChromeTex = createBrushedChromeColTex(THREE);
  const mirrorChromeShaftMat = new THREE.MeshStandardMaterial({
    map: brushedChromeTex,
    color: '#e6ecf4',
    roughness: 0.16,
    metalness: 0.90
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: '#20252d',
    roughness: 0.34,
    metalness: 0.74
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#111419',
    roughness: 0.42,
    metalness: 0.38
  });
  const cafeOakMat = new THREE.MeshStandardMaterial({
    color: '#9c6c3e',
    roughness: 0.38,
    metalness: 0.06
  });
  const warmWalnutMat = new THREE.MeshStandardMaterial({
    color: '#4a2f1d',
    roughness: 0.46,
    metalness: 0.06
  });
  const creamMarbleMat = new THREE.MeshStandardMaterial({
    color: '#dfd8cb',
    roughness: 0.22,
    metalness: 0.06
  });
  const foliageMat = new THREE.MeshStandardMaterial({
    color: '#2a6434',
    roughness: 0.70,
    metalness: 0.02
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#cbe8f2',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  // Calibrated emissives for Bloom threshold=1.25, strength=0.14 (crisp glow, ZERO milky wash!)
  const warmGlobeMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#ffe49e',
    emissiveIntensity: 1.32,
    roughness: 0.18,
    metalness: 0.02
  });
  const coolLedStripMat = new THREE.MeshStandardMaterial({
    color: '#e0f4ff',
    emissive: '#7dd3fc',
    emissiveIntensity: 1.15,
    roughness: 0.20
  });
  const warmLinearCeilMat = new THREE.MeshStandardMaterial({
    color: '#f8f4e8',
    emissive: '#ffefc8',
    emissiveIntensity: 1.08,
    roughness: 0.22
  });
  const warmSpotLensMat = new THREE.MeshStandardMaterial({
    color: '#fff9e0',
    emissive: '#fde68a',
    emissiveIntensity: 1.32,
    roughness: 0.16
  });
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#cce9ed',
    emissive: '#d8f0f4',
    emissiveIntensity: 0.62,
    roughness: 0.22,
    side: THREE.DoubleSide
  });

  // Textured Hero Materials
  const oculusTex = createCompassRoseOculusTex(THREE);
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fff8e8',
    emissiveMap: oculusTex,
    emissiveIntensity: 1.08,
    transparent: true,
    roughness: 0.20,
    side: THREE.DoubleSide
  });

  const archedGableTex = createArchedGableGlassTex(THREE);
  const archedGableMat = new THREE.MeshStandardMaterial({
    map: archedGableTex,
    emissive: '#a8dce0',
    emissiveMap: archedGableTex,
    emissiveIntensity: 0.56,
    roughness: 0.26,
    side: THREE.DoubleSide
  });

  const treetopTex = createTreetopAdventureBannerTex(THREE);
  const treetopBannerMat = new THREE.MeshStandardMaterial({
    map: treetopTex,
    emissive: '#fffcf2',
    emissiveMap: treetopTex,
    emissiveIntensity: 0.14,
    roughness: 0.46,
    metalness: 0.04
  });

  const oakTex = createVarnishedOakTex(THREE);
  const varnishedOakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    color: '#d49d62',
    roughness: 0.22,
    metalness: 0.06
  });

  const diamondWrapTex = createDiamondColumnWrapTex(THREE);
  const diamondWrapMat = new THREE.MeshStandardMaterial({
    map: diamondWrapTex,
    roughness: 0.30,
    metalness: 0.08
  });

  const wifiTex = createWifiPortalSignTex(THREE);
  const wifiMat = new THREE.MeshStandardMaterial({
    map: wifiTex,
    emissive: '#ffffff',
    emissiveMap: wifiTex,
    emissiveIntensity: 1.15,
    roughness: 0.20
  });

  const wondermamaTex = createWondermamaSignTex(THREE);
  const wondermamaMat = new THREE.MeshStandardMaterial({
    map: wondermamaTex,
    emissive: '#ffffff',
    emissiveMap: wondermamaTex,
    emissiveIntensity: 1.24,
    roughness: 0.22
  });

  const wondermamaIntTex = createWondermamaInteriorTex(THREE);
  const wondermamaIntMat = new THREE.MeshStandardMaterial({
    map: wondermamaIntTex,
    emissive: '#ffdca4',
    emissiveMap: wondermamaIntTex,
    emissiveIntensity: 0.42,
    roughness: 0.56
  });

  const aeonStyleTex = createAeonStyleFasciaTex(THREE);
  const aeonStyleMat = new THREE.MeshStandardMaterial({
    map: aeonStyleTex,
    emissive: '#ffe0e8',
    emissiveMap: aeonStyleTex,
    emissiveIntensity: 0.56,
    roughness: 0.28
  });

  const wondermamaMenuTex = createWondermamaMenuTex(THREE);
  const wondermamaMenuMat = new THREE.MeshStandardMaterial({
    map: wondermamaMenuTex,
    emissive: '#e0f7ff',
    emissiveMap: wondermamaMenuTex,
    emissiveIntensity: 0.52,
    roughness: 0.26
  });

  const atriumCafeSignTex = createAtriumCafeSignTex(THREE);
  const atriumCafeSignMat = new THREE.MeshStandardMaterial({
    map: atriumCafeSignTex,
    emissive: '#fffbeb',
    emissiveMap: atriumCafeSignTex,
    emissiveIntensity: 0.62,
    roughness: 0.26
  });

  const flutedWalnutTex = createFlutedWalnutTex(THREE);
  const flutedWalnutMat = new THREE.MeshStandardMaterial({
    map: flutedWalnutTex,
    color: '#6b472d',
    roughness: 0.44,
    metalness: 0.06
  });

  const brassAccentMat = new THREE.MeshStandardMaterial({
    color: '#c8a14a',
    roughness: 0.24,
    metalness: 0.84
  });

  const pastryGoldMat = new THREE.MeshStandardMaterial({
    color: '#c98838',
    roughness: 0.58,
    metalness: 0.04
  });

  const charcoalFloorInlayMat = new THREE.MeshStandardMaterial({
    color: '#2b3038',
    roughness: 0.28,
    metalness: 0.12
  });

  const contactShadowTex = createContactShadowTex(THREE);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false
  });
  const shadowDiscGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(parent, x, floorY, z, sx, sz) {
    const s = new THREE.Mesh(shadowDiscGeo, contactShadowMat);
    s.rotation.x = -Math.PI / 2;
    s.position.set(x, floorY + 0.027, z);
    s.scale.set(sx, sz, 1);
    s.renderOrder = 4;
    return addTo(parent, s);
  }

  const vaultY = (z) => {
    const u = Math.min(0.995, Math.abs(z) / 10.75);
    return 30.08 + Math.sqrt(Math.max(0, 1 - u * u)) * 3.84;
  };

  // ==========================================================================
  // SECTION 1: HERO RECESSED CATHEDRAL STAINED-GLASS COMPASS-ROSE OCULUS &
  //            AO-SHADED WHITE-MULLIONED TURQUOISE ARCHED GLASS GABLE
  //            (Strictly centered on Old Wing vault centerline z = 0.00!)
  // ==========================================================================
  {
    const oculusZ = 0.0;
    const oculusY = 30.35;
    const oculusR = 3.15;
    const archHalfZ = 5.4;
    const archZMin = oculusZ - archHalfZ; // -5.4
    const archZMax = oculusZ + archHalfZ; // +5.4

    const gableShape = new THREE.Shape();
    gableShape.moveTo(archZMin, 24.15);
    gableShape.lineTo(archZMax, 24.15);
    const segs = 20;
    for (let i = 0; i <= segs; i++) {
      const z = archZMax - (i / segs) * (archZMax - archZMin);
      gableShape.lineTo(z, vaultY(z) - 0.06);
    }
    gableShape.closePath();

    const gableGeo = new THREE.ShapeGeometry(gableShape, 16);
    const gPos = gableGeo.attributes.position;
    const gUv = new Float32Array(gPos.count * 2);
    for (let i = 0; i < gPos.count; i++) {
      gUv[i * 2] = (gPos.getX(i) - archZMin) / (archZMax - archZMin);
      gUv[i * 2 + 1] = (gPos.getY(i) - 24.15) / 9.8;
    }
    gableGeo.setAttribute('uv', new THREE.BufferAttribute(gUv, 2));

    const gableMesh = new THREE.Mesh(gableGeo, archedGableMat);
    gableMesh.rotation.y = -Math.PI / 2;
    gableMesh.position.set(-50.36, 0, 0);
    addTo(atriumUnclipped, gableMesh);

    // Symmetric vertical & horizontal structural glass gable mullions (z = -5.35..+5.35)
    const vMullionZ = [-5.35, -4.05, -2.7, -1.35, 0.0, 1.35, 2.7, 4.05, 5.35];
    for (const mz of vMullionZ) {
      const topY = vaultY(mz) - 0.08;
      const h = Math.max(0.5, topY - 24.15);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.11), brightWhiteTrimMat);
      m.position.set(-50.44, 24.15 + h * 0.5, mz);
      addTo(atriumUnclipped, m);
    }
    for (const my of [24.22, 25.85, 27.45, 29.15, 30.85, 32.35]) {
      let zL = archZMin;
      let zR = archZMax;
      if (my > 30.08) {
        const dy = Math.min(3.80, my - 30.08);
        const maxZ = 10.72 * Math.sqrt(Math.max(0, 1 - (dy / 3.84) * (dy / 3.84)));
        zL = Math.max(archZMin, -maxZ);
        zR = Math.min(archZMax, maxZ);
      }
      if (zR - zL > 0.4) {
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, zR - zL), brightWhiteTrimMat);
        hBar.position.set(-50.44, my, (zL + zR) * 0.5);
        addTo(atriumUnclipped, hBar);
      }
    }

    const archPts = [];
    for (let i = 0; i <= 14; i++) {
      const z = archZMin + (i / 14) * (archZMax - archZMin);
      archPts.push(new THREE.Vector3(-50.46, vaultY(z) - 0.10, z));
    }
    const archFrame = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 14, 0.22, 5, false),
      deepSlateRecessMat
    );
    addTo(atriumUnclipped, archFrame);

    const buildSpandrel = (z0, z1) => {
      const sh = new THREE.Shape();
      sh.moveTo(z0, 24.15);
      sh.lineTo(z1, 24.15);
      for (let i = 0; i <= 8; i++) {
        const z = z1 - (i / 8) * (z1 - z0);
        sh.lineTo(z, vaultY(z) - 0.04);
      }
      sh.closePath();
      const mesh = new THREE.Mesh(new THREE.ShapeGeometry(sh, 8), spandrelPlasterMat);
      mesh.rotation.y = -Math.PI / 2;
      mesh.position.set(-50.32, 0, 0);
      addTo(atriumUnclipped, mesh);
    };
    buildSpandrel(-10.55, archZMin + 0.08);
    buildSpandrel(archZMax - 0.08, 10.55);

    // Deep dark-slate structural shadow drum (0.50m depth!) + jewel stained-glass oculus
    const oculusDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(oculusR + 0.14, oculusR + 0.14, 0.50, 24, 1, true),
      deepSlateRecessMat
    );
    oculusDrum.rotation.z = Math.PI / 2;
    oculusDrum.position.set(-50.63, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDrum);

    const oculusDisc = new THREE.Mesh(new THREE.CircleGeometry(oculusR, 24), oculusMat);
    oculusDisc.rotation.y = -Math.PI / 2;
    oculusDisc.position.set(-50.56, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDisc);

    const oculusOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR + 0.18, 0.17, 5, 24),
      brightWhiteTrimMat
    );
    oculusOuterRing.rotation.y = -Math.PI / 2;
    oculusOuterRing.position.set(-50.78, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusOuterRing);

    const oculusDarkLip = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR - 0.02, 0.095, 5, 22),
      matteBlackMat
    );
    oculusDarkLip.rotation.y = -Math.PI / 2;
    oculusDarkLip.position.set(-50.74, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDarkLip);

    // Bright overhead vault interior structural arch ribs + longitudinal skylight purlins
    for (const rx of [-72.0, -65.5, -59.0, -53.2]) {
      const ribPts = [];
      for (let k = 0; k <= 10; k++) {
        const a = (k / 10) * Math.PI;
        ribPts.push(new THREE.Vector3(rx, 30.04 + Math.sin(a) * 3.74, Math.cos(a) * 10.58));
      }
      const rib = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 10, 0.13, 4, false),
        brightWhiteTrimMat
      );
      addTo(atriumUnclipped, rib);
    }
    const purlinGeo = new THREE.BoxGeometry(21.6, 0.12, 0.14);
    for (const pz of [-5.4, 0.0, 5.4]) {
      const purlin = new THREE.Mesh(purlinGeo, brightWhiteTrimMat);
      purlin.position.set(-61.2, vaultY(pz) - 0.14, pz);
      addTo(atriumUnclipped, purlin);
    }
  }

  // ==========================================================================
  // SECTION 2: HERO WIDE DOUBLE-SIDED VERTICAL PHOTOGRAPHIC 'TREETOP ADVENTURE'
  //            ROPE-COURSE BANNER
  //            - bz = -1.45, bw = 5.15 -> right edge sx=46.2% clears centered
  //              (z=0.00) stained-glass oculus outer ring (sx=47.1%) by 100%!
  //            - by = 26.20, bh = 10.8 -> minY = 20.80m (botClamp = 20.68m > 20.52m)
  //              so ZERO peek beneath 1F ceiling into POV-16!
  // ==========================================================================
  {
    const bx = -60.5;
    const bz = -1.45;
    const bw = 5.15;
    const bh = 10.8;
    const by = 26.20;

    const bannerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, bh, bw),
      [treetopBannerMat, treetopBannerMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat]
    );
    bannerMesh.position.set(bx, by, bz);
    addTo(atriumUnclipped, bannerMesh);

    const clampGeo = new THREE.BoxGeometry(0.18, 0.14, bw + 0.12);
    const topClamp = new THREE.Mesh(clampGeo, darkSteelMat);
    topClamp.position.set(bx, by + bh * 0.5 + 0.05, bz);
    const botClamp = new THREE.Mesh(clampGeo, darkSteelMat);
    botClamp.position.set(bx, by - bh * 0.5 - 0.05, bz);
    addTo(atriumUnclipped, topClamp);
    addTo(atriumUnclipped, botClamp);

    const anchorPlateGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.05, 8);
    for (const dz of [-bw * 0.38, bw * 0.38]) {
      const cableZ = bz + dz;
      const topY = vaultY(cableZ) - 0.05;
      const botY = by + bh * 0.5 + 0.10;
      const len = Math.max(0.4, topY - botY);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 5, 1, true), chromeMat);
      wire.position.set(bx, botY + len * 0.5, cableZ);
      const anchorPlate = new THREE.Mesh(anchorPlateGeo, chromeMat);
      anchorPlate.position.set(bx, topY - 0.02, cableZ);
      addTo(atriumUnclipped, wire);
      addTo(atriumUnclipped, anchorPlate);
    }
  }

  // ==========================================================================
  // SECTION 3: OPPOSITE 2F NORTH BALCONY — 3D RECESSED GREY SQUARE-CUTOUT
  //            UPPER ATRIUM FASCIA, HIGH CLERESTORY & BOLD 3-HEAD BLACK
  //            UNDER-SLAB TRACK SPOTLIGHT RIGS (Strictly on Void Rim / Overhead!)
  //            (Removed fake 3F drum/escalator, giant black 2F escalator box,
  //             7.2m 1-sided East 2F occlusion wall & wrong-wall North overlays!)
  // ==========================================================================
  {
    const northRimZ = -10.36; // strictly inside centreCourtVoid (z >= -10.50), ZERO protrusion into 3F North aisle!

    // 3A. True 3D Recessed Grey Square-Cutout Upper Fascia (x = -79.0..-50.0, bottom >= 23.28m!)
    const fasciaLen = 29.2;
    const fasciaCX = -64.5;
    const lowMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.12, 0.20), brightWhiteTrimMat);
    lowMold.position.set(fasciaCX, y3F - 0.66, northRimZ); // bottom = 23.28m (>= 2F + 5.28m!)
    const lowCoveLed = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen - 0.4, 0.035, 0.045), warmLinearCeilMat);
    lowCoveLed.position.set(fasciaCX, y3F - 0.69, northRimZ + 0.09);
    const topMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.14, 0.20), brightWhiteTrimMat);
    topMold.position.set(fasciaCX, y3F + 1.38, northRimZ);
    addTo(midLevelHero, lowMold);
    addTo(midLevelHero, lowCoveLed);
    addTo(midLevelHero, topMold);

    const botGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.52, 0.18), coolGreyFasciaMat);
    botGrey.position.set(fasciaCX, y3F - 0.34, northRimZ); // 23.40..23.92m
    const topGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.56, 0.18), coolGreyFasciaMat);
    topGrey.position.set(fasciaCX, y3F + 1.04, northRimZ);
    addTo(midLevelHero, botGrey);
    addTo(midLevelHero, topGrey);

    const sqPitch = 1.78;
    const sqSize = 0.88;
    const sqY = y3F + 0.33;
    const pillarGeo = new THREE.BoxGeometry(sqPitch - sqSize, sqSize + 0.04, 0.20);
    const recessBoxGeo = new THREE.BoxGeometry(sqSize, sqSize, 0.06);
    const recessBackGeo = new THREE.PlaneGeometry(sqSize - 0.14, sqSize - 0.14);

    for (let i = 0; i < 16; i++) {
      const cx = -77.8 + i * sqPitch;
      const pier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
      pier.position.set(cx - sqPitch * 0.5, sqY, northRimZ);
      addTo(midLevelHero, pier);

      const recessFrame = new THREE.Mesh(recessBoxGeo, deepSlateRecessMat);
      recessFrame.position.set(cx, sqY, northRimZ - 0.08);
      const pane = new THREE.Mesh(recessBackGeo, squareCutoutGlassMat);
      pane.position.set(cx, sqY, northRimZ - 0.045);
      addTo(midLevelHero, recessFrame);
      addTo(midLevelHero, pane);
    }
    const endPier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
    endPier.position.set(-77.8 + 15.5 * sqPitch, sqY, northRimZ);
    addTo(midLevelHero, endPier);

    // 3B. Tall Clean Matte-Ivory Upper Atrium Wall + Sunlit High Clerestory Windows (360° finished)
    const upperWallLower = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 2.75, 0.16), whitePlasterMat);
    upperWallLower.position.set(fasciaCX, 26.82, northRimZ);
    addTo(atriumUnclipped, upperWallLower);

    const clWin = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 1.82), clerestoryGlassMat);
    clWin.position.set(-59.5, 29.10, northRimZ - 0.02);
    addTo(atriumUnclipped, clWin);
    for (let mx = -68.5; mx <= -50.5; mx += 1.5) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.86, 0.14), brightWhiteTrimMat);
      m.position.set(mx, 29.10, northRimZ + 0.02);
      addTo(atriumUnclipped, m);
    }
    const upperWallWest = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.95, 0.16), whitePlasterMat);
    upperWallWest.position.set(-74.0, 29.10, northRimZ);
    addTo(atriumUnclipped, upperWallWest);

    // 3C. Calibrated Non-Blowout Shaded Ivory 2F & 1F Balcony Slab Fascia Ribbons (>= floorY + 5.28m) +
    //     BOLD MATTE-BLACK 3-HEAD UNDER-SLAB TRACK SPOTLIGHT RIGS!
    for (const fy of [y1F, y2F]) {
      const nRibbon = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.72, 0.18), brightWhiteTrimMat);
      nRibbon.position.set(-64.5, fy - 0.36, northRimZ);
      const nReveal = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.055, 0.03), deepSlateRecessMat);
      nReveal.position.set(-64.5, fy - 0.56, northRimZ + 0.095);
      addTo(midLevelHero, nRibbon);
      addTo(midLevelHero, nReveal);
      const eRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 21.2), brightWhiteTrimMat);
      eRibbon.position.set(-50.28, fy - 0.36, 0.0);
      const eReveal = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.055, 21.2), deepSlateRecessMat);
      eReveal.position.set(-50.375, fy - 0.56, 0.0);
      addTo(midLevelHero, eRibbon);
      addTo(midLevelHero, eReveal);
    }

    const trackBarGeo = new THREE.BoxGeometry(2.75, 0.105, 0.095);
    const bracketOutGeo = new THREE.BoxGeometry(0.065, 0.065, 0.56);
    const dropStemGeo = new THREE.BoxGeometry(0.055, 0.48, 0.055);
    const spotCanGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.36, 6);
    const spotLensGeo = new THREE.CircleGeometry(0.092, 6);

    const addBoldSpotlightRig = (cx, yBar, cz, rotY, aimSignZ) => {
      const grp = new THREE.Group();
      grp.position.set(cx, yBar, cz);
      grp.rotation.y = rotY;
      grp.add(new THREE.Mesh(trackBarGeo, matteBlackMat));
      for (const sx of [-1.05, 1.05]) {
        const stem = new THREE.Mesh(dropStemGeo, matteBlackMat);
        stem.position.set(sx, 0.24, 0);
        const brk = new THREE.Mesh(bracketOutGeo, matteBlackMat);
        brk.position.set(sx, 0.46, -0.26 * aimSignZ);
        grp.add(stem, brk);
      }
      for (const sx of [-0.90, 0.0, 0.90]) {
        const can = new THREE.Mesh(spotCanGeo, matteBlackMat);
        can.position.set(sx, -0.21, 0.06 * aimSignZ);
        can.rotation.x = 0.62 * aimSignZ;
        can.rotation.z = sx * 0.16;
        grp.add(can);
        const lens = new THREE.Mesh(spotLensGeo, warmSpotLensMat);
        lens.position.set(sx, -0.34, 0.17 * aimSignZ);
        lens.rotation.x = Math.PI / 2 + 0.62 * aimSignZ;
        grp.add(lens);
      }
      addTo(midLevelHero, grp);
    };

    // 4 bold black under-slab track spotlight rigs along opposite 2F North slab
    for (const sx of [-74.0, -67.2, -60.6, -53.8]) {
      addBoldSpotlightRig(sx, y2F - 0.96, northRimZ + 0.56, 0, 1);
    }
    // 2 bold black under-slab track spotlight rigs along East 2F slab edge
    addBoldSpotlightRig(-50.86, y2F - 0.96, -4.4, Math.PI / 2, -1);
    addBoldSpotlightRig(-50.86, y2F - 0.96, 5.4, Math.PI / 2, -1);

    // 3D-A. CANONICAL 2F NORTH 'WONDERMAMA' FLAGSHIP (Owns unified lot S120A: x ∈ [-54.78, -43.38]!)
    //       Full self-contained shell (externalFullFacadeLots=['S120A']) -> ZERO center pilaster,
    //       storeH=4.96 aligned fascia + clean 4.96..5.40 slab bulkhead (ZERO low soffit < 23.28m)!
    {
      let wmXMin = -54.78;
      let wmXMax = -43.38;
      if (Array.isArray(ctx.STORES)) {
        const s120a = ctx.STORES.find((s) => s.floor === 3 && s.lot === 'S120A');
        if (s120a) {
          wmXMin = s120a.x - s120a.width * 0.5;
          wmXMax = s120a.x + s120a.width * 0.5;
        }
      }
      const wx = (wmXMin + wmXMax) * 0.5;
      const wW = wmXMax - wmXMin;
      const fasciaFrontZ = -21.64; // flush with North storefront line (strictly behind walkZ = -21.4!)

      // Neutral ivory plaster bulkhead sealing storeH=4.96 up to 23.40m slab (flush vertical plane, 0 low soffit!)
      const wmBulkhead = new THREE.Mesh(new THREE.BoxGeometry(wW, 0.44, 0.14), whitePlasterMat);
      wmBulkhead.position.set(wx, y2F + 5.18, fasciaFrontZ - 0.16);
      addTo(midLevelHero, wmBulkhead);

      // Sleek backlit cyan-on-obsidian WONDERMAMA fascia strictly within y = y2F + 3.64 .. 4.96!
      const wmFascia = new THREE.Mesh(
        new THREE.BoxGeometry(wW, 1.32, 0.24),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, wondermamaMat, matteBlackMat]
      );
      wmFascia.position.set(wx, y2F + 4.30, fasciaFrontZ - 0.12);
      addTo(midLevelHero, wmFascia);

      // Flush dark timber & botanical greenery perimeter framing piers (strictly at outer lot edges, ZERO center pier!)
      for (const px of [wmXMin + 0.30, wmXMax - 0.30]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.56, 3.64, 0.38), matteBlackMat);
        pier.position.set(px, y2F + 1.82, -22.14);
        const ivy = new THREE.Mesh(new THREE.BoxGeometry(0.44, 3.04, 0.14), foliageMat);
        ivy.position.set(px, y2F + 1.82, -21.92);
        addTo(midLevelHero, pier);
        addTo(midLevelHero, ivy);
      }

      // Recessed warm wood-slat Malaysian fusion dining room inside S120A (z = -25.44..-22.20, enclosed sides!)
      const wmBackWall = new THREE.Mesh(
        new THREE.BoxGeometry(wW - 0.64, 3.62, 0.10),
        [warmWalnutMat, warmWalnutMat, warmWalnutMat, warmWalnutMat, wondermamaIntMat, warmWalnutMat]
      );
      wmBackWall.position.set(wx, y2F + 1.81, -25.44);
      const wmIntFloor = new THREE.Mesh(new THREE.BoxGeometry(wW - 0.64, 0.04, 3.24), warmWalnutMat);
      wmIntFloor.position.set(wx, y2F + 0.06, -23.86);
      const wmIntCeil = new THREE.Mesh(new THREE.BoxGeometry(wW - 0.64, 0.06, 3.24), warmWalnutMat);
      wmIntCeil.position.set(wx, y2F + 3.61, -23.86);
      for (const sx of [wmXMin + 0.14, wmXMax - 0.14]) {
        const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.64, 3.28), warmWalnutMat);
        sideWall.position.set(sx, y2F + 1.82, -23.84);
        addTo(midLevelHero, sideWall);
      }
      addTo(midLevelHero, wmBackWall);
      addTo(midLevelHero, wmIntFloor);
      addTo(midLevelHero, wmIntCeil);

      // Flanking glazed shopfront window bays w/ interior low oak planters (leaving generous ~6.8m open center entrance!)
      const sideBayW = 2.05;
      for (const side of [-1, 1]) {
        const bayCx = side < 0 ? wmXMin + 0.58 + sideBayW * 0.5 : wmXMax - 0.58 - sideBayW * 0.5;
        const innerPostX = side < 0 ? wmXMin + 0.58 + sideBayW : wmXMax - 0.58 - sideBayW;
        const mullionPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 3.62, 0.08), darkSteelMat);
        mullionPost.position.set(innerPostX, y2F + 1.81, -21.96);
        const topRail = new THREE.Mesh(new THREE.BoxGeometry(sideBayW, 0.07, 0.08), darkSteelMat);
        topRail.position.set(bayCx, y2F + 3.58, -21.96);
        const botRail = new THREE.Mesh(new THREE.BoxGeometry(sideBayW, 0.10, 0.08), darkSteelMat);
        botRail.position.set(bayCx, y2F + 0.08, -21.96);
        const glassPane = new THREE.Mesh(new THREE.BoxGeometry(sideBayW - 0.06, 3.44, 0.02), clearGlassMat);
        glassPane.position.set(bayCx, y2F + 1.82, -21.96);
        const planterBox = new THREE.Mesh(new THREE.BoxGeometry(sideBayW - 0.24, 0.44, 0.34), warmWalnutMat);
        planterBox.position.set(bayCx, y2F + 0.26, -22.24);
        const planterGreens = new THREE.Mesh(new THREE.BoxGeometry(sideBayW - 0.34, 0.28, 0.26), foliageMat);
        planterGreens.position.set(bayCx, y2F + 0.56, -22.24);
        addTo(midLevelHero, mullionPost);
        addTo(midLevelHero, topRail);
        addTo(midLevelHero, botRail);
        addTo(midLevelHero, glassPane);
        addTo(midLevelHero, planterBox);
        addTo(midLevelHero, planterGreens);
      }

      // Recessed host reception podium & glowing menu stand strictly inside entrance alcove (z = -22.38 < -21.64!)
      const hostX = wmXMin + 3.05;
      const hostBase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.04, 0.48), flutedWalnutMat);
      hostBase.position.set(hostX, y2F + 0.54, -22.42);
      const hostTop = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.05, 0.54), brassAccentMat);
      hostTop.position.set(hostX, y2F + 1.08, -22.42);
      const hostMenu = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.68), wondermamaMenuMat);
      hostMenu.position.set(hostX, y2F + 0.62, -22.17);
      addTo(midLevelHero, hostBase);
      addTo(midLevelHero, hostTop);
      addTo(midLevelHero, hostMenu);

      // Warm hanging dining globe pendants (w/ suspension cords + brass shades to wmIntCeil!), oak tables & tucked chairs
      const wmCordGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.88, 4, 1, true);
      const wmShadeGeo = new THREE.CylinderGeometry(0.05, 0.20, 0.14, 8, 1, true);
      const wmGlobeGeo = new THREE.IcosahedronGeometry(0.14, 0);
      const wmTblGeo = new THREE.BoxGeometry(1.15, 0.05, 0.74);
      const wmPedGeo = new THREE.CylinderGeometry(0.05, 0.07, 0.72, 6);
      const wmPlateGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.02, 8);
      const wmChairSeatGeo = new THREE.BoxGeometry(0.38, 0.045, 0.36);
      const wmChairBackGeo = new THREE.BoxGeometry(0.38, 0.36, 0.045);
      const wmChairLegGeo = new THREE.BoxGeometry(0.30, 0.42, 0.05);
      for (const gx of [-3.6, -1.2, 1.2, 3.6]) {
        const cord = new THREE.Mesh(wmCordGeo, matteBlackMat);
        cord.position.set(wx + gx, y2F + 3.16, -23.25);
        const shade = new THREE.Mesh(wmShadeGeo, brassAccentMat);
        shade.position.set(wx + gx, y2F + 2.75, -23.25);
        const gb = new THREE.Mesh(wmGlobeGeo, warmGlobeMat);
        gb.position.set(wx + gx, y2F + 2.66, -23.25);
        const tbl = new THREE.Mesh(wmTblGeo, cafeOakMat);
        tbl.position.set(wx + gx, y2F + 0.76, -23.25);
        const ped = new THREE.Mesh(wmPedGeo, matteBlackMat);
        ped.position.set(wx + gx, y2F + 0.38, -23.25);
        const plateL = new THREE.Mesh(wmPlateGeo, brightWhiteTrimMat);
        plateL.position.set(wx + gx - 0.28, y2F + 0.80, -23.25);
        const plateR = new THREE.Mesh(wmPlateGeo, brightWhiteTrimMat);
        plateR.position.set(wx + gx + 0.28, y2F + 0.80, -23.25);
        addTo(midLevelHero, cord);
        addTo(midLevelHero, shade);
        addTo(midLevelHero, gb);
        addTo(midLevelHero, tbl);
        addTo(midLevelHero, ped);
        addTo(midLevelHero, plateL);
        addTo(midLevelHero, plateR);

        for (const chSide of [-1, 1]) {
          const chG = new THREE.Group();
          chG.position.set(wx + gx + chSide * 0.62, y2F + 0.04, -23.25);
          chG.rotation.y = chSide > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          const seat = new THREE.Mesh(wmChairSeatGeo, warmWalnutMat);
          seat.position.set(0, 0.44, 0);
          const back = new THREE.Mesh(wmChairBackGeo, warmWalnutMat);
          back.position.set(0, 0.63, -0.16);
          const leg = new THREE.Mesh(wmChairLegGeo, matteBlackMat);
          leg.position.set(0, 0.21, 0);
          chG.add(seat, back, leg);
          addTo(midLevelHero, chG);
        }
      }
    }

    // 3D-B. CURVED WHITE 3F ESCALATOR DRUM CLADDING AROUND REAL ow-dn-3 LANDING (x=-46.2, z=5.4)
    //       + OVERHEAD GLOWING 'Wi Fi' PORTAL HEADER (y=22.05m, 100% open walk-under!)
    //       + FLUSH EAST PORTAL BULKHEAD 'AEON STYLE • LIVING' FASCIA ON REAL x=-28.0 BEAM!
    {
      const escZ = 5.4; // exact z of real ow-dn-3 (2F->3F) escalator in mallLayout.js!
      const drumX = -46.2;
      const drumR = 1.92;
      const doubleWhiteTrimMat = new THREE.MeshStandardMaterial({
        color: '#dcd9d1',
        roughness: 0.38,
        metalness: 0.06,
        side: THREE.DoubleSide
      });

      // Curved grooved white architectural drum strictly OVERHEAD at 3F slab rim (y = 23.28 .. 24.12m!)
      const drumMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(drumR, drumR, 0.84, 16, 1, true, Math.PI, Math.PI),
        doubleWhiteTrimMat
      );
      drumMesh.position.set(drumX, y3F - 0.30, escZ);
      addTo(midLevelHero, drumMesh);

      const drumCap = new THREE.Mesh(
        new THREE.CircleGeometry(drumR, 16, Math.PI * 0.5, Math.PI),
        spandrelPlasterMat
      );
      drumCap.rotation.x = Math.PI / 2;
      drumCap.position.set(drumX, y3F - 0.72, escZ); // 23.28m >= y2F + 5.28m!
      addTo(midLevelHero, drumCap);

      // Subtle warm recessed LED halo arc tucked flush beneath curved 3F drum rim
      const drumLedArc = new THREE.Mesh(
        new THREE.TorusGeometry(drumR - 0.08, 0.022, 4, 14, Math.PI),
        warmLinearCeilMat
      );
      drumLedArc.rotation.x = Math.PI / 2;
      drumLedArc.rotation.z = Math.PI * 0.5;
      drumLedArc.position.set(drumX, y3F - 0.725, escZ);
      addTo(midLevelHero, drumLedArc);

      // 3 crisp architectural shadow grooves wrapping curved white drum
      const grooveGeo = new THREE.TorusGeometry(drumR + 0.018, 0.024, 4, 14, Math.PI);
      for (const gy of [y3F - 0.58, y3F - 0.36, y3F - 0.14]) {
        const groove = new THREE.Mesh(grooveGeo, deepSlateRecessMat);
        groove.rotation.x = Math.PI / 2;
        groove.rotation.z = Math.PI * 0.5;
        groove.position.set(drumX, gy, escZ);
        addTo(midLevelHero, groove);
      }

      // Curved varnished-oak & glass balustrade crowning the 3F escalator well nose (y=24.0..25.12, z=3.48..7.32 — clear of z=9.0!)
      const drumOakRail = new THREE.Mesh(
        new THREE.TorusGeometry(drumR - 0.04, 0.048, 5, 16, Math.PI),
        varnishedOakMat
      );
      drumOakRail.rotation.x = Math.PI / 2;
      drumOakRail.rotation.z = Math.PI * 0.5;
      drumOakRail.position.set(drumX, y3F + 1.12, escZ);
      addTo(midLevelHero, drumOakRail);

      const drumMidBar = new THREE.Mesh(
        new THREE.TorusGeometry(drumR - 0.04, 0.024, 4, 14, Math.PI),
        darkSteelMat
      );
      drumMidBar.rotation.x = Math.PI / 2;
      drumMidBar.rotation.z = Math.PI * 0.5;
      drumMidBar.position.set(drumX, y3F + 0.22, escZ);
      addTo(midLevelHero, drumMidBar);

      const drumGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(drumR - 0.05, drumR - 0.05, 0.92, 14, 1, true, Math.PI, Math.PI),
        clearGlassMat
      );
      drumGlass.position.set(drumX, y3F + 0.64, escZ);
      addTo(midLevelHero, drumGlass);

      for (let i = 0; i <= 6; i++) {
        const a = Math.PI + (i / 6) * Math.PI;
        const px = drumX + Math.sin(a) * (drumR - 0.05);
        const pz = escZ + Math.cos(a) * (drumR - 0.05);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.048, 1.02, 0.048), darkSteelMat);
        post.position.set(px, y3F + 0.60, pz);
        addTo(midLevelHero, post);
      }

      // Crisp Glowing Backlit 'Wi Fi' Pill Sign STRICTLY OVERHEAD above real 2F ow-dn-3 landing (y=22.05m, 3.73m headroom!)
      const wifiSign = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.64, 1.84),
        [wifiMat, wifiMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat]
      );
      wifiSign.position.set(-47.4, y2F + 4.05, escZ);
      addTo(midLevelHero, wifiSign);
      const stalkTop = y3F - 0.72; // flush into raised 23.28m drumCap!
      const stalkBot = y2F + 4.05 + 0.32;
      const stalkLen = Math.max(0.2, stalkTop - stalkBot);
      for (const wz of [-0.56, 0.56]) {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, stalkLen, 4, 1, true), chromeMat);
        stalk.position.set(-47.4, stalkBot + stalkLen * 0.5, escZ + wz);
        addTo(midLevelHero, stalk);
      }

      // Real East 2F Portal 'AEON STYLE • LIVING' Anchor Fascia mounted FLUSH onto West face of real x=-28.0 structural beam!
      // - Top y=23.38m seals flush into 23.40m ceiling slab (4.44m clear headroom underneath, ZERO floating gap!)
      // - West (-X) face shows crimson AEON STYLE • LIVING directly beneath the oculus (sx=53..62%);
      //   East (+X) face is clean white plaster flush against jBeam so ZERO floating box appears from 2F Promenade!
      const aeonFascia = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.94, 9.2),
        [brightWhiteTrimMat, aeonStyleMat, brightWhiteTrimMat, brightWhiteTrimMat, brightWhiteTrimMat, brightWhiteTrimMat]
      );
      aeonFascia.position.set(-28.36, y2F + 4.91, -3.0);
      const aeonTrimBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 9.24), chromeMat);
      aeonTrimBar.position.set(-28.36, y2F + 4.43, -3.0);
      addTo(midLevelHero, aeonFascia);
      addTo(midLevelHero, aeonTrimBar);
    }
  }

  // ==========================================================================
  // SECTION 4: OPEN-SIDED DARK-STEEL PERGOLA 1F ATRIUM CAFE (y = 12..15.4)
  //            Consolidated strictly onto 1F North Balcony Rim:
  //              x = -63.40..-55.80, z = -12.76..-10.68
  //            - 100% CLEAR of ow-up-2 / ow-dn-2 East escalator aprons (>=10.2m!)
  //            - 0.0% overhang over centreCourtVoid (maxZ = -10.64 < -10.50)
  //            - >=0.90m clear of col (-65,-11.3), >=1.54m clear of k-boost
  //              teleport (-54.2,-11.3), >=7.9m unobstructed North walkway!
  //            Sleek open-sided steel pergola + ice-blue top LED rim, compact
  //            waist-high walnut/marble espresso bar, 10 glowing frosted
  //            milk-glass globe pendants, 4 warm-oak bistro tables & seated
  //            patrons — ZERO enclosing walls, FULL 360° walkway clearance!
  // ==========================================================================
  {
    const canopyY = y1F + 3.24; // 15.24m (3.24m clear headroom!)
    const soffitY1F = y2F - 0.58; // 17.42m

    // 4A. Open-Sided Matte-Black Steel Pergola Frame (North Balcony Rim — ZERO East escalator obstruction!)
    const postGeoC = new THREE.BoxGeometry(0.11, 3.20, 0.11);
    const crossBeamGeoC = new THREE.BoxGeometry(0.12, 0.18, 2.04);
    for (const px of [-63.4, -59.6, -55.8]) {
      for (const pz of [-12.76, -10.72]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.62, pz);
        addTo(midLevelHero, post);
      }
      const tieBeam = new THREE.Mesh(crossBeamGeoC, matteBlackMat);
      tieBeam.position.set(px, canopyY, -11.74);
      addTo(midLevelHero, tieBeam);
    }
    const neBeamF = new THREE.Mesh(new THREE.BoxGeometry(7.72, 0.22, 0.14), matteBlackMat);
    neBeamF.position.set(-59.6, canopyY, -10.72);
    const neBeamB = new THREE.Mesh(new THREE.BoxGeometry(7.72, 0.22, 0.14), matteBlackMat);
    neBeamB.position.set(-59.6, canopyY, -12.76);
    const neTopLed = new THREE.Mesh(new THREE.BoxGeometry(7.72, 0.09, 0.06), coolLedStripMat);
    neTopLed.position.set(-59.6, canopyY + 0.11, -10.64);
    addTo(midLevelHero, neBeamF);
    addTo(midLevelHero, neBeamB);
    addTo(midLevelHero, neTopLed);

    // Open matte-black architectural steel louver rafters across pergola canopy (visible from 2F POV-17!)
    const louverGeo = new THREE.BoxGeometry(0.055, 0.11, 1.98);
    for (let lx = -62.75; lx <= -56.45; lx += 0.78) {
      const louver = new THREE.Mesh(louverGeo, matteBlackMat);
      louver.position.set(lx, canopyY + 0.02, -11.74);
      addTo(midLevelHero, louver);
    }

    // Sleek Hi-DPI Atrium Espresso Bar header plaque flush on front steel beam (z = -10.64, 0% void overhang!)
    const cafeSign = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.44, 0.04),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, atriumCafeSignMat, atriumCafeSignMat]
    );
    cafeSign.position.set(-59.6, canopyY - 0.14, -10.64);
    addTo(midLevelHero, cafeSign);

    // Compact Waist-High Open Espresso Bar Counter strictly hugging North void rim (h = 1.02m, z = -11.06, 360° fluted walnut finish!)
    const neCounter = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.96, 0.56), flutedWalnutMat);
    neCounter.position.set(-59.6, y1F + 0.48, -11.06);
    const neMarble = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.06, 0.68), creamMarbleMat);
    neMarble.position.set(-59.6, y1F + 0.99, -11.06);
    const neToeLed = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.045, 0.60), warmLinearCeilMat);
    neToeLed.position.set(-59.6, y1F + 0.08, -11.06);
    const esp1 = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.40, 0.38), chromeMat);
    esp1.position.set(-60.8, y1F + 1.22, -11.06);
    const grinder = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.34, 8), matteBlackMat);
    grinder.position.set(-61.48, y1F + 1.19, -11.06);
    const posStand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.10), matteBlackMat);
    posStand.position.set(-59.82, y1F + 1.14, -11.06);
    const vit1 = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.44, 0.48), clearGlassMat);
    vit1.position.set(-58.6, y1F + 1.24, -11.06);
    const vitLed1 = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.035, 0.36), warmLinearCeilMat);
    vitLed1.position.set(-58.6, y1F + 1.44, -11.06);
    const pastryTrayGeo = new THREE.BoxGeometry(0.32, 0.025, 0.26);
    const pastryItemGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.07, 6);
    for (const pxOff of [-0.42, 0.0, 0.42]) {
      const tray = new THREE.Mesh(pastryTrayGeo, brightWhiteTrimMat);
      tray.position.set(-58.6 + pxOff, y1F + 1.04, -11.06);
      const pastry = new THREE.Mesh(pastryItemGeo, pastryGoldMat);
      pastry.position.set(-58.6 + pxOff, y1F + 1.09, -11.06);
      addTo(midLevelHero, tray);
      addTo(midLevelHero, pastry);
    }
    addTo(midLevelHero, neCounter);
    addTo(midLevelHero, neMarble);
    addTo(midLevelHero, neToeLed);
    addTo(midLevelHero, esp1);
    addTo(midLevelHero, grinder);
    addTo(midLevelHero, posStand);
    addTo(midLevelHero, vit1);
    addTo(midLevelHero, vitLed1);
    addContactShadow(midLevelHero, -59.6, y1F, -11.06, 5.0, 0.88);

    // 4B. 10 Bold Warm Glowing Frosted Milk-Glass Globe Pendant Lights across North-Rim Pergola!
    const globeGeo = new THREE.IcosahedronGeometry(0.18, 0);
    const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.0, 4, 1, true);
    const pendantSpots = [
      [-62.8, y1F + 2.54, -11.32],
      [-62.0, y1F + 2.72, -12.06],
      [-61.2, y1F + 2.50, -11.32],
      [-60.4, y1F + 2.70, -12.06],
      [-59.6, y1F + 2.52, -11.32],
      [-58.8, y1F + 2.74, -12.06],
      [-58.0, y1F + 2.50, -11.32],
      [-57.2, y1F + 2.68, -12.06],
      [-56.4, y1F + 2.54, -11.32],
      [-56.1, y1F + 2.72, -12.06]
    ];

    for (const [gx, gy, gz] of pendantSpots) {
      const ceilTop = Math.min(soffitY1F, canopyY);
      const cordLen = Math.max(0.35, ceilTop - gy);
      const cord = new THREE.Mesh(cordGeo, matteBlackMat);
      cord.scale.set(1, cordLen, 1);
      cord.position.set(gx, gy + cordLen * 0.5, gz);
      const globe = new THREE.Mesh(globeGeo, warmGlobeMat);
      globe.position.set(gx, gy, gz);
      addTo(midLevelHero, cord);
      addTo(midLevelHero, globe);
    }

    // 4C. 4 Open Sculpted Warm-Oak Bistro Tables, Chairs & Cozy Seated Cafe Patrons
    //     Chairs oriented East/West along table axis so 100% of seating stays strictly inside pergola footprint!
    const tblTopGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.045, 8);
    const tblLegGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.70, 5, 1, true);
    const tblBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.035, 6);
    const cupGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.075, 5);
    const chairSeatGeo = new THREE.BoxGeometry(0.38, 0.045, 0.38);
    const chairBackGeo = new THREE.BoxGeometry(0.38, 0.34, 0.045);
    const chairPedGeo = new THREE.BoxGeometry(0.30, 0.42, 0.055);

    const dinerMats = [
      new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#6b1d24', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#d8d2c6', roughness: 0.74 }),
      new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.78 })
    ];
    const skinMat = new THREE.MeshStandardMaterial({ color: '#c89572', roughness: 0.68 });
    const hairMat = new THREE.MeshStandardMaterial({ color: '#1a1716', roughness: 0.74 });
    const denimMat = new THREE.MeshStandardMaterial({ color: '#222b38', roughness: 0.82 });
    const torsoGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.44, 5);
    const headGeo = new THREE.IcosahedronGeometry(0.105, 0);
    const hairGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.07, 5);
    const lapGeo = new THREE.BoxGeometry(0.30, 0.13, 0.32);

    function addSeatedDiner(x, fy, z, rotY, colorIdx) {
      const dg = new THREE.Group();
      dg.position.set(x, fy, z);
      dg.rotation.y = rotY;
      const torso = new THREE.Mesh(torsoGeo, dinerMats[colorIdx % dinerMats.length]);
      torso.position.set(0, 0.72, 0);
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.set(0, 1.04, 0);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, 1.07, -0.01);
      const lap = new THREE.Mesh(lapGeo, denimMat);
      lap.position.set(0, 0.47, 0.10);
      dg.add(torso, head, hair, lap);
      addTo(midLevelHero, dg);
    }

    const tablePositions = [
      [-62.45, -12.06],
      [-60.55, -12.06],
      [-58.65, -12.06],
      [-56.75, -12.06]
    ];
    tablePositions.forEach(([tx, tz], idx) => {
      const top = new THREE.Mesh(tblTopGeo, cafeOakMat);
      top.position.set(tx, y1F + 0.74, tz);
      const leg = new THREE.Mesh(tblLegGeo, matteBlackMat);
      leg.position.set(tx, y1F + 0.37, tz);
      const base = new THREE.Mesh(tblBaseGeo, matteBlackMat);
      base.position.set(tx, y1F + 0.038, tz);
      const cup = new THREE.Mesh(cupGeo, brightWhiteTrimMat);
      cup.position.set(tx + 0.11, y1F + 0.80, tz - 0.08);
      addTo(midLevelHero, top);
      addTo(midLevelHero, leg);
      addTo(midLevelHero, base);
      addTo(midLevelHero, cup);
      addContactShadow(midLevelHero, tx, y1F, tz, 1.05, 1.05);

      for (const side of [-1, 1]) {
        const cxPos = tx + side * 0.54;
        const ch = new THREE.Group();
        ch.position.set(cxPos, y1F, tz);
        ch.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const seat = new THREE.Mesh(chairSeatGeo, matteBlackMat);
        seat.position.set(0, 0.44, 0);
        const back = new THREE.Mesh(chairBackGeo, matteBlackMat);
        back.position.set(0, 0.62, -0.17);
        const ped = new THREE.Mesh(chairPedGeo, matteBlackMat);
        ped.position.set(0, 0.21, 0);
        ch.add(seat, back, ped);
        addTo(midLevelHero, ch);
      }

      // Cozy seated diners (top y = y1F + 1.11m < 1.15m torso wall slice!)
      addSeatedDiner(tx - 0.52, y1F, tz, Math.PI * 0.5 - 0.12, idx);
      if (idx % 2 === 1) {
        addSeatedDiner(tx + 0.52, y1F, tz, -Math.PI * 0.5 + 0.14, idx + 2);
      }
    });
  }

  // ==========================================================================
  // SECTION 5: VOID-RIM HERO BALUSTRADE (VARNISHED OAK + DARK DIAMOND-LATTICE
  //            STEEL + CLEAR GLASS + MEDALLIONS), SMOOTH MIRROR-BRUSHED
  //            STAINLESS CHROME COLUMNS (1F & 2F) & 2F SOUTH SOFFIT TROUGHS
  //            (Removed GF Event Court Pavilion walls choking GF Old Wing!)
  // ==========================================================================
  {
    function addHeroBalustradeRun(x1, z1, x2, z2, fy, { bayPitch = 1.75, offSide = -0.065, fullLattice = true } = {}) {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.4) return;
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const ang = Math.atan2(dx, dz);

      const bg = new THREE.Group();
      bg.position.set(cx, fy, cz);
      bg.rotation.y = ang;

      const oakBase = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.082, len), varnishedOakMat);
      oakBase.position.set(0, 1.115, 0);
      const oakCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, len, 6, 1, true), varnishedOakMat);
      oakCrown.rotation.x = Math.PI / 2;
      oakCrown.position.set(0, 1.148, 0);
      bg.add(oakBase, oakCrown);

      for (const by of [0.14, 0.94]) {
        const railBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.044, len), darkSteelMat);
        railBar.position.set(offSide, by, 0);
        bg.add(railBar);
      }

      const glassPanel = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.86, len), clearGlassMat);
      glassPanel.position.set(offSide * 0.5, 0.56, 0);
      bg.add(glassPanel);

      const bayCount = Math.max(2, Math.round(len / bayPitch));
      const bayStep = len / bayCount;
      const postGeo = new THREE.BoxGeometry(0.048, 1.06, 0.048);
      const diagLen = Math.hypot(bayStep * 0.88, 0.76);
      const diagAng = Math.atan2(bayStep * 0.88, 0.76);
      const diagGeo = new THREE.BoxGeometry(0.022, diagLen, 0.022);
      const medOuterGeo = new THREE.BoxGeometry(0.042, 0.34, 0.34);
      const medInnerGeo = new THREE.BoxGeometry(0.052, 0.22, 0.22);

      for (let i = 0; i <= bayCount; i++) {
        const pz = -len * 0.5 + i * bayStep;
        const post = new THREE.Mesh(postGeo, darkSteelMat);
        post.position.set(offSide, 0.54, pz);
        bg.add(post);

        if (i < bayCount) {
          const midZ = pz + bayStep * 0.5;
          if (fullLattice) {
            const d1 = new THREE.Mesh(diagGeo, darkSteelMat);
            d1.position.set(offSide, 0.54, midZ);
            d1.rotation.x = diagAng;
            const d2 = new THREE.Mesh(diagGeo, darkSteelMat);
            d2.position.set(offSide, 0.54, midZ);
            d2.rotation.x = -diagAng;
            bg.add(d1, d2);
          }

          if (i % 2 === 1) {
            const mOut = new THREE.Mesh(medOuterGeo, darkSteelMat);
            mOut.position.set(offSide, 0.54, midZ);
            const mIn = new THREE.Mesh(medInnerGeo, brightWhiteTrimMat);
            mIn.position.set(offSide, 0.54, midZ);
            mIn.rotation.x = Math.PI / 4;
            bg.add(mOut, mIn);
          }
        }
      }
      addTo(midLevelHero, bg);
    }

    addHeroBalustradeRun(-79.2, 10.50, -50.0, 10.50, y2F, { bayPitch: 1.80, offSide: -0.065, fullLattice: true });
    addHeroBalustradeRun(-50.0, -10.50, -79.0, -10.50, y2F, { bayPitch: 2.65, offSide: 0.065, fullLattice: false });
    addHeroBalustradeRun(-50.0, 10.50, -50.0, -10.50, y1F, { bayPitch: 2.30, offSide: 0.065, fullLattice: true });
    addHeroBalustradeRun(-50.0, -10.50, -76.0, -10.50, y1F, { bayPitch: 2.85, offSide: 0.065, fullLattice: false });

    // Full-Height Smooth Mirror-Brushed Stainless Chrome Columns (1F & 2F)
    const colFullChromeGeo = new THREE.CylinderGeometry(0.556, 0.556, 5.26, 16, 1, false);
    const colWrapGeo = new THREE.CylinderGeometry(0.570, 0.570, 2.82, 16, 1, true);
    const colRingGeo = new THREE.CylinderGeometry(0.580, 0.580, 0.065, 16, 1, true);
    const colPlinthRingGeo = new THREE.CylinderGeometry(0.588, 0.60, 0.16, 14, 1, true);

    for (const cx of [-65, -49]) {
      for (const cz of [-11.3, 11.3]) {
        for (const fy of [y1F, y2F]) {
          // 1F (-49, -11.3) now stands cleanly free West of shifted Boost Juice (pov-16-hero.js);
          // omit ONLY its dark ceilSkirt on 1F so it seats seamlessly into pov-16's flush white plaster ceiling collar!
          const isBoost1FCol = (cx === -49 && cz === -11.3 && fy === y1F);
          const chromeShaft = new THREE.Mesh(colFullChromeGeo, mirrorChromeShaftMat);
          chromeShaft.position.set(cx, fy + 2.68, cz);
          const wrap = new THREE.Mesh(colWrapGeo, diamondWrapMat);
          wrap.position.set(cx, fy + 2.48, cz);
          const topR = new THREE.Mesh(colRingGeo, chromeMat);
          topR.position.set(cx, fy + 3.90, cz);
          const botR = new THREE.Mesh(colRingGeo, chromeMat);
          botR.position.set(cx, fy + 1.06, cz);
          const baseSkirt = new THREE.Mesh(colPlinthRingGeo, darkSteelMat);
          baseSkirt.position.set(cx, fy + 0.08, cz);
          addTo(midLevelHero, chromeShaft);
          addTo(midLevelHero, wrap);
          addTo(midLevelHero, topR);
          addTo(midLevelHero, botR);
          addTo(midLevelHero, baseSkirt);
          if (!isBoost1FCol) {
            const ceilSkirt = new THREE.Mesh(colPlinthRingGeo, darkSteelMat);
            ceilSkirt.position.set(cx, fy + 5.24, cz);
            addTo(midLevelHero, ceilSkirt);
          }
        }
      }
    }

    // Calibrated Right Foreground 2F South Soffit Recessed Linear Ceiling Light Troughs (>= 23.28m!)
    const troughHousingGeo = new THREE.BoxGeometry(5.8, 0.07, 0.62);
    const troughBezelGeo = new THREE.BoxGeometry(5.68, 0.024, 0.50);
    const troughGlowGeo = new THREE.PlaneGeometry(5.55, 0.42);
    for (const tz of [12.35, 15.25]) {
      for (const tx of [-74.5, -67.2, -59.9, -52.6]) {
        const housing = new THREE.Mesh(troughHousingGeo, brightWhiteTrimMat);
        housing.position.set(tx, y2F + 5.345, tz); // 23.31..23.38m (strictly >= 23.28m & < 23.395m slab!)
        const bezel = new THREE.Mesh(troughBezelGeo, deepSlateRecessMat);
        bezel.position.set(tx, y2F + 5.318, tz);
        const glow = new THREE.Mesh(troughGlowGeo, warmLinearCeilMat);
        glow.rotation.x = Math.PI / 2;
        glow.position.set(tx, y2F + 5.304, tz);
        addTo(midLevelHero, housing);
        addTo(midLevelHero, bezel);
        addTo(midLevelHero, glow);
      }
    }

    // Periodic Dark-Charcoal Rectangular Floor Accent Inlay Strips along 1F & 2F Old Wing Centre Court walkways
    // (Strictly at floorY + 0.011 < Reflector y + 0.022 so glossy porcelain reflections mirror storefronts cleanly!)
    const floorInlayGeo = new THREE.PlaneGeometry(3.4, 0.28);
    for (const fy of [y1F, y2F]) {
      for (const iz of [-14.2, 14.2]) {
        for (const ix of [-74.8, -69.6, -64.4, -59.2, -54.0]) {
          const inlay = new THREE.Mesh(floorInlayGeo, charcoalFloorInlayMat);
          inlay.rotation.x = -Math.PI / 2;
          inlay.position.set(ix, fy + 0.011, iz);
          addTo(midLevelHero, inlay);
        }
      }
    }
  }

  return { group };
}
