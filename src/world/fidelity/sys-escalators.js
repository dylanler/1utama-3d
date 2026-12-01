// ============================================================================
// STAGE 3 FIDELITY MODULE: ESCALATORS & BALUSTRADES (sys-escalators)
// Photo-matched against 2025 1 Utama 4K walkthrough across all 7 escalator banks:
//   1. 1 Utama E Paired Parallel (LG–3F)
//   2. Old Wing West / Uniqlo / TGV IMAX (LG–3F)
//   3. Old Wing East / AEON (LG–3F)
//   4. Promenade Central Atrium (LG–2F)
//   5. Rainforest Green-Clad (LG–3F)
//   6. Highstreet / Parkson Connector LED (LG–UR)
//   7. The Oval North Concourse Paired Rim (LG–3F)
// ============================================================================

const WING_META = {
  ue: {
    label: '1 UTAMA E',
    headerHex: '#1f2937',
    accentHex: '#facc15',
    textHex: '#ffffff'
  },
  old: {
    label: 'OLD WING',
    headerHex: '#b85d38',
    accentHex: '#dc2626',
    textHex: '#ffffff'
  },
  promenade: {
    label: 'PROMENADE',
    headerHex: '#3b66a8',
    accentHex: '#60a5fa',
    textHex: '#ffffff'
  },
  rainforest: {
    label: 'RAINFOREST',
    headerHex: '#2e5b43',
    accentHex: '#4ade80',
    textHex: '#ffffff'
  },
  oval: {
    label: 'HIGHSTREET',
    headerHex: '#5b2c6f',
    accentHex: '#c084fc',
    textHex: '#ffffff'
  },
  'oval-rim': {
    label: 'THE OVAL',
    headerHex: '#334155',
    accentHex: '#e2c48c',
    textHex: '#ffffff'
  }
};

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  drawFn(c, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// 1. Highstreet / Parkson Perforated Dark-Aluminum LED Pin-Dot Soffit (verified 01:38:39, 00:50:39)
function createHighstreetLedSoffitTextures(THREE) {
  const albedo = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#484d54';
    c.fillRect(0, 0, w, h);

    // Subtle brushed aluminum panel seam lines
    c.strokeStyle = 'rgba(20,24,28,0.55)';
    c.lineWidth = 2;
    for (let x = 0; x <= w; x += 64) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    c.strokeStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y <= h; y += 64) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }

    // 8 parallel rows of twin white LED pin-dot perforations
    for (let row = 0; row < 8; row++) {
      const y = 16 + row * 32;
      for (let col = 0; col < 32; col++) {
        const x = 8 + col * 16;
        c.fillStyle = '#f8fafc';
        c.fillRect(x - 3, y - 2, 6, 4);
      }
    }
  }, { repeatX: 4, repeatY: 1 });

  const emissive = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#000000';
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 8; row++) {
      const y = 16 + row * 32;
      for (let col = 0; col < 32; col++) {
        const x = 8 + col * 16;
        c.fillStyle = '#fff9eb';
        c.fillRect(x - 3, y - 2, 6, 4);
      }
    }
  }, { repeatX: 4, repeatY: 1, srgb: false });

  return { albedo, emissive };
}

// 2. Oval Rim Perforated Polka-Dot Acoustic / LED Soffit (verified 01:17:38, 01:31:51)
function createOvalPerforatedSoffitTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = '#dfe3e8';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(100,110,120,0.28)';
    c.lineWidth = 2;
    c.strokeRect(2, 2, w - 4, h - 4);

    // Dense staggered perforation dots
    c.fillStyle = '#7b838d';
    for (let y = 12; y < h; y += 16) {
      const offset = ((y / 16) % 2) * 8;
      for (let x = 8 + offset; x < w; x += 16) {
        c.beginPath();
        c.arc(x, y, 2.6, 0, Math.PI * 2);
        c.fill();
      }
    }
    // Subtle recessed linear light bars along edges
    c.fillStyle = '#fff9ec';
    c.fillRect(0, 10, w, 6);
    c.fillRect(0, h - 16, w, 6);
  }, { repeatX: 5, repeatY: 1 });
}

// 3. TGV Cinemas IMAX Diamond-Spotlight Charcoal Soffit (verified 00:08:24–00:08:48)
function createTgvDiamondSoffitTextures(THREE) {
  const albedo = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#292726';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.lineWidth = 2;
    for (let x = 0; x < w; x += 64) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let col = 0; col < 6; col++) {
      const cx = 42 + col * 84;
      for (const cy of [64, 192]) {
        c.fillStyle = '#fef3c7';
        c.beginPath();
        c.moveTo(cx, cy - 14);
        c.lineTo(cx + 14, cy);
        c.lineTo(cx, cy + 14);
        c.lineTo(cx - 14, cy);
        c.closePath();
        c.fill();
      }
    }
  }, { repeatX: 2, repeatY: 1 });

  const emissive = makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#000000';
    c.fillRect(0, 0, w, h);
    for (let col = 0; col < 6; col++) {
      const cx = 42 + col * 84;
      for (const cy of [64, 192]) {
        const grad = c.createRadialGradient(cx, cy, 2, cx, cy, 20);
        grad.addColorStop(0, '#fff7d6');
        grad.addColorStop(0.55, '#f59e0b');
        grad.addColorStop(1, '#000000');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(cx, cy, 20, 0, Math.PI * 2);
        c.fill();
      }
    }
  }, { repeatX: 2, repeatY: 1, srgb: false });

  return { albedo, emissive };
}

// 4. TGV Cinemas White Curved Lower Newel Logo Wrap (verified 00:08:24, 00:11:12)
function createTgvNewelWrapTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 0, w, h);
    // Subtle crimson top & bottom trim bars
    c.fillStyle = '#991b1b';
    c.fillRect(0, 0, w, 14);
    c.fillRect(0, h - 18, w, 18);

    // Bold TGV script-inspired logo mark
    c.fillStyle = '#dc2626';
    c.font = 'italic 900 76px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('TGV', w * 0.5, h * 0.42);

    c.fillStyle = '#1e293b';
    c.font = '700 22px system-ui, sans-serif';
    c.fillText('CINEMAS', w * 0.5, h * 0.64);

    // Blue IMAX badge strip
    c.fillStyle = '#0284c7';
    c.fillRect(36, h * 0.74, w - 72, 28);
    c.fillStyle = '#ffffff';
    c.font = '800 16px system-ui, sans-serif';
    c.fillText('3F • MAYBANK IMAX', w * 0.5, h * 0.74 + 14);
  });
}

// 5. TGV IMAX Royal-Blue Exterior Glass Balustrade Decal (verified 00:08:24, 00:20:51)
function createImaxGlassDecalTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#091a3f');
    g.addColorStop(0.5, '#1d4ed8');
    g.addColorStop(1, '#091a3f');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle diagonal light streaks
    c.strokeStyle = 'rgba(147,197,253,0.22)';
    c.lineWidth = 3;
    for (let x = -40; x < w + 40; x += 48) {
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x + 56, 0);
      c.stroke();
    }

    c.fillStyle = '#ffffff';
    c.font = '800 32px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('EXPERIENCE IT IN IMAX', w * 0.5, h * 0.52);

    c.fillStyle = '#38bdf8';
    c.fillRect(0, 0, w, 5);
    c.fillRect(0, h - 5, w, 5);
  });
}

// 6. The Oval Rim Full-Length Themed Balustrade Vinyl Wraps (verified 01:17:38, 00:40:51)
function createOvalRimWrapTexture(THREE, floorIdx) {
  const configs = [
    {
      bg1: '#0c3547',
      bg2: '#155e75',
      accent: '#38bdf8',
      title: 'FLOWRIDER',
      sub: 'SURFING SPORT IN THE CITY',
      loc: 'LG E-STREET'
    },
    {
      bg1: '#144528',
      bg2: '#1e6b3a',
      accent: '#86efac',
      title: 'HIGH ROPE COURSE',
      sub: 'YOUR ADVENTURE STARTS HERE',
      loc: 'GF RAINFOREST'
    },
    {
      bg1: '#1c1e22',
      bg2: '#5c4d1f',
      accent: '#facc15',
      title: 'WINDLAB',
      sub: "INDOOR SKYDIVING • Let's FLY",
      loc: 'SECOND FLOOR 1 UTAMA E'
    },
    {
      bg1: '#525b66',
      bg2: '#94a3b8',
      accent: '#fde68a',
      title: 'THE OVAL',
      sub: '3F ENTERTAINMENT • DINING • PARKSON',
      loc: 'NEW WING'
    }
  ];
  const cfg = configs[Math.min(Math.max(0, floorIdx), configs.length - 1)];
  return makeCanvasTex(THREE, 512, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, cfg.bg1);
    g.addColorStop(0.55, cfg.bg2);
    g.addColorStop(1, cfg.bg1);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Decorative diagonal graphic bands
    c.fillStyle = 'rgba(255,255,255,0.08)';
    c.beginPath();
    c.moveTo(0, h);
    c.lineTo(130, 0);
    c.lineTo(190, 0);
    c.lineTo(60, h);
    c.closePath();
    c.fill();

    // Accent strip
    c.fillStyle = cfg.accent;
    c.fillRect(0, 0, w, 6);
    c.fillRect(0, h - 6, w, 6);

    // Main title
    c.fillStyle = '#ffffff';
    c.font = '900 30px system-ui, sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText(cfg.title, 26, h * 0.42);

    // Subtitle
    c.fillStyle = cfg.accent;
    c.font = '700 15px system-ui, sans-serif';
    c.fillText(cfg.sub, 26, h * 0.74);

    // Right location pill
    c.fillStyle = 'rgba(0,0,0,0.45)';
    c.fillRect(w - 178, 30, 158, 68);
    c.strokeStyle = cfg.accent;
    c.lineWidth = 2;
    c.strokeRect(w - 178, 30, 158, 68);
    c.fillStyle = '#ffffff';
    c.font = '800 14px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText(cfg.loc, w - 99, h * 0.52);
  });
}

// 7. Yellow Escalator Safety Caution Decal (verified prom_1f.jpg, 01:57:15)
function createSafetyDecalTexture(THREE, isRainforest = false) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.fillStyle = isRainforest ? '#2e5b43' : '#facc15';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827';
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);

    // Red AWAS CAUTION header
    c.fillStyle = '#dc2626';
    c.fillRect(10, 10, w - 20, 48);
    c.fillStyle = '#ffffff';
    c.font = '900 24px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('AWAS • CAUTION', w * 0.5, 34);

    // 4 blue circular safety pictograms (2x2 grid)
    const centers = [
      [74, 114, 'HOLD'],
      [182, 114, 'STEP'],
      [74, 198, 'CHILD'],
      [182, 198, 'NO CART']
    ];
    for (const [cx, cy, lbl] of centers) {
      c.fillStyle = '#1d4ed8';
      c.beginPath();
      c.arc(cx, cy, 30, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.stroke();

      c.fillStyle = '#ffffff';
      c.font = '800 12px system-ui, sans-serif';
      c.fillText(lbl, cx, cy);
    }
  });
}

// 8. Landing Yellow Tactile & Footprint Warning Strip (verified 01:57:15)
function createLandingTactileTexture(THREE) {
  return makeCanvasTex(THREE, 256, 128, (c, w, h) => {
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, h);
    // Tactile dome rows
    c.fillStyle = '#ca8a04';
    for (let y = 14; y < h; y += 22) {
      for (let x = 14; x < w; x += 22) {
        c.beginPath();
        c.arc(x, y, 5, 0, Math.PI * 2);
        c.fill();
      }
    }
    // Center dark border strips + twin footprints pointing along X (pedestrian walk direction)
    c.fillStyle = 'rgba(17,24,39,0.85)';
    c.fillRect(0, 0, 10, h);
    c.fillRect(w - 10, 0, 10, h);
    c.fillStyle = '#111827';
    c.beginPath();
    c.ellipse(w * 0.5, h * 0.36, 36, 11, 0, 0, Math.PI * 2);
    c.ellipse(w * 0.5, h * 0.64, 36, 11, 0, 0, Math.PI * 2);
    c.fill();
  });
}

// 9. Pinch-Guard Triangular Warning Deflector (verified 01:40:27)
function createPinchGuardTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.fillStyle = '#facc15';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#dc2626';
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(w * 0.5, 14);
    c.lineTo(w - 14, h - 16);
    c.lineTo(14, h - 16);
    c.closePath();
    c.stroke();

    c.fillStyle = '#111827';
    c.font = '900 44px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('!', w * 0.5, h * 0.62);
  });
}

// 10. Wing-Color-Coded Vertical Floor-Indicator Safety Bollard (verified prom_1f.jpg, 01:23:51, 01:50:51)
function createBollardFaceTexture(THREE, wing, floorCode) {
  const meta = WING_META[wing] || WING_META.old;
  return makeCanvasTex(THREE, 128, 512, (c, w, h) => {
    // Matte-black lower shaft
    c.fillStyle = '#181a1f';
    c.fillRect(0, 0, w, h);

    // Wing-colored top floor badge block
    c.fillStyle = meta.headerHex;
    c.fillRect(0, 0, w, 178);
    c.fillStyle = meta.accentHex;
    c.fillRect(0, 172, w, 6);

    // Large crisp floor code
    c.fillStyle = meta.textHex;
    c.font = '900 72px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(floorCode, w * 0.5, 76);

    // Wing label
    c.font = '800 15px system-ui, sans-serif';
    c.fillText(meta.label, w * 0.5, 144);

    // Crimson AWAS CAUTION band
    c.fillStyle = '#dc2626';
    c.fillRect(8, 192, w - 16, 44);
    c.fillStyle = '#ffffff';
    c.font = '900 17px system-ui, sans-serif';
    c.fillText('AWAS', w * 0.5, 207);
    c.font = '700 12px system-ui, sans-serif';
    c.fillText('CAUTION', w * 0.5, 226);

    // 4 stacked blue circular safety pictograms
    const icons = ['HOLD', 'STEP', 'CHILD', 'SAFE'];
    for (let i = 0; i < 4; i++) {
      const cy = 276 + i * 56;
      c.fillStyle = '#1d4ed8';
      c.beginPath();
      c.arc(w * 0.5, cy, 22, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 2.5;
      c.stroke();
      c.fillStyle = '#ffffff';
      c.font = '800 11px system-ui, sans-serif';
      c.fillText(icons[i], w * 0.5, cy);
    }
  });
}

// 11. Escalator-Well Collar Directional Plaque
function createWellPlaqueTexture(THREE, wing, arrow, targetCode) {
  const meta = WING_META[wing] || WING_META.old;
  return makeCanvasTex(THREE, 256, 64, (c, w, h) => {
    c.fillStyle = meta.headerHex;
    c.fillRect(0, 0, w, h);
    c.fillStyle = meta.accentHex;
    c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#ffffff';
    c.font = '900 26px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(`${arrow}  TO ${targetCode}  •  ${meta.label}`, w * 0.5, h * 0.46);
  });
}

// 12. Promenade Paired Stainless Waste / Recycling Bin Front Decal (verified prom_1f.jpg)
function createBinLabelTexture(THREE, isRecycling) {
  return makeCanvasTex(THREE, 128, 256, (c, w, h) => {
    c.fillStyle = isRecycling ? '#15803d' : '#334155';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff';
    c.font = '900 18px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(isRecycling ? 'RECYCLING' : 'GENERAL', w * 0.5, 72);
    c.fillText(isRecycling ? 'BIN' : 'WASTE', w * 0.5, 98);
    c.strokeStyle = '#ffffff';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w * 0.5, 168, 28, 0, Math.PI * 2);
    c.stroke();
  });
}

export function build(ctx) {
  const { THREE, FLOORS, ESCALATOR_BANKS, group } = ctx;
  if (!Array.isArray(ESCALATOR_BANKS) || !Array.isArray(FLOORS)) return;

  // ==========================================================================
  // SHARED PBR MATERIALS (Batched by material into minimal draw calls!)
  // ==========================================================================
  const brushedStainlessMat = new THREE.MeshStandardMaterial({
    color: '#c2cbd4',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.25
  });
  const satinSilverCladMat = new THREE.MeshStandardMaterial({
    color: '#9ba3ad',
    roughness: 0.30,
    metalness: 0.78,
    envMapIntensity: 1.15
  });
  const charcoalMetalMat = new THREE.MeshStandardMaterial({
    color: '#23262c',
    roughness: 0.38,
    metalness: 0.62
  });
  const warmOakMat = new THREE.MeshStandardMaterial({
    color: '#8f643e',
    roughness: 0.46,
    metalness: 0.08
  });
  const brassMedallionMat = new THREE.MeshStandardMaterial({
    color: '#c6a46c',
    roughness: 0.28,
    metalness: 0.82
  });
  const rfSageGreenMat = new THREE.MeshStandardMaterial({
    color: '#2e5b43',
    roughness: 0.30,
    metalness: 0.22
  });
  const burgundyTrimMat = new THREE.MeshStandardMaterial({
    color: '#7c1d24',
    roughness: 0.28,
    metalness: 0.24
  });
  const yellowSafetyMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.36,
    metalness: 0.10
  });
  const redSafetyLineMat = new THREE.MeshStandardMaterial({
    color: '#dc2626',
    roughness: 0.36,
    metalness: 0.12
  });
  const darkMatFloorMat = new THREE.MeshStandardMaterial({
    color: '#2b2e34',
    roughness: 0.88,
    metalness: 0.04
  });

  // Emissive accent materials (kept strictly below bloom blowout threshold)
  const warmRailLedMat = new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#fcd34d',
    emissiveIntensity: 0.72,
    roughness: 0.25,
    metalness: 0.05
  });
  const goldSkirtLedMat = new THREE.MeshStandardMaterial({
    color: '#fde68a',
    emissive: '#f59e0b',
    emissiveIntensity: 0.82,
    roughness: 0.25,
    metalness: 0.05
  });
  const tgvRedLedMat = new THREE.MeshStandardMaterial({
    color: '#fecaca',
    emissive: '#ef4444',
    emissiveIntensity: 0.78,
    roughness: 0.25,
    metalness: 0.05
  });
  const soffitDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#fde68a',
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.05
  });

  // Textured materials
  const hsLedTex = createHighstreetLedSoffitTextures(THREE);
  const hsLedSoffitMat = new THREE.MeshStandardMaterial({
    map: hsLedTex.albedo,
    emissive: '#fff7e0',
    emissiveMap: hsLedTex.emissive,
    emissiveIntensity: 0.92,
    roughness: 0.36,
    metalness: 0.58
  });

  const ovalPerfSoffitMat = new THREE.MeshStandardMaterial({
    map: createOvalPerforatedSoffitTexture(THREE),
    roughness: 0.42,
    metalness: 0.35
  });

  const tgvSoffitTex = createTgvDiamondSoffitTextures(THREE);
  const tgvDiamondSoffitMat = new THREE.MeshStandardMaterial({
    map: tgvSoffitTex.albedo,
    emissive: '#fbbf24',
    emissiveMap: tgvSoffitTex.emissive,
    emissiveIntensity: 0.88,
    roughness: 0.42,
    metalness: 0.44
  });

  const tgvNewelWrapMat = new THREE.MeshStandardMaterial({
    map: createTgvNewelWrapTexture(THREE),
    roughness: 0.28,
    metalness: 0.12
  });

  const imaxGlassDecalMat = new THREE.MeshStandardMaterial({
    map: createImaxGlassDecalTexture(THREE),
    emissive: '#1d4ed8',
    emissiveIntensity: 0.22,
    roughness: 0.26,
    metalness: 0.18
  });

  const ovalRimWrapMats = [0, 1, 2, 3].map(
    (fIdx) =>
      new THREE.MeshStandardMaterial({
        map: createOvalRimWrapTexture(THREE, fIdx),
        roughness: 0.32,
        metalness: 0.14
      })
  );

  const yellowSafetyDecalMat = new THREE.MeshStandardMaterial({
    map: createSafetyDecalTexture(THREE, false),
    roughness: 0.34,
    metalness: 0.08
  });

  const rfSafetyDecalMat = new THREE.MeshStandardMaterial({
    map: createSafetyDecalTexture(THREE, true),
    roughness: 0.34,
    metalness: 0.08
  });

  const landingTactileMat = new THREE.MeshStandardMaterial({
    map: createLandingTactileTexture(THREE),
    roughness: 0.52,
    metalness: 0.05
  });

  const pinchGuardMat = new THREE.MeshStandardMaterial({
    map: createPinchGuardTexture(THREE),
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  const binWasteLabelMat = new THREE.MeshStandardMaterial({
    map: createBinLabelTexture(THREE, false),
    roughness: 0.4,
    metalness: 0.1
  });
  const binRecycleLabelMat = new THREE.MeshStandardMaterial({
    map: createBinLabelTexture(THREE, true),
    roughness: 0.4,
    metalness: 0.1
  });

  // Cached per-(wing, floorCode) bollard & well-plaque materials
  const bollardMatCache = new Map();
  function getBollardFaceMat(wing, floorCode) {
    const key = `${wing}:${floorCode}`;
    let m = bollardMatCache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        map: createBollardFaceTexture(THREE, wing, floorCode),
        roughness: 0.32,
        metalness: 0.18
      });
      bollardMatCache.set(key, m);
    }
    return m;
  }

  const plaqueMatCache = new Map();
  function getWellPlaqueMat(wing, arrow, targetCode) {
    const key = `${wing}:${arrow}:${targetCode}`;
    let m = plaqueMatCache.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({
        map: createWellPlaqueTexture(THREE, wing, arrow, targetCode),
        roughness: 0.34,
        metalness: 0.14
      });
      plaqueMatCache.set(key, m);
    }
    return m;
  }

  // ==========================================================================
  // SHARED REUSABLE GEOMETRIES
  // ==========================================================================
  const downlightBezelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.022, 12);
  const downlightLensGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.026, 12);
  const spigotPostGeo = new THREE.BoxGeometry(0.055, 0.16, 0.068);
  const safetyDecalGeo = new THREE.BoxGeometry(0.56, 0.44, 0.010);
  const tgvNewelWrapGeo = new THREE.BoxGeometry(0.94, 0.72, 0.012);
  const bollardBodyGeo = new THREE.BoxGeometry(0.16, 1.06, 0.14);
  const bollardCapGeo = new THREE.BoxGeometry(0.18, 0.035, 0.16);
  const bollardFaceGeo = new THREE.PlaneGeometry(0.135, 1.00);
  const combSideLineGeo = new THREE.BoxGeometry(1.32, 0.008, 0.045);
  const tactileStripGeo = new THREE.BoxGeometry(0.32, 0.008, 1.24);
  const landingMatGeo = new THREE.BoxGeometry(0.46, 0.006, 1.32);
  const pinchGuardGeo = new THREE.BoxGeometry(0.24, 0.24, 0.016);
  const wellPlaqueGeo = new THREE.BoxGeometry(1.48, 0.34, 0.024);
  const owMedallionGeo = new THREE.BoxGeometry(0.14, 0.14, 0.024);
  const binBodyGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.76, 14);
  const binRimGeo = new THREE.CylinderGeometry(0.20, 0.20, 0.04, 14);
  const binLabelGeo = new THREE.PlaneGeometry(0.22, 0.42);

  function addMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Track landings so paired side-by-side banks don't double-spawn overlapping bollards
  const placedBollards = new Set();
  const placedPromBins = new Set();

  // ==========================================================================
  // 1. PER-BANK ESCALATOR ARCHITECTURE, SOFFITS, LEDS, DECALS & BOLLARDS
  // ==========================================================================
  for (let i = 0; i < ESCALATOR_BANKS.length; i++) {
    const bank = ESCALATOR_BANKS[i];
    const lowerFloorObj = FLOORS[bank.lowerFloor];
    const upperFloorObj = FLOORS[bank.upperFloor];
    if (!lowerFloorObj || !upperFloorObj) continue;

    const y0 = lowerFloorObj.y;
    const y1 = upperFloorObj.y;
    const dx = bank.xEnd - bank.xStart;
    const dy = y1 - y0;
    const length = Math.hypot(dx, dy);
    const dirSign = dx >= 0 ? 1 : -1;
    const absAngle = Math.atan2(dy, Math.abs(dx));
    const sinA = Math.sin(absAngle);
    const cosA = Math.cos(absAngle);
    const cx = (bank.xStart + bank.xEnd) * 0.5;
    const cy = (y0 + y1) * 0.5;

    const isTgv = bank.theme === 'tgv-imax';
    const isRf = bank.theme === 'rainforest-green';
    const isHighstreet = bank.wing === 'oval';
    const isOvalRim = bank.wing === 'oval-rim';
    const isOldWing = bank.wing === 'old';
    const isPromenade = bank.wing === 'promenade';

    const bankGroup = new THREE.Group();
    bankGroup.position.set(cx, cy, bank.z);
    group.add(bankGroup);

    const incline = new THREE.Group();
    incline.rotation.z = dx < 0 ? Math.atan2(-dy, -dx) : Math.atan2(dy, dx);
    bankGroup.add(incline);

    const setInclinedPos = (mesh, H, zPos, xShift = 0) => {
      mesh.position.set(dirSign * (H * sinA + xShift), H * cosA, zPos);
    };

    // --- A. UNDER-SOFFIT ARCHITECTURAL CLADDING (mathematically trimmed >= y0 + 0.02) ---
    const soffitH = -0.685;
    const soffitThick = 0.022;
    const dLSoffit = (-soffitH + (soffitThick * 0.5) * cosA + 0.025) / Math.max(0.25, sinA);
    const soffitLen = Math.max(0.5, length - dLSoffit - 0.06);

    const activeSoffitMat = isHighstreet
      ? hsLedSoffitMat
      : isOvalRim
      ? ovalPerfSoffitMat
      : isTgv
      ? tgvDiamondSoffitMat
      : brushedStainlessMat;

    const soffitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(soffitLen, soffitThick, bank.width * 0.88),
      activeSoffitMat
    );
    setInclinedPos(soffitMesh, soffitH, 0, dLSoffit * 0.5);
    soffitMesh.castShadow = false;
    soffitMesh.receiveShadow = false;
    incline.add(soffitMesh);

    // Recessed circular soffit downlights on Old Wing & Rainforest flights (verified 01:11:33, 01:50:39)
    if ((isOldWing && !isTgv) || isRf) {
      const dlCount = 4;
      for (let d = 0; d < dlCount; d++) {
        const frac = (d + 0.5) / dlCount - 0.5;
        const localXShift = dLSoffit * 0.5 + frac * (soffitLen - 0.8);
        const bezel = new THREE.Mesh(downlightBezelGeo, charcoalMetalMat);
        setInclinedPos(bezel, soffitH - 0.012, 0, localXShift);
        const lens = new THREE.Mesh(downlightLensGeo, soffitDownlightMat);
        setInclinedPos(lens, soffitH - 0.015, 0, localXShift);
        bezel.castShadow = false;
        lens.castShadow = false;
        incline.add(bezel, lens);
      }
    }

    // --- B. OUTER TRUSS SIDE CLADDING (Satin silver on Oval Rim, Sage-green on RF) ---
    if (isOvalRim || isRf) {
      const dLTruss = (0.48 + 0.19 * cosA - 0.01) / Math.max(0.25, sinA);
      const sidePanelLen = Math.max(0.5, length - dLTruss - 0.04);
      const sideMat = isOvalRim ? satinSilverCladMat : rfSageGreenMat;
      const sideGeo = new THREE.BoxGeometry(sidePanelLen, 0.36, 0.016);
      for (const zSign of [-1, 1]) {
        const panel = new THREE.Mesh(sideGeo, sideMat);
        setInclinedPos(panel, -0.48, zSign * (bank.width * 0.45 + 0.012), dLTruss * 0.5);
        panel.castShadow = false;
        incline.add(panel);
      }
    }

    // --- C. UNDER-RAIL LED STRIPS, BRUSHED STAINLESS DECKING & BALUSTRADE SPIGOTS ---
    const railLedMat = isTgv
      ? tgvRedLedMat
      : isHighstreet
      ? goldSkirtLedMat
      : warmRailLedMat;

    const railLedGeo = new THREE.BoxGeometry(length - 0.14, 0.022, 0.020);
    const deckTrimGeo = new THREE.BoxGeometry(length - 0.10, 0.030, 0.045);

    for (const zSign of [-1, 1]) {
      const zSide = zSign * bank.width * 0.44;

      // Under-rail warm architectural LED strip
      const railLed = new THREE.Mesh(railLedGeo, railLedMat);
      setInclinedPos(railLed, 0.835, zSign * bank.width * 0.415);
      railLed.castShadow = false;
      incline.add(railLed);

      // Brushed stainless outer decking profile
      const deckTrim = new THREE.Mesh(deckTrimGeo, brushedStainlessMat);
      setInclinedPos(deckTrim, 0.068, zSign * (bank.width * 0.455));
      deckTrim.castShadow = false;
      incline.add(deckTrim);

      // Old Wing GF -> 1F deep burgundy-red balustrade skirt accent (verified 01:53:15)
      if (isOldWing && bank.lowerFloor === 1) {
        const burgStrip = new THREE.Mesh(
          new THREE.BoxGeometry(length - 0.16, 0.065, 0.018),
          burgundyTrimMat
        );
        setInclinedPos(burgStrip, 0.11, zSign * (bank.width * 0.425));
        burgStrip.castShadow = false;
        incline.add(burgStrip);
      }

      // 5 evenly spaced brushed-stainless glass clamp spigots along balustrade base
      for (let s = 0; s < 5; s++) {
        const xOff = ((s + 0.5) / 5 - 0.5) * (length - 0.8);
        const spigot = new THREE.Mesh(spigotPostGeo, brushedStainlessMat);
        setInclinedPos(spigot, 0.095, zSide, xOff);
        spigot.castShadow = false;
        incline.add(spigot);
      }
    }

    // --- D. FULL-LENGTH THEMED BALUSTRADE VINYL WRAPS (Oval Rim & TGV IMAX) ---
    if (isOvalRim) {
      // Mount on atrium-facing (+z) outer glass face of the inner bank (z=-16.2) and outer face of z=-19.0
      const wrapMat = ovalRimWrapMats[Math.min(bank.lowerFloor, ovalRimWrapMats.length - 1)];
      const wrapGeo = new THREE.BoxGeometry(length - 0.24, 0.72 * cosA, 0.010);
      const zFace = bank.z > -17.5 ? bank.width * 0.44 + 0.024 : -(bank.width * 0.44 + 0.024);
      const wrap = new THREE.Mesh(wrapGeo, wrapMat);
      setInclinedPos(wrap, 0.45, zFace);
      wrap.castShadow = false;
      incline.add(wrap);
    } else if (isTgv) {
      // Royal-blue EXPERIENCE IT IN IMAX vinyl wraps on both outer glass balustrades
      const wrapGeo = new THREE.BoxGeometry(length - 0.26, 0.68 * cosA, 0.010);
      for (const zSign of [-1, 1]) {
        const wrap = new THREE.Mesh(wrapGeo, imaxGlassDecalMat);
        setInclinedPos(wrap, 0.45, zSign * (bank.width * 0.44 + 0.024));
        wrap.castShadow = false;
        incline.add(wrap);
      }
    }

    // --- E. LANDINGS: COMB-PLATE WARNING LINES, TACTILE STRIPS, SAFETY DECALS & BOLLARDS ---
    const landings = [
      {
        xPlate: bank.xStart - dirSign * 0.56,
        xTactile: bank.xStart - dirSign * 1.46,
        xBollard: bank.xStart - dirSign * 1.28,
        y: y0,
        sign: -dirSign,
        floorCode: lowerFloorObj.code,
        floorIdx: bank.lowerFloor,
        isBottom: true
      },
      {
        xPlate: bank.xEnd + dirSign * 0.56,
        xTactile: bank.xEnd + dirSign * 1.46,
        xBollard: bank.xEnd + dirSign * 1.28,
        y: y1,
        sign: dirSign,
        floorCode: upperFloorObj.code,
        floorIdx: bank.upperFloor,
        isBottom: false
      }
    ];

    for (const ld of landings) {
      // Yellow comb-plate side demarcation borders
      for (const zSign of [-1, 1]) {
        addMesh(group, combSideLineGeo, yellowSafetyMat, ld.xPlate, ld.y + 0.043, bank.z + zSign * (bank.width * 0.42));
      }

      // Yellow tactile warning & footprint strip flush on floor just outside comb plate
      addMesh(group, tactileStripGeo, landingTactileMat, ld.xTactile, ld.y + 0.008, bank.z);

      // Promenade dark-grey recessed entrance mat behind tactile strip (verified prom_1f.jpg)
      if (isPromenade) {
        addMesh(group, landingMatGeo, darkMatFloorMat, ld.xTactile + ld.sign * 0.40, ld.y + 0.005, bank.z);
      }

      // TGV 2F bottom landing thin red safety floor line (verified 00:11:12)
      if (isTgv && ld.isBottom) {
        addMesh(
          group,
          new THREE.BoxGeometry(0.10, 0.009, bank.width * 0.96),
          redSafetyLineMat,
          ld.xTactile - dirSign * 0.24,
          ld.y + 0.009,
          bank.z
        );
      }

      // Safety caution decals on lower/upper newel panels
      const newelCenterX = ld.xPlate - ld.sign * 0.06;
      const decalMat = isRf ? rfSafetyDecalMat : yellowSafetyDecalMat;
      for (const zSign of [-1, 1]) {
        const zNewel = bank.z + zSign * bank.width * 0.44;
        // Inner face caution decal
        addMesh(group, safetyDecalGeo, decalMat, newelCenterX, ld.y + 0.44, zNewel - zSign * 0.052);
        // Outer face: TGV white curved logo wrap at 2F bottom landing, else sage-green or caution decal
        if (isTgv && ld.isBottom) {
          addMesh(group, tgvNewelWrapGeo, tgvNewelWrapMat, newelCenterX, ld.y + 0.44, zNewel + zSign * 0.054);
        } else if (isRf) {
          addMesh(group, safetyDecalGeo, rfSafetyDecalMat, newelCenterX, ld.y + 0.44, zNewel + zSign * 0.052);
        }
      }

      // Wing-color-coded vertical floor-indicator safety bollard (deduped for paired side-by-side banks)
      const bollardKey = `${bank.wing}_${ld.floorIdx}_${Math.round(ld.xBollard)}_${bank.z >= 0 ? 'S' : 'N'}`;
      if (!placedBollards.has(bollardKey)) {
        placedBollards.add(bollardKey);
        const outerZSign = bank.z >= 0 ? 1 : -1;
        const bz = bank.z + outerZSign * (bank.width * 0.44);
        const bollardFaceMat = getBollardFaceMat(bank.wing, ld.floorCode);

        addMesh(group, bollardBodyGeo, charcoalMetalMat, ld.xBollard, ld.y + 0.53, bz);
        addMesh(group, bollardCapGeo, brushedStainlessMat, ld.xBollard, ld.y + 1.075, bz);
        // Front face (facing approaching pedestrians)
        addMesh(
          group,
          bollardFaceGeo,
          bollardFaceMat,
          ld.xBollard + ld.sign * 0.083,
          ld.y + 0.53,
          bz,
          0,
          ld.sign > 0 ? Math.PI / 2 : -Math.PI / 2,
          0
        );
        // Outer side face
        addMesh(
          group,
          bollardFaceGeo,
          bollardFaceMat,
          ld.xBollard,
          ld.y + 0.53,
          bz + outerZSign * 0.073,
          0,
          outerZSign > 0 ? 0 : Math.PI,
          0
        );
      }

      // Promenade twin brushed-stainless waste & recycling bins beside outer landing (verified prom_1f.jpg, 00:37:15)
      if (isPromenade && ld.floorIdx >= 1 && ld.floorIdx <= 3 && ld.isBottom) {
        const binKey = `prom_bin_${ld.floorIdx}_${bank.z >= 0 ? 'S' : 'N'}`;
        if (!placedPromBins.has(binKey)) {
          placedPromBins.add(binKey);
          const outerZSign = bank.z >= 0 ? 1 : -1;
          const baseZ = bank.z + outerZSign * (bank.width * 0.5 + 0.48);
          for (let b = 0; b < 2; b++) {
            const bx = ld.xPlate + (b === 0 ? -0.24 : 0.24);
            addMesh(group, binBodyGeo, brushedStainlessMat, bx, ld.y + 0.38, baseZ);
            addMesh(group, binRimGeo, charcoalMetalMat, bx, ld.y + 0.77, baseZ);
            addMesh(
              group,
              binLabelGeo,
              b === 0 ? binWasteLabelMat : binRecycleLabelMat,
              bx,
              ld.y + 0.42,
              baseZ + outerZSign * 0.195,
              0,
              outerZSign > 0 ? 0 : Math.PI,
              0
            );
          }
        }
      }
    }

    // --- F. ESCALATOR-WELL GUARDRAIL POSTS, PINCH-GUARD DEFLECTORS & WELL SIGNAGE ---
    const x0 = Math.min(bank.xStart, bank.xEnd);
    const x1 = Math.max(bank.xStart, bank.xEnd);
    const hasUpperStack = ESCALATOR_BANKS.some(
      (u) =>
        u.lowerFloor === bank.upperFloor &&
        Math.abs(u.z - bank.z) < 0.5 &&
        Math.abs(Math.min(u.xStart, u.xEnd) - x0) < 2.0
    );
    const wellXMin = x0 + (hasUpperStack ? 1.85 : 0.35);
    const railXMin = x0 + (hasUpperStack ? 3.65 : 0.35);
    const wellXMax = x1 - 0.04;
    const wellZMin = bank.z - 0.68;
    const wellZMax = bank.z + 0.68;
    const railLen = wellXMax - railXMin;

    // 1. Pinch-guard warning triangular deflector at ceiling-to-escalator scissor apex (verified 01:40:27)
    for (const zSign of [-1, 1]) {
      addMesh(
        group,
        pinchGuardGeo,
        pinchGuardMat,
        wellXMin + 0.18,
        y1 - 0.46,
        bank.z + zSign * 0.68,
        0,
        0,
        0
      );
    }

    // 2. Escalator-well collar directional plaque on outer side of upper well collar
    if (wellXMax - wellXMin > 2.0) {
      const arrow = bank.direction === 1 ? '↑' : '↓';
      const targetCode = bank.direction === 1 ? upperFloorObj.code : lowerFloorObj.code;
      const plaqueMat = getWellPlaqueMat(bank.wing, arrow, targetCode);
      const outerWellZSign = bank.z >= 0 ? 1 : -1;
      addMesh(
        group,
        wellPlaqueGeo,
        plaqueMat,
        (wellXMin + wellXMax) * 0.5,
        y1 - 0.31,
        bank.z + outerWellZSign * 0.71,
        0,
        0,
        0
      );
    }

    // 3. Old Wing escalator-well warm-oak wood top-rail caps & square metallic geometric medallions (verified 00:13:48, 01:43:15)
    if (isOldWing && railLen > 0.8) {
      const railCx = (railXMin + wellXMax) * 0.5;
      const oakRailGeo = new THREE.BoxGeometry(railLen, 0.046, 0.088);
      for (const zEdge of [wellZMin - 0.06, wellZMax + 0.06]) {
        addMesh(group, oakRailGeo, warmOakMat, railCx, y1 + 1.11, zEdge);
        // Decorative square brushed-brass medallions mounted on well glass
        const medCount = Math.max(2, Math.floor(railLen / 2.4));
        for (let m = 0; m < medCount; m++) {
          const mx = railXMin + ((m + 0.5) / medCount) * railLen;
          addMesh(group, owMedallionGeo, brassMedallionMat, mx, y1 + 0.62, zEdge);
        }
      }
    }
  }

  // Subtle live emissive shimmer on the Highstreet perforated LED pin-dot soffits & rail LEDs
  // (zero per-frame geometry transforms -> 100% static batching preserved!)
  return {
    group,
    update(_dt, elapsed) {
      hsLedSoffitMat.emissiveIntensity = 0.86 + Math.sin(elapsed * 1.4) * 0.09;
      tgvDiamondSoffitMat.emissiveIntensity = 0.84 + Math.sin(elapsed * 1.9) * 0.08;
    }
  };
}
