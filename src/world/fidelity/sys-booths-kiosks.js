// ============================================================================
// Stage 3 Fidelity World Module: sys-booths-kiosks
// Photo-matched 2025 walkthrough concourse booths, kiosks, atrium event setups,
// specialty carts, seating islands & digital directory totems across LG–4F.
// ============================================================================

export function build(ctx) {
  const { THREE, FLOORS, interactables, group } = ctx;
  const animatedObjects = [];
  const ketupatLanterns = [];
  const chocoRings = [];
  let gokuPulseMat = null;
  let popNeonMat = null;

  // --------------------------------------------------------------------------
  // Texture Helpers (<= 512px for VRAM efficiency)
  // --------------------------------------------------------------------------
  function makeTex(w, h, drawFn) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function makeSignMat(title, sub, bg, fg = '#ffffff', accent = '#fbbf24', w = 512, h = 128) {
    const tex = makeTex(w, h, (g) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      if (accent) {
        g.fillStyle = accent;
        g.fillRect(0, h - 8, w, 8);
      }
      g.fillStyle = fg;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const titleSize = title.length > 18 ? 30 : title.length > 12 ? 38 : 44;
      g.font = `800 ${titleSize}px "Inter", "Segoe UI", sans-serif`;
      g.fillText(title, w / 2, sub ? h * 0.42 : h * 0.5);
      if (sub) {
        g.fillStyle = accent || '#e5e7eb';
        g.font = '600 15px "Inter", sans-serif';
        g.fillText(sub, w / 2, h * 0.77);
      }
    });
    return new THREE.MeshBasicMaterial({ map: tex });
  }

  // --------------------------------------------------------------------------
  // Shared PBR Materials & Reusable Geometries (batchStaticMeshesByMaterial)
  // --------------------------------------------------------------------------
  const M = {
    matteBlack: new THREE.MeshStandardMaterial({ color: '#16181d', roughness: 0.48, metalness: 0.25 }),
    charcoal: new THREE.MeshStandardMaterial({ color: '#2b2e35', roughness: 0.55, metalness: 0.18 }),
    satinWhite: new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.36, metalness: 0.06 }),
    glossWhite: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.16, metalness: 0.08 }),
    creamPlaster: new THREE.MeshStandardMaterial({ color: '#e6e2d8', roughness: 0.62, metalness: 0.04 }),
    warmOak: new THREE.MeshStandardMaterial({ color: '#b58d5e', roughness: 0.52, metalness: 0.05 }),
    darkWalnut: new THREE.MeshStandardMaterial({ color: '#4a3222', roughness: 0.56, metalness: 0.06 }),
    espressoWood: new THREE.MeshStandardMaterial({ color: '#2b1e16', roughness: 0.44, metalness: 0.12 }),
    brassGold: new THREE.MeshStandardMaterial({ color: '#cfa648', roughness: 0.28, metalness: 0.82 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#d4dae2', roughness: 0.18, metalness: 0.88 }),
    brushedSteel: new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.32, metalness: 0.76 }),
    glassClear: new THREE.MeshStandardMaterial({ color: '#e0f2fe', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.34 }),
    royalNavy: new THREE.MeshStandardMaterial({ color: '#232878', roughness: 0.42, metalness: 0.14 }),
    crimsonVelvet: new THREE.MeshStandardMaterial({ color: '#8c1d24', roughness: 0.86, metalness: 0.02 }),
    blushVelvet: new THREE.MeshStandardMaterial({ color: '#c48f96', roughness: 0.82, metalness: 0.02 }),
    chartreuse: new THREE.MeshStandardMaterial({ color: '#d4d925', roughness: 0.34, metalness: 0.08 }),
    sensodynePurple: new THREE.MeshStandardMaterial({ color: '#463980', roughness: 0.78, metalness: 0.04 }),
    nateskinBlue: new THREE.MeshStandardMaterial({ color: '#25368b', roughness: 0.36, metalness: 0.1 }),
    lumiYellow: new THREE.MeshStandardMaterial({ color: '#e9e19f', roughness: 0.42, metalness: 0.06 }),
    terracotta: new THREE.MeshStandardMaterial({ color: '#b94a3e', roughness: 0.54, metalness: 0.06 }),
    myTukarOrange: new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.4, metalness: 0.1 }),
    uobBlue: new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.38, metalness: 0.12 }),
    amBankRed: new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.36, metalness: 0.12 }),
    amBankYellow: new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.36, metalness: 0.1 }),
    foliageGreen: new THREE.MeshStandardMaterial({ color: '#2f6f3e', roughness: 0.72, metalness: 0.02 }),
    turfGreen: new THREE.MeshStandardMaterial({ color: '#4f8a2a', roughness: 0.92, metalness: 0.0 }),
    lavender: new THREE.MeshStandardMaterial({ color: '#7c72b8', roughness: 0.48, metalness: 0.06 }),
    burgundy: new THREE.MeshStandardMaterial({ color: '#5b1e2d', roughness: 0.5, metalness: 0.1 }),
    bamboo: new THREE.MeshStandardMaterial({ color: '#c29b58', roughness: 0.65, metalness: 0.02 }),
    pastelBlue: new THREE.MeshStandardMaterial({ color: '#93c5fd', roughness: 0.44, metalness: 0.06 }),
    pastelPink: new THREE.MeshStandardMaterial({ color: '#f9a8d4', roughness: 0.44, metalness: 0.06 }),
    hourglassCoral: new THREE.MeshStandardMaterial({ color: '#d94e34', roughness: 0.34, metalness: 0.12 }),
    warmLed: new THREE.MeshBasicMaterial({ color: '#fff3c4' }),
    coolLed: new THREE.MeshBasicMaterial({ color: '#e0f2fe' }),
    limeNeon: new THREE.MeshBasicMaterial({ color: '#84cc16' }),
    ketupatLime: new THREE.MeshStandardMaterial({ color: '#bef264', emissive: '#65a30d', emissiveIntensity: 0.35, roughness: 0.4 }),
    chocoDark: new THREE.MeshStandardMaterial({ color: '#3b1f14', roughness: 0.16, metalness: 0.12 }),
    chocoMilk: new THREE.MeshStandardMaterial({ color: '#7c4a2d', roughness: 0.18, metalness: 0.1 }),
    chocoWhite: new THREE.MeshStandardMaterial({ color: '#f5e9d3', roughness: 0.18, metalness: 0.08 }),
    carpetDark: new THREE.MeshStandardMaterial({ color: '#272a30', roughness: 0.92, metalness: 0.0 }),
    hazardYellow: new THREE.MeshBasicMaterial({ color: '#eab308' })
  };

  // Shared reusable geometries
  const G = {
    stanchionPost: new THREE.CylinderGeometry(0.025, 0.025, 0.92, 8),
    stanchionBase: new THREE.CylinderGeometry(0.14, 0.15, 0.04, 12),
    shrubBall: new THREE.DodecahedronGeometry(0.32, 1),
    stoolSeat: new THREE.CylinderGeometry(0.20, 0.20, 0.06, 12),
    tableTopSm: new THREE.CylinderGeometry(0.36, 0.36, 0.05, 14),
    tableStem: new THREE.CylinderGeometry(0.035, 0.045, 0.72, 8),
    ketupatOct: new THREE.OctahedronGeometry(0.24, 0),
    binBody: new THREE.CylinderGeometry(0.18, 0.18, 0.76, 12)
  };

  function mesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = true;
    return m;
  }

  function addStanchionRow(parent, pts, ropeMat = M.crimsonVelvet) {
    for (let i = 0; i < pts.length; i++) {
      const [px, pz] = pts[i];
      parent.add(mesh(G.stanchionBase, M.chrome, px, 0.02, pz));
      parent.add(mesh(G.stanchionPost, M.chrome, px, 0.46, pz));
      if (i < pts.length - 1) {
        const [nx, nz] = pts[i + 1];
        const dx = nx - px;
        const dz = nz - pz;
        const len = Math.hypot(dx, dz);
        const rope = mesh(new THREE.CylinderGeometry(0.018, 0.018, len, 6), ropeMat, (px + nx) / 2, 0.78, (pz + nz) / 2, 0, -Math.atan2(dz, dx), Math.PI / 2);
        parent.add(rope);
      }
    }
  }

  function addCafeSet(parent, x, z, chairMat = M.charcoal, topMat = M.darkWalnut) {
    parent.add(mesh(G.tableTopSm, topMat, x, 0.74, z));
    parent.add(mesh(G.tableStem, M.matteBlack, x, 0.37, z));
    parent.add(mesh(G.stanchionBase, M.matteBlack, x, 0.02, z));
    for (const s of [-0.52, 0.52]) {
      parent.add(mesh(new THREE.BoxGeometry(0.40, 0.06, 0.40), chairMat, x + s, 0.45, z));
      parent.add(mesh(new THREE.BoxGeometry(0.06, 0.44, 0.38), chairMat, x + s * 1.32, 0.67, z));
      parent.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 6), M.matteBlack, x + s, 0.22, z));
    }
  }

  function addDigitalTotem(floorIdx, x, z, rotY, isWhite, title, sub) {
    const fy = FLOORS[floorIdx].y;
    const tg = new THREE.Group();
    tg.position.set(x, fy, z);
    tg.rotation.y = rotY;
    const bodyMat = isWhite ? M.glossWhite : M.matteBlack;
    tg.add(mesh(new THREE.BoxGeometry(0.86, 0.08, 0.48), M.brushedSteel, 0, 0.04, 0));
    tg.add(mesh(new THREE.BoxGeometry(0.76, 2.08, 0.16), bodyMat, 0, 1.12, 0));
    const scrTex = makeTex(256, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#0f172a');
      gr.addColorStop(0.5, '#1e3a8a');
      gr.addColorStop(1, '#0f172a');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#38bdf8';
      g.fillRect(16, 18, w - 32, 6);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '800 22px "Inter", sans-serif';
      g.fillText('1 UTAMA', w / 2, 64);
      g.font = '700 17px "Inter", sans-serif';
      g.fillStyle = '#fde047';
      g.fillText(title, w / 2, 108);
      g.fillStyle = '#e2e8f0';
      g.font = '600 13px "Inter", sans-serif';
      g.fillText(sub, w / 2, 140);
      // Stylized mall directory map pills
      const labels = ['STORES', 'DINING', 'WAYFINDING', 'ONECARD', 'EVENTS'];
      labels.forEach((lb, idx) => {
        g.fillStyle = idx % 2 === 0 ? 'rgba(56,189,248,0.28)' : 'rgba(255,255,255,0.14)';
        g.fillRect(28, 184 + idx * 54, w - 56, 40);
        g.fillStyle = '#ffffff';
        g.font = '700 14px "Inter", sans-serif';
        g.fillText(lb, w / 2, 209 + idx * 54);
      });
    });
    const scrMat = new THREE.MeshBasicMaterial({ map: scrTex });
    tg.add(mesh(new THREE.PlaneGeometry(0.62, 1.44), scrMat, 0, 1.24, 0.085));
    tg.add(mesh(new THREE.PlaneGeometry(0.62, 1.44), scrMat, 0, 1.24, -0.085, 0, Math.PI, 0));
    group.add(tg);
    interactables.push({
      id: `fidelity-totem-${floorIdx}-${Math.round(x)}`,
      position: new THREE.Vector3(x, fy + 1.2, z),
      radius: 4.2,
      priority: 2,
      prompt: `[E] Use Digital Directory Totem (${title})`,
      actionType: 'open-directory'
    });
  }

  function addBenchPlanter(floorIdx, x, z, rotY = 0, len = 2.6, woodMat = M.darkWalnut) {
    const fy = FLOORS[floorIdx].y;
    const bg = new THREE.Group();
    bg.position.set(x, fy, z);
    bg.rotation.y = rotY;
    // White monolithic planter base + slatted wood seat
    bg.add(mesh(new THREE.BoxGeometry(len, 0.42, 0.92), M.satinWhite, 0, 0.21, 0));
    for (let s = -2; s <= 2; s++) {
      bg.add(mesh(new THREE.BoxGeometry(len - 0.14, 0.04, 0.12), woodMat, 0, 0.44, s * 0.16));
    }
    // End square white planter box + lush shrub
    const px = len / 2 + 0.44;
    bg.add(mesh(new THREE.BoxGeometry(0.76, 0.56, 0.92), M.satinWhite, px, 0.28, 0));
    bg.add(mesh(G.shrubBall, M.foliageGreen, px, 0.74, 0));
    bg.add(mesh(G.shrubBall, M.foliageGreen, px - 0.14, 0.68, 0.18));
    bg.add(mesh(G.shrubBall, M.foliageGreen, px + 0.14, 0.70, -0.16));
    // Brushed stainless cylindrical bin on opposite end
    bg.add(mesh(G.binBody, M.brushedSteel, -len / 2 - 0.36, 0.38, 0));
    group.add(bg);
  }

  function registerKiosk(id, name, lot, sub, floorIdx, x, z) {
    const lotKey = typeof lot === 'string' ? lot.trim().toUpperCase() : '';
    const hasExisting = interactables.some((item) => {
      if (!item || item.actionType !== 'visit-kiosk' || !item.kiosk) return false;
      if (item.kiosk.floor !== floorIdx) return false;
      const dist = Math.hypot((item.kiosk.x ?? 0) - x, (item.kiosk.z ?? 0) - z);
      const sameLot = Boolean(
        lotKey && typeof item.kiosk.lot === 'string' && item.kiosk.lot.trim().toUpperCase() === lotKey
      );
      return (sameLot && dist < 5.5) || dist < 1.5;
    });
    if (hasExisting) return;
    interactables.push({
      id: `fidelity-kiosk-${id}`,
      position: new THREE.Vector3(x, FLOORS[floorIdx].y + 1.35, z),
      radius: 4.8,
      priority: 2,
      prompt: `[E] Visit ${name} (${lot}) — ${sub}`,
      actionType: 'visit-kiosk',
      kiosk: { id, lot, name, sub, floor: floorIdx, x, z }
    });
  }

  // ==========================================================================
  // FLOOR 0 — LG (y = 0.0)
  // ==========================================================================
  {
    const fy = FLOORS[0].y;

    // 1) LG Old Wing West — COCONUT SHAKE White Tubular Kiosk + Bungkus Seating
    // Adjacent to k-bungkus (x=-88.0, z=2.5) at x=-80.5, z=2.5
    const csG = new THREE.Group();
    csG.position.set(-80.5, fy, 2.5);
    csG.add(mesh(new THREE.BoxGeometry(3.2, 0.96, 1.8), M.satinWhite, 0, 0.48, 0));
    csG.add(mesh(new THREE.BoxGeometry(3.3, 0.07, 1.9), M.warmOak, 0, 0.99, 0));
    for (const px of [-1.45, 1.45]) {
      for (const pz of [-0.78, 0.78]) {
        csG.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.55, 8), M.satinWhite, px, 1.28, pz));
      }
    }
    const csSign = makeSignMat('COCONUT SHAKE', 'FRESH BLENDED • OLD WING LG', '#0f172a', '#86efac', '#22c55e');
    csG.add(mesh(new THREE.BoxGeometry(3.1, 0.48, 0.16), [M.satinWhite, M.satinWhite, M.satinWhite, M.warmLed, csSign, csSign], 0, 2.58, 0.78));
    // Café tables tucked beside Bungkus/Coconut Shake
    addCafeSet(csG, -3.4, 2.4, M.charcoal, M.darkWalnut);
    addCafeSet(csG, 0.0, 2.4, M.charcoal, M.darkWalnut);
    group.add(csG);
    registerKiosk('lg-coconut-shake', 'COCONUT SHAKE', 'LGK108A', 'Fresh Blended Coconut Shakes', 0, -80.5, 2.5);

    // 2) LG New Wing — Mirrored-Stainless Digital Promo Totem (x=18.0, z=0.0)
    addDigitalTotem(0, 18.0, 0.0, Math.PI / 2, false, 'SHOP & UNBOX', 'SURPRISE REWARDS • LG');

    // 3) LG Oval Atrium — MAZDA MX-5 35th Anniversary Roadshow Peripheral Walls & Tables
    // Strictly outside existing central turntable (x=138, z=0, r=7.0) and clear of oval lifts (x=160.2)
    const mzG = new THREE.Group();
    mzG.position.set(138, fy, 0);
    // West Heritage Wall (x = -13.5 => world x = 124.5)
    const heritageTex = makeTex(512, 256, (g, w, h) => {
      g.fillStyle = '#111318';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#991b1b';
      g.fillRect(0, 0, w, 12);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '800 28px "Inter", sans-serif';
      g.fillText('MAZDA MX-5', w / 2, 58);
      g.fillStyle = '#facc15';
      g.font = '700 18px "Inter", sans-serif';
      g.fillText('35 YEARS OF ROADSTER SPIRIT', w / 2, 96);
      const gens = ['NA 1989', 'NB 1998', 'NC 2005', 'ND 2015–2025'];
      gens.forEach((gn, idx) => {
        const bx = 34 + idx * 116;
        g.fillStyle = '#1e293b';
        g.fillRect(bx, 134, 100, 82);
        g.strokeStyle = '#64748b';
        g.strokeRect(bx, 134, 100, 82);
        g.fillStyle = '#ffffff';
        g.font = '700 13px "Inter", sans-serif';
        g.fillText(gn, bx + 50, 180);
      });
    });
    const heritageMat = new THREE.MeshBasicMaterial({ map: heritageTex });
    mzG.add(mesh(new THREE.BoxGeometry(0.32, 3.1, 6.2), [heritageMat, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack], -13.5, 1.55, 0));

    // East 35th Anniversary Display Wall (x = +12.5 => world x = 150.5)
    const annivSign = makeSignMat('35TH ANNIVERSARY EDITION', 'MAZDA ROADSHOW • LG OVAL ATRIUM', '#111318', '#ffffff', '#dc2626', 512, 256);
    mzG.add(mesh(new THREE.BoxGeometry(0.32, 3.1, 5.8), [M.matteBlack, annivSign, M.matteBlack, M.matteBlack, M.matteBlack, M.matteBlack], 12.5, 1.55, 0));

    // Freestanding glowing white 3D "MX-5" plinth sign at South perimeter (z=+9.6)
    const mxSign = makeSignMat('MX-5', '35TH ANNIVERSARY', '#18181b', '#ffffff', '#ef4444', 256, 128);
    mzG.add(mesh(new THREE.BoxGeometry(3.2, 0.24, 0.72), M.matteBlack, 0, 0.12, 9.6));
    mzG.add(mesh(new THREE.BoxGeometry(2.8, 1.05, 0.18), [M.glossWhite, M.glossWhite, M.glossWhite, M.glossWhite, mxSign, mxSign], 0, 0.76, 9.6));

    // Yellow-top consultation tables with grey chairs
    addCafeSet(mzG, -8.0, 8.6, M.charcoal, M.amBankYellow);
    addCafeSet(mzG, 8.0, -8.6, M.charcoal, M.amBankYellow);
    group.add(mzG);
    registerKiosk('lg-mazda-roadshow', 'MAZDA MX-5 35TH ANNIVERSARY', 'LG-OVAL', 'Multi-Car Heritage Roadshow & Consultation Booths', 0, 125.0, 0);
  }

  // ==========================================================================
  // FLOOR 1 — G / GROUND FLOOR (y = 6.0)
  // ==========================================================================
  {
    const fy = FLOORS[1].y;

    // 4) GF Old Wing East — GOKUGOKU Chartreuse Juice Kiosk (x=-37.0, z=13.5, opposite Nadeje)
    const gkG = new THREE.Group();
    gkG.position.set(-37.0, fy, 13.5);
    // Curved chartreuse counter wrapping backlit lime-green bubble vitrine column
    gkG.add(mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.96, 20, 1, false, -Math.PI * 0.55, Math.PI * 1.1), M.chartreuse, 0, 0.48, 0));
    gkG.add(mesh(new THREE.CylinderGeometry(1.82, 1.82, 0.06, 20, 1, false, -Math.PI * 0.55, Math.PI * 1.1), M.glossWhite, 0, 0.99, 0));
    gkG.add(mesh(new THREE.BoxGeometry(3.5, 0.96, 1.15), M.chartreuse, 0, 0.48, -0.55));
    gkG.add(mesh(new THREE.BoxGeometry(3.6, 0.06, 1.22), M.glossWhite, 0, 0.99, -0.55));
    // Glowing lime-green bubble-orb backlit column vitrine
    const bubbleTex = makeTex(256, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#84cc16');
      gr.addColorStop(0.5, '#4ade80');
      gr.addColorStop(1, '#16a34a');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.32)';
      for (let r = 0; r < 14; r++) {
        for (let c = 0; c < 6; c++) {
          g.beginPath();
          g.arc(22 + c * 42 + (r % 2) * 18, 22 + r * 36, 14, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '900 28px "Inter", sans-serif';
      g.fillText('GOKUGOKU', w / 2, h * 0.46);
      g.font = '700 16px "Inter", sans-serif';
      g.fillText('WATERMELON SODA', w / 2, h * 0.54);
    });
    gokuPulseMat = new THREE.MeshStandardMaterial({
      map: bubbleTex,
      emissive: '#4ade80',
      emissiveIntensity: 0.45,
      roughness: 0.25
    });
    const vitrine = mesh(new THREE.BoxGeometry(1.18, 3.6, 1.18), gokuPulseMat, 0, 1.8, -0.75);
    gkG.add(vitrine);
    // Raya Discount & Watermelon Soda posters on counter front
    const gokuPoster = makeSignMat('THE RAYA DISCOUNT 15% OFF', 'GOKUGOKU • WATERMELON SODA', '#f43f5e', '#ffffff', '#fde047', 256, 256);
    gkG.add(mesh(new THREE.PlaneGeometry(0.92, 0.78), gokuPoster, 0, 0.52, 1.77));
    // Suspended twin circular brushed-chrome ring track lights overhead
    const ring1 = mesh(new THREE.TorusGeometry(1.35, 0.045, 8, 28), M.chrome, 0, 3.35, 0.2, Math.PI / 2, 0, 0);
    const ring2 = mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 24), M.chrome, 0.6, 3.15, 0.5, Math.PI / 2, 0, 0);
    gkG.add(ring1, ring2);
    group.add(gkG);
    registerKiosk('gf-gokugoku', 'GOKUGOKU JUICE BAR', 'GK101A', 'Chartreuse Juice Counter & Watermelon Soda', 1, -37.0, 13.5);

    // 5) GF Old Wing East — NADEJE PATISSERIE Crimson Velvet Lounge Extension
    // Positioned directly beside k-nadeje (x=-37.0, z=-13.5) at x=-31.8, z=-13.5
    const njG = new THREE.Group();
    njG.position.set(-31.8, fy, -13.5);
    njG.add(mesh(new THREE.BoxGeometry(4.4, 0.03, 3.4), M.carpetDark, 0, 0.015, 0));
    // Royal-blue gold-moulded column panel + navy café awning
    njG.add(mesh(new THREE.BoxGeometry(0.95, 3.4, 0.95), M.royalNavy, -1.65, 1.7, -1.1));
    njG.add(mesh(new THREE.BoxGeometry(1.00, 0.06, 1.00), M.brassGold, -1.65, 2.75, -1.1));
    njG.add(mesh(new THREE.BoxGeometry(1.00, 0.06, 1.00), M.brassGold, -1.65, 0.55, -1.1));
    njG.add(mesh(new THREE.BoxGeometry(2.6, 0.08, 1.25), M.royalNavy, -0.2, 2.55, -1.15, 0.32, 0, 0));
    // Crimson-red velvet armchairs & blush velvet cylindrical ottomans
    for (const ax of [-0.95, 0.55, 1.55]) {
      njG.add(mesh(new THREE.BoxGeometry(0.68, 0.36, 0.64), M.crimsonVelvet, ax, 0.24, -0.45));
      njG.add(mesh(new THREE.BoxGeometry(0.68, 0.48, 0.14), M.crimsonVelvet, ax, 0.56, -0.72));
      njG.add(mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 12), M.blushVelvet, ax, 0.19, 0.52));
    }
    // Chrome stanchions + red velvet ropes + customer-only sign
    addStanchionRow(njG, [[-2.05, 1.45], [-0.65, 1.45], [0.75, 1.45], [2.05, 1.45]], M.crimsonVelvet);
    const njSign = makeSignMat('NADEJE CUSTOMERS ONLY', 'VELVET LOUNGE • MILLE CRÊPE', '#ffffff', '#1e1b4b', '#25267a', 256, 128);
    njG.add(mesh(new THREE.BoxGeometry(0.62, 0.42, 0.04), njSign, -0.65, 1.15, 1.45));
    group.add(njG);

    // 6) GF Old Wing Centre Court — SENSODYNE World Oral Health Day Consultation Pods
    // Flanking existing stageGroup (x=-74, z=0, r=9.65) cleanly at x=-61.0 and x=-87.0
    for (const [sideX, podNum, rotY] of [[-60.8, '1  •  2', -Math.PI / 2], [-87.2, '3  •  4', Math.PI / 2]]) {
      const spG = new THREE.Group();
      spG.position.set(sideX, fy, 0);
      spG.rotation.y = rotY;
      // Royal-purple activation carpet
      spG.add(mesh(new THREE.BoxGeometry(7.2, 0.03, 3.6), M.sensodynePurple, 0, 0.015, 0));
      // White curved-top consultation pod housing with purple fascia
      spG.add(mesh(new THREE.BoxGeometry(6.2, 2.35, 1.85), M.glossWhite, 0, 1.18, -0.55));
      const senHead = makeSignMat('SENSODYNE • ORAL HEALTH CHECK', `CONSULTATION BOOTHS ${podNum} • WORLD ORAL HEALTH DAY`, '#463980', '#ffffff', '#38bdf8');
      spG.add(mesh(new THREE.BoxGeometry(6.3, 0.56, 1.92), [M.sensodynePurple, M.sensodynePurple, M.sensodynePurple, M.coolLed, senHead, senHead], 0, 2.58, -0.55));
      // Two arched blue-trimmed doorway bays with dark privacy curtains
      for (const bx of [-1.55, 1.55]) {
        spG.add(mesh(new THREE.BoxGeometry(1.15, 1.95, 0.08), M.matteBlack, bx, 0.98, 0.39));
        spG.add(mesh(new THREE.TorusGeometry(0.58, 0.055, 8, 16, Math.PI), M.sensodynePurple, bx, 1.85, 0.42));
      }
      // Row of 4 white slipcovered banquet chairs facing stage
      for (let ch = 0; ch < 4; ch++) {
        const cx = -2.25 + ch * 1.5;
        spG.add(mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), M.satinWhite, cx, 0.23, 1.15));
        spG.add(mesh(new THREE.BoxGeometry(0.46, 0.44, 0.08), M.satinWhite, cx, 0.66, 1.35));
      }
      group.add(spG);
    }
    registerKiosk('gf-sensodyne', 'SENSODYNE ORAL HEALTH PAVILION', 'GF-CC', 'World Oral Health Day Free Checkup Pods', 1, -60.8, 0);

    // 7) GF LUXE G — Maison Margiela REPLICA White Pavilion + Sculptural Pebble Seating Pods
    // Clear of k-luxe-pop (x=84, z=0) -> REPLICA at x=75.2, z=0; Pebbles at x=93.2 & x=100.5
    const repG = new THREE.Group();
    repG.position.set(75.2, fy, 0);
    repG.add(mesh(new THREE.BoxGeometry(4.2, 0.08, 3.0), M.glossWhite, 0, 0.04, 0));
    repG.add(mesh(new THREE.BoxGeometry(3.2, 0.96, 1.3), M.glossWhite, 0, 0.52, 0));
    for (const px of [-1.55, 1.55]) {
      for (const pz of [-0.95, 0.95]) {
        repG.add(mesh(new THREE.BoxGeometry(0.08, 2.7, 0.08), M.satinWhite, px, 1.38, pz));
      }
    }
    const repSign = makeSignMat('MAISON MARGIELA • REPLICA', 'PARIS • KEDAI PRODUK WANGIAN', '#f8fafc', '#111827', '#94a3b8');
    repG.add(mesh(new THREE.BoxGeometry(3.5, 0.52, 2.2), [repSign, repSign, M.glossWhite, M.coolLed, repSign, repSign], 0, 2.95, 0));
    group.add(repG);
    registerKiosk('gf-replica', 'MAISON MARGIELA REPLICA', 'GF-LUXE-W', 'All-White Minimalist Fragrance Pavilion', 1, 75.2, 0);

    // Sculptural Glossy White & Black Pebble Seating Pods with integrated white foliage planters
    for (const [px, pz, mat] of [[93.0, 0.0, M.glossWhite], [99.8, 0.0, M.matteBlack]]) {
      const pbG = new THREE.Group();
      pbG.position.set(px, fy, pz);
      const pod = mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.46, 18), mat, 0, 0.23, 0);
      pod.scale.set(1.45, 1.0, 0.85);
      pbG.add(pod);
      pbG.add(mesh(new THREE.CylinderGeometry(0.44, 0.36, 1.05, 14), M.glossWhite, 0.85, 0.52, 0));
      pbG.add(mesh(G.shrubBall, M.foliageGreen, 0.85, 1.24, 0));
      pbG.add(mesh(G.shrubBall, M.foliageGreen, 0.68, 1.16, 0.18));
      group.add(pbG);
    }

    // 8) GF 1UE West — POP MART ROBO SHOP Undulating Rainbow Ribbon Wall & Neon Signs
    // Behind k-popmart-robo (x=-176.0, z=9.5) at z=11.6 facing -z
    const pmG = new THREE.Group();
    pmG.position.set(-176.0, fy, 11.6);
    const rainbowCols = ['#1e3a8a', '#0284c7', '#0d9488', '#16a34a', '#eab308', '#f97316', '#dc2626'];
    const rainbowMats = rainbowCols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.08 }));
    for (let i = 0; i < 28; i++) {
      const sx = -4.2 + i * 0.31;
      const waveZ = Math.sin(i * 0.45) * 0.24;
      pmG.add(mesh(new THREE.BoxGeometry(0.16, 3.6, 0.22), rainbowMats[Math.floor(i / 4) % rainbowMats.length], sx, 1.8, waveZ));
    }
    popNeonMat = new THREE.MeshBasicMaterial({ color: '#e879f9' });
    const helloSign = makeSignMat('hello  ★  POP MART', '1UE ROBO SHOP', '#2e1065', '#ffffff', '#facc15', 256, 96);
    pmG.add(mesh(new THREE.BoxGeometry(1.75, 0.68, 0.12), [popNeonMat, popNeonMat, popNeonMat, popNeonMat, helloSign, helloSign], -0.4, 3.15, -0.25));
    pmG.add(mesh(new THREE.TorusGeometry(0.32, 0.04, 8, 18), popNeonMat, -2.15, 3.15, -0.25));
    group.add(pmG);

    // 9) GF 1UE Central Hub — Busking Point, Paired Walnut Benches & Security Podium
    const bkG = new THREE.Group();
    bkG.position.set(-150.5, fy, -11.5);
    const buskSign = makeSignMat('BUSKING POINT', 'LIVE MUSIC • 1UE HUB', '#6b21a8', '#ffffff', '#facc15', 256, 128);
    bkG.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), M.matteBlack, -1.2, 0.78, 0));
    bkG.add(mesh(new THREE.BoxGeometry(0.76, 0.48, 0.06), buskSign, -1.2, 1.65, 0));
    // Keyboard stand + amp
    bkG.add(mesh(new THREE.BoxGeometry(1.15, 0.10, 0.36), M.matteBlack, 0.2, 0.82, 0));
    bkG.add(mesh(new THREE.BoxGeometry(1.08, 0.03, 0.24), M.glossWhite, 0.2, 0.88, 0.04));
    bkG.add(mesh(new THREE.BoxGeometry(0.06, 0.82, 0.32), M.matteBlack, -0.25, 0.41, 0));
    bkG.add(mesh(new THREE.BoxGeometry(0.06, 0.82, 0.32), M.matteBlack, 0.65, 0.41, 0));
    bkG.add(mesh(new THREE.BoxGeometry(0.46, 0.52, 0.36), M.charcoal, 1.15, 0.26, 0.1));
    group.add(bkG);

    addBenchPlanter(1, -152.5, 14.5, 0, 2.8, M.darkWalnut);
    addDigitalTotem(1, -156.5, -10.5, 0, false, '1 UTAMA E', 'DIRECTORY • MRT PINTU B');

    // Matte-black security/concierge podium near MRT stairs
    const secG = new THREE.Group();
    secG.position.set(-178.0, fy, -11.5);
    secG.add(mesh(new THREE.BoxGeometry(1.25, 1.04, 0.68), M.matteBlack, 0, 0.52, 0));
    secG.add(mesh(new THREE.BoxGeometry(1.32, 0.06, 0.74), M.warmOak, 0, 1.07, 0));
    secG.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.56, 10), M.amBankRed, 0.82, 0.28, 0));
    group.add(secG);

    // 10) GF Rainforest — Arboretum Eco-Board & Treetop Adventure Bamboo Ticketing Hut
    const arbG = new THREE.Group();
    arbG.position.set(18.0, fy, 14.5);
    const arbSign = makeSignMat('ARBORETUM 1 UTAMA', 'ENDANGERED RAINFOREST TREES • BELIAN • CHENGAL', '#14532d', '#ffffff', '#86efac', 512, 256);
    arbG.add(mesh(new THREE.BoxGeometry(1.65, 1.85, 0.14), [M.brushedSteel, M.brushedSteel, M.brushedSteel, M.brushedSteel, arbSign, arbSign], 0, 1.08, 0));
    arbG.add(mesh(new THREE.BoxGeometry(1.75, 0.12, 0.42), M.brushedSteel, 0, 0.06, 0));
    group.add(arbG);

    const ttG = new THREE.Group();
    ttG.position.set(57.5, fy, -10.0);
    ttG.add(mesh(new THREE.BoxGeometry(3.4, 0.98, 1.75), M.creamPlaster, 0, 0.49, 0));
    ttG.add(mesh(new THREE.BoxGeometry(3.5, 0.08, 1.85), M.warmOak, 0, 1.02, 0));
    for (const bx of [-1.62, 1.62]) {
      for (const bz of [-0.78, 0.78]) {
        ttG.add(mesh(new THREE.CylinderGeometry(0.065, 0.075, 2.75, 8), M.bamboo, bx, 1.38, bz));
      }
    }
    ttG.add(mesh(new THREE.BoxGeometry(3.7, 0.12, 2.15), M.bamboo, 0, 2.78, 0, 0.16, 0, 0));
    const ttSign = makeSignMat('TREETOP ADVENTURE', '1FIT / CLASSPASS CHECK-IN • G353', '#3f2e1e', '#bef264', '#65a30d');
    ttG.add(mesh(new THREE.BoxGeometry(3.3, 0.52, 0.14), [M.darkWalnut, M.darkWalnut, M.darkWalnut, M.darkWalnut, ttSign, ttSign], 0, 2.48, 0.82));
    group.add(ttG);
    registerKiosk('gf-treetop', 'TREETOP ADVENTURE', 'G353', 'Rustic Bamboo Rainforest Ticketing Hut', 1, 57.5, -10.0);
  }

  // ==========================================================================
  // FLOOR 2 — 1F (y = 12.0)
  // ==========================================================================
  {
    const fy = FLOORS[2].y;

    // 11) 1F Old Wing Centre Court North — SALON DU CHOCOLAT Island Café Pavilion
    // x=-74.0, z=-15.5 (north of centreCourtVoid z=-10.5..10.5)
    const scG = new THREE.Group();
    scG.position.set(-74.0, fy, -15.5);
    // Warm wood floor deck extending right for café tables
    scG.add(mesh(new THREE.BoxGeometry(9.6, 0.05, 4.2), M.warmOak, 1.6, 0.025, 0));
    // Espresso-brown counter body with gold base & top trim
    scG.add(mesh(new THREE.BoxGeometry(5.2, 1.02, 2.1), M.espressoWood, -1.0, 0.54, 0));
    scG.add(mesh(new THREE.BoxGeometry(5.28, 0.08, 2.18), M.brassGold, -1.0, 0.08, 0));
    scG.add(mesh(new THREE.BoxGeometry(5.28, 0.06, 2.18), M.brassGold, -1.0, 1.08, 0));
    // 4 gold-framed dessert photo lightboxes on counter front
    const dessertLabels = ['CROWN CREPE', 'BELGIAN WAFFLE', 'CHOCO FONDUE', 'MOLTEN CAKE'];
    dessertLabels.forEach((dl, idx) => {
      const lx = -2.85 + idx * 1.24;
      const dMat = makeSignMat(dl, 'SALON DU CHOCOLAT', '#fef3c7', '#451a03', '#cfa648', 256, 192);
      scG.add(mesh(new THREE.BoxGeometry(1.06, 0.72, 0.05), M.brassGold, lx, 0.56, 1.06));
      scG.add(mesh(new THREE.PlaneGeometry(0.96, 0.62), dMat, lx, 0.56, 1.09));
    });
    // 3 Tall Clear Cylindrical Glass Domes with Dark, Milk & White Tiered Chocolate Fountains
    const fMats = [M.chocoDark, M.chocoMilk, M.chocoWhite];
    fMats.forEach((fm, idx) => {
      const fx = -1.75 + idx * 0.85;
      scG.add(mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.25, 16), M.glassClear, fx, 1.72, 0.25));
      scG.add(mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.18, 14), M.chrome, fx, 1.18, 0.25));
      for (let tier = 0; tier < 3; tier++) {
        const r = 0.22 - tier * 0.05;
        const ring = mesh(new THREE.CylinderGeometry(r * 0.75, r, 0.24, 14), fm, fx, 1.38 + tier * 0.24, 0.25);
        scG.add(ring);
        if (tier === 1) {
          animatedObjects.push(ring);
          chocoRings.push(ring);
        }
      }
    });
    // 4 corner posts + Espresso & Gold canopy with circular maroon emblem
    for (const px of [-3.48, 1.48]) {
      for (const pz of [-0.95, 0.95]) {
        scG.add(mesh(new THREE.BoxGeometry(0.11, 2.75, 0.11), M.espressoWood, px, 1.42, pz));
      }
    }
    const scSign = makeSignMat('SALON DU CHOCOLAT', 'BELGIAN CHOCOLATE FOUNTAINS & CAFÉ', '#2b1e16', '#e5c158', '#cfa648');
    scG.add(mesh(new THREE.BoxGeometry(5.35, 0.56, 2.15), [M.espressoWood, M.espressoWood, M.espressoWood, M.warmLed, scSign, scSign], -1.0, 2.86, 0));
    scG.add(mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 18), M.burgundy, -3.15, 2.92, 1.09, Math.PI / 2, 0, 0));
    // Adjacent open café seating tables
    addCafeSet(scG, 3.0, -0.7, M.charcoal, M.espressoWood);
    addCafeSet(scG, 5.0, -0.7, M.charcoal, M.espressoWood);
    addCafeSet(scG, 3.0, 0.9, M.charcoal, M.espressoWood);
    addCafeSet(scG, 5.0, 0.9, M.charcoal, M.espressoWood);
    group.add(scG);
    registerKiosk('1f-salon-chocolat', 'SALON DU CHOCOLAT', 'FK106', '3-Fountain Belgian Chocolate Island Café', 2, -74.0, -15.5);

    // 12) 1F Old Wing West-South — Aidilfitri Raya Bersama HONOR Seasonal Stage
    // x=-96.5, z=15.0 (south of centreCourtVoid z<=10.5, east of ow-west escalators)
    const hnG = new THREE.Group();
    hnG.position.set(-96.5, fy, 15.0);
    hnG.rotation.y = Math.PI;
    hnG.add(mesh(new THREE.BoxGeometry(6.8, 0.24, 2.6), M.darkWalnut, 0, 0.12, 0));
    const honorBgTex = makeTex(512, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#4f7a88');
      gr.addColorStop(0.5, '#7ba2ad');
      gr.addColorStop(1, '#3b5c6e');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      // Decorative batik arch border
      g.strokeStyle = '#d97706';
      g.lineWidth = 6;
      g.beginPath();
      g.arc(w / 2, h * 0.72, 118, Math.PI, 0);
      g.stroke();
      g.fillStyle = '#1e3a4c';
      g.textAlign = 'center';
      g.font = 'italic 700 32px "Georgia", serif';
      g.fillText('Aidilfitri', w / 2, 92);
      g.font = '600 18px "Georgia", serif';
      g.fillText('Raya Bersama', w / 2, 126);
      g.fillStyle = '#ffffff';
      g.font = '900 36px "Inter", sans-serif';
      g.fillText('HONOR', w / 2, 172);
    });
    const honorBgMat = new THREE.MeshBasicMaterial({ map: honorBgTex });
    hnG.add(mesh(new THREE.BoxGeometry(6.2, 2.75, 0.18), [M.charcoal, M.charcoal, M.charcoal, M.charcoal, honorBgMat, honorBgMat], 0, 1.62, -0.95));
    // Glowing white 3D HONOR floor letters box
    const honorLed = makeSignMat('H  O  N  O  R', '', '#1e293b', '#ffffff', null, 512, 128);
    hnG.add(mesh(new THREE.BoxGeometry(3.4, 0.68, 0.22), [M.glossWhite, M.glossWhite, M.glossWhite, M.glossWhite, honorLed, honorLed], 0, 0.58, 0.15));
    // White phone display pedestals
    for (const px of [-2.25, 2.25]) {
      hnG.add(mesh(new THREE.BoxGeometry(0.52, 1.15, 0.52), M.glossWhite, px, 0.82, 0.2));
      hnG.add(mesh(new THREE.BoxGeometry(0.18, 0.30, 0.04), M.matteBlack, px, 1.54, 0.2, -0.25, 0, 0));
    }
    // 6 Hanging lime-yellow diamond ketupat lanterns (gently animated!)
    for (let k = 0; k < 6; k++) {
      const kx = -2.75 + k * 1.1;
      const ket = mesh(G.ketupatOct, M.ketupatLime, kx, 3.18, 0.35);
      ket.scale.set(0.85, 1.15, 0.55);
      hnG.add(ket);
      animatedObjects.push(ket);
      ketupatLanterns.push({ mesh: ket, baseY: 3.18, phase: k * 0.9 });
    }
    addStanchionRow(hnG, [[-3.5, 1.45], [-1.75, 1.45], [0, 1.45], [1.75, 1.45], [3.5, 1.45]], M.crimsonVelvet);
    group.add(hnG);
    registerKiosk('1f-honor-raya', 'AIDILFITRI RAYA BERSAMA HONOR', '1F-OW-W', 'Seasonal Batik & Ketupat Smartphone Pop-Up Stage', 2, -96.5, 15.0);

    // 13) 1F 1UE Link — BOX HUNT (FK102), FARM FRESH / MILKBAR (FK109) & MEMORI Vanity Mirror
    // BOX HUNT at x=-137.0, z=-11.5
    const bhG = new THREE.Group();
    bhG.position.set(-137.0, fy, -11.5);
    bhG.add(mesh(new THREE.BoxGeometry(3.8, 0.92, 1.65), M.glossWhite, 0, 0.46, 0));
    for (let sh = 0; sh < 3; sh++) {
      bhG.add(mesh(new THREE.BoxGeometry(3.5, 0.05, 0.48), M.glossWhite, 0, 1.18 + sh * 0.38, -0.45));
      bhG.add(mesh(new THREE.BoxGeometry(3.4, 0.03, 0.08), M.coolLed, 0, 1.15 + sh * 0.38, -0.24));
      for (let bx = 0; bx < 7; bx++) {
        const colMat = [M.pastelPink, M.pastelBlue, M.amBankYellow, M.lavender, M.terracotta][(sh + bx) % 5];
        bhG.add(mesh(new THREE.BoxGeometry(0.32, 0.26, 0.24), colMat, -1.42 + bx * 0.47, 1.33 + sh * 0.38, -0.45));
      }
    }
    const bhSign = makeSignMat('BOX HUNT', 'FK102 • BLIND-BOX COLLECTIBLES', '#111317', '#ffffff', '#38bdf8');
    bhG.add(mesh(new THREE.BoxGeometry(3.9, 0.48, 0.22), [M.matteBlack, M.matteBlack, M.matteBlack, M.coolLed, bhSign, bhSign], 0, 2.65, -0.45));
    group.add(bhG);
    registerKiosk('1f-boxhunt', 'BOX HUNT', 'FK102', 'Tiered LED Blind-Box & Collectibles Kiosk', 2, -137.0, -11.5);

    // FARM FRESH / MILKBAR at x=-137.0, z=11.5
    const ffG = new THREE.Group();
    ffG.position.set(-137.0, fy, 11.5);
    ffG.rotation.y = Math.PI;
    ffG.add(mesh(new THREE.BoxGeometry(4.4, 0.96, 1.9), M.satinWhite, 0, 0.48, 0));
    for (let sl = -8; sl <= 8; sl++) {
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 0.62, 0.05), M.warmOak, sl * 0.25, 0.34, 0.97));
    }
    // White gabled house-frame arches
    for (const gx of [-1.95, 0, 1.95]) {
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), M.glossWhite, gx, 1.15, 0.92));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), M.glossWhite, gx, 1.15, -0.92));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), M.glossWhite, gx, 2.68, 0.46, 0.72, 0, 0));
      ffG.add(mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), M.glossWhite, gx, 2.68, -0.46, -0.72, 0, 0));
    }
    // Terracotta-red wood-slat bench seating alongside
    ffG.add(mesh(new THREE.BoxGeometry(2.6, 0.46, 0.62), M.terracotta, 3.6, 0.23, 0.35));
    addCafeSet(ffG, 3.6, -0.65, M.charcoal, M.matteBlack);
    const ffSign = makeSignMat('FARM FRESH MILKBAR', 'FRESHNESS STRAIGHT FROM OUR FARM • FK109', '#14532d', '#ffffff', '#bef264');
    ffG.add(mesh(new THREE.BoxGeometry(4.1, 0.48, 0.16), [M.satinWhite, M.satinWhite, M.satinWhite, M.warmLed, ffSign, ffSign], 0, 2.42, 0.92));
    group.add(ffG);
    registerKiosk('1f-farmfresh', 'FARM FRESH MILKBAR', 'FK109', 'Gabled House-Frame Dairy Café & Terracotta Bench', 2, -137.0, 11.5);

    // MEMORI Lavender Hollywood-Bulb Vanity Mirror beside k-memori (x=-148.5, z=-7.5)
    const mvG = new THREE.Group();
    mvG.position.set(-145.6, fy, -7.5);
    mvG.add(mesh(new THREE.BoxGeometry(1.45, 2.35, 0.16), M.lavender, 0, 1.18, 0));
    mvG.add(mesh(new THREE.BoxGeometry(1.15, 0.72, 0.42), M.burgundy, 0, 0.36, 0.25));
    mvG.add(mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 16), M.chrome, 0, 1.38, 0.10, Math.PI / 2, 0, 0));
    group.add(mvG);

    // 14) 1F Promenade West — VANZO Luxury Car-Diffuser Pavilion (x=-22.5, z=-6.2)
    const vzG = new THREE.Group();
    vzG.position.set(-22.5, fy, -6.2);
    vzG.add(mesh(new THREE.BoxGeometry(3.8, 0.08, 2.2), M.matteBlack, 0, 0.04, 0));
    vzG.add(mesh(new THREE.BoxGeometry(3.1, 0.94, 1.25), M.matteBlack, 0, 0.51, 0));
    vzG.add(mesh(new THREE.BoxGeometry(3.2, 0.07, 1.32), M.glossWhite, 0, 1.01, 0));
    for (const px of [-1.72, 1.72]) {
      for (const pz of [-0.95, 0.95]) {
        vzG.add(mesh(new THREE.BoxGeometry(0.08, 2.65, 0.08), M.brassGold, px, 1.36, pz));
      }
    }
    const vzSign = makeSignMat('VANZO', 'SMART CAR DIFFUSER • LUXURY FRAGRANCE', '#111317', '#ffffff', '#cfa648');
    vzG.add(mesh(new THREE.BoxGeometry(3.75, 0.52, 2.15), [vzSign, vzSign, M.matteBlack, M.warmLed, vzSign, vzSign], 0, 2.92, 0));
    group.add(vzG);
    registerKiosk('1f-vanzo', 'VANZO FRAGRANCE', 'FK9', 'Black & Gold Smart Car Diffuser Pavilion', 2, -22.5, -6.2);

    // 15) 1F Highstreet Mid — NATESKIN. & LUMI Beauty Kiosks (x=76.5 & x=84.5, z=12.2)
    const nsG = new THREE.Group();
    nsG.position.set(76.5, fy, 12.2);
    nsG.rotation.y = Math.PI;
    nsG.add(mesh(new THREE.BoxGeometry(4.0, 0.06, 2.2), M.brushedSteel, 0, 0.03, 0));
    nsG.add(mesh(new THREE.BoxGeometry(3.3, 0.96, 1.4), M.nateskinBlue, 0, 0.51, 0));
    nsG.add(mesh(new THREE.BoxGeometry(3.36, 0.06, 1.46), M.glossWhite, 0, 1.02, 0));
    const nsSign = makeSignMat('Nateskin.', 'SKINCARE • 1F HIGHSTREET', '#25368b', '#ffffff', '#93c5fd');
    nsG.add(mesh(new THREE.BoxGeometry(1.45, 1.75, 0.22), [M.nateskinBlue, M.nateskinBlue, M.nateskinBlue, M.nateskinBlue, nsSign, nsSign], -1.25, 0.92, -0.55));
    nsG.add(mesh(new THREE.PlaneGeometry(1.5, 0.42), nsSign, 0.55, 0.56, 0.72));
    group.add(nsG);
    registerKiosk('1f-nateskin', 'Nateskin.', 'FK5B', 'Royal-Blue & White Skincare Kiosk', 2, 76.5, 12.2);

    const lmG = new THREE.Group();
    lmG.position.set(84.5, fy, 12.2);
    lmG.rotation.y = Math.PI;
    lmG.add(mesh(new THREE.BoxGeometry(3.8, 0.92, 1.6), M.glossWhite, 0, 0.46, 0));
    // Butter-yellow arched pavilion frame
    for (const lx of [-1.75, 1.75]) {
      lmG.add(mesh(new THREE.BoxGeometry(0.18, 2.65, 1.65), M.lumiYellow, lx, 1.32, 0));
    }
    lmG.add(mesh(new THREE.BoxGeometry(3.68, 0.36, 1.65), M.lumiYellow, 0, 2.75, 0));
    const lmSign = makeSignMat('✦✦  LUMI', 'GLOW SKINCARE PAVILION • 1F', '#e9e19f', '#ffffff', '#facc15');
    lmG.add(mesh(new THREE.BoxGeometry(2.55, 0.56, 0.14), [M.lumiYellow, M.lumiYellow, M.lumiYellow, M.warmLed, lmSign, lmSign], 0, 2.35, 0.85));
    group.add(lmG);
    registerKiosk('1f-lumi', 'LUMI BEAUTY', 'FK5C', 'Butter-Yellow Arched Skincare Pavilion', 2, 84.5, 12.2);

    // 16) 1F Highstreet-to-Oval — ALTHOUGH Patisserie Greenhouse (x=93.5, z=12.2) & AVEDA (x=114.0, z=12.5)
    const alG = new THREE.Group();
    alG.position.set(93.5, fy, 12.2);
    alG.rotation.y = Math.PI;
    alG.add(mesh(new THREE.BoxGeometry(4.4, 0.94, 1.9), M.glossWhite, 0, 0.47, 0));
    for (const ax of [-2.1, 2.1]) {
      for (const az of [-0.9, 0.9]) {
        alG.add(mesh(new THREE.BoxGeometry(0.10, 2.5, 0.10), M.charcoal, ax, 1.25, az));
      }
      alG.add(mesh(new THREE.BoxGeometry(0.10, 1.35, 0.10), M.charcoal, ax, 2.88, 0.45, 0.72, 0, 0));
      alG.add(mesh(new THREE.BoxGeometry(0.10, 1.35, 0.10), M.charcoal, ax, 2.88, -0.45, -0.72, 0, 0));
    }
    alG.add(mesh(new THREE.BoxGeometry(4.3, 0.06, 1.35), M.glassClear, 0, 2.88, 0.45, 0.72, 0, 0));
    alG.add(mesh(new THREE.BoxGeometry(4.3, 0.06, 1.35), M.glassClear, 0, 2.88, -0.45, -0.72, 0, 0));
    const alSign = makeSignMat('ALTHOUGH PATISSERIE', 'GREENHOUSE CAFÉ • 1F HIGHSTREET', '#27272a', '#ffffff', '#ec4899');
    alG.add(mesh(new THREE.BoxGeometry(3.8, 0.48, 0.16), [M.charcoal, M.charcoal, M.charcoal, M.warmLed, alSign, alSign], 0, 2.48, 0.92));
    group.add(alG);
    registerKiosk('1f-although', 'ALTHOUGH PATISSERIE', 'FK5D', 'Pitched-Roof Steel & Glass Greenhouse Café', 2, 93.5, 12.2);

    const avG = new THREE.Group();
    avG.position.set(114.0, fy, 12.5);
    avG.add(mesh(new THREE.BoxGeometry(3.4, 0.06, 2.2), M.espressoWood, 0, 0.03, 0));
    avG.add(mesh(new THREE.BoxGeometry(1.35, 2.95, 1.35), M.espressoWood, 0, 1.48, -0.2));
    const avSign = makeSignMat('AVEDA', "KNOW WHAT WE'RE MADE OF • FK3C", '#14532d', '#ffffff', '#86efac', 256, 256);
    avG.add(mesh(new THREE.PlaneGeometry(1.18, 1.85), avSign, 0, 1.55, 0.49));
    for (const px of [-1.2, 1.2]) {
      avG.add(mesh(new THREE.BoxGeometry(0.62, 0.92, 0.62), M.glossWhite, px, 0.48, 0.45));
    }
    group.add(avG);
    registerKiosk('1f-aveda', 'AVEDA BOTANICAL', 'FK3C', 'Espresso Wood-Slat Botanical Skincare Kiosk', 2, 114.0, 12.5);

    // 17) 1F Highstreet North — Decathlon Outdoor Turf Pop-Up (x=78.0, z=-14.2)
    const dcG = new THREE.Group();
    dcG.position.set(78.0, fy, -14.2);
    dcG.add(mesh(new THREE.BoxGeometry(5.6, 0.04, 3.2), M.turfGreen, 0, 0.02, 0));
    // Pitched dark-navy camping tent
    const tent = mesh(new THREE.ConeGeometry(1.35, 1.48, 4), M.royalNavy, -1.15, 0.76, 0, 0, Math.PI / 4, 0);
    dcG.add(tent);
    // Soccer rebounder net frame + folding white table
    dcG.add(mesh(new THREE.BoxGeometry(1.45, 1.15, 0.08), M.matteBlack, 1.45, 0.62, -0.45, -0.22, 0, 0));
    dcG.add(mesh(new THREE.BoxGeometry(1.25, 0.74, 0.65), M.glossWhite, 1.35, 0.37, 0.72));
    group.add(dcG);

    // 18) 1F Oval Ring — Matte-White Bench-Planter Islands along Oval Balustrade
    addBenchPlanter(2, 134.0, 14.4, 0, 3.2, M.darkWalnut);
    addBenchPlanter(2, 144.0, 14.4, 0, 3.2, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 3 — 2F (y = 18.0) — Strictly clear of Rainbow Bridge x=36.2..39.8!
  // ==========================================================================
  {
    const fy = FLOORS[3].y;

    // 19) 2F Promenade Central-East — LUNG NGEN CLAYPOT COFFEE (LOT SK3 KAFE)
    // x=2.0, z=6.8 (south walkway, clear of promenadeVoid z=-2.6..2.6 and k-pokedots x=9.6 z=-6.4)
    const lnG = new THREE.Group();
    lnG.position.set(2.0, fy, 6.8);
    lnG.rotation.y = Math.PI;
    // Intricate dark-brown/gold geometric lattice counter cladding
    const latticeTex = makeTex(256, 128, (g, w, h) => {
      g.fillStyle = '#3b2416';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#d4a34a';
      g.lineWidth = 3;
      for (let x = 0; x < w; x += 32) {
        for (let y = 0; y < h; y += 32) {
          g.strokeRect(x + 4, y + 4, 24, 24);
          g.beginPath();
          g.moveTo(x + 16, y + 4);
          g.lineTo(x + 28, y + 16);
          g.lineTo(x + 16, y + 28);
          g.lineTo(x + 4, y + 16);
          g.closePath();
          g.stroke();
        }
      }
    });
    const latticeMat = new THREE.MeshStandardMaterial({ map: latticeTex, roughness: 0.45, metalness: 0.25 });
    lnG.add(mesh(new THREE.BoxGeometry(4.4, 0.98, 1.85), latticeMat, 0.3, 0.49, 0));
    lnG.add(mesh(new THREE.BoxGeometry(4.5, 0.08, 1.95), M.darkWalnut, 0.3, 1.02, 0));
    // Pink-beige vertical left logo pillar with orange-red caricature branding
    const lnPillarSign = makeSignMat('LUNG NGEN', 'CLAYPOT COFFEE • SK3', '#f3dcd4', '#c45328', '#c45328', 256, 512);
    lnG.add(mesh(new THREE.BoxGeometry(0.95, 2.85, 1.85), [lnPillarSign, lnPillarSign, M.creamPlaster, M.creamPlaster, lnPillarSign, lnPillarSign], -2.35, 1.42, 0));
    // Warm wood canopy + 3 backlit menu screens + round orange emblem
    lnG.add(mesh(new THREE.BoxGeometry(5.6, 0.22, 2.1), M.warmOak, -0.1, 2.85, 0));
    const lnMenu = makeSignMat('LOT SK3 KAFE • CLAYPOT COFFEE', 'KOPI • TEH • KAYA TOAST', '#fffbeb', '#7c2d12', '#ea580c');
    lnG.add(mesh(new THREE.BoxGeometry(3.4, 0.56, 0.14), [M.matteBlack, M.matteBlack, M.matteBlack, M.warmLed, lnMenu, lnMenu], 0.1, 2.42, 0.85));
    lnG.add(mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16), M.myTukarOrange, 2.25, 2.42, 0.88, Math.PI / 2, 0, 0));
    group.add(lnG);
    registerKiosk('2f-lungngen', 'LUNG NGEN CLAYPOT COFFEE', 'SK3', 'Geometric Lattice Counter & Traditional Claypot Coffee', 3, 2.0, 6.8);

    // 20) 2F Promenade West End — EUREKA SNACK BAR & XIAOMI Redmi Note 14 Pillar
    // x=-26.2, z=-6.5 (clear of k-chizu x=-22.5 z=5.8 and pr escalators x=-16.5..-6.5)
    const euG = new THREE.Group();
    euG.position.set(-26.2, fy, -6.5);
    euG.add(mesh(new THREE.BoxGeometry(2.8, 0.96, 1.65), M.warmOak, -0.5, 0.48, 0));
    euG.add(mesh(new THREE.BoxGeometry(2.9, 0.08, 1.72), M.satinWhite, -0.5, 1.0, 0));
    const euSign = makeSignMat('eureka snack bar', 'GOURMET POPCORN • 2F PROMENADE', '#78350f', '#fef08a', '#facc15');
    euG.add(mesh(new THREE.BoxGeometry(2.85, 0.46, 0.18), [M.warmOak, M.warmOak, M.warmOak, M.warmLed, euSign, euSign], -0.5, 2.52, 0.72));
    // Adjacent tall white-and-lavender Xiaomi Redmi Note 14 Series promotional pillar
    const miSign = makeSignMat('Xiaomi • Redmi Note 14', 'ICONIC SHOTS, AI CRAFTED', '#ede9fe', '#4c1d95', '#f97316', 256, 512);
    euG.add(mesh(new THREE.BoxGeometry(0.92, 2.85, 0.92), [miSign, miSign, M.lavender, M.satinWhite, miSign, miSign], 1.75, 1.42, 0));
    group.add(euG);
    registerKiosk('2f-eureka-xiaomi', 'EUREKA SNACK BAR • XIAOMI', 'SK27', 'Gourmet Popcorn Bar & Redmi Note 14 Pillar', 3, -26.2, -6.5);

    // 21) 2F Old Wing East — myTukar + UOB Credit Card Kiosk Cluster (x=-56.0 & x=-63.5, z=14.8)
    // Clear of centreCourtVoid (z<=10.5) and k-mynews2f/HWC (x=-42.5, z=13.8)
    const mtG = new THREE.Group();
    mtG.position.set(-56.0, fy, 14.8);
    mtG.rotation.y = Math.PI;
    mtG.add(mesh(new THREE.BoxGeometry(3.4, 0.96, 1.7), M.myTukarOrange, 0, 0.48, 0));
    mtG.add(mesh(new THREE.BoxGeometry(3.5, 0.06, 1.78), M.glossWhite, 0, 0.99, 0));
    for (let s = -4; s <= 4; s++) {
      mtG.add(mesh(new THREE.BoxGeometry(0.10, 2.55, 0.12), M.warmOak, s * 0.38, 1.28, -0.78));
    }
    const mtSign = makeSignMat('myTukar', 'RENEW CAR INSURANCE & ROAD TAX', '#ea580c', '#ffffff', '#fef08a');
    mtG.add(mesh(new THREE.BoxGeometry(3.45, 0.50, 0.18), [M.myTukarOrange, M.myTukarOrange, M.myTukarOrange, M.warmLed, mtSign, mtSign], 0, 2.65, -0.72));
    group.add(mtG);
    registerKiosk('2f-mytukar', 'myTukar PAVILION', 'SK108', 'Car Trade-In & Instant Road Tax Booth', 3, -56.0, 14.8);

    const uobG = new THREE.Group();
    uobG.position.set(-63.5, fy, 14.8);
    uobG.rotation.y = Math.PI;
    uobG.add(mesh(new THREE.BoxGeometry(3.4, 0.96, 1.7), M.uobBlue, 0, 0.48, 0));
    uobG.add(mesh(new THREE.BoxGeometry(3.5, 0.06, 1.78), M.glossWhite, 0, 0.99, 0));
    for (const ux of [-1.58, 1.58]) {
      uobG.add(mesh(new THREE.BoxGeometry(0.12, 2.58, 0.12), M.uobBlue, ux, 1.29, -0.72));
    }
    const uobSign = makeSignMat('UOB  |||||', 'KIOS KAD KREDIT • SK-103', '#1d4ed8', '#ffffff', '#f97316');
    uobG.add(mesh(new THREE.BoxGeometry(3.48, 0.52, 0.22), [M.uobBlue, M.uobBlue, M.uobBlue, M.coolLed, uobSign, uobSign], 0, 2.68, -0.72));
    group.add(uobG);
    registerKiosk('2f-uob', 'UOB CREDIT CARD KIOSK', 'SK103', 'UOB Cards & Luggage Promo Booth', 3, -63.5, 14.8);

    // 22) 2F Old Wing East Wellness Corridor — REST N GO Relaxation Zone + Directory Totem
    // x=-33.5, z=15.2 (clear of ow-dn-2 at x=-45.5..-34.5, z=5.4)
    const rgG = new THREE.Group();
    rgG.position.set(-33.5, fy, 15.2);
    // Yellow-black perimeter floor pad
    rgG.add(mesh(new THREE.BoxGeometry(4.6, 0.03, 2.8), M.hazardYellow, 0, 0.015, 0));
    rgG.add(mesh(new THREE.BoxGeometry(4.36, 0.04, 2.56), M.carpetDark, 0, 0.025, 0));
    // Horizontal dark-wood slatted front podium + cream-grey side partitions
    rgG.add(mesh(new THREE.BoxGeometry(1.15, 1.18, 2.45), M.darkWalnut, -1.7, 0.62, 0));
    rgG.add(mesh(new THREE.BoxGeometry(3.2, 1.08, 0.12), M.creamPlaster, 0.55, 0.56, 1.18));
    rgG.add(mesh(new THREE.BoxGeometry(3.2, 1.08, 0.12), M.creamPlaster, 0.55, 0.56, -1.18));
    const rgSign = makeSignMat('Rest N Go', 'RELAXATION ZONE • TAKE A BREAK', '#e2e0dc', '#292524', '#78350f', 256, 128);
    rgG.add(mesh(new THREE.PlaneGeometry(1.8, 0.68), rgSign, 0.55, 0.62, 1.25));
    // 4 dark-brown leather massage chairs
    for (let m = 0; m < 4; m++) {
      const mx = -0.55 + m * 0.78;
      rgG.add(mesh(new THREE.BoxGeometry(0.62, 0.42, 0.86), M.espressoWood, mx, 0.28, 0));
      rgG.add(mesh(new THREE.BoxGeometry(0.62, 0.78, 0.24), M.espressoWood, mx, 0.72, -0.34, -0.22, 0, 0));
    }
    group.add(rgG);
    registerKiosk('2f-restngo', 'Rest N Go RELAXATION ZONE', '2F-OW-E', 'Massage Chair Wellness Island', 3, -33.5, 15.2);
    addDigitalTotem(3, -33.5, 19.2, Math.PI, true, '2F DIRECTORY', 'OLD WING • 1ST AVE LINK');

    // 23) 2F Old Wing South — CHAMPIGNON Fluted Bakery Kiosk (x=-86.5, z=15.0) & Toys"R"Us Gachapon Bank (x=-103.5, z=15.5)
    const chG = new THREE.Group();
    chG.position.set(-86.5, fy, 15.0);
    chG.rotation.y = Math.PI;
    chG.add(mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.96, 22), M.satinWhite, 0, 0.48, 0));
    chG.add(mesh(new THREE.CylinderGeometry(1.82, 1.82, 0.06, 22), M.warmOak, 0, 0.99, 0));
    chG.add(mesh(new THREE.CylinderGeometry(1.88, 1.88, 0.24, 22), M.warmOak, 0, 2.72, 0));
    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * Math.PI * 2 + Math.PI / 4;
      chG.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.72, 8), M.warmOak, Math.cos(a) * 1.55, 1.86, Math.sin(a) * 1.55));
    }
    const chSign = makeSignMat('Champignon', 'ARTISAN BAKERY & CAFÉ • 2F', '#f5f5f4', '#451a03', '#b58d5e');
    chG.add(mesh(new THREE.BoxGeometry(2.6, 0.44, 0.14), [M.warmOak, M.warmOak, M.warmOak, M.warmLed, chSign, chSign], 0, 2.72, 1.85));
    group.add(chG);
    registerKiosk('2f-champignon', 'Champignon BAKERY', 'SK111', 'Curved White Fluted-Panel Bakery Island', 3, -86.5, 15.0);

    // 3 Freestanding Capsule/Gachapon Vending Machines outside Toys"R"Us
    const gaG = new THREE.Group();
    gaG.position.set(-103.5, fy, 15.5);
    const gaMats = [M.turfGreen, M.amBankRed, M.pastelPink];
    gaMats.forEach((gm, idx) => {
      const gx = -1.05 + idx * 1.05;
      gaG.add(mesh(new THREE.BoxGeometry(0.82, 1.95, 0.68), gm, gx, 0.98, 0));
      gaG.add(mesh(new THREE.BoxGeometry(0.68, 0.88, 0.06), M.glassClear, gx, 1.32, 0.35));
    });
    group.add(gaG);

    // 24) 2F 1UE — DECEMBER WAY KIDSPARK (x=-158.0, z=-11.5) & EGG WAFFLE Stall (x=-168.0, z=10.5)
    const dwG = new THREE.Group();
    dwG.position.set(-158.0, fy, -11.5);
    dwG.add(mesh(new THREE.BoxGeometry(3.4, 0.94, 1.6), M.pastelBlue, 0, 0.47, 0));
    dwG.add(mesh(new THREE.BoxGeometry(3.45, 0.18, 1.64), M.pastelPink, 0, 0.86, 0));
    // Rainbow cartoon arch overhead
    dwG.add(mesh(new THREE.TorusGeometry(1.75, 0.14, 8, 22, Math.PI), M.amBankYellow, 0, 1.15, -0.65));
    const dwSign = makeSignMat('DECEMBER WAY KIDSPARK', 'ELECTRIC RIDE-ON CARS • RM10 • 2F 1UE', '#ec4899', '#ffffff', '#fde047');
    dwG.add(mesh(new THREE.BoxGeometry(3.2, 0.48, 0.16), [M.pastelPink, M.pastelPink, M.pastelPink, M.warmLed, dwSign, dwSign], 0, 2.75, -0.65));
    // 4 Parked colorful kids electric ride-on cars
    const carCols = [M.pastelPink, M.amBankYellow, M.pastelBlue, M.lavender];
    carCols.forEach((cm, idx) => {
      const cx = -1.5 + idx * 1.0;
      dwG.add(mesh(new THREE.BoxGeometry(0.62, 0.34, 0.95), cm, cx, 0.24, 1.65));
      dwG.add(mesh(new THREE.BoxGeometry(0.52, 0.22, 0.42), M.glossWhite, cx, 0.48, 1.55));
    });
    group.add(dwG);
    registerKiosk('2f-kidspark', 'DECEMBER WAY KIDSPARK', 'SK602', 'Kids Electric Ride-On Car Rental Kiosk', 3, -158.0, -11.5);

    const ewG = new THREE.Group();
    ewG.position.set(-168.0, fy, 10.5);
    ewG.rotation.y = Math.PI;
    ewG.add(mesh(new THREE.BoxGeometry(3.2, 0.96, 1.6), M.satinWhite, 0, 0.48, 0));
    ewG.add(mesh(new THREE.BoxGeometry(3.28, 0.08, 1.68), M.warmOak, 0, 1.0, 0));
    for (const ex of [-1.52, 1.52]) {
      ewG.add(mesh(new THREE.BoxGeometry(0.10, 2.45, 0.10), M.warmOak, ex, 1.22, 0.72));
      ewG.add(mesh(new THREE.BoxGeometry(0.10, 2.45, 0.10), M.warmOak, ex, 1.22, -0.72));
    }
    ewG.add(mesh(new THREE.BoxGeometry(3.4, 0.14, 1.9), M.foliageGreen, 0, 2.52, 0));
    const ewSign = makeSignMat('EGG WAFFLE & SNACKS', '2F 1UE CURVED GALLERY', '#78350f', '#fef08a', '#86efac');
    ewG.add(mesh(new THREE.BoxGeometry(2.9, 0.42, 0.14), [M.warmOak, M.warmOak, M.warmOak, M.warmLed, ewSign, ewSign], 0, 2.28, 0.75));
    group.add(ewG);
    registerKiosk('2f-eggwaffle', 'EGG WAFFLE STALL', 'SK605', 'Garland-Draped Waffle & Snack Kiosk', 3, -168.0, 10.5);

    // 25) 2F Oval South — AmBank Red ATM Booth (x=126.0, z=16.5) & Red-Orange Hourglass Lounge (x=148.0, z=16.5)
    const amG = new THREE.Group();
    amG.position.set(126.0, fy, 16.5);
    amG.rotation.y = Math.PI;
    amG.add(mesh(new THREE.BoxGeometry(1.55, 2.35, 1.15), M.amBankRed, 0, 1.18, 0));
    amG.add(mesh(new THREE.BoxGeometry(1.60, 0.24, 1.20), M.amBankYellow, 0, 2.26, 0));
    const amSign = makeSignMat('AmBank ATM', '24-HOUR SELF SERVICE', '#dc2626', '#ffffff', '#facc15', 256, 128);
    amG.add(mesh(new THREE.PlaneGeometry(1.38, 0.56), amSign, 0, 1.82, 0.585));
    amG.add(mesh(new THREE.BoxGeometry(0.76, 0.52, 0.08), M.matteBlack, 0, 1.22, 0.58));
    group.add(amG);
    registerKiosk('2f-ambank', 'AmBank ATM BOOTH', '2F-OVAL-S', '24-Hour ATM Kiosk', 3, 126.0, 16.5);

    // Sculptural Red-Orange Hourglass Stools on Dark Charcoal Carpet Strip
    const hgG = new THREE.Group();
    hgG.position.set(148.0, fy, 16.5);
    hgG.add(mesh(new THREE.BoxGeometry(6.4, 0.03, 2.4), M.carpetDark, 0, 0.015, 0));
    for (let s = 0; s < 4; s++) {
      const sx = -2.25 + s * 1.5;
      hgG.add(mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.24, 14), M.hourglassCoral, sx, 0.38, 0));
      hgG.add(mesh(new THREE.CylinderGeometry(0.14, 0.32, 0.24, 14), M.hourglassCoral, sx, 0.14, 0));
    }
    group.add(hgG);
    addBenchPlanter(3, -82.0, -14.8, 0, 3.0, M.darkWalnut);
  }

  // ==========================================================================
  // FLOOR 4 — 3F (y = 24.0) & FLOOR 5 — 4F (y = 30.0)
  // ==========================================================================
  {
    // 26) 3F Old Wing TGV Foyer — Illuminated Collectibles Showcase & Movie Standee beside k-tgv-pop
    const tgvG = new THREE.Group();
    tgvG.position.set(-93.2, FLOORS[4].y, -15.2);
    tgvG.add(mesh(new THREE.BoxGeometry(2.6, 0.88, 1.2), M.glossWhite, 0, 0.44, 0));
    tgvG.add(mesh(new THREE.BoxGeometry(2.5, 1.25, 1.1), M.glassClear, 0, 1.50, 0));
    const bpSign = makeSignMat('BANPRESTO • BANDAI', 'ANIME COLLECTIBLES • 3F TGV FOYER', '#0f172a', '#ffffff', '#38bdf8');
    tgvG.add(mesh(new THREE.BoxGeometry(2.65, 0.42, 1.25), [M.glossWhite, M.glossWhite, M.glossWhite, M.coolLed, bpSign, bpSign], 0, 2.32, 0));
    // Movie Photo Standee
    const mcSign = makeSignMat('A MINECRAFT MOVIE', 'NOW SHOWING AT TGV IMAX', '#166534', '#fef08a', '#84cc16', 256, 384);
    tgvG.add(mesh(new THREE.BoxGeometry(1.25, 1.95, 0.12), [M.turfGreen, M.turfGreen, M.turfGreen, M.turfGreen, mcSign, mcSign], 2.2, 0.98, 0));
    group.add(tgvG);

    // 27) 3F & 4F Digital Directory Totems & Concourse Seating Islands
    addBenchPlanter(4, 124.0, 15.5, 0, 3.0, M.darkWalnut);
    addDigitalTotem(4, 118.0, 15.5, Math.PI, true, '3F DIRECTORY', 'TGV • NEXTGEN • THE LEDGE');

    addBenchPlanter(5, 96.0, -12.0, 0, 3.0, M.darkWalnut);
    addDigitalTotem(5, 92.5, -12.0, 0, false, '4F ENTERTAINMENT', 'GSC • WANGSA BOWL • CAMP5');
  }

  // --------------------------------------------------------------------------
  // Subtle, 60 FPS Frame Update
  // --------------------------------------------------------------------------
  function update(_dt, elapsed) {
    for (let i = 0; i < ketupatLanterns.length; i++) {
      const k = ketupatLanterns[i];
      k.mesh.rotation.y = elapsed * 0.55 + k.phase;
      k.mesh.position.y = k.baseY + Math.sin(elapsed * 1.4 + k.phase) * 0.04;
    }
    for (let i = 0; i < chocoRings.length; i++) {
      chocoRings[i].rotation.y = elapsed * (0.45 + i * 0.12);
    }
    if (gokuPulseMat) {
      gokuPulseMat.emissiveIntensity = 0.38 + Math.sin(elapsed * 2.2) * 0.12;
    }
    if (popNeonMat) {
      const pulse = 0.85 + Math.sin(elapsed * 3.0) * 0.15;
      popNeonMat.color.setRGB(0.91 * pulse, 0.47 * pulse, 0.98 * pulse);
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
