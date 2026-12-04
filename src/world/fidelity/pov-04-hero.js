// Round-29 Phase 4 AAA Hero Module: POV-04 (G 1UE — Mixue Snow King, Pasar Eatai & Striped Ceiling)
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

  // ---- Canvas2D Helpers (always pass { willReadFrequently: true }) ----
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

  // ---- Rich Grounded Contact Shadow Disc & Linear Wall-Base AO Strip Textures ----
  const aoDiscTex = makeCanvasTex(128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    grad.addColorStop(0.0, 'rgba(14, 12, 14, 0.66)');
    grad.addColorStop(0.48, 'rgba(14, 12, 14, 0.36)');
    grad.addColorStop(0.82, 'rgba(14, 12, 14, 0.10)');
    grad.addColorStop(1.0, 'rgba(14, 12, 14, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const aoDiscMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });
  const aoDiscGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(parent, x, y, z, sx, sz) {
    const m = new THREE.Mesh(aoDiscGeo, aoDiscMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.scale.set(sx, sz, 1);
    m.userData.noMerge = true;
    m.renderOrder = 4;
    parent.add(m);
    return m;
  }

  // Soft linear floor-wall contact AO strip (fades from dark wall baseboard out onto floor!)
  const wallAoTex = makeCanvasTex(64, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, 'rgba(16, 14, 16, 0.44)');
    grad.addColorStop(0.35, 'rgba(16, 14, 16, 0.18)');
    grad.addColorStop(1.0, 'rgba(16, 14, 16, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const wallAoMat = new THREE.MeshBasicMaterial({
    map: wallAoTex,
    transparent: true,
    depthWrite: false
  });

  // ---- Procedural Brushed Stainless Steel Texture (True Satin Specular Grain!) ----
  const brushedSteelTex = makeCanvasTex(256, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#d8dee6');
    bg.addColorStop(0.30, '#edf1f6');
    bg.addColorStop(0.58, '#bfc7d1');
    bg.addColorStop(0.84, '#dfe4ec');
    bg.addColorStop(1.0, '#aeb6c1');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    // Fine horizontal brushed stainless grain streaks
    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + ((y * 37) % 9) * 0.012;
      g.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${a})` : `rgba(45,52,64,${a * 0.85})`;
      g.fillRect(0, y, w, 1);
    }
  });

  // ---- Shared Calibrated PBR Materials ----
  const columnPlasterMat = new THREE.MeshStandardMaterial({
    color: '#efebe2',
    roughness: 0.44,
    metalness: 0.03
  });
  const columnShadeMat = new THREE.MeshStandardMaterial({
    color: '#ddd8ce',
    roughness: 0.48,
    metalness: 0.03
  });
  const whiteCeilMat = new THREE.MeshStandardMaterial({
    color: '#eceae4',
    roughness: 0.50,
    metalness: 0.02
  });
  const whiteCeilLipMat = new THREE.MeshStandardMaterial({
    color: '#dad8d2',
    roughness: 0.46,
    metalness: 0.03
  });
  const pilasterGreyMat = new THREE.MeshStandardMaterial({
    color: '#babec5',
    roughness: 0.42,
    metalness: 0.08
  });
  const darkSkirtMat = new THREE.MeshStandardMaterial({
    color: '#1e2024',
    roughness: 0.48,
    metalness: 0.22
  });
  const charcoalTrimMat = new THREE.MeshStandardMaterial({
    color: '#1b1d22',
    roughness: 0.34,
    metalness: 0.44
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    map: brushedSteelTex,
    color: '#e2e7ee',
    roughness: 0.21,
    metalness: 0.86
  });
  const brushedSteelDarkMat = new THREE.MeshStandardMaterial({
    map: brushedSteelTex,
    color: '#adb5bf',
    roughness: 0.28,
    metalness: 0.82
  });
  const alcoveCrimsonMat = new THREE.MeshStandardMaterial({
    color: '#9e0b13',
    emissive: '#380306',
    emissiveIntensity: 0.26,
    roughness: 0.25,
    metalness: 0.12
  });
  const mixueCrimsonWallMat = new THREE.MeshStandardMaterial({
    color: '#a61018',
    roughness: 0.36,
    metalness: 0.06
  });
  const mixueGlossRedMat = new THREE.MeshStandardMaterial({
    color: '#c9121a',
    emissive: '#54070b',
    emissiveIntensity: 0.32,
    roughness: 0.16,
    metalness: 0.14
  });
  const redBorderMat = new THREE.MeshStandardMaterial({
    color: '#c61c26',
    roughness: 0.42,
    metalness: 0.05
  });
  const snowGlossMat = new THREE.MeshStandardMaterial({
    color: '#fafaf7',
    roughness: 0.10,
    metalness: 0.04
  });
  const snowCapeMat = new THREE.MeshStandardMaterial({
    color: '#b80f18',
    roughness: 0.20,
    metalness: 0.10
  });
  const carrotOrangeMat = new THREE.MeshStandardMaterial({
    color: '#f97316',
    roughness: 0.18,
    metalness: 0.04
  });
  const jetEyeMat = new THREE.MeshStandardMaterial({
    color: '#101216',
    roughness: 0.08,
    metalness: 0.14
  });
  const blushPinkMat = new THREE.MeshStandardMaterial({
    color: '#f69aa8',
    roughness: 0.36,
    metalness: 0.02
  });
  const cafeWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2f0eb',
    roughness: 0.26,
    metalness: 0.06
  });
  const cafeLegMat = new THREE.MeshStandardMaterial({
    color: '#d4d6da',
    roughness: 0.30,
    metalness: 0.48
  });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: '#fff8e6',
    emissive: '#ffe4a3',
    emissiveIntensity: 1.34,
    roughness: 0.2
  });
  const coolWhiteLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#e6f2ff',
    emissiveIntensity: 1.28,
    roughness: 0.2
  });
  const redLedStripMat = new THREE.MeshStandardMaterial({
    color: '#ffd8d8',
    emissive: '#ff3838',
    emissiveIntensity: 1.26,
    roughness: 0.2
  });

  // =========================================================================
  // 1. WARM GLOSSY CREAM FLOOR TILES WITH ROTATED DIAMOND ACCENT INLAYS
  //    Sits at localY = 0.013 (strictly ABOVE slab 0.000 & BELOW planar Reflector 0.022
  //    so the real-time Reflector reflects Mixue neon & ceiling over warm sunlit cream tiles!)
  // =========================================================================
  {
    const tileTex = makeCanvasTex(1024, 1024, (g, w, h) => {
      // Rich warm sunlit 1UE cream-ivory ceramic tile field (matches turn_524_07335s.jpg!)
      g.fillStyle = '#efe2c7';
      g.fillRect(0, 0, w, h);

      const cells = 8; // 8x8 tiles per repeat (~0.60m per tile)
      const step = w / cells;
      const toneShifts = [0, 3, -3, 2, -2, 4, -4, 1];
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const d = toneShifts[(r * 5 + c * 3) % toneShifts.length];
          const rv = 240 + d;
          const gv = 227 + d;
          const bv = 199 + d;
          g.fillStyle = `rgb(${rv},${gv},${bv})`;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

          // Subtle ceramic glaze variation inside each tile
          const tg = g.createLinearGradient(c * step, r * step, (c + 1) * step, (r + 1) * step);
          tg.addColorStop(0, 'rgba(255,251,238,0.20)');
          tg.addColorStop(0.5, 'rgba(226,208,176,0.05)');
          tg.addColorStop(1, 'rgba(182,162,130,0.14)');
          g.fillStyle = tg;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
        }
      }

      // Crisp warm sandstone grout hairlines
      g.strokeStyle = '#cabaa0';
      g.lineWidth = 3;
      for (let i = 0; i <= cells; i++) {
        const p = i * step;
        g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke();
        g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke();
      }

      // Authentic 1UE rotated 45 deg burgundy, ochre & slate-blue diamond accent inlays
      const diamondPalette = ['#8c232d', '#bc8736', '#3d546d', '#942932', '#c3903c', '#435b74'];
      const dRad = step * 0.20;
      for (let r = 0; r <= cells; r++) {
        for (let c = 0; c <= cells; c++) {
          if ((r + c) % 2 !== 0) continue;
          const cx = c * step;
          const cy = r * step;
          const col = diamondPalette[(r * 3 + c * 5) % diamondPalette.length];

          g.save();
          g.translate(cx, cy);
          g.rotate(Math.PI / 4);
          g.fillStyle = '#c1b298';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          g.fillStyle = col;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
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
      metalness: 0.04
    });

    // Strictly south of POV-03 (worldZ >= 5.5) & tracking cleanly up to Pasar Eatai hoarding wall
    const floorShape = new THREE.Shape();
    floorShape.moveTo(-7.6, -0.4);
    floorShape.lineTo(1.9, 0.2);
    floorShape.lineTo(2.74, 1.8);
    floorShape.lineTo(2.58, 10.6);
    floorShape.lineTo(-7.6, 10.6);
    floorShape.closePath();

    const floorGeo = new THREE.ShapeGeometry(floorShape);
    const pos = floorGeo.attributes.position;
    const uv = floorGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + 8.0) / 14.8, (pos.getY(i) + 1.0) / 16.0);
    }
    uv.needsUpdate = true;

    addMesh(pov4, floorGeo, creamFloorMat, 0, 0.013, 0, -Math.PI / 2, 0, 0);
  }

  // =========================================================================
  // 2. TRAPEZOIDAL DARK MATTE-GREY CONCRETE SEATING PAD + CRISP RED BORDER
  //    Sits at localY = 0.028..0.039 (strictly ABOVE planar Reflector 0.022
  //    so it stays genuinely MATTE dark troweled concrete with zero mirror glare!)
  // =========================================================================
  {
    const concTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#56585d';
      g.fillRect(0, 0, w, h);

      // Authentic troweled concrete clouding & tonal burnish
      for (let i = 0; i < 46; i++) {
        const cx = (i * 137) % w;
        const cy = (i * 211) % h;
        const r = 46 + (i % 5) * 28;
        const grad = g.createRadialGradient(cx, cy, 4, cx, cy, r);
        const light = i % 2 === 0;
        grad.addColorStop(0, light ? 'rgba(116, 120, 126, 0.24)' : 'rgba(46, 48, 54, 0.26)');
        grad.addColorStop(1, 'rgba(86, 88, 93, 0.0)');
        g.fillStyle = grad;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      // Fine mineral aggregate micro-speckle
      for (let i = 0; i < 1600; i++) {
        const sx = (i * 97 + 13) % w;
        const sy = (i * 193 + 29) % h;
        g.fillStyle = i % 3 === 0 ? 'rgba(210,212,216,0.08)' : 'rgba(24,26,30,0.12)';
        g.fillRect(sx, sy, 2, 2);
      }
    }, { repeatX: 2.2, repeatY: 2.2 });

    const concretePadMat = new THREE.MeshStandardMaterial({
      map: concTex,
      roughness: 0.82,
      metalness: 0.04
    });

    const padPts = [
      [-0.95, -2.95], // 0: front sharp apex (sx=35.4%, sy=95.5%)
      [-6.45, -5.92], // 1: far-left corner near neon wall
      [-4.10, -8.80], // 2: back-left under counter
      [1.42, -8.55],  // 3: right-back corner beside Mixue right pier
      [1.18, -3.95]   // 4: right-front corner (sx=63.5%, sy=84.2%)
    ];

    const padShape = new THREE.Shape();
    padPts.forEach(([px, pz], idx) => {
      if (idx === 0) padShape.moveTo(px, -pz);
      else padShape.lineTo(px, -pz);
    });
    padShape.closePath();

    const padGeo = new THREE.ExtrudeGeometry(padShape, {
      depth: 0.011,
      bevelEnabled: false
    });
    const pPos = padGeo.attributes.position;
    const pUv = padGeo.attributes.uv;
    for (let i = 0; i < pPos.count; i++) {
      pUv.setXY(i, (pPos.getX(i) + 6.5) / 8.0, (pPos.getY(i) - 2.8) / 6.2);
    }
    pUv.needsUpdate = true;
    addMesh(pov4, padGeo, concretePadMat, 0, 0.028, 0, -Math.PI / 2, 0, 0);

    // Crisp crimson-red floor border trim tracing the 3 exposed concourse perimeter edges
    const borderEdges = [
      [padPts[1], padPts[0]],
      [padPts[0], padPts[4]],
      [padPts[4], padPts[3]]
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
  // 3. FOREGROUND SQUARE WHITE COLUMN + FLUSH SATIN BRUSHED-STEEL ARCHED ALCOVE
  //    + SCULPTED GLOSSY 3D SNOW KING (UNBROKEN WHITE BELLY, DRAPED BACK CAPE,
  //      SOFTER FACE, WHITE CROWN, '蜜雪冰城' PLINTH & SLEEK RED DRUM BASE)
  // =========================================================================
  {
    const colAngle = -0.27;
    const heroColG = new THREE.Group();
    heroColG.position.set(-1.90, 0.038, -4.96);
    heroColG.rotation.set(0, colAngle, 0);
    pov4.add(heroColG);

    const colW = 0.88;
    const colD = 0.88;
    const colH = 4.78;

    // Rich grounded floor contact AO shadows beneath square column, steel alcove shroud & drum base!
    addContactShadow(heroColG, 0.0, 0.003, 0.0, 1.48, 1.48);
    addContactShadow(heroColG, 0.96, 0.003, 0.14, 1.62, 1.42);
    addContactShadow(heroColG, 1.00, 0.004, 0.24, 1.18, 1.18);

    // Subtle vertical plaster column w/ soft top/bottom AO shading on faces
    const colFaceTex = makeCanvasTex(128, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#d8d3c9'); // soft ceiling junction AO
      bg.addColorStop(0.08, '#efebe3');
      bg.addColorStop(0.90, '#ece8df');
      bg.addColorStop(1.0, '#cec8be'); // soft floor junction AO
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    });
    const colFrontAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, roughness: 0.44, metalness: 0.03 });
    const colSideAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, color: '#e6e2d9', roughness: 0.48, metalness: 0.03 });

    const colMats = [
      colSideAoMat,
      colSideAoMat,
      columnPlasterMat,
      columnPlasterMat,
      colFrontAoMat,
      colSideAoMat
    ];
    addMesh(heroColG, new THREE.BoxGeometry(colW, colH, colD), colMats, 0, colH * 0.5, 0);
    addMesh(heroColG, new THREE.BoxGeometry(colW + 0.014, 0.045, colD + 0.014), darkSkirtMat, 0, 0.0225, 0);

    // ---- THICK (~0.58m DEEP) FLUSH-MOUNTED SATIN BRUSHED-STAINLESS ARCHED RED ALCOVE ----
    const alcW = 1.18;
    const alcOuterR = alcW * 0.5;
    const alcWallH = 1.88;
    const alcDepth = 0.58;
    const alcRimT = 0.085;
    const alcCx = colW * 0.5 + alcOuterR - 0.03; // 1.00m -> 0.03m flush embed into column (ZERO gap!)
    const alcBackZ = -0.14;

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
      curveSegments: 14
    });
    // Normalize UVs smoothly so brushed stainless grain flows cleanly across shroud depth & front bevel!
    const osPos = outerShroudGeo.attributes.position;
    const osUv = outerShroudGeo.attributes.uv;
    for (let i = 0; i < osPos.count; i++) {
      osUv.setXY(i, (osPos.getZ(i) + osPos.getX(i)) * 0.65, osPos.getY(i) * 0.42);
    }
    osUv.needsUpdate = true;
    addMesh(heroColG, outerShroudGeo, brushedSteelMat, alcCx, 0, alcBackZ);

    // Subtle dark brushed-steel recessed joint reveal halfway along shroud depth
    const seamRingGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: 0.014,
      bevelEnabled: false,
      curveSegments: 14
    });
    addMesh(heroColG, seamRingGeo, brushedSteelDarkMat, alcCx, 0, alcBackZ + alcDepth * 0.5);

    // Inner stepped deep-crimson arch liner ring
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
      curveSegments: 14
    });
    addMesh(heroColG, redLinerGeo, alcoveCrimsonMat, alcCx, 0, alcBackZ + 0.02);

    // SOLID 0.14m DEEP-CRIMSON ARCH BACK WALL (ZERO clipping / ZERO leaks!)
    const backWallShape = new THREE.Shape();
    backWallShape.moveTo(-innerR - 0.01, 0);
    backWallShape.lineTo(-innerR - 0.01, alcWallH);
    backWallShape.absarc(0, alcWallH, innerR + 0.01, Math.PI, 0, true);
    backWallShape.lineTo(innerR + 0.01, 0);
    backWallShape.closePath();

    const alcBackTex = makeCanvasTex(256, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c81820');
      grad.addColorStop(0.28, '#aa0e16');
      grad.addColorStop(0.72, '#860910');
      grad.addColorStop(1.0, '#5a060b');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const spot = g.createRadialGradient(w * 0.5, h * 0.16, 12, w * 0.5, h * 0.24, w * 0.52);
      spot.addColorStop(0.0, 'rgba(255, 224, 192, 0.34)');
      spot.addColorStop(0.55, 'rgba(230, 56, 56, 0.12)');
      spot.addColorStop(1.0, 'rgba(130, 10, 18, 0.0)');
      g.fillStyle = spot;
      g.fillRect(0, 0, w, h);
    });
    const alcBackMat = new THREE.MeshStandardMaterial({
      map: alcBackTex,
      emissive: '#4a060a',
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.08
    });

    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, {
      depth: 0.14,
      bevelEnabled: false,
      curveSegments: 14
    });
    const bwPos = backWallGeo.attributes.position;
    const bwUv = backWallGeo.attributes.uv;
    for (let i = 0; i < bwPos.count; i++) {
      bwUv.setXY(i, (bwPos.getX(i) + innerR) / (innerR * 2), bwPos.getY(i) / (alcWallH + innerR));
    }
    bwUv.needsUpdate = true;
    addMesh(heroColG, backWallGeo, alcBackMat, alcCx, 0, alcBackZ + 0.01);

    // Subtle warm recessed inner top-arch cove LED strip
    addMesh(
      heroColG,
      new THREE.TorusGeometry(innerR - redLinerT - 0.015, 0.015, 6, 18, Math.PI),
      warmLedMat,
      alcCx,
      alcWallH,
      alcBackZ + 0.28
    );

    // ---- SLEEK RED DRUM BASE + BRANDED WHITE PLINTH ('蜜雪冰城') + SCULPTED SNOW KING ----
    const skZ = alcBackZ + 0.36;
    const skG = new THREE.Group();
    skG.position.set(alcCx, 0, skZ);
    skG.rotation.set(0, 0.18, 0);
    heroColG.add(skG);

    // Clean sleek glossy deep-crimson drum base with subtle recessed gold/white base line (authentic photo match!)
    const redDrumTex = makeCanvasTex(512, 192, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c2131b');
      grad.addColorStop(0.45, '#a80d14');
      grad.addColorStop(0.88, '#840910');
      grad.addColorStop(1.0, '#5a050a');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // Subtle specular gloss band
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(0, 14, w, 20);
      // Crisp modest white/gold '蜜雪冰城' brand mark cleanly centered on front quadrant
      g.fillStyle = 'rgba(255, 245, 236, 0.88)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 28px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.5, h * 0.48);
      g.font = '700 14px "Inter", Arial, sans-serif';
      g.fillStyle = 'rgba(255, 234, 214, 0.78)';
      g.fillText('MIXUE  •  SINCE 1997', w * 0.5, h * 0.72);
    });
    const redDrumMat = new THREE.MeshStandardMaterial({
      map: redDrumTex,
      roughness: 0.18,
      metalness: 0.12
    });
    addMesh(skG, new THREE.CylinderGeometry(0.41, 0.43, 0.42, 22), [redDrumMat, mixueGlossRedMat, darkSkirtMat], 0, 0.21, 0, 0, Math.PI, 0);
    addMesh(skG, new THREE.CylinderGeometry(0.435, 0.445, 0.04, 18), darkSkirtMat, 0, 0.02, 0);

    // Glossy white cylindrical plinth ring above red drum bearing crisp unclipped red '蜜雪冰城'
    const whitePlinthTex = makeCanvasTex(512, 128, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#ffffff');
      grad.addColorStop(0.75, '#f2f0ec');
      grad.addColorStop(1.0, '#dad5cc');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#c4121b';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.54, h * 0.55);
    });
    const whitePlinthMat = new THREE.MeshStandardMaterial({
      map: whitePlinthTex,
      roughness: 0.15,
      metalness: 0.04
    });
    addMesh(skG, new THREE.CylinderGeometry(0.425, 0.425, 0.15, 22), [whitePlinthMat, snowGlossMat, snowGlossMat], 0, 0.495, 0, 0, Math.PI, 0);

    // ---- SCULPTED GLOSSY 3D SNOW KING BODY (Seamless LatheGeometry, 100% UNBROKEN WHITE BELLY!) ----
    const bodyBaseY = 0.57;
    const snowProfile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.32, 0.01),
      new THREE.Vector2(0.39, 0.11),
      new THREE.Vector2(0.43, 0.25),
      new THREE.Vector2(0.42, 0.41),
      new THREE.Vector2(0.37, 0.55),
      new THREE.Vector2(0.30, 0.66),
      new THREE.Vector2(0.245, 0.74), // smooth snowman neck crease
      new THREE.Vector2(0.315, 0.84), // chubby cheeks
      new THREE.Vector2(0.35, 0.97),
      new THREE.Vector2(0.345, 1.10),
      new THREE.Vector2(0.285, 1.22),
      new THREE.Vector2(0.18, 1.30),
      new THREE.Vector2(0.00, 1.33)
    ];
    addMesh(skG, new THREE.LatheGeometry(snowProfile, 22), snowGlossMat, 0, bodyBaseY, 0);

    // Chubby sculpted white snowman arms angled warmly at sides
    const armGeo = new THREE.CapsuleGeometry(0.095, 0.14, 5, 10);
    addMesh(skG, armGeo, snowGlossMat, -0.38, bodyBaseY + 0.53, 0.08, 0.16, 0, 0.72);
    addMesh(skG, armGeo, snowGlossMat, 0.38, bodyBaseY + 0.53, 0.08, 0.16, 0, -0.72);

    // ---- DRAPED GLOSSY CRIMSON-RED ROYAL CAPE (Strictly Around Neck & Draped Behind Back — ZERO Chest Bib!) ----
    const snowCapeDoubleMat = new THREE.MeshStandardMaterial({
      color: '#b80f18',
      roughness: 0.20,
      metalness: 0.10,
      side: THREE.DoubleSide
    });
    // Cozy sculpted crimson cape neck collar snug under chin (continuous sleek royal mantle collar)
    addMesh(skG, new THREE.TorusGeometry(0.255, 0.044, 8, 20), snowCapeMat, 0, bodyBaseY + 0.73, 0.0, Math.PI * 0.5, 0, 0);
    // Subtle tapered crimson shoulder cape draping ONLY over rear shoulders & back (phi from 0.48*PI to 1.52*PI -> strictly behind +Z belly!)
    const rearShoulderProfile = [
      new THREE.Vector2(0.265, 0.73),
      new THREE.Vector2(0.33, 0.67),
      new THREE.Vector2(0.41, 0.57),
      new THREE.Vector2(0.455, 0.42),
      new THREE.Vector2(0.468, 0.22),
      new THREE.Vector2(0.455, 0.02)
    ];
    addMesh(
      skG,
      new THREE.LatheGeometry(rearShoulderProfile, 16, Math.PI * 0.48, Math.PI * 1.04),
      snowCapeDoubleMat,
      0,
      bodyBaseY,
      -0.015
    );

    // ---- SCULPTED GLOSSY WHITE ROYAL CROWN ----
    const crownG = new THREE.Group();
    crownG.position.set(0, bodyBaseY + 1.28, -0.02);
    crownG.rotation.set(-0.08, 0.12, -0.04);
    skG.add(crownG);

    addMesh(crownG, new THREE.CylinderGeometry(0.145, 0.115, 0.12, 14), snowGlossMat, 0, 0.06, 0);
    addMesh(crownG, new THREE.TorusGeometry(0.115, 0.022, 6, 14), snowGlossMat, 0, 0.015, 0, Math.PI * 0.5, 0, 0);
    const prongGeo = new THREE.ConeGeometry(0.052, 0.135, 7);
    const finialGeo = new THREE.SphereGeometry(0.028, 7, 6);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + 0.15;
      addMesh(crownG, prongGeo, snowGlossMat, Math.sin(a) * 0.115, 0.15, Math.cos(a) * 0.115, Math.cos(a) * 0.24, 0, -Math.sin(a) * 0.24);
      addMesh(crownG, finialGeo, snowGlossMat, Math.sin(a) * 0.148, 0.225, Math.cos(a) * 0.148);
    }

    // ---- SCULPTED WARM SMILING SNOW KING FACE (Softer Carrot Nose, Expressive Glossy Eyes, Warm Smile!) ----
    const faceG = new THREE.Group();
    faceG.position.set(0, bodyBaseY + 1.01, 0);
    faceG.rotation.set(0, 0.24, 0); // cheerful 3/4 gaze toward camera-right concourse!
    skG.add(faceG);

    const eyeGeo = new THREE.SphereGeometry(0.044, 10, 8);
    const catchGeo = new THREE.SphereGeometry(0.013, 6, 5);
    for (const side of [-1, 1]) {
      const eye = addMesh(faceG, eyeGeo, jetEyeMat, side * 0.108, 0.048, 0.318);
      eye.scale.set(0.84, 1.18, 0.58);
      addMesh(faceG, catchGeo, snowGlossMat, side * 0.108 + 0.012, 0.068, 0.340);
    }

    // Plump smooth rounded orange carrot nose (softer & friendlier matching photo!)
    addMesh(faceG, new THREE.ConeGeometry(0.050, 0.145, 12), carrotOrangeMat, 0.012, -0.010, 0.372, Math.PI * 0.48, 0, -0.08);
    addMesh(faceG, new THREE.SphereGeometry(0.024, 8, 6), carrotOrangeMat, 0.020, -0.012, 0.438);

    // Softer, warm curved happy crimson smile right beneath the carrot nose + soft cheek blushes
    addMesh(faceG, new THREE.TorusGeometry(0.095, 0.015, 6, 14, Math.PI * 0.72), snowCapeMat, 0, -0.022, 0.320, 0.14, 0, Math.PI * 1.14);
    const cheekGeo = new THREE.SphereGeometry(0.048, 8, 6);
    for (const side of [-1, 1]) {
      const chk = addMesh(faceG, cheekGeo, blushPinkMat, side * 0.188, -0.046, 0.280);
      chk.scale.set(1.18, 0.72, 0.40);
    }
  }

  // =========================================================================
  // 4. UNIFIED LEFT MIXUE CORNER STOREFRONT
  //    - Clean Flat White Drop-Ceiling Canopy w/ Circular Downlights
  //    - Flush-Mitered Glossy Red LED Fascia ('MIXUE | SINCE 1997 • ICE CREAM & TEA' ZERO overlap!)
  //    - Crimson Left Wall w/ Upright Glowing White Circular Neon + Unclipped Standee
  //    - Stocked Illuminated Mixue Counter + Unclipped Interior Sign + Vibrant Cyan-Blue Menu TVs
  // =========================================================================
  {
    // --- 4A. White Recessed Plaster Drop-Ceiling Canopy (strictly LEFT Mixue zone ONLY!) ---
    const whiteCeilY = 4.66;
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(-7.5, 1.5);
    ceilShape.lineTo(0.85, 1.5);
    ceilShape.lineTo(1.52, 9.2);
    ceilShape.lineTo(-7.5, 9.2);
    ceilShape.closePath();

    const ceilSlabGeo = new THREE.ExtrudeGeometry(ceilShape, {
      depth: 0.24,
      bevelEnabled: false
    });
    addMesh(pov4, ceilSlabGeo, [whiteCeilMat, whiteCeilLipMat], 0, whiteCeilY, 0, -Math.PI / 2, 0, 0);

    const divDx = 1.52 - 0.85;
    const divDz = -9.2 - (-1.5);
    const divLen = Math.hypot(divDx, divDz);
    const divAng = Math.atan2(-divDz, divDx);
    addMesh(pov4, new THREE.BoxGeometry(divLen, 0.34, 0.14), whiteCeilLipMat, (0.85 + 1.52) * 0.5, whiteCeilY + 0.12, (-1.5 - 9.2) * 0.5, 0, divAng, 0);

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

    // --- 4B. Left Crimson Wall Panel + Flanking Matte Cool-Grey Pilasters + Upright Circular Neon ---
    const lwA = [-6.85, -5.60];
    const lwB = [-3.72, -6.52];
    const lwDx = lwB[0] - lwA[0];
    const lwDz = lwB[1] - lwA[1];
    const lwLen = Math.hypot(lwDx, lwDz);
    const lwAng = Math.atan2(-lwDz, lwDx);
    const lwG = new THREE.Group();
    lwG.position.set((lwA[0] + lwB[0]) * 0.5, 0, (lwA[1] + lwB[1]) * 0.5);
    lwG.rotation.set(0, lwAng, 0);
    pov4.add(lwG);

    const lwH = 4.18;
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.04, lwH, 0.24), pilasterGreyMat, 0, lwH * 0.5, -0.10);
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.06, 0.15, 0.28), darkSkirtMat, 0, 0.075, -0.09);
    // Soft grounded wall-base AO shadow along left Mixue wall
    addMesh(lwG, new THREE.PlaneGeometry(lwLen, 0.42), wallAoMat, 0, 0.042, 0.24, -Math.PI / 2, 0, 0, { noMerge: true, renderOrder: 4 });

    // Central tall deep-crimson feature wall panel + flanking matte grey pilasters (flush mitered at right corner!)
    addMesh(lwG, new THREE.BoxGeometry(1.68, lwH - 0.16, 0.06), mixueCrimsonWallMat, 0.08, 0.16 + (lwH - 0.16) * 0.5, 0.03);
    addMesh(lwG, new THREE.BoxGeometry(0.92, lwH, 0.08), pilasterGreyMat, -1.24, lwH * 0.5, 0.035);
    addMesh(lwG, new THREE.BoxGeometry(0.76, lwH, 0.08), pilasterGreyMat, 1.27, lwH * 0.5, 0.035);

    // UPRIGHT GLOWING WHITE CIRCULAR NEON 'ICE CREAM & TEA • MIXUE' SIGN (0 deg roll, bloom-calibrated razor-sharp!)
    const neonTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Subtle translucent crimson glow rim (keeps red backing deep & crisp inside the ring — ZERO whiteout fog!)
      const halo = g.createRadialGradient(cx, cy, 175, cx, cy, 248);
      halo.addColorStop(0.0, 'rgba(255, 85, 95, 0.0)');
      halo.addColorStop(0.55, 'rgba(255, 115, 125, 0.22)');
      halo.addColorStop(1.0, 'rgba(180, 18, 28, 0.0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(cx, cy, 248, 0, Math.PI * 2);
      g.fill();

      g.save();
      g.shadowColor = 'rgba(255, 180, 185, 0.85)';
      g.shadowBlur = 8;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 8.5;
      g.beginPath();
      g.arc(cx, cy, 212, 0, Math.PI * 2);
      g.stroke();

      g.lineWidth = 4;
      g.beginPath();
      g.arc(cx, cy, 193, 0, Math.PI * 2);
      g.stroke();

      // Curved upright top lettering: "ICE CREAM & TEA"
      const topTxt = 'ICE CREAM & TEA';
      g.fillStyle = '#ffffff';
      g.font = '800 30px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const arcR = 154;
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

      // Crisp Upright Glowing White Neon Line-Art Snow King Mascot in Center
      g.strokeStyle = '#ffffff';
      g.lineWidth = 5.5;
      g.lineCap = 'round';
      g.lineJoin = 'round';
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
      g.beginPath();
      g.arc(cx - 4, cy - 42, 46, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 20, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 10, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath();
      g.arc(cx - 5, cy - 36, 14, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
      g.beginPath();
      g.moveTo(cx - 56, cy + 56);
      g.quadraticCurveTo(cx - 62, cy + 4, cx - 22, cy + 4);
      g.lineTo(cx + 18, cy + 4);
      g.quadraticCurveTo(cx + 58, cy + 4, cx + 52, cy + 56);
      g.stroke();
      g.beginPath();
      g.moveTo(cx - 38, cy + 14);
      g.quadraticCurveTo(cx - 4, cy + 32, cx + 32, cy + 14);
      g.stroke();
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

      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 128, cy + 40, 5.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 128, cy + 40, 5.5, 0, Math.PI * 2); g.fill();

      g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(cx - 110, cy + 72);
      g.lineTo(cx + 110, cy + 72);
      g.stroke();
      g.font = '900 50px "Inter", Arial, sans-serif';
      g.fillText('MIXUE', cx, cy + 114);
      g.restore();
    });

    const neonSignMat = new THREE.MeshStandardMaterial({
      map: neonTex,
      emissive: '#ffffff',
      emissiveMap: neonTex,
      emissiveIntensity: 1.20,
      transparent: true,
      roughness: 0.2
    });
    addMesh(lwG, new THREE.PlaneGeometry(1.18, 1.18), neonSignMat, 0.08, 2.26, 0.11, 0, 0, 0, { noMerge: true, renderOrder: 3 });
    addMesh(lwG, new THREE.TorusGeometry(0.495, 0.015, 6, 20), coolWhiteLedMat, 0.08, 2.26, 0.095);

    // Crisp glowing circular white neon reflection on bottom-left cream floor tiles
    const neonReflMat = new THREE.MeshBasicMaterial({
      map: neonTex,
      color: '#e0efff',
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    addMesh(pov4, new THREE.PlaneGeometry(1.16, 1.36), neonReflMat, -2.55, 0.026, -3.55, -Math.PI / 2, 0, -0.35, { noMerge: true, renderOrder: 3 });

    // --- 4C. Far-Left Die-Cut Snow King Ice-Cream Standee (Shifted right so "12 COUNTRIES" is 100% UNCLIPPED!) ---
    const standeeTex = makeCanvasTex(384, 768, (g, w, h) => {
      g.clearRect(0, 0, w, h);

      // True contoured die-cut silhouette: tapered soft-serve swirl crown + wide badge + rounded Snow King base!
      g.fillStyle = '#f8f9fc';
      g.beginPath();
      g.moveTo(w * 0.50, 24);
      g.bezierCurveTo(w * 0.68, 70, w * 0.80, 175, w * 0.82, 290);
      g.lineTo(w * 0.94, 305);
      g.lineTo(w * 0.94, 468);
      g.lineTo(w * 0.84, 495);
      g.quadraticCurveTo(w * 0.90, 620, w * 0.86, h - 14);
      g.lineTo(w * 0.14, h - 14);
      g.quadraticCurveTo(w * 0.10, 620, w * 0.16, 495);
      g.lineTo(w * 0.06, 468);
      g.lineTo(w * 0.06, 305);
      g.lineTo(w * 0.18, 290);
      g.bezierCurveTo(w * 0.20, 175, w * 0.32, 70, w * 0.50, 24);
      g.closePath();
      g.fill();
      g.strokeStyle = '#cfd6e0';
      g.lineWidth = 5;
      g.stroke();

      // Shaded swirled soft-serve ice cream cone crowning the top of the standee
      const coneSwirl = [
        [84, 34, 24],
        [130, 56, 30],
        [184, 78, 36],
        [246, 94, 40]
      ];
      for (const [cy, rx, ry] of coneSwirl) {
        const sg = g.createLinearGradient(w * 0.5 - rx, cy - ry, w * 0.5 + rx, cy + ry);
        sg.addColorStop(0.0, '#ffffff');
        sg.addColorStop(0.65, '#f2ede4');
        sg.addColorStop(1.0, '#d8d0c4');
        g.fillStyle = sg;
        g.beginPath();
        g.ellipse(w * 0.5, cy, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
      }
      // Crisp golden waffle cone beneath swirl
      const wfG = g.createLinearGradient(w * 0.3, 280, w * 0.7, 500);
      wfG.addColorStop(0, '#e3a857');
      wfG.addColorStop(1, '#b66e26');
      g.fillStyle = wfG;
      g.beginPath();
      g.moveTo(w * 0.30, 284);
      g.lineTo(w * 0.70, 284);
      g.lineTo(w * 0.55, 515);
      g.lineTo(w * 0.45, 515);
      g.closePath();
      g.fill();

      // Bold navy & gold badge ribbon: "POPULAR IN / 12 COUNTRIES / WORLDWIDE" (generously padded!)
      g.fillStyle = '#1e3a8a';
      roundRectPath(g, 34, 310, w - 68, 150, 20);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.stroke();

      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 24px "Inter", Arial, sans-serif';
      g.fillText('POPULAR IN', w * 0.5, 344);
      g.fillStyle = '#facc15';
      g.font = '900 36px "Inter", Arial, sans-serif';
      g.fillText('12 COUNTRIES', w * 0.5, 386);
      g.fillStyle = '#ffffff';
      g.font = '800 25px "Inter", Arial, sans-serif';
      g.fillText('WORLDWIDE', w * 0.5, 428);

      // Cute Snow King mascot head + crown + red cape at bottom
      g.fillStyle = '#c8141c';
      g.beginPath();
      g.ellipse(w * 0.48, 650, 96, 84, 0, Math.PI, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(w * 0.48, 574, 62, 0, Math.PI * 2);
      g.fill();
      // Mini crown
      g.beginPath();
      g.moveTo(w * 0.40, 518);
      g.lineTo(w * 0.38, 492);
      g.lineTo(w * 0.45, 506);
      g.lineTo(w * 0.48, 486);
      g.lineTo(w * 0.51, 506);
      g.lineTo(w * 0.58, 492);
      g.lineTo(w * 0.56, 518);
      g.closePath();
      g.fill();
      g.fillStyle = '#111827';
      g.beginPath(); g.arc(w * 0.43, 566, 6.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.53, 566, 6.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f97316';
      g.beginPath(); g.arc(w * 0.48, 580, 7.5, 0, Math.PI * 2); g.fill();

      // Red Mixue plinth footer
      g.fillStyle = '#c8141c';
      roundRectPath(g, 56, h - 76, w - 112, 56, 10);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = '900 28px "Inter", Arial, sans-serif';
      g.fillText('MIXUE', w * 0.5, h - 47);
    });
    const standeeMat = new THREE.MeshStandardMaterial({
      map: standeeTex,
      transparent: true,
      alphaTest: 0.45,
      roughness: 0.34,
      side: THREE.DoubleSide
    });
    // Positioned at x=-0.44 in lwG so 100% of standee & "12 COUNTRIES" sit cleanly inside left frame (sx ≈ 1..8%)!
    addMesh(lwG, new THREE.PlaneGeometry(0.70, 1.54), standeeMat, -0.44, 0.80, 0.42, 0, 0.24, 0);
    addContactShadow(lwG, -0.44, 0.036, 0.42, 0.64, 0.40);

    // --- 4D. Flush-Mitered Glossy Red LED L-Wrap Mixue Fascia ---
    // Left wing fascia ends cleanly flush at the L-corner (zero overhang!)
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.02, 0.46, 0.22), mixueGlossRedMat, 0, 4.31, 0.06);
    addMesh(lwG, new THREE.BoxGeometry(lwLen + 0.02, 0.065, 0.24), redLedStripMat, 0, 4.56, 0.08);
    addMesh(lwG, new THREE.BoxGeometry(lwLen, 0.035, 0.08), coolWhiteLedMat, 0, 4.07, 0.14);

    // Main front Mixue fascia spanning cleanly from L-corner (-3.72, -6.52) to Mixue right pier (+1.52, -8.52)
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

    // Diffuse & Emissive Maps for Main Fascia — ZERO TEXT OVERLAP, ZERO TRUNCATION!
    function paintMixueFascia(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#360406';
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

      // Left section (left of column: u = 0.06..0.28)
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(w * 0.13, h * 0.56, 40, 0, Math.PI * 2);
      g.fill();
      if (!emissiveOnly) {
        g.fillStyle = '#c8121a';
        g.beginPath();
        g.arc(w * 0.13, h * 0.56, 33, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(w * 0.13, h * 0.62, 18, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(w * 0.13, h * 0.45, 13, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 40px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.185, h * 0.56);

      // RIGHT OF FOREGROUND COLUMN (100% UNCLIPPED, STRICTLY MEASURED & PADDED: u = 0.43..0.95!):
      // 'MIXUE' occupies x = 440..665 (maxWidth=225), divider at x = 682,
      // 'SINCE 1997' & 'ICE CREAM & TEA' occupy x = 700..965 (maxWidth=265 -> 59px right margin!)
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.font = '900 72px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('MIXUE', 442, h * 0.56, 224);

      g.fillStyle = 'rgba(255,255,255,0.88)';
      g.fillRect(682, h * 0.30, 4, h * 0.50);

      g.fillStyle = '#ffffff';
      g.font = '800 26px "Inter", Arial, sans-serif';
      g.fillText('SINCE 1997', 702, h * 0.42, 260);
      g.font = '800 24px "Inter", Arial, sans-serif';
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.fillText('ICE CREAM & TEA', 702, h * 0.69, 268);
    }

    const fasciaMap = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false));
    const fasciaEmissive = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, true));
    const fasciaFrontMat = new THREE.MeshStandardMaterial({
      map: fasciaMap,
      emissive: '#ffffff',
      emissiveMap: fasciaEmissive,
      emissiveIntensity: 0.88,
      roughness: 0.16,
      metalness: 0.12
    });

    addMesh(
      mfG,
      new THREE.BoxGeometry(mfLen + 0.04, 0.54, 0.26),
      [mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, fasciaFrontMat, mixueGlossRedMat],
      0,
      4.29,
      0
    );
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.06, 0.065, 0.28), redLedStripMat, 0, 4.58, 0.02);
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.02, 0.04, 0.10), coolWhiteLedMat, 0, 4.01, 0.10);

    // --- 4E. Bright Stocked Mixue Counter Interior (Zero Clipped Back-Wall Text, Rich Equipment!) ---
    const shopDepth = 2.65;
    const backWallTex = makeCanvasTex(1024, 512, (g, w, h) => {
      // Upper glossy crimson brand wall with warm interior downlight wash
      const bg = g.createLinearGradient(0, 0, 0, h * 0.56);
      bg.addColorStop(0.0, '#c61820');
      bg.addColorStop(0.55, '#a20f17');
      bg.addColorStop(1.0, '#860b12');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h * 0.56);

      // Warm golden interior spotlight glow pools grazing the upper crimson & white subway tiles
      for (const sx of [w * 0.56, w * 0.72, w * 0.86]) {
        const glow = g.createRadialGradient(sx, h * 0.12, 16, sx, h * 0.34, 220);
        glow.addColorStop(0, 'rgba(255, 232, 198, 0.32)');
        glow.addColorStop(1, 'rgba(255, 220, 180, 0.0)');
        g.fillStyle = glow;
        g.fillRect(sx - 220, 0, 440, h * 0.65);
      }

      // Properly framed, 100% UNCLIPPED interior crimson-wall neon motto shifted right of Snow King arch (u = 0.66..0.90)!
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 19px "Inter", Arial, sans-serif';
      g.fillText('I LOVE YOU, YOU LOVE ME', w * 0.78, h * 0.37, 228);
      g.fillStyle = '#fde68a';
      g.font = '900 18px "Inter", Arial, sans-serif';
      g.fillText('MIXUE  •  ICE CREAM & TEA', w * 0.78, h * 0.44, 228);

      // Clean bright warm-lit white ceramic subway tile kitchen backwall (lower 44%)
      const tileBg = g.createLinearGradient(0, h * 0.56, 0, h);
      tileBg.addColorStop(0.0, '#f8f2e4');
      tileBg.addColorStop(0.65, '#ece6db');
      tileBg.addColorStop(1.0, '#d8d2c6');
      g.fillStyle = tileBg;
      g.fillRect(0, h * 0.56, w, h * 0.44);
      g.strokeStyle = '#d4cec2';
      g.lineWidth = 2;
      for (let y = Math.floor(h * 0.56); y < h; y += 26) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        const off = ((y / 26) % 2) * 32;
        for (let x = off; x < w; x += 64) {
          g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke();
        }
      }
    });
    const backWallMat = new THREE.MeshStandardMaterial({
      map: backWallTex,
      emissive: '#58120c',
      emissiveIntensity: 0.24,
      roughness: 0.34
    });
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.50, 4.66, 0.18), backWallMat, -0.10, 2.33, -shopDepth);

    // Left interior return wall tucked STRICTLY BEHIND the left grey corner pilaster (ZERO sticking-out vertical red strip!)
    addMesh(mfG, new THREE.BoxGeometry(0.16, 4.66, shopDepth - 0.16), mixueCrimsonWallMat, -mfLen * 0.5 - 0.08, 2.33, -shopDepth * 0.5 - 0.12);

    // Solid right matte-grey architectural corner pier of Mixue
    addMesh(mfG, new THREE.BoxGeometry(0.56, 4.66, shopDepth + 0.22), pilasterGreyMat, mfLen * 0.5 - 0.12, 2.33, -shopDepth * 0.46);
    addMesh(mfG, new THREE.BoxGeometry(0.58, 0.15, shopDepth + 0.26), darkSkirtMat, mfLen * 0.5 - 0.12, 0.075, -shopDepth * 0.46);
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

    // Interior Mixue shop ceiling + warm bright counter light strips
    addMesh(mfG, new THREE.BoxGeometry(mfLen + 0.3, 0.16, shopDepth + 0.2), whiteCeilMat, 0, 4.48, -shopDepth * 0.5);
    addMesh(mfG, new THREE.BoxGeometry(mfLen - 0.8, 0.04, 0.20), warmLedMat, 0.1, 4.38, -0.95);
    addMesh(mfG, new THREE.BoxGeometry(mfLen - 1.0, 0.04, 0.16), warmLedMat, 0.1, 4.38, -2.05);

    // Richly detailed Mixue white-and-red service counter + gleaming stainless soft-serve/tea machines!
    const counterW = mfLen - 0.85;
    addMesh(mfG, new THREE.BoxGeometry(counterW, 0.98, 0.80), cafeWhiteMat, -0.20, 0.49, -0.95);
    addMesh(mfG, new THREE.BoxGeometry(counterW + 0.04, 0.06, 0.86), snowGlossMat, -0.20, 1.01, -0.95);
    addMesh(mfG, new THREE.BoxGeometry(counterW + 0.02, 0.14, 0.82), mixueGlossRedMat, -0.20, 0.07, -0.95);
    // Subtle warm under-lip LED light glow along the front counter overhang
    addMesh(mfG, new THREE.BoxGeometry(counterW - 0.12, 0.025, 0.04), warmLedMat, -0.20, 0.95, -0.54);

    // Detailed Stainless Soft-Serve Ice Cream Dispensers, Boba Shaker & Tea Brewers RIGHT in visible zone (x = 0.0..+1.95)!
    const softServeBodyGeo = new THREE.BoxGeometry(0.44, 0.72, 0.46);
    const dripTrayGeo = new THREE.BoxGeometry(0.42, 0.06, 0.12);
    const leverGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6);
    const cupStackGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.36, 10);

    // Twin Soft-Serve Machines (visible right behind Snow King!)
    for (const mx of [0.32, 0.86]) {
      addMesh(mfG, softServeBodyGeo, brushedSteelMat, mx, 1.40, -1.02);
      addMesh(mfG, new THREE.BoxGeometry(0.45, 0.14, 0.47), mixueGlossRedMat, mx, 1.72, -1.02); // red Mixue top cap
      addMesh(mfG, new THREE.BoxGeometry(0.36, 0.16, 0.04), charcoalTrimMat, mx, 1.54, -0.78);  // digital display
      addMesh(mfG, dripTrayGeo, brushedSteelDarkMat, mx, 1.07, -0.74);
      // 3 dispensing pull levers
      for (const lx of [-0.10, 0.0, 0.10]) {
        addMesh(mfG, leverGeo, charcoalTrimMat, mx + lx, 1.38, -0.75, 0.35, 0, 0);
      }
    }
    // Boba tea shaker + stainless milk-tea urn + cup sealer + POS terminal on right counter bay (x = 1.32..2.05)
    addMesh(mfG, new THREE.CylinderGeometry(0.14, 0.14, 0.48, 12), brushedSteelMat, 1.42, 1.28, -1.06);
    addMesh(mfG, new THREE.BoxGeometry(0.34, 0.50, 0.34), charcoalTrimMat, 1.84, 1.29, -1.04); // automatic cup sealer
    addMesh(mfG, new THREE.BoxGeometry(0.28, 0.18, 0.04), mixueGlossRedMat, 1.84, 1.44, -0.86);
    // Stacked Mixue red-and-white cup towers + glowing POS screen + cone stand!
    addMesh(mfG, cupStackGeo, cafeWhiteMat, 1.24, 1.22, -0.76);
    addMesh(mfG, cupStackGeo, mixueGlossRedMat, 1.38, 1.22, -0.76);
    addMesh(mfG, new THREE.BoxGeometry(0.28, 0.22, 0.04), charcoalTrimMat, 1.62, 1.24, -0.70, -0.22, 0, 0);
    addMesh(mfG, new THREE.BoxGeometry(0.06, 0.16, 0.06), charcoalTrimMat, 1.62, 1.11, -0.74);
    // Also populate left counter bay (-1.5..-0.4) for peripheral fullness
    addMesh(mfG, softServeBodyGeo, brushedSteelMat, -1.10, 1.40, -1.02);
    addMesh(mfG, new THREE.BoxGeometry(0.45, 0.14, 0.47), mixueGlossRedMat, -1.10, 1.72, -1.02);

    // --- 4F. THREE ANGLED VIBRANT CYAN-BLUE DIGITAL MENU TVS (Rich Saturated Sky-Cyan!) ---
    const menuData = [
      {
        title: 'ICE CREAM & SUNDAE',
        bg1: '#0369a1', bg2: '#0284c7', bg3: '#06b6d4',
        items: [
          ['SOFT SERVE', 'RM 2.00', '#fef08a'],
          ['BOBA SUNDAE', 'RM 5.00', '#fca5a5'],
          ['STRAWBERRY', 'RM 5.00', '#f9a8d4']
        ]
      },
      {
        title: 'FRESH FRUIT TEA',
        bg1: '#075985', bg2: '#0284c7', bg3: '#0ea5e9',
        items: [
          ['LEMONADE', 'RM 3.00', '#fde047'],
          ['PEACH OOLONG', 'RM 4.50', '#fdba74'],
          ['PASSION TEA', 'RM 5.00', '#fde68a']
        ]
      },
      {
        title: 'MILK TEA SERIES',
        bg1: '#0369a1', bg2: '#0ea5e9', bg3: '#2563eb',
        items: [
          ['PEARL MILK', 'RM 5.00', '#fcd34d'],
          ['SUPREME MIX', 'RM 6.00', '#fed7aa'],
          ['COCONUT', 'RM 5.00', '#bae6fd']
        ]
      }
    ];

    const tvBezelGeo = new THREE.BoxGeometry(0.86, 0.52, 0.055);
    const tvScreenGeo = new THREE.PlaneGeometry(0.80, 0.46);
    const dropPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.88, 6);

    menuData.forEach((md, idx) => {
      const tx = -0.18 + idx * 0.92;
      const ty = 3.26;
      const tz = -0.34;

      const screenTex = makeCanvasTex(384, 216, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0.0, md.bg1);
        bg.addColorStop(0.55, md.bg2);
        bg.addColorStop(1.0, md.bg3);
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        // Saturated cyan-navy header strip
        g.fillStyle = '#0c4a6e';
        g.fillRect(0, 0, w, 34);
        g.fillStyle = '#e0f2fe';
        g.font = '900 17px "Inter", Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(md.title, w * 0.5, 18);

        md.items.forEach(([label, price, cupTint], j) => {
          const cx = 64 + j * 128;
          g.fillStyle = 'rgba(12, 74, 110, 0.42)';
          roundRectPath(g, cx - 54, 44, 108, 158, 12);
          g.fill();

          g.fillStyle = cupTint;
          g.beginPath();
          g.moveTo(cx - 22, 74);
          g.lineTo(cx + 22, 74);
          g.lineTo(cx + 15, 134);
          g.lineTo(cx - 15, 134);
          g.closePath();
          g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.arc(cx, 74, 21, Math.PI, Math.PI * 2);
          g.fill();
          g.fillStyle = '#dc2626';
          g.fillRect(cx - 18, 96, 36, 12);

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
        emissiveIntensity: 0.94,
        roughness: 0.14
      });

      addMesh(mfG, dropPoleGeo, charcoalTrimMat, tx - 0.28, ty + 0.52, tz - 0.02);
      addMesh(mfG, dropPoleGeo, charcoalTrimMat, tx + 0.28, ty + 0.52, tz - 0.02);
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

      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(w * 0.34, 240, 48, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.34, 326, 62, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f97316';
      g.beginPath(); g.arc(w * 0.34, 246, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#111827';
      g.beginPath(); g.arc(w * 0.28, 232, 6, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.40, 232, 6, 0, Math.PI * 2); g.fill();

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
    easelG.position.set(1.54, 0.028, -8.38);
    easelG.rotation.set(0, -0.22, 0);
    pov4.add(easelG);
    const legGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.55, 6);
    addMesh(easelG, legGeo, charcoalTrimMat, -0.22, 0.76, 0.06, 0.10, 0, 0.14);
    addMesh(easelG, legGeo, charcoalTrimMat, 0.22, 0.76, 0.06, 0.10, 0, -0.14);
    addMesh(easelG, legGeo, charcoalTrimMat, 0, 0.74, -0.24, -0.24, 0, 0);
    addMesh(easelG, new THREE.BoxGeometry(0.66, 0.92, 0.035), charcoalTrimMat, 0, 1.38, 0.02, -0.10, 0, 0);
    addMesh(easelG, new THREE.PlaneGeometry(0.60, 0.86), new THREE.MeshStandardMaterial({ map: easelTex, roughness: 0.32 }), 0, 1.38, 0.042, -0.10, 0, 0);
    addContactShadow(easelG, 0, 0.005, -0.04, 0.82, 0.72);
  }

  // =========================================================================
  // 5. SLEEK ARCHITECTURAL WHITE CAFÉ TABLES, MOLDED CHAIRS & MIXUE DRINKS
  //    (ZERO primitive peg-doll mannequins — crisp architectural staging + grounded AO!)
  // =========================================================================
  {
    const tableTopGeo = new THREE.BoxGeometry(0.68, 0.036, 0.68);
    const tableStemGeo = new THREE.CylinderGeometry(0.034, 0.040, 0.72, 10);
    const tableBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.028, 14);

    function addCafeTable(tx, tz) {
      const tg = new THREE.Group();
      tg.position.set(tx, 0.039, tz);
      pov4.add(tg);
      addMesh(tg, tableBaseGeo, cafeWhiteMat, 0, 0.014, 0);
      addMesh(tg, tableStemGeo, cafeLegMat, 0, 0.38, 0);
      addMesh(tg, tableTopGeo, cafeWhiteMat, 0, 0.75, 0);
      addContactShadow(tg, 0, 0.003, 0, 0.88, 0.88);
      return tg;
    }

    const seatGeo = new THREE.BoxGeometry(0.42, 0.042, 0.40);
    const backGeo = new THREE.BoxGeometry(0.40, 0.38, 0.038);
    const chairLegGeo = new THREE.CylinderGeometry(0.015, 0.013, 0.46, 6);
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
      addContactShadow(cg, 0, 0.003, 0, 0.68, 0.68);
      return cg;
    }

    // Table 1 (foreground left of square white column)
    const t1 = addCafeTable(-2.95, -5.05);
    addMesh(t1, cupGeo, cafeWhiteMat, -0.10, 0.835, 0.06);
    addMesh(t1, cupBandGeo, mixueGlossRedMat, -0.10, 0.835, 0.06);
    addMesh(t1, strawGeo, mixueGlossRedMat, -0.10, 0.93, 0.06, 0.12, 0, 0.1);
    addCafeChair(-3.45, -4.96, Math.PI * 0.42);

    // Table 2 (left seating cluster beside crimson wall — cleanly arranged molded white chairs & Mixue drinks)
    const t2 = addCafeTable(-4.18, -5.65);
    addMesh(t2, cupGeo, cafeWhiteMat, 0.08, 0.835, -0.05);
    addMesh(t2, cupBandGeo, mixueGlossRedMat, 0.08, 0.835, -0.05);
    addMesh(t2, strawGeo, mixueGlossRedMat, 0.08, 0.93, -0.05, -0.1, 0, 0.08);
    addMesh(t2, cupGeo, mixueGlossRedMat, -0.12, 0.835, 0.08);
    addCafeChair(-4.74, -5.56, Math.PI * 0.46);
    addCafeChair(-4.12, -5.06, Math.PI * 0.96);
    addCafeChair(-3.58, -5.72, -Math.PI * 0.54);

    // Table 3 (right of Snow King alcove)
    const t3 = addCafeTable(0.45, -6.10);
    addMesh(t3, cupGeo, cafeWhiteMat, 0.05, 0.83, 0.04);
    addMesh(t3, cupBandGeo, mixueGlossRedMat, 0.05, 0.83, 0.04);
    addCafeChair(0.96, -6.22, -Math.PI * 0.46);
  }

  // =========================================================================
  // 6. OPEN RECEDING 1UE CORRIDOR + COLORFUL RAINBOW-RIBBON SCULPTURAL WALL
  //    Cleanly conceals olive-green 'G' elevator behind localZ = -10.76
  // =========================================================================
  {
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
      const sx = 1.44 + t * 0.58 + Math.sin(t * Math.PI * 1.6) * 0.08;
      const sz = -8.95 - t * 1.38;
      const sry = 0.28 + Math.sin(t * Math.PI) * 0.20;
      addMesh(pov4, slatGeo, ribbonMats[i % ribbonMats.length], sx, 1.85, sz, 0, sry, 0);
    }

    // Softly lit receding 1UE corridor vista (localZ = -10.42, calibrated tone so corridor never whites out!)
    const vistaTex = makeCanvasTex(512, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#5a5e66');
      bg.addColorStop(0.32, '#b0aca4');
      bg.addColorStop(0.56, '#d6cfc0');
      bg.addColorStop(1.0, '#d2c2a4');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const vx = w * 0.56;
      const vy = h * 0.54;
      g.strokeStyle = 'rgba(62, 65, 72, 0.42)';
      g.lineWidth = 4;
      for (let i = 0; i < 10; i++) {
        const topX = (i / 9) * w;
        g.beginPath(); g.moveTo(topX, 0); g.lineTo(vx, vy * 0.72); g.stroke();
      }
      const cols = ['#c81e28', '#ea580c', '#eab308', '#15803d', '#1d4ed8'];
      cols.forEach((c, idx) => {
        g.fillStyle = c;
        g.globalAlpha = 0.80 - idx * 0.10;
        g.fillRect(idx * 32, h * 0.26, 24, h * 0.42);
      });
      g.globalAlpha = 1.0;

      const hallG = g.createLinearGradient(vx - 85, h * 0.28, vx + 85, h * 0.74);
      hallG.addColorStop(0, '#c0cbd0');
      hallG.addColorStop(0.5, '#dcd6c9');
      hallG.addColorStop(1, '#c9bea8');
      g.fillStyle = hallG;
      g.fillRect(vx - 72, h * 0.32, 144, h * 0.40);

      g.fillStyle = '#ccc7bd';
      g.beginPath();
      g.moveTo(w, 0);
      g.lineTo(vx + 68, h * 0.30);
      g.lineTo(vx + 68, h * 0.72);
      g.lineTo(w, h);
      g.closePath();
      g.fill();

      // Distant glowing green Malaysian KELUAR exit sign
      g.fillStyle = '#0f9a6e';
      g.fillRect(vx - 26, h * 0.29, 52, 18);
      g.fillStyle = '#ffffff';
      g.font = '800 10px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('KELUAR', vx, h * 0.29 + 13);

      // Subtle warm floor sheen leading into distance
      g.fillStyle = 'rgba(240, 232, 212, 0.24)';
      g.beginPath();
      g.moveTo(vx - 60, h * 0.72);
      g.lineTo(vx + 60, h * 0.72);
      g.lineTo(w * 0.92, h);
      g.lineTo(w * 0.08, h);
      g.closePath();
      g.fill();
    });
    const vistaMat = new THREE.MeshStandardMaterial({
      map: vistaTex,
      emissive: '#ffffff',
      emissiveMap: vistaTex,
      emissiveIntensity: 0.14,
      roughness: 0.62
    });
    addMesh(pov4, new THREE.PlaneGeometry(2.8, 4.92), vistaMat, 1.92, 2.46, -10.42);
  }

  // =========================================================================
  // 7. CONTINUOUS FLOOR-TO-CEILING 'PASAR EATAI / COMING SOON' HOARDING WALL
  //    Anchored cleanly IN FRONT of FlowRider GF South balcony (-172.29, z=9.38 -> locX=+2.74)
  //    AND k-popmart-robo (+3.44): peA=[2.42,-10.40] -> peB=[2.58,-1.80] (front face +2.32..+2.48,
  //    >= +0.31m strictly in front of ALL base-world FlowRider/kiosk meshes -> 100% UNOBSTRUCTED!).
  // =========================================================================
  {
    const peA = [2.42, -10.40];
    const peB = [2.58, -1.80];
    const peDx = peB[0] - peA[0];
    const peDz = peB[1] - peA[1];
    const peLen = Math.hypot(peDx, peDz); // ~8.60m continuous floor-to-ceiling hoarding!
    const peH = 4.86;
    const peAng = Math.atan2(-peDz, peDx);

    // Photorealistic painterly Asian street-food bowl illustrator (organic stoneware, rich tonal shading, steam wisps!)
    function drawEditorialFoodBowl(g, cx, cy, r, kind) {
      g.save();

      // 1) Multi-layered soft studio table drop shadow (realistic directional offset)
      for (const [ox, oy, sr, al] of [[14, 22, 1.16, 0.24], [8, 12, 1.06, 0.22]]) {
        const sh = g.createRadialGradient(cx + ox, cy + oy, r * 0.28, cx + ox, cy + oy, r * sr);
        sh.addColorStop(0, `rgba(28, 22, 18, ${al})`);
        sh.addColorStop(0.7, `rgba(28, 22, 18, ${al * 0.45})`);
        sh.addColorStop(1, 'rgba(28, 22, 18, 0.0)');
        g.fillStyle = sh;
        g.beginPath();
        g.ellipse(cx + ox, cy + oy, r * sr, r * sr * 0.96, 0.08, 0, Math.PI * 2);
        g.fill();
      }

      // 2) Artisan ceramic/stoneware bowl rim with authentic kiln-glaze gradient & specular lip
      const rimBase = kind === 'noodle' ? '#243c3d' : kind === 'buns' ? '#3d2c24' : '#6c4d3a';
      const rimHighlight = kind === 'noodle' ? '#8ca8a4' : kind === 'buns' ? '#b0917a' : '#c9aa8e';
      const outerGrad = g.createLinearGradient(cx - r, cy - r * 0.9, cx + r, cy + r);
      outerGrad.addColorStop(0.0, '#f4efe6');
      outerGrad.addColorStop(0.16, rimHighlight);
      outerGrad.addColorStop(0.45, rimBase);
      outerGrad.addColorStop(1.0, '#141210');
      g.fillStyle = outerGrad;
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();

      // Inner recessed ceramic lip & warm rim specular catchlight
      const lipG = g.createLinearGradient(cx - r * 0.9, cy - r * 0.9, cx + r * 0.9, cy + r * 0.9);
      lipG.addColorStop(0.0, 'rgba(255, 250, 240, 0.72)');
      lipG.addColorStop(0.45, 'rgba(180, 168, 152, 0.25)');
      lipG.addColorStop(1.0, 'rgba(20, 16, 14, 0.55)');
      g.strokeStyle = lipG;
      g.lineWidth = Math.max(4, r * 0.048);
      g.beginPath();
      g.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
      g.stroke();

      const ir = r * 0.855;
      // Clip interior food artwork strictly inside the ceramic bowl rim!
      g.save();
      g.beginPath();
      g.arc(cx, cy, ir, 0, Math.PI * 2);
      g.clip();

      if (kind === 'noodle') {
        // --- PENANG PRAWN MEE / CURRY LAKSA PHOTOGRAPHIC BOWL ---
        // Deep layered marbled spicy coconut-chili broth
        const broth = g.createRadialGradient(cx - ir * 0.18, cy - ir * 0.22, ir * 0.08, cx, cy, ir);
        broth.addColorStop(0.0, '#e86820');
        broth.addColorStop(0.42, '#c83416');
        broth.addColorStop(0.78, '#8a1b10');
        broth.addColorStop(1.0, '#440c08');
        g.fillStyle = broth;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);

        // Organic shimmering chili-oil droplets & creamy laksa swirl ribbons
        for (let i = 0; i < 28; i++) {
          const a = i * 1.37;
          const d = ((i * 29) % 85) / 100 * ir;
          const ox = cx + Math.cos(a) * d;
          const oy = cy + Math.sin(a) * d;
          const orad = 4 + (i % 5) * 3.5;
          g.fillStyle = i % 3 === 0 ? 'rgba(255, 196, 110, 0.28)' : 'rgba(235, 68, 28, 0.34)';
          g.beginPath();
          g.ellipse(ox, oy, orad * 1.3, orad * 0.85, a, 0, Math.PI * 2);
          g.fill();
        }

        // Tangled organic golden egg noodles & crisp white bean sprouts (shaded multi-pass strands!)
        g.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          g.strokeStyle = pass === 0 ? 'rgba(138, 72, 16, 0.65)' : '#f7d168';
          g.lineWidth = pass === 0 ? r * 0.044 : r * 0.026;
          for (let n = 0; n < 16; n++) {
            const ang = -0.5 + (n / 15) * 1.4;
            const yOff = -ir * 0.45 + n * (ir * 0.075);
            const sx = cx - ir * 0.72 + Math.sin(n * 1.3) * ir * 0.14;
            const ex = cx + ir * 0.56 + Math.cos(n * 1.7) * ir * 0.16;
            const shift = pass === 0 ? 3 : 0;
            g.beginPath();
            g.moveTo(sx, cy + yOff + shift);
            g.bezierCurveTo(
              cx - ir * 0.20, cy + yOff - 24 + (n % 3) * 14 + shift,
              cx + ir * 0.18, cy + yOff + 26 - (n % 4) * 12 + shift,
              ex, cy + yOff - Math.sin(ang) * 18 + shift
            );
            g.stroke();
          }
        }

        // Golden porous fried tofu puffs (tau pok) tucked on upper-left
        for (const [tx, ty, tr, rot] of [[-0.44, 0.26, 0.22, 0.4], [-0.22, 0.46, 0.20, -0.3]]) {
          g.save();
          g.translate(cx + tx * ir, cy + ty * ir);
          g.rotate(rot);
          const tg = g.createLinearGradient(-tr * ir, -tr * ir, tr * ir, tr * ir);
          tg.addColorStop(0, '#f8d284');
          tg.addColorStop(0.6, '#c87f2c');
          tg.addColorStop(1, '#7a4412');
          g.fillStyle = tg;
          roundRectPath(g, -tr * ir, -tr * ir * 0.72, tr * ir * 2, tr * ir * 1.44, 12);
          g.fill();
          g.restore();
        }

        // Authentic half soft-boiled egg with realistic shaded egg-white & jammy sunset-amber yolk!
        const ex = cx - ir * 0.34;
        const ey = cy - ir * 0.28;
        g.fillStyle = 'rgba(42, 12, 6, 0.42)';
        g.beginPath(); g.ellipse(ex + 5, ey + 6, ir * 0.28, ir * 0.22, -0.38, 0, Math.PI * 2); g.fill();
        const ewG = g.createRadialGradient(ex - 10, ey - 8, 4, ex, ey, ir * 0.28);
        ewG.addColorStop(0, '#ffffff');
        ewG.addColorStop(0.75, '#f4efe2');
        ewG.addColorStop(1, '#d8c9b0');
        g.fillStyle = ewG;
        g.beginPath(); g.ellipse(ex, ey, ir * 0.27, ir * 0.21, -0.38, 0, Math.PI * 2); g.fill();
        const ykG = g.createRadialGradient(ex - 4, ey - 4, 2, ex, ey, ir * 0.135);
        ykG.addColorStop(0, '#fde047');
        ykG.addColorStop(0.55, '#f59e0b');
        ykG.addColorStop(1, '#c2410c');
        g.fillStyle = ykG;
        g.beginPath(); g.arc(ex + 2, ey + 2, ir * 0.13, 0, Math.PI * 2); g.fill();
        // Wet glossy specular glint on yolk
        g.fillStyle = 'rgba(255, 255, 255, 0.65)';
        g.beginPath(); g.ellipse(ex - 4, ey - 4, ir * 0.04, ir * 0.02, -0.4, 0, Math.PI * 2); g.fill();

        // 3 Sculpted curled segmented tiger prawns with glossy shell highlights!
        const prawns = [
          [cx + ir * 0.24, cy - ir * 0.26, 0.35, 0.24],
          [cx + ir * 0.34, cy + ir * 0.18, 1.55, 0.23],
          [cx - ir * 0.04, cy + ir * 0.30, 2.55, 0.21]
        ];
        for (const [px, py, rot, pr] of prawns) {
          g.save();
          g.translate(px, py);
          g.rotate(rot);
          // Shadow under prawn
          g.strokeStyle = 'rgba(42, 10, 6, 0.45)';
          g.lineWidth = r * 0.13;
          g.beginPath(); g.arc(4, 5, ir * pr, -0.3, Math.PI * 0.95); g.stroke();
          // Prawn body segmented coral-orange gradient
          g.strokeStyle = '#e85d38';
          g.lineWidth = r * 0.125;
          g.beginPath(); g.arc(0, 0, ir * pr, -0.35, Math.PI * 0.95); g.stroke();
          g.strokeStyle = '#fda488';
          g.lineWidth = r * 0.07;
          g.beginPath(); g.arc(-2, -2, ir * pr, -0.25, Math.PI * 0.85); g.stroke();
          // Tiger stripe bands across curved prawn
          g.strokeStyle = '#991b1b';
          g.lineWidth = 3;
          for (let s = 0; s < 4; s++) {
            const sa = 0.1 + s * 0.52;
            g.beginPath();
            g.moveTo(Math.cos(sa) * (ir * pr - 10), Math.sin(sa) * (ir * pr - 10));
            g.lineTo(Math.cos(sa) * (ir * pr + 10), Math.sin(sa) * (ir * pr + 10));
            g.stroke();
          }
          g.restore();
        }

        // Fresh emerald scallion rings, sliced red chilies & bright green coriander leaves
        for (let k = 0; k < 22; k++) {
          const a = k * 1.15;
          const d = (0.14 + (k % 5) * 0.15) * ir;
          const hx = cx + Math.cos(a) * d;
          const hy = cy + Math.sin(a) * d;
          g.fillStyle = k % 4 === 0 ? '#dc2626' : (k % 2 === 0 ? '#16a34a' : '#4ade80');
          g.beginPath();
          g.ellipse(hx, hy, r * 0.036, r * 0.018, a, 0, Math.PI * 2);
          g.fill();
        }
        // Subtle inner bowl shadow ring for realistic depth
        const rimSh = g.createRadialGradient(cx, cy, ir * 0.72, cx, cy, ir);
        rimSh.addColorStop(0, 'rgba(0,0,0,0)');
        rimSh.addColorStop(1, 'rgba(20,8,4,0.48)');
        g.fillStyle = rimSh;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
      } else if (kind === 'buns') {
        // --- ARTISAN 'MEAT BUNS' (SHADED CHAR-SIU & PAN-SEARED BAO IN STONEWARE BOWL) ---
        const baseG = g.createRadialGradient(cx, cy, ir * 0.15, cx, cy, ir);
        baseG.addColorStop(0.0, '#5a321c');
        baseG.addColorStop(0.7, '#2d180e');
        baseG.addColorStop(1.0, '#140a06');
        g.fillStyle = baseG;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);

        // Soft lettuce/bamboo leaf bed beneath buns
        g.fillStyle = 'rgba(46, 98, 52, 0.55)';
        for (let l = 0; l < 6; l++) {
          const la = (l / 6) * Math.PI * 2;
          g.beginPath();
          g.ellipse(cx + Math.cos(la) * ir * 0.55, cy + Math.sin(la) * ir * 0.55, ir * 0.36, ir * 0.22, la, 0, Math.PI * 2);
          g.fill();
        }

        // 5 organically overlapping hand-shaded golden-brown caramelized meat buns with crimped pleats & sesame!
        const buns = [
          [-0.30, -0.25, 0.37],
          [0.31, -0.22, 0.36],
          [-0.28, 0.28, 0.36],
          [0.30, 0.26, 0.37],
          [0.01, 0.02, 0.40]
        ];
        for (const [bx, by, br] of buns) {
          const px = cx + bx * ir;
          const py = cy + by * ir;
          const rad = br * ir;
          // Contact shadow cast by each bun
          g.fillStyle = 'rgba(18, 8, 4, 0.52)';
          g.beginPath(); g.arc(px + 5, py + 7, rad * 1.03, 0, Math.PI * 2); g.fill();
          // Warm oven-baked golden glaze radial shading
          const bg = g.createRadialGradient(px - rad * 0.28, py - rad * 0.28, rad * 0.08, px, py, rad);
          bg.addColorStop(0.0, '#fff7e0');
          bg.addColorStop(0.32, '#eab671');
          bg.addColorStop(0.68, '#b86826');
          bg.addColorStop(0.90, '#783810');
          bg.addColorStop(1.0, '#461e08');
          g.fillStyle = bg;
          g.beginPath(); g.arc(px, py, rad, 0, Math.PI * 2); g.fill();

          // Delicate hand-crimped bao pleats radiating from top center
          g.strokeStyle = 'rgba(110, 48, 12, 0.36)';
          g.lineWidth = 2.2;
          for (let pl = 0; pl < 8; pl++) {
            const pa = pl * (Math.PI / 4) + bx;
            g.beginPath();
            g.moveTo(px + Math.cos(pa) * rad * 0.14, py + Math.sin(pa) * rad * 0.14);
            g.quadraticCurveTo(
              px + Math.cos(pa + 0.25) * rad * 0.45,
              py + Math.sin(pa + 0.25) * rad * 0.45,
              px + Math.cos(pa + 0.15) * rad * 0.72,
              py + Math.sin(pa + 0.15) * rad * 0.72
            );
            g.stroke();
          }
          // Glossy honey-glaze specular spot
          g.fillStyle = 'rgba(255, 250, 232, 0.42)';
          g.beginPath();
          g.ellipse(px - rad * 0.26, py - rad * 0.26, rad * 0.22, rad * 0.12, -0.6, 0, Math.PI * 2);
          g.fill();
          // Toasted white & black sesame seeds + chopped scallion flecks
          for (let s = 0; s < 9; s++) {
            const sa = s * 1.7 + bx * 5;
            const sd = (0.12 + (s % 4) * 0.13) * rad;
            g.fillStyle = s % 3 === 0 ? '#1f1916' : '#fef9c3';
            g.beginPath();
            g.ellipse(px + Math.cos(sa) * sd, py + Math.sin(sa) * sd, 3.2, 1.6, sa, 0, Math.PI * 2);
            g.fill();
          }
        }
        // Bright chopped spring onion garnish scattered across center
        g.fillStyle = '#22c55e';
        for (let k = 0; k < 14; k++) {
          const ka = k * 1.2;
          g.beginPath();
          g.ellipse(cx + Math.cos(ka) * ir * 0.36, cy + Math.sin(ka) * ir * 0.36, 4.5, 2.4, ka, 0, Math.PI * 2);
          g.fill();
        }
      } else {
        // --- CRISPY GOLDEN STREET-FOOD GYOZA / DUMPLINGS & CHILI DIP ---
        const dG = g.createRadialGradient(cx, cy, ir * 0.1, cx, cy, ir);
        dG.addColorStop(0, '#463224');
        dG.addColorStop(1, '#1d140e');
        g.fillStyle = dG;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
        // 6 crescent pan-seared golden dumplings arranged in a ring
        for (let d = 0; d < 6; d++) {
          const a = (d / 6) * Math.PI * 2 + 0.2;
          const dx = cx + Math.cos(a) * ir * 0.50;
          const dy = cy + Math.sin(a) * ir * 0.50;
          g.save();
          g.translate(dx, dy);
          g.rotate(a + Math.PI * 0.5);
          g.fillStyle = 'rgba(12, 8, 4, 0.45)';
          g.beginPath(); g.ellipse(3, 4, ir * 0.30, ir * 0.17, 0, 0, Math.PI * 2); g.fill();
          const dg = g.createLinearGradient(-ir * 0.28, -ir * 0.15, ir * 0.28, ir * 0.15);
          dg.addColorStop(0.0, '#fef3c7');
          dg.addColorStop(0.45, '#e5a348');
          dg.addColorStop(0.85, '#9a4d16');
          dg.addColorStop(1.0, '#5c280a');
          g.fillStyle = dg;
          g.beginPath(); g.ellipse(0, 0, ir * 0.29, ir * 0.16, 0, 0, Math.PI * 2); g.fill();
          g.restore();
        }
        // Ceramic center chili-oil dipping saucer
        g.fillStyle = '#f1ece4';
        g.beginPath(); g.arc(cx, cy, ir * 0.28, 0, Math.PI * 2); g.fill();
        const chG = g.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, ir * 0.22);
        chG.addColorStop(0, '#ef4444');
        chG.addColorStop(1, '#7f1d1d');
        g.fillStyle = chG;
        g.beginPath(); g.arc(cx, cy, ir * 0.22, 0, Math.PI * 2); g.fill();
      }
      g.restore(); // end interior clip

      // Subtle dark wood chopsticks resting diagonally across noodle bowl rim
      if (kind === 'noodle') {
        g.strokeStyle = 'rgba(20, 12, 8, 0.35)';
        g.lineWidth = r * 0.056;
        g.beginPath();
        g.moveTo(cx + ir * 0.08, cy + 4);
        g.lineTo(cx + r * 1.12, cy - r * 0.80);
        g.moveTo(cx + ir * 0.20, cy + ir * 0.12);
        g.lineTo(cx + r * 1.20, cy - r * 0.62);
        g.stroke();

        g.strokeStyle = '#3b2314';
        g.lineWidth = r * 0.048;
        g.beginPath();
        g.moveTo(cx + ir * 0.06, cy - 2);
        g.lineTo(cx + r * 1.10, cy - r * 0.85);
        g.moveTo(cx + ir * 0.18, cy + ir * 0.08);
        g.lineTo(cx + r * 1.18, cy - r * 0.67);
        g.stroke();
      }

      // Delicate translucent rising warm steam wisps above hot dishes
      g.strokeStyle = 'rgba(255, 252, 244, 0.22)';
      g.lineWidth = 5;
      g.lineCap = 'round';
      for (let st = -1; st <= 1; st++) {
        const sx = cx + st * r * 0.26;
        g.beginPath();
        g.moveTo(sx, cy - r * 0.32);
        g.bezierCurveTo(sx - 16, cy - r * 0.68, sx + 18, cy - r * 0.96, sx - 6, cy - r * 1.24);
        g.stroke();
      }

      g.restore();
    }

    function paintPasarEataiWall(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#000000';
        g.fillRect(0, 0, w, h);
        // 6 Dramatic Scalloped Warm Ceiling Wall-Wash Spotlight Cones grazing down the upper hoarding!
        for (let s = 0; s < 6; s++) {
          const sx = w * (0.09 + s * 0.165);
          const cone = g.createRadialGradient(sx, h * 0.01, 10, sx, h * 0.24, h * 0.50);
          cone.addColorStop(0.0, 'rgba(255, 248, 224, 1.0)');
          cone.addColorStop(0.32, 'rgba(255, 236, 194, 0.68)');
          cone.addColorStop(0.68, 'rgba(240, 214, 166, 0.22)');
          cone.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
          g.fillStyle = cone;
          g.beginPath();
          g.moveTo(sx - 26, 0);
          g.lineTo(sx + 26, 0);
          g.quadraticCurveTo(sx + 165, h * 0.28, sx + 225, h * 0.64);
          g.lineTo(sx - 225, h * 0.64);
          g.quadraticCurveTo(sx - 165, h * 0.28, sx - 26, 0);
          g.closePath();
          g.fill();
        }
        return;
      }

      // 1) Architectural warm pearl hoarding backdrop with cool-shaded upper cornice so scalloped spotlights POP!
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#b9b6ae'); // cool shaded ceiling cornice between spotlight cones!
      bg.addColorStop(0.22, '#dddad2');
      bg.addColorStop(0.60, '#ebe8e0');
      bg.addColorStop(0.88, '#e0dcd4');
      bg.addColorStop(1.0, '#cac6bd');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // 2) Soft misty grey-sage watercolor Asian mountain silhouettes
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
      drawHill(w * 0.16, h * 0.90, w * 0.20, h * 0.48, 'rgba(154, 164, 164, 0.56)', 'rgba(196, 200, 198, 0.22)');
      drawHill(w * 0.45, h * 0.88, w * 0.22, h * 0.64, 'rgba(130, 146, 144, 0.68)', 'rgba(178, 186, 184, 0.28)');
      drawHill(w * 0.70, h * 0.92, w * 0.24, h * 0.56, 'rgba(148, 158, 160, 0.58)', 'rgba(192, 196, 196, 0.20)');
      drawHill(w * 0.93, h * 0.90, w * 0.20, h * 0.50, 'rgba(142, 152, 156, 0.54)', 'rgba(190, 194, 194, 0.18)');
      drawHill(w * 0.32, h * 0.98, w * 0.18, h * 0.32, 'rgba(124, 134, 136, 0.48)', 'rgba(166, 172, 172, 0.18)');
      drawHill(w * 0.58, h * 0.98, w * 0.20, h * 0.36, 'rgba(118, 130, 134, 0.52)', 'rgba(160, 166, 168, 0.16)');
      drawHill(w * 0.82, h * 0.98, w * 0.22, h * 0.40, 'rgba(110, 124, 130, 0.50)', 'rgba(156, 164, 168, 0.14)');

      const mist = g.createLinearGradient(0, h * 0.54, 0, h * 0.96);
      mist.addColorStop(0.0, 'rgba(240, 237, 230, 0.0)');
      mist.addColorStop(0.6, 'rgba(235, 232, 224, 0.30)');
      mist.addColorStop(1.0, 'rgba(216, 212, 204, 0.52)');
      g.fillStyle = mist;
      g.fillRect(0, h * 0.54, w, h * 0.42);

      // 3) DRAMATIC WARM SCALLOPED CEILING WALL-WASH SPOTLIGHT CONES (Exact match to turn_524_07335s.jpg!)
      for (let s = 0; s < 6; s++) {
        const sx = w * (0.09 + s * 0.165);
        const cone = g.createRadialGradient(sx, h * 0.01, 12, sx, h * 0.22, h * 0.52);
        cone.addColorStop(0.0, 'rgba(255, 250, 234, 0.92)');
        cone.addColorStop(0.32, 'rgba(255, 244, 214, 0.56)');
        cone.addColorStop(0.68, 'rgba(252, 238, 204, 0.20)');
        cone.addColorStop(1.0, 'rgba(255, 248, 224, 0.0)');
        g.fillStyle = cone;
        g.beginPath();
        g.moveTo(sx - 32, 0);
        g.lineTo(sx + 32, 0);
        g.quadraticCurveTo(sx + 168, h * 0.26, sx + 225, h * 0.62);
        g.lineTo(sx - 225, h * 0.62);
        g.quadraticCurveTo(sx - 168, h * 0.26, sx - 32, 0);
        g.closePath();
        g.fill();
      }

      // 4) Unclipped Tall Condensed Slate-Charcoal 'PASAR EATAI / COMING SOON' Typography
      // Centered cleanly at u = 0.625 (sx ≈ 73..82% on the unobstructed wall!)
      g.save();
      g.translate(w * 0.625, h * 0.44);
      g.scale(0.76, 1.18);
      g.fillStyle = '#343a42';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 116px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('PASAR EATAI', 0, 0);
      g.restore();

      g.save();
      g.translate(w * 0.625, h * 0.572);
      g.scale(0.84, 1.08);
      g.fillStyle = '#4e545e';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 48px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('COMING SOON', 0, 0);
      g.restore();

      // 5) Rich Editorial Photographic Asian Street-Food Bowls (100% UNCLIPPED LABELS!)
      drawEditorialFoodBowl(g, w * 0.685, h * 0.80, 74, 'dumpling');

      drawEditorialFoodBowl(g, w * 0.785, h * 0.76, 114, 'buns');
      g.save();
      g.fillStyle = '#2d3748';
      g.font = '900 32px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('MEAT BUNS', w * 0.785, h * 0.602);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.895, h * 0.72, 146, 'noodle');
      g.save();
      g.fillStyle = '#2d3748';
      g.font = '900 26px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('PENANG PRAWN MEE', w * 0.878, h * 0.525);
      g.restore();

      // 6) Subtle vertical panel seams + grounded baseboard AO shadow & dark skirting
      g.strokeStyle = 'rgba(104, 102, 96, 0.14)';
      g.lineWidth = 2;
      for (let p = 1; p < 8; p++) {
        const px = (p / 8) * w;
        g.beginPath(); g.moveTo(px, 0); g.lineTo(px, h); g.stroke();
      }
      const botAO = g.createLinearGradient(0, h - 96, 0, h - 28);
      botAO.addColorStop(0, 'rgba(24, 24, 26, 0.0)');
      botAO.addColorStop(1, 'rgba(24, 24, 26, 0.28)');
      g.fillStyle = botAO;
      g.fillRect(0, h - 96, w, 68);

      g.fillStyle = '#202226';
      g.fillRect(0, h - 28, w, 28);
    }

    const pasarDiffTex = makeCanvasTex(2048, 1024, (g, w, h) => paintPasarEataiWall(g, w, h, false));
    const pasarEmTex = makeCanvasTex(512, 256, (g, w, h) => paintPasarEataiWall(g, w, h, true));
    const pasarMat = new THREE.MeshStandardMaterial({
      map: pasarDiffTex,
      emissive: '#fff4da',
      emissiveMap: pasarEmTex,
      emissiveIntensity: 0.28,
      roughness: 0.44,
      metalness: 0.02
    });

    const peMidX = (peA[0] + peB[0]) * 0.5;
    const peMidZ = (peA[1] + peB[1]) * 0.5;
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
    addMesh(pov4, new THREE.BoxGeometry(peLen + 0.04, 0.13, 0.23), darkSkirtMat, peMidX, 0.065, peMidZ, 0, peAng, 0);

    // Soft grounded contact-AO shadow strip hugging the entire base of the Pasar Eatai hoarding wall!
    const peAoG = new THREE.Group();
    peAoG.position.set(peMidX, 0.025, peMidZ);
    peAoG.rotation.set(0, peAng, 0);
    pov4.add(peAoG);
    addMesh(peAoG, new THREE.PlaneGeometry(peLen, 0.52), wallAoMat, 0, 0, 0.36, -Math.PI / 2, 0, 0, { noMerge: true, renderOrder: 4 });
  }

  // =========================================================================
  // 8. SLEEK FLUSH-INTEGRATED TRANSVERSE BRUSHED-GREY + MULTI-COLOR LINEAR BAFFLES
  //    ONLY OVER THE RIGHT-HAND CONCOURSE CORRIDOR (sx = 58%..100%)!
  //    Colored blades sit FLUSH in the exact same blade plane as the brushed silver-grey
  //    transverse grid (ZERO chunky floating underside blocks!) w/ recessed warm LED strips!
  // =========================================================================
  {
    const plenumY = 4.86;
    const plenumMat = new THREE.MeshStandardMaterial({
      color: '#202328',
      roughness: 0.86,
      metalness: 0.12
    });
    const greyBaffleMat = new THREE.MeshStandardMaterial({
      color: '#93979c',
      roughness: 0.32,
      metalness: 0.56
    });
    const lightGreyBaffleMat = new THREE.MeshStandardMaterial({
      color: '#b0b4ba',
      roughness: 0.30,
      metalness: 0.52
    });
    // Refined architectural powder-coat 1UE color blade finishes (flush in-plane with silver-grey grid!)
    const colorBaffleMats = [
      new THREE.MeshStandardMaterial({ color: '#b91c24', roughness: 0.36, metalness: 0.18 }), // satin crimson
      new THREE.MeshStandardMaterial({ color: '#d9541c', roughness: 0.36, metalness: 0.18 }), // terracotta orange
      new THREE.MeshStandardMaterial({ color: '#d49a1a', roughness: 0.36, metalness: 0.18 }), // warm ochre yellow
      new THREE.MeshStandardMaterial({ color: '#1e4ea8', roughness: 0.36, metalness: 0.18 }), // architectural cobalt
      new THREE.MeshStandardMaterial({ color: '#e6e8ec', roughness: 0.36, metalness: 0.14 })  // crisp off-white
    ];

    // Dark recessed acoustic plenum strictly over right concourse (trims tightly along unobstructed Pasar Eatai wall!)
    const plenumShape = new THREE.Shape();
    plenumShape.moveTo(0.85, 1.8);
    plenumShape.lineTo(2.68, 1.8);
    plenumShape.lineTo(2.54, 10.6);
    plenumShape.lineTo(1.45, 10.6);
    plenumShape.closePath();
    const plenumGeo = new THREE.ExtrudeGeometry(plenumShape, {
      depth: 0.06,
      bevelEnabled: false
    });
    addMesh(pov4, plenumGeo, plenumMat, 0, plenumY, 0, -Math.PI / 2, 0, 0);

    // 34 slim TRANSVERSE (crosswise along X!) linear architectural blades in ONE unified flush plane (y = plenumY - 0.11)!
    const numBaffles = 34;
    const zStart = -1.85;
    const zStep = -0.258;
    const bladeGeo = new THREE.BoxGeometry(1.0, 0.15, 0.048);

    for (let i = 0; i < numBaffles; i++) {
      const bz = zStart + i * zStep;
      const frac = i / (numBaffles - 1);
      const xLeft = 0.96 + frac * 0.56;
      const xRight = 2.62 - frac * 0.16;
      const span = Math.max(0.95, xRight - xLeft);

      // Inner 56%: sleek brushed metallic warm-grey transverse blade
      const greySpan = span * 0.56;
      const greyMidX = xLeft + greySpan * 0.5;
      const greyBlade = addMesh(
        pov4,
        bladeGeo,
        i % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat,
        greyMidX,
        plenumY - 0.11,
        bz
      );
      greyBlade.scale.set(greySpan, 1, 1);

      // Outer 44% (right side above Pasar Eatai): FLUSH IN-PLANE satin 1UE multi-color blade segment!
      const colSpan = span * 0.44;
      const colMidX = xLeft + greySpan + colSpan * 0.5;
      const accentMat = colorBaffleMats[Math.floor(i / 2) % colorBaffleMats.length];
      const colBlade = addMesh(pov4, bladeGeo, accentMat, colMidX, plenumY - 0.11, bz);
      colBlade.scale.set(colSpan, 1, 1);
    }

    // Two slim longitudinal brushed-aluminum carrier rails tying the transverse baffle grid cleanly together
    const railGeo = new THREE.BoxGeometry(0.05, 0.06, 8.5);
    addMesh(pov4, railGeo, brushedSteelDarkMat, 1.56, plenumY - 0.05, -6.10, 0, -0.04, 0);
    addMesh(pov4, railGeo, brushedSteelDarkMat, 2.18, plenumY - 0.05, -6.10, 0, -0.02, 0);

    // Slim recessed glowing warm-white linear LED diffuser bars seated flush in the baffle grid!
    const ledStripGeo = new THREE.BoxGeometry(0.075, 0.024, 8.3);
    addMesh(pov4, ledStripGeo, warmLedMat, 1.88, plenumY - 0.165, -6.10, 0, -0.03, 0);
    addMesh(pov4, ledStripGeo, warmLedMat, 2.28, plenumY - 0.165, -6.10, 0, -0.02, 0);

    // Compact matte-black ceiling track-spotlight cluster (subtle AAA realism accent)
    addMesh(pov4, new THREE.BoxGeometry(0.24, 0.12, 0.36), charcoalTrimMat, 1.72, plenumY - 0.27, -6.85, 0, -0.10, 0);
    addMesh(pov4, new THREE.CylinderGeometry(0.045, 0.045, 0.14, 10), charcoalTrimMat, 1.85, plenumY - 0.31, -6.78, 0.4, 0, -0.5);

    // 6 Subtle recessed wall-wash spotlight fixtures lined right above the Pasar Eatai hoarding wall!
    const spotPuckGeo = new THREE.CylinderGeometry(0.048, 0.054, 0.024, 10);
    for (let s = 0; s < 6; s++) {
      const t = 0.09 + s * 0.165;
      const sx = 2.42 + t * (2.58 - 2.42) - 0.24;
      const sz = -10.40 + t * (-1.80 - (-10.40));
      addMesh(pov4, spotPuckGeo, warmLedMat, sx, plenumY - 0.18, sz);
    }
  }

  return { group };
}
