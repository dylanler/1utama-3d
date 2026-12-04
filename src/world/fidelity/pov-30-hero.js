// ============================================================================
// POV-30 HERO MODULE — The Oval 6-Story Grand Atrium (360° Persistent Architecture)
// Round-30 De-Staged 360° Free-Roam Architecture:
//   - ZERO mid-Oval curved movie-set walls, ZERO mirrored backfaces (ROAM-20 FIXED!)
//   - ZERO onFloorChange floor-gate pop-in (100% persistent real multi-floor geometry!)
//   - ZERO corridor-blocking wall cells on LG / G / 1F / 2F / 3F!
//   - Delivers:
//     1. Persistent 360° high-contrast dark-coffer 1F (y=16.86) & 2F (y=22.86)
//        geometric diamond LED ceiling grids cleanly cut around the real Oval void,
//        North oval-rim escalator well, and East panoramic lift shaft
//     2. Persistent crisp backlit milk-white LG->GF Oval void rim fascia & dark
//        bronze mullions flush on the real elliptical void edge (y=4.38..6.00)
//     3. Flush 3D perimeter storefront fascia dressings (Maybank, Madam Kwan's,
//        breo, SELECTIV', ALDO) anchored dynamically onto their real perimeter
//        storefront lots (|z| >= 23.0m, strictly behind the Oval walkable ring!)
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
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
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = 2;
  return tex;
}

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL OVAL CEILING & PERIMETER FASCIA TEXTURES (Canvas2D)
// ----------------------------------------------------------------------------

function createDiamondCeilingTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#242830';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      const cell = w / 2;
      for (let r = -1; r <= 2; r++) {
        for (let c = -1; c <= 2; c++) {
          const cx = c * cell + (r % 2 === 0 ? 0 : cell * 0.5);
          const cy = r * cell * 0.5;
          const rg = ctx.createRadialGradient(cx, cy, 12, cx, cy, cell * 0.45);
          rg.addColorStop(0.0, '#323842');
          rg.addColorStop(0.75, '#22262e');
          rg.addColorStop(1.0, '#181b22');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(cx, cy - cell * 0.46);
          ctx.lineTo(cx + cell * 0.46, cy);
          ctx.lineTo(cx, cy + cell * 0.46);
          ctx.lineTo(cx - cell * 0.46, cy);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.strokeStyle = '#12151a';
      ctx.lineWidth = 34;
      for (let d = -w; d <= w * 2; d += w / 2) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + w, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(d + w, 0);
        ctx.lineTo(d, h);
        ctx.stroke();
      }
    }

    ctx.strokeStyle = isEmissive ? '#ffffff' : '#f8fbff';
    ctx.lineWidth = isEmissive ? 16 : 18;
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 252, 244, 0.50)';
    ctx.shadowBlur = isEmissive ? 14 : 10;
    for (let d = -w; d <= w * 2; d += w / 2) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d + w, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d + w, 0);
      ctx.lineTo(d, h);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const dx = (c + 0.5) * (w / 2);
        const dy = (r + 0.5) * (h / 2);
        ctx.fillStyle = isEmissive ? '#fff2d8' : '#ffffff';
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const map = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, false), { repeatX: 0.215, repeatY: 0.215 });
  const emissiveMap = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, true), { repeatX: 0.215, repeatY: 0.215 });
  return { map, emissiveMap };
}

function createMaybankFasciaTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#14171c';
    ctx.fillRect(0, 0, w, h);

    // Iconic canary-yellow Maybank fascia bar
    const padX = 28;
    const padY = 22;
    const barW = w - padX * 2;
    const barH = h - padY * 2;
    const yg = ctx.createLinearGradient(0, padY, 0, padY + barH);
    yg.addColorStop(0.0, '#ffe135');
    yg.addColorStop(0.5, '#facc15');
    yg.addColorStop(1.0, '#eab308');
    ctx.fillStyle = isEmissive ? '#f2c216' : yg;
    ctx.fillRect(padX, padY, barW, barH);

    // Custom vector-drawn iconic black Maybank Tiger Crest
    const tx = w * 0.29;
    const ty = h * 0.5;
    ctx.save();
    ctx.fillStyle = '#0e1014';
    ctx.beginPath();
    ctx.arc(tx, ty, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isEmissive ? '#f2c216' : '#facc15';
    ctx.beginPath();
    ctx.moveTo(tx - 36, ty - 38);
    ctx.lineTo(tx - 15, ty - 24);
    ctx.lineTo(tx + 15, ty - 24);
    ctx.lineTo(tx + 36, ty - 38);
    ctx.lineTo(tx + 42, ty + 6);
    ctx.lineTo(tx + 22, ty + 36);
    ctx.lineTo(tx - 22, ty + 36);
    ctx.lineTo(tx - 42, ty + 6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0e1014';
    ctx.fillRect(tx - 26, ty - 18, 52, 7);
    ctx.fillRect(tx - 18, ty - 32, 36, 7);
    ctx.beginPath();
    ctx.moveTo(tx - 26, ty - 2);
    ctx.lineTo(tx - 9, ty + 4);
    ctx.lineTo(tx - 24, ty + 11);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(tx + 26, ty - 2);
    ctx.lineTo(tx + 9, ty + 4);
    ctx.lineTo(tx + 24, ty + 11);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(tx - 10, ty + 16);
    ctx.lineTo(tx + 10, ty + 16);
    ctx.lineTo(tx, ty + 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0e1014';
    ctx.font = '900 108px "Segoe UI", "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Maybank', tx + 80, ty + 4);
    ctx.restore();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

function createMadamKwansFasciaTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#16281c';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      const fg = ctx.createLinearGradient(0, 0, 0, h);
      fg.addColorStop(0.0, '#16281c');
      fg.addColorStop(0.5, '#1f3827');
      fg.addColorStop(1.0, '#111e15');
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#c49844';
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 16, w - 36, h - 32);
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4ade80';
    ctx.shadowColor = isEmissive ? 'rgba(74, 222, 128, 0.90)' : 'rgba(52, 211, 153, 0.65)';
    ctx.shadowBlur = isEmissive ? 18 : 12;
    ctx.font = 'italic 900 112px Georgia, "Times New Roman", serif';
    ctx.fillText("Madam Kwan's", w * 0.5, h * 0.44);

    ctx.fillStyle = '#fbbf24';
    ctx.shadowColor = isEmissive ? 'rgba(251, 191, 36, 0.72)' : 'rgba(251, 191, 36, 0.40)';
    ctx.shadowBlur = 8;
    ctx.font = '700 28px "Segoe UI", Arial, sans-serif';
    ctx.fillText('AUTHENTIC MALAYSIAN CUISINE  •  EST. 1998', w * 0.5, h * 0.80);
    ctx.restore();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

function createMonochromeFasciaTextures(THREE, label, { tracked = false, italic = false, fontSize = 112 } = {}) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#15181e';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      ctx.fillStyle = '#48505c';
      ctx.fillRect(24, h - 20, w - 48, 4);
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(230, 240, 255, 0.65)';
    ctx.shadowBlur = isEmissive ? 18 : 10;
    ctx.font = `${italic ? 'italic ' : ''}800 ${fontSize}px "Segoe UI", "Trebuchet MS", Arial, sans-serif`;
    if (tracked && label.length > 1) {
      const span = Math.min(w * 0.68, label.length * fontSize * 0.72);
      const x0 = w * 0.5 - span * 0.5;
      const step = span / (label.length - 1);
      for (let i = 0; i < label.length; i++) {
        ctx.fillText(label[i], x0 + i * step, h * 0.50);
      }
    } else {
      ctx.fillText(label, w * 0.5, h * 0.50);
    }
    ctx.restore();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

// ----------------------------------------------------------------------------
// 2. MAIN MODULE EXPORT — build(ctx) (100% persistent, zero onFloorChange pop-in!)
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };
  const stores = Array.isArray(ctx.STORES) ? ctx.STORES : [];

  const YGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const Y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const Y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  const root = new THREE.Group();
  root.name = 'POV30_OvalGrandAtrium_Persistent';
  group.add(root);

  function addBox(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    root.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const backlitMilkFasciaMat = new THREE.MeshStandardMaterial({
    color: '#fffcf2',
    emissive: '#fff5de',
    emissiveIntensity: 0.86, // Luminous warm milk-white Oval glow without bloom whiteout!
    roughness: 0.28,
    metalness: 0.04
  });

  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.36,
    metalness: 0.72
  });

  const diamondTex = createDiamondCeilingTextures(THREE);
  const diamondCeilMat = new THREE.MeshStandardMaterial({
    map: diamondTex.map,
    emissive: '#ffffff',
    emissiveMap: diamondTex.emissiveMap,
    emissiveIntensity: 1.38, // Crisp glowing white geometric diamond ribs in deep charcoal coffers!
    roughness: 0.62,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  const makeFasciaFaceMat = (pair, emInt) =>
    new THREE.MeshStandardMaterial({
      map: pair.map,
      emissive: '#ffffff',
      emissiveMap: pair.emissiveMap,
      emissiveIntensity: emInt,
      roughness: 0.38,
      metalness: 0.08
    });

  const maybankFaceMat = makeFasciaFaceMat(createMaybankFasciaTextures(THREE), 1.12);
  const madamKwansFaceMat = makeFasciaFaceMat(createMadamKwansFasciaTextures(THREE), 1.34);
  const breoFaceMat = makeFasciaFaceMat(createMonochromeFasciaTextures(THREE, 'breo', { tracked: false, fontSize: 132 }), 1.40);
  const selectivFaceMat = makeFasciaFaceMat(createMonochromeFasciaTextures(THREE, "SELECTIV'", { tracked: true, fontSize: 108 }), 1.42);
  const aldoFaceMat = makeFasciaFaceMat(createMonochromeFasciaTextures(THREE, 'ALDO', { tracked: true, fontSize: 120 }), 1.32);

  // ==========================================================================
  // 1. PERSISTENT 360° DARK-COFFER GEOMETRIC DIAMOND LED CEILING GRIDS (1F & 2F)
  //    Seated cleanly at y = 16.86 & y = 22.86 (6cm below mallArchitecture 16.92/22.92),
  //    hugging the REAL Oval void rim (rx=19.68, rz=12.98) with exact cutouts for
  //    the North oval-rim escalator well & East panoramic lift shaft!
  //    Strictly overhead (>4.8m above floor) -> 0 corridor wall cells on EVERY floor!
  // ==========================================================================
  {
    const rxIn = ov.rx + 0.18;  // 19.68
    const rzIn = ov.rz + 0.18;  // 12.98
    const rxOut = ov.rx + 7.20; // 26.70 (stays cleanly West of Parkson Elite portal x=169)
    const rzOut = ov.rz + 6.80; // 19.60

    function makeEllipseHole(cx, cz, rx, rz, segs = 56) {
      const p = new THREE.Path();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const z = cz + Math.sin(a) * rz;
        if (i === 0) p.moveTo(x, z);
        else p.lineTo(x, z);
      }
      p.closePath();
      return p;
    }

    function makeRectHole(xMin, xMax, zMin, zMax) {
      const p = new THREE.Path();
      p.moveTo(xMin, zMin);
      p.lineTo(xMax, zMin);
      p.lineTo(xMax, zMax);
      p.lineTo(xMin, zMax);
      p.closePath();
      return p;
    }

    // Outer elliptical soffit ring clipped cleanly West of x = 165.4 so zero overlap w/ Parkson East facade
    const ceilShape = new THREE.Shape();
    const segs = 56;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.min(165.2, ov.cx + Math.cos(a) * rxOut);
      const z = ov.cz + Math.sin(a) * rzOut;
      if (i === 0) ceilShape.moveTo(x, z);
      else ceilShape.lineTo(x, z);
    }
    ceilShape.closePath();

    // Hole 1: Real Oval open atrium void
    ceilShape.holes.push(makeEllipseHole(ov.cx, ov.cz, rxIn, rzIn, 56));
    // Hole 2: North oval-rim paired escalator well (x=132.4..143.6, z=-16.2..-19.0)
    ceilShape.holes.push(makeRectHole(131.4, 144.6, -19.8, -15.2));
    // Hole 3: East twin panoramic lift shaft (x=158.7..161.8, z=-3.9..+3.9)
    ceilShape.holes.push(makeRectHole(158.2, 162.4, -4.4, 4.4));

    const ceilGeo = new THREE.ShapeGeometry(ceilShape);
    for (const ceilY of [Y1F + 4.86, Y2F + 4.86]) {
      // rotation.x = +PI/2 maps Shape (x, z) -> World (x, ceilY, z) facing DOWN (-Y)
      const ceilMesh = new THREE.Mesh(ceilGeo, diamondCeilMat);
      ceilMesh.position.set(0, ceilY, 0);
      ceilMesh.rotation.set(Math.PI / 2, 0, 0);
      root.add(ceilMesh);

      // Crisp dark-bronze architectural inner rim soffit collar encircling the 1F & 2F Oval void edge
      const trimSegs = 44;
      for (let i = 0; i < trimSegs; i++) {
        const a0 = (i / trimSegs) * Math.PI * 2;
        const a1 = ((i + 1) / trimSegs) * Math.PI * 2;
        const am = (a0 + a1) * 0.5;
        // Skip East lift-bridge gap cleanly
        if (Math.abs(am) < 0.36 || Math.abs(am - Math.PI * 2) < 0.36) continue;
        const x0 = ov.cx + Math.cos(a0) * rxIn;
        const z0 = ov.cz + Math.sin(a0) * rzIn;
        const x1 = ov.cx + Math.cos(a1) * rxIn;
        const z1 = ov.cz + Math.sin(a1) * rzIn;
        const len = Math.hypot(x1 - x0, z1 - z0);
        const ang = Math.atan2(x1 - x0, z1 - z0);
        addBox(0.14, 0.10, len + 0.04, darkBronzeTrimMat, (x0 + x1) * 0.5, ceilY - 0.03, (z0 + z1) * 0.5, 0, ang, 0);
      }
    }
  }

  // ==========================================================================
  // 2. PERSISTENT 360° BACKLIT MILK-WHITE LG->GF OVAL RIM FASCIA & MULLIONS
  //    Flush on the REAL elliptical void slab edge (rx=19.44, rz=12.74, y=4.38..6.00)
  //    Strictly ABOVE LG torso (1.15m) & BELOW GF floor (6.00m) -> 0 wall cells!
  // ==========================================================================
  {
    const rimSegs = 48;
    const rxRim = ov.rx - 0.04; // 19.46 (cleanly proud of void collar facing inward)
    const rzRim = ov.rz - 0.04; // 12.76
    for (let i = 0; i < rimSegs; i++) {
      const a0 = (i / rimSegs) * Math.PI * 2;
      const a1 = ((i + 1) / rimSegs) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      // Leave clean open transition into the East Oval Lift Bridge (x=154..158.6, z=-4.6..+4.6)
      if (Math.abs(am) < 0.37 || Math.abs(am - Math.PI * 2) < 0.37) continue;

      const x0 = ov.cx + Math.cos(a0) * rxRim;
      const z0 = ov.cz + Math.sin(a0) * rzRim;
      const x1 = ov.cx + Math.cos(a1) * rxRim;
      const z1 = ov.cz + Math.sin(a1) * rzRim;
      const len = Math.hypot(x1 - x0, z1 - z0);
      const mx = (x0 + x1) * 0.5;
      const mz = (z0 + z1) * 0.5;
      const ang = Math.atan2(x1 - x0, z1 - z0);

      // Luminous warm milk-white backlit fascia band (y = 4.38 .. 6.00)
      addBox(0.10, 1.58, len + 0.04, backlitMilkFasciaMat, mx, YGF - 0.81, mz, 0, ang, 0);
      // Crisp dark-bronze top & bottom horizontal reveal rails
      addBox(0.15, 0.07, len + 0.06, darkBronzeTrimMat, mx, YGF - 0.01, mz, 0, ang, 0);
      addBox(0.15, 0.08, len + 0.06, darkBronzeTrimMat, mx, YGF - 1.62, mz, 0, ang, 0);
      // Slim dark-bronze vertical fascia mullions every 2 segments
      if (i % 2 === 0) {
        addBox(0.16, 1.64, 0.055, darkBronzeTrimMat, x0, YGF - 0.81, z0, 0, ang, 0);
      }
    }
  }

  // ==========================================================================
  // 3. FLUSH PERIMETER OVAL STOREFRONT FASCIA DRESSINGS (|z| >= 23.0m ONLY!)
  //    Dynamically follows real mallLayout.js perimeter lots (Maybank, Madam Kwan's,
  //    breo, SELECTIV', ALDO) at upper fascia height (floorY + 3.45..4.90) with
  //    solid closed dark-bronze housings -> ZERO corridor wall cells, ZERO backfaces!
  // ==========================================================================
  {
    const findStore = (floor, lotPrefix, nameHint, fallback) => {
      const hit = stores.find(
        (s) =>
          s &&
          s.floor === floor &&
          ((lotPrefix && String(s.lot || '').toUpperCase().startsWith(lotPrefix)) ||
            (nameHint && String(s.name || '').toUpperCase().includes(nameHint)))
      );
      return hit || fallback;
    };

    const dressings = [
      {
        store: findStore(1, 'G341B1', 'MAYBANK', { floor: 1, x: 112.12, z: 23.2, width: 5.84, side: 'S' }),
        mat: maybankFaceMat
      },
      {
        store: findStore(1, 'G342', 'MADAM KWAN', { floor: 1, x: 102.7, z: 23.2, width: 12.6, side: 'S' }),
        mat: madamKwansFaceMat
      },
      {
        store: findStore(1, 'G340', 'ALDO', { floor: 1, x: 135.62, z: -23.2, width: 6.04, side: 'N' }),
        mat: aldoFaceMat
      },
      {
        store: findStore(2, 'F338A', 'BREO', { floor: 2, x: 105.0, z: 23.2, width: 6.14, side: 'S' }),
        mat: breoFaceMat
      },
      {
        store: findStore(2, 'F339A', 'SELECTIV', { floor: 2, x: 111.3, z: 23.2, width: 6.14, side: 'S' }),
        mat: selectivFaceMat
      }
    ];

    for (const { store, mat } of dressings) {
      if (!store || (store.side !== 'N' && store.side !== 'S')) continue;
      // Enforce strict perimeter discipline: NEVER place any storefront inside |z| < 22.8m!
      if (Math.abs(store.z) < 22.8) continue;

      const fy = FLOORS && FLOORS[store.floor] ? FLOORS[store.floor].y : store.floor * 6.0;
      const w = Math.max(4.6, (store.width || 6.0) - 0.24);
      const h = 1.42;
      const d = 0.14;
      const inwardSign = store.side === 'N' ? 1 : -1; // N wall faces +Z; S wall faces -Z
      const fz = store.z + inwardSign * 0.12; // |fz| = 23.08m (flush on perimeter storefront fascia!)
      const fyCenter = fy + 4.18; // spans floorY + 3.47 .. 4.89 (strictly above torso height!)

      // Solid 6-sided fascia box with opaque dark-bronze back/sides and glowing branded front face ONLY
      // BoxGeometry material slots: [0:+X, 1:-X, 2:+Y, 3:-Y, 4:+Z, 5:-Z]
      const faceMats =
        inwardSign > 0
          ? [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, mat, darkBronzeTrimMat]
          : [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, mat];

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), faceMats);
      fascia.position.set(store.x, fyCenter, fz);
      root.add(fascia);
    }
  }

  return { group: root };
}
