// ============================================================================
// FIDELITY WORLD 3D MODULE — PROMENADE LINK (LG–3F)
// Photo-matched against 2025 1 Utama 4K Walkthrough Video (l3GO3u6Keaw)
// Covers: Skylight void & clerestory architecture, louvered storefront soffits,
// sculpted fluted column collars, LG circular globe rings, GF terracotta diamond
// inlays, slate-blue hanging wayfinding signs, 1F ONECARD totem, glass void
// railing standoffs, and hero storefront/kiosk 3D architectural features.
// ============================================================================

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { fitFillText } from '../../graphics/textFit.js';

let _promTexSeq = 0;
function makeCanvasTexture(THREE, w, h, drawFn, key, isSignage = true) {
  const tex = createFidelityCanvasTexture(THREE, key || `prom-${w}x${h}-${++_promTexSeq}`, w, h, drawFn);
  if (isSignage && tex) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  return tex;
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
        fitFillText(ctx, ch, w * 0.5, step * (idx + 1), w * 0.78);
      });
    } else {
      ctx.font = '900 52px "Montserrat", "Inter", sans-serif';
      fitFillText(ctx, line1 || '', w * 0.5, line2 ? h * 0.42 : h * 0.5, w * 0.80);
      if (line2) {
        ctx.fillStyle = accent || fg;
        ctx.font = '700 24px "Inter", sans-serif';
        fitFillText(ctx, line2, w * 0.5, h * 0.72, w * 0.80);
      }
    }
  }, key, true);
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
  const watsonsTealMat = new THREE.MeshStandardMaterial({ color: '#0097a7', emissive: '#00acc1', emissiveIntensity: 1.15, roughness: 0.22 });
  const reedArchMat = new THREE.MeshStandardMaterial({ color: '#c8b28e', roughness: 0.78, metalness: 0.02 });
  const greyMosaicMat = new THREE.MeshStandardMaterial({ color: '#78716c', roughness: 0.56, metalness: 0.08 });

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
    const ceilY = 23.45;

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
    // Slim ceiling-level double-sided soffit valance beams tying skylight roof cleanly into 3F Promenade ceiling
    // (Purged 30.4m 1-sided PlaneGeometry clerestory sheets & torso-height mullions at y=25.6..29.2 per Round-30 #436/#440!)
    const valanceBeamGeo = new THREE.BoxGeometry(31.0, 0.44, 0.24);
    for (const side of [-1, 1]) {
      const cz = side * 4.28;
      addMesh(new THREE.BoxGeometry(38.0, 0.16, 2.85), whitePlasterMat, -8.0, ceilY - 0.06, side * 5.85);
      addMesh(valanceBeamGeo, whitePlasterMat, -8.75, clerTopY - 0.28, cz);
    }

    // LG Promenade (POV-19): Raised central white recessed plaster backing & warm-white LED coves (>= 5.285m, aligned cleanly above pov-19-hero.js's 5.29m soffit & storeH=4.96m!)
    const lgLowCeilY = 5.39;
    addMesh(new THREE.BoxGeometry(13.5, 0.06, 10.6), whitePlasterMat, -22.2, lgLowCeilY, 0);
    for (const side of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(13.5, 0.05, 0.16), warmLedMat, -22.2, lgLowCeilY - 0.08, side * 5.15);
    }

    // Continuous linear white LED cove strips + TRANSVERSE (crosswise) dark-metal shopfront soffit slats
    // (Aligned strictly clear of hero smooth-plaster ceilings in POV-20 GF North, POV-21 1F LED line & POV-22 2F plaster!)
    const ledStripGeo = new THREE.BoxGeometry(38.0, 0.07, 0.14);
    const louverBackGeo = new THREE.BoxGeometry(38.0, 0.06, 2.75);
    const transSlatGeo = new THREE.BoxGeometry(0.08, 0.09, 2.65);
    const gfNorthEastBackGeo = new THREE.BoxGeometry(14.8, 0.06, 2.75);
    const f1EastLedGeo = new THREE.BoxGeometry(14.2, 0.05, 0.12);
    const f1EastBackGeo = new THREE.BoxGeometry(14.2, 0.06, 1.92);
    const f1EastSlatGeo = new THREE.BoxGeometry(0.08, 0.09, 1.86);

    for (const [fIdxP, floorCeilY] of [[0, 5.45], [1, 11.45], [2, 17.45], [3, ceilY]]) {
      for (const side of [-1, 1]) {
        if (fIdxP === 0) {
          // LG Promenade (POV-19 PASS): keep full N/S dark louvers untouched
          addMesh(louverBackGeo, matteBlackMat, -8.0, floorCeilY - 0.05, side * 8.25);
          for (let sx = -26.8; sx <= 10.6; sx += 0.44) {
            addMesh(transSlatGeo, darkLouverMat, sx, floorCeilY - 0.12, side * 8.25);
          }
        } else if (fIdxP === 1) {
          // GF Promenade (POV-20): keep smooth white plaster & egg-crate bay 100% clear on North x ∈ [-28..-3.8]!
          addMesh(ledStripGeo, coolLedMat, -8.0, floorCeilY - 0.10, side * 4.95);
          if (side === -1) {
            addMesh(gfNorthEastBackGeo, matteBlackMat, 3.6, floorCeilY - 0.05, side * 8.25);
            for (let sx = -3.6; sx <= 10.6; sx += 0.44) {
              addMesh(transSlatGeo, darkLouverMat, sx, floorCeilY - 0.12, side * 8.25);
            }
          } else {
            addMesh(louverBackGeo, matteBlackMat, -8.0, floorCeilY - 0.05, side * 8.25);
            for (let sx = -26.8; sx <= 10.6; sx += 0.44) {
              addMesh(transSlatGeo, darkLouverMat, sx, floorCeilY - 0.12, side * 8.25);
            }
          }
        } else if (fIdxP === 2) {
          // 1F Promenade (POV-21): pov-21-hero.js owns x ∈ [-27.2..-3.4]; clip East continuation strictly outside |z| >= 7.73 (past ±7.65 LED strip!)
          addMesh(f1EastLedGeo, coolLedMat, 3.9, floorCeilY - 0.11, side * 7.65);
          addMesh(f1EastBackGeo, matteBlackMat, 3.9, floorCeilY - 0.05, side * 8.66);
          for (let sx = -3.0; sx <= 10.6; sx += 0.44) {
            addMesh(f1EastSlatGeo, darkLouverMat, sx, floorCeilY - 0.12, side * 8.66);
          }
        } else if (fIdxP === 3) {
          // 2F Promenade (POV-22): real 2F Promenade has smooth plaster soffit + downlights (ZERO dark louver bars!)
          if (side === 1) {
            addMesh(ledStripGeo, coolLedMat, -8.0, floorCeilY - 0.10, side * 4.95);
          }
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
      // 1F (fIdx===2) uses BOUNDS.promenadeVoid [0.4..5.8, -2.6..2.6]; 2F (fIdx===3) expanded pv2 [-3.2..6.2, -2.9..2.9]
      // has full canonical balustrades owned by mallArchitecture.js (skip legacy pv rails on 2F so nothing floats inside pv2!).
      if (fIdx === 2) {
        const railY = y + 1.12;
        addMesh(capHGeoX, chromeMat, (pv.xMin + pv.xMax) * 0.5, railY, pv.zMin, 0, 0, Math.PI / 2);
        addMesh(capHGeoX, chromeMat, (pv.xMin + pv.xMax) * 0.5, railY, pv.zMax, 0, 0, Math.PI / 2);
        addMesh(capHGeoZ, chromeMat, pv.xMin, railY, (pv.zMin + pv.zMax) * 0.5, Math.PI / 2, 0, 0);
        addMesh(capHGeoZ, chromeMat, pv.xMax, railY, (pv.zMin + pv.zMax) * 0.5, Math.PI / 2, 0, 0);

        addMesh(voidGlowGeoX, coolLedMat, (pv.xMin + pv.xMax) * 0.5, y - 0.14, pv.zMin);
        addMesh(voidGlowGeoX, coolLedMat, (pv.xMin + pv.xMax) * 0.5, y - 0.14, pv.zMax);

        for (const sx of [pv.xMin + 0.8, (pv.xMin + pv.xMax) * 0.5, pv.xMax - 0.8]) {
          for (const sz of [pv.zMin, pv.zMax]) {
            addMesh(standoffGeo, chromeMat, sx, y + 0.34, sz, Math.PI / 2, 0, 0);
            addMesh(standoffGeo, chromeMat, sx, y + 0.78, sz, Math.PI / 2, 0, 0);
          }
        }
      }

      // Stainless twin recycling/trash bins pulled cleanly East of escalator entry beacons & fluted columns (>= 2.5m approach per #694/#696!)
      const binZ = fIdx === 3 ? 3.85 : 3.25;
      for (const bz of [-binZ, binZ]) {
        addMesh(binBodyGeo, chromeMat, -3.8, y + 0.39, bz);
        addMesh(binRimGeo, matteBlackMat, -3.8, y + 0.78, bz, Math.PI / 2, 0, 0);
      }
    }
  }

  // (Purged duplicate Section 4 LG Promenade linear planter walls & bin at (-22.6, -2.4/+3.0) per #693/#695/#696 —
  //  pov-19-hero.js exclusively owns the LG Promenade linear planters & stainless recycling bin!)

  // ==========================================================================
  // 7. 1F PROMENADE ONECARD DIGITAL DIRECTORY TOTEM (01:14:57)
  //    Placed cleanly at x=-5.2, y=12.0, z=3.6 (clear of escalator & void)
  // ==========================================================================
  {
    const tx = -5.2;
    const ty = 12.0;
    const tz = 3.6;
    addMesh(new THREE.BoxGeometry(0.86, 0.08, 0.56), chromeMat, tx, ty + 0.04, tz);
    addMesh(new THREE.BoxGeometry(0.74, 2.06, 0.24), matteBlackMat, tx, ty + 1.03, tz);

    const screenTex = makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
      c.fillStyle = '#0f172a';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#1e3a8a';
      c.fillRect(14, 18, w - 28, 72);
      c.fillStyle = '#ffffff';
      c.font = '800 26px "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, '1 UTAMA DIRECTORY', w * 0.5, 54, w * 0.80);
      const rows = ['LG  Sealantis • HP • vivo', 'G   PUTIEN • Johnny’s • Sunmoulin', '1F  CU • Watsons • Baskin-Robbins', '2F  Samsung • Chizu • Shojikiya', '3F  Celebrity Fitness'];
      rows.forEach((r, idx) => {
        c.fillStyle = idx === 2 ? '#3b82f6' : '#1e293b';
        c.fillRect(18, 112 + idx * 66, w - 36, 52);
        c.fillStyle = '#f8fafc';
        c.font = '600 17px "Inter", sans-serif';
        c.textAlign = 'left';
        fitFillText(c, r, 28, 138 + idx * 66, w - 56);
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

  // 8B. HP Experience Store (LG210, North x=-22.7, z=-9.65) — sleek HP cobalt-blue tech fascia accent (photo-matched turn_428!)
  {
    addMesh(new THREE.BoxGeometry(8.8, 0.16, 0.36), matteBlackMat, -22.7, 3.55, -9.58);
    addMesh(new THREE.BoxGeometry(8.6, 0.08, 0.16), cyanGlowMat, -22.7, 3.43, -9.42);
  }

  // 8C. 36 Yiting (LG211A, South x=-23.7, z=+9.65) — emerald-green & gold Chinese cuisine eave trim (clear of vivo LG211B!)
  {
    addMesh(new THREE.BoxGeometry(7.2, 0.16, 0.42), forestGreenMat, -23.7, 3.55, 9.58);
    addMesh(new THREE.BoxGeometry(7.2, 0.07, 0.46), goldTrimMat, -23.7, 3.44, 9.56);
  }

  // 8D. Jungle House (LG222, North x=+6.46, z=-9.65) — golden honeycomb portal pillars + LG218/LG221 flush header trims
  {
    const hexPillarGeo = new THREE.CylinderGeometry(0.24, 0.24, 3.55, 6);
    addMesh(hexPillarGeo, darkWalnutMat, 2.2, 1.78, -9.62);
    addMesh(hexPillarGeo, darkWalnutMat, 10.7, 1.78, -9.62);
    addMesh(new THREE.BoxGeometry(8.8, 0.10, 0.16), goldTrimMat, 6.46, 3.56, -9.55);
    // LG218 Yong Sheng Gift Shop (x=-12.98, w=9.60) gold heritage cornice trim
    addMesh(new THREE.BoxGeometry(9.2, 0.09, 0.16), goldTrimMat, -12.98, 3.56, -9.56);
    // LG221 Focus Point Optical (x=-3.26, w=9.60) crisp optical LED bar
    addMesh(new THREE.BoxGeometry(9.2, 0.08, 0.14), coolLedMat, -3.26, 3.56, -9.56);
  }

  // --- GF PROMENADE (y = 6.0) ---
  // (Purged duplicate 8E chunky PUTIEN block pillar & f=8 stubby archway slats per #647/#648 —
  //  pov-20-hero.js exclusively owns G213A PUTIEN w/ smooth grey cylindrical pillar cap & beveled fascia!)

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

  // (Purged duplicate 8H Restoran Johnny's bulkhead trim per #647/#648 — pov-20-hero.js owns G215-G216 JOHNNY'S cleanly!)

  // 8I. TGI Fridays (G203A-G205-G206, South x=+3.74 [-3.66..+11.14], z=+9.58) — Classic crimson valance & brass trim (flush, zero walkway protrusion!)
  {
    addMesh(new THREE.BoxGeometry(14.4, 0.14, 0.20), redLanternMat, 3.74, 9.56, 9.58);
    addMesh(new THREE.BoxGeometry(14.4, 0.07, 0.24), goldTrimMat, 3.74, 9.44, 9.56);
  }

  // --- 1F PROMENADE (y = 12.0) ---
  // 8J. CU (F202-F203, North x=-25.13 [-27.50..-22.76], z=-9.55) — Iconic glowing white 3D cube CU blade sign + strictly lot-bounded lime LED bar!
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
    addMesh(new THREE.BoxGeometry(4.54, 0.10, 0.18), limeGlowMat, -25.13, 15.65, -9.55);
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

  // 8K2. Watsons Flagship (F223, South x=-15.41 [-17.78..-13.04], z=+9.58) — Iconic teal backlit header & glowing blade sign!
  {
    const watsonsTex = makeBladeTexture(THREE, { bg: '#0097a7', fg: '#ffffff', accent: '#67e8f9', line1: 'watsons', line2: 'LOT F223' });
    const watsonsBladeMat = new THREE.MeshStandardMaterial({
      map: watsonsTex,
      emissive: '#00acc1',
      emissiveMap: watsonsTex,
      emissiveIntensity: 0.42,
      roughness: 0.22
    });
    addMesh(new THREE.BoxGeometry(4.54, 0.12, 0.20), watsonsTealMat, -15.41, 15.58, 9.56);
    addMesh(new THREE.BoxGeometry(0.14, 0.88, 0.72), watsonsBladeMat, -17.35, 15.05, 9.22);
  }

  // --- 2F PROMENADE (y = 18.0) ---
  // (Purged duplicate straddling 8L Res|Toe|Run box sign at (-12.98, 21.85, -9.32) clashing with S211/S212 & pov-22-hero.js per #579/#580 —
  //  canonical S212 Res|Toe|Run fascia renders cleanly from mallArchitecture.js!)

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

  // 8N. Celebrity Fitness (S216A, North x=+4.36 [1.66..7.06], z=-9.55) — sleek purple fascia LED bar (strictly lot-bounded!)
  {
    addMesh(new THREE.BoxGeometry(5.20, 0.12, 0.18), purpleGlowMat, 4.36, 21.82, -9.52);
  }

  // 8N2. The North Face (S218, South x=4.03) & Shojikiya (S218B, South x=8.89 [6.52..11.26]) — Video Audit vid-03 Reed-Fringe Arch & Grey Mosaic Pilasters!
  {
    // S218 The North Face flush matte-black header & crimson LED accent
    addMesh(new THREE.BoxGeometry(4.54, 0.10, 0.18), redLanternMat, 4.03, 21.58, 9.56);

    // S218B Shojikiya: grey mosaic side pilasters + curved natural reed-fringe arch valance
    const pilGeo = new THREE.BoxGeometry(0.36, 3.65, 0.22);
    addMesh(pilGeo, greyMosaicMat, 6.72, 19.825, 9.60);
    addMesh(pilGeo, greyMosaicMat, 11.06, 19.825, 9.60);
    // Stepped curved natural reed-fringe arch valance spanning between pilasters (x ∈ [6.90..10.88])
    const archSegs = 7;
    const archW = 3.96 / archSegs;
    for (let i = 0; i < archSegs; i++) {
      const t = (i + 0.5) / archSegs;
      const arcCurve = Math.sin(t * Math.PI);
      const segH = 0.58 - arcCurve * 0.24;
      const sx = 6.91 + (i + 0.5) * archW;
      addMesh(new THREE.BoxGeometry(archW + 0.02, segH, 0.20), reedArchMat, sx, 21.65 - segH * 0.5, 9.56);
    }
    addMesh(new THREE.BoxGeometry(3.96, 0.08, 0.12), warmLedMat, 8.89, 21.68, 9.66);
  }

  // 8O. Lung Ngen Claypot Coffee (k-lung-ngen at x=-1.5, y=18.0, z=6.2) — Overhead black steel gantry flush above header (zero z-fighting!)
  {
    const lx = -1.5;
    const ly = 18.0;
    const lz = 6.2;
    const postGeo = new THREE.BoxGeometry(0.09, 3.06, 0.09);
    for (const dx of [-1.96, 1.96]) {
      for (const dz of [-1.12, 1.12]) {
        addMesh(postGeo, matteBlackMat, lx + dx, ly + 1.53, lz + dz);
      }
    }
    // Overhead black gantry frame cleanly above k-lung-ngen's 3.00m fascia header
    addMesh(new THREE.BoxGeometry(4.02, 0.12, 0.12), matteBlackMat, lx, ly + 3.08, lz - 1.12);
    addMesh(new THREE.BoxGeometry(4.02, 0.12, 0.12), matteBlackMat, lx, ly + 3.08, lz + 1.12);
    addMesh(new THREE.BoxGeometry(0.12, 0.12, 2.34), matteBlackMat, lx - 1.96, ly + 3.08, lz);
    addMesh(new THREE.BoxGeometry(0.12, 0.12, 2.34), matteBlackMat, lx + 1.96, ly + 3.08, lz);
    // Warm hanging claypot lantern under gantry (front corner clear of counter)
    const lnLan = addMesh(new THREE.SphereGeometry(0.22, 10, 8), redLanternMat, lx + 1.45, ly + 2.66, lz + 0.92);
    animatedObjects.push(lnLan);
    animatedLanterns.push({ mesh: lnLan, phase: 2.1 });
    // Gold geometric fretwork trim band along counter front
    addMesh(new THREE.BoxGeometry(3.4, 0.14, 0.06), goldTrimMat, lx, ly + 0.88, lz + 1.04);
  }

  // 8P. pokédots. (k-pokedots at x=9.6, y=18.0, z=-6.4) — Potted ficus & dark-wood slatted bench shifted cleanly West to (4.8, -6.57) clear of kiosk (#695/#696!)
  {
    const px = 9.6;
    const py = 18.0;
    const pz = -6.4;
    const bx = 4.8;
    const bz = -6.57;
    // Wooden slatted bench cleanly clear West of k-pokedots pavilion
    addMesh(new THREE.BoxGeometry(1.55, 0.08, 0.44), darkWalnutMat, bx, py + 0.44, bz);
    addMesh(new THREE.BoxGeometry(1.55, 0.42, 0.07), darkWalnutMat, bx, py + 0.68, bz - 0.20);
    addMesh(new THREE.BoxGeometry(0.08, 0.44, 0.40), darkWalnutMat, bx - 0.67, py + 0.22, bz);
    addMesh(new THREE.BoxGeometry(0.08, 0.44, 0.40), darkWalnutMat, bx + 0.67, py + 0.22, bz);
    // Lush potted ficus planter beside the bench
    addMesh(new THREE.CylinderGeometry(0.28, 0.22, 0.56, 10), planterWhiteMat, bx - 1.08, py + 0.28, bz);
    addMesh(new THREE.SphereGeometry(0.46, 10, 8), foliageMat, bx - 1.08, py + 0.96, bz);
    // Crisp hot-pink accent plinth strip under k-pokedots
    addMesh(new THREE.BoxGeometry(3.6, 0.12, 2.3), pinkWallMat, px, py + 0.06, pz);
  }

  // 8Q. Chizu (k-chizu, SK2E-SK2F at x=-17.0, y=18.0, z=6.3) — Video Audit vid-03 Warm-Oak Pergola + Tall Round Dark-Brown Backlit チズ Pole Sign!
  {
    const cx = -17.0;
    const cy = 18.0;
    const cz = 6.3;
    // Warm-oak pergola corner posts & slatted overhead pergola beams (strictly within kiosk footprint!)
    const oakPostGeo = new THREE.BoxGeometry(0.10, 3.04, 0.10);
    for (const dx of [-1.86, 1.86]) {
      for (const dz of [-1.04, 1.04]) {
        addMesh(oakPostGeo, warmOakMat, cx + dx, cy + 1.52, cz + dz);
      }
    }
    addMesh(new THREE.BoxGeometry(3.84, 0.12, 0.12), warmOakMat, cx, cy + 3.06, cz - 1.04);
    addMesh(new THREE.BoxGeometry(3.84, 0.12, 0.12), warmOakMat, cx, cy + 3.06, cz + 1.04);
    const rafterGeo = new THREE.BoxGeometry(0.08, 0.10, 2.20);
    for (let rx = -1.68; rx <= 1.68; rx += 0.42) {
      addMesh(rafterGeo, warmOakMat, cx + rx, cy + 3.12, cz);
    }
    // Tall round dark-brown backlit チズ pole sign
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
  // 8R. Celebrity Fitness Upper Studios (EZ216A) — sleek crimson/white sports-track ceiling LED bars (>= floorY + 5.28m)
  {
    const ledBarGeo = new THREE.BoxGeometry(34.0, 0.08, 0.14);
    addMesh(ledBarGeo, redLanternMat, -8.0, 29.32, -4.6);
    addMesh(ledBarGeo, redLanternMat, -8.0, 29.32, 4.6);
    addMesh(ledBarGeo, coolLedMat, -8.0, 29.34, 0);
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
