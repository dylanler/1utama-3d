// Stage 3 Fidelity World 3D Module — Old Wing Lower Ground (LG) & Ground Floor (G)
// Photo-matched to 2025 1 Utama Walkthrough (seg-07, seg-08 & vid-03 39:45 Centre Court overlook)

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { batchMovingSubtree } from '../../engine/chunkCompiler.js';

let _owLggTexSeq = 0;
function createCanvasTex(THREE, w, h, drawFn, key, opts) {
  return createFidelityCanvasTexture(THREE, key || `ow-lgg-${w}x${h}-${++_owLggTexSeq}`, w, h, drawFn, opts);
}

function drawTudorShield(ctx, cx, cy, size, fill = '#c8102e', stroke = '#ffffff') {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.44, cy - size * 0.46);
  ctx.lineTo(cx + size * 0.44, cy - size * 0.46);
  ctx.lineTo(cx + size * 0.44, cy + size * 0.04);
  ctx.quadraticCurveTo(cx + size * 0.40, cy + size * 0.36, cx, cy + size * 0.52);
  ctx.quadraticCurveTo(cx - size * 0.40, cy + size * 0.36, cx - size * 0.44, cy + size * 0.04);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(2, size * 0.06);
    ctx.stroke();
  }
  // Subtle inner vertical ridge line
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = Math.max(1.5, size * 0.03);
  ctx.beginPath();
  ctx.moveTo(cx, cy - size * 0.36);
  ctx.lineTo(cx, cy + size * 0.40);
  ctx.stroke();
  ctx.restore();
}

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];
  const swayingLanterns = [];
  const pulseMats = [];

  // ============================================================================
  // SHARED PBR MATERIALS (interned globally; animated pulse mats tagged cleanly!)
  // ============================================================================
  const chromeMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.22, metalness: 0.86 }));
  const darkCharcoalMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#1b1d21', roughness: 0.48, metalness: 0.24 }));
  const tudorBlackMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#111214', roughness: 0.54, metalness: 0.16 }));
  const tudorRedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#c8102e',
    emissive: '#991b1b',
    emissiveIntensity: 0.35,
    roughness: 0.36,
    metalness: 0.12
  }));
  const terracottaStripeMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#a83c32', roughness: 0.26, metalness: 0.08 }));
  const matteWhiteMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f4f2ee', roughness: 0.42, metalness: 0.06 }));
  const warmOakMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#7d5636', roughness: 0.56, metalness: 0.08 }));
  const espressoWoodMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.58, metalness: 0.08 }));
  const brassGoldMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#c8a64c', roughness: 0.30, metalness: 0.72 }));
  const creamMarbleMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#ece6da', roughness: 0.22, metalness: 0.06 }));
  const uniqloRedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#b91c1c',
    emissiveIntensity: 0.55,
    roughness: 0.28
  }));
  const aeonMagentaMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#b83b7a',
    emissive: '#9d174d',
    emissiveIntensity: 0.42,
    roughness: 0.32
  }));
  const skechersBlueLedMat = new THREE.MeshStandardMaterial({
    color: '#2b44e0',
    emissive: '#3b82f6',
    emissiveIntensity: 1.15,
    roughness: 0.25
  });
  skechersBlueLedMat.userData = { animated: true };
  const footLockerOrangeMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#e84c22',
    emissive: '#ea580c',
    emissiveIntensity: 0.85,
    roughness: 0.32
  }));
  const cimbRedMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#be123c', roughness: 0.34, metalness: 0.12 }));
  const senqRedMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.36, metalness: 0.16 }));
  const senqGoldLedMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    emissive: '#eab308',
    emissiveIntensity: 0.90,
    roughness: 0.26
  });
  senqGoldLedMat.userData = { animated: true };
  const allItBlueLedMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 1.2,
    roughness: 0.24
  });
  allItBlueLedMat.userData = { animated: true };
  const ticcoSlateMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.42, metalness: 0.18 }));
  const warmAmberGlowMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 0.95,
    roughness: 0.26
  }));
  const lanternRedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#dc2626',
    emissive: '#b91c1c',
    emissiveIntensity: 0.85,
    roughness: 0.40
  }));
  const lanternAmberMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#d97706',
    emissiveIntensity: 0.90,
    roughness: 0.38
  }));
  const glassVitrineMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#eef6ff',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  }));
  const eggCrateMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#e6e4df',
    roughness: 0.65,
    metalness: 0.15
  }));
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
  }, 'ow-lgg-hazard-tape', { repeatX: 6, repeatY: 1 });
  const hazardTapeMat = internMaterial(new THREE.MeshStandardMaterial({ map: tapeHazardTex, roughness: 0.55 }));

  pulseMats.push(
    { mat: skechersBlueLedMat, base: 1.15, amp: 0.28, speed: 2.2, phase: 0 },
    { mat: allItBlueLedMat, base: 1.15, amp: 0.30, speed: 2.6, phase: 1.2 },
    { mat: senqGoldLedMat, base: 0.88, amp: 0.20, speed: 1.9, phase: 2.1 }
  );

  // ============================================================================
  // A. OLD WING GF & LG ARCHITECTURAL FINISHES
  // ============================================================================

  // A1. Single Continuous Terracotta-Red Hairline Floor Accent Stripe along GF North Shopfront Concourse only
  //     (Removed South sz=+19.4 stripe running straight through POV-14 Sephora foreground per #494!)
  const floorStripeGeo = new THREE.BoxGeometry(92.0, 0.004, 0.075);
  {
    const stripe = new THREE.Mesh(floorStripeGeo, terracottaStripeMat);
    stripe.position.set(-78.0, 6.008, -19.4);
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

  // ============================================================================
  // A3. GF CENTRE COURT HERO PAVILION — MATTE-BLACK TUDOR CUBE PAVILION (vid-03 39:45)
  //     Centered at (-74.0, 6.0, 0.0) inside BOUNDS.centreCourtVoid (x:-98..-50, z:-10.5..10.5).
  //     Leaves >=7.3m clear concourse North/South and >=20m East/West; open atrium void above!
  // ============================================================================
  {
    const px = -74.0;
    const pz = 0.0;
    const py = 6.0;
    const pavW = 9.2;
    const pavD = 6.4;
    const pavH = 3.65;

    // Low matte-black platform plinth with subtle crimson reveal trim
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(pavW + 0.4, 0.14, pavD + 0.4), tudorBlackMat);
    plinth.position.set(px, py + 0.07, pz);
    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(pavW + 0.46, 0.04, pavD + 0.46), tudorRedMat);
    plinthTrim.position.set(px, py + 0.02, pz);
    group.add(plinth, plinthTrim);

    // Corner monolith piers (creating wide open walk-in galleries on North, South, East & West)
    const cornerGeo = new THREE.BoxGeometry(1.55, pavH - 0.14, 1.35);
    const cornerXs = [px - pavW * 0.5 + 0.775, px + pavW * 0.5 - 0.775];
    const cornerZs = [pz - pavD * 0.5 + 0.675, pz + pavD * 0.5 - 0.675];
    for (const cx of cornerXs) {
      for (const cz of cornerZs) {
        const pier = new THREE.Mesh(cornerGeo, tudorBlackMat);
        pier.position.set(cx, py + 0.14 + (pavH - 0.14) * 0.5, cz);
        group.add(pier);
      }
    }

    // Solid East & West side display walls (leaving North & South portals 6.1m wide open!)
    const sideWallGeo = new THREE.BoxGeometry(0.32, pavH - 0.14, pavD - 2.7);
    const redAccentGeo = new THREE.BoxGeometry(0.06, pavH - 0.85, 0.14);
    for (const sx of [px - pavW * 0.5 + 0.24, px + pavW * 0.5 - 0.24]) {
      const sWall = new THREE.Mesh(sideWallGeo, tudorBlackMat);
      sWall.position.set(sx, py + 0.14 + (pavH - 0.14) * 0.5, pz);
      group.add(sWall);
      for (const az of [-1.45, 1.45]) {
        const acc = new THREE.Mesh(redAccentGeo, tudorRedMat);
        acc.position.set(sx + (sx < px ? -0.18 : 0.18), py + 1.80, pz + az);
        group.add(acc);
      }
    }

    // Upper fascia cube ring (y = 6.0 + 2.85 .. 6.0 + 3.65)
    const friezeH = 0.82;
    const friezeY = py + pavH - friezeH * 0.5;
    const tudorFriezeTex = createCanvasTex(THREE, 1024, 256, (c, w, h) => {
      c.fillStyle = '#111214';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#c8102e';
      c.fillRect(0, h - 14, w, 14);
      drawTudorShield(c, w * 0.25, h * 0.48, h * 0.54);
      c.fillStyle = '#ffffff';
      c.font = `900 ${Math.round(h * 0.44)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      fitFillText(c, 'TUDOR', w * 0.34, h * 0.46, w * 0.54);
      c.fillStyle = '#cbd5e1';
      c.font = `700 ${Math.round(h * 0.13)}px "Montserrat", sans-serif`;
      fitFillText(c, 'GENEVE  •  BORN TO DARE', w * 0.345, h * 0.77, w * 0.52);
    }, 'ow-gf-tudor-frieze', { isSignage: true });

    const tudorFriezeMat = internMaterial(new THREE.MeshStandardMaterial({
      map: tudorFriezeTex,
      emissive: '#ffffff',
      emissiveMap: tudorFriezeTex,
      emissiveIntensity: 0.32,
      roughness: 0.38
    }));

    // North & South fascia beams
    const nsBeamGeo = new THREE.BoxGeometry(pavW, friezeH, 0.34);
    const nsMats = [tudorBlackMat, tudorBlackMat, tudorBlackMat, tudorBlackMat, tudorFriezeMat, tudorFriezeMat];
    for (const fz of [pz - pavD * 0.5 + 0.17, pz + pavD * 0.5 - 0.17]) {
      const beam = new THREE.Mesh(nsBeamGeo, nsMats);
      beam.position.set(px, friezeY, fz);
      group.add(beam);
    }

    // East & West fascia beams
    const ewBeamGeo = new THREE.BoxGeometry(0.34, friezeH, pavD - 0.68);
    const ewMats = [tudorFriezeMat, tudorFriezeMat, tudorBlackMat, tudorBlackMat, tudorBlackMat, tudorBlackMat];
    for (const fx of [px - pavW * 0.5 + 0.17, px + pavW * 0.5 - 0.17]) {
      const beam = new THREE.Mesh(ewBeamGeo, ewMats);
      beam.position.set(fx, friezeY, pz);
      group.add(beam);
    }

    // Roof deck with crisp overhead-printed TUDOR + Red Shield Logo (clearly visible from 1F/2F/3F overlooks!)
    const tudorRoofTex = createCanvasTex(THREE, 1024, 512, (c, w, h) => {
      c.fillStyle = '#111214';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#c8102e';
      c.lineWidth = 10;
      c.strokeRect(24, 24, w - 48, h - 48);
      drawTudorShield(c, w * 0.5, h * 0.31, 136);
      c.fillStyle = '#ffffff';
      c.font = '900 112px "Montserrat", "Plus Jakarta Sans", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, 'TUDOR', w * 0.5, h * 0.64, w * 0.78);
      c.fillStyle = '#e2e8f0';
      c.font = '700 28px "Montserrat", sans-serif';
      fitFillText(c, 'G E N E V E   •   B O R N   T O   D A R E', w * 0.5, h * 0.83, w * 0.76);
    }, 'ow-gf-tudor-roof', { isSignage: true });

    const tudorRoofMat = internMaterial(new THREE.MeshStandardMaterial({
      map: tudorRoofTex,
      emissive: '#ffffff',
      emissiveMap: tudorRoofTex,
      emissiveIntensity: 0.24,
      roughness: 0.44
    }));

    const roofSlab = new THREE.Mesh(
      new THREE.BoxGeometry(pavW - 0.16, 0.14, pavD - 0.16),
      [tudorBlackMat, tudorBlackMat, tudorRoofMat, tudorBlackMat, tudorBlackMat, tudorBlackMat]
    );
    roofSlab.position.set(px, py + pavH - 0.05, pz);
    group.add(roofSlab);

    // 4 Interior Swiss Horology Glazed Watch Vitrines inside the pavilion
    const vitBaseGeo = new THREE.BoxGeometry(1.05, 1.02, 0.72);
    const vitCollarGeo = new THREE.BoxGeometry(1.09, 0.05, 0.76);
    const vitGlassGeo = new THREE.BoxGeometry(0.98, 0.54, 0.66);
    const watchStandGeo = new THREE.BoxGeometry(0.14, 0.16, 0.14);
    for (const [vx, vz] of [[-2.1, -1.25], [2.1, -1.25], [-2.1, 1.25], [2.1, 1.25]]) {
      const base = new THREE.Mesh(vitBaseGeo, tudorBlackMat);
      base.position.set(px + vx, py + 0.14 + 0.51, pz + vz);
      const collar = new THREE.Mesh(vitCollarGeo, brassGoldMat);
      collar.position.set(px + vx, py + 0.14 + 1.03, pz + vz);
      const glass = new THREE.Mesh(vitGlassGeo, glassVitrineMat);
      glass.position.set(px + vx, py + 0.14 + 1.32, pz + vz);
      const stand = new THREE.Mesh(watchStandGeo, tudorRedMat);
      stand.position.set(px + vx, py + 0.14 + 1.14, pz + vz);
      group.add(base, collar, glass, stand);
    }
  }

  // ============================================================================
  // B. PHOTO-MATCHED STOREFRONT ARCHITECTURAL HERO DETAILS (GF & LG)
  // ============================================================================

  // B2. UNIQLO (G102, x=-118.2, z=-22.2, side='N', y=6.0): Flanking White Portal Piers + 3D Backlit Twin Red Square Plaques
  {
    const pierGeo = new THREE.BoxGeometry(1.1, 3.85, 0.48);
    const redBoxGeo = new THREE.BoxGeometry(0.56, 0.56, 0.08);
    for (const px of [-118.2 - 6.2, -118.2 + 6.2]) {
      const pier = new THREE.Mesh(pierGeo, matteWhiteMat);
      pier.position.set(px, 6.0 + 1.925, -21.65);
      const redBox = new THREE.Mesh(redBoxGeo, uniqloRedMat);
      redBox.position.set(px, 6.0 + 2.85, -21.38);
      group.add(pier, redBox);
    }
  }

  // B3. SKECHERS (G117-G118-G119) & FOOT LOCKER (G120-G121-G122) (z=-22.2, side='N', y=6.0): Cobalt LED Louvers + Orange-Red Sneaker Pillar
  {
    const louverGeo = new THREE.BoxGeometry(0.10, 3.65, 0.14);
    for (let i = 0; i < 8; i++) {
      const louver = new THREE.Mesh(louverGeo, skechersBlueLedMat);
      louver.position.set(-40.8 + i * 0.42, 6.0 + 1.85, -21.62);
      group.add(louver);
    }
    const flPillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.75, 0.44), darkCharcoalMat);
    flPillar.position.set(-30.3, 6.0 + 1.875, -21.65);
    const flAccent = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.55, 0.06), footLockerOrangeMat);
    flAccent.position.set(-30.3, 6.0 + 1.875, -21.40);
    group.add(flPillar, flAccent);
  }

  // B4. AEON GF Supermarket & Wellness (G125, x=-29.2, z=-15.8, y=6.0) & LG AEON Electrical & Petemo (LG125/LG125A/LG125B, y=0.0):
  //     Champagne-Gold & Marble Entrance Piers + White Sensormatic Security Gates + Magenta Accent + LG Display Plinths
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

    // LG AEON Sensormatic Gates & Electrical/Petemo Flanking Display Plinths (7.4m unobstructed central entrance!)
    for (const gz of [13.4, 15.0, 16.6, 18.2]) {
      const gate = new THREE.Mesh(gateGeo, matteWhiteMat);
      gate.position.set(-30.2, 0.76, gz);
      const topCap = new THREE.Mesh(gateTopGeo, aeonMagentaMat);
      topCap.position.set(-30.2, 1.54, gz);
      group.add(gate, topCap);
    }
    const plinthGeo = new THREE.BoxGeometry(1.15, 0.76, 0.74);
    const plinthCapGeo = new THREE.BoxGeometry(1.19, 0.06, 0.78);
    for (const cx of [-44.2, -42.8, -34.3, -32.9]) {
      const plinth = new THREE.Mesh(plinthGeo, matteWhiteMat);
      plinth.position.set(cx, 0.38, 21.45);
      const cap = new THREE.Mesh(plinthCapGeo, aeonMagentaMat);
      cap.position.set(cx, 0.79, 21.45);
      group.add(plinth, cap);
    }
  }

  // B5. CIMB ATM (LG109A5, x=-82.14, z=-22.2, y=0.0) & MINIT COBBLER (LG110, x=-72.62, z=-22.2, y=0.0):
  //     Dedicated 24-Hour CIMB Self-Service ATM Bay + Minit Cobbler Craft Vitrine Counter
  {
    const atmBodyGeo = new THREE.BoxGeometry(0.76, 1.72, 0.56);
    const atmBezelGeo = new THREE.BoxGeometry(0.78, 0.28, 0.58);
    const atmScreenGeo = new THREE.BoxGeometry(0.46, 0.36, 0.04);
    const atmScreenMat = internMaterial(new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 0.85,
      roughness: 0.20
    }));
    const cimbCx = -82.14;
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 0.85), cimbRedMat);
    canopy.position.set(cimbCx, 2.38, -21.45);
    group.add(canopy);
    for (let i = 0; i < 3; i++) {
      const ax = cimbCx - 1.35 + i * 1.35;
      const body = new THREE.Mesh(atmBodyGeo, darkCharcoalMat);
      body.position.set(ax, 0.86, -21.55);
      const bezel = new THREE.Mesh(atmBezelGeo, cimbRedMat);
      bezel.position.set(ax, 1.74, -21.55);
      const scr = new THREE.Mesh(atmScreenGeo, atmScreenMat);
      scr.position.set(ax, 1.24, -21.25);
      group.add(body, bezel, scr);
    }

    // Minit Cobbler (LG110, x=-72.62) heritage timber & brass key/leather showcase counter tucked cleanly at threshold jamb
    const mcBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.90, 0.62), espressoWoodMat);
    mcBase.position.set(-72.62, 0.45, -21.52);
    const mcTrim = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.06, 0.66), brassGoldMat);
    mcTrim.position.set(-72.62, 0.92, -21.52);
    const mcGlass = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.52, 0.56), glassVitrineMat);
    mcGlass.position.set(-72.62, 1.20, -21.52);
    group.add(mcBase, mcTrim, mcGlass);
  }

  // B6. ALL IT HYPERMARKET (LG101, x=-125.8, z=-15.8) & senQ DIGITAL STATION (LG102, x=-120.45, z=22.2):
  //     Electric-Blue Tech Arch + Flanking Gaming PC Plinths & senQ Crimson/Gold Portal Piers
  {
    const techPierGeo = new THREE.BoxGeometry(0.55, 3.80, 0.65);
    const ledStripGeo = new THREE.BoxGeometry(0.08, 3.60, 0.10);
    const plinthGeo = new THREE.BoxGeometry(0.85, 0.92, 0.85);
    const monitorGeo = new THREE.BoxGeometry(0.08, 0.48, 0.72);
    for (const pz of [-20.4, -11.2]) {
      const techPier = new THREE.Mesh(techPierGeo, darkCharcoalMat);
      techPier.position.set(-125.35, 1.90, pz);
      const ledStrip = new THREE.Mesh(ledStripGeo, allItBlueLedMat);
      ledStrip.position.set(-125.04, 1.90, pz);
      const plinth = new THREE.Mesh(plinthGeo, darkCharcoalMat);
      plinth.position.set(-124.2, 0.46, pz);
      const monitor = new THREE.Mesh(monitorGeo, allItBlueLedMat);
      monitor.position.set(-124.2, 1.22, pz);
      group.add(techPier, ledStrip, plinth, monitor);
    }

    // senQ Digital Station (LG102, x=-120.45, z=22.2) flanking crimson & gold LED portal piers
    const senqPierGeo = new THREE.BoxGeometry(0.62, 3.80, 0.48);
    const senqStripGeo = new THREE.BoxGeometry(0.10, 3.56, 0.08);
    for (const sx of [-124.6, -116.3]) {
      const pier = new THREE.Mesh(senqPierGeo, senqRedMat);
      pier.position.set(sx, 1.90, 21.62);
      const strip = new THREE.Mesh(senqStripGeo, senqGoldLedMat);
      strip.position.set(sx, 1.90, 21.35);
      group.add(pier, strip);
    }
  }

  // B7. KO HYANG KOREAN COUNTRY DELIGHTS (LG116, x=-76.82, z=22.2, y=0.0):
  //     Warm Heritage Timber Portal + Swaying Red/Amber Paper Lanterns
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

    const lanternBodyGeo = new THREE.SphereGeometry(0.24, 10, 8);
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
      batchMovingSubtree(lg);
      group.add(lg);
      animatedObjects.push(lg);
      swayingLanterns.push({ group: lg, phase: i * 0.85 });
    }
  }

  // B8. AK NOODLES HOUSE (LG121), HERBAL/TCM (LG103/LG103B Lanterns), SAMTAI YAMCH'A (LG122) & MELAKA CORNER (LG123)
  {
    // AK Noodles House warm crimson-and-gold heritage lantern bracket (LG121, x=-33.94, z=-22.2, y=0.0)
    const akBracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.56), espressoWoodMat);
    akBracket.position.set(-37.8, 3.38, -21.40);
    const akLantern = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8), lanternRedMat);
    akLantern.scale.set(1.0, 1.22, 1.0);
    akLantern.position.set(-37.8, 3.04, -21.18);
    group.add(akBracket, akLantern);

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

    // Samtai YAMCH'A (LG122, x=-62.15) & Melaka Corner (LG123, x=-52.73) Warm Glass Dim Sum & Peranakan Display Counters
    const caseBaseGeo = new THREE.BoxGeometry(2.8, 0.86, 0.68);
    const caseGlassGeo = new THREE.BoxGeometry(2.74, 0.56, 0.62);
    const steamerGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.12, 10);
    for (const bx of [-62.15, -52.73]) {
      const base = new THREE.Mesh(caseBaseGeo, warmOakMat);
      base.position.set(bx, 0.43, 21.45);
      const gl = new THREE.Mesh(caseGlassGeo, glassVitrineMat);
      gl.position.set(bx, 1.14, 21.45);
      group.add(base, gl);
      for (let p = -2; p <= 2; p++) {
        const steamer = new THREE.Mesh(steamerGeo, brassGoldMat);
        steamer.position.set(bx + p * 0.46, 0.94, 21.45);
        group.add(steamer);
      }
    }
  }

  // ============================================================================
  // C. PHOTO-MATCHED GF & LG CONCOURSE KIOSK ENHANCEMENTS & SEATING LOUNGES
  // ============================================================================

  // C3. TICCO (GK105) BACKLIT GELATO & WAFFLE DISPLAY BACKWALL — GF West at (-108.0, -7.5)
  {
    const fx = -108.0;
    const fz = -7.5;
    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.85, 0.22), ticcoSlateMat);
    backPanel.position.set(fx, 6.0 + 1.72, fz - 0.85);
    const archTrim = new THREE.Mesh(new THREE.BoxGeometry(3.96, 0.22, 0.28), brassGoldMat);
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
      fitFillText(c, 'G', w * 0.5, 64, w - 36);
      c.font = '700 16px "Plus Jakarta Sans", sans-serif';
      fitFillText(c, 'CENTRE', w * 0.5, 142, w - 16);
      fitFillText(c, 'COURT', w * 0.5, 166, w - 16);
      c.fillStyle = '#fde68a';
      c.font = '700 13px "Plus Jakarta Sans", sans-serif';
      fitFillText(c, 'OLD WING', w * 0.5, 214, w - 16);
    }, 'ow-gf-pylon-sign', { isSignage: true });
    const pylonFaceMat = internMaterial(new THREE.MeshStandardMaterial({ map: pylonTex, roughness: 0.35 }));
    // Relocated cleanly clear of GF Old Wing AEON & West escalator entry aprons (Locked Contract #696!)
    const pylonGeo = new THREE.BoxGeometry(0.42, 1.42, 0.16);
    for (const [px, pz] of [[-50.5, -9.2], [-50.5, 9.2], [-104.5, 0.0]]) {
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
      c.fillRect(0, 0, w, 64);
      c.fillStyle = '#ffffff';
      c.font = '900 22px "Montserrat", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, '1 UTAMA DIRECTORY', w * 0.5, 32, w - 24);
      const rows = [
        'G102   UNIQLO',
        'G139C  SEPHORA',
        'G125   AEON WELLNESS',
        'G117   SKECHERS',
        'GF CC  TUDOR PAVILION',
        'LG101  ALL IT • senQ',
        'LG116  KO HYANG'
      ];
      c.textAlign = 'left';
      c.font = '700 16px "Plus Jakarta Sans", sans-serif';
      rows.forEach((r, idx) => {
        c.fillStyle = idx % 2 === 0 ? '#1e293b' : '#172033';
        c.fillRect(16, 80 + idx * 52, w - 32, 42);
        c.fillStyle = '#f8fafc';
        fitFillText(c, r, 26, 101 + idx * 52, w - 52);
      });
      c.fillStyle = '#38bdf8';
      c.textAlign = 'center';
      c.font = '700 14px "Plus Jakarta Sans", sans-serif';
      fitFillText(c, 'ONECARD • CAR PARK • WC', w * 0.5, h - 28, w - 24);
    }, 'ow-gf-east-directory', { isSignage: true });
    const totemScreenMat = internMaterial(new THREE.MeshStandardMaterial({
      map: totemTex,
      emissive: '#ffffff',
      emissiveMap: totemTex,
      emissiveIntensity: 0.45,
      roughness: 0.18
    }));
    const totem = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 2.10, 0.88),
      [totemScreenMat, totemScreenMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat]
    );
    totem.position.set(-48.0, 6.0 + 1.05, 0.0);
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
        l.group.updateMatrix();
        l.group.updateMatrixWorld(true);
      }
      for (let i = 0; i < pulseMats.length; i++) {
        const p = pulseMats[i];
        p.mat.emissiveIntensity = p.base + Math.sin(elapsed * p.speed + p.phase) * p.amp;
      }
    }
  };
}
