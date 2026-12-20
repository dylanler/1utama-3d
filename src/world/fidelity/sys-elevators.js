// ============================================================================
// STAGE 3 FIDELITY MODULE: sys-elevators (Elevators & Lift Lobbies)
// Photo-matched 2025 upgrades for all 5 elevator banks & lift lobbies:
//  - Oval Panoramic Glass Lifts A & B (Calacatta & Nero Marquina marble lobby,
//    gold floor numerals, checkered mosaic floor mat, spider-glass shaft framing)
//  - Rainforest – Secret Garden Lift (fluted warm-oak LED pilasters, directory)
//  - Centre Court Glass Lift (Old Wing terracotta-marble portal & directory)
//  - 1 Utama E Olive-Gold Lift Core (glossy olive-gold glass core, KELUAR sign,
//    exact 2025 horizontal black-and-burgundy 1UE hanging directory board)
//  - Live Red Dot-Matrix LED Floor Indicators (lobby transoms + cab interiors)
//  - Realistic Cab Interior Details (COP faceplate, capacity/directory plaque,
//    transom LED, bronze-and-stone floor medallion inlay, handrail standoffs)
// ============================================================================

import { createFidelityCanvasTexture } from '../../graphics/fidelity/index.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { batchMovingSubtree } from '../../engine/chunkCompiler.js';

const FLOOR_CODES = ['LG', 'G', '1', '2', '3', '4', 'UR'];
const FLOOR_BADGES = ['LG', 'GF', '1F', '2F', '3F', '4F', 'UR'];

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(THREE, canvas, { srgb = true, repeatX = 1, repeatY = 1 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function cachedElevTex(THREE, key, w, h, drawFn, opts = {}) {
  return createFidelityCanvasTexture(THREE, `elev:${key}`, w, h, drawFn, {
    srgb: opts.srgb ?? true,
    wrapS: opts.repeatX && opts.repeatX !== 1 ? THREE.RepeatWrapping : undefined,
    wrapT: opts.repeatY && opts.repeatY !== 1 ? THREE.RepeatWrapping : undefined,
    repeatX: opts.repeatX ?? 1,
    repeatY: opts.repeatY ?? 1
  });
}

function makeCalacattaMarbleTex(THREE) {
  return cachedElevTex(THREE, 'calacatta', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#eef0f3');
    grad.addColorStop(0.5, '#e5e7eb');
    grad.addColorStop(1, '#edeff2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      let x = (i * 47) % w;
      let y = (i * 53) % h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += 22 + ((i * 19 + s * 13) % 24) - 8;
        y += 24 + ((i * 29 + s * 17) % 20);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(130,138,148,0.22)' : 'rgba(165,172,182,0.16)';
      ctx.lineWidth = i % 4 === 0 ? 3.5 : 1.6;
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,126,134,0.28)';
    ctx.lineWidth = 1.5;
    for (const jy of [64, 128, 192]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
  });
}

function makeNeroMarbleTex(THREE) {
  return cachedElevTex(THREE, 'nero', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#181a1e');
    grad.addColorStop(0.5, '#111317');
    grad.addColorStop(1, '#1a1c20');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      let x = (i * 53) % w;
      let y = (i * 41) % h;
      ctx.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        x += 28 + ((i * 23 + s * 11) % 20) - 6;
        y += 28 + ((i * 31 + s * 19) % 18);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(226,232,240,0.22)' : 'rgba(186,194,205,0.12)';
      ctx.lineWidth = i % 4 === 0 ? 2.2 : 1.1;
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (const jy of [85, 170]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
  });
}

function makeCheckeredMosaicTex(THREE) {
  return cachedElevTex(THREE, 'mosaic', 256, 256, (ctx, w, h) => {
    const n = 8;
    const step = w / n;
    const palette = ['#e8e5df', '#cfc9bf', '#a39f98', '#dedad2'];
    for (let r = 0; r < n; r++) {
      for (let col = 0; col < n; col++) {
        const idx = (r + col) % 2 === 0 ? ((r * 3 + col) % 2 === 0 ? 0 : 3) : ((r + col * 2) % 2 === 0 ? 1 : 2);
        ctx.fillStyle = palette[idx];
        ctx.fillRect(col * step, r * step, step, step);
        ctx.strokeStyle = 'rgba(90,88,84,0.25)';
        ctx.lineWidth = 1;
        ctx.strokeRect(col * step + 0.5, r * step + 0.5, step - 1, step - 1);
      }
    }
  }, { repeatX: 2, repeatY: 3 });
}

function makeOliveGoldGlassTex(THREE) {
  return cachedElevTex(THREE, 'olive-gold', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a6a852');
    grad.addColorStop(0.45, '#969848');
    grad.addColorStop(1, '#87893e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    const sheen = ctx.createLinearGradient(0, 0, w, 100);
    sheen.addColorStop(0, 'rgba(255,255,235,0.16)');
    sheen.addColorStop(0.5, 'rgba(255,255,235,0.03)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.06)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(60,62,28,0.45)';
    ctx.lineWidth = 2;
    for (const jy of [64, 128, 192]) {
      ctx.beginPath();
      ctx.moveTo(0, jy);
      ctx.lineTo(w, jy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, h);
    ctx.stroke();
  });
}

function makeFlutedOakTex(THREE) {
  return cachedElevTex(THREE, 'fluted-oak', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5c3e26';
    ctx.fillRect(0, 0, w, h);
    const slats = 12;
    const sw = w / slats;
    for (let i = 0; i < slats; i++) {
      const x = i * sw;
      const g = ctx.createLinearGradient(x, 0, x + sw, 0);
      g.addColorStop(0, '#6a492e');
      g.addColorStop(0.35, '#8c6441');
      g.addColorStop(0.75, '#7a5535');
      g.addColorStop(1, '#3d2817');
      ctx.fillStyle = g;
      ctx.fillRect(x + 1, 0, sw - 2.5, h);
    }
  });
}

function makeKeluarSignTex(THREE) {
  return cachedElevTex(THREE, 'keluar', 256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#0c8b68';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d1fae5';
    ctx.lineWidth = 5;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px "Inter", "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KELUAR', w * 0.5, h * 0.52);
  });
}

function makeFloorNumeralTex(THREE, label, { fg = '#c6a24b', bg = null, outline = null } = {}) {
  return cachedElevTex(THREE, `num:${label}:${fg}:${bg || 'none'}:${outline || 'none'}`, 128, 128, (ctx, w, h) => {
    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = 4;
      ctx.strokeRect(6, 6, w - 12, h - 12);
    }
    ctx.fillStyle = fg;
    ctx.font = label.length > 1 ? 'bold 62px "Inter", "Segoe UI", Arial, sans-serif' : 'bold 82px "Inter", "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, w * 0.5, h * 0.53);
  });
}

function makeHallCallTex(THREE, { hasUp = true, hasDown = true } = {}) {
  return cachedElevTex(THREE, `hall:${hasUp ? 1 : 0}:${hasDown ? 1 : 0}`, 128, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#d8dde4');
    grad.addColorStop(0.5, '#b8c0ca');
    grad.addColorStop(1, '#cfd5dd');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(14, 14, w - 28, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NO LIFT IN FIRE', w * 0.5, 29);

    const drawBtn = (cy, isUp) => {
      ctx.beginPath();
      ctx.arc(w * 0.5, cy, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fbbf24';
      ctx.stroke();
      ctx.beginPath();
      if (isUp) {
        ctx.moveTo(w * 0.5, cy - 10);
        ctx.lineTo(w * 0.5 + 11, cy + 7);
        ctx.lineTo(w * 0.5 - 11, cy + 7);
      } else {
        ctx.moveTo(w * 0.5, cy + 10);
        ctx.lineTo(w * 0.5 + 11, cy - 7);
        ctx.lineTo(w * 0.5 - 11, cy - 7);
      }
      ctx.closePath();
      ctx.fillStyle = '#fde68a';
      ctx.fill();
    };
    if (hasUp) drawBtn(94, true);
    if (hasDown) drawBtn(158, false);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 11px Arial, sans-serif';
    ctx.fillText('1 UTAMA', w * 0.5, 232);
  });
}

// Shared Wing Directory Plaque (1 cached texture per wing instead of 19 per-floor duplicates!)
function makeWingDirectoryPlaqueTex(THREE, title, accentHex, rows) {
  return cachedElevTex(THREE, `wing-dir:${title}:${accentHex}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#17191f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, w * 0.5, 26, w - 16);

    const rowH = Math.floor((h - 48) / rows.length);
    rows.forEach((row, i) => {
      const ry = 44 + i * rowH;
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 14px "Inter", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(row.code, 16, ry + rowH * 0.55);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '11px "Inter", Arial, sans-serif';
      ctx.fillText(row.desc, 54, ry + rowH * 0.55, w - 64);
      ctx.fillStyle = 'rgba(255,255,255,0.10)';
      ctx.fillRect(12, ry + rowH - 2, w - 24, 1);
    });

    ctx.strokeStyle = '#c6a24b';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });
}

function makeCabCopFaceplateTex(THREE, minFloor, maxFloor) {
  return cachedElevTex(THREE, `cop:${minFloor}:${maxFloor}`, 128, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#cfd5de');
    grad.addColorStop(0.5, '#adb6c2');
    grad.addColorStop(1, '#c7ced8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111318';
    ctx.fillRect(14, 12, w - 28, 34);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 12, w - 28, 34);

    const floors = [];
    for (let f = maxFloor; f >= minFloor; f--) floors.push(FLOOR_CODES[f]);
    floors.forEach((code, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = col === 0 ? 38 : 90;
      const by = 78 + row * 28;
      ctx.beginPath();
      ctx.arc(bx, by, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fde68a';
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 9px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(code, bx, by + 0.5);
    });
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(w * 0.5, 224, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 9px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1 UTAMA • 1600 KG', w * 0.5, 246);
  });
}

function makeCabCapacityPlaqueTex(THREE, liftName, rows) {
  return cachedElevTex(THREE, `cap:${liftName}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1b1d22';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af45';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#d4af45';
    ctx.font = 'bold 14px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1 UTAMA SHOPPING CENTRE', w * 0.5, 28);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 12px Arial, sans-serif';
    ctx.fillText('MAX 24 PERSONS • 1600 KG', w * 0.5, 52);
    rows.forEach((r, idx) => {
      const y = 78 + idx * 22;
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 12px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(r.code, 18, y);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '11px Arial, sans-serif';
      ctx.fillText(r.desc, 56, y, w - 70);
    });
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CCTV IN OPERATION • NO SMOKING', w * 0.5, h - 14);
  });
}

function makeCabFloorMedallionTex(THREE) {
  return cachedElevTex(THREE, 'cab-floor', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#dad0c0';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7c5d32';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = '#3f3830';
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, w - 52, h - 52);
    ctx.beginPath();
    ctx.moveTo(128, 52);
    ctx.lineTo(204, 128);
    ctx.lineTo(128, 204);
    ctx.lineTo(52, 128);
    ctx.closePath();
    ctx.fillStyle = '#c8baa4';
    ctx.fill();
    ctx.strokeStyle = '#8b6a3a';
    ctx.lineWidth = 4;
    ctx.stroke();
  });
}

// Live Red Dot-Matrix LED Floor Indicator (128x64 canvas per elevator, redrawn only on floor/dir change)
function createLiveLedIndicator(THREE) {
  const canvas = makeCanvas(128, 64);
  const ctx = canvas.getContext('2d');
  const tex = toTexture(THREE, canvas);
  let lastKey = '';

  function redraw(floorIdx, dir) {
    const key = `${floorIdx}:${dir}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, 128, 64);

    // Subtle LED matrix grid dots
    ctx.fillStyle = 'rgba(80,20,20,0.28)';
    for (let y = 6; y < 60; y += 6) {
      for (let x = 6; x < 124; x += 6) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Glowing red dot-matrix direction arrow
    ctx.fillStyle = '#ff3b30';
    ctx.shadowColor = '#ff2d20';
    ctx.shadowBlur = 8;
    if (dir > 0) {
      ctx.beginPath();
      ctx.moveTo(28, 16);
      ctx.lineTo(44, 44);
      ctx.lineTo(12, 44);
      ctx.closePath();
      ctx.fill();
    } else if (dir < 0) {
      ctx.beginPath();
      ctx.moveTo(28, 48);
      ctx.lineTo(44, 20);
      ctx.lineTo(12, 20);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(28, 32, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing red dot-matrix floor code
    const code = FLOOR_CODES[floorIdx] || 'G';
    ctx.font = code.length > 1 ? 'bold 34px "Courier New", monospace' : 'bold 40px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 84, 34);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, 125, 61);
    tex.needsUpdate = true;
  }

  redraw(1, 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex });
  return { mat, redraw };
}

export function build(ctx) {
  const { THREE, FLOORS, ELEVATORS, traversal, group } = ctx;
  const animatedObjects = [];
  const liveIndicators = [];

  const addStatic = (mesh) => {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  };

  // Shared PBR Materials (interned globally via materialRegistry)
  const calacattaMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCalacattaMarbleTex(THREE),
    roughness: 0.24,
    metalness: 0.05,
    envMapIntensity: 0.9
  }));
  const neroMarbleMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeNeroMarbleTex(THREE),
    roughness: 0.2,
    metalness: 0.08,
    envMapIntensity: 1.0
  }));
  const mosaicFloorMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCheckeredMosaicTex(THREE),
    roughness: 0.28,
    metalness: 0.04,
    envMapIntensity: 0.7
  }));
  const oliveGoldGlassMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeOliveGoldGlassTex(THREE),
    roughness: 0.14,
    metalness: 0.12,
    envMapIntensity: 1.2
  }));
  const limeOliveInnerMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#b5b854',
    roughness: 0.3,
    metalness: 0.06,
    envMapIntensity: 0.7
  }));
  const flutedOakMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeFlutedOakTex(THREE),
    roughness: 0.45,
    metalness: 0.05
  }));
  const terracottaMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#b3452c',
    roughness: 0.36,
    metalness: 0.06
  }));
  const ivoryMarbleMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#ebe4d5',
    roughness: 0.26,
    metalness: 0.05
  }));
  const stainlessMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 1.15
  }));
  const darkBezelMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#181a20',
    roughness: 0.32,
    metalness: 0.55
  }));
  const brushedGoldMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#cca648',
    roughness: 0.24,
    metalness: 0.86,
    envMapIntensity: 1.15
  }));
  const warmLedStripMat = internMaterial(new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.12, 0.98, 0.74)
  }));
  const keluarMat = internMaterial(new THREE.MeshBasicMaterial({
    map: makeKeluarSignTex(THREE)
  }));
  const hallCallBothMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: true, hasDown: true }),
    roughness: 0.26,
    metalness: 0.72
  }));
  const hallCallUpMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: true, hasDown: false }),
    roughness: 0.26,
    metalness: 0.72
  }));
  const hallCallDownMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeHallCallTex(THREE, { hasUp: false, hasDown: true }),
    roughness: 0.26,
    metalness: 0.72
  }));
  const cabFloorInlayMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCabFloorMedallionTex(THREE),
    roughness: 0.3,
    metalness: 0.06
  }));

  // Shared Geometries
  const ledHousingGeo = new THREE.BoxGeometry(0.05, 0.21, 0.56);
  const ledFaceGeo = new THREE.PlaneGeometry(0.46, 0.16);
  const hallPlateGeo = new THREE.BoxGeometry(0.032, 0.44, 0.17);
  const hallFaceGeo = new THREE.PlaneGeometry(0.155, 0.41);
  const keluarBoxGeo = new THREE.BoxGeometry(0.06, 0.19, 0.48);
  const keluarFaceGeo = new THREE.PlaneGeometry(0.44, 0.16);
  const spiderArmGeo = new THREE.BoxGeometry(0.14, 0.035, 0.035);
  const spiderBoltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.06, 8);
  const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.82, 6);

  // Wing directory row definitions
  const OVAL_ROWS = [
    { fIdx: 6, code: 'UR', desc: 'Secret Garden • ASCARO' },
    { fIdx: 5, code: '4F', desc: 'GSC Cinema • Camp5' },
    { fIdx: 4, code: '3F', desc: 'The Ledge • XZQT' },
    { fIdx: 3, code: '2F', desc: 'Nike • Pop Mart • Machines' },
    { fIdx: 2, code: '1F', desc: 'Samsonite • Breo • Padini' },
    { fIdx: 1, code: 'G', desc: 'Zara • LUXE G • Parkson' },
    { fIdx: 0, code: 'LG', desc: 'Jaya Grocer • Oval Event' }
  ];
  const RF_ROWS = [
    { fIdx: 6, code: 'UR', desc: 'Secret Garden Rooftop' },
    { fIdx: 5, code: '4F', desc: 'Wangsa Bowl • GSC' },
    { fIdx: 4, code: '3F', desc: 'The Ledge Art Gallery' },
    { fIdx: 3, code: '2F', desc: 'Rainbow Bridge • Food' },
    { fIdx: 2, code: '1F', desc: 'Highstreet • Decathlon' },
    { fIdx: 1, code: 'G', desc: 'Rainforest • Koi Pond' },
    { fIdx: 0, code: 'LG', desc: 'Rainforest Lower • Dining' }
  ];
  const OW_ROWS = [
    { fIdx: 4, code: '3F', desc: 'TGV Cinemas • IMAX' },
    { fIdx: 3, code: '2F', desc: 'Toys"R"Us • Harvey Norman' },
    { fIdx: 2, code: '1F', desc: 'AEON • Nitori • Wellness' },
    { fIdx: 1, code: 'G', desc: 'Centre Court • Uniqlo' },
    { fIdx: 0, code: 'LG', desc: 'AEON Supermarket • Food' }
  ];
  const UE_ROWS = [
    { fIdx: 4, code: '3F', desc: 'Skywalker • NextGen' },
    { fIdx: 3, code: '2F', desc: 'PJPAC • WindLab' },
    { fIdx: 2, code: '1F', desc: 'District K • Game On' },
    { fIdx: 1, code: 'G', desc: 'MRT Pintu B • SportsDirect' },
    { fIdx: 0, code: 'LG', desc: 'E-Street • FlowRider' }
  ];

  // Helper: attach live LED indicator + hall call panel at every served floor of an elevator
  const elevatorLedMap = new Map();
  const instances = Array.isArray(traversal?.elevatorInstances) ? traversal.elevatorInstances : [];

  for (const cfg of ELEVATORS) {
    const led = createLiveLedIndicator(THREE);
    elevatorLedMap.set(cfg.id, led);
    const inst = instances.find((e) => e.id === cfg.id);
    if (inst) {
      liveIndicators.push({ lift: inst, led });
    }

    const doorX = cfg.x + cfg.doorDir * (cfg.cabWidth * 0.5);
    const faceRotY = cfg.doorDir > 0 ? Math.PI / 2 : -Math.PI / 2;

    for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
      const fy = FLOORS[f].y;

      // 1. Live Red Dot-Matrix LED Floor Indicator above doorway transom (cleanly over generic cyan bar)
      const ledBox = new THREE.Mesh(ledHousingGeo, darkBezelMat);
      ledBox.position.set(doorX + cfg.doorDir * 0.155, fy + 3.01, cfg.z);
      addStatic(ledBox);

      const ledFace = new THREE.Mesh(ledFaceGeo, led.mat);
      ledFace.position.set(doorX + cfg.doorDir * 0.183, fy + 3.01, cfg.z);
      ledFace.rotation.y = faceRotY;
      addStatic(ledFace);

      // 2. Upgraded Brushed-Stainless Hall Call Button Panel (cleanly covers generic cyan call button)
      const callMat =
        f === cfg.minFloor ? hallCallUpMat : f === cfg.maxFloor ? hallCallDownMat : hallCallBothMat;
      const callX = doorX + cfg.doorDir * 0.185;
      const callZ = cfg.z + cfg.cabDepth * 0.55;

      const callPlate = new THREE.Mesh(hallPlateGeo, stainlessMat);
      callPlate.position.set(callX, fy + 1.18, callZ);
      addStatic(callPlate);

      const callFace = new THREE.Mesh(hallFaceGeo, callMat);
      callFace.position.set(callX + cfg.doorDir * 0.019, fy + 1.18, callZ);
      callFace.rotation.y = faceRotY;
      addStatic(callFace);

      // 3. Crisp Brushed-Steel Door Architrave Trim framing the doorway opening
      const innerHalfW = cfg.cabDepth * 0.27;
      for (const zS of [-1, 1]) {
        const trimJamb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.86, 0.07), stainlessMat);
        trimJamb.position.set(doorX + cfg.doorDir * 0.125, fy + 1.43, cfg.z + zS * (innerHalfW + 0.035));
        addStatic(trimJamb);
      }
      const trimHeader = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, innerHalfW * 2 + 0.14), stainlessMat);
      trimHeader.position.set(doorX + cfg.doorDir * 0.125, fy + 2.84, cfg.z);
      addStatic(trimHeader);
    }

    // 4. Panoramic Glass Shaft Spider-Glass Structural Framing (for all panoramic shafts except 1UE enclosed core)
    if (cfg.id !== '1ue-olive-lift') {
      const bubbleDir = -cfg.doorDir;
      const shaftRadius = cfg.cabDepth * 0.525;
      const shaftArcCenterX = cfg.x + bubbleDir * 0.02;
      const minY = FLOORS[cfg.minFloor].y;
      const maxY = FLOORS[cfg.maxFloor].y;

      for (let f = cfg.minFloor; f <= cfg.maxFloor; f++) {
        const fy = FLOORS[f].y;
        const isOvalGf = f === 1 && (cfg.id === 'oval-lift-north' || cfg.id === 'oval-lift-south');
        // Mid-story intermediate spider-glass horizontal glazing tie ring & 4-point spider fittings
        // (Kept ultra-clean frameless on GF Oval panoramic lifts so POV-32 Parkson Elite portal shines cleanly!)
        if (f < cfg.maxFloor && !isOvalGf) {
          const midY = fy + 2.95;
          const midRing = new THREE.Mesh(
            new THREE.TorusGeometry(shaftRadius + 0.02, 0.024, 6, 28, Math.PI),
            stainlessMat
          );
          midRing.rotation.x = Math.PI / 2;
          midRing.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
          midRing.position.set(shaftArcCenterX, midY, cfg.z);
          addStatic(midRing);

          for (const ang of [-Math.PI * 0.34, -Math.PI * 0.12, Math.PI * 0.12, Math.PI * 0.34]) {
            const sx = shaftArcCenterX + bubbleDir * Math.cos(ang) * (shaftRadius + 0.045);
            const sz = cfg.z + Math.sin(ang) * (shaftRadius + 0.045);
            const arm = new THREE.Mesh(spiderArmGeo, stainlessMat);
            arm.position.set(sx, midY, sz);
            arm.rotation.y = -bubbleDir * ang + Math.PI / 2;
            const bolt = new THREE.Mesh(spiderBoltGeo, brushedGoldMat);
            bolt.rotation.z = Math.PI / 2;
            bolt.position.set(sx + bubbleDir * Math.cos(ang) * 0.02, midY, sz + Math.sin(ang) * 0.02);
            bolt.rotation.y = -bubbleDir * ang;
            addStatic(arm);
            addStatic(bolt);
          }
        }
      }

      // Illuminated brushed-gold hoistway crown beacon ring
      const crownRing = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.cabWidth * 0.61, 0.036, 8, 32),
        warmLedStripMat
      );
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.set(cfg.x, maxY + 4.38, cfg.z);
      addStatic(crownRing);
      // Pit stainless skirt collar at minY
      const pitCollar = new THREE.Mesh(
        new THREE.TorusGeometry(shaftRadius + 0.02, 0.035, 6, 28, Math.PI),
        stainlessMat
      );
      pitCollar.rotation.x = Math.PI / 2;
      pitCollar.rotation.z = bubbleDir > 0 ? -Math.PI / 2 : Math.PI / 2;
      pitCollar.position.set(shaftArcCenterX, minY + 0.04, cfg.z);
      addStatic(pitCollar);
    }
  }

  // ==========================================================================
  // A. OVAL PANORAMIC GLASS LIFTS A & B — LUXURY MARBLE LOBBY (LG .. UR)
  // Coordinates: x=160.2, z=-2.2 (North) & z=+2.2 (South), doorX=161.6, doorDir=+1
  // ==========================================================================
  {
    const doorX = 161.6;
    const centerPierGeo = new THREE.BoxGeometry(0.24, 4.15, 1.46);
    const pierGoldTrimGeo = new THREE.BoxGeometry(0.04, 4.15, 0.045);
    const neroJambGeo = new THREE.BoxGeometry(0.16, 3.85, 0.56);
    const neroHeaderGeo = new THREE.BoxGeometry(0.16, 0.68, 2.94);
    const numeralPlaneGeo = new THREE.PlaneGeometry(0.72, 0.72);
    const mosaicApronGeo = new THREE.PlaneGeometry(2.55, 7.6);
    const dirPlaqueGeo = new THREE.PlaneGeometry(0.68, 1.02);

    const gfCenterSpineGeo = new THREE.BoxGeometry(0.14, 3.45, 0.56);
    const gfSlimJambGeo = new THREE.BoxGeometry(0.10, 3.15, 0.14);
    const gfSlimHeaderGeo = new THREE.BoxGeometry(0.10, 0.22, 2.72);
    const gfTransomGlassMat = internMaterial(new THREE.MeshStandardMaterial({
      color: '#e8f4fc',
      roughness: 0.08,
      metalness: 0.14,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    }));

    for (let f = 0; f <= 6; f++) {
      const fy = FLOORS[f].y;
      const isRoof = f === 6;

      if (f === 1) {
        // GF LUXE / Oval Panoramic Glass Lobby (POV-32): Ultra-slim champagne-gold & transparent spider-glass
        // framing instead of thick opaque marble piers so Parkson Elite's full double-bay portal shines cleanly!
        const spine = new THREE.Mesh(gfCenterSpineGeo, calacattaMat);
        spine.position.set(doorX + 0.04, fy + 1.725, 0);
        addStatic(spine);

        for (const zS of [-0.29, 0.29]) {
          const trim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 3.45, 0.04), brushedGoldMat);
          trim.position.set(doorX + 0.11, fy + 1.725, zS);
          addStatic(trim);
        }

        const numMat = internMaterial(new THREE.MeshBasicMaterial({
          map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#c8a248' }),
          transparent: true
        }));
        const numMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), numMat);
        numMesh.position.set(doorX + 0.125, fy + 2.48, 0);
        numMesh.rotation.y = Math.PI / 2;
        addStatic(numMesh);

        const dirMat = internMaterial(new THREE.MeshBasicMaterial({
          map: makeWingDirectoryPlaqueTex(THREE, 'OVAL PANORAMIC LIFTS', '#8e9638', OVAL_ROWS, f)
        }));
        const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.92, 0.48), brushedGoldMat);
        dirFrame.position.set(doorX + 0.122, fy + 1.48, 0);
        const dirFace = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.86), dirMat);
        dirFace.position.set(doorX + 0.142, fy + 1.48, 0);
        dirFace.rotation.y = Math.PI / 2;
        addStatic(dirFrame);
        addStatic(dirFace);

        for (const zCenter of [-2.2, 2.2]) {
          const slimTop = new THREE.Mesh(gfSlimHeaderGeo, brushedGoldMat);
          slimTop.position.set(doorX + 0.05, fy + 3.24, zCenter);
          addStatic(slimTop);
          const upperGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.68, 1.35), gfTransomGlassMat);
          upperGlass.rotation.y = Math.PI / 2;
          upperGlass.position.set(doorX + 0.05, fy + 4.02, zCenter);
          addStatic(upperGlass);

          for (const zOff of [-1.29, 1.29]) {
            const slimJamb = new THREE.Mesh(gfSlimJambGeo, brushedGoldMat);
            slimJamb.position.set(doorX + 0.05, fy + 1.575, zCenter + zOff);
            addStatic(slimJamb);
          }
        }

        // Architectural warm-ivory plaster & champagne-gold perimeter ceiling fascia collar framing the exact
        // 1F slab lift cutout (rectPath 158.7..161.8, z=-3.9..+3.9) so no raw ceiling hole shows in POV-32!
        const collarY = fy + 5.38;
        const goldRevealY = fy + 5.22;
        const ledCoveY = fy + 5.31;
        const collarWEGeo = new THREE.BoxGeometry(0.24, 0.28, 8.28);
        const collarNSGeo = new THREE.BoxGeometry(3.10, 0.28, 0.24);
        for (const cx of [158.58, 161.92]) {
          const bar = new THREE.Mesh(collarWEGeo, ivoryMarbleMat);
          bar.position.set(cx, collarY, 0);
          addStatic(bar);
        }
        for (const cz of [-4.02, 4.02]) {
          const bar = new THREE.Mesh(collarNSGeo, ivoryMarbleMat);
          bar.position.set(160.25, collarY, cz);
          addStatic(bar);
        }
        const goldWEGeo = new THREE.BoxGeometry(0.06, 0.045, 7.92);
        const goldNSGeo = new THREE.BoxGeometry(3.10, 0.045, 0.06);
        for (const gx of [158.67, 161.83]) {
          const gStrip = new THREE.Mesh(goldWEGeo, brushedGoldMat);
          gStrip.position.set(gx, goldRevealY, 0);
          addStatic(gStrip);
        }
        for (const gz of [-3.93, 3.93]) {
          const gStrip = new THREE.Mesh(goldNSGeo, brushedGoldMat);
          gStrip.position.set(160.25, goldRevealY, gz);
          addStatic(gStrip);
        }
        const coveWEGeo = new THREE.BoxGeometry(0.025, 0.03, 7.72);
        const coveNSGeo = new THREE.BoxGeometry(3.04, 0.03, 0.025);
        for (const lx of [158.715, 161.785]) {
          const led = new THREE.Mesh(coveWEGeo, warmLedStripMat);
          led.position.set(lx, ledCoveY, 0);
          addStatic(led);
        }
        for (const lz of [-3.885, 3.885]) {
          const led = new THREE.Mesh(coveNSGeo, warmLedStripMat);
          led.position.set(160.25, ledCoveY, lz);
          addStatic(led);
        }

        // Checkered mosaic lobby mat on floor
        const apron = new THREE.Mesh(mosaicApronGeo, mosaicFloorMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(doorX + 1.48, fy + 0.008, 0);
        addStatic(apron);
        continue;
      }

      // Central White-Veined Calacatta Marble Pier between Lift A & Lift B (z = -0.73..+0.73)
      const pier = new THREE.Mesh(centerPierGeo, calacattaMat);
      pier.position.set(doorX + 0.04, fy + 2.08, 0);
      addStatic(pier);

      // Brushed-gold vertical edge reveals flanking the Calacatta center pier
      for (const zS of [-0.74, 0.74]) {
        const trim = new THREE.Mesh(pierGoldTrimGeo, brushedGoldMat);
        trim.position.set(doorX + 0.15, fy + 2.08, zS);
        addStatic(trim);
      }

      // Large Metallic Gold Floor Numeral centered on Calacatta pier (photo-matched to GF Oval lobby!)
      const numMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#c8a248' }),
        transparent: true
      }));
      const numMesh = new THREE.Mesh(numeralPlaneGeo, numMat);
      numMesh.position.set(doorX + 0.166, fy + 2.52, 0);
      numMesh.rotation.y = Math.PI / 2;
      addStatic(numMesh);

      // Central Framed Oval Lift Directory Plaque centered on Calacatta pier below the gold floor numeral
      const dirMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeWingDirectoryPlaqueTex(THREE, 'OVAL PANORAMIC LIFTS', '#8e9638', OVAL_ROWS, f)
      }));
      const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.08, 0.74), brushedGoldMat);
      dirFrame.position.set(doorX + 0.168, fy + 1.48, 0);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, dirMat);
      dirFace.position.set(doorX + 0.192, fy + 1.48, 0);
      dirFace.rotation.y = Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      // Nero Marquina Black-Veined Marble Portal Surrounds around both Lift A & Lift B
      for (const zCenter of [-2.2, 2.2]) {
        const topStone = new THREE.Mesh(neroHeaderGeo, neroMarbleMat);
        topStone.position.set(doorX + 0.05, fy + 3.51, zCenter);
        addStatic(topStone);

        for (const zOff of [-1.22, 1.22]) {
          const jambStone = new THREE.Mesh(neroJambGeo, neroMarbleMat);
          jambStone.position.set(doorX + 0.05, fy + 1.925, zCenter + zOff);
          addStatic(jambStone);
        }
      }

      // Glowing green Malaysian KELUAR sign centered above the Calacatta pier
      if (!isRoof) {
        const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
        kBox.position.set(doorX + 0.16, fy + 3.92, 0);
        const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
        kFace.position.set(doorX + 0.194, fy + 3.92, 0);
        kFace.rotation.y = Math.PI / 2;
        addStatic(kBox);
        addStatic(kFace);

        // Checkered cream/taupe/grey mosaic lobby floor mat in front of Lift A & Lift B
        const apron = new THREE.Mesh(mosaicApronGeo, mosaicFloorMat);
        apron.rotation.x = -Math.PI / 2;
        apron.position.set(doorX + 1.48, fy + 0.008, 0);
        addStatic(apron);
      }

      // Structural X-braced stainless tension tie struts linking Lift A & Lift B shafts on the atrium (-X) side
      if (f < 6) {
        const tieY = fy + 2.95;
        const tieBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.5, 8), stainlessMat);
        tieBeam.rotation.x = Math.PI / 2;
        tieBeam.position.set(158.95, tieY, 0);
        addStatic(tieBeam);
      }
    }
  }

  // ==========================================================================
  // B. RAINFOREST – SECRET GARDEN LIFT LOBBY (LG .. UR)
  // Coordinates: x=17.5, z=0.0, doorX=16.1, doorDir=-1 (lobby faces -X)
  // ==========================================================================
  {
    const doorX = 16.1;
    const pilasterGeo = new THREE.BoxGeometry(0.32, 4.1, 0.56);
    const ledBarGeo = new THREE.BoxGeometry(0.04, 3.6, 0.05);
    const headerBeamGeo = new THREE.BoxGeometry(0.28, 0.62, 4.18);
    const dirPlaqueGeo = new THREE.PlaneGeometry(0.68, 1.02);
    const numPlaneGeo = new THREE.PlaneGeometry(0.48, 0.48);

    for (let f = 0; f <= 6; f++) {
      const fy = FLOORS[f].y;
      const isRoof = f === 6;

      // Fluted medium-oak wood-slat portal pilasters with recessed vertical warm-white LED strips on outer edge
      for (const zS of [-1, 1]) {
        const pil = new THREE.Mesh(pilasterGeo, flutedOakMat);
        pil.position.set(doorX - 0.04, fy + 2.05, zS * 1.72);
        addStatic(pil);

        const ledStrip = new THREE.Mesh(ledBarGeo, warmLedStripMat);
        ledStrip.position.set(doorX - 0.195, fy + 2.05, zS * 1.96);
        addStatic(ledStrip);
      }

      // Warm oak portal entablature header
      const entab = new THREE.Mesh(headerBeamGeo, flutedOakMat);
      entab.position.set(doorX - 0.04, fy + 3.56, 0);
      addStatic(entab);

      // Floor numeral badge centered on South pilaster top (shared bronze-gold architectural plaque style)
      const numMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#fef3c7', bg: '#2c2620', outline: '#c6a24b' })
      }));
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX - 0.21, fy + 2.55, -1.72);
      numMesh.rotation.y = -Math.PI / 2;
      addStatic(numMesh);

      // Rainforest – Secret Garden Directory Plaque on North pilaster
      const dirMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeWingDirectoryPlaqueTex(THREE, 'RAINFOREST • GARDEN', '#2e5b43', RF_ROWS, f)
      }));
      const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.08, 0.74), brushedGoldMat);
      dirFrame.position.set(doorX - 0.19, fy + 1.56, -1.72);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, dirMat);
      dirFace.position.set(doorX - 0.215, fy + 1.56, -1.72);
      dirFace.rotation.y = -Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      if (!isRoof) {
        const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
        kBox.position.set(doorX - 0.18, fy + 3.58, 0);
        const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
        kFace.position.set(doorX - 0.214, fy + 3.58, 0);
        kFace.rotation.y = -Math.PI / 2;
        addStatic(kBox);
        addStatic(kFace);
      }
    }
  }

  // ==========================================================================
  // C. OLD WING CENTRE COURT GLASS LIFT LOBBY (LG .. 3F)
  // Coordinates: x=-99.5, z=-7.2, doorX=-100.9, doorDir=-1 (lobby faces -X)
  // ==========================================================================
  {
    const doorX = -100.9;
    const zC = -7.2;
    const pilasterGeo = new THREE.BoxGeometry(0.28, 4.05, 0.52);
    const accentBandGeo = new THREE.BoxGeometry(0.30, 0.24, 0.54);
    const headerGeo = new THREE.BoxGeometry(0.24, 0.58, 3.96);
    const dirPlaqueGeo = new THREE.PlaneGeometry(0.68, 1.02);
    const numPlaneGeo = new THREE.PlaneGeometry(0.46, 0.46);

    for (let f = 0; f <= 4; f++) {
      const fy = FLOORS[f].y;

      // Old Wing ivory marble pilasters with signature terracotta-red (#b3452c) bands
      for (const zS of [-1, 1]) {
        const pil = new THREE.Mesh(pilasterGeo, ivoryMarbleMat);
        pil.position.set(doorX - 0.04, fy + 2.025, zC + zS * 1.68);
        addStatic(pil);

        for (const by of [0.35, 3.65]) {
          const band = new THREE.Mesh(accentBandGeo, terracottaMat);
          band.position.set(doorX - 0.04, fy + by, zC + zS * 1.68);
          addStatic(band);
        }
      }

      const hdr = new THREE.Mesh(headerGeo, terracottaMat);
      hdr.position.set(doorX - 0.04, fy + 3.54, zC);
      addStatic(hdr);

      const numMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#fef3c7', bg: '#2c2620', outline: '#c6a24b' })
      }));
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX - 0.19, fy + 2.54, zC - 1.68);
      numMesh.rotation.y = -Math.PI / 2;
      addStatic(numMesh);

      const dirMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeWingDirectoryPlaqueTex(THREE, 'CENTRE COURT LIFT', '#9b3b2e', OW_ROWS, f)
      }));
      const dirFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.08, 0.74), stainlessMat);
      dirFrame.position.set(doorX - 0.18, fy + 1.56, zC - 1.68);
      const dirFace = new THREE.Mesh(dirPlaqueGeo, dirMat);
      dirFace.position.set(doorX - 0.205, fy + 1.56, zC - 1.68);
      dirFace.rotation.y = -Math.PI / 2;
      addStatic(dirFrame);
      addStatic(dirFace);

      const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
      kBox.position.set(doorX - 0.17, fy + 3.56, zC);
      const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
      kFace.position.set(doorX - 0.204, fy + 3.56, zC);
      kFace.rotation.y = -Math.PI / 2;
      addStatic(kBox);
      addStatic(kFace);
    }
  }

  // ==========================================================================
  // D. 1 UTAMA E OLIVE-GOLD LIFT CORE (LG .. 3F) — EXACT 2025 PHOTO-MATCHED
  // Coordinates: x=-178.4, z=14.5, doorX=-177.1, doorDir=+1 (lobby faces +X)
  // ==========================================================================
  {
    const doorX = -177.1;
    const zC = 14.5;
    const flankWallGeo = new THREE.BoxGeometry(0.26, 4.25, 1.55);
    const sideReturnGeo = new THREE.BoxGeometry(2.85, 4.25, 0.18);
    const topWallGeo = new THREE.BoxGeometry(0.26, 1.05, 2.95);
    const skirtGeo = new THREE.BoxGeometry(0.30, 0.16, 1.57);
    const dirBoardGeo = new THREE.BoxGeometry(0.09, 0.66, 2.68);
    const dirBoardFaceGeo = new THREE.PlaneGeometry(2.62, 0.62);
    const numPlaneGeo = new THREE.PlaneGeometry(0.56, 0.56);

    for (let f = 0; f <= 4; f++) {
      const fy = FLOORS[f].y;

      // Glossy Olive-Gold Back-Painted Glass Front Flank Walls + Stainless Kick Skirting
      for (const zS of [-1, 1]) {
        const flank = new THREE.Mesh(flankWallGeo, oliveGoldGlassMat);
        flank.position.set(doorX + 0.02, fy + 2.125, zC + zS * 2.18);
        addStatic(flank);

        const skirt = new THREE.Mesh(skirtGeo, stainlessMat);
        skirt.position.set(doorX + 0.03, fy + 0.08, zC + zS * 2.18);
        addStatic(skirt);

        // Glossy Olive-Gold Side Return Enclosure Walls wrapping the hoistway core
        const sideWall = new THREE.Mesh(sideReturnGeo, oliveGoldGlassMat);
        sideWall.position.set(doorX - 1.38, fy + 2.125, zC + zS * 2.88);
        addStatic(sideWall);
      }

      // Glossy Olive-Gold Upper Transom Wall above Lift Portal
      const topWall = new THREE.Mesh(topWallGeo, oliveGoldGlassMat);
      topWall.position.set(doorX + 0.02, fy + 3.725, zC);
      addStatic(topWall);

      // Lime-olive inner jamb accent panel + large matte dark-grey floor numeral (exact 1UE 1F/2F video match!)
      const innerAccent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.9, 0.72), limeOliveInnerMat);
      innerAccent.position.set(doorX + 0.155, fy + 1.48, zC - 1.78);
      addStatic(innerAccent);

      const numMat = internMaterial(new THREE.MeshBasicMaterial({
        map: makeFloorNumeralTex(THREE, FLOOR_CODES[f], { fg: '#3f4238' }),
        transparent: true
      }));
      const numMesh = new THREE.Mesh(numPlaneGeo, numMat);
      numMesh.position.set(doorX + 0.18, fy + 2.18, zC - 1.78);
      numMesh.rotation.y = Math.PI / 2;
      addStatic(numMesh);

      // Glowing green Malaysian KELUAR sign centered right above the brushed-aluminum lift portal
      const kBox = new THREE.Mesh(keluarBoxGeo, darkBezelMat);
      kBox.position.set(doorX + 0.17, fy + 3.44, zC);
      const kFace = new THREE.Mesh(keluarFaceGeo, keluarMat);
      kFace.position.set(doorX + 0.204, fy + 3.44, zC);
      kFace.rotation.y = Math.PI / 2;
      addStatic(kBox);
      addStatic(kFace);
      // (Removed hanging horizontal 1UE lift directory board that clipped into the olive lift header in LG-01 & G-01!)
    }
  }

  // ==========================================================================
  // E. REALISTIC CAB INTERIOR DETAILS (ATTACHED DIRECTLY TO EACH MOVING CAB!)
  // ==========================================================================
  const standoffGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.11, 8);
  const sillStripGeo = new THREE.BoxGeometry(0.08, 0.012, 1.52);

  for (const lift of instances) {
    const cabGroup = lift.cabGroup;
    if (!cabGroup) continue;

    const isOvalTwin = lift.id === 'oval-lift-north' || lift.id === 'oval-lift-south';
    const cabBubbleR = isOvalTwin ? lift.cabDepth * 0.49 : lift.cabDepth * 0.44;
    const cabArcX = 0.02;
    const led = elevatorLedMap.get(lift.id);

    const rows = isOvalTwin
      ? OVAL_ROWS
      : lift.id === 'rainforest-garden-lift'
        ? RF_ROWS
        : lift.id === 'oldwing-lift'
          ? OW_ROWS
          : UE_ROWS;

    const cabOverlay = new THREE.Group();
    cabOverlay.name = `ElevCabFidelity_${lift.id}`;

    // 1. High-Res Car Operating Panel (COP) Faceplate + Live Red Dot-Matrix Floor Display
    const copX = -lift.cabWidth * 0.44 + 0.056;
    const copZ = -(cabBubbleR - 0.22);
    const copFaceMat = internMaterial(new THREE.MeshStandardMaterial({
      map: makeCabCopFaceplateTex(THREE, 0, 6),
      roughness: 0.25,
      metalness: 0.75
    }));
    const copFace = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.22), copFaceMat);
    copFace.position.set(copX, 1.32, copZ);
    copFace.rotation.y = Math.PI / 2;
    copFace.castShadow = false;
    cabOverlay.add(copFace);

    if (led) {
      const copLed = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.095), led.mat);
      copLed.position.set(copX + 0.005, 1.78, copZ);
      copLed.rotation.y = Math.PI / 2;
      cabOverlay.add(copLed);

      // 2. Interior Overhead Transom Live LED Floor Indicator above the sliding cab doors
      const transHousing = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.46), darkBezelMat);
      transHousing.position.set(-lift.cabWidth * 0.45 + 0.06, 2.74, 0);
      const transLed = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.13), led.mat);
      transLed.position.set(-lift.cabWidth * 0.45 + 0.083, 2.74, 0);
      transLed.rotation.y = Math.PI / 2;
      cabOverlay.add(transHousing, transLed);
    }

    // 3. Framed Capacity & Floor Directory Plaque on opposite straight side wall (+Z)
    const plaqueMat = internMaterial(new THREE.MeshBasicMaterial({
      map: makeCabCapacityPlaqueTex(THREE, lift.name, rows)
    }));
    const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.56, 0.02), brushedGoldMat);
    plaqueFrame.position.set(-0.66, 1.52, cabBubbleR - 0.072);
    const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.52), plaqueMat);
    plaqueFace.position.set(-0.66, 1.52, cabBubbleR - 0.084);
    plaqueFace.rotation.y = Math.PI;
    cabOverlay.add(plaqueFrame, plaqueFace);

    // 4. Bespoke Bronze-and-Stone Geometric Floor Medallion Inlay
    const inlaySize = Math.min(lift.cabWidth, lift.cabDepth) * 0.68;
    const floorInlay = new THREE.Mesh(new THREE.PlaneGeometry(inlaySize, inlaySize), cabFloorInlayMat);
    floorInlay.rotation.x = -Math.PI / 2;
    floorInlay.position.set(-0.08, 0.064, 0);
    cabOverlay.add(floorInlay);

    // 5. Brushed-Gold Curved Handrail Standoff Brackets (anchoring innerRail cleanly to perimeter)
    for (const ang of [-Math.PI * 0.45, -Math.PI * 0.16, Math.PI * 0.16, Math.PI * 0.45]) {
      const rMid = cabBubbleR - 0.055;
      const bracket = new THREE.Mesh(standoffGeo, brushedGoldMat);
      bracket.rotation.z = Math.PI / 2;
      bracket.rotation.y = -ang;
      bracket.position.set(cabArcX + Math.cos(ang) * rMid, 0.98, Math.sin(ang) * rMid);
      cabOverlay.add(bracket);
    }

    // 6. Tactile Brushed-Steel Doorway Threshold Sill Strip
    const sillStrip = new THREE.Mesh(sillStripGeo, stainlessMat);
    sillStrip.position.set(-lift.cabWidth * 0.47, 0.064, 0);
    cabOverlay.add(sillStrip);

    // Batch all 13 interior fidelity sub-meshes inside cabOverlay cleanly (7 metal/bezel -> 1 VPBR + 2 LED -> 1)!
    batchMovingSubtree(cabOverlay);
    cabGroup.add(cabOverlay);
  }

  // Sync live red dot-matrix LED indicators only when floor or travel direction changes
  function update() {
    for (let i = 0; i < liveIndicators.length; i++) {
      const { lift, led } = liveIndicators[i];
      let dir = 0;
      if (lift.state === 'moving') {
        dir = lift.targetFloor > lift.currentFloor ? 1 : lift.targetFloor < lift.currentFloor ? -1 : 0;
      }
      led.redraw(lift.currentFloor, dir);
    }
  }

  // Initial draw
  update();

  return {
    group,
    animatedObjects,
    update
  };
}
