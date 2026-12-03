// Stage 3 Fidelity 3D World Module: New Wing & The Oval Atrium (1F & 2F)
// Photo-matched against the 2025 1 Utama walkthrough (00:40:39-00:52:10 & 01:16:09-01:23:55).
// Covers:
// - The Oval 1F/2F curved balcony accents, overhead maintenance gondola, sculptural LED ceiling waves,
//   curved bench-planters, olive-gold Oval & dusty-rose Highstreet wayfinding signs, 3-tier rose/lime fluted column collars,
//   twin stainless recycling bins, 1F Oval South honey-gold slatted dining alcove ceiling, 1F Marble Lift Lobby portal,
//   and digital directory totems.
// - Hero 1F & 2F storefront 3D displays & architectural upgrades:
//   Decathlon F319 (cobalt portal, LED video wall, outdoor green-turf tent & soccer rebounder pop-up),
//   Parkson Elite F320/S320 (sparkling LED glass-block pilasters & 2F charcoal LED pier),
//   Bath & Body Works F342 (blue-white gingham pilasters & candle tables),
//   Padini Concept Store F330-F331 (gold-framed mannequin plinths),
//   Starbucks & Shake Shack F352 (neon burger blade & light-oak Siren pilaster),
//   Tanyu Grilled Fish F337-F338 (glowing vertical 探魚 corner lightbox, orange LED floor strip, yellow waiting stools, column wrap),
//   Lululemon / Oval botanical window showcase,
//   Pop Mart S333 (hot-pink full-height portal, yellow blind-box counters, orange-belt queue stanchions, JisuLife stand),
//   MR. D.I.Y. S319 (central faux-boxwood pillar & hardware bins),
//   Home's Harmony S319A (honey-gold fascia bar & SALE 70% bedding display),
//   Nike S306-S308 (black monolithic portal, sneaker display wall & dome pendants),
//   Machines S309-S310 (5 white transparent security gates & Apple oak tables),
//   1F Highstreet South walnut benches + white fiddle-leaf planters,
//   and 1F kiosks (LiHO TEA FK1B perforated glowing counter, AVEDA FK3C espresso wood-slat kiosk, Nateskin. & LUMI pavilion).

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _ovTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, key = null } = {}) {
  return createFidelityCanvasTexture(THREE, key || `ov12f_${w}x${h}_${++_ovTexIdx}`, w, h, drawFn, { repeatX, repeatY });
}

function createWayfindingTexture(THREE, bgHex, pillHex, levelCode, leftTxt, midTxt, rightTxt) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Level badge on left
    ctx.fillStyle = pillHex;
    ctx.fillRect(14, 16, 86, h - 32);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 34px "Inter", Arial, sans-serif';
    ctx.fillText(levelCode, 57, h * 0.52);

    // Three directional pills
    const pills = [
      { x: 112, pw: 122, t: leftTxt },
      { x: 244, pw: 122, t: midTxt },
      { x: 376, pw: 122, t: rightTxt }
    ];
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    for (const p of pills) {
      ctx.fillStyle = pillHex;
      ctx.fillRect(p.x, 22, p.pw, h - 44);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.t, p.x + p.pw * 0.5, h * 0.52);
    }
  });
}

function createGinghamTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const cell = 32;
    for (let x = 0; x < w; x += cell * 2) {
      ctx.fillStyle = 'rgba(46, 75, 141, 0.36)';
      ctx.fillRect(x, 0, cell, h);
    }
    for (let y = 0; y < h; y += cell * 2) {
      ctx.fillStyle = 'rgba(46, 75, 141, 0.36)';
      ctx.fillRect(0, y, w, cell);
    }
  }, { repeatX: 1, repeatY: 2.5 });
}

function createLedMosaicTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#cfd6e0';
    ctx.fillRect(0, 0, w, h);
    const step = 32;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, step - 4, step - 4);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x + step * 0.5, y + step * 0.5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

function createDecathlonScreenTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1e3a8a');
    g.addColorStop(0.5, '#364095');
    g.addColorStop(1, '#0f172a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Mountain / outdoor silhouette
    ctx.fillStyle = '#4f8a2a';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.72);
    ctx.lineTo(w * 0.45, h * 0.58);
    ctx.lineTo(w, h * 0.68);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Tent silhouette on screen
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.74, 48, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '900 32px "Inter", Arial, sans-serif';
    ctx.fillText('DECATHLON', w * 0.5, 68);
    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#93c5fd';
    ctx.fillText('READY TO PLAY?', w * 0.5, 112);
    ctx.fillStyle = '#fde047';
    ctx.font = '800 26px "Inter", Arial, sans-serif';
    ctx.fillText('CAMPING • RUNNING', w * 0.5, h * 0.90);
  });
}

function createTanyuVerticalSignTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#111316';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 18, w, 12);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 54px "Inter", Arial, sans-serif';
    const letters = ['T', 'A', 'N', 'Y', 'U'];
    letters.forEach((ch, i) => ctx.fillText(ch, w * 0.28, 86 + i * 68));

    ctx.font = '900 92px "Noto Serif SC", serif';
    ctx.fillText('探', w * 0.72, 160);
    ctx.fillText('魚', w * 0.72, 286);

    ctx.fillStyle = '#fb923c';
    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillText('F337-F338  •  烤魚', w * 0.5, 448);
  });
}

function createDigitalTotemTex(THREE, accentHex, headline, sub) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0f172a');
    g.addColorStop(0.55, accentHex);
    g.addColorStop(1, '#111827');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '800 28px "Inter", Arial, sans-serif';
    ctx.fillText('1 UTAMA', w * 0.5, 56);
    ctx.font = '900 32px "Inter", Arial, sans-serif';
    ctx.fillText(headline, w * 0.5, 220);
    ctx.fillStyle = '#fde047';
    ctx.font = '700 20px "Inter", Arial, sans-serif';
    ctx.fillText(sub, w * 0.5, 266);

    // Interactive map grid motif
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 320, w - 64, 130);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(46, 336, w - 92, 42);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 16px "Inter", Arial, sans-serif';
    ctx.fillText('TOUCH DIRECTORY', w * 0.5, 362);
  });
}

function createPerforatedDotTex(THREE) {
  return makeCanvasTex(THREE, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(0, 0, w, h);
    for (let y = 14; y < h - 10; y += 16) {
      for (let x = 12; x < w - 10; x += 16) {
        const bright = ((x * 7 + y * 13) % 5) !== 0;
        ctx.fillStyle = bright ? '#ffffff' : '#d6d3d1';
        ctx.fillRect(x, y, 7, 7);
      }
    }
  }, { repeatX: 2, repeatY: 1 });
}

export function build(ctx) {
  const { THREE, BOUNDS, group } = ctx;
  const animatedObjects = [];
  const animatedHandles = [];

  const Y1F = 12.0;
  const Y2F = 18.0;
  const ov = BOUNDS.ovalVoid; // { cx: 138, cz: 0, rx: 19.5, rz: 12.8 }

  // ===================== SHARED MATERIALS (for draw-call batching) =====================
  const satinWhiteMat = new THREE.MeshStandardMaterial({ color: '#f1f3f6', roughness: 0.34, metalness: 0.08 });
  const warmWhiteLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffbeb',
    emissiveIntensity: 0.88,
    roughness: 0.2,
    metalness: 0.0
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#b8c0ca', roughness: 0.28, metalness: 0.82 });
  const darkCharcoalMat = new THREE.MeshStandardMaterial({ color: '#181a1f', roughness: 0.42, metalness: 0.35 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: '#5c3d28', roughness: 0.62, metalness: 0.06 });
  const honeyOakMat = new THREE.MeshStandardMaterial({ color: '#b89456', roughness: 0.52, metalness: 0.14 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2d6a36', roughness: 0.78, metalness: 0.02 });
  const turfMat = new THREE.MeshStandardMaterial({ color: '#4f8a2a', roughness: 0.92, metalness: 0.0 });
  const navyTentMat = new THREE.MeshStandardMaterial({ color: '#1e2c4a', roughness: 0.65, metalness: 0.05 });
  const cobaltMat = new THREE.MeshStandardMaterial({ color: '#364095', roughness: 0.36, metalness: 0.15 });
  const hotPinkMat = new THREE.MeshStandardMaterial({
    color: '#ec1878',
    emissive: '#ec1878',
    emissiveIntensity: 0.22,
    roughness: 0.30,
    metalness: 0.10
  });
  const popYellowLedMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#facc15',
    emissiveIntensity: 0.62,
    roughness: 0.28,
    metalness: 0.05
  });
  const orangeGlowMat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#f97316',
    emissiveIntensity: 0.95,
    roughness: 0.25,
    metalness: 0.05
  });
  const yellowStoolMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.42, metalness: 0.05 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#d4a843', roughness: 0.32, metalness: 0.68 });
  const greenNeonMat = new THREE.MeshStandardMaterial({
    color: '#4ade80',
    emissive: '#22c55e',
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.05
  });
  const mirrorRippleMat = new THREE.MeshStandardMaterial({
    color: '#dce2ea',
    roughness: 0.08,
    metalness: 0.95
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32
  });

  // 3-Tier Dusty-Rose Ombré Highstreet Column Collar Materials (verified c2_mrdiy_harmony.jpg & c4_parkson_1f.jpg)
  const roseBandTopMat = new THREE.MeshStandardMaterial({ color: '#b56b7d', roughness: 0.48, metalness: 0.06 });
  const roseBandMidMat = new THREE.MeshStandardMaterial({ color: '#9b4e5f', roughness: 0.48, metalness: 0.06 });
  const roseBandBotMat = new THREE.MeshStandardMaterial({ color: '#7e3647', roughness: 0.48, metalness: 0.06 });

  // 3-Tier Lime-Yellow Dining Alcove Column Collar Materials (verified c3_tanyu.jpg)
  const limeBandTopMat = new THREE.MeshStandardMaterial({ color: '#dce658', roughness: 0.46, metalness: 0.06 });
  const limeBandMidMat = new THREE.MeshStandardMaterial({ color: '#c4d13b', roughness: 0.46, metalness: 0.06 });
  const limeBandBotMat = new THREE.MeshStandardMaterial({ color: '#aab822', roughness: 0.46, metalness: 0.06 });

  // Shared Geometries
  const binCylGeo = new THREE.CylinderGeometry(0.20, 0.19, 0.78, 12);
  const binRimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.06, 12);
  const stanchionPostGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.92, 8);
  const stanchionBaseGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.04, 10);
  const leafCardGeo = new THREE.BoxGeometry(0.05, 0.46, 0.26);

  function addStatic(mesh) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  }

  function addLeafTuft(parent, x, y, z, scale = 1.0) {
    for (let b = 0; b < 5; b++) {
      const a = (b / 5) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafCardGeo, foliageMat);
      leaf.position.set(x + Math.cos(a) * 0.14 * scale, y, z + Math.sin(a) * 0.14 * scale);
      leaf.rotation.set(0.32 * Math.sin(a), a, 0.32 * Math.cos(a));
      leaf.scale.setScalar(scale);
      leaf.castShadow = false;
      parent.add(leaf);
    }
  }

  // Helper: Twin Brushed-Stainless Cylindrical Recycling Bins (seen beside fluted columns across 1F & 2F)
  function addTwinBins(x, y, z) {
    for (const dx of [-0.24, 0.24]) {
      const body = new THREE.Mesh(binCylGeo, brushedSteelMat);
      body.position.set(x + dx, y + 0.39, z);
      addStatic(body);
      const rim = new THREE.Mesh(binRimGeo, darkCharcoalMat);
      rim.position.set(x + dx, y + 0.79, z);
      addStatic(rim);
    }
  }

  // ============================================================================
  // 1. THE OVAL ATRIUM 1F & 2F ARCHITECTURAL SIGNATURES (CLEANED)
  //    Removed: giant grey blimp pod (1F-10), chunky dome gondola pendant (2F-10),
  //    straight ceiling sticks, orphan floating column skirt tubes & duplicate signs!
  // ============================================================================

  // 1B. Oval 1F & 2F Curved Bench-Planters tucked cleanly against balustrade rim
  const ovalBenchGeo = new THREE.BoxGeometry(3.2, 0.44, 0.82);
  const ovalBenchSlatGeo = new THREE.BoxGeometry(2.8, 0.06, 0.44);

  for (const floorY of [Y1F, Y2F]) {
    const benchAngles = [Math.PI * 0.62, Math.PI * 0.85, Math.PI * 1.18, Math.PI * 1.38];
    for (const ang of benchAngles) {
      const bx = ov.cx + Math.cos(ang) * (ov.rx + 1.05);
      const bz = ov.cz + Math.sin(ang) * (ov.rz + 1.05);
      const bGroup = new THREE.Group();
      bGroup.position.set(bx, floorY, bz);
      bGroup.rotation.y = -ang + Math.PI * 0.5;

      const base = new THREE.Mesh(ovalBenchGeo, satinWhiteMat);
      base.position.y = 0.22;
      bGroup.add(base);
      const slats = new THREE.Mesh(ovalBenchSlatGeo, walnutMat);
      slats.position.set(0, 0.46, 0.16);
      bGroup.add(slats);
      for (const sx of [-0.95, 0, 0.95]) {
        addLeafTuft(bGroup, sx, 0.62, -0.18, 0.92);
      }
      group.add(bGroup);
    }
    addTwinBins(68.5, floorY, -11.7);
    addTwinBins(102.0, floorY, 11.7);
  }

  // 1F. 1F Oval South Dining Alcove Signature (Honey-Gold Slatted Drop Ceiling — verified c3_tanyu.jpg!)
  {
    const slatGeo = new THREE.BoxGeometry(22.0, 0.12, 0.14);
    for (let i = 0; i < 12; i++) {
      const slat = new THREE.Mesh(slatGeo, honeyOakMat);
      slat.position.set(137.5, Y1F + 5.26, 18.2 + i * 0.34);
      addStatic(slat);
    }
  }

  // 1G. Slim Matte-Black Freestanding Digital Directory Totems on 1F & 2F Oval Concourses
  const totemSpecs = [
    { x: 115.5, y: Y1F, z: -13.5, rotY: 0.4, accent: '#364095', h: 'THE OVAL 1F', s: 'DECATHLON • PARKSON' },
    { x: 151.0, y: Y1F, z: 14.2, rotY: -0.5, accent: '#f97316', h: 'DINING ALCOVE', s: 'TANYU • CHEEVIT CHEEVA' },
    { x: 108.5, y: Y2F, z: 15.6, rotY: -0.35, accent: '#ec1878', h: 'THE OVAL 2F', s: 'POP MART • KAISON' },
    { x: 153.5, y: Y2F, z: -15.6, rotY: 0.35, accent: '#ca8a04', h: 'PARKSON WING', s: 'MR.DIY • HARMONY' }
  ];
  const totemBodyGeo = new THREE.BoxGeometry(0.76, 2.05, 0.16);
  const totemScreenGeo = new THREE.PlaneGeometry(0.64, 1.48);
  for (const t of totemSpecs) {
    const tg = new THREE.Group();
    tg.position.set(t.x, t.y, t.z);
    tg.rotation.y = t.rotY;
    const body = new THREE.Mesh(totemBodyGeo, darkCharcoalMat);
    body.position.y = 1.03;
    tg.add(body);
    const stex = createDigitalTotemTex(THREE, t.accent, t.h, t.s);
    const smat = new THREE.MeshStandardMaterial({ map: stex, emissiveMap: stex, emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 0.15 });
    for (const dir of [-1, 1]) {
      const scr = new THREE.Mesh(totemScreenGeo, smat);
      scr.position.set(0, 1.15, dir * 0.086);
      if (dir < 0) scr.rotation.y = Math.PI;
      tg.add(scr);
    }
    group.add(tg);
  }

  // ============================================================================
  // 2. HERO STOREFRONT 3D DISPLAYS, PORTALS & INTERIORS (1F & 2F)
  // ============================================================================

  // 2A. 1F DECATHLON (F319: x=145.4..172.2, z=-23.2, y=12.0) — Cobalt portal, animated LED screen & green-turf tent pop-up!
  {
    // Cobalt-indigo architectural portal piers & central hiking-poster pier
    const pierGeo = new THREE.BoxGeometry(1.1, 4.1, 0.72);
    for (const px of [146.1, 158.8, 171.4]) {
      const pier = new THREE.Mesh(pierGeo, cobaltMat);
      pier.position.set(px, Y1F + 2.05, -22.55);
      addStatic(pier);
    }
    // Giant right-side Decathlon LED Video Wall (x=166.5..170.5, z=-22.5)
    const decTex = createDecathlonScreenTex(THREE);
    const decScreenMat = new THREE.MeshStandardMaterial({
      map: decTex,
      emissiveMap: decTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.68,
      roughness: 0.18
    });
    const decWall = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.8), decScreenMat);
    decWall.position.set(168.4, Y1F + 2.05, -22.42);
    group.add(decWall);
    animatedObjects.push(decWall);
    animatedHandles.push((elapsed) => {
      decScreenMat.emissiveIntensity = 0.62 + Math.sin(elapsed * 1.4) * 0.12;
    });
    // (Removed duplicate dark-blue Decathlon walkway turf tent clashing in 1F-10!)
  }

  // 2B. 1F & 2F PARKSON ELITE (F320 & S320: x=173.0, z=0) — Sparkling LED Mosaic Pilasters (1F) & Charcoal Tiled LED Pier (2F)
  {
    const mosaicTex = createLedMosaicTex(THREE);
    const mosaicMat = new THREE.MeshStandardMaterial({
      map: mosaicTex,
      emissiveMap: mosaicTex,
      emissive: '#e0f2fe',
      emissiveIntensity: 0.42,
      roughness: 0.20,
      metalness: 0.45
    });
    const pilasterGeo = new THREE.BoxGeometry(0.76, 4.2, 1.25);
    for (const pz of [-11.5, 11.5]) {
      const p1 = new THREE.Mesh(pilasterGeo, mosaicMat);
      p1.position.set(172.15, Y1F + 2.1, pz);
      group.add(p1);
      animatedObjects.push(p1);
    }
    animatedHandles.push((elapsed) => {
      mosaicMat.emissiveIntensity = 0.36 + Math.sin(elapsed * 1.8) * 0.10;
    });

    // 2F Parkson charcoal-tiled structural pier + embedded vertical LED screen (verified c2_parkson_2f.jpg!)
    const pier2f = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.3, 1.65), darkCharcoalMat);
    pier2f.position.set(171.9, Y2F + 2.15, -6.5);
    addStatic(pier2f);
    const p2Tex = createDigitalTotemTex(THREE, '#4338ca', 'PARKSON 2F', 'HOME & KIDS LIVING');
    const p2Mat = new THREE.MeshStandardMaterial({ map: p2Tex, emissiveMap: p2Tex, emissive: '#ffffff', emissiveIntensity: 0.55 });
    const p2Scr = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.65), p2Mat);
    p2Scr.position.set(171.40, Y2F + 2.05, -6.5);
    p2Scr.rotation.y = -Math.PI * 0.5;
    addStatic(p2Scr);
  }

  // 2C. 1F BATH & BODY WORKS (F342: x=166.76, z=23.2, y=12.0) — Blue-white gingham pilasters & tiered candle tables
  {
    const ginghamTex = createGinghamTex(THREE);
    const ginghamMat = new THREE.MeshStandardMaterial({ map: ginghamTex, roughness: 0.45, metalness: 0.05 });
    const bbPierGeo = new THREE.BoxGeometry(0.92, 4.1, 0.58);
    for (const dx of [-4.9, 4.9]) {
      const pier = new THREE.Mesh(bbPierGeo, ginghamMat);
      pier.position.set(166.76 + dx, Y1F + 2.05, 22.58);
      addStatic(pier);
    }
    // Tiered white 3-wick candle display island inside entrance
    const candleTable = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.84, 1.1), satinWhiteMat);
    candleTable.position.set(166.76, Y1F + 0.42, 23.6);
    addStatic(candleTable);
    const candleTier = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.34, 0.65), cobaltMat);
    candleTier.position.set(166.76, Y1F + 1.01, 23.6);
    addStatic(candleTier);
  }

  // 2D. 1F PADINI CONCEPT STORE (F330-F331: x=121.36, z=-23.2, y=12.0) — Gold-framed mannequin plinths
  {
    const plinthGeo = new THREE.BoxGeometry(2.4, 0.36, 0.95);
    const bodyGeo = new THREE.CylinderGeometry(0.18, 0.24, 1.35, 10);
    for (const dx of [-5.2, 2.6, 6.2]) {
      const plinth = new THREE.Mesh(plinthGeo, satinWhiteMat);
      plinth.position.set(121.36 + dx, Y1F + 0.18, -23.5);
      addStatic(plinth);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.05, 1.0), goldTrimMat);
      trim.position.set(121.36 + dx, Y1F + 0.37, -23.5);
      addStatic(trim);
      for (const mx of [-0.55, 0.55]) {
        const man = new THREE.Mesh(bodyGeo, satinWhiteMat);
        man.position.set(121.36 + dx + mx, Y1F + 1.08, -23.5);
        addStatic(man);
      }
    }
  }

  // 2E. 1F STARBUCKS • SHAKE SHACK (F352: x=30.72, z=23.2, y=12.0) — Light-oak Siren pilaster & neon green Shake Shack burger blade
  {
    const sbPier = new THREE.Mesh(new THREE.BoxGeometry(0.85, 4.05, 0.56), honeyOakMat);
    sbPier.position.set(25.7, Y1F + 2.02, 22.6);
    addStatic(sbPier);
    const siren = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 18), greenNeonMat);
    siren.rotation.x = Math.PI / 2;
    siren.position.set(25.7, Y1F + 2.85, 22.30);
    addStatic(siren);

    // Shake Shack glowing green neon burger blade sign projecting slightly into concourse edge
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.72), darkCharcoalMat);
    blade.position.set(35.8, Y1F + 3.45, 22.25);
    addStatic(blade);
    const burgerGlow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.44), greenNeonMat);
    burgerGlow.position.set(35.8, Y1F + 3.45, 22.25);
    addStatic(burgerGlow);
  }

  // 2F. 1F TANYU GRILLED FISH 探鱼 (F337-F338: x=143.52, z=23.2, y=12.0) — Vertical 探魚 lightbox, orange LED strip & yellow waiting stools!
  {
    const tyTex = createTanyuVerticalSignTex(THREE);
    const tyMat = new THREE.MeshStandardMaterial({
      map: tyTex,
      emissiveMap: tyTex,
      emissive: '#ffffff',
      emissiveIntensity: 0.72,
      roughness: 0.25
    });
    const tyPier = new THREE.Mesh(new THREE.BoxGeometry(1.85, 4.05, 0.62), [darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, darkCharcoalMat, tyMat]);
    tyPier.position.set(138.3, Y1F + 2.02, 22.55);
    addStatic(tyPier);

    // Warm orange-amber horizontal LED floor-base strip (verified c3_tanyu.jpg!)
    const tyStrip = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.07, 0.08), orangeGlowMat);
    tyStrip.position.set(143.52, Y1F + 0.34, 22.42);
    group.add(tyStrip);
    animatedObjects.push(tyStrip);
    animatedHandles.push((elapsed) => {
      orangeGlowMat.emissiveIntensity = 0.85 + Math.sin(elapsed * 2.1) * 0.16;
    });

    // Row of 5 bright yellow-orange plastic waiting stools right outside Tanyu
    const stoolGeo = new THREE.BoxGeometry(0.42, 0.46, 0.42);
    for (let i = 0; i < 5; i++) {
      const stool = new THREE.Mesh(stoolGeo, yellowStoolMat);
      stool.position.set(140.4 + i * 0.62, Y1F + 0.23, 22.15);
      addStatic(stool);
    }
  }

  // 2G. 1F Highstreet South Dark-Walnut Slatted Benches + White Fiddle-Leaf Fig Planters (verified c3_bbw.jpg!)
  {
    const planterBoxGeo = new THREE.BoxGeometry(2.6, 0.68, 0.68);
    const benchSeatGeo = new THREE.BoxGeometry(2.2, 0.08, 0.48);
    const benchBackGeo = new THREE.BoxGeometry(2.2, 0.44, 0.06);
    for (const bx of [54.0, 74.0, 92.0]) {
      const pBox = new THREE.Mesh(planterBoxGeo, satinWhiteMat);
      pBox.position.set(bx, Y1F + 0.34, 14.8);
      addStatic(pBox);
      for (const dx of [-0.75, 0, 0.75]) {
        addLeafTuft(group, bx + dx, Y1F + 0.95, 14.8, 1.15);
      }
      const seat = new THREE.Mesh(benchSeatGeo, walnutMat);
      seat.position.set(bx, Y1F + 0.44, 15.42);
      addStatic(seat);
      const back = new THREE.Mesh(benchBackGeo, walnutMat);
      back.position.set(bx, Y1F + 0.72, 15.18);
      addStatic(back);
    }
  }

  // 2H. 2F POP MART (S333: x=96.92, z=23.2, y=18.0) — Hot-pink portal, yellow blind-box counters & orange-belt stanchions!
  {
    const pmPierGeo = new THREE.BoxGeometry(0.88, 4.15, 0.68);
    for (const dx of [-6.95, 6.95]) {
      const pier = new THREE.Mesh(pmPierGeo, hotPinkMat);
      pier.position.set(96.92 + dx, Y2F + 2.08, 22.55);
      addStatic(pier);
    }
    // Glowing yellow blind-box display counters inside entrance
    const counterGeo = new THREE.BoxGeometry(3.4, 0.96, 1.05);
    for (const dx of [-2.8, 2.8]) {
      const cnt = new THREE.Mesh(counterGeo, popYellowLedMat);
      cnt.position.set(96.92 + dx, Y2F + 0.48, 23.65);
      addStatic(cnt);
    }
    // Black queue stanchions with orange-and-black POP MART retractable belts (verified c1_popmart.jpg!)
    const beltGeo = new THREE.BoxGeometry(2.1, 0.06, 0.02);
    for (let i = 0; i < 4; i++) {
      const sx = 93.6 + i * 2.15;
      const post = new THREE.Mesh(stanchionPostGeo, darkCharcoalMat);
      post.position.set(sx, Y2F + 0.46, 21.85);
      addStatic(post);
      const base = new THREE.Mesh(stanchionBaseGeo, darkCharcoalMat);
      base.position.set(sx, Y2F + 0.02, 21.85);
      addStatic(base);
      if (i < 3) {
        const belt = new THREE.Mesh(beltGeo, orangeGlowMat);
        belt.position.set(sx + 1.075, Y2F + 0.84, 21.85);
        addStatic(belt);
      }
    }
  }

  // (Removed clashing 2I MR.D.I.Y. pillar & S319A Home's Harmony gold trim/block bed overlay!)

  // 2J. 2F NIKE • BATA (S306-S308: x=63.68, z=-23.2, y=18.0) — Black monolithic portal & white dome pendant lamps
  {
    const nkPierGeo = new THREE.BoxGeometry(0.92, 4.1, 0.65);
    for (const px of [54.3, 67.2]) {
      const pier = new THREE.Mesh(nkPierGeo, darkCharcoalMat);
      pier.position.set(px, Y2F + 2.05, -22.55);
      addStatic(pier);
    }
    const domeGeo = new THREE.SphereGeometry(0.28, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    for (let i = 0; i < 4; i++) {
      const dome = new THREE.Mesh(domeGeo, satinWhiteMat);
      dome.position.set(56.8 + i * 2.6, Y2F + 3.45, -23.6);
      addStatic(dome);
    }
  }

  // 2K. 2F MACHINES (S309-S310: x=81.80, z=-23.2, y=18.0) — 5 tall white-framed transparent security gates (verified c2_machines.jpg!)
  {
    const gateSideGeo = new THREE.BoxGeometry(0.05, 1.68, 0.08);
    const gateTopGeo = new THREE.BoxGeometry(0.46, 0.05, 0.08);
    const gatePaneGeo = new THREE.PlaneGeometry(0.38, 1.56);
    for (let i = 0; i < 5; i++) {
      const gx = 77.2 + i * 2.25;
      const gL = new THREE.Mesh(gateSideGeo, satinWhiteMat);
      gL.position.set(gx - 0.22, Y2F + 0.84, -22.65);
      addStatic(gL);
      const gR = new THREE.Mesh(gateSideGeo, satinWhiteMat);
      gR.position.set(gx + 0.22, Y2F + 0.84, -22.65);
      addStatic(gR);
      const gT = new THREE.Mesh(gateTopGeo, satinWhiteMat);
      gT.position.set(gx, Y2F + 1.68, -22.65);
      addStatic(gT);
      const pane = new THREE.Mesh(gatePaneGeo, clearGlassMat);
      pane.position.set(gx, Y2F + 0.84, -22.65);
      addStatic(pane);
    }
  }

  // (Removed duplicate 2L LiHO TEA, AVEDA & LUMI booths — single-owner kiosks handled cleanly in data/core!)

  function update(dt, elapsed) {
    for (let i = 0; i < animatedHandles.length; i++) {
      animatedHandles[i](elapsed);
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
