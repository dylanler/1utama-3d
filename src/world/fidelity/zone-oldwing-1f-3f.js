// ============================================================================
// FIDELITY WORLD 3D MODULE — OLD WING 1F, 2F & 3F (zone-oldwing-1f-3f)
// Photo-matched architectural details, storefronts, kiosks & TGV Maybank IMAX
// ============================================================================

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function makeHangingSignTex(THREE, levelNum, leftLabel, midLabel, rightLabel) {
  return makeCanvasTex(THREE, 512, 96, (ctx, w, h) => {
    ctx.fillStyle = '#27272a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#9b3b2e';
    ctx.fillRect(4, 4, w - 8, h - 8);

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(148, 16);
    ctx.lineTo(148, h - 16);
    ctx.moveTo(398, 16);
    ctx.lineTo(398, h - 16);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = '700 13px "Inter", Arial, sans-serif';
    ctx.fillText('YOU ARE AT', 76, 28);
    ctx.font = '800 17px "Inter", Arial, sans-serif';
    ctx.fillText(leftLabel, 76, 58);

    ctx.textAlign = 'left';
    ctx.font = '800 17px "Inter", Arial, sans-serif';
    ctx.fillText(midLabel, 164, 34);
    ctx.font = '700 15px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    ctx.fillText(rightLabel, 164, 64);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '700 14px "Inter", Arial, sans-serif';
    ctx.fillText('Level', 452, 26);
    ctx.font = '900 42px "Inter", Arial, sans-serif';
    ctx.fillText(String(levelNum), 452, 62);
  });
}

function makeOneshotPolkaTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    const dots = [
      [34, 40, 26, '#ea580c'],
      [110, 32, 22, '#b91c1c'],
      [195, 48, 30, '#f59e0b'],
      [62, 128, 28, '#f59e0b'],
      [212, 146, 24, '#ea580c'],
      [38, 214, 24, '#b91c1c'],
      [130, 220, 28, '#ea580c'],
      [218, 218, 20, '#f59e0b']
    ];
    for (const [x, y, r, col] of dots) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // White ONESHOP.COM.MY center placard
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(46, 86, 164, 84);
    ctx.fillStyle = '#dc2626';
    ctx.font = '900 22px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ONESHOP', 128, 114);
    ctx.fillStyle = '#18181b';
    ctx.font = '700 12px "Inter", Arial, sans-serif';
    ctx.fillText('SHOP 1 UTAMA ONLINE', 128, 144);
  });
}

function makeEggCrateTex(THREE) {
  return makeCanvasTex(
    THREE,
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#d4d4d8';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      const step = 16;
      for (let y = 0; y < h; y += step) {
        ctx.fillRect(0, y, w, 4);
      }
      for (let x = 0; x < w; x += step) {
        ctx.fillRect(x, 0, 4, h);
      }
    },
    { repeatX: 46, repeatY: 1 }
  );
}

function makeTgvLatticeCeilingTex(THREE) {
  return makeCanvasTex(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#1f1d1c';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f1f0ec';
      ctx.fillRect(0, 0, w, h);
      // Geometric floral laser-cut cutouts (matching c1_04.jpg)
      ctx.fillStyle = '#262322';
      const cells = 4;
      const cs = w / cells;
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const cx = (c + 0.5) * cs;
          const cy = (r + 0.5) * cs;
          for (let p = 0; p < 8; p++) {
            const a = (p / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, 10, 4.5, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(cx, cy, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.strokeStyle = '#d4d4d8';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
    },
    { repeatX: 4, repeatY: 3 }
  );
}

function makeTgvStripedFloorTex(THREE) {
  return makeCanvasTex(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#3a3c40';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#52555b';
      ctx.fillRect(0, 0, w, 64);
      ctx.fillRect(0, 128, w, 48);
      ctx.fillStyle = '#2c2e32';
      ctx.fillRect(0, 64, w, 64);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    { repeatX: 14, repeatY: 3 }
  );
}

function makeBannerTex(THREE, w, h, bg, title, sub, fg = '#ffffff', accent = '#facc15') {
  return makeCanvasTex(THREE, w, h, (ctx, cw, ch) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = accent;
    ctx.fillRect(0, ch - 8, cw, 8);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.round(ch * 0.34)}px "Inter", Arial, sans-serif`;
    ctx.fillText(title, cw * 0.5, ch * 0.40);
    if (sub) {
      ctx.font = `700 ${Math.round(ch * 0.18)}px "Inter", Arial, sans-serif`;
      ctx.fillStyle = accent;
      ctx.fillText(sub, cw * 0.5, ch * 0.74);
    }
  });
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const tgvStarMeshes = [];
  const chocoFlowMeshes = [];
  let missionQLaserMesh = null;

  const addStatic = (mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  };

  // ---- Shared Materials (minimizes draw calls via batchStaticMeshesByMaterial!) ----
  const satinWhiteMat = new THREE.MeshStandardMaterial({ color: '#f4f2ec', roughness: 0.38, metalness: 0.06 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#b48a5a', roughness: 0.52, metalness: 0.04 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.55, metalness: 0.06 });
  const charcoalMat = new THREE.MeshStandardMaterial({ color: '#222428', roughness: 0.42, metalness: 0.25 });
  const stainlessMat = new THREE.MeshStandardMaterial({ color: '#cfd4da', roughness: 0.22, metalness: 0.86 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2d6a36', roughness: 0.78, metalness: 0.02 });
  const mintLatticeMat = new THREE.MeshStandardMaterial({ color: '#a7d7c5', roughness: 0.46, metalness: 0.05 });
  const fireLineRedMat = new THREE.MeshBasicMaterial({ color: '#b91c1c' });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.28, metalness: 0.78 });
  const maroonBladeMat = new THREE.MeshStandardMaterial({ color: '#7c2228', roughness: 0.38, metalness: 0.12 });
  const magentaNeonMat = new THREE.MeshBasicMaterial({ color: '#e11d90' });
  const yellowLegoMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.32, metalness: 0.08 });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.35
  });
  const warmLedMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
  const blueLedMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const redGlowMat = new THREE.MeshBasicMaterial({ color: '#ff521b' });
  const purpleGlowMat = new THREE.MeshBasicMaterial({ color: '#a855f7' });

  // ---- Shared Geometries ----
  const binGeo = new THREE.CylinderGeometry(0.19, 0.18, 0.74, 12);
  const benchBaseGeo = new THREE.BoxGeometry(3.8, 0.44, 0.82);
  const benchSeatGeo = new THREE.BoxGeometry(3.65, 0.08, 0.72);
  const benchBackGeo = new THREE.BoxGeometry(3.65, 0.36, 0.08);
  const planterBoxGeo = new THREE.BoxGeometry(0.95, 0.56, 0.84);
  const shrubGeo = new THREE.DodecahedronGeometry(0.38, 0);
  const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.85, 6);

  // ==========================================================================
  // 1. OLD WING 1F (y=12) & 2F (y=18) SHARED CORRIDOR ARCHITECTURE
  //    - Continuous white egg-crate ceiling louver strips above storefronts
  //    - Red fire-shutter floor demarcation lines along Centre Court void
  //    - ONESHOP.COM.MY polka-dot column wraps outside Centre Court
  //    - Built-in white terrazzo planter-benches with dark-walnut slats & ficus
  //    - Twin stainless cylindrical trash bins
  //    - Terracotta-maroon overhead hanging directional signs + KELUAR signs
  // ==========================================================================
  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: makeEggCrateTex(THREE),
    roughness: 0.55,
    metalness: 0.05
  });
  const oneshopWrapMat = new THREE.MeshStandardMaterial({
    map: makeOneshotPolkaTex(THREE),
    roughness: 0.32,
    metalness: 0.12
  });
  const keluarMat = new THREE.MeshBasicMaterial({
    map: makeBannerTex(THREE, 256, 64, '#0f5132', 'KELUAR  →', '', '#ffffff', '#4ade80')
  });

  const louverGeo = new THREE.PlaneGeometry(92.0, 1.35);
  const fireLineGeo = new THREE.PlaneGeometry(48.0, 0.045);
  const colWrapGeo = new THREE.CylinderGeometry(0.56, 0.56, 2.55, 18, 1, true);
  const colSteelGeo = new THREE.CylinderGeometry(0.54, 0.54, 5.15, 18);

  for (const floorSpec of [
    { idx: 2, y: 12.0, lvl: 1, signMid: '↑ AEON  |  1ST AVENUE', signRight: '← NITORI  •  PROMENADE' },
    { idx: 3, y: 18.0, lvl: 2, signMid: '↖ TGV CINEMAS  |  ↑ AEON', signRight: 'HARVEY NORMAN  •  1ST AVENUE' }
  ]) {
    const fy = floorSpec.y;

    // White open-cell egg-crate ceiling louver strips above N & S storefront lines
    for (const sz of [-21.15, 21.15]) {
      const strip = new THREE.Mesh(louverGeo, eggCrateMat);
      strip.rotation.x = Math.PI / 2;
      strip.position.set(-77.5, fy + 5.14, sz);
      addStatic(strip);
    }

    // Thin red fire-shutter floor demarcation lines along Centre Court atrium edge
    for (const rz of [-10.92, 10.92]) {
      const line = new THREE.Mesh(fireLineGeo, fireLineRedMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(-74.0, fy + 0.015, rz);
      addStatic(line);
    }

    // ONESHOP.COM.MY polka-dot wrapped stainless columns (West & East outside Centre Court)
    for (const cx of [-114.0, -40.0]) {
      for (const cz of [-11.3, 11.3]) {
        const col = new THREE.Mesh(colSteelGeo, stainlessMat);
        col.position.set(cx, fy + 2.58, cz);
        addStatic(col);
        const wrap = new THREE.Mesh(colWrapGeo, oneshopWrapMat);
        wrap.position.set(cx, fy + 2.15, cz);
        addStatic(wrap);

        // Twin brushed stainless cylindrical trash/recycling bins beside column
        for (const bz of [-0.24, 0.24]) {
          const bin = new THREE.Mesh(binGeo, stainlessMat);
          bin.position.set(cx + (cx < -80 ? 0.92 : -0.92), fy + 0.37, cz + bz);
          addStatic(bin);
        }
      }
    }

    // Built-in white planter-benches with walnut slatted seating along Centre Court railing
    for (const bx of [-90.5, -73.5, -57.0]) {
      for (const side of [-1, 1]) {
        const bz = side * 11.55;
        const base = new THREE.Mesh(benchBaseGeo, satinWhiteMat);
        base.position.set(bx, fy + 0.22, bz);
        addStatic(base);
        const seat = new THREE.Mesh(benchSeatGeo, darkWalnutMat);
        seat.position.set(bx, fy + 0.48, bz);
        addStatic(seat);
        const back = new THREE.Mesh(benchBackGeo, darkWalnutMat);
        back.position.set(bx, fy + 0.68, bz - side * 0.34);
        addStatic(back);

        // Potted ficus planter box on one end of each bench
        const pBox = new THREE.Mesh(planterBoxGeo, satinWhiteMat);
        pBox.position.set(bx + 2.38, fy + 0.28, bz);
        addStatic(pBox);
        const shrub = new THREE.Mesh(shrubGeo, foliageMat);
        shrub.position.set(bx + 2.38, fy + 0.82, bz);
        addStatic(shrub);
      }
    }

    // Terracotta-maroon overhead hanging directional signs + KELUAR exit signs
    const hangSignMat = new THREE.MeshBasicMaterial({
      map: makeHangingSignTex(THREE, floorSpec.lvl, 'CENTRE COURT', floorSpec.signMid, floorSpec.signRight)
    });
    const signBoxGeo = new THREE.BoxGeometry(3.8, 0.72, 0.10);
    const signMats = [charcoalMat, charcoalMat, charcoalMat, charcoalMat, hangSignMat, hangSignMat];

    for (const sx of [-104.0, -74.0, -44.0]) {
      for (const sz of [-16.6, 16.6]) {
        const sign = new THREE.Mesh(signBoxGeo, signMats);
        sign.position.set(sx, fy + 4.30, sz);
        sign.rotation.y = Math.PI / 2;
        addStatic(sign);
        for (const rz of [-1.45, 1.45]) {
          const rod = new THREE.Mesh(rodGeo, charcoalMat);
          rod.position.set(sx, fy + 4.92, sz + rz);
          addStatic(rod);
        }
      }
      // Illuminated green KELUAR sign
      const kSign = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, 0.06), keluarMat);
      kSign.position.set(sx + 10.0, fy + 4.65, -16.6);
      kSign.rotation.y = Math.PI / 2;
      addStatic(kSign);
    }
  }

  // ==========================================================================
  // 2. OLD WING 1F (y = 12.0) — NITORI, AEON 1F, SALON DU CHOCOLAT,
  //    NYONYA COLORS, HONOR RAYA STAGE & MISSION Q
  // ==========================================================================
  {
    const fy = 12.0;

    // 2A. NITORI JAPAN (F101, x=-125.8, z=-15.8) — Vertical digital lifestyle screen + teal blade sign
    const nitoriScrMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 512, '#008375', 'NITORI', 'JAPAN HOME FURNISHINGS', '#ffffff', '#ccfbf1')
    });
    const nitoriFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.85, 1.45), charcoalMat);
    nitoriFrame.position.set(-124.2, fy + 1.55, -10.8);
    addStatic(nitoriFrame);
    const nitoriScr = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.68), nitoriScrMat);
    nitoriScr.position.set(-124.08, fy + 1.55, -10.8);
    nitoriScr.rotation.y = Math.PI / 2;
    addStatic(nitoriScr);

    const nitoriBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#008375', 'NITORI ニトリ', 'LOT F101', '#ffffff', '#5eead4')
    });
    const nitoriBlade = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.12), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      nitoriBladeMat,
      nitoriBladeMat
    ]);
    nitoriBlade.position.set(-123.6, fy + 3.85, -15.8);
    addStatic(nitoriBlade);

    // 2B. AEON 1F (F125/F125B, x=-29.2, z=±15.8) — Magenta neon portal trim + fashion plinths
    for (const az of [-15.8, 15.8]) {
      const neonBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, 11.4), magentaNeonMat);
      neonBar.position.set(-30.0, fy + 4.35, az);
      addStatic(neonBar);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.48, 1.05), satinWhiteMat);
      plinth.position.set(-30.4, fy + 0.24, az + (az < 0 ? 4.4 : -4.4));
      addStatic(plinth);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.06, 1.10), goldTrimMat);
      trim.position.set(-30.4, fy + 0.50, az + (az < 0 ? 4.4 : -4.4));
      addStatic(trim);
    }

    // 2C. SALON DU CHOCOLAT (1F North Centre Court, x=-74.0, z=-15.4) — 3 Animated Chocolate Fountains!
    const chocoCols = ['#3b1f14', '#6b3e26', '#f3e5ab'];
    for (let i = 0; i < 3; i++) {
      const fx = -75.0 + i * 1.0;
      const fz = -15.4;
      const glassCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.12, 14), clearGlassMat);
      glassCyl.position.set(fx, fy + 1.58, fz);
      addStatic(glassCyl);

      const chocoMat = new THREE.MeshStandardMaterial({
        color: chocoCols[i],
        roughness: 0.18,
        metalness: 0.12
      });
      const tiers = new THREE.Group();
      tiers.position.set(fx, fy + 1.12, fz);
      for (let t = 0; t < 3; t++) {
        const cone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05 + t * 0.04, 0.10 + t * 0.05, 0.24, 12),
          chocoMat
        );
        cone.position.y = 0.72 - t * 0.24;
        tiers.add(cone);
      }
      group.add(tiers);
      animatedObjects.push(tiers);
      chocoFlowMeshes.push(tiers);
    }
    // Gold canopy trim ring over Salon du Chocolat
    const sdcCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 2.5), goldTrimMat);
    sdcCanopy.position.set(-74.0, fy + 2.95, -15.4);
    addStatic(sdcCanopy);

    // 2D. NYONYA COLORS (F131, x=-53.8, z=18.8) — Mint-green Peranakan lattice half-walls & cafe tables
    for (const lx of [-56.2, -51.4]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.96, 2.4), mintLatticeMat);
      wall.position.set(lx, fy + 0.48, 19.2);
      addStatic(wall);
    }
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.96, 0.10), mintLatticeMat);
    frontWall.position.set(-53.8, fy + 0.48, 18.0);
    addStatic(frontWall);
    for (const tx of [-55.0, -52.6]) {
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 12), warmOakMat);
      tbl.position.set(tx, fy + 0.74, 19.2);
      addStatic(tbl);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.72, 8), charcoalMat);
      leg.position.set(tx, fy + 0.36, 19.2);
      addStatic(leg);
    }

    // 2E. 1F Old Wing West-South HONOR Aidilfitri Seasonal Pavilion (x=-107.0, z=15.2)
    const stagePlinth = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.18, 3.2), darkWalnutMat);
    stagePlinth.position.set(-107.0, fy + 0.09, 15.2);
    addStatic(stagePlinth);
    const honorArchMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 512, 256, '#0f766e', 'HONOR  •  AIDILFITRI', 'RAYA BERSAMA 1 UTAMA', '#ffffff', '#bef264')
    });
    const honorBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.4, 0.14), [
      darkWalnutMat,
      darkWalnutMat,
      darkWalnutMat,
      darkWalnutMat,
      honorArchMat,
      honorArchMat
    ]);
    honorBack.position.set(-107.0, fy + 1.38, 16.5);
    addStatic(honorBack);
    for (const kx of [-108.6, -107.0, -105.4]) {
      const ketupat = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), new THREE.MeshBasicMaterial({ color: '#bef264' }));
      ketupat.position.set(kx, fy + 3.25, 15.2);
      addStatic(ketupat);
    }

    // 2F. MISSION Q (F625, x=-130.8, z=15.0) — Concrete portal frame, briefing desk & countdown monitor
    const mqDesk = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.02, 2.4), charcoalMat);
    mqDesk.position.set(-129.6, fy + 0.51, 12.6);
    addStatic(mqDesk);
    const mqScreenMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 160, '#1e1b4b', '60:00', 'MISSION Q • BRIEFING', '#f43f5e', '#c084fc')
    });
    const mqScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 1.55), [
      mqScreenMat,
      mqScreenMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat
    ]);
    mqScreen.position.set(-129.9, fy + 1.85, 12.6);
    addStatic(mqScreen);
    const mqBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#18181b', 'MISSION Q', 'ESCAPE ROOM • F625', '#ffffff', '#a855f7')
    });
    const mqBlade = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.44, 0.10), [
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      mqBladeMat,
      mqBladeMat
    ]);
    mqBlade.position.set(-129.5, fy + 3.85, 15.0);
    addStatic(mqBlade);
    missionQLaserMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 6.2), purpleGlowMat);
    missionQLaserMesh.position.set(-129.8, fy + 3.55, 15.0);
    group.add(missionQLaserMesh);
    animatedObjects.push(missionQLaserMesh);
  }

  // ==========================================================================
  // 3. OLD WING 2F (y = 18.0) — HARVEY NORMAN, POPULAR, TOYS"R"US, GINTELL,
  //    WONDERMAMA, LE CREUSET, AEON 2F, HWC COFFEE, CHAMPIGNONS & REST N GO
  // ==========================================================================
  {
    const fy = 18.0;

    // 3A. HARVEY NORMAN (S101, x=-125.8, z=-15.8) — Dark charcoal pier, oak HP counter & purple Electrolux pillar
    const hnPierMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 192, 512, '#272625', 'ELECTRICAL', 'COMPUTERS • FURNITURE • BEDDING', '#ffffff', '#ef4444')
    });
    const hnPier = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.2, 1.35), [
      hnPierMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      hnPierMat,
      charcoalMat
    ]);
    hnPier.position.set(-124.5, fy + 2.1, -10.2);
    addStatic(hnPier);

    // Fluted oak HP laptop counter + purple Electrolux appliance column inside front threshold
    const hpDesk = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.92, 2.4), warmOakMat);
    hpDesk.position.set(-124.6, fy + 0.46, -13.2);
    addStatic(hpDesk);
    const elecPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 3.4, 0.85),
      new THREE.MeshStandardMaterial({ color: '#4c1d95', roughness: 0.35 })
    );
    elecPillar.position.set(-124.6, fy + 1.7, -18.4);
    addStatic(elecPillar);

    // 3B. POPULAR BOOKSTORE (S116, x=-67.6, z=-22.2) — Maroon blade sign & bestseller display tables
    const popBladeMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#b91c1c', 'POPULAR 大众书局', 'LOT S116', '#ffffff', '#fecaca')
    });
    const popBlade = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.46, 1.55), [
      popBladeMat,
      popBladeMat,
      maroonBladeMat,
      maroonBladeMat,
      maroonBladeMat,
      maroonBladeMat
    ]);
    popBlade.position.set(-67.6, fy + 3.85, -20.5);
    addStatic(popBlade);
    for (const bx of [-70.5, -64.7]) {
      const bTbl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.78, 0.95), warmOakMat);
      bTbl.position.set(bx, fy + 0.39, -21.2);
      addStatic(bTbl);
    }

    // 3C. TOYS"R"US (S140, x=-105.28, z=22.2) — 3 Freestanding Gachapon Machines & Green 'R' Pillars (00:11:24)
    const gachaCols = ['#84cc16', '#dc2626', '#ec4899'];
    for (let i = 0; i < 3; i++) {
      const gx = -108.6 + i * 0.88;
      const gBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 1.72, 0.62),
        new THREE.MeshStandardMaterial({ color: gachaCols[i], roughness: 0.34 })
      );
      gBase.position.set(gx, fy + 0.86, 20.75);
      addStatic(gBase);
      const gGlass = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.65), clearGlassMat);
      gGlass.position.set(gx, fy + 1.24, 20.75);
      addStatic(gGlass);
    }
    const greenPillarMat = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.36 });
    for (const px of [-112.4, -98.2]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.52, 3.8, 0.52), greenPillarMat);
      p.position.set(px, fy + 1.9, 21.45);
      addStatic(p);
    }

    // 3D. GINTELL (S142, x=-119.8, z=22.2) — Spider-Man massage chair window lightbox (c1_02.jpg)
    const spideyMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 256, '#991b1b', 'SPIDER-MAN', 'GINTELL MASSAGE CHAIR', '#facc15', '#ffffff')
    });
    const spideyBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.14), [
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      spideyMat,
      spideyMat
    ]);
    spideyBox.position.set(-117.6, fy + 1.65, 21.55);
    addStatic(spideyBox);

    // 3E. WONDERMAMA (S131, x=-71.7, z=22.2) — Faux-ivy botanical pilasters & warm oak valance (c2_75.jpg)
    for (const wx of [-76.8, -66.6]) {
      const ivyPier = new THREE.Mesh(new THREE.BoxGeometry(0.75, 3.4, 0.36), foliageMat);
      ivyPier.position.set(wx, fy + 1.7, 21.55);
      addStatic(ivyPier);
    }

    // 3F. LE CREUSET (S108, x=-81.95, z=-22.2) — Protruding white pill backlit 3D sign (c3_120.jpg)
    const lcSignMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 96, '#ffffff', 'LE CREUSET', 'FRENCH COOKWARE', '#1e293b', '#b83d2c')
    });
    const lcBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.58, 0.22), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      lcSignMat,
      lcSignMat
    ]);
    lcBox.position.set(-83.8, fy + 3.55, -21.65);
    addStatic(lcBox);

    // 3G. AEON 2F (S125/S125B, x=-29.2, z=±15.8) — Open yellow WELCOME TO LEGO entrance arch (00:13:36)
    const legoArchMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 512, 128, '#facc15', 'WELCOME TO LEGO', 'AEON KIDS WORLD • LEVEL 2', '#dc2626', '#1e3a8a')
    });
    const legoHeader = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 5.2), [
      legoArchMat,
      legoArchMat,
      yellowLegoMat,
      yellowLegoMat,
      yellowLegoMat,
      yellowLegoMat
    ]);
    legoHeader.position.set(-30.1, fy + 3.45, -15.8);
    addStatic(legoHeader);

    // 3H. HWC COFFEE (k-mynews2f at x=-42.5, z=13.8) — Matte-black steel pergola + white LED rim + 3 blue menus (c2_130.jpg)
    const hwcFrameTop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 2.4), charcoalMat);
    hwcFrameTop.position.set(-42.5, fy + 2.95, 13.8);
    addStatic(hwcFrameTop);
    const hwcLedRim = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.05, 2.46), warmLedMat);
    hwcLedRim.position.set(-42.5, fy + 2.86, 13.8);
    addStatic(hwcLedRim);
    for (let m = 0; m < 3; m++) {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.84, 0.06), blueLedMat);
      screen.position.set(-43.2 + m * 0.72, fy + 2.30, 14.55);
      addStatic(screen);
    }

    // 3I. CHAMPIGNONS PÂTISSERIE (x=-86.5, z=15.2) — Warm oak curved canopy & glass pastry case (c2_25.jpg)
    const champCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.18, 2.5), warmOakMat);
    champCanopy.position.set(-86.5, fy + 2.92, 15.2);
    addStatic(champCanopy);
    const pastryGlass = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.72, 0.85), clearGlassMat);
    pastryGlass.position.set(-86.5, fy + 1.32, 14.55);
    addStatic(pastryGlass);

    // 3J. REST N GO RELAXATION ZONE (x=-37.5, z=-14.8) — 4 dark-leather massage chairs & privacy dividers
    for (let c = 0; c < 4; c++) {
      const mx = -39.0 + c * 1.0;
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.05, 0.92), darkWalnutMat);
      chair.position.set(mx, fy + 0.52, -14.8);
      addStatic(chair);
    }

    // 3K. Freestanding Silver-Framed "The SECRET GARDEN" Directory Easels (c2_25.jpg)
    const sgEaselMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 384, '#f4f7f2', 'SECRET GARDEN', 'UPPER ROOF • 1 UTAMA', '#166534', '#86efac')
    });
    for (const [ex, ez] of [
      [-96.0, 18.8],
      [-62.0, -18.8]
    ]) {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.55, 0.16), [
        stainlessMat,
        stainlessMat,
        stainlessMat,
        stainlessMat,
        sgEaselMat,
        sgEaselMat
      ]);
      stand.position.set(ex, fy + 0.78, ez);
      stand.rotation.y = Math.PI / 2;
      addStatic(stand);
    }
  }

  // ==========================================================================
  // 4. OLD WING 3F (y = 24.0) — TGV CINEMAS MAYBANK IMAX (EZ101)
  //    - White laser-cut geometric floral/lattice ceiling over 2F->3F escalator
  //    - TGV escalator white newel wraps, diamond soffit lights & foliage trough
  //    - Corrugated silver Maybank IMAX + PAWAGAM TGV Cinemas 5-star feature wall
  //    - Secondary internal silver mezzanine escalator over Banpresto kiosk
  //    - Glossy dark-charcoal striped stone foyer floor
  //    - White backlit "Now Seating" hall board & movie standees
  // ==========================================================================
  {
    const fy = 24.0;

    // 4A. White laser-cut geometric floral/lattice ceiling over 2F->3F TGV escalator void (c1_04.jpg)
    const latticeMat = new THREE.MeshStandardMaterial({
      map: makeTgvLatticeCeilingTex(THREE),
      roughness: 0.48,
      metalness: 0.08
    });
    const latticePanel = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 8.4), latticeMat);
    latticePanel.rotation.x = Math.PI / 2;
    latticePanel.position.set(-115.0, fy + 4.88, 0.0);
    addStatic(latticePanel);
    // Matte-black track spotlight rails mounted on lattice ceiling
    for (const tz of [-2.4, 2.4]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.08, 0.10), charcoalMat);
      rail.position.set(-115.0, fy + 4.78, tz);
      addStatic(rail);
    }

    // 4B. TGV IMAX 2F->3F Escalator Fidelity Upgrades (c1_02.jpg, c1_04.jpg)
    // Red safety demarcation line at 2F bottom landing
    const tgvSafeLine = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 5.2), fireLineRedMat);
    tgvSafeLine.rotation.x = -Math.PI / 2;
    tgvSafeLine.position.set(-122.3, 18.015, 0.0);
    addStatic(tgvSafeLine);
    // White curved lower newel TGV wraps + diamond warm soffit spotlights
    const newelMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 128, '#f8fafc', 'TGV Cinemas', 'MAYBANK IMAX • 3F', '#b91c1c', '#dc2626')
    });
    for (const ez of [-2.45, 2.45]) {
      const wrap = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.08), newelMat);
      wrap.position.set(-121.0, 18.48, ez);
      addStatic(wrap);
      // 4 diamond warm spotlights along inclined outer soffit
      for (let s = 0; s < 4; s++) {
        const t = (s + 0.5) / 4;
        const spot = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), warmLedMat);
        spot.position.set(-120.2 + t * 9.2, 19.2 + t * 5.2, ez);
        addStatic(spot);
      }
    }
    // Trailing green foliage planter trough along upper 3F escalator balustrade (c1_04.jpg)
    const trough = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.36, 0.48), charcoalMat);
    trough.position.set(-114.5, fy + 0.18, 3.15);
    addStatic(trough);
    const leaves = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.34, 0.54), foliageMat);
    leaves.position.set(-114.5, fy + 0.44, 3.15);
    addStatic(leaves);

    // 4C. Iconic Corrugated Silver "Maybank IMAX®" + "PAWAGAM TGV Cinemas" Feature Wall (c1_05.jpg)
    const imaxWallMat = new THREE.MeshBasicMaterial({
      map: makeCanvasTex(THREE, 512, 256, (c, w, h) => {
        c.fillStyle = '#d4d7dc';
        c.fillRect(0, 0, w, h);
        for (let rx = 0; rx < w; rx += 10) {
          c.fillStyle = 'rgba(255,255,255,0.45)';
          c.fillRect(rx, 0, 4, h);
          c.fillStyle = 'rgba(71,85,105,0.22)';
          c.fillRect(rx + 5, 0, 3, h);
        }
        // Fiery orange-red halo on right
        const g = c.createRadialGradient(w * 0.74, h * 0.56, 10, w * 0.74, h * 0.56, 130);
        g.addColorStop(0, 'rgba(255,82,20,0.95)');
        g.addColorStop(0.55, 'rgba(220,38,38,0.45)');
        g.addColorStop(1, 'rgba(220,38,38,0)');
        c.fillStyle = g;
        c.fillRect(w * 0.44, 0, w * 0.56, h);

        // Yellow Maybank box
        c.fillStyle = '#facc15';
        c.fillRect(36, 48, 210, 68);
        c.strokeStyle = '#854d0e';
        c.lineWidth = 3;
        c.strokeRect(36, 48, 210, 68);
        c.fillStyle = '#111827';
        c.font = '800 38px "Inter", Arial, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('Maybank', 141, 84);

        // Electric-blue IMAX®
        c.fillStyle = '#3b82f6';
        c.font = '900 58px "Arial Black", sans-serif';
        c.fillText('IMAX®', 141, 168);

        // PAWAGAM TGV Cinemas
        c.fillStyle = '#18181b';
        c.font = '700 20px "Inter", Arial, sans-serif';
        c.fillText('PAWAGAM', w * 0.68, 52);
        c.font = 'italic 900 46px Georgia, serif';
        c.fillText('TGV Cinemas', w * 0.74, 152);
      })
    });
    const featureWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.4, 8.8), [
      imaxWallMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat
    ]);
    featureWall.position.set(-124.2, fy + 2.25, 0.0);
    addStatic(featureWall);

    // 5 Animated softly-pulsing 3D golden stars on the TGV Cinemas wall
    const starGeo = new THREE.OctahedronGeometry(0.14, 0);
    for (let s = 0; s < 5; s++) {
      const star = new THREE.Mesh(starGeo, warmLedMat);
      star.position.set(-123.98, fy + 2.95 + Math.sin(s * 0.8) * 0.16, 1.35 + (s - 2) * 0.42);
      group.add(star);
      animatedObjects.push(star);
      tgvStarMeshes.push(star);
    }

    // 4D. Secondary Internal Silver Mezzanine Escalator over Banpresto Kiosk (c1_09.jpg)
    const mezSlope = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.55, 2.6), stainlessMat);
    mezSlope.position.set(-87.2, fy + 3.45, -15.2);
    mezSlope.rotation.z = 0.42;
    addStatic(mezSlope);
    for (let d = 0; d < 4; d++) {
      const dl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 10), warmLedMat);
      dl.position.set(-90.2 + d * 2.0, fy + 2.05 + d * 0.88, -15.2);
      addStatic(dl);
    }

    // 4E. Alternating Dark-Charcoal & Warm-Grey Striped Stone Foyer Floor Pad (c1_10.jpg)
    const foyerFloorMat = new THREE.MeshStandardMaterial({
      map: makeTgvStripedFloorTex(THREE),
      roughness: 0.24,
      metalness: 0.12
    });
    const foyerFloor = new THREE.Mesh(new THREE.PlaneGeometry(66.0, 7.6), foyerFloorMat);
    foyerFloor.rotation.x = -Math.PI / 2;
    foyerFloor.position.set(-89.0, fy + 0.02, -15.2);
    addStatic(foyerFloor);

    // 4F. Ceiling-Hung White Backlit "Now Seating" Hall Indicator (00:10:36)
    const nowSeatingMat = new THREE.MeshBasicMaterial({
      map: makeCanvasTex(THREE, 512, 96, (c, w, h) => {
        c.fillStyle = '#f8fafc';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#cbd5e1';
        c.lineWidth = 4;
        c.strokeRect(2, 2, w - 4, h - 4);
        c.fillStyle = '#0f172a';
        c.font = '800 22px "Inter", Arial, sans-serif';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillText('Now Seating', 16, 30);
        c.fillStyle = '#0284c7';
        c.font = '800 18px "Inter", Arial, sans-serif';
        c.fillText('Maybank IMAX  •  JUNIOR  •  Beanie', 16, 66);
        for (let hNum = 1; hNum <= 7; hNum++) {
          const hx = 304 + (hNum - 1) * 28;
          c.fillStyle = hNum === 2 || hNum === 5 ? '#f97316' : '#e2e8f0';
          c.fillRect(hx, 26, 22, 44);
          c.fillStyle = hNum === 2 || hNum === 5 ? '#ffffff' : '#334155';
          c.textAlign = 'center';
          c.font = '800 18px "Inter", Arial, sans-serif';
          c.fillText(String(hNum), hx + 11, 49);
        }
      })
    });
    const nsBoard = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.78, 0.14), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      nowSeatingMat,
      nowSeatingMat
    ]);
    nsBoard.position.set(-76.0, fy + 3.95, -15.5);
    addStatic(nsBoard);

    // 4G. Movie Photo Standees flanking TGV Maybank IMAX feature wall (GARFIELD & MINECRAFT MOVIE)
    const garfieldMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 384, '#ea580c', 'GARFIELD', 'NOW SHOWING AT TGV', '#fef08a', '#ffffff')
    });
    const minecraftMat = new THREE.MeshBasicMaterial({
      map: makeBannerTex(THREE, 256, 384, '#166534', 'A MINECRAFT MOVIE', 'EXPERIENCE IN IMAX®', '#ffffff', '#4ade80')
    });
    const standee1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 1.55), [
      garfieldMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat
    ]);
    standee1.position.set(-123.7, fy + 1.18, -5.6);
    addStatic(standee1);
    const standee2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 1.55), [
      minecraftMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat,
      charcoalMat
    ]);
    standee2.position.set(-123.7, fy + 1.18, 5.6);
    addStatic(standee2);
  }

  return {
    group,
    animatedObjects,
    update(_dt, elapsed) {
      // Gently pulse TGV 5 stars
      for (let i = 0; i < tgvStarMeshes.length; i++) {
        const s = 0.88 + 0.22 * Math.sin(elapsed * 2.6 + i * 0.9);
        tgvStarMeshes[i].scale.setScalar(s);
        tgvStarMeshes[i].rotation.y = elapsed * 0.8 + i;
      }
      // Subtle cascading rotation on Salon du Chocolat's 3 chocolate fountains
      for (let i = 0; i < chocoFlowMeshes.length; i++) {
        chocoFlowMeshes[i].rotation.y = elapsed * (0.9 + i * 0.15);
      }
      // Subtle pulse on Mission Q laser bar
      if (missionQLaserMesh) {
        const p = 0.75 + 0.25 * Math.sin(elapsed * 3.5);
        missionQLaserMesh.scale.set(1, p, 1);
      }
    }
  };
}
