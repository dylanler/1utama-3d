// ============================================================================
// FIDELITY WORLD 3D HERO MODULE: pov-01-hero.js
// Scene: POV-01 — Exterior MRT Bandar Utama Viaduct & 1 Utama E Pylon
// Calibrated to locked Option B camera:
//   { floor: 2, x: -214.0, z: 38.0, yaw: 0.32, pitch: -0.07, yOff: 0.8 }
// Matches real-life YouTube walkthrough frame `turn_000_00002s.jpg`:
//   - Beveled trapezoidal precast concrete MRT Kajang Line viaduct w/ vertically
//     ribbed concrete parapet, sculpted flared Y-piers, chamfered far ribbed
//     grey-bronze acoustic noise barrier & sleek 4-car Siemens Inspiro MRT train
//   - Iconic angled light-grey trapezoid 1 Utama E hero pylon w/ exact logo stack
//     (3-stroke brushed-gold E -> red 1 UTAMA -> DISTRICT 지구K -> orange swirl
//      WINDLAB INDOOR SKYDIVING -> bold italic FLOWRIDER surf the waves)
//     & dark-charcoal 1UE wing facade w/ crisp orange/pink trim & open walkways
//   - Lebuh Bandar Utama multi-lane sunlit intersection w/ yellow-hatched box
//     junction, bottom-left zebra crossing, B&W striped Malaysian traffic signal
//     poles, yellow diamond signs & 16 sculpted multi-part Malaysian vehicles
//   - Vertical 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' digital highway billboard
//     above leafy Petaling Jaya pitched-roof houses & distant skyline condos
//   - Dark-charcoal ribbed precast retaining wall, curved 3-bay cream/maroon
//     '1 UTAMA SHOPPING CENTRE' stone monument sign & multi-layered botanical
//     tropical street trees (zero Play-Doh spheres!)
// ============================================================================

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];

  // --------------------------------------------------------------------------
  // CANVAS2D TEXTURE HELPER (always { willReadFrequently: true } -> 0 warnings)
  // --------------------------------------------------------------------------
  function makeTex(w, h, drawFn, { repeatX = 1, repeatY = 1, linear = false } = {}) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (!linear && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addStatic(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = group) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Deterministic pseudo-random helper for repeatable weathering & foliage
  let rngState = 133791;
  function rand() {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  }

  // --------------------------------------------------------------------------
  // PROCEDURAL HIGH-RES PBR TEXTURES
  // --------------------------------------------------------------------------

  // 1. Soft radial AO contact-shadow disc texture
  const aoTex = makeTex(128, 128, (g, w, h) => {
    const rg = g.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0, 'rgba(10, 14, 18, 0.62)');
    rg.addColorStop(0.55, 'rgba(12, 16, 22, 0.34)');
    rg.addColorStop(1, 'rgba(12, 16, 22, 0.0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);
  });
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false
  });
  const aoUnitGeo = new THREE.PlaneGeometry(1, 1);

  function addAoPad(x, y, z, sx, sz, ry = 0, parent = group) {
    const m = new THREE.Mesh(aoUnitGeo, aoMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI * 0.5, 0, ry);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    parent.add(m);
    return m;
  }

  // 2. Vertically ribbed precast concrete parapet texture (MRT Kajang Line)
  const ribbedParapetTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#cfd4d8');
    bg.addColorStop(0.18, '#c2c7cc');
    bg.addColorStop(0.88, '#aeb4ba');
    bg.addColorStop(1, '#8c939b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Fine vertical precast flute ribs (iconic MRT Kajang Line corrugated parapet)
    for (let x = 0; x < w; x += 8) {
      g.fillStyle = 'rgba(255,255,255,0.28)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(42,50,58,0.28)';
      g.fillRect(x + 4, 0, 3, h);
    }

    // Top concrete coping bevel shadow & subtle tropical rainwater streaks
    const topSh = g.createLinearGradient(0, 0, 0, 34);
    topSh.addColorStop(0, 'rgba(30,36,44,0.34)');
    topSh.addColorStop(1, 'rgba(30,36,44,0)');
    g.fillStyle = topSh;
    g.fillRect(0, 14, w, 24);

    // Precast panel vertical expansion seams
    g.fillStyle = 'rgba(45,52,60,0.45)';
    for (let x = 0; x < w; x += 128) {
      g.fillRect(x, 0, 3, h);
    }

    // Subtle organic weathered concrete speckles
    for (let i = 0; i < 650; i++) {
      const px = rand() * w;
      const py = rand() * h;
      g.fillStyle = i % 2 === 0 ? 'rgba(35,40,46,0.06)' : 'rgba(255,255,255,0.06)';
      g.fillRect(px, py, 3 + rand() * 5, 6 + rand() * 14);
    }
  }, { repeatX: 20, repeatY: 1 });

  // 3. Ribbed grey-bronze/taupe far MRT acoustic noise barrier texture
  const acousticBarrierTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#857c70');
    bg.addColorStop(0.5, '#736a5e');
    bg.addColorStop(1, '#585249');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Fine vertical corrugated acoustic absorber slats
    for (let x = 0; x < w; x += 6) {
      g.fillStyle = 'rgba(245,238,225,0.14)';
      g.fillRect(x, 0, 2, h);
      g.fillStyle = 'rgba(28,24,20,0.28)';
      g.fillRect(x + 3, 0, 2, h);
    }

    // Horizontal acoustic panel seam lines
    g.fillStyle = 'rgba(32,28,24,0.32)';
    for (const py of [58, 128, 196]) {
      g.fillRect(0, py, w, 4);
    }

    // Structural dark vertical steel H-beam mullions
    for (let x = 0; x < w; x += 64) {
      g.fillStyle = '#3f3b36';
      g.fillRect(x, 0, 7, h);
      g.fillStyle = 'rgba(220,214,202,0.22)';
      g.fillRect(x + 7, 0, 2, h);
    }
  }, { repeatX: 11, repeatY: 1 });

  // 4. Precast concrete box-girder underside/web subtle seam texture
  const girderConcreteTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#9aa1a8');
    bg.addColorStop(0.45, '#868d95');
    bg.addColorStop(1, '#6c737b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(32,38,44,0.24)';
    for (let x = 0; x < w; x += 64) {
      g.fillRect(x, 0, 2, h);
    }
    for (let i = 0; i < 450; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(20,24,30,0.05)' : 'rgba(255,255,255,0.04)';
      g.fillRect(rand() * w, rand() * h, 8 + rand() * 14, 4 + rand() * 10);
    }
  }, { repeatX: 12, repeatY: 1 });

  // 5. Dark charcoal ribbed precast concrete retaining wall texture
  const retainingWallTex = makeTex(512, 256, (g, w, h) => {
    g.fillStyle = '#5a6067';
    g.fillRect(0, 0, w, h);
    const rows = 8;
    const rh = h / rows;
    const cols = 8;
    const cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = c * cw + offset;
        const by = r * rh;
        const shade = 74 + ((r * 17 + c * 31) & 15);
        g.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
        g.fillRect(bx + 2, by + 2, cw - 4, rh - 4);
        // Split-face vertical block ribs
        g.fillStyle = 'rgba(255,255,255,0.09)';
        for (let rx = bx + 6; rx < bx + cw - 4; rx += 9) {
          g.fillRect(rx, by + 3, 3, rh - 6);
        }
        // Top highlight & bottom mortar shadow
        g.fillStyle = 'rgba(230,236,242,0.14)';
        g.fillRect(bx + 2, by + 2, cw - 4, 2);
        g.fillStyle = 'rgba(20,24,28,0.42)';
        g.fillRect(bx, by + rh - 2, cw, 2);
        g.fillRect(bx, by, 2, rh);
      }
    }
  }, { repeatX: 6, repeatY: 2 });

  // 6. Curved cream/maroon '1 UTAMA SHOPPING CENTRE' stone monument panel texture
  const monumentPanelTex = makeTex(1024, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#6e433a');
    bg.addColorStop(0.5, '#5d362e');
    bg.addColorStop(1, '#492922');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Fine honed maroon-brown granite texture grain
    for (let i = 0; i < 1100; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(255,220,195,0.045)' : 'rgba(22,10,8,0.075)';
      g.fillRect(rand() * w, rand() * h, 4 + rand() * 8, 3 + rand() * 6);
    }
    // Subtle recessed architectural border
    g.strokeStyle = 'rgba(226, 204, 170, 0.35)';
    g.lineWidth = 6;
    g.strokeRect(18, 16, w - 36, h - 32);

    // Raised metallic champagne-gold lettering: 1 UTAMA / SHOPPING CENTRE
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    // Soft cast shadow beneath raised gold letters
    g.fillStyle = 'rgba(24, 10, 8, 0.58)';
    g.font = '900 84px "Inter", "Montserrat", Arial, sans-serif';
    g.fillText('1  U T A M A', w * 0.5 + 4, h * 0.39 + 4);
    g.font = '800 38px "Inter", "Montserrat", Arial, sans-serif';
    g.fillText('S H O P P I N G   C E N T R E', w * 0.5 + 3, h * 0.72 + 3);

    // Metallic champagne-gold gradient fill
    const goldGrad = g.createLinearGradient(0, h * 0.18, 0, h * 0.85);
    goldGrad.addColorStop(0, '#f3dfb2');
    goldGrad.addColorStop(0.5, '#d6b46e');
    goldGrad.addColorStop(1, '#a88342');
    g.fillStyle = goldGrad;
    g.font = '900 84px "Inter", "Montserrat", Arial, sans-serif';
    g.fillText('1  U T A M A', w * 0.5, h * 0.39);
    g.font = '800 38px "Inter", "Montserrat", Arial, sans-serif';
    g.fillText('S H O P P I N G   C E N T R E', w * 0.5, h * 0.72);
  });

  // 7. Iconic 1 Utama E Hero Pylon Texture (1024x2048 — EXACT real logo stack!)
  //    Top -> Bottom:
  //      (1) Brushed-gold 3-stroke stylized 'E' ribbon emblem
  //      (2) Crisp bold red '1 UTAMA' (NO 'SHOPPING CENTRE • E')
  //      (3) 'DISTRICT 지구K' (large coral-pink K)
  //      (4) Orange tornado swirl + 'WINDLAB INDOOR SKYDIVING'
  //      (5) Bold italic dark-charcoal 'FLOWRIDER® surf the waves'
  const heroPylonTex = makeTex(1024, 2048, (g, w, h) => {
    // Matte silver-grey composite architectural aluminum cladding
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#dde1e5');
    bg.addColorStop(0.45, '#d2d7dc');
    bg.addColorStop(1, '#c3c9d0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Delicate horizontal ACP aluminum seam joints
    g.strokeStyle = 'rgba(72, 82, 94, 0.13)';
    g.lineWidth = 3;
    for (let y = 170; y < h; y += 170) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }

    // Center X of logos gently tracks pylon visual axis (x ~ 0.44..0.48 of full UV width)
    const cx = w * 0.46;

    // --- LOGO 1: 3-Stroke Brushed-Gold Stylized 'E' Ribbon Emblem ---
    {
      const drawStroke = (x0, y0, cx1, cy1, cx2, cy2, x1, y1, thick) => {
        // Cast shadow on aluminum panel
        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.strokeStyle = 'rgba(42, 48, 56, 0.28)';
        g.lineWidth = thick;
        g.beginPath();
        g.moveTo(x0 + 7, y0 + 9);
        g.bezierCurveTo(cx1 + 7, cy1 + 9, cx2 + 7, cy2 + 9, x1 + 7, y1 + 9);
        g.stroke();

        // Rich metallic brushed-gold gradient
        const gg = g.createLinearGradient(x0, y0 - 20, x1, y1 + 30);
        gg.addColorStop(0, '#b98229');
        gg.addColorStop(0.35, '#e8b95b');
        gg.addColorStop(0.65, '#f6d586');
        gg.addColorStop(1, '#c58c32');
        g.strokeStyle = gg;
        g.lineWidth = thick;
        g.beginPath();
        g.moveTo(x0, y0);
        g.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
        g.stroke();

        // Warm champagne top highlight rib
        g.strokeStyle = 'rgba(255, 248, 220, 0.55)';
        g.lineWidth = thick * 0.28;
        g.beginPath();
        g.moveTo(x0 + 6, y0 - thick * 0.22);
        g.bezierCurveTo(cx1, cy1 - thick * 0.24, cx2, cy2 - thick * 0.24, x1 - 6, y1 - thick * 0.22);
        g.stroke();
        g.restore();
      };

      // Top sweeping gold wave of 'E'
      drawStroke(cx - 108, 272, cx - 32, 232, cx + 68, 206, cx + 152, 162, 34);
      // Middle sweeping gold wave of 'E'
      drawStroke(cx - 122, 358, cx - 22, 326, cx + 52, 304, cx + 134, 274, 34);
      // Bottom sweeping gold wave + subtle upward flourish of 'E'
      drawStroke(cx - 134, 444, cx - 30, 424, cx + 58, 412, cx + 140, 386, 36);
      // Subtle curved left spine tie giving the classic fluid 'E' gesture
      drawStroke(cx - 104, 278, cx - 132, 336, cx - 144, 392, cx - 128, 444, 22);
    }

    // --- LOGO 2: Bold Spaced Red '1 UTAMA' ---
    {
      g.save();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 84px "Inter", "Montserrat", Arial, sans-serif';
      const label = '1   U T A M A';
      g.fillStyle = 'rgba(35, 20, 24, 0.22)';
      g.fillText(label, cx + 4, 588 + 5);
      g.fillStyle = '#cf2433';
      g.fillText(label, cx, 588);
      g.restore();
    }

    // --- LOGO 3: 'DISTRICT 지구K' (Large Coral-Pink K!) ---
    {
      g.save();
      g.textBaseline = 'middle';
      // Top 'DISTRICT'
      g.textAlign = 'left';
      g.font = '900 62px "Inter", "Montserrat", Arial, sans-serif';
      g.fillStyle = '#20262e';
      g.fillText('DISTRICT', cx - 224, 882);

      // Bold Hangul '지구' on left
      g.font = '900 82px "Malgun Gothic", "Noto Sans KR", Arial, sans-serif';
      g.fillStyle = '#20262e';
      g.fillText('지구', cx - 218, 992);

      // Large iconic coral-pink 'K' on right
      g.font = '900 228px "Inter", "Montserrat", Arial, sans-serif';
      g.fillStyle = 'rgba(40, 22, 30, 0.16)';
      g.fillText('K', cx - 42 + 5, 1022 + 6);
      g.fillStyle = '#e85b75';
      g.fillText('K', cx - 42, 1022);
      g.restore();
    }

    // --- LOGO 4: Orange Swirl 'WINDLAB INDOOR SKYDIVING' ---
    {
      g.save();
      const swX = cx - 208;
      const swY = 1388;
      // Multi-arc vibrant orange dynamic vortex swirl ring
      for (let i = 0; i < 4; i++) {
        const startA = i * (Math.PI * 0.5) + 0.25;
        const r = 56 - i * 4;
        g.strokeStyle = i % 2 === 0 ? '#f58220' : '#fb923c';
        g.lineWidth = 11 - i * 1.2;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(swX, swY, r, startA, startA + Math.PI * 0.85);
        g.stroke();
      }
      g.strokeStyle = '#ea580c';
      g.lineWidth = 8;
      g.beginPath();
      g.arc(swX, swY, 34, 0.6, Math.PI * 1.9);
      g.stroke();

      // Bold 'WINDLAB' + 'INDOOR SKYDIVING'
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillStyle = '#1f252c';
      g.font = '900 72px "Inter", "Montserrat", Arial, sans-serif';
      g.fillText('WINDLAB', cx - 126, 1372);
      g.fillStyle = '#475569';
      g.font = '700 24px "Inter", "Montserrat", Arial, sans-serif';
      g.fillText('I N D O O R   S K Y D I V I N G', cx - 122, 1424);
      g.restore();
    }

    // --- LOGO 5: Bold Dark Italic 'FLOWRIDER® surf the waves' ---
    {
      g.save();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#1f252c';
      g.font = 'italic 900 78px "Inter", "Arial Black", Arial, sans-serif';
      g.fillText('FLOWRIDER', cx - 10, 1724);
      g.font = '700 26px Arial, sans-serif';
      g.fillText('®', cx + 228, 1702);
      g.fillStyle = '#3f4852';
      g.font = '700 32px "Inter", Arial, sans-serif';
      g.fillText('s u r f   t h e   w a v e s', cx - 4, 1788);
      g.restore();
    }
  });

  // 8. Vertical 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' Billboard (512x1024)
  const sunwayTex = makeTex(512, 1024, (g, w, h) => {
    // Top 24% light ice-blue -> white banner
    const topG = g.createLinearGradient(0, 0, 0, 246);
    topG.addColorStop(0, '#d8eef8');
    topG.addColorStop(1, '#ffffff');
    g.fillStyle = topG;
    g.fillRect(0, 0, w, 246);

    // SUNWAY + INTERNATIONAL SCHOOLS on left
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#0e2d5c';
    g.font = '900 72px "Inter", Arial, sans-serif';
    g.fillText('SUNWAY', 26, 114);
    g.fillStyle = '#1e3a5f';
    g.font = '800 24px "Inter", Arial, sans-serif';
    g.fillText('INTERNATIONAL SCHOOLS', 28, 174);

    // Detailed Sunway heraldic crest shield on top-right
    const sx = 426;
    const sy = 122;
    g.save();
    // Shield silhouette
    g.beginPath();
    g.moveTo(sx - 44, sy - 58);
    g.lineTo(sx + 44, sy - 58);
    g.lineTo(sx + 44, sy + 6);
    g.quadraticCurveTo(sx + 42, sy + 52, sx, sy + 68);
    g.quadraticCurveTo(sx - 42, sy + 52, sx - 44, sy + 6);
    g.closePath();
    g.fillStyle = '#1d4ed8';
    g.fill();
    g.save();
    g.clip();
    // Quartered heraldry (blue / crimson / gold)
    g.fillStyle = '#dc2626';
    g.fillRect(sx, sy - 58, 46, 62);
    g.fillRect(sx - 46, sy + 4, 46, 66);
    g.fillStyle = '#facc15';
    g.fillRect(sx - 46, sy - 3, 92, 10);
    g.fillRect(sx - 5, sy - 58, 10, 128);
    g.restore();
    g.strokeStyle = '#eab308';
    g.lineWidth = 6;
    g.stroke();
    // Crown accent above shield
    g.fillStyle = '#eab308';
    g.beginPath();
    g.moveTo(sx - 28, sy - 64);
    g.lineTo(sx - 18, sy - 86);
    g.lineTo(sx, sy - 74);
    g.lineTo(sx + 18, sy - 86);
    g.lineTo(sx + 28, sy - 64);
    g.closePath();
    g.fill();
    g.restore();

    // Middle 48%: Vibrant crimson OPEN DAY hero block
    const midG = g.createLinearGradient(0, 246, 0, 738);
    midG.addColorStop(0, '#e11d2a');
    midG.addColorStop(0.55, '#d01624');
    midG.addColorStop(1, '#b5121f');
    g.fillStyle = midG;
    g.fillRect(0, 246, w, 492);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    // Bold bright golden-yellow OPEN DAY (exact photo match!)
    g.fillStyle = '#fde047';
    g.font = '900 84px "Inter", "Arial Black", Arial, sans-serif';
    g.fillText('OPEN DAY', w * 0.5, 366);

    // Bold crisp white 19 APRIL
    g.fillStyle = '#ffffff';
    g.font = '900 66px "Inter", Arial, sans-serif';
    g.fillText('19 APRIL', w * 0.5, 504);

    // Crisp white 10AM - 3PM
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('10AM - 3PM', w * 0.5, 616);

    // Subtle crisp divider line
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(92, 682, w - 184, 4);

    // Bottom 28%: Crisp white PROGRAMME TALKS + crimson bottom stripe
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 738, w, h - 738);
    g.fillStyle = '#112a4d';
    g.font = '900 54px "Inter", Arial, sans-serif';
    g.fillText('PROGRAMME', w * 0.5, 822);
    g.fillText('TALKS', w * 0.5, 898);

    g.fillStyle = '#dc1e2a';
    g.fillRect(0, h - 54, w, 54);
  });

  // 9. MRT Kajang Line Siemens Inspiro 4-Car Train Side Livery Texture (1024x256)
  const mrtCoachTex = makeTex(1024, 256, (g, w, h) => {
    // Sleek silver-white aluminum coach body
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#eef2f5');
    bg.addColorStop(0.55, '#dfe5ea');
    bg.addColorStop(1, '#c0c8d0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Roofline dark charcoal gutter & Kajang Line thin upper blue accent
    g.fillStyle = '#334155';
    g.fillRect(0, 0, w, 18);
    g.fillStyle = '#1d4ed8';
    g.fillRect(0, 22, w, 10);

    // Continuous dark tinted passenger window ribbon w/ 4 twin sliding door bays
    g.fillStyle = '#1e293b';
    g.fillRect(20, 48, w - 40, 110);
    // Specular overcast sky reflection band along windows
    const refG = g.createLinearGradient(0, 48, 0, 158);
    refG.addColorStop(0, 'rgba(186, 214, 236, 0.36)');
    refG.addColorStop(0.45, 'rgba(148, 178, 204, 0.12)');
    refG.addColorStop(1, 'rgba(15, 23, 42, 0.25)');
    g.fillStyle = refG;
    g.fillRect(20, 48, w - 40, 110);

    // Vertical silver aluminum door & window mullions (4 double-door sets per car)
    for (let i = 0; i < 4; i++) {
      const dx = 92 + i * 240;
      // Door frame outline
      g.strokeStyle = '#cbd5e1';
      g.lineWidth = 6;
      g.strokeRect(dx, 44, 116, 174);
      // Center door split seam
      g.fillStyle = '#475569';
      g.fillRect(dx + 56, 44, 4, 174);
      // Lower door body infill
      g.fillStyle = '#d5dce3';
      g.fillRect(dx + 4, 158, 50, 58);
      g.fillRect(dx + 62, 158, 50, 58);
    }

    // Iconic RapidKL Kajang Line blue & emerald-green lower skirt stripes
    g.fillStyle = '#1d4ed8';
    g.fillRect(0, 176, w, 20);
    g.fillStyle = '#059669';
    g.fillRect(0, 198, w, 14);
    g.fillStyle = '#475569';
    g.fillRect(0, 224, w, 32);
  });

  // 10. MRT Rounded Aerodynamic Front Cab Face Texture (512x512)
  const mrtCabTex = makeTex(512, 512, (g, w, h) => {
    // Bright metallic silver-white outer nose cowl
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#f1f5f9');
    bg.addColorStop(0.5, '#dde3ea');
    bg.addColorStop(1, '#bcc5cf');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Gloss-black curved Siemens Inspiro front mask
    g.fillStyle = '#141a22';
    g.beginPath();
    g.moveTo(76, 62);
    g.quadraticCurveTo(w * 0.5, 28, w - 76, 62);
    g.lineTo(w - 54, 344);
    g.quadraticCurveTo(w * 0.5, 382, 54, 344);
    g.closePath();
    g.fill();

    // Panoramic curved driver windshield with overcast sky gleam
    const wg = g.createLinearGradient(0, 96, 0, 276);
    wg.addColorStop(0, '#7c93a8');
    wg.addColorStop(0.45, '#303f52');
    wg.addColorStop(1, '#0f172a');
    g.fillStyle = wg;
    g.beginPath();
    g.moveTo(96, 118);
    g.quadraticCurveTo(w * 0.5, 92, w - 96, 118);
    g.lineTo(w - 84, 276);
    g.quadraticCurveTo(w * 0.5, 294, 84, 276);
    g.closePath();
    g.fill();

    // Amber destination LED strip at top of windshield ('KAJANG')
    g.fillStyle = '#f59e0b';
    g.fillRect(154, 72, w - 308, 22);
    g.fillStyle = '#fef3c7';
    g.font = '900 18px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('KAJANG LINE', w * 0.5, 84);

    // RapidKL MRT badge
    g.fillStyle = '#ef4444';
    g.fillRect(w * 0.5 - 38, 306, 36, 18);
    g.fillStyle = '#2563eb';
    g.fillRect(w * 0.5 + 2, 306, 36, 18);

    // Twin warm-white LED headlight clusters
    for (const hx of [108, w - 108]) {
      g.fillStyle = '#fef9c3';
      g.beginPath();
      g.ellipse(hx, 348, 32, 14, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Lower front coupler apron & Kajang emerald/blue chin accents
    g.fillStyle = '#1d4ed8';
    g.fillRect(34, 412, w - 68, 22);
    g.fillStyle = '#059669';
    g.fillRect(34, 438, w - 68, 14);
    g.fillStyle = '#334155';
    g.fillRect(160, 456, w - 320, 44);
  });

  // 11. Lebuh Bandar Utama Sunlit Intersection Asphalt Texture (1024x1024)
  //     Includes weathered sunlit Malaysian grey asphalt, subtle viaduct shadow
  //     band, bold yellow-hatched box junction, white lane lines & turn arrows!
  const intersectionTex = makeTex(1024, 1024, (g, w, h) => {
    // Weathered sunlit Malaysian grey asphalt base
    g.fillStyle = '#8b8e90';
    g.fillRect(0, 0, w, h);

    // Fine aggregate speckle & subtle wheel-track sheen
    for (let i = 0; i < 3200; i++) {
      const px = rand() * w;
      const py = rand() * h;
      g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(30,34,38,0.065)';
      g.fillRect(px, py, 3 + rand() * 8, 3 + rand() * 8);
    }

    // Subtle darker tire-wear lane paths
    g.strokeStyle = 'rgba(42, 46, 52, 0.14)';
    g.lineWidth = 34;
    for (const ly of [330, 440, 560, 680]) {
      g.beginPath();
      g.moveTo(0, ly);
      g.lineTo(w, ly);
      g.stroke();
    }

    // Crisp weathered Malaysian YELLOW-HATCHED BOX JUNCTION (lower-left/center!)
    const bx = 135;
    const by = 290;
    const bw = 490;
    const bh = 420;
    g.save();
    g.beginPath();
    g.rect(bx, by, bw, bh);
    g.clip();
    g.strokeStyle = 'rgba(222, 186, 62, 0.86)';
    g.lineWidth = 9;
    for (let k = -bh; k < bw + bh; k += 54) {
      g.beginPath();
      g.moveTo(bx + k, by);
      g.lineTo(bx + k + bh, by + bh);
      g.stroke();
      g.beginPath();
      g.moveTo(bx + k + bh, by);
      g.lineTo(bx + k, by + bh);
      g.stroke();
    }
    g.restore();
    g.strokeStyle = 'rgba(228, 192, 66, 0.92)';
    g.lineWidth = 12;
    g.strokeRect(bx, by, bw, bh);

    // Crisp white lane markings, stop bars & directional arrows
    g.fillStyle = 'rgba(236, 240, 244, 0.82)';
    g.fillRect(640, 310, 14, 380);
    g.strokeStyle = 'rgba(236, 240, 244, 0.78)';
    g.lineWidth = 7;
    g.setLineDash([30, 26]);
    for (const ly of [405, 515, 625]) {
      g.beginPath();
      g.moveTo(670, ly);
      g.lineTo(w, ly);
      g.stroke();
    }
    g.setLineDash([]);

    // White painted directional left/straight road arrows in foreground right lanes
    for (const [ax, ay] of [[750, 665], [750, 765], [520, 815]]) {
      g.fillStyle = 'rgba(238, 242, 245, 0.78)';
      g.fillRect(ax - 36, ay - 6, 62, 12);
      g.beginPath();
      g.moveTo(ax - 58, ay);
      g.lineTo(ax - 28, ay - 20);
      g.lineTo(ax - 28, ay + 20);
      g.closePath();
      g.fill();
    }

    // Soft realistic overhead MRT viaduct shadow sweeping diagonally across upper-left road!
    const sh = g.createLinearGradient(80, 90, 380, 480);
    sh.addColorStop(0, 'rgba(28, 32, 38, 0.56)');
    sh.addColorStop(0.55, 'rgba(32, 36, 42, 0.42)');
    sh.addColorStop(1, 'rgba(32, 36, 42, 0.0)');
    g.fillStyle = sh;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w, 0);
    g.lineTo(w, 260);
    g.lineTo(0, 520);
    g.closePath();
    g.fill();
  });

  // 12. Bottom-left diagonal white zebra crossing decal texture (512x256)
  const zebraTex = makeTex(512, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(242, 246, 250, 0.90)';
    for (let x = 18; x < w - 18; x += 58) {
      g.fillRect(x, 14, 34, h - 28);
    }
  });

  // 13. Black-and-white Malaysian traffic signal pole stripes
  const stripedPoleTex = makeTex(64, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 32) {
      g.fillStyle = (y / 32) % 2 === 0 ? '#e8ecef' : '#1e232a';
      g.fillRect(0, y, w, 32);
    }
  }, { repeatX: 1, repeatY: 2 });

  // 14. Yellow diamond Malaysian road warning sign texture
  const diamondSignTex = makeTex(128, 128, (g, w, h) => {
    g.fillStyle = '#eab308';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#18181b';
    g.lineWidth = 10;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#18181b';
    g.beginPath();
    g.moveTo(64, 24);
    g.lineTo(90, 56);
    g.lineTo(74, 56);
    g.lineTo(74, 102);
    g.lineTo(54, 102);
    g.lineTo(54, 56);
    g.lineTo(38, 56);
    g.closePath();
    g.fill();
  });

  // 15. Alpha-tested botanical tropical leaf-cluster textures (3 authentic palettes!)
  function makeFoliageTex(colors, twigHex) {
    return makeTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Organic woody twigs radiating from center-bottom
      g.strokeStyle = twigHex;
      g.lineCap = 'round';
      for (let b = 0; b < 9; b++) {
        const ang = -Math.PI * 0.5 + (b - 4) * 0.28 + (rand() - 0.5) * 0.16;
        const len = 135 + rand() * 85;
        g.lineWidth = 6 + rand() * 5;
        g.beginPath();
        g.moveTo(w * 0.5 + (rand() - 0.5) * 32, h * 0.72);
        g.quadraticCurveTo(
          w * 0.5 + Math.cos(ang) * len * 0.55,
          h * 0.65 + Math.sin(ang) * len * 0.55,
          w * 0.5 + Math.cos(ang) * len,
          h * 0.62 + Math.sin(ang) * len
        );
        g.stroke();
      }
      // 190 pointed overlapping serrated tropical leaflets (dense core, airy serrated silhouette!)
      for (let i = 0; i < 190; i++) {
        const a = rand() * Math.PI * 2;
        const dist = Math.pow(rand(), 0.72) * (w * 0.41);
        const lx = w * 0.5 + Math.cos(a) * dist;
        const ly = h * 0.48 + Math.sin(a) * dist * 0.88;
        const len = 24 + rand() * 34;
        const wid = 10 + rand() * 14;
        const rot = a + (rand() - 0.5) * 1.1;
        // Lighter sunlit tips on top half, deeper shade on bottom
        const topBias = ly < h * 0.44 ? 1 : 0;
        const colIdx = Math.min(colors.length - 1, Math.floor(rand() * colors.length * 0.8 + topBias));
        g.save();
        g.translate(lx, ly);
        g.rotate(rot);
        g.fillStyle = colors[colIdx];
        g.beginPath();
        g.moveTo(-len * 0.5, 0);
        g.quadraticCurveTo(0, -wid, len * 0.5, 0);
        g.quadraticCurveTo(0, wid, -len * 0.5, 0);
        g.closePath();
        g.fill();
        // Subtle central leaf midrib vein
        g.strokeStyle = 'rgba(255,255,235,0.16)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(-len * 0.4, 0);
        g.lineTo(len * 0.4, 0);
        g.stroke();
        g.restore();
      }
    });
  }

  const foliageLushTex = makeFoliageTex(['#1c3820', '#274c28', '#366332', '#4c7b3c', '#688f46'], '#3b2e22');
  const foliageWarmTex = makeFoliageTex(['#264022', '#39592b', '#567536', '#7a8a3d', '#969c46'], '#463626');
  const foliageRedTex = makeFoliageTex(['#3b2422', '#592d2a', '#753935', '#4c462c', '#8c4a42'], '#3b2922');

  // 16. Distant PJ / Damansara High-Rise Condo Tower Curtain-Wall Texture (256x512)
  function makeSkylineTex(baseHex, glassHex, bandHex) {
    return makeTex(256, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, baseHex);
      bg.addColorStop(1, '#bcc7d2');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      const floors = 24;
      const fh = h / floors;
      for (let f = 0; f < floors; f++) {
        const y = f * fh;
        g.fillStyle = bandHex;
        g.fillRect(0, y, w, 5);
        for (let c = 0; c < 6; c++) {
          g.fillStyle = (f + c) % 3 === 0 ? 'rgba(255,255,255,0.22)' : glassHex;
          g.fillRect(c * (w / 6) + 4, y + 6, w / 6 - 8, fh - 8);
        }
      }
    });
  }

  const skylineBlueTex = makeSkylineTex('#8ea5b8', '#526e84', '#c5d2dc');
  const skylineWhiteTex = makeSkylineTex('#dbe3ea', '#899fb0', '#eef3f7');

  // 17. Dark-Charcoal 1UE Wing Upper Wall Texture w/ subtle vertical ACP joints
  const ueCharcoalWallTex = makeTex(512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#7c8289');
    bg.addColorStop(0.55, '#686e75');
    bg.addColorStop(1, '#52585f');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(32, 36, 42, 0.28)';
    g.lineWidth = 3;
    for (let x = 0; x < w; x += 64) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
    }
    for (let y = 0; y < h; y += 86) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
  });

  // 18. Small blue/white 'NORTH E' parking entrance sign below 1UE pylon
  const northESignTex = makeTex(256, 64, (g, w, h) => {
    g.fillStyle = '#1e3a5f';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f8fafc';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 30px "Inter", Arial, sans-serif';
    g.fillText('NORTH  E  →', w * 0.5, h * 0.5);
  });

  // --------------------------------------------------------------------------
  // SHARED CALIBRATED STANDARD PBR MATERIALS
  // --------------------------------------------------------------------------
  const concreteLightMat = new THREE.MeshStandardMaterial({ color: '#c4c9ce', roughness: 0.84, metalness: 0.04 });
  const concreteMidMat = new THREE.MeshStandardMaterial({ map: girderConcreteTex, roughness: 0.86, metalness: 0.05 });
  const concreteShadowMat = new THREE.MeshStandardMaterial({ color: '#4d535a', roughness: 0.90, metalness: 0.05 });
  const concretePierMat = new THREE.MeshStandardMaterial({ color: '#9ea4aa', roughness: 0.84, metalness: 0.04 });
  const concretePierShadeMat = new THREE.MeshStandardMaterial({ color: '#6b727a', roughness: 0.88, metalness: 0.04 });
  const parapetRibMat = new THREE.MeshStandardMaterial({ map: ribbedParapetTex, roughness: 0.82, metalness: 0.05 });
  const acousticBarrierMat = new THREE.MeshStandardMaterial({ map: acousticBarrierTex, roughness: 0.62, metalness: 0.34, side: THREE.DoubleSide });
  const retainingWallMat = new THREE.MeshStandardMaterial({ map: retainingWallTex, roughness: 0.88, metalness: 0.04 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.44, metalness: 0.68 });
  const steelGalvMat = new THREE.MeshStandardMaterial({ color: '#b4bcc4', roughness: 0.34, metalness: 0.78 });
  const railSteelMat = new THREE.MeshStandardMaterial({ color: '#5b636b', roughness: 0.40, metalness: 0.76 });
  const ballastMat = new THREE.MeshStandardMaterial({ color: '#4b4744', roughness: 0.95, metalness: 0.02 });

  const pylonFaceMat = new THREE.MeshStandardMaterial({
    map: heroPylonTex,
    emissive: '#ffffff',
    emissiveMap: heroPylonTex,
    emissiveIntensity: 0.08,
    roughness: 0.42,
    metalness: 0.14
  });
  const pylonTrimMat = new THREE.MeshStandardMaterial({ color: '#b5bcc4', roughness: 0.38, metalness: 0.32 });
  const ueCharcoalMat = new THREE.MeshStandardMaterial({ map: ueCharcoalWallTex, roughness: 0.64, metalness: 0.16 });
  const ueDarkRecessMat = new THREE.MeshStandardMaterial({ color: '#242930', roughness: 0.78, metalness: 0.12 });
  const ueOrangeTrimMat = new THREE.MeshStandardMaterial({
    color: '#f58220',
    emissive: '#f58220',
    emissiveIntensity: 0.18,
    roughness: 0.36,
    metalness: 0.12
  });
  const uePinkTrimMat = new THREE.MeshStandardMaterial({
    color: '#e8648c',
    emissive: '#e8648c',
    emissiveIntensity: 0.16,
    roughness: 0.38,
    metalness: 0.10
  });
  const ueWalkGlassMat = new THREE.MeshStandardMaterial({
    color: '#7a95a6',
    roughness: 0.16,
    metalness: 0.45,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const warmWalkGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe8c2',
    emissive: '#ffcf86',
    emissiveIntensity: 0.85,
    roughness: 0.4
  });

  const creamStoneMat = new THREE.MeshStandardMaterial({ color: '#dcd0bc', roughness: 0.76, metalness: 0.04 });
  const creamCapMat = new THREE.MeshStandardMaterial({ color: '#e6dccb', roughness: 0.72, metalness: 0.04 });
  const maroonStoneMat = new THREE.MeshStandardMaterial({ color: '#5f3730', roughness: 0.72, metalness: 0.06 });
  const monumentFaceMat = new THREE.MeshStandardMaterial({ map: monumentPanelTex, roughness: 0.56, metalness: 0.14 });

  const sunwayFaceMat = new THREE.MeshStandardMaterial({
    map: sunwayTex,
    emissive: '#ffffff',
    emissiveMap: sunwayTex,
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.06
  });

  const asphaltMainMat = new THREE.MeshStandardMaterial({ map: intersectionTex, roughness: 0.84, metalness: 0.04 });
  const asphaltPlainMat = new THREE.MeshStandardMaterial({ color: '#828689', roughness: 0.86, metalness: 0.04 });
  const asphaltShadeMat = new THREE.MeshStandardMaterial({ color: '#585d63', roughness: 0.88, metalness: 0.04 });
  const zebraMat = new THREE.MeshStandardMaterial({ map: zebraTex, transparent: true, depthWrite: false, roughness: 0.78 });
  const curbConcreteMat = new THREE.MeshStandardMaterial({ color: '#c8cac6', roughness: 0.82, metalness: 0.04 });
  const stripedPoleMat = new THREE.MeshStandardMaterial({ map: stripedPoleTex, roughness: 0.46, metalness: 0.36 });
  const diamondSignMat = new THREE.MeshStandardMaterial({ map: diamondSignTex, roughness: 0.38, metalness: 0.18 });
  const turfGroundMat = new THREE.MeshStandardMaterial({ color: '#395932', roughness: 0.94, metalness: 0.02 });
  const hillHazeMat = new THREE.MeshStandardMaterial({ color: '#64796a', roughness: 0.96, metalness: 0.0 });

  const foliageLushMat = new THREE.MeshStandardMaterial({
    map: foliageLushTex,
    alphaTest: 0.42,
    roughness: 0.84,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const foliageWarmMat = new THREE.MeshStandardMaterial({
    map: foliageWarmTex,
    alphaTest: 0.42,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const foliageRedMat = new THREE.MeshStandardMaterial({
    map: foliageRedTex,
    alphaTest: 0.42,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const barkMat = new THREE.MeshStandardMaterial({ color: '#4a3a2c', roughness: 0.92, metalness: 0.02 });

  const mrtSideMat = new THREE.MeshStandardMaterial({ map: mrtCoachTex, roughness: 0.28, metalness: 0.42 });
  const mrtCabMat = new THREE.MeshStandardMaterial({ map: mrtCabTex, roughness: 0.24, metalness: 0.46 });
  const mrtRoofMat = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.34, metalness: 0.52 });
  const mrtBellowMat = new THREE.MeshStandardMaterial({ color: '#262b32', roughness: 0.86, metalness: 0.08 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fef08a', emissiveIntensity: 1.45, roughness: 0.2 });
  const taillightMat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 1.25, roughness: 0.25 });
  const sigRedMat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 1.35, roughness: 0.2 });
  const sigGreenMat = new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#22c55e', emissiveIntensity: 1.35, roughness: 0.2 });

  // Shared botanical foliage cluster builder (multi-plane crossed leaf-sprig cards — ZERO spheres!)
  const leafCardGeo = new THREE.PlaneGeometry(1, 1);
  const trunkCylGeo = new THREE.CylinderGeometry(0.14, 0.24, 1.0, 6);

  function addBotanicalTree(x, y, z, scale, mat, trunkH = 3.2) {
    // Trunk + 2 organic forked main limbs
    addStatic(trunkCylGeo, barkMat, x, y + trunkH * 0.5, z, 0, 0, 0, scale, trunkH, scale);
    addStatic(trunkCylGeo, barkMat, x + 0.42 * scale, y + trunkH + 0.65 * scale, z - 0.15 * scale, 0.12, 0, -0.45, scale * 0.62, 1.8 * scale, scale * 0.62);
    addStatic(trunkCylGeo, barkMat, x - 0.38 * scale, y + trunkH + 0.55 * scale, z + 0.22 * scale, -0.14, 0, 0.48, scale * 0.58, 1.6 * scale, scale * 0.58);

    // 9 layered overlapping angled botanical leaf cards forming a natural feathery tropical crown
    const cards = [
      [0.0, 0.4, 0.0, 4.8, 3.8, 0.22, 0.32],
      [0.0, 0.5, 0.0, 4.6, 3.7, -0.18, 1.36],
      [0.0, 0.6, 0.0, 4.4, 3.6, 0.14, 2.38],
      [-1.35, 0.1, 0.45, 3.4, 2.8, 0.25, 0.65],
      [1.35, 0.2, -0.40, 3.5, 2.9, -0.22, 1.75],
      [0.25, 1.25, 0.35, 3.6, 2.7, 0.35, 0.92],
      [-0.65, 1.15, -0.65, 3.3, 2.6, -0.28, 2.10],
      [0.95, -0.35, 0.75, 2.9, 2.3, 0.18, 0.20],
      [-0.95, -0.30, -0.55, 2.8, 2.2, -0.16, 1.48]
    ];
    for (const [ox, oy, oz, cw, ch, rx, ry] of cards) {
      addStatic(
        leafCardGeo,
        mat,
        x + ox * scale,
        y + trunkH + (1.2 + oy) * scale,
        z + oz * scale,
        rx,
        ry,
        0,
        cw * scale,
        ch * scale,
        1
      );
    }
  }

  // Compact leafy shrub cluster (for monument base & roadside planter berms)
  function addShrubCluster(x, y, z, scale, mat) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + 0.25;
      addStatic(leafCardGeo, mat, x, y + 0.85 * scale, z, 0.22, a, 0, 2.4 * scale, 1.8 * scale, 1);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 1: WIDE EXTERIOR GROUND VERGE, PJ HILLSIDE, PITCHED-ROOF HOUSES &
  //          DISTANT PETALING JAYA / DAMANSARA SKYLINE (100% EXT coords!)
  // --------------------------------------------------------------------------
  const streetY = 0.0;
  {
    // Continuous exterior urban turf verge west of 1UE (x = -380..-196, z = -150..+45)
    addStatic(new THREE.PlaneGeometry(184, 195), turfGroundMat, -288.0, streetY - 0.12, -52.5, -Math.PI * 0.5);

    // Distant hazy Selangor green hillside silhouettes on far-left horizon (sx ~ 0..22%)
    const hillGeo = new THREE.CylinderGeometry(18, 36, 14, 10);
    addStatic(hillGeo, hillHazeMat, -356, 21.0, -26, 0, 0.3, 0, 1.5, 1.1, 1.3);
    addStatic(hillGeo, hillHazeMat, -342, 19.5, -48, 0, 0.8, 0, 1.8, 1.0, 1.4);
    addStatic(hillGeo, hillHazeMat, -320, 18.0, -72, 0, 0.4, 0, 1.6, 0.9, 1.4);

    // Elevated leafy Petaling Jaya residential terrace ridge behind the viaduct (sx ~ 0..14%, sy ~ 59..68%)
    const pjRidgeMat = new THREE.MeshStandardMaterial({ color: '#2b4728', roughness: 0.94 });
    addStatic(new THREE.BoxGeometry(68, 14.5, 58), pjRidgeMat, -310, 7.2, -14);

    // Authentic PJ pitched-roof terraced houses & corner bungalow peeking over left viaduct
    const houseCreamMat = new THREE.MeshStandardMaterial({ color: '#e6dfd4', roughness: 0.78 });
    const houseDarkRoofMat = new THREE.MeshStandardMaterial({ color: '#393d42', roughness: 0.74, metalness: 0.08 });
    const houseTerraRoofMat = new THREE.MeshStandardMaterial({ color: '#b45c42', roughness: 0.76, metalness: 0.05 });
    const houseEaveMat = new THREE.MeshStandardMaterial({ color: '#ece7dd', roughness: 0.70 });

    const pjHouses = [
      { x: -306, y: 14.5, z: -15.5, w: 12.5, h: 5.2, d: 10.5, roofMat: houseDarkRoofMat, doubleTier: true },
      { x: -317, y: 14.2, z: -9.5, w: 10.5, h: 4.8, d: 9.2, roofMat: houseTerraRoofMat, doubleTier: false },
      { x: -324, y: 14.4, z: -3.5, w: 10.0, h: 4.6, d: 9.0, roofMat: houseTerraRoofMat, doubleTier: false },
      { x: -297, y: 14.2, z: -22.5, w: 9.8, h: 4.6, d: 8.8, roofMat: houseDarkRoofMat, doubleTier: false }
    ];
    const hipRoofGeo = new THREE.ConeGeometry(1.0, 1.0, 4);
    for (const h of pjHouses) {
      addStatic(new THREE.BoxGeometry(h.w, h.h, h.d), houseCreamMat, h.x, h.y + h.h * 0.5, h.z, 0, 0.32, 0);
      addStatic(new THREE.BoxGeometry(h.w + 0.8, 0.35, h.d + 0.8), houseEaveMat, h.x, h.y + h.h + 0.15, h.z, 0, 0.32, 0);
      addStatic(hipRoofGeo, h.roofMat, h.x, h.y + h.h + 1.85, h.z, 0, 0.32 + Math.PI * 0.25, 0, h.w * 0.78, 3.2, h.d * 0.78);
      if (h.doubleTier) {
        // Distinctive Malaysian two-tier overhanging bungalow hip roof matching turn_000_00002s.jpg
        addStatic(new THREE.BoxGeometry(h.w * 0.62, 0.28, h.d * 0.62), houseEaveMat, h.x, h.y + h.h + 2.8, h.z, 0, 0.32, 0);
        addStatic(hipRoofGeo, h.roofMat, h.x, h.y + h.h + 4.1, h.z, 0, 0.32 + Math.PI * 0.25, 0, h.w * 0.48, 2.4, h.d * 0.48);
      }
    }

    // Lush mature Malaysian rain-tree treeline running behind the viaduct across sx = 12..52%
    const bgTreeline = [
      [-292, 13.0, -18, 2.3, foliageLushMat],
      [-283, 13.0, -24, 2.5, foliageWarmMat],
      [-274, 12.8, -32, 2.6, foliageLushMat],
      [-266, 12.5, -42, 2.4, foliageLushMat],
      [-258, 12.2, -52, 2.3, foliageWarmMat],
      [-250, 12.0, -60, 2.2, foliageLushMat],
      [-286, 13.5, -6, 2.2, foliageLushMat],
      [-278, 12.8, -14, 2.1, foliageWarmMat],
      [-298, 13.2, -6, 2.0, foliageLushMat]
    ];
    for (const [tx, ty, tz, sc, mat] of bgTreeline) {
      addBotanicalTree(tx, ty, tz, sc, mat, 2.4 * sc);
    }

    // Distant PJ / Damansara High-Rise Skyline Towers (f ~ 135..160m)
    const skyBlueMat = new THREE.MeshStandardMaterial({ map: skylineBlueTex, roughness: 0.46, metalness: 0.28 });
    const skyWhiteMat = new THREE.MeshStandardMaterial({ map: skylineWhiteTex, roughness: 0.48, metalness: 0.18 });
    const skyCrownMat = new THREE.MeshStandardMaterial({ color: '#6b7e91', roughness: 0.55, metalness: 0.32 });

    // (a) Left-center twin-block modern residential tower (sx ~ 31..37%, sy ~ 61..76%!)
    const ltX = -307.0;
    const ltZ = -84.0;
    addStatic(new THREE.BoxGeometry(14.5, 48.0, 11.0), skyBlueMat, ltX, 24.0, ltZ, 0, 0.28, 0);
    addStatic(new THREE.BoxGeometry(10.0, 46.0, 9.5), skyBlueMat, ltX + 10.5, 23.0, ltZ - 3.0, 0, 0.28, 0);
    addStatic(new THREE.BoxGeometry(22.0, 3.2, 12.0), skyCrownMat, ltX + 4.5, 49.0, ltZ - 1.5, 0, 0.28, 0);
    // Subtle rooftop tower crane mast silhouette
    addStatic(new THREE.BoxGeometry(0.45, 7.5, 0.45), steelDarkMat, ltX + 2.0, 54.0, ltZ, 0, 0, 0);
    addStatic(new THREE.BoxGeometry(9.0, 0.35, 0.35), steelDarkMat, ltX + 5.5, 57.2, ltZ, 0, 0.2, 0);

    // (b) Far-left distant slender spire peek (sx ~ 1.5%)
    addStatic(new THREE.BoxGeometry(4.5, 54.0, 4.5), skyWhiteMat, -396.0, 27.0, -34.0);

    // (c) Mid-right white/silver Damansara residential condo cluster flanking existing pjT1(-225,-108)
    const rTowers = [
      { x: -242.0, z: -116.0, w: 14.0, h: 48.0, d: 10.5, mat: skyWhiteMat },
      { x: -214.0, z: -119.0, w: 9.5, h: 42.0, d: 9.0, mat: skyWhiteMat },
      { x: -202.0, z: -120.0, w: 12.0, h: 40.0, d: 10.0, mat: skyWhiteMat },
      { x: -195.8, z: -124.0, w: 11.0, h: 41.0, d: 9.5, mat: skyBlueMat }
    ];
    for (const t of rTowers) {
      addStatic(new THREE.BoxGeometry(t.w, t.h, t.d), t.mat, t.x, t.h * 0.5, t.z, 0, 0.32, 0);
      addStatic(new THREE.BoxGeometry(t.w * 0.72, 2.2, t.d * 0.72), skyCrownMat, t.x, t.h + 1.1, t.z, 0, 0.32, 0);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 2: VERTICAL 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' BILLBOARD
  //          (Upper-left: sx ~ 9.5..20.5%, sy ~ 66..94%, f ~ 53m, 100% EXT!)
  // --------------------------------------------------------------------------
  {
    const sbG = new THREE.Group();
    sbG.position.set(-270.4, streetY, -0.5);
    // Angled slightly toward camera so dark 3D cabinet right flank is clearly visible
    sbG.rotation.set(0, 0.54, 0);
    group.add(sbG);

    // Heavy structural steel monopole rising through the trees behind the viaduct
    addStatic(new THREE.CylinderGeometry(0.55, 0.72, 23.5, 10), steelDarkMat, 0, 11.75, -0.25, 0, 0, 0, 1, 1, 1, sbG);
    // Steel support truss collar under cabinet
    addStatic(new THREE.BoxGeometry(7.2, 0.75, 1.35), steelDarkMat, 0, 21.6, -0.1, 0, 0, 0, 1, 1, 1, sbG);
    // Thick 3D dark aluminum digital LED billboard housing cabinet (w=11.0, h=17.4, d=1.15)
    addStatic(new THREE.BoxGeometry(11.0, 17.4, 1.15), steelDarkMat, 0, 30.6, 0, 0, 0, 0, 1, 1, 1, sbG);
    // Crisp brushed aluminum top & bottom trim bezels
    addStatic(new THREE.BoxGeometry(11.2, 0.28, 1.25), steelGalvMat, 0, 39.38, 0, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.BoxGeometry(11.2, 0.28, 1.25), steelGalvMat, 0, 21.82, 0, 0, 0, 0, 1, 1, 1, sbG);
    // High-res glowing digital LED face (+Z faces camera -> unmirrored!)
    addStatic(new THREE.PlaneGeometry(10.55, 16.95), sunwayFaceMat, 0, 30.6, 0.61, 0, 0, 0, 1, 1, 1, sbG);
    // Side access maintenance catwalk rail on dark right flank
    addStatic(new THREE.BoxGeometry(0.18, 16.6, 0.25), steelGalvMat, 5.64, 30.6, 0.2, 0, 0, 0, 1, 1, 1, sbG);
  }

  // --------------------------------------------------------------------------
  // LAYER 3: BEVELED TRAPEZOIDAL CONCRETE MRT KAJANG LINE VIADUCT,
  //          VERTICALLY RIBBED PARAPET, FLARED Y-PIERS, FAR ACOUSTIC BARRIER
  //          & SLEEK 4-CAR SIEMENS INSPIRO MRT TRAIN!
  // --------------------------------------------------------------------------
  let mrtTrainGroup = null;
  let mrtBaseZ = 0;
  {
    const viaA = new THREE.Vector3(-238.5, 11.4, 30.2);
    const viaB = new THREE.Vector3(-191.0, 19.6, -54.0);
    const viaDir = viaB.clone().sub(viaA);
    const viaLen = viaDir.length();
    const viaMid = viaA.clone().add(viaB).multiplyScalar(0.5);

    // Build exact right-handed local basis for gently rising viaduct:
    //   local +Z = along viaduct from near-left (viaA) to far-right behind pylon (viaB)
    //   local +X = worldUp x zAxis (points toward FAR/west edge away from camera)
    //   local -X = points toward NEAR/east edge facing camera (parapet & shadowed belly)
    //   local +Y = zAxis x xAxis (GUARANTEED strictly upward, yAxis.y > +0.99!)
    const zAxis = viaDir.clone().normalize();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const xAxis = new THREE.Vector3().crossVectors(worldUp, zAxis).normalize();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
    // nearSign = -1 because camera (-214, 14.48, 38) is on the -X side of xAxis
    const toCam = new THREE.Vector3(-214, 14.48, 38).sub(viaMid);
    const nearSign = xAxis.dot(toCam) >= 0 ? 1 : -1;
    const farSign = -nearSign;

    const viaBasis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    const viaQuat = new THREE.Quaternion().setFromRotationMatrix(viaBasis);

    const viaG = new THREE.Group();
    viaG.position.copy(viaMid);
    viaG.quaternion.copy(viaQuat);
    group.add(viaG);

    // A. Extruded Beveled Trapezoidal Precast Concrete Box-Girder Cross-Section
    //    Local X: -4.4..+4.4m (width 8.8m), Local Y: -2.85..+0.0m (bottom soffit to deck top)
    const girderShape = new THREE.Shape();
    girderShape.moveTo(-2.15, -2.85);   // bottom soffit edge
    girderShape.lineTo(2.15, -2.85);    // bottom soffit edge
    girderShape.lineTo(4.35, -0.58);    // sloped trapezoidal belly cheek
    girderShape.lineTo(4.35, 0.0);      // outer deck cantilever lip
    girderShape.lineTo(-4.35, 0.0);     // outer deck cantilever lip
    girderShape.lineTo(-4.35, -0.58);   // sloped trapezoidal belly cheek
    girderShape.closePath();

    const girderGeo = new THREE.ExtrudeGeometry(girderShape, {
      depth: viaLen,
      bevelEnabled: false,
      steps: 1
    });
    girderGeo.translate(0, 0, -viaLen * 0.5);
    girderGeo.computeVertexNormals();
    addStatic(girderGeo, concreteMidMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, viaG);

    // Distinct darker shaded underside cheek fascia along the angled NEAR belly (deep shadow contrast in photo!)
    const bellyStripW = Math.hypot(4.35 - 2.15, 2.85 - 0.58);
    const bellyAngle = Math.atan2(2.85 - 0.58, 4.35 - 2.15);
    addStatic(
      new THREE.BoxGeometry(bellyStripW, 0.14, viaLen),
      concreteShadowMat,
      nearSign * 3.28,
      -1.72,
      0,
      0,
      0,
      nearSign * bellyAngle,
      1,
      1,
      1,
      viaG
    );
    // Shadowed bottom soffit slab
    addStatic(new THREE.BoxGeometry(4.32, 0.12, viaLen), concreteShadowMat, 0, -2.84, 0, 0, 0, 0, 1, 1, 1, viaG);

    // B. Vertically Ribbed Precast Concrete Parapet Wall along NEAR edge facing camera
    //    Height ~1.95m (y = 0.0..1.95) with crisp overhanging top coping cap & rail
    addStatic(new THREE.BoxGeometry(0.42, 1.88, viaLen), parapetRibMat, nearSign * 4.24, 0.94, 0, 0, 0, 0, 1, 1, 1, viaG);
    // Crisp beveled light-concrete top coping cap along parapet
    addStatic(new THREE.BoxGeometry(0.62, 0.24, viaLen), concreteLightMat, nearSign * 4.28, 1.98, 0, 0, 0, 0, 1, 1, 1, viaG);
    // Lower drip-groove ledge separating ribbed parapet from dark angled belly
    addStatic(new THREE.BoxGeometry(0.56, 0.20, viaLen), concreteLightMat, nearSign * 4.32, -0.04, 0, 0, 0, 0, 1, 1, 1, viaG);
    // Far-side low parapet curb
    addStatic(new THREE.BoxGeometry(0.38, 1.25, viaLen), concreteLightMat, farSign * 4.22, 0.62, 0, 0, 0, 0, 1, 1, 1, viaG);

    // C. Track Deck Slab, Twin Steel Running Rails & Third-Rail Conductor Beams
    addStatic(new THREE.BoxGeometry(7.9, 0.16, viaLen), ballastMat, 0, 0.08, 0, 0, 0, 0, 1, 1, 1, viaG);
    for (const rx of [-2.45, -1.05, 1.05, 2.45]) {
      addStatic(new THREE.BoxGeometry(0.12, 0.16, viaLen), railSteelMat, rx, 0.22, 0, 0, 0, 0, 1, 1, 1, viaG);
    }
    // Exposed high-contrast top steel walkway rails along near parapet crest (visible in photo!)
    addStatic(new THREE.BoxGeometry(0.14, 0.18, viaLen), railSteelMat, nearSign * 3.85, 2.28, 0, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.12, 0.14, viaLen), railSteelMat, nearSign * 2.90, 2.18, 0, 0, 0, 0, 1, 1, 1, viaG);

    // D. Tall Ribbed Grey-Bronze Acoustic Noise Barrier on FAR Track Edge
    //    Starts around t=0.28 (sx ~ 49%) with distinctive chamfered leading ramp & extends behind 1UE pylon!
    const acStartZ = -viaLen * 0.5 + viaLen * 0.27; // t = 0.27
    const acEndZ = viaLen * 0.5;
    const acLen = acEndZ - acStartZ;
    const acH = 4.65;
    const acShape = new THREE.Shape();
    acShape.moveTo(0, 0);
    acShape.lineTo(acLen, 0);
    acShape.lineTo(acLen, acH);
    acShape.lineTo(2.4, acH);    // iconic angled leading chamfer at sx ~ 50%!
    acShape.lineTo(0, acH * 0.62);
    acShape.closePath();

    const acGeo = new THREE.ExtrudeGeometry(acShape, { depth: 0.24, bevelEnabled: false });
    const acPos = acGeo.attributes.position;
    const acUv = acGeo.attributes.uv;
    for (let i = 0; i < acPos.count; i++) {
      acUv.setXY(i, acPos.getX(i) / 7.5, acPos.getY(i) / acH);
    }
    acUv.needsUpdate = true;
    acGeo.computeVertexNormals();
    // Place along FAR track edge (farSign * 4.18) running cleanly from acStartZ -> acEndZ (+Z)
    addStatic(acGeo, acousticBarrierMat, farSign * 4.18, 1.05, acStartZ, 0, -Math.PI * 0.5, 0, 1, 1, 1, viaG);
    // Crisp dark top edge flange on acoustic barrier
    addStatic(new THREE.BoxGeometry(0.42, 0.22, acLen - 2.4), steelDarkMat, farSign * 4.10, 1.05 + acH + 0.08, acStartZ + 2.4 + (acLen - 2.4) * 0.5, 0, 0, 0, 1, 1, 1, viaG);

    // E. Sculpted Flared Y-Piers (True Malaysian MRT Kajang Line Goblet Capitals!)
    const pierHeadShape = new THREE.Shape();
    pierHeadShape.moveTo(-1.02, 0.0);
    pierHeadShape.quadraticCurveTo(-1.12, 2.35, -2.88, 3.85);
    pierHeadShape.lineTo(-2.88, 4.45);
    pierHeadShape.lineTo(2.88, 4.45);
    pierHeadShape.lineTo(2.88, 3.85);
    pierHeadShape.quadraticCurveTo(1.12, 2.35, 1.02, 0.0);
    pierHeadShape.closePath();
    const pierHeadGeo = new THREE.ExtrudeGeometry(pierHeadShape, {
      depth: 2.05,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 1
    });
    pierHeadGeo.translate(0, 0, -1.025);
    pierHeadGeo.computeVertexNormals();

    // Recessed V-shaped shadow indent triangle on the front face of each flared Y-pier head
    const vIndentShape = new THREE.Shape();
    vIndentShape.moveTo(-1.55, 3.65);
    vIndentShape.lineTo(1.55, 3.65);
    vIndentShape.lineTo(0, 1.45);
    vIndentShape.closePath();
    const vIndentGeo = new THREE.ShapeGeometry(vIndentShape);

    const pierYaw = Math.atan2(xAxis.x, xAxis.z);
    for (const [t, hasDetail] of [[0.20, false], [0.46, true], [0.68, true], [0.88, false]]) {
      const pt = viaA.clone().lerp(viaB, t);
      const soffitY = pt.y - 2.75;
      const pg = new THREE.Group();
      pg.position.set(pt.x, streetY, pt.z);
      pg.rotation.set(0, pierYaw + Math.PI * 0.5, 0);
      group.add(pg);

      const capH = 4.35;
      const shaftH = Math.max(2.0, soffitY - capH);
      addStatic(new THREE.BoxGeometry(2.55, 0.95, 2.45), concretePierShadeMat, 0, 0.475, 0, 0, 0, 0, 1, 1, 1, pg);
      addStatic(new THREE.BoxGeometry(2.02, shaftH + 0.35, 1.98), hasDetail ? concretePierMat : concreteShadowMat, 0, shaftH * 0.5 + 0.15, 0, 0, 0, 0, 1, 1, 1, pg);
      addStatic(pierHeadGeo, hasDetail ? concretePierMat : concreteShadowMat, 0, shaftH, 0, 0, 0, 0, 1, 1, 1, pg);
      if (hasDetail) {
        addStatic(vIndentGeo, concretePierShadeMat, 0, shaftH, 1.14, 0, 0, 0, 1, 1, 1, pg);
        addStatic(vIndentGeo, concretePierShadeMat, 0, shaftH, -1.14, 0, Math.PI, 0, 1, 1, 1, pg);
        for (const bx of [-1.85, 1.85]) {
          addStatic(new THREE.BoxGeometry(0.75, 0.36, 1.25), steelDarkMat, bx, soffitY + 0.08, 0, 0, 0, 0, 1, 1, 1, pg);
        }
      }
      addAoPad(pt.x, streetY + 0.032, pt.z, 5.2, 5.2, 0);
    }

    // F. Sleek Rounded-Nose 4-Car MRT Kajang Line Siemens Inspiro Train!
    //    Positioned on the far track (farSign * 1.65) with aerodynamic nose emerging
    //    right at sx ~ 66.5% (t = 0.56) and 4 cars stretching cleanly behind 1UE pylon!
    const trainAnchor = new THREE.Group();
    trainAnchor.position.copy(viaMid);
    trainAnchor.quaternion.copy(viaQuat);
    group.add(trainAnchor);

    mrtTrainGroup = new THREE.Group();
    mrtTrainGroup.userData.noMerge = true;
    mrtBaseZ = -viaLen * 0.5 + viaLen * 0.56;
    mrtTrainGroup.position.set(farSign * 1.65, 0.85, mrtBaseZ);
    trainAnchor.add(mrtTrainGroup);

    const carLen = 11.4;
    const carGap = 0.55;
    const carW = 2.95;
    const carH = 3.25;
    const coachShape = new THREE.Shape();
    coachShape.moveTo(-carW * 0.46, 0.0);
    coachShape.lineTo(carW * 0.46, 0.0);
    coachShape.lineTo(carW * 0.50, 0.45);
    coachShape.lineTo(carW * 0.50, carH - 0.52);
    coachShape.quadraticCurveTo(carW * 0.48, carH, carW * 0.24, carH);
    coachShape.lineTo(-carW * 0.24, carH);
    coachShape.quadraticCurveTo(-carW * 0.48, carH, -carW * 0.50, carH - 0.52);
    coachShape.lineTo(-carW * 0.50, 0.45);
    coachShape.closePath();

    const coachShellGeo = new THREE.ExtrudeGeometry(coachShape, { depth: carLen, curveSegments: 5, bevelEnabled: false });
    coachShellGeo.translate(0, 0, -carLen * 0.5);
    coachShellGeo.computeVertexNormals();

    const sideDecalGeo = new THREE.PlaneGeometry(carLen - 0.25, carH - 0.45);
    const hvacGeo = new THREE.BoxGeometry(1.95, 0.34, 6.2);
    const bellowGeo = new THREE.BoxGeometry(2.42, 2.72, carGap + 0.16);

    for (let c = 0; c < 4; c++) {
      const cz = c * (carLen + carGap) + carLen * 0.5;
      addStatic(coachShellGeo, mrtRoofMat, 0, 0, cz, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
      // Crisp side passenger window & RapidKL Kajang Line livery decals on both flanks
      addStatic(sideDecalGeo, mrtSideMat, carW * 0.504, carH * 0.48, cz, 0, Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
      addStatic(sideDecalGeo, mrtSideMat, -carW * 0.504, carH * 0.48, cz, 0, -Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
      // Sleek roof HVAC shroud
      addStatic(hvacGeo, concreteLightMat, 0, carH + 0.14, cz, 0, 0, 0, 1, 1, 1, mrtTrainGroup);

      if (c > 0) {
        addStatic(bellowGeo, mrtBellowMat, 0, 1.48, cz - carLen * 0.5 - carGap * 0.5, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
      }

      if (c === 0) {
        // Aerodynamic sloped rounded Siemens Inspiro front nose facing -Z (toward camera left-front!)
        const noseBody = new THREE.Mesh(new THREE.BoxGeometry(carW * 0.94, carH * 0.88, 1.65), mrtRoofMat);
        noseBody.position.set(0, carH * 0.45, -0.58);
        noseBody.rotation.set(-0.22, 0, 0);
        mrtTrainGroup.add(noseBody);

        // Front curved nose mask face (facing -Z toward viewer!)
        const noseFace = new THREE.Mesh(new THREE.PlaneGeometry(carW * 0.92, carH * 0.86), mrtCabMat);
        noseFace.position.set(0, carH * 0.46, -1.44);
        noseFace.rotation.set(0.22, Math.PI, 0);
        mrtTrainGroup.add(noseFace);

        // Glowing warm-white LED headlights (selective bloom > 0.92!)
        for (const hx of [-0.82, 0.82]) {
          addStatic(new THREE.BoxGeometry(0.42, 0.16, 0.10), headlightMat, hx, 0.92, -1.48, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
        }
      }
    }
    animatedObjects.push(mrtTrainGroup);
  }

  // --------------------------------------------------------------------------
  // LAYER 4: ICONIC ANGLED 1 UTAMA E HERO PYLON & DARK-CHARCOAL 1UE FACADE
  //          (Right third: sx ~ 76..100%, f ~ 24.5m, 100% EXT x < -195.5!)
  // --------------------------------------------------------------------------
  {
    const pylonG = new THREE.Group();
    // Anchored at (-204.6, 0, 9.4), facing camera cleanly (yaw = 0.32 matches camera right axis!)
    pylonG.position.set(-204.6, streetY, 9.4);
    pylonG.rotation.set(0, 0.32, 0);
    group.add(pylonG);

    // Exact flaring trapezoid silhouette matching turn_000_00002s.jpg:
    //   bottom: x = -2.95 .. +2.55, y = 9.8
    //   top:    x = -2.45 .. +5.55, y = 25.8 (left) -> 26.5 (right tilted top cornice!)
    const pBotL = -2.95;
    const pBotR = 2.55;
    const pTopL = -2.45;
    const pTopR = 5.55;
    const pBotY = 9.8;
    const pTopYL = 25.6;
    const pTopYR = 26.4;

    const pylonShape = new THREE.Shape();
    pylonShape.moveTo(pBotL, pBotY);
    pylonShape.lineTo(pBotR, pBotY);
    pylonShape.lineTo(pTopR, pTopYR);
    pylonShape.lineTo(pTopL, pTopYL);
    pylonShape.closePath();

    const pylonBodyGeo = new THREE.ExtrudeGeometry(pylonShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2
    });
    pylonBodyGeo.translate(0, 0, -1.55);
    pylonBodyGeo.computeVertexNormals();
    addStatic(pylonBodyGeo, pylonTrimMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, pylonG);

    // Front trapezoid sign face with ORTHOGONAL planar UVs so logos have ZERO trapezoid distortion!
    const faceGeo = new THREE.ShapeGeometry(pylonShape);
    const fPos = faceGeo.attributes.position;
    const fUv = faceGeo.attributes.uv;
    const uMin = -3.15;
    const uMax = 4.95; // keeps logo column cleanly centered visually between bottom & top edges
    for (let i = 0; i < fPos.count; i++) {
      const vx = fPos.getX(i);
      const vy = fPos.getY(i);
      fUv.setXY(i, (vx - uMin) / (uMax - uMin), (vy - pBotY) / (pTopYR - pBotY));
    }
    fUv.needsUpdate = true;
    faceGeo.computeVertexNormals();
    addStatic(faceGeo, pylonFaceMat, 0, 0, 0.11, 0, 0, 0, 1, 1, 1, pylonG);

    // Structural dark concrete undercroft & twin support piers below pylon (y = 0..9.8)
    addStatic(new THREE.BoxGeometry(5.1, 9.85, 2.2), concretePierShadeMat, -0.2, 4.925, -1.45, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 9.85, 1.15), concretePierMat, -2.15, 4.925, -0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 9.85, 1.15), concretePierMat, 1.85, 4.925, -0.55, 0, 0, 0, 1, 1, 1, pylonG);
    // Recessed dark architectural shadow overhang under pylon base
    addStatic(new THREE.BoxGeometry(5.6, 0.45, 1.9), steelDarkMat, -0.2, 9.58, -0.78, 0, 0, 0, 1, 1, 1, pylonG);
    // Small 'NORTH E →' blue roadside entrance sign tucked below pylon
    const northEMat = new THREE.MeshStandardMaterial({ map: northESignTex, roughness: 0.36 });
    addStatic(new THREE.BoxGeometry(1.9, 0.56, 0.14), steelDarkMat, -0.45, 6.75, -0.35, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.PlaneGeometry(1.82, 0.48), northEMat, -0.45, 6.75, -0.27, 0, 0, 0, 1, 1, 1, pylonG);
    // Subtle rooftop lightning mast rising behind right top of pylon (visible in photo!)
    addStatic(new THREE.CylinderGeometry(0.05, 0.09, 5.2, 6), steelGalvMat, 4.85, 24.5, -2.8, 0, 0, 0, 1, 1, 1, pylonG);

    // --- ATTACHED DARK-CHARCOAL 1 UTAMA E WING FACADE (right of pylon, sx ~ 88..106%) ---
    //     Spans local x = 1.6..13.8 -> center local x = 7.7 -> world x ~ -197.3 < -195.5 (100% EXT!)
    const wingW = 12.2;
    const wingCX = 7.7;
    const wingZ = -2.25;

    // Upper matte medium-charcoal concrete/ACP wall (y = 16.5..22.4)
    addStatic(new THREE.BoxGeometry(wingW, 6.0, 1.4), ueCharcoalMat, wingCX, 19.4, wingZ, 0, 0, 0, 1, 1, 1, pylonG);
    // Crisp rooftop coping cornice
    addStatic(new THREE.BoxGeometry(wingW + 0.2, 0.34, 1.58), pylonTrimMat, wingCX, 22.52, wingZ, 0, 0, 0, 1, 1, 1, pylonG);

    // SIGNATURE BRIGHT ORANGE HORIZONTAL ACCENT STRIPE (y ~ 16.05..16.55 -> sy ~ 61.5%!)
    addStatic(new THREE.BoxGeometry(wingW + 0.15, 0.56, 1.56), ueOrangeTrimMat, wingCX, 16.22, wingZ + 0.08, 0, 0, 0, 1, 1, 1, pylonG);

    // Recessed dark multi-level open exterior mall walkway decks (2 tiers: y=13.2..15.9 & y=9.8..12.8)
    addStatic(new THREE.BoxGeometry(wingW, 10.6, 0.8), ueDarkRecessMat, wingCX, 10.6, wingZ - 1.35, 0, 0, 0, 1, 1, 1, pylonG);
    // Concrete floor slab edges projecting forward between open walkway tiers
    addStatic(new THREE.BoxGeometry(wingW, 0.68, 1.65), ueCharcoalMat, wingCX, 13.05, wingZ + 0.04, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW, 0.85, 1.65), ueCharcoalMat, wingCX, 9.45, wingZ + 0.04, 0, 0, 0, 1, 1, 1, pylonG);

    // SIGNATURE CORAL-PINK HORIZONTAL ACCENT BAND on left cheek beside pylon (sy ~ 52.5%!)
    addStatic(new THREE.BoxGeometry(3.4, 0.44, 1.72), uePinkTrimMat, 4.15, 13.05, wingZ + 0.12, 0, 0, 0, 1, 1, 1, pylonG);

    // Glazed balcony railings & warm interior gallery glow inside the open 1UE walkway decks
    addStatic(new THREE.PlaneGeometry(wingW - 1.8, 1.15), ueWalkGlassMat, wingCX + 0.4, 14.0, wingZ + 0.72, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.PlaneGeometry(wingW - 1.8, 1.15), ueWalkGlassMat, wingCX + 0.4, 10.55, wingZ + 0.72, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 1.6, 0.08, 0.10), steelGalvMat, wingCX + 0.4, 14.60, wingZ + 0.76, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 1.6, 0.08, 0.10), steelGalvMat, wingCX + 0.4, 11.15, wingZ + 0.76, 0, 0, 0, 1, 1, 1, pylonG);
    // Warm recessed ceiling light wash bands inside the 2 open walkway tiers
    addStatic(new THREE.BoxGeometry(wingW - 2.4, 0.14, 0.35), warmWalkGlowMat, wingCX + 0.4, 15.62, wingZ - 0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 2.4, 0.14, 0.35), warmWalkGlowMat, wingCX + 0.4, 12.42, wingZ - 0.55, 0, 0, 0, 1, 1, 1, pylonG);

    // Lower podium columns & dark ground shadow beneath wing (center strictly x < -195.5!)
    addStatic(new THREE.BoxGeometry(wingW, 9.2, 1.2), ueDarkRecessMat, wingCX, 4.6, wingZ - 1.1, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 16.0, 1.45), ueCharcoalMat, 3.65, 8.0, wingZ + 0.05, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 16.0, 1.45), ueCharcoalMat, 7.75, 8.0, wingZ + 0.05, 0, 0, 0, 1, 1, 1, pylonG);
    // Vertical steel balcony mullions inside lower glazed bay (kept centered x < -195.5)
    for (const mx of [4.8, 6.2, 7.6, 9.0]) {
      addStatic(new THREE.BoxGeometry(0.10, 5.8, 0.12), steelDarkMat, mx, 12.6, wingZ + 0.68, 0, 0, 0, 1, 1, 1, pylonG);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 5: DARK CHARCOAL RIBBED PRECAST RETAINING WALL & CURVED CREAM/MAROON
  //          '1 UTAMA SHOPPING CENTRE' STONE MONUMENT SIGN!
  // --------------------------------------------------------------------------
  {
    // A. Dark charcoal ribbed precast concrete retaining wall under viaduct embankment
    //    Runs cleanly behind the curved highway lanes (sx ~ 43..68%, sy ~ 41..53%)
    const retSegments = [
      { x: -234.5, z: -12.0, len: 18.0, h: 8.6, ry: 0.42 },
      { x: -222.5, z: -22.5, len: 18.5, h: 8.6, ry: 0.56 },
      { x: -209.5, z: -34.5, len: 18.5, h: 8.4, ry: 0.58 }
    ];
    for (const s of retSegments) {
      addStatic(new THREE.BoxGeometry(s.len, s.h, 1.45), retainingWallMat, s.x, streetY + s.h * 0.5, s.z, 0, s.ry, 0);
      // Precast concrete top coping & dark safety rail along retaining crest
      addStatic(new THREE.BoxGeometry(s.len + 0.2, 0.36, 1.72), concreteLightMat, s.x, streetY + s.h + 0.18, s.z, 0, s.ry, 0);
    }

    // B. Iconic Curved 3-Bay Stepped Cream/Maroon '1 UTAMA SHOPPING CENTRE' Stone Monument Sign
    //    Positioned right beside Pier 1 along the curved right roadside (sx ~ 61..75%, sy ~ 31..44%)!
    const monG = new THREE.Group();
    monG.position.set(-210.5, streetY, -13.0);
    monG.rotation.set(0, 0.44, 0);
    group.add(monG);

    // Tall central cream-stone architrave bay + recessed maroon-brown granite sign plaque
    addStatic(new THREE.BoxGeometry(7.2, 4.9, 1.15), creamStoneMat, 0, 2.45, 0, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.BoxGeometry(7.65, 0.46, 1.45), creamCapMat, 0, 5.05, 0, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.BoxGeometry(6.35, 3.65, 0.20), maroonStoneMat, 0, 2.55, 0.54, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.PlaneGeometry(6.20, 3.45), monumentFaceMat, 0, 2.58, 0.66, 0, 0, 0, 1, 1, 1, monG);

    // Flanked by two lower stepped curved cream-stone wing bays w/ recessed maroon panels & pilasters
    for (const side of [-1, 1]) {
      const wingBay = new THREE.Group();
      wingBay.position.set(side * 5.2, 0, -0.58);
      wingBay.rotation.set(0, -side * 0.24, 0);
      monG.add(wingBay);
      addStatic(new THREE.BoxGeometry(4.0, 3.85, 1.05), creamStoneMat, 0, 1.925, 0, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(4.35, 0.40, 1.32), creamCapMat, 0, 4.00, 0, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(3.25, 2.85, 0.18), maroonStoneMat, 0, 2.02, 0.48, 0, 0, 0, 1, 1, 1, wingBay);
      // Outer end stepped cream stone pilaster pier
      addStatic(new THREE.BoxGeometry(1.15, 4.25, 1.25), creamStoneMat, side * 2.05, 2.125, 0.05, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(1.38, 0.36, 1.48), creamCapMat, side * 2.05, 4.40, 0.05, 0, 0, 0, 1, 1, 1, wingBay);
    }
    // Inner pair of tall stepped pilasters flanking the center plaque
    for (const side of [-1, 1]) {
      addStatic(new THREE.BoxGeometry(0.95, 5.15, 1.38), creamStoneMat, side * 3.55, 2.575, 0.06, 0, 0, 0, 1, 1, 1, monG);
      addStatic(new THREE.BoxGeometry(1.18, 0.38, 1.62), creamCapMat, side * 3.55, 5.28, 0.06, 0, 0, 0, 1, 1, 1, monG);
    }
    // Grounded curved stone curb & lush ornamental tropical landscaping hedge hugging monument base
    addStatic(new THREE.BoxGeometry(15.2, 0.52, 2.6), curbConcreteMat, 0, 0.26, 0.85, 0, 0, 0, 1, 1, 1, monG);
    addAoPad(-210.5, streetY + 0.032, -13.0, 16.5, 4.8, 0.44);

    // Ornamental shrubs flanking monument base & rising green slope behind monument
    const monShrubs = [
      [-216.2, -9.8, 1.25, foliageLushMat],
      [-213.4, -10.4, 1.15, foliageWarmMat],
      [-210.0, -10.8, 1.10, foliageLushMat],
      [-206.5, -11.6, 1.25, foliageLushMat],
      [-203.2, -13.2, 1.45, foliageWarmMat]
    ];
    for (const [sx, sz, sc, mat] of monShrubs) {
      addShrubCluster(sx, streetY, sz, sc, mat);
    }
    // Lush roadside trees framing behind the monument right toward the 1UE pylon base
    addBotanicalTree(-202.5, streetY, -18.5, 1.45, foliageLushMat, 2.6);
    addBotanicalTree(-199.5, streetY, -28.0, 1.55, foliageLushMat, 2.8);
  }

  // --------------------------------------------------------------------------
  // LAYER 6: LEBUH BANDAR UTAMA MULTI-LANE SIGNALIZED INTERSECTION,
  //          YELLOW-HATCHED BOX JUNCTION, BOTTOM-LEFT ZEBRA CROSSING,
  //          TRAFFIC SIGNALS, 16 SCULPTED MALAYSIAN CARS & FOREGROUND FOLIAGE
  // --------------------------------------------------------------------------
  {
    // A. Main Sunlit Multi-Lane Signalized Intersection Pad (with yellow-hatched box junction!)
    addStatic(new THREE.PlaneGeometry(54.0, 50.0), asphaltMainMat, -229.5, streetY + 0.015, 12.5, -Math.PI * 0.5, 0, 0.32);

    // Connecting wide highway avenues:
    //  - Receding Lebuh Bandar Utama highway curving away beneath the viaduct toward far-right (sx ~ 52..74%)
    addStatic(new THREE.PlaneGeometry(24.0, 72.0), asphaltPlainMat, -214.0, streetY + 0.008, -28.0, -Math.PI * 0.5, 0, -0.56);
    //  - Left feeder boulevard passing under the viaduct toward PJ
    addStatic(new THREE.PlaneGeometry(66.0, 26.0), asphaltShadeMat, -264.0, streetY + 0.005, 14.0, -Math.PI * 0.5, 0, 0.32);
    //  - Right-side 1UE entrance service driveway (visible at sx ~ 86..100%, sy ~ 18..28%!)
    addStatic(new THREE.PlaneGeometry(36.0, 24.0), asphaltPlainMat, -206.0, streetY + 0.010, 19.5, -Math.PI * 0.5, 0, 0.32);

    // Crisp white lane dividers along receding highway under viaduct
    const laneStripGeo = new THREE.PlaneGeometry(0.24, 3.4);
    const laneWhiteMat = new THREE.MeshBasicMaterial({ color: '#e8ecef' });
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      const lx = -221.0 + t * 18.0;
      const lz = -6.0 - t * 34.0;
      addStatic(laneStripGeo, laneWhiteMat, lx, streetY + 0.032, lz, -Math.PI * 0.5, 0, -0.52);
    }

    // B. Bottom-Left Bold White Diagonal Zebra Pedestrian Crossing + Safety Island + Cyclist!
    addStatic(new THREE.PlaneGeometry(11.5, 4.2), zebraMat, -239.2, streetY + 0.036, 20.8, -Math.PI * 0.5, 0, 0.72);
    // Raised concrete pedestrian refuge island + curved galvanized steel crash barrier at bottom-left
    const islG = new THREE.Group();
    islG.position.set(-235.2, streetY, 19.4);
    islG.rotation.set(0, 0.45, 0);
    group.add(islG);
    addStatic(new THREE.BoxGeometry(5.6, 0.28, 1.9), curbConcreteMat, 0, 0.14, 0, 0, 0, 0, 1, 1, 1, islG);
    addStatic(new THREE.BoxGeometry(5.2, 0.34, 0.14), steelGalvMat, 0, 0.72, 0.72, 0, 0, 0, 1, 1, 1, islG);
    for (const px of [-2.2, 0, 2.2]) {
      addStatic(new THREE.BoxGeometry(0.14, 0.92, 0.14), steelDarkMat, px, 0.46, 0.72, 0, 0, 0, 1, 1, 1, islG);
    }

    // Sculpted small pedestrian/cyclist in bright cyan shirt crossing bottom-left zebra (matches turn_000_00002s.jpg!)
    const cycG = new THREE.Group();
    cycG.position.set(-240.0, streetY, 21.4);
    cycG.rotation.set(0, 0.35, 0);
    group.add(cycG);
    const cyanShirtMat = new THREE.MeshStandardMaterial({ color: '#1ea7d8', roughness: 0.65 });
    const darkPantsMat = new THREE.MeshStandardMaterial({ color: '#272c35', roughness: 0.80 });
    const skinMat = new THREE.MeshStandardMaterial({ color: '#cfa080', roughness: 0.72 });
    addStatic(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 8), steelDarkMat, 0, 0.24, 0.48, 0, 0, Math.PI * 0.5, 1, 1, 1, cycG);
    addStatic(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 8), steelDarkMat, 0, 0.24, -0.48, 0, 0, Math.PI * 0.5, 1, 1, 1, cycG);
    addStatic(new THREE.BoxGeometry(0.36, 0.52, 0.24), cyanShirtMat, 0, 1.12, 0, 0, 0, 0, 1, 1, 1, cycG);
    addStatic(new THREE.BoxGeometry(0.30, 0.56, 0.24), darkPantsMat, 0, 0.62, 0, 0, 0, 0, 1, 1, 1, cycG);
    addStatic(new THREE.SphereGeometry(0.13, 8, 8), skinMat, 0, 1.52, 0, 0, 0, 0, 1, 1, 1, cycG);
    addAoPad(-240.0, streetY + 0.038, 21.4, 1.3, 1.6, 0.35);

    // C. Malaysian Black-and-White Striped Traffic Signal Poles & Yellow Diamond Warning Signs!
    const signalPoleGeo = new THREE.CylinderGeometry(0.11, 0.14, 4.4, 8);
    const signalBaseGeo = new THREE.CylinderGeometry(0.36, 0.42, 0.72, 8);
    const signalHeadGeo = new THREE.BoxGeometry(0.46, 1.28, 0.36);
    const signalVisorGeo = new THREE.BoxGeometry(0.44, 0.12, 0.26);
    const signalLensGeo = new THREE.SphereGeometry(0.10, 6, 6);
    const yellowBaseMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.52 });

    function addTrafficSignal(x, z, ry, isRed, hasDoubleHead, hasDiamond) {
      const sg = new THREE.Group();
      sg.position.set(x, streetY, z);
      sg.rotation.set(0, ry, 0);
      group.add(sg);
      addStatic(signalBaseGeo, yellowBaseMat, 0, 0.36, 0, 0, 0, 0, 1, 1, 1, sg);
      addStatic(signalPoleGeo, stripedPoleMat, 0, 2.55, 0, 0, 0, 0, 1, 1, 1, sg);
      const heads = hasDoubleHead ? [-0.30, 0.30] : [0];
      for (const hx of heads) {
        addStatic(signalHeadGeo, steelDarkMat, hx, 4.25, 0, 0, 0, 0, 1, 1, 1, sg);
        for (const ly of [4.62, 4.25, 3.88]) {
          addStatic(signalVisorGeo, steelDarkMat, hx, ly + 0.11, 0.24, 0.18, 0, 0, 1, 1, 1, sg);
        }
        addStatic(signalLensGeo, isRed ? sigRedMat : sigGreenMat, hx, isRed ? 4.62 : 3.88, 0.18, 0, 0, 0, 1, 1, 1, sg);
      }
      if (hasDiamond) {
        // Twin yellow Malaysian diamond warning signs on companion steel post
        addStatic(new THREE.CylinderGeometry(0.05, 0.06, 2.8, 6), steelGalvMat, 1.35, 1.4, -0.25, 0, 0, 0, 1, 1, 1, sg);
        addStatic(new THREE.PlaneGeometry(0.68, 0.68), diamondSignMat, 1.35, 2.38, -0.18, 0, 0, Math.PI * 0.25, 1, 1, 1, sg);
        addStatic(new THREE.PlaneGeometry(0.56, 0.56), diamondSignMat, 1.35, 1.48, -0.18, 0, 0, Math.PI * 0.25, 1, 1, 1, sg);
      }
      addAoPad(x, streetY + 0.036, z, 1.4, 1.4, 0);
    }

    // Near-left twin signals on concrete island (sx ~ 18..24%, sy ~ 15..28%)
    addTrafficSignal(-236.4, 19.6, 0.35, true, false, false);
    addTrafficSignal(-234.6, 18.8, 0.35, true, false, true);
    // Mid-center island traffic signal pole (sx ~ 37..40%, sy ~ 26..36%)
    addTrafficSignal(-230.6, 8.8, 0.42, true, true, false);
    // Far shadowed under-viaduct signal pole (sx ~ 34.5%)
    addTrafficSignal(-239.0, -6.5, 0.32, false, false, false);

    // Tall slim galvanized streetlamp post rising beside foreground island
    addStatic(new THREE.CylinderGeometry(0.08, 0.13, 10.2, 6), steelGalvMat, -236.8, 5.1, 17.5);

    // D. 16 Sculpted Multi-Part 3D Malaysian Vehicles (Perodua Myvi/Bezza/Alza, Honda City, Proton X50)
    //    Built using 3 extruded beveled aerodynamic vehicle silhouettes (Sedan, Hatchback, SUV/MPV)
    //    with sloped hoods, angled windshields, recessed wheel wells, chrome grilles, lamps & AO shadows!
    function createVehicleBodyGeo(profilePts, width) {
      const sh = new THREE.Shape();
      sh.moveTo(profilePts[0][0], profilePts[0][1]);
      for (let i = 1; i < profilePts.length; i++) {
        sh.lineTo(profilePts[i][0], profilePts[i][1]);
      }
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: width,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 1
      });
      // Extrude runs along +Z; rotate so profile X -> local Z (length) and depth -> local X (width)
      geo.translate(0, 0, -width * 0.5);
      geo.rotateY(-Math.PI * 0.5);
      geo.computeVertexNormals();
      return geo;
    }

    // Profile 0: Modern Malaysian Sedan (Honda City / BMW 3 / Bezza) — len 4.55m
    const sedanGeo = createVehicleBodyGeo([
      [-2.25, 0.28], [2.25, 0.28], [2.28, 0.72], [2.05, 0.90],
      [1.08, 0.96], [0.46, 1.44], [-0.92, 1.44], [-1.58, 0.98],
      [-2.20, 0.92], [-2.28, 0.52]
    ], 1.72);

    // Profile 1: Malaysian Compact Hatchback (Perodua Myvi / Axia) — len 3.95m
    const hatchGeo = createVehicleBodyGeo([
      [-1.95, 0.28], [1.95, 0.28], [1.98, 0.74], [1.75, 0.94],
      [0.92, 0.99], [0.35, 1.50], [-1.22, 1.50], [-1.85, 1.04],
      [-1.98, 0.62]
    ], 1.68);

    // Profile 2: Malaysian MPV / SUV (Perodua Alza / Proton X50 / Toyota Innova) — len 4.50m
    const mpvGeo = createVehicleBodyGeo([
      [-2.22, 0.30], [2.22, 0.30], [2.26, 0.82], [2.02, 1.04],
      [1.15, 1.08], [0.58, 1.66], [-1.55, 1.66], [-2.12, 1.18],
      [-2.24, 0.68]
    ], 1.76);

    const carGlassMat = new THREE.MeshStandardMaterial({ color: '#1b2430', roughness: 0.14, metalness: 0.65 });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#171a1f', roughness: 0.88, metalness: 0.06 });
    const rimMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.26, metalness: 0.82 });
    const tireGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 7);
    const rimGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.24, 6);
    const winSideSedanGeo = new THREE.BoxGeometry(1.78, 0.42, 2.15);
    const winSideMpvGeo = new THREE.BoxGeometry(1.82, 0.48, 2.65);
    const grilleGeo = new THREE.BoxGeometry(1.18, 0.24, 0.08);
    const lampPairGeo = new THREE.BoxGeometry(1.48, 0.15, 0.08);

    const paintCache = new Map();
    function getPaintMat(hex) {
      if (!paintCache.has(hex)) {
        paintCache.set(hex, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.24, metalness: 0.56 }));
      }
      return paintCache.get(hex);
    }

    function addSculptedCar(x, z, ry, hex, typeIdx, sc = 1.0) {
      const cg = new THREE.Group();
      cg.position.set(x, streetY, z);
      cg.rotation.set(0, ry, 0);
      if (sc !== 1.0) cg.scale.set(sc, sc, sc);
      group.add(cg);

      const bodyGeo = typeIdx === 0 ? sedanGeo : typeIdx === 1 ? hatchGeo : mpvGeo;
      const halfL = typeIdx === 1 ? 1.95 : 2.22;
      const wheelZ = typeIdx === 1 ? 1.22 : 1.38;

      addStatic(bodyGeo, getPaintMat(hex), 0, 0, 0, 0, 0, 0, 1, 1, 1, cg);
      // Recessed dark tinted cabin glass band
      addStatic(
        typeIdx === 2 ? winSideMpvGeo : winSideSedanGeo,
        carGlassMat,
        0,
        typeIdx === 2 ? 1.34 : 1.18,
        typeIdx === 2 ? -0.22 : -0.18,
        0,
        0,
        0,
        1,
        1,
        1,
        cg
      );
      // Front grille + glowing headlights (+Z = front) & rear crimson brake lights (-Z = rear)
      addStatic(grilleGeo, steelDarkMat, 0, 0.56, halfL + 0.04, 0, 0, 0, 1, 1, 1, cg);
      addStatic(lampPairGeo, headlightMat, 0, 0.68, halfL + 0.05, 0, 0, 0, 1, 1, 1, cg);
      addStatic(lampPairGeo, taillightMat, 0, 0.74, -halfL - 0.05, 0, 0, 0, 1, 1, 1, cg);

      // 4 sculpted tires + silver alloy rims
      for (const wx of [-0.84, 0.84]) {
        for (const wz of [-wheelZ, wheelZ]) {
          addStatic(tireGeo, tireMat, wx, 0.32, wz, 0, 0, Math.PI * 0.5, 1, 1, 1, cg);
          addStatic(rimGeo, rimMat, wx, 0.32, wz, 0, 0, Math.PI * 0.5, 1, 1, 1, cg);
        }
      }
      // Grounded soft radial AO shadow pad underneath chassis (zero floating!)
      addAoPad(x, streetY + 0.038, z, 2.45 * sc, 5.1 * sc, ry);
    }

    // Authentic Malaysian car choreography matching turn_000_00002s.jpg!
    const vehicles = [
      // Foreground crossing cluster (sx ~ 36..54%, sy ~ 16..28%)
      [-226.4, 11.4, -1.35, '#cfc9bc', 0, 1.0],   // Champagne-silver Honda/BMW sedan (hero foreground!)
      [-227.6, 8.6, -1.28, '#f1f4f6', 2, 1.0],    // Pearl-white Perodua Alza MPV behind it
      [-222.2, 9.2, -1.35, '#f5f7f9', 1, 0.96],   // Pearl-white hatchback to right
      [-229.0, 5.8, -1.18, '#8a2232', 0, 0.98],   // Burgundy-red sedan turning behind MPV
      [-232.0, 17.5, -1.25, '#252930', 0, 1.0],   // Dark metallic sedan crossing bottom foreground

      // Midground turning traffic queue emerging under viaduct (sx ~ 40..58%, sy ~ 34..43%)
      [-232.0, -3.2, -0.52, '#c8202f', 1, 0.98],  // Crimson-red Perodua Myvi
      [-231.0, -7.2, -0.46, '#a61c2c', 2, 0.98],  // Dark-red SUV
      [-234.5, -2.5, -0.45, '#22262c', 1, 0.96],  // Gloss-black compact car
      [-227.8, -5.0, -0.42, '#eef2f5', 0, 0.96],  // Pearl-white Bezza
      [-225.6, -8.8, -0.48, '#e2e6ea', 2, 0.98],  // Silver-white MPV
      [-222.5, -4.4, -0.35, '#596068', 1, 0.96],  // Metallic-grey Axia turning right
      [-224.2, -12.4, -0.55, '#d8dde2', 2, 0.96], // Silver MPV

      // Far receding highway stream under viaduct past Pier 1 & Monument (sx ~ 61..72%, sy ~ 44..50%)
      [-216.5, -21.5, -0.56, '#f1f5f9', 0, 0.92],
      [-212.0, -29.0, -0.56, '#334155', 2, 0.92],
      [-207.8, -36.5, -0.56, '#e2e8f0', 1, 0.90],

      // Right-side 1UE service road silver sedan (sx ~ 90..95%, sy ~ 16..20%, strictly x < -195!)
      [-198.6, 5.0, -1.22, '#d5dade', 0, 0.98]
    ];
    for (const [cx, cz, ry, hex, tIdx, sc] of vehicles) {
      addSculptedCar(cx, cz, ry, hex, tIdx, sc);
    }

    // E. Crisp Galvanized Silver Pedestrian Guardrail Fence along Right Sidewalk (sx ~ 68..100%, sy ~ 25..31%)
    const railG = new THREE.Group();
    railG.position.set(-207.5, streetY + 3.2, 11.4);
    railG.rotation.set(0, 0.32, 0);
    group.add(railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.55, 0.45), curbConcreteMat, 0, 0.28, 0, 0, 0, 0, 1, 1, 1, railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.08, 0.08), steelGalvMat, 0, 1.38, 0, 0, 0, 0, 1, 1, 1, railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.06, 0.06), steelGalvMat, 0, 0.92, 0, 0, 0, 0, 1, 1, 1, railG);
    for (let rx = -7.5; rx <= 7.5; rx += 1.5) {
      addStatic(new THREE.BoxGeometry(0.06, 0.96, 0.06), steelGalvMat, rx, 0.94, 0, 0, 0, 0, 1, 1, 1, railG);
    }

    // F. Natural Multi-Layered Tropical Foreground Trees framing Bottom-Right (sx ~ 48..100%, sy ~ 0..32%)
    //    Includes rich jungle-green, sunlit olive-gold & distinctive reddish-burgundy Syzygium crown!
    const fgTrees = [
      [-216.2, streetY, 20.6, 1.48, foliageLushMat, 3.6],
      [-213.4, streetY, 19.2, 1.56, foliageWarmMat, 4.0],
      [-211.0, streetY, 21.8, 1.48, foliageLushMat, 3.2],
      [-207.2, streetY, 17.2, 1.52, foliageRedMat, 4.2],   // Iconic reddish-bronze right foreground tree!
      [-204.0, streetY, 21.2, 1.45, foliageLushMat, 3.5],
      [-221.2, streetY, 24.4, 1.15, foliageWarmMat, 2.2]   // Low foreground shrub edge bottom-center
    ];
    for (const [tx, ty, tz, sc, mat, th] of fgTrees) {
      addBotanicalTree(tx, ty, tz, sc, mat, th);
    }
  }

  // Smooth subtle live glide keeping the 4-car Kajang Line MRT train cleanly framed on the viaduct
  function update(_dt, elapsed) {
    if (mrtTrainGroup) {
      // At t=0..3s starts dead-on at the iconic turn_000_00002s.jpg hero spot (sx ~ 66.5%),
      // then glides gently back and forth along the viaduct approach!
      const sway = Math.sin(elapsed * 0.22) * 3.8;
      mrtTrainGroup.position.z = mrtBaseZ - sway;
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
