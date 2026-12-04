// Stage 3 Fidelity World 3D Module — Old Wing Lower Ground (LG) & Ground Floor (G)
// Photo-matched to 2025 1 Utama Walkthrough (seg-07 & seg-08, 01:43:10–01:55:27)

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _owLggTexSeq = 0;
function createCanvasTex(THREE, w, h, drawFn, key) {
  return createFidelityCanvasTexture(THREE, key || `ow-lgg-${w}x${h}-${++_owLggTexSeq}`, w, h, drawFn);
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const swayingLanterns = [];
  const pulseMats = [];

  // ============================================================================
  // SHARED PBR MATERIALS (collapsed cleanly by batchStaticMeshesByMaterial!)
  // ============================================================================
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.22, metalness: 0.86 });
  const darkCharcoalMat = new THREE.MeshStandardMaterial({ color: '#1b1d21', roughness: 0.48, metalness: 0.24 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: '#b85d38', roughness: 0.45, metalness: 0.12 });
  const terracottaStripeMat = new THREE.MeshStandardMaterial({ color: '#a83c32', roughness: 0.26, metalness: 0.08 });
  const matteWhiteMat = new THREE.MeshStandardMaterial({ color: '#f4f2ee', roughness: 0.42, metalness: 0.06 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#7d5636', roughness: 0.56, metalness: 0.08 });
  const espressoWoodMat = new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.58, metalness: 0.08 });
  const brassGoldMat = new THREE.MeshStandardMaterial({ color: '#c8a64c', roughness: 0.30, metalness: 0.72 });
  const creamMarbleMat = new THREE.MeshStandardMaterial({ color: '#ece6da', roughness: 0.22, metalness: 0.06 });
  const nadejeNavyMat = new THREE.MeshStandardMaterial({ color: '#22306a', roughness: 0.42, metalness: 0.14 });
  const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: '#8c1d24', roughness: 0.82, metalness: 0.04 });
  const uniqloRedMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#b91c1c',
    emissiveIntensity: 0.55,
    roughness: 0.28
  });
  const aeonMagentaMat = new THREE.MeshStandardMaterial({
    color: '#b83b7a',
    emissive: '#9d174d',
    emissiveIntensity: 0.42,
    roughness: 0.32
  });
  const skechersBlueLedMat = new THREE.MeshStandardMaterial({
    color: '#2b44e0',
    emissive: '#3b82f6',
    emissiveIntensity: 1.15,
    roughness: 0.25
  });
  const footLockerOrangeMat = new THREE.MeshStandardMaterial({
    color: '#e84c22',
    emissive: '#ea580c',
    emissiveIntensity: 0.85,
    roughness: 0.32
  });
  const maybankYellowMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.34, metalness: 0.10 });
  const cimbRedMat = new THREE.MeshStandardMaterial({ color: '#be123c', roughness: 0.34, metalness: 0.12 });
  const allItBlueLedMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 1.2,
    roughness: 0.24
  });
  const gokuYellowMat = new THREE.MeshStandardMaterial({ color: '#d4d925', roughness: 0.34, metalness: 0.08 });
  const gokuLimeGlowMat = new THREE.MeshStandardMaterial({
    color: '#84cc16',
    emissive: '#65a30d',
    emissiveIntensity: 0.95,
    roughness: 0.22
  });
  const famousOrangeMat = new THREE.MeshStandardMaterial({ color: '#d97c36', roughness: 0.42, metalness: 0.08 });
  const warmAmberGlowMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 0.95,
    roughness: 0.26
  });
  const caringGreenGlowMat = new THREE.MeshStandardMaterial({
    color: '#22c55e',
    emissive: '#16a34a',
    emissiveIntensity: 1.1,
    roughness: 0.24
  });
  const lanternRedMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#b91c1c',
    emissiveIntensity: 0.85,
    roughness: 0.40
  });
  const lanternAmberMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#d97706',
    emissiveIntensity: 0.90,
    roughness: 0.38
  });
  const glassVitrineMat = new THREE.MeshPhysicalMaterial({
    color: '#eef6ff',
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.36
  });
  const eggCrateMat = new THREE.MeshStandardMaterial({
    color: '#e6e4df',
    roughness: 0.65,
    metalness: 0.15
  });
  const tapeHazardTex = createCanvasTex(THREE, 256, 64, (c, w, h) => {
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#18181b';
    for (let x = -h; x < w + h; x += 32) {
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x + 16, h);
      c.lineTo(x + 16 + h, 0);
      c.lineTo(x + h, 0);
      c.closePath();
      c.fill();
    }
  });
  tapeHazardTex.wrapS = THREE.RepeatWrapping;
  tapeHazardTex.wrapT = THREE.RepeatWrapping;
  tapeHazardTex.repeat.set(6, 1);
  const hazardTapeMat = new THREE.MeshStandardMaterial({ map: tapeHazardTex, roughness: 0.55 });

  pulseMats.push(
    { mat: skechersBlueLedMat, base: 1.15, amp: 0.28, speed: 2.2, phase: 0 },
    { mat: allItBlueLedMat, base: 1.15, amp: 0.30, speed: 2.6, phase: 1.2 },
    { mat: gokuLimeGlowMat, base: 0.92, amp: 0.22, speed: 1.8, phase: 2.4 }
  );

  // ============================================================================
  // A. OLD WING GF & LG ARCHITECTURAL FINISHES
  // ============================================================================

  // A1. Single Continuous Terracotta-Red Hairline Floor Accent Stripe along GF Shopfront Concourses (y + 0.008)
  const floorStripeGeo = new THREE.BoxGeometry(92.0, 0.004, 0.075);
  for (const sz of [-19.4, 19.4]) {
    const stripe = new THREE.Mesh(floorStripeGeo, terracottaStripeMat);
    stripe.position.set(-78.0, 6.008, sz);
    stripe.receiveShadow = true;
    group.add(stripe);
  }

  // A2. White Egg-Crate AC Diffuser Ceiling Strips along GF North & South Shopfronts (c1_01.jpg, c1_08.jpg)
  const eggStripGeo = new THREE.BoxGeometry(94.0, 0.06, 0.52);
  for (const ez of [-20.5, 20.5]) {
    const strip = new THREE.Mesh(eggStripGeo, eggCrateMat);
    strip.position.set(-78.0, 11.16, ez);
    group.add(strip);
  }
  // (Removed floating ONESHOP polka-dot standalone shafts, duplicate maroon tenant blades,
  //  and duplicate Old Wing hanging signs — core storefronts & sys-signage-wayfinding own them cleanly.)

  // ============================================================================
  // B. PHOTO-MATCHED STOREFRONT ARCHITECTURAL HERO DETAILS (GF & LG)
  // ============================================================================

  // B1. SEPHORA (G139C, x=-97.36, z=22.2, side='S', y=6.0): Iconic Horizontal Black-and-White Zebra Piers + Threshold + Backlit Dr.Jart+ Skincare Displays + Projecting Black "LOVE & CO." Blade Sign (POV-14!)
  {
    const zebraTex = createCanvasTex(THREE, 128, 512, (c, w, h) => {
      const stripes = 14;
      const sh = h / stripes;
      for (let i = 0; i < stripes; i++) {
        c.fillStyle = i % 2 === 0 ? '#f8fafc' : '#111113';
        c.fillRect(0, i * sh, w, sh + 1);
      }
    });
    const zebraMat = new THREE.MeshStandardMaterial({ map: zebraTex, roughness: 0.32, metalness: 0.08 });
    const pierGeo = new THREE.BoxGeometry(1.15, 3.85, 0.56);
    for (const px of [-97.36 - 7.85, -97.36 + 7.85]) {
      const pier = new THREE.Mesh(pierGeo, zebraMat);
      pier.position.set(px, 6.0 + 1.925, 21.62);
      group.add(pier);
    }
    // Bright backlit "Dr.Jart+" skincare fixture displays glowing inside Sephora entry (POV-14!)
    const drJartCanvas = document.createElement('canvas');
    drJartCanvas.width = 512;
    drJartCanvas.height = 512;
    const djCtx = drJartCanvas.getContext('2d');
    djCtx.fillStyle = '#f8fafc';
    djCtx.fillRect(0, 0, 512, 512);
    djCtx.fillStyle = '#0ea5e9';
    djCtx.fillRect(0, 0, 512, 92);
    djCtx.fillStyle = '#ffffff';
    djCtx.textAlign = 'center';
    djCtx.textBaseline = 'middle';
    djCtx.font = '900 44px "Inter", Arial, sans-serif';
    djCtx.fillText('Dr.Jart+', 256, 48);
    // Illuminated pastel skincare shelf rows
    const shelfCols = ['#bae6fd', '#fde047', '#bbf7d0', '#fbcfe8'];
    for (let r = 0; r < 4; r++) {
      const sy = 122 + r * 92;
      djCtx.fillStyle = '#e2e8f0';
      djCtx.fillRect(28, sy + 64, 456, 10);
      for (let b = 0; b < 6; b++) {
        djCtx.fillStyle = shelfCols[(r + b) % shelfCols.length];
        djCtx.fillRect(46 + b * 72, sy + 14, 48, 50);
      }
    }
    const drJartTex = new THREE.CanvasTexture(drJartCanvas);
    if (THREE.SRGBColorSpace) drJartTex.colorSpace = THREE.SRGBColorSpace;
    const drJartMat = new THREE.MeshStandardMaterial({
      map: drJartTex,
      emissive: '#ffffff',
      emissiveMap: drJartTex,
      emissiveIntensity: 0.65,
      roughness: 0.22
    });
    const drJartBox = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.75, 0.28), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, drJartMat, drJartMat]);
    drJartBox.position.set(-93.2, 6.0 + 1.55, 22.85);
    group.add(drJartBox);

    // Projecting Matte-Black "LOVE & CO." Blade Sign framing Sephora vista cleanly down POV-14 corridor!
    const loveCanvas = document.createElement('canvas');
    loveCanvas.width = 512;
    loveCanvas.height = 160;
    const lCtx = loveCanvas.getContext('2d');
    lCtx.fillStyle = '#111215';
    lCtx.fillRect(0, 0, 512, 160);
    lCtx.strokeStyle = '#d4af37';
    lCtx.lineWidth = 6;
    lCtx.strokeRect(8, 8, 496, 144);
    lCtx.fillStyle = '#ffffff';
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.font = '800 58px Georgia, serif';
    lCtx.fillText('LOVE & CO.', 256, 76);
    lCtx.fillStyle = '#e5c158';
    lCtx.font = '700 22px "Inter", Arial, sans-serif';
    lCtx.fillText('BESPOKE JEWELLERY', 256, 124);
    const loveTex = new THREE.CanvasTexture(loveCanvas);
    if (THREE.SRGBColorSpace) loveTex.colorSpace = THREE.SRGBColorSpace;
    const loveMat = new THREE.MeshStandardMaterial({
      map: loveTex,
      emissive: '#ffffff',
      emissiveMap: loveTex,
      emissiveIntensity: 0.44,
      roughness: 0.28
    });
    const loveBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.56, 1.85),
      [loveMat, loveMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat]
    );
    loveBlade.position.set(-85.5, 6.0 + 3.78, 20.45);
    const loveBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 1.15), darkCharcoalMat);
    loveBracket.position.set(-85.5, 6.0 + 3.78, 21.65);
    group.add(loveBlade, loveBracket);

    // Black-and-white graphic Sephora threshold mat on floor (strictly <= y + 0.011, below Reflector +0.022)
    const rug = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.006, 1.25), darkCharcoalMat);
    rug.position.set(-97.36, 6.006, 21.15);
    const rugInlay = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.004, 0.72), matteWhiteMat);
    rugInlay.position.set(-97.36, 6.009, 21.15);
    group.add(rug, rugInlay);
  }

  // B1b. POV-13 HERO: OLD WING GF CENTRE COURT — CRISP RED "COTTON ON" FACADE HIGHLIGHT & "ANTA SUPERSTORE" ESCALATOR BRANDING!
  {
    // Vibrant red "COTTON ON" backlit overhead fascia strip & bright open apparel glow visible across Centre Court (POV-13!)
    const cottonCanvas = document.createElement('canvas');
    cottonCanvas.width = 512;
    cottonCanvas.height = 128;
    const cc = cottonCanvas.getContext('2d');
    cc.fillStyle = '#c81e1e';
    cc.fillRect(0, 0, 512, 128);
    cc.fillStyle = '#ffffff';
    cc.textAlign = 'center';
    cc.textBaseline = 'middle';
    cc.font = '900 66px "Inter", Arial, sans-serif';
    cc.fillText('COTTON ON', 256, 66);
    const cottonTex = new THREE.CanvasTexture(cottonCanvas);
    if (THREE.SRGBColorSpace) cottonTex.colorSpace = THREE.SRGBColorSpace;
    const cottonMat = new THREE.MeshStandardMaterial({
      map: cottonTex,
      emissive: '#ffffff',
      emissiveMap: cottonTex,
      emissiveIntensity: 0.45,
      roughness: 0.28
    });
    // Prominent red COTTON ON fascia facing SE into Centre Court along North anchor bay & South-West sightline
    const cottonSign = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.92, 0.16), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, cottonMat, cottonMat]);
    cottonSign.position.set(-72.0, 6.0 + 4.12, -21.55);
    group.add(cottonSign);

    // Bold crimson "ANTA SUPERSTORE" escalator side branding panel on Old Wing East GF escalator balustrade (left of POV-13!)
    const antaCanvas = document.createElement('canvas');
    antaCanvas.width = 512;
    antaCanvas.height = 128;
    const ac = antaCanvas.getContext('2d');
    ac.fillStyle = '#dc2626';
    ac.fillRect(0, 0, 512, 128);
    ac.fillStyle = '#ffffff';
    ac.textAlign = 'center';
    ac.textBaseline = 'middle';
    ac.font = 'italic 900 54px "Inter", Arial, sans-serif';
    ac.fillText('ANTA SUPERSTORE', 256, 56);
    ac.fillStyle = '#fef08a';
    ac.font = '700 22px "Inter", Arial, sans-serif';
    ac.fillText('KEEP MOVING  •  OLD WING 1F', 256, 102);
    const antaTex = new THREE.CanvasTexture(antaCanvas);
    if (THREE.SRGBColorSpace) antaTex.colorSpace = THREE.SRGBColorSpace;
    const antaMat = new THREE.MeshStandardMaterial({
      map: antaTex,
      emissive: '#ffffff',
      emissiveMap: antaTex,
      emissiveIntensity: 0.35,
      roughness: 0.28
    });
    // Sloped branding banner hugging the GF -> 1F Old Wing East escalator west flank (clear of walkway!)
    const antaWrap = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.72, 0.08), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, antaMat, antaMat]);
    antaWrap.position.set(-53.5, 6.0 + 2.35, -3.5);
    antaWrap.rotation.z = 0.52;
    group.add(antaWrap);
  }

  // B2. UNIQLO (G102, x=-118.2, z=-22.2, side='N', y=6.0): Flanking White Portal Piers + 3D Backlit Twin Red Square Plaques (c1_04, c1_07)
  {
    const pierGeo = new THREE.BoxGeometry(1.1, 3.85, 0.48);
    for (const px of [-118.2 - 6.2, -118.2 + 6.2]) {
      const pier = new THREE.Mesh(pierGeo, matteWhiteMat);
      pier.position.set(px, 6.0 + 1.925, -21.65);
      const redBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.08), uniqloRedMat);
      redBox.position.set(px, 6.0 + 2.85, -21.38);
      group.add(pier, redBox);
    }
  }

  // B3. SKECHERS & FOOT LOCKER (G117-G119, x=-35.44, z=-22.2, side='N', y=6.0): Cobalt LED Chevron Louvers + Orange-Red Sneaker Pillar (01:51:03–01:51:27)
  {
    const louverGeo = new THREE.BoxGeometry(0.10, 3.65, 0.14);
    for (let i = 0; i < 8; i++) {
      const louver = new THREE.Mesh(louverGeo, skechersBlueLedMat);
      louver.position.set(-40.8 + i * 0.42, 6.0 + 1.85, -21.62);
      group.add(louver);
    }
    // Foot Locker matte-charcoal & orange-red illuminated sneaker LED side column
    const flPillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.75, 0.44), darkCharcoalMat);
    flPillar.position.set(-30.3, 6.0 + 1.875, -21.65);
    const flAccent = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.55, 0.06), footLockerOrangeMat);
    flAccent.position.set(-30.3, 6.0 + 1.875, -21.40);
    group.add(flPillar, flAccent);
  }

  // B4. AEON GF Entrance (G125, x=-29.2, z=-15.8, y=6.0) & LG AEON Supermarket (LG125B x=-29.2, z=15.8 & LG125A x=-38.56, z=22.2, y=0.0):
  //     Champagne-Gold & Marble Entrance Piers + White Sensormatic Security Gates + Magenta Accent + LG Produce Crates (01:50:27)
  {
    const gateGeo = new THREE.BoxGeometry(0.10, 1.52, 0.42);
    const gateTopGeo = new THREE.BoxGeometry(0.12, 0.08, 0.44);
    // GF AEON Entrance Gates & Marble Piers
    for (const gz of [-18.2, -16.6, -15.0, -13.4]) {
      const gate = new THREE.Mesh(gateGeo, matteWhiteMat);
      gate.position.set(-30.2, 6.0 + 0.76, gz);
      const topCap = new THREE.Mesh(gateTopGeo, aeonMagentaMat);
      topCap.position.set(-30.2, 6.0 + 1.54, gz);
      group.add(gate, topCap);
    }
    for (const pz of [-21.2, -10.4]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.85, 0.85), creamMarbleMat);
      pier.position.set(-29.7, 6.0 + 1.925, pz);
      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.14, 0.90), brassGoldMat);
      goldTrim.position.set(-29.7, 6.0 + 3.82, pz);
      group.add(pier, goldTrim);
    }

    // LG AEON Supermarket Sensormatic Gates & Fresh Produce Timber Crates (y = 0.0)
    for (const gz of [13.4, 15.0, 16.6, 18.2]) {
      const gate = new THREE.Mesh(gateGeo, matteWhiteMat);
      gate.position.set(-30.2, 0.76, gz);
      const topCap = new THREE.Mesh(gateTopGeo, aeonMagentaMat);
      topCap.position.set(-30.2, 1.54, gz);
      group.add(gate, topCap);
    }
    const crateGeo = new THREE.BoxGeometry(1.15, 0.72, 0.78);
    const fruitCols = ['#ef4444', '#f97316', '#22c55e', '#facc15'];
    const fruitGeo = new THREE.SphereGeometry(0.13, 8, 6);
    for (let i = 0; i < 4; i++) {
      const cx = -42.5 + i * 2.4;
      const crate = new THREE.Mesh(crateGeo, warmOakMat);
      crate.position.set(cx, 0.36, 21.15);
      group.add(crate);
      const fMat = new THREE.MeshStandardMaterial({ color: fruitCols[i], roughness: 0.45 });
      for (let f = -1; f <= 1; f++) {
        const fruit = new THREE.Mesh(fruitGeo, fMat);
        fruit.position.set(cx + f * 0.28, 0.78, 21.15);
        group.add(fruit);
      }
    }
  }

  // B5. MAYBANK (LG109A, x=-82.14, z=-22.2, y=0.0) & CIMB BANK (LG110, x=-72.62, z=-22.2, y=0.0):
  //     Dedicated 24-Hour ATM / CDM Banking Bays with Glowing Screens & Branded Canopies
  {
    const atmBodyGeo = new THREE.BoxGeometry(0.76, 1.72, 0.56);
    const atmScreenGeo = new THREE.BoxGeometry(0.46, 0.36, 0.04);
    const atmScreenMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 0.85,
      roughness: 0.20
    });
    const bankConfigs = [
      { cx: -82.14, mat: maybankYellowMat, count: 3 },
      { cx: -72.62, mat: cimbRedMat, count: 3 }
    ];
    for (const bk of bankConfigs) {
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 0.85), bk.mat);
      canopy.position.set(bk.cx, 2.38, -21.45);
      group.add(canopy);
      for (let i = 0; i < bk.count; i++) {
        const ax = bk.cx - 1.35 + i * 1.35;
        const body = new THREE.Mesh(atmBodyGeo, darkCharcoalMat);
        body.position.set(ax, 0.86, -21.55);
        const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.28, 0.58), bk.mat);
        bezel.position.set(ax, 1.74, -21.55);
        const scr = new THREE.Mesh(atmScreenGeo, atmScreenMat);
        scr.position.set(ax, 1.24, -21.25);
        group.add(body, bezel, scr);
      }
    }
  }

  // B6. ALL IT HYPERMARKET (LG101, x=-125.8, z=-15.8, y=0.0): Electric-Blue Tech Arch + Flanking Gaming PC Plinths
  {
    for (const pz of [-20.4, -11.2]) {
      const techPier = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.80, 0.65), darkCharcoalMat);
      techPier.position.set(-125.35, 1.90, pz);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.60, 0.10), allItBlueLedMat);
      ledStrip.position.set(-125.04, 1.90, pz);
      // Gaming PC showcase plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.92, 0.85), darkCharcoalMat);
      plinth.position.set(-124.2, 0.46, pz);
      const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.72), allItBlueLedMat);
      monitor.position.set(-124.2, 1.22, pz);
      group.add(techPier, ledStrip, plinth, monitor);
    }
  }

  // B7. FOOD STREET (LG116, x=-76.82, z=22.2, y=0.0): Warm Heritage Timber Portal + Swaying Red/Amber Paper Lanterns
  {
    const timberPostGeo = new THREE.BoxGeometry(0.32, 3.85, 0.32);
    for (const px of [-84.8, -68.8]) {
      const post = new THREE.Mesh(timberPostGeo, espressoWoodMat);
      post.position.set(px, 1.925, 21.45);
      group.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.24, 0.36), espressoWoodMat);
    beam.position.set(-76.8, 3.78, 21.45);
    group.add(beam);

    const lanternBodyGeo = new THREE.SphereGeometry(0.24, 12, 10);
    const lanternCapGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 8);
    const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6);
    for (let i = 0; i < 7; i++) {
      const lx = -82.8 + i * 2.0;
      const lg = new THREE.Group();
      lg.position.set(lx, 3.66, 21.45);
      const cord = new THREE.Mesh(cordGeo, brassGoldMat);
      cord.position.y = -0.21;
      const body = new THREE.Mesh(lanternBodyGeo, i % 2 === 0 ? lanternRedMat : lanternAmberMat);
      body.scale.set(1.0, 1.25, 1.0);
      body.position.y = -0.58;
      const topCap = new THREE.Mesh(lanternCapGeo, brassGoldMat);
      topCap.position.y = -0.28;
      const botCap = new THREE.Mesh(lanternCapGeo, brassGoldMat);
      botCap.position.y = -0.88;
      lg.add(cord, body, topCap, botCap);
      group.add(lg);
      animatedObjects.push(lg);
      swayingLanterns.push({ group: lg, phase: i * 0.85 });
    }
  }

  // B8. PHARMACIES (LG121 Caring Cross), HERBAL/TCM (LG103/LG103B Lanterns), BAKERIES (LG122/LG123 Pastry Vitrines)
  {
    // Caring Pharmacy Glowing Emerald Cross Blade Sign (LG121, x=-33.94, z=-22.2, y=0.0)
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.14), caringGreenGlowMat);
    crossV.position.set(-37.8, 3.25, -21.25);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.72), caringGreenGlowMat);
    crossH.position.set(-37.8, 3.25, -21.25);
    group.add(crossV, crossH);

    // Eu Yan Sang & Lo Hong Ka Traditional Brass Apothecary Lanterns (LG103/LG103B, z=-22.2, y=0.0)
    const tcmPostGeo = new THREE.BoxGeometry(0.24, 3.65, 0.24);
    const tcmOrbGeo = new THREE.SphereGeometry(0.18, 10, 8);
    for (const tx of [-124.2, -115.8, -106.8]) {
      const post = new THREE.Mesh(tcmPostGeo, espressoWoodMat);
      post.position.set(tx, 1.825, -21.55);
      const orb = new THREE.Mesh(tcmOrbGeo, warmAmberGlowMat);
      orb.position.set(tx, 3.15, -21.25);
      group.add(post, orb);
    }

    // La Boheme & Baker's Cottage Warm Glass Pastry Display Counters (LG122 x=-62.15, LG123 x=-52.73, z=22.2, y=0.0)
    const caseBaseGeo = new THREE.BoxGeometry(2.8, 0.86, 0.68);
    const caseGlassGeo = new THREE.BoxGeometry(2.74, 0.56, 0.62);
    const breadGeo = new THREE.SphereGeometry(0.12, 8, 6);
    const breadMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.52 });
    for (const bx of [-62.15, -52.73]) {
      const base = new THREE.Mesh(caseBaseGeo, warmOakMat);
      base.position.set(bx, 0.43, 21.45);
      const gl = new THREE.Mesh(caseGlassGeo, glassVitrineMat);
      gl.position.set(bx, 1.14, 21.45);
      group.add(base, gl);
      for (let p = -3; p <= 3; p++) {
        const loaf = new THREE.Mesh(breadGeo, breadMat);
        loaf.scale.set(1.2, 0.72, 0.9);
        loaf.position.set(bx + p * 0.34, 0.96, 21.45);
        group.add(loaf);
      }
    }
  }

  // ============================================================================
  // C. PHOTO-MATCHED GF & LG CONCOURSE KIOSK ENHANCEMENTS & SEATING LOUNGES
  // ============================================================================

  // (Removed duplicate Nadeje lounge & GokuGoku bubble pillar that clashed in G-05)

  // C3. FAMOUS AMOS BACKLIT COOKIE-TIN CUBBY BACKWALL (c1_01.jpg) — GF West at (-108.0, -7.5)
  {
    const fx = -108.0;
    const fz = -7.5;
    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.85, 0.22), espressoWoodMat);
    backPanel.position.set(fx, 6.0 + 1.72, fz - 0.85);
    const archTrim = new THREE.Mesh(new THREE.BoxGeometry(3.96, 0.24, 0.28), famousOrangeMat);
    archTrim.position.set(fx, 6.0 + 2.68, fz - 0.85);
    group.add(backPanel, archTrim);
    const cubbyGeo = new THREE.BoxGeometry(0.56, 0.48, 0.08);
    for (let i = 0; i < 4; i++) {
      const cubby = new THREE.Mesh(cubbyGeo, warmAmberGlowMat);
      cubby.position.set(fx - 1.26 + i * 0.84, 6.0 + 1.78, fz - 0.72);
      group.add(cubby);
    }
  }

  // C4. BUNGKUS KAW KAW LG KOPITIAM SEATING ZONE + HAZARD BORDER TAPE (c1_02.jpg) — LG at (-88.0, 5.4)
  {
    const kx = -88.0;
    const kz = 5.4;
    // Yellow-black striped floor border tape
    const tapeN = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.008, 0.14), hazardTapeMat);
    tapeN.position.set(kx, 0.008, kz - 1.45);
    const tapeS = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.008, 0.14), hazardTapeMat);
    tapeS.position.set(kx, 0.008, kz + 1.45);
    group.add(tapeN, tapeS);

    const kTblGeo = new THREE.BoxGeometry(0.76, 0.05, 0.76);
    const kLegGeo = new THREE.CylinderGeometry(0.04, 0.16, 0.72, 8);
    const kStoolGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.46, 10);
    for (let i = 0; i < 4; i++) {
      const tx = kx - 2.1 + i * 1.4;
      const top = new THREE.Mesh(kTblGeo, espressoWoodMat);
      top.position.set(tx, 0.74, kz);
      const leg = new THREE.Mesh(kLegGeo, darkCharcoalMat);
      leg.position.set(tx, 0.36, kz);
      group.add(top, leg);
      for (const sz of [-0.62, 0.62]) {
        const stool = new THREE.Mesh(kStoolGeo, darkCharcoalMat);
        stool.position.set(tx, 0.23, kz + sz);
        group.add(stool);
      }
    }
  }

  // C5. CENTRE COURT GF FLOOR INDICATOR PYLONS & EAST DIGITAL DIRECTORY TOTEM (01:50:39, 01:53:15)
  {
    const pylonTex = createCanvasTex(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#1f2328';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#b85d38';
      c.fillRect(16, 20, w - 32, 84);
      c.fillStyle = '#ffffff';
      c.font = '900 58px "Montserrat", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('G', w * 0.5, 64);
      c.font = '700 16px "Plus Jakarta Sans", sans-serif';
      c.fillText('CENTRE', w * 0.5, 142);
      c.fillText('COURT', w * 0.5, 166);
      c.fillStyle = '#fde68a';
      c.font = '700 13px "Plus Jakarta Sans", sans-serif';
      c.fillText('OLD WING', w * 0.5, 214);
    });
    const pylonFaceMat = new THREE.MeshStandardMaterial({ map: pylonTex, roughness: 0.35 });
    const pylonGeo = new THREE.BoxGeometry(0.42, 1.42, 0.16);
    for (const [px, pz] of [[-46.8, -5.4], [-46.8, 5.4], [-108.6, 0.0]]) {
      const pylon = new THREE.Mesh(pylonGeo, [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, pylonFaceMat, pylonFaceMat]);
      pylon.position.set(px, 6.0 + 0.71, pz);
      pylon.rotation.y = Math.PI / 2;
      group.add(pylon);
    }

    // Freestanding Digital Directory Totem at Old Wing GF East Concourse (-48.0, 0, y=6.0)
    const totemTex = createCanvasTex(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#0f172a';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#b85d38';
      c.fillRect(0, 0, w, 68);
      c.fillStyle = '#ffffff';
      c.font = '900 24px "Montserrat", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('1 UTAMA DIRECTORY', w * 0.5, 34);
      const rows = ['G102  UNIQLO', 'G139C SEPHORA', 'G125  AEON', 'G117  SKECHERS', 'LG101 ALL IT', 'LG116 FOOD STREET'];
      c.textAlign = 'left';
      c.font = '700 18px "Plus Jakarta Sans", sans-serif';
      rows.forEach((r, idx) => {
        c.fillStyle = idx % 2 === 0 ? '#1e293b' : '#172033';
        c.fillRect(18, 92 + idx * 56, w - 36, 46);
        c.fillStyle = '#f8fafc';
        c.fillText(r, 32, 115 + idx * 56);
      });
      c.fillStyle = '#38bdf8';
      c.textAlign = 'center';
      c.font = '700 15px "Plus Jakarta Sans", sans-serif';
      c.fillText('TAP FOR WAYFINDING', w * 0.5, h - 36);
    });
    const totemScreenMat = new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#ffffff',
      emissiveMap: totemTex,
      emissiveIntensity: 0.45,
      roughness: 0.18
    });
    const totem = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.05, 0.88),
      [totemScreenMat, totemScreenMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat]
    );
    totem.position.set(-48.0, 6.0 + 1.08, 0.0);
    const totemBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 1.02), chromeMat);
    totemBase.position.set(-48.0, 6.0 + 0.05, 0.0);
    group.add(totem, totemBase);
  }

  let activeFloor = 1;

  return {
    group,
    animatedObjects,
    onFloorChange(floorIdx) {
      activeFloor = floorIdx;
    },
    update(_dt, elapsed) {
      // Only animate when player is on LG (0) or GF (1) or overlooking from 1F (2)
      if (activeFloor > 2) return;
      for (let i = 0; i < swayingLanterns.length; i++) {
        const l = swayingLanterns[i];
        l.group.rotation.z = Math.sin(elapsed * 1.15 + l.phase) * 0.045;
      }
      for (let i = 0; i < pulseMats.length; i++) {
        const p = pulseMats[i];
        p.mat.emissiveIntensity = p.base + Math.sin(elapsed * p.speed + p.phase) * p.amp;
      }
    }
  };
}
