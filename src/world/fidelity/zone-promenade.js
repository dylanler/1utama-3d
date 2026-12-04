// ============================================================================
// FIDELITY WORLD 3D MODULE — PROMENADE LINK (LG–3F)
// Photo-matched against 2025 1 Utama 4K Walkthrough Video (l3GO3u6Keaw)
// Covers: Skylight void & clerestory architecture, louvered storefront soffits,
// sculpted fluted column collars, LG circular globe rings, GF terracotta diamond
// inlays, slate-blue hanging wayfinding signs, 1F ONECARD totem, glass void
// railing standoffs, and hero storefront/kiosk 3D architectural features.
// ============================================================================

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';

let _promTexSeq = 0;
function makeCanvasTexture(THREE, w, h, drawFn, key) {
  return createFidelityCanvasTexture(THREE, key || `prom-${w}x${h}-${++_promTexSeq}`, w, h, drawFn);
}

function makeBladeTexture(THREE, { bg, fg, accent, line1, line2, vertical = false }) {
  const key = `prom-blade-${bg}-${fg}-${line1 || ''}-${line2 || ''}-${vertical ? 'v' : 'h'}`;
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    if (accent) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 10;
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (vertical && line1) {
      ctx.font = '900 72px "Noto Serif SC", "Inter", sans-serif';
      const chars = Array.from(line1);
      const step = h / (chars.length + 1);
      chars.forEach((ch, idx) => {
        ctx.fillText(ch, w * 0.5, step * (idx + 1));
      });
    } else {
      ctx.font = '900 52px "Montserrat", "Inter", sans-serif';
      ctx.fillText(line1 || '', w * 0.5, line2 ? h * 0.42 : h * 0.5);
      if (line2) {
        ctx.fillStyle = accent || fg;
        ctx.font = '700 24px "Inter", sans-serif';
        ctx.fillText(line2, w * 0.5, h * 0.72);
      }
    }
  }, key);
}

export function build(ctx) {
  const { THREE, group, BOUNDS } = ctx;
  const animatedObjects = [];
  const animatedBubbles = [];
  const animatedLanterns = [];
  let onecardCube = null;

  // ==========================================================================
  // SHARED MATERIALS (collapsed by batchStaticMeshesByMaterial for 60 FPS!)
  // ==========================================================================
  const whitePlasterMat = new THREE.MeshStandardMaterial({ color: '#f1f3f5', roughness: 0.48, metalness: 0.04 });
  const darkLouverMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.52, metalness: 0.25 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#dce2e8', roughness: 0.18, metalness: 0.88 });
  const matteBlackMat = new THREE.MeshStandardMaterial({ color: '#181a1f', roughness: 0.45, metalness: 0.35 });
  const warmLedMat = new THREE.MeshStandardMaterial({ color: '#fffef8', emissive: '#fff6e0', emissiveIntensity: 1.35, roughness: 0.2 });
  const coolLedMat = new THREE.MeshStandardMaterial({ color: '#f8fbff', emissive: '#e0f2fe', emissiveIntensity: 1.25, roughness: 0.2 });
  const daylightGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8ecf8',
    emissive: '#bae6fd',
    emissiveIntensity: 0.68,
    roughness: 0.12,
    metalness: 0.08
  });
  const slateBlueRingMat = new THREE.MeshStandardMaterial({ color: '#4c525c', roughness: 0.46, metalness: 0.08 });
  const roseCollarMat = new THREE.MeshStandardMaterial({ color: '#c97b8e', roughness: 0.44, metalness: 0.06 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#a87c4f', roughness: 0.55, metalness: 0.05 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#4a3220', roughness: 0.58, metalness: 0.05 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.28, metalness: 0.78 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: '#2f6d3a', roughness: 0.72, metalness: 0.02 });
  const planterWhiteMat = new THREE.MeshStandardMaterial({ color: '#eceae4', roughness: 0.45, metalness: 0.04 });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: '#b94130', roughness: 0.42, metalness: 0.08 });
  const putienSkyMat = new THREE.MeshStandardMaterial({ color: '#7cb3cf', roughness: 0.36, metalness: 0.06 });
  const purpleGlowMat = new THREE.MeshStandardMaterial({ color: '#c084fc', emissive: '#a855f7', emissiveIntensity: 1.3, roughness: 0.2 });
  const limeGlowMat = new THREE.MeshStandardMaterial({ color: '#a3e635', emissive: '#84cc16', emissiveIntensity: 1.15, roughness: 0.25 });
  const orangeGlowMat = new THREE.MeshStandardMaterial({ color: '#fb923c', emissive: '#ea580c', emissiveIntensity: 1.35, roughness: 0.25 });
  const cyanGlowMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 1.35, roughness: 0.2 });
  const redLanternMat = new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#ef4444', emissiveIntensity: 1.05, roughness: 0.35 });
  const forestGreenMat = new THREE.MeshStandardMaterial({ color: '#2e6e42', roughness: 0.46, metalness: 0.08 });
  const pinkWallMat = new THREE.MeshStandardMaterial({ color: '#e01b78', roughness: 0.42, metalness: 0.04 });

  // Helper to create static non-shadow-casting decorative mesh
  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // 1. PROMENADE LG–2F BRIGHT WHITE RECESSED CEILINGS, CONTINUOUS LED COVES,
  //    TRANSVERSE DARK-METAL SHOPFRONT SOFFIT LOUVERS & 2F VAULTED CLERESTORY DAYLIGHT ATRIUM!
  // ==========================================================================
  {
    const ceilY = 23.38;

    // 2F/3F Promenade Raised Vaulted Clerestory Daylight Atrium (y=25.5..29.35 above the open central 3F void x=-24..+6.5, z=-4.2..+4.2 — POV-22 & 3F-06!)
    const clerTopY = 29.35;
    const skylightPaneGeo = new THREE.BoxGeometry(5.2, 0.08, 8.6);
    const mullionLongGeo = new THREE.BoxGeometry(31.0, 0.14, 0.14);
    for (const sx of [-21.25, -14.75, -8.25, -1.75, 4.75]) {
      addMesh(skylightPaneGeo, daylightGlassMat, sx, clerTopY, 0);
    }
    for (const mz of [-4.2, -1.4, 1.4, 4.2]) {
      addMesh(mullionLongGeo, matteBlackMat, -8.75, clerTopY - 0.08, mz);
    }
    // Bold white transverse concrete roof beams spanning across the vaulted clerestory atrium every 4.5m!
    const transBeamGeo = new THREE.BoxGeometry(0.46, 0.56, 8.8);
    for (let bx = -24.0; bx <= 6.5; bx += 4.5) {
      addMesh(transBeamGeo, whitePlasterMat, bx, clerTopY - 0.34, 0);
    }
    // Upper double-tier dark-mullioned clerestory daylight windows lining North & South rims above 3F glass balustrades (z = ±4.28, y = 25.6..29.2)!
    const clerGlassGeo = new THREE.PlaneGeometry(30.4, 3.45);
    const clerMullVGeo = new THREE.BoxGeometry(0.085, 3.55, 0.14);
    const clerMullHGeo = new THREE.BoxGeometry(30.6, 0.085, 0.14);
    for (const side of [-1, 1]) {
      const cz = side * 4.28;
      addMesh(new THREE.BoxGeometry(38.0, 0.16, 2.85), whitePlasterMat, -8.0, ceilY - 0.06, side * 5.85);
      addMesh(clerGlassGeo, daylightGlassMat, -8.75, 27.42, cz, 0, side > 0 ? Math.PI : 0, 0);
      for (const hy of [25.68, 26.85, 28.02, 29.18]) {
        addMesh(clerMullHGeo, matteBlackMat, -8.75, hy, cz);
      }
      for (let mx = -24.0; mx <= 6.5; mx += 2.2) {
        addMesh(clerMullVGeo, matteBlackMat, mx, 27.42, cz);
      }
    }

    // LG Promenade (POV-19): Lowered central white recessed plaster ceiling (~3.85m) with bright warm-white LED coves over connector!
    const lgLowCeilY = 3.92;
    addMesh(new THREE.BoxGeometry(13.5, 0.14, 10.6), whitePlasterMat, -22.2, lgLowCeilY, 0);
    for (const side of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(13.5, 0.08, 0.16), warmLedMat, -22.2, lgLowCeilY - 0.10, side * 5.15);
    }

    // Continuous linear white LED cove strips + TRANSVERSE (crosswise) dark-metal shopfront soffit slats across LG, G, 1F, 2F Promenade (POV-19..22!)
    const ledStripGeo = new THREE.BoxGeometry(38.0, 0.07, 0.14);
    const louverBackGeo = new THREE.BoxGeometry(38.0, 0.06, 2.75);
    const transSlatGeo = new THREE.BoxGeometry(0.08, 0.09, 2.65);
    for (const [fIdxP, floorCeilY] of [[0, 4.18], [1, 11.34], [2, 17.34], [3, ceilY]]) {
      for (const side of [-1, 1]) {
        if (fIdxP > 0) {
          addMesh(ledStripGeo, coolLedMat, -8.0, floorCeilY - 0.10, side * 4.95);
        }
        addMesh(louverBackGeo, matteBlackMat, -8.0, floorCeilY - 0.05, side * 8.25);
        // Transverse dark-metal louvers running crosswise (along Z) every 0.44m along X (matches POV-21 & POV-22!)
        for (let sx = -26.8; sx <= 10.6; sx += 0.44) {
          addMesh(transSlatGeo, darkLouverMat, sx, floorCeilY - 0.12, side * 8.25);
        }
      }
    }
  }

  // ==========================================================================
  // 2. GLASS VOID RAILING STANDOFFS, HANDRAIL CAPS & RECYCLING BINS (1F & 2F)
  //    Promenade Void: xMin 0.4..5.8, zMin -2.6..2.6
  // ==========================================================================
  {
    const pv = BOUNDS.promenadeVoid;
    const capHGeoX = new THREE.CylinderGeometry(0.036, 0.036, pv.xMax - pv.xMin + 0.12, 10);
    const capHGeoZ = new THREE.CylinderGeometry(0.036, 0.036, pv.zMax - pv.zMin + 0.12, 10);
    const standoffGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.06, 8);
    const voidGlowGeoX = new THREE.BoxGeometry(pv.xMax - pv.xMin, 0.06, 0.06);
    const binBodyGeo = new THREE.CylinderGeometry(0.22, 0.20, 0.78, 12);
    const binRimGeo = new THREE.TorusGeometry(0.21, 0.025, 8, 14);

    for (const fIdx of [2, 3]) {
      const y = fIdx * 6.0;
      const railY = y + 1.12;
      // Stainless tubular top handrail caps along all 4 sides of the void
      addMesh(capHGeoX, chromeMat, (pv.xMin + pv.xMax) * 0.5, railY, pv.zMin, 0, 0, Math.PI / 2);
      addMesh(capHGeoX, chromeMat, (pv.xMin + pv.xMax) * 0.5, railY, pv.zMax, 0, 0, Math.PI / 2);
      addMesh(capHGeoZ, chromeMat, pv.xMin, railY, (pv.zMin + pv.zMax) * 0.5, Math.PI / 2, 0, 0);
      addMesh(capHGeoZ, chromeMat, pv.xMax, railY, (pv.zMin + pv.zMax) * 0.5, Math.PI / 2, 0, 0);

      // Subtle underside LED accent along void fascia edge
      addMesh(voidGlowGeoX, coolLedMat, (pv.xMin + pv.xMax) * 0.5, y - 0.14, pv.zMin);
      addMesh(voidGlowGeoX, coolLedMat, (pv.xMin + pv.xMax) * 0.5, y - 0.14, pv.zMax);

      // Brushed chrome glass clamp standoffs
      for (const sx of [pv.xMin + 0.8, (pv.xMin + pv.xMax) * 0.5, pv.xMax - 0.8]) {
        for (const sz of [pv.zMin, pv.zMax]) {
          addMesh(standoffGeo, chromeMat, sx, y + 0.34, sz, Math.PI / 2, 0, 0);
          addMesh(standoffGeo, chromeMat, sx, y + 0.78, sz, Math.PI / 2, 0, 0);
        }
      }

      // Stainless twin recycling/trash bins at the east escalator landing (2f & 1f verified)
      for (const bz of [-2.65, 2.65]) {
        addMesh(binBodyGeo, chromeMat, -5.6, y + 0.39, bz);
        addMesh(binRimGeo, matteBlackMat, -5.6, y + 0.78, bz, Math.PI / 2, 0, 0);
      }
    }
  }

  // ==========================================================================
  // 4. LG PROMENADE CONNECTOR: MATTE-GREY RAISED LINEAR RAMP PLANTER WALLS,
  //    LUSH FOLIAGE & STAINLESS HANDRAILS (POV-19! Spurious pendant ring & harsh floor stripes removed!)
  // ==========================================================================
  {
    const rampGreyMat = new THREE.MeshStandardMaterial({ color: '#7a8088', roughness: 0.56, metalness: 0.08 });
    const rampCapMat = new THREE.MeshStandardMaterial({ color: '#c8ccd2', roughness: 0.42, metalness: 0.12 });
    const rampSoilMat = new THREE.MeshStandardMaterial({ color: '#2b2218', roughness: 0.94 });
    const foliageLightMat = new THREE.MeshStandardMaterial({ color: '#4c8e45', roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
    const foliageLeafMat = new THREE.MeshStandardMaterial({ color: '#2b6637', roughness: 0.70, metalness: 0.02, side: THREE.DoubleSide });
    const bladeGeo = new THREE.PlaneGeometry(0.18, 0.46);
    const binBodyGeo = new THREE.CylinderGeometry(0.22, 0.20, 0.78, 12);
    const binRimGeo = new THREE.TorusGeometry(0.21, 0.024, 8, 14);

    // Dual matte-grey linear planter walls flanking the LG Promenade walkway connector (x = -26.0..-19.2, clear of escalators!)
    for (const pz of [-2.4, 3.0]) {
      const len = 6.8;
      const cx = -22.6;
      addMesh(new THREE.BoxGeometry(len, 0.72, 0.56), rampGreyMat, cx, 0.36, pz);
      addMesh(new THREE.BoxGeometry(len + 0.08, 0.06, 0.62), rampCapMat, cx, 0.74, pz);
      addMesh(new THREE.BoxGeometry(len - 0.14, 0.05, 0.42), rampSoilMat, cx, 0.75, pz);
      // Brushed stainless steel handrail mounted along the walkway side of each linear planter wall
      const railZ = pz + (pz < 0 ? 0.36 : -0.36);
      addMesh(new THREE.CylinderGeometry(0.026, 0.026, len, 10), chromeMat, cx, 0.96, railZ, 0, 0, Math.PI / 2);
      for (const sx of [cx - 2.9, cx - 1.0, cx + 1.0, cx + 2.9]) {
        addMesh(new THREE.BoxGeometry(0.04, 0.04, 0.14), chromeMat, sx, 0.96, pz + (pz < 0 ? 0.29 : -0.29));
        addMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 6), chromeMat, sx, 0.85, pz + (pz < 0 ? 0.24 : -0.24));
      }
      // Dense layered multi-blade leafy tropical plant tufts (replaces smooth green ball blobs!)
      for (let i = 0; i < 14; i++) {
        const fx = cx - len * 0.46 + (i / 13) * (len * 0.92);
        for (let b = 0; b < 5; b++) {
          const ang = (b / 5) * Math.PI * 2 + i * 0.55;
          addMesh(
            bladeGeo,
            (i + b) % 2 === 0 ? foliageLeafMat : foliageLightMat,
            fx + Math.cos(ang) * 0.08,
            0.94 + (b % 2) * 0.05,
            pz + Math.sin(ang) * 0.08,
            0.34,
            ang,
            0.14
          );
        }
      }
    }
    // Stainless cylindrical bin anchored cleanly beside the west entrance of the LG planter ramp (POV-19!)
    addMesh(binBodyGeo, chromeMat, -26.35, 0.39, -2.4);
    addMesh(binRimGeo, matteBlackMat, -26.35, 0.78, -2.4, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 7. 1F PROMENADE ONECARD DIGITAL DIRECTORY TOTEM (01:14:57)
  //    Placed cleanly at x=-5.2, y=12.0, z=3.6 (clear of escalator & void)
  // ==========================================================================
  {
    const tx = -5.2;
    const ty = 12.0;
    const tz = 3.6;
    addMesh(new THREE.BoxGeometry(0.86, 0.08, 0.56), chromeMat, tx, ty + 0.04, tz);
    addMesh(new THREE.BoxGeometry(0.74, 1.98, 0.24), matteBlackMat, tx, ty + 1.06, tz);

    const screenTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#0f172a';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#1e3a8a';
      c.fillRect(14, 18, w - 28, 72);
      c.fillStyle = '#ffffff';
      c.font = '800 26px "Inter", sans-serif';
      c.textAlign = 'center';
      c.fillText('1 UTAMA DIRECTORY', w * 0.5, 62);
      const rows = ['LG  Sealantis • Wok Hey', 'G   PUTIEN • Tai Er', '1F  CU • Baskin-Robbins', '2F  Samsung • Chizu', '3F  Celebrity Fitness'];
      rows.forEach((r, idx) => {
        c.fillStyle = idx === 2 ? '#3b82f6' : '#1e293b';
        c.fillRect(18, 112 + idx * 66, w - 36, 52);
        c.fillStyle = '#f8fafc';
        c.font = '600 17px "Inter", sans-serif';
        c.textAlign = 'left';
        c.fillText(r, 28, 144 + idx * 66);
      });
    });
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: '#ffffff',
      emissiveMap: screenTex,
      emissiveIntensity: 0.55,
      roughness: 0.18
    });
    addMesh(new THREE.PlaneGeometry(0.62, 1.48), screenMat, tx, ty + 1.12, tz + 0.125);
    addMesh(new THREE.PlaneGeometry(0.62, 1.48), screenMat, tx, ty + 1.12, tz - 0.125, 0, Math.PI, 0);

    // 2-sided illuminated yellow-gold ("1 Utama") / crimson-red ("ONE CARD") topper cube
    const goldTex = makeBladeTexture(THREE, { bg: '#eab308', fg: '#18181b', line1: '1 UTAMA', line2: 'PROMENADE' });
    const redTex = makeBladeTexture(THREE, { bg: '#b91c1c', fg: '#ffffff', line1: 'ONECARD', line2: 'PRIVILEGE+' });
    const gMat = new THREE.MeshStandardMaterial({ map: goldTex, emissive: '#facc15', emissiveIntensity: 0.35, roughness: 0.25 });
    const rMat = new THREE.MeshStandardMaterial({ map: redTex, emissive: '#ef4444', emissiveIntensity: 0.35, roughness: 0.25 });
    onecardCube = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), [rMat, rMat, matteBlackMat, matteBlackMat, gMat, gMat]);
    onecardCube.position.set(tx, ty + 2.32, tz);
    onecardCube.castShadow = false;
    group.add(onecardCube);
    animatedObjects.push(onecardCube);
  }

  // ==========================================================================
  // 8. HERO 3D STOREFRONT & KIOSK ARCHITECTURAL FEATURES (LG – 3F)
  // ==========================================================================

  // --- LG PROMENADE (y = 0.0) ---
  // 8A. Sealantis Dive Centre (P289, South z=+9.6, x=-0.58) — caustic header + PADI 5★ plaque + animated rising bubbles
  {
    addMesh(new THREE.BoxGeometry(10.6, 0.14, 0.22), cyanGlowMat, -2.0, 3.72, 9.42);
    const padiTex = makeBladeTexture(THREE, { bg: '#0c4a6e', fg: '#e0f2fe', accent: '#38bdf8', line1: 'PADI 5★', line2: 'SEALANTIS' });
    const padiMat = new THREE.MeshStandardMaterial({ map: padiTex, emissive: '#38bdf8', emissiveIntensity: 0.38, roughness: 0.28 });
    addMesh(new THREE.BoxGeometry(0.14, 0.92, 0.92), padiMat, 4.6, 2.95, 9.25);

    // Animated rising underwater bubble columns inside the existing scuba viewing tank
    const bubGeo = new THREE.SphereGeometry(0.055, 6, 6);
    const bubMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.78 });
    for (let i = 0; i < 14; i++) {
      const b = new THREE.Mesh(bubGeo, bubMat);
      const bx = -5.4 + (i % 7) * 1.15;
      const baseY = 0.55 + (i % 5) * 0.52;
      b.position.set(bx, baseY, 9.48);
      b.castShadow = false;
      group.add(b);
      animatedObjects.push(b);
      animatedBubbles.push({ mesh: b, baseX: bx, phase: i * 0.73, speed: 0.55 + (i % 4) * 0.16 });
    }
  }

  // 8B. Wok Hey (LG210, North x=-22.7, z=-9.65) — warm red/gold wok-bar counter overhang & glowing lanterns
  {
    addMesh(new THREE.BoxGeometry(8.8, 0.18, 0.52), matteBlackMat, -22.7, 3.45, -9.55);
    addMesh(new THREE.BoxGeometry(8.6, 0.06, 0.14), goldTrimMat, -22.7, 3.34, -9.32);
    const lanGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.34, 10);
    for (const lx of [-25.2, -22.7, -20.2]) {
      const lan = addMesh(lanGeo, redLanternMat, lx, 3.05, -9.45);
      animatedObjects.push(lan);
      animatedLanterns.push({ mesh: lan, phase: lx * 0.3 });
    }
  }

  // 8C. Bee Cheng Hiang (LG211A, South x=-19.9, z=+9.65) — imperial red/gold eave trim & warm bakkwa glow
  {
    addMesh(new THREE.BoxGeometry(14.2, 0.16, 0.44), terracottaMat, -19.9, 3.55, 9.58);
    addMesh(new THREE.BoxGeometry(14.2, 0.07, 0.48), goldTrimMat, -19.9, 3.44, 9.56);
  }

  // 8D. Jungle House (LG222, North x=+6.46, z=-9.65) — golden honeycomb portal pillars
  {
    const hexPillarGeo = new THREE.CylinderGeometry(0.24, 0.24, 3.55, 6);
    addMesh(hexPillarGeo, darkWalnutMat, 2.2, 1.78, -9.62);
    addMesh(hexPillarGeo, darkWalnutMat, 10.7, 1.78, -9.62);
    addMesh(new THREE.BoxGeometry(8.8, 0.10, 0.16), goldTrimMat, 6.46, 3.56, -9.55);
  }

  // --- GF PROMENADE (y = 6.0) ---
  // 8E. PUTIEN 莆田 (G213A, North x=-22.7, z=-9.55) — Prominent Luminous Turquoise-Blue Vertical Calligraphy Pillar + Geometric Wave Plinth beside Gong cha & JOHNNY'S (POV-20!)
  {
    const putienBrightMat = new THREE.MeshStandardMaterial({
      color: '#4ea8c4',
      emissive: '#1e5b72',
      emissiveIntensity: 0.28,
      roughness: 0.34,
      metalness: 0.08
    });
    const putienCalligTex = makeCanvasTexture(THREE, 256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#52b0cc';
      ctx.fillRect(0, 0, w, h);
      // Subtle turquoise architectural framing border
      ctx.strokeStyle = '#e0f7fa';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      // Crisp vertical 莆田 calligraphy + PUTIEN emblem
      ctx.fillStyle = '#0f2836';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 108px "Noto Serif SC", "Songti SC", serif';
      ctx.fillText('莆', w * 0.5, 130);
      ctx.fillText('田', w * 0.5, 255);
      // Red traditional Michelin chop seal
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(w * 0.5 + 48, 286, 34, 34);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 16px "Inter", sans-serif';
      ctx.fillText('味', w * 0.5 + 65, 304);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
      ctx.fillText('PUTIEN', w * 0.5, 372);
      // White Fujian ocean wave graphic bands along lower plinth zone
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 7;
      for (let wy = 420; wy <= 475; wy += 24) {
        ctx.beginPath();
        for (let wx = 18; wx <= w - 18; wx += 10) {
          const yOff = Math.sin((wx / w) * Math.PI * 4) * 6;
          if (wx === 18) ctx.moveTo(wx, wy + yOff);
          else ctx.lineTo(wx, wy + yOff);
        }
        ctx.stroke();
      }
    }, 'prom-putien-turquoise-pillar-v2');
    const putienVertMat = new THREE.MeshStandardMaterial({
      map: putienCalligTex,
      emissive: '#e0f7fa',
      emissiveMap: putienCalligTex,
      emissiveIntensity: 0.34,
      roughness: 0.30
    });
    // Prominent freestanding turquoise feature pillar right at PUTIEN's front-right threshold (synced to G213A x=-17.58 [-22.38..-12.78], dead-center in POV-20!)
    const pxP = -14.25;
    const pzP = -8.95;
    addMesh(new THREE.BoxGeometry(0.92, 4.18, 0.82), putienBrightMat, pxP, 8.12, pzP);
    addMesh(new THREE.PlaneGeometry(0.86, 3.25), putienVertMat, pxP, 8.28, pzP + 0.415);
    addMesh(new THREE.PlaneGeometry(0.76, 3.25), putienVertMat, pxP - 0.465, 8.28, pzP, 0, -Math.PI / 2, 0);
    // Crisp white sculpted geometric wave plinth + brushed gold crown trim
    addMesh(new THREE.BoxGeometry(1.02, 0.58, 0.92), whitePlasterMat, pxP, 6.29, pzP);
    addMesh(new THREE.BoxGeometry(0.98, 0.08, 0.88), goldTrimMat, pxP, 10.22, pzP);

    // Subtle warm timber slat framing accent on PUTIEN archway
    const slatGeo = new THREE.BoxGeometry(0.08, 1.15, 0.16);
    for (let s = 0; s < 8; s++) {
      addMesh(slatGeo, warmOakMat, -19.2 + s * 0.24, 9.65, -9.45);
    }
  }

  // 8F. Lavender Bakery (G212, North x=-0.04 [-3.74..+3.66], z=-9.55) — Flanking foliage planters
  {
    const potGeo = new THREE.BoxGeometry(0.95, 0.68, 0.52);
    const bushGeo = new THREE.SphereGeometry(0.42, 10, 8);
    for (const px of [-3.35, 3.25]) {
      addMesh(potGeo, darkWalnutMat, px, 6.34, -9.35);
      addMesh(bushGeo, foliageMat, px, 6.96, -9.35);
    }
  }

  // 8G. Tai Er 太二 (G210C, North x=+7.52 [+3.78..+11.26], z=-9.55) — Protruding vertical glowing 太二 blade sign!
  {
    const taierTex = makeBladeTexture(THREE, { bg: '#121316', fg: '#ffffff', accent: '#facc15', line1: '太二', vertical: true });
    const taierMat = new THREE.MeshStandardMaterial({
      map: taierTex,
      emissive: '#ffffff',
      emissiveMap: taierTex,
      emissiveIntensity: 0.38,
      roughness: 0.28
    });
    addMesh(new THREE.BoxGeometry(0.14, 1.45, 0.62), taierMat, 4.15, 8.95, -9.22);
    // Chrome mounting brackets
    addMesh(new THREE.BoxGeometry(0.10, 0.08, 0.45), chromeMat, 4.15, 9.48, -9.58);
    addMesh(new THREE.BoxGeometry(0.10, 0.08, 0.45), chromeMat, 4.15, 8.42, -9.58);
  }

  // 8H. Restoran Johnny's (G215-G216, North x=-8.26 [-12.66..-3.86], z=-9.58) — Forest-green bulkhead trim
  {
    addMesh(new THREE.BoxGeometry(8.8, 0.42, 0.38), forestGreenMat, -8.26, 9.92, -9.58);
    addMesh(new THREE.BoxGeometry(8.8, 0.08, 0.42), limeGlowMat, -8.26, 9.68, -9.56);
  }

  // 8I. Robataya Izakaya (G203A-G206 east edge, South x=+7.2, z=+9.55) — Golden oak slats + 5 red-orange chōchin lanterns!
  {
    const oakSlatGeo = new THREE.BoxGeometry(0.10, 3.65, 0.14);
    for (let s = 0; s < 10; s++) {
      addMesh(oakSlatGeo, warmOakMat, 3.2 + s * 0.85, 7.82, 9.62);
    }
    const chochinGeo = new THREE.SphereGeometry(0.22, 10, 8);
    for (let i = 0; i < 5; i++) {
      const lx = 3.8 + i * 1.65;
      const lan = addMesh(chochinGeo, redLanternMat, lx, 9.22, 9.22);
      lan.scale.set(0.85, 1.25, 0.85);
      animatedObjects.push(lan);
      animatedLanterns.push({ mesh: lan, phase: i * 1.1 });
    }
  }

  // --- 1F PROMENADE (y = 12.0) ---
  // 8J. CU (F202-F203, North x=-22.7, z=-9.55) — Iconic glowing white 3D cube CU blade sign + lime/purple frame!
  {
    const cuCubeTex = makeBladeTexture(THREE, { bg: '#ffffff', fg: '#6d28d9', accent: '#84cc16', line1: 'CU', line2: '씨유' });
    const cuCubeMat = new THREE.MeshStandardMaterial({
      map: cuCubeTex,
      emissive: '#ffffff',
      emissiveMap: cuCubeTex,
      emissiveIntensity: 0.45,
      roughness: 0.22
    });
    addMesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), cuCubeMat, -26.85, 15.15, -9.15);
    addMesh(new THREE.BoxGeometry(9.2, 0.10, 0.18), limeGlowMat, -22.7, 15.65, -9.55);
  }

  // 8K. Makii Makii (F223B, South x=-22.7, z=+9.55) — Warm oak shoji frame + glowing orange neon blade!
  {
    const makiiTex = makeBladeTexture(THREE, { bg: '#1c1917', fg: '#fb923c', accent: '#ea580c', line1: 'Makii', line2: 'MAKII' });
    const makiiMat = new THREE.MeshStandardMaterial({
      map: makiiTex,
      emissive: '#fb923c',
      emissiveMap: makiiTex,
      emissiveIntensity: 0.48,
      roughness: 0.25
    });
    addMesh(new THREE.BoxGeometry(0.14, 1.15, 0.68), makiiMat, -18.3, 14.85, 9.18);
    addMesh(new THREE.BoxGeometry(9.0, 0.12, 0.22), orangeGlowMat, -22.7, 15.58, 9.55);
  }

  // --- 2F PROMENADE (y = 18.0) ---
  // 8L. Res|Toe|Run (S212, North x=-12.98, z=-9.45) — Protruding Terracotta-Red 3D Box Sign! (00:06:36 verified)
  {
    const rtrTex = makeCanvasTexture(THREE, 512, 128, (c, w, h) => {
      c.fillStyle = '#b94130';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.font = '800 72px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('Res|Toe|Run', w * 0.5, h * 0.52);
    });
    const rtrFrontMat = new THREE.MeshStandardMaterial({
      map: rtrTex,
      emissive: '#ffffff',
      emissiveMap: rtrTex,
      emissiveIntensity: 0.35,
      roughness: 0.32
    });
    const rtrBox = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 1.05, 0.56),
      [terracottaMat, terracottaMat, terracottaMat, terracottaMat, rtrFrontMat, terracottaMat]
    );
    rtrBox.position.set(-12.98, 21.85, -9.32);
    rtrBox.castShadow = false;
    group.add(rtrBox);
  }

  // 8M. Inside Scoop (S202D east edge, North x=-18.5, z=-9.2) — Protruding circular blade sign (2f_12.jpg verified!)
  {
    const scoopTex = makeBladeTexture(THREE, { bg: '#ffffff', fg: '#1e293b', accent: '#c4c830', line1: 'INSIDE', line2: 'SCOOP' });
    const scoopMat = new THREE.MeshStandardMaterial({
      map: scoopTex,
      emissive: '#ffffff',
      emissiveMap: scoopTex,
      emissiveIntensity: 0.32,
      roughness: 0.25
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.12, 18), [matteBlackMat, scoopMat, scoopMat]);
    // Shifted west onto Inside Scoop's own storefront bay (clear of S212 Res|Toe|Run blade sign!)
    disc.position.set(-21.2, 21.35, -9.15);
    disc.rotation.z = Math.PI / 2;
    disc.castShadow = false;
    group.add(disc);
  }

  // 8N. Celebrity Fitness (S216A, North x=+6.46, z=-9.55) — sleek purple fascia LED bar
  {
    addMesh(new THREE.BoxGeometry(9.0, 0.12, 0.18), purpleGlowMat, 6.46, 21.82, -9.52);
  }

  // 8O. Lung Ngen Claypot Coffee (k-lung-ngen at x=-1.5, y=18.0, z=6.2) — Overhead black steel gantry + lantern (2f_05.jpg!)
  {
    const lx = -1.5;
    const ly = 18.0;
    const lz = 6.2;
    const postGeo = new THREE.BoxGeometry(0.09, 2.75, 0.09);
    for (const dx of [-1.75, 1.75]) {
      for (const dz of [-1.15, 1.15]) {
        addMesh(postGeo, matteBlackMat, lx + dx, ly + 1.38, lz + dz);
      }
    }
    // Overhead black gantry frame
    addMesh(new THREE.BoxGeometry(3.65, 0.14, 0.12), matteBlackMat, lx, ly + 2.78, lz - 1.15);
    addMesh(new THREE.BoxGeometry(3.65, 0.14, 0.12), matteBlackMat, lx, ly + 2.78, lz + 1.15);
    addMesh(new THREE.BoxGeometry(0.12, 0.14, 2.40), matteBlackMat, lx - 1.75, ly + 2.78, lz);
    addMesh(new THREE.BoxGeometry(0.12, 0.14, 2.40), matteBlackMat, lx + 1.75, ly + 2.78, lz);
    // Warm hanging claypot lantern under gantry
    const lnLan = addMesh(new THREE.SphereGeometry(0.24, 10, 8), redLanternMat, lx, ly + 2.38, lz - 0.85);
    animatedObjects.push(lnLan);
    animatedLanterns.push({ mesh: lnLan, phase: 2.1 });
    // Gold geometric fretwork trim band along counter front
    addMesh(new THREE.BoxGeometry(3.4, 0.18, 0.08), goldTrimMat, lx, ly + 0.92, lz - 1.18);
  }

  // 8P. pokédots. (k-pokedots at x=9.6, y=18.0, z=-6.4) — Potted ficus foliage & dark-wood slatted bench (2f_02.jpg!)
  {
    const px = 9.6;
    const py = 18.0;
    const pz = -6.4;
    // Wooden slatted bench tucked along the north-west edge of pokédots pavilion
    addMesh(new THREE.BoxGeometry(1.55, 0.08, 0.44), darkWalnutMat, px - 2.15, py + 0.44, pz + 0.35);
    addMesh(new THREE.BoxGeometry(1.55, 0.42, 0.07), darkWalnutMat, px - 2.15, py + 0.68, pz + 0.15);
    addMesh(new THREE.BoxGeometry(0.08, 0.44, 0.40), darkWalnutMat, px - 2.82, py + 0.22, pz + 0.35);
    addMesh(new THREE.BoxGeometry(0.08, 0.44, 0.40), darkWalnutMat, px - 1.48, py + 0.22, pz + 0.35);
    // Lush potted ficus planter beside the bench
    addMesh(new THREE.CylinderGeometry(0.28, 0.22, 0.56, 10), planterWhiteMat, px - 2.95, py + 0.28, pz - 0.45);
    addMesh(new THREE.SphereGeometry(0.46, 10, 8), foliageMat, px - 2.95, py + 0.96, pz - 0.45);
    // Crisp hot-pink accent plinth strip
    addMesh(new THREE.BoxGeometry(3.6, 0.12, 2.3), pinkWallMat, px, py + 0.06, pz);
  }

  // 8Q. Chizu (k-chizu relocated to x=-17.0, y=18.0, z=6.3 clear of column!) — Iconic tall brown circular チズ medallion pole (2f_09.jpg!)
  {
    const cx = -17.0;
    const cy = 18.0;
    const cz = 6.3;
    addMesh(new THREE.CylinderGeometry(0.045, 0.045, 2.75, 8), darkWalnutMat, cx + 1.65, cy + 1.38, cz - 0.95);
    const chizuMedTex = makeBladeTexture(THREE, { bg: '#5c3415', fg: '#fef3c7', accent: '#d4a373', line1: 'チズ', line2: 'CHIZU' });
    const chizuMedMat = new THREE.MeshStandardMaterial({
      map: chizuMedTex,
      emissive: '#fef3c7',
      emissiveMap: chizuMedTex,
      emissiveIntensity: 0.26,
      roughness: 0.3
    });
    const med = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.10, 18), [darkWalnutMat, chizuMedMat, chizuMedMat]);
    med.position.set(cx + 1.65, cy + 2.88, cz - 0.95);
    med.rotation.x = Math.PI / 2;
    med.castShadow = false;
    group.add(med);
  }

  // --- 3F SPORTSZONE PROMENADE (y = 24.0) ---
  // 8R. Celebrity Fitness Upper Studios (EZ216A) — sleek crimson/white sports-track ceiling LED bars
  {
    const ledBarGeo = new THREE.BoxGeometry(34.0, 0.08, 0.14);
    addMesh(ledBarGeo, redLanternMat, -8.0, 29.25, -4.6);
    addMesh(ledBarGeo, redLanternMat, -8.0, 29.25, 4.6);
    addMesh(ledBarGeo, coolLedMat, -8.0, 29.28, 0);
  }

  // ==========================================================================
  // LIGHTWEIGHT PER-FRAME ANIMATION (zero allocations, 60 FPS safe)
  // ==========================================================================
  function update(dt, elapsed) {
    // Rising underwater scuba bubbles inside Sealantis Dive Centre (LG P289)
    for (let i = 0; i < animatedBubbles.length; i++) {
      const b = animatedBubbles[i];
      const y = 0.55 + ((elapsed * b.speed + b.phase) % 2.85);
      b.mesh.position.y = y;
      b.mesh.position.x = b.baseX + Math.sin(elapsed * 2.1 + b.phase) * 0.08;
    }

    // Subtle warm lantern sway on Wok Hey, Robataya Izakaya & Lung Ngen
    for (let i = 0; i < animatedLanterns.length; i++) {
      const l = animatedLanterns[i];
      l.mesh.rotation.z = Math.sin(elapsed * 1.4 + l.phase) * 0.06;
    }

    // Gentle rotation on 1F Promenade ONECARD topper cube
    if (onecardCube) {
      onecardCube.rotation.y = elapsed * 0.55;
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
