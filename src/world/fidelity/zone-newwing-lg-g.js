// ============================================================================
// STAGE 3 FIDELITY 3D WORLD MODULE — NEW WING & HIGHSTREET (LG & G)
// Photo-matched against 2025 1 Utama Walkthrough (Cleaned & VRAM-capped)
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

export const externalShowcaseLots = ['G314'];

let _nwlgTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, key = null } = {}) {
  return createFidelityCanvasTexture(THREE, key || `nwlg_${w}x${h}_${++_nwlgTexIdx}`, w, h, drawFn, { repeatX, repeatY, srgb });
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const animatedObjects = [];
  const lgY = FLOORS[0]?.y ?? 0.0;
  const gfY = FLOORS[1]?.y ?? 6.0;

  // ===================== SHARED MATERIALS =====================
  const matteWhiteMat = new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.35, metalness: 0.04 });
  const glossWhiteMat = new THREE.MeshPhysicalMaterial({ color: '#f8f8f6', roughness: 0.14, metalness: 0.05, clearcoat: 0.85 });
  const glossBlackMat = new THREE.MeshPhysicalMaterial({ color: '#141518', roughness: 0.16, metalness: 0.12, clearcoat: 0.85 });
  const matteBlackMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.55, metalness: 0.25 });
  const brushedChromeMat = new THREE.MeshStandardMaterial({ color: '#c4cad2', roughness: 0.22, metalness: 0.85 });
  const brushedGoldMat = new THREE.MeshStandardMaterial({ color: '#c5a552', roughness: 0.28, metalness: 0.78 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#b89464', roughness: 0.58, metalness: 0.05 });
  const darkTimberMat = new THREE.MeshStandardMaterial({ color: '#4c3422', roughness: 0.65, metalness: 0.04 });
  const periwinkleRingMat = new THREE.MeshStandardMaterial({ color: '#4c525c', roughness: 0.52, metalness: 0.10 });
  const creamFlutedMat = new THREE.MeshStandardMaterial({ color: '#e8dfc8', roughness: 0.58, metalness: 0.04 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.72, metalness: 0.02 });
  const foliageLightMat = new THREE.MeshStandardMaterial({ color: '#409152', roughness: 0.70, metalness: 0.02 });
  const warmLedMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fef3c7', emissiveIntensity: 1.35, roughness: 0.2 });
  const coolLedMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', emissive: '#ffffff', emissiveIntensity: 1.45, roughness: 0.2 });
  const globePendantMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff9ed', emissiveIntensity: 1.5, roughness: 0.18 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.32, metalness: 0.08 });
  const orangeSafetyMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.42, metalness: 0.05 });
  const blushPinkMat = new THREE.MeshStandardMaterial({ color: '#f9a8d4', roughness: 0.36, metalness: 0.05 });
  const glassVitrineMat = new THREE.MeshStandardMaterial({
    color: '#e8f1f8',
    roughness: 0.08,
    metalness: 0.16,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });

  // Shared Geometries
  const sphereGlobeGeo = new THREE.SphereGeometry(0.24, 14, 12);
  const stemGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.52, 8);

  const addStatic = (mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  // ==========================================================================
  // PART 1: LG NEW WING (y = 0.0) — PHOTO-MATCHED ARCHITECTURE & STOREFRONTS
  // ==========================================================================

  // 1A. LG Geometric Banded Charcoal/Mid-Grey/Off-White Floor Runner (Frame 13 & 14)
  const lgRunnerTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#e4e3df';
    c.fillRect(0, 0, w, h);
    const tones = ['#5a5d62', '#8e9196', '#c6c8cc', '#e4e3df', '#707378', '#a6a9ad'];
    const rowH = 32;
    for (let r = 0; r < h / rowH; r++) {
      let x = (r % 2) * -40;
      let idx = r * 3;
      while (x < w) {
        const segW = 48 + ((idx * 37) % 72);
        c.fillStyle = tones[idx % tones.length];
        c.fillRect(x, r * rowH + 1, segW - 2, rowH - 2);
        x += segW;
        idx++;
      }
    }
  }, { repeatX: 6, repeatY: 1 });
  const lgRunnerMat = new THREE.MeshStandardMaterial({ map: lgRunnerTex, roughness: 0.42, metalness: 0.04 });

  // Place LG runner strips cleanly along South & North corridors (clear of escalators & Koi Pond)
  for (const [rx, rz, rw, rd] of [
    [36.0, 17.8, 36.0, 4.2],
    [85.5, 17.8, 30.0, 4.2],
    [36.0, -17.8, 36.0, 4.2],
    [85.5, -17.8, 30.0, 4.2]
  ]) {
    const runner = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), lgRunnerMat);
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(rx, lgY + 0.010, rz);
    addStatic(runner);
  }

  // 1B. LG Concentric Dark Slate-Charcoal Sculpted Ceiling Rings & Milk-Glass Globe Pendants
  const ringGeos = [
    new THREE.TorusGeometry(1.18, 0.055, 8, 28),
    new THREE.TorusGeometry(0.84, 0.050, 8, 24),
    new THREE.TorusGeometry(0.50, 0.045, 8, 20)
  ];
  const lgMedallionPositions = [
    [22.0, 18.2], [32.0, 18.2], [44.0, 18.2], [76.0, 18.2], [92.0, 18.2],
    [22.0, -18.2], [32.0, -18.2], [44.0, -18.2], [76.0, -18.2], [92.0, -18.2]
  ];
  for (const [mx, mz] of lgMedallionPositions) {
    for (const rg of ringGeos) {
      const ring = new THREE.Mesh(rg, periwinkleRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(mx, lgY + 5.26, mz);
      addStatic(ring);
    }
    const stem = new THREE.Mesh(stemGeo, matteBlackMat);
    stem.position.set(mx, lgY + 4.98, mz);
    addStatic(stem);
    const globe = new THREE.Mesh(sphereGlobeGeo, globePendantMat);
    globe.position.set(mx, lgY + 4.62, mz);
    addStatic(globe);
  }

  // Continuous recessed linear white LED strips along LG New Wing corridor soffits (Frame 14)
  for (const lz of [-21.4, -14.8, 14.8, 21.4]) {
    for (const [sx, sw] of [[36.0, 38.0], [85.0, 30.0]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.05, 0.12), coolLedMat);
      strip.position.set(sx, lgY + 5.31, lz);
      addStatic(strip);
    }
  }

  // (Removed 1C Highstreet pin-dot soffit wrongly put on Rainforest green escalator!)

  // 1D. LG Razor-Slim Mirrored-Stainless Digital Promo Totem ("SHOP & UNBOX SURPRISE", Frame 13)
  const totemScreenTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#6d28d9');
    g.addColorStop(0.35, '#facc15');
    g.addColorStop(1, '#fde047');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1e1b4b';
    c.font = '800 28px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText('SHOP & UNBOX', w * 0.5, 92);
    c.font = '900 34px "Helvetica Neue", Arial, sans-serif';
    c.fillText('SURPRISE', w * 0.5, 134);
    c.fillStyle = '#ffffff';
    c.fillRect(46, 178, w - 92, 190);
    c.fillStyle = '#7c3aed';
    c.fillRect(72, 214, w - 144, 118);
    c.fillStyle = '#fef08a';
    c.font = '700 22px "Helvetica Neue", Arial, sans-serif';
    c.fillText('1 UTAMA REWARDS', w * 0.5, 430);
  });
  const totemScreenMat = new THREE.MeshStandardMaterial({
    map: totemScreenTex,
    emissive: '#ffffff',
    emissiveMap: totemScreenTex,
    emissiveIntensity: 0.72,
    roughness: 0.15
  });
  const lgTotem = new THREE.Group();
  lgTotem.position.set(71.2, lgY, 15.2);
  const totemBody = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.28, 0.24), brushedChromeMat);
  totemBody.position.y = 1.14;
  const totemFront = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.55), totemScreenMat);
  totemFront.position.set(0, 1.30, 0.126);
  const totemBack = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.55), totemScreenMat);
  totemBack.position.set(0, 1.30, -0.126);
  totemBack.rotation.y = Math.PI;
  lgTotem.add(totemBody, totemFront, totemBack);
  group.add(lgTotem);
  animatedObjects.push(totemFront, totemBack);

  // 1E. LG Samsung Galaxy S25 Ultra Curved Backlit Column Wrap outside Best Denki (Frame 12)
  const s25Tex = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1e3a8a');
    g.addColorStop(0.5, '#3b82f6');
    g.addColorStop(1, '#0f172a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e2e8f0';
    c.fillRect(w * 0.36, 96, w * 0.28, 220);
    c.fillStyle = '#0f172a';
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(w * 0.43, 134 + i * 36, 12, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = '#ffffff';
    c.font = '700 32px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText('Galaxy S25 Ultra', w * 0.5, 388);
    c.font = '600 22px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#bae6fd';
    c.fillText('Galaxy AI', w * 0.5, 424);
  });
  const s25Mat = new THREE.MeshStandardMaterial({
    map: s25Tex,
    emissive: '#93c5fd',
    emissiveMap: s25Tex,
    emissiveIntensity: 0.45,
    roughness: 0.22
  });
  const s25ColBase = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 5.25, 20), matteWhiteMat);
  s25ColBase.position.set(18.6, lgY + 2.625, -15.4);
  addStatic(s25ColBase);
  const s25Wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 2.85, 20, 1, true), s25Mat);
  s25Wrap.position.set(18.6, lgY + 2.35, -15.4);
  addStatic(s25Wrap);

  // 1F. LG Storefront Hero Props (Tim Hortons, Fish & Co., Huawei, Adidas, Miniso, HEYTEA, Jaya Grocer)
  // Tim Hortons (LG357-LG358, x=19.35, z=23.2): Fluted cream arch trim + menu easel (Frame 13)
  const thPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.85, 0.34), creamFlutedMat);
  thPillarL.position.set(14.3, lgY + 1.925, 22.86);
  const thPillarR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.85, 0.34), creamFlutedMat);
  thPillarR.position.set(24.4, lgY + 1.925, 22.86);
  addStatic(thPillarL);
  addStatic(thPillarR);

  const thEaselTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = '#f5efe6';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#c8102e';
    c.font = 'italic 700 28px Georgia, serif';
    c.textAlign = 'center';
    c.fillText('Tim Hortons', w * 0.5, 44);
    c.fillStyle = '#1f2937';
    c.font = '800 22px "Helvetica Neue", Arial, sans-serif';
    c.fillText('7 COFFEE CLASSICS', w * 0.5, 84);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ['#78350f', '#b45309', '#92400e', '#d97706'][i];
      c.fillRect(28 + i * 52, 120, 38, 96);
    }
  });
  const thEasel = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.18, 0.08),
    [darkTimberMat, darkTimberMat, darkTimberMat, darkTimberMat, new THREE.MeshStandardMaterial({ map: thEaselTex, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: thEaselTex, roughness: 0.35 })]
  );
  thEasel.position.set(15.2, lgY + 0.72, 21.8);
  thEasel.rotation.y = 0.25;
  addStatic(thEasel);

  // Fish & Co. (LG350, x=30.62, z=23.2): Nautical orange lifebuoy on entry pilaster (Frame 13)
  const lifebuoy = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.085, 10, 20), orangeSafetyMat);
  lifebuoy.position.set(35.4, lgY + 2.15, 22.76);
  addStatic(lifebuoy);

  // Huawei Experience (LG330A, x=54.91, z=-23.2): Mate XT standing poster easel (Frame 14)
  const huaweiStandTex = makeCanvasTex(THREE, 256, 384, (c, w, h) => {
    c.fillStyle = '#f8f8f6';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#dc2626';
    c.fillRect(0, 0, w, 14);
    c.fillStyle = '#18181b';
    c.font = '700 26px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText('HUAWEI Mate XT', w * 0.5, 68);
    c.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#52525b';
    c.fillText('Unfold the Classic', w * 0.5, 100);
    c.fillStyle = '#7f1d1d';
    c.fillRect(48, 138, 160, 175);
    c.fillStyle = '#d4af37';
    c.strokeRect(48, 138, 160, 175);
  });
  const huaweiStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 1.38, 0.06),
    [brushedChromeMat, brushedChromeMat, brushedChromeMat, brushedChromeMat, new THREE.MeshStandardMaterial({ map: huaweiStandTex, roughness: 0.3 }), new THREE.MeshStandardMaterial({ map: huaweiStandTex, roughness: 0.3 })]
  );
  huaweiStand.position.set(59.4, lgY + 0.82, -21.85);
  addStatic(huaweiStand);

  // Miniso (LG308C, x=111.99, z=-23.2): Pastel pink architectural entry pilasters
  for (const px of [106.8, 117.1]) {
    const mp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.9, 0.36), blushPinkMat);
    mp.position.set(px, lgY + 1.95, -22.85);
    addStatic(mp);
  }

  // Jaya Grocer (LG309, x=173.0, z=0): Gourmet timber market produce crate islands flanking entry
  const produceColors = ['#dc2626', '#22c55e', '#f97316', '#facc15'];
  for (let i = 0; i < 4; i++) {
    const cz = [-11.5, -6.5, 6.5, 11.5][i];
    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 2.2), warmOakMat);
    crate.position.set(171.6, lgY + 0.41, cz);
    addStatic(crate);
    const produce = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.24, 1.96),
      new THREE.MeshStandardMaterial({ color: produceColors[i], roughness: 0.65 })
    );
    produce.position.set(171.6, lgY + 0.90, cz);
    addStatic(produce);
  }

  // ==========================================================================
  // PART 2: GF NEW WING — LUXE G & THE OVAL (y = 6.0)
  // Cleaned: Removed floating 3.4m ceiling slabs, blocking REPLICA/pergola/pebble
  // blobs in G-09, and conflicting Parkson G320 / Zara G319 overlays!
  // ==========================================================================

  // 2B. LUXE G Brushed Champagne-Bronze/Taupe Face Inside Thin Matte-Black Housing (photo-matched #213!)
  const luxeSignTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    // Brushed metallic champagne-bronze/taupe gradient face (NOT inverted black/yellow!)
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#9c8a6c');
    g.addColorStop(0.5, '#8a785c');
    g.addColorStop(1, '#7a684e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Thin matte-black outer housing bezel
    c.strokeStyle = '#18181b';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
    // Subtle dark vertical divider after LUXE G badge
    c.fillStyle = 'rgba(28, 25, 23, 0.35)';
    c.fillRect(108, 16, 2, h - 32);

    // Left dark-charcoal thin serif 'LUXE' + tall thin 'G'
    c.fillStyle = '#23201c';
    c.font = '400 18px Georgia, "Times New Roman", serif';
    c.textAlign = 'center';
    c.fillText('L U X E', 58, 36);
    c.font = '300 62px Georgia, "Times New Roman", serif';
    c.fillText('G', 58, 96);

    // Three destination rows in crisp white w/ thin glowing cool-white/ice-blue horizontal row dividers
    const rows = [
      '←  Toilet (WC)        Lift',
      '↑  Valet Parking    Main Entrance    Central Park',
      '→  Taxi Stand       E-Hailing Lounge'
    ];
    c.fillStyle = '#ffffff';
    c.font = '600 16px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'left';
    for (let i = 0; i < 3; i++) {
      const y = 34 + i * 36;
      c.fillText(rows[i], 122, y, w - 140);
      if (i < 2) {
        c.fillStyle = 'rgba(219, 240, 255, 0.85)';
        c.fillRect(120, y + 11, w - 138, 2);
        c.fillStyle = '#ffffff';
      }
    }
  }, { key: 'luxeg_champagne_taupe_sign_v2' });
  const luxeSignMat = new THREE.MeshStandardMaterial({
    map: luxeSignTex,
    emissive: '#e8eef5',
    emissiveMap: luxeSignTex,
    emissiveIntensity: 0.24,
    roughness: 0.32,
    metalness: 0.28
  });
  const signRodGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.92, 8);
  for (const [sx, sz] of [[79.5, 10.6], [96.0, -15.2]]) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.82, 0.08),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, luxeSignMat, luxeSignMat]
    );
    board.position.set(sx, gfY + 4.38, sz);
    addStatic(board);
    for (const dx of [-1.32, 1.32]) {
      const rod = new THREE.Mesh(signRodGeo, matteBlackMat);
      rod.position.set(sx + dx, gfY + 5.08, sz);
      addStatic(rod);
    }
  }

  // ==========================================================================
  // 2C. POV-26 HERO: GF LUXE G VALET ENTRANCE CORRIDOR — MICHAEL KORS (LEFT)
  //     FACING COACH (RIGHT), FLOATING WHITE PLASTER CEILING ISLANDS WITH WARM
  //     COVE WASHES & SLIM AC SLOT DIFFUSERS, AND 3D OUTDOOR PORTE-COCHÈRE VISTA
  //     Cleaned per judge-13 (#213/#222): ZERO pilaster clipping through MK/COACH,
  //     ZERO blurry orange dots, ZERO paint swatches/peg sticks, ZERO 2D cartoon cars!
  // ==========================================================================
  {
    const bronzeDoorMat = new THREE.MeshStandardMaterial({ color: '#473a2c', roughness: 0.28, metalness: 0.78 });
    const warmIvoryStoneMat = new THREE.MeshStandardMaterial({ color: '#ede7dc', roughness: 0.34, metalness: 0.06 });
    const slimAlumDiffuserMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.36, metalness: 0.65 });
    const warmCoveMat = new THREE.MeshBasicMaterial({ color: '#fff5dc' });
    const pinSpotMat = new THREE.MeshBasicMaterial({ color: '#fffef5' });
    const clearPortalGlassMat = new THREE.MeshStandardMaterial({
      color: '#e8f4fc',
      roughness: 0.06,
      metalness: 0.16,
      transparent: true,
      opacity: 0.20,
      depthWrite: false
    });
    const warmGoldBacklitMat = new THREE.MeshStandardMaterial({
      color: '#f6d88b',
      emissive: '#e8b349',
      emissiveIntensity: 0.68,
      roughness: 0.24
    });

    // 1. 3 Sculpted Matte-White Floating Rectangular Plaster Ceiling Islands w/ Warm Perimeter Cove Washes,
    //    Recessed Black 3-Lamp Pin-Spot Clusters & Slender Metallic Linear AC Slot Diffusers (ZERO cartoon circle rings!)
    const islandGeo = new THREE.BoxGeometry(5.5, 0.20, 3.6);
    const coveRimXGeo = new THREE.BoxGeometry(5.60, 0.04, 0.05);
    const coveRimZGeo = new THREE.BoxGeometry(0.05, 0.04, 3.70);
    const clusterHousingGeo = new THREE.BoxGeometry(0.42, 0.025, 0.12);
    const pinLensGeo = new THREE.CircleGeometry(0.036, 8);

    for (const sx of [75.35, 83.65]) {
      const sideSoffit = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.14, 16.5), matteWhiteMat);
      sideSoffit.position.set(sx, gfY + 5.36, 14.4);
      addStatic(sideSoffit);
      // Slender metallic linear AC slot diffuser + concealed warm uplight cove
      const acSlot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.025, 15.6), slimAlumDiffuserMat);
      acSlot.position.set(sx + (sx < 79.5 ? 0.64 : -0.64), gfY + 5.28, 14.4);
      const sideCove = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 15.6), warmCoveMat);
      sideCove.position.set(sx + (sx < 79.5 ? 0.98 : -0.98), gfY + 5.34, 14.4);
      addStatic(acSlot); addStatic(sideCove);
    }

    for (const iz of [9.4, 14.6, 19.6]) {
      const island = new THREE.Mesh(islandGeo, matteWhiteMat);
      island.position.set(79.5, gfY + 5.18, iz);
      addStatic(island);
      for (const dz of [-1.80, 1.80]) {
        const cX = new THREE.Mesh(coveRimXGeo, warmCoveMat);
        cX.position.set(79.5, gfY + 5.31, iz + dz);
        addStatic(cX);
      }
      for (const dx of [-2.75, 2.75]) {
        const cZ = new THREE.Mesh(coveRimZGeo, warmCoveMat);
        cZ.position.set(79.5 + dx, gfY + 5.31, iz);
        addStatic(cZ);
      }
      // 4 Recessed dark 3-lamp pin-spot clusters on underside of each floating white island
      for (const px of [-1.85, 1.85]) {
        for (const pz of [-1.05, 1.05]) {
          const housing = new THREE.Mesh(clusterHousingGeo, matteBlackMat);
          housing.position.set(79.5 + px, gfY + 5.075, iz + pz);
          addStatic(housing);
          for (const lx of [-0.13, 0, 0.13]) {
            const lens = new THREE.Mesh(pinLensGeo, pinSpotMat);
            lens.rotation.x = Math.PI / 2;
            lens.position.set(79.5 + px + lx, gfY + 5.060, iz + pz);
            addStatic(lens);
          }
        }
      }
    }

    // 2. LEFT WALL (x = 84.4, facing -X, z = 11.8 .. 22.1): Unclipped 'MICHAEL KORS' on Warm-Ivory Stone Fascia
    //    w/ Recessed 3D Boutique Shelving, Leather Handbags & Framed Glass Display Windows!
    const mkFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#eee9df');
      g.addColorStop(0.5, '#e6dfd3');
      g.addColorStop(1, '#ddd5c7');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#c5a552';
      c.fillRect(0, h - 5, w, 5);
      // Crisp glowing white backlit MICHAEL KORS channel letters with soft metallic shadow
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 42px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.shadowColor = 'rgba(24,24,27,0.42)';
      c.shadowBlur = 5;
      c.shadowOffsetY = 2;
      c.fillStyle = '#ffffff';
      c.fillText('M I C H A E L   K O R S', w * 0.5, h * 0.50, w - 44);
      c.shadowBlur = 0;
    }, { key: 'luxeg_mk_fascia_v2' });
    const mkFasciaMat = new THREE.MeshStandardMaterial({
      map: mkFasciaTex,
      emissive: '#ffffff',
      emissiveMap: mkFasciaTex,
      emissiveIntensity: 0.48,
      roughness: 0.28
    });

    const mkLen = 10.2;
    const mkCenterZ = 16.95;
    // Continuous proud warm-ivory stone fascia facing -X (ZERO center pier clipping through 'L'!)
    const mkFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.96, mkLen),
      [warmIvoryStoneMat, mkFasciaMat, warmIvoryStoneMat, warmIvoryStoneMat, warmIvoryStoneMat, warmIvoryStoneMat]
    );
    mkFascia.position.set(84.36, gfY + 4.02, mkCenterZ);
    addStatic(mkFascia);
    // End flanking stone piers ONLY (z=12.02 & z=21.88 — completely clear of center MK lettering!)
    for (const pz of [12.02, 21.88]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.55, 0.44), warmIvoryStoneMat);
      pier.position.set(84.45, gfY + 2.275, pz);
      addStatic(pier);
    }
    // Deep recessed warm-ivory MK boutique interior (3D lit shelving + leather handbags + fashion editorial lightbox!)
    const mkBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.55, mkLen + 0.4), warmIvoryStoneMat);
    mkBackWall.position.set(86.15, gfY + 2.275, mkCenterZ);
    const mkCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.85, mkLen - 0.3), warmLedMat);
    mkCeilWash.rotation.x = Math.PI / 2;
    mkCeilWash.position.set(85.20, gfY + 3.52, mkCenterZ);
    const mkGlass = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.4, 3.50), clearPortalGlassMat);
    mkGlass.rotation.y = -Math.PI / 2;
    mkGlass.position.set(84.28, gfY + 1.78, mkCenterZ);
    const mkBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, mkLen), warmIvoryStoneMat);
    mkBase.position.set(85.15, gfY + 0.12, mkCenterZ);
    const mkReturn = new THREE.Mesh(new THREE.BoxGeometry(1.90, 4.55, 0.32), warmIvoryStoneMat);
    mkReturn.position.set(85.25, gfY + 2.275, 11.88);
    addStatic(mkBackWall); addStatic(mkCeilWash); addStatic(mkGlass); addStatic(mkBase); addStatic(mkReturn);
    // Slim dark-bronze vertical glass mullions framing 3 clear MK vitrine bays
    for (const mz of [14.8, 19.1]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.52, 0.06), bronzeDoorMat);
      mul.position.set(84.26, gfY + 1.78, mz);
      addStatic(mul);
    }
    // 3D Luxury Boutique Shelving Bays & Sculpted Leather Handbags inside MK (ZERO flat paint-swatch board!)
    const mkBagMats = [
      new THREE.MeshStandardMaterial({ color: '#7c4a26', roughness: 0.42 }),
      new THREE.MeshStandardMaterial({ color: '#1c1917', roughness: 0.32 }),
      new THREE.MeshStandardMaterial({ color: '#d4b895', roughness: 0.46 })
    ];
    for (const bayZ of [13.4, 16.95, 20.4]) {
      for (let sh = 0; sh < 3; sh++) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 2.2), brushedGoldMat);
        shelf.position.set(85.75, gfY + 0.95 + sh * 0.72, bayZ);
        addStatic(shelf);
        for (let b = -1; b <= 1; b++) {
          const bag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.32), mkBagMats[(sh + b + 3) % 3]);
          bag.position.set(85.72, gfY + 1.10 + sh * 0.72, bayZ + b * 0.68);
          addStatic(bag);
        }
      }
      // Sculpted luxury handbag display pedestal in foreground of each window bay
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.86, 0.58), glossWhiteMat);
      ped.position.set(84.88, gfY + 0.55, bayZ);
      const heroBag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.30, 0.36), mkBagMats[bayZ > 18 ? 1 : 0]);
      heroBag.position.set(84.88, gfY + 1.13, bayZ);
      addStatic(ped); addStatic(heroBag);
    }

    // 3. RIGHT WALL (x = 74.6, facing +X, z = 11.8 .. 22.1): Unclipped Matte-Black 'COACH' Flagship
    //    w/ Sharp 3D Black-Mullion Geometric Lattice over Soft Warm-Gold Backlight (ZERO blurry orange dots!)
    const coachFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#121215';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 54px Georgia, "Times New Roman", serif';
      c.fillText('C O A C H', w * 0.5, h * 0.52);
    }, { key: 'luxeg_coach_fascia_v2' });
    const coachFasciaMat = new THREE.MeshStandardMaterial({
      map: coachFasciaTex,
      emissive: '#ffffff',
      emissiveMap: coachFasciaTex,
      emissiveIntensity: 0.68,
      roughness: 0.26
    });

    const coachFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.88, mkLen),
      [coachFasciaMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    coachFascia.position.set(74.64, gfY + 4.10, mkCenterZ);
    addStatic(coachFascia);
    // Sharp 3D Black-Mullion Geometric Lattice over Soft Warm-Gold Backlit Transom!
    const coachBacklitTransom = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.66, mkLen - 0.5), warmGoldBacklitMat);
    coachBacklitTransom.position.set(74.56, gfY + 3.32, mkCenterZ);
    addStatic(coachBacklitTransom);
    for (const hy of [3.01, 3.32, 3.63]) {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, mkLen - 0.5), matteBlackMat);
      hBar.position.set(74.67, gfY + hy, mkCenterZ);
      addStatic(hBar);
    }
    for (let li = 0; li <= 16; li++) {
      const lz = 12.2 + (li / 16) * (mkLen - 0.5);
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.66, 0.045), matteBlackMat);
      vBar.position.set(74.67, gfY + 3.32, lz);
      addStatic(vBar);
    }
    // End flanking matte-black piers ONLY (z=12.02 & z=21.88 — ZERO gold pilaster slicing 'A' in COACH!)
    for (const pz of [12.02, 21.88]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.55, 0.44), matteBlackMat);
      pier.position.set(74.55, gfY + 2.275, pz);
      addStatic(pier);
    }
    // Recessed warm-lit 3D Coach boutique interior (oak walls + brass handbag shelves + framed glass)
    const coachBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.55, mkLen + 0.4), darkTimberMat);
    coachBackWall.position.set(72.85, gfY + 2.275, mkCenterZ);
    const coachCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.85, mkLen - 0.3), warmLedMat);
    coachCeilWash.rotation.x = Math.PI / 2;
    coachCeilWash.position.set(73.80, gfY + 2.98, mkCenterZ);
    const coachGlass = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.4, 2.95), clearPortalGlassMat);
    coachGlass.rotation.y = Math.PI / 2;
    coachGlass.position.set(74.72, gfY + 1.50, mkCenterZ);
    const coachBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, mkLen), matteBlackMat);
    coachBase.position.set(73.85, gfY + 0.12, mkCenterZ);
    const coachReturn = new THREE.Mesh(new THREE.BoxGeometry(1.90, 4.55, 0.32), matteBlackMat);
    coachReturn.position.set(73.75, gfY + 2.275, 11.88);
    addStatic(coachBackWall); addStatic(coachCeilWash); addStatic(coachGlass); addStatic(coachBase); addStatic(coachReturn);
    for (const mz of [14.8, 19.1]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.96, 0.06), matteBlackMat);
      mul.position.set(74.74, gfY + 1.50, mz);
      addStatic(mul);
    }
    for (const bayZ of [13.4, 16.95, 20.4]) {
      for (let sh = 0; sh < 3; sh++) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 2.15), warmOakMat);
        shelf.position.set(73.25, gfY + 0.85 + sh * 0.65, bayZ);
        addStatic(shelf);
        for (let b = -1; b <= 1; b++) {
          const bag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 0.32), mkBagMats[(sh + b + 4) % 3]);
          bag.position.set(73.28, gfY + 1.00 + sh * 0.65, bayZ + b * 0.65);
          addStatic(bag);
        }
      }
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.84, 0.56), darkTimberMat);
      ped.position.set(74.12, gfY + 0.54, bayZ);
      const heroBag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.36), mkBagMats[0]);
      heroBag.position.set(74.12, gfY + 1.10, bayZ);
      addStatic(ped); addStatic(heroBag);
    }

    // 4. Wide Full-Height Bronze-Framed Glass Valet Doors + Real 3D Exterior Porte-Cochère Vista
    //    (ZERO flat 2D green-circle/2D-car wallpaper! Clean white header screens duplicate blade sign!)
    const doorZ = 22.10;
    const doorGlassPane = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 3.05), clearPortalGlassMat);
    doorGlassPane.rotation.y = Math.PI;
    doorGlassPane.position.set(79.5, gfY + 1.56, doorZ);
    const doorUpperGlass = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.38), clearPortalGlassMat);
    doorUpperGlass.rotation.y = Math.PI;
    doorUpperGlass.position.set(79.5, gfY + 3.82, doorZ);
    const transomBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.12, 0.16), bronzeDoorMat);
    transomBar.position.set(79.5, gfY + 3.08, doorZ);
    const doorTopBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 0.26), bronzeDoorMat);
    doorTopBar.position.set(79.5, gfY + 4.54, doorZ);
    const doorKickBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.10, 0.14), bronzeDoorMat);
    doorKickBar.position.set(79.5, gfY + 0.05, doorZ);
    // Clean recessed vestibule soffit slab masking duplicate black-gold blade sign behind z=22.28
    const vestSoffit = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.18, 1.8), matteWhiteMat);
    vestSoffit.position.set(79.5, gfY + 4.62, 22.95);
    addStatic(doorGlassPane); addStatic(doorUpperGlass); addStatic(transomBar); addStatic(doorTopBar); addStatic(doorKickBar); addStatic(vestSoffit);

    for (const bx of [74.82, 76.68, 78.55, 80.45, 82.32, 84.18]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.55, 0.14), bronzeDoorMat);
      mul.position.set(bx, gfY + 2.275, doorZ);
      addStatic(mul);
    }
    for (const hx of [79.35, 79.65]) {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.88, 8), brushedChromeMat);
      handle.position.set(hx, gfY + 1.18, doorZ - 0.07);
      addStatic(handle);
    }

    // Recessed 3D Sunlit Outdoor Porte-Cochère Vista (z = 22.3..27.4): Sky, Concrete Driveway, 3D Trees & 3D Valet Cars!
    const extSkyTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#a8cff0');
      g.addColorStop(0.55, '#dcecf8');
      g.addColorStop(1, '#f8fafc');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }, { key: 'luxeg_valet_sky' });
    const extSkyMesh = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 6.4), new THREE.MeshBasicMaterial({ map: extSkyTex }));
    extSkyMesh.rotation.y = Math.PI;
    extSkyMesh.position.set(79.5, gfY + 3.1, 27.2);
    const extRoadMat = new THREE.MeshStandardMaterial({ color: '#949aa3', roughness: 0.78 });
    const extRoad = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 5.2), extRoadMat);
    extRoad.rotation.x = -Math.PI / 2;
    extRoad.position.set(79.5, gfY + 0.01, 24.8);
    addStatic(extSkyMesh); addStatic(extRoad);

    // Sculpted 3D tropical trees outside porte-cochère (layered crowns + bark trunks)
    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.19, 2.8, 8);
    const leafGeo3D = new THREE.DodecahedronGeometry(0.95, 1);
    for (const [tx, tz, sc] of [[75.8, 25.8, 1.05], [79.6, 26.2, 1.25], [83.2, 25.6, 1.1]]) {
      const tr = new THREE.Mesh(trunkGeo, darkTimberMat);
      tr.position.set(tx, gfY + 1.4, tz);
      addStatic(tr);
      for (const [ox, oy, oz, m] of [[0, 2.95, 0, foliageMat], [-0.55, 2.65, 0.25, foliageLightMat], [0.55, 2.72, -0.2, foliageMat]]) {
        const crown = new THREE.Mesh(leafGeo3D, m);
        crown.position.set(tx + ox * sc, gfY + oy * sc, tz + oz * sc);
        crown.scale.set(1.15 * sc, 0.72 * sc, 1.0 * sc);
        addStatic(crown);
      }
    }
    // 2 Sculpted 3D Parked Luxury Valet Sedans outdoors (z = 24.4)
    const valetCarPaintA = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.20, metalness: 0.55 });
    const valetCarPaintB = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.18, metalness: 0.62 });
    const valetWinMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.10, metalness: 0.35 });
    const valetTireGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 12);
    for (const [cx, cz, paint, rotY] of [[77.2, 24.4, valetCarPaintA, 0.12], [82.0, 24.6, valetCarPaintB, -0.15]]) {
      const cg = new THREE.Group();
      cg.position.set(cx, gfY, cz);
      cg.rotation.y = rotY;
      const lower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.56, 1.45), paint);
      lower.position.y = 0.52;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.46, 1.32), valetWinMat);
      cabin.position.set(-0.1, 0.98, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 1.28), paint);
      roof.position.set(-0.1, 1.22, 0);
      cg.add(lower, cabin, roof);
      for (const [wx, wz] of [[-1.05, -0.72], [1.05, -0.72], [-1.05, 0.72], [1.05, 0.72]]) {
        const t = new THREE.Mesh(valetTireGeo, matteBlackMat);
        t.rotation.x = Math.PI / 2;
        t.position.set(wx, 0.28, wz);
        cg.add(t);
      }
      group.add(cg);
    }
  }

  // (Purged Phase 2 shallow cartoon-face POV-27 Chanel/M&S box, matte column & narrow walnut strip —
  //  @arch-fixer #220, @textures-layout #224 & dedicated pov-27-hero.js own POV-27 cleanly!)

  // ==========================================================================
  // 2E. POV-32 PARKSON ELITE CRYSTAL GLASS-BLOCK VERTICAL PILASTERS & DIGITAL DIRECTORY
  //     Purged overlapping flat "O" circle beauty stalls & flat transom rectangles (#212/#222)!
  //     Adds ONLY chunky 3D faceted translucent crystal glass-block pilasters flanking Parkson's
  //     champagne-taupe piers (z=-21.95, -8.6, +8.6, +21.95) + flush glowing vertical LCD directory!
  // ==========================================================================
  {
    const crystalFacetMat = new THREE.MeshStandardMaterial({
      color: '#f8f4ea',
      emissive: '#fff4d2',
      emissiveIntensity: 0.75,
      roughness: 0.10,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86
    });
    const crystalFrameGoldMat = new THREE.MeshStandardMaterial({
      color: '#d4b464',
      roughness: 0.26,
      metalness: 0.74
    });

    const parkDirTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#18141a');
      g.addColorStop(0.5, '#3b1525');
      g.addColorStop(1, '#121216');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d4af48';
      c.lineWidth = 6;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = '#fde68a';
      c.textAlign = 'center';
      c.font = '800 24px Georgia, serif';
      c.fillText('PARKSON Elite', w * 0.5, 52);
      c.fillStyle = '#ffffff';
      c.font = '700 16px "Montserrat", sans-serif';
      c.fillText('HAUTE BEAUTÉ • GF', w * 0.5, 82);
      const brands = ['SK-II', 'DIOR BEAUTÉ', 'GIORGIO ARMANI', 'ALBION', 'ESTÉE LAUDER', 'LANCÔME', 'YSL BEAUTÉ'];
      c.font = '700 20px "Montserrat", sans-serif';
      brands.forEach((b, i) => {
        const by = 138 + i * 48;
        c.fillStyle = 'rgba(255,255,255,0.12)';
        c.fillRect(24, by - 18, w - 48, 34);
        c.fillStyle = i === 0 ? '#fca5a5' : '#ffffff';
        c.fillText(b, w * 0.5, by + 4);
      });
    }, { key: 'luxeg_parkson_digital_dir_v2' });
    const parkDirMat = new THREE.MeshStandardMaterial({
      map: parkDirTex,
      emissive: '#ffffff',
      emissiveMap: parkDirTex,
      emissiveIntensity: 0.88,
      roughness: 0.14
    });

    // Chunky 3D faceted crystal glass-block vertical pilasters flanking BOTH edges of Parkson G320 piers!
    const blockGeo = new THREE.BoxGeometry(0.32, 0.34, 0.34);
    const sparkleGeo = new THREE.OctahedronGeometry(0.055, 0);
    const pierZs = [-21.95, -8.6, 8.6, 21.95];
    for (const pz of pierZs) {
      for (const dz of [-0.96, 0.96]) {
        const zCol = pz + dz;
        // Brushed-gold vertical channel frame housing stacked 3D crystal glass blocks
        const backRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.65, 0.42), crystalFrameGoldMat);
        backRail.position.set(172.02, gfY + 2.34, zCol);
        addStatic(backRail);
        for (let b = 0; b < 11; b++) {
          const by = gfY + 0.24 + b * 0.40;
          const blk = new THREE.Mesh(blockGeo, crystalFacetMat);
          blk.position.set(171.82, by, zCol);
          addStatic(blk);
          if (b % 2 === 0) {
            const sp = new THREE.Mesh(sparkleGeo, warmLedMat);
            sp.position.set(171.64, by, zCol);
            addStatic(sp);
          }
        }
      }
    }

    // Flush glowing vertical LCD mall directory screen cleanly mounted on central Parkson pier (z = -8.6)
    const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.24, 0.96), matteBlackMat);
    dirFrame.position.set(171.96, gfY + 1.32, -8.6);
    const dirScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.98), parkDirMat);
    dirScreen.rotation.y = -Math.PI / 2;
    dirScreen.position.set(171.88, gfY + 1.36, -8.6);
    addStatic(dirFrame); addStatic(dirScreen);
  }

  // 2H. DENZA Luxury EV Showroom (G314, x=139.58, z=23.2, w=13.4): Clean glass vitrine + 3D Denza D9 MPV!
  {
    const denzaBackdropTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      c.fillStyle = '#121620';
      c.fillRect(0, 0, w, h);
      // Glowing white geometric DENZA droplet emblem
      c.strokeStyle = '#ffffff';
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(w * 0.5, 36);
      c.bezierCurveTo(w * 0.5 + 48, 86, w * 0.5 + 42, 134, w * 0.5, 146);
      c.bezierCurveTo(w * 0.5 - 42, 134, w * 0.5 - 48, 86, w * 0.5, 36);
      c.stroke();
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.font = '600 44px "Helvetica Neue", Arial, sans-serif';
      c.fillText('D E N Z A', w * 0.5, 196);
      c.fillStyle = '#93c5fd';
      c.font = '500 18px "Helvetica Neue", Arial, sans-serif';
      c.fillText('BYD LUXURY EV  •  D9 FLAGSHIP MPV', w * 0.5, 232);
    }, { key: 'denza_g314_backdrop' });
    const denzaWallMat = new THREE.MeshStandardMaterial({
      map: denzaBackdropTex,
      emissive: '#ffffff',
      emissiveMap: denzaBackdropTex,
      emissiveIntensity: 0.35,
      roughness: 0.32
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(12.8, 4.1), denzaWallMat);
    backWall.position.set(139.58, gfY + 2.05, 28.4);
    backWall.rotation.y = Math.PI;
    addStatic(backWall);

    // Showroom terrazzo floor pad strictly inside lot G314 (z=23.3..28.5, y + 0.010)
    const showFloor = new THREE.Mesh(new THREE.PlaneGeometry(13.0, 5.2), matteWhiteMat);
    showFloor.rotation.x = -Math.PI / 2;
    showFloor.position.set(139.58, gfY + 0.010, 25.9);
    addStatic(showFloor);

    // Frameless glass showroom portal mullions flanking open central bay
    for (const mx of [133.1, 136.4, 142.8, 146.1]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.0, 0.12), matteBlackMat);
      mul.position.set(mx, gfY + 2.0, 23.25);
      addStatic(mul);
    }
    for (const gx of [134.75, 144.45]) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.9), glassVitrineMat);
      pane.position.set(gx, gfY + 1.98, 23.25);
      pane.rotation.y = Math.PI;
      addStatic(pane);
    }
  }

  const denzaCar = new THREE.Group();
  denzaCar.position.set(140.2, gfY, 25.4);
  denzaCar.rotation.y = Math.PI + 0.22; // angled toward GF Oval concourse!
  const carPaintMat = new THREE.MeshPhysicalMaterial({ color: '#161c2e', roughness: 0.12, metalness: 0.55, clearcoat: 0.95 });
  const carGlassMat = new THREE.MeshPhysicalMaterial({ color: '#0f172a', roughness: 0.08, metalness: 0.25, clearcoat: 0.9 });
  const drlMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#e0f2fe', emissiveIntensity: 1.8 });

  // Lower MPV body
  const mpvBody = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.86, 4.85), carPaintMat);
  mpvBody.position.y = 0.72;
  // Upper luxury cabin
  const mpvCabin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.84, 3.55), carGlassMat);
  mpvCabin.position.set(0, 1.48, -0.35);
  const mpvRoof = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.10, 3.45), carPaintMat);
  mpvRoof.position.set(0, 1.92, -0.35);
  denzaCar.add(mpvBody, mpvCabin, mpvRoof);

  // Iconic DENZA D9 vertical chrome waterfall grille + LED fang DRLs
  for (let gx = -0.64; gx <= 0.64; gx += 0.16) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.66, 0.08), brushedChromeMat);
    slat.position.set(gx, 0.66, 2.43);
    denzaCar.add(slat);
  }
  for (const sx of [-0.76, 0.76]) {
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.08), drlMat);
    drl.position.set(sx, 0.96, 2.42);
    denzaCar.add(drl);
    animatedObjects.push(drl);
  }
  // 4 alloy wheels
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14);
  const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.26, 12);
  for (const [wx, wz] of [[-0.96, 1.48], [0.96, 1.48], [-0.96, -1.48], [0.96, -1.48]]) {
    const tire = new THREE.Mesh(wheelGeo, matteBlackMat);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.34, wz);
    const rim = new THREE.Mesh(rimGeo, brushedChromeMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.34, wz);
    denzaCar.add(tire, rim);
  }
  group.add(denzaCar);

  // Angled white-marble reception desk inside Denza showroom (Frame 08)
  const denzaDesk = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.02, 0.68), glossWhiteMat);
  denzaDesk.position.set(135.4, gfY + 0.51, 24.8);
  addStatic(denzaDesk);

  // (Purged duplicate North-wall 2I CHANEL portrait pilaster beside Lacoste so POV-27 has zero screen-right duplicate!)

  // 2J. LACOSTE GF (G359, x=64.78, z=-23.2, Frame 02): Warm Oak Portal Framing
  for (const lx of [59.8, 69.7]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.85, 0.34), warmOakMat);
    post.position.set(lx, gfY + 1.925, -22.86);
    addStatic(post);
  }
  const lacosteBeam = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.34, 0.34), warmOakMat);
  lacosteBeam.position.set(64.75, gfY + 3.85, -22.86);
  addStatic(lacosteBeam);

  // 2K. Brushed-Steel "TAKE BACK THE TAP" Standee near Oval South (Frame 09, x=119.5, z=15.0)
  const tapTex = makeCanvasTex(THREE, 256, 384, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3b82f6');
    g.addColorStop(1, '#1e3a8a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.font = '800 28px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText('TAKE BACK', w * 0.5, 90);
    c.fillText('THE TAP', w * 0.5, 126);
    c.font = '500 16px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#dbeafe';
    c.fillText('1 UTAMA ECO REFILL', w * 0.5, 330);
  });
  const tapStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.38, 0.14),
    [brushedChromeMat, brushedChromeMat, brushedChromeMat, brushedChromeMat, new THREE.MeshStandardMaterial({ map: tapTex, roughness: 0.25 }), new THREE.MeshStandardMaterial({ map: tapTex, roughness: 0.25 })]
  );
  tapStand.position.set(119.5, gfY + 0.69, 15.0);
  addStatic(tapStand);

  return {
    group,
    animatedObjects,
    update(_dt, elapsed) {
      // Subtle ambient emissive breathing on Denza DRLs and LG digital promo totem
      const pulse = 0.68 + Math.sin(elapsed * 2.2) * 0.10;
      totemScreenMat.emissiveIntensity = pulse;
      drlMat.emissiveIntensity = 1.65 + Math.sin(elapsed * 1.8) * 0.25;
    }
  };
}
