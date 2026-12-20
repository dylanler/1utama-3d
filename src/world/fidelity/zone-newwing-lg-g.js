// ============================================================================
// STAGE 3 FIDELITY 3D WORLD MODULE — NEW WING & HIGHSTREET (LG & G)
// Photo-matched against 2025 1 Utama Walkthrough (Cleaned & VRAM-capped)
// ============================================================================
import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';

export const externalShowcaseLots = ['G314', 'G318'];

let _nwlgTexIdx = 0;
function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, key = null, isSignage = false } = {}) {
  const tex = createFidelityCanvasTexture(THREE, key || `nwlg_${w}x${h}_${++_nwlgTexIdx}`, w, h, drawFn, { repeatX, repeatY, srgb, isSignage });
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    if (repeatX === 1 && repeatY === 1) {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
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
  const { THREE, group, FLOORS } = ctx;
  const animatedObjects = [];
  const lgY = FLOORS[0]?.y ?? 0.0;
  const gfY = FLOORS[1]?.y ?? 6.0;

  // ===================== SHARED MATERIALS (Interned via global registry) =====================
  const matteWhiteMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.35, metalness: 0.04 }));
  const glossWhiteMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f8f8f6', roughness: 0.14, metalness: 0.08 }));
  const glossBlackMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.16, metalness: 0.18 }));
  const matteBlackMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.55, metalness: 0.25 }));
  const brushedChromeMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#c4cad2', roughness: 0.22, metalness: 0.85 }));
  const brushedGoldMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#c5a552', roughness: 0.28, metalness: 0.78 }));
  const warmOakMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#b89464', roughness: 0.58, metalness: 0.05 }));
  const darkTimberMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#4c3422', roughness: 0.65, metalness: 0.04 }));
  const periwinkleRingMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#4c525c', roughness: 0.52, metalness: 0.10 }));
  const creamFlutedMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#e8dfc8', roughness: 0.58, metalness: 0.04 }));
  const foliageMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#2d6a3e', roughness: 0.72, metalness: 0.02 }));
  const foliageLightMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#409152', roughness: 0.70, metalness: 0.02 }));
  const warmLedMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fef3c7', emissiveIntensity: 1.35, roughness: 0.2 }));
  const coolLedMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f8fafc', emissive: '#ffffff', emissiveIntensity: 1.45, roughness: 0.2 }));
  const globePendantMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff9ed', emissiveIntensity: 1.5, roughness: 0.18 }));
  const crimsonMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.32, metalness: 0.08 }));
  const orangeSafetyMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.42, metalness: 0.05 }));
  const blushPinkMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#f9a8d4', roughness: 0.36, metalness: 0.05 }));
  const glassVitrineMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#e8f1f8',
    roughness: 0.08,
    metalness: 0.16,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  }));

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
      ring.position.set(mx, lgY + 5.34, mz);
      addStatic(ring);
    }
    const stem = new THREE.Mesh(stemGeo, matteBlackMat);
    stem.position.set(mx, lgY + 5.06, mz);
    addStatic(stem);
    const globe = new THREE.Mesh(sphereGlobeGeo, globePendantMat);
    globe.position.set(mx, lgY + 4.70, mz);
    addStatic(globe);
  }

  // Continuous recessed linear white LED strips along LG New Wing corridor soffits (>= lgY + 5.28m)
  for (const lz of [-21.4, -14.8, 14.8, 21.4]) {
    for (const [sx, sw] of [[36.0, 38.0], [85.0, 30.0]]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.05, 0.12), coolLedMat);
      strip.position.set(sx, lgY + 5.34, lz);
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
    fitFillText(c, 'SHOP & UNBOX', w * 0.5, 92, w * 0.84);
    c.font = '900 34px "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, 'SURPRISE', w * 0.5, 134, w * 0.84);
    c.fillStyle = '#ffffff';
    c.fillRect(46, 178, w - 92, 190);
    c.fillStyle = '#7c3aed';
    c.fillRect(72, 214, w - 144, 118);
    c.fillStyle = '#fef08a';
    c.font = '700 22px "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, '1 UTAMA REWARDS', w * 0.5, 430, w * 0.84);
  }, { isSignage: true });
  const totemScreenMat = new THREE.MeshStandardMaterial({
    map: totemScreenTex,
    emissive: '#ffffff',
    emissiveMap: totemScreenTex,
    emissiveIntensity: 0.72,
    roughness: 0.15
  });
  totemScreenMat.userData = { animated: true, noIntern: true };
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
    fitFillText(c, 'Galaxy S25 Ultra', w * 0.5, 388, w * 0.84);
    c.font = '600 22px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#bae6fd';
    fitFillText(c, 'Galaxy AI', w * 0.5, 424, w * 0.84);
  }, { isSignage: true });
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

  // 1F. LG Storefront Hero Props (Tim Hortons, Fish & Co., Huawei, Miniso, Jaya Grocer) — synced strictly to live STORES & capped below eaveY!
  const storesLG = Array.isArray(ctx.STORES) ? ctx.STORES.filter((s) => s.floor === 0) : [];
  const thStore = storesLG.find((s) => s.lot === 'LG357' || /TIM\s*HORTONS/i.test(s.name || ''));
  const thX = thStore ? thStore.x : 16.55;
  const thHalfW = thStore ? thStore.width * 0.5 : 2.745;
  const thPillarOff = Math.max(1.8, thHalfW - 0.36);
  const thPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.56, 3.80, 0.34), creamFlutedMat);
  thPillarL.position.set(thX - thPillarOff, lgY + 1.90, 22.86);
  const thPillarR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 3.80, 0.34), creamFlutedMat);
  thPillarR.position.set(thX + thPillarOff, lgY + 1.90, 22.86);
  addStatic(thPillarL);
  addStatic(thPillarR);

  const thEaselTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = '#f5efe6';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#c8102e';
    c.font = 'italic 700 28px Georgia, serif';
    c.textAlign = 'center';
    fitFillText(c, 'Tim Hortons', w * 0.5, 44, w * 0.84);
    c.fillStyle = '#1f2937';
    c.font = '800 22px "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, '7 COFFEE CLASSICS', w * 0.5, 84, w * 0.84);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ['#78350f', '#b45309', '#92400e', '#d97706'][i];
      c.fillRect(28 + i * 52, 120, 38, 96);
    }
  }, { isSignage: true });
  const thEasel = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.18, 0.08),
    [darkTimberMat, darkTimberMat, darkTimberMat, darkTimberMat, new THREE.MeshStandardMaterial({ map: thEaselTex, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: thEaselTex, roughness: 0.35 })]
  );
  thEasel.position.set(thX - thHalfW + 0.85, lgY + 0.72, 21.8);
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
    fitFillText(c, 'HUAWEI Mate XT', w * 0.5, 68, w * 0.84);
    c.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#52525b';
    fitFillText(c, 'Unfold the Classic', w * 0.5, 100, w * 0.84);
    c.fillStyle = '#7f1d1d';
    c.fillRect(48, 138, 160, 175);
    c.fillStyle = '#d4af37';
    c.strokeRect(48, 138, 160, 175);
  }, { isSignage: true });
  const huaweiStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 1.38, 0.06),
    [brushedChromeMat, brushedChromeMat, brushedChromeMat, brushedChromeMat, new THREE.MeshStandardMaterial({ map: huaweiStandTex, roughness: 0.3 }), new THREE.MeshStandardMaterial({ map: huaweiStandTex, roughness: 0.3 })]
  );
  huaweiStand.position.set(59.4, lgY + 0.82, -21.85);
  addStatic(huaweiStand);

  // Miniso (LG308C): Pastel pink architectural entry pilasters strictly inside LG308C & capped below eaveY
  const minisoStore = storesLG.find((s) => s.lot === 'LG308C' || /MINISO/i.test(s.name || ''));
  const msX = minisoStore ? minisoStore.x : 111.99;
  const msOff = Math.max(2.5, (minisoStore ? minisoStore.width * 0.5 : 5.45) - 0.35);
  for (const px of [msX - msOff, msX + msOff]) {
    const mp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 3.82, 0.36), blushPinkMat);
    mp.position.set(px, lgY + 1.91, -22.85);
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
  // Helper: draw LUXE G champagne-bronze directional hanging sign (front faces -Z toward concourse; back faces +Z from Valet!)
  function makeLuxeSignTex(key, mirrored) {
    return makeCanvasTex(THREE, 512, 128, (c, w, h) => {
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
      fitFillText(c, 'L U X E', 56, 36, 80);
      c.font = '300 62px Georgia, "Times New Roman", serif';
      fitFillText(c, 'G', 56, 95, 76);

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

      c.fillStyle = '#ffffff';
      c.font = '600 15px "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'left';
      c.textBaseline = 'middle';

      const rowMaxW = w - 142 - Math.round(w * 0.08);
      if (!mirrored) {
        // Front face (facing -Z, viewed looking South toward Valet Entrance)
        drawArrow(120, 31, 'left');
        drawToiletIcon(142, 31);
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Toilet', 168, 32, 72);
        drawLiftIcon(248, 31);
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Lift', 274, 32, 80);

        drawArrow(120, 66, 'up');
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Valet Parking     Main Entrance     Central Park', 142, 67, rowMaxW);

        drawArrow(120, 100, 'right');
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Taxi Stand        E-Hailing Lounge', 142, 101, rowMaxW);
      } else {
        // Back face (facing +Z, viewed looking North into Mall Concourse from Valet Entrance — mirrored arrows!)
        drawArrow(120, 31, 'right');
        drawToiletIcon(142, 31);
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Toilet', 168, 32, 72);
        drawLiftIcon(248, 31);
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Lift', 274, 32, 80);

        drawArrow(120, 66, 'up');
        c.fillStyle = '#ffffff';
        fitFillText(c, 'LUXE G     Rainforest     The Oval     Parkson', 142, 67, rowMaxW);

        drawArrow(120, 100, 'left');
        c.fillStyle = '#ffffff';
        fitFillText(c, 'Taxi Stand        E-Hailing Lounge', 142, 101, rowMaxW);
      }

      // Glowing cool-white/ice-blue horizontal row dividers
      c.fillStyle = 'rgba(219, 240, 255, 0.88)';
      c.fillRect(118, 48, w - 134, 1.8);
      c.fillRect(118, 83, w - 134, 1.8);
    }, { key, isSignage: true });
  }
  const luxeSignTex = makeLuxeSignTex('luxeg_champagne_taupe_sign_v3', false);
  const luxeSignBackTex = makeLuxeSignTex('luxeg_champagne_taupe_sign_back_v3', true);
  const luxeSignMat = new THREE.MeshStandardMaterial({
    map: luxeSignTex,
    emissive: '#e8eef5',
    emissiveMap: luxeSignTex,
    emissiveIntensity: 0.24,
    roughness: 0.30,
    metalness: 0.30
  });
  const luxeSignBackMat = new THREE.MeshStandardMaterial({
    map: luxeSignBackTex,
    emissive: '#e8eef5',
    emissiveMap: luxeSignBackTex,
    emissiveIntensity: 0.24,
    roughness: 0.30,
    metalness: 0.30
  });
  // Green backlit 'KELUAR' exit sign texture mounted directly atop LUXE G champagne-bronze directional blades (f17!)
  const keluarTex = makeCanvasTex(THREE, 256, 96, (c, w, h) => {
    c.fillStyle = '#047857';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#d1fae5';
    c.lineWidth = 6;
    c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 44px "Helvetica Neue", Arial, sans-serif';
    fitFillText(c, 'KELUAR', w * 0.5, h * 0.52, w * 0.80);
  }, { key: 'luxeg_keluar_top_sign_v1', isSignage: true });
  const keluarMat = new THREE.MeshStandardMaterial({
    map: keluarTex,
    emissive: '#34d399',
    emissiveMap: keluarTex,
    emissiveIntensity: 0.72,
    roughness: 0.22
  });
  const signRodGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.08, 8);
  // Valet hall LUXE G sign positioned cleanly at z=16.70, y=gfY+4.04 (3.73m headroom, 100% framed in POV-26
  // & cleanly ahead of Island 2/3 centered 3-lamp pin-spot clusters -> ZERO clip!) + North LUXE G at (96,-15.2) & Parkson approach (156.5,-15.2)
  for (const [sx, sz, sy, sw, sh, hasKeluar] of [
    [79.5, 16.70, gfY + 4.04, 2.55, 0.62, false],
    [96.0, -15.2, gfY + 4.36, 3.35, 0.80, true],
    [156.5, -15.2, gfY + 4.36, 3.35, 0.80, true]
  ]) {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(sw, sh, 0.08),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, luxeSignBackMat, luxeSignMat]
    );
    board.position.set(sx, sy, sz);
    addStatic(board);
    for (const dx of [-sw * 0.38, sw * 0.38]) {
      const rod = new THREE.Mesh(signRodGeo, matteBlackMat);
      rod.position.set(sx + dx, sy + sh * 0.5 + 0.52, sz);
      addStatic(rod);
    }
    if (hasKeluar) {
      const kSign = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.22, 0.07),
        [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, keluarMat, keluarMat]
      );
      kSign.position.set(sx, sy + sh * 0.5 + 0.13, sz);
      addStatic(kSign);
    }
  }

  // Surgically prune legacy mallArchitecture valet-lobby vestibule (z=22.7..25.35, eliminates dark floating car silhouette
  // above our 3D white SUV!) AND G309 Coach stray hot-pink neon X scissors (x=62.85, z=24.95)!
  if (ctx.architecture && ctx.architecture.root) {
    pruneArchBoxes(THREE, ctx.architecture.root, [
      { minX: 73.3, maxX: 85.9, minY: gfY - 0.1, maxY: gfY + 5.15, minZ: 22.65, maxZ: 25.35 },
      { minX: 62.2, maxX: 63.5, minY: gfY + 1.85, maxY: gfY + 2.85, minZ: 24.50, maxZ: 25.40 }
    ]);
  }

  // ==========================================================================
  // 2C. POV-26 HERO (Phase 5 Final AAA Micro-Polish — #351 / #361):
  //     GF LUXE G Valet Hall (cam: x=79.5, z=7.75, yaw=-3.1416, pitch=0.11):
  //     - Non-overdriven high-contrast MICHAEL KORS (left, warm-greige stone fascia w/ crisp cool-white
  //       backlit letters) & COACH (right, deep charcoal-walnut interior + warm spotlit niches + rich
  //       amber-gold 3D black-mullion lattice) spanning z=8.15..20.15 (100% uncropped signs, zero end-caps!)
  //     - Painterly shaded luxury editorial fashion artwork canvases (ZERO headless keyhole silhouettes!)
  //     - Warm amber perimeter ceiling island cove glow halos & discrete metallic linear AC slot grilles
  //     - Sculpted curved ExtrudeGeometry 3D sedans/SUVs on shaded asphalt porte-cochère backed by dense
  //       asymmetrical dark-emerald Central Park tropical tree canopy & natural overcast Malaysian sky
  //     - Sleek dark-framed right-corner backlit luxury fashion lightbox + warm F&B corner signage!
  // ==========================================================================
  {
    const bronzeDoorMat = new THREE.MeshStandardMaterial({ color: '#3f3224', roughness: 0.24, metalness: 0.82 });
    const warmStoneGreigeMat = new THREE.MeshStandardMaterial({ color: '#b4a997', roughness: 0.38, metalness: 0.06 });
    const warmIvoryIntMat = new THREE.MeshStandardMaterial({ color: '#d8d0c3', roughness: 0.46, metalness: 0.04 });
    const mkBackAccentMat = new THREE.MeshStandardMaterial({
      color: '#ded7cb',
      emissive: '#f5ead6',
      emissiveIntensity: 0.20,
      roughness: 0.42
    });
    const coachOakIntMat = new THREE.MeshStandardMaterial({ color: '#261b14', roughness: 0.48, metalness: 0.08 });
    const coachNicheWalnutMat = new THREE.MeshStandardMaterial({
      color: '#4a3322',
      emissive: '#d69c52',
      emissiveIntensity: 0.28,
      roughness: 0.42
    });
    const warmAmberCoveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.34, 1.00, 0.56),
      toneMapped: false
    });
    const softIntWashMat = new THREE.MeshStandardMaterial({
      color: '#f2e6cf',
      emissive: '#f0cfa0',
      emissiveIntensity: 0.28,
      roughness: 0.45
    });
    const pinSpotMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.42, 1.34, 1.18),
      toneMapped: false
    });
    const clearPortalGlassMat = new THREE.MeshStandardMaterial({
      color: '#dcebf5',
      roughness: 0.06,
      metalness: 0.32,
      transparent: true,
      opacity: 0.14,
      depthWrite: false
    });
    const warmGoldBacklitMat = new THREE.MeshStandardMaterial({
      color: '#d9a441',
      emissive: '#cf9330',
      emissiveIntensity: 0.42,
      roughness: 0.28
    });

    // Soft Warm Amber Ceiling Cove Glow Halo Texture (rich honey-gold perimeter wash around floating white islands!)
    const coveGlowTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const gr = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.26, w * 0.5, h * 0.5, w * 0.50);
      gr.addColorStop(0, 'rgba(255, 206, 128, 0.72)');
      gr.addColorStop(0.50, 'rgba(248, 186, 98, 0.36)');
      gr.addColorStop(1, 'rgba(240, 175, 85, 0)');
      c.fillStyle = gr;
      c.fillRect(0, 0, w, h);
    }, { key: 'luxeg_island_cove_halo_v2' });
    const coveHaloMat = new THREE.MeshBasicMaterial({
      map: coveGlowTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    // Discrete Rectangular Metallic Linear AC Slot Diffuser Grille Texture
    const acGrilleTex = makeCanvasTex(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#c4cbd2';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#8b95a3';
      c.lineWidth = 6;
      c.strokeRect(3, 3, w - 6, h - 6);
      c.fillStyle = '#1b2026';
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
    //    Exact Real-Photo Centered 3-Lamp Pin-Spot Clusters (ZERO corner-clip behind LUXE G sign!) & Linear AC Grilles!
    const islandGeo = new THREE.BoxGeometry(4.65, 0.22, 2.35);
    const coveRimXGeo = new THREE.BoxGeometry(4.78, 0.048, 0.065);
    const coveRimZGeo = new THREE.BoxGeometry(0.065, 0.048, 2.48);
    const coveHaloGeo = new THREE.PlaneGeometry(6.2, 3.6);
    const clusterHousingGeo = new THREE.BoxGeometry(0.46, 0.026, 0.14);
    const pinLensGeo = new THREE.CircleGeometry(0.040, 8);
    const acGrilleGeo = new THREE.PlaneGeometry(0.24, 1.28);

    // Cohesive matte-white Valet hall ceiling plenum cleanly spanning overhead above z=12.2..22.8 (headroom 5.40m!)
    const valetPlenumCeil = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.08, 10.6), matteWhiteMat);
    valetPlenumCeil.position.set(79.5, gfY + 5.41, 17.5);
    addStatic(valetPlenumCeil);

    // Continuous stepped white luxury side soffits (pure overhead bottom >= gfY+5.29m -> ZERO floor/sign obstruction!)
    for (const sx of [75.35, 83.65]) {
      const sideSoffit = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.14, 10.4), matteWhiteMat);
      sideSoffit.position.set(sx, gfY + 5.36, 17.5);
      addStatic(sideSoffit);
      // Warm amber recessed uplight cove lip tucked along inner stepped edge facing hall centerline
      const sideCove = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.040, 10.1), warmAmberCoveMat);
      sideCove.position.set(sx + (sx < 79.5 ? 1.04 : -1.04), gfY + 5.33, 17.5);
      addStatic(sideCove);
      // 3 Symmetric discrete rectangular metallic linear AC slot diffuser grilles recessed into each white side soffit
      for (const gz of [15.4, 18.4, 21.2]) {
        const grille = new THREE.Mesh(acGrilleGeo, acGrilleMat);
        grille.rotation.x = Math.PI / 2;
        grille.position.set(sx + (sx < 79.5 ? 0.50 : -0.50), gfY + 5.288, gz);
        addStatic(grille);
      }
    }

    for (const iz of [16.4, 19.2, 21.6]) {
      const island = new THREE.Mesh(islandGeo, matteWhiteMat);
      island.position.set(79.5, gfY + 5.18, iz);
      addStatic(island);
      // Soft warm amber perimeter halo cast onto upper ceiling plenum around every floating island
      const halo = new THREE.Mesh(coveHaloGeo, coveHaloMat);
      halo.rotation.x = Math.PI / 2;
      halo.position.set(79.5, gfY + 5.362, iz);
      addStatic(halo);
      for (const dz of [-1.19, 1.19]) {
        const cX = new THREE.Mesh(coveRimXGeo, warmAmberCoveMat);
        cX.position.set(79.5, gfY + 5.305, iz + dz);
        addStatic(cX);
      }
      for (const dx of [-2.35, 2.35]) {
        const cZ = new THREE.Mesh(coveRimZGeo, warmAmberCoveMat);
        cZ.position.set(79.5 + dx, gfY + 5.305, iz);
        addStatic(cZ);
      }
      // Single centered matte-black 3-lamp pin-spot cluster on underside of each floating white island (matches real photo 1:1!)
      const housing = new THREE.Mesh(clusterHousingGeo, matteBlackMat);
      housing.position.set(79.5, gfY + 5.065, iz);
      addStatic(housing);
      for (const lx of [-0.14, 0, 0.14]) {
        const lens = new THREE.Mesh(pinLensGeo, pinSpotMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(79.5 + lx, gfY + 5.051, iz);
        addStatic(lens);
      }
    }

    // Painterly High-Fashion Editorial Portrait Lightbox Generator (512x1024 — ZERO solid-grey headless keyholes!)
    function makePainterlyFashionLightboxMat(key, cfg) {
      const tex = makeCanvasTex(THREE, 256, 512, (c, w, h) => {
        // 1. Rich atmospheric studio/architectural editorial backdrop gradient
        const bg = c.createLinearGradient(0, 0, w * 0.4, h);
        bg.addColorStop(0, cfg.bgTop);
        bg.addColorStop(0.55, cfg.bgMid);
        bg.addColorStop(1, cfg.bgBot);
        c.fillStyle = bg;
        c.fillRect(0, 0, w, h);

        // Soft studio rim-light bokeh & architectural depth planes
        for (const [bx, by, br, col] of cfg.bokeh) {
          const rg = c.createRadialGradient(bx, by, 2, bx, by, br);
          rg.addColorStop(0, col);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = rg;
          c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill();
        }
        // Subtle architectural vertical travertine / skyline stripes behind model
        c.fillStyle = cfg.archStripe;
        c.fillRect(16, 22, 38, h - 90);
        c.fillRect(w - 58, 36, 42, h - 110);

        // 2. Painterly hair volume (layered sweeping dark-chestnut / espresso strands behind & framing face)
        c.fillStyle = cfg.hairDark;
        c.beginPath();
        c.ellipse(w * 0.50, 124, 34, 42, -0.05, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(w * 0.34, 120);
        c.quadraticCurveTo(w * 0.28, 178, w * 0.36, 212);
        c.lineTo(w * 0.66, 212);
        c.quadraticCurveTo(w * 0.72, 174, w * 0.66, 120);
        c.closePath();
        c.fill();

        // 3. Sculpted neck & warm shaded face with chiaroscuro contour, eyes, brows, nose bridge & soft rose lips
        const skinG = c.createLinearGradient(w * 0.40, 96, w * 0.60, 168);
        skinG.addColorStop(0, cfg.skinLight);
        skinG.addColorStop(0.65, cfg.skinMid);
        skinG.addColorStop(1, cfg.skinShadow);
        c.fillStyle = skinG;
        c.fillRect(w * 0.455, 152, w * 0.09, 26);
        c.beginPath();
        c.ellipse(w * 0.50, 126, 21, 27, 0, 0, Math.PI * 2);
        c.fill();
        // Cheek highlight & jawline shadow
        const cheekG = c.createRadialGradient(w * 0.45, 129, 2, w * 0.45, 129, 13);
        cheekG.addColorStop(0, 'rgba(255,244,234,0.45)');
        cheekG.addColorStop(1, 'rgba(255,244,234,0)');
        c.fillStyle = cheekG;
        c.beginPath(); c.arc(w * 0.45, 129, 13, 0, Math.PI * 2); c.fill();
        // Delicate brows, shaded eyes & catchlights
        c.strokeStyle = cfg.hairDark;
        c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(w * 0.425, 118); c.quadraticCurveTo(w * 0.455, 115, w * 0.482, 118); c.stroke();
        c.beginPath(); c.moveTo(w * 0.518, 118); c.quadraticCurveTo(w * 0.545, 115, w * 0.575, 118); c.stroke();
        c.fillStyle = '#241a15';
        c.beginPath(); c.ellipse(w * 0.455, 123, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.ellipse(w * 0.545, 123, 3.6, 2.2, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.fillRect(w * 0.452, 121.8, 1.4, 1.4);
        c.fillRect(w * 0.542, 121.8, 1.4, 1.4);
        // Subtle nose shadow & painterly rose-terracotta lips
        c.strokeStyle = 'rgba(130,88,68,0.42)';
        c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(w * 0.502, 123); c.lineTo(w * 0.506, 133); c.stroke();
        c.fillStyle = cfg.lipCol;
        c.beginPath(); c.ellipse(w * 0.50, 140, 6.2, 2.8, 0, 0, Math.PI * 2); c.fill();
        // Sweeping front hair highlights framing crown
        c.strokeStyle = cfg.hairHighlight;
        c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(w * 0.44, 98); c.quadraticCurveTo(w * 0.34, 114, w * 0.35, 152); c.stroke();
        c.beginPath(); c.moveTo(w * 0.56, 98); c.quadraticCurveTo(w * 0.66, 116, w * 0.65, 154); c.stroke();

        // 4. Tailored draped runway coat / silk dress with multi-tone fabric folds & specular lapels
        const coatG = c.createLinearGradient(w * 0.20, 172, w * 0.80, 412);
        coatG.addColorStop(0, cfg.coatLight);
        coatG.addColorStop(0.5, cfg.coatMid);
        coatG.addColorStop(1, cfg.coatDark);
        c.fillStyle = coatG;
        c.beginPath();
        c.moveTo(w * 0.25, 184);
        c.quadraticCurveTo(w * 0.50, 168, w * 0.75, 184);
        c.lineTo(w * 0.82, 414);
        c.lineTo(w * 0.18, 414);
        c.closePath();
        c.fill();
        // Tailored V-neck silk blouse + crisp sculpted lapels + draped vertical fold shadows
        c.fillStyle = cfg.blouseCol;
        c.beginPath(); c.moveTo(w * 0.42, 175); c.lineTo(w * 0.58, 175); c.lineTo(w * 0.50, 238); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.22)';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(w * 0.41, 178); c.lineTo(w * 0.35, 224); c.lineTo(w * 0.49, 246); c.stroke();
        c.beginPath(); c.moveTo(w * 0.59, 178); c.lineTo(w * 0.65, 224); c.lineTo(w * 0.51, 246); c.stroke();
        c.fillStyle = 'rgba(0,0,0,0.16)';
        c.beginPath(); c.moveTo(w * 0.35, 258); c.lineTo(w * 0.31, 414); c.lineTo(w * 0.39, 414); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(w * 0.62, 265); c.lineTo(w * 0.68, 414); c.lineTo(w * 0.59, 414); c.closePath(); c.fill();
        // Belted waist detail w/ gold buckle
        c.fillStyle = cfg.bagLeather;
        c.fillRect(w * 0.29, 256, w * 0.42, 11);
        c.strokeStyle = '#e5c166';
        c.lineWidth = 2.5;
        c.strokeRect(w * 0.46, 254, 18, 14);

        // 5. Featured hero designer leather handbag with gold hardware & top handle
        c.fillStyle = cfg.bagLeather;
        c.fillRect(w * 0.56, 286, 56, 44);
        c.fillStyle = 'rgba(255,255,255,0.14)';
        c.fillRect(w * 0.56, 286, 56, 14);
        c.strokeStyle = '#e5c166';
        c.lineWidth = 2.5;
        c.strokeRect(w * 0.57, 287, 54, 42);
        c.beginPath(); c.arc(w * 0.56 + 28, 286, 14, Math.PI, 0); c.stroke();
        c.fillStyle = '#e5c166';
        c.fillRect(w * 0.56 + 23, 302, 10, 7);

        // 6. Refined dark lower vignette gradient & luxury campaign typography
        const botFade = c.createLinearGradient(0, 390, 0, h);
        botFade.addColorStop(0, 'rgba(12,10,9,0)');
        botFade.addColorStop(0.65, 'rgba(12,10,9,0.72)');
        botFade.addColorStop(1, 'rgba(12,10,9,0.92)');
        c.fillStyle = botFade;
        c.fillRect(0, 390, w, h - 390);
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.font = '700 21px Georgia, serif';
        fitFillText(c, cfg.brand, w * 0.5, 452, w * 0.84);
        c.fillStyle = 'rgba(232,224,210,0.86)';
        c.font = '500 11px "Helvetica Neue", Arial, sans-serif';
        fitFillText(c, cfg.sub, w * 0.5, 478, w * 0.84);
      }, { key, isSignage: true });
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#fff6e8',
        emissiveMap: tex,
        emissiveIntensity: 0.34,
        roughness: 0.24
      });
    }

    const mkEditMatA = makePainterlyFashionLightboxMat('luxeg_mk_edit_p5_a', {
      bgTop: '#96acc0', bgMid: '#d5c7b2', bgBot: '#7d6e5c',
      archStripe: 'rgba(255,250,240,0.16)',
      bokeh: [[72, 92, 62, 'rgba(255,244,218,0.45)'], [195, 140, 52, 'rgba(255,220,175,0.32)']],
      hairDark: '#2a1c14', hairHighlight: '#6b4a32',
      skinLight: '#f3d5bf', skinMid: '#dfb597', skinShadow: '#b88565', lipCol: '#b85c52',
      coatLight: '#f2eadc', coatMid: '#d4c3aa', coatDark: '#9e886c', blouseCol: '#24201c',
      bagLeather: '#7c4522', brand: 'MICHAEL KORS', sub: 'JET SET • NEW COLLECTION'
    });
    const mkEditMatB = makePainterlyFashionLightboxMat('luxeg_mk_edit_p5_b', {
      bgTop: '#4c5968', bgMid: '#8a8278', bgBot: '#383430',
      archStripe: 'rgba(255,255,255,0.08)',
      bokeh: [[180, 88, 66, 'rgba(225,238,255,0.34)'], [62, 195, 48, 'rgba(255,224,185,0.22)']],
      hairDark: '#1c1714', hairHighlight: '#544134',
      skinLight: '#f0cfb6', skinMid: '#d9ae8f', skinShadow: '#a8785a', lipCol: '#a64d4a',
      coatLight: '#363a42', coatMid: '#1f232a', coatDark: '#12151a', blouseCol: '#eee6da',
      bagLeather: '#c49664', brand: 'MICHAEL KORS', sub: 'COLLECTION • LUXE G'
    });
    const coachEditMatA = makePainterlyFashionLightboxMat('luxeg_coach_edit_p5_a', {
      bgTop: '#24344c', bgMid: '#594230', bgBot: '#1c1410',
      archStripe: 'rgba(255,212,140,0.09)',
      bokeh: [[68, 108, 56, 'rgba(255,198,112,0.40)'], [196, 178, 48, 'rgba(130,185,245,0.28)']],
      hairDark: '#1b1310', hairHighlight: '#4e3526',
      skinLight: '#e8c4a6', skinMid: '#cc9d79', skinShadow: '#9a6d4e', lipCol: '#993f3b',
      coatLight: '#9c683d', coatMid: '#6b4223', coatDark: '#3d2413', blouseCol: '#171514',
      bagLeather: '#1c1918', brand: 'COACH', sub: 'NEW YORK • TABBY'
    });
    const coachEditMatB = makePainterlyFashionLightboxMat('luxeg_coach_edit_p5_b', {
      bgTop: '#162844', bgMid: '#274264', bgBot: '#141923',
      archStripe: 'rgba(180,218,255,0.10)',
      bokeh: [[175, 96, 62, 'rgba(110,175,245,0.42)'], [72, 220, 50, 'rgba(255,190,110,0.26)']],
      hairDark: '#161210', hairHighlight: '#4a382c',
      skinLight: '#eccab0', skinMid: '#d1a484', skinShadow: '#9e7255', lipCol: '#a84743',
      coatLight: '#3b332d', coatMid: '#241e1a', coatDark: '#14110f', blouseCol: '#d9c5a9',
      bagLeather: '#8c4b24', brand: 'COACH', sub: 'EST. 1941 • NEW YORK'
    });

    // Shared Helper: Sculpted Dressed Fashion Mannequin & Beveled Designer Handbag w/ Curved Brass Handle!
    const manSkinMat = new THREE.MeshStandardMaterial({ color: '#ddd5ca', roughness: 0.46 });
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
      new THREE.MeshStandardMaterial({ color: '#784422', roughness: 0.36, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#181514', roughness: 0.28, metalness: 0.14 }),
      new THREE.MeshStandardMaterial({ color: '#bfa584', roughness: 0.42, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#541a20', roughness: 0.34, metalness: 0.10 })
    ];
    const mkOutfitMats = [
      new THREE.MeshStandardMaterial({ color: '#dfd6c8', roughness: 0.56 }),
      new THREE.MeshStandardMaterial({ color: '#1c2229', roughness: 0.48 }),
      new THREE.MeshStandardMaterial({ color: '#9c7348', roughness: 0.52 })
    ];
    const coachOutfitMats = [
      new THREE.MeshStandardMaterial({ color: '#8f5d36', roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: '#1a1512', roughness: 0.44 }),
      new THREE.MeshStandardMaterial({ color: '#b8a48b', roughness: 0.54 })
    ];

    // ROUND-30 OPEN-SIDED LUXE G VALET GALLERY:
    // Recessed strictly into South Valet vestibule z = 15.60 .. 22.60 (7.0m deep) so z = 6.0 .. 15.60 stays
    // 100% WIDE OPEN for uninterrupted East-West walking between Rainforest, LUXE G, and The Oval!
    // Both outer flanks & North corner returns are finished in 360° travertine / obsidian marble cladding (0 blank backfaces!).
    const hallZStart = 15.60;
    const hallZEnd = 22.60;
    const hallLen = hallZEnd - hallZStart; // 7.00m
    const hallMidZ = (hallZStart + hallZEnd) * 0.5; // 19.10

    // 2. LEFT WALL (x = 84.36, facing -X): Rich Warm-Greige Travertine Stone Fascia w/ Centered Uncropped
    //    Cool-White Backlit 'MICHAEL KORS' Channel Letters + 360° Finished Marble Returns!
    const mkFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#b5aa98');
      g.addColorStop(0.5, '#a69a87');
      g.addColorStop(1, '#968a77');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#c4a150';
      c.fillRect(0, h - 5, w, 5);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 34px "Montserrat", "Helvetica Neue", Arial, sans-serif';
      c.shadowColor = 'rgba(20, 26, 34, 0.78)';
      c.shadowBlur = 6;
      c.shadowOffsetY = 2.5;
      c.fillStyle = '#edf6ff';
      // Positioned cleanly across visible Valet hall sweep z=17.4..22.2 (u=0.60 on -X face -> 100% uncropped!)
      fitFillText(c, 'M I C H A E L   K O R S', w * 0.60, h * 0.50, w * 0.64);
      c.shadowBlur = 0;
    }, { key: 'luxeg_mk_fascia_r31', isSignage: true });
    const mkFasciaMat = new THREE.MeshStandardMaterial({
      map: mkFasciaTex,
      emissive: '#dbeeff',
      emissiveMap: mkFasciaTex,
      emissiveIntensity: 0.34,
      roughness: 0.32
    });

    const mkFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.96, hallLen),
      [warmStoneGreigeMat, mkFasciaMat, warmStoneGreigeMat, warmStoneGreigeMat, warmStoneGreigeMat, warmStoneGreigeMat]
    );
    mkFascia.position.set(84.36, gfY + 4.02, hallMidZ);
    addStatic(mkFascia);
    for (const pz of [hallZStart + 0.16, hallZEnd - 0.16]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.40, 4.55, 0.36), warmStoneGreigeMat);
      pier.position.set(84.45, gfY + 2.275, pz);
      addStatic(pier);
    }
    // Solid East architectural travertine outer cladding wall (facing +X toward Oval & G308 — ZERO raw backfaces!)
    const mkBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.55, hallLen + 0.14), warmStoneGreigeMat);
    mkBackWall.position.set(86.10, gfY + 2.275, hallMidZ);
    // Warm ivory inner boutique wall lining facing -X inside the showcase
    const mkIntBackWall = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.16, 4.45), warmIvoryIntMat);
    mkIntBackWall.rotation.y = -Math.PI / 2;
    mkIntBackWall.position.set(85.96, gfY + 2.24, hallMidZ);
    // Finished brushed-brass vertical reveal trims & cornice on East outer travertine face (+X)
    const mkOuterCornice = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, hallLen + 0.22), brushedGoldMat);
    mkOuterCornice.position.set(86.25, gfY + 4.46, hallMidZ);
    const mkOuterSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, hallLen + 0.22), bronzeDoorMat);
    mkOuterSkirt.position.set(86.25, gfY + 0.11, hallMidZ);
    addStatic(mkOuterCornice); addStatic(mkOuterSkirt);
    for (const rz of [hallZStart + 0.30, hallMidZ, hallZEnd - 0.30]) {
      const rev = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.35, 0.10), brushedGoldMat);
      rev.position.set(86.24, gfY + 2.24, rz);
      addStatic(rev);
    }
    // Finished North corner marble return wall (z = 15.56, facing -Z into open LUXE G concourse) w/ framed MK portrait!
    const mkNorthReturn = new THREE.Mesh(new THREE.BoxGeometry(1.94, 4.55, 0.22), warmStoneGreigeMat);
    mkNorthReturn.position.set(85.26, gfY + 2.275, hallZStart - 0.02);
    const mkNorthCornice = new THREE.Mesh(new THREE.BoxGeometry(2.00, 0.14, 0.26), brushedGoldMat);
    mkNorthCornice.position.set(85.26, gfY + 4.46, hallZStart - 0.02);
    const mkNorthFrame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 2.52, 0.08), bronzeDoorMat);
    mkNorthFrame.position.set(85.26, gfY + 1.88, hallZStart - 0.14);
    const mkNorthPortrait = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.40), mkEditMatA);
    mkNorthPortrait.rotation.y = Math.PI;
    mkNorthPortrait.position.set(85.26, gfY + 1.88, hallZStart - 0.19);
    addStatic(mkNorthReturn); addStatic(mkNorthCornice); addStatic(mkNorthFrame); addStatic(mkNorthPortrait);

    const mkCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.78, hallLen - 0.26), softIntWashMat);
    mkCeilWash.rotation.x = Math.PI / 2;
    mkCeilWash.position.set(85.16, gfY + 3.52, hallMidZ);
    const mkGlass = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.36, 3.50), clearPortalGlassMat);
    mkGlass.rotation.y = -Math.PI / 2;
    mkGlass.position.set(84.28, gfY + 1.78, hallMidZ);
    const mkBase = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.20, hallLen), warmStoneGreigeMat);
    mkBase.position.set(85.16, gfY + 0.10, hallMidZ);
    const mkFarEnd = new THREE.Mesh(new THREE.BoxGeometry(1.94, 4.55, 0.22), warmStoneGreigeMat);
    mkFarEnd.position.set(85.26, gfY + 2.275, hallZEnd + 0.05);
    addStatic(mkBackWall); addStatic(mkIntBackWall); addStatic(mkCeilWash); addStatic(mkGlass); addStatic(mkBase); addStatic(mkFarEnd);
    for (const mz of [17.95, 20.25]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.52, 0.055), bronzeDoorMat);
      mul.position.set(84.26, gfY + 1.78, mz);
      addStatic(mul);
    }
    // Tall painterly MK editorial fashion lightboxes inside left boutique
    for (const [lz, mat] of [[16.82, mkEditMatA], [21.38, mkEditMatB]]) {
      const lbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.75, 1.48), bronzeDoorMat);
      lbFrame.position.set(85.90, gfY + 1.82, lz);
      const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 2.65), mat);
      lbFace.rotation.y = -Math.PI / 2;
      lbFace.position.set(85.84, gfY + 1.82, lz);
      addStatic(lbFrame); addStatic(lbFace);
    }
    // Non-overdriven recessed warm-spotlit MK handbag alcove (center bay z=19.10) w/ beveled designer handbags
    const mkNicheBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.65, 2.20), mkBackAccentMat);
    mkNicheBack.position.set(85.94, gfY + 1.78, hallMidZ);
    addStatic(mkNicheBack);
    for (let sh = 0; sh < 3; sh++) {
      const sy = gfY + 0.92 + sh * 0.68;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 2.02), brushedGoldMat);
      shelf.position.set(85.72, sy, hallMidZ);
      addStatic(shelf);
      for (let b = -1; b <= 1; b++) {
        addDesignerHandbag(85.68, sy + 0.02, hallMidZ + b * 0.62, leatherMats[(sh + b + 4) % 4], -1);
      }
    }
    // 2 Dressed sculpted MK fashion mannequins on satin stone risers + foreground handbag pedestals
    const mkManZs = [17.45, 20.55];
    for (let mi = 0; mi < mkManZs.length; mi++) {
      const mz = mkManZs[mi];
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.24, 16), warmIvoryIntMat);
      riser.position.set(84.88, gfY + 0.30, mz);
      addStatic(riser);
      addDressedMannequin(84.88, gfY + 0.42, mz, mkOutfitMats[mi], -Math.PI * 0.5 + (mi === 0 ? -0.18 : 0.18));
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.76, 0.46), warmIvoryIntMat);
      ped.position.set(84.85, gfY + 0.57, mz + 0.72);
      addStatic(ped);
      addDesignerHandbag(84.85, gfY + 0.95, mz + 0.72, leatherMats[mi % 4], -1);
    }

    // 3. RIGHT WALL (x = 74.64, facing +X): Deep Obsidian-Black 'COACH' Flagship w/ Centered Uncropped Serif Logo,
    //    Sharp 3D Black-Mullion Warm-Amber Gold Lattice & 360° Finished Marble Returns!
    const coachFasciaTex = makeCanvasTex(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#0e0f12';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 44px Georgia, "Times New Roman", serif';
      // Positioned cleanly across visible Valet hall sweep z=17.4..22.2 (u=0.40 on +X face -> 100% uncropped!)
      fitFillText(c, 'C O A C H', w * 0.40, h * 0.52, w * 0.64);
    }, { key: 'luxeg_coach_fascia_r31', isSignage: true });
    const coachFasciaMat = new THREE.MeshStandardMaterial({
      map: coachFasciaTex,
      emissive: '#ffffff',
      emissiveMap: coachFasciaTex,
      emissiveIntensity: 0.48,
      roughness: 0.24
    });

    const coachFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.88, hallLen),
      [coachFasciaMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    coachFascia.position.set(74.64, gfY + 4.10, hallMidZ);
    addStatic(coachFascia);
    // Sharp 3D Matte-Black Steel Lattice over Warm Honey-Gold Backlit Transom (balanced emissive -> zero blowout!)
    const coachBacklitTransom = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.66, hallLen - 0.36), warmGoldBacklitMat);
    coachBacklitTransom.position.set(74.56, gfY + 3.32, hallMidZ);
    addStatic(coachBacklitTransom);
    for (const hy of [3.01, 3.32, 3.63]) {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.048, hallLen - 0.36), matteBlackMat);
      hBar.position.set(74.67, gfY + hy, hallMidZ);
      addStatic(hBar);
    }
    for (let li = 0; li <= 14; li++) {
      const lz = hallZStart + 0.18 + (li / 14) * (hallLen - 0.36);
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.66, 0.048), matteBlackMat);
      vBar.position.set(74.67, gfY + 3.32, lz);
      addStatic(vBar);
    }
    for (const pz of [hallZStart + 0.16, hallZEnd - 0.16]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.40, 4.55, 0.36), matteBlackMat);
      pier.position.set(74.55, gfY + 2.275, pz);
      addStatic(pier);
    }
    // Solid West architectural obsidian-stone outer cladding wall (facing -X toward Rainforest & G309 — ZERO raw backfaces!)
    const coachBackWall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.55, hallLen + 0.14), matteBlackMat);
    coachBackWall.position.set(72.90, gfY + 2.275, hallMidZ);
    const coachIntBackWall = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.16, 4.45), coachOakIntMat);
    coachIntBackWall.rotation.y = Math.PI / 2;
    coachIntBackWall.position.set(73.04, gfY + 2.24, hallMidZ);
    // Finished brushed-gold vertical reveal trims & cornice on West outer obsidian face (-X)
    const coachOuterCornice = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, hallLen + 0.22), brushedGoldMat);
    coachOuterCornice.position.set(72.75, gfY + 4.46, hallMidZ);
    const coachOuterSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, hallLen + 0.22), bronzeDoorMat);
    coachOuterSkirt.position.set(72.75, gfY + 0.11, hallMidZ);
    addStatic(coachOuterCornice); addStatic(coachOuterSkirt);
    for (const rz of [hallZStart + 0.30, hallMidZ, hallZEnd - 0.30]) {
      const rev = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.35, 0.10), brushedGoldMat);
      rev.position.set(72.76, gfY + 2.24, rz);
      addStatic(rev);
    }
    // Finished North corner obsidian-and-gold return wall (z = 15.56, facing -Z into open LUXE G concourse) w/ Coach portrait!
    const coachNorthReturn = new THREE.Mesh(new THREE.BoxGeometry(1.94, 4.55, 0.22), matteBlackMat);
    coachNorthReturn.position.set(73.74, gfY + 2.275, hallZStart - 0.02);
    const coachNorthGoldBand = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.42, 0.06), warmGoldBacklitMat);
    coachNorthGoldBand.position.set(73.74, gfY + 3.42, hallZStart - 0.14);
    const coachNorthCornice = new THREE.Mesh(new THREE.BoxGeometry(2.00, 0.14, 0.26), brushedGoldMat);
    coachNorthCornice.position.set(73.74, gfY + 4.46, hallZStart - 0.02);
    const coachNorthFrame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 2.38, 0.08), brushedGoldMat);
    coachNorthFrame.position.set(73.74, gfY + 1.68, hallZStart - 0.14);
    const coachNorthPortrait = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 2.26), coachEditMatA);
    coachNorthPortrait.rotation.y = Math.PI;
    coachNorthPortrait.position.set(73.74, gfY + 1.68, hallZStart - 0.19);
    addStatic(coachNorthReturn); addStatic(coachNorthGoldBand); addStatic(coachNorthCornice); addStatic(coachNorthFrame); addStatic(coachNorthPortrait);

    const coachCeilWash = new THREE.Mesh(new THREE.PlaneGeometry(1.78, hallLen - 0.26), softIntWashMat);
    coachCeilWash.rotation.x = Math.PI / 2;
    coachCeilWash.position.set(73.84, gfY + 2.98, hallMidZ);
    const coachGlass = new THREE.Mesh(new THREE.PlaneGeometry(hallLen - 0.36, 2.95), clearPortalGlassMat);
    coachGlass.rotation.y = Math.PI / 2;
    coachGlass.position.set(74.72, gfY + 1.50, hallMidZ);
    const coachBase = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.20, hallLen), matteBlackMat);
    coachBase.position.set(73.84, gfY + 0.10, hallMidZ);
    const coachFarEnd = new THREE.Mesh(new THREE.BoxGeometry(1.94, 4.55, 0.22), matteBlackMat);
    coachFarEnd.position.set(73.74, gfY + 2.275, hallZEnd + 0.05);
    addStatic(coachBackWall); addStatic(coachIntBackWall); addStatic(coachCeilWash); addStatic(coachGlass); addStatic(coachBase); addStatic(coachFarEnd);
    for (const mz of [17.95, 20.25]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.96, 0.055), matteBlackMat);
      mul.position.set(74.74, gfY + 1.50, mz);
      addStatic(mul);
    }
    // Tall painterly Coach editorial fashion lightboxes inside right boutique
    for (const [lz, mat] of [[16.82, coachEditMatA], [21.38, coachEditMatB]]) {
      const lbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.45, 1.42), matteBlackMat);
      lbFrame.position.set(73.10, gfY + 1.56, lz);
      const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.35), mat);
      lbFace.rotation.y = Math.PI / 2;
      lbFace.position.set(73.16, gfY + 1.56, lz);
      addStatic(lbFrame); addStatic(lbFace);
    }

    // Right Valet Corner: Sleek dark-framed backlit vertical luxury fashion lightbox + warm F&B corner signage column
    const fbCornerTex = makeCanvasTex(THREE, 128, 256, (c, w, h) => {
      c.fillStyle = '#181412';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#b91c1c';
      c.beginPath(); c.arc(w * 0.5, 42, 18, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fffbeb';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 22px Georgia, serif';
      fitFillText(c, '元', w * 0.5, 92, w * 0.80);
      fitFillText(c, '氣', w * 0.5, 128, w * 0.80);
      fitFillText(c, '壽', w * 0.5, 164, w * 0.80);
      fitFillText(c, '司', w * 0.5, 200, w * 0.80);
      c.fillStyle = '#f59e0b';
      c.font = '600 12px "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'DINING • G', w * 0.5, 232, w * 0.84);
    }, { key: 'luxeg_valet_fb_corner_p5', isSignage: true });
    const fbCornerMat = new THREE.MeshStandardMaterial({
      map: fbCornerTex,
      emissive: '#ffdfaa',
      emissiveMap: fbCornerTex,
      emissiveIntensity: 0.45,
      roughness: 0.28
    });
    const coachCornerPier = new THREE.Mesh(new THREE.BoxGeometry(0.88, 4.55, 0.24), matteBlackMat);
    coachCornerPier.position.set(74.96, gfY + 2.275, hallZEnd - 0.08);
    const coachCornerFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.38, 0.08), bronzeDoorMat);
    coachCornerFrame.position.set(74.96, gfY + 1.62, hallZEnd - 0.18);
    const coachCornerFace = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 2.28), coachEditMatB);
    coachCornerFace.rotation.y = Math.PI;
    coachCornerFace.position.set(74.96, gfY + 1.62, hallZEnd - 0.23);
    const fbSignCol = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 1.55, 0.12),
      [matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat, fbCornerMat]
    );
    fbSignCol.position.set(75.60, gfY + 1.78, hallZEnd - 0.10);
    addStatic(coachCornerPier); addStatic(coachCornerFrame); addStatic(coachCornerFace); addStatic(fbSignCol);

    // Recessed warm-spotlit dark walnut Coach handbag niche (center bay z=19.10)
    const coachNicheBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.45, 2.20), coachNicheWalnutMat);
    coachNicheBack.position.set(73.06, gfY + 1.55, hallMidZ);
    addStatic(coachNicheBack);
    for (let sh = 0; sh < 3; sh++) {
      const sy = gfY + 0.82 + sh * 0.62;
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 2.02), darkTimberMat);
      shelf.position.set(73.28, sy, hallMidZ);
      addStatic(shelf);
      for (let b = -1; b <= 1; b++) {
        addDesignerHandbag(73.32, sy + 0.02, hallMidZ + b * 0.62, leatherMats[(sh + b + 5) % 4], 1);
      }
    }
    for (let mi = 0; mi < mkManZs.length; mi++) {
      const mz = mkManZs[mi];
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.24, 16), darkTimberMat);
      riser.position.set(74.12, gfY + 0.30, mz);
      addStatic(riser);
      addDressedMannequin(74.12, gfY + 0.42, mz, coachOutfitMats[mi], Math.PI * 0.5 + (mi === 0 ? 0.18 : -0.18));
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.76, 0.46), darkTimberMat);
      ped.position.set(74.15, gfY + 0.56, mz + 0.72);
      addStatic(ped);
      addDesignerHandbag(74.15, gfY + 0.94, mz + 0.72, leatherMats[(mi + 1) % 4], 1);
    }

    // 4. Glossy Bronze-Framed Full-Height Glass Valet Doors (doorZ = 22.60, flush with real South mall facade!)
    //    + Shaded Asphalt Valet Porte-Cochère, Curved ExtrudeGeometry 3D Sedans/SUVs & Central Park Canopy (z = 22.60 .. 25.40)!
    const doorZ = hallZEnd; // 22.60
    const doorGlassPane = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 3.05), clearPortalGlassMat);
    doorGlassPane.rotation.y = Math.PI;
    doorGlassPane.position.set(79.8, gfY + 1.56, doorZ);
    const doorUpperGlass = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.48), clearPortalGlassMat);
    doorUpperGlass.rotation.y = Math.PI;
    doorUpperGlass.position.set(79.8, gfY + 3.84, doorZ);
    const transomBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.11, 0.16), bronzeDoorMat);
    transomBar.position.set(79.5, gfY + 3.08, doorZ);
    const doorTopBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 0.24), bronzeDoorMat);
    doorTopBar.position.set(79.5, gfY + 4.60, doorZ);
    const doorKickBar = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.09, 0.14), bronzeDoorMat);
    doorKickBar.position.set(79.5, gfY + 0.045, doorZ);
    const porteCanopyMat = new THREE.MeshStandardMaterial({ color: '#4c463e', roughness: 0.56, metalness: 0.18 });
    const vestSoffit = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.22, 2.95), porteCanopyMat);
    vestSoffit.position.set(79.5, gfY + 4.68, doorZ + 1.42);
    addStatic(doorGlassPane); addStatic(doorUpperGlass); addStatic(transomBar); addStatic(doorTopBar); addStatic(doorKickBar); addStatic(vestSoffit);
    for (const bx of [75.85, 77.52, 79.18, 80.84, 82.50, 84.18]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.075, 4.62, 0.14), bronzeDoorMat);
      mul.position.set(bx, gfY + 2.31, doorZ);
      addStatic(mul);
    }
    for (const hx of [79.02, 79.34]) {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.92, 8), brushedChromeMat);
      handle.position.set(hx, gfY + 1.18, doorZ - 0.07);
      addStatic(handle);
    }

    // Natural Soft Overcast Sky + Dense Asymmetrical Multi-Tone Dark-Emerald Central Park Rainforest Canopy (z = 25.40)
    const extVistaTex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
      const skyG = c.createLinearGradient(0, 0, 0, h * 0.52);
      skyG.addColorStop(0, '#b5cadc');
      skyG.addColorStop(0.55, '#d2dfe9');
      skyG.addColorStop(1, '#e4ebf0');
      c.fillStyle = skyG;
      c.fillRect(0, 0, w, h * 0.55);
      for (let i = 0; i < 14; i++) {
        const cx = (i * 53 + 20) % w;
        const cy = 14 + (i % 4) * 18;
        const cg = c.createRadialGradient(cx, cy, 4, cx, cy, 58 + (i % 3) * 20);
        cg.addColorStop(0, 'rgba(255,255,255,0.28)');
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = cg;
        c.fillRect(cx - 80, cy - 30, 160, 60);
      }
      const canopyGreens = ['#0d2415', '#13311c', '#1a4024', '#224f2c', '#2c5f34', '#163620', '#0a1c10'];
      c.fillStyle = '#0c1f12';
      c.fillRect(0, h * 0.44, w, h * 0.56);
      for (let i = 0; i < 320; i++) {
        const fx = (i * 47 + Math.floor(i / 17) * 19) % w;
        const crownWave = Math.sin(fx * 0.022) * 26 + Math.cos(fx * 0.055) * 16;
        const fy = h * 0.28 + crownWave + ((i * 29) % Math.floor(h * 0.56));
        const r = 10 + (i % 18);
        c.fillStyle = canopyGreens[i % canopyGreens.length];
        c.beginPath();
        c.arc(fx, fy, r, 0, Math.PI * 2);
        c.fill();
      }
      for (let i = 0; i < 65; i++) {
        const hx = (i * 71 + 11) % w;
        const hy = h * 0.30 + Math.sin(hx * 0.022) * 22 + ((i * 19) % 44);
        c.fillStyle = 'rgba(84, 134, 72, 0.34)';
        c.beginPath(); c.arc(hx, hy, 8 + (i % 8), 0, Math.PI * 2); c.fill();
      }
      const fbGlow = c.createRadialGradient(w * 0.90, h * 0.68, 4, w * 0.90, h * 0.68, 42);
      fbGlow.addColorStop(0, 'rgba(255, 224, 152, 0.72)');
      fbGlow.addColorStop(0.5, 'rgba(235, 155, 62, 0.24)');
      fbGlow.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fbGlow;
      c.beginPath(); c.arc(w * 0.90, h * 0.68, 42, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#252930';
      c.fillRect(0, h * 0.84, w, h * 0.16);
    }, { key: 'luxeg_valet_vista_p5' });
    const extSkyMat = new THREE.MeshBasicMaterial({ map: extVistaTex });
    const extSkyBackMat = new THREE.MeshStandardMaterial({ color: '#3b352f', roughness: 0.55, metalness: 0.20 });
    const extSkyBox = new THREE.Mesh(
      new THREE.BoxGeometry(11.6, 5.4, 0.12),
      [extSkyBackMat, extSkyBackMat, extSkyBackMat, extSkyBackMat, extSkyBackMat, extSkyMat]
    );
    extSkyBox.position.set(79.5, gfY + 2.65, doorZ + 2.80);

    // Solid side exterior porte-cochère return walls + shaded dark-asphalt driveway & granite valet drop-off curb
    const extSideMat = new THREE.MeshStandardMaterial({ color: '#45403a', roughness: 0.62 });
    for (const sx of [74.15, 84.85]) {
      const sWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 5.2, 2.9), extSideMat);
      sWall.position.set(sx, gfY + 2.6, doorZ + 1.42);
      addStatic(sWall);
    }
    const extRoadMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.58, metalness: 0.10 });
    const extCurbMat = new THREE.MeshStandardMaterial({ color: '#8f949a', roughness: 0.58 });
    const extRoad = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 2.95), extRoadMat);
    extRoad.rotation.x = -Math.PI / 2;
    extRoad.position.set(79.5, gfY + 0.012, doorZ + 1.42);
    const extCurb = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.10, 0.48), extCurbMat);
    extCurb.position.set(79.5, gfY + 0.05, doorZ + 0.28);
    addStatic(extSkyBox); addStatic(extRoad); addStatic(extCurb);

    // Dense Asymmetrical Multi-Tone Dark-Emerald Central Park Tropical Canopy Foliage
    const tropCanopyTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const greens = ['#0f2b17', '#173d21', '#21522b', '#2f6835', '#3f7b3e', '#14331c'];
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + (i % 3) * 0.2;
        const r = 10 + (i % 5) * 10;
        c.fillStyle = greens[i % greens.length];
        c.save();
        c.translate(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r);
        c.rotate(a + 0.3);
        c.beginPath();
        c.ellipse(0, 0, 18, 8.5, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }, { key: 'luxeg_valet_canopy_p5' });
    const tropCanopyMat = new THREE.MeshStandardMaterial({
      map: tropCanopyTex,
      alphaTest: 0.34,
      roughness: 0.78,
      side: THREE.DoubleSide
    });
    const canopyCardGeo = new THREE.PlaneGeometry(1.75, 1.48);
    const branchBarkMat = new THREE.MeshStandardMaterial({ color: '#3b2d22', roughness: 0.88 });
    const extZOff = doorZ - 20.15; // +2.45m offset from legacy z=20.15 -> 22.60
    for (const [tx, tz, tiltZ, hTrunk] of [[76.2, 22.48 + extZOff, 0.08, 2.75], [82.7, 22.44 + extZOff, -0.07, 2.95]]) {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, hTrunk, 8), branchBarkMat);
      tr.position.set(tx, gfY + hTrunk * 0.5, tz);
      tr.rotation.z = tiltZ;
      addStatic(tr);
    }
    const canopyClusters = [
      [75.5, 2.85, 22.38, 1.18, 0.12], [76.6, 3.35, 22.48, 1.32, -0.18], [77.6, 2.68, 22.52, 1.10, 0.22],
      [78.9, 3.25, 22.56, 1.28, -0.14], [80.3, 2.95, 22.50, 1.24, 0.16], [81.6, 3.45, 22.46, 1.38, -0.10],
      [82.8, 2.88, 22.38, 1.22, 0.20], [83.9, 3.18, 22.44, 1.16, -0.22], [76.2, 1.95, 22.55, 0.95, 0.08],
      [79.4, 2.10, 22.58, 1.05, -0.12], [82.3, 2.05, 22.54, 1.02, 0.14], [75.0, 1.20, 22.42, 0.85, 0.05],
      [83.8, 1.22, 22.42, 0.88, -0.06]
    ];
    for (const [cx, cy, cz, sc, rotY] of canopyClusters) {
      const card = new THREE.Mesh(canopyCardGeo, tropCanopyMat);
      card.position.set(cx, gfY + cy, cz + extZOff);
      card.rotation.set(0.08, rotY, 0);
      card.scale.setScalar(sc);
      addStatic(card);
    }

    // 2 Grounded Sculpted Curved Multi-Part 3D Luxury Sedans / SUVs w/ Proud Dark Tinted Glass, A/B/C Pillars,
    // Specular Window Reflections, Mirrors, Roof Rails & Bright LED Headlights!
    const carPaintPearl = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.16, metalness: 0.58 });
    const carPaintObsidian = new THREE.MeshStandardMaterial({ color: '#1a2230', roughness: 0.14, metalness: 0.74 });
    const carGlassMat = new THREE.MeshStandardMaterial({ color: '#0c1829', roughness: 0.05, metalness: 0.86 });
    const carGlassGlintMat = new THREE.MeshBasicMaterial({ color: '#7ea4c4', transparent: true, opacity: 0.36 });
    const carPillarMat = new THREE.MeshStandardMaterial({ color: '#111419', roughness: 0.28, metalness: 0.45 });
    const carHeadlightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.48, 1.42, 1.24), toneMapped: false });
    const carTaillightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.38, 0.20, 0.16), toneMapped: false });
    const carAoTex = makeCanvasTex(THREE, 128, 64, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const rg = c.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.48);
      rg.addColorStop(0, 'rgba(5, 7, 10, 0.85)');
      rg.addColorStop(0.65, 'rgba(5, 7, 10, 0.52)');
      rg.addColorStop(1, 'rgba(5, 7, 10, 0)');
      c.fillStyle = rg;
      c.fillRect(0, 0, w, h);
    }, { key: 'luxeg_car_contact_ao' });
    const carAoMat = new THREE.MeshBasicMaterial({ map: carAoTex, transparent: true, depthWrite: false });
    const wheelWellMat = new THREE.MeshStandardMaterial({ color: '#08090c', roughness: 0.90 });

    function buildSculptedValetVehicle(isSuv, paintMat) {
      const vg = new THREE.Group();
      // Soft elliptical ground-contact AO shadow under chassis
      const ao = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 1.72), carAoMat);
      ao.rotation.x = -Math.PI / 2;
      ao.position.y = 0.012;
      vg.add(ao);

      // Curved aerodynamic side-profile body extruded along Z (centered Z = -0.72..+0.72)
      const bodyShape = new THREE.Shape();
      if (isSuv) {
        // Sleek sculpted luxury crossover SUV silhouette
        bodyShape.moveTo(-1.72, 0.28);
        bodyShape.lineTo(1.74, 0.28);
        bodyShape.quadraticCurveTo(1.84, 0.44, 1.76, 0.72);
        bodyShape.quadraticCurveTo(1.48, 0.82, 0.92, 0.86);
        bodyShape.lineTo(0.46, 1.38);
        bodyShape.quadraticCurveTo(-0.32, 1.46, -1.26, 1.36);
        bodyShape.quadraticCurveTo(-1.62, 1.16, -1.74, 0.76);
        bodyShape.quadraticCurveTo(-1.82, 0.48, -1.72, 0.28);
      } else {
        // Sculpted curved executive fastback sedan silhouette
        bodyShape.moveTo(-1.78, 0.24);
        bodyShape.lineTo(1.78, 0.24);
        bodyShape.quadraticCurveTo(1.88, 0.42, 1.78, 0.66);
        bodyShape.quadraticCurveTo(1.38, 0.76, 0.86, 0.78);
        bodyShape.lineTo(0.32, 1.24);
        bodyShape.quadraticCurveTo(-0.34, 1.32, -0.96, 1.18);
        bodyShape.lineTo(-1.42, 0.82);
        bodyShape.quadraticCurveTo(-1.82, 0.76, -1.84, 0.50);
        bodyShape.closePath();
      }
      const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
        depth: 1.36,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 2
      });
      bodyGeo.translate(0, 0, -0.68);
      const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
      vg.add(bodyMesh);

      // Sleek curved dark-tinted greenhouse side window band (depth=1.53 -> cleanly proud of 1.48m beveled painted body!)
      const winShape = new THREE.Shape();
      if (isSuv) {
        winShape.moveTo(-1.38, 0.86);
        winShape.lineTo(0.82, 0.88);
        winShape.lineTo(0.42, 1.32);
        winShape.quadraticCurveTo(-0.32, 1.39, -1.22, 1.30);
        winShape.closePath();
      } else {
        winShape.moveTo(-1.24, 0.81);
        winShape.lineTo(0.76, 0.81);
        winShape.lineTo(0.28, 1.19);
        winShape.quadraticCurveTo(-0.32, 1.25, -0.88, 1.14);
        winShape.closePath();
      }
      const winGeo = new THREE.ExtrudeGeometry(winShape, { depth: 1.53, bevelEnabled: false });
      winGeo.translate(0, 0, -0.765);
      const winMesh = new THREE.Mesh(winGeo, carGlassMat);
      vg.add(winMesh);

      // Contrasting A/B/C roof pillars, chrome window beltline trim, subtle sky-reflection window glint, side mirrors & door handles!
      const beltY = isSuv ? 0.86 : 0.80;
      const topY = isSuv ? 1.34 : 1.20;
      const pilH = topY - beltY;
      for (const [px, tiltZ, pw] of [
        [isSuv ? 0.62 : 0.54, 0.56, 0.07],   // A-pillar
        [isSuv ? -0.10 : -0.14, 0.04, 0.09], // B-pillar
        [isSuv ? -0.86 : -0.84, -0.36, 0.09] // C-pillar
      ]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(pw, pilH, 1.55), carPillarMat);
        pil.position.set(px, beltY + pilH * 0.5, 0);
        pil.rotation.z = tiltZ;
        vg.add(pil);
      }
      // Subtle angled sky reflection glint across dark-tinted side glass + brushed chrome beltline & door handles
      const glint = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.075, 1.545), carGlassGlintMat);
      glint.position.set(-0.22, beltY + pilH * 0.58, 0);
      const beltTrim = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.032, 1.545), brushedChromeMat);
      beltTrim.position.set(-0.22, beltY - 0.01, 0);
      vg.add(glint, beltTrim);
      for (const sz of [-0.79, 0.79]) {
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.14), paintMat);
        mirror.position.set(0.68, beltY + 0.02, sz);
        vg.add(mirror);
        for (const hx of [0.16, -0.54]) {
          const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.04), brushedChromeMat);
          handle.position.set(hx, beltY - 0.12, sz * 0.96);
          vg.add(handle);
        }
      }
      if (isSuv) {
        for (const rz of [-0.52, 0.52]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.055, 0.045), brushedChromeMat);
          rail.position.set(-0.34, 1.44, rz);
          vg.add(rail);
        }
      }

      // Lower chrome rocker trim, metallic grille & bright LED DRL headlights + ruby taillights (visible side & front!)
      const rocker = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.055, 1.50), brushedChromeMat);
      rocker.position.set(0, 0.29, 0);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.26, 0.78), brushedChromeMat);
      grille.position.set(1.78, 0.48, 0);
      const headBand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 1.52), carHeadlightMat);
      headBand.position.set(1.68, 0.65, 0);
      const tailBand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.10, 1.52), carTaillightMat);
      tailBand.position.set(-1.66, 0.68, 0);
      vg.add(rocker, grille, headBand, tailBand);

      // 4 Deep recessed wheel arches + 3D rubber tires + 5-spoke metallic alloy rims
      const wellGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.16, 16);
      const tireGeo = new THREE.CylinderGeometry(0.275, 0.275, 0.20, 16);
      const rimGeo = new THREE.CylinderGeometry(0.185, 0.185, 0.215, 12);
      const hubGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.225, 8);
      for (const [wx, wz] of [[-1.08, -0.68], [1.08, -0.68], [-1.08, 0.68], [1.08, 0.68]]) {
        const well = new THREE.Mesh(wellGeo, wheelWellMat);
        well.rotation.x = Math.PI / 2; well.position.set(wx, 0.30, wz * 0.94);
        const tire = new THREE.Mesh(tireGeo, matteBlackMat);
        tire.rotation.x = Math.PI / 2; tire.position.set(wx, 0.28, wz);
        const rim = new THREE.Mesh(rimGeo, brushedChromeMat);
        rim.rotation.x = Math.PI / 2; rim.position.set(wx, 0.28, wz);
        const hub = new THREE.Mesh(hubGeo, matteBlackMat);
        hub.rotation.x = Math.PI / 2; hub.position.set(wx, 0.28, wz);
        vg.add(well, tire, rim, hub);
      }
      return vg;
    }

    const suvWhite = buildSculptedValetVehicle(true, carPaintPearl);
    suvWhite.position.set(77.35, gfY + 0.015, doorZ + 1.38);
    suvWhite.rotation.y = 0.07;
    const sedanDark = buildSculptedValetVehicle(false, carPaintObsidian);
    sedanDark.position.set(81.95, gfY + 0.015, doorZ + 1.62);
    sedanDark.rotation.y = -0.09;
    group.add(suvWhite, sedanDark);

    // 2 Sculpted Indoor Stone Potted Tropical Palm Planters flanking Valet Glass Doors (clear of Coach corner!)
    const potGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.56, 14);
    const potLeafGeo = new THREE.PlaneGeometry(0.72, 0.66);
    for (const px of [76.10, 83.65]) {
      const pot = new THREE.Mesh(potGeo, warmStoneGreigeMat);
      pot.position.set(px, gfY + 0.28, doorZ - 0.42);
      addStatic(pot);
      for (let li = 0; li < 6; li++) {
        const a = (li / 6) * Math.PI * 2;
        const lf = new THREE.Mesh(potLeafGeo, tropCanopyMat);
        lf.position.set(px + Math.cos(a) * 0.18, gfY + 0.86 + (li % 2) * 0.14, doorZ - 0.42 + Math.sin(a) * 0.18);
        lf.rotation.set(0.26, a, 0.14);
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
      fitFillText(c, 'PARKSON Elite', w * 0.5, 52, w * 0.82);
      c.fillStyle = '#ffffff';
      c.font = '700 16px "Montserrat", sans-serif';
      fitFillText(c, 'HAUTE BEAUTÉ • GF', w * 0.5, 82, w * 0.82);
      const brands = ['SK-II', 'DIOR BEAUTÉ', 'GIORGIO ARMANI', 'ALBION', 'ESTÉE LAUDER', 'LANCÔME', 'YSL BEAUTÉ'];
      c.font = '700 20px "Montserrat", sans-serif';
      brands.forEach((b, i) => {
        const by = 138 + i * 48;
        c.fillStyle = 'rgba(255,255,255,0.12)';
        c.fillRect(24, by - 18, w - 48, 34);
        c.fillStyle = i === 0 ? '#fca5a5' : '#ffffff';
        fitFillText(c, b, w * 0.5, by + 4, (w - 48) * 0.86);
      });
    }, { key: 'luxeg_parkson_digital_dir_v2', isSignage: true });
    const parkDirMat = new THREE.MeshStandardMaterial({
      map: parkDirTex,
      emissive: '#ffffff',
      emissiveMap: parkDirTex,
      emissiveIntensity: 0.88,
      roughness: 0.14
    });

    // Chunky 3D faceted crystal glass-block vertical pilasters flanking BOTH edges of Parkson G320 piers (capped cleanly below eaveY!)
    const blockGeo = new THREE.BoxGeometry(0.32, 0.34, 0.34);
    const sparkleGeo = new THREE.OctahedronGeometry(0.055, 0);
    const pierZs = [-21.95, -8.6, 8.6, 21.95];
    for (const pz of pierZs) {
      for (const dz of [-0.96, 0.96]) {
        const zCol = pz + dz;
        // Brushed-gold vertical channel frame housing stacked 3D crystal glass blocks (top gfY+3.87m < eaveY!)
        const backRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.86, 0.42), crystalFrameGoldMat);
        backRail.position.set(172.02, gfY + 1.94, zCol);
        addStatic(backRail);
        for (let b = 0; b < 9; b++) {
          const by = gfY + 0.24 + b * 0.42;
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

    // Interior GUERLAIN black-canopy beauty counter inside Parkson G320 open threshold (next to DIOR/SK-II, f17!)
    const guerlainTex = makeCanvasTex(THREE, 256, 64, (c, w, h) => {
      c.fillStyle = '#0d0e11';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#d4af37';
      c.fillRect(0, h - 5, w, 5);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 32px Georgia, "Times New Roman", serif';
      fitFillText(c, 'G U E R L A I N', w * 0.5, h * 0.48, w * 0.84);
    }, { key: 'parkson_guerlain_canopy_v1', isSignage: true });
    const guerlainHeaderMat = new THREE.MeshStandardMaterial({
      map: guerlainTex,
      emissive: '#fffbeb',
      emissiveMap: guerlainTex,
      emissiveIntensity: 0.38,
      roughness: 0.24
    });
    const gBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.96, 2.90), glossBlackMat);
    gBase.position.set(174.8, gfY + 0.48, 4.2);
    const gTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 2.98), brushedGoldMat);
    gTop.position.set(174.8, gfY + 0.98, 4.2);
    const gCanopy = new THREE.Mesh(
      new THREE.BoxGeometry(1.30, 0.44, 3.10),
      [matteBlackMat, guerlainHeaderMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat]
    );
    gCanopy.position.set(174.8, gfY + 3.22, 4.2);
    addStatic(gBase); addStatic(gTop); addStatic(gCanopy);
    for (const dz of [-1.42, 1.42]) {
      const gPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.15, 0.08), matteBlackMat);
      gPost.position.set(174.8, gfY + 2.04, 4.2 + dz);
      addStatic(gPost);
    }
  }

  // 2H. DENZA Luxury EV Showroom (G318 / G314: dynamically synced strictly inside live lot, 0 straddle on Fred Perry / TSL!)
  const storesGF = Array.isArray(ctx.STORES) ? ctx.STORES.filter((s) => s.floor === 1) : [];
  const denzaStore = storesGF.find((s) => s.lot === 'G318' || s.lot === 'G314' || /DENZA/i.test(s.name || ''));
  const dzX = denzaStore ? denzaStore.x : 129.10;
  const dzW = denzaStore ? denzaStore.width : 7.8;
  const dzHalf = dzW * 0.5;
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
      fitFillText(c, 'D E N Z A', w * 0.5, 196, w * 0.84);
      c.fillStyle = '#93c5fd';
      c.font = '500 18px "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'BYD LUXURY EV  •  D9 FLAGSHIP MPV', w * 0.5, 232, w * 0.84);
    }, { key: 'denza_g314_backdrop', isSignage: true });
    const denzaWallMat = new THREE.MeshStandardMaterial({
      map: denzaBackdropTex,
      emissive: '#ffffff',
      emissiveMap: denzaBackdropTex,
      emissiveIntensity: 0.35,
      roughness: 0.32
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(4.0, dzW - 0.6), 3.84), denzaWallMat);
    backWall.position.set(dzX, gfY + 1.92, 28.4);
    backWall.rotation.y = Math.PI;
    addStatic(backWall);

    // Showroom terrazzo floor pad strictly inside lot G318/G314
    const showFloor = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(4.2, dzW - 0.36), 5.2), matteWhiteMat);
    showFloor.rotation.x = -Math.PI / 2;
    showFloor.position.set(dzX, gfY + 0.010, 25.9);
    addStatic(showFloor);

    // Frameless glass showroom portal mullions flanking open central bay strictly inside lot & below eaveY!
    const mOuter = dzHalf - 0.16;
    const mInner = Math.max(1.2, dzHalf - 1.95);
    for (const mx of [dzX - mOuter, dzX - mInner, dzX + mInner, dzX + mOuter]) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.84, 0.12), matteBlackMat);
      mul.position.set(mx, gfY + 1.92, 23.25);
      addStatic(mul);
    }
    // Glowing circular white-ring / blue-droplet DENZA emblem medallions mounted on left & right front glass panes (b14!)
    const denzaEmblemTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(w * 0.5, h * 0.5, 48, 0, Math.PI * 2);
      c.stroke();
      const dg = c.createLinearGradient(0, 22, 0, 102);
      dg.addColorStop(0, '#60a5fa');
      dg.addColorStop(1, '#1d4ed8');
      c.fillStyle = dg;
      c.beginPath();
      c.moveTo(w * 0.5, 24);
      c.bezierCurveTo(w * 0.5 + 28, 56, w * 0.5 + 24, 92, w * 0.5, 100);
      c.bezierCurveTo(w * 0.5 - 24, 92, w * 0.5 - 28, 56, w * 0.5, 24);
      c.fill();
      c.strokeStyle = '#e0f2fe';
      c.lineWidth = 3;
      c.stroke();
    }, { key: 'denza_glass_medallion_v1', isSignage: true });
    const denzaEmblemMat = new THREE.MeshStandardMaterial({
      map: denzaEmblemTex,
      emissive: '#93c5fd',
      emissiveMap: denzaEmblemTex,
      emissiveIntensity: 0.95,
      transparent: true,
      depthWrite: false,
      roughness: 0.18
    });
    const paneW = Math.max(0.8, mOuter - mInner - 0.06);
    for (const gx of [dzX - (mOuter + mInner) * 0.5, dzX + (mOuter + mInner) * 0.5]) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(paneW, 3.80), glassVitrineMat);
      pane.position.set(gx, gfY + 1.92, 23.25);
      pane.rotation.y = Math.PI;
      addStatic(pane);
      const med = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), denzaEmblemMat);
      med.position.set(gx, gfY + 2.02, 23.20);
      med.rotation.y = Math.PI;
      addStatic(med);
    }

    // Overhead ceiling track spotlight rail inside DENZA showroom illuminating the D9 MPV (b14!)
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(Math.max(3.8, dzW - 1.0), 0.06, 0.08), matteBlackMat);
    trackRail.position.set(dzX, gfY + 3.74, 24.55);
    addStatic(trackRail);
    const spotBodyGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.16, 10);
    for (let si = -1.5; si <= 1.5; si += 1.0) {
      const sp = new THREE.Mesh(spotBodyGeo, matteBlackMat);
      sp.position.set(dzX + si * 1.35, gfY + 3.63, 24.55);
      sp.rotation.x = 0.42;
      addStatic(sp);
    }
  }

  const denzaCar = new THREE.Group();
  denzaCar.position.set(dzX + 0.45, gfY, 25.5);
  denzaCar.rotation.y = Math.PI + 0.22; // angled toward GF Oval concourse!
  // Photo-matched silver-grey/gunmetal D9 MPV paint (b14!) with interned MeshStandardMaterial (0 MeshPhysicalMaterial!)
  const carPaintMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#7b8494', roughness: 0.14, metalness: 0.78 }));
  const carGlassMat = internMaterial(new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.08, metalness: 0.25 }));
  const drlMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#e0f2fe', emissiveIntensity: 1.8 });
  drlMat.userData = { animated: true, noIntern: true };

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

  // Angled white-marble reception desk strictly inside Denza showroom G314 (Frame 08)
  const denzaDesk = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.02, 0.68), glossWhiteMat);
  denzaDesk.position.set(dzX - 2.30, gfY + 0.51, 24.8);
  addStatic(denzaDesk);

  // (Purged duplicate North-wall 2I CHANEL portrait pilaster beside Lacoste so POV-27 has zero screen-right duplicate!)

  // 2J. LACOSTE GF (G351 / G359: dynamically synced strictly inside live lot & capped below eaveY!)
  const lacStore = storesGF.find((s) => s.lot === 'G351' || s.lot === 'G359' || /LACOSTE/i.test(s.name || ''));
  const lacX = lacStore ? lacStore.x : 64.18;
  const lacW = lacStore ? lacStore.width : 10.2;
  const lacOff = Math.max(2.5, lacW * 0.5 - 0.36);
  for (const lx of [lacX - lacOff, lacX + lacOff]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.76, 0.34), warmOakMat);
    post.position.set(lx, gfY + 1.88, -22.86);
    addStatic(post);
  }
  const lacosteBeam = new THREE.Mesh(new THREE.BoxGeometry(Math.max(4.0, lacW - 0.30), 0.30, 0.34), warmOakMat);
  lacosteBeam.position.set(lacX, gfY + 3.72, -22.86);
  addStatic(lacosteBeam);

  // ==========================================================================
  // 2L. ROUND-35 LUXE G ARCHITECTURAL COHESION (b08–b14 / f12 / f17):
  //     - Continuous recessed ceiling channel w/ square floating backlit gypsum
  //       coffers (warm perimeter cove + centered twin recessed downlights) &
  //       flanking linear AC slot diffusers across solid GF LUXE G galleries
  //     - 4th ceiling-capital brushed-brass ring on all LUXE G / North Oval
  //       columns + full brushed-pewter/4-ring/marble-plinth jackets on the 4
  //       South/East Oval GF structural columns
  //     - Thin continuous crimson/burgundy linear perimeter floor inlay stripe
  //     - Sculpted white & metallic-bronze oval pebble seating pods + low grey
  //       rectangular planters tucked beside columns (ZERO circulation block!)
  //     - Matte-black open-frame architectural pop-up pavilion over GK3E kiosk
  //     - Bespoke 3D hero portals/interiors for LANCÔME (G328), L'OCCITANE
  //       (G345-G347), FURLA (G348-G349), LAMY (G341A) & FRED PERRY (G317)
  // ==========================================================================
  {
    const ceilY = gfY + 5.33;
    const luxeCoveMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.30, 0.98, 0.58),
      toneMapped: false
    });
    const luxeDownlightMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.42, 1.36, 1.22),
      toneMapped: false
    });
    const acSlotMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.45, metalness: 0.60 });

    // 1. Square Floating Backlit Gypsum Coffers + Twin Recessed Downlights + Flanking Linear AC Slot Diffusers
    const cofferGeo = new THREE.BoxGeometry(2.15, 0.11, 2.15);
    const coveRimGeo = new THREE.BoxGeometry(2.26, 0.036, 2.26);
    const twinLampGeo = new THREE.CircleGeometry(0.055, 10);
    const cofferCoords = [
      // North LUXE G gallery (z = -14.8, clear of pov-27-hero.js x=115.4..141.0, z=-18.8)
      [64, -14.8], [70, -14.8], [76, -14.8], [82, -14.8], [88, -14.8], [94, -14.8], [100, -14.8], [106, -14.8],
      // North-East Oval gallery (z = -18.8)
      [146, -18.8], [152, -18.8], [158, -18.8], [164, -18.8],
      // South LUXE G gallery (z = +14.8, clear of Valet Hall x=74..85)
      [64, 14.8], [70, 14.8], [90, 14.8], [96, 14.8], [102, 14.8], [108, 14.8],
      // South Oval gallery (z = +18.8)
      [124, 18.8], [130, 18.8], [136, 18.8], [142, 18.8], [148, 18.8], [154, 18.8], [160, 18.8]
    ];
    for (const [cx, cz] of cofferCoords) {
      const cof = new THREE.Mesh(cofferGeo, matteWhiteMat);
      cof.position.set(cx, ceilY - 0.11, cz);
      addStatic(cof);
      const cove = new THREE.Mesh(coveRimGeo, luxeCoveMat);
      cove.position.set(cx, ceilY - 0.035, cz);
      addStatic(cove);
      for (const dx of [-0.22, 0.22]) {
        const lamp = new THREE.Mesh(twinLampGeo, luxeDownlightMat);
        lamp.rotation.x = Math.PI / 2;
        lamp.position.set(cx + dx, ceilY - 0.168, cz);
        addStatic(lamp);
      }
    }
    // Flanking continuous linear AC slot diffusers along the recessed coffer channels
    for (const [ax, az, aw] of [
      [85.0, -13.1, 46.0], [85.0, -16.5, 46.0],
      [155.0, -17.1, 22.0], [155.0, -20.5, 22.0],
      [99.0, 13.1, 22.0], [99.0, 16.5, 22.0],
      [142.0, 17.1, 40.0], [142.0, 20.5, 40.0]
    ]) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(aw, 0.024, 0.085), acSlotMat);
      slot.position.set(ax, ceilY - 0.014, az);
      addStatic(slot);
    }

    // 2. LUXE G / Oval Brushed Pewter Columns — 4th Ceiling-Capital Brass Ring + Omitted South/East Oval Columns
    const pewterColMat = new THREE.MeshStandardMaterial({ color: '#6b6f76', roughness: 0.26, metalness: 0.82 });
    const veinedPlinthMat = new THREE.MeshStandardMaterial({ color: '#edeae4', roughness: 0.22, metalness: 0.06 });
    const capRingGeoLuxe = new THREE.CylinderGeometry(0.614, 0.614, 0.078, 16, 1, true);
    const capRingGeoOval = new THREE.CylinderGeometry(0.628, 0.628, 0.078, 16, 1, true);
    // Add 4th top ceiling-capital brass accent ring to existing 6 LUXE G columns + 4 North Oval columns
    for (const [cx, cz] of [
      [70.2, -6.8], [70.2, 6.8], [85.0, -6.8], [85.0, 6.8], [99.8, -6.8], [99.8, 6.8]
    ]) {
      const cap = new THREE.Mesh(capRingGeoLuxe, brushedGoldMat);
      cap.position.set(cx, gfY + 5.18, cz);
      addStatic(cap);
    }
    for (const colIdx of [5, 6, 7, 8]) {
      const a = ((colIdx + 0.5) / 10) * Math.PI * 2;
      const cap = new THREE.Mesh(capRingGeoOval, brushedGoldMat);
      cap.position.set(138.0 + Math.cos(a) * 20.4, gfY + 5.18, Math.sin(a) * 13.7);
      addStatic(cap);
    }
    // Wrap the 4 omitted South/East Oval GF structural columns (colIdx 1, 2, 3, 4) with pewter shaft, 4 brass rings & marble plinth
    const seShaftGeo = new THREE.CylinderGeometry(0.622, 0.622, 4.96, 16, 1, true);
    const sePlinthGeo = new THREE.CylinderGeometry(0.650, 0.658, 0.36, 16);
    for (const colIdx of [1, 2, 3, 4]) {
      const a = ((colIdx + 0.5) / 10) * Math.PI * 2;
      const cx = 138.0 + Math.cos(a) * 20.4;
      const cz = Math.sin(a) * 13.7;
      const shaft = new THREE.Mesh(seShaftGeo, pewterColMat);
      shaft.position.set(cx, gfY + 0.36 + 2.48, cz);
      addStatic(shaft);
      const plinth = new THREE.Mesh(sePlinthGeo, veinedPlinthMat);
      plinth.position.set(cx, gfY + 0.18, cz);
      addStatic(plinth);
      for (const by of [1.22, 2.52, 3.82, 5.18]) {
        const ring = new THREE.Mesh(capRingGeoOval, brushedGoldMat);
        ring.position.set(cx, gfY + by, cz);
        addStatic(ring);
      }
    }

    // 3. Thin Continuous Crimson/Burgundy Linear Perimeter Floor Inlay Stripe along LUXE G Column Line (b12!)
    const burgundyInlayMat = new THREE.MeshStandardMaterial({ color: '#6e1828', roughness: 0.18, metalness: 0.08 });
    for (const [ix, iz, iw] of [
      [86.0, -7.85, 48.0],
      [86.0, 7.85, 48.0],
      [137.0, 15.10, 46.0]
    ]) {
      const inlay = new THREE.Mesh(new THREE.PlaneGeometry(iw, 0.11), burgundyInlayMat);
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.set(ix, gfY + 0.014, iz);
      addStatic(inlay);
    }

    // 4. Sculpted White & Metallic-Bronze Oval Pebble Seating Pods + Low Grey Rectangular Planters (tucked beside columns!)
    const bronzePodMat = new THREE.MeshStandardMaterial({ color: '#7a6348', roughness: 0.28, metalness: 0.72 });
    const planterGreyMat = new THREE.MeshStandardMaterial({ color: '#71757c', roughness: 0.55, metalness: 0.08 });
    const pebbleSeatGeo = new THREE.CylinderGeometry(0.68, 0.72, 0.42, 16);
    const pebbleRimGeo = new THREE.CylinderGeometry(0.74, 0.76, 0.18, 16);
    const planterBoxGeo = new THREE.BoxGeometry(1.16, 0.44, 0.46);
    const bushGeo = new THREE.DodecahedronGeometry(0.24, 0);
    for (const [px, pz, zDir] of [
      [70.2, 8.65, 1],
      [99.8, -8.65, -1]
    ]) {
      const seat = new THREE.Mesh(pebbleSeatGeo, glossWhiteMat);
      seat.scale.set(1.25, 1, 0.72);
      seat.position.set(px, gfY + 0.21, pz);
      addStatic(seat);
      const cradle = new THREE.Mesh(pebbleRimGeo, bronzePodMat);
      cradle.scale.set(1.28, 1, 0.75);
      cradle.position.set(px, gfY + 0.09, pz);
      addStatic(cradle);
      const planter = new THREE.Mesh(planterBoxGeo, planterGreyMat);
      planter.position.set(px + 1.38, gfY + 0.22, pz - zDir * 0.12);
      addStatic(planter);
      for (const bx of [-0.32, 0, 0.32]) {
        const bush = new THREE.Mesh(bushGeo, bx === 0 ? foliageLightMat : foliageMat);
        bush.position.set(px + 1.38 + bx, gfY + 0.56, pz - zDir * 0.12);
        addStatic(bush);
      }
    }

    // 5. Sleek Matte-Black Open-Frame Architectural Pop-Up Pavilion framing GK3E Tom Ford Kiosk (x=108.5, z=-13.5)
    {
      const kx = 108.5;
      const kz = -13.5;
      const pw = 3.6;
      const pd = 2.6;
      const ph = 3.15;
      const postGeo = new THREE.BoxGeometry(0.075, ph, 0.075);
      for (const dx of [-pw * 0.5, pw * 0.5]) {
        for (const dz of [-pd * 0.5, pd * 0.5]) {
          const p = new THREE.Mesh(postGeo, matteBlackMat);
          p.position.set(kx + dx, gfY + ph * 0.5, kz + dz);
          addStatic(p);
        }
      }
      for (const dz of [-pd * 0.5, pd * 0.5]) {
        const beamX = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.12, 0.08), matteBlackMat);
        beamX.position.set(kx, gfY + ph, kz + dz);
        addStatic(beamX);
      }
      for (const dx of [-pw * 0.5, pw * 0.5]) {
        const beamZ = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, pd + 0.08), matteBlackMat);
        beamZ.position.set(kx + dx, gfY + ph, kz);
        addStatic(beamZ);
      }
      const pavLed = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.16, 0.03, 0.04), luxeCoveMat);
      pavLed.position.set(kx, gfY + ph - 0.06, kz + pd * 0.5 - 0.04);
      addStatic(pavLed);
    }

    // 6. LANCÔME (G328) Hero Interior: Angled Matte-Black Fascia Lip, Circular Backlit Ceiling Halo & Blue-Lit Perfume Tower (b12/f12!)
    const lancomeStore = storesGF.find((s) => s.lot === 'G328' || /LANC[OÔ]ME/i.test(s.name || ''));
    if (lancomeStore) {
      const lx = lancomeStore.x;
      const lw = lancomeStore.width;
      const angledLip = new THREE.Mesh(new THREE.BoxGeometry(Math.max(4.0, lw - 0.2), 0.24, 0.34), matteBlackMat);
      angledLip.position.set(lx, gfY + 3.74, -23.12);
      angledLip.rotation.x = 0.22;
      addStatic(angledLip);
      const ceilHalo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.065, 8, 24), coolLedMat);
      ceilHalo.rotation.x = Math.PI / 2;
      ceilHalo.position.set(lx, gfY + 3.58, -24.85);
      addStatic(ceilHalo);
      // Glowing blue-lit tiered acrylic perfume tower
      const blueAcrylicMat = new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0ea5e9',
        emissiveIntensity: 0.85,
        roughness: 0.14,
        transparent: true,
        opacity: 0.82
      });
      for (let t = 0; t < 4; t++) {
        const tierR = 0.56 - t * 0.08;
        const tier = new THREE.Mesh(new THREE.CylinderGeometry(tierR, tierR + 0.02, 0.38, 12), blueAcrylicMat);
        tier.position.set(lx + 1.45, gfY + 0.42 + t * 0.46, -24.45);
        addStatic(tier);
      }
    }

    // 7. L'OCCITANE (G345-G347) Hero Portal: Warm Greige-Taupe Stucco Piers & Twin Tall Brass-Framed Arched Windows (b10!)
    const locStore = storesGF.find((s) => s.lot === 'G345-G347' || /OCCITANE/i.test(s.name || ''));
    if (locStore) {
      const ox = locStore.x;
      const ow = locStore.width;
      const stuccoMat = new THREE.MeshStandardMaterial({ color: '#b8aa96', roughness: 0.58, metalness: 0.04 });
      const archGeo = new THREE.TorusGeometry(0.56, 0.042, 8, 16, Math.PI);
      const off = Math.max(1.2, ow * 0.5 - 0.72);
      for (const sx of [ox - off, ox + off]) {
        const arch = new THREE.Mesh(archGeo, brushedGoldMat);
        arch.position.set(sx, gfY + 2.55, -23.02);
        addStatic(arch);
        for (const dx of [-0.56, 0.56]) {
          const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.55, 0.12), brushedGoldMat);
          jamb.position.set(sx + dx, gfY + 1.275, -23.02);
          addStatic(jamb);
        }
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.42, 0.24), stuccoMat);
        plinth.position.set(sx, gfY + 0.21, -23.02);
        addStatic(plinth);
      }
    }

    // 8. FURLA (G348-G349 / G327) Hero Interior: Tall Champagne-Brass Vertical Shelving Frames & Lit White Handbag Pedestals (b11!)
    const furlaStore = storesGF.find((s) => s.lot === 'G348-G349' || s.lot === 'G327' || /FURLA/i.test(s.name || ''));
    if (furlaStore) {
      const fx = furlaStore.x;
      const fw = furlaStore.width;
      const fSpan = Math.max(1.4, fw * 0.5 - 0.85);
      for (const sx of [fx - fSpan, fx + fSpan]) {
        for (const dx of [-0.48, 0.48]) {
          const upright = new THREE.Mesh(new THREE.BoxGeometry(0.045, 3.45, 0.045), brushedGoldMat);
          upright.position.set(sx + dx, gfY + 1.725, -24.35);
          addStatic(upright);
        }
        for (const sy of [0.85, 1.65, 2.45]) {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.045, 0.42), glossWhiteMat);
          shelf.position.set(sx, gfY + sy, -24.35);
          addStatic(shelf);
        }
        const ped = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.78, 0.56), glossWhiteMat);
        ped.position.set(sx, gfY + 0.39, -23.75);
        addStatic(ped);
      }
    }

    // 9. LAMY (G341A / G341B2) Hero Vitrine: Matte-White Architectural Portal & Illuminated Bright-White Pen Display Vitrines (b08!)
    const lamyStore = storesGF.find((s) => s.lot === 'G341A' || s.lot === 'G341B2' || /LAMY/i.test(s.name || ''));
    if (lamyStore) {
      const mx = lamyStore.x;
      const mw = lamyStore.width;
      const mOff = Math.max(1.2, mw * 0.5 - 0.24);
      for (const px of [mx - mOff, mx + mOff]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.76, 0.28), matteWhiteMat);
        pil.position.set(px, gfY + 1.88, -22.96);
        addStatic(pil);
      }
      const vitrineBase = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.8, mw - 1.4), 0.92, 0.62), glossWhiteMat);
      vitrineBase.position.set(mx, gfY + 0.46, -24.25);
      const vitrineTop = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.75, mw - 1.45), 0.04, 0.58), coolLedMat);
      vitrineTop.position.set(mx, gfY + 0.94, -24.25);
      const vitrineGlass = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.8, mw - 1.4), 0.34, 0.62), glassVitrineMat);
      vitrineGlass.position.set(mx, gfY + 1.12, -24.25);
      addStatic(vitrineBase); addStatic(vitrineTop); addStatic(vitrineGlass);
    }

    // 10. FRED PERRY (G317 / G314A) Left Glass Pane White Laurel-Wreath Decal (b14!)
    const fpStore = storesGF.find((s) => s.lot === 'G317' || s.lot === 'G314A' || /FRED\s*PERRY/i.test(s.name || ''));
    if (fpStore) {
      const laurelTex = makeCanvasTex(THREE, 128, 128, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        c.strokeStyle = '#ffffff';
        c.lineWidth = 6;
        c.beginPath();
        c.arc(w * 0.5, h * 0.52, 38, 0.32 * Math.PI, 1.38 * Math.PI);
        c.stroke();
        c.beginPath();
        c.arc(w * 0.5, h * 0.52, 38, -0.38 * Math.PI, 0.68 * Math.PI);
        c.stroke();
      }, { key: 'fredperry_laurel_decal_v1', isSignage: true });
      const laurelMat = new THREE.MeshBasicMaterial({
        map: laurelTex,
        transparent: true,
        opacity: 0.92,
        depthWrite: false
      });
      const decal = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), laurelMat);
      decal.rotation.y = Math.PI;
      decal.position.set(fpStore.x - fpStore.width * 0.5 + 0.95, gfY + 1.95, 23.16);
      addStatic(decal);
    }
  }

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
    fitFillText(c, 'TAKE BACK', w * 0.5, 90, w * 0.84);
    fitFillText(c, 'THE TAP', w * 0.5, 126, w * 0.84);
    c.font = '500 16px "Helvetica Neue", Arial, sans-serif';
    c.fillStyle = '#dbeafe';
    fitFillText(c, '1 UTAMA ECO REFILL', w * 0.5, 330, w * 0.84);
  }, { isSignage: true });
  const tapFaceMat = internMaterial(new THREE.MeshStandardMaterial({ map: tapTex, roughness: 0.25 }));
  const tapStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 1.38, 0.14),
    [brushedChromeMat, brushedChromeMat, brushedChromeMat, brushedChromeMat, tapFaceMat, tapFaceMat]
  );
  tapStand.position.set(119.5, gfY + 0.69, 15.0);
  addStatic(tapStand);

  // Globally intern all remaining static materials in this module for minimal shader variants & draw calls
  group.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (Array.isArray(obj.material)) {
      for (let i = 0; i < obj.material.length; i++) obj.material[i] = internMaterial(obj.material[i]);
    } else {
      obj.material = internMaterial(obj.material);
    }
  });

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
