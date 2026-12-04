// ============================================================================
// STAGE 3 FIDELITY MODULE: sys-indoor-architecture (Deduplicated & Optimized)
// Retains ONLY non-overlapping architectural accents:
//  - 1F Highstreet warm wood oval ceiling coffers & milk-glass globe pendants
//  - Old Wing Centre Court under-slab track spotlights & skylight purlins/oculus
//  - Old Wing Centre Court oak balustrade rails & geometric medallions
//  - Concourse planters (crisp broad-leaf foliage cards) & slatted benches
// All duplicate floor overlays (y+0.018..0.022), 1UE/Promenade/Oval/TGV ceilings,
// and duplicate column sleeves/wraps were purged to prevent clashes & Z-fighting.
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

export function build(ctx) {
  const { THREE, FLOORS, BOUNDS, group } = ctx;

  // 1. Old Wing Centre Court Vaulted End-Wall Compass-Rose Stained-Glass Oculus (512x512 radiant leaded glass!)
  const oculusTex = createFidelityCanvasTexture(THREE, 'sys-arch-oculus-v2', 512, 512, (g, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    g.clearRect(0, 0, w, h);
    g.beginPath();
    g.arc(cx, cy, 246, 0, Math.PI * 2);
    g.fillStyle = '#f3efe6';
    g.fill();
    g.beginPath();
    g.arc(cx, cy, 228, 0, Math.PI * 2);
    g.fillStyle = '#1d4ed8';
    g.fill();
    // Outer stained-glass turquoise/cobalt petal ring
    const outerCols = ['#0284c7', '#2563eb', '#0ea5e9', '#1d4ed8'];
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 1) / 16) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.arc(cx, cy, 226, a0, a1);
      g.closePath();
      g.fillStyle = outerCols[i % outerCols.length];
      g.fill();
      g.strokeStyle = '#1e293b';
      g.lineWidth = 3;
      g.stroke();
    }
    // 8-point vivid crimson, gold, amber & turquoise compass-rose sunburst
    const segColors = ['#ef4444', '#facc15', '#38bdf8', '#f97316'];
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = ((i + 0.5) / 8) * Math.PI * 2;
      const a2 = ((i + 1) / 8) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a0) * 218, cy + Math.sin(a0) * 218);
      g.lineTo(cx + Math.cos(a1) * 116, cy + Math.sin(a1) * 116);
      g.closePath();
      g.fillStyle = segColors[i % segColors.length];
      g.fill();
      g.strokeStyle = '#0f172a';
      g.lineWidth = 4;
      g.stroke();

      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a1) * 116, cy + Math.sin(a1) * 116);
      g.lineTo(cx + Math.cos(a2) * 218, cy + Math.sin(a2) * 218);
      g.closePath();
      g.fillStyle = '#fef9c3';
      g.fill();
      g.stroke();
    }
    g.beginPath();
    g.arc(cx, cy, 56, 0, Math.PI * 2);
    g.fillStyle = '#fbbf24';
    g.fill();
    g.strokeStyle = '#7c2d12';
    g.lineWidth = 6;
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, 26, 0, Math.PI * 2);
    g.fillStyle = '#fef3c7';
    g.fill();
    g.strokeStyle = '#1f2937';
    g.lineWidth = 5;
    g.beginPath();
    g.arc(cx, cy, 142, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, 226, 0, Math.PI * 2);
    g.stroke();
  });

  // 1B. Old Wing Centre Court Tall Vertical "Treetop Adventure" Atrium Banner (POV-17!)
  const treetopBannerTex = createFidelityCanvasTexture(THREE, 'sys-arch-treetop-banner', 256, 512, (g, w, h) => {
    const skyGr = g.createLinearGradient(0, 0, 0, h);
    skyGr.addColorStop(0, '#0f3d2e');
    skyGr.addColorStop(0.55, '#14532d');
    skyGr.addColorStop(1, '#1c1917');
    g.fillStyle = skyGr;
    g.fillRect(0, 0, w, h);
    // Lush illustrated rainforest canopy & rope-bridge motif
    g.fillStyle = '#22c55e';
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      g.arc(24 + ((i * 53) % (w - 48)), 40 + ((i * 37) % 190), 26 + (i % 3) * 10, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#15803d';
    for (let i = 0; i < 10; i++) {
      g.beginPath();
      g.arc(36 + ((i * 61) % (w - 72)), 90 + ((i * 41) % 180), 22 + (i % 2) * 12, 0, Math.PI * 2);
      g.fill();
    }
    // Mustard-yellow high-ropes bridge cables & timber slats
    g.strokeStyle = '#facc15';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(16, 170);
    g.quadraticCurveTo(w * 0.5, 225, w - 16, 165);
    g.stroke();
    g.strokeStyle = '#d97706';
    g.lineWidth = 4;
    for (let rx = 28; rx <= w - 28; rx += 24) {
      g.beginPath();
      g.moveTo(rx, 185);
      g.lineTo(rx, 240);
      g.stroke();
    }
    // Warm sunlit banner badge
    g.fillStyle = 'rgba(15, 23, 42, 0.82)';
    g.fillRect(14, 278, w - 28, 166);
    g.strokeStyle = '#fbbf24';
    g.lineWidth = 4;
    g.strokeRect(14, 278, w - 28, 166);
    g.fillStyle = '#fef08a';
    g.textAlign = 'center';
    g.font = '900 30px "Montserrat", "Inter", sans-serif';
    g.fillText('TREETOP', w * 0.5, 326);
    g.fillStyle = '#ffffff';
    g.font = '900 28px "Montserrat", "Inter", sans-serif';
    g.fillText('ADVENTURE', w * 0.5, 362);
    g.fillStyle = '#4ade80';
    g.font = '700 16px "Inter", sans-serif';
    g.fillText('BY CAMP5 CLIMBING', w * 0.5, 396);
    g.fillStyle = '#e2e8f0';
    g.font = '600 13px "Inter", sans-serif';
    g.fillText('THE RAINFOREST • 1 UTAMA', w * 0.5, 424);
    // Crisp white/gold footer stripe
    g.fillStyle = '#b91c1c';
    g.fillRect(0, h - 46, w, 46);
    g.fillStyle = '#ffffff';
    g.font = '800 18px "Inter", sans-serif';
    g.fillText('1 UTAMA • CENTRE COURT', w * 0.5, h - 17);
  });

  // 1C. 1F Highstreet Ribbed Cream-Beige Linear Acoustic Ceiling Panel Texture (POV-28!)
  const hsRibbedTex = createFidelityCanvasTexture(THREE, 'sys-arch-hs1f-ribbed', 256, 256, (g, w, h) => {
    g.fillStyle = '#ede6d8';
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      g.fillStyle = '#d3c9b7';
      g.fillRect(0, y, w, 3);
      g.fillStyle = '#f6f2ea';
      g.fillRect(0, y + 3, w, 2);
    }
  });
  hsRibbedTex.wrapS = THREE.RepeatWrapping;
  hsRibbedTex.wrapT = THREE.RepeatWrapping;
  hsRibbedTex.repeat.set(16, 2);

  // 2. Shared PBR Materials
  const whiteGypsumMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.56, metalness: 0.04 });
  const honeyWoodMat = new THREE.MeshStandardMaterial({ color: '#b48d56', roughness: 0.48, metalness: 0.08 });
  const medOakMat = new THREE.MeshStandardMaterial({ color: '#9c6b3f', roughness: 0.46, metalness: 0.08 });
  const walnutWoodMat = new THREE.MeshStandardMaterial({ color: '#4d3524', roughness: 0.52, metalness: 0.06 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd7e0', roughness: 0.20, metalness: 0.88, envMapIntensity: 0.95 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: '#242932', roughness: 0.36, metalness: 0.74 });
  const pastelPinkWoodMat = new THREE.MeshStandardMaterial({ color: '#e8b4be', roughness: 0.52, metalness: 0.04 });
  const creamPlanterMat = new THREE.MeshStandardMaterial({ color: '#f0ece4', roughness: 0.42, metalness: 0.05 });
  const foliageDeepMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
  const foliageBrightMat = new THREE.MeshStandardMaterial({ color: '#478d4e', roughness: 0.64, metalness: 0.02, side: THREE.DoubleSide });
  const soilMat = new THREE.MeshStandardMaterial({ color: '#2e2218', roughness: 0.94 });
  const globePendantMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff4d6',
    emissiveIntensity: 1.48,
    roughness: 0.16,
    metalness: 0.02
  });
  const hsSlateBlueMat = new THREE.MeshStandardMaterial({
    color: '#445263',
    roughness: 0.42,
    metalness: 0.14
  });
  const hsSlateMidMat = new THREE.MeshStandardMaterial({
    color: '#5a6a7d',
    roughness: 0.44,
    metalness: 0.10
  });
  const hsSlateLightMat = new THREE.MeshStandardMaterial({
    color: '#7a8a9c',
    roughness: 0.46,
    metalness: 0.08
  });
  const hsRibbedAcousticMat = new THREE.MeshStandardMaterial({
    map: hsRibbedTex,
    roughness: 0.56,
    metalness: 0.04
  });
  const oculusMat = new THREE.MeshStandardMaterial({
    map: oculusTex,
    emissive: '#fff8e0',
    emissiveMap: oculusTex,
    emissiveIntensity: 1.38,
    transparent: true,
    roughness: 0.20,
    side: THREE.DoubleSide
  });
  const treetopBannerMat = new THREE.MeshStandardMaterial({
    map: treetopBannerTex,
    emissive: '#fef9c3',
    emissiveMap: treetopBannerTex,
    emissiveIntensity: 0.24,
    roughness: 0.42,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  const animatedObjects = [];

  // ==========================================================================
  // B3. 1F Highstreet Signature 5-Ring Stepped Dark Slate-Blue Concentric Oval Ceiling Medallions,
  //     Finely-Ribbed Cream-Beige Ceiling w/ Bold Rounded Dark Slate-Blue Curved Bulkhead Fascia & Milk-Glass Globe Pendants (POV-28!)
  // ==========================================================================
  {
    const cy = FLOORS[2].y + 5.26;
    const acousticPadGeo = new THREE.BoxGeometry(58.0, 0.10, 4.65);
    const bulkheadFlatGeo = new THREE.BoxGeometry(58.4, 0.26, 0.34);
    const bulkheadRoundGeo = new THREE.CylinderGeometry(0.17, 0.17, 58.4, 12);
    // 5 deeply stepped concentric slate-blue & cream oval medallion rings!
    const ringSpecs = [
      { r: 2.38, tube: 0.125, dy: -0.14, mat: hsSlateBlueMat },
      { r: 1.94, tube: 0.110, dy: -0.09, mat: whiteGypsumMat },
      { r: 1.52, tube: 0.100, dy: -0.04, mat: hsSlateMidMat },
      { r: 1.12, tube: 0.090, dy: 0.00, mat: hsSlateLightMat },
      { r: 0.74, tube: 0.075, dy: 0.03, mat: whiteGypsumMat }
    ];
    const ringGeos = ringSpecs.map((rs) => new THREE.TorusGeometry(rs.r, rs.tube, 10, 36));
    const coreGlowGeo = new THREE.CircleGeometry(0.66, 24);
    const dropRodGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.60, 6);
    const globeGeo = new THREE.SphereGeometry(0.30, 16, 12);

    // North Highstreet (z = -11.5) ONLY — pov-28-hero.js owns the sculpted curved 6-medallion ceiling & globes along South Highstreet (z = +11.5), eliminating clipping torus hoops in POV-28 (#484/#496!)
    for (const cz of [-11.5]) {
      // Full-span 1F Highstreet finely-ribbed cream-beige acoustic ceiling + bold rounded dark slate-blue curved bulkhead fascia!
      const pad = new THREE.Mesh(acousticPadGeo, hsRibbedAcousticMat);
      pad.position.set(84.0, cy, cz);
      pad.castShadow = false;
      group.add(pad);
      for (const side of [-1, 1]) {
        const bz = cz + side * 2.42;
        const bhFlat = new THREE.Mesh(bulkheadFlatGeo, hsSlateBlueMat);
        bhFlat.position.set(84.0, cy - 0.10, bz);
        bhFlat.castShadow = false;
        const bhRound = new THREE.Mesh(bulkheadRoundGeo, hsSlateBlueMat);
        bhRound.rotation.z = Math.PI / 2;
        bhRound.position.set(84.0, cy - 0.18, bz - side * 0.08);
        bhRound.castShadow = false;
        group.add(bhFlat, bhRound);
      }

      // 6 Sculpted 5-Ring Stepped Dark Slate-Blue Concentric Oval Ceiling Medallions + Glowing Milk-Glass Spherical Globe Pendants!
      for (const gx of [61.5, 70.5, 79.5, 88.5, 97.5, 106.5]) {
        for (let ri = 0; ri < ringSpecs.length; ri++) {
          const rs = ringSpecs[ri];
          const ring = new THREE.Mesh(ringGeos[ri], rs.mat);
          ring.rotation.x = Math.PI / 2;
          ring.scale.set(1.28, 0.80, 1.0);
          ring.position.set(gx, cy + rs.dy, cz);
          ring.castShadow = false;
          group.add(ring);
        }
        const coreGlow = new THREE.Mesh(coreGlowGeo, globePendantMat);
        coreGlow.rotation.x = Math.PI / 2;
        coreGlow.scale.set(1.28, 0.80, 1.0);
        coreGlow.position.set(gx, cy - 0.03, cz);
        const rod = new THREE.Mesh(dropRodGeo, chromeMat);
        rod.position.set(gx, cy - 0.34, cz);
        rod.castShadow = false;
        const globe = new THREE.Mesh(globeGeo, globePendantMat);
        globe.position.set(gx, cy - 0.78, cz);
        globe.castShadow = false;
        group.add(coreGlow, rod, globe);
      }
    }
  }

  // ==========================================================================
  // B4. Old Wing Centre Court Under-Slab Track Spotlights (1F & 2F)
  // ==========================================================================
  {
    const trackRailGeo = new THREE.BoxGeometry(44.0, 0.06, 0.08);
    const spotHeadGeo = new THREE.CylinderGeometry(0.07, 0.085, 0.22, 8);
    for (const fIdx of [2, 3, 4]) {
      const railY = FLOORS[fIdx].y - 0.62;
      for (const zE of [-10.25, 10.25]) {
        const rail = new THREE.Mesh(trackRailGeo, darkSteelMat);
        rail.position.set(-74.0, railY, zE);
        rail.castShadow = false;
        group.add(rail);
        for (let sx = -94.0; sx <= -54.0; sx += 5.0) {
          const spot = new THREE.Mesh(spotHeadGeo, darkSteelMat);
          spot.position.set(sx, railY - 0.14, zE);
          spot.rotation.x = zE < 0 ? -0.45 : 0.45;
          spot.castShadow = false;
          group.add(spot);
        }
      }
    }
  }

  // ==========================================================================
  // B5. Old Wing Centre Court Vaulted Skylight Purlins & Stained-Glass Oculus
  // ==========================================================================
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    const purlinGeo = new THREE.CylinderGeometry(0.065, 0.065, ccW, 8);
    for (const frac of [0.22, 0.38, 0.50, 0.62, 0.78]) {
      const a = frac * Math.PI;
      const py = 30.08 + Math.sin(a) * 10.55 * 0.36;
      const pz = Math.cos(a) * 10.55;
      const purlin = new THREE.Mesh(purlinGeo, darkSteelMat);
      purlin.rotation.z = Math.PI / 2;
      purlin.position.set(ccCX, py, pz);
      purlin.castShadow = false;
      group.add(purlin);
    }
    // Enlarged radiant vaulted stained-glass compass-rose oculus (r=3.15m) + tall double-sided vertical "Treetop Adventure" atrium banner (POV-17!)
    const oculusGeo = new THREE.CircleGeometry(3.15, 36);
    const oculusFrameGeo = new THREE.TorusGeometry(3.22, 0.16, 10, 36);
    for (const xEnd of [cc.xMin + 0.20, cc.xMax - 0.20]) {
      const oc = new THREE.Mesh(oculusGeo, oculusMat);
      oc.rotation.y = Math.PI / 2;
      oc.position.set(xEnd, 31.85, 0);
      oc.castShadow = false;
      const fr = new THREE.Mesh(oculusFrameGeo, whiteGypsumMat);
      fr.rotation.y = Math.PI / 2;
      fr.position.set(xEnd, 31.85, 0);
      fr.castShadow = false;
      group.add(oc, fr);
    }
    // Tall double-sided vertical "Treetop Adventure" atrium banner suspended cleanly in front of the East stained-glass oculus!
    const ttBanner = new THREE.Mesh(new THREE.BoxGeometry(0.10, 8.2, 2.95), [
      treetopBannerMat, treetopBannerMat, darkSteelMat, darkSteelMat, darkSteelMat, darkSteelMat
    ]);
    ttBanner.position.set(cc.xMax - 6.8, 23.6, 0);
    ttBanner.castShadow = false;
    group.add(ttBanner);
    for (const tz of [-1.25, 1.25]) {
      const tWire = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 3.6, 6), chromeMat);
      tWire.position.set(cc.xMax - 6.8, 29.5, tz);
      tWire.castShadow = false;
      group.add(tWire);
    }
  }

  // ==========================================================================
  // D1. Old Wing Centre Court Atrium Warm Medium-Oak Top Rails & Medallions
  // ==========================================================================
  {
    const cc = BOUNDS.centreCourtVoid;
    const ccW = cc.xMax - cc.xMin;
    const ccD = cc.zMax - cc.zMin;
    const ccCX = (cc.xMin + cc.xMax) * 0.5;
    const oakLongGeo = new THREE.BoxGeometry(ccW + 0.12, 0.065, 0.12);
    const oakShortGeo = new THREE.BoxGeometry(0.12, 0.065, ccD + 0.12);
    const medFrameGeo = new THREE.BoxGeometry(0.32, 0.32, 0.05);
    const medDiamondGeo = new THREE.BoxGeometry(0.18, 0.18, 0.06);

    for (const fIdx of [2, 3, 4]) {
      const fy = FLOORS[fIdx].y;
      for (const zE of [cc.zMin, cc.zMax]) {
        const rail = new THREE.Mesh(oakLongGeo, medOakMat);
        rail.position.set(ccCX, fy + 1.11, zE);
        rail.castShadow = false;
        group.add(rail);
        for (let mx = cc.xMin + 3.0; mx <= cc.xMax - 3.0; mx += 4.2) {
          const sq = new THREE.Mesh(medFrameGeo, darkSteelMat);
          sq.position.set(mx, fy + 0.58, zE);
          sq.castShadow = false;
          const dm = new THREE.Mesh(medDiamondGeo, chromeMat);
          dm.position.set(mx, fy + 0.58, zE);
          dm.rotation.z = Math.PI / 4;
          dm.castShadow = false;
          group.add(sq, dm);
        }
      }
      for (const xE of [cc.xMin, cc.xMax]) {
        const rail = new THREE.Mesh(oakShortGeo, medOakMat);
        rail.position.set(xE, fy + 1.11, 0);
        rail.castShadow = false;
        group.add(rail);
      }
    }
  }

  // ==========================================================================
  // E. CONCOURSE PLANTERS (BROAD-LEAF FOLIAGE CARDS) & SLATTED BENCHES
  // ==========================================================================
  {
    const leafCardGeo = new THREE.PlaneGeometry(0.26, 0.56);
    const rectPlanterGeo = new THREE.BoxGeometry(1.75, 0.52, 0.62);
    const rectSoilGeo = new THREE.BoxGeometry(1.62, 0.06, 0.50);
    const sqPlanterGeo = new THREE.BoxGeometry(0.76, 0.50, 0.76);
    const sqSoilGeo = new THREE.BoxGeometry(0.66, 0.05, 0.66);
    const trashBinGeo = new THREE.CylinderGeometry(0.20, 0.18, 0.74, 12);
    const benchSeatGeo = new THREE.BoxGeometry(2.15, 0.08, 0.54);
    const benchBackGeo = new THREE.BoxGeometry(2.15, 0.44, 0.07);
    const benchLegGeo = new THREE.BoxGeometry(0.08, 0.42, 0.48);

    function addFoliageTuftRow(x, y, z, count, spreadX) {
      for (let i = 0; i < count; i++) {
        const ox = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * spreadX;
        for (let b = 0; b < 5; b++) {
          const ang = (b / 5) * Math.PI * 2 + i * 0.6;
          const card = new THREE.Mesh(leafCardGeo, (i + b) % 2 === 0 ? foliageDeepMat : foliageBrightMat);
          card.position.set(x + ox + Math.cos(ang) * 0.11, y + 0.28 + (b % 2) * 0.08, z + Math.sin(ang) * 0.11);
          card.rotation.set(0.32, ang, 0.15);
          card.castShadow = false;
          group.add(card);
        }
      }
    }

    function addSlattedBench(x, y, z, rotY, woodMat) {
      const bg = new THREE.Group();
      bg.position.set(x, y, z);
      bg.rotation.y = rotY;
      const seat = new THREE.Mesh(benchSeatGeo, woodMat);
      seat.position.set(0, 0.44, 0);
      seat.castShadow = false;
      const back = new THREE.Mesh(benchBackGeo, woodMat);
      back.position.set(0, 0.70, -0.24);
      back.rotation.x = -0.14;
      back.castShadow = false;
      for (const lx of [-0.88, 0.88]) {
        const leg = new THREE.Mesh(benchLegGeo, darkSteelMat);
        leg.position.set(lx, 0.21, 0);
        leg.castShadow = false;
        bg.add(leg);
      }
      bg.add(seat, back);
      group.add(bg);
    }

    // E1. 2F Old Wing West Void — Dark-Wood Slatted Benches + Low White Square Planters + Stainless Bins
    const ow2FY = FLOORS[3].y;
    const owBenchSpots = [
      { x: -103.5, z: -12.6, rotY: 0 },
      { x: -103.5, z: 12.6, rotY: Math.PI },
      { x: -89.5, z: -12.6, rotY: 0 },
      { x: -57.5, z: 12.6, rotY: Math.PI }
    ];
    for (const bs of owBenchSpots) {
      addSlattedBench(bs.x, ow2FY, bs.z, bs.rotY, walnutWoodMat);
      const pot = new THREE.Mesh(sqPlanterGeo, creamPlanterMat);
      pot.position.set(bs.x + 1.55, ow2FY + 0.25, bs.z);
      pot.castShadow = false;
      const soil = new THREE.Mesh(sqSoilGeo, soilMat);
      soil.position.set(bs.x + 1.55, ow2FY + 0.49, bs.z);
      soil.castShadow = false;
      group.add(pot, soil);
      addFoliageTuftRow(bs.x + 1.55, ow2FY + 0.50, bs.z, 1, 0);

      const bin = new THREE.Mesh(trashBinGeo, chromeMat);
      bin.position.set(bs.x - 1.48, ow2FY + 0.37, bs.z);
      bin.castShadow = false;
      group.add(bin);
    }

    // E2. 2F Old Wing East Corridor — Paired Low Cream-White Rectangular Planters
    for (const px of [-41.0, -34.5]) {
      for (const pz of [-14.8, 14.8]) {
        const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
        box.position.set(px, ow2FY + 0.26, pz);
        box.castShadow = false;
        const soil = new THREE.Mesh(rectSoilGeo, soilMat);
        soil.position.set(px, ow2FY + 0.50, pz);
        soil.castShadow = false;
        group.add(box, soil);
        addFoliageTuftRow(px, ow2FY + 0.51, pz, 3, 1.15);
      }
    }

    // E3. 2F 1UE South Corridor — White Rectangular Planters + Pastel-Pink Park Benches
    for (const ux of [-172.0, -162.0]) {
      const pz = 13.6;
      const box = new THREE.Mesh(rectPlanterGeo, creamPlanterMat);
      box.position.set(ux, ow2FY + 0.26, pz);
      box.castShadow = false;
      const soil = new THREE.Mesh(rectSoilGeo, soilMat);
      soil.position.set(ux, ow2FY + 0.50, pz);
      soil.castShadow = false;
      group.add(box, soil);
      addFoliageTuftRow(ux, ow2FY + 0.51, pz, 3, 1.10);
      addSlattedBench(ux + 2.4, ow2FY, pz, Math.PI, pastelPinkWoodMat);
    }

    // E4. GF 1UE Central Hub — Paired Dark-Walnut Slatted Benches
    const ueGFY = FLOORS[1].y;
    for (const bx of [-169.0, -158.0]) {
      addSlattedBench(bx, ueGFY, -13.2, 0, walnutWoodMat);
    }
  }

  return {
    group,
    animatedObjects,
    update() {}
  };
}
