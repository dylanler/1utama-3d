// ============================================================================
// POV-17 AAA HERO MODULE — 2F OLD WING CENTRE COURT 3-STORY ATRIUM (PHASE 5)
// Locked Camera: floor=3 (2F, y=18.0), x=-79.5, z=11.5, yaw=-1.1471, pitch=0.06
// Phase 5 Final Convergence Polish (#346, #358) tuned for Bloom 1.25 / 0.14:
//  1. Deep Jewel-Tone Cathedral Stained-Glass Compass-Rose Oculus (1024x1024,
//     saturated turquoise/crimson/amber/cobalt + 11px dark lead cames, emissive
//     1.08 inside 0.48m recessed slate drum + AO-contrasted turquoise glass gable)
//  2. Photographic 1024x2048 'Treetop Adventure' Rope-Course Banner (foreground
//     occluding ropes, dappled rainforest depth, dynamic 3/4 off-center shaded
//     climber w/ natural cloth highlights, perspective sunlit braided hemp net)
//  3. Bold High-Contrast Matte-Black 4-Head Under-Slab Track Spotlight Rigs
//     projecting 0.55m proud along opposite 2F & East 2F shaded ivory slab edge
//  4. Prominent Unobstructed L-Shaped Dark-Framed 1F Open Atrium Cafe Island
//     (NE + East rims on walnut plinth, bold charcoal pergola w/ crisp LED rim,
//     16 warm glowing frosted milk-glass globe pendants, 10 bistro tables &
//     seated diners, strictly clear of POV-16 at z=-16.2!)
//  5. Calibrated Non-Blowout PBR Albedos (<=0.85 ivory/plaster, zero milky haze)
//     for crisp WONDERMAMA cyan neon, razor-sharp 'Wi Fi' portal sign, mirror-
//     brushed stainless chrome columns (metalness:0.90, roughness:0.16), right
//     oak+diamond balustrade & crisp sunlit GF Event Court pavilion below!
// ============================================================================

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

function finalizeTex(THREE, canvas, { repeatX = 1, repeatY = 1, anisotropy = 2 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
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
  g.fillText('1', 116, 129);
  g.fillStyle = '#ffffff';
  g.font = '800 18px Arial, sans-serif';
  g.fillText('1 UTAMA', 116, 210);

  g.fillStyle = '#15803d';
  traceRoundRect(g, 200, 76, 272, 120, 26);
  g.fill();
  g.strokeStyle = '#bef264';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#fef08a';
  g.font = '900 36px "Inter", Arial, sans-serif';
  g.fillText('TREETOP', 336, 118);
  g.fillStyle = '#ffffff';
  g.font = '800 30px "Inter", Arial, sans-serif';
  g.fillText('ADVENTURE', 336, 162);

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
  g.fillText('Q', 208, 926);

  g.fillStyle = '#111827';
  g.font = '800 42px "Inter", Arial, sans-serif';
  g.fillText('www.treetopadventure.my', 540, 926);

  g.shadowColor = 'rgba(0, 0, 0, 0.94)';
  g.shadowBlur = 18;
  g.fillStyle = '#ffffff';
  g.font = '800 62px "Inter", Arial, sans-serif';
  g.fillText('Rope Course Adventure for', 512, 1036, 930);
  g.fillStyle = '#fef9c3';
  g.font = '800 62px "Inter", Arial, sans-serif';
  g.fillText('Kids to Explore', 512, 1110, 930);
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
  g.fillText('G FLOOR', 276, 1638);
  g.font = '700 32px "Inter", Arial, sans-serif';
  g.fillText('RAINFOREST', 276, 1692);
  g.restore();

  g.fillStyle = 'rgba(18, 15, 12, 0.90)';
  g.fillRect(0, 1928, 1024, 120);
  g.fillStyle = '#f1f5f9';
  g.font = '700 34px "Inter", Arial, sans-serif';
  g.fillText('G163, GF Rainforest, 1 Utama Shopping Centre', 512, 1988, 960);

  // Subtle fabric skylight edge falloff & vertical tonal contrast
  const vig = g.createLinearGradient(0, 0, 1024, 0);
  vig.addColorStop(0.0, 'rgba(0, 0, 0, 0.28)');
  vig.addColorStop(0.09, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.91, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(1.0, 'rgba(0, 0, 0, 0.28)');
  g.fillStyle = vig;
  g.fillRect(0, 0, 1024, 2048);

  return finalizeTex(THREE, c);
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
  const { c, g } = makeCanvas(512, 512);
  g.fillStyle = '#a42a20';
  g.fillRect(0, 0, 512, 512);

  const drawDiamondBand = (yStart) => {
    const d = 26;
    const rows = 4;
    g.fillStyle = '#f2efe9';
    g.fillRect(0, yStart, 512, rows * d);
    g.fillStyle = '#aa231a';
    for (let r = 0; r < rows; r++) {
      for (let col = -1; col <= Math.ceil(512 / d) + 1; col++) {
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
    g.fillStyle = '#caa232';
    g.fillRect(0, yStart, 512, 3);
    g.fillRect(0, yStart + rows * d - 3, 512, 3);
  };
  drawDiamondBand(6);
  drawDiamondBand(512 - 6 - 104);

  g.fillStyle = 'rgba(246, 244, 240, 0.88)';
  for (let i = 0; i < 4; i++) {
    g.fillRect(58 + i * 16, 178, 8, 156);
    g.fillRect(398 + i * 16, 178, 8, 156);
  }
  g.fillStyle = '#f8fafc';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 32px "Inter", Arial, sans-serif';
  g.fillText('CENTRE COURT', 256, 232);
  g.fillStyle = '#fde68a';
  g.font = '700 20px "Inter", Arial, sans-serif';
  g.fillText('1 UTAMA • OLD WING', 256, 278);

  return finalizeTex(THREE, c, { repeatX: 2, repeatY: 1 });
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
  g.translate(114, 120);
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
  g.font = '900 98px "Inter", Arial, sans-serif';
  g.fillText('Wi Fi', 190, 98);

  return finalizeTex(THREE, c);
}

function createWondermamaSignTex(THREE) {
  const { c, g } = makeCanvas(512, 160);
  g.fillStyle = '#090e17';
  g.fillRect(0, 0, 512, 160);
  g.fillStyle = '#0e7490';
  g.fillRect(0, 148, 512, 12);

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 60px "Inter", Arial, sans-serif';
  g.shadowColor = '#06b6d4';
  g.shadowBlur = 18;
  g.fillStyle = '#06b6d4';
  g.fillText('WONDERMAMA', 256, 74, 468);
  g.shadowBlur = 6;
  g.fillStyle = '#67e8f9';
  g.fillText('WONDERMAMA', 256, 74, 468);
  g.shadowBlur = 0;

  g.fillStyle = '#94a3b8';
  g.font = '700 18px "Inter", Arial, sans-serif';
  g.fillText('MALAYSIAN FUSION DINING • S131', 256, 122, 460);

  return finalizeTex(THREE, c);
}

function createLeftDiningSignTex(THREE) {
  const { c, g } = makeCanvas(512, 160);
  g.fillStyle = '#181411';
  g.fillRect(0, 0, 512, 160);
  for (let x = 0; x < 512; x += 22) {
    g.fillStyle = 'rgba(130, 88, 50, 0.22)';
    g.fillRect(x, 0, 9, 160);
  }
  g.fillStyle = '#b48a4e';
  g.fillRect(0, 150, 512, 10);

  g.beginPath();
  g.arc(386, 80, 44, 0, Math.PI * 2);
  g.fillStyle = '#1e3a8a';
  g.fill();
  g.strokeStyle = '#e8edf4';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#f8fafc';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 34px Georgia, serif';
  g.fillText('番', 386, 82);

  g.textAlign = 'left';
  g.fillStyle = '#fef3c7';
  g.font = '800 38px "Inter", Arial, sans-serif';
  g.fillText('ICHIBAN', 42, 68, 280);
  g.fillStyle = '#fbbf24';
  g.font = '700 20px "Inter", Arial, sans-serif';
  g.fillText('ARTISAN RAMEN & TEA', 44, 108, 280);

  return finalizeTex(THREE, c);
}

function createEast2FGalleryTex(THREE) {
  const { c, g } = makeCanvas(512, 256);
  const bg = g.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0.0, '#c8c1b6');
  bg.addColorStop(0.28, '#a61b1b');
  bg.addColorStop(0.46, '#881616');
  bg.addColorStop(0.48, '#221b17');
  bg.addColorStop(1.0, '#3e3128');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 256);

  g.fillStyle = '#b91c1c';
  g.fillRect(16, 48, 480, 56);
  g.fillStyle = '#f8fafc';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 32px "Inter", Arial, sans-serif';
  g.fillText('AEON STYLE  •  LIVING', 256, 77, 450);

  for (let i = 0; i < 4; i++) {
    const bx = 24 + i * 120;
    const bayGrad = g.createLinearGradient(bx, 118, bx, 242);
    bayGrad.addColorStop(0, '#f3e5c8');
    bayGrad.addColorStop(0.55, '#d8c29e');
    bayGrad.addColorStop(1, '#685440');
    g.fillStyle = bayGrad;
    g.fillRect(bx, 118, 104, 124);
    g.strokeStyle = '#1b2028';
    g.lineWidth = 4;
    g.strokeRect(bx, 118, 104, 124);
    g.fillStyle = 'rgba(72, 54, 40, 0.42)';
    g.fillRect(bx + 10, 154, 84, 6);
    g.fillRect(bx + 10, 192, 84, 6);
  }
  return finalizeTex(THREE, c);
}

function createOldWingDirBladeTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  g.fillStyle = '#661826';
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#8b2437';
  g.fillRect(0, 0, 512, 10);
  g.fillRect(0, 118, 512, 10);
  g.fillStyle = '#ece7de';
  g.fillRect(14, 18, 108, 92);
  g.fillStyle = '#661826';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 18px "Inter", Arial, sans-serif';
  g.fillText('Level', 68, 42);
  g.font = '900 46px "Inter", Arial, sans-serif';
  g.fillText('2', 68, 82);
  g.textAlign = 'left';
  g.fillStyle = '#f8fafc';
  g.font = '800 26px "Inter", Arial, sans-serif';
  g.fillText('← WONDERMAMA • AEON', 140, 48, 354);
  g.fillStyle = '#fde68a';
  g.font = '700 22px "Inter", Arial, sans-serif';
  g.fillText('↑ Escalator • Toilet • Lift', 140, 88, 354);
  return finalizeTex(THREE, c);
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

  const yGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;
  const y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;

  // Multi-floor atrium hero group (noMerge=true so high vault/oculus y>27 and
  // Ground Floor event court y=6..9 NEVER get floor-culled when viewed from 2F!)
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
    metalness: 0.24
  });
  const squareCutoutGlassMat = new THREE.MeshStandardMaterial({
    color: '#d4dee8',
    emissive: '#c4d6e6',
    emissiveIntensity: 0.32,
    roughness: 0.28,
    metalness: 0.06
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
  const warmWalnutMat = new THREE.MeshStandardMaterial({
    color: '#4a2f1d',
    roughness: 0.46,
    metalness: 0.06
  });
  const cafeOakMat = new THREE.MeshStandardMaterial({
    color: '#9c6c3e',
    roughness: 0.38,
    metalness: 0.06
  });
  const creamMarbleMat = new THREE.MeshStandardMaterial({
    color: '#dfd8cb',
    roughness: 0.22,
    metalness: 0.06
  });
  const champagneTrimMat = new THREE.MeshStandardMaterial({
    color: '#c2a468',
    roughness: 0.26,
    metalness: 0.74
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
    depthWrite: false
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
    roughness: 0.22
  });
  const eventArchGlowMat = new THREE.MeshStandardMaterial({
    color: '#e6eef2',
    emissive: '#bae6fd',
    emissiveIntensity: 0.72,
    roughness: 0.24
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
    emissiveIntensity: 1.12,
    roughness: 0.20
  });

  const wondermamaTex = createWondermamaSignTex(THREE);
  const wondermamaMat = new THREE.MeshStandardMaterial({
    map: wondermamaTex,
    emissive: '#ffffff',
    emissiveMap: wondermamaTex,
    emissiveIntensity: 1.18,
    roughness: 0.22
  });

  const leftDiningTex = createLeftDiningSignTex(THREE);
  const leftDiningMat = new THREE.MeshStandardMaterial({
    map: leftDiningTex,
    emissive: '#fff6da',
    emissiveMap: leftDiningTex,
    emissiveIntensity: 0.68,
    roughness: 0.28
  });

  const east2FGalleryTex = createEast2FGalleryTex(THREE);
  const east2FGalleryMat = new THREE.MeshStandardMaterial({
    map: east2FGalleryTex,
    emissive: '#ffe8cc',
    emissiveMap: east2FGalleryTex,
    emissiveIntensity: 0.42,
    roughness: 0.34
  });

  const dirBladeTex = createOldWingDirBladeTex(THREE);
  const dirBladeMat = new THREE.MeshStandardMaterial({
    map: dirBladeTex,
    emissive: '#ffffff',
    emissiveMap: dirBladeTex,
    emissiveIntensity: 0.45,
    roughness: 0.32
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
  // ==========================================================================
  {
    const oculusZ = 2.7;
    const oculusY = 30.35;
    const oculusR = 3.15;
    const archHalfZ = 5.4;
    const archZMin = oculusZ - archHalfZ; // -2.7
    const archZMax = oculusZ + archHalfZ; // +8.1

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

    // Dual-tone vertical & horizontal structural glass gable mullions
    const vMullionZ = [-2.65, -1.35, 0.0, 1.35, 2.7, 4.05, 5.4, 6.75, 8.05];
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
      const mesh = new THREE.Mesh(new THREE.ShapeGeometry(sh, 8), whitePlasterMat);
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

    // Bright overhead vault interior structural arch ribs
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
  }

  // ==========================================================================
  // SECTION 2: HERO WIDE DOUBLE-SIDED VERTICAL PHOTOGRAPHIC 'TREETOP ADVENTURE'
  //            ROPE-COURSE BANNER (1024x2048 Photographic Depth Artwork!)
  // ==========================================================================
  {
    const bx = -60.5;
    const bz = 0.675;
    const bw = 5.35;
    const bh = 12.8;
    const by = 24.8;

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

    for (const dz of [-bw * 0.38, bw * 0.38]) {
      const cableZ = bz + dz;
      const topY = vaultY(cableZ) - 0.05;
      const botY = by + bh * 0.5 + 0.10;
      const len = Math.max(0.4, topY - botY);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 5, 1, true), chromeMat);
      wire.position.set(bx, botY + len * 0.5, cableZ);
      addTo(atriumUnclipped, wire);
    }
  }

  // ==========================================================================
  // SECTION 3: CURVED WHITE-CLAD 3F->2F & 2F->1F CENTRE COURT ESCALATOR BANKS
  //            + RAZOR-SHARP 'Wi Fi' PORTAL SIGN + DETAILED EAST 2F GALLERY
  // ==========================================================================
  {
    const escZ = 7.65;
    const drumR = 2.42;

    const drumMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(drumR, drumR, 1.46, 16, 1, true, Math.PI, Math.PI),
      brightWhiteTrimMat
    );
    drumMesh.position.set(-48.35, y3F - 0.40, escZ);
    addTo(midLevelHero, drumMesh);

    const drumCap = new THREE.Mesh(
      new THREE.CircleGeometry(drumR, 16, Math.PI * 0.5, Math.PI),
      whitePlasterMat
    );
    drumCap.rotation.x = Math.PI / 2;
    drumCap.position.set(-48.35, y3F - 1.13, escZ);
    addTo(midLevelHero, drumCap);

    const grooveGeo = new THREE.TorusGeometry(drumR + 0.018, 0.028, 4, 16, Math.PI);
    for (const gy of [y3F - 0.92, y3F - 0.50, y3F - 0.08]) {
      const groove = new THREE.Mesh(grooveGeo, deepSlateRecessMat);
      groove.rotation.x = Math.PI / 2;
      groove.rotation.z = Math.PI * 0.5;
      groove.position.set(-48.35, gy, escZ);
      addTo(midLevelHero, groove);
    }

    const railArcGeo = new THREE.TorusGeometry(drumR - 0.04, 0.046, 5, 16, Math.PI);
    const drumOakRail = new THREE.Mesh(railArcGeo, varnishedOakMat);
    drumOakRail.rotation.x = Math.PI / 2;
    drumOakRail.rotation.z = Math.PI * 0.5;
    drumOakRail.position.set(-48.35, y3F + 1.38, escZ);
    addTo(midLevelHero, drumOakRail);

    const drumMidBar = new THREE.Mesh(
      new THREE.TorusGeometry(drumR - 0.04, 0.024, 4, 16, Math.PI),
      darkSteelMat
    );
    drumMidBar.rotation.x = Math.PI / 2;
    drumMidBar.rotation.z = Math.PI * 0.5;
    drumMidBar.position.set(-48.35, y3F + 0.44, escZ);
    addTo(midLevelHero, drumMidBar);

    const drumGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(drumR - 0.05, drumR - 0.05, 0.98, 14, 1, true, Math.PI, Math.PI),
      clearGlassMat
    );
    drumGlass.position.set(-48.35, y3F + 0.84, escZ);
    addTo(midLevelHero, drumGlass);

    for (let i = 0; i <= 7; i++) {
      const a = Math.PI + (i / 7) * Math.PI;
      const px = -48.35 + Math.sin(a) * (drumR - 0.05);
      const pz = escZ + Math.cos(a) * (drumR - 0.05);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.06, 0.05), darkSteelMat);
      post.position.set(px, y3F + 0.85, pz);
      addTo(midLevelHero, post);
    }

    // 3F->2F White-Clad Escalator Bank rising behind the 3F drum
    const esc3SlopeLen = 6.8;
    const esc3Pitch = 0.52;
    for (const side of [-1, 1]) {
      const ez = escZ + side * 1.42;
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(esc3SlopeLen, 1.15, 0.24), brightWhiteTrimMat);
      skirt.position.set(-46.6, y3F + 2.35, ez);
      skirt.rotation.z = esc3Pitch;
      addTo(atriumUnclipped, skirt);
      const glassB = new THREE.Mesh(new THREE.BoxGeometry(esc3SlopeLen, 0.78, 0.04), clearGlassMat);
      glassB.position.set(-46.6, y3F + 3.16, ez - side * 0.08);
      glassB.rotation.z = esc3Pitch;
      addTo(atriumUnclipped, glassB);
      const handB = new THREE.Mesh(new THREE.BoxGeometry(esc3SlopeLen + 0.3, 0.09, 0.09), matteBlackMat);
      handB.position.set(-46.6, y3F + 3.58, ez - side * 0.08);
      handB.rotation.z = esc3Pitch;
      addTo(atriumUnclipped, handB);
    }
    const stepGeo3 = new THREE.BoxGeometry(0.46, 0.16, 2.48);
    for (let s = 0; s < 10; s++) {
      const t = s / 9;
      const st = new THREE.Mesh(stepGeo3, s % 2 === 0 ? darkSteelMat : chromeMat);
      st.position.set(-49.2 + t * 5.2, y3F + 0.75 + t * 3.15, escZ);
      addTo(atriumUnclipped, st);
    }
    const esc3Cap = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.72, 3.65), brightWhiteTrimMat);
    esc3Cap.position.set(-44.4, y3F + 4.75, escZ);
    const esc3Led = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 3.35), warmLinearCeilMat);
    esc3Led.position.set(-44.56, y3F + 4.46, escZ);
    addTo(atriumUnclipped, esc3Cap);
    addTo(atriumUnclipped, esc3Led);

    // 2F->1F Escalator Portal Directly Beneath Curved 3F Drum
    const portalDarkBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.75, 3.75), matteBlackMat);
    portalDarkBack.position.set(-45.5, y2F + 2.38, escZ);
    addTo(midLevelHero, portalDarkBack);

    for (const side of [-1, 1]) {
      const jz = escZ + side * 1.82;
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(4.8, 4.75, 0.24), matteBlackMat);
      jamb.position.set(-47.85, y2F + 2.38, jz);
      addTo(midLevelHero, jamb);
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.09), matteBlackMat);
      rail2.position.set(-48.0, y2F + 1.55, escZ + side * 1.32);
      rail2.rotation.z = 0.44;
      const trim2 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.48, 0.14), chromeMat);
      trim2.position.set(-48.0, y2F + 0.92, escZ + side * 1.36);
      trim2.rotation.z = 0.44;
      addTo(midLevelHero, rail2);
      addTo(midLevelHero, trim2);
    }
    const stepGeo2 = new THREE.BoxGeometry(0.36, 0.14, 2.38);
    for (let s = 0; s < 10; s++) {
      const t = s / 9;
      const st = new THREE.Mesh(stepGeo2, s % 2 === 0 ? matteBlackMat : darkSteelMat);
      st.position.set(-50.0 + t * 4.2, y2F + 0.12 + t * 2.15, escZ);
      addTo(midLevelHero, st);
    }
    const combLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 2.36), coolLedStripMat);
    combLed.position.set(-50.15, y2F + 0.08, escZ);
    addTo(midLevelHero, combLed);

    // Crisp Glowing Backlit 'Wi Fi' Pill Sign Centered Over 2F Escalator Portal
    const wifiSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.64, 1.84),
      [wifiMat, wifiMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat]
    );
    wifiSign.position.set(-50.48, y2F + 4.35, escZ);
    addTo(midLevelHero, wifiSign);
    for (const wz of [-0.56, 0.56]) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 4, 1, true), chromeMat);
      stalk.position.set(-50.48, y2F + 4.80, escZ + wz);
      addTo(midLevelHero, stalk);
    }

    // Detailed Warm-Lit Distant East 2F Retail Gallery left of Escalator Portal
    const east2FGallery = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.35), east2FGalleryMat);
    east2FGallery.rotation.y = -Math.PI / 2;
    east2FGallery.position.set(-44.8, y2F + 2.35, 1.2);
    addTo(midLevelHero, east2FGallery);
  }

  // ==========================================================================
  // SECTION 4: OPPOSITE 2F NORTH BALCONY — 3D RECESSED GREY SQUARE-CUTOUT
  //            UPPER FASCIA, BOLD 4-HEAD BLACK ANGLED UNDER-SLAB TRACK
  //            SPOTLIGHT RIGS & FULL-HEIGHT 'WONDERMAMA' + 'ICHIBAN RAMEN'
  // ==========================================================================
  {
    const northRimZ = -10.42;

    // 4A. True 3D Recessed Grey Square-Cutout Upper Fascia (x = -79.0..-50.0)
    const fasciaLen = 29.2;
    const fasciaCX = -64.5;
    const lowMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.14, 0.24), brightWhiteTrimMat);
    lowMold.position.set(fasciaCX, y3F - 0.80, northRimZ);
    const topMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.14, 0.24), brightWhiteTrimMat);
    topMold.position.set(fasciaCX, y3F + 1.38, northRimZ);
    addTo(midLevelHero, lowMold);
    addTo(midLevelHero, topMold);

    const botGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.64, 0.20), coolGreyFasciaMat);
    botGrey.position.set(fasciaCX, y3F - 0.42, northRimZ);
    const topGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.56, 0.20), coolGreyFasciaMat);
    topGrey.position.set(fasciaCX, y3F + 1.04, northRimZ);
    addTo(midLevelHero, botGrey);
    addTo(midLevelHero, topGrey);

    const sqPitch = 1.78;
    const sqSize = 0.88;
    const sqY = y3F + 0.33;
    const pillarGeo = new THREE.BoxGeometry(sqPitch - sqSize, sqSize + 0.04, 0.22);
    const recessBoxGeo = new THREE.BoxGeometry(sqSize, sqSize, 0.06);
    const recessBackGeo = new THREE.PlaneGeometry(sqSize - 0.14, sqSize - 0.14);

    for (let i = 0; i < 16; i++) {
      const cx = -77.8 + i * sqPitch;
      const pier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
      pier.position.set(cx - sqPitch * 0.5, sqY, northRimZ);
      addTo(midLevelHero, pier);

      const recessFrame = new THREE.Mesh(recessBoxGeo, deepSlateRecessMat);
      recessFrame.position.set(cx, sqY, northRimZ - 0.12);
      const pane = new THREE.Mesh(recessBackGeo, squareCutoutGlassMat);
      pane.position.set(cx, sqY, northRimZ - 0.085);
      addTo(midLevelHero, recessFrame);
      addTo(midLevelHero, pane);
    }
    const endPier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
    endPier.position.set(-77.8 + 15.5 * sqPitch, sqY, northRimZ);
    addTo(midLevelHero, endPier);

    // 4B. Tall Clean Matte-Ivory Upper Atrium Wall + Sunlit High Clerestory Windows
    const upperWallLower = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 2.75, 0.16), whitePlasterMat);
    upperWallLower.position.set(fasciaCX, 26.82, northRimZ - 0.02);
    addTo(atriumUnclipped, upperWallLower);

    const clWin = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 1.82), clerestoryGlassMat);
    clWin.position.set(-59.5, 29.10, northRimZ - 0.04);
    addTo(atriumUnclipped, clWin);
    for (let mx = -68.5; mx <= -50.5; mx += 1.5) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.86, 0.14), brightWhiteTrimMat);
      m.position.set(mx, 29.10, northRimZ + 0.02);
      addTo(atriumUnclipped, m);
    }
    const upperWallWest = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.95, 0.16), whitePlasterMat);
    upperWallWest.position.set(-74.0, 29.10, northRimZ - 0.02);
    addTo(atriumUnclipped, upperWallWest);

    // 4C. Calibrated Non-Blowout Shaded Ivory 2F & 1F Balcony Slab Fascia Ribbons +
    //     BOLD MATTE-BLACK 3-HEAD & 4-HEAD UNDER-SLAB TRACK SPOTLIGHT RIGS!
    for (const fy of [y1F, y2F]) {
      const nRibbon = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.88, 0.18), brightWhiteTrimMat);
      nRibbon.position.set(-64.5, fy - 0.42, northRimZ);
      addTo(midLevelHero, nRibbon);
      const eRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.88, 21.2), brightWhiteTrimMat);
      eRibbon.position.set(-50.28, fy - 0.42, 0.0);
      addTo(midLevelHero, eRibbon);
    }

    // Crisp high-contrast 3-head black architectural lighting tracks projecting proudly from 2F slab face!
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

    // 4 bold black under-slab track spotlight rigs along opposite 2F North slab (sx=0..40%, sy=32..42%)
    for (const sx of [-74.0, -67.2, -60.6, -53.8]) {
      addBoldSpotlightRig(sx, y2F - 0.96, northRimZ + 0.56, 0, 1);
    }
    // 2 bold black under-slab track spotlight rigs along East 2F slab edge (sx=44..66%)
    addBoldSpotlightRig(-50.86, y2F - 0.96, -4.4, Math.PI / 2, -1);
    addBoldSpotlightRig(-50.86, y2F - 0.96, 5.4, Math.PI / 2, -1);

    // 4D. FULL-HEIGHT GLOWING CYAN-BLUE 'WONDERMAMA' STOREFRONT (y=18.0..23.28, sx=[24.7..33.3]%)
    {
      const wx = -52.5;
      const wz = -21.25;
      const wmTopCap = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.85, 0.30), matteBlackMat);
      wmTopCap.position.set(wx, y2F + 4.86, wz);
      addTo(midLevelHero, wmTopCap);

      const wmFascia = new THREE.Mesh(
        new THREE.BoxGeometry(8.8, 1.48, 0.30),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, wondermamaMat, matteBlackMat]
      );
      wmFascia.position.set(wx, y2F + 3.72, wz);
      addTo(midLevelHero, wmFascia);

      for (const px of [wx - 4.15, wx + 4.15]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.58, 3.12, 0.36), matteBlackMat);
        pier.position.set(px, y2F + 1.56, wz);
        const ivy = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.75, 0.14), foliageMat);
        ivy.position.set(px, y2F + 1.56, wz + 0.18);
        addTo(midLevelHero, pier);
        addTo(midLevelHero, ivy);
      }

      const wmInterior = new THREE.Mesh(
        new THREE.PlaneGeometry(7.7, 3.05),
        new THREE.MeshStandardMaterial({
          color: '#3f2918',
          emissive: '#884c1c',
          emissiveIntensity: 0.42,
          roughness: 0.65
        })
      );
      wmInterior.position.set(wx, y2F + 1.52, -21.65);
      addTo(midLevelHero, wmInterior);
      const miniGlobeGeo = new THREE.IcosahedronGeometry(0.11, 0);
      for (const gx of [-2.4, -0.8, 0.8, 2.4]) {
        const gb = new THREE.Mesh(miniGlobeGeo, warmGlobeMat);
        gb.position.set(wx + gx, y2F + 2.52, -21.40);
        addTo(midLevelHero, gb);
      }

      const dirSign = new THREE.Mesh(
        new THREE.BoxGeometry(2.65, 0.56, 0.12),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, dirBladeMat, dirBladeMat]
      );
      dirSign.position.set(-58.2, y2F + 4.24, -19.2);
      addTo(midLevelHero, dirSign);
      for (const dx of [-0.95, 0.95]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 4, 1, true), matteBlackMat);
        rod.position.set(-58.2 + dx, y2F + 4.92, -19.2);
        addTo(midLevelHero, rod);
      }
    }

    // 4E. FULL-HEIGHT LEFT 2F DINING STOREFRONT ('ICHIBAN RAMEN', zero POPULAR/HOKKAIDO clash!)
    {
      const bx = -69.5;
      const bz = -21.25;
      const topMask = new THREE.Mesh(new THREE.BoxGeometry(14.2, 1.05, 0.30), warmWalnutMat);
      topMask.position.set(bx, y2F + 4.78, bz);
      addTo(midLevelHero, topMask);

      const diningFascia = new THREE.Mesh(
        new THREE.BoxGeometry(14.2, 1.44, 0.30),
        [warmWalnutMat, warmWalnutMat, warmWalnutMat, warmWalnutMat, leftDiningMat, warmWalnutMat]
      );
      diningFascia.position.set(bx, y2F + 3.68, bz);
      addTo(midLevelHero, diningFascia);

      const diningBack = new THREE.Mesh(
        new THREE.PlaneGeometry(13.6, 3.05),
        new THREE.MeshStandardMaterial({
          color: '#382214',
          emissive: '#764116',
          emissiveIntensity: 0.40,
          roughness: 0.65
        })
      );
      diningBack.position.set(bx, y2F + 1.52, -21.65);
      addTo(midLevelHero, diningBack);

      const lanternGeo = new THREE.IcosahedronGeometry(0.18, 0);
      for (const lx of [-4.2, -1.6, 1.4, 4.2]) {
        const lt = new THREE.Mesh(lanternGeo, warmGlobeMat);
        lt.position.set(bx + lx, y2F + 2.42, -21.38);
        lt.scale.set(1.0, 1.22, 1.0);
        addTo(midLevelHero, lt);
      }
    }
  }

  // ==========================================================================
  // SECTION 5: PROMINENT L-SHAPED 1F OPEN ATRIUM CAFE ISLAND (y = 12.0..15.6)
  //            Bold matte-charcoal architectural pergola w/ crisp top LED rim,
  //            walnut espresso counters, 16 warm hanging frosted milk-glass
  //            globe pendants, 10 oak bistro tables & 14 seated diners!
  //            100% VISIBLE ABOVE DIAGONAL 2F RAIL & STRICTLY CLEAR OF POV-16!
  // ==========================================================================
  {
    const canopyY = y1F + 3.30;
    const deckMat = new THREE.MeshStandardMaterial({ color: '#221f1d', roughness: 0.44, metalness: 0.14 });

    // 5A. NE Open Espresso Bar & Seating Wing (x=-56.4..-49.8, z=-13.2..-10.65, clear of POV-16 z=-16.2!)
    const nePlinth = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.08, 2.55), deckMat);
    nePlinth.position.set(-53.1, y1F + 0.068, -11.92);
    const neBrassTrim = new THREE.Mesh(new THREE.BoxGeometry(6.66, 0.04, 0.05), champagneTrimMat);
    neBrassTrim.position.set(-53.1, y1F + 0.095, -10.64);
    addTo(midLevelHero, nePlinth);
    addTo(midLevelHero, neBrassTrim);

    // Dark-charcoal & walnut espresso bar counter facing directly into Centre Court
    const neCounter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.06, 0.66), matteBlackMat);
    neCounter.position.set(-52.8, y1F + 0.60, -11.12);
    const neWalnut = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.78, 0.06), warmWalnutMat);
    neWalnut.position.set(-52.8, y1F + 0.62, -10.76);
    const neMarble = new THREE.Mesh(new THREE.BoxGeometry(5.72, 0.06, 0.78), creamMarbleMat);
    neMarble.position.set(-52.8, y1F + 1.15, -11.12);
    const neToeLed = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.05, 0.05), warmLinearCeilMat);
    neToeLed.position.set(-52.8, y1F + 0.16, -10.76);
    addTo(midLevelHero, neCounter);
    addTo(midLevelHero, neWalnut);
    addTo(midLevelHero, neMarble);
    addTo(midLevelHero, neToeLed);

    // Bold matte-black steel pergola framing NE cafe wing + crisp ice-blue LED header rim
    const postGeoC = new THREE.BoxGeometry(0.13, 3.24, 0.13);
    for (const px of [-56.25, -53.1, -49.95]) {
      for (const pz of [-13.10, -10.75]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.70, pz);
        addTo(midLevelHero, post);
      }
    }
    const neBeamF = new THREE.Mesh(new THREE.BoxGeometry(6.48, 0.24, 0.16), matteBlackMat);
    neBeamF.position.set(-53.1, canopyY, -10.75);
    const neBeamB = new THREE.Mesh(new THREE.BoxGeometry(6.48, 0.24, 0.16), matteBlackMat);
    neBeamB.position.set(-53.1, canopyY, -13.10);
    const neTopLed = new THREE.Mesh(new THREE.BoxGeometry(6.48, 0.10, 0.07), coolLedStripMat);
    neTopLed.position.set(-53.1, canopyY + 0.10, -10.65);
    addTo(midLevelHero, neBeamF);
    addTo(midLevelHero, neBeamB);
    addTo(midLevelHero, neTopLed);

    // Chrome espresso machine & illuminated glass pastry display vitrine
    const esp1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.44), chromeMat);
    esp1.position.set(-54.2, y1F + 1.42, -11.12);
    const vit1 = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.56, 0.58), clearGlassMat);
    vit1.position.set(-51.8, y1F + 1.44, -11.12);
    const vitLed1 = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.04, 0.42), warmLinearCeilMat);
    vitLed1.position.set(-51.8, y1F + 1.68, -11.12);
    addTo(midLevelHero, esp1);
    addTo(midLevelHero, vit1);
    addTo(midLevelHero, vitLed1);

    // 5B. East Open Atrium Cafe Wing (x=-49.8..-46.1, z=-10.4..-0.2 -> sx=[41..54]%, sy=[27..38]%)
    const eastPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.08, 10.6), deckMat);
    eastPlinth.position.set(-47.95, y1F + 0.068, -5.3);
    const eastBrassTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 10.64), champagneTrimMat);
    eastBrassTrim.position.set(-49.82, y1F + 0.095, -5.3);
    addTo(midLevelHero, eastPlinth);
    addTo(midLevelHero, eastBrassTrim);

    const barZ = -7.8;
    const barLenZ = 5.0;
    const barFront = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.06, barLenZ), matteBlackMat);
    barFront.position.set(-49.25, y1F + 0.60, barZ);
    const barWalnut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, barLenZ - 0.2), warmWalnutMat);
    barWalnut.position.set(-49.60, y1F + 0.62, barZ);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.06, barLenZ + 0.12), creamMarbleMat);
    barTop.position.set(-49.25, y1F + 1.15, barZ);
    const barToeLed = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, barLenZ - 0.1), warmLinearCeilMat);
    barToeLed.position.set(-49.59, y1F + 0.16, barZ);
    addTo(midLevelHero, barFront);
    addTo(midLevelHero, barWalnut);
    addTo(midLevelHero, barTop);
    addTo(midLevelHero, barToeLed);

    for (const px of [-49.50, -46.45]) {
      for (const pz of [-10.35, -5.30]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.70, pz);
        addTo(midLevelHero, post);
      }
      const eBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, barLenZ + 0.20), matteBlackMat);
      eBeam.position.set(px, canopyY, barZ);
      addTo(midLevelHero, eBeam);
    }
    const eastTopLed = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.10, barLenZ + 0.16), coolLedStripMat);
    eastTopLed.position.set(-49.60, canopyY + 0.10, barZ);
    addTo(midLevelHero, eastTopLed);

    // 5C. 16 Bold Warm Glowing Frosted Milk-Glass Globe Pendant Lights (crisp & prominent!)
    const globeGeo = new THREE.IcosahedronGeometry(0.18, 0);
    const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.0, 4, 1, true);
    const pendantSpots = [
      // NE Wing bar pendants (sx ~ 32..41%, sy ~ 33..36%)
      [-55.4, y1F + 2.52, -11.4],
      [-54.1, y1F + 2.70, -11.4],
      [-52.8, y1F + 2.48, -11.4],
      [-51.5, y1F + 2.66, -11.4],
      [-50.4, y1F + 2.50, -11.4],
      // East bar pendants (sx ~ 42..47%, sy ~ 33..36%)
      [-48.9, y1F + 2.56, -9.4],
      [-48.9, y1F + 2.72, -7.8],
      [-48.9, y1F + 2.52, -6.2],
      // Iconic Seated Lounge Warm Globe Pendant Cluster (sx ~ 46..54%, sy ~ 32..36%!)
      [-49.1, y1F + 2.64, -4.6],
      [-48.2, y1F + 2.84, -3.9],
      [-49.1, y1F + 2.48, -3.2],
      [-48.2, y1F + 2.76, -2.5],
      [-49.0, y1F + 2.58, -1.8],
      [-48.1, y1F + 2.80, -1.1],
      [-48.9, y1F + 2.50, -0.4],
      [-48.2, y1F + 2.70, 0.3]
    ];
    const loungeRail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 5.8), matteBlackMat);
    loungeRail.position.set(-48.6, y1F + 3.48, -2.2);
    addTo(midLevelHero, loungeRail);

    for (const [gx, gy, gz] of pendantSpots) {
      const ceilTop = gz < -5.2 ? canopyY : y1F + 3.48;
      const cordLen = Math.max(0.25, ceilTop - gy);
      const cord = new THREE.Mesh(cordGeo, matteBlackMat);
      cord.scale.set(1, cordLen, 1);
      cord.position.set(gx, gy + cordLen * 0.5, gz);
      const globe = new THREE.Mesh(globeGeo, warmGlobeMat);
      globe.position.set(gx, gy, gz);
      addTo(midLevelHero, cord);
      addTo(midLevelHero, globe);
    }

    // 5D. 9 Sculpted Oak Bistro Tables, Chairs & Intimately Seated Diners (100% visible!)
    const tblTopGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.05, 6);
    const tblLegGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.72, 4, 1, true);
    const tblBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.04, 5);
    const cupGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.075, 4);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.05, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.42, 0.05);
    const chairPedGeo = new THREE.BoxGeometry(0.32, 0.44, 0.06);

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
    const torsoGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.48, 5);
    const headGeo = new THREE.IcosahedronGeometry(0.11, 0);
    const hairGeo = new THREE.CylinderGeometry(0.095, 0.12, 0.08, 6);
    const legGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.44, 4, 1, true);
    const lapGeo = new THREE.BoxGeometry(0.32, 0.14, 0.34);

    function addSeatedDiner(x, fy, z, rotY, colorIdx) {
      const dg = new THREE.Group();
      dg.position.set(x, fy, z);
      dg.rotation.y = rotY;
      const torso = new THREE.Mesh(torsoGeo, dinerMats[colorIdx % dinerMats.length]);
      torso.position.set(0, 0.76, 0);
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.set(0, 1.12, 0);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, 1.15, -0.01);
      const lap = new THREE.Mesh(lapGeo, denimMat);
      lap.position.set(0, 0.50, 0.10);
      for (const lx of [-0.09, 0.09]) {
        const leg = new THREE.Mesh(legGeo, denimMat);
        leg.position.set(lx, 0.24, 0.22);
        dg.add(leg);
      }
      dg.add(torso, head, hair, lap);
      addTo(midLevelHero, dg);
    }

    const tablePositions = [
      // NE corner cafe seating tables
      [-55.2, -12.1],
      [-52.6, -12.2],
      // East lounge cafe seating tables
      [-48.85, -4.6],
      [-47.35, -4.2],
      [-48.85, -2.9],
      [-47.35, -2.5],
      [-48.85, -1.2],
      [-47.35, -0.8],
      [-48.75, 0.4]
    ];
    tablePositions.forEach(([tx, tz], idx) => {
      const fyT = y1F + 0.08;
      const top = new THREE.Mesh(tblTopGeo, cafeOakMat);
      top.position.set(tx, fyT + 0.74, tz);
      const leg = new THREE.Mesh(tblLegGeo, matteBlackMat);
      leg.position.set(tx, fyT + 0.37, tz);
      const base = new THREE.Mesh(tblBaseGeo, matteBlackMat);
      base.position.set(tx, fyT + 0.04, tz);
      const cup = new THREE.Mesh(cupGeo, brightWhiteTrimMat);
      cup.position.set(tx + 0.12, fyT + 0.80, tz - 0.08);
      addTo(midLevelHero, top);
      addTo(midLevelHero, leg);
      addTo(midLevelHero, base);
      addTo(midLevelHero, cup);
      addContactShadow(midLevelHero, tx, fyT, tz, 1.05, 1.05);

      for (const side of [-1, 1]) {
        const cz = tz + side * 0.60;
        const ch = new THREE.Group();
        ch.position.set(tx, fyT, cz);
        ch.rotation.y = side > 0 ? Math.PI : 0;
        const seat = new THREE.Mesh(chairSeatGeo, matteBlackMat);
        seat.position.set(0, 0.46, 0);
        const back = new THREE.Mesh(chairBackGeo, matteBlackMat);
        back.position.set(0, 0.68, -0.18);
        const ped = new THREE.Mesh(chairPedGeo, matteBlackMat);
        ped.position.set(0, 0.22, 0);
        ch.add(seat, back, ped);
        addTo(midLevelHero, ch);
      }

      addSeatedDiner(tx, fyT, tz - 0.58, 0.12, idx);
      if (idx % 2 === 0) {
        addSeatedDiner(tx, fyT, tz + 0.58, Math.PI - 0.15, idx + 2);
      }
    });
  }

  // ==========================================================================
  // SECTION 6: CRISP SUNLIT GROUND FLOOR EVENT COURT PAVILION (y = 6.028..9.8)
  //            Calibrated non-blowout travertine stage + twin curved white arches
  //            noMerge=true -> visible from 2F, clear of POV-13 behind x=-66!
  // ==========================================================================
  {
    const evX = -57.0;
    const evZ = -4.4;

    const stageTop = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.18, 10.2), creamMarbleMat);
    stageTop.position.set(evX, yGF + 0.118, evZ);
    addTo(atriumUnclipped, stageTop);

    const curbFront = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 10.36), champagneTrimMat);
    curbFront.position.set(evX - 5.44, yGF + 0.13, evZ);
    const curbLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 10.26), warmLinearCeilMat);
    curbLed.position.set(evX - 5.52, yGF + 0.08, evZ);
    addTo(atriumUnclipped, curbFront);
    addTo(atriumUnclipped, curbLed);
    addContactShadow(atriumUnclipped, evX, yGF, evZ, 12.2, 11.6);

    const archOutGeo = new THREE.TorusGeometry(2.45, 0.28, 5, 14, Math.PI);
    const archGlowGeo = new THREE.TorusGeometry(2.14, 0.12, 4, 14, Math.PI);
    for (const ax of [evX - 1.9, evX + 2.1]) {
      const aOut = new THREE.Mesh(archOutGeo, brightWhiteTrimMat);
      aOut.rotation.y = Math.PI / 2;
      aOut.position.set(ax, yGF + 1.05, evZ);
      const aGlow = new THREE.Mesh(archGlowGeo, eventArchGlowMat);
      aGlow.rotation.y = Math.PI / 2;
      aGlow.position.set(ax, yGF + 1.05, evZ);
      for (const dz of [-2.45, 2.45]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.02, 0.56), brightWhiteTrimMat);
        leg.position.set(ax, yGF + 0.66, evZ + dz);
        addTo(atriumUnclipped, leg);
      }
      addTo(atriumUnclipped, aOut);
      addTo(atriumUnclipped, aGlow);
    }

    const displayDesk = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.96, 3.8), brightWhiteTrimMat);
    displayDesk.position.set(evX + 0.1, yGF + 0.68, evZ);
    const displayTop = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.10, 3.92), champagneTrimMat);
    displayTop.position.set(evX + 0.1, yGF + 1.20, evZ);
    addTo(atriumUnclipped, displayDesk);
    addTo(atriumUnclipped, displayTop);

    const potGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.62, 8);
    const bushGeo = new THREE.IcosahedronGeometry(0.56, 0);
    for (const [px, pz] of [
      [evX - 4.0, evZ - 3.6],
      [evX - 4.0, evZ + 3.6],
      [evX + 4.0, evZ - 3.6],
      [evX + 4.0, evZ + 3.6]
    ]) {
      const pot = new THREE.Mesh(potGeo, brightWhiteTrimMat);
      pot.position.set(px, yGF + 0.50, pz);
      const foliage = new THREE.Mesh(bushGeo, foliageMat);
      foliage.position.set(px, yGF + 1.15, pz);
      foliage.scale.set(1.0, 1.32, 1.0);
      addTo(atriumUnclipped, pot);
      addTo(atriumUnclipped, foliage);
    }
  }

  // ==========================================================================
  // SECTION 7: RIGHT FOREGROUND & PERIMETER HERO BALUSTRADE (VARNISHED OAK +
  //            DARK DIAMOND-LATTICE STEEL + CLEAR GLASS + MEDALLIONS),
  //            FULL-HEIGHT MIRROR-BRUSHED STAINLESS CHROME COLUMNS (1F & 2F)
  //            & CALIBRATED RIGHT-SOFFIT RECESSED LINEAR LIGHT TROUGHS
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

    // Full-Height True Mirror-Brushed Stainless Chrome Columns (1F & 2F)
    const colFullChromeGeo = new THREE.CylinderGeometry(0.556, 0.556, 5.26, 12, 1, true);
    const colWrapGeo = new THREE.CylinderGeometry(0.570, 0.570, 2.82, 12, 1, true);
    const colRingGeo = new THREE.CylinderGeometry(0.580, 0.580, 0.065, 12, 1, true);
    const colPlinthRingGeo = new THREE.CylinderGeometry(0.588, 0.60, 0.16, 10, 1, true);

    for (const cx of [-65, -49]) {
      for (const cz of [-11.3, 11.3]) {
        for (const fy of [y1F, y2F]) {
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
          const ceilSkirt = new THREE.Mesh(colPlinthRingGeo, darkSteelMat);
          ceilSkirt.position.set(cx, fy + 5.24, cz);
          addTo(midLevelHero, chromeShaft);
          addTo(midLevelHero, wrap);
          addTo(midLevelHero, topR);
          addTo(midLevelHero, botR);
          addTo(midLevelHero, baseSkirt);
          addTo(midLevelHero, ceilSkirt);
        }
      }
    }

    // Calibrated Right Foreground 2F South Soffit Recessed Linear Ceiling Light Troughs
    const troughHousingGeo = new THREE.BoxGeometry(5.8, 0.09, 0.62);
    const troughGlowGeo = new THREE.PlaneGeometry(5.55, 0.42);
    for (const tz of [12.35, 15.25]) {
      for (const tx of [-74.5, -67.2, -59.9, -52.6]) {
        const housing = new THREE.Mesh(troughHousingGeo, brightWhiteTrimMat);
        housing.position.set(tx, y2F + 5.29, tz);
        const glow = new THREE.Mesh(troughGlowGeo, warmLinearCeilMat);
        glow.rotation.x = Math.PI / 2;
        glow.position.set(tx, y2F + 5.23, tz);
        addTo(midLevelHero, housing);
        addTo(midLevelHero, glow);
      }
    }
  }

  return { group };
}
