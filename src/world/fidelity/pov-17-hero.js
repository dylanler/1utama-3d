// ============================================================================
// POV-17 AAA HERO MODULE — 2F OLD WING CENTRE COURT 3-STORY ATRIUM (PHASE 4)
// Locked Camera: floor=3 (2F, y=18.0), x=-79.5, z=11.5, yaw=-1.1471, pitch=0.06
// Phase 4 AAA Convergence Upgrades (#278, #295):
//  1. Deeper Recessed Jewel-Tone Stained-Glass Compass-Rose Oculus (1024x1024)
//     in Darker Recessed Mullion Drum + AO-Shaded Turquoise Arched Glass Gable
//  2. Photorealistic 1024x2048 'Treetop Adventure' Rope-Course Hanging Banner
//     (Painterly Shaded 3/4 Climber, Layered Rainforest Bokeh, Perspective
//     Catenary Braided Hemp Cargo Netting — ZERO stick-figure vector art!)
//  3. True Mirror-Brushed Stainless Chrome Columns (Anisotropic Specular
//     Reflection Texture + metalness:0.90, roughness:0.16) Full-Height 1F & 2F
//     with Crisp 4-Row Diagonal Red/White Diamond-Checkered Centre Court Wraps
//  4. Full-Height Opposite 2F North Storefronts ('WONDERMAMA' Electric Cyan
//     Neon + 'ICHIBAN RAMEN' Dark Walnut Dining covering POPULAR overlap, ZERO
//     duplicate HOKKAIDO!) + 3D Recessed Grey Square-Cutout Fascia & Track Spots
//  5. Prominent Unobstructed L-Shaped 1F Open Atrium Cafe Island (NE + East
//     Balcony Rim, 100% above diagonal foreground rail, clear of POV-16!) w/
//     Matte-Black Pergola LED Rim, 14 Warm Milk-Glass Globe Pendants & Diners
//  6. Bright Sunlit Ground Floor Event Court Pavilion (shifted into open center
//     well, noMerge=true, twin backlit curved white promo arches, clear of POV-13)
//  7. Refined Curved White 3F->2F & 2F->1F Escalator Drum (deeper shadow ribs),
//     Crisp Glowing 'Wi Fi' Portal Sign & Detailed East 2F Gallery Backdrop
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

function createCompassRoseOculusTex(THREE) {
  const { c, g } = makeCanvas(1024, 1024);
  const cx = 512;
  const cy = 512;
  g.clearRect(0, 0, 1024, 1024);

  // Outer recessed cool-slate structural mullion frame with inner AO shadow lip
  const frameGrad = g.createRadialGradient(cx, cy, 430, cx, cy, 508);
  frameGrad.addColorStop(0.0, '#1e293b');
  frameGrad.addColorStop(0.30, '#334155');
  frameGrad.addColorStop(0.68, '#d6dee6');
  frameGrad.addColorStop(0.88, '#f1f5f9');
  frameGrad.addColorStop(1.0, '#64748b');
  g.beginPath();
  g.arc(cx, cy, 508, 0, Math.PI * 2);
  g.fillStyle = frameGrad;
  g.fill();

  // Backlit deep-jewel stained-glass halo base
  const bgGrad = g.createRadialGradient(cx - 30, cy - 45, 24, cx, cy, 444);
  bgGrad.addColorStop(0.0, '#ffffff');
  bgGrad.addColorStop(0.28, '#cffafe');
  bgGrad.addColorStop(0.64, '#22d3ee');
  bgGrad.addColorStop(1.0, '#0284c7');
  g.beginPath();
  g.arc(cx, cy, 444, 0, Math.PI * 2);
  g.fillStyle = bgGrad;
  g.fill();

  // 16 outer saturated sea-turquoise & luminous golden-amber scalloped border panes
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2 - Math.PI / 2;
    const am = (a0 + a1) * 0.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 442, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#14b8a6' : '#facc15';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 6;
    g.stroke();

    // Inner bright cathedral glass arch scallops
    g.beginPath();
    g.arc(cx + Math.cos(am) * 384, cy + Math.sin(am) * 384, 52, 0, Math.PI * 2);
    g.fillStyle = i % 2 === 0 ? '#a5f3fc' : '#fef08a';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 5;
    g.stroke();
  }

  // Radiant golden-amber cathedral sunburst ring
  const goldRing = g.createRadialGradient(cx, cy, 290, cx, cy, 376);
  goldRing.addColorStop(0.0, '#fef08a');
  goldRing.addColorStop(0.55, '#f59e0b');
  goldRing.addColorStop(1.0, '#b45309');
  g.beginPath();
  g.arc(cx, cy, 376, 0, Math.PI * 2);
  g.fillStyle = goldRing;
  g.fill();
  g.strokeStyle = '#0f172a';
  g.lineWidth = 8;
  g.stroke();

  // Deep jewel cobalt & emerald-turquoise stained-glass field
  const seaGrad = g.createRadialGradient(cx, cy, 42, cx, cy, 336);
  seaGrad.addColorStop(0.0, '#67e8f9');
  seaGrad.addColorStop(0.45, '#0891b2');
  seaGrad.addColorStop(0.82, '#0369a1');
  seaGrad.addColorStop(1.0, '#1e3a8a');
  g.beginPath();
  g.arc(cx, cy, 336, 0, Math.PI * 2);
  g.fillStyle = seaGrad;
  g.fill();
  g.strokeStyle = '#0f172a';
  g.lineWidth = 7;
  g.stroke();

  // 8 secondary faceted gold & sunlit-amber compass rays
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 15;
    const aR = a + Math.PI / 15;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 370, cy + Math.sin(a) * 370);
    g.lineTo(cx + Math.cos(aL) * 162, cy + Math.sin(aL) * 162);
    g.closePath();
    g.fillStyle = '#fde047';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 6;
    g.stroke();

    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 370, cy + Math.sin(a) * 370);
    g.lineTo(cx + Math.cos(aR) * 162, cy + Math.sin(aR) * 162);
    g.closePath();
    g.fillStyle = '#d97706';
    g.fill();
    g.stroke();
  }

  // 8 razor-sharp primary ruby/scarlet crimson compass-rose starburst needles
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 14;
    const aR = a + Math.PI / 14;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 428, cy + Math.sin(a) * 428);
    g.lineTo(cx + Math.cos(aL) * 168, cy + Math.sin(aL) * 168);
    g.closePath();
    g.fillStyle = '#ef233c';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 7;
    g.stroke();

    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 428, cy + Math.sin(a) * 428);
    g.lineTo(cx + Math.cos(aR) * 168, cy + Math.sin(aR) * 168);
    g.closePath();
    g.fillStyle = '#9f1239';
    g.fill();
    g.stroke();
  }

  // Inner faceted sapphire & cyan jewel rosette collar
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 132, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#06b6d4' : '#1d4ed8';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 5;
    g.stroke();
  }

  // Luminous ruby-rose & sky-white starburst center jewel
  g.beginPath();
  g.arc(cx, cy, 74, 0, Math.PI * 2);
  g.fillStyle = '#be123c';
  g.fill();
  g.strokeStyle = '#fde047';
  g.lineWidth = 7;
  g.stroke();

  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 58 : 24;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = '#fffef4';
  g.fill();
  g.strokeStyle = '#881337';
  g.lineWidth = 4;
  g.stroke();

  // Bold dark architectural structural lead came rings + perimeter AO recess shadow
  g.strokeStyle = '#0f172a';
  g.lineWidth = 9;
  for (const r of [246, 336, 442]) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
  }

  const aoEdge = g.createRadialGradient(cx, cy, 340, cx, cy, 452);
  aoEdge.addColorStop(0.0, 'rgba(15, 23, 42, 0.0)');
  aoEdge.addColorStop(0.75, 'rgba(15, 23, 42, 0.14)');
  aoEdge.addColorStop(1.0, 'rgba(15, 23, 42, 0.48)');
  g.beginPath();
  g.arc(cx, cy, 452, 0, Math.PI * 2);
  g.fillStyle = aoEdge;
  g.fill();

  return finalizeTex(THREE, c);
}

function createArchedGableGlassTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  // Richer cool sea-glass gradient with stronger architectural vault AO near top & sides
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#72b6be');
  grad.addColorStop(0.18, '#9fd9dc');
  grad.addColorStop(0.55, '#bfe9e8');
  grad.addColorStop(0.88, '#d4eceb');
  grad.addColorStop(1.0, '#b2d1d4');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);

  // Backlit Malaysian afternoon daylight core glow behind oculus
  const sun = g.createRadialGradient(256, 175, 28, 256, 185, 290);
  sun.addColorStop(0.0, 'rgba(255, 255, 248, 0.68)');
  sun.addColorStop(0.50, 'rgba(202, 245, 244, 0.24)');
  sun.addColorStop(1.0, 'rgba(30, 58, 72, 0.22)');
  g.fillStyle = sun;
  g.fillRect(0, 0, 512, 512);

  // Crisp dual-tone architectural glass mullions (shadow edge + bright white transom!)
  for (let x = 64; x < 512; x += 64) {
    g.fillStyle = 'rgba(38, 56, 66, 0.42)';
    g.fillRect(x - 4, 0, 8, 512);
    g.fillStyle = 'rgba(248, 252, 253, 0.90)';
    g.fillRect(x - 2, 0, 4, 512);
  }
  for (let y = 64; y < 512; y += 64) {
    g.fillStyle = 'rgba(38, 56, 66, 0.42)';
    g.fillRect(0, y - 4, 512, 8);
    g.fillStyle = 'rgba(248, 252, 253, 0.90)';
    g.fillRect(0, y - 2, 512, 4);
  }
  return finalizeTex(THREE, c);
}

// Photorealistic 1024x2048 'Treetop Adventure' Rope-Course Vertical Banner
// Painterly multi-depth photographic shading (ZERO stick-figure vector boxes!)
function createTreetopAdventureBannerTex(THREE) {
  const { c, g } = makeCanvas(1024, 2048);

  // 1. Deep multi-layered photographic indoor rainforest canopy background
  const bg = g.createLinearGradient(0, 0, 0, 2048);
  bg.addColorStop(0.0, '#192618');
  bg.addColorStop(0.22, '#2d3f24');
  bg.addColorStop(0.48, '#3d3623');
  bg.addColorStop(0.76, '#3e2d1b');
  bg.addColorStop(1.0, '#231a12');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1024, 2048);

  // Warm sunlit rainforest skylight bokeh glow filtering from top-center & top-right
  const bokehSpots = [
    [680, 130, 320, 'rgba(255, 250, 224, 0.46)'],
    [510, 240, 260, 'rgba(220, 238, 178, 0.28)'],
    [820, 340, 220, 'rgba(244, 235, 194, 0.24)'],
    [290, 310, 210, 'rgba(176, 208, 126, 0.20)'],
    [610, 620, 290, 'rgba(226, 206, 152, 0.18)']
  ];
  for (const [bx, by, br, col] of bokehSpots) {
    const gr = g.createRadialGradient(bx, by, 10, bx, by, br);
    gr.addColorStop(0, col);
    gr.addColorStop(1, 'rgba(24, 34, 20, 0.0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 1024, 1150);
  }

  // Background weathered timber adventure tower columns w/ realistic bark & cylindrical lighting
  const timberCols = [
    { x: 64, w: 68, h: 1220, shade: 0.85 },
    { x: 226, w: 48, h: 1120, shade: 0.65 },
    { x: 758, w: 58, h: 1180, shade: 0.72 },
    { x: 922, w: 76, h: 1280, shade: 0.90 }
  ];
  for (const tc of timberCols) {
    const tg = g.createLinearGradient(tc.x, 0, tc.x + tc.w, 0);
    tg.addColorStop(0.0, '#1e160e');
    tg.addColorStop(0.32, '#5c462e');
    tg.addColorStop(0.58, '#7a5f3f');
    tg.addColorStop(1.0, '#19120b');
    g.fillStyle = tg;
    g.fillRect(tc.x, 0, tc.w, tc.h);
    // Subtle vertical wood grain streaks & iron bolt brackets
    g.strokeStyle = 'rgba(28, 18, 10, 0.35)';
    g.lineWidth = 3;
    for (let gx = tc.x + 8; gx < tc.x + tc.w - 6; gx += 10) {
      g.beginPath();
      g.moveTo(gx, 0);
      g.lineTo(gx + Math.sin(gx) * 4, tc.h);
      g.stroke();
    }
    g.fillStyle = '#272c33';
    g.fillRect(tc.x - 4, 340, tc.w + 8, 22);
    g.fillRect(tc.x - 4, 780, tc.w + 8, 22);
  }

  // Layered lush organic rainforest canopy foliage fronds (3 depth passes w/ natural mottling)
  for (let i = 0; i < 110; i++) {
    const fx = ((i * 173 + 59) % 1060) - 20;
    const fy = 20 + ((i * 119) % 920);
    const len = 46 + (i % 5) * 24;
    const wid = 14 + (i % 3) * 8;
    const ang = ((i * 37) % 180) * (Math.PI / 180);
    g.save();
    g.translate(fx, fy);
    g.rotate(ang);
    const cols = [
      'rgba(22, 44, 20, 0.70)',
      'rgba(46, 78, 32, 0.56)',
      'rgba(88, 122, 46, 0.44)',
      'rgba(148, 174, 78, 0.28)'
    ];
    g.fillStyle = cols[i % cols.length];
    g.beginPath();
    g.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // Suspended wooden rope-bridge walkways & hanging hemp safety ropes in midground
  const drawBraidedRope = (x0, y0, cx1, cy1, x1, y1, thick) => {
    // Drop shadow
    g.strokeStyle = 'rgba(12, 9, 6, 0.65)';
    g.lineWidth = thick + 6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0 + 5, y0 + 5);
    g.quadraticCurveTo(cx1 + 5, cy1 + 5, x1 + 5, y1 + 5);
    g.stroke();
    // Base warm hemp fiber
    g.strokeStyle = '#a48252';
    g.lineWidth = thick;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx1, cy1, x1, y1);
    g.stroke();
    // Sunlit twisted top highlight
    g.strokeStyle = '#e5cb9f';
    g.lineWidth = Math.max(2, thick * 0.34);
    g.setLineDash([thick * 1.1, thick * 0.7]);
    g.beginPath();
    g.moveTo(x0 - 1, y0 - 1);
    g.quadraticCurveTo(cx1 - 1, cy1 - 1, x1 - 1, y1 - 1);
    g.stroke();
    g.setLineDash([]);
  };

  // Vertical climbing ropes & wooden rope-ladder rungs across upper course
  const vRopes = [264, 348, 438, 676, 766, 858, 938];
  for (let i = 0; i < vRopes.length; i++) {
    const rx = vRopes[i];
    drawBraidedRope(rx, 0, rx - 14 + (i % 3) * 8, 520, rx - 22, 1080, 11);
  }
  for (let ry = 135; ry <= 940; ry += 108) {
    drawBraidedRope(240, ry, 580, ry + 18, 955, ry - 14, 9);
    // Shaded timber bridge planks
    const pg = g.createLinearGradient(0, ry - 14, 0, ry + 16);
    pg.addColorStop(0, '#a68454');
    pg.addColorStop(0.5, '#6e502d');
    pg.addColorStop(1, '#3b2916');
    g.fillStyle = pg;
    g.fillRect(272, ry - 8, 128, 22);
    g.fillRect(686, ry - 18, 152, 22);
  }

  // Softly out-of-focus background companion climber on left (authentic photo depth!)
  g.save();
  g.globalAlpha = 0.68;
  g.fillStyle = '#243038';
  g.beginPath();
  g.ellipse(222, 470, 44, 88, 0.14, 0, Math.PI * 2);
  g.fill();
  const bgHelm = g.createRadialGradient(212, 344, 6, 220, 356, 46);
  bgHelm.addColorStop(0, '#d9f99d');
  bgHelm.addColorStop(0.7, '#65a30d');
  bgHelm.addColorStop(1, '#365314');
  g.fillStyle = bgHelm;
  g.beginPath();
  g.arc(222, 356, 38, Math.PI * 0.9, Math.PI * 2.1);
  g.closePath();
  g.fill();
  g.restore();

  // 2. PAINTERLY SHADED HERO YOUNG CLIMBER (3/4 Rear-Side Photographic Pose!)
  g.save();
  // Soft ambient occlusion shadow cast behind climber onto ropes
  const climberShadow = g.createRadialGradient(570, 460, 40, 570, 480, 260);
  climberShadow.addColorStop(0, 'rgba(12, 16, 12, 0.52)');
  climberShadow.addColorStop(1, 'rgba(12, 16, 12, 0.0)');
  g.fillStyle = climberShadow;
  g.fillRect(320, 140, 500, 760);

  // Raised right arm reaching up onto overhead rope (anatomical contoured silhouette + directional shading)
  const skinGradR = g.createLinearGradient(590, 140, 685, 340);
  skinGradR.addColorStop(0, '#eab996');
  skinGradR.addColorStop(0.55, '#cc8e68');
  skinGradR.addColorStop(1, '#8c5a3c');
  g.fillStyle = skinGradR;
  g.beginPath();
  g.moveTo(604, 296);
  g.quadraticCurveTo(648, 224, 668, 128);
  g.quadraticCurveTo(692, 118, 706, 142);
  g.quadraticCurveTo(688, 248, 650, 332);
  g.closePath();
  g.fill();
  // Gloved hand gripping upper rope
  g.fillStyle = '#272c35';
  g.beginPath();
  g.ellipse(684, 126, 26, 20, -0.3, 0, Math.PI * 2);
  g.fill();

  // Left forearm bracing against side rope
  g.fillStyle = skinGradR;
  g.beginPath();
  g.moveTo(516, 336);
  g.quadraticCurveTo(462, 396, 456, 464);
  g.quadraticCurveTo(476, 476, 496, 460);
  g.quadraticCurveTo(510, 408, 548, 366);
  g.closePath();
  g.fill();
  g.fillStyle = '#272c35';
  g.beginPath();
  g.ellipse(474, 464, 22, 18, 0.2, 0, Math.PI * 2);
  g.fill();

  // Sculpted athletic t-shirt (light skylight-washed blue-grey w/ realistic cloth crease shadows)
  const teeGrad = g.createLinearGradient(500, 270, 668, 520);
  teeGrad.addColorStop(0.0, '#f4f7fb');
  teeGrad.addColorStop(0.38, '#d5dfea');
  teeGrad.addColorStop(0.75, '#96a5b8');
  teeGrad.addColorStop(1.0, '#5a687a');
  g.fillStyle = teeGrad;
  g.beginPath();
  g.moveTo(518, 304);
  g.quadraticCurveTo(584, 264, 646, 276);
  g.quadraticCurveTo(676, 366, 664, 514);
  g.quadraticCurveTo(582, 534, 512, 518);
  g.quadraticCurveTo(498, 412, 518, 304);
  g.closePath();
  g.fill();
  // Soft cloth fold shading streaks across back
  g.strokeStyle = 'rgba(58, 72, 92, 0.34)';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(532, 370);
  g.quadraticCurveTo(594, 392, 650, 364);
  g.moveTo(526, 444);
  g.quadraticCurveTo(588, 466, 652, 438);
  g.stroke();

  // Contoured slate-charcoal climbing trousers & bent dynamic climbing legs
  const pantGrad = g.createLinearGradient(505, 515, 710, 780);
  pantGrad.addColorStop(0.0, '#647082');
  pantGrad.addColorStop(0.55, '#434d5c');
  pantGrad.addColorStop(1.0, '#262d38');
  g.fillStyle = pantGrad;
  // Hip + raised right knee stepping onto high rope rung
  g.beginPath();
  g.moveTo(516, 516);
  g.lineTo(662, 512);
  g.quadraticCurveTo(732, 588, 726, 672);
  g.quadraticCurveTo(702, 742, 658, 756);
  g.lineTo(620, 726);
  g.quadraticCurveTo(646, 664, 628, 616);
  g.lineTo(594, 608);
  // Left supporting leg extending downward
  g.quadraticCurveTo(584, 712, 566, 804);
  g.lineTo(500, 796);
  g.quadraticCurveTo(506, 654, 516, 516);
  g.closePath();
  g.fill();
  // Subtle knee & thigh sunlit rim highlights
  g.strokeStyle = 'rgba(203, 213, 225, 0.32)';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(656, 542);
  g.quadraticCurveTo(706, 604, 700, 668);
  g.moveTo(534, 558);
  g.quadraticCurveTo(526, 664, 522, 764);
  g.stroke();

  // Sculpted athletic sneakers gripping ropes
  const drawSneaker = (sx, sy, rot) => {
    g.save();
    g.translate(sx, sy);
    g.rotate(rot);
    g.fillStyle = '#1e242e';
    traceRoundRect(g, -42, -16, 94, 38, 14);
    g.fill();
    g.fillStyle = '#e2e8f0';
    traceRoundRect(g, -42, 12, 94, 12, 5);
    g.fill();
    g.fillStyle = '#f97316';
    g.fillRect(-10, -4, 34, 8);
    g.restore();
  };
  drawSneaker(534, 804, -0.08);
  drawSneaker(674, 742, 0.22);

  // Detailed Full-Body Black Climbing Harness Webbing, Leg Loops & Belay Carabiner
  g.strokeStyle = '#14181f';
  g.lineWidth = 18;
  g.beginPath();
  g.moveTo(510, 502);
  g.quadraticCurveTo(588, 522, 666, 500);
  g.stroke();
  g.lineWidth = 14;
  g.beginPath();
  g.moveTo(542, 286);
  g.quadraticCurveTo(548, 396, 558, 512);
  g.moveTo(626, 278);
  g.quadraticCurveTo(624, 392, 622, 508);
  g.moveTo(524, 604);
  g.quadraticCurveTo(564, 622, 594, 604);
  g.moveTo(626, 606);
  g.quadraticCurveTo(676, 634, 712, 606);
  g.stroke();
  // Orange safety stitching & red belay tether clipped to overhead safety steel cable
  g.strokeStyle = '#f97316';
  g.lineWidth = 4;
  g.setLineDash([8, 8]);
  g.beginPath();
  g.moveTo(516, 502);
  g.quadraticCurveTo(588, 520, 660, 500);
  g.stroke();
  g.setLineDash([]);
  g.strokeStyle = '#dc2626';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(594, 488);
  g.quadraticCurveTo(638, 310, 678, 82);
  g.stroke();
  g.strokeStyle = '#e2e8f0';
  g.lineWidth = 5;
  g.beginPath();
  g.ellipse(596, 486, 12, 18, 0.3, 0, Math.PI * 2);
  g.stroke();

  // Naturalistic head, neck, dark hair tufts & contoured dual-tone lime-yellow climbing helmet
  g.fillStyle = '#c48964';
  g.beginPath();
  g.ellipse(570, 242, 46, 54, -0.1, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#231b16';
  g.beginPath();
  g.arc(560, 246, 42, Math.PI * 0.55, Math.PI * 1.45);
  g.fill();
  // Sculpted 3D ventilated lime-yellow climbing helmet
  const helmGrad = g.createRadialGradient(544, 178, 12, 566, 206, 78);
  helmGrad.addColorStop(0.0, '#f7fee7');
  helmGrad.addColorStop(0.30, '#d9f99d');
  helmGrad.addColorStop(0.72, '#84cc16');
  helmGrad.addColorStop(1.0, '#3f6212');
  g.fillStyle = helmGrad;
  g.beginPath();
  g.ellipse(568, 210, 68, 56, -0.14, Math.PI * 0.88, Math.PI * 2.15);
  g.closePath();
  g.fill();
  // Helmet air vents & chin strap
  g.fillStyle = '#1f2937';
  for (const vx of [536, 564, 594]) {
    traceRoundRect(g, vx, 182, 16, 7, 3);
    g.fill();
  }
  g.strokeStyle = '#1f2937';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(516, 216);
  g.lineTo(558, 282);
  g.lineTo(604, 232);
  g.stroke();
  g.restore();

  // 3. LOWER HALF: PERSPECTIVE-WARPED PHOTOREALISTIC BRAIDED CARGO ROPE NET!
  const netTop = 1020;
  const netBg = g.createLinearGradient(0, netTop, 0, 2048);
  netBg.addColorStop(0.0, 'rgba(30, 22, 14, 0.84)');
  netBg.addColorStop(0.45, 'rgba(48, 34, 21, 0.72)');
  netBg.addColorStop(1.0, 'rgba(20, 14, 9, 0.92)');
  g.fillStyle = netBg;
  g.fillRect(0, netTop, 1024, 2048 - netTop);

  // Softly shaded climber boot & wooden platform visible BEHIND the foreground cargo netting!
  const bootBg = g.createRadialGradient(785, 1610, 30, 785, 1610, 210);
  bootBg.addColorStop(0, 'rgba(218, 166, 134, 0.62)');
  bootBg.addColorStop(0.6, 'rgba(132, 92, 66, 0.34)');
  bootBg.addColorStop(1, 'rgba(28, 20, 14, 0.0)');
  g.fillStyle = bootBg;
  g.fillRect(460, 1340, 564, 580);

  // Perspective catenary braided hemp net (tighter mid-net expanding organically toward foreground!)
  for (let i = -7; i <= 11; i++) {
    const xStart = i * 116;
    const xEnd = xStart + 680 + i * 24;
    const thick = 16 + Math.max(0, (i + 2) * 0.9);
    drawBraidedRope(xStart, netTop - 20, (xStart + xEnd) * 0.5 + 36, 1520, xEnd, 2048, thick);
  }
  for (let i = -5; i <= 13; i++) {
    const xStart = i * 116 + 440;
    const xEnd = xStart - 720 + i * 18;
    const thick = 16 + Math.max(0, (10 - i) * 0.8);
    drawBraidedRope(xStart, netTop - 20, (xStart + xEnd) * 0.5 - 32, 1540, xEnd, 2048, thick);
  }

  // Sculpted knotted hemp intersections across cargo net
  for (let ny = netTop + 72; ny < 1940; ny += 126) {
    const scale = 0.85 + ((ny - netTop) / 1024) * 0.55;
    for (let nx = 54 + ((ny % 252) === 0 ? 58 : 0); nx < 980; nx += 116) {
      g.fillStyle = '#3b2814';
      g.beginPath();
      g.arc(nx + 4, ny + 4, 13 * scale, 0, Math.PI * 2);
      g.fill();
      const knGrad = g.createRadialGradient(nx - 4, ny - 4, 2, nx, ny, 13 * scale);
      knGrad.addColorStop(0, '#f0d8af');
      knGrad.addColorStop(0.65, '#b68d58');
      knGrad.addColorStop(1, '#583e21');
      g.fillStyle = knGrad;
      g.beginPath();
      g.arc(nx, ny, 12 * scale, 0, Math.PI * 2);
      g.fill();
    }
  }

  // 4. TOP-LEFT AUTHENTIC 1 UTAMA CREST & TREETOP ADVENTURE LOGO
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

  // 5. CENTER OVERLAY: CRISP WHITE URL PILL + DROP-SHADOWED HEADLINE
  const bandGrad = g.createLinearGradient(0, 820, 0, 1170);
  bandGrad.addColorStop(0.0, 'rgba(14, 18, 12, 0.0)');
  bandGrad.addColorStop(0.22, 'rgba(14, 18, 12, 0.64)');
  bandGrad.addColorStop(0.80, 'rgba(14, 18, 12, 0.66)');
  bandGrad.addColorStop(1.0, 'rgba(14, 18, 12, 0.0)');
  g.fillStyle = bandGrad;
  g.fillRect(0, 820, 1024, 350);

  g.fillStyle = '#ffffff';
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

  g.shadowColor = 'rgba(0, 0, 0, 0.92)';
  g.shadowBlur = 18;
  g.fillStyle = '#ffffff';
  g.font = '800 62px "Inter", Arial, sans-serif';
  g.fillText('Rope Course Adventure for', 512, 1036, 930);
  g.fillStyle = '#fef9c3';
  g.font = '800 62px "Inter", Arial, sans-serif';
  g.fillText('Kids to Explore', 512, 1110, 930);
  g.shadowBlur = 0;

  // 6. BOTTOM-LEFT SOFTLY SHADED MATTE-SILVER LOCATION MEDALLION & FOOTER
  g.save();
  const medGrad = g.createRadialGradient(252, 1620, 20, 278, 1664, 210);
  medGrad.addColorStop(0.0, '#f3f4f6');
  medGrad.addColorStop(0.75, '#d1d5db');
  medGrad.addColorStop(1.0, '#9ca3af');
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

  g.fillStyle = 'rgba(18, 15, 12, 0.88)';
  g.fillRect(0, 1928, 1024, 120);
  g.fillStyle = '#f8fafc';
  g.font = '700 34px "Inter", Arial, sans-serif';
  g.fillText('G163, GF Rainforest, 1 Utama Shopping Centre', 512, 1988, 960);

  // Subtle fabric skylight falloff & edge vignette so vinyl banner sits naturally in 3D space
  const vig = g.createLinearGradient(0, 0, 1024, 0);
  vig.addColorStop(0.0, 'rgba(0, 0, 0, 0.22)');
  vig.addColorStop(0.08, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(0.92, 'rgba(0, 0, 0, 0.0)');
  vig.addColorStop(1.0, 'rgba(0, 0, 0, 0.22)');
  g.fillStyle = vig;
  g.fillRect(0, 0, 1024, 2048);

  return finalizeTex(THREE, c);
}

// Mirror-Brushed Anisotropic Stainless-Steel Chrome Reflection Texture!
// Produces gleaming high-contrast dark-gunmetal + crisp silver-white vertical
// specular bands mimicking real mirror-polished Old Wing stainless columns!
function createBrushedChromeColTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  const refl = g.createLinearGradient(0, 0, 512, 0);
  refl.addColorStop(0.00, '#5a6370');
  refl.addColorStop(0.10, '#eef3f8');
  refl.addColorStop(0.18, '#ffffff');
  refl.addColorStop(0.28, '#8a94a2');
  refl.addColorStop(0.42, '#2d333d');
  refl.addColorStop(0.54, '#6d7785');
  refl.addColorStop(0.66, '#f8fafc');
  refl.addColorStop(0.74, '#cfd8e3');
  refl.addColorStop(0.86, '#39414d');
  refl.addColorStop(0.95, '#9ea8b6');
  refl.addColorStop(1.00, '#5a6370');
  g.fillStyle = refl;
  g.fillRect(0, 0, 512, 512);

  // Warm ambient interior mall floor reflection bounce near bottom + bright skylight bounce near top
  const vert = g.createLinearGradient(0, 0, 0, 512);
  vert.addColorStop(0.0, 'rgba(255, 255, 255, 0.26)');
  vert.addColorStop(0.45, 'rgba(18, 22, 30, 0.10)');
  vert.addColorStop(1.0, 'rgba(218, 196, 162, 0.20)');
  g.fillStyle = vert;
  g.fillRect(0, 0, 512, 512);

  // Fine horizontal brushed-stainless lathe grain micro-lines
  for (let y = 0; y < 512; y += 3) {
    g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(15,20,28,0.05)';
    g.fillRect(0, y, 512, 1);
  }
  return finalizeTex(THREE, c, { repeatX: 2, repeatY: 1 });
}

function createVarnishedOakTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  const base = g.createLinearGradient(0, 0, 0, 128);
  base.addColorStop(0.0, '#c88d50');
  base.addColorStop(0.35, '#a66834');
  base.addColorStop(0.70, '#885024');
  base.addColorStop(1.0, '#623616');
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 128);

  for (let i = 0; i < 48; i++) {
    const y = (i / 48) * 128;
    g.strokeStyle = i % 3 === 0 ? 'rgba(58, 28, 10, 0.30)' : 'rgba(248, 208, 152, 0.18)';
    g.lineWidth = 1.5 + (i % 3);
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(170, y + Math.sin(i * 0.7) * 8, 340, y - Math.cos(i * 0.6) * 8, 512, y);
    g.stroke();
  }
  const gloss = g.createLinearGradient(0, 14, 0, 44);
  gloss.addColorStop(0.0, 'rgba(255, 246, 228, 0.0)');
  gloss.addColorStop(0.5, 'rgba(255, 246, 228, 0.38)');
  gloss.addColorStop(1.0, 'rgba(255, 246, 228, 0.0)');
  g.fillStyle = gloss;
  g.fillRect(0, 14, 512, 30);

  return finalizeTex(THREE, c, { repeatX: 6, repeatY: 1 });
}

function createDiamondColumnWrapTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  g.fillStyle = '#a82d23';
  g.fillRect(0, 0, 512, 512);

  const drawDiamondBand = (yStart) => {
    const d = 26;
    const rows = 4;
    g.fillStyle = '#fbfaf7';
    g.fillRect(0, yStart, 512, rows * d);
    g.fillStyle = '#ad261d';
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
    g.fillStyle = '#d4af37';
    g.fillRect(0, yStart, 512, 3);
    g.fillRect(0, yStart + rows * d - 3, 512, 3);
  };
  drawDiamondBand(6);
  drawDiamondBand(512 - 6 - 104);

  g.fillStyle = 'rgba(255, 255, 255, 0.88)';
  for (let i = 0; i < 4; i++) {
    g.fillRect(58 + i * 16, 178, 8, 156);
    g.fillRect(398 + i * 16, 178, 8, 156);
  }
  g.fillStyle = '#ffffff';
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
  g.fillStyle = '#111419';
  g.fillRect(0, 0, 512, 192);

  g.fillStyle = '#ffffff';
  traceRoundRect(g, 16, 16, 480, 160, 44);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 9;
  g.stroke();

  g.save();
  g.translate(114, 120);
  g.fillStyle = '#dc2626';
  g.beginPath();
  g.arc(0, 8, 12, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 11;
  g.lineCap = 'round';
  for (const r of [28, 48, 68]) {
    g.beginPath();
    g.arc(0, 8, r, -Math.PI * 0.78, -Math.PI * 0.22);
    g.stroke();
  }
  g.restore();

  g.fillStyle = '#0f172a';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = '900 98px "Inter", Arial, sans-serif';
  g.fillText('Wi Fi', 190, 98);

  return finalizeTex(THREE, c);
}

function createWondermamaSignTex(THREE) {
  const { c, g } = makeCanvas(512, 160);
  g.fillStyle = '#0a1019';
  g.fillRect(0, 0, 512, 160);
  g.fillStyle = '#0e7490';
  g.fillRect(0, 148, 512, 12);

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 60px "Inter", Arial, sans-serif';
  g.shadowColor = '#06b6d4';
  g.shadowBlur = 26;
  g.fillStyle = '#22d3ee';
  g.fillText('WONDERMAMA', 256, 74, 468);
  g.shadowBlur = 10;
  g.fillStyle = '#e0faff';
  g.fillText('WONDERMAMA', 256, 74, 468);
  g.shadowBlur = 0;

  g.fillStyle = '#94a3b8';
  g.font = '700 18px "Inter", Arial, sans-serif';
  g.fillText('MALAYSIAN FUSION DINING • S131', 256, 122, 460);

  return finalizeTex(THREE, c);
}

// Left 2F North Dining Fascia ('ICHIBAN RAMEN' — zero POPULAR/HOKKAIDO clash!)
function createLeftDiningSignTex(THREE) {
  const { c, g } = makeCanvas(512, 160);
  g.fillStyle = '#191512';
  g.fillRect(0, 0, 512, 160);
  for (let x = 0; x < 512; x += 22) {
    g.fillStyle = 'rgba(130, 88, 50, 0.20)';
    g.fillRect(x, 0, 9, 160);
  }
  g.fillStyle = '#b48a4e';
  g.fillRect(0, 150, 512, 10);

  // Backlit indigo-and-white circular Japanese dining crest (matching left photo edge!)
  g.beginPath();
  g.arc(386, 80, 44, 0, Math.PI * 2);
  g.fillStyle = '#1e3a8a';
  g.fill();
  g.strokeStyle = '#f8fafc';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#ffffff';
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

// Detailed warm-lit East 2F distant shopfront gallery (replaces flat red rectangle!)
function createEast2FGalleryTex(THREE) {
  const { c, g } = makeCanvas(512, 256);
  // Warm bright mall corridor interior backdrop
  const bg = g.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0.0, '#d6cfc4');
  bg.addColorStop(0.28, '#b91c1c');
  bg.addColorStop(0.46, '#991b1b');
  bg.addColorStop(0.48, '#261e1a');
  bg.addColorStop(1.0, '#46382e');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 256);

  // Crisp glowing red/white anchor fascia strip across top third
  g.fillStyle = '#c81e1e';
  g.fillRect(16, 48, 480, 56);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 32px "Inter", Arial, sans-serif';
  g.fillText('AEON STYLE  •  LIVING', 256, 77, 450);

  // Warm illuminated retail display bays below fascia
  for (let i = 0; i < 4; i++) {
    const bx = 24 + i * 120;
    const bayGrad = g.createLinearGradient(bx, 118, bx, 242);
    bayGrad.addColorStop(0, '#fff7dc');
    bayGrad.addColorStop(0.55, '#ead8b6');
    bayGrad.addColorStop(1, '#78624a');
    g.fillStyle = bayGrad;
    g.fillRect(bx, 118, 104, 124);
    g.strokeStyle = '#1f242c';
    g.lineWidth = 4;
    g.strokeRect(bx, 118, 104, 124);
    // Warm horizontal retail shelf lines inside vitrine
    g.fillStyle = 'rgba(80, 62, 46, 0.35)';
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
  g.fillStyle = '#f8f4ec';
  g.fillRect(14, 18, 108, 92);
  g.fillStyle = '#661826';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 18px "Inter", Arial, sans-serif';
  g.fillText('Level', 68, 42);
  g.font = '900 46px "Inter", Arial, sans-serif';
  g.fillText('2', 68, 82);
  g.textAlign = 'left';
  g.fillStyle = '#ffffff';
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
  gr.addColorStop(0.0, 'rgba(12, 14, 18, 0.46)');
  gr.addColorStop(0.55, 'rgba(12, 14, 18, 0.18)');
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

  // ---- Shared Calibrated PBR Materials ----
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#f3f1ec',
    roughness: 0.50,
    metalness: 0.04
  });
  const brightWhiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#faf9f6',
    roughness: 0.34,
    metalness: 0.06
  });
  const coolGreyFasciaMat = new THREE.MeshStandardMaterial({
    color: '#828992',
    roughness: 0.44,
    metalness: 0.08
  });
  const deepSlateRecessMat = new THREE.MeshStandardMaterial({
    color: '#2f3640',
    roughness: 0.52,
    metalness: 0.22
  });
  const squareCutoutGlassMat = new THREE.MeshStandardMaterial({
    color: '#e6eef5',
    emissive: '#d6e5f2',
    emissiveIntensity: 0.46,
    roughness: 0.26,
    metalness: 0.06
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#e4eaf2',
    roughness: 0.16,
    metalness: 0.90
  });
  // True mirror-brushed anisotropic stainless chrome column shaft material!
  const brushedChromeTex = createBrushedChromeColTex(THREE);
  const mirrorChromeShaftMat = new THREE.MeshStandardMaterial({
    map: brushedChromeTex,
    color: '#eef3f8',
    roughness: 0.16,
    metalness: 0.90
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: '#242931',
    roughness: 0.34,
    metalness: 0.74
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#15181d',
    roughness: 0.42,
    metalness: 0.36
  });
  const warmWalnutMat = new THREE.MeshStandardMaterial({
    color: '#4e3320',
    roughness: 0.46,
    metalness: 0.06
  });
  const cafeOakMat = new THREE.MeshStandardMaterial({
    color: '#9e6f42',
    roughness: 0.38,
    metalness: 0.06
  });
  const creamMarbleMat = new THREE.MeshStandardMaterial({
    color: '#f2ede4',
    roughness: 0.20,
    metalness: 0.06
  });
  const champagneTrimMat = new THREE.MeshStandardMaterial({
    color: '#c8ab72',
    roughness: 0.26,
    metalness: 0.74
  });
  const foliageMat = new THREE.MeshStandardMaterial({
    color: '#2d6836',
    roughness: 0.70,
    metalness: 0.02
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#d2eef6',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.24,
    depthWrite: false
  });
  const warmGlobeMat = new THREE.MeshStandardMaterial({
    color: '#fffef5',
    emissive: '#ffebb4',
    emissiveIntensity: 1.62,
    roughness: 0.16,
    metalness: 0.02
  });
  const coolLedStripMat = new THREE.MeshStandardMaterial({
    color: '#f0f9ff',
    emissive: '#bae6fd',
    emissiveIntensity: 1.48,
    roughness: 0.18
  });
  const warmLinearCeilMat = new THREE.MeshStandardMaterial({
    color: '#fffdf7',
    emissive: '#fff4d8',
    emissiveIntensity: 1.32,
    roughness: 0.20
  });
  const warmSpotLensMat = new THREE.MeshStandardMaterial({
    color: '#fffbe6',
    emissive: '#fde68a',
    emissiveIntensity: 1.54,
    roughness: 0.16
  });
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8f3f6',
    emissive: '#e4f7fa',
    emissiveIntensity: 1.05,
    roughness: 0.20
  });
  const eventArchGlowMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    emissive: '#e0f2fe',
    emissiveIntensity: 1.28,
    roughness: 0.22
  });

  // Textured Hero Materials
  const oculusTex = createCompassRoseOculusTex(THREE);
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fffbf0',
    emissiveMap: oculusTex,
    emissiveIntensity: 1.35,
    transparent: true,
    roughness: 0.18,
    side: THREE.DoubleSide
  });

  const archedGableTex = createArchedGableGlassTex(THREE);
  const archedGableMat = new THREE.MeshStandardMaterial({
    map: archedGableTex,
    emissive: '#cceef0',
    emissiveMap: archedGableTex,
    emissiveIntensity: 0.88,
    roughness: 0.24,
    side: THREE.DoubleSide
  });

  const treetopTex = createTreetopAdventureBannerTex(THREE);
  const treetopBannerMat = new THREE.MeshStandardMaterial({
    map: treetopTex,
    emissive: '#fffcf2',
    emissiveMap: treetopTex,
    emissiveIntensity: 0.20,
    roughness: 0.44,
    metalness: 0.04
  });

  const oakTex = createVarnishedOakTex(THREE);
  const varnishedOakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    color: '#d6a066',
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
    emissiveIntensity: 1.55,
    roughness: 0.18
  });

  const wondermamaTex = createWondermamaSignTex(THREE);
  const wondermamaMat = new THREE.MeshStandardMaterial({
    map: wondermamaTex,
    emissive: '#ffffff',
    emissiveMap: wondermamaTex,
    emissiveIntensity: 1.56,
    roughness: 0.20
  });

  const leftDiningTex = createLeftDiningSignTex(THREE);
  const leftDiningMat = new THREE.MeshStandardMaterial({
    map: leftDiningTex,
    emissive: '#fff8e1',
    emissiveMap: leftDiningTex,
    emissiveIntensity: 0.90,
    roughness: 0.26
  });

  const east2FGalleryTex = createEast2FGalleryTex(THREE);
  const east2FGalleryMat = new THREE.MeshStandardMaterial({
    map: east2FGalleryTex,
    emissive: '#ffeed6',
    emissiveMap: east2FGalleryTex,
    emissiveIntensity: 0.56,
    roughness: 0.32
  });

  const dirBladeTex = createOldWingDirBladeTex(THREE);
  const dirBladeMat = new THREE.MeshStandardMaterial({
    map: dirBladeTex,
    emissive: '#ffffff',
    emissiveMap: dirBladeTex,
    emissiveIntensity: 0.56,
    roughness: 0.30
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

  // Helper: vault roof curve matching mallArchitecture.js barrel skylight
  const vaultY = (z) => {
    const u = Math.min(0.995, Math.abs(z) / 10.75);
    return 30.08 + Math.sqrt(Math.max(0, 1 - u * u)) * 3.84;
  };

  // ==========================================================================
  // SECTION 1: HERO RECESSED JEWEL-TONE COMPASS-ROSE OCULUS & WHITE-MULLIONED
  //            ARCHED GLASS GABLE WALL (x = -50.38..-50.72, noMerge = true!)
  //            Projects cleanly to sx=[51.3..59.7]%, sy=[63.1..80.4]%
  // ==========================================================================
  {
    const oculusZ = 2.7;
    const oculusY = 30.35;
    const oculusR = 3.15;
    const archHalfZ = 5.4;
    const archZMin = oculusZ - archHalfZ; // -2.7
    const archZMax = oculusZ + archHalfZ; // +8.1

    // 1A. Backlit pale-turquoise arched glass gable wall conforming seamlessly to barrel vault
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

    // 1B. Crisp Dual-Tone Structural Mullions (white front + dark recessed shadow depth!)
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

    // Stepped curved white + dark shadow arch surround framing top of glass gable
    const archPts = [];
    for (let i = 0; i <= 14; i++) {
      const z = archZMin + (i / 14) * (archZMax - archZMin);
      archPts.push(new THREE.Vector3(-50.46, vaultY(z) - 0.10, z));
    }
    const archFrame = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 14, 0.20, 5, false),
      deepSlateRecessMat
    );
    addTo(atriumUnclipped, archFrame);

    // 1C. Clean Bright White Atrium Gable Spandrel Plaster Flanking the Glass Arch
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

    // 1D. DEEP RECESSED HERO STAINED-GLASS COMPASS-ROSE OCULUS!
    // Deep dark-slate structural shadow drum (0.48m depth!) framing recessed stained glass
    const oculusDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(oculusR + 0.14, oculusR + 0.14, 0.48, 28, 1, true),
      deepSlateRecessMat
    );
    oculusDrum.rotation.z = Math.PI / 2;
    oculusDrum.position.set(-50.62, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDrum);

    // Recessed jewel-tone stained-glass disc seated deep inside shadow drum
    const oculusDisc = new THREE.Mesh(new THREE.CircleGeometry(oculusR, 28), oculusMat);
    oculusDisc.rotation.y = -Math.PI / 2;
    oculusDisc.position.set(-50.56, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDisc);

    // Sculpted outer white architectural casing ring + recessed dark inner mullion lip
    const oculusOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR + 0.18, 0.17, 6, 28),
      brightWhiteTrimMat
    );
    oculusOuterRing.rotation.y = -Math.PI / 2;
    oculusOuterRing.position.set(-50.76, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusOuterRing);

    const oculusDarkLip = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR - 0.02, 0.085, 5, 24),
      darkSteelMat
    );
    oculusDarkLip.rotation.y = -Math.PI / 2;
    oculusDarkLip.position.set(-50.72, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDarkLip);

    // 1E. Bright White Overhead Vault Interior Structural Arch Ribs (x = -72..-53)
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
  //            ROPE-COURSE BANNER (1024x2048 Painterly Shaded Artwork!)
  //            Projects to sx=[41.7..50.8]%, sy=[40.9..85.8]%
  // ==========================================================================
  {
    const bx = -60.5;
    const bz = 0.675;
    const bw = 5.35;
    const bh = 12.8;
    const by = 24.8; // y = 18.4 .. 31.2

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
  //            + CRISP GLOWING 'Wi Fi' PORTAL SIGN + DETAILED EAST 2F GALLERY
  // ==========================================================================
  {
    const escZ = 7.65;
    const drumR = 2.42;

    // 3A. Iconic Curved White Ribbed 3F Escalator Landing Drum (flush true semicircle r=2.42m!)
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

    // 3 crisp deep recessed horizontal shadow-reveal rings wrapping the white curved drum
    const grooveGeo = new THREE.TorusGeometry(drumR + 0.018, 0.028, 4, 16, Math.PI);
    for (const gy of [y3F - 0.92, y3F - 0.50, y3F - 0.08]) {
      const groove = new THREE.Mesh(grooveGeo, deepSlateRecessMat);
      groove.rotation.x = Math.PI / 2;
      groove.rotation.z = Math.PI * 0.5;
      groove.position.set(-48.35, gy, escZ);
      addTo(midLevelHero, groove);
    }

    // Curved dark-steel & varnished-oak balustrade crowning the 3F landing drum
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

    // 3B. Curved White-Clad 3F->2F Escalator Bank rising behind the 3F drum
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

    // 3C. 2F->1F Escalator Portal Directly Beneath Curved 3F Drum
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

    // 3D. ICONIC CRISP GLOWING BACKLIT 'Wi Fi' PILL SIGN CENTERED OVER 2F ESCALATOR PORTAL!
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

    // 3E. Detailed Warm-Lit Distant East 2F Retail Gallery left of Escalator Portal!
    const east2FGallery = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.35), east2FGalleryMat);
    east2FGallery.rotation.y = -Math.PI / 2;
    east2FGallery.position.set(-44.8, y2F + 2.35, 1.2);
    addTo(midLevelHero, east2FGallery);
  }

  // ==========================================================================
  // SECTION 4: OPPOSITE 2F NORTH BALCONY — 3D RECESSED GREY SQUARE-CUTOUT
  //            UPPER FASCIA, SUNLIT CLERESTORY, BLACK TRACK SPOTLIGHTS &
  //            FULL-HEIGHT 'WONDERMAMA' + 'ICHIBAN RAMEN' (ZERO OVERLAP!)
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

    // 16 True 3D Recessed Square Cutouts along North 2F Upper Fascia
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

    // 4B. Tall Bright White Upper Atrium Wall + Sunlit High Clerestory Windows (noMerge=true!)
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

    // 4C. Crisp Satin-White 2F & 1F Void Slab Edge Fascia Ribbons + Black Angled Under-Slab Track Spotlights!
    for (const fy of [y1F, y2F]) {
      const nRibbon = new THREE.Mesh(new THREE.BoxGeometry(30.0, 0.72, 0.16), brightWhiteTrimMat);
      nRibbon.position.set(-64.5, fy - 0.34, northRimZ);
      addTo(midLevelHero, nRibbon);
      const eRibbon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 21.2), brightWhiteTrimMat);
      eRibbon.position.set(-50.28, fy - 0.34, 0.0);
      addTo(midLevelHero, eRibbon);
    }

    const trackBarGeo = new THREE.BoxGeometry(2.35, 0.055, 0.065);
    const dropArmGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.44, 4, 1, true);
    const spotCanGeo = new THREE.CylinderGeometry(0.068, 0.082, 0.24, 6);
    const spotLensGeo = new THREE.CircleGeometry(0.062, 6);

    const addSpotlightCluster = (cx, yBar, cz, rotY, aimSignZ) => {
      const grp = new THREE.Group();
      grp.position.set(cx, yBar, cz);
      grp.rotation.y = rotY;
      grp.add(new THREE.Mesh(trackBarGeo, matteBlackMat));
      for (const sx of [-0.95, 0.95]) {
        const arm = new THREE.Mesh(dropArmGeo, matteBlackMat);
        arm.position.set(sx, 0.22, 0);
        grp.add(arm);
      }
      for (const sx of [-0.78, 0.0, 0.78]) {
        const can = new THREE.Mesh(spotCanGeo, matteBlackMat);
        can.position.set(sx, -0.14, 0.04 * aimSignZ);
        can.rotation.x = 0.58 * aimSignZ;
        can.rotation.z = sx * 0.18;
        grp.add(can);
        const lens = new THREE.Mesh(spotLensGeo, warmSpotLensMat);
        lens.position.set(sx, -0.24, 0.11 * aimSignZ);
        lens.rotation.x = Math.PI / 2 + 0.58 * aimSignZ;
        grp.add(lens);
      }
      addTo(midLevelHero, grp);
    };

    for (const sx of [-73.5, -67.2, -61.0, -54.5]) {
      addSpotlightCluster(sx, y2F - 0.88, northRimZ + 0.34, 0, 1);
    }
    addSpotlightCluster(-50.62, y2F - 0.88, 6.2, Math.PI / 2, -1);
    addSpotlightCluster(-50.62, y2F - 0.88, -3.5, Math.PI / 2, -1);

    // 4D. FULL-HEIGHT GLOWING CYAN-BLUE 'WONDERMAMA' STOREFRONT (y=18.0..23.25, sx=[24.7..33.3]%)
    {
      const wx = -52.5;
      const wz = -21.25;
      // Full-height dark surround sealing cleanly up to ceiling soffit (y=23.28)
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
          color: '#462e1c',
          emissive: '#9a5822',
          emissiveIntensity: 0.48,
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

      // Dark-maroon Old Wing Level 2 directional blade sign left of WONDERMAMA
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

    // 4E. FULL-HEIGHT LEFT 2F DINING STOREFRONT ('ICHIBAN RAMEN', x=-76.5..-62.5, y=18.0..23.28)
    //     Completely masks POPULAR red fascia behind it (ZERO POPULAR/HOKKAIDO clash!)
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
          color: '#3c2616',
          emissive: '#82491b',
          emissiveIntensity: 0.46,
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
  //            Spans NE Balcony Rim (x=-54.8..-49.8, z=-13.0..-10.75, clear of
  //            POV-16 at z=-16.2!) + East Balcony Rim (x=-49.8..-46.2, z=-10.4..-0.2)
  //            100% VISIBLE ABOVE DIAGONAL 2F RAILING (sx=[32.5..53.7]%, sy=[27..38]%)!
  // ==========================================================================
  {
    const canopyY = y1F + 3.24;

    // 5A. NE Corner Open Espresso Bar Wing (x=-54.8..-49.8, z=-13.0..-10.75 -> masks black cube!)
    const neFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 2.3),
      new THREE.MeshStandardMaterial({ color: '#272422', roughness: 0.44, metalness: 0.12 })
    );
    neFloor.rotation.x = -Math.PI / 2;
    neFloor.position.set(-52.3, y1F + 0.028, -11.9);
    addTo(midLevelHero, neFloor);

    // Sleek matte-charcoal & walnut espresso bar facing South into Centre Court!
    const neCounter = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.04, 0.64), matteBlackMat);
    neCounter.position.set(-52.3, y1F + 0.52, -11.12);
    const neWalnut = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.76, 0.06), warmWalnutMat);
    neWalnut.position.set(-52.3, y1F + 0.54, -10.78);
    const neMarble = new THREE.Mesh(new THREE.BoxGeometry(5.12, 0.06, 0.76), creamMarbleMat);
    neMarble.position.set(-52.3, y1F + 1.07, -11.12);
    const neToeLed = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.05, 0.05), warmLinearCeilMat);
    neToeLed.position.set(-52.3, y1F + 0.08, -10.78);
    addTo(midLevelHero, neCounter);
    addTo(midLevelHero, neWalnut);
    addTo(midLevelHero, neMarble);
    addTo(midLevelHero, neToeLed);

    // Matte-black steel pergola canopy over NE wing + luminous cool-white top LED rim
    const postGeoC = new THREE.BoxGeometry(0.09, 3.24, 0.09);
    for (const px of [-54.75, -52.3, -49.85]) {
      for (const pz of [-12.95, -10.85]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.62, pz);
        addTo(midLevelHero, post);
      }
    }
    const neBeamF = new THREE.Mesh(new THREE.BoxGeometry(5.05, 0.18, 0.14), matteBlackMat);
    neBeamF.position.set(-52.3, canopyY, -10.85);
    const neBeamB = new THREE.Mesh(new THREE.BoxGeometry(5.05, 0.18, 0.14), matteBlackMat);
    neBeamB.position.set(-52.3, canopyY, -12.95);
    const neTopLed = new THREE.Mesh(new THREE.BoxGeometry(5.05, 0.11, 0.08), coolLedStripMat);
    neTopLed.position.set(-52.3, canopyY + 0.07, -10.75);
    addTo(midLevelHero, neBeamF);
    addTo(midLevelHero, neBeamB);
    addTo(midLevelHero, neTopLed);

    // Chrome espresso machine & illuminated glass pastry case on NE counter
    const esp1 = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.48, 0.44), chromeMat);
    esp1.position.set(-53.4, y1F + 1.34, -11.12);
    const vit1 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.54, 0.56), clearGlassMat);
    vit1.position.set(-51.3, y1F + 1.36, -11.12);
    const vitLed1 = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.04, 0.42), warmLinearCeilMat);
    vitLed1.position.set(-51.3, y1F + 1.60, -11.12);
    addTo(midLevelHero, esp1);
    addTo(midLevelHero, vit1);
    addTo(midLevelHero, vitLed1);

    // 5B. East Open Atrium Cafe Lounge & Espresso Wing (x=-49.7..-46.3, z=-10.4..-0.2)
    //     100% VISIBLE ABOVE DIAGONAL FOREGROUND RAILING (sx=[41..54]%, sy=[27..38]%)!
    const eastDeck = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 10.6),
      new THREE.MeshStandardMaterial({ color: '#272422', roughness: 0.44, metalness: 0.12 })
    );
    eastDeck.rotation.x = -Math.PI / 2;
    eastDeck.position.set(-48.0, y1F + 0.028, -5.3);
    addTo(midLevelHero, eastDeck);

    // Matte-black steel open pergola framing East cafe bar (z = -10.4..-5.6) + bright top LED rim
    const barZ = -8.0;
    const barLenZ = 4.8;
    const barFront = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.04, barLenZ), matteBlackMat);
    barFront.position.set(-49.25, y1F + 0.52, barZ);
    const barWalnut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.76, barLenZ - 0.2), warmWalnutMat);
    barWalnut.position.set(-49.58, y1F + 0.54, barZ);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, barLenZ + 0.12), creamMarbleMat);
    barTop.position.set(-49.25, y1F + 1.07, barZ);
    const barToeLed = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, barLenZ - 0.1), warmLinearCeilMat);
    barToeLed.position.set(-49.57, y1F + 0.08, barZ);
    addTo(midLevelHero, barFront);
    addTo(midLevelHero, barWalnut);
    addTo(midLevelHero, barTop);
    addTo(midLevelHero, barToeLed);

    for (const px of [-49.45, -46.55]) {
      for (const pz of [-10.35, -5.65]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.62, pz);
        addTo(midLevelHero, post);
      }
      const eBeam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, barLenZ + 0.16), matteBlackMat);
      eBeam.position.set(px, canopyY, barZ);
      addTo(midLevelHero, eBeam);
    }
    const eastTopLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, barLenZ + 0.14), coolLedStripMat);
    eastTopLed.position.set(-49.54, canopyY + 0.07, barZ);
    addTo(midLevelHero, eastTopLed);

    // 5C. 14 Prominent Warm Glowing Milk-Glass Globe Pendant Lights (100% VISIBLE!)
    const globeGeo = new THREE.SphereGeometry(0.165, 6, 5);
    const cordGeo = new THREE.CylinderGeometry(0.010, 0.010, 1.0, 4, 1, true);
    const pendantSpots = [
      // NE Wing bar pendants (sx ~ 34..41%, sy ~ 33..36%)
      [-53.8, y1F + 2.52, -11.5],
      [-52.3, y1F + 2.66, -11.5],
      [-50.8, y1F + 2.48, -11.5],
      // East bar pendants (sx ~ 42..47%, sy ~ 33..36%)
      [-48.8, y1F + 2.54, -9.4],
      [-48.8, y1F + 2.68, -7.8],
      [-48.8, y1F + 2.50, -6.2],
      // Iconic Right-of-Bar Seated Lounge Warm Globe Pendant Cluster (sx ~ 47..54%, sy ~ 32..36%!)
      [-49.0, y1F + 2.62, -4.6],
      [-48.2, y1F + 2.82, -3.9],
      [-49.1, y1F + 2.48, -3.2],
      [-48.3, y1F + 2.74, -2.5],
      [-49.0, y1F + 2.56, -1.8],
      [-48.1, y1F + 2.78, -1.1],
      [-48.9, y1F + 2.50, -0.4],
      [-48.2, y1F + 2.68, 0.3]
    ];
    const loungeRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 5.8), matteBlackMat);
    loungeRail.position.set(-48.6, y1F + 3.44, -2.2);
    addTo(midLevelHero, loungeRail);

    for (const [gx, gy, gz] of pendantSpots) {
      const ceilTop = gz < -5.5 ? canopyY : y1F + 3.44;
      const cordLen = Math.max(0.25, ceilTop - gy);
      const cord = new THREE.Mesh(cordGeo, matteBlackMat);
      cord.scale.set(1, cordLen, 1);
      cord.position.set(gx, gy + cordLen * 0.5, gz);
      const globe = new THREE.Mesh(globeGeo, warmGlobeMat);
      globe.position.set(gx, gy, gz);
      addTo(midLevelHero, cord);
      addTo(midLevelHero, globe);
    }

    // 5D. Sculpted Cafe Bistro Tables, Chairs & Intimately Seated Diners (ZERO standalone walkway pegs!)
    const tblTopGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.05, 8);
    const tblLegGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.72, 5, 1, true);
    const tblBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.04, 6);
    const cupGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.075, 5);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.05, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.42, 0.05);
    const chairPedGeo = new THREE.BoxGeometry(0.32, 0.44, 0.06);

    const dinerMats = [
      new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.76 }), // warm ochre
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78 }), // dark slate
      new THREE.MeshStandardMaterial({ color: '#6b1d24', roughness: 0.76 }), // deep maroon
      new THREE.MeshStandardMaterial({ color: '#d8d2c6', roughness: 0.74 }), // warm cream
      new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.78 })  // charcoal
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
      [-48.85, -4.6],
      [-47.35, -4.2],
      [-48.85, -2.9],
      [-47.35, -2.5],
      [-48.85, -1.2],
      [-47.35, -0.8],
      [-48.75, 0.4]
    ];
    tablePositions.forEach(([tx, tz], idx) => {
      const top = new THREE.Mesh(tblTopGeo, cafeOakMat);
      top.position.set(tx, y1F + 0.74, tz);
      const leg = new THREE.Mesh(tblLegGeo, matteBlackMat);
      leg.position.set(tx, y1F + 0.37, tz);
      const base = new THREE.Mesh(tblBaseGeo, matteBlackMat);
      base.position.set(tx, y1F + 0.04, tz);
      const cup = new THREE.Mesh(cupGeo, brightWhiteTrimMat);
      cup.position.set(tx + 0.12, y1F + 0.80, tz - 0.08);
      addTo(midLevelHero, top);
      addTo(midLevelHero, leg);
      addTo(midLevelHero, base);
      addTo(midLevelHero, cup);
      addContactShadow(midLevelHero, tx, y1F, tz, 1.05, 1.05);

      for (const side of [-1, 1]) {
        const cz = tz + side * 0.60;
        const ch = new THREE.Group();
        ch.position.set(tx, y1F, cz);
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

      addSeatedDiner(tx, y1F, tz - 0.58, 0.12, idx);
      if (idx % 2 === 0) {
        addSeatedDiner(tx, y1F, tz + 0.58, Math.PI - 0.15, idx + 2);
      }
    });
  }

  // ==========================================================================
  // SECTION 6: BRIGHT GROUND FLOOR EVENT COURT PAVILION (y = 6.028..9.8)
  //            Shifted into open center-left well (x=-62.5..-51.5, z=-9.6..+0.8)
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

    // Twin sculpted luminous curved white modernist promo arch portals (visible in bottom well!)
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

    // Bright glowing central event showcase counter & architectural white planters
    const displayDesk = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.96, 3.8), brightWhiteTrimMat);
    displayDesk.position.set(evX + 0.1, yGF + 0.68, evZ);
    const displayTop = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.10, 3.92), eventArchGlowMat);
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
  //            & GLOWING RIGHT-SOFFIT RECESSED LINEAR LIGHT TROUGHS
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

    // 7A. Hero Right Foreground 2F South Balustrade & Perimeter Runs
    addHeroBalustradeRun(-79.2, 10.50, -50.0, 10.50, y2F, { bayPitch: 1.75, offSide: -0.065, fullLattice: true });
    addHeroBalustradeRun(-50.0, -10.50, -79.0, -10.50, y2F, { bayPitch: 2.60, offSide: 0.065, fullLattice: false });
    addHeroBalustradeRun(-50.0, 10.50, -50.0, -10.50, y1F, { bayPitch: 2.25, offSide: 0.065, fullLattice: true });
    addHeroBalustradeRun(-50.0, -10.50, -76.0, -10.50, y1F, { bayPitch: 2.80, offSide: 0.065, fullLattice: false });

    // 7B. FULL-HEIGHT TRUE MIRROR-BRUSHED STAINLESS CHROME COLUMNS (1F & 2F) +
    //     CRISP 4-ROW DIAGONAL RED/WHITE DIAMOND-CHECKERED WRAPS & CHROME RINGS!
    const colFullChromeGeo = new THREE.CylinderGeometry(0.556, 0.556, 5.26, 14, 1, true);
    const colWrapGeo = new THREE.CylinderGeometry(0.570, 0.570, 2.82, 14, 1, true);
    const colRingGeo = new THREE.CylinderGeometry(0.580, 0.580, 0.065, 14, 1, true);
    const colPlinthRingGeo = new THREE.CylinderGeometry(0.588, 0.60, 0.16, 12, 1, true);

    for (const cx of [-65, -49]) {
      for (const cz of [-11.3, 11.3]) {
        for (const fy of [y1F, y2F]) {
          // Full-height gleaming specular anisotropic brushed-chrome shaft covering legacy matte core!
          const chromeShaft = new THREE.Mesh(colFullChromeGeo, mirrorChromeShaftMat);
          chromeShaft.position.set(cx, fy + 2.68, cz);
          // Crisp 4-row diagonal red/white diamond-checkered terracotta CENTRE COURT wrap
          const wrap = new THREE.Mesh(colWrapGeo, diamondWrapMat);
          wrap.position.set(cx, fy + 2.48, cz);
          // Gleaming chrome bevel rings framing top & bottom of wrap
          const topR = new THREE.Mesh(colRingGeo, chromeMat);
          topR.position.set(cx, fy + 3.90, cz);
          const botR = new THREE.Mesh(colRingGeo, chromeMat);
          botR.position.set(cx, fy + 1.06, cz);
          // Recessed dark-gunmetal base skirt & ceiling reveal ring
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

    // 7C. Right Foreground 2F South Soffit Glowing Recessed Linear Ceiling Light Troughs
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
