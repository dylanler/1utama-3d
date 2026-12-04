// ============================================================================
// POV-05 HERO MODULE — 1 Utama E Ground Floor Open-Air Giant Chess Courtyard
// Round-30 360° Free-Roam Cohesive Architecture:
//   - 100% open, walkable 360° courtyard around Stage-A's 6.72m Staunton
//     chessboard & pieces (ZERO corridor-blocking walls, ZERO 1-sided sky
//     backdrops, ZERO 1F trapped SE pockets, ZERO NPC wall phasing!)
//   - Seamless weathered matte architectural concrete courtyard deck + flush
//     granite border trim + soft directional skylight cast-shadow grounding
//   - Overhead 360°-finished architectural skylight coffer collar (y=11.18..11.94)
//     & slender diagonal steel ceiling louvers cleanly unifying the 1UE baffle
//     ceiling transition into the open Giant Chess lightwell (ROAM-03!)
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  return tex;
}

function createCourtyardConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    1024,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, '#c8c6c0');
      grad.addColorStop(0.5, '#bfbdb7');
      grad.addColorStop(1.0, '#c6c4be');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const step = w / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const tone = 188 + ((r * 7 + c * 13) % 7) * 2;
          ctx.fillStyle = `rgb(${tone}, ${tone - 1}, ${tone - 4})`;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);

          const rg = ctx.createRadialGradient(
            c * step + step * (0.35 + ((r + c) % 3) * 0.14),
            r * step + step * (0.38 + ((r * 2 + c) % 3) * 0.12),
            12,
            c * step + step * 0.5,
            r * step + step * 0.5,
            step * 0.65
          );
          rg.addColorStop(0, 'rgba(246, 245, 241, 0.12)');
          rg.addColorStop(1, 'rgba(104, 102, 96, 0.09)');
          ctx.fillStyle = rg;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);
        }
      }

      ctx.strokeStyle = 'rgba(112, 110, 104, 0.54)';
      ctx.lineWidth = 3;
      for (let k = 0; k <= w; k += step) {
        ctx.beginPath();
        ctx.moveTo(k, 0);
        ctx.lineTo(k, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, k);
        ctx.lineTo(w, k);
        ctx.stroke();
      }

      for (let i = 0; i < 4200; i++) {
        const sx = (i * 197 + (i % 19) * 37) % w;
        const sy = (i * 313 + (i % 23) * 53) % h;
        const dark = i % 3 !== 0;
        ctx.fillStyle = dark ? 'rgba(82, 80, 76, 0.13)' : 'rgba(248, 247, 242, 0.15)';
        ctx.fillRect(sx, sy, (i % 2) + 1, (i % 2) + 1);
      }
    },
    3,
    3
  );
}

function createFormworkConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, '#eaebe8');
      g.addColorStop(0.55, '#e0e2de');
      g.addColorStop(1.0, '#c8ccc8');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(128, 132, 128, 0.36)';
      ctx.lineWidth = 2;
      for (let x = 128; x < w; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 128; y < h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = 0; i < 1400; i++) {
        const px = (i * 173) % w;
        const py = (i * 293) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(110,114,110,0.06)' : 'rgba(255,255,255,0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    3,
    1
  );
}

function createSoftOvalShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 128, (ctx, w, h) => {
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0.0, 'rgba(16, 20, 26, 0.48)');
    rg.addColorStop(0.55, 'rgba(16, 20, 26, 0.22)');
    rg.addColorStop(1.0, 'rgba(16, 20, 26, 0.0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
}

function createSkylightWashShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Soft ambient skylight falloff framing the open Giant Chess plaza edges
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(18, 22, 28, 0.0)');
    rg.addColorStop(0.75, 'rgba(18, 22, 28, 0.09)');
    rg.addColorStop(1.0, 'rgba(18, 22, 28, 0.22)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const root = new THREE.Group();
  root.name = 'POV05_GiantChessCourtyard_Hero';
  group.add(root);

  const yGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  function placeMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    if (renderOrder !== 0) m.renderOrder = renderOrder;
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const concreteDeckMat = new THREE.MeshStandardMaterial({
    map: createCourtyardConcreteTexture(THREE),
    color: '#d4d3ce',
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const graniteBorderMat = new THREE.MeshStandardMaterial({
    color: '#52565c',
    roughness: 0.68,
    metalness: 0.14
  });

  const whiteCofferMat = new THREE.MeshStandardMaterial({
    map: createFormworkConcreteTexture(THREE),
    color: '#f0f1ee',
    roughness: 0.64,
    metalness: 0.04,
    envMapIntensity: 0.28
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d2dae2',
    roughness: 0.22,
    metalness: 0.86,
    envMapIntensity: 0.92
  });

  const darkSteelBeamMat = new THREE.MeshStandardMaterial({
    color: '#2a313b',
    roughness: 0.34,
    metalness: 0.78,
    envMapIntensity: 0.72
  });

  const silverLouverMat = new THREE.MeshStandardMaterial({
    color: '#b8c3ce',
    roughness: 0.30,
    metalness: 0.76,
    envMapIntensity: 0.78
  });

  const softOvalShadowMat = new THREE.MeshBasicMaterial({
    map: createSoftOvalShadowTexture(THREE),
    transparent: true,
    opacity: 0.50,
    depthWrite: false
  });

  const skylightWashMat = new THREE.MeshBasicMaterial({
    map: createSkylightWashShadowTexture(THREE),
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });

  const skylightCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#f8fcff',
    emissive: '#e8f4ff',
    emissiveIntensity: 1.24,
    roughness: 0.28,
    metalness: 0.0
  });

  // ==========================================================================
  // 1. OPEN 360°-WALKABLE MATTE ARCHITECTURAL CONCRETE COURTYARD DECK (y=6.029)
  //    Strictly surrounds Stage-A's boardFrame [-153.11..-146.09] x [5.89..12.91]
  //    with ZERO Z-fighting & ZERO torso-height obstructions on all 4 sides!
  // ==========================================================================
  {
    const deckY = yGF + 0.029;
    const xMin = -154.8;
    const xMax = -135.4;
    const zMin = 4.4;
    const zMax = 15.8;
    const bxMin = -153.11;
    const bxMax = -146.09;
    const bzMin = 5.89;
    const bzMax = 12.91;

    // Build 4 crisp non-overlapping matte-concrete deck plates cleanly around the chessboard
    const addDeckRect = (rx0, rx1, rz0, rz1) => {
      const rw = rx1 - rx0;
      const rd = rz1 - rz0;
      const geo = new THREE.PlaneGeometry(rw, rd);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, (pos.getX(i) + (rx0 + rx1) * 0.5) * 0.16, (pos.getY(i) + (rz0 + rz1) * 0.5) * 0.16);
      }
      const m = new THREE.Mesh(geo, concreteDeckMat);
      m.position.set((rx0 + rx1) * 0.5, deckY, (rz0 + rz1) * 0.5);
      m.rotation.set(-Math.PI / 2, 0, 0);
      m.receiveShadow = true;
      root.add(m);
    };

    addDeckRect(xMin, xMax, zMin, bzMin); // North approach apron (z=4.4..5.89)
    addDeckRect(xMin, xMax, bzMax, zMax); // South walkway apron (z=12.91..15.8)
    addDeckRect(xMin, bxMin, bzMin, bzMax); // West apron (x=-154.8..-153.11)
    addDeckRect(bxMax, xMax, bzMin, bzMax); // East plaza apron (x=-146.09..-135.4)

    // Flush dark-granite courtyard threshold border inlay (0.012m flush trim, 100% walkable 360°!)
    const trimH = 0.012;
    const trimY = deckY + 0.005;
    placeMesh(root, new THREE.BoxGeometry(xMax - xMin, trimH, 0.18), graniteBorderMat, (xMin + xMax) * 0.5, trimY, zMin + 0.09);
    placeMesh(root, new THREE.BoxGeometry(xMax - xMin, trimH, 0.18), graniteBorderMat, (xMin + xMax) * 0.5, trimY, zMax - 0.09);
    placeMesh(root, new THREE.BoxGeometry(0.18, trimH, zMax - zMin), graniteBorderMat, xMin + 0.09, trimY, (zMin + zMax) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.18, trimH, zMax - zMin), graniteBorderMat, xMax - 0.09, trimY, (zMin + zMax) * 0.5);

    // Subtle skylight ambient vignette grounding the courtyard plaza floor
    placeMesh(
      root,
      new THREE.PlaneGeometry(xMax - xMin - 0.4, zMax - zMin - 0.4),
      skylightWashMat,
      (xMin + xMax) * 0.5,
      deckY + 0.003,
      (zMin + zMax) * 0.5,
      -Math.PI / 2,
      0,
      0,
      4
    );

    // Soft directional skylight cast shadows grounding all 20 Stage-A Staunton pieces (zero duplication!)
    const boardCx = -149.6;
    const boardCz = 9.4;
    const sqSize = 0.84;
    const pieceShadowGeo = new THREE.PlaneGeometry(0.64, 1.02);
    const pieceCoords = [
      [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [6, 7], [7, 7], [1, 5], [3, 4], [5, 5],
      [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [6, 0], [7, 0], [2, 2], [4, 3], [6, 2]
    ];
    for (const [col, row] of pieceCoords) {
      const px = boardCx + (col - 3.5) * sqSize;
      const pz = boardCz + (row - 3.5) * sqSize;
      placeMesh(root, pieceShadowGeo, softOvalShadowMat, px + 0.12, yGF + 0.0475, pz + 0.14, -Math.PI / 2, 0, -0.72, 4);
    }
  }

  // ==========================================================================
  // 2. OVERHEAD 360°-FINISHED SKYLIGHT COFFER COLLAR & DIAGONAL STEEL LOUVERS
  //    Strictly overhead (y = 10.75..11.94, >4.7m above GF & strictly below 1F!)
  //    Matches real 1F open-to-sky void [-153.5..-135.2] x [6.2..15.2] cleanly,
  //    smooths the ROAM-03 ceiling seam w/ 1UE slats, and leaves 0 torso wall cells!
  // ==========================================================================
  {
    const vxMin = -153.5;
    const vxMax = -135.2;
    const vzMin = 6.2;
    const vzMax = 15.2;
    const vw = vxMax - vxMin; // 18.3m
    const vd = vzMax - vzMin; // 9.0m
    const vcx = (vxMin + vxMax) * 0.5; // -144.35
    const vcz = (vzMin + vzMax) * 0.5; // 10.70

    // Solid double-sided poured-concrete skylight coffer beam framing all 4 edges of the 1F void underside
    const beamH = 0.72;
    const beamY = y1F - 0.42; // spans 11.22..11.94 (flush to 1F slab underside, cleanly above GF corridor!)
    const beamT = 0.42;
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whiteCofferMat, vcx, beamY, vzMin - beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whiteCofferMat, vcx, beamY, vzMax + beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whiteCofferMat, vxMin - beamT * 0.5, beamY, vcz);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whiteCofferMat, vxMax + beamT * 0.5, beamY, vcz);

    // Crisp brushed-aluminum lower architectural skylight reveal trim & cool daylight cove strip on all 4 inner edges
    const trimY = beamY - beamH * 0.5 - 0.025;
    placeMesh(root, new THREE.BoxGeometry(vw + 0.16, 0.05, 0.08), brushedSteelMat, vcx, trimY, vzMin - 0.04);
    placeMesh(root, new THREE.BoxGeometry(vw + 0.16, 0.05, 0.08), brushedSteelMat, vcx, trimY, vzMax + 0.04);
    placeMesh(root, new THREE.BoxGeometry(0.08, 0.05, vd + 0.16), brushedSteelMat, vxMin - 0.04, trimY, vcz);
    placeMesh(root, new THREE.BoxGeometry(0.08, 0.05, vd + 0.16), brushedSteelMat, vxMax + 0.04, trimY, vcz);

    const coveY = beamY - 0.24;
    placeMesh(root, new THREE.BoxGeometry(vw - 0.10, 0.05, 0.04), skylightCoveLedMat, vcx, coveY, vzMin + 0.02);
    placeMesh(root, new THREE.BoxGeometry(vw - 0.10, 0.05, 0.04), skylightCoveLedMat, vcx, coveY, vzMax - 0.02);
    placeMesh(root, new THREE.BoxGeometry(0.04, 0.05, vd - 0.10), skylightCoveLedMat, vxMin + 0.02, coveY, vcz);
    placeMesh(root, new THREE.BoxGeometry(0.04, 0.05, vd - 0.10), skylightCoveLedMat, vxMax - 0.02, coveY, vcz);

    // Clean overhead architectural ceiling transition soffit apron bridging North 1UE baffles (z=4.2..6.2) seamlessly into skylight collar!
    placeMesh(root, new THREE.BoxGeometry(vw + 1.2, 0.14, 2.05), whiteCofferMat, vcx, y1F - 0.68, 5.15);
    placeMesh(root, new THREE.BoxGeometry(vw + 1.2, 0.06, 0.08), brushedSteelMat, vcx, y1F - 0.76, 4.16);

    // Slender overhead diagonal architectural steel louver fins along the West & North skylight clerestory rim
    // (Strictly overhead y = 10.95..11.82 -> ZERO corridor intrusion, keeps central sky 100% open!)
    const louverFinGeo = new THREE.BoxGeometry(0.08, 0.82, 0.28);
    const strutTieGeo = new THREE.BoxGeometry(0.06, 0.06, vd - 0.2);
    placeMesh(root, strutTieGeo, darkSteelBeamMat, vxMin + 0.16, y1F - 0.34, vcz);
    placeMesh(root, strutTieGeo, darkSteelBeamMat, vxMin + 0.16, y1F - 0.88, vcz);
    for (let fz = vzMin + 0.55; fz <= vzMax - 0.55; fz += 0.92) {
      placeMesh(root, louverFinGeo, darkSteelBeamMat, vxMin + 0.16, y1F - 0.60, fz, 0.34, 0, 0);
      placeMesh(root, new THREE.BoxGeometry(0.03, 0.82, 0.10), silverLouverMat, vxMin + 0.21, y1F - 0.60, fz, 0.34, 0, 0);
    }

    // Matching crisp brushed-stainless inner handrail accent crowning the real 1F void edge (y=12.98 < 13.15!)
    const railH = y1F + 1.06;
    const railR = 0.028;
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vw, 10), brushedSteelMat, vcx, railH, vzMin + 0.04, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vw, 10), brushedSteelMat, vcx, railH, vzMax - 0.04, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vd, 10), brushedSteelMat, vxMin + 0.04, railH, vcz, Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vd, 10), brushedSteelMat, vxMax - 0.04, railH, vcz, Math.PI / 2, 0, 0);
  }

  return { group: root };
}
