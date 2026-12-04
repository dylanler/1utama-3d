// Round-29 Phase 3B AAA Hero Module: POV-04 (G 1UE — Mixue Snow King, Pasar Eatai & Striped Ceiling)
// Locked Camera: floor=1 (y=6.0), x=-166.2, z=7.8, yaw=2.2753, pitch=0.01 (eyeY=7.68)
// Disjoint file ownership: src/world/fidelity/pov-04-hero.js ONLY.

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // Root group aligned to locked POV-04 camera basis:
  // Local -Z = camera forward, -X = camera left, +X = camera right, +Y = up from GF slab (y=6.0)
  const pov4 = new THREE.Group();
  pov4.name = 'POV04_Mixue_PasarEatai_Hero';
  pov4.position.set(-166.2, floorY, 7.8);
  pov4.rotation.set(0, 2.2753, 0);
  group.add(pov4);

  // ---- Canvas2D Helper (always passes { willReadFrequently: true }) ----
  function roundRectPath(g, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.lineTo(x + w - rad, y);
    g.quadraticCurveTo(x + w, y, x + w, y + rad);
    g.lineTo(x + w, y + h - rad);
    g.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    g.lineTo(x + rad, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - rad);
    g.lineTo(x, y + rad);
    g.quadraticCurveTo(x, y, x + rad, y);
    g.closePath();
  }

  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, linear = false } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (g) drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb && !linear && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, opts = null) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    if (opts) {
      if (opts.noMerge) m.userData.noMerge = true;
      if (typeof opts.renderOrder === 'number') m.renderOrder = opts.renderOrder;
    }
    parent.add(m);
    return m;
  }

  // ---- Soft Grounded Contact Shadow Disc Texture (shared across all floor props) ----
  const aoDiscTex = makeCanvasTex(128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    grad.addColorStop(0.0, 'rgba(18, 16, 18, 0.52)');
    grad.addColorStop(0.55, 'rgba(18, 16, 18, 0.26)');
    grad.addColorStop(0.85, 'rgba(18, 16, 18, 0.06)');
    grad.addColorStop(1.0, 'rgba(18, 16, 18, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const aoDiscMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });
  const aoDiscGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(parent, x, y, z, sx, sz, opacityScale = 1.0) {
    const m = new THREE.Mesh(aoDiscGeo, aoDiscMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.scale.set(sx, sz, 1);
    m.userData.noMerge = true;
    m.renderOrder = 4;
    if (opacityScale < 0.99) {
      // Keep shared material untouched for batch consistency; size controls visual weight
      m.scale.set(sx * opacityScale, sz * opacityScale, 1);
    }
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials ----
  const columnPlasterMat = new THREE.MeshStandardMaterial({
    color: '#edeae2',
    roughness: 0.44,
    metalness: 0.03
  });
  const columnShadeMat = new THREE.MeshStandardMaterial({
    color: '#dcd8ce',
    roughness: 0.48,
    metalness: 0.03
  });
  const whiteCeilMat = new THREE.MeshStandardMaterial({
    color: '#ebeae6',
    roughness: 0.52,
    metalness: 0.02
  });
  const whiteCeilLipMat = new THREE.MeshStandardMaterial({
    color: '#dcdbd6',
    roughness: 0.48,
    metalness: 0.03
  });
  const pilasterGreyMat = new THREE.MeshStandardMaterial({
    color: '#b9bdc4',
    roughness: 0.42,
    metalness: 0.08
  });
  const darkSkirtMat = new THREE.MeshStandardMaterial({
    color: '#202226',
    roughness: 0.48,
    metalness: 0.22
  });
  const charcoalTrimMat = new THREE.MeshStandardMaterial({
    color: '#1b1d22',
    roughness: 0.36,
    metalness: 0.42
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#cfd5dc',
    roughness: 0.24,
    metalness: 0.84
  });
  const brushedSteelDarkMat = new THREE.MeshStandardMaterial({
    color: '#a8b0b8',
    roughness: 0.30,
    metalness: 0.80
  });
  const alcoveCrimsonMat = new THREE.MeshStandardMaterial({
    color: '#9e0b13',
    emissive: '#380306',
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.12
  });
  const mixueCrimsonWallMat = new THREE.MeshStandardMaterial({
    color: '#a61018',
    roughness: 0.36,
    metalness: 0.06
  });
  const mixueGlossRedMat = new THREE.MeshStandardMaterial({
    color: '#c9121a',
    emissive: '#5a070b',
    emissiveIntensity: 0.35,
    roughness: 0.16,
    metalness: 0.14
  });
  const redBorderMat = new THREE.MeshStandardMaterial({
    color: '#c81c26',
    roughness: 0.42,
    metalness: 0.05
  });
  const snowGlossMat = new THREE.MeshStandardMaterial({
    color: '#f8f8f6',
    roughness: 0.11,
    metalness: 0.04
  });
  const snowCapeMat = new THREE.MeshStandardMaterial({
    color: '#b80f18',
    roughness: 0.22,
    metalness: 0.10
  });
  const carrotOrangeMat = new THREE.MeshStandardMaterial({
    color: '#f97316',
    roughness: 0.18,
    metalness: 0.04
  });
  const jetEyeMat = new THREE.MeshStandardMaterial({
    color: '#111317',
    roughness: 0.10,
    metalness: 0.12
  });
  const blushPinkMat = new THREE.MeshStandardMaterial({
    color: '#f88697',
    roughness: 0.34,
    metalness: 0.02
  });
  const cafeWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f1f0ec',
    roughness: 0.26,
    metalness: 0.06
  });
  const cafeLegMat = new THREE.MeshStandardMaterial({
    color: '#d4d6da',
    roughness: 0.32,
    metalness: 0.45
  });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: '#fff9eb',
    emissive: '#ffebb8',
    emissiveIntensity: 1.55,
    roughness: 0.2
  });
  const coolWhiteLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#eef6ff',
    emissiveIntensity: 1.50,
    roughness: 0.2
  });
  const redLedStripMat = new THREE.MeshStandardMaterial({
    color: '#ffdfe0',
    emissive: '#ff3b3b',
    emissiveIntensity: 1.45,
    roughness: 0.2
  });

  // =========================================================================
  // 1. WARM GLOSSY CREAM FLOOR TILES WITH ROTATED DIAMOND ACCENT INLAYS
  //    Sits at localY = 0.013 (strictly ABOVE slab 0.000 & BELOW planar Reflector 0.022
  //    so the real-time Reflector reflects Mixue neon & ceiling cleanly over warm tiles!)
  // =========================================================================
  {
    const tileTex = makeCanvasTex(1024, 1024, (g, w, h) => {
      // Base warm 1UE cream ceramic tile field
      g.fillStyle = '#ece3d0';
      g.fillRect(0, 0, w, h);

      const cells = 8; // 8x8 tiles per repeat (~0.60m per tile)
      const step = w / cells;
      const toneShifts = [0, 3, -3, 2, -2, 4, -4, 1];
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const d = toneShifts[(r * 5 + c * 3) % toneShifts.length];
          const rv = 236 + d;
          const gv = 227 + d;
          const bv = 208 + d;
          g.fillStyle = `rgb(${rv},${gv},${bv})`;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

          // Subtle travertine/ceramic sheen gradient inside each tile
          const tg = g.createLinearGradient(c * step, r * step, (c + 1) * step, (r + 1) * step);
          tg.addColorStop(0, 'rgba(255,252,244,0.16)');
          tg.addColorStop(0.5, 'rgba(220,208,186,0.04)');
          tg.addColorStop(1, 'rgba(180,166,142,0.12)');
          g.fillStyle = tg;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
        }
      }

      // Crisp warm taupe grout lines
      g.strokeStyle = '#c8bca6';
      g.lineWidth = 3;
      for (let i = 0; i <= cells; i++) {
        const p = i * step;
        g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke();
        g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke();
      }

      // Iconic 1UE small rotated 45° burgundy, ochre & slate-blue diamond accent tiles at intersections!
      const diamondPalette = ['#8c242e', '#b98639', '#3f566e', '#942b33', '#c2903e', '#445d75'];
      const dRad = step * 0.20;
      for (let r = 0; r <= cells; r++) {
        for (let c = 0; c <= cells; c++) {
          // Place diamonds on staggered alternating 2-tile grid (exact real-life 1UE cadence!)
          if ((r + c) % 2 !== 0) continue;
          const cx = c * step;
          const cy = r * step;
          const col = diamondPalette[(r * 3 + c * 5) % diamondPalette.length];

          g.save();
          g.translate(cx, cy);
          g.rotate(Math.PI / 4);
          // Grout border around diamond
          g.fillStyle = '#bfb29c';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          // Colored glazed ceramic diamond tile
          g.fillStyle = col;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          // Subtle glaze highlight
          const dg = g.createLinearGradient(-dRad, -dRad, dRad, dRad);
          dg.addColorStop(0, 'rgba(255,255,255,0.22)');
          dg.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          dg.addColorStop(1, 'rgba(0,0,0,0.18)');
          g.fillStyle = dg;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          g.restore();
        }
      }
    }, { repeatX: 3.1, repeatY: 3.4 });

    const creamFloorMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.22,
      metalness: 0.05
    });

    // Carefully clipped floor polygon staying strictly south of POV-03 (worldZ >= 6.0) & east of FlowRider void
    const floorShape = new THREE.Shape();
    floorShape.moveTo(-7.6, -0.4);
    floorShape.lineTo(1.9, 0.2);
    floorShape.lineTo(4.72, 2.6);
    floorShape.lineTo(3.35, 10.6);
    floorShape.lineTo(-7.6, 10.6);
    floorShape.closePath();

    const floorGeo = new THREE.ShapeGeometry(floorShape);
    // Normalize world-meter planar UVs (~4.8m per texture tile)
    const pos = floorGeo.attributes.position;
    const uv = floorGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + 8.0) / 14.8, (pos.getY(i) + 1.0) / 16.0);
    }
    uv.needsUpdate = true;

    // ShapeGeometry lies in XY; rotation.x = -PI/2 maps shape +Y -> local -Z!
    addMesh(pov4, floorGeo, creamFloorMat, 0, 0.013, 0, -Math.PI / 2, 0, 0);
  }

  // =========================================================================
  // 2. TRAPEZOIDAL DARK MATTE-GREY CONCRETE SEATING PAD + CRISP RED BORDER
  //    Sits at localY = 0.029..0.036 (strictly ABOVE planar Reflector 0.022
  //    so it stays genuinely MATTE dark concrete with zero icy mirror glare!)
  // =========================================================================
  {
    const concTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#5a5c60';
      g.fillRect(0, 0, w, h);

      // Soft troweled concrete mottling clouds
      for (let i = 0; i < 42; i++) {
        const cx = ((i * 137) % w);
        const cy = ((i * 211) % h);
        const r = 45 + (i % 5) * 26;
        const grad = g.createRadialGradient(cx, cy, 4, cx, cy, r);
        const light = i % 2 === 0;
        grad.addColorStop(0, light ? 'rgba(118, 121, 127, 0.22)' : 'rgba(54, 56, 62, 0.24)');
        grad.addColorStop(1, 'rgba(90, 92, 96, 0.0)');
        g.fillStyle = grad;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      // Fine mineral aggregate micro-speckle
      for (let i = 0; i < 1600; i++) {
        const sx = (i * 97 + 13) % w;
        const sy = (i * 193 + 29) % h;
        g.fillStyle = i % 3 === 0 ? 'rgba(210,212,216,0.08)' : 'rgba(28,30,34,0.10)';
        g.fillRect(sx, sy, 2, 2);
      }
    }, { repeatX: 2.2, repeatY: 2.2 });

    const concretePadMat = new THREE.MeshStandardMaterial({
      map: concTex,
      roughness: 0.80,
      metalness: 0.04
    });

    // Polygon vertices in local (X, -Z) coordinates matching exact photo trapezoid:
    // Front apex (-0.95, -2.95) -> Left edge (-6.45, -5.92) -> Back-left (-4.10, -8.80) -> Right-back (1.42, -8.55) -> Right-front (1.18, -3.95)
    const padPts = [
      [-0.95, -2.95], // 0: front sharp apex (sx=35.4%, sy=95.7%)
      [-6.45, -5.92], // 1: far-left corner near neon wall (sx=1.4%, sy=73%)
      [-4.10, -8.80], // 2: back-left under counter
      [1.42, -8.55],  // 3: right-back corner beside Mixue right pier (sx=57.6%, sy=66%)
      [1.18, -3.95]   // 4: right-front corner (sx=63.5%, sy=84.3%)
    ];

    const padShape = new THREE.Shape();
    padPts.forEach(([px, pz], idx) => {
      // rotation.x = -PI/2 maps shapeY -> -Z, so shapeY = -pz
      if (idx === 0) padShape.moveTo(px, -pz);
      else padShape.lineTo(px, -pz);
    });
    padShape.closePath();

    const padGeo = new THREE.ExtrudeGeometry(padShape, {
      depth: 0.011,
      bevelEnabled: false
    });
    // Planar world-scaled UVs for crisp concrete texture
    const pPos = padGeo.attributes.position;
    const pUv = padGeo.attributes.uv;
    for (let i = 0; i < pPos.count; i++) {
      pUv.setXY(i, (pPos.getX(i) + 6.5) / 8.0, (pPos.getY(i) - 2.8) / 6.2);
    }
    pUv.needsUpdate = true;
    addMesh(pov4, padGeo, concretePadMat, 0, 0.028, 0, -Math.PI / 2, 0, 0);

    // Crisp crimson-red floor border tape/trim tracing the 3 exposed concourse perimeter edges!
    const borderEdges = [
      [padPts[1], padPts[0]], // left-front diagonal
      [padPts[0], padPts[4]], // front-right diagonal
      [padPts[4], padPts[3]]  // right concourse edge
    ];
    for (const [[x1, z1], [x2, z2]] of borderEdges) {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const mx = (x1 + x2) * 0.5;
      const mz = (z1 + z2) * 0.5;
      const ang = Math.atan2(-dz, dx);
      addMesh(pov4, new THREE.BoxGeometry(len + 0.06, 0.008, 0.075), redBorderMat, mx, 0.039, mz, 0, ang, 0);
    }
  }

  // =========================================================================
  // 3. FOREGROUND SQUARE WHITE COLUMN + FLUSH BRUSHED-STEEL ARCHED ALCOVE
  //    + SCULPTED GLOSSY 3D SNOW KING STATUE & BRANDED RED DRUM BASE
  // =========================================================================
  {
    // Shared pivot group aligned to the Mixue architectural column angle (~16.5 deg = -0.285 rad)
    // so the column shows both left-front & front-right faces AND the alcove mounts 100% FLUSH!
    const colAngle = -0.27;
    const heroColG = new THREE.Group();
    heroColG.position.set(-1.90, 0.038, -4.96);
    heroColG.rotation.set(0, colAngle, 0);
    pov4.add(heroColG);

    const colW = 0.88;
    const colD = 0.88;
    const colH = 4.78;

    // Grounded soft dark AO contact shadow around column + alcove footprint
    addContactShadow(heroColG, 0.0, 0.003, 0.0, 1.38, 1.38);
    addContactShadow(heroColG, 0.96, 0.003, 0.08, 1.48, 1.25);

    // Square white plaster structural column (subtle tonal contrast on left/side faces for AAA depth!)
    const colMats = [
      columnShadeMat,   // +X right face (meets alcove)
      columnShadeMat,   // -X left face (slightly shaded)
      columnPlasterMat, // +Y
      columnPlasterMat, // -Y
      columnPlasterMat, // +Z bright front face
      columnShadeMat    // -Z back
    ];
    addMesh(heroColG, new THREE.BoxGeometry(colW, colH, colD), colMats, 0, colH * 0.5, 0);
    // Crisp subtle recessed dark shadow-gap skirting at column base (4.5cm)
    addMesh(heroColG, new THREE.BoxGeometry(colW + 0.014, 0.045, colD + 0.014), darkSkirtMat, 0, 0.0225, 0);

    // ---- THICK (~0.56m DEEP) FLUSH-MOUNTED BRUSHED-STAINLESS ARCHED RED ALCOVE ----
    // Mounted 100% flush onto column's +X right face (x = colW/2 = 0.44), overlapping 0.03m inside column so ZERO gap!
    const alcW = 1.18;       // total outer width of brushed-steel arch shroud
    const alcOuterR = alcW * 0.5; // 0.59m
    const alcWallH = 1.88;   // straight leg height below arch springline -> crown height = 1.88 + 0.59 = 2.47m!
    const alcDepth = 0.58;   // thick ~0.58m deep stainless shroud!
    const alcRimT = 0.085;   // chunky brushed stainless outer arch wall thickness
    const alcCx = colW * 0.5 + alcOuterR - 0.03; // 0.44 + 0.59 - 0.03 = 1.00 (flush tight into column!)
    const alcBackZ = -0.14;  // rear face aligned slightly behind column centerline

    // Outer thick brushed-stainless U-arch shroud (hollow ExtrudeGeometry with crisp chamfer bevel!)
    const outerShroudShape = new THREE.Shape();
    outerShroudShape.moveTo(-alcOuterR, 0);
    outerShroudShape.lineTo(-alcOuterR, alcWallH);
    outerShroudShape.absarc(0, alcWallH, alcOuterR, Math.PI, 0, true);
    outerShroudShape.lineTo(alcOuterR, 0);
    outerShroudShape.lineTo(alcOuterR - alcRimT, 0);
    outerShroudShape.lineTo(alcOuterR - alcRimT, alcWallH);
    outerShroudShape.absarc(0, alcWallH, alcOuterR - alcRimT, 0, Math.PI, false);
    outerShroudShape.lineTo(-alcOuterR + alcRimT, 0);
    outerShroudShape.closePath();

    const outerShroudGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: alcDepth,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 1,
      curveSegments: 12
    });
    addMesh(heroColG, outerShroudGeo, brushedSteelMat, alcCx, 0, alcBackZ);

    // Subtle dark brushed-stainless flush seam band around outer shroud depth
    const seamRingGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: 0.016,
      bevelEnabled: false,
      curveSegments: 12
    });
    addMesh(heroColG, seamRingGeo, brushedSteelDarkMat, alcCx, 0, alcBackZ + alcDepth * 0.5);

    // Inner stepped deep-crimson arch liner ring (frames the red alcove cleanly inside the stainless steel!)
    const innerR = alcOuterR - alcRimT + 0.006;
    const redLinerT = 0.055;
    const redLinerShape = new THREE.Shape();
    redLinerShape.moveTo(-innerR, 0);
    redLinerShape.lineTo(-innerR, alcWallH);
    redLinerShape.absarc(0, alcWallH, innerR, Math.PI, 0, true);
    redLinerShape.lineTo(innerR, 0);
    redLinerShape.lineTo(innerR - redLinerT, 0);
    redLinerShape.lineTo(innerR - redLinerT, alcWallH);
    redLinerShape.absarc(0, alcWallH, innerR - redLinerT, 0, Math.PI, false);
    redLinerShape.lineTo(-innerR + redLinerT, 0);
    redLinerShape.closePath();

    const redLinerGeo = new THREE.ExtrudeGeometry(redLinerShape, {
      depth: alcDepth - 0.05,
      bevelEnabled: false,
      curveSegments: 12
    });
    addMesh(heroColG, redLinerGeo, alcoveCrimsonMat, alcCx, 0, alcBackZ + 0.02);

    // SOLID, 100% UNCLIPPED DEEP-CRIMSON ARCH BACK WALL (0.14m thick ExtrudeGeometry — ZERO holes or leaks!)
    const backWallShape = new THREE.Shape();
    backWallShape.moveTo(-innerR - 0.01, 0);
    backWallShape.lineTo(-innerR - 0.01, alcWallH);
    backWallShape.absarc(0, alcWallH, innerR + 0.01, Math.PI, 0, true);
    backWallShape.lineTo(innerR + 0.01, 0);
    backWallShape.closePath();

    // Rich vertical warm-lit deep crimson backdrop texture for alcove back wall
    const alcBackTex = makeCanvasTex(256, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c61820');
      grad.addColorStop(0.28, '#aa0e16');
      grad.addColorStop(0.70, '#880a11');
      grad.addColorStop(1.0, '#62070c');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // Warm soft overhead downlight bloom inside upper arch
      const spot = g.createRadialGradient(w * 0.5, h * 0.16, 12, w * 0.5, h * 0.24, w * 0.52);
      spot.addColorStop(0.0, 'rgba(255, 224, 192, 0.34)');
      spot.addColorStop(0.55, 'rgba(230, 56, 56, 0.12)');
      spot.addColorStop(1.0, 'rgba(130, 10, 18, 0.0)');
      g.fillStyle = spot;
      g.fillRect(0, 0, w, h);
    });
    const alcBackMat = new THREE.MeshStandardMaterial({
      map: alcBackTex,
      emissive: '#4d060a',
      emissiveIntensity: 0.30,
      roughness: 0.30,
      metalness: 0.08
    });

    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, {
      depth: 0.14,
      bevelEnabled: false,
      curveSegments: 12
    });
    // Normalize UVs of back wall cleanly to [0..1]
    const bwPos = backWallGeo.attributes.position;
    const bwUv = backWallGeo.attributes.uv;
    for (let i = 0; i < bwPos.count; i++) {
      bwUv.setXY(i, (bwPos.getX(i) + innerR) / (innerR * 2), bwPos.getY(i) / (alcWallH + innerR));
    }
    bwUv.needsUpdate = true;
    addMesh(heroColG, backWallGeo, alcBackMat, alcCx, 0, alcBackZ + 0.01);

    // Subtle warm recessed LED cove light strip tucked along top inner arch of alcove
    addMesh(
      heroColG,
      new THREE.TorusGeometry(innerR - redLinerT - 0.015, 0.016, 6, 18, Math.PI),
      warmLedMat,
      alcCx,
      alcWallH,
      alcBackZ + 0.28
    );

    // ---- BRANDED RED DRUM BASE + WHITE PLINTH ('蜜雪冰城') + SCULPTED GLOSSY 3D SNOW KING ----
    const skZ = alcBackZ + 0.36; // comfortably nested inside the 0.58m deep alcove, protruding naturally forward!
    const skG = new THREE.Group();
    skG.position.set(alcCx, 0, skZ);
    skG.rotation.set(0, 0.18, 0); // subtle cheerful turn toward the concourse walker!
    heroColG.add(skG);

    // Branded crimson cylindrical drum base (radius 0.42m, height 0.42m)
    const redDrumTex = makeCanvasTex(512, 192, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c2131b');
      grad.addColorStop(0.5, '#a80d15');
      grad.addColorStop(1.0, '#7c090f');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // Subtle gloss band
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(0, 16, w, 24);
      // Crisp white branding on front quadrant of red drum
      g.fillStyle = 'rgba(255, 244, 232, 0.92)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 36px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.5, h * 0.46);
      g.font = '700 18px "Inter", Arial, sans-serif';
      g.fillText('MIXUE  •  SINCE 1997', w * 0.5, h * 0.74);
    });
    const redDrumMat = new THREE.MeshStandardMaterial({
      map: redDrumTex,
      roughness: 0.20,
      metalness: 0.10
    });
    addMesh(skG, new THREE.CylinderGeometry(0.41, 0.43, 0.42, 20), [redDrumMat, mixueGlossRedMat, darkSkirtMat], 0, 0.21, 0, 0, Math.PI, 0);
    // Dark grounded plinth toe-kick ring
    addMesh(skG, new THREE.CylinderGeometry(0.435, 0.445, 0.04, 18), darkSkirtMat, 0, 0.02, 0);

    // Glossy white cylindrical plinth ring above red drum with crisp red '蜜雪冰城' inscription (exact photo match!)
    const whitePlinthTex = makeCanvasTex(512, 128, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#ffffff');
      grad.addColorStop(0.75, '#f2f0ec');
      grad.addColorStop(1.0, '#ddd9d0');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // Red '蜜雪冰城' branding centered cleanly at u=0.5 (facing front-right!)
      g.fillStyle = '#c8121b';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 44px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.53, h * 0.54);
    });
    const whitePlinthMat = new THREE.MeshStandardMaterial({
      map: whitePlinthTex,
      roughness: 0.16,
      metalness: 0.04
    });
    addMesh(skG, new THREE.CylinderGeometry(0.425, 0.425, 0.15, 20), [whitePlinthMat, snowGlossMat, snowGlossMat], 0, 0.495, 0, 0, Math.PI, 0);

    // ---- SCULPTED GLOSSY 3D SNOW KING BODY (Seamless LatheGeometry!) ----
    const bodyBaseY = 0.57;
    const snowProfile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.31, 0.01),
      new THREE.Vector2(0.38, 0.10),
      new THREE.Vector2(0.42, 0.24),
      new THREE.Vector2(0.415, 0.39),
      new THREE.Vector2(0.37, 0.53),
      new THREE.Vector2(0.30, 0.65),
      new THREE.Vector2(0.24, 0.73), // smooth snowman neck crease
      new THREE.Vector2(0.31, 0.83), // cheeks & jaw
      new THREE.Vector2(0.345, 0.96),
      new THREE.Vector2(0.34, 1.09),
      new THREE.Vector2(0.285, 1.21),
      new THREE.Vector2(0.18, 1.29),
      new THREE.Vector2(0.00, 1.32)
    ];
    const snowBodyGeo = new THREE.LatheGeometry(snowProfile, 22);
    addMesh(skG, snowBodyGeo, snowGlossMat, 0, bodyBaseY, 0);

    // Chubby sculpted white snowman arms tucked smoothly at sides
    const armGeo = new THREE.CapsuleGeometry(0.095, 0.14, 5, 10);
    addMesh(skG, armGeo, snowGlossMat, -0.37, bodyBaseY + 0.54, 0.08, 0.18, 0, 0.68);
    addMesh(skG, armGeo, snowGlossMat, 0.37, bodyBaseY + 0.54, 0.08, 0.18, 0, -0.68);

    // ---- DRAPED GLOSSY CRIMSON-RED ROYAL CAPE (Sculpted Shoulder Mantle + Flowing Back Drape!) ----
    const mantleProfile = [
      new THREE.Vector2(0.245, 0.74),
      new THREE.Vector2(0.29, 0.71),
      new THREE.Vector2(0.38, 0.63),
      new THREE.Vector2(0.435, 0.54),
      new THREE.Vector2(0.455, 0.47)
    ];
    const mantleGeo = new THREE.LatheGeometry(mantleProfile, 16, 0.38, Math.PI * 2 - 0.76);
    const snowCapeDoubleMat = new THREE.MeshStandardMaterial({
      color: '#b80f18',
      roughness: 0.22,
      metalness: 0.10,
      side: THREE.DoubleSide
    });
    addMesh(skG, mantleGeo, snowCapeDoubleMat, 0, bodyBaseY, 0);

    // Flared royal back cape sweeping all the way down behind his plump body to the plinth
    const backCapeProfile = [
      new THREE.Vector2(0.33, 0.67),
      new THREE.Vector2(0.42, 0.52),
      new THREE.Vector2(0.455, 0.30),
      new THREE.Vector2(0.465, 0.08),
      new THREE.Vector2(0.445, 0.01)
    ];
    const backCapeGeo = new THREE.LatheGeometry(backCapeProfile, 14, Math.PI * 0.42, Math.PI * 1.16);
    addMesh(skG, backCapeGeo, snowCapeDoubleMat, 0, bodyBaseY, -0.02);

    // Cozy rolled crimson neckband bow clasp right under chin
    addMesh(skG, new THREE.TorusGeometry(0.25, 0.036, 6, 16), snowCapeMat, 0, bodyBaseY + 0.735, 0.01, Math.PI * 0.5, 0, 0);

    // ---- SCULPTED GLOSSY WHITE ROYAL CROWN (Matches real Mixue Snow King!) ----
    const crownG = new THREE.Group();
    crownG.position.set(0, bodyBaseY + 1.27, -0.02);
    crownG.rotation.set(-0.10, 0.12, -0.04); // jaunty slight tilt matching photo!
    skG.add(crownG);

    addMesh(crownG, new THREE.CylinderGeometry(0.145, 0.115, 0.12, 14), snowGlossMat, 0, 0.06, 0);
    addMesh(crownG, new THREE.TorusGeometry(0.115, 0.022, 6, 14), snowGlossMat, 0, 0.015, 0, Math.PI * 0.5, 0, 0);
    // 5 sculpted rounded royal crown prongs + cute glossy white finial balls
    const prongGeo = new THREE.ConeGeometry(0.052, 0.135, 7);
    const finialGeo = new THREE.SphereGeometry(0.028, 7, 6);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + 0.15;
      const px = Math.sin(a) * 0.115;
      const pz = Math.cos(a) * 0.115;
      const tiltX = Math.cos(a) * 0.24;
      const tiltZ = -Math.sin(a) * 0.24;
      addMesh(crownG, prongGeo, snowGlossMat, px, 0.15, pz, tiltX, 0, tiltZ);
      addMesh(crownG, finialGeo, snowGlossMat, Math.sin(a) * 0.148, 0.225, Math.cos(a) * 0.148);
    }

    // ---- SCULPTED CHEERFUL SNOW KING FACE (Glossy Black Eyes, Orange Carrot Nose, Big Red Smile!) ----
    const faceG = new THREE.Group();
    faceG.position.set(0, bodyBaseY + 1.01, 0);
    faceG.rotation.set(0, 0.22, 0); // faces warmly toward camera-right concourse!
    skG.add(faceG);

    const eyeGeo = new THREE.SphereGeometry(0.036, 8, 6);
    const catchGeo = new THREE.SphereGeometry(0.011, 6, 5);
    for (const side of [-1, 1]) {
      const eye = addMesh(faceG, eyeGeo, jetEyeMat, side * 0.115, 0.045, 0.315);
      eye.scale.set(0.88, 1.18, 0.65);
      addMesh(faceG, catchGeo, snowGlossMat, side * 0.115 + 0.011, 0.062, 0.338);
    }

    // Prominent sculpted glossy orange carrot nose!
    addMesh(faceG, new THREE.ConeGeometry(0.044, 0.165, 10), carrotOrangeMat, 0.01, -0.012, 0.375, Math.PI * 0.48, 0, -0.06);
    addMesh(faceG, new THREE.SphereGeometry(0.018, 7, 6), carrotOrangeMat, 0.016, -0.015, 0.452);

    // Big happy curved crimson smile arc + rosy pink cheek blushes!
    addMesh(faceG, new THREE.TorusGeometry(0.105, 0.016, 6, 12, Math.PI * 0.78), mixueGlossRedMat, 0, -0.025, 0.315, 0.12, 0, Math.PI * 1.11);
    const cheekGeo = new THREE.SphereGeometry(0.044, 8, 6);
    for (const side of [-1, 1]) {
      const chk = addMesh(faceG, cheekGeo, blushPinkMat, side * 0.185, -0.045, 0.278);
      chk.scale.set(1.15, 0.75, 0.45);
    }
  }

  // =========================================================================
  // 4. UNIFIED LEFT MIXUE CORNER STOREFRONT
  //    - Smooth White Recessed Drop-Ceiling Canopy w/ Circular Downlights
  //    - Glossy Red L-Wrap LED Fascia ('MIXUE | SINCE 1997 • ICE CREAM & TEA' unclipped right of col)
  //    - Crimson Left Wall w/ Upright Glowing White Circular Neon 'ICE CREAM & TEA • MIXUE' Sign
  //    - Far-Left Snow King Standee + Right-Corner 'CHILL WITH SNOW KING!' Easel
  //    - Open Bright Counter Interior + 3 Angled Glowing Cyan-Blue Digital Menu TVs
  // =========================================================================
  {
    // --- 4A. White Recessed Plaster Drop-Ceiling Canopy (strictly LEFT Mixue zone ONLY!) ---
    // Sharp diagonal bulkhead step separates white ceiling (left) from right concourse transverse baffles!
    const whiteCeilY = 4.66;
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(-7.5, 1.5);   // near-left offscreen (shapeY = -localZ)
    ceilShape.lineTo(0.85, 1.5);   // near divider
    ceilShape.lineTo(1.52, 9.2);   // far divider beside Mixue right corner
    ceilShape.lineTo(-7.5, 9.2);   // far-left behind wall
    ceilShape.closePath();

    const ceilSlabGeo = new THREE.ExtrudeGeometry(ceilShape, {
      depth: 0.24,
      bevelEnabled: false
    });
    // Bottom face sits cleanly at whiteCeilY = 4.66 (top at 4.90, below southDuct!)
    addMesh(pov4, ceilSlabGeo, [whiteCeilMat, whiteCeilLipMat], 0, whiteCeilY, 0, -Math.PI / 2, 0, 0);

    // Subtle crisp architectural step lip along the right ceiling divider edge (1.05,-3.6 -> 1.52,-9.0)
    const divDx = 1.52 - 0.85;
    const divDz = -9.2 - (-1.5);
    const divLen = Math.hypot(divDx, divDz);
    const divAng = Math.atan2(-divDz, divDx);
    addMesh(pov4, new THREE.BoxGeometry(divLen, 0.34, 0.14), whiteCeilLipMat, (0.85 + 1.52) * 0.5, whiteCeilY + 0.12, (-1.5 - 9.2) * 0.5, 0, divAng, 0);

    // Recessed circular warm-white pin-spot downlights embedded cleanly in white Mixue drop ceiling
    const bezelGeo = new THREE.CylinderGeometry(0.095, 0.105, 0.02, 10);
    const bulbGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.024, 10);
    const downlightCoords = [
      [-4.2, -4.4], [-2.5, -4.0], [-0.4, -4.3],
      [-5.1, -5.6], [-3.2, -5.8], [-0.5, -5.9],
      [-2.8, -7.2], [0.2, -7.1]
    ];
    for (const [dlx, dlz] of downlightCoords) {
      addMesh(pov4, bezelGeo, pilasterGreyMat, dlx, whiteCeilY - 0.008, dlz);
      addMesh(pov4, bulbGeo, warmLedMat, dlx, whiteCeilY - 0.012, dlz);
    }

    // --- 4B. Left Crimson Wall Panel + Flanking Matte Cool-Grey Pilasters + Upright Circular Neon Sign ---
    // Runs from far-left (-6.85, -5.60) to L-corner (-3.72, -6.52) (length = 3.26m, facing front-right!)
    const lwA = [-6.85, -5.60];
    const lwB = [-3.72, -6.52];
    const lwDx = lwB[0] - lwA[0];
    const lwDz = lwB[1] - lwA[1];
    const lwLen = Math.hypot(lwDx, lwDz);
    const lwAng = Math.atan2(-lwDz, lwDx); // local +X runs left->right along wall, +Z faces camera!
    const lwG = new THREE.Group();
    lwG.position.set((lwA[0] + lwB[0]) * 0.5, 0, (lwA[1] + lwB[1]) * 0.5);
    lwG.rotation.set(0, lwAng, 0);
    pov4.add(lwG);

    // Solid opaque backing wall spanning full floor-to-fascia height (hides old ORIENTAL glass stall 100%!)
    const lwH = 4.18;
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.16, lwH, 0.24), pilasterGreyMat, 0, lwH * 0.5, -0.10);
    // Dark charcoal recessed floor skirting across left wall
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.18, 0.15, 0.28), darkSkirtMat, 0, 0.075, -0.09);

    // Central tall deep-crimson feature wall panel (flanked cleanly by matte grey pilasters on left & right!)
    const crimW = 1.68;
    addMesh(lwG, new THREE.BoxGeometry(crimW, lwH - 0.16, 0.06), mixueCrimsonWallMat, 0.08, 0.16 + (lwH - 0.16) * 0.5, 0.03);
    // Crisp matte grey flanking pilasters proud by 1cm
    addMesh(lwG, new THREE.BoxGeometry(0.92, lwH, 0.08), pilasterGreyMat, -1.24, lwH * 0.5, 0.035);
    addMesh(lwG, new THREE.BoxGeometry(0.78, lwH, 0.08), pilasterGreyMat, 1.28, lwH * 0.5, 0.035);

    // UPRIGHT GLOWING WHITE CIRCULAR NEON 'ICE CREAM & TEA • MIXUE' SIGN (0 deg roll — NEVER sideways!)
    const neonTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Soft warm pink-red neon halo bleed onto the crimson wall
      const halo = g.createRadialGradient(cx, cy, 130, cx, cy, 248);
      halo.addColorStop(0.0, 'rgba(255, 225, 228, 0.32)');
      halo.addColorStop(0.70, 'rgba(255, 110, 120, 0.22)');
      halo.addColorStop(1.0, 'rgba(180, 18, 28, 0.0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(cx, cy, 248, 0, Math.PI * 2);
      g.fill();

      // Double glowing pure-white outer circular neon tube
      g.save();
      g.shadowColor = '#ffffff';
      g.shadowBlur = 18;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 11;
      g.beginPath();
      g.arc(cx, cy, 212, 0, Math.PI * 2);
      g.stroke();

      g.lineWidth = 5;
      g.beginPath();
      g.arc(cx, cy, 192, 0, Math.PI * 2);
      g.stroke();

      // Curved upright top lettering: "ICE CREAM & TEA"
      const topTxt = 'ICE CREAM & TEA';
      g.fillStyle = '#ffffff';
      g.font = '900 32px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const arcR = 152;
      const totalSpan = Math.PI * 0.86;
      const startA = -Math.PI * 0.5 - totalSpan * 0.5;
      for (let i = 0; i < topTxt.length; i++) {
        const frac = (i + 0.5) / topTxt.length;
        const a = startA + frac * totalSpan;
        g.save();
        g.translate(cx + Math.cos(a) * arcR, cy + Math.sin(a) * arcR);
        g.rotate(a + Math.PI * 0.5);
        g.fillText(topTxt[i], 0, 0);
        g.restore();
      }

      // Upright Glowing White Neon Line-Art Snow King Mascot in Center
      g.strokeStyle = '#ffffff';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      // Crown
      g.beginPath();
      g.moveTo(cx - 32, cy - 82);
      g.lineTo(cx - 40, cy - 114);
      g.lineTo(cx - 14, cy - 98);
      g.lineTo(cx, cy - 122);
      g.lineTo(cx + 14, cy - 98);
      g.lineTo(cx + 40, cy - 114);
      g.lineTo(cx + 32, cy - 82);
      g.closePath();
      g.stroke();
      // Round head
      g.beginPath();
      g.arc(cx - 4, cy - 42, 46, 0, Math.PI * 2);
      g.stroke();
      // Eyes & happy smile
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 20, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 10, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath();
      g.arc(cx - 5, cy - 36, 14, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
      // Plump shoulders / cape
      g.beginPath();
      g.moveTo(cx - 56, cy + 56);
      g.quadraticCurveTo(cx - 62, cy + 4, cx - 22, cy + 4);
      g.lineTo(cx + 18, cy + 4);
      g.quadraticCurveTo(cx + 58, cy + 4, cx + 52, cy + 56);
      g.stroke();
      // Cape wave ribbon
      g.beginPath();
      g.moveTo(cx - 38, cy + 14);
      g.quadraticCurveTo(cx - 4, cy + 32, cx + 32, cy + 14);
      g.stroke();
      // Swirled Ice Cream Cone held on right hand!
      g.beginPath();
      g.moveTo(cx + 52, cy - 10);
      g.lineTo(cx + 84, cy - 10);
      g.lineTo(cx + 68, cy + 36);
      g.closePath();
      g.stroke();
      g.beginPath();
      g.moveTo(cx + 54, cy - 12);
      g.bezierCurveTo(cx + 46, cy - 34, cx + 92, cy - 34, cx + 82, cy - 12);
      g.moveTo(cx + 60, cy - 28);
      g.bezierCurveTo(cx + 58, cy - 52, cx + 80, cy - 52, cx + 76, cy - 28);
      g.stroke();

      // Flanking little dots/stars
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 128, cy + 40, 6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 128, cy + 40, 6, 0, Math.PI * 2); g.fill();

      // Horizontal bar + bold upright "MIXUE" at bottom
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(cx - 112, cy + 72);
      g.lineTo(cx + 112, cy + 72);
      g.stroke();
      g.font = '900 54px "Inter", Arial, sans-serif';
      g.fillText('MIXUE', cx, cy + 114);
      g.restore();
    });

    const neonSignMat = new THREE.MeshStandardMaterial({
      map: neonTex,
      emissive: '#ffffff',
      emissiveMap: neonTex,
      emissiveIntensity: 1.68,
      transparent: true,
      roughness: 0.2
    });
    // Mount cleanly 0.05m proud of the crimson panel at y=2.26m (sx=11.5%, sy=43% — exact photo spot!)
    addMesh(lwG, new THREE.PlaneGeometry(1.18, 1.18), neonSignMat, 0.08, 2.26, 0.11, 0, 0, 0, { noMerge: true, renderOrder: 3 });
    // Subtle translucent acrylic neon backing ring for 3D edge depth
    addMesh(lwG, new THREE.TorusGeometry(0.495, 0.018, 6, 22), coolWhiteLedMat, 0.08, 2.26, 0.095);

    // Realistic floor reflection glow decal of the circular white neon sign on the bottom-left cream tiles!
    // Matches the iconic upside-down circular glowing reflection at bottom-left of turn_524_07335s.jpg!
    const neonReflMat = new THREE.MeshBasicMaterial({
      map: neonTex,
      color: '#dceeff',
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    addMesh(pov4, new THREE.PlaneGeometry(1.18, 1.38), neonReflMat, -2.55, 0.026, -3.55, -Math.PI / 2, 0, -0.35, { noMerge: true, renderOrder: 3 });

    // --- 4C. Far-Left Die-Cut Snow King Standee ('POPULAR IN 12 COUNTRIES WORLDWIDE') ---
    const standeeTex = makeCanvasTex(384, 768, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Tall white die-cut silhouette card
      g.fillStyle = '#f8f9fc';
      roundRectPath(g, 42, 40, w - 84, h - 52, 48);
      g.fill();
      g.strokeStyle = '#d4d9e2';
      g.lineWidth = 6;
      g.stroke();

      // Swirled tall soft-serve ice cream cone illustration behind badge
      const coneG = g.createLinearGradient(w * 0.35, 90, w * 0.65, 360);
      coneG.addColorStop(0, '#ffffff');
      coneG.addColorStop(1, '#e8edf5');
      g.fillStyle = coneG;
      for (const [cy, rx, ry] of [[125, 38, 32], [178, 56, 36], [238, 72, 40], [302, 82, 42]]) {
        g.beginPath();
        g.ellipse(w * 0.5, cy, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
      }
      // Waffle cone base
      g.fillStyle = '#d4944c';
      g.beginPath();
      g.moveTo(w * 0.31, 338);
      g.lineTo(w * 0.69, 338);
      g.lineTo(w * 0.54, 520);
      g.lineTo(w * 0.46, 520);
      g.closePath();
      g.fill();

      // Bold blue & red headline ribbon: "POPULAR IN 12 COUNTRIES WORLDWIDE"
      g.fillStyle = '#1e3a8a';
      roundRectPath(g, 22, 308, w - 44, 152, 22);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 26px "Inter", Arial, sans-serif';
      g.fillText('POPULAR IN', w * 0.5, 344);
      g.fillStyle = '#facc15';
      g.font = '900 42px "Inter", Arial, sans-serif';
      g.fillText('12 COUNTRIES', w * 0.5, 388);
      g.fillStyle = '#ffffff';
      g.font = '800 28px "Inter", Arial, sans-serif';
      g.fillText('WORLDWIDE', w * 0.5, 430);

      // Cute Snow King mascot head + red cape at bottom of standee
      g.fillStyle = '#c8141c';
      g.beginPath();
      g.ellipse(w * 0.46, 650, 96, 86, 0, Math.PI, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(w * 0.46, 578, 64, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#111827';
      g.beginPath(); g.arc(w * 0.41, 568, 7, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.51, 568, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f97316';
      g.beginPath(); g.arc(w * 0.46, 582, 8, 0, Math.PI * 2); g.fill();
      // Red Mixue bottom plinth bar
      g.fillStyle = '#c8141c';
      g.fillRect(42, h - 78, w - 84, 64);
      g.fillStyle = '#ffffff';
      g.font = '900 30px "Inter", Arial, sans-serif';
      g.fillText('MIXUE', w * 0.5, h - 46);
    });
    const standeeMat = new THREE.MeshStandardMaterial({
      map: standeeTex,
      transparent: true,
      alphaTest: 0.45,
      roughness: 0.34,
      side: THREE.DoubleSide
    });
    addMesh(lwG, new THREE.PlaneGeometry(0.84, 1.62), standeeMat, -1.02, 0.85, 0.36, 0, 0.22, 0);
    addContactShadow(lwG, -1.02, 0.036, 0.36, 0.72, 0.45);

    // --- 4D. Glossy Red LED L-Wrap Mixue Fascia (Left Wing + Main Front Fascia) ---
    // Left wing fascia matching left wall above crimson panel (y = 4.08 .. 4.54)
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.16, 0.46, 0.24), mixueGlossRedMat, 0, 4.31, 0.08);
    // Glowing top red-white LED accent bar along left wing fascia
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.18, 0.065, 0.26), redLedStripMat, 0, 4.56, 0.10);
    // Subtle underside cove lip glow
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.10, 0.035, 0.08), coolWhiteLedMat, 0, 4.07, 0.16);

    // Main front Mixue fascia spanning from L-corner (-3.72, -6.52) to Mixue right pier (+1.52, -8.52)
    // Length = hypot(5.24, -2.00) = 5.61m! Notice the foreground column sits at ~u=0.22..0.44,
    // leaving u=0.48..0.98 100% OPEN & UNCLIPPED right of the column for 'MIXUE | SINCE 1997 • ICE CREAM & TEA'!
    const mfA = [-3.72, -6.52];
    const mfB = [1.52, -8.52];
    const mfDx = mfB[0] - mfA[0];
    const mfDz = mfB[1] - mfA[1];
    const mfLen = Math.hypot(mfDx, mfDz);
    const mfAng = Math.atan2(-mfDz, mfDx);
    const mfG = new THREE.Group();
    mfG.position.set((mfA[0] + mfB[0]) * 0.5, 0, (mfA[1] + mfB[1]) * 0.5);
    mfG.rotation.set(0, mfAng, 0);
    pov4.add(mfG);

    // Diffuse & Emissive Maps for the Main Glossy Red Mixue Fascia
    function paintMixueFascia(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#000000';
        g.fillRect(0, 0, w, h);
        // Subtle red fascia glow
        g.fillStyle = '#3a0406';
        g.fillRect(0, 0, w, h);
      } else {
        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0.0, '#d91822');
        bg.addColorStop(0.18, '#be1018');
        bg.addColorStop(0.84, '#9b0b12');
        bg.addColorStop(1.0, '#72070c');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
      }

      // Bright top LED strip highlight across entire fascia
      g.fillStyle = emissiveOnly ? '#ff6a6a' : '#ffdede';
      g.fillRect(0, 0, w, 16);

      // Left section (left of column: u = 0.05..0.28): Snow King icon + Chinese brand name
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(w * 0.14, h * 0.56, 44, 0, Math.PI * 2);
      g.fill();
      if (!emissiveOnly) {
        g.fillStyle = '#c8121a';
        g.beginPath();
        g.arc(w * 0.14, h * 0.56, 36, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(w * 0.14, h * 0.62, 20, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(w * 0.14, h * 0.44, 14, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 44px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.20, h * 0.56);

      // RIGHT OF FOREGROUND COLUMN (100% UNCLIPPED span u = 0.44 .. 0.96, sx = 41%..57%!):
      // Bold glowing white 'MIXUE' + 'SINCE 1997 • ICE CREAM & TEA'
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 90px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('MIXUE', w * 0.44, h * 0.56);

      // Crisp vertical separator + 'SINCE 1997 • ICE CREAM & TEA'
      g.fillStyle = 'rgba(255,255,255,0.84)';
      g.fillRect(w * 0.695, h * 0.28, 4, h * 0.54);

      g.fillStyle = '#ffffff';
      g.font = '800 30px "Inter", Arial, sans-serif';
      g.fillText('SINCE 1997', w * 0.715, h * 0.43);
      g.font = '800 27px "Inter", Arial, sans-serif';
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.fillText('ICE CREAM & TEA', w * 0.715, h * 0.70);
    }

    const fasciaMap = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false));
    const fasciaEmissive = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, true));
    const fasciaFrontMat = new THREE.MeshStandardMaterial({
      map: fasciaMap,
      emissive: '#ffffff',
      emissiveMap: fasciaEmissive,
      emissiveIntensity: 1.18,
      roughness: 0.16,
      metalness: 0.12
    });

    // Main front fascia beam (y = 4.02 .. 4.56)
    addMesh(
      mfG,
      new THREE.BoxGeometry(mfLen + 0.10, 0.54, 0.28),
      [mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, fasciaFrontMat, mixueGlossRedMat],
      0,
      4.29,
      0
    );
    // Bright glowing top red LED bar & lower white soffit accent
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.12, 0.065, 0.30), redLedStripMat, 0, 4.58, 0.02);
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.06, 0.04, 0.10), coolWhiteLedMat, 0, 4.01, 0.10);

    // --- 4E. Unified Bright Mixue Open Counter Interior (100% Hides Old Dark-Glass ORIENTAL Stall!) ---
    const shopDepth = 2.65;
    // Solid Mixue crimson back wall inside shop (y = 0 .. 4.65)
    const backWallTex = makeCanvasTex(512, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#b9121a');
      bg.addColorStop(0.55, '#9d0e15');
      bg.addColorStop(1.0, '#780910');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      // Warm interior backwall lighting strip
      g.fillStyle = 'rgba(255, 225, 210, 0.22)';
      g.fillRect(0, 0, w, 34);
      // Iconic white neon interior script peeking behind column: "I LOVE YOU, YOU LOVE ME • MIXUE"
      g.fillStyle = '#ffffff';
      g.font = '800 22px "Inter", Arial, sans-serif';
      g.textAlign = 'left';
      g.fillText('I LOVE YOU, YOU LOVE ME  •  MIXUE ICE CREAM & TEA', 44, 88);
      // Subtle ceramic white subway tile dado along lower kitchen wall
      g.fillStyle = '#ece9e2';
      g.fillRect(0, h * 0.52, w, h * 0.48);
      g.strokeStyle = '#d4d0c8';
      g.lineWidth = 2;
      for (let y = h * 0.56; y < h; y += 22) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
    });
    const backWallMat = new THREE.MeshStandardMaterial({
      map: backWallTex,
      emissive: '#3a0608',
      emissiveIntensity: 0.28,
      roughness: 0.34
    });
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.60, 4.66, 0.18), backWallMat, -0.15, 2.33, -shopDepth);
    // Solid left interior return wall sealing corner behind left neon wall
    addMesh(mfG, new THREE.BoxGeometry(0.18, 4.66, shopDepth + 0.5), mixueCrimsonWallMat, -mfLen * 0.5 - 0.18, 2.33, -shopDepth * 0.5);
    // Solid right matte-grey architectural corner pier of Mixue (separates Mixue cleanly from receding corridor!)
    addMesh(mfG, new THREE.BoxGeometry(0.56, 4.66, shopDepth + 0.22), pilasterGreyMat, mfLen * 0.5 - 0.12, 2.33, -shopDepth * 0.46);
    addMesh(mfG, new THREE.BoxGeometry(0.58, 0.15, shopDepth + 0.26), darkSkirtMat, mfLen * 0.5 - 0.12, 0.075, -shopDepth * 0.46);
    // Small white halal / no-smoking square info decals on the Mixue right pier (exact photo detail!)
    const decalTex = makeCanvasTex(128, 64, (g, w, h) => {
      g.fillStyle = '#f8fafc';
      g.fillRect(2, 4, 56, 56);
      g.fillRect(68, 4, 56, 56);
      g.strokeStyle = '#dc2626';
      g.lineWidth = 4;
      g.beginPath(); g.arc(30, 32, 16, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(18, 20); g.lineTo(42, 44); g.stroke();
      g.strokeStyle = '#15803d';
      g.beginPath(); g.arc(96, 32, 16, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#15803d';
      g.font = '800 11px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('HALAL', 96, 36);
    });
    addMesh(mfG, new THREE.PlaneGeometry(0.46, 0.23), new THREE.MeshStandardMaterial({ map: decalTex, roughness: 0.3 }), mfLen * 0.5 - 0.12, 2.38, 0.12);

    // Interior Mixue shop ceiling + warm kitchen light bar
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.4, 0.16, shopDepth + 0.2), whiteCeilMat, 0, 4.48, -shopDepth * 0.5);
    addMesh(mfG, new THREE.BoxGeometry(mfLen - 0.8, 0.04, 0.22), coolWhiteLedMat, -0.1, 4.38, -1.15);

    // Clean bright white-and-red Mixue service counter + stainless drink/ice-cream equipment!
    const counterW = mfLen - 0.9;
    addMesh(mfG, new THREE.BoxGeometry(counterW, 0.98, 0.78), cafeWhiteMat, -0.22, 0.49, -0.95);
    addMesh(mfG, new THREE.BoxGeometry(counterW + 0.04, 0.06, 0.84), snowGlossMat, -0.22, 1.01, -0.95);
    addMesh(mfG, new THREE.BoxGeometry(counterW + 0.02, 0.14, 0.80), mixueGlossRedMat, -0.22, 0.07, -0.95);
    // Stainless steel soft-serve dispenser machines, tea shakers & POS screens on counter
    const machGeo = new THREE.BoxGeometry(0.44, 0.62, 0.42);
    for (const mx of [-1.55, -0.85, 0.45, 1.10]) {
      addMesh(mfG, machGeo, brushedSteelMat, mx, 1.35, -1.05);
      addMesh(mfG, new THREE.BoxGeometry(0.36, 0.18, 0.04), charcoalTrimMat, mx, 1.48, -0.83);
    }
    // Dual black POS touchscreens
    for (const px of [-0.25, 0.12]) {
      addMesh(mfG, new THREE.BoxGeometry(0.28, 0.22, 0.04), charcoalTrimMat, px, 1.24, -0.78, -0.25, 0, 0);
      addMesh(mfG, new THREE.BoxGeometry(0.06, 0.16, 0.06), charcoalTrimMat, px, 1.11, -0.82);
    }

    // --- 4F. THREE ANGLED GLOWING CYAN-BLUE DIGITAL MENU TVS (Suspended right beneath Mixue fascia!) ---
    const menuData = [
      {
        title: 'ICE CREAM & SUNDAE',
        bg1: '#0284c7', bg2: '#38bdf8',
        items: [
          ['SOFT SERVE', 'RM 2.00', '#fef08a'],
          ['BOBA SUNDAE', 'RM 5.00', '#fca5a5'],
          ['STRAWBERRY', 'RM 5.00', '#f9a8d4']
        ]
      },
      {
        title: 'FRESH FRUIT TEA',
        bg1: '#0369a1', bg2: '#22d3ee',
        items: [
          ['LEMONADE', 'RM 3.00', '#fde047'],
          ['PEACH OOLONG', 'RM 4.50', '#fdba74'],
          ['PASSION TEA', 'RM 5.00', '#fde68a']
        ]
      },
      {
        title: 'MILK TEA SERIES',
        bg1: '#0284c7', bg2: '#60a5fa',
        items: [
          ['PEARL MILK TEA', 'RM 5.00', '#fcd34d'],
          ['SUPREME MIX', 'RM 6.00', '#fed7aa'],
          ['COCONUT JELLY', 'RM 5.00', '#e0f2fe']
        ]
      }
    ];

    const tvBezelGeo = new THREE.BoxGeometry(0.86, 0.52, 0.055);
    const tvScreenGeo = new THREE.PlaneGeometry(0.80, 0.46);
    const dropPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.88, 6);

    menuData.forEach((md, idx) => {
      const tx = -0.18 + idx * 0.92; // spans cleanly in the open view right of foreground column & clear of right pier!
      const ty = 3.26;
      const tz = -0.34;

      const screenTex = makeCanvasTex(384, 216, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0.0, md.bg1);
        bg.addColorStop(0.55, md.bg2);
        bg.addColorStop(1.0, '#7dd3fc');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        // Top crisp white header ribbon
        g.fillStyle = 'rgba(255,255,255,0.92)';
        g.fillRect(0, 0, w, 34);
        g.fillStyle = '#0369a1';
        g.font = '900 18px "Inter", Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(md.title, w * 0.5, 18);

        // 3 illustrated drink cards across screen
        md.items.forEach(([label, price, cupTint], j) => {
          const cx = 64 + j * 128;
          // Glossy white card pill
          g.fillStyle = 'rgba(255,255,255,0.22)';
          roundRectPath(g, cx - 54, 44, 108, 158, 12);
          g.fill();

          // Illustrated Mixue cup / soft-serve silhouette
          g.fillStyle = cupTint;
          g.beginPath();
          g.moveTo(cx - 22, 74);
          g.lineTo(cx + 22, 74);
          g.lineTo(cx + 15, 134);
          g.lineTo(cx - 15, 134);
          g.closePath();
          g.fill();
          // Cream dome / lid
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(cx, 74, 21, Math.PI, Math.PI * 2);
          g.fill();
          // Red Mixue cup band
          g.fillStyle = '#dc2626';
          g.fillRect(cx - 18, 96, 36, 12);

          // Crisp product name & yellow price badge
          g.fillStyle = '#ffffff';
          g.font = '800 12px "Inter", Arial, sans-serif';
          g.fillText(label, cx, 154);

          g.fillStyle = '#facc15';
          roundRectPath(g, cx - 34, 166, 68, 24, 10);
          g.fill();
          g.fillStyle = '#7f1d1d';
          g.font = '900 13px "Inter", Arial, sans-serif';
          g.fillText(price, cx, 179);
        });
      });

      const tvMat = new THREE.MeshStandardMaterial({
        map: screenTex,
        emissive: '#ffffff',
        emissiveMap: screenTex,
        emissiveIntensity: 1.24,
        roughness: 0.14
      });

      // Drop suspension poles up to fascia soffit
      addMesh(mfG, dropPoleGeo, charcoalTrimMat, tx - 0.28, ty + 0.52, tz - 0.02);
      addMesh(mfG, dropPoleGeo, charcoalTrimMat, tx + 0.28, ty + 0.52, tz - 0.02);
      // Angled TV chassis + glowing cyan-blue screen tilted down ~15 deg
      const tvGroup = new THREE.Group();
      tvGroup.position.set(tx, ty, tz);
      tvGroup.rotation.set(0.24, 0, 0);
      mfG.add(tvGroup);
      addMesh(tvGroup, tvBezelGeo, charcoalTrimMat, 0, 0, 0);
      addMesh(tvGroup, tvScreenGeo, tvMat, 0, 0, 0.03);
    });

    // --- 4G. Right-Corner Tripod Promo Easel ('CHILL WITH SNOW KING!') ---
    const easelTex = makeCanvasTex(320, 448, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#1e293b');
      bg.addColorStop(0.32, '#991b1b');
      bg.addColorStop(1.0, '#dc2626');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#fef08a';
      g.lineWidth = 8;
      g.strokeRect(10, 10, w - 20, h - 20);

      g.fillStyle = '#fef08a';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px "Inter", Arial, sans-serif';
      g.fillText('CHILL WITH', w * 0.5, 62);
      g.fillStyle = '#ffffff';
      g.font = '900 36px "Inter", Arial, sans-serif';
      g.fillText('SNOW KING!', w * 0.5, 106);

      // Glossy Snow King + soft-serve icons
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(w * 0.34, 240, 48, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.34, 326, 62, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f97316';
      g.beginPath(); g.arc(w * 0.34, 246, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#111827';
      g.beginPath(); g.arc(w * 0.28, 232, 6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.40, 232, 6, 0, Math.PI * 2); g.fill();

      // Sundae cup on right
      g.fillStyle = '#fef3c7';
      g.fillRect(w * 0.58, 244, 72, 110);
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(w * 0.58 + 36, 244, 38, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = '#facc15';
      g.fillRect(24, h - 68, w - 48, 42);
      g.fillStyle = '#7f1d1d';
      g.font = '900 22px "Inter", Arial, sans-serif';
      g.fillText('MIXUE  •  RM 2 CONE', w * 0.5, h - 46);
    });
    const easelG = new THREE.Group();
    easelG.position.set(1.56, 0.028, -8.38);
    easelG.rotation.set(0, -0.22, 0);
    pov4.add(easelG);
    const legGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.55, 6);
    addMesh(easelG, legGeo, charcoalTrimMat, -0.22, 0.76, 0.06, 0.10, 0, 0.14);
    addMesh(easelG, legGeo, charcoalTrimMat, 0.22, 0.76, 0.06, 0.10, 0, -0.14);
    addMesh(easelG, legGeo, charcoalTrimMat, 0, 0.74, -0.24, -0.24, 0, 0);
    addMesh(easelG, new THREE.BoxGeometry(0.66, 0.92, 0.035), charcoalTrimMat, 0, 1.38, 0.02, -0.10, 0, 0);
    addMesh(easelG, new THREE.PlaneGeometry(0.60, 0.86), new THREE.MeshStandardMaterial({ map: easelTex, roughness: 0.32 }), 0, 1.38, 0.042, -0.10, 0, 0);
    addContactShadow(easelG, 0, 0.005, -0.04, 0.75, 0.65);
  }

  // =========================================================================
  // 5. CAFÉ TABLES, MOLDED WHITE CHAIRS, MIXUE CUPS & SEATED DINERS
  // =========================================================================
  {
    const tableTopGeo = new THREE.BoxGeometry(0.68, 0.036, 0.68);
    const tableStemGeo = new THREE.CylinderGeometry(0.034, 0.040, 0.72, 8);
    const tableBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.028, 12);

    function addCafeTable(tx, tz) {
      const tg = new THREE.Group();
      tg.position.set(tx, 0.039, tz);
      pov4.add(tg);
      addMesh(tg, tableBaseGeo, cafeWhiteMat, 0, 0.014, 0);
      addMesh(tg, tableStemGeo, cafeLegMat, 0, 0.38, 0);
      addMesh(tg, tableTopGeo, cafeWhiteMat, 0, 0.75, 0);
      addContactShadow(tg, 0, 0.003, 0, 0.72, 0.72);
      return tg;
    }

    const seatGeo = new THREE.BoxGeometry(0.42, 0.042, 0.40);
    const backGeo = new THREE.BoxGeometry(0.40, 0.38, 0.038);
    const chairLegGeo = new THREE.CylinderGeometry(0.015, 0.013, 0.46, 5);
    const cupGeo = new THREE.CylinderGeometry(0.042, 0.032, 0.13, 8);
    const cupBandGeo = new THREE.CylinderGeometry(0.040, 0.036, 0.04, 8);
    const strawGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.09, 5);

    function addCafeChair(cx, cz, ry) {
      const cg = new THREE.Group();
      cg.position.set(cx, 0.039, cz);
      cg.rotation.set(0, ry, 0);
      pov4.add(cg);
      addMesh(cg, seatGeo, cafeWhiteMat, 0, 0.45, 0);
      addMesh(cg, backGeo, cafeWhiteMat, 0, 0.66, -0.19, -0.12, 0, 0);
      for (const sx of [-0.17, 0.17]) {
        for (const sz of [-0.16, 0.16]) {
          addMesh(cg, chairLegGeo, cafeLegMat, sx, 0.225, sz, sz * 0.28, 0, -sx * 0.28);
        }
      }
      addContactShadow(cg, 0, 0.003, 0, 0.58, 0.58);
      return cg;
    }

    // Table 1 (foreground left of square white column — exact photo spot!)
    const t1 = addCafeTable(-2.95, -5.05);
    addMesh(t1, cupGeo, cafeWhiteMat, -0.10, 0.835, 0.06);
    addMesh(t1, cupBandGeo, mixueGlossRedMat, -0.10, 0.835, 0.06);
    addMesh(t1, strawGeo, mixueGlossRedMat, -0.10, 0.93, 0.06, 0.12, 0, 0.1);

    // Table 2 (left seating cluster beside crimson wall with seated diners)
    const t2 = addCafeTable(-4.15, -5.65);
    addMesh(t2, cupGeo, cafeWhiteMat, 0.08, 0.835, -0.05);
    addMesh(t2, cupGeo, mixueGlossRedMat, -0.12, 0.835, 0.08);
    addCafeChair(-4.72, -5.58, Math.PI * 0.45);
    addCafeChair(-4.10, -5.06, Math.PI);
    addCafeChair(-3.55, -5.68, -Math.PI * 0.52);

    // Table 3 (right of Snow King alcove, matching the white tulip table in photo!)
    const t3 = addCafeTable(0.45, -6.10);
    addMesh(t3, cupGeo, cafeWhiteMat, 0.05, 0.83, 0.04);
    addCafeChair(0.95, -6.22, -Math.PI * 0.45);

    // Smooth well-proportioned seated café diners at Table 2 (shared lean geometries!)
    const skinMat = new THREE.MeshStandardMaterial({ color: '#d8b496', roughness: 0.58 });
    const hairMat = new THREE.MeshStandardMaterial({ color: '#1b1918', roughness: 0.72 });
    const shirtMats = [
      new THREE.MeshStandardMaterial({ color: '#9ca39f', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#1e2024', roughness: 0.74 }),
      new THREE.MeshStandardMaterial({ color: '#e5e0d5', roughness: 0.72 })
    ];
    const pantMat = new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.78 });
    const dinerTorsoGeo = new THREE.CapsuleGeometry(0.145, 0.30, 2, 7);
    const dinerHeadGeo = new THREE.SphereGeometry(0.11, 8, 6);
    const dinerHairGeo = new THREE.SphereGeometry(0.116, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.62);
    const dinerThighGeo = new THREE.CylinderGeometry(0.062, 0.056, 0.34, 6);
    const dinerShinGeo = new THREE.CylinderGeometry(0.052, 0.044, 0.38, 6);
    const dinerArmGeo = new THREE.CylinderGeometry(0.044, 0.038, 0.30, 6);

    function addSeatedDiner(dx, dz, ry, shirtIdx) {
      const dg = new THREE.Group();
      dg.position.set(dx, 0.039, dz);
      dg.rotation.set(0, ry, 0);
      pov4.add(dg);
      const sMat = shirtMats[shirtIdx % shirtMats.length];
      addMesh(dg, dinerTorsoGeo, sMat, 0, 0.76, -0.02, 0.08, 0, 0);
      addMesh(dg, dinerHeadGeo, skinMat, 0, 1.12, 0.01);
      addMesh(dg, dinerHairGeo, hairMat, 0, 1.135, -0.01, -0.18, 0, 0);
      for (const s of [-0.085, 0.085]) {
        addMesh(dg, dinerThighGeo, pantMat, s, 0.51, 0.14, Math.PI * 0.48, 0, 0);
        addMesh(dg, dinerShinGeo, pantMat, s, 0.25, 0.28, -0.05, 0, 0);
      }
      for (const s of [-0.175, 0.175]) {
        addMesh(dg, dinerArmGeo, sMat, s, 0.79, 0.08, 0.85, 0, s * -0.4);
      }
    }

    addSeatedDiner(-4.68, -5.58, Math.PI * 0.45, 0);
    addSeatedDiner(-4.10, -5.08, Math.PI, 1);
    addSeatedDiner(-3.58, -5.68, -Math.PI * 0.52, 2);
  }

  // =========================================================================
  // 6. OPEN RECEDING 1UE CORRIDOR + COLORFUL RAINBOW-RIBBON SCULPTURAL WALL
  //    Cleanly blocks the base olive-green 'G' elevator lobby behind localZ = -10.76
  //    with 1UE's authentic colorful vertical ribbon feature wall & receding mall vista!
  // =========================================================================
  {
    // 14 curved 3D vertical rainbow-ribbon architectural slats curving along the left side of the receding corridor!
    const ribbonPalette = [
      '#c81e28', '#ea580c', '#eab308', '#f5f2eb',
      '#0d9488', '#1d4ed8', '#7c3aed', '#e11d48',
      '#f97316', '#facc15', '#22c55e', '#0284c7'
    ];
    const ribbonMats = ribbonPalette.map((hex) => new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.34,
      metalness: 0.08
    }));
    const slatGeo = new THREE.BoxGeometry(0.085, 3.65, 0.26);

    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const sx = 1.48 + t * 0.96 + Math.sin(t * Math.PI * 1.6) * 0.12;
      const sz = -8.95 - t * 1.40;
      const sry = 0.28 + Math.sin(t * Math.PI) * 0.22;
      addMesh(pov4, slatGeo, ribbonMats[i % ribbonMats.length], sx, 1.85, sz, 0, sry, 0);
    }

    // Perspective-painted softly lit receding 1UE corridor vista (sits at localZ = -10.42, 100% concealing olive lift!)
    const vistaTex = makeCanvasTex(512, 512, (g, w, h) => {
      // Soft atmospheric warm-cream mall depth gradient
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#70747b');
      bg.addColorStop(0.32, '#c8c4bc');
      bg.addColorStop(0.56, '#ebe5d8');
      bg.addColorStop(1.0, '#dfd4be');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Receding striped ceiling lines converging to vanishing point (w*0.58, h*0.54)
      const vx = w * 0.56;
      const vy = h * 0.54;
      g.strokeStyle = 'rgba(72, 75, 82, 0.38)';
      g.lineWidth = 4;
      for (let i = 0; i < 10; i++) {
        const topX = (i / 9) * w;
        g.beginPath(); g.moveTo(topX, 0); g.lineTo(vx, vy * 0.72); g.stroke();
      }
      // Subtle receding left colorful rainbow columns fading into distance
      const cols = ['#c81e28', '#ea580c', '#eab308', '#15803d', '#1d4ed8'];
      cols.forEach((c, idx) => {
        g.fillStyle = c;
        g.globalAlpha = 0.78 - idx * 0.10;
        g.fillRect(idx * 34, h * 0.26, 26, h * 0.42);
      });
      g.globalAlpha = 1.0;

      // Receding sunlit far mall hallway opening
      const hallG = g.createLinearGradient(vx - 85, h * 0.28, vx + 85, h * 0.74);
      hallG.addColorStop(0, '#d8e2e6');
      hallG.addColorStop(0.5, '#f4f0e6');
      hallG.addColorStop(1, '#d8d0c0');
      g.fillStyle = hallG;
      g.fillRect(vx - 72, h * 0.32, 144, h * 0.40);

      // Right receding warm wall edge continuing seamlessly from Pasar Eatai
      g.fillStyle = '#ddd8ce';
      g.beginPath();
      g.moveTo(w, 0);
      g.lineTo(vx + 68, h * 0.30);
      g.lineTo(vx + 68, h * 0.72);
      g.lineTo(w, h);
      g.closePath();
      g.fill();

      // Tiny glowing green Malaysian KELUAR exit sign hanging in distance (exact photo detail!)
      g.fillStyle = '#10b981';
      g.fillRect(vx - 26, h * 0.29, 52, 18);
      g.fillStyle = '#ffffff';
      g.font = '800 10px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('KELUAR', vx, h * 0.29 + 13);

      // Soft warm floor tile sheen + subtle walking shopper silhouette in deep distance
      g.fillStyle = 'rgba(255, 250, 236, 0.35)';
      g.beginPath();
      g.moveTo(vx - 60, h * 0.72);
      g.lineTo(vx + 60, h * 0.72);
      g.lineTo(w * 0.92, h);
      g.lineTo(w * 0.08, h);
      g.closePath();
      g.fill();

      // Distant soft shopper silhouette for scale
      g.fillStyle = 'rgba(42, 46, 54, 0.62)';
      g.beginPath(); g.arc(vx - 6, h * 0.56, 8, 0, Math.PI * 2); g.fill();
      g.fillRect(vx - 16, h * 0.58, 20, 48);
      g.fillRect(vx - 14, h * 0.67, 7, 36);
      g.fillRect(vx - 3, h * 0.67, 7, 36);
    });
    const vistaMat = new THREE.MeshStandardMaterial({
      map: vistaTex,
      emissive: '#ffffff',
      emissiveMap: vistaTex,
      emissiveIntensity: 0.22,
      roughness: 0.60
    });
    addMesh(pov4, new THREE.PlaneGeometry(3.4, 4.92), vistaMat, 2.25, 2.46, -10.42);
  }

  // =========================================================================
  // 7. CONTINUOUS FLOOR-TO-CEILING 'PASAR EATAI / COMING SOON' HOARDING WALL
  //    Spans continuously past the right frame edge (sx > 120%) to far corridor (sx = 64%),
  //    from dark floor skirting (y = 0) straight into the transverse baffle ceiling (y = 4.86)!
  //    Features unclipped typography over soft grey watercolor mountains, rich photographic
  //    Asian street-food bowls ('MEAT BUNS', Penang Prawn Mee, dumplings) & warm scalloped wall-wash!
  // =========================================================================
  {
    const peA = [3.22, -10.40]; // far-left end meeting corridor vista (sx = 64%)
    const peB = [4.68, -2.65];  // near-right end well past right frame edge (sx > 125%!)
    const peDx = peB[0] - peA[0];
    const peDz = peB[1] - peA[1];
    const peLen = Math.hypot(peDx, peDz); // ~7.88m continuous hoarding span!
    const peH = 4.86;
    const peAng = Math.atan2(-peDz, peDx); // front normal faces (-X, +Z) directly into concourse; u=0 far-left -> u=1 near-right!

    function drawFoodBowl(g, cx, cy, r, kind) {
      g.save();
      // Grounded soft studio drop shadow beneath bowl on hoarding poster
      const sh = g.createRadialGradient(cx + 12, cy + 16, r * 0.25, cx + 10, cy + 14, r * 1.18);
      sh.addColorStop(0, 'rgba(35, 30, 26, 0.36)');
      sh.addColorStop(1, 'rgba(35, 30, 26, 0.0)');
      g.fillStyle = sh;
      g.beginPath();
      g.arc(cx + 10, cy + 14, r * 1.18, 0, Math.PI * 2);
      g.fill();

      // Ceramic bowl outer rim
      const rimCol = kind === 'noodle' ? '#2c4c48' : kind === 'buns' ? '#3d2c28' : '#7c5338';
      const rimGrad = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rimGrad.addColorStop(0, '#f3efe8');
      rimGrad.addColorStop(0.25, rimCol);
      rimGrad.addColorStop(1, '#1c1917');
      g.fillStyle = rimGrad;
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();

      // Ceramic inner glossy lip
      g.strokeStyle = 'rgba(255, 250, 240, 0.65)';
      g.lineWidth = Math.max(3, r * 0.045);
      g.beginPath();
      g.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
      g.stroke();

      const ir = r * 0.86;
      if (kind === 'noodle') {
        // Rich glossy spicy orange-red Penang Prawn Mee / Curry Laksa broth
        const broth = g.createRadialGradient(cx - ir * 0.2, cy - ir * 0.2, ir * 0.1, cx, cy, ir);
        broth.addColorStop(0.0, '#ea580c');
        broth.addColorStop(0.55, '#b91c1c');
        broth.addColorStop(1.0, '#69120e');
        g.fillStyle = broth;
        g.beginPath();
        g.arc(cx, cy, ir, 0, Math.PI * 2);
        g.fill();

        // Swirling golden egg noodles inside broth
        g.strokeStyle = '#fcd34d';
        g.lineWidth = r * 0.042;
        g.lineCap = 'round';
        for (let n = 0; n < 9; n++) {
          const ny = cy - ir * 0.42 + n * (ir * 0.11);
          g.beginPath();
          g.moveTo(cx - ir * 0.62, ny);
          g.bezierCurveTo(cx - ir * 0.18, ny - 22, cx + ir * 0.22, ny + 22, cx + ir * 0.56, ny - 6);
          g.stroke();
        }

        // Half jammy soft-boiled egg
        g.fillStyle = '#fefce8';
        g.beginPath();
        g.ellipse(cx - ir * 0.36, cy - ir * 0.26, ir * 0.26, ir * 0.20, -0.35, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#f59e0b';
        g.beginPath();
        g.arc(cx - ir * 0.34, cy - ir * 0.25, ir * 0.12, 0, Math.PI * 2);
        g.fill();

        // Curled glazed pink-orange prawns with stripes
        for (const [px, py, rot] of [[cx + ir * 0.28, cy - ir * 0.18, 0.5], [cx + ir * 0.10, cy + ir * 0.34, 2.2]]) {
          g.save();
          g.translate(px, py);
          g.rotate(rot);
          g.strokeStyle = '#fb7185';
          g.lineWidth = r * 0.14;
          g.beginPath();
          g.arc(0, 0, ir * 0.22, -0.4, Math.PI * 0.95);
          g.stroke();
          g.strokeStyle = '#fff1f2';
          g.lineWidth = r * 0.03;
          g.beginPath();
          g.arc(0, 0, ir * 0.22, -0.1, Math.PI * 0.75);
          g.stroke();
          g.restore();
        }

        // Fresh emerald scallion rings & chili flecks + glossy soup specular highlights
        g.fillStyle = '#22c55e';
        for (let k = 0; k < 14; k++) {
          const a = k * 0.9;
          const d = (0.18 + (k % 4) * 0.16) * ir;
          g.beginPath();
          g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.032, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = 'rgba(255, 240, 210, 0.32)';
        g.beginPath();
        g.ellipse(cx - ir * 0.12, cy - ir * 0.52, ir * 0.16, ir * 0.05, -0.2, 0, Math.PI * 2);
        g.fill();

        // Dark bamboo chopsticks resting diagonally over rim
        g.strokeStyle = '#3b2414';
        g.lineWidth = r * 0.055;
        g.beginPath();
        g.moveTo(cx + ir * 0.05, cy - ir * 0.05);
        g.lineTo(cx + r * 1.15, cy - r * 0.92);
        g.moveTo(cx + ir * 0.18, cy + ir * 0.08);
        g.lineTo(cx + r * 1.24, cy - r * 0.72);
        g.stroke();
      } else if (kind === 'buns') {
        // Warm glazed stoneware bowl filled with crispy golden-seared Malaysian/Chinese Meat Buns (Siu Bao)
        const baseG = g.createRadialGradient(cx, cy, ir * 0.1, cx, cy, ir);
        baseG.addColorStop(0.0, '#78350f');
        baseG.addColorStop(1.0, '#29150b');
        g.fillStyle = baseG;
        g.beginPath();
        g.arc(cx, cy, ir, 0, Math.PI * 2);
        g.fill();

        // 4 plump glossy caramelized golden-brown meat buns clustered naturally
        const bunOffsets = [
          [-0.28, -0.22, 0.36],
          [0.28, -0.18, 0.35],
          [-0.22, 0.28, 0.34],
          [0.26, 0.25, 0.36],
          [0.0, 0.02, 0.38]
        ];
        for (const [bx, by, br] of bunOffsets) {
          const px = cx + bx * ir;
          const py = cy + by * ir;
          const rad = br * ir;
          const bg = g.createRadialGradient(px - rad * 0.28, py - rad * 0.28, rad * 0.1, px, py, rad);
          bg.addColorStop(0.0, '#fef3c7');
          bg.addColorStop(0.42, '#e2a355');
          bg.addColorStop(0.82, '#9a4d1a');
          bg.addColorStop(1.0, '#5c280c');
          g.fillStyle = bg;
          g.beginPath();
          g.arc(px, py, rad, 0, Math.PI * 2);
          g.fill();
          // Toasted sesame seeds & caramelized glaze pinpoint highlight
          g.fillStyle = '#fef9c3';
          for (let s = 0; s < 5; s++) {
            const sa = s * 1.25;
            g.beginPath();
            g.ellipse(px + Math.cos(sa) * rad * 0.35, py + Math.sin(sa) * rad * 0.35, 3, 1.5, sa, 0, Math.PI * 2);
            g.fill();
          }
        }
        // Green scallion garnish sprinkle
        g.fillStyle = '#16a34a';
        for (let k = 0; k < 10; k++) {
          g.beginPath();
          g.arc(cx + Math.cos(k * 1.1) * ir * 0.45, cy + Math.sin(k * 1.1) * ir * 0.45, r * 0.03, 0, Math.PI * 2);
          g.fill();
        }
      } else {
        // Golden crispy street-food fried dumplings & dipping bowl
        const dG = g.createRadialGradient(cx, cy, ir * 0.1, cx, cy, ir);
        dG.addColorStop(0, '#fde68a');
        dG.addColorStop(1, '#b45309');
        g.fillStyle = dG;
        g.beginPath();
        g.arc(cx, cy, ir, 0, Math.PI * 2);
        g.fill();
        for (let d = 0; d < 5; d++) {
          const a = (d / 5) * Math.PI * 2;
          const dx = cx + Math.cos(a) * ir * 0.42;
          const dy = cy + Math.sin(a) * ir * 0.42;
          g.save();
          g.translate(dx, dy);
          g.rotate(a + 0.6);
          g.fillStyle = '#f59e0b';
          g.beginPath();
          g.ellipse(0, 0, ir * 0.28, ir * 0.16, 0, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#fef3c7';
          g.beginPath();
          g.ellipse(-2, -3, ir * 0.18, ir * 0.07, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        // Center chili dipping sauce cup
        g.fillStyle = '#dc2626';
        g.beginPath();
        g.arc(cx, cy, ir * 0.24, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    function paintPasarEataiWall(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#000000';
        g.fillRect(0, 0, w, h);
        // 6 soft scalloped warm ceiling wall-wash spotlight cones (glows gently from ceiling!)
        for (let s = 0; s < 6; s++) {
          const sx = w * (0.10 + s * 0.165);
          const cone = g.createRadialGradient(sx, h * 0.04, 18, sx, h * 0.26, h * 0.44);
          cone.addColorStop(0.0, 'rgba(255, 244, 214, 0.95)');
          cone.addColorStop(0.42, 'rgba(245, 224, 182, 0.48)');
          cone.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
          g.fillStyle = cone;
          g.beginPath();
          g.moveTo(sx - 35, 0);
          g.lineTo(sx + 35, 0);
          g.lineTo(sx + 210, h * 0.56);
          g.lineTo(sx - 210, h * 0.56);
          g.closePath();
          g.fill();
        }
        return;
      }

      // 1) Soft warm pearl-white architectural hoarding backdrop
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#dbd8d1');
      bg.addColorStop(0.24, '#eeece6');
      bg.addColorStop(0.75, '#e8e5de');
      bg.addColorStop(1.0, '#d7d3cb');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // 2) Soft misty grey-sage watercolor Asian mountain silhouettes (signature Pasar Eatai visual!)
      // Back pale mountain domes
      const drawHill = (cx, baseY, rx, ry, colTop, colBot) => {
        const hg = g.createLinearGradient(cx, baseY - ry, cx, baseY);
        hg.addColorStop(0.0, colTop);
        hg.addColorStop(0.75, colBot);
        hg.addColorStop(1.0, 'rgba(232, 229, 222, 0.0)');
        g.fillStyle = hg;
        g.beginPath();
        g.ellipse(cx, baseY, rx, ry, 0, Math.PI, Math.PI * 2);
        g.fill();
      };
      drawHill(w * 0.18, h * 0.90, w * 0.20, h * 0.48, 'rgba(166, 174, 174, 0.55)', 'rgba(198, 202, 200, 0.22)');
      drawHill(w * 0.47, h * 0.88, w * 0.22, h * 0.64, 'rgba(138, 152, 150, 0.68)', 'rgba(182, 190, 188, 0.28)');
      drawHill(w * 0.72, h * 0.92, w * 0.24, h * 0.56, 'rgba(154, 164, 165, 0.58)', 'rgba(196, 200, 200, 0.20)');
      drawHill(w * 0.94, h * 0.90, w * 0.20, h * 0.50, 'rgba(148, 158, 162, 0.54)', 'rgba(194, 198, 198, 0.18)');
      // Foreground softer sage-grey rolling mist hills
      drawHill(w * 0.34, h * 0.98, w * 0.18, h * 0.32, 'rgba(130, 140, 142, 0.48)', 'rgba(170, 176, 176, 0.18)');
      drawHill(w * 0.60, h * 0.98, w * 0.20, h * 0.36, 'rgba(122, 134, 138, 0.52)', 'rgba(164, 170, 172, 0.16)');
      drawHill(w * 0.84, h * 0.98, w * 0.22, h * 0.40, 'rgba(114, 128, 134, 0.50)', 'rgba(160, 168, 172, 0.14)');

      // Soft warm mist veil near bottom of mountains
      const mist = g.createLinearGradient(0, h * 0.52, 0, h * 0.96);
      mist.addColorStop(0.0, 'rgba(240, 237, 230, 0.0)');
      mist.addColorStop(0.6, 'rgba(235, 232, 224, 0.32)');
      mist.addColorStop(1.0, 'rgba(218, 214, 206, 0.55)');
      g.fillStyle = mist;
      g.fillRect(0, h * 0.52, w, h * 0.44);

      // 3) 6 Scalloped warm ceiling wall-wash spotlights across upper wall (AAA lightmap richness!)
      for (let s = 0; s < 6; s++) {
        const sx = w * (0.10 + s * 0.165);
        const cone = g.createRadialGradient(sx, h * 0.02, 14, sx, h * 0.24, h * 0.46);
        cone.addColorStop(0.0, 'rgba(255, 250, 235, 0.72)');
        cone.addColorStop(0.48, 'rgba(252, 242, 218, 0.30)');
        cone.addColorStop(1.0, 'rgba(255, 250, 235, 0.0)');
        g.fillStyle = cone;
        g.beginPath();
        g.moveTo(sx - 44, 0);
        g.lineTo(sx + 44, 0);
        g.lineTo(sx + 225, h * 0.58);
        g.lineTo(sx - 225, h * 0.58);
        g.closePath();
        g.fill();
      }

      // 4) Unclipped, Tall Condensed Slate-Charcoal 'PASAR EATAI / COMING SOON' Hero Typography!
      // Centered around u = 0.49 (sx = 77%..86% — dead-on exact photo match, generous margins!)
      g.save();
      g.translate(w * 0.495, h * 0.44);
      g.scale(0.78, 1.18); // Authentic tall condensed grotesque proportions!
      g.fillStyle = '#383e46';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 128px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('PASAR EATAI', 0, 0);
      g.restore();

      g.save();
      g.translate(w * 0.495, h * 0.575);
      g.scale(0.84, 1.08);
      g.fillStyle = '#525862';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 54px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('COMING SOON', 0, 0);
      g.restore();

      // 5) Rich Painterly Photographic Asian Street-Food Dishes along lower-right!
      // Bowl 3: Golden street-food dumplings (mid-left of food cluster, sx ≈ 80%)
      drawFoodBowl(g, w * 0.56, h * 0.80, 84, 'dumpling');

      // Bowl 2: Iconic 'MEAT BUNS' stoneware bowl + crisp arched header (sx ≈ 88%!)
      drawFoodBowl(g, w * 0.69, h * 0.76, 128, 'buns');
      g.save();
      g.fillStyle = '#2d3748';
      g.font = '900 38px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('MEAT BUNS', w * 0.69, h * 0.595);
      g.restore();

      // Bowl 1: Giant rich spicy red Penang Prawn Mee / Noodle Soup bowl cleanly framed at right foreground (sx ≈ 96%!)
      drawFoodBowl(g, w * 0.815, h * 0.72, 168, 'noodle');
      g.save();
      g.fillStyle = '#2d3748';
      g.font = '900 32px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('PENANG PRAWN MEE', w * 0.810, h * 0.515);
      g.restore();

      // 6) Subtle vertical hoarding panel joint hairlines + soft floor/ceiling AO shading
      g.strokeStyle = 'rgba(110, 108, 102, 0.16)';
      g.lineWidth = 2;
      for (let p = 1; p < 8; p++) {
        const px = (p / 8) * w;
        g.beginPath(); g.moveTo(px, 0); g.lineTo(px, h); g.stroke();
      }
      // Top soffit ambient shadow & bottom dark charcoal skirting band
      const topAO = g.createLinearGradient(0, 0, 0, 74);
      topAO.addColorStop(0, 'rgba(32, 34, 38, 0.34)');
      topAO.addColorStop(1, 'rgba(32, 34, 38, 0.0)');
      g.fillStyle = topAO;
      g.fillRect(0, 0, w, 74);

      const botAO = g.createLinearGradient(0, h - 80, 0, h - 28);
      botAO.addColorStop(0, 'rgba(28, 28, 30, 0.0)');
      botAO.addColorStop(1, 'rgba(28, 28, 30, 0.24)');
      g.fillStyle = botAO;
      g.fillRect(0, h - 80, w, 52);

      g.fillStyle = '#232428';
      g.fillRect(0, h - 28, w, 28);
    }

    const pasarDiffTex = makeCanvasTex(2048, 1024, (g, w, h) => paintPasarEataiWall(g, w, h, false));
    const pasarEmTex = makeCanvasTex(512, 256, (g, w, h) => paintPasarEataiWall(g, w, h, true));
    const pasarMat = new THREE.MeshStandardMaterial({
      map: pasarDiffTex,
      emissive: '#fff4dc',
      emissiveMap: pasarEmTex,
      emissiveIntensity: 0.26,
      roughness: 0.44,
      metalness: 0.02
    });

    const peMidX = (peA[0] + peB[0]) * 0.5;
    const peMidZ = (peA[1] + peB[1]) * 0.5;
    // Solid continuous floor-to-ceiling hoarding wall (0.20m thick BoxGeometry so zero backface leaks!)
    addMesh(
      pov4,
      new THREE.BoxGeometry(peLen, peH, 0.20),
      [pilasterGreyMat, pilasterGreyMat, whiteCeilMat, darkSkirtMat, pasarMat, pilasterGreyMat],
      peMidX,
      peH * 0.5,
      peMidZ,
      0,
      peAng,
      0
    );
    // Subtle dark recessed floor skirting shoe protruding 1.5cm along entire Pasar Eatai wall base
    addMesh(pov4, new THREE.BoxGeometry(peLen + 0.04, 0.13, 0.23), darkSkirtMat, peMidX, 0.065, peMidZ, 0, peAng, 0);
  }

  // =========================================================================
  // 8. TRANSVERSE BRUSHED-GREY + MULTI-COLOR LINEAR BAFFLE CEILING
  //    ONLY OVER THE RIGHT-HAND CONCOURSE CORRIDOR (sx = 58%..100%)!
  //    Baffles run TRANSVERSELY (crosswise along X) beneath a dark charcoal acoustic plenum
  //    at localY = 4.86 (cleanly below southDuct 4.90!) with recessed warm linear LED bars!
  // =========================================================================
  {
    const plenumY = 4.86;
    const plenumMat = new THREE.MeshStandardMaterial({
      color: '#2a2d33',
      roughness: 0.84,
      metalness: 0.10
    });
    const greyBaffleMat = new THREE.MeshStandardMaterial({
      color: '#919498',
      roughness: 0.34,
      metalness: 0.52
    });
    const lightGreyBaffleMat = new THREE.MeshStandardMaterial({
      color: '#b0b3b8',
      roughness: 0.32,
      metalness: 0.48
    });
    // Authentic 1UE multi-color accent baffle tiers (right-side stepped ribs above Pasar Eatai!)
    const colorBaffleMats = [
      new THREE.MeshStandardMaterial({ color: '#c41e26', roughness: 0.36, metalness: 0.14 }), // crimson red
      new THREE.MeshStandardMaterial({ color: '#e65c1c', roughness: 0.36, metalness: 0.14 }), // burnt orange
      new THREE.MeshStandardMaterial({ color: '#e3a81e', roughness: 0.36, metalness: 0.14 }), // warm yellow
      new THREE.MeshStandardMaterial({ color: '#1e4ea8', roughness: 0.36, metalness: 0.14 }), // cobalt blue
      new THREE.MeshStandardMaterial({ color: '#eaecef', roughness: 0.36, metalness: 0.12 })  // crisp white
    ];

    // Dark recessed acoustic plenum ONLY over the right concourse corridor (trims tightly along Pasar Eatai wall!)
    // rotation.x = -Math.PI / 2 maps shape +Y -> local -Z (in front of camera!), depth 0.06 gives outward -Y bottom face!
    const plenumShape = new THREE.Shape();
    plenumShape.moveTo(0.85, 1.8);
    plenumShape.lineTo(4.82, 2.5);
    plenumShape.lineTo(3.38, 10.6);
    plenumShape.lineTo(1.45, 10.6);
    plenumShape.closePath();
    const plenumGeo = new THREE.ExtrudeGeometry(plenumShape, {
      depth: 0.06,
      bevelEnabled: false
    });
    addMesh(pov4, plenumGeo, plenumMat, 0, plenumY, 0, -Math.PI / 2, 0, 0);

    // 32 sleek TRANSVERSE (crosswise along X!) linear baffles spaced every 0.27m along localZ
    const numBaffles = 32;
    const zStart = -1.95;
    const zStep = -0.27;
    const mainBaffleGeo = new THREE.BoxGeometry(1.0, 0.18, 0.065);
    const colorAccentGeo = new THREE.BoxGeometry(1.0, 0.10, 0.072);

    for (let i = 0; i < numBaffles; i++) {
      const bz = zStart + i * zStep;
      const frac = i / (numBaffles - 1);
      // Left edge hugs the white drop-ceiling divider step cleanly
      const xLeft = 0.96 + frac * 0.58;
      // Right edge meets the Pasar Eatai hoarding wall cleanly!
      const xRight = 4.78 - frac * 1.48;
      const span = Math.max(1.2, xRight - xLeft);
      const midX = (xLeft + xRight) * 0.5;

      // Sleek brushed metallic warm-grey transverse primary baffle fin
      const fin = addMesh(
        pov4,
        mainBaffleGeo,
        i % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat,
        midX,
        plenumY - 0.11,
        bz
      );
      fin.scale.set(span, 1, 1);

      // Stepped multi-color 1UE accent undersides on the right 48% of the transverse span (exact photo match!)
      const colSpan = span * 0.48;
      const colMidX = xRight - colSpan * 0.5 - 0.04;
      const accentMat = colorBaffleMats[Math.floor(i / 2) % colorBaffleMats.length];
      const accent = addMesh(pov4, colorAccentGeo, accentMat, colMidX, plenumY - 0.20, bz);
      accent.scale.set(colSpan, 1, 1);
    }

    // Two slim recessed glowing warm-white linear LED strip bars tucked cleanly between the transverse baffles!
    const ledStripGeo = new THREE.BoxGeometry(0.11, 0.036, 8.3);
    addMesh(pov4, ledStripGeo, warmLedMat, 2.55, plenumY - 0.21, -6.15, 0, -0.07, 0);
    addMesh(pov4, ledStripGeo, warmLedMat, 3.45, plenumY - 0.21, -6.05, 0, -0.14, 0);

    // Compact matte-black ceiling track-spotlight cluster (subtle AAA realism accent at sx=64%, sy=24%!)
    addMesh(pov4, new THREE.BoxGeometry(0.32, 0.16, 0.44), charcoalTrimMat, 2.25, plenumY - 0.34, -6.85, 0, -0.12, 0);
    addMesh(pov4, new THREE.CylinderGeometry(0.055, 0.055, 0.18, 10), charcoalTrimMat, 2.42, plenumY - 0.38, -6.78, 0.4, 0, -0.5);
  }

  // =========================================================================
  // 9. DISTANT CONCOURSE SHOPPERS (Right Promenade — Natural Scale & Life!)
  //    Clean smooth stylized figures walking along the Pasar Eatai corridor with contact shadows.
  // =========================================================================
  {
    const skinWalkMat = new THREE.MeshStandardMaterial({ color: '#d8b698', roughness: 0.60 });
    const hairWalkMat = new THREE.MeshStandardMaterial({ color: '#1a1817', roughness: 0.72 });
    const outfitBlackMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.74 });
    const outfitNavyMat = new THREE.MeshStandardMaterial({ color: '#242b3c', roughness: 0.72 });
    const toteCyanMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.48 });

    const walkLegGeo = new THREE.CylinderGeometry(0.058, 0.048, 0.74, 6);
    const walkTorsoGeo = new THREE.CapsuleGeometry(0.145, 0.42, 2, 7);
    const walkArmGeo = new THREE.CylinderGeometry(0.044, 0.036, 0.48, 6);
    const walkHeadGeo = new THREE.SphereGeometry(0.105, 8, 6);
    const walkHairGeo = new THREE.SphereGeometry(0.112, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.66);
    const toteGeo = new THREE.BoxGeometry(0.08, 0.28, 0.26);

    function addWalkingShopper(wx, wz, ry, heightScale, hasTote) {
      const wg = new THREE.Group();
      wg.position.set(wx, 0.015, wz);
      wg.rotation.set(0, ry, 0);
      wg.scale.set(heightScale, heightScale, heightScale);
      pov4.add(wg);

      addMesh(wg, walkLegGeo, outfitBlackMat, -0.085, 0.42, 0.06, -0.16, 0, 0);
      addMesh(wg, walkLegGeo, outfitBlackMat, 0.085, 0.42, -0.06, 0.16, 0, 0);
      addMesh(wg, walkTorsoGeo, hasTote ? outfitNavyMat : outfitBlackMat, 0, 1.08, 0);
      addMesh(wg, walkArmGeo, skinWalkMat, -0.19, 1.02, -0.03, 0.12, 0, 0.08);
      addMesh(wg, walkArmGeo, skinWalkMat, 0.19, 1.02, 0.03, -0.12, 0, -0.08);
      addMesh(wg, walkHeadGeo, skinWalkMat, 0, 1.52, 0);
      addMesh(wg, walkHairGeo, hairWalkMat, 0, 1.535, -0.01, -0.12, 0, 0);
      if (hasTote) {
        addMesh(wg, toteGeo, toteCyanMat, -0.25, 0.70, 0.02);
      }
      addContactShadow(wg, 0, 0.012, 0, 0.62, 0.56);
    }

    // Two casual walkers strolling past Pasar Eatai in mid-distance (clear of text & bowls!)
    addWalkingShopper(2.35, -8.55, 0.15, 0.96, false);
    addWalkingShopper(2.82, -7.85, 0.10, 0.94, true);
  }

  return { group };
}
