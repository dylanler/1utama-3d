// ============================================================================
// STAGE 3 FIDELITY MODULE: sys-indoor-architecture
// Mall-Wide Indoor Architectural Views, Ceilings, Floors, Columns, Balconies,
// Concourse Planters & Calibrated Ambient Lighting (2025 Walkthrough Verified)
// ============================================================================

export function build(ctx) {
  const { THREE, FLOORS, BOUNDS, group } = ctx;

  // --------------------------------------------------------------------------
  // 1. PROCEDURAL CANVAS TEXTURES (<= 512px FOR VRAM & 60 FPS)
  // --------------------------------------------------------------------------
  function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1, isColor = true) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // 1A. 1 Utama E (1UE) Bright Glossy Off-White Porcelain w/ 45° Multicolor Diamond Corner Inlays
  const ueDiamondFloorTex = makeCanvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#f4f1ea';
    g.fillRect(0, 0, w, h);
    const step = 128;
    const accents = ['#b94a3e', '#d4a843', '#5b7fa6', '#6b7280'];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const alt = ((x / step) + (y / step)) % 2 === 0;
        g.fillStyle = alt ? '#f5f2eb' : '#efebe2';
        g.fillRect(x + 2, y + 2, step - 4, step - 4);
        // Subtle porcelain veining
        g.strokeStyle = 'rgba(180,174,162,0.16)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(x + 12, y + 28);
        g.quadraticCurveTo(x + step * 0.5, y + step * 0.45, x + step - 14, y + step - 22);
        g.stroke();
        // Grout line
        g.strokeStyle = '#d4cec2';
        g.lineWidth = 2;
        g.strokeRect(x, y, step, step);
      }
    }
    // Rotated 45° diamond accent tiles at tile intersections
    let idx = 0;
    for (let y = 0; y <= h; y += step) {
      for (let x = 0; x <= w; x += step) {
        if (((x / step) + (y / step)) % 2 === 0) {
          g.save();
          g.translate(x, y);
          g.rotate(Math.PI / 4);
          g.fillStyle = accents[idx % accents.length];
          g.fillRect(-11, -11, 22, 22);
          g.strokeStyle = '#ffffff';
          g.lineWidth = 1.5;
          g.strokeRect(-11, -11, 22, 22);
          g.restore();
          idx++;
        }
      }
    }
  }, 0.22, 0.22);

  // 1B. GF Promenade Retro Glossy Terracotta-Brown Diagonal Diamond Lozenges w/ Aggregate Borders
  const promTerracottaTex = makeCanvasTex(512, 512, (g, w, h) => {
    // Speckled beige-grey aggregate border base
    g.fillStyle = '#a8a293';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      const rx = (i * 73) % w;
      const ry = (i * 137) % h;
      g.fillStyle = i % 3 === 0 ? 'rgba(72,68,60,0.28)' : 'rgba(235,230,218,0.32)';
      g.fillRect(rx, ry, 2.5, 2.5);
    }
    // Large diagonal terracotta-brown lozenge tiles
    const cell = 256;
    for (let cy = 0; cy < h; cy += cell) {
      for (let cx = 0; cx < w; cx += cell) {
        g.save();
        g.translate(cx + cell * 0.5, cy + cell * 0.5);
        g.rotate(Math.PI / 4);
        g.fillStyle = '#9b6d5a';
        g.fillRect(-74, -74, 148, 148);
        // Inner 2x2 terracotta sub-tiles
        g.strokeStyle = '#7e5544';
        g.lineWidth = 3;
        g.strokeRect(-74, -74, 148, 148);
        g.beginPath();
        g.moveTo(0, -74);
        g.lineTo(0, 74);
        g.moveTo(-74, 0);
        g.lineTo(74, 0);
        g.stroke();
        // Cream stone framing band
        g.strokeStyle = '#e5ded0';
        g.lineWidth = 6;
        g.strokeRect(-82, -82, 164, 164);
        g.restore();
      }
    }
  }, 0.20, 0.20);

  // 1C. Rainforest-West / LG Promenade / Highstreet Transverse Striped Brick-Bond Runner Tiles
  const stripedRunnerTex = makeCanvasTex(512, 512, (g, w, h) => {
    const rows = 16;
    const rh = h / rows;
    const palette = ['#f1f3f5', '#cfd4dc', '#646b75', '#e5e7eb', '#9aa2ae', '#f4f4f2', '#4f5660', '#dce0e6'];
    for (let r = 0; r < rows; r++) {
      const base = palette[r % palette.length];
      g.fillStyle = base;
      g.fillRect(0, r * rh, w, rh);
      const cols = 4;
      const cw = w / cols;
      const offset = (r % 2) * (cw * 0.5);
      g.strokeStyle = 'rgba(40,45,52,0.22)';
      g.lineWidth = 2;
      for (let c = -1; c <= cols; c++) {
        g.strokeRect(c * cw + offset, r * rh, cw, rh);
      }
    }
  }, 0.28, 0.28);

  // 1D. 1F Highstreet Warm Taupe & Cream Horizontal-Striped Mosaic Runner
  const highstreetRunnerTex = makeCanvasTex(512, 512, (g, w, h) => {
    const rows = 16;
    const rh = h / rows;
    const cols = ['#ece7dd', '#b6aba0', '#ded7cb', '#8d8378', '#f0ece4', '#c5bbb0'];
    for (let r = 0; r < rows; r++) {
      g.fillStyle = cols[r % cols.length];
      g.fillRect(0, r * rh, w, rh);
      g.fillStyle = 'rgba(0,0,0,0.08)';
      g.fillRect(0, r * rh, w, 2);
    }
  }, 0.25, 0.25);

  // 1E. Old Wing White Open-Cell Egg-Crate Return-Air Louver Soffit Texture
  const eggCrateTex = makeCanvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#3a3f47';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f2f0ea';
    g.lineWidth = 4;
    const step = 16;
    for (let i = 0; i <= w; i += step) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, h);
      g.moveTo(0, i);
      g.lineTo(w, i);
      g.stroke();
    }
  }, 14, 1);

  // 1F. Old Wing Centre Court Vaulted End-Wall Compass-Rose Stained-Glass Oculus
  const oculusTex = makeCanvasTex(512, 512, (g, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    g.clearRect(0, 0, w, h);
    // Outer white frame ring
    g.beginPath();
    g.arc(cx, cy, 246, 0, Math.PI * 2);
    g.fillStyle = '#e8e4dc';
    g.fill();
    // Stained-glass sky-blue background
    g.beginPath();
    g.arc(cx, cy, 224, 0, Math.PI * 2);
    g.fillStyle = '#2b6cb0';
    g.fill();
    // 8-point compass rose (red, yellow, white stained-glass segments)
    const segColors = ['#dc2626', '#facc15', '#38bdf8', '#f59e0b'];
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = ((i + 0.5) / 8) * Math.PI * 2;
      const a2 = ((i + 1) / 8) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a0) * 218, cy + Math.sin(a0) * 218);
      g.lineTo(cx + Math.cos(a1) * 112, cy + Math.sin(a1) * 112);
      g.closePath();
      g.fillStyle = segColors[i % segColors.length];
      g.fill();
      g.strokeStyle = '#1f2937';
      g.lineWidth = 4;
      g.stroke();

      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a1) * 112, cy + Math.sin(a1) * 112);
      g.lineTo(cx + Math.cos(a2) * 218, cy + Math.sin(a2) * 218);
      g.closePath();
      g.fillStyle = '#fef3c7';
      g.fill();
      g.stroke();
    }
    // Inner golden sun medallion
    g.beginPath();
    g.arc(cx, cy, 54, 0, Math.PI * 2);
    g.fillStyle = '#fbbf24';
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 6;
    g.stroke();
    // Concentric mullions
    g.strokeStyle = '#1f2937';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(cx, cy, 138, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, 224, 0, Math.PI * 2);
    g.stroke();
  }, 1, 1);

  // 1G. Old Wing West ONESHOP.COM.MY Polka-Dot Column Wrap Texture
  const oneshopWrapTex = makeCanvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#f59e0b';
    g.fillRect(0, 0, w, h);
    // Warm orange-terracotta polka dots
    const dotColors = ['#ea580c', '#b45309', '#fef08a', '#c2410c', '#fde047'];
    for (let i = 0; i < 64; i++) {
      const dx = ((i * 89) % w);
      const dy = ((i * 61) % h);
      const r = 10 + (i % 4) * 7;
      g.fillStyle = dotColors[i % dotColors.length];
      g.beginPath();
      g.arc(dx, dy, r, 0, Math.PI * 2);
      g.fill();
    }
    // Crisp white center band (2 faces around cylinder)
    for (const bx of [20, 276]) {
      g.fillStyle = '#ffffff';
      g.fillRect(bx, 166, 216, 178);
      g.strokeStyle = '#c2410c';
      g.lineWidth = 4;
      g.strokeRect(bx + 4, 170, 208, 170);
      g.fillStyle = '#b91c1c';
      g.font = 'bold 26px sans-serif';
      g.textAlign = 'center';
      g.fillText('ONESHOP', bx + 108, 226);
      g.fillStyle = '#1f2937';
      g.font = 'bold 16px sans-serif';
      g.fillText('ONESHOP.COM.MY', bx + 108, 258);
      g.fillStyle = '#6b7280';
      g.font = '13px sans-serif';
      g.fillText('SHOP 1 UTAMA ONLINE', bx + 108, 284);
      // Red ONE CARD pill
      g.fillStyle = '#dc2626';
      g.fillRect(bx + 54, 298, 108, 28);
      g.fillStyle = '#ffffff';
      g.font = 'bold 14px sans-serif';
      g.fillText('ONE CARD', bx + 108, 317);
    }
  }, 1, 1);

  // 1H. 3F TGV Escalator Void Laser-Cut Geometric Lattice Panel Texture
  const tgvLatticeTex = makeCanvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#2d1a1a';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f8f6f2';
    g.lineWidth = 8;
    const step = 64;
    for (let y = 0; y <= h; y += step) {
      for (let x = 0; x <= w; x += step) {
        g.beginPath();
        g.arc(x, y, 26, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.moveTo(x - 32, y);
        g.lineTo(x + 32, y);
        g.moveTo(x, y - 32);
        g.lineTo(x, y + 32);
        g.stroke();
      }
    }
  }, 4, 2);

  // --------------------------------------------------------------------------
  // 2. SHARED PBR MATERIALS (MINIMAL DRAW CALLS VIA BATCHING)
  // --------------------------------------------------------------------------
  const ueDiamondFloorMat = new THREE.MeshStandardMaterial({
    map: ueDiamondFloorTex,
    roughness: 0.22,
    metalness: 0.05,
    envMapIntensity: 0.72,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const promTerracottaMat = new THREE.MeshStandardMaterial({
    map: promTerracottaTex,
    roughness: 0.26,
    metalness: 0.04,
    envMapIntensity: 0.65,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const stripedRunnerMat = new THREE.MeshStandardMaterial({
    map: stripedRunnerTex,
    roughness: 0.36,
    metalness: 0.04,
    envMapIntensity: 0.50,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const highstreetRunnerMat = new THREE.MeshStandardMaterial({
    map: highstreetRunnerTex,
    roughness: 0.34,
    metalness: 0.04,
    envMapIntensity: 0.52,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const ovalRimTaupeMat = new THREE.MeshStandardMaterial({
    color: '#78716c',
    roughness: 0.28,
    metalness: 0.06,
    envMapIntensity: 0.62,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const oldWingRedLineMat = new THREE.MeshStandardMaterial({
    color: '#b8432b',
    roughness: 0.32,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const whiteGypsumMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.56, metalness: 0.04 });
  const satinWhiteMat = new THREE.MeshStandardMaterial({ color: '#eef0f3', roughness: 0.38, metalness: 0.12 });
  const darkPlenumMat = new THREE.MeshStandardMaterial({ color: '#1f242c', roughness: 0.76, metalness: 0.20 });
  const darkSoffitLouverMat = new THREE.MeshStandardMaterial({ color: '#4c525c', roughness: 0.48, metalness: 0.35 });
  const slateMedallionMat = new THREE.MeshStandardMaterial({ color: '#6b7796', roughness: 0.52, metalness: 0.12 });
  const honeyWoodMat = new THREE.MeshStandardMaterial({ color: '#b48d56', roughness: 0.48, metalness: 0.08 });
  const medOakMat = new THREE.MeshStandardMaterial({ color: '#9c6b3f', roughness: 0.46, metalness: 0.08 });
  const walnutWoodMat = new THREE.MeshStandardMaterial({ color: '#4d3524', roughness: 0.52, metalness: 0.06 });
  const rfWoodSlatMat = new THREE.MeshStandardMaterial({ color: '#7d5a3b', roughness: 0.50, metalness: 0.06 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd7e0', roughness: 0.20, metalness: 0.88, envMapIntensity: 0.95 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: '#242932', roughness: 0.36, metalness: 0.74 });
  const pastelPinkWoodMat = new THREE.MeshStandardMaterial({ color: '#e8b4be', roughness: 0.52, metalness: 0.04 });
  const creamPlanterMat = new THREE.MeshStandardMaterial({ color: '#f0ece4', roughness: 0.42, metalness: 0.05 });
  const foliageDeepMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.68, metalness: 0.02 });
  const foliageBrightMat = new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.64, metalness: 0.02 });
  const soilMat = new THREE.MeshStandardMaterial({ color: '#2e2218', roughness: 0.94 });

  // Emissive / LED materials (strictly calibrated below bloom whiteout)
  const warmLedCoveMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.22, 0.92, 0.50) });
  const crispWhiteLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.32, 1.35, 1.40) });
  const globePendantMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff4d6',
    emissiveIntensity: 1.15,
    roughness: 0.18,
    metalness: 0.02
  });
  const ovalBacklitMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff7e0',
    emissiveIntensity: 0.68,
    roughness: 0.22,
    side: THREE.DoubleSide
  });

  // Highstreet 3-tier dusty-rose/mauve/burgundy column band materials
  const hsRoseMats = [
    new THREE.MeshStandardMaterial({ color: '#c98290', roughness: 0.44, metalness: 0.08 }),
    new THREE.MeshStandardMaterial({ color: '#ab5566', roughness: 0.44, metalness: 0.08 }),
    new THREE.MeshStandardMaterial({ color: '#7e3647', roughness: 0.44, metalness: 0.08 })
  ];
  // 1UE GF Rainbow Wave Baffle materials
  const ueWaveMats = [
    new THREE.MeshStandardMaterial({ color: '#c83e2b', roughness: 0.42, metalness: 0.10 }),
    new THREE.MeshStandardMaterial({ color: '#e06c28', roughness: 0.42, metalness: 0.10 }),
    new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.42, metalness: 0.10 }),
    new THREE.MeshStandardMaterial({ color: '#2b4b8c', roughness: 0.42, metalness: 0.10 }),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.42, metalness: 0.10 })
  ];

  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: eggCrateTex,
    roughness: 0.62,
    metalness: 0.12
  });
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fff4d4',
    emissiveMap: oculusTex,
    emissiveIntensity: 0.65,
    transparent: true,
    roughness: 0.24,
    side: THREE.DoubleSide
  });
  const oneshopWrapMat = new THREE.MeshStandardMaterial({
    map: oneshopWrapTex,
    roughness: 0.34,
    metalness: 0.08
  });
  const tgvLatticeMat = new THREE.MeshStandardMaterial({
    map: tgvLatticeTex,
    emissive: '#d9532f',
    emissiveIntensity: 0.38,
    roughness: 0.45,
    metalness: 0.10
  });

  // Helper: 2D rect shape & path in mall (x, -z) ShapeGeometry convention
  function rectShape(xMin, xMax, zMin, zMax) {
    const s = new THREE.Shape();
    s.moveTo(xMin, -zMin);
    s.lineTo(xMax, -zMin);
    s.lineTo(xMax, -zMax);
    s.lineTo(xMin, -zMax);
    s.closePath();
    return s;
  }
  function rectHole(xMin, xMax, zMin, zMax) {
    const p = new THREE.Path();
    p.moveTo(xMin, -zMin);
    p.lineTo(xMax, -zMin);
    p.lineTo(xMax, -zMax);
    p.lineTo(xMin, -zMax);
    p.closePath();
    return p;
  }
  function addFlatFloorInlay(shape, y, mat) {
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.receiveShadow = true;
    m.castShadow = false;
    group.add(m);
    return m;
  }

  // ==========================================================================
  // SECTION A: ZONE-SPECIFIC FLOOR INLAYS
  // ==========================================================================

  // A1. 1 Utama E (1UE) GF, 1F, 2F Bright Porcelain w/ Multicolor Diamond Inlays
  for (const fIdx of [1, 2, 3]) {
    const fy = FLOORS[fIdx].y;
    const ueInlay = rectShape(-181.5, -130.8, -18.2, 18.2);
    // Punch cleanly around 1UE escalator well (x=-146.5..-136.0, z=-1.6/+1.6)
    ueInlay.holes.push(rectHole(-147.8, -134.8, -3.5, 3.5));
    // Punch cleanly around 1ue-olive-lift shaft (x=-178.4, z=14.5)
    ueInlay.holes.push(rectHole(-180.1, -176.7, 12.8, 16.2));
    addFlatFloorInlay(ueInlay, fy + 0.018, ueDiamondFloorMat);
  }

  // A2. GF Promenade Retro Terracotta Diagonal Diamond Lozenge Floor
  {
    const fy = FLOORS[1].y;
    const prInlay = rectShape(-27.6, 11.6, -9.4, 9.4);
    // Clear of Promenade central escalators (x=-16.5..-6.5, z=±1.35)
    prInlay.holes.push(rectHole(-17.8, -5.2, -3.1, 3.1));
    addFlatFloorInlay(prInlay, fy + 0.018, promTerracottaMat);
  }

  // A3. LG, 1F, 2F Rainforest-West & LG Promenade Striped Brick-Bond Runner
  for (const fIdx of [0, 2, 3]) {
    const fy = FLOORS[fIdx].y;
    const rfWest = rectShape(12.2, 21.4, -7.2, 7.2);
    if (fIdx >= 1) {
      // Clear of rainforest-garden-lift shaft (x=17.5, z=0)
      rfWest.holes.push(rectHole(15.7, 19.3, -1.8, 1.8));
    }
    addFlatFloorInlay(rfWest, fy + 0.018, stripedRunnerMat);
  }
  {
    // LG Promenade central striped runner (fIdx = 0)
    const fy = FLOORS[0].y;
    const lgProm = rectShape(-26.5, 11.5, -4.6, 4.6);
    lgProm.holes.push(rectHole(-17.8, -5.2, -3.1, 3.1));
    addFlatFloorInlay(lgProm, fy + 0.018, stripedRunnerMat);
  }

  // A4. 1F Highstreet Taupe/Cream Horizontal-Striped Mosaic Runner (N & S of void)
  {
    const fy = FLOORS[2].y;
    for (const [zMin, zMax] of [[-14.8, -8.2], [8.2, 14.8]]) {
      addFlatFloorInlay(rectShape(70.5, 99.5, zMin, zMax), fy + 0.018, highstreetRunnerMat);
    }
  }

  // A5. 1F & 2F The Oval Two-Tone Inner Taupe-Grey Porcelain Rim Inlay
  for (const fIdx of [2, 3]) {
    const fy = FLOORS[fIdx].y;
    const ov = BOUNDS.ovalVoid;
    const outerPts = [];
    for (let i = 0; i <= 56; i++) {
      // Open around East panoramic lift bridge (angle ±0.36 rad)
      const a = 0.38 + (i / 56) * (Math.PI * 2 - 0.76);
      outerPts.push(new THREE.Vector2(ov.cx + Math.cos(a) * (ov.rx + 2.65), -(ov.cz + Math.sin(a) * (ov.rz + 2.25))));
    }
    for (let i = 56; i >= 0; i--) {
      const a = 0.38 + (i / 56) * (Math.PI * 2 - 0.76);
      outerPts.push(new THREE.Vector2(ov.cx + Math.cos(a) * (ov.rx + 0.25), -(ov.cz + Math.sin(a) * (ov.rz + 0.25))));
    }
    const rimShape = new THREE.Shape(outerPts);
    addFlatFloorInlay(rimShape, fy + 0.018, ovalRimTaupeMat);
  }

  // A6. Old Wing GF, 1F, 2F Continuous Red Hairline Perimeter Accent Stripe
  {
    const longStripeGeo = new THREE.BoxGeometry(92.0, 0.008, 0.09);
    const voidLongStripeGeo = new THREE.BoxGeometry(49.2, 0.008, 0.08);
    const voidShortStripeGeo = new THREE.BoxGeometry(0.08, 0.008, 22.4);
    for (const fIdx of [1, 2, 3]) {
      const fy = FLOORS[fIdx].y + 0.022;
      for (const zEdge of [-17.8, 17.8]) {
        const s = new THREE.Mesh(longStripeGeo, oldWingRedLineMat);
        s.position.set(-78.0, fy, zEdge);
        s.castShadow = false;
        group.add(s);
      }
      if (fIdx >= 2) {
        const cc = BOUNDS.centreCourtVoid;
        const ccCX = (cc.xMin + cc.xMax) * 0.5;
        for (const zE of [cc.zMin - 0.65, cc.zMax + 0.65]) {
          const s = new THREE.Mesh(voidLongStripeGeo, oldWingRedLineMat);
          s.position.set(ccCX, fy, zE);
          s.castShadow = false;
          group.add(s);
        }
        for (const xE of [cc.xMin - 0.65, cc.xMax + 0.65]) {
          const s = new THREE.Mesh(voidShortStripeGeo, oldWingRedLineMat);
          s.position.set(xE, fy, 0);
          s.castShadow = false;
          group.add(s);
        }
      }
    }
  }

  // ==========================================================================
  // SECTION B: CEILINGS, COVES, SKYLIGHTS & LIGHTING FIXTURES
  // ==========================================================================

  // B1. 1 Utama E (1UE) GF Sinuous Rainbow Baffle Ceiling + Suspended Glowing LED Ring Chandeliers
  const animatedObjects = [];
  const ueHaloRings = [];
  {
    const fy = FLOORS[1].y; // GF = 6.0, ceiling underside at ~11.38
    const ceilY = fy + 5.06;
    const whiteSlatFullGeo = new THREE.BoxGeometry(0.14, 0.34, 16.0);
    const whiteSlatFlankGeo = new THREE.BoxGeometry(0.14, 0.34, 4.8);
    const waveSlatGeo = new THREE.BoxGeometry(0.15, 0.38, 4.4);
    const darkTrackGeo = new THREE.BoxGeometry(1.55, 0.12, 4.8);

    let idx = 0;
    for (let bx = -180.0; bx <= -132.5; bx += 1.55) {
      const inEscWell = bx >= -148.8 && bx <= -134.0;
      const waveZ = Math.sin((bx + 180.0) * 0.14) * 3.8;

      if (inEscWell) {
        for (const fz of [-5.8, 5.8]) {
          const slat = new THREE.Mesh(whiteSlatFlankGeo, whiteGypsumMat);
          slat.position.set(bx, ceilY, fz);
          slat.castShadow = false;
          group.add(slat);
        }
      } else {
        // Transverse white slatted ceiling baffle
        const wSlat = new THREE.Mesh(whiteSlatFullGeo, whiteGypsumMat);
        wSlat.position.set(bx, ceilY + 0.06, 0);
        wSlat.castShadow = false;
        group.add(wSlat);

        // Dark recessed winding plenum backing + sinuous rainbow central wave slat
        const track = new THREE.Mesh(darkTrackGeo, darkPlenumMat);
        track.position.set(bx, ceilY + 0.24, waveZ);
        track.castShadow = false;
        group.add(track);

        const cSlat = new THREE.Mesh(waveSlatGeo, ueWaveMats[idx % ueWaveMats.length]);
        cSlat.position.set(bx, ceilY - 0.06, waveZ);
        cSlat.castShadow = false;
        group.add(cSlat);
      }
      idx++;
    }

    // 3 Suspended Glowing LED Ring Chandeliers in 1UE GF (clear of escalator well x=-148..-134)
    const gfRings = [
      { x: -170.5, z: -2.2, r: 2.55, baseColor: new THREE.Color(1.45, 1.12, 0.28), phase: 0.0 },
      { x: -158.5, z: 2.6, r: 2.85, baseColor: new THREE.Color(0.32, 1.15, 1.55), phase: 2.1 },
      { x: -151.2, z: -2.8, r: 2.10, baseColor: new THREE.Color(1.38, 0.36, 1.28), phase: 4.2 }
    ];
    const rodGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.88, 6);
    for (const hr of gfRings) {
      const ringMat = new THREE.MeshBasicMaterial({ color: hr.baseColor.clone(), toneMapped: false });
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(hr.r, 0.085, 12, 56), ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.set(hr.x, fy + 4.42, hr.z);
      ringMesh.castShadow = false;
      group.add(ringMesh);
      animatedObjects.push(ringMesh);
      ueHaloRings.push({ mesh: ringMesh, mat: ringMat, base: hr.baseColor, phase: hr.phase });

      for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2 + 0.4;
        const rod = new THREE.Mesh(rodGeo, chromeMat);
        rod.position.set(hr.x + Math.cos(ka) * hr.r, fy + 4.86, hr.z + Math.sin(ka) * hr.r);
        rod.castShadow = false;
        group.add(rod);
      }
    }
  }

  // B2. Concentric Circular Ribbed Acoustic Ceiling Medallions & Frosted Globe Pendants
  //     (LG Promenade, LG/1F/2F Rainforest-West, 1F/2F Rainforest-East)
  {
    const medOuterGeo = new THREE.TorusGeometry(1.95, 0.11, 8, 36);
    const medMidGeo = new THREE.TorusGeometry(1.35, 0.09, 8, 32);
    const medInnerGeo = new THREE.TorusGeometry(0.75, 0.075, 8, 28);
    const medDiscGeo = new THREE.CylinderGeometry(2.05, 2.05, 0.08, 32);
    const dropRodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.72, 6);
    const globeGeo = new THREE.SphereGeometry(0.28, 16, 12);

    const medallionSpots = [
      // LG Promenade & Rainforest-West (fIdx = 0)
      { f: 0, x: -21.5, z: 0.0 },
      { f: 0, x: 4.5, z: 0.0 },
      { f: 0, x: 15.2, z: -4.2 },
      { f: 0, x: 15.2, z: 4.2 },
      // 1F Rainforest-West & Rainforest-East (fIdx = 2)
      { f: 2, x: 14.8, z: -5.2 },
      { f: 2, x: 14.8, z: 5.2 },
      { f: 2, x: 61.5, z: -4.8 },
      { f: 2, x: 61.5, z: 4.8 },
      // 2F Rainforest-West & Rainforest-East (fIdx = 3)
      { f: 3, x: 14.8, z: -5.2 },
      { f: 3, x: 14.8, z: 5.2 },
      { f: 3, x: 61.5, z: -4.8 },
      { f: 3, x: 61.5, z: 4.8 }
    ];

    for (const ms of medallionSpots) {
      const cy = FLOORS[ms.f].y + 5.28;
      const disc = new THREE.Mesh(medDiscGeo, slateMedallionMat);
      disc.position.set(ms.x, cy + 0.02, ms.z);
      disc.castShadow = false;
      const r1 = new THREE.Mesh(medOuterGeo, whiteGypsumMat);
      r1.rotation.x = Math.PI / 2;
      r1.position.set(ms.x, cy - 0.04, ms.z);
      const r2 = new THREE.Mesh(medMidGeo, slateMedallionMat);
      r2.rotation.x = Math.PI / 2;
      r2.position.set(ms.x, cy - 0.06, ms.z);
      const r3 = new THREE.Mesh(medInnerGeo, whiteGypsumMat);
      r3.rotation.x = Math.PI / 2;
      r3.position.set(ms.x, cy - 0.08, ms.z);
      const rod = new THREE.Mesh(dropRodGeo, chromeMat);
      rod.position.set(ms.x, cy - 0.42, ms.z);
      const globe = new THREE.Mesh(globeGeo, globePendantMat);
      globe.position.set(ms.x, cy - 0.86, ms.z);
      group.add(disc, r1, r2, r3, rod, globe);
    }
  }

  // B3. 1F Highstreet Warm Wood-Tone Concentric Oval Ceiling Coffers & Milk-Glass Globe Pendants
  {
    const cy = FLOORS[2].y + 5.26;
    const woodPadGeo = new THREE.BoxGeometry(16.0, 0.14, 4.2);
    const ovalRingGeo = new THREE.TorusGeometry(1.55, 0.085, 8, 32);
    const dropRodGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.68, 6);
    const globeGeo = new THREE.SphereGeometry(0.26, 16, 12);

    for (const cz of [-11.5, 11.5]) {
      const pad = new THREE.Mesh(woodPadGeo, honeyWoodMat);
      pad.position.set(85.0, cy, cz);
      pad.castShadow = false;
      group.add(pad);
      for (const gx of [79.5, 85.0, 90.5]) {
        const ring = new THREE.Mesh(ovalRingGeo, whiteGypsumMat);
        ring.rotation.x = Math.PI / 2;
        ring.scale.set(1.25, 0.82, 1.0);
        ring.position.set(gx, cy - 0.09, cz);
        const rod = new THREE.Mesh(dropRodGeo, chromeMat);
        rod.position.set(gx, cy - 0.42, cz);
        const globe = new THREE.Mesh(globeGeo, globePendantMat);
        globe.position.set(gx, cy - 0.84, cz);
        group.add(ring, rod, globe);
      }
    }
  }

  // B4. Old Wing GF, 1F, 2F Continuous White Egg-Crate Storefront Soffit Strips + Centre Court Track Spotlights
  {
    const eggGeo = new THREE.PlaneGeometry(92.0, 1.15);
    const trackRailGeo = new THREE.BoxGeometry(44.0, 0.06, 0.08);
    const spotHeadGeo = new THREE.CylinderGeometry(0.07, 0.085, 0.22, 8);

    for (const fIdx of [1, 2, 3]) {
      const cy = FLOORS[fIdx].y + 5.36;
      for (const zEdge of [-19.2, 19.2]) {
        const strip = new THREE.Mesh(eggGeo, eggCrateMat);
        strip.rotation.x = Math.PI / 2;
        strip.position.set(-78.0, cy, zEdge);
        strip.castShadow = false;
        group.add(strip);
      }
    }

    // Matte-black track spotlights mounted under 1F & 2F Centre Court void slab edges
    for (const fIdx of [2, 3]) {
      const railY = FLOORS[fIdx].y - 0.62;
      for (const zE of [-10.25, 10.25]) {
        const rail = new THREE.Mesh(trackRailGeo, darkSteelMat);
        rail.position.set(-74.0, railY, zE);
        rail.castShadow = false;
        group.add(rail);
        for (let sx = -94.0; sx <= -54.0; sx += 5.0) {
          const spot = new THREE.Mesh(spotHeadGeo, darkSteelMat);
          spot.position.set(sx, railY - 0.14, zE);
          spot.rotation.x = zE < 0 ? -0.45 : 0.45;
          spot.castShadow = false;
          group.add(spot);
        }
      }
    }
  }

  // B5. Old Wing Centre Court Vaulted Skylight Longitudinal Purlins & Compass-Rose Stained-Glass Oculus
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    // Longitudinal dark-steel purlins linking the curved skylight arch ribs
    const purlinGeo = new THREE.CylinderGeometry(0.065, 0.065, ccW, 8);
    for (const frac of [0.22, 0.38, 0.50, 0.62, 0.78]) {
      const a = frac * Math.PI;
      const py = 30.08 + Math.sin(a) * 10.55 * 0.36;
      const pz = Math.cos(a) * 10.55;
      const purlin = new THREE.Mesh(purlinGeo, darkSteelMat);
      purlin.rotation.z = Math.PI / 2;
      purlin.position.set(ccCX, py, pz);
      purlin.castShadow = false;
      group.add(purlin);
    }
    // Circular stained-glass compass-rose oculus at both vaulted skylight end-walls
    const oculusGeo = new THREE.CircleGeometry(1.75, 32);
    const oculusFrameGeo = new THREE.TorusGeometry(1.78, 0.10, 8, 32);
    for (const xEnd of [cc.xMin + 0.18, cc.xMax - 0.18]) {
      const oc = new THREE.Mesh(oculusGeo, oculusMat);
      oc.rotation.y = Math.PI / 2;
      oc.position.set(xEnd, 31.95, 0);
      const fr = new THREE.Mesh(oculusFrameGeo, whiteGypsumMat);
      fr.rotation.y = Math.PI / 2;
      fr.position.set(xEnd, 31.95, 0);
      group.add(oc, fr);
    }
  }

  // B6. 1F & 2F Promenade Dark-Grey Storefront Louver Soffits & Continuous Linear LED Coves
  {
    const louverGeo = new THREE.BoxGeometry(36.0, 0.08, 1.55);
    const coveLedGeo = new THREE.BoxGeometry(36.0, 0.06, 0.10);
    for (const fIdx of [2, 3]) {
      const cy = FLOORS[fIdx].y + 5.32;
      for (const zSide of [-8.2, 8.2]) {
        const luv = new THREE.Mesh(louverGeo, darkSoffitLouverMat);
        luv.position.set(-8.0, cy, zSide);
        luv.castShadow = false;
        const led = new THREE.Mesh(coveLedGeo, crispWhiteLedMat);
        led.position.set(-8.0, cy - 0.04, zSide > 0 ? zSide - 0.82 : zSide + 0.82);
        led.castShadow = false;
        group.add(luv, led);
      }
    }
  }

  // B7. 1F & 2F Oval Atrium Organic Curved White Ceiling Cove Ribbons w/ Warm Perimeter LEDs
  {
    const ov = BOUNDS.ovalVoid;
    for (const fIdx of [2, 3]) {
      const cy = FLOORS[fIdx].y + 5.26;
      const pts = [];
      const ledPts = [];
      for (let i = 0; i <= 60; i++) {
        const a = 0.36 + (i / 60) * (Math.PI * 2 - 0.72);
        const wave = 1.0 + Math.sin(a * 6.0) * 0.025;
        pts.push(new THREE.Vector3(ov.cx + Math.cos(a) * 22.8 * wave, cy, ov.cz + Math.sin(a) * 15.8 * wave));
        ledPts.push(new THREE.Vector3(ov.cx + Math.cos(a) * 22.2 * wave, cy - 0.08, ov.cz + Math.sin(a) * 15.3 * wave));
      }
      const cofferTube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false), 64, 0.24, 8, false),
        whiteGypsumMat
      );
      cofferTube.scale.set(1, 0.42, 1);
      cofferTube.position.y = cy * (1 - 0.42);
      const ledTube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledPts, false), 64, 0.055, 6, false),
        warmLedCoveMat
      );
      group.add(cofferTube, ledTube);
    }
  }

  // B8. 3F Old Wing TGV Escalator Void Laser-Cut Geometric Lattice Ceiling Panels
  {
    const cy = FLOORS[4].y + 5.32;
    const panelGeo = new THREE.PlaneGeometry(13.0, 7.6);
    const panel = new THREE.Mesh(panelGeo, tgvLatticeMat);
    panel.rotation.x = Math.PI / 2;
    panel.position.set(-115.5, cy, 0);
    panel.castShadow = false;
    group.add(panel);
  }

  // ==========================================================================
  // SECTION C: ZONE-CODED STRUCTURAL COLUMNS
  // ==========================================================================

  // C1. 1F & 2F Highstreet Columns — Crisp White Fluted Shaft + 3-Tier Dusty-Rose Ombré Base Bands
  {
    const hsShaftGeo = new THREE.CylinderGeometry(0.505, 0.505, 3.65, 20);
    const hsBandGeo = new THREE.CylinderGeometry(0.522, 0.522, 0.42, 20);
    const hsCollarGeo = new THREE.CylinderGeometry(0.535, 0.535, 0.045, 20);

    for (const fIdx of [2, 3]) {
      const fy = FLOORS[fIdx].y;
      for (const hx of [70.2, 85.0, 99.8]) {
        for (const hz of [-6.8, 6.8]) {
          const shaft = new THREE.Mesh(hsShaftGeo, satinWhiteMat);
          shaft.position.set(hx, fy + 3.45, hz);
          shaft.castShadow = false;
          group.add(shaft);

          hsRoseMats.forEach((mat, bi) => {
            const band = new THREE.Mesh(hsBandGeo, mat);
            band.position.set(hx, fy + 1.41 - bi * 0.42, hz);
            band.castShadow = false;
            group.add(band);
          });

          const collar = new THREE.Mesh(hsCollarGeo, chromeMat);
          collar.position.set(hx, fy + 1.63, hz);
          collar.castShadow = false;
          group.add(collar);
        }
      }
    }
  }

  // C2. 2F Rainforest Atrium Rim Columns — Vertical Medium-Brown Wood Slats w/ Staggered White LED Bars
  {
    const rfColAngles = [0.38, 0.88, 1.32, 1.82, 2.26, 2.76, 3.52, 4.02, 4.46, 4.96, 5.40, 5.90];
    const woodSleeveGeo = new THREE.CylinderGeometry(0.41, 0.41, 4.95, 18);
    const ledStripGeo = new THREE.BoxGeometry(0.042, 1.35, 0.032);
    const fy = FLOORS[3].y; // 2F = 18.0
    for (let ci = 0; ci < rfColAngles.length; ci++) {
      if (ci % 2 !== 0) continue;
      const ang = rfColAngles[ci];
      const cx = 38.0 + Math.cos(ang) * 18.25;
      const cz = Math.sin(ang) * 13.30;
      const sleeve = new THREE.Mesh(woodSleeveGeo, rfWoodSlatMat);
      sleeve.position.set(cx, fy + 2.52, cz);
      sleeve.castShadow = false;
      group.add(sleeve);

      for (let lb = 0; lb < 6; lb++) {
        const la = (lb / 6) * Math.PI * 2;
        const bar = new THREE.Mesh(ledStripGeo, crispWhiteLedMat);
        bar.position.set(
          cx + Math.cos(la) * 0.42,
          fy + 1.65 + (lb % 3) * 0.85,
          cz + Math.sin(la) * 0.42
        );
        bar.rotation.y = -la;
        bar.castShadow = false;
        group.add(bar);
      }
    }
  }

  // C3. Old Wing West ONESHOP.COM.MY Polka-Dot Column Wraps (GF, 1F, 2F)
  {
    const owColGeo = new THREE.CylinderGeometry(0.46, 0.46, 5.25, 18);
    const owWrapGeo = new THREE.CylinderGeometry(0.48, 0.48, 2.65, 18, 1, true);
    const owBaseGeo = new THREE.CylinderGeometry(0.54, 0.56, 0.28, 18);
    for (const fIdx of [1, 2, 3]) {
      const fy = FLOORS[fIdx].y;
      for (const ox of [-123.5, -106.5]) {
        for (const oz of [-11.3, 11.3]) {
          const shaft = new THREE.Mesh(owColGeo, chromeMat);
          shaft.position.set(ox, fy + 2.65, oz);
          shaft.castShadow = false;
          const wrap = new THREE.Mesh(owWrapGeo, oneshopWrapMat);
          wrap.position.set(ox, fy + 2.35, oz);
          wrap.castShadow = false;
          const base = new THREE.Mesh(owBaseGeo, darkSteelMat);
          base.position.set(ox, fy + 0.14, oz);
          base.castShadow = false;
          group.add(shaft, wrap, base);
        }
      }
    }
  }

  // C4. Promenade Column Chrome Divider Rings (GF, 1F, 2F)
  {
    const prRingGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.045, 18);
    for (const fIdx of [1, 2, 3]) {
      const fy = FLOORS[fIdx].y;
      for (const px of [-21.2, -7.5, 5.5]) {
        for (const pz of [-4.1, 4.1]) {
          const ring = new THREE.Mesh(prRingGeo, chromeMat);
          ring.position.set(px, fy + 1.29, pz);
          ring.castShadow = false;
          group.add(ring);
        }
      }
    }
  }

  // ==========================================================================
  // SECTION D: BALCONY FASCIA TRIM & ATRIUM RAILING DETAILS
  // ==========================================================================

  // D1. Old Wing Centre Court Atrium Warm Medium-Oak Top Rails & Geometric Medallions (1F & 2F)
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccD = cc.zMax - cc.zMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    const oakLongGeo = new THREE.BoxGeometry(ccW + 0.12, 0.065, 0.12);
    const oakShortGeo = new THREE.BoxGeometry(0.12, 0.065, ccD + 0.12);
    const medFrameGeo = new THREE.BoxGeometry(0.32, 0.32, 0.05);
    const medDiamondGeo = new THREE.BoxGeometry(0.18, 0.18, 0.06);

    for (const fIdx of [2, 3]) {
      const fy = FLOORS[fIdx].y;
      for (const zE of [cc.zMin, cc.zMax]) {
        const rail = new THREE.Mesh(oakLongGeo, medOakMat);
        rail.position.set(ccCX, fy + 1.11, zE);
        rail.castShadow = false;
        group.add(rail);
        for (let mx = cc.xMin + 3.0; mx <= cc.xMax - 3.0; mx += 4.2) {
          const sq = new THREE.Mesh(medFrameGeo, darkSteelMat);
          sq.position.set(mx, fy + 0.58, zE);
          const dm = new THREE.Mesh(medDiamondGeo, chromeMat);
          dm.position.set(mx, fy + 0.58, zE);
          dm.rotation.z = Math.PI / 4;
          group.add(sq, dm);
        }
      }
      for (const xE of [cc.xMin, cc.xMax]) {
        const rail = new THREE.Mesh(oakShortGeo, medOakMat);
        rail.position.set(xE, fy + 1.11, 0);
        rail.castShadow = false;
        group.add(rail);
      }
    }
  }

  // D2. 1F & 2F Oval Atrium Backlit Translucent-White Curved Fascia Band
  {
    const ov = BOUNDS.ovalVoid;
    const bandGeo = new THREE.CylinderGeometry(ov.rx + 0.03, ov.rx + 0.03, 0.36, 56, 1, true, 0.42, Math.PI * 2 - 0.84);
    for (const fIdx of [2, 3]) {
      const fy = FLOORS[fIdx].y;
      const band = new THREE.Mesh(bandGeo, ovalBacklitMat);
      band.scale.set(1.0, 1.0, ov.rz / ov.rx);
      band.position.set(ov.cx, fy - 0.28, ov.cz);
      band.castShadow = false;
      group.add(band);
    }
  }

  // ==========================================================================
  // SECTION E: CONCOURSE PLANTERS & SLATTED BENCHES (100% CLEARANCE CHECKED)
  // ==========================================================================
  {
    // Shared shrub & bench geometries
    const shrubClusterGeo = new THREE.DodecahedronGeometry(0.32, 1);
    const shrubTopGeo = new THREE.DodecahedronGeometry(0.24, 1);
    const rectPlanterGeo = new THREE.BoxGeometry(1.75, 0.52, 0.62);
    const rectSoilGeo = new THREE.BoxGeometry(1.62, 0.06, 0.50);
    const sqPlanterGeo = new THREE.BoxGeometry(0.76, 0.50, 0.76);
    const sqSoilGeo = new THREE.BoxGeometry(0.66, 0.05, 0.66);
    const trashBinGeo = new THREE.CylinderGeometry(0.20, 0.18, 0.74, 14);
    const benchSeatGeo = new THREE.BoxGeometry(2.15, 0.08, 0.54);
    const benchBackGeo = new THREE.BoxGeometry(2.15, 0.44, 0.07);
    const benchLegGeo = new THREE.BoxGeometry(0.08, 0.42, 0.48);

    function addShrubRow(x, y, z, count, spreadX, matA, matB) {
      for (let i = 0; i < count; i++) {
        const ox = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * spreadX;
        const b1 = new THREE.Mesh(shrubClusterGeo, i % 2 === 0 ? matA : matB);
        b1.position.set(x + ox, y + 0.24, z);
        b1.scale.set(1.05, 0.88, 0.95);
        const b2 = new THREE.Mesh(shrubTopGeo, i % 2 === 0 ? matB : matA);
        b2.position.set(x + ox + 0.06, y + 0.48, z - 0.04);
        group.add(b1, b2);
      }
    }

    function addSlattedBench(x, y, z, rotY, woodMat) {
      const bg = new THREE.Group();
      bg.position.set(x, y, z);
      bg.rotation.y = rotY;
      const seat = new THREE.Mesh(benchSeatGeo, woodMat);
      seat.position.set(0, 0.44, 0);
      const back = new THREE.Mesh(benchBackGeo, woodMat);
      back.position.set(0, 0.70, -0.24);
      back.rotation.x = -0.14;
      for (const lx of [-0.88, 0.88]) {
        const leg = new THREE.Mesh(benchLegGeo, darkSteelMat);
        leg.position.set(lx, 0.21, 0);
        bg.add(leg);
      }
      bg.add(seat, back);
      group.add(bg);
    }

    // E1. 2F Old Wing West Void — Dark-Wood Slatted Benches + Low White Square Planters + Stainless Bins
    const ow2FY = FLOORS[3].y;
    const owBenchSpots = [
      { x: -103.5, z: -12.6, rotY: 0 },
      { x: -103.5, z: 12.6, rotY: Math.PI },
      { x: -89.5, z: -12.6, rotY: 0 },
      { x: -57.5, z: 12.6, rotY: Math.PI }
    ];
    for (const bs of owBenchSpots) {
      addSlattedBench(bs.x, ow2FY, bs.z, bs.rotY, walnutWoodMat);
      const pot = new THREE.Mesh(sqPlanterGeo, creamPlanterMat);
      pot.position.set(bs.x + 1.55, ow2FY + 0.25, bs.z);
      const soil = new THREE.Mesh(sqSoilGeo, soilMat);
      soil.position.set(bs.x + 1.55, ow2FY + 0.49, bs.z);
      group.add(pot, soil);
      addShrubRow(bs.x + 1.55, ow2FY + 0.50, bs.z, 1, 0, foliageDeepMat, foliageBrightMat);

      const bin = new THREE.Mesh(trashBinGeo, chromeMat);
      bin.position.set(bs.x - 1.48, ow2FY + 0.37, bs.z);
      group.add(bin);
    }

    // E2. 2F Old Wing East Corridor — Paired Low Cream-White Rectangular Planters
    for (const px of [-41.0, -34.5]) {
      for (const pz of [-14.8, 14.8]) {
        const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
        box.position.set(px, ow2FY + 0.26, pz);
        const soil = new THREE.Mesh(rectSoilGeo, soilMat);
        soil.position.set(px, ow2FY + 0.50, pz);
        group.add(box, soil);
        addShrubRow(px, ow2FY + 0.51, pz, 3, 1.15, foliageDeepMat, foliageBrightMat);
      }
    }

    // E3. 2F 1UE South Corridor — White Rectangular Planters + Pastel-Pink Park Benches
    for (const ux of [-172.0, -162.0]) {
      const pz = 13.6;
      const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
      box.position.set(ux, ow2FY + 0.26, pz);
      const soil = new THREE.Mesh(rectSoilGeo, soilMat);
      soil.position.set(ux, ow2FY + 0.50, pz);
      group.add(box, soil);
      addShrubRow(ux, ow2FY + 0.51, pz, 3, 1.10, foliageDeepMat, foliageBrightMat);
      addSlattedBench(ux + 2.4, ow2FY, pz, Math.PI, pastelPinkWoodMat);
    }

    // E4. GF 1UE Central Hub — Paired Dark-Walnut Slatted Benches
    const ueGFY = FLOORS[1].y;
    for (const bx of [-169.0, -158.0]) {
      addSlattedBench(bx, ueGFY, -13.2, 0, walnutWoodMat);
    }
  }

  // ==========================================================================
  // SECTION F: CALIBRATED AMBIENT ACCENT LIGHTS (3 NON-SHADOW FILLS, 60 FPS)
  // ==========================================================================
  {
    const accentFills = [
      { x: -160.0, y: 10.2, z: 0.0, color: '#fff3de', intensity: 10, dist: 38 }, // 1UE GF Rainbow Baffle Hub
      { x: 15.0, y: 22.2, z: 0.0, color: '#eef2ff', intensity: 8, dist: 28 },    // 2F Rainforest-West Medallions
      { x: 85.0, y: 16.4, z: 11.5, color: '#ffe8c2', intensity: 8, dist: 28 }    // 1F Highstreet Wood Globe Coffer
    ];
    for (const af of accentFills) {
      const pl = new THREE.PointLight(af.color, af.intensity, af.dist, 1.8);
      pl.position.set(af.x, af.y, af.z);
      pl.castShadow = false;
      group.add(pl);
      animatedObjects.push(pl);
    }
  }

  // Subtle ambient shimmer on 1UE GF glowing LED ring chandeliers (zero allocations)
  function update(_dt, elapsed) {
    for (let i = 0; i < ueHaloRings.length; i++) {
      const h = ueHaloRings[i];
      const pulse = 0.92 + 0.08 * Math.sin(elapsed * 1.4 + h.phase);
      h.mat.color.setRGB(h.base.r * pulse, h.base.g * pulse, h.base.b * pulse);
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
