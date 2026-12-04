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

  // 2B. LUXE G Matte Dark Espresso/Black & Satin Champagne-Gold Overhead Hanging Sign (never overlaps KELUAR!)
  const luxeSignTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    c.fillStyle = '#1d1c1a';
    c.fillRect(0, 0, w, h);
    // Satin champagne-gold bezel frame
    c.strokeStyle = '#c9a85c';
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
    // Subtle gold vertical divider after LUXE G badge
    c.fillStyle = 'rgba(201,168,92,0.55)';
    c.fillRect(108, 16, 2, h - 32);

    // Left satin champagne-gold LUXE G badge
    c.fillStyle = '#d4b56a';
    c.font = '700 20px Georgia, serif';
    c.textAlign = 'center';
    c.fillText('LUXE', 56, 38);
    c.font = '300 58px "Helvetica Neue", Arial, sans-serif';
    c.fillText('G', 56, 98);

    // Three horizontal direction rows with thin champagne-gold dividers
    const rows = [
      '←  Toilet        Lift',
      '↑  Valet Parking    Main Entrance    Central Park',
      '→  Taxi Stand       E-Hailing Lounge'
    ];
    c.fillStyle = '#f8f5ee';
    c.font = '600 17px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'left';
    for (let i = 0; i < 3; i++) {
      const y = 34 + i * 36;
      c.fillText(rows[i], 122, y, w - 140);
      if (i < 2) {
        c.fillStyle = 'rgba(201,168,92,0.45)';
        c.fillRect(120, y + 11, w - 138, 1.5);
        c.fillStyle = '#f8f5ee';
      }
    }
  }, { key: 'luxeg_espresso_gold_sign' });
  const luxeSignMat = new THREE.MeshStandardMaterial({
    map: luxeSignTex,
    emissive: '#fef3c7',
    emissiveMap: luxeSignTex,
    emissiveIntensity: 0.28,
    roughness: 0.28
  });
  const signRodGeo = new THREE.BoxGeometry(0.05, 0.92, 0.05);
  // Placed dead-center foreground of POV-26 Valet corridor (79.5, 10.6) & North LUXE G (96.0, -15.2)!
  for (const [sx, sz] of [[79.5, 10.6], [96.0, -15.2]]) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.84, 0.10),
      [brushedGoldMat, brushedGoldMat, brushedGoldMat, brushedGoldMat, luxeSignMat, luxeSignMat]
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
  //     COVE WASHES & AC SLOT DIFFUSERS, AND FULL-HEIGHT BRONZE GLASS VALET DOORS
  //     (Cam: x=79.5, z=5.2, yaw=-PI looking +Z -> LEFT=+X, RIGHT=-X!)
  // ==========================================================================
  {
    const bronzeDoorMat = new THREE.MeshStandardMaterial({ color: '#473a2c', roughness: 0.30, metalness: 0.74 });
    const champagneSilverMat = new THREE.MeshStandardMaterial({ color: '#d8dde4', roughness: 0.24, metalness: 0.65 });
    const slotDiffuserMat = new THREE.MeshStandardMaterial({ color: '#27292e', roughness: 0.55, metalness: 0.35 });
    const warmCoveMat = new THREE.MeshBasicMaterial({ color: '#fff4d6' });
    const pinSpotMat = new THREE.MeshBasicMaterial({ color: '#fffbeb' });
    const clearPortalGlassMat = new THREE.MeshStandardMaterial({
      color: '#e8f4fc',
      roughness: 0.06,
      metalness: 0.14,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    });

    // 1. Sculpted Rectangular Floating White Plaster Ceiling Islands w/ Warm Recessed Perimeter Cove Washes,
    //    Compact Pin-Spot Downlights & Symmetric Linear AC Slot Diffusers (z = 9.4, 14.6, 19.6)
    const islandGeo = new THREE.BoxGeometry(5.5, 0.22, 3.6);
    const coveRimXGeo = new THREE.BoxGeometry(5.62, 0.05, 0.06);
    const coveRimZGeo = new THREE.BoxGeometry(0.06, 0.05, 3.72);
    const pinSpotGeo = new THREE.CircleGeometry(0.065, 10);
    const pinBezelGeo = new THREE.RingGeometry(0.065, 0.095, 10);

    // Continuous stepped white gallery flanking ceiling soffits & linear black AC slot diffusers
    for (const sx of [75.35, 83.65]) {
      const sideSoffit = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 16.5), matteWhiteMat);
      sideSoffit.position.set(sx, gfY + 5.36, 14.4);
      addStatic(sideSoffit);
      const acSlot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 15.8), slotDiffuserMat);
      acSlot.position.set(sx + (sx < 79.5 ? 0.68 : -0.68), gfY + 5.27, 14.4);
      addStatic(acSlot);
    }

    for (const iz of [9.4, 14.6, 19.6]) {
      const island = new THREE.Mesh(islandGeo, matteWhiteMat);
      island.position.set(79.5, gfY + 5.18, iz);
      addStatic(island);
      // Warm perimeter LED cove wash glowing in recessed shadow gap around all 4 edges
      for (const dz of [-1.81, 1.81]) {
        const cX = new THREE.Mesh(coveRimXGeo, warmCoveMat);
        cX.position.set(79.5, gfY + 5.32, iz + dz);
        addStatic(cX);
      }
      for (const dx of [-2.76, 2.76]) {
        const cZ = new THREE.Mesh(coveRimZGeo, warmCoveMat);
        cZ.position.set(79.5 + dx, gfY + 5.32, iz);
        addStatic(cZ);
      }
      // 6 Compact recessed pin-spot downlights on underside of each floating white plaster island
      for (const px of [-1.85, 0, 1.85]) {
        for (const pz of [-1.05, 1.05]) {
          const spot = new THREE.Mesh(pinSpotGeo, pinSpotMat);
          spot.rotation.x = Math.PI / 2;
          spot.position.set(79.5 + px, gfY + 5.066, iz + pz);
          const bez = new THREE.Mesh(pinBezelGeo, matteBlackMat);
          bez.rotation.x = Math.PI / 2;
          bez.position.set(79.5 + px, gfY + 5.068, iz + pz);
          addStatic(spot);
          addStatic(bez);
        }
      }
    }

    // 2. LEFT WALL (x = 84.4, facing -X, z = 11.8 .. 22.1): Glazed White-and-Silver 'MICHAEL KORS' Boutique!
    const mkFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#f4f5f7');
      g.addColorStop(0.5, '#e2e6ec');
      g.addColorStop(1, '#d3d8e0');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#b4944e';
      c.fillRect(0, h - 6, w, 6);
      c.fillStyle = '#18181b';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 46px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillText('M I C H A E L   K O R S', w * 0.5, h * 0.50, w - 36);
    }, { key: 'luxeg_mk_fascia' });
    const mkFasciaMat = new THREE.MeshStandardMaterial({
      map: mkFasciaTex,
      emissive: '#ffffff',
      emissiveMap: mkFasciaTex,
      emissiveIntensity: 0.42,
      roughness: 0.22
    });
    const mkIntTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.65, '#f5f2ec');
      g.addColorStop(1, '#dfd7ca');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      // Warm-lit white luxury shelving bays & designer leather totes
      for (let b = 0; b < 4; b++) {
        const bx = 24 + b * 120;
        c.fillStyle = '#fcfbfa';
        c.fillRect(bx, 22, 98, 198);
        c.strokeStyle = '#c5a552';
        c.lineWidth = 3;
        c.strokeRect(bx, 22, 98, 198);
        for (let r = 0; r < 3; r++) {
          const ry = 66 + r * 52;
          c.fillStyle = '#d4d4d8';
          c.fillRect(bx + 6, ry, 86, 4);
          // Handbags on shelves
          const bagCols = ['#854d0e', '#1c1917', '#d6c4a8', '#991b1b', '#c29258'];
          c.fillStyle = bagCols[(b + r) % bagCols.length];
          c.fillRect(bx + 16, ry - 26, 26, 24);
          c.fillStyle = bagCols[(b + r + 2) % bagCols.length];
          c.fillRect(bx + 54, ry - 26, 26, 24);
        }
      }
    }, { key: 'luxeg_mk_interior' });
    const mkIntMat = new THREE.MeshStandardMaterial({
      map: mkIntTex,
      emissive: '#fffbeb',
      emissiveMap: mkIntTex,
      emissiveIntensity: 0.55,
      roughness: 0.28
    });

    const mkLen = 10.2;
    const mkCenterZ = 16.95;
    // Outer silver-white piers & upper fascia facing -X
    const mkFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.96, mkLen),
      [champagneSilverMat, mkFasciaMat, champagneSilverMat, champagneSilverMat, champagneSilverMat, champagneSilverMat]
    );
    mkFascia.position.set(84.42, gfY + 4.02, mkCenterZ);
    addStatic(mkFascia);
    for (const pz of [12.05, 16.95, 21.85]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.55, 0.48), glossWhiteMat);
      pier.position.set(84.45, gfY + 2.275, pz);
      addStatic(pier);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.55, 0.52), brushedChromeMat);
      trim.position.set(84.22, gfY + 2.275, pz);
      addStatic(trim);
    }
    // Recessed backlit MK showcase interior + clear vitrine glass + 2 dressed fashion mannequins + corner return
    const mkBack = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.3, 3.55), mkIntMat);
    mkBack.rotation.y = -Math.PI / 2;
    mkBack.position.set(85.55, gfY + 1.80, mkCenterZ);
    const mkGlass = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.3, 3.50), clearPortalGlassMat);
    mkGlass.rotation.y = -Math.PI / 2;
    mkGlass.position.set(84.28, gfY + 1.78, mkCenterZ);
    const mkBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, mkLen), glossWhiteMat);
    mkBase.position.set(84.95, gfY + 0.14, mkCenterZ);
    const mkReturn = new THREE.Mesh(new THREE.BoxGeometry(1.45, 4.55, 0.36), glossWhiteMat);
    mkReturn.position.set(85.05, gfY + 2.275, 11.88);
    addStatic(mkBack); addStatic(mkGlass); addStatic(mkBase); addStatic(mkReturn);
    // 2 Sleek handbag pedestals & sculpted mannequins inside MK glass vitrine
    for (const mz of [14.4, 19.3]) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.62), glossWhiteMat);
      plinth.position.set(84.88, gfY + 0.46, mz);
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 1.32, 10), matteWhiteMat);
      torso.position.set(84.88, gfY + 1.30, mz);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), matteWhiteMat);
      head.position.set(84.88, gfY + 2.08, mz);
      addStatic(plinth); addStatic(torso); addStatic(head);
    }

    // 3. RIGHT WALL (x = 74.6, facing +X, z = 11.8 .. 22.1): Black-and-Gold Lattice-Transom 'COACH' Flagship!
    const coachFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#121110';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#d4af37';
      c.fillRect(0, 0, w, 5);
      c.fillRect(0, h - 5, w, 5);
      c.fillStyle = '#fde68a';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '800 56px Georgia, serif';
      c.fillText('C O A C H', w * 0.5, h * 0.48);
      c.fillStyle = '#d4af37';
      c.font = '600 15px "Montserrat", sans-serif';
      c.fillText('NEW YORK  •  EST. 1941', w * 0.5, h * 0.84);
    }, { key: 'luxeg_coach_fascia' });
    const coachFasciaMat = new THREE.MeshStandardMaterial({
      map: coachFasciaTex,
      emissive: '#fbbf24',
      emissiveMap: coachFasciaTex,
      emissiveIntensity: 0.45,
      roughness: 0.22
    });
    const coachLatticeTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#292116';
      c.fillRect(0, 0, w, h);
      const cell = 32;
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const g = c.createRadialGradient(x + cell * 0.5, y + cell * 0.5, 2, x + cell * 0.5, y + cell * 0.5, cell * 0.52);
          g.addColorStop(0, '#fef3c7');
          g.addColorStop(0.55, '#d99a38');
          g.addColorStop(1, '#543b16');
          c.fillStyle = g;
          c.fillRect(x + 3, y + 3, cell - 6, cell - 6);
        }
      }
    }, { repeatX: 2, repeatY: 1, key: 'luxeg_coach_lattice' });
    const coachLatticeMat = new THREE.MeshStandardMaterial({
      map: coachLatticeTex,
      emissive: '#f59e0b',
      emissiveMap: coachLatticeTex,
      emissiveIntensity: 0.72,
      roughness: 0.22
    });
    const coachIntTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#2a2018');
      g.addColorStop(0.55, '#59422b');
      g.addColorStop(1, '#261d16');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let b = 0; b < 4; b++) {
        const bx = 24 + b * 120;
        c.fillStyle = '#f5e9d6';
        c.fillRect(bx, 24, 96, 196);
        c.strokeStyle = '#18181b';
        c.lineWidth = 5;
        c.strokeRect(bx, 24, 96, 196);
        for (let r = 0; r < 3; r++) {
          const ry = 68 + r * 52;
          c.fillStyle = '#3b2618';
          c.fillRect(bx + 6, ry, 84, 5);
          c.fillStyle = ['#78350f', '#1c1917', '#b45309', '#991b1b'][(b + r) % 4];
          c.fillRect(bx + 18, ry - 25, 24, 23);
          c.fillStyle = ['#92400e', '#d6c4a8', '#18181b', '#7c2d12'][(b + r + 1) % 4];
          c.fillRect(bx + 54, ry - 25, 24, 23);
        }
      }
    }, { key: 'luxeg_coach_interior' });
    const coachIntMat = new THREE.MeshStandardMaterial({
      map: coachIntTex,
      emissive: '#fde68a',
      emissiveMap: coachIntTex,
      emissiveIntensity: 0.42,
      roughness: 0.34
    });

    const coachFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.88, mkLen),
      [coachFasciaMat, glossBlackMat, glossBlackMat, glossBlackMat, glossBlackMat, glossBlackMat]
    );
    coachFascia.position.set(74.58, gfY + 4.10, mkCenterZ);
    addStatic(coachFascia);
    // Signature glowing amber-gold Coach lattice transom band right beneath black fascia!
    const coachLattice = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.62, mkLen - 0.6),
      [coachLatticeMat, glossBlackMat, glossBlackMat, glossBlackMat, glossBlackMat, glossBlackMat]
    );
    coachLattice.position.set(74.60, gfY + 3.34, mkCenterZ);
    addStatic(coachLattice);
    for (const pz of [12.05, 16.95, 21.85]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.55, 0.52), glossBlackMat);
      pier.position.set(74.55, gfY + 2.275, pz);
      addStatic(pier);
      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.55, 0.54), brushedGoldMat);
      goldTrim.position.set(74.78, gfY + 2.275, pz);
      addStatic(goldTrim);
    }
    const coachBack = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.3, 3.02), coachIntMat);
    coachBack.rotation.y = Math.PI / 2;
    coachBack.position.set(73.45, gfY + 1.54, mkCenterZ);
    const coachGlass = new THREE.Mesh(new THREE.PlaneGeometry(mkLen - 0.3, 3.00), clearPortalGlassMat);
    coachGlass.rotation.y = Math.PI / 2;
    coachGlass.position.set(74.72, gfY + 1.54, mkCenterZ);
    const coachBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, mkLen), glossBlackMat);
    coachBase.position.set(74.05, gfY + 0.14, mkCenterZ);
    const coachReturn = new THREE.Mesh(new THREE.BoxGeometry(1.45, 4.55, 0.36), glossBlackMat);
    coachReturn.position.set(73.95, gfY + 2.275, 11.88);
    addStatic(coachBack); addStatic(coachGlass); addStatic(coachBase); addStatic(coachReturn);

    // 4. Wide Full-Height Bronze-Framed Glass Valet Main Entrance Doors Opening onto Sunlit
    //    Tropical Greenery & Parked Valet Cars Outdoors (x = 74.6 .. 84.4, z = 22.12 .. 22.88)!
    const valetVistaTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      // Bright Malaysian afternoon sky + porte-cochère daylight glow
      const sky = c.createLinearGradient(0, 0, 0, h * 0.58);
      sky.addColorStop(0, '#93c5fd');
      sky.addColorStop(0.55, '#dbeafe');
      sky.addColorStop(1, '#fffbeb');
      c.fillStyle = sky;
      c.fillRect(0, 0, w, h);
      // Warm sunlit porte-cochère soffit & columns
      c.fillStyle = '#e7e2d8';
      c.fillRect(0, 0, w, 34);
      // Lush sunlit tropical rainforest trees & palm fronds lining Central Park drive
      const foliageCols = ['#15803d', '#22c55e', '#166534', '#4ade80', '#14532d'];
      for (let i = 0; i < 28; i++) {
        const tx = (i * 29 + 14) % w;
        const ty = 64 + ((i * 23) % 86);
        const tr = 24 + (i % 4) * 10;
        c.fillStyle = foliageCols[i % foliageCols.length];
        c.beginPath();
        c.arc(tx, ty, tr, 0, Math.PI * 2);
        c.fill();
      }
      // Sunlit granite valet driveway apron
      const road = c.createLinearGradient(0, h * 0.66, 0, h);
      road.addColorStop(0, '#cbd5e1');
      road.addColorStop(1, '#94a3b8');
      c.fillStyle = road;
      c.fillRect(0, h * 0.66, w, h * 0.34);
      // Two sleek parked valet luxury sedans outdoors
      const drawCar = (cx, cy, bodyCol) => {
        c.fillStyle = 'rgba(15,23,42,0.35)';
        c.fillRect(cx - 56, cy + 28, 112, 10);
        c.fillStyle = bodyCol;
        c.fillRect(cx - 52, cy + 4, 104, 24);
        c.fillStyle = '#334155';
        c.fillRect(cx - 34, cy - 14, 68, 18);
        c.fillStyle = '#e0f2fe';
        c.fillRect(cx - 28, cy - 11, 56, 13);
        c.fillStyle = '#fef08a';
        c.fillRect(cx - 46, cy + 12, 12, 6);
        c.fillRect(cx + 34, cy + 12, 12, 6);
        c.fillStyle = '#111827';
        c.fillRect(cx - 42, cy + 24, 16, 10);
        c.fillRect(cx + 26, cy + 24, 16, 10);
      };
      drawCar(152, 166, '#f8fafc');
      drawCar(358, 168, '#1e293b');
    }, { key: 'luxeg_valet_outdoor_vista' });
    const valetVistaMat = new THREE.MeshBasicMaterial({ map: valetVistaTex });
    const valetBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 4.6), valetVistaMat);
    valetBackdrop.rotation.y = Math.PI;
    valetBackdrop.position.set(79.5, gfY + 2.30, 22.82);
    addStatic(valetBackdrop);

    // Wide bronze-framed automatic sliding glass doors & clerestory transom at z = 22.10
    const doorZ = 22.10;
    const doorGlassPane = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 4.5), clearPortalGlassMat);
    doorGlassPane.rotation.y = Math.PI;
    doorGlassPane.position.set(79.5, gfY + 2.28, doorZ);
    addStatic(doorGlassPane);
    // Horizontal bronze door transom bar & top header & kickplate
    const transomBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.14, 0.16), bronzeDoorMat);
    transomBar.position.set(79.5, gfY + 3.05, doorZ);
    const doorTopBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.18, 0.22), bronzeDoorMat);
    doorTopBar.position.set(79.5, gfY + 4.52, doorZ);
    const doorKickBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.12, 0.14), bronzeDoorMat);
    doorKickBar.position.set(79.5, gfY + 0.06, doorZ);
    addStatic(transomBar); addStatic(doorTopBar); addStatic(doorKickBar);
    // 6 Full-height slim bronze vertical mullions + chrome door pull handles
    for (const bx of [74.82, 76.68, 78.55, 80.45, 82.32, 84.18]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.085, 4.55, 0.14), bronzeDoorMat);
      mul.position.set(bx, gfY + 2.275, doorZ);
      addStatic(mul);
    }
    for (const hx of [79.35, 79.65]) {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.92, 8), brushedChromeMat);
      handle.position.set(hx, gfY + 1.18, doorZ - 0.07);
      addStatic(handle);
    }
  }

  // ==========================================================================
  // 2D. POV-27 HERO: GF LUXE G GLOSS-BLACK 'CHANEL' PORTAL + BACKLIT FASHION
  //     PORTRAIT LIGHTBOX, CORNER 'M&S / MARKS & SPENCER' MANNEQUIN VITRINES,
  //     CURVED DARK WARM-WALNUT FLOOR RUNNER, CHAMPAGNE COLUMN & 'KELUAR' SIGN
  //     (Cam: x=98.2, z=-1.8, yaw=1.6067 looking -X -> LEFT=+Z, RIGHT=-Z!)
  // ==========================================================================
  {
    const champTitaniumMat = new THREE.MeshStandardMaterial({
      color: '#dfd0b2',
      emissive: '#2e2416',
      emissiveIntensity: 0.45,
      roughness: 0.32,
      metalness: 0.34
    });
    const creamLimestoneMat = new THREE.MeshStandardMaterial({ color: '#ece5d8', roughness: 0.38, metalness: 0.06 });
    const walnutRunnerTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#4a311e';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 32; i++) {
        c.fillStyle = i % 2 === 0 ? 'rgba(92,62,38,0.45)' : 'rgba(42,26,15,0.42)';
        c.fillRect(0, i * 8, w, 6);
      }
      c.strokeStyle = 'rgba(202,164,96,0.22)';
      c.lineWidth = 2;
      c.strokeRect(2, 2, w - 4, h - 4);
    }, { repeatX: 4, repeatY: 2, key: 'luxeg_walnut_runner' });
    const walnutRunnerMat = new THREE.MeshStandardMaterial({ map: walnutRunnerTex, roughness: 0.34, metalness: 0.08 });

    // 1. Sweeping Curved Dark Warm-Walnut Floor Runner in POV-27 foreground (y = gfY + 0.013)
    const runnerPts = [];
    const runnerW = 2.15;
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const rx = 97.6 - t * 14.5;
      const rz = 0.85 - Math.sin(t * Math.PI * 0.65) * 4.2;
      runnerPts.push([rx, rz]);
    }
    const rShape = new THREE.Shape();
    for (let i = 0; i < runnerPts.length; i++) {
      const [rx, rz] = runnerPts[i];
      if (i === 0) rShape.moveTo(rx, -rz - runnerW * 0.5);
      else rShape.lineTo(rx, -rz - runnerW * 0.5);
    }
    for (let i = runnerPts.length - 1; i >= 0; i--) {
      const [rx, rz] = runnerPts[i];
      rShape.lineTo(rx, -rz + runnerW * 0.5);
    }
    rShape.closePath();
    const walnutRunnerMesh = new THREE.Mesh(new THREE.ShapeGeometry(rShape), walnutRunnerMat);
    walnutRunnerMesh.rotation.x = -Math.PI / 2;
    walnutRunnerMesh.position.y = gfY + 0.013;
    addStatic(walnutRunnerMesh);

    // 2. Gloss-Black 'CHANEL' Beauty Boutique Portal + Tall Backlit Editorial Fashion Portrait Lightbox
    //    Positioned cleanly on the left foreground flank of POV-27 (x = 92.4..95.8, z = +1.85..+5.4)
    const chanelHeroPortraitTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      // Luminous radiant studio cream-white high-fashion backdrop
      const bg = c.createRadialGradient(w * 0.5, h * 0.36, 18, w * 0.5, h * 0.42, w * 0.85);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.65, '#f6f2ee');
      bg.addColorStop(1, '#dfd6ce');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      // Sleek editorial hair silhouette framing face
      c.fillStyle = '#181516';
      c.beginPath();
      c.ellipse(w * 0.5, 210, 96, 148, 0, 0, Math.PI * 2);
      c.fill();
      c.fillRect(w * 0.5 - 94, 215, 188, 220);
      // Soft illuminated fashion face oval + neck
      const skin = c.createRadialGradient(w * 0.5, 195, 10, w * 0.5, 205, 86);
      skin.addColorStop(0, '#fff7f2');
      skin.addColorStop(0.7, '#f4dfd4');
      skin.addColorStop(1, '#dec0b2');
      c.fillStyle = skin;
      c.beginPath();
      c.ellipse(w * 0.5, 204, 62, 86, 0, 0, Math.PI * 2);
      c.fill();
      c.fillRect(w * 0.5 - 24, 276, 48, 62);
      // Subtle refined brows, eyes, crimson editorial lip accent
      c.fillStyle = '#231b19';
      c.fillRect(w * 0.5 - 38, 182, 22, 4);
      c.fillRect(w * 0.5 + 16, 182, 22, 4);
      c.beginPath(); c.ellipse(w * 0.5 - 27, 196, 8, 4.5, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(w * 0.5 + 27, 196, 8, 4.5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#b91c1c';
      c.beginPath();
      c.ellipse(w * 0.5, 246, 17, 7, 0, 0, Math.PI * 2);
      c.fill();
      // Iconic crimson Chanel N°5 / Rouge Allure bottle in bottom-right foreground
      c.fillStyle = '#991b1b';
      c.fillRect(154, 376, 68, 102);
      c.fillStyle = '#111111';
      c.fillRect(172, 352, 32, 24);
      c.fillStyle = '#ffffff';
      c.fillRect(166, 412, 44, 34);
      c.fillStyle = '#111111';
      c.font = '800 12px "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'center';
      c.fillText('CHANEL', 188, 434);
    }, { key: 'luxeg_chanel_hero_portrait' });
    const chanelHeroPortraitMat = new THREE.MeshStandardMaterial({
      map: chanelHeroPortraitTex,
      emissive: '#ffffff',
      emissiveMap: chanelHeroPortraitTex,
      emissiveIntensity: 0.82,
      roughness: 0.14
    });
    const chanelHeaderTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#09090b';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '800 66px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.fillText('C H A N E L', w * 0.5, h * 0.54);
    }, { key: 'luxeg_chanel_header' });
    const chanelHeaderMat = new THREE.MeshStandardMaterial({
      map: chanelHeaderTex,
      emissive: '#ffffff',
      emissiveMap: chanelHeaderTex,
      emissiveIntensity: 0.85,
      roughness: 0.18
    });
    const chanelMakeupTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#111114';
      c.fillRect(0, 0, w, h);
      // Illuminated Chanel lipstick & cosmetics gallery display wall
      for (let r = 0; r < 4; r++) {
        const ry = 28 + r * 54;
        c.fillStyle = '#fef3c7';
        c.fillRect(16, ry, w - 32, 8);
        const lipCols = ['#dc2626', '#991b1b', '#e11d48', '#f472b6', '#b45309', '#fb7185'];
        for (let k = 0; k < 7; k++) {
          c.fillStyle = '#18181b';
          c.fillRect(24 + k * 30, ry + 14, 16, 22);
          c.fillStyle = lipCols[(r + k) % lipCols.length];
          c.fillRect(27 + k * 30, ry + 8, 10, 10);
        }
      }
    }, { key: 'luxeg_chanel_makeup' });
    const chanelMakeupMat = new THREE.MeshStandardMaterial({
      map: chanelMakeupTex,
      emissive: '#ffe4c4',
      emissiveMap: chanelMakeupTex,
      emissiveIntensity: 0.62,
      roughness: 0.22
    });

    const chanelPav = new THREE.Group();
    chanelPav.position.set(93.2, gfY, 2.65);
    // Angled cleanly toward POV-27 (98.2, -1.8) so portrait, makeup bar & CHANEL header shine in left 28%!
    chanelPav.rotation.y = -0.38;
    const chShell = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.55, 2.55), glossBlackMat);
    chShell.position.set(0, 2.275, 0);
    // Glowing white 'CHANEL' header on BOTH front (-Z) and east (+X) faces!
    const chHdrZ = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.72), chanelHeaderMat);
    chHdrZ.rotation.y = Math.PI;
    chHdrZ.position.set(0, 4.12, -1.29);
    const chHdrX = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.68), chanelHeaderMat);
    chHdrX.rotation.y = Math.PI / 2;
    chHdrX.position.set(1.72, 4.12, 0);
    // Tall full-height backlit fashion editorial portrait lightbox on right-front corner facing POV-27!
    const chPortFrame = new THREE.Mesh(new THREE.BoxGeometry(1.56, 3.68, 0.16), glossBlackMat);
    chPortFrame.position.set(-0.78, 1.88, -1.32);
    const chPortLight = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 3.52), chanelHeroPortraitMat);
    chPortLight.rotation.y = Math.PI;
    chPortLight.position.set(-0.78, 1.88, -1.41);
    // Illuminated makeup display counter recessed on the left (+X) side of portrait
    const chMakeWall = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 2.85), chanelMakeupMat);
    chMakeWall.rotation.y = Math.PI;
    chMakeWall.position.set(0.85, 2.15, -1.29);
    const chCounter = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.92, 0.56), glossBlackMat);
    chCounter.position.set(0.85, 0.46, -1.52);
    const chCounterGlow = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.04, 0.50), warmLedMat);
    chCounterGlow.position.set(0.85, 0.94, -1.52);
    chanelPav.add(chShell, chHdrZ, chHdrX, chPortFrame, chPortLight, chMakeWall, chCounter, chCounterGlow);
    group.add(chanelPav);

    // 3. Cream-and-Glass Corner 'M&S / MARKS & SPENCER' Flagship Vitrines w/ Dressed Mannequins
    //    Immediately beyond Chanel along the same left sightline (x = 86.4 .. 91.6, z = 2.6 .. 5.8)
    const msFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#dfd8cc';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#334155';
      c.fillRect(14, 16, 118, h - 32);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 44px "Helvetica Neue", Arial, sans-serif';
      c.fillText('M&S', 73, h * 0.52);
      c.fillStyle = '#1e293b';
      c.font = '700 32px "Montserrat", Arial, sans-serif';
      c.fillText('MARKS & SPENCER', 320, h * 0.52, 340);
    }, { key: 'luxeg_ms_fascia' });
    const msFasciaMat = new THREE.MeshStandardMaterial({
      map: msFasciaTex,
      emissive: '#ffffff',
      emissiveMap: msFasciaTex,
      emissiveIntensity: 0.35,
      roughness: 0.28
    });
    const msBackTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#fffdf9');
      g.addColorStop(0.65, '#f2ebe0');
      g.addColorStop(1, '#dfd5c5');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(180,148,78,0.18)';
      for (let x = 24; x < w; x += 96) c.fillRect(x, 18, 4, h - 36);
    }, { key: 'luxeg_ms_back' });
    const msBackMat = new THREE.MeshStandardMaterial({
      map: msBackTex,
      emissive: '#fffbeb',
      emissiveMap: msBackTex,
      emissiveIntensity: 0.55,
      roughness: 0.40
    });

    const msGroup = new THREE.Group();
    msGroup.position.set(87.8, gfY, 3.85);
    msGroup.rotation.y = -0.14;
    const msW = 5.4;
    const msTop = new THREE.Mesh(
      new THREE.BoxGeometry(msW, 0.88, 2.35),
      [creamLimestoneMat, creamLimestoneMat, creamLimestoneMat, creamLimestoneMat, creamLimestoneMat, msFasciaMat]
    );
    msTop.position.set(0, 4.08, 0);
    const msBackW = new THREE.Mesh(new THREE.BoxGeometry(msW, 3.65, 0.24), msBackMat);
    msBackW.position.set(0, 1.825, 0.92);
    const msFloorPad = new THREE.Mesh(new THREE.BoxGeometry(msW, 0.24, 2.30), creamLimestoneMat);
    msFloorPad.position.set(0, 0.12, 0);
    const msGlassF = new THREE.Mesh(new THREE.PlaneGeometry(msW - 0.3, 3.45), glassVitrineMat);
    msGlassF.rotation.y = Math.PI;
    msGlassF.position.set(0, 1.92, -1.16);
    msGroup.add(msTop, msBackW, msFloorPad, msGlassF);
    for (const px of [-msW * 0.5 + 0.14, 0, msW * 0.5 - 0.14]) {
      const mPil = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.68, 0.24), creamLimestoneMat);
      mPil.position.set(px, 1.84, -1.10);
      msGroup.add(mPil);
    }
    // 4 Sculpted Dressed Fashion Mannequins on warm travertine plinths inside M&S glass vitrines
    const dressCols = ['#1e293b', '#d6b49c', '#f8fafc', '#881337'];
    for (let mi = 0; mi < 4; mi++) {
      const mx = -1.95 + mi * 1.30;
      const dressMat = new THREE.MeshStandardMaterial({ color: dressCols[mi], roughness: 0.65 });
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.24, 14), creamLimestoneMat);
      plinth.position.set(mx, 0.36, -0.18);
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.25, 0.92, 10), dressMat);
      skirt.position.set(mx, 0.94, -0.18);
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.58, 10), dressMat);
      torso.position.set(mx, 1.66, -0.18);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), creamLimestoneMat);
      head.position.set(mx, 2.08, -0.18);
      msGroup.add(plinth, skirt, torso, head);
    }
    group.add(msGroup);

    // 4. Crisp Glowing Green Malaysian 'KELUAR' Exit Sign above Chanel / M&S gallery soffit
    const keluarTex = makeCanvasTex(THREE, 256, 96, (c, w, h) => {
      c.fillStyle = '#0c8b68';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d1fae5';
      c.lineWidth = 5;
      c.strokeRect(5, 5, w - 10, h - 10);
      c.fillStyle = '#ffffff';
      c.font = '800 46px "Inter", Arial, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('KELUAR', w * 0.5, h * 0.52);
    }, { key: 'luxeg_keluar_sign' });
    const keluarMat = new THREE.MeshBasicMaterial({ map: keluarTex });
    const keluarBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.28, 0.72),
      [keluarMat, keluarMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    keluarBox.position.set(91.4, gfY + 4.48, 1.55);
    addStatic(keluarBox);

    // 5. Luminous Brushed Champagne-Titanium Foreground Column w/ Twin Recessed Metallic-Gold Bands
    //    Framed center-right of POV-27 (91.4, -3.55) matching the exact real photo!
    const colX = 91.4;
    const colZ = -3.55;
    const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 5.10, 28), champTitaniumMat);
    colShaft.position.set(colX, gfY + 2.65, colZ);
    const colPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.64, 0.28, 28), creamLimestoneMat);
    colPlinth.position.set(colX, gfY + 0.14, colZ);
    const colCap = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.56, 0.22, 28), creamLimestoneMat);
    colCap.position.set(colX, gfY + 5.26, colZ);
    addStatic(colShaft); addStatic(colPlinth); addStatic(colCap);
    for (const bandY of [1.85, 3.65]) {
      const goldBand = new THREE.Mesh(new THREE.CylinderGeometry(0.556, 0.556, 0.08, 28), brushedGoldMat);
      goldBand.position.set(colX, gfY + bandY, colZ);
      addStatic(goldBand);
    }
  }

  // ==========================================================================
  // 2E. POV-32 HERO: GF OVAL 'PARKSON Elite 百盛' LUXURY COSMETICS PORTAL
  //     Double-bay backlit milk-white transom + champagne-gold cornice,
  //     champagne-taupe entry piers flanked by sparkling illuminated crystal
  //     glass-block pilasters, central vertical digital directory screen,
  //     and dazzling SK-II / DIOR / ARMANI luxury cosmetics beauty hall!
  //     (Cam: x=154.0, z=-10.5, yaw=-1.9915 looking +X/+Z toward x=173.0!)
  // ==========================================================================
  {
    const parkTaupeMat = new THREE.MeshStandardMaterial({
      color: '#bfb098',
      emissive: '#2d2519',
      emissiveIntensity: 0.38,
      roughness: 0.34,
      metalness: 0.32
    });
    const parkCorniceGoldMat = new THREE.MeshStandardMaterial({
      color: '#dfc072',
      emissive: '#3a2d12',
      emissiveIntensity: 0.28,
      roughness: 0.26,
      metalness: 0.62
    });
    const milkTransomMat = new THREE.MeshStandardMaterial({
      color: '#fffdf7',
      emissive: '#fff8e6',
      emissiveIntensity: 0.92,
      roughness: 0.22
    });

    // Sparkling Illuminated Crystal Glass-Block Pilaster Texture (Parkson Elite signature!)
    const crystalBlockTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#e8dfd0';
      c.fillRect(0, 0, w, h);
      const cell = 32;
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const g = c.createRadialGradient(x + cell * 0.5, y + cell * 0.5, 2, x + cell * 0.5, y + cell * 0.5, cell * 0.62);
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.45, '#fef9e7');
          g.addColorStop(0.80, '#d8ccb4');
          g.addColorStop(1, '#9c8b6e');
          c.fillStyle = g;
          c.fillRect(x + 2, y + 2, cell - 4, cell - 4);
          // Sparkling crystal diamond specular highlight inside each glass block
          c.fillStyle = 'rgba(255,255,255,0.92)';
          c.beginPath();
          c.moveTo(x + cell * 0.5, y + 5);
          c.lineTo(x + cell * 0.5 + 4, y + cell * 0.5);
          c.lineTo(x + cell * 0.5, y + cell - 5);
          c.lineTo(x + cell * 0.5 - 4, y + cell * 0.5);
          c.closePath();
          c.fill();
        }
      }
    }, { repeatX: 1, repeatY: 2, key: 'luxeg_parkson_crystal_blocks' });
    const crystalBlockMat = new THREE.MeshStandardMaterial({
      map: crystalBlockTex,
      emissive: '#fff8e1',
      emissiveMap: crystalBlockTex,
      emissiveIntensity: 0.88,
      roughness: 0.14,
      metalness: 0.28
    });

    // Double-bay 'PARKSON Elite 百盛' signage on luminous milk-white backlit transom
    const parkSignTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#fffcf4';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#d4af48';
      c.fillRect(0, 0, w, 8);
      c.fillRect(0, h - 6, w, 6);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#1c1814';
      c.font = '800 50px Georgia, serif';
      c.fillText('PARKSON', w * 0.34, h * 0.54);
      c.fillStyle = '#8b6a2b';
      c.font = 'italic 700 44px Georgia, serif';
      c.fillText('Elite', w * 0.67, h * 0.54);
      c.fillStyle = '#29221b';
      c.font = '700 38px "Noto Serif SC", serif';
      c.fillText('百盛', w * 0.87, h * 0.54);
    }, { key: 'luxeg_parkson_elite_transom' });
    const parkSignMat = new THREE.MeshStandardMaterial({
      map: parkSignTex,
      emissive: '#fff8e8',
      emissiveMap: parkSignTex,
      emissiveIntensity: 0.82,
      roughness: 0.18
    });

    // Central Pier Freestanding Vertical Digital Cosmetics Directory Screen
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
      const brands = ['SK-II', 'DIOR BEAUTÉ', 'GIORGIO ARMANI', 'ESTÉE LAUDER', 'LANCÔME', 'YSL BEAUTÉ', 'SHISEIDO'];
      c.font = '700 20px "Montserrat", sans-serif';
      brands.forEach((b, i) => {
        const by = 138 + i * 48;
        c.fillStyle = 'rgba(255,255,255,0.10)';
        c.fillRect(24, by - 18, w - 48, 34);
        c.fillStyle = i === 0 ? '#fca5a5' : '#ffffff';
        c.fillText(b, w * 0.5, by + 4);
      });
    }, { key: 'luxeg_parkson_digital_dir' });
    const parkDirMat = new THREE.MeshStandardMaterial({
      map: parkDirTex,
      emissive: '#ffffff',
      emissiveMap: parkDirTex,
      emissiveIntensity: 0.72,
      roughness: 0.15
    });

    // Helper: Luxury Cosmetics Counter Portrait Lightbox Texture (SK-II, DIOR, ARMANI)
    function makeBeautyCounterMat(brand, sub, bgHex, accentHex, bottleHex) {
      const tex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
        c.fillStyle = bgHex;
        c.fillRect(0, 0, w, h);
        // Illuminated editorial beauty portrait panel on left
        const pg = c.createRadialGradient(w * 0.34, h * 0.54, 10, w * 0.34, h * 0.54, 84);
        pg.addColorStop(0, '#fffaf5');
        pg.addColorStop(0.7, '#f4dcd0');
        pg.addColorStop(1, '#c9a99a');
        c.fillStyle = pg;
        c.fillRect(14, 58, 128, 182);
        c.fillStyle = '#291c18';
        c.beginPath(); c.ellipse(78, 134, 34, 46, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fdece2';
        c.beginPath(); c.ellipse(78, 138, 25, 35, 0, 0, Math.PI * 2); c.fill();
        // Luxury glowing skincare / perfume product display shelf on right
        c.fillStyle = '#fffdf8';
        c.fillRect(152, 58, 90, 182);
        for (let r = 0; r < 3; r++) {
          const ry = 104 + r * 50;
          c.fillStyle = accentHex;
          c.fillRect(158, ry, 78, 4);
          for (let k = 0; k < 3; k++) {
            c.fillStyle = bottleHex;
            c.fillRect(164 + k * 24, ry - 26, 14, 24);
          }
        }
        // Bold glowing brand header fascia across top
        c.fillStyle = bgHex;
        c.fillRect(0, 0, w, 52);
        c.fillStyle = accentHex;
        c.fillRect(0, 48, w, 4);
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '800 32px Georgia, serif';
        c.fillText(brand, w * 0.5, 24);
      }, { key: `luxeg_beauty_${brand}` });
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#fff8ec',
        emissiveMap: tex,
        emissiveIntensity: 0.78,
        roughness: 0.20
      });
    }

    const sk2Mat = makeBeautyCounterMat('SK-II', 'PITERA ESSENCE', '#7c1022', '#ef4444', '#b91c1c');
    const diorMat = makeBeautyCounterMat('DIOR', 'HAUTE BEAUTÉ', '#101216', '#d4af48', '#18181b');
    const armaniMat = makeBeautyCounterMat('ARMANI', 'BEAUTY', '#181012', '#dc2626', '#991b1b');

    const pxFront = 171.48; // Cleanly proud of mallArchitecture's 172.08 piers -> ZERO Z-fighting!

    // 1. Continuous Backlit Milk-White Transom Band & Champagne-Gold Top Cornice (z = -20.6 .. +12.6)
    const transomSpan = 33.2;
    const transomCZ = -4.0;
    const milkTransom = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.02, transomSpan), milkTransomMat);
    milkTransom.position.set(pxFront, gfY + 4.34, transomCZ);
    const goldCornice = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, transomSpan + 0.3), parkCorniceGoldMat);
    goldCornice.position.set(pxFront - 0.10, gfY + 4.94, transomCZ);
    const lowBronzeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, transomSpan + 0.1), brushedGoldMat);
    lowBronzeTrim.position.set(pxFront - 0.04, gfY + 3.82, transomCZ);
    addStatic(milkTransom); addStatic(goldCornice); addStatic(lowBronzeTrim);

    // Double-bay 'PARKSON Elite 百盛' signage centered over Left Bay (z=-14.2) & Main Right Bay (z=-4.0)
    for (const sz of [-14.2, -4.0, 6.4]) {
      const signFace = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 0.92), parkSignMat);
      signFace.rotation.y = -Math.PI / 2;
      signFace.position.set(pxFront - 0.18, gfY + 4.34, sz);
      addStatic(signFace);
    }

    // 2. Grand Champagne-Taupe Structural Entry Piers Flanked by Sparkling Illuminated Crystal Glass-Block Pilasters!
    const pierZs = [-18.9, -9.4, 1.4, 11.4];
    for (const pz of pierZs) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.76, 4.92, 1.56), parkTaupeMat);
      pier.position.set(pxFront, gfY + 2.46, pz);
      addStatic(pier);
      // Sparkling illuminated crystal glass-block vertical pilasters flanking BOTH sides of every pier!
      for (const dz of [-0.98, 0.98]) {
        const crystalPil = new THREE.Mesh(new THREE.BoxGeometry(0.46, 4.86, 0.44), crystalBlockMat);
        crystalPil.position.set(pxFront - 0.16, gfY + 2.43, pz + dz);
        addStatic(crystalPil);
      }
    }

    // 3. Flush Freestanding Vertical Digital Directory Screen on Central Pier (z = -9.4)
    const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.28, 0.96), glossBlackMat);
    dirFrame.position.set(pxFront - 0.46, gfY + 1.24, -9.4);
    const dirScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.98), parkDirMat);
    dirScreen.rotation.y = -Math.PI / 2;
    dirScreen.position.set(pxFront - 0.55, gfY + 1.32, -9.4);
    addStatic(dirFrame); addStatic(dirScreen);

    // 4. Bright Luxury Cosmetics Beauty Hall Interior (SK-II, DIOR, ARMANI portrait counters + skincare islands!)
    const hallFloor = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 31.0), glossWhiteMat);
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.set(174.1, gfY + 0.015, -4.0);
    const hallCeilGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 30.0), warmLedMat);
    hallCeilGlow.rotation.x = Math.PI / 2;
    hallCeilGlow.position.set(174.1, gfY + 3.92, -4.0);
    addStatic(hallFloor); addStatic(hallCeilGlow);

    const beautyBays = [
      { z: -15.6, w: 3.4, mat: armaniMat, baseMat: crimsonMat },
      { z: -12.0, w: 3.4, mat: diorMat, baseMat: glossBlackMat },
      { z: -6.8,  w: 3.4, mat: armaniMat, baseMat: crimsonMat },
      { z: -3.4,  w: 3.6, mat: sk2Mat, baseMat: crimsonMat },
      { z: -0.1,  w: 3.0, mat: diorMat, baseMat: glossBlackMat },
      { z:  5.8,  w: 3.8, mat: sk2Mat, baseMat: crimsonMat }
    ];
    for (const bb of beautyBays) {
      // Backlit beauty counter portrait wall
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(bb.w, 3.25), bb.mat);
      wall.rotation.y = -Math.PI / 2;
      wall.position.set(175.4, gfY + 1.82, bb.z);
      addStatic(wall);
      // Illuminated foreground cosmetics & skincare island showcase counter
      const islandBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.94, bb.w * 0.72), bb.baseMat);
      islandBase.position.set(173.25, gfY + 0.47, bb.z);
      const islandTop = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.06, bb.w * 0.76), glossWhiteMat);
      islandTop.position.set(173.25, gfY + 0.97, bb.z);
      const vitrine = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.46, bb.w * 0.56), glassVitrineMat);
      vitrine.position.set(173.25, gfY + 1.23, bb.z);
      const shelfGlow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, bb.w * 0.52), warmLedMat);
      shelfGlow.position.set(173.25, gfY + 1.02, bb.z);
      addStatic(islandBase); addStatic(islandTop); addStatic(vitrine); addStatic(shelfGlow);
    }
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

  // 2I. CHANEL GF (G330 North Wall — dynamically synced to live STORES position!): Tall Backlit N°5 Portrait Pilaster Lightbox
  {
    const g330 = Array.isArray(ctx.STORES)
      ? ctx.STORES.find((s) => s.floor === 1 && (s.lot === 'G330' || /\bCHANEL\b/i.test(s.name || '')))
      : null;
    const g330LeftX = g330 ? g330.x - g330.width * 0.5 + 1.05 : 71.25;
    const chanelPosterTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#f8f8f6';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#18181b';
      c.beginPath();
      c.ellipse(w * 0.5, 195, 76, 108, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#f4f4f2';
      c.beginPath();
      c.ellipse(w * 0.5, 200, 52, 74, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#b91c1c';
      c.fillRect(156, 396, 62, 86);
      c.fillStyle = '#ffffff';
      c.fillRect(168, 424, 38, 28);
      c.fillStyle = '#111111';
      c.font = '700 11px "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'center';
      c.fillText('N°5', 187, 442);
    });
    const chanelPosterMat = new THREE.MeshStandardMaterial({
      map: chanelPosterTex,
      emissive: '#ffffff',
      emissiveMap: chanelPosterTex,
      emissiveIntensity: 0.55,
      roughness: 0.18
    });
    const chanelFrame = new THREE.Mesh(new THREE.BoxGeometry(1.38, 3.65, 0.22), glossBlackMat);
    chanelFrame.position.set(g330LeftX, gfY + 1.85, -22.88);
    const chanelLight = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 3.35), chanelPosterMat);
    chanelLight.position.set(g330LeftX, gfY + 1.85, -22.76);
    addStatic(chanelFrame);
    addStatic(chanelLight);
  }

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
