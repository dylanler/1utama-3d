// ============================================================================
// POV-17 AAA HERO MODULE — 2F OLD WING CENTRE COURT 3-STORY ATRIUM
// Locked Camera: floor=3 (2F, y=18.0), x=-79.5, z=11.5, yaw=-1.1471, pitch=0.06
// Hero Landmarks:
//  1. Unobstructed Vaulted Stained-Glass Compass-Rose Oculus & White-Mullioned
//     Arched Turquoise Glass Gable (userData.noMerge=true -> never culled on 2F)
//  2. Wide Double-Sided Vertical Photographic 'Treetop Adventure' Rope-Course
//     Banner hanging center-left in atrium void (occludes legacy narrow banner)
//  3. Curved White-Clad 3F->2F & 2F->1F Centre Court Escalator Banks + Glowing
//     'Wi Fi' Backlit Portal Sign right of oculus
//  4. Opposite 2F North Balcony: True 3D Recessed Grey Square-Cutout Upper
//     Fascia, Sunlit Clerestory, Black Angled Under-Slab Track Spotlights &
//     Glowing Cyan-Blue 'WONDERMAMA' + Asian Bistro Storefronts
//  5. 1F Open Atrium Cafe Island below w/ Black Pergola LED Rim, Warm Hanging
//     Milk-Glass Globe Pendant Clusters, Espresso Bar, Bistro Tables & Diners
//  6. Bright Ground Floor Event Court Pavilion below (noMerge=true -> visible!)
//  7. Right Foreground Varnished-Oak Handrail, Dark Diamond-Lattice Steel +
//     Clear Glass Balustrade, 1F/2F Diamond-Checkered Chrome Columns & Linear
//     Glowing Recessed 2F Ceiling Light Troughs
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
// 1. PROCEDURAL HIGH-RES CANVAS2D ARTWORK FACTORIES
// ----------------------------------------------------------------------------

function createCompassRoseOculusTex(THREE) {
  const { c, g } = makeCanvas(1024, 1024);
  const cx = 512;
  const cy = 512;

  g.clearRect(0, 0, 1024, 1024);

  // Outer warm-white molded stone/plaster oculus casing
  const rimGrad = g.createRadialGradient(cx, cy, 435, cx, cy, 506);
  rimGrad.addColorStop(0.0, '#c8d2d9');
  rimGrad.addColorStop(0.22, '#f8fafc');
  rimGrad.addColorStop(0.75, '#eef2f5');
  rimGrad.addColorStop(1.0, '#cbd5e1');
  g.beginPath();
  g.arc(cx, cy, 506, 0, Math.PI * 2);
  g.fillStyle = rimGrad;
  g.fill();

  // Inner bright sunlit stained-glass backdrop
  const bgGrad = g.createRadialGradient(cx - 45, cy - 60, 20, cx, cy, 452);
  bgGrad.addColorStop(0.0, '#ffffff');
  bgGrad.addColorStop(0.32, '#e0faff');
  bgGrad.addColorStop(0.72, '#99ece6');
  bgGrad.addColorStop(1.0, '#49c5c9');
  g.beginPath();
  g.arc(cx, cy, 452, 0, Math.PI * 2);
  g.fillStyle = bgGrad;
  g.fill();

  // 16 outer luminous pale-turquoise / lemon-cream stained-glass wedge border
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2 - Math.PI / 2;
    const am = (a0 + a1) * 0.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 448, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#7de3e6' : '#fef3b0';
    g.fill();

    // Inner aqua arch scallops near rim
    g.beginPath();
    g.arc(cx + Math.cos(am) * 392, cy + Math.sin(am) * 392, 54, 0, Math.PI * 2);
    g.fillStyle = i % 2 === 0 ? '#d8fbff' : '#fde047';
    g.fill();
    g.strokeStyle = '#1f2937';
    g.lineWidth = 4;
    g.stroke();
  }

  // Concentric glowing golden-yellow outer sunburst band
  const goldBand = g.createRadialGradient(cx, cy, 290, cx, cy, 388);
  goldBand.addColorStop(0, '#fef08a');
  goldBand.addColorStop(0.6, '#facc15');
  goldBand.addColorStop(1, '#f59e0b');
  g.beginPath();
  g.arc(cx, cy, 386, 0, Math.PI * 2);
  g.fillStyle = goldBand;
  g.fill();
  g.strokeStyle = '#1e293b';
  g.lineWidth = 6;
  g.stroke();

  // Vivid cobalt/turquoise faceted field inside the golden halo
  const seaGrad = g.createRadialGradient(cx, cy, 40, cx, cy, 344);
  seaGrad.addColorStop(0.0, '#67e8f9');
  seaGrad.addColorStop(0.55, '#06b6d4');
  seaGrad.addColorStop(1.0, '#0284c7');
  g.beginPath();
  g.arc(cx, cy, 344, 0, Math.PI * 2);
  g.fillStyle = seaGrad;
  g.fill();
  g.strokeStyle = '#1e293b';
  g.lineWidth = 5;
  g.stroke();

  // 8 secondary golden-amber & cream faceted compass points (rotated 22.5 deg)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 16;
    const aR = a + Math.PI / 16;
    // Light gold half
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 378, cy + Math.sin(a) * 378);
    g.lineTo(cx + Math.cos(aL) * 165, cy + Math.sin(aL) * 165);
    g.closePath();
    g.fillStyle = '#fef08a';
    g.fill();
    g.strokeStyle = '#1e293b';
    g.lineWidth = 4;
    g.stroke();
    // Deep amber half
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 378, cy + Math.sin(a) * 378);
    g.lineTo(cx + Math.cos(aR) * 165, cy + Math.sin(aR) * 165);
    g.closePath();
    g.fillStyle = '#f59e0b';
    g.fill();
    g.stroke();
  }

  // 8 bold primary crimson-scarlet compass-rose starburst points (faceted 3D bevels!)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a - Math.PI / 14;
    const aR = a + Math.PI / 14;
    // Bright scarlet facet
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 432, cy + Math.sin(a) * 432);
    g.lineTo(cx + Math.cos(aL) * 172, cy + Math.sin(aL) * 172);
    g.closePath();
    g.fillStyle = '#ef233c';
    g.fill();
    g.strokeStyle = '#111827';
    g.lineWidth = 5;
    g.stroke();
    // Deep ruby facet
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 432, cy + Math.sin(a) * 432);
    g.lineTo(cx + Math.cos(aR) * 172, cy + Math.sin(aR) * 172);
    g.closePath();
    g.fillStyle = '#be123c';
    g.fill();
    g.stroke();
  }

  // Inner turquoise & sky-blue jewel rosette collar
  for (let i = 0; i < 16; i++) {
    const a0 = (i / 16) * Math.PI * 2;
    const a1 = ((i + 1) / 16) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, 134, a0, a1);
    g.closePath();
    g.fillStyle = i % 2 === 0 ? '#22d3ee' : '#3b82f6';
    g.fill();
    g.strokeStyle = '#0f172a';
    g.lineWidth = 3.5;
    g.stroke();
  }

  // Luminous ruby-magenta & white starburst center jewel
  g.beginPath();
  g.arc(cx, cy, 74, 0, Math.PI * 2);
  g.fillStyle = '#e11d48';
  g.fill();
  g.strokeStyle = '#fef08a';
  g.lineWidth = 6;
  g.stroke();

  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 56 : 24;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.fillStyle = '#fffef0';
  g.fill();
  g.strokeStyle = '#be123c';
  g.lineWidth = 3;
  g.stroke();

  // Concentric dark lead came circles + sunlit atmospheric glass bloom
  g.strokeStyle = '#1e293b';
  g.lineWidth = 6;
  for (const r of [248, 344, 448]) {
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
  }

  const sunWash = g.createRadialGradient(cx - 110, cy - 110, 20, cx, cy, 460);
  sunWash.addColorStop(0.0, 'rgba(255, 255, 245, 0.24)');
  sunWash.addColorStop(0.55, 'rgba(255, 255, 255, 0.05)');
  sunWash.addColorStop(1.0, 'rgba(15, 23, 42, 0.08)');
  g.beginPath();
  g.arc(cx, cy, 450, 0, Math.PI * 2);
  g.fillStyle = sunWash;
  g.fill();

  return finalizeTex(THREE, c);
}

function createArchedGableGlassTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#c2eef0');
  grad.addColorStop(0.32, '#a7e2e4');
  grad.addColorStop(0.68, '#b8e4e2');
  grad.addColorStop(1.0, '#dcebeb');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);

  // Subtle sunlit daylight glow from upper skylight behind glass
  const sun = g.createRadialGradient(256, 150, 20, 256, 170, 310);
  sun.addColorStop(0.0, 'rgba(255, 255, 250, 0.72)');
  sun.addColorStop(0.55, 'rgba(218, 250, 248, 0.28)');
  sun.addColorStop(1.0, 'rgba(84, 156, 166, 0.14)');
  g.fillStyle = sun;
  g.fillRect(0, 0, 512, 512);

  // Crisp subtle white architectural glass mullion subdivisions
  g.strokeStyle = 'rgba(248, 252, 253, 0.85)';
  g.lineWidth = 6;
  for (let x = 64; x < 512; x += 64) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 512);
    g.stroke();
  }
  for (let y = 64; y < 512; y += 64) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(512, y);
    g.stroke();
  }
  return finalizeTex(THREE, c);
}

function createTreetopAdventureBannerTex(THREE) {
  const { c, g } = makeCanvas(512, 1024);

  // 1. Rich sunlit rainforest ropes-course photographic background gradient
  const bg = g.createLinearGradient(0, 0, 0, 1024);
  bg.addColorStop(0.0, '#182419');
  bg.addColorStop(0.28, '#263822');
  bg.addColorStop(0.55, '#3b2e1e');
  bg.addColorStop(0.85, '#463523');
  bg.addColorStop(1.0, '#271e15');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 1024);

  // Sunlit skylight dappled shafts filtering through upper atrium canopy
  const shaft = g.createLinearGradient(320, 0, 120, 520);
  shaft.addColorStop(0.0, 'rgba(255, 248, 214, 0.42)');
  shaft.addColorStop(0.5, 'rgba(210, 232, 175, 0.14)');
  shaft.addColorStop(1.0, 'rgba(40, 55, 32, 0.0)');
  g.fillStyle = shaft;
  g.fillRect(0, 0, 512, 560);

  // Layered shaded tropical fronds & warm timber ropes-course structural poles in background
  const poleCols = [42, 118, 396, 464];
  for (const px of poleCols) {
    const pg = g.createLinearGradient(px - 14, 0, px + 14, 0);
    pg.addColorStop(0, '#2a1f14');
    pg.addColorStop(0.45, '#6b5336');
    pg.addColorStop(1, '#231910');
    g.fillStyle = pg;
    g.fillRect(px - 12, 0, 24, 620);
  }
  // Overhead timber platform beams
  g.fillStyle = '#3a2b1c';
  g.fillRect(0, 24, 512, 22);
  g.fillRect(0, 398, 512, 26);

  // Layered dark & sunlit rainforest leaves (organic elliptical leaf sprays)
  for (let i = 0; i < 42; i++) {
    const lx = (i * 97 + 31) % 512;
    const ly = 28 + ((i * 67) % 440);
    const rx = 26 + (i % 4) * 14;
    const ry = 8 + (i % 3) * 4;
    const ang = ((i * 29) % 180) * (Math.PI / 180);
    g.save();
    g.translate(lx, ly);
    g.rotate(ang);
    g.fillStyle = i % 3 === 0 ? 'rgba(62, 108, 48, 0.62)' : i % 3 === 1 ? 'rgba(32, 62, 28, 0.72)' : 'rgba(132, 168, 72, 0.42)';
    g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // 2. Vertical hanging rope ladders & braided suspension cables in upper photo half
  const ropeXs = [148, 198, 250, 336, 384, 434, 474];
  for (const rx of ropeXs) {
    g.strokeStyle = 'rgba(20, 15, 10, 0.65)';
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(rx + 2, 0);
    g.lineTo(rx - 10, 520);
    g.stroke();
    g.strokeStyle = '#c9ae7e';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(rx, 0);
    g.lineTo(rx - 12, 520);
    g.stroke();
  }
  // Horizontal braided rope ladder rungs & wooden stepping blocks
  for (let ry = 86; ry <= 460; ry += 56) {
    g.strokeStyle = '#b49464';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(140, ry);
    g.lineTo(486, ry - 12);
    g.stroke();
    g.fillStyle = '#7c5d3a';
    g.fillRect(156, ry - 5, 48, 12);
    g.fillRect(352, ry - 14, 62, 12);
  }

  // 3. Shaded Photographic Young Adventurer Climbing in Yellow Safety Helmet & Harness!
  g.save();
  // Climber torso (light grey-blue athletic tee w/ soft shading)
  const shirtGrad = g.createLinearGradient(246, 130, 326, 265);
  shirtGrad.addColorStop(0, '#eef2f7');
  shirtGrad.addColorStop(0.55, '#cbd5e1');
  shirtGrad.addColorStop(1, '#7c8b9c');
  g.fillStyle = shirtGrad;
  g.beginPath();
  g.moveTo(256, 146);
  g.lineTo(318, 128);
  g.lineTo(334, 248);
  g.lineTo(256, 254);
  g.closePath();
  g.fill();

  // Raised right arm gripping overhead rope rung
  g.strokeStyle = '#d9a482';
  g.lineWidth = 24;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(310, 148);
  g.lineTo(356, 98);
  g.lineTo(374, 66);
  g.stroke();
  // Left arm gripping rope
  g.beginPath();
  g.moveTo(264, 158);
  g.lineTo(234, 198);
  g.lineTo(244, 224);
  g.stroke();

  // Dark climbing harness webbing straps & waist belt
  g.strokeStyle = '#1e293b';
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(254, 246);
  g.lineTo(334, 244);
  g.moveTo(270, 148);
  g.lineTo(276, 248);
  g.moveTo(308, 138);
  g.lineTo(312, 246);
  g.stroke();
  // Safety lanyard tether clipped up to cable
  g.strokeStyle = '#ef4444';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(294, 224);
  g.quadraticCurveTo(320, 140, 342, 46);
  g.stroke();

  // Denim/slate climbing pants & bent legs stepping up rope net
  g.fillStyle = '#5b6476';
  g.beginPath();
  g.moveTo(258, 252);
  g.lineTo(332, 248);
  g.lineTo(360, 344);
  g.lineTo(322, 354);
  g.lineTo(296, 292);
  g.lineTo(286, 378);
  g.lineTo(250, 372);
  g.closePath();
  g.fill();
  // Climber sneakers
  g.fillStyle = '#1e293b';
  g.fillRect(244, 370, 48, 22);
  g.fillRect(322, 348, 48, 22);
  g.fillStyle = '#f8fafc';
  g.fillRect(244, 386, 48, 6);
  g.fillRect(322, 364, 48, 6);

  // Climber head & bright lime-yellow climbing helmet
  g.fillStyle = '#d49d7a';
  g.beginPath();
  g.arc(276, 118, 26, 0, Math.PI * 2);
  g.fill();
  const helmGrad = g.createRadialGradient(264, 88, 6, 274, 102, 42);
  helmGrad.addColorStop(0.0, '#f7fee7');
  helmGrad.addColorStop(0.35, '#bef264');
  helmGrad.addColorStop(0.85, '#84cc16');
  helmGrad.addColorStop(1.0, '#4d7c0f');
  g.fillStyle = helmGrad;
  g.beginPath();
  g.arc(274, 104, 36, Math.PI * 0.92, Math.PI * 2.12);
  g.closePath();
  g.fill();
  // Helmet chin strap
  g.strokeStyle = '#1f2937';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(246, 108);
  g.lineTo(270, 140);
  g.lineTo(296, 118);
  g.stroke();
  g.restore();

  // Secondary background climber silhouette on left for authentic multi-kid photo depth
  g.fillStyle = 'rgba(20, 32, 24, 0.72)';
  g.fillRect(92, 185, 42, 92);
  g.fillStyle = '#a3e635';
  g.beginPath();
  g.arc(112, 174, 20, Math.PI, Math.PI * 2);
  g.fill();

  // 4. Lower Half: Detailed Diagonal Braided Hemp Rope Cargo Netting!
  const netTopY = 505;
  const netGrad = g.createLinearGradient(0, netTopY, 0, 980);
  netGrad.addColorStop(0, 'rgba(28, 20, 13, 0.86)');
  netGrad.addColorStop(0.5, 'rgba(46, 33, 21, 0.72)');
  netGrad.addColorStop(1, 'rgba(24, 18, 12, 0.92)');
  g.fillStyle = netGrad;
  g.fillRect(0, netTopY, 512, 519);

  // Subtle sneaker/hands behind net for photographic depth
  g.fillStyle = 'rgba(186, 136, 108, 0.55)';
  g.beginPath();
  g.ellipse(398, 822, 62, 48, -0.25, 0, Math.PI * 2);
  g.fill();

  // Diagonal woven cargo net ropes (dark drop shadow + braided warm Manila hemp + sunlit highlight)
  const step = 58;
  for (let pass = 0; pass < 3; pass++) {
    g.strokeStyle = pass === 0 ? 'rgba(16, 10, 6, 0.75)' : pass === 1 ? '#b7915c' : '#e6caa0';
    g.lineWidth = pass === 0 ? 14 : pass === 1 ? 10 : 3;
    const off = pass === 0 ? 4 : pass === 1 ? 0 : -2;
    for (let k = -520; k <= 1040; k += step) {
      g.beginPath();
      g.moveTo(k + off, netTopY);
      g.lineTo(k + 490 + off, 1024);
      g.stroke();

      g.beginPath();
      g.moveTo(k + 490 + off, netTopY);
      g.lineTo(k + off, 1024);
      g.stroke();
    }
  }
  // Knotted rope intersections
  g.fillStyle = '#d4b27c';
  g.strokeStyle = '#3f2a15';
  g.lineWidth = 3;
  for (let ny = netTopY + 29; ny < 980; ny += step) {
    for (let nx = 29; nx < 512; nx += step) {
      g.beginPath();
      g.arc(nx, ny, 7, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
  }

  // 5. Top-Left 1 Utama Circular Crest + Treetop Adventure Badge
  g.beginPath();
  g.arc(58, 66, 30, 0, Math.PI * 2);
  g.fillStyle = '#ffffff';
  g.fill();
  g.beginPath();
  g.arc(58, 66, 25, 0, Math.PI * 2);
  g.fillStyle = '#c81e1e';
  g.fill();
  g.fillStyle = '#fde047';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 28px Georgia, serif';
  g.fillText('1', 58, 64);
  g.fillStyle = '#ffffff';
  g.font = '800 10px Arial, sans-serif';
  g.fillText('1 UTAMA', 58, 106);

  // Treetop Adventure green leaf badge next to crest
  g.fillStyle = '#15803d';
  traceRoundRect(g, 102, 38, 134, 62, 14);
  g.fill();
  g.strokeStyle = '#bef264';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = '#fef08a';
  g.font = '900 18px "Inter", Arial, sans-serif';
  g.fillText('TREETOP', 169, 59);
  g.fillStyle = '#ffffff';
  g.font = '800 15px "Inter", Arial, sans-serif';
  g.fillText('ADVENTURE', 169, 82);

  // 6. Center White URL Pill ('www.treetopadventure.my') & Crisp Headline!
  g.fillStyle = 'rgba(12, 16, 12, 0.56)';
  g.fillRect(0, 424, 512, 152);

  // Rounded white URL pill
  g.fillStyle = '#ffffff';
  traceRoundRect(g, 78, 438, 356, 48, 24);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 3;
  g.stroke();
  // Red search icon on left of pill
  g.beginPath();
  g.arc(106, 462, 12, 0, Math.PI * 2);
  g.fillStyle = '#dc2626';
  g.fill();
  g.fillStyle = '#ffffff';
  g.font = '900 14px Arial, sans-serif';
  g.fillText('Q', 106, 463);

  g.fillStyle = '#111827';
  g.font = '800 21px "Inter", Arial, sans-serif';
  g.fillText('www.treetopadventure.my', 270, 463);

  // Crisp shadowed headline below pill
  g.shadowColor = 'rgba(0, 0, 0, 0.85)';
  g.shadowBlur = 10;
  g.fillStyle = '#ffffff';
  g.font = '800 32px "Inter", Arial, sans-serif';
  g.fillText('Rope Course Adventure for', 256, 518, 468);
  g.fillStyle = '#fef9c3';
  g.font = '800 32px "Inter", Arial, sans-serif';
  g.fillText('Kids to Explore', 256, 556, 468);
  g.shadowBlur = 0;

  // 7. Bottom-Left Circular Location Medallion ('G FLOOR / RAINFOREST')
  g.save();
  g.fillStyle = '#e5e7eb';
  g.strokeStyle = '#334155';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(138, 836, 92, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  // Directional tab pointing right (matching iconic white map badge in photo!)
  g.beginPath();
  g.moveTo(222, 818);
  g.lineTo(352, 858);
  g.lineTo(334, 902);
  g.lineTo(206, 868);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = '#1e293b';
  g.font = '900 22px "Inter", Arial, sans-serif';
  g.fillText('G FLOOR', 138, 822);
  g.font = '700 17px "Inter", Arial, sans-serif';
  g.fillText('RAINFOREST', 138, 850);
  g.restore();

  // 8. Clean Dark Footer Caption Bar
  g.fillStyle = 'rgba(18, 16, 14, 0.88)';
  g.fillRect(0, 964, 512, 60);
  g.fillStyle = '#f8fafc';
  g.font = '700 18px "Inter", Arial, sans-serif';
  g.fillText('G163, GF Rainforest, 1 Utama Shopping Centre', 256, 994, 484);

  return finalizeTex(THREE, c);
}

function createVarnishedOakTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  const base = g.createLinearGradient(0, 0, 0, 128);
  base.addColorStop(0.0, '#c68d53');
  base.addColorStop(0.35, '#a66b38');
  base.addColorStop(0.70, '#8d5629');
  base.addColorStop(1.0, '#6c3e1b');
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 128);

  // Fine oak wood fibers & subtle cathedral grain streaks
  for (let i = 0; i < 48; i++) {
    const y = (i / 48) * 128;
    g.strokeStyle = i % 3 === 0 ? 'rgba(65, 34, 12, 0.28)' : 'rgba(245, 206, 152, 0.16)';
    g.lineWidth = 1.5 + (i % 3);
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(170, y + Math.sin(i * 0.7) * 8, 340, y - Math.cos(i * 0.6) * 8, 512, y);
    g.stroke();
  }
  // Glossy specular varnish highlight along top crown
  const gloss = g.createLinearGradient(0, 16, 0, 44);
  gloss.addColorStop(0.0, 'rgba(255, 244, 224, 0.0)');
  gloss.addColorStop(0.5, 'rgba(255, 244, 224, 0.34)');
  gloss.addColorStop(1.0, 'rgba(255, 244, 224, 0.0)');
  g.fillStyle = gloss;
  g.fillRect(0, 16, 512, 28);

  return finalizeTex(THREE, c, { repeatX: 6, repeatY: 1 });
}

function createDiamondColumnWrapTex(THREE) {
  const { c, g } = makeCanvas(512, 512);
  // Rich terracotta-crimson central field
  g.fillStyle = '#a82d23';
  g.fillRect(0, 0, 512, 512);

  // Top & bottom 4-row diagonal red-and-white diamond checkerboard bands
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

  // Authentic vertical crisp white graphic stripe emblem + 'CENTRE COURT' typography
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
  g.fillStyle = '#14171d';
  g.fillRect(0, 0, 512, 192);

  // Crisp glowing backlit white pill center
  g.fillStyle = '#ffffff';
  traceRoundRect(g, 18, 18, 476, 156, 44);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 8;
  g.stroke();

  // Crimson red Wi-Fi wave emblem on left
  g.save();
  g.translate(116, 118);
  g.fillStyle = '#dc2626';
  g.beginPath();
  g.arc(0, 8, 11, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#dc2626';
  g.lineWidth = 10;
  g.lineCap = 'round';
  for (const r of [28, 48, 68]) {
    g.beginPath();
    g.arc(0, 8, r, -Math.PI * 0.78, -Math.PI * 0.22);
    g.stroke();
  }
  g.restore();

  // Crisp bold 'Wi Fi' lettering
  g.fillStyle = '#0f172a';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = '900 94px "Inter", Arial, sans-serif';
  g.fillText('Wi Fi', 194, 98);

  return finalizeTex(THREE, c);
}

function createWondermamaSignTex(THREE) {
  const { c, g } = makeCanvas(512, 128);
  g.fillStyle = '#0b111b';
  g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#0e7490';
  g.fillRect(0, 118, 512, 10);

  // Multi-pass electric cyan neon channel-letter glow
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 58px "Inter", Arial, sans-serif';
  g.shadowColor = '#06b6d4';
  g.shadowBlur = 24;
  g.fillStyle = '#22d3ee';
  g.fillText('WONDERMAMA', 256, 58, 468);
  g.shadowBlur = 10;
  g.fillStyle = '#cffafe';
  g.fillText('WONDERMAMA', 256, 58, 468);
  g.shadowBlur = 0;

  g.fillStyle = '#94a3b8';
  g.font = '700 16px "Inter", Arial, sans-serif';
  g.fillText('MALAYSIAN CONTEMPORARY DINING • S131', 256, 98, 460);

  return finalizeTex(THREE, c);
}

function createAsianBistroSignTex(THREE) {
  const { c, g } = makeCanvas(512, 160);
  // Warm dark charcoal-timber backdrop
  g.fillStyle = '#1b1714';
  g.fillRect(0, 0, 512, 160);
  for (let x = 0; x < 512; x += 24) {
    g.fillStyle = 'rgba(120, 82, 48, 0.18)';
    g.fillRect(x, 0, 10, 160);
  }
  // Glowing white-rimmed navy Japanese crest medallion (matching left 2F shop in photo!)
  g.beginPath();
  g.arc(96, 80, 48, 0, Math.PI * 2);
  g.fillStyle = '#1e3a8a';
  g.fill();
  g.strokeStyle = '#f8fafc';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 34px Georgia, serif';
  g.fillText('和', 96, 82);

  g.textAlign = 'left';
  g.fillStyle = '#fef3c7';
  g.font = '800 42px "Inter", Arial, sans-serif';
  g.fillText('HOKKAIDO', 164, 66, 324);
  g.fillStyle = '#fbbf24';
  g.font = '700 22px "Inter", Arial, sans-serif';
  g.fillText('SUSHI & RAMEN DINING', 166, 108, 320);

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
  gr.addColorStop(0.0, 'rgba(12, 14, 18, 0.44)');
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
    color: '#f5f3ee',
    roughness: 0.48,
    metalness: 0.04
  });
  const brightWhiteTrimMat = new THREE.MeshStandardMaterial({
    color: '#fbfaf8',
    roughness: 0.34,
    metalness: 0.06
  });
  const coolGreyFasciaMat = new THREE.MeshStandardMaterial({
    color: '#848b94',
    roughness: 0.44,
    metalness: 0.08
  });
  const deepSlateRecessMat = new THREE.MeshStandardMaterial({
    color: '#3f4650',
    roughness: 0.56,
    metalness: 0.14
  });
  const squareCutoutGlassMat = new THREE.MeshStandardMaterial({
    color: '#e8eff5',
    emissive: '#dce8f2',
    emissiveIntensity: 0.48,
    roughness: 0.28,
    metalness: 0.06
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#e4eaf2',
    roughness: 0.16,
    metalness: 0.90
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: '#262b33',
    roughness: 0.34,
    metalness: 0.72
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#17191e',
    roughness: 0.42,
    metalness: 0.36
  });
  const warmWalnutMat = new THREE.MeshStandardMaterial({
    color: '#523622',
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
    roughness: 0.22,
    metalness: 0.06
  });
  const champagneTrimMat = new THREE.MeshStandardMaterial({
    color: '#c8ab72',
    roughness: 0.28,
    metalness: 0.72
  });
  const foliageMat = new THREE.MeshStandardMaterial({
    color: '#2f6c38',
    roughness: 0.70,
    metalness: 0.02
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8f1f8',
    roughness: 0.08,
    metalness: 0.16,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const warmGlobeMat = new THREE.MeshStandardMaterial({
    color: '#fffef5',
    emissive: '#ffebb8',
    emissiveIntensity: 1.55,
    roughness: 0.18,
    metalness: 0.02
  });
  const coolLedStripMat = new THREE.MeshStandardMaterial({
    color: '#f0f9ff',
    emissive: '#bae6fd',
    emissiveIntensity: 1.42,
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
    emissiveIntensity: 1.52,
    roughness: 0.16
  });
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#dcf5f8',
    emissive: '#e6f8fa',
    emissiveIntensity: 1.05,
    roughness: 0.20
  });
  const eventArchGlowMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    emissive: '#e0f2fe',
    emissiveIntensity: 1.22,
    roughness: 0.22
  });
  const redDistantGlowMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#dc2626',
    emissiveIntensity: 1.15,
    roughness: 0.30
  });

  // Textured Hero Materials
  const oculusTex = createCompassRoseOculusTex(THREE);
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fffbf0',
    emissiveMap: oculusTex,
    emissiveIntensity: 1.38,
    transparent: true,
    roughness: 0.18,
    side: THREE.DoubleSide
  });

  const archedGableTex = createArchedGableGlassTex(THREE);
  const archedGableMat = new THREE.MeshStandardMaterial({
    map: archedGableTex,
    emissive: '#d8f6f8',
    emissiveMap: archedGableTex,
    emissiveIntensity: 0.96,
    roughness: 0.22,
    side: THREE.DoubleSide
  });

  const treetopTex = createTreetopAdventureBannerTex(THREE);
  const treetopBannerMat = new THREE.MeshStandardMaterial({
    map: treetopTex,
    emissive: '#fffcf2',
    emissiveMap: treetopTex,
    emissiveIntensity: 0.22,
    roughness: 0.42,
    metalness: 0.04
  });

  const oakTex = createVarnishedOakTex(THREE);
  const varnishedOakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    color: '#d8a56e',
    roughness: 0.24,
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
    emissiveIntensity: 1.48,
    roughness: 0.20
  });

  const wondermamaTex = createWondermamaSignTex(THREE);
  const wondermamaMat = new THREE.MeshStandardMaterial({
    map: wondermamaTex,
    emissive: '#ffffff',
    emissiveMap: wondermamaTex,
    emissiveIntensity: 1.52,
    roughness: 0.22
  });

  const bistroTex = createAsianBistroSignTex(THREE);
  const bistroMat = new THREE.MeshStandardMaterial({
    map: bistroTex,
    emissive: '#fff8e1',
    emissiveMap: bistroTex,
    emissiveIntensity: 0.88,
    roughness: 0.28
  });

  const dirBladeTex = createOldWingDirBladeTex(THREE);
  const dirBladeMat = new THREE.MeshStandardMaterial({
    map: dirBladeTex,
    emissive: '#ffffff',
    emissiveMap: dirBladeTex,
    emissiveIntensity: 0.55,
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
  // SECTION 1: HERO VAULTED STAINED-GLASS COMPASS-ROSE OCULUS & WHITE-MULLIONED
  //            ARCHED GLASS GABLE WALL (x = -50.38..-50.55, noMerge = true!)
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
    const segs = 24;
    for (let i = 0; i <= segs; i++) {
      const z = archZMax - (i / segs) * (archZMax - archZMin);
      gableShape.lineTo(z, vaultY(z) - 0.06);
    }
    gableShape.closePath();

    const gableGeo = new THREE.ShapeGeometry(gableShape, 18);
    // Remap UVs into 0..1 across gable extents for clean mullion glass texture
    const gPos = gableGeo.attributes.position;
    const gUv = new Float32Array(gPos.count * 2);
    for (let i = 0; i < gPos.count; i++) {
      gUv[i * 2] = (gPos.getX(i) - archZMin) / (archZMax - archZMin);
      gUv[i * 2 + 1] = (gPos.getY(i) - 24.15) / 9.8;
    }
    gableGeo.setAttribute('uv', new THREE.BufferAttribute(gUv, 2));

    const gableMesh = new THREE.Mesh(gableGeo, archedGableMat);
    // Shape X -> world +Z, Shape Y -> world +Y when rotation.y = -Math.PI/2!
    // Wait: rotation.y = -Math.PI/2 maps local (x, y, 0) -> world (0, y, +x)!
    gableMesh.rotation.y = -Math.PI / 2;
    gableMesh.position.set(-50.38, 0, 0);
    addTo(atriumUnclipped, gableMesh);

    // 1B. Crisp 3D White Architectural Vertical & Horizontal Mullions across the Arched Glass Gable
    const vMullionZ = [-2.65, -1.35, 0.0, 1.35, 2.7, 4.05, 5.4, 6.75, 8.05];
    for (const mz of vMullionZ) {
      const topY = vaultY(mz) - 0.08;
      const h = Math.max(0.5, topY - 24.15);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.10), brightWhiteTrimMat);
      m.position.set(-50.44, 24.15 + h * 0.5, mz);
      addTo(atriumUnclipped, m);
    }
    for (const my of [24.22, 25.85, 27.45, 29.15, 30.85, 32.35]) {
      // Compute clipped Z span inside arch curve at height my
      let zL = archZMin;
      let zR = archZMax;
      if (my > 30.08) {
        const dy = Math.min(3.80, my - 30.08);
        const maxZ = 10.72 * Math.sqrt(Math.max(0, 1 - (dy / 3.84) * (dy / 3.84)));
        zL = Math.max(archZMin, -maxZ);
        zR = Math.min(archZMax, maxZ);
      }
      if (zR - zL > 0.4) {
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, zR - zL), brightWhiteTrimMat);
        hBar.position.set(-50.44, my, (zL + zR) * 0.5);
        addTo(atriumUnclipped, hBar);
      }
    }

    // Curved white architectural arch-frame surround hugging the vaulted glass gable top
    const archPts = [];
    for (let i = 0; i <= 14; i++) {
      const z = archZMin + (i / 14) * (archZMax - archZMin);
      archPts.push(new THREE.Vector3(-50.45, vaultY(z) - 0.10, z));
    }
    const archFrame = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts), 14, 0.18, 5, false),
      brightWhiteTrimMat
    );
    addTo(atriumUnclipped, archFrame);

    // 1C. Clean Bright White Atrium Gable Spandrel Plaster Flanking the Glass Arch (left & right)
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
      mesh.position.set(-50.34, 0, 0);
      addTo(atriumUnclipped, mesh);
    };
    buildSpandrel(-10.55, archZMin + 0.08);
    buildSpandrel(archZMax - 0.08, 10.55);

    // 1D. HERO STAINED-GLASS COMPASS-ROSE OCULUS (100% unobstructed, glowing radiant starburst!)
    const oculusDisc = new THREE.Mesh(new THREE.CircleGeometry(oculusR, 32), oculusMat);
    oculusDisc.rotation.y = -Math.PI / 2;
    oculusDisc.position.set(-50.56, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusDisc);

    // Stepped 3D molded white circular stone surround + dark shadow reveal ring
    const oculusOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR + 0.10, 0.17, 6, 28),
      brightWhiteTrimMat
    );
    oculusOuterRing.rotation.y = -Math.PI / 2;
    oculusOuterRing.position.set(-50.58, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusOuterRing);

    const oculusInnerBevel = new THREE.Mesh(
      new THREE.TorusGeometry(oculusR - 0.08, 0.055, 5, 24),
      darkSteelMat
    );
    oculusInnerBevel.rotation.y = -Math.PI / 2;
    oculusInnerBevel.position.set(-50.60, oculusY, oculusZ);
    addTo(atriumUnclipped, oculusInnerBevel);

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
  //            ROPE-COURSE BANNER (x = -60.5, z = -2.0..+3.35, y = 18.4..31.2)
  //            Projects to sx=[41.7..50.8]%, sy=[40.9..85.8]% (100% occludes
  //            legacy narrow banner at -56.8 while sitting cleanly left of Oculus!)
  // ==========================================================================
  {
    const bx = -60.5;
    const bz = 0.675;
    const bw = 5.35;
    const bh = 12.8;
    const by = 24.8; // y = 18.4 .. 31.2

    // Double-sided wide vertical photographic banner panel
    const bannerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, bh, bw),
      [treetopBannerMat, treetopBannerMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat]
    );
    bannerMesh.position.set(bx, by, bz);
    addTo(atriumUnclipped, bannerMesh);

    // Sleek dark-gunmetal aluminum top & bottom weighted clamping bars
    const clampGeo = new THREE.BoxGeometry(0.18, 0.14, bw + 0.12);
    const topClamp = new THREE.Mesh(clampGeo, darkSteelMat);
    topClamp.position.set(bx, by + bh * 0.5 + 0.05, bz);
    const botClamp = new THREE.Mesh(clampGeo, darkSteelMat);
    botClamp.position.set(bx, by - bh * 0.5 - 0.05, bz);
    addTo(atriumUnclipped, topClamp);
    addTo(atriumUnclipped, botClamp);

    // Twin taut brushed-chrome suspension cables anchoring cleanly into barrel vault
    for (const dz of [-bw * 0.38, bw * 0.38]) {
      const cableZ = bz + dz;
      const topY = vaultY(cableZ) - 0.05;
      const botY = by + bh * 0.5 + 0.10;
      const len = Math.max(0.4, topY - botY);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 6), chromeMat);
      wire.position.set(bx, botY + len * 0.5, cableZ);
      addTo(atriumUnclipped, wire);
    }
  }

  // ==========================================================================
  // SECTION 3: CURVED WHITE-CLAD 3F->2F & 2F->1F CENTRE COURT ESCALATOR BANKS
  //            + GLOWING BACKLIT 'Wi Fi' PORTAL SIGN (Right of Oculus, East End)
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

    // Underside cap sealing the curved drum cleanly above 2F escalator portal
    const drumCap = new THREE.Mesh(
      new THREE.CircleGeometry(drumR, 16, Math.PI * 0.5, Math.PI),
      whitePlasterMat
    );
    drumCap.rotation.x = Math.PI / 2;
    drumCap.position.set(-48.35, y3F - 1.13, escZ);
    addTo(midLevelHero, drumCap);

    // 3 crisp recessed horizontal dark-shadow reveal rings wrapping the white curved drum
    const grooveGeo = new THREE.TorusGeometry(drumR + 0.018, 0.024, 4, 16, Math.PI);
    for (const gy of [y3F - 0.92, y3F - 0.50, y3F - 0.08]) {
      const groove = new THREE.Mesh(grooveGeo, coolGreyFasciaMat);
      groove.rotation.x = Math.PI / 2;
      groove.rotation.z = Math.PI * 0.5;
      groove.position.set(-48.35, gy, escZ);
      addTo(midLevelHero, groove);
    }

    // Curved dark-steel & varnished-oak diamond-lattice balustrade crowning the 3F landing drum
    const railArcGeo = new THREE.TorusGeometry(drumR - 0.04, 0.044, 5, 16, Math.PI);
    const drumOakRail = new THREE.Mesh(railArcGeo, varnishedOakMat);
    drumOakRail.rotation.x = Math.PI / 2;
    drumOakRail.rotation.z = Math.PI * 0.5;
    drumOakRail.position.set(-48.35, y3F + 1.38, escZ);
    addTo(midLevelHero, drumOakRail);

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

    // 3B. Curved White-Clad 3F->2F Escalator Bank rising behind the 3F drum (y = 24.4..29.0)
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
    // Sloped stainless-ribbed escalator steps flight (3F->2F)
    const stepGeo3 = new THREE.BoxGeometry(0.46, 0.16, 2.48);
    for (let s = 0; s < 10; s++) {
      const t = s / 9;
      const st = new THREE.Mesh(stepGeo3, s % 2 === 0 ? darkSteelMat : chromeMat);
      st.position.set(-49.2 + t * 5.2, y3F + 0.75 + t * 3.15, escZ);
      addTo(atriumUnclipped, st);
    }
    // Bright backlit white 3F escalator header arch
    const esc3Cap = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.72, 3.65), brightWhiteTrimMat);
    esc3Cap.position.set(-44.4, y3F + 4.75, escZ);
    const esc3Led = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 3.35), warmLinearCeilMat);
    esc3Led.position.set(-44.56, y3F + 4.46, escZ);
    addTo(atriumUnclipped, esc3Cap);
    addTo(atriumUnclipped, esc3Led);

    // 3C. 2F->1F Escalator Portal Directly Beneath Curved 3F Drum (y = 18.0..22.8, sx=[59.9..65.9]%)
    const portalDarkBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.75, 3.75), matteBlackMat);
    portalDarkBack.position.set(-45.5, y2F + 2.38, escZ);
    addTo(midLevelHero, portalDarkBack);

    // Flanking brushed-chrome & matte-black portal jambs
    for (const side of [-1, 1]) {
      const jz = escZ + side * 1.82;
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(4.8, 4.75, 0.24), matteBlackMat);
      jamb.position.set(-47.85, y2F + 2.38, jz);
      addTo(midLevelHero, jamb);
      // Chrome inner escalator handrail & clear side balustrade
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.09), matteBlackMat);
      rail2.position.set(-48.0, y2F + 1.55, escZ + side * 1.32);
      rail2.rotation.z = 0.44;
      const trim2 = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.48, 0.14), chromeMat);
      trim2.position.set(-48.0, y2F + 0.92, escZ + side * 1.36);
      trim2.rotation.z = 0.44;
      addTo(midLevelHero, rail2);
      addTo(midLevelHero, trim2);
    }
    // Descending 2F->1F dark-steel ribbed escalator treads visible inside portal
    const stepGeo2 = new THREE.BoxGeometry(0.36, 0.14, 2.38);
    for (let s = 0; s < 12; s++) {
      const t = s / 11;
      const st = new THREE.Mesh(stepGeo2, s % 2 === 0 ? matteBlackMat : darkSteelMat);
      st.position.set(-50.0 + t * 4.2, y2F + 0.12 + t * 2.15, escZ);
      addTo(midLevelHero, st);
    }
    // Glowing warm step-demarcation comb strip at 2F entry
    const combLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 2.36), coolLedStripMat);
    combLed.position.set(-50.15, y2F + 0.08, escZ);
    addTo(midLevelHero, combLed);

    // 3D. ICONIC GLOWING BACKLIT 'Wi Fi' PILL SIGN CENTERED OVER 2F ESCALATOR PORTAL!
    const wifiSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.58, 1.68),
      [wifiMat, wifiMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat]
    );
    wifiSign.position.set(-50.48, y2F + 4.38, escZ);
    addTo(midLevelHero, wifiSign);
    for (const wz of [-0.52, 0.52]) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 6), chromeMat);
      stalk.position.set(-50.48, y2F + 4.82, escZ + wz);
      addTo(midLevelHero, stalk);
    }

    // 3E. Warm Lit Distant East 2F Corridor Glow left of Escalator Portal (matching photo!)
    const east2FGlow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.65, 5.4), redDistantGlowMat);
    east2FGlow.position.set(-44.8, y2F + 3.55, 1.4);
    const east2FTrim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 6.2), warmLinearCeilMat);
    east2FTrim.position.set(-45.0, y2F + 4.18, 1.4);
    addTo(midLevelHero, east2FGlow);
    addTo(midLevelHero, east2FTrim);
  }

  // ==========================================================================
  // SECTION 4: OPPOSITE 2F NORTH BALCONY — TRUE 3D RECESSED GREY SQUARE-CUTOUT
  //            UPPER FASCIA, SUNLIT CLERESTORY, BLACK ANGLED UNDER-SLAB TRACK
  //            SPOTLIGHTS & GLOWING CYAN-BLUE 'WONDERMAMA' + ASIAN BISTRO
  // ==========================================================================
  {
    const northRimZ = -10.42;

    // 4A. True 3D Recessed Grey Square-Cutout Upper Fascia (x = -79.0..-50.0, y = 23.18..25.35)
    const fasciaLen = 29.2;
    const fasciaCX = -64.5;
    // Lower & upper white plaster reveal moldings
    const lowMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.14, 0.24), brightWhiteTrimMat);
    lowMold.position.set(fasciaCX, y3F - 0.80, northRimZ);
    const topMold = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.14, 0.24), brightWhiteTrimMat);
    topMold.position.set(fasciaCX, y3F + 1.38, northRimZ);
    addTo(midLevelHero, lowMold);
    addTo(midLevelHero, topMold);

    // Horizontal grey fascia bands above & below the recessed square cutout row
    const botGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.64, 0.20), coolGreyFasciaMat);
    botGrey.position.set(fasciaCX, y3F - 0.42, northRimZ);
    const topGrey = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 0.56, 0.20), coolGreyFasciaMat);
    topGrey.position.set(fasciaCX, y3F + 1.04, northRimZ);
    addTo(midLevelHero, botGrey);
    addTo(midLevelHero, topGrey);

    // 16 True 3D Recessed Square Cutouts along North 2F Upper Fascia!
    const sqPitch = 1.78;
    const sqSize = 0.88;
    const sqY = y3F + 0.33;
    const pillarGeo = new THREE.BoxGeometry(sqPitch - sqSize, sqSize + 0.04, 0.22);
    const recessBoxGeo = new THREE.BoxGeometry(sqSize, sqSize, 0.06);
    const recessBackGeo = new THREE.PlaneGeometry(sqSize - 0.14, sqSize - 0.14);

    for (let i = 0; i < 16; i++) {
      const cx = -77.8 + i * sqPitch;
      // Solid grey pier between adjacent square cutouts (creates true 3D recessed shadow pockets!)
      const pier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
      pier.position.set(cx - sqPitch * 0.5, sqY, northRimZ);
      addTo(midLevelHero, pier);

      // Deep recessed dark-slate square shadow bezel + softly illuminated pale frosted pane!
      const recessFrame = new THREE.Mesh(recessBoxGeo, deepSlateRecessMat);
      recessFrame.position.set(cx, sqY, northRimZ - 0.12);
      const pane = new THREE.Mesh(recessBackGeo, squareCutoutGlassMat);
      pane.position.set(cx, sqY, northRimZ - 0.085);
      addTo(midLevelHero, recessFrame);
      addTo(midLevelHero, pane);
    }
    // End pier sealing East edge cleanly
    const endPier = new THREE.Mesh(pillarGeo, coolGreyFasciaMat);
    endPier.position.set(-77.8 + 15.5 * sqPitch, sqY, northRimZ);
    addTo(midLevelHero, endPier);

    // 4B. Tall Bright White Upper Atrium Wall + Sunlit High Clerestory Windows (noMerge=true!)
    const upperWallLower = new THREE.Mesh(new THREE.BoxGeometry(fasciaLen, 2.75, 0.16), whitePlasterMat);
    upperWallLower.position.set(fasciaCX, 26.82, northRimZ - 0.02);
    addTo(atriumUnclipped, upperWallLower);

    // Sunlit backlit clerestory window strip along upper North skylight springline (y = 28.2..30.0)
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

    // Articulated Black Under-Slab Track Spotlight Clusters (matching iconic black drop tracks in photo!)
    const trackBarGeo = new THREE.BoxGeometry(2.35, 0.055, 0.065);
    const dropArmGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.44, 4, 1, true);
    const spotCanGeo = new THREE.CylinderGeometry(0.068, 0.082, 0.24, 6);
    const spotLensGeo = new THREE.CircleGeometry(0.062, 6);

    const addSpotlightCluster = (cx, yBar, cz, rotY, aimSignZ) => {
      const grp = new THREE.Group();
      grp.position.set(cx, yBar, cz);
      grp.rotation.y = rotY;
      const bar = new THREE.Mesh(trackBarGeo, matteBlackMat);
      grp.add(bar);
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

    // North 2F overhang spotlight clusters (visible left & center-left at sx=0..38%, sy=31..41%)
    for (const sx of [-73.5, -67.2, -61.0, -54.5]) {
      addSpotlightCluster(sx, y2F - 0.88, northRimZ + 0.34, 0, 1);
    }
    // East 2F overhang spotlight clusters (visible right-of-center at sx=56..66%)
    addSpotlightCluster(-50.62, y2F - 0.88, 6.2, Math.PI / 2, -1);
    addSpotlightCluster(-50.62, y2F - 0.88, -3.5, Math.PI / 2, -1);

    // 4D. GLOWING CYAN-BLUE 'WONDERMAMA' STOREFRONT (Opposite 2F North Balcony, sx=[25.1..33.0]%, 100% clear!)
    {
      const wx = -52.5;
      const wz = -21.38;
      // Sleek matte-black upper fascia box + electric cyan-blue WONDERMAMA backlit channel sign
      const wmFascia = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 1.32, 0.26),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, wondermamaMat, matteBlackMat]
      );
      wmFascia.position.set(wx, y2F + 3.55, wz);
      addTo(midLevelHero, wmFascia);

      // Flanking dark-charcoal & faux-ivy botanical pilasters framing warm café entrance
      for (const px of [wx - 3.9, wx + 3.9]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.10, 0.34), matteBlackMat);
        pier.position.set(px, y2F + 1.55, wz);
        const ivy = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.75, 0.14), foliageMat);
        ivy.position.set(px, y2F + 1.55, wz + 0.18);
        addTo(midLevelHero, pier);
        addTo(midLevelHero, ivy);
      }

      // Warm glowing interior dining vignette recessed behind portal (z = -21.95)
      const wmInterior = new THREE.Mesh(
        new THREE.PlaneGeometry(7.3, 3.05),
        new THREE.MeshStandardMaterial({
          color: '#422c1b',
          emissive: '#925420',
          emissiveIntensity: 0.45,
          roughness: 0.65
        })
      );
      wmInterior.position.set(wx, y2F + 1.52, -21.82);
      addTo(midLevelHero, wmInterior);
      // Warm glowing interior café pendant globes
      const miniGlobeGeo = new THREE.IcosahedronGeometry(0.11, 0);
      for (const gx of [-2.4, -0.8, 0.8, 2.4]) {
        const gb = new THREE.Mesh(miniGlobeGeo, warmGlobeMat);
        gb.position.set(wx + gx, y2F + 2.48, -21.52);
        addTo(midLevelHero, gb);
      }

      // Dark-maroon Old Wing Level 2 directional sign hanging cleanly beside WONDERMAMA!
      const dirSign = new THREE.Mesh(
        new THREE.BoxGeometry(2.65, 0.56, 0.12),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, dirBladeMat, dirBladeMat]
      );
      dirSign.position.set(-58.2, y2F + 4.18, -19.2);
      addTo(midLevelHero, dirSign);
      for (const dx of [-0.95, 0.95]) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.85, 4, 1, true), matteBlackMat);
        rod.position.set(-58.2 + dx, y2F + 4.86, -19.2);
        addTo(midLevelHero, rod);
      }
    }

    // 4E. Warm Dark-Timber Asian Bistro Storefront Left of Col N(-65) (sx=[0..17.2]%)
    {
      const bx = -66.5;
      const bz = -21.38;
      const bistroFascia = new THREE.Mesh(
        new THREE.BoxGeometry(8.2, 1.38, 0.26),
        [warmWalnutMat, warmWalnutMat, warmWalnutMat, warmWalnutMat, bistroMat, warmWalnutMat]
      );
      bistroFascia.position.set(bx, y2F + 3.55, bz);
      addTo(midLevelHero, bistroFascia);

      // Warm interior Japanese wood counter & 3 glowing amber paper lanterns
      const bistroBack = new THREE.Mesh(
        new THREE.PlaneGeometry(7.6, 3.05),
        new THREE.MeshStandardMaterial({
          color: '#3a2515',
          emissive: '#7a4518',
          emissiveIntensity: 0.42,
          roughness: 0.65
        })
      );
      bistroBack.position.set(bx, y2F + 1.52, -21.82);
      addTo(midLevelHero, bistroBack);
      const lanternGeo = new THREE.IcosahedronGeometry(0.18, 0);
      for (const lx of [-2.2, 0.0, 2.2]) {
        const lt = new THREE.Mesh(lanternGeo, warmGlobeMat);
        lt.position.set(bx + lx, y2F + 2.38, -21.50);
        lt.scale.set(1.0, 1.25, 1.0);
        addTo(midLevelHero, lt);
      }
    }
  }

  // ==========================================================================
  // SECTION 5: 1F OPEN ATRIUM CAFE ISLAND BELOW (y = 12.0..15.6)
  //            East 1F Balcony Terrace (x = -49.6..-46.0, z = -8.8..+8.2)
  //            Sleek Espresso Bar, Black Pergola w/ Glowing Top LED Rim,
  //            Warm Hanging Globe Pendant Clusters, Bistro Tables & Diners!
  // ==========================================================================
  {
    const cafeX = -47.8;

    // 5A. Left/Center Espresso Bar Counter & Matte-Black Steel Pergola Canopy (z = -8.5..+1.1)
    const barZ = -3.7;
    const barLenZ = 9.4;

    // Grounded dark marble-bordered cafe floor deck pad (y = 12.028 > Reflector 12.022!)
    const cafeDeck = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 17.2),
      new THREE.MeshStandardMaterial({ color: '#2b2826', roughness: 0.44, metalness: 0.12 })
    );
    cafeDeck.rotation.x = -Math.PI / 2;
    cafeDeck.position.set(cafeX, y1F + 0.028, -0.3);
    addTo(midLevelHero, cafeDeck);

    // Matte-charcoal & walnut espresso bar counter + honed cream marble counter top
    const barFront = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.02, barLenZ), matteBlackMat);
    barFront.position.set(-49.15, y1F + 0.51, barZ);
    const barWalnut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.76, barLenZ - 0.25), warmWalnutMat);
    barWalnut.position.set(-49.47, y1F + 0.54, barZ);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, barLenZ + 0.12), creamMarbleMat);
    barTop.position.set(-49.15, y1F + 1.05, barZ);
    const barToeLed = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, barLenZ - 0.15), warmLinearCeilMat);
    barToeLed.position.set(-49.46, y1F + 0.08, barZ);
    addTo(midLevelHero, barFront);
    addTo(midLevelHero, barWalnut);
    addTo(midLevelHero, barTop);
    addTo(midLevelHero, barToeLed);

    // Side return counters closing the U-shaped espresso bar
    for (const sz of [barZ - barLenZ * 0.5 + 0.3, barZ + barLenZ * 0.5 - 0.3]) {
      const retC = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.02, 0.58), matteBlackMat);
      retC.position.set(-47.85, y1F + 0.51, sz);
      const retTop = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.06, 0.66), creamMarbleMat);
      retTop.position.set(-47.85, y1F + 1.05, sz);
      addTo(midLevelHero, retC);
      addTo(midLevelHero, retTop);
    }

    // Gleaming Chrome Dual-Group Espresso Machine & Glass Pastry Display Vitrine on Counter
    const espBody = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.48, 0.92), chromeMat);
    espBody.position.set(-49.05, y1F + 1.32, barZ + 1.2);
    const espTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.10, 0.84), matteBlackMat);
    espTop.position.set(-49.05, y1F + 1.60, barZ + 1.2);
    const pastryGlass = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 1.65), clearGlassMat);
    pastryGlass.position.set(-49.12, y1F + 1.34, barZ - 1.4);
    const pastryLight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 1.54), warmLinearCeilMat);
    pastryLight.position.set(-49.12, y1F + 1.58, barZ - 1.4);
    addTo(midLevelHero, espBody);
    addTo(midLevelHero, espTop);
    addTo(midLevelHero, pastryGlass);
    addTo(midLevelHero, pastryLight);

    // Open Matte-Black Steel Pergola Canopy Frame + Iconic Bright Cool-White Linear Top LED Rim!
    const canopyY = y1F + 3.22;
    const postGeoC = new THREE.BoxGeometry(0.09, 3.22, 0.09);
    for (const px of [-49.36, -46.45]) {
      for (const pz of [barZ - barLenZ * 0.48, barZ, barZ + barLenZ * 0.48]) {
        const post = new THREE.Mesh(postGeoC, matteBlackMat);
        post.position.set(px, y1F + 1.61, pz);
        addTo(midLevelHero, post);
      }
    }
    const perimLongGeo = new THREE.BoxGeometry(0.14, 0.18, barLenZ + 0.16);
    for (const px of [-49.36, -46.45]) {
      const beam = new THREE.Mesh(perimLongGeo, matteBlackMat);
      beam.position.set(px, canopyY, barZ);
      addTo(midLevelHero, beam);
    }
    for (let pz = barZ - barLenZ * 0.48; pz <= barZ + barLenZ * 0.49; pz += 2.25) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 0.09), matteBlackMat);
      slat.position.set(-47.90, canopyY, pz);
      addTo(midLevelHero, slat);
    }
    // Iconic luminous cool-white LED fascia bar along top West edge of cafe canopy (matches photo!)
    const canopyLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, barLenZ + 0.10), coolLedStripMat);
    canopyLed.position.set(-49.45, canopyY + 0.06, barZ);
    addTo(midLevelHero, canopyLed);

    // 5B. Warm Glowing Frosted Milk-Glass Globe Pendant Clusters (over Bar & Seated Lounge!)
    const globeGeo = new THREE.SphereGeometry(0.145, 6, 5);
    const cordGeo = new THREE.CylinderGeometry(0.010, 0.010, 1.0, 4, 1, true);
    const pendantSpots = [
      // Over espresso bar counter
      [-48.65, y1F + 2.48, -6.6],
      [-48.65, y1F + 2.58, -4.4],
      [-48.65, y1F + 2.46, -2.2],
      [-48.65, y1F + 2.56, 0.0],
      // Prominent right café dining cluster (sx=[55..64]%, sy=[27..33]% matching photo!)
      [-48.75, y1F + 2.52, 2.2],
      [-48.35, y1F + 2.74, 3.0],
      [-48.90, y1F + 2.42, 3.7],
      [-48.20, y1F + 2.66, 4.5],
      [-48.85, y1F + 2.50, 5.3],
      [-48.30, y1F + 2.72, 6.1],
      [-48.80, y1F + 2.46, 6.9],
      [-48.40, y1F + 2.64, 7.6]
    ];
    // Slim dark overhead pendant rail spanning right café lounge
    const loungeRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 6.8), matteBlackMat);
    loungeRail.position.set(-48.55, y1F + 3.42, 4.9);
    addTo(midLevelHero, loungeRail);

    for (const [gx, gy, gz] of pendantSpots) {
      const ceilTop = gz < 1.2 ? canopyY : y1F + 3.42;
      const cordLen = Math.max(0.25, ceilTop - gy);
      const cord = new THREE.Mesh(cordGeo, matteBlackMat);
      cord.scale.set(1, cordLen, 1);
      cord.position.set(gx, gy + cordLen * 0.5, gz);
      const globe = new THREE.Mesh(globeGeo, warmGlobeMat);
      globe.position.set(gx, gy, gz);
      addTo(midLevelHero, cord);
      addTo(midLevelHero, globe);
    }

    // 5C. Sculpted Cafe Bistro Tables, Chairs & Stylized Seated Diners / Baristas!
    const tblTopGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.05, 8);
    const tblLegGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.72, 5, 1, true);
    const tblBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.04, 6);
    const cupGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.075, 5);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.05, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.42, 0.05);
    const chairPedGeo = new THREE.BoxGeometry(0.32, 0.44, 0.06);

    // Stylized seated diner helper (tasteful realistic proportions, grounded, varied casual palette)
    const dinerMats = [
      new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.72 }), // warm ochre
      new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.74 }), // navy
      new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.72 }), // maroon
      new THREE.MeshStandardMaterial({ color: '#e7e2d8', roughness: 0.70 }), // cream
      new THREE.MeshStandardMaterial({ color: '#365314', roughness: 0.74 }), // olive
      new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.72 })  // slate
    ];
    const skinMat = new THREE.MeshStandardMaterial({ color: '#d4a17e', roughness: 0.65 });
    const hairMat = new THREE.MeshStandardMaterial({ color: '#1a1716', roughness: 0.72 });
    const denimMat = new THREE.MeshStandardMaterial({ color: '#273549', roughness: 0.80 });
    const torsoGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.50, 5);
    const headGeo = new THREE.IcosahedronGeometry(0.115, 0);
    const hairGeo = new THREE.CylinderGeometry(0.10, 0.125, 0.09, 6);
    const legGeo = new THREE.CylinderGeometry(0.055, 0.048, 0.46, 4, 1, true);
    const standLegGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.84, 4, 1, true);
    const lapGeo = new THREE.BoxGeometry(0.32, 0.14, 0.34);

    function addSeatedDiner(x, fy, z, rotY, colorIdx) {
      const dg = new THREE.Group();
      dg.position.set(x, fy, z);
      dg.rotation.y = rotY;
      const torso = new THREE.Mesh(torsoGeo, dinerMats[colorIdx % dinerMats.length]);
      torso.position.set(0, 0.76, 0);
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.set(0, 1.14, 0);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, 1.16, -0.01);
      const lap = new THREE.Mesh(lapGeo, denimMat);
      lap.position.set(0, 0.50, 0.10);
      for (const lx of [-0.09, 0.09]) {
        const leg = new THREE.Mesh(legGeo, denimMat);
        leg.position.set(lx, 0.25, 0.22);
        dg.add(leg);
      }
      dg.add(torso, head, hair, lap);
      addTo(midLevelHero, dg);
    }

    function addStandingShopper(x, fy, z, rotY, colorIdx) {
      const sg = new THREE.Group();
      sg.position.set(x, fy, z);
      sg.rotation.y = rotY;
      const torso = new THREE.Mesh(torsoGeo, dinerMats[colorIdx % dinerMats.length]);
      torso.position.set(0, 1.12, 0);
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.set(0, 1.52, 0);
      const hair = new THREE.Mesh(hairGeo, hairMat);
      hair.position.set(0, 1.54, -0.01);
      for (const lx of [-0.085, 0.085]) {
        const leg = new THREE.Mesh(standLegGeo, denimMat);
        leg.position.set(lx, 0.42, 0);
        sg.add(leg);
      }
      sg.add(torso, head, hair);
      addTo(midLevelHero, sg);
      addContactShadow(midLevelHero, x, fy, z, 0.72, 0.72);
    }

    const tablePositions = [
      [-48.45, 2.2],
      [-47.05, 2.8],
      [-48.45, 4.1],
      [-47.05, 4.7],
      [-48.45, 5.9],
      [-47.05, 6.6],
      [-48.35, 7.6]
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

      // Pair of sleek sled-frame chairs flanking table along Z
      for (const side of [-1, 1]) {
        const cz = tz + side * 0.62;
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

      // Seated diners at tables
      addSeatedDiner(tx, y1F, tz - 0.60, 0.12, idx);
      if (idx % 2 === 0) {
        addSeatedDiner(tx, y1F, tz + 0.60, Math.PI - 0.15, idx + 3);
      }
    });

    // Two baristas behind espresso bar + shopper leaning near 1F East rail (matching yellow-shirt figure in photo!)
    addStandingShopper(-48.1, y1F, -4.6, -Math.PI / 2, 5);
    addStandingShopper(-48.1, y1F, -1.8, -Math.PI / 2, 3);
    addStandingShopper(-49.35, y1F, 8.85, -Math.PI / 2, 0);
    // Casual shoppers along North 1F walkway below
    addStandingShopper(-68.5, y1F, -13.2, 0.9, 1);
    addStandingShopper(-63.2, y1F, -12.6, -1.2, 2);
    addStandingShopper(-56.8, y1F, -13.4, 0.5, 4);
  }

  // ==========================================================================
  // SECTION 6: BRIGHT GROUND FLOOR EVENT COURT PAVILION (y = 6.028..9.6)
  //            Placed in atriumUnclipped (noMerge = true -> visible from 2F!)
  // ==========================================================================
  {
    const evX = -56.0;
    const evZ = -1.2;

    // Bright glossy sunlit cream-marble event stage platform (strictly yGF + 0.028!)
    const stageTop = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.18, 10.6), creamMarbleMat);
    stageTop.position.set(evX, yGF + 0.118, evZ);
    addTo(atriumUnclipped, stageTop);

    // Brushed champagne-gold bevel perimeter curb + warm recessed stage cove LED
    const curbFront = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 10.76), champagneTrimMat);
    curbFront.position.set(evX - 4.84, yGF + 0.13, evZ);
    const curbLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 10.66), warmLinearCeilMat);
    curbLed.position.set(evX - 4.92, yGF + 0.08, evZ);
    addTo(atriumUnclipped, curbFront);
    addTo(atriumUnclipped, curbLed);
    addContactShadow(atriumUnclipped, evX, yGF, evZ, 11.4, 12.2);

    // Two sculpted luminous curved white modernist promo arch portals (visible at bottom-center!)
    const archOutGeo = new THREE.TorusGeometry(2.35, 0.26, 5, 14, Math.PI);
    const archGlowGeo = new THREE.TorusGeometry(2.06, 0.10, 4, 14, Math.PI);
    for (const ax of [evX - 1.6, evX + 2.2]) {
      const aOut = new THREE.Mesh(archOutGeo, brightWhiteTrimMat);
      aOut.rotation.y = Math.PI / 2;
      aOut.position.set(ax, yGF + 0.95, evZ);
      const aGlow = new THREE.Mesh(archGlowGeo, eventArchGlowMat);
      aGlow.rotation.y = Math.PI / 2;
      aGlow.position.set(ax, yGF + 0.95, evZ);
      // Arch leg plinth pedestals
      for (const dz of [-2.35, 2.35]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.92, 0.54), brightWhiteTrimMat);
        leg.position.set(ax, yGF + 0.62, evZ + dz);
        addTo(atriumUnclipped, leg);
      }
      addTo(atriumUnclipped, aOut);
      addTo(atriumUnclipped, aGlow);
    }

    // Central glossy white event showcase island counters & potted architectural palms
    const displayDesk = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 3.6), brightWhiteTrimMat);
    displayDesk.position.set(evX + 0.3, yGF + 0.66, evZ);
    const displayTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.08, 3.7), eventArchGlowMat);
    displayTop.position.set(evX + 0.3, yGF + 1.15, evZ);
    addTo(atriumUnclipped, displayDesk);
    addTo(atriumUnclipped, displayTop);

    const potGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.62, 8);
    const bushGeo = new THREE.IcosahedronGeometry(0.56, 0);
    for (const [px, pz] of [
      [evX - 3.6, evZ - 3.8],
      [evX - 3.6, evZ + 3.8],
      [evX + 3.6, evZ - 3.8],
      [evX + 3.6, evZ + 3.8]
    ]) {
      const pot = new THREE.Mesh(potGeo, brightWhiteTrimMat);
      pot.position.set(px, yGF + 0.50, pz);
      const foliage = new THREE.Mesh(bushGeo, foliageMat);
      foliage.position.set(px, yGF + 1.15, pz);
      foliage.scale.set(1.0, 1.35, 1.0);
      addTo(atriumUnclipped, pot);
      addTo(atriumUnclipped, foliage);
    }
  }

  // ==========================================================================
  // SECTION 7: RIGHT FOREGROUND & PERIMETER HERO BALUSTRADE (VARNISHED OAK +
  //            DARK DIAMOND-LATTICE STEEL + CLEAR GLASS + MEDALLIONS),
  //            1F/2F DIAMOND-CHECKERED CHROME COLUMNS & RIGHT SOFFIT TROUGHS
  // ==========================================================================
  {
    // Helper: AAA Centre Court Varnished-Oak + Dark Diamond-Lattice Steel + Clear Glass Balustrade
    function addHeroBalustradeRun(x1, z1, x2, z2, fy, { bayPitch = 1.55, offSide = -0.065, fullLattice = true } = {}) {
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

      // Sculpted rounded varnished golden-oak handrail enveloping legacy flat rail (zero Z-fighting!)
      const oakBase = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.082, len), varnishedOakMat);
      oakBase.position.set(0, 1.115, 0);
      const oakCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, len, 6, 1, true), varnishedOakMat);
      oakCrown.rotation.x = Math.PI / 2;
      oakCrown.position.set(0, 1.148, 0);
      bg.add(oakBase, oakCrown);

      // Sleek dark-gunmetal steel upper & lower lattice frame bars (facing camera cleanly!)
      for (const by of [0.14, 0.94]) {
        const railBar = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.044, len), darkSteelMat);
        railBar.position.set(offSide, by, 0);
        bg.add(railBar);
      }

      // Crisp clear tempered glass infill panel (catching atrium specular sheen)
      const glassPanel = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.86, len), clearGlassMat);
      glassPanel.position.set(offSide * 0.5, 0.56, 0);
      bg.add(glassPanel);

      // Rhythmic vertical dark-steel mullions + crisp X-diamond lattice panels & square-diamond medallions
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

          // Iconic square-with-rotated-diamond center balustrade medallion every 2nd bay!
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

    // 7A. Hero Right Foreground 2F South Balustrade (camera-facing side z=+10.565, full 3D diamond lattice!)
    addHeroBalustradeRun(-79.2, 10.50, -50.0, 10.50, y2F, { bayPitch: 1.75, offSide: -0.065, fullLattice: true });
    // Opposite 2F North Balustrade (oak + glass + crisp medallions complementing existing lattice)
    addHeroBalustradeRun(-50.0, -10.50, -79.0, -10.50, y2F, { bayPitch: 2.60, offSide: 0.065, fullLattice: false });
    // 1F East Cafe Balcony Edge Balustrade (atrium-facing side x=-50.065, full 3D diamond lattice + hero center medallion!)
    addHeroBalustradeRun(-50.0, 10.50, -50.0, -10.50, y1F, { bayPitch: 2.25, offSide: 0.065, fullLattice: true });
    // 1F North Balustrade (oak + glass + crisp medallions)
    addHeroBalustradeRun(-50.0, -10.50, -76.0, -10.50, y1F, { bayPitch: 2.80, offSide: 0.065, fullLattice: false });

    // 7B. 1F & 2F Mirror-Brushed Chrome + Crisp Diagonal Red/White Diamond-Checkered Column Upgrades!
    const colWrapGeo = new THREE.CylinderGeometry(0.568, 0.568, 2.82, 10, 1, true);
    const colRingGeo = new THREE.CylinderGeometry(0.576, 0.576, 0.065, 10, 1, true);
    const colUpperChromeGeo = new THREE.CylinderGeometry(0.548, 0.548, 1.56, 10, 1, true);
    for (const cx of [-65, -49]) {
      for (const cz of [-11.3, 11.3]) {
        // 1F Centre Court column: wrap plain white sleeve with crisp 4-row diagonal diamond-checkered wrap!
        const wrap1F = new THREE.Mesh(colWrapGeo, diamondWrapMat);
        wrap1F.position.set(cx, y1F + 2.48, cz);
        const topR1 = new THREE.Mesh(colRingGeo, chromeMat);
        topR1.position.set(cx, y1F + 3.90, cz);
        const botR1 = new THREE.Mesh(colRingGeo, chromeMat);
        botR1.position.set(cx, y1F + 1.06, cz);
        addTo(midLevelHero, wrap1F);
        addTo(midLevelHero, topR1);
        addTo(midLevelHero, botR1);

        // 2F Centre Court column: crisp specular brushed-chrome upper shaft & wrap bevel trim rings
        const wrap2F = new THREE.Mesh(colWrapGeo, diamondWrapMat);
        wrap2F.position.set(cx, y2F + 2.48, cz);
        const topR2 = new THREE.Mesh(colRingGeo, chromeMat);
        topR2.position.set(cx, y2F + 3.90, cz);
        const botR2 = new THREE.Mesh(colRingGeo, chromeMat);
        botR2.position.set(cx, y2F + 1.06, cz);
        const hiChrome = new THREE.Mesh(colUpperChromeGeo, chromeMat);
        hiChrome.position.set(cx, y2F + 4.68, cz);
        addTo(midLevelHero, wrap2F);
        addTo(midLevelHero, topR2);
        addTo(midLevelHero, botR2);
        addTo(midLevelHero, hiChrome);
      }
    }

    // 7C. Right Foreground 2F South Soffit Glowing Recessed Linear Ceiling Light Troughs!
    //     (Matching the signature bright receding rectangular ceiling light strips on top-right!)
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
