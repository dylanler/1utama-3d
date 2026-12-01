// ============================================================================
// FIDELITY WORLD 3D MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone (y=24), 4F-5F Entertainment Zone (y=30),
//        UR Upper Roof (y=37)
// All static meshes share geometries/materials for batchStaticMeshesByMaterial.
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawPillBoard(ctx, w, h, { bg = '#111827', border = '#facc15', title = '', subtitle = '', accent = '#facc15', lines = [] }) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent;
  ctx.font = `900 ${Math.round(h * 0.20)}px "Montserrat", "Arial Black", sans-serif`;
  ctx.fillText(title, w * 0.5, lines.length ? h * 0.22 : h * 0.40);

  if (subtitle) {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = `600 ${Math.round(h * 0.11)}px "Montserrat", sans-serif`;
    ctx.fillText(subtitle, w * 0.5, lines.length ? h * 0.37 : h * 0.70);
  }

  if (lines.length) {
    ctx.font = `700 ${Math.round(h * 0.095)}px "Montserrat", sans-serif`;
    const startY = h * 0.53;
    const step = (h * 0.40) / Math.max(lines.length, 1);
    for (let i = 0; i < lines.length; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#cbd5e1';
      ctx.fillText(lines[i], w * 0.5, startY + i * step);
    }
  }
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  let activeFloor = 4;

  // ==========================================================================
  // SHARED PBR MATERIALS (enables optimal static mesh batching)
  // ==========================================================================
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.42, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.28, metalness: 0.78 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: '#5c4632', roughness: 0.46, metalness: 0.48 });
  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.26, metalness: 0.82 });
  const cedarMat = new THREE.MeshStandardMaterial({ color: '#9c683d', roughness: 0.64, metalness: 0.05 });
  const birchMat = new THREE.MeshStandardMaterial({ color: '#d8be98', roughness: 0.58, metalness: 0.04 });
  const travertineMat = new THREE.MeshStandardMaterial({ color: '#e7e1d6', roughness: 0.52, metalness: 0.04 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.38, metalness: 0.06 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#881337', roughness: 0.44, metalness: 0.14 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: '#c25934', roughness: 0.56, metalness: 0.05 });
  const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.78 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.76 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.26,
    roughness: 0.12,
    depthWrite: false
  });

  const whiteLedMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const purpleLedMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });
  const goldLedMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const cyanLedMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
  const pinkLedMat = new THREE.MeshBasicMaterial({ color: '#f472b6' });
  const orangeLedMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
  const warmFairyMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });

  // ==========================================================================
  // 1. 3F SPORTSZONE & NEW WING (y = 24.0)
  // ==========================================================================
  const Y3F = 24.0;

  // 1A. Celebrity Fitness EZ216A (2025 Video 00:05:36: intersecting white LED ceiling bars +
  //     purple-and-white corrugated "TRIBE LEADERS" portal blades + animated pulse header)
  {
    const celebGroup = new THREE.Group();
    celebGroup.position.set(-8.0, Y3F, 0);

    // Intersecting diagonal white LED light bars along 3F Sportszone ceiling (y = +4.65m)
    const ledBarGeo = new THREE.BoxGeometry(4.6, 0.07, 0.10);
    for (let i = 0; i < 6; i++) {
      const bx = -13.5 + i * 5.4;
      const barA = new THREE.Mesh(ledBarGeo, whiteLedMat);
      barA.position.set(bx, 4.65, 0);
      barA.rotation.y = 0.52;
      barA.castShadow = false;

      const barB = new THREE.Mesh(ledBarGeo, whiteLedMat);
      barB.position.set(bx, 4.65, 0);
      barB.rotation.y = -0.52;
      barB.castShadow = false;
      celebGroup.add(barA, barB);
    }

    // Flanking vertical white corrugated "TRIBE LEADERS" blades at East/West studio portals
    const tribeTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#f4f4f5';
      c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 12) {
        c.fillStyle = 'rgba(0,0,0,0.08)';
        c.fillRect(x, 0, 4, h);
      }
      c.fillStyle = '#7e22ce';
      c.fillRect(0, 0, w, 68);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 26px "Montserrat", sans-serif';
      c.fillText('EZ216A', w * 0.5, 35);

      c.fillStyle = '#18181b';
      c.font = '900 34px "Montserrat", sans-serif';
      c.fillText('TRIBE', w * 0.5, 165);
      c.fillText('LEADERS', w * 0.5, 208);

      c.fillStyle = '#a855f7';
      c.fillRect(36, 246, w - 72, 6);

      c.fillStyle = '#27272a';
      c.font = '800 22px "Montserrat", sans-serif';
      c.fillText('START', w * 0.5, 298);
      c.fillText('TRAINING', w * 0.5, 330);
      c.fillText('TODAY', w * 0.5, 362);

      c.fillStyle = '#18181b';
      c.fillRect(0, h - 64, w, 64);
      c.fillStyle = '#c084fc';
      c.font = '800 18px "Montserrat", sans-serif';
      c.fillText('CELEBRITY FITNESS', w * 0.5, h - 32);
    });
    const tribeMat = new THREE.MeshStandardMaterial({ map: tribeTex, roughness: 0.45 });
    const bladeGeo = new THREE.BoxGeometry(1.4, 3.6, 0.16);
    for (const bx of [-16.5, 16.5]) {
      for (const bz of [-9.4, 9.4]) {
        const blade = new THREE.Mesh(bladeGeo, [charcoalMat, charcoalMat, charcoalMat, charcoalMat, tribeMat, tribeMat]);
        blade.position.set(bx, 1.8, bz);
        blade.castShadow = false;
        celebGroup.add(blade);
      }
    }

    // Animated purple studio pulse strip along North/South studio glass headers
    const celebPulseMat = new THREE.MeshBasicMaterial({ color: '#a855f7' });
    const pulseGeo = new THREE.BoxGeometry(34.0, 0.08, 0.08);
    for (const bz of [-9.75, 9.75]) {
      const strip = new THREE.Mesh(pulseGeo, celebPulseMat);
      strip.position.set(0, 3.72, bz);
      celebGroup.add(strip);
      animatedObjects.push(strip);
    }
    celebGroup.userData.pulseMat = celebPulseMat;
    group.add(celebGroup);
  }

  // 1B. 3F The Ledge Art Gallery (overhead track lighting + museum viewing benches + exhibition monolith)
  {
    const ledgeGroup = new THREE.Group();
    ledgeGroup.position.set(86.0, Y3F, -18.5);

    // Overhead matte-black track lighting rail + 8 angled spotlight cans
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.08, 0.12), charcoalMat);
    trackRail.position.set(0, 4.45, 0.85);
    ledgeGroup.add(trackRail);

    const spotCanGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.24, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.062, 8);
    for (let i = 0; i < 8; i++) {
      const sx = -10.5 + i * 3.0;
      const can = new THREE.Mesh(spotCanGeo, charcoalMat);
      can.position.set(sx, 4.26, 0.85);
      can.rotation.x = 0.35;
      can.castShadow = false;
      const lens = new THREE.Mesh(spotLensGeo, warmFairyMat);
      lens.position.set(sx, 4.15, 0.78);
      lens.rotation.x = Math.PI / 2 + 0.35;
      ledgeGroup.add(can, lens);
    }

    // 2 Contemporary Travertine Museum Viewing Benches (clear of sculptures & highstreetVoid)
    const benchTopGeo = new THREE.BoxGeometry(2.6, 0.14, 0.78);
    const benchLegGeo = new THREE.BoxGeometry(0.14, 0.42, 0.68);
    for (const bx of [-6.0, 6.0]) {
      const top = new THREE.Mesh(benchTopGeo, travertineMat);
      top.position.set(bx, 0.49, 3.6);
      const legL = new THREE.Mesh(benchLegGeo, charcoalMat);
      legL.position.set(bx - 1.0, 0.21, 3.6);
      const legR = new THREE.Mesh(benchLegGeo, charcoalMat);
      legR.position.set(bx + 1.0, 0.21, 3.6);
      ledgeGroup.add(top, legL, legR);
    }

    // East Exhibition Monolith ("MALAYSIAN CONTEMPORARY EXHIBITION")
    const monoTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#d4af37',
        title: 'THE LEDGE',
        subtitle: 'ART GALLERY • 3F',
        accent: '#f8fafc',
        lines: ['CONTEMPORARY', 'MALAYSIAN ART', 'EXHIBITION 2025', '10AM – 10PM DAILY', 'FREE ADMISSION']
      });
    });
    const monoMat = new THREE.MeshBasicMaterial({ map: monoTex });
    const monoBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 2.05, 0.26),
      [goldMat, goldMat, goldMat, goldMat, monoMat, monoMat]
    );
    monoBody.position.set(16.2, 1.025, -0.6);
    ledgeGroup.add(monoBody);

    group.add(ledgeGroup);
  }

  // 1C. 3F Highstreet Concierge & Secret Garden Trail Stand (fac-concierge-3f at x=66.8, z=23.2)
  {
    const csGroup = new THREE.Group();
    csGroup.position.set(66.8, Y3F, 20.6);

    const deskBody = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.06, 1.15), burgundyMat);
    deskBody.position.y = 0.53;
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.09, 1.32), travertineMat);
    deskTop.position.y = 1.10;
    const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(5.26, 0.06, 1.18), goldMat);
    deskTrim.position.y = 0.14;

    const csTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#881337',
        border: '#fde68a',
        title: 'ONECARD CONCIERGE • 3F',
        subtitle: 'CLICK & CARRY  •  TOURIST PRIVILEGES  •  LOST & FOUND',
        accent: '#ffffff'
      });
    });
    const csSign = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.68), new THREE.MeshBasicMaterial({ map: csTex }));
    csSign.rotation.y = Math.PI;
    csSign.position.set(0, 0.62, -0.59);

    // Dual concierge monitors
    const monGeo = new THREE.BoxGeometry(0.52, 0.34, 0.06);
    for (const mx of [-1.2, 1.2]) {
      const mon = new THREE.Mesh(monGeo, charcoalMat);
      mon.position.set(mx, 1.32, 0.05);
      csGroup.add(mon);
    }

    // Freestanding "The SECRET GARDEN — Follow Our Location Trail" steel easel (verified 00:56:27!)
    const sgTrailTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#064e3b',
        border: '#34d399',
        title: 'SECRET GARDEN',
        subtitle: 'UPPER ROOF • UR603A',
        accent: '#fde68a',
        lines: ['SE ASIA’S LARGEST', 'ROOFTOP GARDEN', '500+ EXOTIC FLORA', 'TAKE OVAL / RF LIFT', 'TO LEVEL UR']
      });
    });
    const easelStand = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.65, 0.12), steelMat);
    easelStand.position.set(3.8, 0.825, -0.2);
    const easelFace = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.08), new THREE.MeshBasicMaterial({ map: sgTrailTex }));
    easelFace.rotation.y = Math.PI;
    easelFace.position.set(3.8, 1.02, -0.27);

    csGroup.add(deskBody, deskTop, deskTrim, csSign, easelStand, easelFace);
    group.add(csGroup);
  }

  // 1D. 3F/4F/5F Oval Upper Gallery Vertical Banners (XZQT 3F, CELLINI 4F, STANZO 5F — verified 00:40:51, 01:31:51)
  {
    const xzqtBannerTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#111114';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.22)';
      c.lineWidth = 4;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffffff';
      c.font = '700 56px "Cormorant Garamond", Georgia, serif';
      c.fillText('XZQT', w * 0.5, 118);
      c.fillStyle = '#d4d4d8';
      c.font = 'italic 500 22px "Cormorant Garamond", Georgia, serif';
      c.fillText('Where Design', w * 0.5, 196);
      c.fillText('Matters...', w * 0.5, 228);
      c.fillStyle = '#dc2626';
      c.fillRect(28, 310, w - 56, 118);
      c.fillStyle = '#ffffff';
      c.font = '900 48px "Montserrat", sans-serif';
      c.fillText('SALE', w * 0.5, 368);
      c.fillStyle = '#94a3b8';
      c.font = '600 18px "Montserrat", sans-serif';
      c.fillText('OV301 • 3F OVAL', w * 0.5, 466);
    });
    const xzqtBannerMat = new THREE.MeshBasicMaterial({ map: xzqtBannerTex, side: THREE.DoubleSide });
    const bannerGeo = new THREE.PlaneGeometry(1.55, 3.25);

    // Placed cleanly along 3F Oval North glass gallery clear of oval-rim escalators (x=132.4..143.6)
    for (const bx of [122.0, 128.5, 155.5, 163.5]) {
      const b = new THREE.Mesh(bannerGeo, xzqtBannerMat);
      b.position.set(bx, Y3F + 2.75, -22.35);
      group.add(b);
    }

    // 5F Stanzo illuminated spaced lowercase "s t a n z o" feature rail along East Oval gallery (y=33.8)
    const stanzoRailTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#0f1117';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '300 68px "Montserrat", sans-serif';
      c.fillText('s  t  a  n  z  o', w * 0.5, h * 0.52);
    });
    const stanzoRail = new THREE.Mesh(
      new THREE.PlaneGeometry(14.0, 1.55),
      new THREE.MeshBasicMaterial({ map: stanzoRailTex })
    );
    stanzoRail.rotation.y = -Math.PI / 2;
    stanzoRail.position.set(171.6, 33.8, 8.5);
    group.add(stanzoRail);
  }

  // ==========================================================================
  // 2. 4F–5F ENTERTAINMENT ZONE (y = 30.0)
  // ==========================================================================
  const Y4F = 30.0;

  // 2A. GSC 15-Screen Cinema (EZ403): Overhead Digital Showtime Marquee + Format Pillars + PlayPark Arch
  {
    const gscGroup = new THREE.Group();
    gscGroup.position.set(0, Y4F, 0);

    // Overhead Digital Showtime Board suspended above EZ403 North foyer (x=42, z=-20.8)
    const showtimeTex = makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#141416',
        border: '#facc15',
        title: 'GSC 1 UTAMA • NOW SHOWING',
        subtitle: '15 HALLS  •  EZ403  •  ENTERTAINMENT ZONE',
        accent: '#fde047',
        lines: [
          'HALL 01  BIG 4K LASER     14:30  •  17:15  •  20:00',
          'HALL 05  4DX MOTION       15:00  •  18:10  •  21:20',
          'HALL 08  SCREENX 270°     14:45  •  17:45  •  20:45',
          'PRESTIGE VIP DINING       16:00  •  19:30  •  22:15'
        ]
      });
    });
    const showFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.05, 0.24), goldMat);
    showFrame.position.set(42.0, 4.35, -20.8);
    const showFace = new THREE.Mesh(new THREE.PlaneGeometry(6.48, 1.80), new THREE.MeshBasicMaterial({ map: showtimeTex }));
    showFace.position.set(42.0, 4.35, -20.66);
    for (const rx of [39.2, 44.8]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), charcoalMat);
      rod.position.set(rx, 5.65, -20.8);
      gscGroup.add(rod);
    }
    gscGroup.add(showFrame, showFace);

    // 3 Backlit GSC Format Feature Pillars (BIG 4K, ScreenX 270°, 4DX) clear of foyer kiosks
    const formatDefs = [
      { x: 24.5, title: 'BIG 4K', sub: 'DOLBY ATMOS', col: '#facc15' },
      { x: 48.0, title: 'SCREENX', sub: '270° PANORAMIC', col: '#38bdf8' },
      { x: 68.5, title: '4DX', sub: 'MOTION & FX', col: '#fb923c' }
    ];
    for (const fd of formatDefs) {
      const tex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
        drawPillBoard(c, w, h, {
          bg: '#18181b',
          border: fd.col,
          title: fd.title,
          subtitle: fd.sub,
          accent: fd.col,
          lines: ['GSC 1 UTAMA', 'EXPERIENCE', 'NEXT-GEN', 'CINEMA', 'EZ403']
        });
      });
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.2, 0.28), charcoalMat);
      pillar.position.set(fd.x, 1.6, -21.8);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 2.65), new THREE.MeshBasicMaterial({ map: tex }));
      face.position.set(fd.x, 1.72, -21.65);
      gscGroup.add(pillar, face);
    }

    // GSC PlayPark & Prestige Lounge Entry Arch at x=88.0, z=-21.4
    const playArchTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0c4a6e',
        border: '#facc15',
        title: 'GSC PLAYPARK & PRESTIGE',
        subtitle: 'FAMILY CINEMA LOUNGE  •  VIP RECLINER SUITES',
        accent: '#fde047'
      });
    });
    for (const px of [84.2, 91.8]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.6, 0.32), cedarMat);
      post.position.set(px, 1.8, -21.4);
      gscGroup.add(post);
    }
    const playHeader = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.96, 0.36),
      [goldMat, goldMat, goldMat, goldMat, new THREE.MeshBasicMaterial({ map: playArchTex }), goldMat]
    );
    playHeader.position.set(88.0, 3.85, -21.4);
    gscGroup.add(playHeader);

    group.add(gscGroup);
  }

  // 2B. EZ401 Wangsa Bowl: Overhead Cosmic Scoring Consoles + Ball-Return Rack & Shoe Rental Counter
  {
    const bowlAdd = new THREE.Group();
    bowlAdd.position.set(0, Y4F, 0);

    const scoreTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#38bdf8',
        title: 'STRIKE  X  •  214',
        subtitle: 'FRAME 10  •  COSMIC BOWL',
        accent: '#38bdf8'
      });
    });
    const scoreFaceMat = new THREE.MeshBasicMaterial({ map: scoreTex });
    const scoreBoxGeo = new THREE.BoxGeometry(1.65, 0.82, 0.14);
    const hangerGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.8, 6);

    for (let i = 0; i < 4; i++) {
      const sx = 31.8 + i * 2.8;
      const mon = new THREE.Mesh(scoreBoxGeo, [charcoalMat, charcoalMat, charcoalMat, charcoalMat, scoreFaceMat, scoreFaceMat]);
      mon.position.set(sx, 3.35, 18.8);
      mon.rotation.x = 0.22;
      const rod = new THREE.Mesh(hangerGeo, steelMat);
      rod.position.set(sx, 4.65, 18.8);
      bowlAdd.add(mon, rod);
    }

    // Shoe Rental & Ball-Return Counter at x=27.2, z=20.4 (cleanly West of lanes at x=30.2..41.8)
    const shoeDesk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.02, 1.0), charcoalMat);
    shoeDesk.position.set(27.2, 0.51, 20.4);
    const shoeTop = new THREE.Mesh(new THREE.BoxGeometry(3.54, 0.08, 1.12), whiteMat);
    shoeTop.position.set(27.2, 1.05, 20.4);
    const shoeTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#1e3a8a',
        border: '#f97316',
        title: 'SHOE RENTAL • PRO SHOP',
        subtitle: 'WANGSA BOWL EZ401  •  36 TOURNAMENT LANES',
        accent: '#fef08a'
      });
    });
    const shoeSign = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.62), new THREE.MeshBasicMaterial({ map: shoeTex }));
    shoeSign.rotation.y = Math.PI;
    shoeSign.position.set(27.2, 0.56, 19.88);
    bowlAdd.add(shoeDesk, shoeTop, shoeSign);

    // Glossy bowling balls on rack beside counter
    const ballGeo = new THREE.SphereGeometry(0.13, 10, 10);
    const ballCols = ['#dc2626', '#2563eb', '#22c55e', '#a855f7', '#f97316'];
    const rackRail = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.36), steelMat);
    rackRail.position.set(27.2, 1.16, 20.3);
    bowlAdd.add(rackRail);
    for (let b = 0; b < 5; b++) {
      const bm = new THREE.MeshStandardMaterial({ color: ballCols[b], roughness: 0.16, metalness: 0.2 });
      const ball = new THREE.Mesh(ballGeo, bm);
      ball.position.set(26.4 + b * 0.4, 1.32, 20.3);
      ball.castShadow = false;
      bowlAdd.add(ball);
    }

    // Animated cosmic LED strip along lane front edge
    const cosmicMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const cosmicStrip = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.06, 0.06), cosmicMat);
    cosmicStrip.position.set(36.0, 0.10, 18.28);
    bowlAdd.add(cosmicStrip);
    bowlAdd.userData.cosmicMat = cosmicMat;
    animatedObjects.push(cosmicStrip);

    group.add(bowlAdd);
  }

  // 2C. EZ402 Toy Catcher: Token Exchange & Prize Counter + Pastel Overhead Ribbon Canopy
  {
    const tcGroup = new THREE.Group();
    tcGroup.position.set(0, Y4F, 0);

    // Token Exchange Counter at x=61.5, z=21.0 (West of claw machines at x=67..79)
    const tkDesk = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.04, 1.05), pinkLedMat);
    tkDesk.position.set(61.5, 0.52, 21.0);
    const tkTop = new THREE.Mesh(new THREE.BoxGeometry(3.34, 0.08, 1.16), whiteMat);
    tkTop.position.set(61.5, 1.06, 21.0);
    const tkTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#831843',
        border: '#facc15',
        title: 'TOKEN EXCHANGE',
        subtitle: 'RM10 = 10 TOKENS  •  PRIZE REDEMPTION • EZ402',
        accent: '#fbcfe8'
      });
    });
    const tkSign = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.65), new THREE.MeshBasicMaterial({ map: tkTex }));
    tkSign.rotation.y = Math.PI;
    tkSign.position.set(61.5, 0.58, 20.46);

    // Glass plushie showcase box atop counter
    const vitrine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.72), glassMat);
    vitrine.position.set(61.5, 1.56, 21.0);
    tcGroup.add(tkDesk, tkTop, tkSign, vitrine);

    // Overhead Kawaii Pastel Neon Ribbon Canopy spanning x=64..82, z=20.6, y=3.85
    const canopyRail = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.10, 0.14), pinkLedMat);
    canopyRail.position.set(73.0, 3.85, 20.6);
    const starGeo = new THREE.OctahedronGeometry(0.18, 0);
    for (let s = 0; s < 6; s++) {
      const star = new THREE.Mesh(starGeo, s % 2 === 0 ? goldLedMat : cyanLedMat);
      star.position.set(65.5 + s * 3.0, 3.45, 20.6);
      star.castShadow = false;
      tcGroup.add(star);
    }
    tcGroup.add(canopyRail);
    group.add(tcGroup);
  }

  // 2D. EZ501 Camp5 Climbing: Grade Totem + Eat Well Café Espresso Cart + Sports & Play Directory
  {
    const campAdd = new THREE.Group();
    campAdd.position.set(0, Y4F, 0);

    // Route-Grade Totem at x=14.4, z=-6.5 (cleanly clear of Rainforest lift at x=17.5, z=0)
    const gradeTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#14161a',
        border: '#bef264',
        title: 'CAMP5 EZ501',
        subtitle: '24M PANORAMIC LEAD WALL',
        accent: '#bef264',
        lines: ['BOULDERING   V0 – V10', 'TOP-ROPE     5a – 7b', 'LEAD WALL    6a – 8b+', 'AUTO-BELAY   OPEN DAILY', 'GEAR RENTAL  AT PROSHOP']
      });
    });
    const totem = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.25, 0.24), charcoalMat);
    totem.position.set(14.6, 1.125, -6.5);
    totem.rotation.y = Math.PI / 2;
    const totemFace = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.92), new THREE.MeshBasicMaterial({ map: gradeTex }));
    totemFace.rotation.y = Math.PI / 2;
    totemFace.position.set(14.74, 1.16, -6.5);
    campAdd.add(totem, totemFace);

    // Eat Well Café Birch-Plywood Espresso Bar Cart at x=15.6, z=8.5 (South of lift, clear of walkway)
    const cafeBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 3.2), birchMat);
    cafeBase.position.set(15.6, 0.525, 8.5);
    const cafeTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 3.36), travertineMat);
    cafeTop.position.set(15.6, 1.08, 8.5);
    const cafeCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.10, 3.4), charcoalMat);
    cafeCanopy.position.set(15.6, 2.65, 8.5);
    const cafeTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#14161a',
        border: '#bef264',
        title: 'EAT WELL CAFÉ',
        subtitle: 'SMOOTHIES • ESPRESSO • PROTEIN BOWLS • CAMP5',
        accent: '#bef264'
      });
    });
    const cafeHeader = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.58), new THREE.MeshBasicMaterial({ map: cafeTex }));
    cafeHeader.rotation.y = Math.PI / 2;
    cafeHeader.position.set(16.26, 2.38, 8.5);
    for (const cz of [6.95, 10.05]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.56, 8), charcoalMat);
      post.position.set(15.6, 1.86, cz);
      campAdd.add(post);
    }
    campAdd.add(cafeBase, cafeTop, cafeCanopy, cafeHeader);

    // Sports & Play Hub Directory Stand (verified 01:20:39) at x=24.5, z=-15.2
    const spTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#38bdf8',
        title: 'SPORTS & PLAY',
        subtitle: '1 UTAMA ACTIVE HUB',
        accent: '#38bdf8',
        lines: ['CAMP5 CLIMBING (EZ501)', 'WANGSA BOWL (EZ401)', 'ASCARO PADEL (UR601)', 'PADANG FUTSAL (UR602)', 'BASEBALL CAGE (UR603)']
      });
    });
    const spStand = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.7, 0.14), steelMat);
    spStand.position.set(24.5, 0.85, -15.2);
    const spFace = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.12), new THREE.MeshBasicMaterial({ map: spTex }));
    spFace.position.set(24.5, 1.04, -15.12);
    campAdd.add(spStand, spFace);

    group.add(campAdd);
  }

  // 2E. EZ502 Diva Karaoke: Grand Crystal Drop Chandelier + VIP Red-Carpet Stanchions & Room Directory
  {
    const divaAdd = new THREE.Group();
    divaAdd.position.set(0, Y4F, 0);

    // Multi-tier Champagne-Gold Crystal Chandelier above Diva Signature reception desk (x=123.5, z=19.4)
    const chandGroup = new THREE.Group();
    chandGroup.position.set(123.5, 4.15, 19.4);
    const ringRadii = [0.95, 0.68, 0.40];
    for (let r = 0; r < ringRadii.length; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(ringRadii[r], 0.032, 8, 28), goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -r * 0.28;
      const glow = new THREE.Mesh(new THREE.TorusGeometry(ringRadii[r] - 0.03, 0.024, 6, 24), warmFairyMat);
      glow.rotation.x = Math.PI / 2;
      glow.position.y = -r * 0.28 - 0.04;
      chandGroup.add(ring, glow);
    }
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.2, 8), goldMat);
    stem.position.y = 0.6;
    chandGroup.add(stem);
    divaAdd.add(chandGroup);
    animatedObjects.push(chandGroup);
    divaAdd.userData.chandelier = chandGroup;

    // VIP Suite Directory Pylon & Red-Carpet Stanchions at x=117.5, z=20.4 (West of Diva lobby)
    const vipTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#261722',
        border: '#f5c76e',
        title: 'DIVA VIP SUITES',
        subtitle: 'EZ502 • CONCERT SOUND',
        accent: '#f5c76e',
        lines: ['VVIP CONCERT SUITE', 'ROYAL PARTY SUITE', 'K-POP & MANDOPOP', 'PRIVATE BAR SERVICE', 'WALK-IN WELCOME']
      });
    });
    const vipStand = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.85, 0.22), goldMat);
    vipStand.position.set(117.5, 0.925, 20.4);
    const vipFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.24), new THREE.MeshBasicMaterial({ map: vipTex }));
    vipFace.rotation.y = Math.PI;
    vipFace.position.set(117.5, 1.08, 20.28);

    const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.03, 1.6), crimsonVelvetMat);
    carpet.position.set(123.5, 0.015, 18.4);
    divaAdd.add(vipStand, vipFace, carpet);

    group.add(divaAdd);
  }

  // 2F. EZ503 Cross Fire Arcade: 2 Taiko no Tatsujin Drum Cabinets + Pulsing Floor Neon Strip
  {
    const cfAdd = new THREE.Group();
    cfAdd.position.set(0, Y4F, 0);

    const taikoTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#dc2626',
        border: '#fde047',
        title: 'TAIKO NO TATSUJIN',
        subtitle: 'CROSS FIRE ARCADE • EZ503',
        accent: '#ffffff'
      });
    });
    const taikoMarqueeMat = new THREE.MeshBasicMaterial({ map: taikoTex });
    const taikoBodyMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.34 });
    const taikoFaceMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.55 });
    const taikoRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.32 });
    const taikoBlueMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.32 });

    // Placed cleanly at x=137.2 & x=139.2, z=20.9 (West of maimai DX at x=141.6)
    for (const tx of [137.2, 139.2]) {
      const cab = new THREE.Group();
      cab.position.set(tx, 0, 20.9);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.05, 0.92), taikoBodyMat);
      body.position.y = 1.025;
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.68, 0.08), cyanLedMat);
      screen.position.set(0, 1.48, -0.46);
      const marquee = new THREE.Mesh(
        new THREE.BoxGeometry(1.46, 0.36, 0.24),
        [taikoRedMat, taikoRedMat, taikoRedMat, taikoRedMat, taikoMarqueeMat, taikoMarqueeMat]
      );
      marquee.position.set(0, 2.24, -0.34);

      // Twin Taiko drums protruding in front
      for (const [dx, rimMat] of [[-0.32, taikoRedMat], [0.32, taikoBlueMat]]) {
        const drumRim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14), rimMat);
        drumRim.rotation.x = Math.PI * 0.38;
        drumRim.position.set(dx, 0.88, -0.68);
        const drumHead = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.17, 14), taikoFaceMat);
        drumHead.rotation.x = Math.PI * 0.38;
        drumHead.position.set(dx, 0.88, -0.68);
        cab.add(drumRim, drumHead);
      }
      cab.add(body, screen, marquee);
      cfAdd.add(cab);
    }

    // Animated rotating neon accent ring on Cross Fire East portal (x=155.6, y=3.35, z=21.48)
    const spinRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.035, 8, 28), orangeLedMat);
    spinRing.position.set(155.6, 3.35, 21.46);
    cfAdd.add(spinRing);
    animatedObjects.push(spinRing);
    cfAdd.userData.spinRing = spinRing;

    group.add(cfAdd);
  }

  // ==========================================================================
  // 3. UR UPPER ROOF (y = 37.0)
  // ==========================================================================
  const YUR = 37.0;

  // 3A. UR603A The Secret Garden: Botanical Species Lecterns + Cedar Fairy-Light Pergola Arches + Fluttering Butterflies
  const butterflies = [];
  {
    const sgAdd = new THREE.Group();
    sgAdd.position.set(0, YUR, 0);

    // 4 Angled Bronze Botanical Species Information Lecterns
    const lecternSpecs = [
      { x: 26.5, z: -12.5, rotY: 0.4, title: 'NEPENTHES', sub: 'TROPICAL PITCHER PLANT • BORNEO' },
      { x: 38.0, z: -18.5, rotY: 0, title: 'RARE ORCHIDS', sub: '500+ EXOTIC ROOFTOP SPECIES' },
      { x: 48.0, z: -11.5, rotY: -0.5, title: 'BIO-CHAR SOIL', sub: 'SUSTAINABLE ROOFTOP ECOSYSTEM' },
      { x: 46.0, z: 8.5, rotY: Math.PI, title: 'RAINFOREST CANOPY', sub: 'UR603A • SE ASIA LARGEST ROOF GARDEN' }
    ];
    const postGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.02, 8);
    const plaqueFrameGeo = new THREE.BoxGeometry(0.76, 0.06, 0.48);

    for (const ls of lecternSpecs) {
      const lg = new THREE.Group();
      lg.position.set(ls.x, 0, ls.z);
      lg.rotation.y = ls.rotY;
      const post = new THREE.Mesh(postGeo, bronzeMat);
      post.position.y = 0.51;
      const frame = new THREE.Mesh(plaqueFrameGeo, bronzeMat);
      frame.position.set(0, 1.04, 0);
      frame.rotation.x = 0.55;
      const tex = makeCanvasTexture(THREE, 256, 160, (c, w, h) => {
        drawPillBoard(c, w, h, {
          bg: '#064e3b',
          border: '#fde68a',
          title: ls.title,
          subtitle: ls.sub,
          accent: '#fde68a'
        });
      });
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.40), new THREE.MeshBasicMaterial({ map: tex }));
      plate.position.set(0, 1.08, 0.02);
      plate.rotation.x = -Math.PI / 2 + 0.55;
      lg.add(post, frame, plate);
      sgAdd.add(lg);
    }

    // 2 Cedar Pergola Fairy-Light Trellis Archways along the Secret Garden promenade (x=32 & x=45, z=-16.8)
    const archPostGeo = new THREE.BoxGeometry(0.22, 3.3, 0.22);
    const archBeamGeo = new THREE.BoxGeometry(0.26, 0.22, 5.2);
    const bulbGeo = new THREE.SphereGeometry(0.065, 6, 6);
    const vineGeo = new THREE.DodecahedronGeometry(0.28, 0);

    for (const ax of [32.0, 45.0]) {
      for (const az of [-19.2, -14.4]) {
        const p = new THREE.Mesh(archPostGeo, cedarMat);
        p.position.set(ax, 1.65, az);
        const vine = new THREE.Mesh(vineGeo, foliageMat);
        vine.position.set(ax, 2.75, az);
        vine.castShadow = false;
        sgAdd.add(p, vine);
      }
      const beam = new THREE.Mesh(archBeamGeo, cedarMat);
      beam.position.set(ax, 3.35, -16.8);
      sgAdd.add(beam);

      for (let b = 0; b < 7; b++) {
        const bz = -18.9 + b * 0.7;
        const sag = Math.sin((b / 6) * Math.PI) * 0.26;
        const bulb = new THREE.Mesh(bulbGeo, warmFairyMat);
        bulb.position.set(ax, 3.16 - sag, bz);
        bulb.castShadow = false;
        sgAdd.add(bulb);
      }
    }

    // 8 Animated Golden & Morpho Butterflies fluttering over the Secret Garden beds
    const wingGeo = new THREE.PlaneGeometry(0.16, 0.11);
    const bfGoldMat = new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide });
    const bfCyanMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide });
    const bfCenters = [
      [28, 1.6, -15.5], [35, 1.9, -13.0], [42, 1.7, -17.0], [50, 2.1, -14.5],
      [33, 1.8, 6.0], [44, 1.6, 9.0], [54, 2.0, -9.0], [24, 1.7, -10.5]
    ];
    for (let i = 0; i < bfCenters.length; i++) {
      const [bx, by, bz] = bfCenters[i];
      const bf = new THREE.Group();
      bf.position.set(bx, by, bz);
      const mat = i % 3 === 0 ? bfCyanMat : bfGoldMat;
      const wL = new THREE.Mesh(wingGeo, mat);
      wL.position.x = -0.08;
      const wR = new THREE.Mesh(wingGeo, mat);
      wR.position.x = 0.08;
      bf.add(wL, wR);
      bf.userData = { cx: bx, cy: by, cz: bz, phase: i * 0.85, wL, wR };
      sgAdd.add(bf);
      animatedObjects.push(bf);
      butterflies.push(bf);
    }

    group.add(sgAdd);
  }

  // 3B. UR602 Padang Futsal & UR603 Baseball Cage: Team Dugout Shelter + Hydration + Radar Speed Display
  {
    const sportsAdd = new THREE.Group();
    sportsAdd.position.set(0, YUR, 0);

    // Shaded Team Dugout Bench Shelter along the open corridor between Futsal (z=-4.75) & Baseball (z=10.5)
    const dugX = 89.0;
    const dugZ = 2.5;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 2.4), charcoalMat);
    roof.position.set(dugX, 2.65, dugZ);
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.10, 0.62), cedarMat);
    benchSeat.position.set(dugX, 0.48, dugZ);
    const benchBack = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.42, 0.08), cedarMat);
    benchBack.position.set(dugX, 0.84, dugZ + 0.28);
    for (const dx of [-3.1, 3.1]) {
      for (const dz of [-0.95, 0.95]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.6, 8), steelMat);
        post.position.set(dugX + dx, 1.3, dugZ + dz);
        sportsAdd.add(post);
      }
    }
    // Sports hydration cooler barrel
    const cooler = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.56, 12), orangeLedMat);
    cooler.position.set(dugX + 2.95, 0.62, dugZ);
    const coolerStand = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.56), charcoalMat);
    coolerStand.position.set(dugX + 2.95, 0.17, dugZ);

    // Dual-sided UR602 / UR603 Booking & Rules Pylon
    const rulesTex = makeCanvasTexture(THREE, 256, 384, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#0f172a',
        border: '#22c55e',
        title: 'ROOFTOP SPORTS',
        subtitle: 'UR602 FUTSAL • UR603 BASEBALL',
        accent: '#22c55e',
        lines: ['PADANG @ 1U (NORTH)', 'FIFA SYNTHETIC TURF', 'BASEBALL @ 1U (SOUTH)', '3 AUTO PITCHING LANES', 'BOOK VIA 1U SUPERAPP']
      });
    });
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.95, 0.20), charcoalMat);
    pylon.position.set(dugX - 4.4, 0.975, dugZ);
    const pylonFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.32), new THREE.MeshBasicMaterial({ map: rulesTex }));
    pylonFace.position.set(dugX - 4.4, 1.12, dugZ + 0.11);
    const pylonBack = pylonFace.clone();
    pylonBack.rotation.y = Math.PI;
    pylonBack.position.z = dugZ - 0.11;

    sportsAdd.add(roof, benchSeat, benchBack, cooler, coolerStand, pylon, pylonFace, pylonBack);

    // Baseball Cage Radar Speed Display ("118 KM/H") & Helmet/Bat Rack at West entry (x=77.6, z=11.4)
    const radarTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#09090b',
        border: '#f97316',
        title: '118 KM/H',
        subtitle: 'PITCH SPEED RADAR • UR603',
        accent: '#fb923c'
      });
    });
    const radarBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.72, 1.32),
      [new THREE.MeshBasicMaterial({ map: radarTex }), new THREE.MeshBasicMaterial({ map: radarTex }), charcoalMat, charcoalMat, charcoalMat, charcoalMat]
    );
    radarBox.position.set(77.6, 2.35, 11.4);
    const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.3, 8), steelMat);
    radarPole.position.set(77.6, 1.15, 11.4);
    sportsAdd.add(radarBox, radarPole);

    group.add(sportsAdd);
  }

  // 3C. UR601 ASCARO Padel Pro-Shop Rental Kiosk + Animated Padel Rally Ball + Sunset String Lights + KL Skyline Viewfinder
  let padelRallyBall = null;
  {
    const ascaroAdd = new THREE.Group();
    ascaroAdd.position.set(0, YUR, 0);

    // ASCARO Check-In & Racket Rental Pavilion at x=120.0, z=-14.0 (clear of escalators, archway & Oval dome)
    const kioskG = new THREE.Group();
    kioskG.position.set(120.0, 0, -14.0);
    const kBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 1.4), terracottaMat);
    kBase.position.y = 0.525;
    const kTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.09, 1.56), travertineMat);
    kTop.position.y = 1.09;
    const kRoof = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 1.9), cedarMat);
    kRoof.position.y = 2.85;
    for (const px of [-1.65, 1.65]) {
      for (const pz of [-0.65, 0.65]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 8), whiteMat);
        p.position.set(px, 1.4, pz);
        kioskG.add(p);
      }
    }
    const ascaroTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#431407',
        border: '#38bdf8',
        title: 'ASCARO PADEL • CHECK-IN',
        subtitle: 'RACKET RENTAL • BALLS • COURT BOOKING • UR601',
        accent: '#fef3c7'
      });
    });
    const kSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.62), new THREE.MeshBasicMaterial({ map: ascaroTex }));
    kSign.position.set(0, 2.55, 0.96);
    const kSignBack = kSign.clone();
    kSignBack.rotation.y = Math.PI;
    kSignBack.position.z = -0.96;
    kioskG.add(kBase, kTop, kRoof, kSign, kSignBack);
    ascaroAdd.add(kioskG);

    // Animated Padel Rally Ball gently arcing across Court 1 (x=133, z=-21.5)
    padelRallyBall = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldLedMat);
    padelRallyBall.position.set(133.0, 1.8, -21.5);
    ascaroAdd.add(padelRallyBall);
    animatedObjects.push(padelRallyBall);

    // Warm Sunset Edison String-Light Festoons spanning ASCARO Sunset Lounge pergola (x=124..148, z=18.0)
    const festoonBulbGeo = new THREE.SphereGeometry(0.075, 6, 6);
    for (let i = 0; i < 12; i++) {
      const fx = 124.5 + i * 2.1;
      const sag = Math.sin(((i % 4) / 3) * Math.PI) * 0.22;
      const bulb = new THREE.Mesh(festoonBulbGeo, warmFairyMat);
      bulb.position.set(fx, 3.22 - sag, 18.0);
      bulb.castShadow = false;
      ascaroAdd.add(bulb);
    }

    // KL Skyline Panoramic Viewfinder Plinth at x=166.0, z=-12.0 (East of Oval dome, South of Padel Court 2)
    const vfGroup = new THREE.Group();
    vfGroup.position.set(166.0, 0, -12.0);
    const vfPed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.18, 12), bronzeMat);
    vfPed.position.y = 0.59;
    const vfScope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.42, 10), goldMat);
    vfScope.rotation.z = Math.PI / 2;
    vfScope.position.set(0.06, 1.28, 0);
    const vfTex = makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
      drawPillBoard(c, w, h, {
        bg: '#1c1917',
        border: '#d4af37',
        title: 'KL SKYLINE DECK',
        subtitle: 'KLCC 11.2 KM  •  MERDEKA 118 10.4 KM',
        accent: '#fde68a'
      });
    });
    const vfPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.42), new THREE.MeshBasicMaterial({ map: vfTex }));
    vfPlaque.rotation.x = -Math.PI / 2 + 0.55;
    vfPlaque.rotation.z = -Math.PI / 2;
    vfPlaque.position.set(-0.55, 0.92, 0);
    const vfStand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.88), bronzeMat);
    vfStand.position.set(-0.55, 0.44, 0);
    vfGroup.add(vfPed, vfScope, vfStand, vfPlaque);
    ascaroAdd.add(vfGroup);

    group.add(ascaroAdd);
  }

  // Collect animated material/group references cleanly
  const celebPulseGroup = group.children.find((ch) => ch.userData && ch.userData.pulseMat);
  const bowlCosmicGroup = group.children.find((ch) => ch.userData && ch.userData.cosmicMat);
  const divaChandelierGroup = group.children.find((ch) => ch.userData && ch.userData.chandelier);
  const cfSpinGroup = group.children.find((ch) => ch.userData && ch.userData.spinRing);

  return {
    group,
    animatedObjects,
    onFloorChange(floorIdx) {
      activeFloor = floorIdx;
    },
    update(_dt, elapsed) {
      // Only animate elements on the active upper floors (3F=4, 4F-5F=5, UR=6)
      if (activeFloor === 4 && celebPulseGroup) {
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.8);
        celebPulseGroup.userData.pulseMat.color.setRGB(0.66 * pulse + 0.25, 0.33 * pulse, 0.97 * pulse);
      } else if (activeFloor === 5) {
        if (bowlCosmicGroup) {
          const t = 0.5 + 0.5 * Math.sin(elapsed * 2.2);
          bowlCosmicGroup.userData.cosmicMat.color.setRGB(0.15 + 0.8 * t, 0.55 + 0.25 * (1 - t), 0.95 * (1 - t) + 0.15 * t);
        }
        if (divaChandelierGroup) {
          divaChandelierGroup.userData.chandelier.rotation.y = elapsed * 0.25;
        }
        if (cfSpinGroup) {
          cfSpinGroup.userData.spinRing.rotation.z = elapsed * 1.4;
        }
      } else if (activeFloor === 6) {
        for (let i = 0; i < butterflies.length; i++) {
          const bf = butterflies[i];
          const u = bf.userData;
          const a = elapsed * 0.9 + u.phase;
          bf.position.set(
            u.cx + Math.cos(a) * 1.15,
            u.cy + Math.sin(a * 2.1) * 0.28,
            u.cz + Math.sin(a * 0.8) * 1.05
          );
          bf.rotation.y = -a;
          const flap = Math.sin(elapsed * 14.0 + u.phase) * 0.65;
          u.wL.rotation.z = flap;
          u.wR.rotation.z = -flap;
        }
        if (padelRallyBall) {
          const phase = (elapsed * 0.75) % 2.0;
          const ping = phase < 1.0 ? phase : 2.0 - phase;
          padelRallyBall.position.set(
            133.0 - 4.4 + ping * 8.8,
            1.15 + Math.sin(ping * Math.PI) * 1.65,
            -21.5 + Math.sin(elapsed * 1.2) * 1.8
          );
        }
      }
    }
  };
}
