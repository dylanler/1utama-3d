// Stage 3 Fidelity World 3D Module: Rainforest Atrium (LG–3F)
// Photo-matched to the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw).
// Strictly additive via src/world/fidelity/index.js — zero edits to mallArchitecture.js / iconicAttractions.js.
// Maintains strict clearance around 2F Rainbow Suspension Bridge (x = 38.0 ± 3.8m, y = 15.6..26.5m) & all walkways/escalators.

function makeCanvasTex(THREE, w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const ceilingFans = [];
  const lilyPads = [];
  const aqBubbles = [];
  let totemScreenMat = null;

  const LG_Y = 0.0;
  const GF_Y = 6.0;
  const F1_Y = 12.0;
  const F2_Y = 18.0;
  const F3_Y = 24.0;

  // ============================================================================
  // SHARED MATERIALS (collapsed by batchStaticMeshesByMaterial for 60 FPS!)
  // ============================================================================
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#c4cdd6', roughness: 0.24, metalness: 0.86 });
  const darkCharcoalMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.42, metalness: 0.45 });
  const darkTealSteelMat = new THREE.MeshStandardMaterial({ color: '#2b3b42', roughness: 0.38, metalness: 0.65 });
  const warmWoodSlatMat = new THREE.MeshStandardMaterial({ color: '#7d5a3b', roughness: 0.56, metalness: 0.06 });
  const lightOakMat = new THREE.MeshStandardMaterial({ color: '#c49d6e', roughness: 0.52, metalness: 0.05 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#3b2618', roughness: 0.50, metalness: 0.06 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: '#4c3a28', roughness: 0.34, metalness: 0.78 });
  const whitePlasterMat = new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: 0.58, metalness: 0.04 });
  const mauveCoveMat = new THREE.MeshStandardMaterial({ color: '#7c7ea8', roughness: 0.62, metalness: 0.04 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#701a32', roughness: 0.46, metalness: 0.08 });
  const foliageGreenMat = new THREE.MeshStandardMaterial({ color: '#226b38', roughness: 0.74, metalness: 0.02 });
  const mustardPoleMat = new THREE.MeshStandardMaterial({ color: '#b8aa4d', roughness: 0.38, metalness: 0.42 });
  const galvTrussMat = new THREE.MeshStandardMaterial({ color: '#a2aab2', roughness: 0.34, metalness: 0.76 });
  const whiteLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.50, 1.58), toneMapped: false });
  const warmFairyLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.65, 1.32, 0.76), toneMapped: false });
  const pondEmissiveRingMat = new THREE.MeshBasicMaterial({ color: '#7ef2c8', transparent: true, opacity: 0.55 });
  const lilyPadMat = new THREE.MeshStandardMaterial({ color: '#2f7a3e', roughness: 0.52, side: THREE.DoubleSide });
  const lotusPinkMat = new THREE.MeshStandardMaterial({ color: '#f9a8d4', emissive: '#f472b6', emissiveIntensity: 0.18, roughness: 0.44 });
  const orangeBuoyMat = new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.42, metalness: 0.06 });
  const whiteBuoyMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.40, metalness: 0.04 });

  // ============================================================================
  // 1. GF RAINFOREST (y = 6.0): ARBORETUM BOARD, TREETOP ADVENTURE UPGRADES,
  //    HOTPOT KITCHEN CONCOURSE DINING + FANS, KOI POND MICRO-FIDELITY
  // ============================================================================

  // 1A. Freestanding "Welcome to ARBORETUM 1 UTAMA" eco-education kiosk (video 01:24:39)
  {
    const arbTex = makeCanvasTex(THREE, 512, 384, (c, w, h) => {
      c.fillStyle = '#f8faf8';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#166534';
      c.fillRect(0, 0, w, 78);
      c.font = '800 28px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.fillText('WELCOME TO ARBORETUM', w * 0.5, 36);
      c.font = '600 18px "Inter", sans-serif';
      c.fillStyle = '#bbf7d0';
      c.fillText('1 UTAMA RAINFOREST  •  ENDANGERED MALAYSIAN TREES', w * 0.5, 62);
      const species = [
        ['BELIAN', 'Bornean Ironwood • Eusideroxylon zwageri'],
        ['CHENGAL', 'Peninsular Hardwood • Neobalanocarpus heimii'],
        ['TEMBUSU', 'Fragrant Canopy Tree • Fagraea fragrans'],
        ['MERANTI', 'Dipterocarp Giant • Shorea spp.'],
        ['KERUING', 'Rainforest Emergent • Dipterocarpus spp.']
      ];
      species.forEach(([title, sub], idx) => {
        const y = 104 + idx * 46;
        c.fillStyle = idx % 2 === 0 ? '#ecfdf5' : '#f0fdf4';
        c.fillRect(22, y - 16, w - 44, 38);
        c.fillStyle = '#15803d';
        c.beginPath();
        c.arc(42, y + 3, 9, 0, Math.PI * 2);
        c.fill();
        c.font = '800 16px "Inter", sans-serif';
        c.textAlign = 'left';
        c.fillStyle = '#14532d';
        c.fillText(title, 62, y + 2);
        c.font = '500 13px "Inter", sans-serif';
        c.fillStyle = '#374151';
        c.fillText(sub, 62, y + 17);
      });
      c.fillStyle = '#14532d';
      c.fillRect(22, h - 42, w - 44, 28);
      c.font = '700 13px "Inter", sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#fef08a';
      c.fillText('CO₂ ABSORPTION  •  LIVING INDOOR BOTANICAL SANCTUARY', w * 0.5, h - 23);
    });
    const arbG = new THREE.Group();
    arbG.position.set(18.4, GF_Y, -6.2);
    arbG.rotation.y = 0.55;
    const legGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.72, 8);
    for (const lx of [-0.68, 0.68]) {
      const leg = new THREE.Mesh(legGeo, brushedSteelMat);
      leg.position.set(lx, 0.86, 0);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.42), brushedSteelMat);
      foot.position.set(lx, 0.02, 0);
      arbG.add(leg, foot);
    }
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 1.12, 0.07),
      [
        brushedSteelMat, brushedSteelMat, brushedSteelMat, brushedSteelMat,
        new THREE.MeshBasicMaterial({ map: arbTex }),
        new THREE.MeshBasicMaterial({ map: arbTex })
      ]
    );
    board.position.set(0, 1.24, 0);
    arbG.add(board);
    group.add(arbG);
  }

  // 1B. Treetop Adventure NE Canopy Bay Pole + Overhead Truss Catwalk (strictly east of x=43.0, zero bridge conflict!)
  {
    const poleH = 9.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.11, poleH, 12), mustardPoleMat);
    pole.position.set(48.8, GF_Y + poleH * 0.5 - 0.3, -9.6);
    group.add(pole);
    for (const py of [11.6, 14.6]) {
      const plat = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.08, 16), whitePlasterMat);
      plat.position.set(48.8, py, -9.6);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.024, 6, 16), mustardPoleMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(48.8, py + 0.04, -9.6);
      group.add(plat, rim);
    }
    // Galvanized overhead truss catwalk beam extending east toward Rainforest balcony (x = 45.2..50.6, z = -9.6, y = 14.65)
    const catwalkLen = 5.4;
    const railGeo = new THREE.BoxGeometry(catwalkLen, 0.06, 0.06);
    for (const rz of [-0.36, 0.36]) {
      const rBot = new THREE.Mesh(railGeo, galvTrussMat);
      rBot.position.set(47.9, 14.65, -9.6 + rz);
      const rTop = new THREE.Mesh(railGeo, galvTrussMat);
      rTop.position.set(47.9, 15.65, -9.6 + rz);
      group.add(rBot, rTop);
    }
    const zipLine = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 6.2, 6), galvTrussMat);
    zipLine.rotation.z = Math.PI / 2;
    zipLine.position.set(47.6, 16.05, -9.6);
    group.add(zipLine);

    // Hanging Treetop Adventure pricing banners near GF bamboo check-in hut (x=20.6, z=-10.8, video 01:28:03)
    const bannerTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#15803d';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#facc15';
      c.fillRect(10, 10, w - 20, 88);
      c.font = '900 24px "Inter", sans-serif';
      c.fillStyle = '#14532d';
      c.textAlign = 'center';
      c.fillText('TREETOP', w * 0.5, 44);
      c.fillText('ADVENTURE', w * 0.5, 76);
      const tiers = [
        ['20% OFF', 'RM 132'],
        ['30% OFF', 'RM 193'],
        ['40% OFF', 'RM 330']
      ];
      tiers.forEach(([disc, price], idx) => {
        const y = 148 + idx * 104;
        c.fillStyle = '#fef08a';
        c.fillRect(20, y - 28, w - 40, 82);
        c.font = '800 26px "Inter", sans-serif';
        c.fillStyle = '#dc2626';
        c.fillText(disc, w * 0.5, y + 6);
        c.font = '900 32px "Inter", sans-serif';
        c.fillStyle = '#14532d';
        c.fillText(price, w * 0.5, y + 40);
      });
      c.font = '700 14px "Inter", sans-serif';
      c.fillStyle = '#dcfce7';
      c.fillText('MON – FRI SERIES PASS', w * 0.5, h - 22);
    });
    const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide });
    for (const [bx, bz, rot] of [[19.2, -11.4, 0.58], [22.2, -11.8, 0.42]]) {
      const bMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.32), bannerMat);
      bMesh.position.set(bx, GF_Y + 3.45, bz);
      bMesh.rotation.y = rot;
      group.add(bMesh);
    }

    // Wall-mounted AED Cabinet with red heart icon near GF Rainforest West terrace (video 01:27:51)
    const aedTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
      c.fillStyle = '#f8fafc';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#16a34a';
      c.fillRect(0, 0, w, 30);
      c.font = '900 18px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.fillText('AED', w * 0.5, 21);
      c.fillStyle = '#dc2626';
      c.beginPath();
      c.arc(w * 0.5, 76, 24, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.fillRect(w * 0.5 - 4, 62, 8, 28);
      c.fillRect(w * 0.5 - 14, 72, 28, 8);
    });
    const aedBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.38, 0.14),
      [
        whitePlasterMat, whitePlasterMat, whitePlasterMat, whitePlasterMat,
        new THREE.MeshBasicMaterial({ map: aedTex }), whitePlasterMat
      ]
    );
    aedBox.position.set(18.6, GF_Y + 1.55, -12.6);
    aedBox.rotation.y = 0.45;
    group.add(aedBox);
  }

  // 1C. Hotpot Kitchen (G355) Open Concourse Dining Terrace + 3 Rotating Matte-Black Ceiling Fans (video 01:29:03)
  {
    const tableTopGeo = new THREE.BoxGeometry(1.12, 0.06, 0.74);
    const tablePedGeo = new THREE.CylinderGeometry(0.05, 0.07, 0.72, 8);
    const tableBaseGeo = new THREE.BoxGeometry(0.52, 0.04, 0.44);
    const chairSeatGeo = new THREE.BoxGeometry(0.42, 0.05, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.42, 0.38, 0.05);
    const chairLegGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.44, 6);

    const tablePositions = [
      [17.4, 14.8], [19.6, 14.8],
      [17.4, 17.6], [19.6, 17.6]
    ];
    for (const [tx, tz] of tablePositions) {
      const top = new THREE.Mesh(tableTopGeo, darkWalnutMat);
      top.position.set(tx, GF_Y + 0.75, tz);
      const ped = new THREE.Mesh(tablePedGeo, darkCharcoalMat);
      ped.position.set(tx, GF_Y + 0.38, tz);
      const base = new THREE.Mesh(tableBaseGeo, darkCharcoalMat);
      base.position.set(tx, GF_Y + 0.02, tz);
      group.add(top, ped, base);

      for (const czOff of [-0.56, 0.56]) {
        const seat = new THREE.Mesh(chairSeatGeo, darkCharcoalMat);
        seat.position.set(tx, GF_Y + 0.46, tz + czOff);
        const back = new THREE.Mesh(chairBackGeo, darkCharcoalMat);
        back.position.set(tx, GF_Y + 0.66, tz + czOff + (czOff > 0 ? 0.18 : -0.18));
        const leg = new THREE.Mesh(chairLegGeo, darkCharcoalMat);
        leg.position.set(tx, GF_Y + 0.22, tz + czOff);
        group.add(seat, back, leg);
      }
    }

    // 3 Long-stem matte-black ceiling fans over Hotpot Kitchen dining apron
    const fanBladeGeo = new THREE.BoxGeometry(0.72, 0.022, 0.13);
    const fanHubGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.09, 12);
    const fanStemGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.95, 8);
    for (const [fx, fz] of [[18.5, 14.8], [18.5, 16.4], [18.5, 18.0]]) {
      const stem = new THREE.Mesh(fanStemGeo, darkCharcoalMat);
      stem.position.set(fx, GF_Y + 5.45, fz);
      group.add(stem);

      const rotor = new THREE.Group();
      rotor.position.set(fx, GF_Y + 4.96, fz);
      rotor.userData.noMerge = true;
      const hub = new THREE.Mesh(fanHubGeo, darkCharcoalMat);
      rotor.add(hub);
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(fanBladeGeo, darkCharcoalMat);
        const a = (b / 4) * Math.PI * 2;
        blade.rotation.y = a;
        blade.position.set(Math.cos(a) * 0.38, 0, -Math.sin(a) * 0.38);
        rotor.add(blade);
      }
      group.add(rotor);
      animatedObjects.push(rotor);
      ceilingFans.push(rotor);
    }
  }

  // 1D. GF Koi Pond Micro-Fidelity: Safety Plaque, Submerged Uplight Rings & Gently Bobbing Lily Pads + Lotus Blossoms
  {
    const koiSignTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
      c.fillStyle = '#3b2d1f';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d4af37';
      c.lineWidth = 4;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.font = '800 18px "Inter", sans-serif';
      c.fillStyle = '#fde68a';
      c.textAlign = 'center';
      c.fillText('1 UTAMA KOI POND', w * 0.5, 42);
      c.font = '600 14px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.fillText('PLEASE USE OFFICIAL KOI PELLETS ONLY', w * 0.5, 74);
      c.fillStyle = '#bbf7d0';
      c.fillText('DO NOT TOSS COINS OR OUTSIDE FOOD', w * 0.5, 98);
    });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.92, 8), bronzeMat);
    post.position.set(27.1, GF_Y + 0.46, -1.95);
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.24, 0.03),
      [
        bronzeMat, bronzeMat, bronzeMat, bronzeMat,
        new THREE.MeshBasicMaterial({ map: koiSignTex }), bronzeMat
      ]
    );
    plaque.position.set(27.1, GF_Y + 0.94, -1.95);
    plaque.rotation.x = -0.35;
    group.add(post, plaque);

    // Subtle emissive submerged uplight lens rings (zero dynamic PointLight cost!)
    const ringGeo = new THREE.RingGeometry(0.16, 0.28, 16);
    for (const [ux, uz] of [[31.8, -3.6], [34.2, 3.8], [41.8, -3.2], [44.2, 5.2], [46.0, 6.8]]) {
      const ring = new THREE.Mesh(ringGeo, pondEmissiveRingMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(ux, GF_Y - 0.50, uz);
      group.add(ring);
    }

    // Floating Water-Lily Pads & Pink Lotus Blossoms in quiet West/East pond bays (cleanly off boardwalks!)
    const padGeo = new THREE.CircleGeometry(0.32, 12, 0.22, Math.PI * 1.88);
    padGeo.rotateX(-Math.PI / 2);
    const lotusGeo = new THREE.ConeGeometry(0.11, 0.14, 7);
    const lilySpots = [
      [24.8, -4.6, 1.0, true], [25.5, -5.2, 0.82, false], [24.2, -5.4, 0.74, false],
      [25.0, 4.8, 0.95, true], [25.8, 5.5, 0.78, false],
      [49.8, -3.6, 1.05, true], [50.6, -4.2, 0.80, false],
      [49.4, 4.4, 0.92, true], [50.2, 3.8, 0.75, false]
    ];
    lilySpots.forEach(([lx, lz, sc, hasLotus], idx) => {
      const lg = new THREE.Group();
      lg.position.set(lx, GF_Y - 0.172, lz);
      lg.rotation.y = idx * 1.35;
      lg.scale.setScalar(sc);
      lg.userData.noMerge = true;
      lg.add(new THREE.Mesh(padGeo, lilyPadMat));
      if (hasLotus) {
        const fl = new THREE.Mesh(lotusGeo, lotusPinkMat);
        fl.rotation.x = Math.PI;
        fl.position.y = 0.08;
        lg.add(fl);
      }
      group.add(lg);
      animatedObjects.push(lg);
      lilyPads.push({ mesh: lg, baseY: GF_Y - 0.172, phase: idx * 0.85 });
    });
  }

  // ============================================================================
  // 2. LG RAINFOREST (y = 0.0): DIGITAL PROMO TOTEM, ARAPAIMA AQUARIUM LECTERN &
  //    RISING BUBBLES, FISH & CO. NAUTICAL ACCENTS, LG BANDED FLOOR RUNNER
  // ============================================================================

  // 2A. Freestanding Mirrored-Stainless LG Digital Promo Totem (video 01:39:03)
  {
    const totemTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0f172a');
      g.addColorStop(0.5, '#1e3a8a');
      g.addColorStop(1, '#0c4a6e');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#facc15';
      c.fillRect(20, 32, w - 40, 46);
      c.font = '900 20px "Inter", sans-serif';
      c.fillStyle = '#0f172a';
      c.textAlign = 'center';
      c.fillText('1 UTAMA • LG', w * 0.5, 62);
      c.font = '900 32px "Montserrat", sans-serif';
      c.fillStyle = '#ffffff';
      c.fillText('SHOP &', w * 0.5, 170);
      c.fillText('UNBOX', w * 0.5, 212);
      c.fillStyle = '#38bdf8';
      c.fillText('SURPRISE', w * 0.5, 256);
      c.font = '600 15px "Inter", sans-serif';
      c.fillStyle = '#e2e8f0';
      c.fillText('RAINFOREST • HIGHSTREET', w * 0.5, 320);
      c.fillText('EARN UPOINTS WITH 1PAY', w * 0.5, 348);
      c.fillStyle = '#22c55e';
      c.fillRect(46, 396, w - 92, 42);
      c.font = '800 16px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.fillText('DIRECTORY  •  MAP', w * 0.5, 422);
    });
    totemScreenMat = new THREE.MeshBasicMaterial({ map: totemTex });
    const totemBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 2.24, 0.20),
      [brushedSteelMat, brushedSteelMat, brushedSteelMat, brushedSteelMat, totemScreenMat, totemScreenMat]
    );
    totemBody.position.set(29.0, LG_Y + 1.18, 15.8);
    totemBody.rotation.y = Math.PI * 0.5;
    const totemBase = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.10, 0.44), darkCharcoalMat);
    totemBase.position.set(29.0, LG_Y + 0.05, 15.8);
    totemBase.rotation.y = Math.PI * 0.5;
    group.add(totemBody, totemBase);
  }

  // 2B. LG Giant Arapaima Aquarium Species Lectern & Animated Rising Micro-Bubbles (x=46.5, z=-4.5)
  {
    const aqSignTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      c.fillStyle = '#181e24';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#38bdf8';
      c.lineWidth = 4;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.font = '800 28px "Montserrat", sans-serif';
      c.fillStyle = '#67e8f9';
      c.textAlign = 'left';
      c.fillText('ARAPAIMA GIGAS', 28, 56);
      c.font = '600 16px "Inter", sans-serif';
      c.fillStyle = '#fde68a';
      c.fillText('GIANT AMAZON FRESHWATER FISH  •  LG RAINFOREST AQUARIUM', 28, 86);
      c.font = '500 15px "Inter", sans-serif';
      c.fillStyle = '#e2e8f0';
      c.fillText('• One of the world’s largest freshwater fish (up to 3m length)', 28, 130);
      c.fillText('• Air-breathing ancient species native to the Amazon River basin', 28, 158);
      c.fillText('• Please do not tap on the acrylic viewing cylinder', 28, 186);
      c.fillStyle = '#0ea5e9';
      c.fillRect(28, 210, w - 56, 22);
      c.font = '700 13px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.fillText('1 UTAMA RAINFOREST ECOLOGY EXHIBIT', w * 0.5, 226);
    });
    const lecStand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.96, 10), bronzeMat);
    lecStand.position.set(42.85, LG_Y + 0.48, -4.5);
    const lecBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.06, 14), bronzeMat);
    lecBase.position.set(42.85, LG_Y + 0.03, -4.5);
    const lecPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.48, 0.04),
      [bronzeMat, bronzeMat, bronzeMat, bronzeMat, new THREE.MeshBasicMaterial({ map: aqSignTex }), bronzeMat]
    );
    lecPanel.position.set(42.85, LG_Y + 1.02, -4.5);
    lecPanel.rotation.y = -Math.PI * 0.5;
    lecPanel.rotation.x = -0.45;
    group.add(lecStand, lecBase, lecPanel);

    // Animated rising bubble column inside the Arapaima cylinder (x=46.5, z=-4.5)
    const bubGeo = new THREE.SphereGeometry(0.032, 6, 6);
    const bubMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.58 });
    for (let i = 0; i < 12; i++) {
      const bm = new THREE.Mesh(bubGeo, bubMat);
      bm.userData.noMerge = true;
      const ox = (i % 2 === 0 ? -0.45 : 0.52) + Math.sin(i * 1.7) * 0.14;
      const oz = (i % 2 === 0 ? 0.35 : -0.28) + Math.cos(i * 2.1) * 0.14;
      bm.position.set(46.5 + ox, 0.8 + (i / 12) * 3.1, -4.5 + oz);
      group.add(bm);
      animatedObjects.push(bm);
      aqBubbles.push({ mesh: bm, baseX: 46.5 + ox, baseZ: -4.5 + oz, phase: i / 12, speed: 0.22 + (i % 3) * 0.06 });
    }
  }

  // 2C. LG350 Fish & Co. 3D Nautical Lifebuoy & Ship Lantern Sconces (x=30.5, z=22.9, video 01:39:03)
  {
    const buoyGroup = new THREE.Group();
    buoyGroup.position.set(26.4, LG_Y + 2.45, 22.82);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 10, 20), orangeBuoyMat);
    buoyGroup.add(ring);
    const bandGeo = new THREE.BoxGeometry(0.11, 0.20, 0.20);
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2;
      const band = new THREE.Mesh(bandGeo, whiteBuoyMat);
      band.position.set(Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0);
      band.rotation.z = a;
      buoyGroup.add(band);
    }
    group.add(buoyGroup);
  }

  // 2D. LG New Wing Matte Banded Concourse Floor Runner Strip (video 01:39:03)
  {
    const runnerTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
      c.fillStyle = '#e2e2e0';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#4b5056';
      c.fillRect(0, 12, w, 14);
      c.fillRect(0, h - 26, w, 14);
      c.fillStyle = '#9ca3af';
      c.fillRect(0, 34, w, 60);
      c.fillStyle = '#d4d6d8';
      for (let x = 0; x < w; x += 32) {
        c.fillRect(x, 34, 14, 60);
      }
    });
    runnerTex.wrapS = runnerTex.wrapT = THREE.RepeatWrapping;
    runnerTex.repeat.set(14, 1);
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(40.0, 2.2),
      new THREE.MeshStandardMaterial({ map: runnerTex, roughness: 0.72, metalness: 0.04 })
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(35.5, LG_Y + 0.016, 14.2);
    group.add(runner);
  }

  // ============================================================================
  // 3. 1F RAINFOREST (y = 12.0): WALL PLAQUE, PLANTER BENCHES, BURGUNDY WING SIGN,
  //    STARBUCKS WAVE-SLAT CANOPY & NANDO'S PATIO RAIL (video 00:51:39–01:16:21)
  // ============================================================================

  // 3A. "1st Floor Rainforest" Dark-Brown Architectural Wall Plaque (video 00:51:51)
  {
    const plaqueTex = makeCanvasTex(THREE, 256, 128, (c, w, h) => {
      c.fillStyle = '#3b281c';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#b4944e';
      c.fillRect(0, h - 8, w, 8);
      c.font = '700 28px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.fillText('1st Floor', 24, 52);
      c.font = '500 24px "Inter", sans-serif';
      c.fillStyle = '#e5ddd2';
      c.fillText('Rainforest', 24, 90);
    });
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.56, 0.05),
      [darkWalnutMat, darkWalnutMat, darkWalnutMat, darkWalnutMat, new THREE.MeshBasicMaterial({ map: plaqueTex }), darkWalnutMat]
    );
    plaque.position.set(18.2, F1_Y + 2.35, -13.9);
    plaque.rotation.y = 0.42;
    group.add(plaque);
  }

  // 3B. 1F Rainforest -> Highstreet Burgundy Hanging Wing Directional Sign (video 01:16:21)
  {
    const dirTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#881337';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#581c2c';
      c.fillRect(0, 0, 124, h);
      c.font = '900 32px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.fillText('1F', 62, 56);
      c.font = '700 14px "Inter", sans-serif';
      c.fillStyle = '#fda4af';
      c.fillText('RAINFOREST', 62, 86);
      c.font = '700 22px "Inter", sans-serif';
      c.textAlign = 'left';
      c.fillStyle = '#ffffff';
      c.fillText('← PROMENADE   |   HIGHSTREET & OVAL →', 144, 52);
      c.font = '600 16px "Inter", sans-serif';
      c.fillStyle = '#fecdd3';
      c.fillText('RESTROOMS  •  LIFT LOBBY  •  THE OVAL', 144, 88);
    });
    const signBox = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.68, 0.09),
      [burgundyMat, burgundyMat, burgundyMat, burgundyMat, new THREE.MeshBasicMaterial({ map: dirTex }), new THREE.MeshBasicMaterial({ map: dirTex })]
    );
    signBox.position.set(18.6, F1_Y + 4.35, 0.0);
    signBox.rotation.y = Math.PI * 0.5;
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, 1.35, 6);
    for (const rz of [-1.2, 1.2]) {
      const rod = new THREE.Mesh(rodGeo, brushedSteelMat);
      rod.position.set(18.6, F1_Y + 5.28, rz);
      group.add(rod);
    }
    group.add(signBox);
  }

  // 3C. 1F Rainforest Low White-and-Wood Rectangular Concourse Planter Benches (video 00:51:39, 01:16:09)
  {
    const benchBaseGeo = new THREE.BoxGeometry(2.6, 0.44, 0.96);
    const benchSeatGeo = new THREE.BoxGeometry(1.75, 0.06, 0.98);
    const planterBoxGeo = new THREE.BoxGeometry(0.84, 0.52, 0.96);
    const ficusCrownGeo = new THREE.DodecahedronGeometry(0.46, 1);
    const ficusTrunkGeo = new THREE.CylinderGeometry(0.04, 0.055, 0.95, 7);

    for (const [bx, bz] of [[21.8, 15.6], [28.4, 15.6]]) {
      const base = new THREE.Mesh(benchBaseGeo, whitePlasterMat);
      base.position.set(bx, F1_Y + 0.22, bz);
      const seat = new THREE.Mesh(benchSeatGeo, lightOakMat);
      seat.position.set(bx - 0.40, F1_Y + 0.46, bz);
      const planter = new THREE.Mesh(planterBoxGeo, whitePlasterMat);
      planter.position.set(bx + 0.88, F1_Y + 0.26, bz);
      const trunk = new THREE.Mesh(ficusTrunkGeo, warmWoodSlatMat);
      trunk.position.set(bx + 0.88, F1_Y + 0.96, bz);
      const crown = new THREE.Mesh(ficusCrownGeo, foliageGreenMat);
      crown.position.set(bx + 0.88, F1_Y + 1.56, bz);
      group.add(base, seat, planter, trunk, crown);
    }
  }

  // 3D. 1F Starbucks (F352) Ribbed Wave-Slat Timber Soffit Canopy (video 00:51:39)
  {
    const slatGeo = new THREE.BoxGeometry(0.10, 0.22, 1.85);
    for (let i = 0; i < 16; i++) {
      const sx = 25.8 + i * 0.62;
      const waveY = Math.sin(i * 0.52) * 0.14;
      const slat = new THREE.Mesh(slatGeo, lightOakMat);
      slat.position.set(sx, F1_Y + 3.85 + waveY, 22.1);
      group.add(slat);
    }
  }

  // ============================================================================
  // 4. 2F RAINFOREST (y = 18.0): FOOD DISTRICT BRIDGE FASCIA & FOLIAGE ARCHES,
  //    BRIDGE PORTAL LATTICE DOORS, RAINFOREST-WEST CEILING MEDALLIONS,
  //    WOOD-SLAT LED COLUMNS & ESCALATOR GLASS-CURTAIN MULLIONS
  // ============================================================================

  // 4A. 2F Rainforest Bridge-Edge "FOOD DISTRICT" Matte Black Fascia + Red/White Chevron Window Panel (bridge_05.jpg!)
  // Placed at x = 28.5..33.8, z = 12.92 — strictly outside the 2F Suspension Bridge clearance (x = 34.2..41.8)!
  {
    const fdBridgeTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#111216';
      c.fillRect(0, 0, w, h);
      c.font = '800 54px "Montserrat", "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('FOOD DISTRICT', w * 0.5, h * 0.52);
    });
    const fdFascia = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.78, 0.18),
      [
        darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat,
        darkCharcoalMat, new THREE.MeshBasicMaterial({ map: fdBridgeTex })
      ]
    );
    fdFascia.position.set(30.6, F2_Y + 3.45, 13.05);
    group.add(fdFascia);

    // Dark-charcoal perforated lattice bridge portal jambs flanking bridge entries at z = ±13.0 (bridge_05.jpg!)
    const jambGeo = new THREE.BoxGeometry(0.46, 3.6, 0.24);
    for (const sz of [-13.05, 13.05]) {
      for (const jx of [35.45, 40.55]) {
        const jamb = new THREE.Mesh(jambGeo, darkTealSteelMat);
        jamb.position.set(jx, F2_Y + 1.8, sz);
        group.add(jamb);
      }
      const header = new THREE.Mesh(new THREE.BoxGeometry(5.56, 0.34, 0.26), darkTealSteelMat);
      header.position.set(38.0, F2_Y + 3.62, sz);
      group.add(header);
    }
  }

  // 4B. 2F Food District Burgundy "MORE SEATS MORE FOOD" Portal & Green Foliage Arches (video 00:00:36)
  {
    const moreSeatsTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#701a32';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#f5d08a';
      c.lineWidth = 4;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.font = '900 34px "Montserrat", "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('MORE SEATS  •  MORE FOOD', w * 0.5, h * 0.52);
    });
    const portalHeader = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.72, 0.22),
      [burgundyMat, burgundyMat, burgundyMat, burgundyMat, burgundyMat, new THREE.MeshBasicMaterial({ map: moreSeatsTex })]
    );
    portalHeader.position.set(24.8, F2_Y + 3.35, 22.35);
    group.add(portalHeader);

    // Two arched green artificial-foliage seating tunnel frames dotted with warm fairy-light bulbs
    const archGeo = new THREE.TorusGeometry(1.85, 0.22, 8, 22, Math.PI);
    const bulbGeo = new THREE.SphereGeometry(0.042, 6, 6);
    for (const az of [22.35, 21.15]) {
      const arch = new THREE.Mesh(archGeo, foliageGreenMat);
      arch.position.set(24.8, F2_Y + 1.25, az);
      group.add(arch);
      for (let b = 0; b < 9; b++) {
        const a = (b / 8) * Math.PI;
        const bulb = new THREE.Mesh(bulbGeo, warmFairyLedMat);
        bulb.position.set(24.8 + Math.cos(a) * 1.72, F2_Y + 1.25 + Math.sin(a) * 1.72, az - 0.16);
        group.add(bulb);
      }
    }
  }

  // 4C. 2F Rainforest-West Renovated Corridor Concentric Ribbed Ceiling Medallions + Globe Pendants (video 00:04:36–00:05:12)
  {
    const outerRingGeo = new THREE.TorusGeometry(1.55, 0.08, 8, 28);
    const midRingGeo = new THREE.TorusGeometry(1.05, 0.065, 8, 24);
    const innerRingGeo = new THREE.TorusGeometry(0.56, 0.05, 8, 20);
    const coveRingGeo = new THREE.TorusGeometry(1.72, 0.06, 6, 28);
    const stemGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.85, 6);
    const globeGeo = new THREE.SphereGeometry(0.22, 12, 10);

    for (const mx of [17.5, 23.5, 29.5]) {
      const my = F2_Y + 5.62;
      const mz = -16.8;
      for (const rGeo of [outerRingGeo, midRingGeo, innerRingGeo]) {
        const ring = new THREE.Mesh(rGeo, whitePlasterMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(mx, my, mz);
        group.add(ring);
      }
      const cove = new THREE.Mesh(coveRingGeo, mauveCoveMat);
      cove.rotation.x = Math.PI / 2;
      cove.position.set(mx, my + 0.04, mz);
      const stem = new THREE.Mesh(stemGeo, brushedSteelMat);
      stem.position.set(mx, my - 0.42, mz);
      const globe = new THREE.Mesh(globeGeo, whiteLedMat);
      globe.position.set(mx, my - 0.92, mz);
      group.add(cove, stem, globe);
    }
  }

  // 4D. 2F Rainforest Perimeter Wood-Slat Column Sleeves with Staggered Vertical White LED Bars (video 00:03:24)
  {
    const rfColAngles = [0.38, 0.88, 1.32, 1.82, 2.26, 2.76, 3.52, 4.02, 4.46, 4.96, 5.40, 5.90];
    const sleeveGeo = new THREE.CylinderGeometry(0.40, 0.40, 5.45, 16);
    const ledBarGeo = new THREE.BoxGeometry(0.045, 1.35, 0.032);
    for (let ci = 0; ci < rfColAngles.length; ci++) {
      const ang = rfColAngles[ci];
      const cx = 38.0 + Math.cos(ang) * 18.25;
      const cz = Math.sin(ang) * 13.30;
      const sleeve = new THREE.Mesh(sleeveGeo, warmWoodSlatMat);
      sleeve.position.set(cx, F2_Y + 2.75, cz);
      group.add(sleeve);

      for (let lb = 0; lb < 6; lb++) {
        const la = (lb / 6) * Math.PI * 2;
        const bar = new THREE.Mesh(ledBarGeo, whiteLedMat);
        const yOff = ((lb + ci) % 3) * 0.95 + 1.35;
        bar.position.set(cx + Math.cos(la) * 0.41, F2_Y + yOff, cz + Math.sin(la) * 0.41);
        bar.rotation.y = -la;
        group.add(bar);
      }
    }
  }

  // 4E. Rainforest East Escalator Dark-Teal Steel-Mullion Glass Curtain Frame (x=57.5..68.0, z=±15.35, video 00:03:24)
  {
    const mullionGeo = new THREE.BoxGeometry(0.12, 18.0, 0.12);
    const transomGeo = new THREE.BoxGeometry(10.6, 0.10, 0.12);
    for (const sz of [-15.35, 15.35]) {
      for (let i = 0; i <= 5; i++) {
        const mx = 57.5 + i * 2.1;
        const mul = new THREE.Mesh(mullionGeo, darkTealSteelMat);
        mul.position.set(mx, GF_Y + 9.0, sz);
        group.add(mul);
      }
      for (const ty of [GF_Y + 3.0, F1_Y, F1_Y + 3.0, F2_Y, F2_Y + 3.0, F3_Y]) {
        const tr = new THREE.Mesh(transomGeo, darkTealSteelMat);
        tr.position.set(62.75, ty, sz);
        group.add(tr);
      }
    }
  }

  // ============================================================================
  // 5. 3F RAINFOREST (y = 24.0): CANOPY ECO-WALKWAY TEAK BENCHES & BOTANICAL SIGNAGE
  // ============================================================================
  {
    const ecoSignTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#14532d';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#86efac';
      c.lineWidth = 4;
      c.strokeRect(10, 10, w - 20, h - 20);
      c.font = '800 22px "Montserrat", sans-serif';
      c.fillStyle = '#fef08a';
      c.textAlign = 'center';
      c.fillText('3F RAINFOREST', w * 0.5, 48);
      c.fillText('CANOPY OVERLOOK', w * 0.5, 76);
      c.font = '500 15px "Inter", sans-serif';
      c.fillStyle = '#dcfce7';
      c.fillText('DIPTEROCARP CROWN ZONE', w * 0.5, 126);
      c.fillText('24m ABOVE KOI POND', w * 0.5, 152);
      c.fillText('OPEN-AIR GLASS FUNNEL', w * 0.5, 178);
      c.fillStyle = '#4ade80';
      c.fillRect(28, 204, w - 56, 24);
      c.font = '800 13px "Inter", sans-serif';
      c.fillStyle = '#052e16';
      c.fillText('SECRET GARDEN LIFT  →', w * 0.5, 221);
    });
    const benchGeo = new THREE.BoxGeometry(2.4, 0.08, 0.58);
    const legGeo = new THREE.BoxGeometry(0.08, 0.44, 0.52);
    for (const bx of [28.0, 38.0, 48.0]) {
      const seat = new THREE.Mesh(benchGeo, warmWoodSlatMat);
      seat.position.set(bx, F3_Y + 0.46, 20.6);
      group.add(seat);
      for (const lx of [-0.95, 0.95]) {
        const leg = new THREE.Mesh(legGeo, darkCharcoalMat);
        leg.position.set(bx + lx, F3_Y + 0.22, 20.6);
        group.add(leg);
      }
    }
    const totemPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.15, 8), darkTealSteelMat);
    totemPost.position.set(33.2, F3_Y + 0.58, 20.4);
    const totemBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.64, 0.05),
      [darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, new THREE.MeshBasicMaterial({ map: ecoSignTex })]
    );
    totemBoard.position.set(33.2, F3_Y + 1.32, 20.4);
    group.add(totemPost, totemBoard);
  }

  // Ensure castShadow = false on all decorative meshes for optimal GPU frame budget
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
    }
  });

  function update(dt, elapsed) {
    // 1. Gently rotate Hotpot Kitchen GF concourse ceiling fans
    for (let i = 0; i < ceilingFans.length; i++) {
      ceilingFans[i].rotation.y += dt * (1.85 + i * 0.12);
    }
    // 2. Subtle harmonic water bobbing for Koi pond lily pads
    for (let i = 0; i < lilyPads.length; i++) {
      const lp = lilyPads[i];
      lp.mesh.position.y = lp.baseY + Math.sin(elapsed * 1.45 + lp.phase) * 0.009;
    }
    // 3. Rising micro-bubble column inside LG Giant Arapaima Aquarium
    for (let i = 0; i < aqBubbles.length; i++) {
      const b = aqBubbles[i];
      const prog = (b.phase + elapsed * b.speed) % 1.0;
      b.mesh.position.y = 0.78 + prog * 3.25;
      b.mesh.position.x = b.baseX + Math.sin(elapsed * 2.2 + i) * 0.045;
      b.mesh.position.z = b.baseZ + Math.cos(elapsed * 1.9 + i) * 0.045;
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
