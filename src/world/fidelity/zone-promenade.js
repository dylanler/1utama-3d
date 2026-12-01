// ============================================================================
// FIDELITY WORLD 3D MODULE — PROMENADE LINK (LG–3F)
// Photo-matched against 2025 1 Utama 4K Walkthrough Video (l3GO3u6Keaw)
// Covers: Skylight void & clerestory architecture, louvered storefront soffits,
// sculpted fluted column collars, LG circular globe rings, GF terracotta diamond
// inlays, slate-blue hanging wayfinding signs, 1F ONECARD totem, glass void
// railing standoffs, and hero storefront/kiosk 3D architectural features.
// ============================================================================

function makeCanvasTexture(THREE, w, h, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makePromenadeSignTexture(THREE, { badge, leftText, centerText, rightText, bg = '#486284', pill = '#2f4563' }) {
  return makeCanvasTexture(THREE, 512, 128, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Left Promenade level badge pill
    ctx.fillStyle = pill;
    ctx.beginPath();
    ctx.roundRect(14, 16, 118, h - 32, 12);
    ctx.fill();
    ctx.fillStyle = '#93c5fd';
    ctx.font = '700 16px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PROMENADE', 73, 44);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Montserrat", "Inter", sans-serif';
    ctx.fillText(badge, 73, 82);

    // Right directional pill container
    ctx.fillStyle = pill;
    ctx.beginPath();
    ctx.roundRect(144, 16, w - 158, h - 32, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 20px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(leftText, 160, 44);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 18px "Inter", sans-serif';
    ctx.fillText(centerText, 160, 82);

    if (rightText) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 19px "Inter", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(rightText, w - 26, 64);
    }
  });
}

function makeBladeTexture(THREE, { bg, fg, accent, line1, line2, vertical = false }) {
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
  });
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
  const slateBlueRingMat = new THREE.MeshStandardMaterial({ color: '#7e87a8', roughness: 0.46, metalness: 0.08 });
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
  // 1. 2F PROMENADE SKYLIGHT VOID, CLERESTORY & LOUVERED STOREFRONT SOFFITS
  //    Verified in 2f_02.jpg, 2f_05.jpg, 2f_07.jpg, 2f_09.jpg, 2f_12.jpg
  // ==========================================================================
  {
    const ceilY = 23.38;
    // Transverse white plaster architectural beams across the 2F Promenade skylight bay
    const beamGeo = new THREE.BoxGeometry(1.15, 0.56, 10.6);
    const downlightGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 10);
    for (const bx of [-24.5, -18.0, -11.5, -5.0, 1.5, 8.0]) {
      addMesh(beamGeo, whitePlasterMat, bx, ceilY, 0);
      // Warm circular recessed downlights under each transverse beam
      for (const bz of [-3.4, 0, 3.4]) {
        addMesh(downlightGeo, warmLedMat, bx, ceilY - 0.29, bz);
      }
    }

    // Overhead daylight skylight glass panels + dark clerestory mullions above 2F Promenade void
    const skylightPaneGeo = new THREE.BoxGeometry(5.2, 0.08, 7.6);
    const mullionLongGeo = new THREE.BoxGeometry(36.0, 0.14, 0.14);
    for (const sx of [-21.25, -14.75, -8.25, -1.75, 4.75]) {
      addMesh(skylightPaneGeo, daylightGlassMat, sx, ceilY + 0.34, 0);
    }
    for (const mz of [-3.8, -1.3, 1.3, 3.8]) {
      addMesh(mullionLongGeo, matteBlackMat, -8.0, ceilY + 0.27, mz);
    }

    // Continuous crisp linear white LED cove strips along both 2F walkway edges (z = ±5.05)
    const ledStripGeo = new THREE.BoxGeometry(38.0, 0.08, 0.14);
    for (const lz of [-5.05, 5.05]) {
      addMesh(ledStripGeo, coolLedMat, -8.0, ceilY - 0.12, lz);
    }

    // Dark-grey linear louvered ceiling soffit strips in front of 2F Promenade storefronts (2f_02 & 2f_05)
    const louverRailGeo = new THREE.BoxGeometry(38.0, 0.07, 0.10);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        addMesh(louverRailGeo, darkLouverMat, -8.0, ceilY - 0.16, side * (7.3 + i * 0.42));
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
  // 3. SCULPTED FLUTED COLUMN RIBS & COLLAR RINGS (GF, 1F, 2F)
  //    Matches columns at x: [-21.2, -7.5, 5.5], z: [-4.1, 4.1]
  // ==========================================================================
  {
    const ribGeo = new THREE.BoxGeometry(0.036, 4.95, 0.036);
    const collarGeo = new THREE.TorusGeometry(0.45, 0.035, 8, 20);
    const roseBandGeo = new THREE.CylinderGeometry(0.448, 0.448, 0.36, 18);

    for (const fIdx of [1, 2, 3]) {
      const y = fIdx * 6.0;
      for (const px of [-21.2, -7.5, 5.5]) {
        for (const pz of [-4.1, 4.1]) {
          // 12 vertical fluting ribs wrapping the column shaft
          for (let r = 0; r < 12; r++) {
            const ang = (r / 12) * Math.PI * 2;
            const rx = px + Math.cos(ang) * 0.425;
            const rz = pz + Math.sin(ang) * 0.425;
            addMesh(ribGeo, whitePlasterMat, rx, y + 2.75, rz, 0, -ang, 0);
          }
          // Dark metal ceiling ring + brushed chrome band transition rings
          addMesh(collarGeo, matteBlackMat, px, y + 5.26, pz, Math.PI / 2, 0, 0);
          addMesh(collarGeo, chromeMat, px, y + 1.28, pz, Math.PI / 2, 0, 0);
          addMesh(collarGeo, chromeMat, px, y + 0.06, pz, Math.PI / 2, 0, 0);

          // 1F Promenade dusty-rose ribbed collar accent (seg-05 verified!)
          if (fIdx === 2) {
            addMesh(roseBandGeo, roseCollarMat, px, y + 1.06, pz);
          }
        }
      }
    }
  }

  // ==========================================================================
  // 4. LG PROMENADE SIGNATURE CEILING SCULPTED RINGS + GLOBE PENDANTS & RUNNER
  //    Verified 01:39:03–01:40:15 (slate-blue circular rings + white globes!)
  // ==========================================================================
  {
    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.22, 10, 28);
    const innerRingGeo = new THREE.TorusGeometry(1.35, 0.14, 10, 24);
    const rodGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.68, 6);
    const globeGeo = new THREE.SphereGeometry(0.24, 12, 10);

    for (const cx of [-21.5, -2.5, 6.0]) {
      addMesh(outerRingGeo, slateBlueRingMat, cx, 5.22, 0, Math.PI / 2, 0, 0);
      addMesh(innerRingGeo, whitePlasterMat, cx, 5.18, 0, Math.PI / 2, 0, 0);
      // 3 suspended frosted-white spherical globe pendants per sculpted ceiling ring
      for (let g = 0; g < 3; g++) {
        const a = (g / 3) * Math.PI * 2 + 0.4;
        const gx = cx + Math.cos(a) * 1.15;
        const gz = Math.sin(a) * 1.15;
        addMesh(rodGeo, chromeMat, gx, 4.92, gz);
        addMesh(globeGeo, warmLedMat, gx, 4.54, gz);
      }
    }

    // Flush LG geometric banded central floor runner (clear of escalator x:-16.5..-6.5)
    const runnerTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#e2e2e0';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#3f444c';
      c.fillRect(0, 0, w, 34);
      c.fillRect(0, h - 34, w, 34);
      c.fillStyle = '#8b9098';
      c.fillRect(0, 44, w, 24);
      c.fillRect(0, h - 68, w, 24);
      c.fillStyle = '#d1d5db';
      for (let x = 0; x < w; x += 64) {
        c.fillRect(x, 76, 58, h - 152);
      }
    });
    runnerTex.wrapS = THREE.RepeatWrapping;
    runnerTex.wrapT = THREE.ClampToEdgeWrapping;
    runnerTex.repeat.set(4, 1);
    const runnerMat = new THREE.MeshStandardMaterial({ map: runnerTex, roughness: 0.42, metalness: 0.06 });
    addMesh(new THREE.PlaneGeometry(8.5, 3.2), runnerMat, -22.8, 0.016, 0, -Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(14.0, 3.2), runnerMat, 3.0, 0.016, 0, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 5. GF PROMENADE RETRO TERRACOTTA DIAMOND LOZENGE FLOOR INLAYS
  //    Verified 01:40:51–01:43:03 (#9b6d5a diamonds framed by #a6a090 borders)
  // ==========================================================================
  {
    const gfFloorTex = makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
      c.fillStyle = '#a6a090';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#9b6d5a';
      c.beginPath();
      c.moveTo(w * 0.5, 16);
      c.lineTo(w - 16, h * 0.5);
      c.lineTo(w * 0.5, h - 16);
      c.lineTo(16, h * 0.5);
      c.closePath();
      c.fill();
      c.strokeStyle = '#d6cfc2';
      c.lineWidth = 6;
      c.stroke();
    });
    gfFloorTex.wrapS = THREE.RepeatWrapping;
    gfFloorTex.wrapT = THREE.RepeatWrapping;
    gfFloorTex.repeat.set(3, 2);
    const gfFloorMat = new THREE.MeshStandardMaterial({ map: gfFloorTex, roughness: 0.32, metalness: 0.08 });
    addMesh(new THREE.PlaneGeometry(8.2, 4.4), gfFloorMat, -22.8, 6.016, 0, -Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(13.5, 4.4), gfFloorMat, 3.2, 6.016, 0, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 6. AUTHENTIC SLATE-BLUE PROMENADE HANGING DIRECTIONAL SIGNS (LG, GF, 1F, 2F)
  //    Verified 00:05:12, 00:06:48, 00:53:15, 01:40:51, 01:55:27
  // ==========================================================================
  {
    const signConfigs = [
      {
        x: -20.0, y: 4.55, ceilY: 5.35, z: 0,
        badge: 'LG', bg: '#3e587c', pill: '#293e5c',
        leftText: '← OLD WING • AEON', centerText: '↑ SEALANTIS DIVE', rightText: 'RAINFOREST →'
      },
      {
        x: 3.0, y: 4.55, ceilY: 5.35, z: 0,
        badge: 'LG', bg: '#3e587c', pill: '#293e5c',
        leftText: '← WOK HEY • BEE CHENG HIANG', centerText: '↑ ESCALATOR TO GF', rightText: 'HIGHSTREET →'
      },
      {
        x: -20.5, y: 10.55, ceilY: 11.35, z: 0,
        badge: 'G', bg: '#2a4d82', pill: '#1d365e',
        leftText: '← CENTRE COURT • UNIQLO', centerText: '↑ ONE WORLD • MRT', rightText: 'RAINFOREST →'
      },
      {
        x: 3.0, y: 10.55, ceilY: 11.35, z: 0,
        badge: 'G', bg: '#2a4d82', pill: '#1d365e',
        leftText: '← PUTIEN • LAVENDER', centerText: '↑ TAI ER • ROYCE’', rightText: 'LUXE G • OVAL →'
      },
      {
        x: -19.5, y: 16.55, ceilY: 17.35, z: 0,
        badge: '1F', bg: '#506a87', pill: '#364b63',
        leftText: '← CENTRE COURT • CU', centerText: '↑ TOILET • ESCALATOR', rightText: 'HIGHSTREET →'
      },
      {
        x: -19.5, y: 22.45, ceilY: 23.35, z: 0,
        badge: '2F', bg: '#546b87', pill: '#384c66',
        leftText: '← 1 UTAMA E • PJPAC', centerText: '↑ TOILET • CHIZU', rightText: 'FOOD DISTRICT →'
      },
      {
        x: 8.2, y: 22.45, ceilY: 23.35, z: 0,
        badge: '2F', bg: '#546b87', pill: '#384c66',
        leftText: '← SAMSUNG • RES|TOE|RUN', centerText: '↑ CELEBRITY FITNESS', rightText: 'RAINBOW BRIDGE →'
      }
    ];

    const signGeo = new THREE.BoxGeometry(0.12, 0.72, 3.25);
    for (const cfg of signConfigs) {
      const tex = makePromenadeSignTexture(THREE, cfg);
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.32,
        roughness: 0.35
      });
      const mats = [faceMat, faceMat, matteBlackMat, matteBlackMat, matteBlackMat, matteBlackMat];
      const board = new THREE.Mesh(signGeo, mats);
      board.position.set(cfg.x, cfg.y, cfg.z);
      board.castShadow = false;
      group.add(board);

      const rodH = Math.max(0.25, cfg.ceilY - (cfg.y + 0.36));
      const rodGeo = new THREE.CylinderGeometry(0.022, 0.022, rodH, 6);
      addMesh(rodGeo, chromeMat, cfg.x, cfg.y + 0.36 + rodH * 0.5, cfg.z - 1.2);
      addMesh(rodGeo, chromeMat, cfg.x, cfg.y + 0.36 + rodH * 0.5, cfg.z + 1.2);
    }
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
  // 8E. PUTIEN 莆田 (G213A, North x=-22.7, z=-9.55) — Iconic Sky-Blue Vertical Feature Column + Wave Base!
  {
    // Tall sky-blue feature column on left edge of PUTIEN (01:54:51 verified)
    addMesh(new THREE.BoxGeometry(0.76, 4.15, 0.62), putienSkyMat, -26.85, 8.08, -9.48);
    const putienVertTex = makeBladeTexture(THREE, { bg: '#7cb3cf', fg: '#ffffff', line1: '莆田', vertical: true });
    const putienVertMat = new THREE.MeshStandardMaterial({
      map: putienVertTex,
      emissive: '#ffffff',
      emissiveMap: putienVertTex,
      emissiveIntensity: 0.28,
      roughness: 0.35
    });
    addMesh(new THREE.PlaneGeometry(0.68, 2.2), putienVertMat, -26.85, 8.45, -9.16);
    // White wave motif plinth at base of sky-blue pillar
    addMesh(new THREE.BoxGeometry(0.80, 0.56, 0.66), whitePlasterMat, -26.85, 6.28, -9.48);

    // Adjacent Gong Cha timber-slat accent on right edge of G213A
    const slatGeo = new THREE.BoxGeometry(0.08, 1.15, 0.16);
    for (let s = 0; s < 8; s++) {
      addMesh(slatGeo, warmOakMat, -19.8 + s * 0.22, 9.65, -9.55);
    }
  }

  // 8F. Lavender Bakery (G212, North x=-12.98, z=-9.55) — Flanking foliage planters (02:06:15)
  {
    const potGeo = new THREE.BoxGeometry(0.95, 0.68, 0.52);
    const bushGeo = new THREE.SphereGeometry(0.42, 10, 8);
    for (const px of [-17.1, -8.85]) {
      addMesh(potGeo, darkWalnutMat, px, 6.34, -9.35);
      addMesh(bushGeo, foliageMat, px, 6.96, -9.35);
    }
  }

  // 8G. Tai Er 太二 (G210C, North x=+6.46, z=-9.55) — Protruding vertical glowing 太二 blade sign!
  {
    const taierTex = makeBladeTexture(THREE, { bg: '#121316', fg: '#ffffff', accent: '#facc15', line1: '太二', vertical: true });
    const taierMat = new THREE.MeshStandardMaterial({
      map: taierTex,
      emissive: '#ffffff',
      emissiveMap: taierTex,
      emissiveIntensity: 0.38,
      roughness: 0.28
    });
    addMesh(new THREE.BoxGeometry(0.14, 1.45, 0.62), taierMat, 2.15, 8.95, -9.22);
    // Chrome mounting brackets
    addMesh(new THREE.BoxGeometry(0.10, 0.08, 0.45), chromeMat, 2.15, 9.48, -9.58);
    addMesh(new THREE.BoxGeometry(0.10, 0.08, 0.45), chromeMat, 2.15, 8.42, -9.58);
  }

  // 8H. Restoran Johnny's (G215-G216, South x=-22.0, z=+9.65) — Forest-green bulkhead trim
  {
    addMesh(new THREE.BoxGeometry(10.6, 0.42, 0.38), forestGreenMat, -22.0, 9.92, 9.58);
    addMesh(new THREE.BoxGeometry(10.6, 0.08, 0.42), limeGlowMat, -22.0, 9.68, 9.56);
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
    disc.position.set(-18.4, 21.35, -9.15);
    disc.rotation.z = Math.PI / 2;
    disc.castShadow = false;
    group.add(disc);
  }

  // 8N. Celebrity Fitness (S216A, North x=+6.46, z=-9.55) — Intersecting glowing purple LED bars! (2f_02.jpg)
  {
    addMesh(new THREE.BoxGeometry(9.0, 0.12, 0.18), purpleGlowMat, 6.46, 21.82, -9.52);
    addMesh(new THREE.BoxGeometry(3.6, 0.08, 0.08), purpleGlowMat, 6.46, 22.95, -8.35, 0, 0.42, 0);
    addMesh(new THREE.BoxGeometry(3.6, 0.08, 0.08), coolLedMat, 6.46, 22.95, -8.35, 0, -0.42, 0);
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

  // 8Q. Chizu (k-chizu at x=-22.5, y=18.0, z=5.8) — Iconic tall brown circular チズ medallion pole (2f_09.jpg!)
  {
    const cx = -22.5;
    const cy = 18.0;
    const cz = 5.8;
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
