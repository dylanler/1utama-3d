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
  const glassVitrineMat = new THREE.MeshPhysicalMaterial({
    color: '#e8f1f8',
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.65,
    transparent: true,
    opacity: 0.38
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
  // Placed cleanly clear of KELUAR at x=79.6!
  for (const [sx, sz] of [[86.5, 15.2], [96.0, -15.2]]) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.80, 0.10),
      [brushedGoldMat, brushedGoldMat, brushedGoldMat, brushedGoldMat, luxeSignMat, luxeSignMat]
    );
    board.position.set(sx, gfY + 4.34, sz);
    addStatic(board);
    for (const dx of [-1.25, 1.25]) {
      const rod = new THREE.Mesh(signRodGeo, matteBlackMat);
      rod.position.set(sx + dx, gfY + 5.08, sz);
      addStatic(rod);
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

  // 2I. CHANEL GF (G330, x=109.06, z=-23.2, Frame 03): Tall Backlit N°5 Portrait Pilaster Lightbox
  const chanelPosterTex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    c.fillStyle = '#f8f8f6';
    c.fillRect(0, 0, w, h);
    // Minimalist monochrome editorial portrait silhouette + crimson N°5 bottle
    c.fillStyle = '#18181b';
    c.beginPath();
    c.ellipse(w * 0.5, 195, 76, 108, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f4f4f2';
    c.beginPath();
    c.ellipse(w * 0.5, 200, 52, 74, 0, 0, Math.PI * 2);
    c.fill();
    // Red Chanel bottle at bottom right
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
  chanelFrame.position.set(104.2, gfY + 1.85, -22.88);
  const chanelLight = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 3.35), chanelPosterMat);
  chanelLight.position.set(104.2, gfY + 1.85, -22.76);
  addStatic(chanelFrame);
  addStatic(chanelLight);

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
