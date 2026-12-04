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

  // 2B. LUXE G Brushed Champagne-Bronze/Taupe Hanging Sign Inside Thin Matte-Black Housing (Phase 4 #277/#299!)
  //     Crisp drawn Toilet & Lift pictograms (instead of "(WC)"), dark directional arrows, warm brushed bronze grain!
  const luxeSignTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#a89678');
    g.addColorStop(0.5, '#948164');
    g.addColorStop(1, '#7f6d52');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    // Subtle horizontal brushed-metal hairline sheen
    c.fillStyle = 'rgba(255,255,255,0.035)';
    for (let y = 12; y < h - 12; y += 3) c.fillRect(10, y, w - 20, 1);

    // Thin matte-black outer housing bezel
    c.strokeStyle = '#18181b';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
    // Subtle dark vertical divider after LUXE G badge
    c.fillStyle = 'rgba(28, 25, 23, 0.40)';
    c.fillRect(106, 15, 2, h - 30);

    // Left dark-charcoal thin serif 'LUXE' + tall thin 'G'
    c.fillStyle = '#1f1c18';
    c.font = '400 17px Georgia, "Times New Roman", serif';
    c.textAlign = 'center';
    c.fillText('L U X E', 56, 36);
    c.font = '300 62px Georgia, "Times New Roman", serif';
    c.fillText('G', 56, 95);

    // Helper: crisp dark directional arrow
    const drawArrow = (x, y, dir) => {
      c.save();
      c.strokeStyle = '#1e1b18';
      c.fillStyle = '#1e1b18';
      c.lineWidth = 2.4;
      c.beginPath();
      if (dir === 'left') {
        c.moveTo(x + 12, y); c.lineTo(x, y);
        c.moveTo(x + 5, y - 4.5); c.lineTo(x, y); c.lineTo(x + 5, y + 4.5);
      } else if (dir === 'up') {
        c.moveTo(x + 6, y + 6); c.lineTo(x + 6, y - 6);
        c.moveTo(x + 1.5, y - 1); c.lineTo(x + 6, y - 6); c.lineTo(x + 10.5, y - 1);
      } else {
        c.moveTo(x, y); c.lineTo(x + 12, y);
        c.moveTo(x + 7, y - 4.5); c.lineTo(x + 12, y); c.lineTo(x + 7, y + 4.5);
      }
      c.stroke();
      c.restore();
    };
    // Helper: crisp Toilet (M/F) icon badge & Lift icon badge
    const drawToiletIcon = (x, y) => {
      c.fillStyle = '#1e1b18';
      c.fillRect(x, y - 9, 20, 18);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(x + 6, y - 4.5, 1.8, 0, Math.PI * 2); c.fill();
      c.fillRect(x + 4.2, y - 2, 3.6, 8);
      c.beginPath(); c.arc(x + 14, y - 4.5, 1.8, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(x + 14, y - 2); c.lineTo(x + 17, y + 4); c.lineTo(x + 11, y + 4); c.closePath(); c.fill();
      c.fillRect(x + 13, y + 4, 2, 2.5);
    };
    const drawLiftIcon = (x, y) => {
      c.fillStyle = '#1e1b18';
      c.fillRect(x, y - 9, 20, 18);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.4;
      c.strokeRect(x + 3, y - 5, 14, 11);
      c.fillStyle = '#ffffff';
      c.fillRect(x + 6, y - 2, 3, 6);
      c.fillRect(x + 11, y - 2, 3, 6);
    };

    // Row 1: ← [Toilet] Toilet   [Lift] Lift
    drawArrow(120, 31, 'left');
    drawToiletIcon(142, 31);
    c.fillStyle = '#ffffff';
    c.font = '600 15px "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('Toilet', 168, 32);
    drawLiftIcon(248, 31);
    c.fillStyle = '#ffffff';
    c.fillText('Lift', 274, 32);

    // Row 2: ↑ Valet Parking   Main Entrance   Central Park
    drawArrow(120, 66, 'up');
    c.fillStyle = '#ffffff';
    c.fillText('Valet Parking     Main Entrance     Central Park', 142, 67, w - 158);

    // Row 3: → Taxi Stand   E-Hailing Lounge
    drawArrow(120, 100, 'right');
    c.fillStyle = '#ffffff';
    c.fillText('Taxi Stand        E-Hailing Lounge', 142, 101, w - 158);

    // Glowing cool-white/ice-blue horizontal row dividers
    c.fillStyle = 'rgba(219, 240, 255, 0.88)';
    c.fillRect(118, 48, w - 134, 1.8);
    c.fillRect(118, 83, w - 134, 1.8);
  }, { key: 'luxeg_champagne_taupe_sign_v3' });
  const luxeSignMat = new THREE.MeshStandardMaterial({
    map: luxeSignTex,
    emissive: '#e8eef5',
    emissiveMap: luxeSignTex,
    emissiveIntensity: 0.24,
    roughness: 0.30,
    metalness: 0.30
  });
  const signRodGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.92, 8);
  // Placed at z=12.6 (4.0m ahead of POV-26's updated z=8.6 camera -> exact photo proportion!) + North LUXE G at (96,-15.2)
  for (const [sx, sz] of [[79.5, 12.6], [96.0, -15.2]]) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.35, 0.80, 0.08),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, luxeSignMat, luxeSignMat]
    );
    board.position.set(sx, gfY + 4.36, sz);
    addStatic(board);
    for (const dx of [-1.30, 1.30]) {
      const rod = new THREE.Mesh(signRodGeo, matteBlackMat);
      rod.position.set(sx + dx, gfY + 5.06, sz);
      addStatic(rod);
    }
  }

  // ==========================================================================
  // 2C. POV-26 HERO (Phase 4 Photo-Matched AAA Convergence — #277 / #299):
  //     GF LUXE G Valet Hall (cam: x=79.5, z=8.6, pitch=0.10):
  //     - Extended MICHAEL KORS (left) & COACH (right) boutiques (z=9.0..20.15) w/ backlit fashion
  //       editorial lightboxes, dressed sculpted mannequins & beveled leather handbags (ZERO cube-on-plank!)
  //     - Sculpted white floating ceiling islands w/ warm amber perimeter cove halos & discrete metallic
  //       rectangular linear AC slot diffuser grilles (ZERO continuous dark ceiling trenches!)
  //     - Glossy bronze-framed Valet doors at z=20.15 opening onto sunlit 3D Porte-Cochère (z=20.22..22.80)
  //       w/ grounded sculpted PBR sedans & multi-layered alpha-leaf tropical trees — 100% SEALING OFF
  //       mallArchitecture's z=22.89..25.14 legacy Valet vestibule & floating 2D car cabin!
  // ==========================================================================
  {
    const bronzeDoorMat = new THREE.MeshStandardMaterial({ color: '#463829', roughness: 0.24, metalness: 0.80 });
    const warmStoneGreigeMat = new THREE.MeshStandardMaterial({ color: '#cfc6b6', roughness: 0.36, metalness: 0.06 });
    const warmIvoryIntMat = new THREE.MeshStandardMaterial({ color: '#f3eee5', roughness: 0.38, metalness: 0.04 });
    const coachOakIntMat = new THREE.MeshStandardMaterial({ color: '#5c4028', roughness: 0.44, metalness: 0.08 });
    const warmAmberCoveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.48, 1.24, 0.82),
      toneMapped: false
    });
    const pinSpotMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.55, 1.48, 1.32),
      toneMapped: false
    });
    const clearPortalGlassMat = new THREE.MeshStandardMaterial({
      color: '#e8f4fc',
      roughness: 0.06,
      metalness: 0.22,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    const warmGoldBacklitMat = new THREE.MeshStandardMaterial({
      color: '#f8de96',
      emissive: '#ebba4f',
      emissiveIntensity: 0.82,
      roughness: 0.24
    });

    // Soft Warm Amber Ceiling Cove Glow Halo Texture (additive-like perimeter bleed around floating islands!)
    const coveGlowTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const gr = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.50);
      gr.addColorStop(0, 'rgba(255, 224, 162, 0.52)');
      gr.addColorStop(0.55, 'rgba(255, 210, 130, 0.24)');
      gr.addColorStop(1, 'rgba(255, 200, 120, 0)');
      c.fillStyle = gr;
      c.fillRect(0, 0, w, h);
    }, { key: 'luxeg_island_cove_halo' });
    const coveHaloMat = new THREE.MeshBasicMaterial({
      map: coveGlowTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    // Discrete Rectangular Metallic Linear AC Slot Diffuser Grille Texture (replaces continuous dark trenches!)
    const acGrilleTex = makeCanvasTex(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#c8cfd6';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#94a3b8';
      c.lineWidth = 6;
      c.strokeRect(3, 3, w - 6, h - 6);
      // 3 crisp recessed dark linear slot vanes inside brushed aluminum diffuser bezel
      c.fillStyle = '#1e242b';
      for (const sx of [24, 54, 84]) c.fillRect(sx, 14, 16, h - 28);
      c.fillStyle = '#cbd5e1';
      for (const sx of [31, 61, 91]) c.fillRect(sx, 16, 2.5, h - 32);
    }, { key: 'luxeg_linear_ac_diffuser' });
    const acGrilleMat = new THREE.MeshStandardMaterial({
      map: acGrilleTex,
      roughness: 0.32,
      metalness: 0.68
    });

    // 1. 3 Sculpted Matte-White Floating Plaster Ceiling Islands w/ Warm Amber Perimeter Cove Halos,
    //    Recessed 3-Lamp Pin-Spot Clusters & Symmetric Discrete Metallic Linear AC Diffuser Grilles!
    const islandGeo = new THREE.BoxGeometry(5.35, 0.22, 3.05);
    const coveRimXGeo = new THREE.BoxGeometry(5.46, 0.045, 0.06);
    const coveRimZGeo = new THREE.BoxGeometry(0.06, 0.045, 3.16);
    const coveHaloGeo = new THREE.PlaneGeometry(6.7, 4.3);
    const clusterHousingGeo = new THREE.BoxGeometry(0.42, 0.024, 0.12);
    const pinLensGeo = new THREE.CircleGeometry(0.036, 8);
    const acGrilleGeo = new THREE.PlaneGeometry(0.24, 1.38);

    // Continuous stepped white luxury side soffits + warm amber inner uplight coves + 4 discrete AC grilles per side
    for (const sx of [75.40, 83.60]) {
      const sideSoffit = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.14, 13.6), matteWhiteMat);
      sideSoffit.position.set(sx, gfY + 5.34, 14.0);
      addStatic(sideSoffit);
      // Warm amber recessed uplight cove lip tucked along inner stepped edge facing hall centerline
      const sideCove = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 13.2), warmAmberCoveMat);
      sideCove.position.set(sx + (sx < 79.5 ? 1.02 : -1.02), gfY + 5.32, 14.0);
      addStatic(sideCove);
      // 4 Symmetric discrete rectangular metallic linear AC slot diffuser grilles recessed into each white side soffit
      for (const gz of [10.4, 13.3, 16.2, 18.9]) {
        const grille = new THREE.Mesh(acGrilleGeo, acGrilleMat);
        grille.rotation.x = Math.PI / 2;
        grille.position.set(sx + (sx < 79.5 ? 0.52 : -0.52), gfY + 5.262, gz);
        addStatic(grille);
      }
    }

    for (const iz of [11.6, 15.4, 19.0]) {
      const island = new THREE.Mesh(islandGeo, matteWhiteMat);
      island.position.set(79.5, gfY + 5.18, iz);
      addStatic(island);
      // Soft warm amber perimeter halo cast onto upper ceiling plenum around every floating island
      const halo = new THREE.Mesh(coveHaloGeo, coveHaloMat);
      halo.rotation.x = Math.PI / 2;
      halo.position.set(79.5, gfY + 5.37, iz);
      addStatic(halo);
      for (const dz of [-1.54, 1.54]) {
        const cX = new THREE.Mesh(coveRimXGeo, warmAmberCoveMat);
        cX.position.set(79.5, gfY + 5.31, iz + dz);
        addStatic(cX);
      }
      for (const dx of [-2.70, 2.70]) {
        const cZ = new THREE.Mesh(coveRimZGeo, warmAmberCoveMat);
        cZ.position.set(79.5 + dx, gfY + 5.31, iz);
        addStatic(cZ);
      }
      // 4 Recessed matte-black 3-lamp pin-spot clusters on underside of each floating white island
      for (const px of [-1.78, 1.78]) {
        for (const pz of [-0.95, 0.95]) {
          const housing = new THREE.Mesh(clusterHousingGeo, matteBlackMat);
          housing.position.set(79.5 + px, gfY + 5.065, iz + pz);
          addStatic(housing);
          for (const lx of [-0.13, 0, 0.13]) {
            const lens = new THREE.Mesh(pinLensGeo, pinSpotMat);
            lens.rotation.x = Math.PI / 2;
            lens.position.set(79.5 + px + lx, gfY + 5.052, iz + pz);
            addStatic(lens);
          }
        }
      }
    }

    // Shared Helper: Backlit Luxury Fashion Editorial Portrait Lightbox Texture (for MK & Coach vitrines!)
    function makeEditorialLightboxMat(key, bgTop, bgBot, accent, brandLabel, subLabel) {
      const tex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, bgTop);
        g.addColorStop(1, bgBot);
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        // Soft luxury studio key-light vignette
        const rad = c.createRadialGradient(w * 0.5, h * 0.34, 18, w * 0.5, h * 0.38, w * 0.72);
        rad.addColorStop(0, 'rgba(255,252,246,0.55)');
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = rad;
        c.fillRect(0, 0, w, h);
        // Elegant editorial fashion runway silhouette (head, sculpted shoulders, tailored trench coat, handbag)
        c.fillStyle = accent;
        c.beginPath(); c.ellipse(w * 0.50, 128, 22, 28, 0, 0, Math.PI * 2); c.fill();
        c.fillRect(w * 0.46, 154, w * 0.08, 18);
        c.beginPath();
        c.moveTo(w * 0.30, 178);
        c.quadraticCurveTo(w * 0.50, 166, w * 0.70, 178);
        c.lineTo(w * 0.76, 398);
        c.lineTo(w * 0.24, 398);
        c.closePath();
        c.fill();
        // Tailored lapel highlight & sculptural luxury handbag accent at hip
        c.fillStyle = 'rgba(255,255,255,0.22)';
        c.beginPath(); c.moveTo(w * 0.50, 176); c.lineTo(w * 0.42, 232); c.lineTo(w * 0.58, 232); c.closePath(); c.fill();
        c.fillStyle = '#9a6434';
        c.fillRect(w * 0.62, 292, 42, 34);
        c.strokeStyle = '#e5c46b';
        c.lineWidth = 3;
        c.strokeRect(w * 0.62, 292, 42, 34);
        // Clean editorial brand typography at bottom margin
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.font = '700 22px Georgia, serif';
        c.fillText(brandLabel, w * 0.5, 446, w - 28);
        c.fillStyle = 'rgba(255,255,255,0.78)';
        c.font = '500 12px "Helvetica Neue", Arial, sans-serif';
        c.fillText(subLabel, w * 0.5, 474, w - 28);
      }, { key });
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#fff9ef',
        emissiveMap: tex,
        emissiveIntensity: 0.72,
        roughness: 0.22
      });
    }

    const mkEditMatA = makeEditorialLightboxMat('luxeg_mk_edit_a', '#e6dfd4', '#b9ad9b', '#272320', 'MICHAEL KORS', 'SPRING / SUMMER COLLECTION');
    const mkEditMatB = makeEditorialLightboxMat('luxeg_mk_edit_b', '#dcd8d2', '#9f988e', '#1c1917', 'MICHAEL KORS', 'JET SET LUXURY');
    const coachEditMatA = makeEditorialLightboxMat('luxeg_coach_edit_a', '#4a3525', '#1f1610', '#d6b48a', 'COACH', 'NEW YORK • TABBY');
    const coachEditMatB = makeEditorialLightboxMat('luxeg_coach_edit_b', '#2c241e', '#14100d', '#e8d5bc', 'COACH', 'EST. 1941');

    // Shared Helper: Sculpted Dressed Fashion Mannequin & Beveled Designer Handbag w/ Curved Brass Handle!
    const manSkinMat = new THREE.MeshStandardMaterial({ color: '#ece7df', roughness: 0.42 });
    const manHeadGeo = new THREE.SphereGeometry(0.105, 10, 8);
    const manNeckGeo = new THREE.CylinderGeometry(0.045, 0.052, 0.12, 8);
    const manTorsoGeo = new THREE.CylinderGeometry(0.17, 0.13, 0.52, 12);
    const manSkirtGeo = new THREE.CylinderGeometry(0.14, 0.23, 0.68, 12);
    const manLegGeo = new THREE.CylinderGeometry(0.048, 0.036, 0.56, 8);
    function addDressedMannequin(x, yBase, z, outfitMat, faceRotY) {
      const mg = new THREE.Group();
      mg.position.set(x, yBase, z);
      mg.rotation.y = faceRotY;
      const legL = new THREE.Mesh(manLegGeo, manSkinMat); legL.position.set(-0.07, 0.28, 0);
      const legR = new THREE.Mesh(manLegGeo, manSkinMat); legR.position.set(0.07, 0.28, 0);
      const skirt = new THREE.Mesh(manSkirtGeo, outfitMat); skirt.position.set(0, 0.84, 0);
      const torso = new THREE.Mesh(manTorsoGeo, outfitMat); torso.position.set(0, 1.38, 0);
      const neck = new THREE.Mesh(manNeckGeo, manSkinMat); neck.position.set(0, 1.68, 0);
      const head = new THREE.Mesh(manHeadGeo, manSkinMat); head.position.set(0, 1.82, 0);
      mg.add(legL, legR, skirt, torso, neck, head);
      group.add(mg);
    }

    const bagBodyGeo = new THREE.BoxGeometry(0.14, 0.21, 0.30);
    const bagFlapGeo = new THREE.BoxGeometry(0.155, 0.09, 0.31);
    const bagHandleGeo = new THREE.TorusGeometry(0.075, 0.014, 6, 12, Math.PI);
    const bagClaspGeo = new THREE.BoxGeometry(0.025, 0.036, 0.048);
    function addDesignerHandbag(x, y, z, leatherMat, facingXSign) {
      const body = new THREE.Mesh(bagBodyGeo, leatherMat);
      body.position.set(x, y + 0.105, z);
      const flap = new THREE.Mesh(bagFlapGeo, leatherMat);
      flap.position.set(x, y + 0.175, z);
      const handle = new THREE.Mesh(bagHandleGeo, brushedGoldMat);
      handle.rotation.y = Math.PI / 2;
      handle.position.set(x, y + 0.21, z);
      const clasp = new THREE.Mesh(bagClaspGeo, brushedGoldMat);
      clasp.position.set(x + facingXSign * 0.082, y + 0.135, z);
      addStatic(body); addStatic(flap); addStatic(handle); addStatic(clasp);
    }

    const leatherMats = [
      new THREE.MeshStandardMaterial({ color: '#8a522a', roughness: 0.36, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#1b1817', roughness: 0.28, metalness: 0.12 }),
      new THREE.MeshStandardMaterial({ color: '#d8c2a6', roughness: 0.42, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#5c1f24', roughness: 0.34, metalness: 0.10 })
    ];
    const mkOutfitMats = [
      new THREE.MeshStandardMaterial({ color: '#f5efe6', roughness: 0.56 }),
      new THREE.MeshStandardMaterial({ color: '#1e242b', roughness: 0.48 }),
      new THREE.MeshStandardMaterial({ color: '#b48a5a', roughness: 0.52 })
    ];
    const coachOutfitMats = [
      new THREE.MeshStandardMaterial({ color: '#a67449', roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: '#211c19', roughness: 0.44 }),
      new THREE.MeshStandardMaterial({ color: '#d4c3aa', roughness: 0.54 })
    ];

    // Boutique corridor span: z = 9.0 .. 20.15 (11.15m long — starts cleanly outside POV-26 z=8.6 frustum -> ZERO giant raw end-cap walls!)
    const hallZStart = 9.0;
    const hallZEnd = 20.15;
    const hallLen = hallZEnd - hallZStart; // 11.15m
    const hallMidZ = (hallZStart + hallZEnd) * 0.5; // 14.575

    // 2. LEFT WALL (x = 84.36, facing -X): High-Contrast Cool-White Backlit 'MICHAEL KORS' on Warm Stone-Greige Fascia
    //    w/ Reflective Glass Vitrine, Backlit Fashion Editorial Lightboxes, Dressed Mannequins & Beveled Handbags!
    const mkFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#cfc5b4');
      g.addColorStop(0.5, '#c2b7a4');
      g.addColorStop(1, '#b5a894');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#c8a654';
      c.fillRect(0, h - 5, w, 5);
      // High-contrast crisp cool-white glowing backlit MICHAEL KORS channel letters
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 40px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.shadowColor = 'rgba(20, 18, 16, 0.72)';
      c.shadowBlur = 7;
      c.shadowOffsetY = 3;
      c.fillStyle = '#ffffff';
      c.fillText('M I C H A E L   K O R S', w * 0.5, h * 0.50, w - 42);
      c.shadowBlur = 0;
    }, { key: 'luxeg_mk_fascia_v3' });
    const mkFasciaMat = new THREE.MeshStandardMaterial({
      map: mkFasciaTex,
      emissive: '#f4f8ff',
      emissiveMap: mkFasciaTex,
      emissiveIntensity: 0.72,
      roughness: 0.28
    });

    const mkFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.96, hallLen),
      [warmStoneGreigeMat, mkFasciaMat, warmStoneGreigeMat, warmStoneGreigeMat, warmStoneGreigeMat, warmStoneGreigeMat]
    );
    mkFascia.position.set(84.36, gfY + 4.02, hallMidZ);
    addStatic(mkFascia);
    // Flanking end piers strictly at far ends (z=9.15 & z=20.00 -> ZERO clipping of logo or camera edges!)
    for (const pz of [hallZStart + 0.15, hallZEnd - 0.15]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.40, 4.55, 0.36), warmStoneGreigeMat);
      pier.position.set(84.45, gfY + 2.275, pz);
      addStatic(pier);
    }
    const mkBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.55, hallLen + 0.4), warmIvoryIntMat);
    mkBackWall.position.set(86.22, gfY + 2.275, hallMidZ);
    const mkCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.92, hallLen - 0.3), warmAmberCoveMat);
    mkCeilWash.rotation.x = Math.PI / 2;
    mkCeilWash.position.set(85.22, gfY + 3.52, hallMidZ);
    const mkGlass = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.36, 3.50), clearPortalGlassMat);
    mkGlass.rotation.y = -Math.PI / 2;
    mkGlass.position.set(84.28, gfY + 1.78, hallMidZ);
    const mkBase = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.20, hallLen), warmStoneGreigeMat);
    mkBase.position.set(85.20, gfY + 0.10, hallMidZ);
    // Clean interior end-wall sealing far back of MK boutique at z=hallZEnd so zero legacy wall leaks behind!
    const mkFarEnd = new THREE.Mesh(new THREE.BoxGeometry(2.10, 4.55, 0.20), warmIvoryIntMat);
    mkFarEnd.position.set(85.30, gfY + 2.275, hallZEnd + 0.05);
    addStatic(mkBackWall); addStatic(mkCeilWash); addStatic(mkGlass); addStatic(mkBase); addStatic(mkFarEnd);
    for (const mz of [12.7, 16.5]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.52, 0.055), bronzeDoorMat);
      mul.position.set(84.26, gfY + 1.78, mz);
      addStatic(mul);
    }
    // Tall backlit MK editorial fashion portrait lightboxes inside left boutique
    for (const [lz, mat] of [[11.0, mkEditMatA], [18.35, mkEditMatB]]) {
      const lbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.75, 1.52), brushedGoldMat);
      lbFrame.position.set(86.02, gfY + 1.82, lz);
      const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 2.65), mat);
      lbFace.rotation.y = -Math.PI / 2;
      lbFace.position.set(85.95, gfY + 1.82, lz);
      addStatic(lbFrame); addStatic(lbFace);
    }
    // Recessed backlit brass-trimmed MK handbag display alcove (center bay z=14.6) w/ beveled designer handbags
    const mkNicheBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.65, 2.55), warmLedMat);
    mkNicheBack.position.set(86.06, gfY + 1.78, 14.6);
    addStatic(mkNicheBack);
    for (let sh = 0; sh < 3; sh++) {
      const sy = gfY + 0.92 + sh * 0.68;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 2.35), brushedGoldMat);
      shelf.position.set(85.82, sy, 14.6);
      addStatic(shelf);
      for (let b = -1; b <= 1; b++) {
        addDesignerHandbag(85.78, sy + 0.02, 14.6 + b * 0.72, leatherMats[(sh + b + 4) % 4], -1);
      }
    }
    // 3 Dressed sculpted MK fashion mannequins on lit white marble risers + foreground handbag pedestals
    const mkManZs = [11.3, 14.6, 17.9];
    for (let mi = 0; mi < mkManZs.length; mi++) {
      const mz = mkManZs[mi];
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.24, 16), glossWhiteMat);
      riser.position.set(84.88, gfY + 0.30, mz);
      addStatic(riser);
      addDressedMannequin(84.88, gfY + 0.42, mz, mkOutfitMats[mi], -Math.PI * 0.5 + (mi - 1) * 0.22);
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.78, 0.46), glossWhiteMat);
      ped.position.set(84.85, gfY + 0.58, mz + 0.76);
      addStatic(ped);
      addDesignerHandbag(84.85, gfY + 0.97, mz + 0.76, leatherMats[mi % 4], -1);
    }

    // 3. RIGHT WALL (x = 74.64, facing +X): Matte-Black 'COACH' Flagship w/ Sharp 3D Black-Mullion Gold Lattice,
    //    Backlit Fashion Lightboxes, Dressed Mannequins, Recessed Walnut Niches & Far-Right Vertical Coach Lightbox!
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
      emissiveIntensity: 0.76,
      roughness: 0.24
    });

    const coachFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.88, hallLen),
      [coachFasciaMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    coachFascia.position.set(74.64, gfY + 4.10, hallMidZ);
    addStatic(coachFascia);
    // Sharp 3D Black-Mullion Geometric Lattice over Soft Warm-Gold Backlit Transom
    const coachBacklitTransom = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.66, hallLen - 0.4), warmGoldBacklitMat);
    coachBacklitTransom.position.set(74.56, gfY + 3.32, hallMidZ);
    addStatic(coachBacklitTransom);
    for (const hy of [3.01, 3.32, 3.63]) {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, hallLen - 0.4), matteBlackMat);
      hBar.position.set(74.67, gfY + hy, hallMidZ);
      addStatic(hBar);
    }
    for (let li = 0; li <= 18; li++) {
      const lz = hallZStart + 0.2 + (li / 18) * (hallLen - 0.4);
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.66, 0.045), matteBlackMat);
      vBar.position.set(74.67, gfY + 3.32, lz);
      addStatic(vBar);
    }
    for (const pz of [hallZStart + 0.15, hallZEnd - 0.15]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.40, 4.55, 0.36), matteBlackMat);
      pier.position.set(74.55, gfY + 2.275, pz);
      addStatic(pier);
    }
    const coachBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.55, hallLen + 0.4), coachOakIntMat);
    coachBackWall.position.set(72.78, gfY + 2.275, hallMidZ);
    const coachCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.92, hallLen - 0.3), warmAmberCoveMat);
    coachCeilWash.rotation.x = Math.PI / 2;
    coachCeilWash.position.set(73.78, gfY + 2.98, hallMidZ);
    const coachGlass = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.36, 2.95), clearPortalGlassMat);
    coachGlass.rotation.y = Math.PI / 2;
    coachGlass.position.set(74.72, gfY + 1.50, hallMidZ);
    const coachBase = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.20, hallLen), matteBlackMat);
    coachBase.position.set(73.80, gfY + 0.10, hallMidZ);
    const coachFarEnd = new THREE.Mesh(new THREE.BoxGeometry(2.10, 4.55, 0.20), coachOakIntMat);
    coachFarEnd.position.set(73.70, gfY + 2.275, hallZEnd + 0.05);
    addStatic(coachBackWall); addStatic(coachCeilWash); addStatic(coachGlass); addStatic(coachBase); addStatic(coachFarEnd);
    for (const mz of [12.7, 16.5]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.96, 0.055), matteBlackMat);
      mul.position.set(74.74, gfY + 1.50, mz);
      addStatic(mul);
    }
    // Tall backlit Coach editorial fashion lightboxes + vertical Coach lightbox near far-right Valet end wall!
    for (const [lz, mat] of [[11.0, coachEditMatA], [18.35, coachEditMatB]]) {
      const lbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.45, 1.48), brushedGoldMat);
      lbFrame.position.set(72.98, gfY + 1.56, lz);
      const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 2.35), mat);
      lbFace.rotation.y = Math.PI / 2;
      lbFace.position.set(73.05, gfY + 1.56, lz);
      addStatic(lbFrame); addStatic(lbFace);
    }
    // Far-right vertical glowing Coach column lightbox flanking the right Valet door corner (matches real photo!)
    const coachCornerLb = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.48, 0.88), matteBlackMat);
    coachCornerLb.position.set(74.78, gfY + 1.56, hallZEnd - 0.65);
    const coachCornerFace = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 2.34), coachEditMatB);
    coachCornerFace.rotation.y = Math.PI;
    coachCornerFace.position.set(75.08, gfY + 1.56, hallZEnd - 0.12);
    const coachCornerFrame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.44, 0.08), matteBlackMat);
    coachCornerFrame.position.set(75.08, gfY + 1.56, hallZEnd - 0.07);
    addStatic(coachCornerLb); addStatic(coachCornerFace); addStatic(coachCornerFrame);

    // Recessed backlit warm-gold Coach handbag niche (center bay z=14.6) + dressed Coach mannequins & beveled bags
    const coachNicheBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.45, 2.55), warmGoldBacklitMat);
    coachNicheBack.position.set(72.94, gfY + 1.55, 14.6);
    addStatic(coachNicheBack);
    for (let sh = 0; sh < 3; sh++) {
      const sy = gfY + 0.82 + sh * 0.62;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 2.35), darkTimberMat);
      shelf.position.set(73.18, sy, 14.6);
      addStatic(shelf);
      for (let b = -1; b <= 1; b++) {
        addDesignerHandbag(73.22, sy + 0.02, 14.6 + b * 0.72, leatherMats[(sh + b + 5) % 4], 1);
      }
    }
    for (let mi = 0; mi < mkManZs.length; mi++) {
      const mz = mkManZs[mi];
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.24, 16), darkTimberMat);
      riser.position.set(74.12, gfY + 0.30, mz);
      addStatic(riser);
      addDressedMannequin(74.12, gfY + 0.42, mz, coachOutfitMats[mi], Math.PI * 0.5 - (mi - 1) * 0.22);
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.76, 0.46), darkTimberMat);
      ped.position.set(74.15, gfY + 0.56, mz + 0.76);
      addStatic(ped);
      addDesignerHandbag(74.15, gfY + 0.94, mz + 0.76, leatherMats[(mi + 1) % 4], 1);
    }

    // 4. Glossy Bronze-Framed Full-Height Glass Valet Doors (doorZ = 20.15)
    //    + Real Grounded 3D Sunlit Valet Porte-Cochère Vista strictly in z = 20.22 .. 22.80
    //    (SEALS OFF 100% of mallArchitecture's z=22.89..25.14 legacy Valet vestibule & floating 2D car cabin!)
    const doorZ = hallZEnd; // 20.15
    const doorGlassPane = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 3.05), clearPortalGlassMat);
    doorGlassPane.rotation.y = Math.PI;
    doorGlassPane.position.set(79.5, gfY + 1.56, doorZ);
    const doorUpperGlass = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.48), clearPortalGlassMat);
    doorUpperGlass.rotation.y = Math.PI;
    doorUpperGlass.position.set(79.5, gfY + 3.84, doorZ);
    const transomBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.11, 0.16), bronzeDoorMat);
    transomBar.position.set(79.5, gfY + 3.08, doorZ);
    const doorTopBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 0.24), bronzeDoorMat);
    doorTopBar.position.set(79.5, gfY + 4.60, doorZ);
    const doorKickBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.09, 0.14), bronzeDoorMat);
    doorKickBar.position.set(79.5, gfY + 0.045, doorZ);
    // Warm sunlit porte-cochère exterior soffit canopy + recessed warm exterior canopy downlights
    const vestSoffit = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.20, 2.75), matteWhiteMat);
    vestSoffit.position.set(79.5, gfY + 4.72, 21.48);
    addStatic(doorGlassPane); addStatic(doorUpperGlass); addStatic(transomBar); addStatic(doorTopBar); addStatic(doorKickBar); addStatic(vestSoffit);
    for (const bx of [74.82, 76.68, 78.55, 80.45, 82.32, 84.18]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.075, 4.62, 0.14), bronzeDoorMat);
      mul.position.set(bx, gfY + 2.31, doorZ);
      addStatic(mul);
    }
    for (const hx of [79.35, 79.65]) {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.92, 8), brushedChromeMat);
      handle.position.set(hx, gfY + 1.18, doorZ - 0.07);
      addStatic(handle);
    }

    // Sunlit Sky + Distant Botanical Garden Backdrop at z = 22.80 (9cm IN FRONT of mallArchitecture z=22.89..25.14 -> ZERO floating car!)
    const extSkyTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#8cc2ec');
      g.addColorStop(0.42, '#cce4f7');
      g.addColorStop(0.68, '#eaf3fa');
      g.addColorStop(0.70, '#78916b');
      g.addColorStop(0.84, '#4d6b47');
      g.addColorStop(1, '#8c8c88');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      // Soft Malaysian afternoon cumulus clouds
      c.fillStyle = 'rgba(255,255,255,0.68)';
      for (const [cx, cy, rx, ry] of [[110, 56, 72, 20], [270, 44, 96, 24], [420, 62, 68, 18]]) {
        c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill();
      }
      // Subtle warm glowing outdoor F&B garden patio signage glow on far right (matching real photo!)
      const fbGlow = c.createRadialGradient(w * 0.12, h * 0.72, 4, w * 0.12, h * 0.72, 48);
      fbGlow.addColorStop(0, 'rgba(255, 224, 150, 0.92)');
      fbGlow.addColorStop(0.5, 'rgba(245, 165, 66, 0.35)');
      fbGlow.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fbGlow;
      c.beginPath(); c.arc(w * 0.12, h * 0.72, 48, 0, Math.PI * 2); c.fill();
    }, { key: 'luxeg_valet_sky_v3' });
    const extSkyMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 5.4), new THREE.MeshBasicMaterial({ map: extSkyTex }));
    extSkyMesh.rotation.y = Math.PI;
    extSkyMesh.position.set(79.5, gfY + 2.65, 22.80);
    // Side exterior return walls sealing left/right edges of porte-cochère bay
    const extSideMat = new THREE.MeshStandardMaterial({ color: '#d8d2c6', roughness: 0.65 });
    for (const sx of [74.2, 84.8]) {
      const sWall = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 5.2), extSideMat);
      sWall.rotation.y = sx < 79.5 ? Math.PI / 2 : -Math.PI / 2;
      sWall.position.set(sx, gfY + 2.6, 21.48);
      addStatic(sWall);
    }
    const extRoadMat = new THREE.MeshStandardMaterial({ color: '#8f949c', roughness: 0.74 });
    const extCurbMat = new THREE.MeshStandardMaterial({ color: '#cbd1d6', roughness: 0.62 });
    const extRoad = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 2.75), extRoadMat);
    extRoad.rotation.x = -Math.PI / 2;
    extRoad.position.set(79.5, gfY + 0.012, 21.48);
    const extCurb = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.10, 0.55), extCurbMat);
    extCurb.position.set(79.5, gfY + 0.05, 20.48);
    addStatic(extSkyMesh); addStatic(extRoad); addStatic(extCurb);

    // Multi-Layered Alpha-Cutout Tropical Leaf Cluster Texture (ZERO Play-Doh green spheres!)
    const tropLeafTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const greens = ['#1f4f24', '#2c6b2d', '#3e8436', '#569c40', '#183f1c'];
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const r = 18 + (i % 3) * 14;
        c.fillStyle = greens[i % greens.length];
        c.save();
        c.translate(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r);
        c.rotate(a);
        c.beginPath();
        c.ellipse(0, 0, 22, 9, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }, { key: 'luxeg_valet_alpha_leaves' });
    const tropLeafMat = new THREE.MeshStandardMaterial({
      map: tropLeafTex,
      alphaTest: 0.35,
      roughness: 0.72,
      side: THREE.DoubleSide
    });
    const palmFrondCardGeo = new THREE.PlaneGeometry(1.45, 1.25);
    const trunkGeo = new THREE.CylinderGeometry(0.11, 0.16, 2.55, 8);
    for (const [tx, tz, sc] of [[75.8, 22.38, 0.96], [79.6, 22.52, 1.12], [83.1, 22.36, 1.02]]) {
      const tr = new THREE.Mesh(trunkGeo, darkTimberMat);
      tr.position.set(tx, gfY + 1.28, tz);
      addStatic(tr);
      for (let cIdx = 0; cIdx < 7; cIdx++) {
        const a = (cIdx / 7) * Math.PI * 2;
        const card = new THREE.Mesh(palmFrondCardGeo, tropLeafMat);
        card.position.set(tx + Math.cos(a) * 0.52 * sc, gfY + (2.55 + (cIdx % 3) * 0.34) * sc, tz + Math.sin(a) * 0.24 * sc);
        card.rotation.set(0.22 - (cIdx % 2) * 0.35, a * 0.5, (cIdx % 3 - 1) * 0.25);
        card.scale.setScalar(sc);
        addStatic(card);
      }
    }

    // 2 Grounded Sculpted 3D PBR Luxury Valet Sedans outdoors (strictly z = 21.45 .. 21.95, grounded w/ contact shadow!)
    const carPaintSilver = new THREE.MeshStandardMaterial({ color: '#e6ebf0', roughness: 0.18, metalness: 0.64 });
    const carPaintNavy = new THREE.MeshStandardMaterial({ color: '#1b2638', roughness: 0.16, metalness: 0.68 });
    const carGlassMat = new THREE.MeshStandardMaterial({ color: '#0d1522', roughness: 0.08, metalness: 0.45 });
    const carHeadlightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.40, 1.18), toneMapped: false });
    const carTaillightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 0.20, 0.16), toneMapped: false });
    const carAoMat = new THREE.MeshBasicMaterial({ color: '#090b0f', transparent: true, opacity: 0.52, depthWrite: false });
    const valetTireGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.18, 14);
    const valetRimGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.20, 10);

    for (const [cx, cz, paint, rotY] of [[77.25, 21.55, carPaintSilver, 0.06], [81.85, 21.75, carPaintNavy, -0.08]]) {
      const cg = new THREE.Group();
      cg.position.set(cx, gfY + 0.015, cz);
      cg.rotation.y = rotY;
      // Soft grounded contact shadow underneath chassis
      const ao = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 1.58), carAoMat);
      ao.rotation.x = -Math.PI / 2;
      ao.position.y = 0.01;
      // Multi-part sculpted luxury sedan silhouette (bumper, sloped hood, cabin greenhouse, tapered roof, chrome grille, lights)
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.44, 1.38), paint);
      chassis.position.set(0, 0.48, 0);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.16, 1.32), paint);
      hood.position.set(1.06, 0.72, 0);
      hood.rotation.z = -0.10;
      const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 1.32), paint);
      trunk.position.set(-1.26, 0.72, 0);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.44, 1.24), carGlassMat);
      cabin.position.set(-0.12, 0.90, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.07, 1.18), paint);
      roof.position.set(-0.14, 1.14, 0);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.68), brushedChromeMat);
      grille.position.set(1.70, 0.48, 0);
      const headL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 0.24), carHeadlightMat);
      headL.position.set(1.70, 0.56, -0.48);
      const headR = headL.clone(); headR.position.z = 0.48;
      const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.26), carTaillightMat);
      tailL.position.set(-1.70, 0.56, -0.46);
      const tailR = tailL.clone(); tailR.position.z = 0.46;
      cg.add(ao, chassis, hood, trunk, cabin, roof, grille, headL, headR, tailL, tailR);
      for (const [wx, wz] of [[-1.02, -0.66], [1.02, -0.66], [-1.02, 0.66], [1.02, 0.66]]) {
        const tire = new THREE.Mesh(valetTireGeo, matteBlackMat);
        tire.rotation.x = Math.PI / 2;
        tire.position.set(wx, 0.27, wz);
        const rim = new THREE.Mesh(valetRimGeo, brushedChromeMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(wx, 0.27, wz);
        cg.add(tire, rim);
      }
      group.add(cg);
    }

    // 2 Sculpted Indoor Stone Potted Tropical Palm Planters flanking Valet Glass Doors
    const potGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.58, 14);
    const potLeafGeo = new THREE.PlaneGeometry(0.68, 0.62);
    for (const px of [75.35, 83.65]) {
      const pot = new THREE.Mesh(potGeo, warmStoneGreigeMat);
      pot.position.set(px, gfY + 0.29, doorZ - 0.42);
      addStatic(pot);
      for (let li = 0; li < 5; li++) {
        const a = (li / 5) * Math.PI * 2;
        const lf = new THREE.Mesh(potLeafGeo, tropLeafMat);
        lf.position.set(px + Math.cos(a) * 0.18, gfY + 0.88 + (li % 2) * 0.14, doorZ - 0.42 + Math.sin(a) * 0.18);
        lf.rotation.set(0.28, a, 0.15);
        addStatic(lf);
      }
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
