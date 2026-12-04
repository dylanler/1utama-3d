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

  // Sculpted organic broadleaf tropical leaf geometry (replaces primitive green triangular/box wedges!)
  const foliageDarkMat = new THREE.MeshStandardMaterial({ color: '#1b5126', roughness: 0.74, metalness: 0.02, side: THREE.DoubleSide });
  const foliageMidMat = new THREE.MeshStandardMaterial({ color: '#2d6e35', roughness: 0.70, metalness: 0.02, side: THREE.DoubleSide });
  const foliageLightMat = new THREE.MeshStandardMaterial({ color: '#498c42', roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
  const barkStemMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.85, metalness: 0.02 });
  const soilMulchMat = new THREE.MeshStandardMaterial({ color: '#2b2016', roughness: 0.94, metalness: 0.0 });
  const travertineStoneMat = new THREE.MeshStandardMaterial({ color: '#e9e2d5', roughness: 0.42, metalness: 0.05 });
  const bronzePlinthMat = new THREE.MeshStandardMaterial({ color: '#4a3a29', roughness: 0.36, metalness: 0.62 });

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(0.11, 0.08, 0.15, 0.24, 0.08, 0.36);
  leafShape.bezierCurveTo(0.04, 0.42, 0.01, 0.46, 0, 0.49);
  leafShape.bezierCurveTo(-0.01, 0.46, -0.04, 0.42, -0.08, 0.36);
  leafShape.bezierCurveTo(-0.15, 0.24, -0.11, 0.08, 0, 0);
  const sculptedLeafGeo = new THREE.ShapeGeometry(leafShape, 8);
  const stemCylGeo = new THREE.CylinderGeometry(0.018, 0.032, 0.42, 6);
  const leafMats = [foliageDarkMat, foliageMidMat, foliageLightMat];

  function addStatic(mesh) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  }

  // Sculpted 3-tier layered broadleaf tropical foliage shrub (woody stems + cascading organic leaves!)
  function addLeafTuft(parent, x, y, z, scale = 1.0) {
    const stem = new THREE.Mesh(stemCylGeo, barkStemMat);
    stem.position.set(x, y - 0.12 * scale, z);
    stem.scale.setScalar(scale);
    stem.castShadow = false;
    parent.add(stem);

    const tiers = [
      { count: 6, yOff: -0.08, tilt: 0.88, r: 0.09, sc: 1.05, phase: 0.0 },
      { count: 5, yOff: 0.08,  tilt: 0.58, r: 0.07, sc: 0.92, phase: 0.55 },
      { count: 4, yOff: 0.20,  tilt: 0.32, r: 0.04, sc: 0.72, phase: 1.15 }
    ];
    for (let t = 0; t < tiers.length; t++) {
      const tr = tiers[t];
      for (let b = 0; b < tr.count; b++) {
        const a = (b / tr.count) * Math.PI * 2 + tr.phase;
        const leaf = new THREE.Mesh(sculptedLeafGeo, leafMats[(t + b) % 3]);
        leaf.position.set(
          x + Math.cos(a) * tr.r * scale,
          y + tr.yOff * scale,
          z + Math.sin(a) * tr.r * scale
        );
        leaf.rotation.order = 'YXZ';
        leaf.rotation.y = a;
        leaf.rotation.x = tr.tilt;
        leaf.scale.setScalar(scale * tr.sc);
        leaf.castShadow = false;
        parent.add(leaf);
      }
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
    if (floorY === Y2F) {
      addTwinBins(68.5, floorY, -11.7);
      addTwinBins(102.0, floorY, 11.7);
    }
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

    // ROUND-31 POV-31 FIX (#489): Suppress stray duplicate 1F & 2F SK-II cosmetics backwall murals inside East Parkson
    // (SK-II belongs strictly inside GF Parkson G320!) and replace with floor-accurate 1F Apparel & 2F Home/Kids galleries!
    if (ctx.architecture && ctx.architecture.root) {
      pruneArchBoxes(THREE, ctx.architecture.root, [
        { minX: 176.28, maxX: 176.50, minY: Y1F - 0.1, maxY: Y2F + 4.8, minZ: -22.9, maxZ: 22.9 }
      ]);
    }
    function makeParksonDeptBackwallMat(key, deptTitle, subTitle, palette) {
      const tex = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
        const bg = c.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, palette.top);
        bg.addColorStop(0.65, palette.mid);
        bg.addColorStop(1, palette.bot);
        c.fillStyle = bg;
        c.fillRect(0, 0, w, h);
        // 4 Illuminated luxury department bays (ZERO SK-II red banners!)
        for (let b = 0; b < 4; b++) {
          const bx = 18 + b * 122;
          c.fillStyle = palette.bay;
          c.fillRect(bx, 56, 108, 178);
          c.strokeStyle = palette.trim;
          c.lineWidth = 3;
          c.strokeRect(bx, 56, 108, 178);
          // Warm backlit shelving / garment rail glow
          const gl = c.createLinearGradient(bx, 60, bx, 145);
          gl.addColorStop(0, 'rgba(255, 244, 214, 0.52)');
          gl.addColorStop(1, 'rgba(255, 244, 214, 0)');
          c.fillStyle = gl;
          c.fillRect(bx + 4, 60, 100, 82);
          for (let sh = 0; sh < 3; sh++) {
            const sy = 104 + sh * 42;
            c.fillStyle = palette.shelf;
            c.fillRect(bx + 10, sy, 88, 5);
            for (let it = 0; it < 4; it++) {
              c.fillStyle = palette.items[(b + sh + it) % palette.items.length];
              c.fillRect(bx + 14 + it * 21, sy - 22, 15, 21);
            }
          }
        }
        // Refined architectural header band
        c.fillStyle = palette.hdrBg;
        c.fillRect(0, 0, w, 44);
        c.fillStyle = palette.hdrFg;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '700 18px Georgia, serif';
        c.fillText(deptTitle, w * 0.5, 16);
        c.font = '600 11px "Inter", Arial, sans-serif';
        c.fillStyle = palette.trim;
        c.fillText(subTitle, w * 0.5, 34);
      }, { repeatX: 3, repeatY: 1, key });
      return new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#fff6e4',
        emissiveMap: tex,
        emissiveIntensity: 0.22,
        roughness: 0.44
      });
    }
    const p1ApparelMat = makeParksonDeptBackwallMat(
      'parkson_1f_apparel_backwall_r31',
      'PARKSON Elite  •  APPAREL & MENSWEAR',
      'TAILORING  •  CONTEMPORARY FASHION  •  LEVEL 1',
      {
        top: '#dfd8cc', mid: '#cfc6b8', bot: '#9e9588',
        bay: '#ece6db', trim: '#b89b5e', shelf: '#6e5842',
        hdrBg: '#23252a', hdrFg: '#f8fafc',
        items: ['#2d3a4b', '#8b6f56', '#d6cfc4', '#4b5563', '#7c2d3a']
      }
    );
    const p2HomeMat = makeParksonDeptBackwallMat(
      'parkson_2f_home_backwall_r31',
      'PARKSON Elite  •  HOME & KIDS LIVING',
      'BEDDING  •  KITCHENWARE  •  TOYS & LIFESTYLE  •  LEVEL 2',
      {
        top: '#e7e2d8', mid: '#dad2c4', bot: '#afa596',
        bay: '#f3eee4', trim: '#c59d4a', shelf: '#8c6945',
        hdrBg: '#1e2430', hdrFg: '#f8fafc',
        items: ['#3b82f6', '#e2d7c5', '#d97706', '#64748b', '#10b981']
      }
    );
    const p1Back = new THREE.Mesh(new THREE.PlaneGeometry(44.6, 4.35), p1ApparelMat);
    p1Back.rotation.y = -Math.PI / 2;
    p1Back.position.set(176.28, Y1F + 2.18, 0);
    const p2Back = new THREE.Mesh(new THREE.PlaneGeometry(44.6, 4.35), p2HomeMat);
    p2Back.rotation.y = -Math.PI / 2;
    p2Back.position.set(176.28, Y2F + 2.18, 0);
    addStatic(p1Back);
    addStatic(p2Back);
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

  // 2D. 1F PADINI CONCEPT STORE (F331: x=125.0, z=-23.2, y=12.0) — Gold-framed mannequin plinths strictly inside F331
  {
    const plinthGeo = new THREE.BoxGeometry(2.4, 0.36, 0.95);
    const bodyGeo = new THREE.CylinderGeometry(0.18, 0.24, 1.35, 10);
    for (const dx of [-4.2, 0.0, 4.2]) {
      const plinth = new THREE.Mesh(plinthGeo, satinWhiteMat);
      plinth.position.set(125.0 + dx, Y1F + 0.18, -23.5);
      addStatic(plinth);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.05, 1.0), goldTrimMat);
      trim.position.set(125.0 + dx, Y1F + 0.37, -23.5);
      addStatic(trim);
      for (const mx of [-0.55, 0.55]) {
        const man = new THREE.Mesh(bodyGeo, satinWhiteMat);
        man.position.set(125.0 + dx + mx, Y1F + 1.08, -23.5);
        addStatic(man);
      }
    }
  }

  // 2E. POV-28 CLEANED: Subtle recessed warm LED storefront soffit cove strip tracing 1F Highstreet South walkway!
  //     (Purged duplicate double-stacked Nando's fascia/orange-striped wall, duplicate XIXILI placeholder box +
  //      cone/ball mannequins, and overlapping Starbucks/Shake Shack overlays so single-owner storefronts &
  //      upcoming pov-28-hero.js render conflict-free!)
  {
    const stores1F = Array.isArray(ctx.STORES) ? ctx.STORES.filter((s) => s.floor === 2) : [];
    const find1F = (lotMatch, nameRe, fallbackX, fallbackW) => {
      const st = stores1F.find((s) => s.lot === lotMatch || nameRe.test(s.name || ''));
      return st ? { x: st.x, w: st.width } : { x: fallbackX, w: fallbackW };
    };
    const stXixili = find1F('F349-F350', /XIXILI/i, 73.70, 10.6);
    const stShake = find1F('F352B', /SHAKE\s*SHACK/i, 48.53, 5.54);

    const hsSoffitMinX = Math.min(stShake.x - stShake.w * 0.5, 45.8);
    const hsSoffitMaxX = Math.max(stXixili.x + stXixili.w * 0.5, 79.2);
    const hsCoveLen = hsSoffitMaxX - hsSoffitMinX;
    const hsCove = new THREE.Mesh(new THREE.BoxGeometry(hsCoveLen, 0.05, 0.08), warmWhiteLedMat);
    hsCove.position.set((hsSoffitMinX + hsSoffitMaxX) * 0.5, Y1F + 4.22, 22.35);
    addStatic(hsCove);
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

  // (2G PURGED Phase 3A: Removed ungrounded Highstreet 1F spiky white planters at [54.0, 14.4], [71.2, 14.3], [92.0, 14.6]
  //  so POV-28 has a clean, unobstructed view of Nando's & Starbucks!)

  // 2G-OVAL. POV-31 2F OVAL SIGNATURE DIAMOND-CRISS-CROSS WHITE BACKLIT CEILING GRID
  //          (Purged overlapping south2FBays / honorEast / pmEast placeholder storefront boxes so 2F Oval
  //           storefronts & upcoming pov-31-hero.js render conflict-free beneath the diamond backlit grid!)
  {
    const diamondCeilTex = makeCanvasTex(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#e5e7eb';
      c.fillRect(0, 0, w, h);
      // Recessed warm-white diamond ceiling coffers framed by glowing white diagonal crisscrossed grid bars
      c.fillStyle = '#fffdf7';
      c.strokeStyle = '#9ca3af';
      c.lineWidth = 10;
      const step = 64;
      for (let i = -w; i <= w * 2; i += step) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
        c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke();
      }
      c.strokeStyle = '#ffffff';
      c.lineWidth = 6;
      for (let i = -w; i <= w * 2; i += step) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
        c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke();
      }
    }, { repeatX: 6, repeatY: 2, key: 'ov2f_diamond_ceil_grid' });
    const diamondCeilMat = new THREE.MeshStandardMaterial({
      map: diamondCeilTex,
      emissive: '#ffffff',
      emissiveMap: diamondCeilTex,
      emissiveIntensity: 0.85,
      roughness: 0.25,
      side: THREE.DoubleSide
    });

    // 2F South Oval gallery diamond-criss-cross backlit ceiling bay (x = 128..172, z = 13.0..22.6, 10cm below 23.26 annulus)
    const ceilS = new THREE.Mesh(new THREE.PlaneGeometry(44.0, 9.6), diamondCeilMat);
    ceilS.rotation.x = Math.PI / 2;
    ceilS.position.set(150.0, Y2F + 5.16, 17.8);
    addStatic(ceilS);

    // 2F East Oval gallery diamond-criss-cross backlit ceiling bay (x = 158..172, z = -14.5..+13.0 — zero overlap with ceilS!)
    const ceilE = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 27.5), diamondCeilMat);
    ceilE.rotation.x = Math.PI / 2;
    ceilE.position.set(165.0, Y2F + 5.16, -0.75);
    addStatic(ceilE);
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

  // 2J. 2F NIKE (S306-S308: x=60.3, z=-23.2, y=18.0) — Black monolithic portal & white dome pendant lamps strictly inside S306-S308
  {
    const nkPierGeo = new THREE.BoxGeometry(0.92, 4.1, 0.65);
    for (const px of [54.3, 66.1]) {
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
