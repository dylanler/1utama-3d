// Stage 3 Fidelity World 3D Module: Rainforest Atrium (LG–3F)
// Photo-matched to the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw).
// Strictly additive via src/world/fidelity/index.js — zero edits to mallArchitecture.js / iconicAttractions.js.
// Maintains strict clearance around 2F Rainbow Suspension Bridge (x = 38.0 ± 3.8m, y = 15.6..26.5m) & all walkways/escalators.

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _rfTexSeq = 0;
function makeCanvasTex(THREE, w, h, drawFn, key) {
  return createFidelityCanvasTexture(THREE, key || `rf-${w}x${h}-${++_rfTexSeq}`, w, h, drawFn);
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

  // 1B. Hanging Treetop Adventure pricing banners & Wall-mounted AED Cabinet
  //     (Floating white plaster discs & truss catwalk removed — iconicAttractions owns Treetop Adventure poles cleanly.)
  {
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
  // 2. LG RAINFOREST (y = 0.0): ARAPAIMA AQUARIUM LECTERN & RISING BUBBLES
  //    (Duplicate LG promo totem, Fish & Co. lifebuoy & LG runner removed — zone-newwing-lg-g owns them)
  // ============================================================================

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

  // ============================================================================
  // 3. 1F RAINFOREST (y = 12.0): WALL PLAQUE, PLANTER BENCHES & STARBUCKS CANOPY
  //    (Duplicate Fish & Co. buoy, LG runner & 1F hanging sign removed)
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
    }, 'rf-1f-plaque');
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.56, 0.05),
      [darkWalnutMat, darkWalnutMat, darkWalnutMat, darkWalnutMat, new THREE.MeshBasicMaterial({ map: plaqueTex }), darkWalnutMat]
    );
    plaque.position.set(18.2, F1_Y + 2.35, -13.9);
    plaque.rotation.y = 0.42;
    group.add(plaque);
  }

  // 3C. 1F Rainforest Low White-and-Wood Rectangular Concourse Planter Benches (broad-leaf foliage cards)
  {
    const benchBaseGeo = new THREE.BoxGeometry(2.6, 0.44, 0.96);
    const benchSeatGeo = new THREE.BoxGeometry(1.75, 0.06, 0.98);
    const planterBoxGeo = new THREE.BoxGeometry(0.84, 0.52, 0.96);
    const leafBladeGeo = new THREE.PlaneGeometry(0.32, 0.68);
    const leafMat = new THREE.MeshStandardMaterial({ color: '#226b38', roughness: 0.68, side: THREE.DoubleSide });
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
      group.add(base, seat, planter, trunk);
      for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(leafBladeGeo, leafMat);
        leaf.position.set(bx + 0.88 + Math.cos(ang) * 0.18, F1_Y + 1.48 + (li % 2) * 0.14, bz + Math.sin(ang) * 0.18);
        leaf.rotation.set(0.35, ang, 0.18);
        group.add(leaf);
      }
    }
  }

  // 3D. 1F Starbucks (F352A) Ribbed Wave-Slat Timber Soffit Canopy — dynamically synced to live STORES position!
  {
    const sbStore = Array.isArray(ctx.STORES)
      ? ctx.STORES.find((s) => s.floor === 2 && (s.lot === 'F352A' || /STARBUCKS/i.test(s.name || '')))
      : null;
    const sbCenter = sbStore ? sbStore.x : 54.19;
    const sbWidth = sbStore ? sbStore.width : 5.54;
    const sbCount = Math.max(8, Math.round(sbWidth / 0.56));
    const sbStart = sbCenter - (sbCount - 1) * 0.28;
    const slatGeo = new THREE.BoxGeometry(0.10, 0.22, 1.85);
    for (let i = 0; i < sbCount; i++) {
      const sx = sbStart + i * 0.56;
      const waveY = Math.sin(i * 0.55) * 0.13;
      const slat = new THREE.Mesh(slatGeo, lightOakMat);
      slat.position.set(sx, F1_Y + 3.85 + waveY, 22.1);
      group.add(slat);
    }
  }

  // ============================================================================
  // 4. 2F RAINFOREST (y = 18.0): FOOD DISTRICT 'MORE SEATS MORE FOOD' GREENERY ARCH (POV-25!),
  //    BRIDGE PORTAL LATTICE DOORS, RAINFOREST-WEST CEILING MEDALLIONS,
  //    WOOD-SLAT LED COLUMNS & OUTSIDE ARCHITECTURAL GEAR SHELVING
  // ============================================================================

  // 4A. 2F Rainforest Suspension Bridge Portal Jambs (duplicate FOOD DISTRICT fascia removed for 2F-07 cleanliness)
  {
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

  // 4B. POV-25 HERO: 2F Food District Crimson 'MORE SEATS MORE FOOD' Perforated Steel Portal,
  //     Recessed Golden-Framed Botanical Moss & Fairy-Light Arch Tunnel, Banquette Dining Aisle,
  //     Exposed Industrial Black Ceiling Ductwork & Restroom Pictograms!
  //     Directly framed from POV-25 (cam: x=38.0, z=16.5, yaw=-PI looking +Z; LEFT=+X, RIGHT=-X),
  //     cleanly proud of z=22.46 so the old birchPier/FOOD DISTRICT Z-fighting seam at x=35.9..36.5 is 100% eliminated!
  {
    const fdArchGrp = new THREE.Group();
    fdArchGrp.position.set(0, F2_Y, 0);

    const crimsonSteelMat = new THREE.MeshStandardMaterial({ color: '#9f1924', roughness: 0.38, metalness: 0.32 });
    const crimsonDarkMat = new THREE.MeshStandardMaterial({ color: '#78121b', roughness: 0.42, metalness: 0.36 });
    const brassArchMat = new THREE.MeshStandardMaterial({ color: '#d4af48', roughness: 0.26, metalness: 0.78 });
    const banquetMetalMat = new THREE.MeshStandardMaterial({ color: '#c4ab72', roughness: 0.34, metalness: 0.65 });
    const banquetCushionMat = new THREE.MeshStandardMaterial({ color: '#b48a3e', roughness: 0.72, metalness: 0.04 });
    const blackIndustrialMat = new THREE.MeshStandardMaterial({ color: '#141519', roughness: 0.56, metalness: 0.30 });
    const ductGreyMat = new THREE.MeshStandardMaterial({ color: '#262930', roughness: 0.44, metalness: 0.58 });
    const warmTerrazzoMat = new THREE.MeshStandardMaterial({ color: '#d6c4a8', roughness: 0.34, metalness: 0.04 });
    const mossDarkMat = new THREE.MeshStandardMaterial({ color: '#1e4d23', roughness: 0.84 });
    const mossMidMat = new THREE.MeshStandardMaterial({ color: '#2f6d2c', roughness: 0.80 });
    const mossBrightMat = new THREE.MeshStandardMaterial({ color: '#588c2f', roughness: 0.76 });

    // Procedural rich organic botanical moss texture for arched barrel-vault lining
    const mossVaultTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      c.fillStyle = '#234f24';
      c.fillRect(0, 0, w, h);
      const greens = ['#193d1c', '#2b5f27', '#3f7b2c', '#5c9332', '#7ba43d', '#143317'];
      for (let i = 0; i < 650; i++) {
        const px = ((i * 73) % w);
        const py = ((i * 47 + Math.floor(i / 17) * 19) % h);
        const r = 6 + (i % 14);
        c.fillStyle = greens[i % greens.length];
        c.beginPath();
        c.arc(px, py, r, 0, Math.PI * 2);
        c.fill();
      }
      // Subtle golden fairy-light bokeh glints woven into moss canopy
      for (let i = 0; i < 42; i++) {
        const gx = ((i * 109 + 23) % w);
        const gy = ((i * 67 + 15) % h);
        const gr = c.createRadialGradient(gx, gy, 1, gx, gy, 11);
        gr.addColorStop(0, 'rgba(255, 248, 200, 0.92)');
        gr.addColorStop(0.4, 'rgba(253, 211, 77, 0.45)');
        gr.addColorStop(1, 'rgba(253, 211, 77, 0.0)');
        c.fillStyle = gr;
        c.beginPath();
        c.arc(gx, gy, 11, 0, Math.PI * 2);
        c.fill();
      }
    }, 'rf-pov25-moss-vault');
    const mossVaultMat = new THREE.MeshStandardMaterial({
      map: mossVaultTex,
      emissive: '#3a4a18',
      emissiveIntensity: 0.35,
      roughness: 0.82,
      side: THREE.DoubleSide
    });

    // Crisp perforated circular polka-dot crimson steel sheet texture (alpha cutout — ZERO Z-fighting!)
    const polkaTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#a31b26';
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      const step = 24;
      for (let y = 12; y < h; y += step) {
        for (let x = 12; x < w; x += step) {
          c.beginPath();
          c.arc(x, y, 6.2, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.globalCompositeOperation = 'source-over';
      // Crisp bevel border around screen edges
      c.strokeStyle = '#7f141d';
      c.lineWidth = 8;
      c.strokeRect(4, 4, w - 8, h - 8);
    }, 'rf-pov25-polka-steel');
    const polkaSteelMat = new THREE.MeshStandardMaterial({
      map: polkaTex,
      alphaTest: 0.45,
      roughness: 0.36,
      metalness: 0.34,
      side: THREE.DoubleSide
    });

    // Warm Amber-Orange Neon Tube Sign 'MORE SEATS MORE FOOD' on left crimson fascia panel
    const neonSignTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#9c1823';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#731119';
      c.lineWidth = 6;
      c.strokeRect(3, 3, w - 6, h - 6);

      const drawNeonLine = (text, yPos, fontSize, hasArrowO = false) => {
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = `900 ${fontSize}px "Montserrat", "Arial Black", sans-serif`;
        // Outer warm amber-orange neon halo
        c.shadowColor = '#ff7a18';
        c.shadowBlur = 18;
        c.fillStyle = '#fb923c';
        c.fillText(text, w * 0.5, yPos);
        c.shadowBlur = 8;
        c.fillStyle = '#fde68a';
        c.fillText(text, w * 0.5, yPos);
        c.shadowBlur = 0;
        // White-hot neon tube filament core
        c.fillStyle = '#fffbeb';
        c.fillText(text, w * 0.5, yPos);
        if (hasArrowO) {
          // Subtle iconic right-pointing amber neon triangle accent
          c.fillStyle = '#fff7ed';
          c.beginPath();
          c.moveTo(w * 0.41, yPos - 10);
          c.lineTo(w * 0.47, yPos);
          c.lineTo(w * 0.41, yPos + 10);
          c.closePath();
          c.fill();
        }
      };
      drawNeonLine('M  RE', 62, 42, true);
      drawNeonLine('SEATS', 110, 40, false);
      drawNeonLine('M  RE', 158, 42, true);
      drawNeonLine('FOOD', 206, 42, false);
    }, 'rf-pov25-more-seats-neon');
    const neonSignMat = new THREE.MeshStandardMaterial({
      map: neonSignTex,
      emissive: '#ff8a2a',
      emissiveMap: neonSignTex,
      emissiveIntensity: 1.05,
      roughness: 0.25
    });

    // Bright modern white restroom pictograms on dark slate wall (left of crimson portal)
    const wcPictoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#1b1d23';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      // Male figure (left)
      c.beginPath(); c.arc(76, 84, 16, 0, Math.PI * 2); c.fill();
      c.fillRect(58, 108, 36, 54);
      c.fillRect(62, 162, 12, 44);
      c.fillRect(78, 162, 12, 44);
      // Divider bar
      c.fillStyle = '#94a3b8';
      c.fillRect(126, 72, 4, 134);
      // Female figure (right)
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(180, 84, 16, 0, Math.PI * 2); c.fill();
      c.beginPath();
      c.moveTo(164, 108); c.lineTo(196, 108);
      c.lineTo(208, 166); c.lineTo(152, 166);
      c.closePath(); c.fill();
      c.fillRect(166, 166, 11, 40);
      c.fillRect(183, 166, 11, 40);
    }, 'rf-pov25-wc-picto');
    const wcPictoMat = new THREE.MeshStandardMaterial({
      map: wcPictoTex,
      emissive: '#e2e8f0',
      emissiveMap: wcPictoTex,
      emissiveIntensity: 0.45,
      roughness: 0.35
    });

    // Warm lit Food District dining hall backdrop visible deep through the golden greenery arch
    const fdInteriorTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#1e1915');
      bg.addColorStop(0.32, '#4a3520');
      bg.addColorStop(0.65, '#8c6638');
      bg.addColorStop(1, '#d9c4a3');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      // Glowing warm food stall counters in background
      for (let i = 0; i < 3; i++) {
        const sx = 32 + i * 160;
        c.fillStyle = '#271e18';
        c.fillRect(sx, 110, 140, 165);
        c.fillStyle = '#fef3c7';
        c.fillRect(sx + 10, 122, 120, 42);
        c.fillStyle = '#b45309';
        c.font = '800 16px "Montserrat", sans-serif';
        c.textAlign = 'center';
        c.fillText(['RAMEN', 'GRILL', 'TEPPAN'][i], sx + 70, 148);
        // Warm under-counter glow
        c.fillStyle = '#f59e0b';
        c.fillRect(sx + 12, 195, 116, 16);
      }
      // Hanging warm golden dining pendants
      for (let p = 0; p < 5; p++) {
        const px = 64 + p * 96;
        c.strokeStyle = '#18181b';
        c.lineWidth = 3;
        c.beginPath(); c.moveTo(px, 0); c.lineTo(px, 84); c.stroke();
        const gl = c.createRadialGradient(px, 92, 4, px, 92, 34);
        gl.addColorStop(0, '#fffbeb');
        gl.addColorStop(0.45, 'rgba(251, 191, 36, 0.72)');
        gl.addColorStop(1, 'rgba(251, 191, 36, 0)');
        c.fillStyle = gl;
        c.beginPath(); c.arc(px, 92, 34, 0, Math.PI * 2); c.fill();
      }
      // Warm perspective terrazzo aisle floor
      c.fillStyle = '#cbb38e';
      c.fillRect(0, 325, w, 187);
      c.fillStyle = 'rgba(255,244,214,0.35)';
      c.beginPath();
      c.moveTo(w * 0.36, 325); c.lineTo(w * 0.64, 325);
      c.lineTo(w * 0.85, h); c.lineTo(w * 0.15, h);
      c.closePath();
      c.fill();
    }, 'rf-pov25-fd-interior');
    const fdInteriorMat = new THREE.MeshStandardMaterial({
      map: fdInteriorTex,
      emissive: '#ffdf9e',
      emissiveMap: fdInteriorTex,
      emissiveIntensity: 0.62,
      roughness: 0.42
    });

    // Coordinates (POV-25 at x=38.0, z=16.5 looking +Z -> LEFT=+X, RIGHT=-X!)
    const zFront = 21.68; // Cleanly 0.78m proud of old birchPier z=22.46 -> ZERO Z-fighting!
    const archCX = 37.55;
    const archHalfW = 1.65; // Arch opening x = 35.90 .. 39.20
    const springY = 2.25;
    const archH = 4.38;

    // 1. Warm Terrazzo Dining Apron & Archway Floor (cleanly transitions into Food District!)
    const archFloor = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 4.4), warmTerrazzoMat);
    archFloor.rotation.x = -Math.PI / 2;
    archFloor.position.set(37.8, 0.015, 23.4);
    fdArchGrp.add(archFloor);

    // 2. Far-Left Restroom Wall & Glowing Modern Restroom Pictograms (x = 41.35 .. 44.3)
    const wcWall = new THREE.Mesh(new THREE.BoxGeometry(2.95, archH, 0.42), blackIndustrialMat);
    wcWall.position.set(42.82, archH * 0.5, zFront + 0.18);
    const wcPicto = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.18), wcPictoMat);
    wcPicto.rotation.y = Math.PI;
    wcPicto.position.set(42.45, 3.05, zFront - 0.04);
    const wcColSep = new THREE.Mesh(new THREE.BoxGeometry(0.18, archH, 0.48), whitePlasterMat);
    wcColSep.position.set(41.36, archH * 0.5, zFront + 0.14);
    fdArchGrp.add(wcWall, wcPicto, wcColSep);

    // 3. Left Crimson-Red Steel Fascia Panel + Warm Amber Neon 'MORE SEATS MORE FOOD' (x = 39.20 .. 41.28)
    const leftCrimsonBack = new THREE.Mesh(new THREE.BoxGeometry(2.08, archH, 0.24), crimsonSteelMat);
    leftCrimsonBack.position.set(40.24, archH * 0.5, zFront + 0.12);
    const neonPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 1.98), neonSignMat);
    neonPanel.rotation.y = Math.PI;
    neonPanel.position.set(40.24, 3.02, zFront - 0.02);
    // Angled sculptural architectural crimson steel fin framing lower left panel
    const lowerBrace = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.11, 0.14), crimsonDarkMat);
    lowerBrace.position.set(40.24, 1.15, zFront - 0.04);
    lowerBrace.rotation.z = 0.52;
    const baseKickL = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.28, 0.30), whitePlasterMat);
    baseKickL.position.set(40.24, 0.14, zFront + 0.10);
    fdArchGrp.add(leftCrimsonBack, neonPanel, lowerBrace, baseKickL);

    // 4. Outer Crimson Architectural Steel Frame Beams surrounding the entire portal (x = 33.25 .. 41.30)
    const topCrimsonBeam = new THREE.Mesh(new THREE.BoxGeometry(8.10, 0.34, 0.32), crimsonSteelMat);
    topCrimsonBeam.position.set(37.28, archH - 0.17, zFront + 0.08);
    fdArchGrp.add(topCrimsonBeam);
    for (const px of [33.30, 35.86, 39.24, 41.26]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, archH, 0.34), crimsonDarkMat);
      post.position.set(px, archH * 0.5, zFront + 0.08);
      fdArchGrp.add(post);
    }
    // Crimson spandrel fill corners above the semicircular arch opening (cleanly framed, zero gap!)
    const spandrelShape = new THREE.Shape();
    spandrelShape.moveTo(-archHalfW, 0);
    spandrelShape.lineTo(-archHalfW, archH - springY);
    spandrelShape.lineTo(archHalfW, archH - springY);
    spandrelShape.lineTo(archHalfW, 0);
    spandrelShape.absarc(0, 0, archHalfW - 0.04, 0, Math.PI, false);
    const spandrelMesh = new THREE.Mesh(new THREE.ShapeGeometry(spandrelShape, 24), crimsonSteelMat);
    spandrelMesh.rotation.y = Math.PI;
    spandrelMesh.position.set(archCX, springY, zFront - 0.02);
    fdArchGrp.add(spandrelMesh);

    // 5. Right Crimson Perforated Circular Polka-Dot Sloped Steel Screen (x = 33.35 .. 35.82)
    //    Cleanly conceals old birchPier Z-fighting while letting warm Food District glow peek through!
    const slopeW = 2.48;
    const slopeShape = new THREE.Shape();
    slopeShape.moveTo(0, 0);
    slopeShape.lineTo(slopeW, 0);
    slopeShape.lineTo(slopeW, 2.75);
    slopeShape.lineTo(0, 0.55);
    slopeShape.closePath();
    const slopeGeo = new THREE.ShapeGeometry(slopeShape);
    // Normalize UVs cleanly across the diagonal screen so circular polka dots stay perfectly round!
    const posAttr = slopeGeo.attributes.position;
    const uvAttr = slopeGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(i, posAttr.getX(i) / 1.4, posAttr.getY(i) / 1.4);
    }
    const polkaScreen = new THREE.Mesh(slopeGeo, polkaSteelMat);
    polkaScreen.rotation.y = Math.PI;
    polkaScreen.position.set(35.84, 0.02, zFront - 0.04); // 4cm proud -> ZERO Z-fighting!
    // Diagonal crimson steel cap rail along top edge of sloped polka-dot screen
    const diagRail = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.11, 0.14), crimsonDarkMat);
    diagRail.position.set(34.60, 1.66, zFront - 0.05);
    diagRail.rotation.z = -Math.atan2(2.20, slopeW);
    // Warm backlit Food District interior visible behind the right perforated polka-dot screen
    const rightPortalBack = new THREE.Mesh(new THREE.PlaneGeometry(2.55, archH - 0.25), fdInteriorMat);
    rightPortalBack.rotation.y = Math.PI;
    rightPortalBack.position.set(34.58, (archH - 0.25) * 0.5, zFront + 0.58);
    // Clean white architectural portal return framing far-right edge (x = 32.15 .. 33.24)
    const rightWhiteFrame = new THREE.Mesh(new THREE.BoxGeometry(1.08, archH, 0.42), whitePlasterMat);
    rightWhiteFrame.position.set(32.68, archH * 0.5, zFront + 0.16);
    fdArchGrp.add(polkaScreen, diagRail, rightPortalBack, rightWhiteFrame);

    // 6. Recessed Golden-Framed Botanical Moss & Fairy-Light Arch Tunnel (z = 21.74 .. 25.25)
    const tunnelD = 3.55;
    // Matte-black recessed inner side walls sealing tunnel cleanly
    for (const s of [-1, 1]) {
      const innerSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, springY + 0.15, tunnelD), blackIndustrialMat);
      innerSide.position.set(archCX + s * (archHalfW + 0.02), (springY + 0.15) * 0.5, zFront + tunnelD * 0.5 + 0.04);
      fdArchGrp.add(innerSide);
    }
    // Warm illuminated Food District dining hall backdrop at rear of arched tunnel
    const archBack = new THREE.Mesh(new THREE.PlaneGeometry(archHalfW * 2.1, archH - 0.2), fdInteriorMat);
    archBack.rotation.y = Math.PI;
    archBack.position.set(archCX, (archH - 0.2) * 0.5, zFront + tunnelD);
    fdArchGrp.add(archBack);

    // Curved organic moss barrel-vault ceiling shell lining the entire arch tunnel
    const vaultGeo = new THREE.CylinderGeometry(archHalfW - 0.05, archHalfW - 0.05, tunnelD - 0.08, 24, 1, true, 0, Math.PI);
    vaultGeo.rotateZ(Math.PI / 2);
    vaultGeo.rotateY(Math.PI / 2);
    const vaultMesh = new THREE.Mesh(vaultGeo, mossVaultMat);
    vaultMesh.position.set(archCX, springY, zFront + tunnelD * 0.5 + 0.04);
    fdArchGrp.add(vaultMesh);

    // 3 Receding Golden-Brass Tubular Arch Ribs + Vertical Gold Posts + Sculpted 3D Moss Clusters + Warm Fairy Lights!
    const goldArchGeo = new THREE.TorusGeometry(archHalfW - 0.08, 0.052, 10, 28, Math.PI);
    const goldLegGeo = new THREE.CylinderGeometry(0.048, 0.052, springY, 10);
    const mossClumpGeo = new THREE.DodecahedronGeometry(0.18, 1);
    const mossMats = [mossDarkMat, mossMidMat, mossBrightMat];
    const fairyBulbGeo = new THREE.SphereGeometry(0.036, 6, 6);

    const ribZs = [zFront + 0.08, zFront + 1.24, zFront + 2.40];
    for (let ri = 0; ri < ribZs.length; ri++) {
      const rz = ribZs[ri];
      const gArch = new THREE.Mesh(goldArchGeo, brassArchMat);
      gArch.position.set(archCX, springY, rz);
      fdArchGrp.add(gArch);
      for (const s of [-1, 1]) {
        const leg = new THREE.Mesh(goldLegGeo, brassArchMat);
        leg.position.set(archCX + s * (archHalfW - 0.08), springY * 0.5, rz);
        fdArchGrp.add(leg);
      }
      // Dense 3D sculpted moss & botanical clusters hugging the inside of each arch bay
      for (let m = 0; m < 12; m++) {
        const ang = 0.14 + (m / 11) * (Math.PI - 0.28);
        const rM = archHalfW - 0.14;
        const clump = new THREE.Mesh(mossClumpGeo, mossMats[(m + ri) % 3]);
        clump.position.set(
          archCX + Math.cos(ang) * rM,
          springY + Math.sin(ang) * rM,
          rz + 0.42 + ((m % 3) - 1) * 0.22
        );
        clump.scale.set(1.25, 0.85, 1.35);
        fdArchGrp.add(clump);
      }
      // Twinkling warm golden fairy-light bulbs strung cleanly along each golden arch rib!
      for (let b = 0; b < 11; b++) {
        const ang = 0.12 + (b / 10) * (Math.PI - 0.24);
        const rB = archHalfW - 0.13;
        const bulb = new THREE.Mesh(fairyBulbGeo, warmFairyLedMat);
        bulb.position.set(archCX + Math.cos(ang) * rB, springY + Math.sin(ang) * rB, rz + 0.18);
        fdArchGrp.add(bulb);
      }
    }

    // 7. Curved Fluted Champagne-Metallic Banquette Seating & Warm Dining Tables inside the Arch!
    const banqX = archCX + archHalfW - 0.42; // Left inside wall of arch (matching real photo!)
    const banqSeat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 2.75), banquetCushionMat);
    banqSeat.position.set(banqX, 0.48, zFront + 1.65);
    const banqBack = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.58, 2.75), banquetCushionMat);
    banqBack.position.set(banqX + 0.26, 0.82, zFront + 1.65);
    const banqBase = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.42, 2.70), banquetMetalMat);
    banqBase.position.set(banqX, 0.21, zFront + 1.65);
    fdArchGrp.add(banqSeat, banqBack, banqBase);
    // Vertical fluted metallic ribs along banquette front face
    const fluteGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.42, 8);
    for (let fl = 0; fl < 12; fl++) {
      const flute = new THREE.Mesh(fluteGeo, brassArchMat);
      flute.position.set(banqX - 0.31, 0.21, zFront + 0.42 + fl * 0.22);
      fdArchGrp.add(flute);
    }
    // 2 Warm Marble Bistro Tables & Dining Stools along interior dining aisle
    const bTableTopGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.05, 16);
    const bTablePedGeo = new THREE.CylinderGeometry(0.045, 0.06, 0.72, 8);
    const bStoolGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.46, 12);
    for (const tz of [zFront + 1.05, zFront + 2.25]) {
      const tt = new THREE.Mesh(bTableTopGeo, whitePlasterMat);
      tt.position.set(banqX - 0.82, 0.74, tz);
      const tp = new THREE.Mesh(bTablePedGeo, darkCharcoalMat);
      tp.position.set(banqX - 0.82, 0.36, tz);
      const st = new THREE.Mesh(bStoolGeo, banquetCushionMat);
      st.position.set(banqX - 1.38, 0.23, tz);
      fdArchGrp.add(tt, tp, st);
    }

    // 8. Exposed Matte-Black Industrial Ceiling & Cylindrical HVAC Ductwork Overhead (y = 4.42 .. 5.45)
    const indCeil = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.16, 3.6), blackIndustrialMat);
    indCeil.position.set(37.8, 5.36, zFront - 0.6);
    fdArchGrp.add(indCeil);
    const ductGeo = new THREE.CylinderGeometry(0.24, 0.24, 12.2, 14);
    ductGeo.rotateZ(Math.PI / 2);
    for (const [dy, dz] of [[4.95, zFront - 0.35], [4.78, zFront - 1.25]]) {
      const duct = new THREE.Mesh(ductGeo, ductGreyMat);
      duct.position.set(37.8, dy, dz);
      fdArchGrp.add(duct);
    }
    // Exposed steel I-beam / conduit cross-bars + warm linear wash track lighting on crimson portal
    const washTrack = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.06, 0.08), warmFairyLedMat);
    washTrack.position.set(37.4, 4.50, zFront - 0.55);
    fdArchGrp.add(washTrack);

    // 9. Upgrade Adjacent 'outside' Storefront Bay (x = 42.6 .. 46.2, z = 23.4) with Architectural Birch Outdoor-Gear Shelving
    const shelfFrameGeo = new THREE.BoxGeometry(0.08, 2.8, 0.52);
    const shelfBoardGeo = new THREE.BoxGeometry(3.2, 0.06, 0.48);
    const gearPackGeo = new THREE.BoxGeometry(0.32, 0.42, 0.20);
    const gearColors = ['#c2410c', '#15803d', '#0369a1', '#d97706', '#334155', '#b91c1c'];
    const shelfX = 44.3;
    const shelfZ = 24.45;
    for (const dx of [-1.6, 0, 1.6]) {
      const upright = new THREE.Mesh(shelfFrameGeo, lightOakMat);
      upright.position.set(shelfX + dx, 1.4, shelfZ);
      fdArchGrp.add(upright);
    }
    for (let sy = 0; sy < 4; sy++) {
      const board = new THREE.Mesh(shelfBoardGeo, lightOakMat);
      board.position.set(shelfX, 0.55 + sy * 0.65, shelfZ);
      fdArchGrp.add(board);
      for (let g = 0; g < 5; g++) {
        const pack = new THREE.Mesh(
          gearPackGeo,
          new THREE.MeshStandardMaterial({ color: gearColors[(sy * 5 + g) % gearColors.length], roughness: 0.65 })
        );
        pack.position.set(shelfX - 1.2 + g * 0.60, 0.79 + sy * 0.65, shelfZ);
        fdArchGrp.add(pack);
      }
    }

    group.add(fdArchGrp);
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

  // (Removed 18m tall teal steel-mullion curtain frame that sliced across G-07 walkway sightline)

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
