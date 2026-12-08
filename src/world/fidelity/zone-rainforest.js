// Stage 3 Fidelity World 3D Module: Rainforest Atrium (LG–3F)
// Photo-matched to the April 2025 1 Utama 4K walkthrough (https://www.youtube.com/watch?v=l3GO3u6Keaw).
// Strictly additive via src/world/fidelity/index.js — zero edits to mallArchitecture.js / iconicAttractions.js.
// Maintains strict clearance around 2F Rainbow Suspension Bridge (x = 38.0 ± 3.8m, y = 15.6..26.5m) & all walkways/escalators.

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';

// Round-33 Phase 3 (#642/#648): Own lot S343 fully so legacy beige wooden `outside` fascia/shell never bleeds over POV-25 Food District Greenery Arch!
export const externalFullFacadeLots = ['S343'];

let _rfTexSeq = 0;
function makeCanvasTex(THREE, w, h, drawFn, key, isSignage = false) {
  const tex = createFidelityCanvasTexture(THREE, key || `rf-${w}x${h}-${++_rfTexSeq}`, w, h, drawFn);
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
  }
  return tex;
}

function pruneArchBoxes(THREE, root, boxes) {
  if (!root || typeof root.traverse !== 'function') return;
  root.updateMatrixWorld(true);
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const meshBox = new THREE.Box3();
  const inBox = (v, b) =>
    v.x >= b.minX && v.x <= b.maxX &&
    v.y >= b.minY && v.y <= b.maxY &&
    v.z >= b.minZ && v.z <= b.maxZ;
  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isReflector || !obj.geometry) return;
    const g = obj.geometry;
    const pos = g.attributes && g.attributes.position;
    if (!pos) return;
    if (!g.boundingBox) g.computeBoundingBox();
    meshBox.copy(g.boundingBox).applyMatrix4(obj.matrixWorld);
    const active = boxes.filter(
      (b) =>
        meshBox.max.x >= b.minX && meshBox.min.x <= b.maxX &&
        meshBox.max.y >= b.minY && meshBox.min.y <= b.maxY &&
        meshBox.max.z >= b.minZ && meshBox.min.z <= b.maxZ
    );
    if (active.length === 0) return;
    const idx = g.index;
    const triTotal = Math.floor((idx ? idx.count : pos.count) / 3);
    let modified = false;
    for (let t = 0; t < triTotal; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      v0.fromBufferAttribute(pos, i0).applyMatrix4(obj.matrixWorld);
      v1.fromBufferAttribute(pos, i1).applyMatrix4(obj.matrixWorld);
      v2.fromBufferAttribute(pos, i2).applyMatrix4(obj.matrixWorld);
      for (let bi = 0; bi < active.length; bi++) {
        const b = active[bi];
        if (inBox(v0, b) && inBox(v1, b) && inBox(v2, b)) {
          if (idx) {
            idx.setX(t * 3 + 1, i0);
            idx.setX(t * 3 + 2, i0);
          } else {
            const x0 = pos.getX(i0), y0 = pos.getY(i0), z0 = pos.getZ(i0);
            pos.setXYZ(i1, x0, y0, z0);
            pos.setXYZ(i2, x0, y0, z0);
          }
          modified = true;
          break;
        }
      }
    }
    if (modified) {
      if (idx) idx.needsUpdate = true;
      else pos.needsUpdate = true;
    }
  });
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
      fitFillText(c, 'WELCOME TO ARBORETUM', w * 0.5, 36, w * 0.84);
      c.font = '600 18px "Inter", sans-serif';
      c.fillStyle = '#bbf7d0';
      fitFillText(c, '1 UTAMA RAINFOREST  •  ENDANGERED MALAYSIAN TREES', w * 0.5, 62, w * 0.84);
      const species = [
        ['BELIAN', 'Bornean Ironwood • Eusideroxylon zwageri'],
        ['CHENGAL', 'Peninsular Hardwood • Neobalanocarpus heimii'],
        ['TEMBUSU', 'Fragrant Canopy Tree • Fagraea fragrans'],
        ['MERANTI', 'Dipterocarp Giant • Shorea spp.'],
        ['KERUING', 'Rainforest Emergent • Dipterocarpus spp.']
      ];
      const spMaxW = w - 62 - Math.round(w * 0.08);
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
        fitFillText(c, title, 62, y + 2, spMaxW);
        c.font = '500 13px "Inter", sans-serif';
        c.fillStyle = '#374151';
        fitFillText(c, sub, 62, y + 17, spMaxW);
      });
      c.fillStyle = '#14532d';
      c.fillRect(22, h - 42, w - 44, 28);
      c.font = '700 13px "Inter", sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#fef08a';
      fitFillText(c, 'CO₂ ABSORPTION  •  LIVING INDOOR BOTANICAL SANCTUARY', w * 0.5, h - 23, (w - 44) * 0.88);
    }, null, true);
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
      fitFillText(c, 'TREETOP', w * 0.5, 44, w * 0.84);
      fitFillText(c, 'ADVENTURE', w * 0.5, 76, w * 0.84);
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
        fitFillText(c, disc, w * 0.5, y + 6, (w - 40) * 0.86);
        c.font = '900 32px "Inter", sans-serif';
        c.fillStyle = '#14532d';
        fitFillText(c, price, w * 0.5, y + 40, (w - 40) * 0.86);
      });
      c.font = '700 14px "Inter", sans-serif';
      c.fillStyle = '#dcfce7';
      fitFillText(c, 'LOT G363 • MON – FRI SERIES PASS', w * 0.5, h - 22, w * 0.84);
    }, null, true);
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
      fitFillText(c, 'AED', w * 0.5, 21, w * 0.84);
      c.fillStyle = '#dc2626';
      c.beginPath();
      c.arc(w * 0.5, 76, 24, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.fillRect(w * 0.5 - 4, 62, 8, 28);
      c.fillRect(w * 0.5 - 14, 72, 28, 8);
    }, null, true);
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
      fitFillText(c, '1 UTAMA KOI POND', w * 0.5, 42, w * 0.82);
      c.font = '600 14px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      fitFillText(c, 'PLEASE USE OFFICIAL KOI PELLETS ONLY', w * 0.5, 74, w * 0.82);
      c.fillStyle = '#bbf7d0';
      fitFillText(c, 'DO NOT TOSS COINS OR OUTSIDE FOOD', w * 0.5, 98, w * 0.82);
    }, null, true);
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
      const aqMaxW = w - 28 - Math.round(w * 0.08);
      c.font = '800 28px "Montserrat", sans-serif';
      c.fillStyle = '#67e8f9';
      c.textAlign = 'left';
      fitFillText(c, 'ARAPAIMA GIGAS', 28, 56, aqMaxW);
      c.font = '600 16px "Inter", sans-serif';
      c.fillStyle = '#fde68a';
      fitFillText(c, 'GIANT AMAZON FRESHWATER FISH  •  LG RAINFOREST AQUARIUM', 28, 86, aqMaxW);
      c.font = '500 15px "Inter", sans-serif';
      c.fillStyle = '#e2e8f0';
      fitFillText(c, '• One of the world’s largest freshwater fish (up to 3m length)', 28, 130, aqMaxW);
      fitFillText(c, '• Air-breathing ancient species native to the Amazon River basin', 28, 158, aqMaxW);
      fitFillText(c, '• Please do not tap on the acrylic viewing cylinder', 28, 186, aqMaxW);
      c.fillStyle = '#0ea5e9';
      c.fillRect(28, 210, w - 56, 22);
      c.font = '700 13px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      fitFillText(c, '1 UTAMA RAINFOREST ECOLOGY EXHIBIT', w * 0.5, 226, (w - 56) * 0.88);
    }, null, true);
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
      fitFillText(c, '1st Floor', 24, 52, w - 48);
      c.font = '500 24px "Inter", sans-serif';
      c.fillStyle = '#e5ddd2';
      fitFillText(c, 'Rainforest', 24, 90, w - 48);
    }, 'rf-1f-plaque', true);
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
      const waveY = Math.sin(i * 0.55) * 0.12;
      const slat = new THREE.Mesh(slatGeo, lightOakMat);
      slat.position.set(sx, F1_Y + 3.68 + waveY, 22.1);
      group.add(slat);
    }
  }

  // 3E. 1F Nando's (F351, vid-05 01:16:19) Photo-Matched Upgrades:
  //     (a) Circular Matte-Black Barci Rooster Medallion on Concrete Pier (x=58.10, above menu box)
  //     (b) Alternating Yellow-and-White Vertical Louvered Ceiling Fins Draped with Warm Fairy String Lights
  //     (c) Wooden A-Frame Sidewalk Chalkboard cleanly inside F351 apron (zero walkway obstruction!)
  {
    // (a) Circular Matte-Black Medallion with Red Barci Rooster Emblem on Concrete Pier (x=58.10, z=22.08)
    const barciTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#141314';
      c.fillRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      c.strokeStyle = '#ef4444';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      c.stroke();
      // Stylized Barci rooster silhouette in bold Nando's crimson
      c.fillStyle = '#ef4444';
      // Body + tail sweep
      c.beginPath();
      c.ellipse(cx + 8, cy + 12, 46, 32, -0.25, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.moveTo(cx + 34, cy - 4);
      c.quadraticCurveTo(cx + 76, cy - 44, cx + 62, cy + 16);
      c.quadraticCurveTo(cx + 50, cy + 28, cx + 28, cy + 18);
      c.closePath();
      c.fill();
      // Neck + head + comb
      c.beginPath();
      c.ellipse(cx - 26, cy - 22, 18, 28, 0.25, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(cx - 34, cy - 44, 14, 0, Math.PI * 2);
      c.fill();
      // Beak (warm yellow)
      c.fillStyle = '#facc15';
      c.beginPath();
      c.moveTo(cx - 46, cy - 46);
      c.lineTo(cx - 64, cy - 40);
      c.lineTo(cx - 46, cy - 34);
      c.closePath();
      c.fill();
      // Signature Nando's yellow heart inside chest
      c.fillStyle = '#facc15';
      c.beginPath();
      c.arc(cx - 4, cy + 6, 8, 0, Math.PI * 2);
      c.arc(cx + 8, cy + 6, 8, 0, Math.PI * 2);
      c.moveTo(cx - 12, cy + 9);
      c.lineTo(cx + 2, cy + 24);
      c.lineTo(cx + 16, cy + 9);
      c.fill();
      // Legs
      c.strokeStyle = '#ef4444';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(cx - 4, cy + 40);
      c.lineTo(cx - 10, cy + 68);
      c.moveTo(cx + 14, cy + 40);
      c.lineTo(cx + 20, cy + 68);
      c.stroke();
    }, 'rf-nandos-barci-medallion', true);

    const barciMedallion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.06, 24),
      darkCharcoalMat
    );
    barciMedallion.rotation.x = Math.PI / 2;
    barciMedallion.position.set(58.10, F1_Y + 3.55, 22.09);
    const barciFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.44, 24),
      new THREE.MeshBasicMaterial({ map: barciTex })
    );
    barciFace.rotation.y = Math.PI;
    barciFace.position.set(58.10, F1_Y + 3.55, 22.055);
    group.add(barciMedallion, barciFace);

    // (b) Alternating Yellow-and-White Vertical Louvered Ceiling Fins + Warm Fairy String Lights
    const nandoYellowFinMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.42, metalness: 0.06 });
    const nandoWhiteFinMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.44, metalness: 0.04 });
    const louverFinGeo = new THREE.BoxGeometry(0.045, 0.18, 1.48);
    let finIdx = 0;
    for (let sx = 59.53; sx <= 67.81; sx += 0.42) {
      const fin = new THREE.Mesh(louverFinGeo, finIdx % 2 === 0 ? nandoYellowFinMat : nandoWhiteFinMat);
      fin.position.set(sx, F1_Y + 2.86, 22.52);
      group.add(fin);
      finIdx++;
    }
    const fairyBulbGeo = new THREE.SphereGeometry(0.022, 6, 5);
    for (const fz of [21.96, 22.48]) {
      const pts = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const fx = 59.45 + t * 8.30;
        const sag = Math.abs(Math.sin(t * Math.PI * 4)) * 0.09;
        const fy = F1_Y + 2.75 - sag;
        pts.push(new THREE.Vector3(fx, fy, fz));
        if (i > 0 && i < 16) {
          const bulb = new THREE.Mesh(fairyBulbGeo, warmFairyLedMat);
          bulb.position.set(fx, fy - 0.015, fz);
          group.add(bulb);
        }
      }
      const strand = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.007, 4, false),
        darkCharcoalMat
      );
      group.add(strand);
    }

    // (c) Wooden A-Frame Sidewalk Chalkboard cleanly inside F351 apron (x=57.58, z=21.62, resting on y=F1_Y)
    const chalkTex = makeCanvasTex(THREE, 256, 384, (c, w, h) => {
      c.fillStyle = '#1b1d1e';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#facc15';
      c.lineWidth = 6;
      c.strokeRect(14, 14, w - 28, h - 28);
      c.font = 'italic 900 38px Georgia, serif';
      c.textAlign = 'center';
      c.fillStyle = '#ef4444';
      fitFillText(c, "Nando's", w * 0.5, 68, w * 0.80);
      c.font = '800 22px "Inter", sans-serif';
      c.fillStyle = '#facc15';
      fitFillText(c, 'FLAME-GRILLED', w * 0.5, 126, w * 0.80);
      fitFillText(c, 'PERi-PERi CHICKEN', w * 0.5, 158, w * 0.80);
      c.fillStyle = '#e5e7eb';
      c.fillRect(36, 184, w - 72, 3);
      c.font = '700 20px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      fitFillText(c, '1/4 CHICKEN + 2 SIDES', w * 0.5, 228, w * 0.80);
      c.font = '600 16px "Inter", sans-serif';
      c.fillStyle = '#fca5a5';
      fitFillText(c, 'EXTRA HOT • HOT • MEDIUM', w * 0.5, 268, w * 0.80);
      fitFillText(c, 'LEMON & HERB • MILD', w * 0.5, 296, w * 0.80);
      c.fillStyle = '#ef4444';
      c.fillRect(32, h - 62, w - 64, 34);
      c.font = '800 16px "Inter", sans-serif';
      c.fillStyle = '#ffffff';
      fitFillText(c, 'DINE-IN  •  LOT F351', w * 0.5, h - 39, w * 0.72);
    }, 'rf-nandos-aframe-chalkboard', true);

    const aFrameG = new THREE.Group();
    aFrameG.position.set(57.58, F1_Y, 21.62);
    aFrameG.rotation.y = Math.PI - 0.28;
    const chalkFaceMat = new THREE.MeshBasicMaterial({ map: chalkTex });
    const legBoardGeo = new THREE.BoxGeometry(0.56, 0.96, 0.045);
    const facePlaneGeo = new THREE.PlaneGeometry(0.48, 0.76);
    for (const s of [-1, 1]) {
      const panel = new THREE.Mesh(legBoardGeo, warmWoodSlatMat);
      panel.position.set(0, 0.466, s * 0.16);
      panel.rotation.x = -s * 0.24;
      const chalkFace = new THREE.Mesh(facePlaneGeo, chalkFaceMat);
      chalkFace.position.set(0, 0.48, s * 0.19);
      chalkFace.rotation.x = -s * 0.24;
      if (s < 0) chalkFace.rotation.y = Math.PI;
      aFrameG.add(panel, chalkFace);
    }
    group.add(aFrameG);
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

  // 4B. POV-25 HERO (Phase 4 Photo-Matched AAA Convergence — #277 / #299):
  //     2F Food District Crimson 'MORE SEATS MORE FOOD' Perforated Steel Portal,
  //     Deep Receding 4-Rib Golden-Framed Lush Moss & Fairy-Light Arch Tunnel,
  //     Moody Dark-Charcoal Dining Hall w/ Vertically Fluted Metallic Bronze Banquettes & Dining Tables,
  //     Deep Matte-Black Exposed Industrial Ceiling Plenum w/ 3D Galvanized HVAC Ducts & Steel Beams!
  //     Coordinates calibrated strictly IN FRONT of legacy S343 outside (z>=23.25), birchPier (x<=36.54, z>=22.46),
  //     S346 Mondrian bullseyes (z>=22.63), and legacy beige ceiling planks (z>=22.64) — ZERO legacy bleed!
  {
    const fdArchGrp = new THREE.Group();
    fdArchGrp.position.set(0, F2_Y, 0);

    const crimsonSteelMat = new THREE.MeshStandardMaterial({ color: '#8f1721', roughness: 0.42, metalness: 0.34 });
    const crimsonDarkMat = new THREE.MeshStandardMaterial({ color: '#6b1018', roughness: 0.46, metalness: 0.38 });
    const brassArchMat = new THREE.MeshStandardMaterial({ color: '#e6c04c', emissive: '#b58a24', emissiveIntensity: 0.22, roughness: 0.26, metalness: 0.66 });
    const yellowKickMat = new THREE.MeshStandardMaterial({ color: '#cca434', roughness: 0.36, metalness: 0.38 });
    const banquetBronzeMat = new THREE.MeshStandardMaterial({ color: '#9c7d4d', roughness: 0.30, metalness: 0.72 });
    const banquetFluteDarkMat = new THREE.MeshStandardMaterial({ color: '#473620', roughness: 0.44, metalness: 0.56 });
    const banquetLeatherMat = new THREE.MeshStandardMaterial({ color: '#6b4528', roughness: 0.56, metalness: 0.08 });
    const diningTableWoodMat = new THREE.MeshStandardMaterial({ color: '#593c24', roughness: 0.42, metalness: 0.06 });
    const blackIndustrialMat = new THREE.MeshStandardMaterial({ color: '#1a1a1d', roughness: 0.70, metalness: 0.22 });
    const steelBeamMat = new THREE.MeshStandardMaterial({ color: '#22262e', roughness: 0.52, metalness: 0.58 });
    const glossyBlackWallMat = new THREE.MeshStandardMaterial({ color: '#121419', roughness: 0.18, metalness: 0.16 });
    const tealDadoMat = new THREE.MeshStandardMaterial({ color: '#1c3f48', roughness: 0.32, metalness: 0.14 });
    const galvDuctMat = new THREE.MeshStandardMaterial({ color: '#4a515b', roughness: 0.54, metalness: 0.56 });
    const galvFlangeMat = new THREE.MeshStandardMaterial({ color: '#292e36', roughness: 0.48, metalness: 0.68 });
    const matteTerrazzoMat = new THREE.MeshStandardMaterial({ color: '#d7c9b2', roughness: 0.56, metalness: 0.04 });

    // Surgically prune legacy mallArchitecture projecting FOOD DISTRICT blade sign clipping red portal rail & HVAC duct!
    if (ctx.architecture && ctx.architecture.root) {
      pruneArchBoxes(THREE, ctx.architecture.root, [
        { minX: 35.40, maxX: 36.45, minY: F2_Y + 3.00, maxY: F2_Y + 4.65, minZ: 21.15, maxZ: 22.95 }
      ]);
    }
    const archGlassMat = new THREE.MeshStandardMaterial({
      color: '#cfe0ec',
      transparent: true,
      opacity: 0.20,
      roughness: 0.10,
      metalness: 0.16,
      depthWrite: false
    });
    const innerEdgeLedMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.45, 1.32, 0.96),
      toneMapped: false
    });
    const fairyWireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.22, 0.96, 0.45),
      toneMapped: false
    });
    const fairyBulbGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.75, 1.48, 0.85),
      toneMapped: false
    });
    const pendantShadeMat = new THREE.MeshStandardMaterial({ color: '#1f2228', roughness: 0.40, metalness: 0.60 });
    const pendantBulbMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.55, 1.25, 0.72),
      toneMapped: false
    });

    // Vertical White Subway-Tile Pilaster Texture separating glossy black restroom wall & red steel portal
    const subwayTileTex = makeCanvasTex(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#dfe3e8';
      c.fillRect(0, 0, w, h);
      const rowH = 24;
      for (let r = 0; r < h / rowH; r++) {
        const y = r * rowH;
        const off = (r % 2) * 32;
        for (let x = -32; x < w + 32; x += 64) {
          c.fillStyle = '#f8fafc';
          c.fillRect(x + off + 2, y + 2, 60, rowH - 3);
        }
      }
    }, 'rf-pov25-subway-tile');
    const subwayTileMat = new THREE.MeshStandardMaterial({ map: subwayTileTex, roughness: 0.26, metalness: 0.04 });

    // Dense Multi-Layered Faux-Moss & Lush Tropical Foliage Vault Texture w/ Criss-Crossing Golden Fairy Lights
    const mossVaultTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      c.fillStyle = '#153416';
      c.fillRect(0, 0, w, h);
      const greens = ['#112b13', '#1c471b', '#285e21', '#387627', '#4d8c2d', '#689e34', '#7db03b', '#173c18'];
      for (let i = 0; i < 1650; i++) {
        const px = (i * 73 + Math.floor(i / 29) * 19) % w;
        const py = (i * 47 + Math.floor(i / 23) * 17) % h;
        const rx = 5 + (i % 10);
        const ry = 2.5 + (i % 5);
        c.fillStyle = greens[i % greens.length];
        c.save();
        c.translate(px, py);
        c.rotate((i % 9) * 0.36);
        c.beginPath();
        c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
      // Criss-crossing delicate warm golden fairy-light filament strands
      c.strokeStyle = 'rgba(255, 224, 130, 0.42)';
      c.lineWidth = 1.4;
      for (let s = 0; s < 14; s++) {
        c.beginPath();
        c.moveTo(0, (s * 24) % h);
        c.lineTo(w, (s * 24 + 92) % h);
        c.stroke();
        c.beginPath();
        c.moveTo(0, (s * 24 + 78) % h);
        c.lineTo(w, (s * 24 - 14 + h) % h);
        c.stroke();
      }
      // Sparkling pinpoint warm golden fairy-light blooms
      for (let i = 0; i < 110; i++) {
        const gx = (i * 83 + 13) % w;
        const gy = (i * 59 + 9) % h;
        const gr = c.createRadialGradient(gx, gy, 0.5, gx, gy, 7.2);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.32, 'rgba(254, 240, 138, 0.95)');
        gr.addColorStop(1, 'rgba(251, 191, 36, 0)');
        c.fillStyle = gr;
        c.beginPath();
        c.arc(gx, gy, 7.2, 0, Math.PI * 2);
        c.fill();
      }
    }, 'rf-pov25-moss-vault-v3');
    mossVaultTex.wrapS = THREE.RepeatWrapping;
    mossVaultTex.wrapT = THREE.RepeatWrapping;
    const mossVaultMat = new THREE.MeshStandardMaterial({
      map: mossVaultTex,
      emissive: '#3e5415',
      emissiveMap: mossVaultTex,
      emissiveIntensity: 0.55,
      roughness: 0.84,
      side: THREE.DoubleSide
    });

    // Lush Multi-Layered Alpha-Cutout Trailing Botanical Fronds (ferns + hanging ivy clusters — ZERO spheres!)
    const trailingFrondTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const cols = ['#163f18', '#245c22', '#3a7a2b', '#569433', '#71a83c'];
      for (let stem = 0; stem < 4; stem++) {
        const sx = 22 + stem * 28;
        c.strokeStyle = '#1b471d';
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(sx, 2);
        c.quadraticCurveTo(sx + (stem % 2 === 0 ? 10 : -10), 62, sx + (stem % 2 === 0 ? -4 : 6), 116);
        c.stroke();
        for (let lf = 0; lf < 10; lf++) {
          const ly = 12 + lf * 10;
          const side = lf % 2 === 0 ? 1 : -1;
          c.fillStyle = cols[(stem + lf) % cols.length];
          c.save();
          c.translate(sx + side * 8, ly);
          c.rotate(side * 0.55);
          c.beginPath();
          c.ellipse(0, 0, 12, 4.5, 0, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }
      }
    }, 'rf-pov25-trailing-fronds-v3');
    const trailingFrondMat = new THREE.MeshStandardMaterial({
      map: trailingFrondTex,
      alphaTest: 0.36,
      roughness: 0.76,
      side: THREE.DoubleSide
    });

    // True Repeating Circular Alpha-Cutout Perforated Dark-Crimson Steel Texture (100% across ENTIRE triangle!)
    const polkaTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#8e1721';
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      const step = 32;
      for (let y = 16; y < h; y += step) {
        for (let x = 16; x < w; x += step) {
          c.beginPath();
          c.arc(x, y, 8.2, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.globalCompositeOperation = 'source-over';
    }, 'rf-pov25-polka-steel-v3');
    polkaTex.wrapS = THREE.RepeatWrapping;
    polkaTex.wrapT = THREE.RepeatWrapping;
    const polkaSteelMat = new THREE.MeshStandardMaterial({
      map: polkaTex,
      alphaTest: 0.5,
      roughness: 0.38,
      metalness: 0.36,
      side: THREE.DoubleSide
    });

    // Slender Glowing Warm Amber-Orange Neon Tube Letters Directly on Transparent Alpha
    // Staggered layout: M▶RE /   SEATS / M▶RE /   FOOD with hollow outlined triangle ▶!
    const neonSignTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const drawHollowTri = (cx, cy, r) => {
        c.beginPath();
        c.moveTo(cx - r * 0.75, cy - r * 0.85);
        c.lineTo(cx + r * 0.95, cy);
        c.lineTo(cx - r * 0.75, cy + r * 0.85);
        c.closePath();
        c.stroke();
      };
      const drawNeon = (text, xPos, yPos, fontSize, triX = null) => {
        const maxW = Math.max(40, w - xPos - 22);
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.font = `700 ${fontSize}px "Montserrat", "Helvetica Neue", sans-serif`;
        c.shadowColor = '#ff6b1a';
        c.shadowBlur = 18;
        c.strokeStyle = '#fb923c';
        c.lineWidth = 4.6;
        c.strokeText(text, xPos, yPos, maxW);
        if (triX !== null) drawHollowTri(triX, yPos, 11);
        c.shadowBlur = 7;
        c.strokeStyle = '#fff7ed';
        c.lineWidth = 2.2;
        c.strokeText(text, xPos, yPos, maxW);
        c.fillStyle = '#fffbeb';
        fitFillText(c, text, xPos, yPos, maxW);
        if (triX !== null) drawHollowTri(triX, yPos, 11);
        c.shadowBlur = 0;
      };
      drawNeon('M   RE', 34, 54, 40, 84);
      drawNeon('SEATS', 68, 104, 38, null);
      drawNeon('M   RE', 34, 154, 40, 84);
      drawNeon('FOOD', 68, 204, 40, null);
    }, 'rf-pov25-more-seats-neon-v2', true);
    const neonSignMat = new THREE.MeshBasicMaterial({
      map: neonSignTex,
      transparent: true,
      depthWrite: false,
      color: new THREE.Color(1.22, 1.05, 0.92),
      toneMapped: false
    });

    // Flush White Minimalist Restroom Pictograms on Transparent Alpha
    const wcPictoTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#f8fafc';
      c.beginPath(); c.arc(76, 86, 13, 0, Math.PI * 2); c.fill();
      c.fillRect(62, 106, 28, 48);
      c.fillRect(64, 154, 10, 42);
      c.fillRect(78, 154, 10, 42);
      c.fillStyle = 'rgba(248,250,252,0.55)';
      c.fillRect(126, 76, 3, 120);
      c.fillStyle = '#f8fafc';
      c.beginPath(); c.arc(178, 86, 13, 0, Math.PI * 2); c.fill();
      c.beginPath();
      c.moveTo(165, 106); c.lineTo(191, 106);
      c.lineTo(202, 160); c.lineTo(154, 160);
      c.closePath(); c.fill();
      c.fillRect(167, 160, 9, 36);
      c.fillRect(180, 160, 9, 36);
    }, 'rf-pov25-wc-picto-v2');
    const wcPictoMat = new THREE.MeshBasicMaterial({
      map: wcPictoTex,
      transparent: true,
      depthWrite: false
    });

    // Deep Perspective Moody Dark-Charcoal Food District Dining Corridor Backdrop (seals z=23.22 cleanly IN FRONT of S343!)
    const fdDeepArchTex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
      // Deep moody dark charcoal industrial food-hall interior
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0d0f13');
      bg.addColorStop(0.35, '#171615');
      bg.addColorStop(0.68, '#26201a');
      bg.addColorStop(1, '#9c8c76');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      // Perspective receding warm-lit terrazzo dining aisle floor blending seamlessly into foreground terrazzo!
      c.fillStyle = '#cdbca4';
      c.beginPath();
      c.moveTo(w * 0.26, h * 0.68);
      c.lineTo(w * 0.74, h * 0.68);
      c.lineTo(w * 1.0, h);
      c.lineTo(0, h);
      c.closePath();
      c.fill();

      // Warm golden light pools falling onto the receding dining aisle
      for (let i = 0; i < 3; i++) {
        const py = h * (0.74 + i * 0.09);
        const rx = 55 + i * 38;
        const gr = c.createRadialGradient(w * 0.5, py, 6, w * 0.5, py, rx);
        gr.addColorStop(0, 'rgba(255, 232, 178, 0.36)');
        gr.addColorStop(1, 'rgba(255, 220, 150, 0)');
        c.fillStyle = gr;
        c.beginPath(); c.ellipse(w * 0.5, py, rx, rx * 0.28, 0, 0, Math.PI * 2); c.fill();
      }

      // Recessed warm-lit Food District stall counters & pendant lights along far back wall
      for (let s = 0; s < 3; s++) {
        const sx = 96 + s * 136;
        c.fillStyle = '#2d231b';
        c.fillRect(sx, 215, 112, 118);
        const stallGlow = c.createLinearGradient(sx, 218, sx, 285);
        stallGlow.addColorStop(0, 'rgba(255, 218, 148, 0.50)');
        stallGlow.addColorStop(1, 'rgba(180, 115, 45, 0.10)');
        c.fillStyle = stallGlow;
        c.fillRect(sx + 6, 222, 100, 62);
        const pg = c.createRadialGradient(sx + 56, 206, 2, sx + 56, 206, 28);
        pg.addColorStop(0, '#fffbeb');
        pg.addColorStop(0.45, 'rgba(251, 191, 36, 0.62)');
        pg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = pg;
        c.beginPath(); c.arc(sx + 56, 206, 28, 0, Math.PI * 2); c.fill();
      }

      // Warm backlit receding yellow-framed dining booths & subtle distant dining patrons
      c.strokeStyle = 'rgba(218, 178, 62, 0.68)';
      c.lineWidth = 5;
      c.strokeRect(118, 178, 276, 168);
      for (const [px, py, col] of [[218, 326, '#3a2d28'], [294, 330, '#273038'], [342, 338, '#5a3928']]) {
        c.fillStyle = col;
        c.beginPath(); c.arc(px, py - 24, 9, 0, Math.PI * 2); c.fill();
        c.fillRect(px - 11, py - 14, 22, 34);
      }
      // Distant moss arch continuation silhouette + glowing gold inner ribs
      c.strokeStyle = 'rgba(54, 114, 42, 0.78)';
      c.lineWidth = 22;
      c.beginPath();
      c.arc(w * 0.5, 255, 152, Math.PI, 0);
      c.stroke();
      c.strokeStyle = 'rgba(235, 196, 78, 0.85)';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(w * 0.5, 255, 140, Math.PI, 0);
      c.stroke();
    }, 'rf-pov25-fd-deep-arch-r31');
    const fdDeepArchMat = new THREE.MeshStandardMaterial({
      map: fdDeepArchTex,
      emissive: '#f5cfa0',
      emissiveMap: fdDeepArchTex,
      emissiveIntensity: 0.36,
      roughness: 0.58
    });

    // Cohesive Dark Slatted Charcoal Dining Paneling + Warm Brass Wall Sconces (seals z=22.36 IN FRONT of S346 3-circle wall & birchPier!)
    const fdSideMoodyTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#121418');
      bg.addColorStop(0.55, '#191b20');
      bg.addColorStop(0.80, '#241e19');
      bg.addColorStop(1, '#3b3229');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      // Crisp vertical dark charcoal timber/steel architectural slats
      for (let x = 0; x < w; x += 16) {
        c.fillStyle = '#0d0f12';
        c.fillRect(x, 0, 5, 370);
        c.fillStyle = 'rgba(255,255,255,0.035)';
        c.fillRect(x + 6, 0, 2, 370);
      }
      // Horizontal brushed-brass dado rail + dark walnut lower wainscoting
      c.fillStyle = '#2d2219';
      c.fillRect(0, 368, w, 144);
      c.fillStyle = '#b59245';
      c.fillRect(0, 364, w, 5);
      // 2 Refined warm brass architectural wall sconces casting upward & downward amber cones
      for (const sx of [78, 184]) {
        const upCone = c.createRadialGradient(sx, 182, 4, sx, 160, 56);
        upCone.addColorStop(0, 'rgba(255, 226, 164, 0.72)');
        upCone.addColorStop(0.45, 'rgba(222, 152, 62, 0.24)');
        upCone.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = upCone;
        c.beginPath(); c.arc(sx, 168, 56, 0, Math.PI * 2); c.fill();
        const dnCone = c.createRadialGradient(sx, 224, 4, sx, 246, 52);
        dnCone.addColorStop(0, 'rgba(255, 220, 152, 0.62)');
        dnCone.addColorStop(0.5, 'rgba(212, 142, 54, 0.20)');
        dnCone.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = dnCone;
        c.beginPath(); c.arc(sx, 238, 52, 0, Math.PI * 2); c.fill();
        // Slim brushed-brass cylindrical sconce body
        c.fillStyle = '#c8a24a';
        c.fillRect(sx - 6, 188, 12, 32);
        c.fillStyle = '#fffbeb';
        c.fillRect(sx - 5, 186, 10, 4);
        c.fillRect(sx - 5, 218, 10, 4);
      }
    }, 'rf-pov25-fd-side-slatted-r31');
    const fdSideMoodyMat = new THREE.MeshStandardMaterial({
      map: fdSideMoodyTex,
      emissive: '#e9c392',
      emissiveMap: fdSideMoodyTex,
      emissiveIntensity: 0.30,
      roughness: 0.56
    });

    // Coordinates (POV-25 R31 cam: x=37.9, y=19.65, z=18.45, yaw=-PI, pitch=0.06 looking +Z!)
    // zFront=21.85, zTunnelBack=22.86 (strictly 8cm IN FRONT of legacy S343 black curb z=22.94 -> ZERO black floor bar!)
    const zFront = 21.85;
    const zTunnelBack = 22.86;
    const tunnelD = zTunnelBack - zFront; // 1.01m deep 4-rib receding moss & fairy-light arch tunnel
    const archCX = 38.02;
    const archHalfW = 1.42; // Opening x = 36.60 .. 39.44
    const springY = 1.98;
    const archH = 3.74;     // Portal header beam at y=3.74

    // 1. Warm Matte Beige Terrazzo Floor threshold pad cleanly framing Food District entry (sealing full portal + owned S343 width!)
    const archFloor = new THREE.Mesh(new THREE.PlaneGeometry(12.80, 3.0), matteTerrazzoMat);
    archFloor.rotation.x = -Math.PI / 2;
    archFloor.position.set(40.16, 0.018, 21.85);
    fdArchGrp.add(archFloor);

    // 2. Glossy Black Restroom Wall (x = 41.40..46.54, sealing full owned S343 lot cleanly up to S342 SALOMON & matte-charcoal plenum!),
    //    Offset Teal Dado (ZERO Z-fight w/ subway pilaster!), Flush White Icons, White Subway-Tile Pilaster + Solid East Return!
    const wcWall = new THREE.Mesh(new THREE.BoxGeometry(5.14, archH + 0.65, 0.36), glossyBlackWallMat);
    wcWall.position.set(43.97, (archH + 0.65) * 0.5, zFront + 0.16);
    const wcEastReturn = new THREE.Mesh(new THREE.BoxGeometry(0.24, archH + 0.65, 1.48), glossyBlackWallMat);
    wcEastReturn.position.set(46.42, (archH + 0.65) * 0.5, zFront + 0.72);
    const wcEastDado = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.18, 1.44), tealDadoMat);
    wcEastDado.position.set(46.56, 0.60, zFront + 0.72);
    // Offset cleanly 0.04m East of subwayPilaster (41.04..41.40) and +0.008m proud -> ZERO Z-fighting stitch seam!
    const wcDado = new THREE.Mesh(new THREE.BoxGeometry(5.04, 1.18, 0.06), tealDadoMat);
    wcDado.position.set(43.96, 0.60, zFront - 0.038);
    const wcPicto = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 1.02), wcPictoMat);
    wcPicto.rotation.y = Math.PI;
    wcPicto.position.set(42.10, 2.66, zFront - 0.045);
    const subwayPilaster = new THREE.Mesh(new THREE.BoxGeometry(0.36, archH + 0.60, 0.40), subwayTileMat);
    subwayPilaster.position.set(41.22, (archH + 0.60) * 0.5, zFront + 0.14);
    fdArchGrp.add(wcWall, wcEastReturn, wcEastDado, wcDado, wcPicto, subwayPilaster);

    // 3. Left Matte Dark-Crimson Steel Panel (x = 39.46..41.04) w/ TRUE `\` Diagonal Cut
    //    (Open dark glass triangle sits in BOTTOM-LEFT corner below 'FOOD' matching real photo!)
    const leftW = 1.58;
    const leftCutShape = new THREE.Shape();
    // rotation.y=PI maps local x=0 -> screen LEFT (x=41.04, next to subway pilaster), x=leftW -> screen RIGHT (arch!)
    leftCutShape.moveTo(0, 1.24);
    leftCutShape.lineTo(0, archH);
    leftCutShape.lineTo(leftW, archH);
    leftCutShape.lineTo(leftW, 0);
    leftCutShape.lineTo(leftW - 0.14, 0);
    leftCutShape.closePath();
    const leftPanelMesh = new THREE.Mesh(new THREE.ShapeGeometry(leftCutShape), crimsonSteelMat);
    leftPanelMesh.rotation.y = Math.PI;
    leftPanelMesh.position.set(41.04, 0, zFront + 0.02);

    // Open dark glass triangle inset in bottom-LEFT corner below 'FOOD'
    const glassTriShape = new THREE.Shape();
    glassTriShape.moveTo(0, 0);
    glassTriShape.lineTo(leftW - 0.14, 0);
    glassTriShape.lineTo(0, 1.24);
    glassTriShape.closePath();
    const leftGlassTri = new THREE.Mesh(new THREE.ShapeGeometry(glassTriShape), archGlassMat);
    leftGlassTri.rotation.y = Math.PI;
    leftGlassTri.position.set(41.04, 0, zFront + 0.04);

    // Crimson diagonal mullion bar accentuating the `\` cut edge below 'FOOD'
    const leftDiagLen = Math.hypot(leftW - 0.14, 1.24);
    const leftDiagBar = new THREE.Mesh(new THREE.BoxGeometry(leftDiagLen, 0.075, 0.10), crimsonDarkMat);
    leftDiagBar.position.set(41.04 - (leftW - 0.14) * 0.5, 0.62, zFront);
    leftDiagBar.rotation.z = Math.atan2(1.24, leftW - 0.14);

    // Dark recessed vestibule backing behind bottom-left triangle sealing up into industrial plenum
    const leftTriBack = new THREE.Mesh(new THREE.PlaneGeometry(leftW + 0.25, archH + 0.60), blackIndustrialMat);
    leftTriBack.rotation.y = Math.PI;
    leftTriBack.position.set(40.25, (archH + 0.60) * 0.5, zFront + 0.42);

    // Glowing warm amber-orange neon tube letters mounted 4cm proud on matte dark-crimson steel
    const neonPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.56), neonSignMat);
    neonPanel.rotation.y = Math.PI;
    neonPanel.position.set(40.25, 2.58, zFront - 0.03);
    fdArchGrp.add(leftPanelMesh, leftGlassTri, leftDiagBar, leftTriBack, neonPanel);

    // 4. Open Dark-Crimson Architectural Steel Portal Frame — split cleanly at S346/S343 boundary (x=35.86) so zero single beam straddles lots!
    const topCrimsonBeamW = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.14, 0.22), crimsonSteelMat);
    topCrimsonBeamW.position.set(34.76, archH - 0.07, zFront + 0.06);
    const topCrimsonBeamE = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.14, 0.22), crimsonSteelMat);
    topCrimsonBeamE.position.set(38.50, archH - 0.07, zFront + 0.06);
    fdArchGrp.add(topCrimsonBeamW, topCrimsonBeamE);
    for (const px of [33.76, 36.56, 39.48, 41.04]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, archH, 0.24), crimsonDarkMat);
      post.position.set(px, archH * 0.5, zFront + 0.06);
      fdArchGrp.add(post);
    }

    // 5. Right Perforated Crimson Steel Triangular Gusset — True Repeating Circular Holes Across ENTIRE Triangle (`\` Slope!)
    const slopeW = 2.78; // Spans x = 36.56 (arch) -> 33.78 (right portal post)
    const slopeShape = new THREE.Shape();
    slopeShape.moveTo(0, 0);
    slopeShape.lineTo(slopeW, 0);
    slopeShape.lineTo(slopeW, 0.34);
    slopeShape.lineTo(0, 2.38);
    slopeShape.closePath();
    const slopeGeo = new THREE.ShapeGeometry(slopeShape);
    const posAttr = slopeGeo.attributes.position;
    const uvAttr = slopeGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(i, posAttr.getX(i) / 0.88, posAttr.getY(i) / 0.88);
    }
    const polkaScreen = new THREE.Mesh(slopeGeo, polkaSteelMat);
    polkaScreen.rotation.y = Math.PI;
    polkaScreen.position.set(36.56, 0.02, zFront - 0.02);
    const diagRail = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(slopeW, 2.04), 0.085, 0.11), crimsonDarkMat);
    diagRail.position.set(36.56 - slopeW * 0.5, 1.36, zFront - 0.03);
    diagRail.rotation.z = Math.atan2(2.04, slopeW);

    // Cohesive dark slatted charcoal dining paneling split cleanly at x=35.86 & rising cleanly into the dark industrial plenum!
    const rightPortalBackW = new THREE.Mesh(new THREE.PlaneGeometry(2.02, archH + 0.65), fdSideMoodyMat);
    rightPortalBackW.rotation.y = Math.PI;
    rightPortalBackW.position.set(34.79, (archH + 0.65) * 0.5, 22.36);
    const rightPortalBackE = new THREE.Mesh(new THREE.PlaneGeometry(0.64, archH + 0.65), fdSideMoodyMat);
    rightPortalBackE.rotation.y = Math.PI;
    rightPortalBackE.position.set(36.24, (archH + 0.65) * 0.5, 22.36);
    const rightPortalMullion = new THREE.Mesh(new THREE.BoxGeometry(0.12, archH + 0.65, 0.12), blackIndustrialMat);
    rightPortalMullion.position.set(35.86, (archH + 0.65) * 0.5, 22.36);
    // Clean white plaster structural end pier sealing right frame edge cleanly back to z=23.25 (capped at archH=3.74 -> 0 clip on S346-S347 fascia!)
    const rightWhiteCol = new THREE.Mesh(new THREE.BoxGeometry(0.64, archH, 1.44), whitePlasterMat);
    rightWhiteCol.position.set(33.44, archH * 0.5, zFront + 0.68);
    // Cleanly offset double-sided FOOD DISTRICT blade sign suspended 0.22m BELOW the red top portal beam (ZERO rail/pipe clip!)
    const fdBladeTex = makeCanvasTex(THREE, 256, 96, (c, w, h) => {
      c.fillStyle = '#14151a';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#9f1239';
      c.fillRect(0, h - 10, w, 10);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '800 22px "Montserrat", "Inter", sans-serif';
      fitFillText(c, 'FOOD DISTRICT', w * 0.5, h * 0.44, w * 0.84);
    }, 'rf-pov25-fd-blade-r31', true);
    const fdBladeMat = new THREE.MeshStandardMaterial({ map: fdBladeTex, emissive: '#ffffff', emissiveMap: fdBladeTex, emissiveIntensity: 0.28, roughness: 0.34 });
    const fdBladeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.34, 0.84),
      [fdBladeMat, fdBladeMat, crimsonDarkMat, crimsonDarkMat, crimsonDarkMat, crimsonDarkMat]
    );
    fdBladeMesh.position.set(35.75, 3.22, zFront + 0.04); // Top at 3.39 -> 0.21m clear below red rail bottom (3.60)!
    for (const rz of [-0.26, 0.26]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), blackIndustrialMat);
      rod.position.set(35.75, 3.50, zFront + 0.04 + rz);
      fdArchGrp.add(rod);
    }
    fdArchGrp.add(polkaScreen, diagRail, rightPortalBackW, rightPortalBackE, rightPortalMullion, rightWhiteCol, fdBladeMesh);

    // 6. Deep Receding 4-Rib Golden-Framed Continuous Lush Moss & Fairy-Light Arch Tunnel (strictly inside owned S343 x>=36.50, sealed up into plenum!)
    for (const s of [-1, 1]) {
      const innerSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, archH + 0.65, tunnelD + 0.12), blackIndustrialMat);
      innerSide.position.set(archCX + s * (archHalfW + 0.06), (archH + 0.65) * 0.5, zFront + tunnelD * 0.5 + 0.04);
      fdArchGrp.add(innerSide);
    }
    // Seamless deep moody Food District dining hall backdrop sealing z=22.86 cleanly up into industrial plenum (zero upper spandrel peek!)
    const archBack = new THREE.Mesh(new THREE.PlaneGeometry(archHalfW * 2.18, archH + 0.72), fdDeepArchMat);
    archBack.rotation.y = Math.PI;
    archBack.position.set(archCX, (archH + 0.72) * 0.5, zTunnelBack);
    fdArchGrp.add(archBack);

    // Continuous dense curved lush faux-moss vault barrel lining across FULL tunnel depth
    const vaultGeo = new THREE.CylinderGeometry(archHalfW - 0.03, archHalfW - 0.03, tunnelD - 0.02, 36, 1, true, 0, Math.PI);
    vaultGeo.rotateZ(Math.PI / 2);
    vaultGeo.rotateY(Math.PI / 2);
    const vaultMesh = new THREE.Mesh(vaultGeo, mossVaultMat);
    vaultMesh.position.set(archCX, springY, zFront + tunnelD * 0.5 + 0.02);
    fdArchGrp.add(vaultMesh);

    // 4 Receding Golden-Yellow Steel Arch Ribs + Glazed Side Legs (0.76m yellow kickplates) + Warm LEDs + Lush Trailing Fronds + Criss-Crossing Fairy-Light Strands!
    const goldArchGeo = new THREE.TorusGeometry(archHalfW - 0.055, 0.056, 10, 32, Math.PI);
    const innerLedArcGeo = new THREE.TorusGeometry(archHalfW - 0.112, 0.018, 6, 32, Math.PI);
    const goldLegGeo = new THREE.BoxGeometry(0.082, springY, 0.082);
    const kickPlateGeo = new THREE.BoxGeometry(0.055, 0.76, 0.34);
    const sideGlassGeo = new THREE.PlaneGeometry(0.32, springY - 0.78);
    const frondCardGeo = new THREE.PlaneGeometry(0.50, 0.36);
    const tinyBulbGeo = new THREE.SphereGeometry(0.021, 5, 5);

    const ribZs = [zFront + 0.04, zFront + 0.37, zFront + 0.70, zFront + 0.99];
    for (let ri = 0; ri < ribZs.length; ri++) {
      const rz = ribZs[ri];
      const gArch = new THREE.Mesh(goldArchGeo, brassArchMat);
      gArch.position.set(archCX, springY, rz);
      const ledArc = new THREE.Mesh(innerLedArcGeo, innerEdgeLedMat);
      ledArc.position.set(archCX, springY, rz + 0.02);
      fdArchGrp.add(gArch, ledArc);

      for (const s of [-1, 1]) {
        const legX = archCX + s * (archHalfW - 0.055);
        const leg = new THREE.Mesh(goldLegGeo, brassArchMat);
        leg.position.set(legX, springY * 0.5, rz);
        fdArchGrp.add(leg);
        if (ri < ribZs.length - 1) {
          const midZ = rz + 0.165;
          const kick = new THREE.Mesh(kickPlateGeo, yellowKickMat);
          kick.position.set(legX, 0.38, midZ);
          const sGlass = new THREE.Mesh(sideGlassGeo, archGlassMat);
          sGlass.rotation.y = Math.PI / 2;
          sGlass.position.set(legX, 0.78 + (springY - 0.78) * 0.5, midZ);
          fdArchGrp.add(kick, sGlass);
        }
      }

      // Multi-layered lush trailing botanical foliage drapes centered strictly BETWEEN golden ribs so every golden rib shines cleanly!
      if (ri < ribZs.length - 1) {
        const bayMidZ = rz + 0.165;
        for (let f = 0; f < 13; f++) {
          const ang = 0.08 + (f / 12) * (Math.PI - 0.16);
          const rF = archHalfW - 0.115 - (f % 2) * 0.04;
          const card = new THREE.Mesh(frondCardGeo, trailingFrondMat);
          card.position.set(
            archCX + Math.cos(ang) * rF,
            springY + Math.sin(ang) * rF - 0.05,
            bayMidZ + ((f % 3) - 1) * 0.05
          );
          card.rotation.z = ang - Math.PI / 2;
          card.rotation.x = 0.22 + (f % 2) * 0.16;
          fdArchGrp.add(card);
        }
        // Criss-crossing glowing warm fairy-light wire garlands draped across the moss ceiling!
        for (const diagDir of [-1, 1]) {
          const pts = [];
          for (let step = 0; step <= 8; step++) {
            const t = step / 8;
            const ang = 0.18 + t * (Math.PI - 0.36);
            const rW = archHalfW - 0.135;
            const zw = rz + 0.04 + (diagDir > 0 ? t : 1 - t) * 0.25;
            const sag = Math.sin(t * Math.PI) * 0.05;
            pts.push(new THREE.Vector3(archCX + Math.cos(ang) * rW, springY + Math.sin(ang) * rW - sag, zw));
            if (step > 0 && step < 8) {
              const bulb = new THREE.Mesh(tinyBulbGeo, fairyBulbGlowMat);
              bulb.position.copy(pts[pts.length - 1]);
              fdArchGrp.add(bulb);
            }
          }
          const wireCurve = new THREE.CatmullRomCurve3(pts);
          const wireMesh = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 12, 0.008, 4, false), fairyWireMat);
          fdArchGrp.add(wireMesh);
        }
      }
    }

    // 7. Vertically Fluted Metallic Bronze Banquette Pedestals, Beveled Leather Cushions, Dining Tables & Warm Pendant Globes!
    const corePedGeo = new THREE.CylinderGeometry(0.28, 0.30, 0.42, 16);
    const fluteRibGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.41, 6);
    const cushBaseGeo = new THREE.CylinderGeometry(0.32, 0.31, 0.09, 18);
    const cushTopGeo = new THREE.CylinderGeometry(0.29, 0.32, 0.04, 18);
    const addFlutedBanquette = (bx, bz) => {
      const core = new THREE.Mesh(corePedGeo, banquetFluteDarkMat);
      core.position.set(bx, 0.21, bz);
      fdArchGrp.add(core);
      for (let fl = 0; fl < 14; fl++) {
        const a = (fl / 14) * Math.PI * 2;
        const rib = new THREE.Mesh(fluteRibGeo, banquetBronzeMat);
        rib.position.set(bx + Math.cos(a) * 0.29, 0.21, bz + Math.sin(a) * 0.29);
        fdArchGrp.add(rib);
      }
      const cBase = new THREE.Mesh(cushBaseGeo, banquetLeatherMat);
      cBase.position.set(bx, 0.46, bz);
      const cTop = new THREE.Mesh(cushTopGeo, banquetLeatherMat);
      cTop.position.set(bx, 0.525, bz);
      fdArchGrp.add(cBase, cTop);
    };

    // Left banquette stools + dining table along inner-left side of tunnel (strictly inside z=21.85..22.84!)
    for (const bz of [zFront + 0.28, zFront + 0.62, zFront + 0.90]) {
      addFlutedBanquette(archCX + archHalfW - 0.44, bz);
    }
    const tblTopGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.045, 16);
    const tblPostGeo = new THREE.CylinderGeometry(0.035, 0.04, 0.72, 8);
    const tblBaseGeo = new THREE.CylinderGeometry(0.22, 0.24, 0.04, 12);
    for (const tz of [zFront + 0.44, zFront + 0.82]) {
      const tx = archCX - archHalfW + 0.48;
      const tTop = new THREE.Mesh(tblTopGeo, diningTableWoodMat);
      tTop.position.set(tx, 0.74, tz);
      const tPost = new THREE.Mesh(tblPostGeo, steelBeamMat);
      tPost.position.set(tx, 0.37, tz);
      const tBase = new THREE.Mesh(tblBaseGeo, steelBeamMat);
      tBase.position.set(tx, 0.02, tz);
      fdArchGrp.add(tTop, tPost, tBase);
    }
    const pendCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.52, 5);
    const pendDomeGeo = new THREE.CylinderGeometry(0.06, 0.16, 0.14, 12);
    const pendGlobeGeo = new THREE.SphereGeometry(0.065, 8, 8);
    for (const pz of [zFront + 0.40, zFront + 0.80]) {
      const cord = new THREE.Mesh(pendCordGeo, blackIndustrialMat);
      cord.position.set(archCX, springY + archHalfW - 0.38, pz);
      const dome = new THREE.Mesh(pendDomeGeo, pendantShadeMat);
      dome.position.set(archCX, springY + archHalfW - 0.66, pz);
      const globe = new THREE.Mesh(pendGlobeGeo, pendantBulbMat);
      globe.position.set(archCX, springY + archHalfW - 0.75, pz);
      fdArchGrp.add(cord, dome, globe);
    }

    // 8. Uninterrupted Matte-Charcoal (#1a1a1d) Exposed Industrial Food District Ceiling Plenum Cap & Weathered Gunmetal HVAC Ductwork (#642/#648)
    //    Spans x = 33.65..46.60 (edge-to-edge across POV-25 & full owned S343 lot, strictly East of S346-S347's 90% fascia sample at 33.60!)
    const indPlenumCeil = new THREE.Mesh(new THREE.BoxGeometry(12.95, 0.14, 3.88), blackIndustrialMat);
    indPlenumCeil.position.set(40.125, 4.34, 21.35);
    const indRearBaffle = new THREE.Mesh(new THREE.BoxGeometry(12.95, 1.85, 0.14), blackIndustrialMat);
    indRearBaffle.position.set(40.125, 4.50, 23.16);
    // Clean matte-charcoal architectural perimeter fascia trim sealing industrial plenum edge-to-edge
    const indFrontLip = new THREE.Mesh(new THREE.BoxGeometry(13.05, 0.24, 0.12), blackIndustrialMat);
    indFrontLip.position.set(40.125, 4.38, 19.42);
    const indEastLip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 3.92), blackIndustrialMat);
    indEastLip.position.set(46.58, 4.38, 21.35);
    const indWestLip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 3.92), blackIndustrialMat);
    indWestLip.position.set(33.68, 4.38, 21.35);
    fdArchGrp.add(indPlenumCeil, indRearBaffle, indFrontLip, indEastLip, indWestLip);

    // 3D Dark Steel Industrial Ceiling I-Beams tucked cleanly directly beneath the matte-charcoal soffit
    const beamGeo = new THREE.BoxGeometry(12.80, 0.14, 0.12);
    for (const bz of [zFront - 0.45, zFront + 0.35]) {
      const bm = new THREE.Mesh(beamGeo, steelBeamMat);
      bm.position.set(40.125, 4.18, bz);
      fdArchGrp.add(bm);
    }
    // 3D Weathered Gunmetal Galvanized Steel HVAC Ducts w/ Dark Ring Flanges + Sprinkler Conduit Pipes cleanly overhead of crimson portal!
    const ductGeo = new THREE.CylinderGeometry(0.16, 0.16, 12.76, 16);
    ductGeo.rotateZ(Math.PI / 2);
    const flangeGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.05, 16);
    flangeGeo.rotateZ(Math.PI / 2);
    const pipeGeo = new THREE.CylinderGeometry(0.036, 0.036, 12.76, 8);
    pipeGeo.rotateZ(Math.PI / 2);
    for (const [dy, dz] of [[4.02, zFront - 0.10], [4.00, zFront + 0.56]]) {
      const duct = new THREE.Mesh(ductGeo, galvDuctMat);
      duct.position.set(40.125, dy, dz);
      fdArchGrp.add(duct);
      for (const fx of [34.2, 36.8, 39.4, 42.0, 44.6]) {
        const flg = new THREE.Mesh(flangeGeo, galvFlangeMat);
        flg.position.set(fx, dy, dz);
        fdArchGrp.add(flg);
      }
    }
    for (const [py, pz] of [[3.88, zFront + 0.26], [4.12, zFront - 0.46]]) {
      const pipe = new THREE.Mesh(pipeGeo, galvDuctMat);
      pipe.position.set(40.125, py, pz);
      fdArchGrp.add(pipe);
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

  // (Removed 4D duplicate 2F Rainforest Perimeter Wood-Slat Column Sleeves — mallArchitecture.js:2574 owns the 12 Rainforest columns cleanly, eliminating POV-24 moiré sticks over UNDER ARMOUR!)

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
      fitFillText(c, '3F RAINFOREST', w * 0.5, 48, w * 0.82);
      fitFillText(c, 'CANOPY OVERLOOK', w * 0.5, 76, w * 0.82);
      c.font = '500 15px "Inter", sans-serif';
      c.fillStyle = '#dcfce7';
      fitFillText(c, 'DIPTEROCARP CROWN ZONE', w * 0.5, 126, w * 0.82);
      fitFillText(c, '24m ABOVE KOI POND', w * 0.5, 152, w * 0.82);
      fitFillText(c, 'OPEN-AIR GLASS FUNNEL', w * 0.5, 178, w * 0.82);
      c.fillStyle = '#4ade80';
      c.fillRect(28, 204, w - 56, 24);
      c.font = '800 13px "Inter", sans-serif';
      c.fillStyle = '#052e16';
      fitFillText(c, 'SECRET GARDEN LIFT  →', w * 0.5, 221, (w - 56) * 0.88);
    }, null, true);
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
    // Round-34 #696: Shifted 3F Rainforest Canopy standee x=33.2 -> 35.8 clear of fac-rf-overlook-s!
    const totemPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.15, 8), darkTealSteelMat);
    totemPost.position.set(35.8, F3_Y + 0.58, 20.4);
    const totemBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.64, 0.05),
      [darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, darkTealSteelMat, new THREE.MeshBasicMaterial({ map: ecoSignTex })]
    );
    totemBoard.position.set(35.8, F3_Y + 1.32, 20.4);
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
