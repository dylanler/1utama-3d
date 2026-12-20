// ============================================================================
// FIDELITY GRAPHICS MODULE: sys-outdoor-views (Cached, <= 512x256 / 256x256)
// Photo-Matched Procedural Canvas Textures for:
//  - MRT Bandar Utama Pintu B Station Diorama (LCD arrival board, wayfinding, wall art)
//  - Iconic 1 Utama Exterior Architecture (ochre tower, AEON/Harvey Norman/UNIQLO stack,
//    banded rotunda drum, cobblestone pavers, Old Wing / 1UE / New Wing cladding)
//  - Lebuh Bandar Utama Precast Retaining Wall & Bandar Utama / KL Skyline Plaques
// ============================================================================
import * as THREE from 'three';
import { fitFillText } from '../textFit.js';
import {
  getTierTexScale,
  getTierAnisotropy,
  scaleDimsForTier,
  trackTextureSource
} from '../../engine/textureEngine.js';

const _outdoorTexCache = new Map();

function makeCanvasTexture(
  key,
  w,
  h,
  drawFn,
  { repeatX = 1, repeatY = 1, srgb = true, isSignage = false } = {}
) {
  const tScale = getTierTexScale();
  const cacheKey = key ? `${tScale}:out:${key}` : '';
  if (cacheKey && _outdoorTexCache.has(cacheKey)) {
    return _outdoorTexCache.get(cacheKey);
  }
  const [cw, ch] = scaleDimsForTier(w, h, {
    isSignage,
    minW: 32,
    minH: 32,
    maxW: isSignage ? 1024 : 512,
    maxH: 256
  });
  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (cw !== w || ch !== h) {
    ctx.save();
    ctx.scale(cw / w, ch / h);
    drawFn(ctx, w, h);
    ctx.restore();
  } else {
    drawFn(ctx, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = getTierAnisotropy(undefined, isSignage);
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = repeatX !== 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.wrapT = repeatY !== 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.needsUpdate = true;
  trackTextureSource(tex, { tag: isSignage ? 'fidelity-signage' : 'fidelity-pbr' });
  if (cacheKey) _outdoorTexCache.set(cacheKey, tex);
  return tex;
}

// 1. Old Wing Mustard-Ochre Horizontally Striped Exterior Cladding
export function createOldWingExteriorCladdingTexture() {
  return makeCanvasTexture(
    'ow-cladding',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#b69747';
      ctx.fillRect(0, 0, w, h);
      const bands = [
        { y: 0, bh: 22, col: '#c4c8cc' },
        { y: 22, bh: 7, col: '#8c9096' },
        { y: 29, bh: 28, col: '#b59645' },
        { y: 57, bh: 14, col: '#e3d58c' },
        { y: 71, bh: 46, col: '#b89a4a' },
        { y: 117, bh: 13, col: '#e5d892' },
        { y: 130, bh: 44, col: '#ae9042' },
        { y: 174, bh: 11, col: '#9a9e9e' },
        { y: 185, bh: 14, col: '#e6d994' },
        { y: 199, bh: 57, col: '#b69747' }
      ];
      for (const b of bands) {
        ctx.fillStyle = b.col;
        ctx.fillRect(0, b.y, w, b.bh);
      }
      ctx.strokeStyle = 'rgba(55, 48, 32, 0.22)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 22);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(40, 35, 22, 0.16)';
      for (let y = 29; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    { repeatX: 4, repeatY: 1 }
  );
}

// 2. 1 Utama E Exterior Architectural Concrete + Horizontal Yellow Stripe
export function create1UEExteriorCladdingTexture() {
  return makeCanvasTexture(
    '1ue-cladding',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#aeb3b8';
      ctx.fillRect(0, 0, w, h);
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 4; c++) {
          const v = ((r * 13 + c * 7) % 5) * 2 - 4;
          ctx.fillStyle = `rgb(${172 + v}, ${177 + v}, ${182 + v})`;
          ctx.fillRect(c * 64 + 1, r * 32 + 1, 62, 30);
        }
      }
      ctx.fillStyle = '#e5c158';
      ctx.fillRect(0, 76, w, 12);
      ctx.fillStyle = '#c4a038';
      ctx.fillRect(0, 88, w, 3);
      for (const wy of [105, 165]) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(12, wy, w - 24, 27);
        ctx.fillStyle = 'rgba(148, 197, 232, 0.28)';
        ctx.fillRect(14, wy + 2, w - 28, 9);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        for (let mx = 12; mx <= w - 12; mx += 39) {
          ctx.beginPath();
          ctx.moveTo(mx, wy);
          ctx.lineTo(mx, wy + 27);
          ctx.stroke();
        }
      }
    },
    { repeatX: 3, repeatY: 1 }
  );
}

// 3. New Wing Warm Limestone & Bronze Horizontal Ribbon Glass Exterior
export function createNewWingExteriorCladdingTexture() {
  return makeCanvasTexture(
    'nw-cladding',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#dfd8ca';
      ctx.fillRect(0, 0, w, h);
      for (const ty of [31, 83, 135, 187]) {
        ctx.fillStyle = '#4a4035';
        ctx.fillRect(0, ty - 4, w, 4);
        const g = ctx.createLinearGradient(0, ty, 0, ty + 28);
        g.addColorStop(0, '#2c3d4f');
        g.addColorStop(0.45, '#4b657c');
        g.addColorStop(1, '#1e2c3a');
        ctx.fillStyle = g;
        ctx.fillRect(0, ty, w, 28);
        ctx.fillStyle = '#5c4e3e';
        for (let x = 0; x < w; x += 32) {
          ctx.fillRect(x, ty, 3, 28);
        }
        ctx.fillStyle = '#bfa165';
        ctx.fillRect(0, ty + 28, w, 3);
      }
    },
    { repeatX: 6, repeatY: 1 }
  );
}

// 4. Towering 1 Utama E Off-White Exterior Pylon Monolith
export function create1UEPylonTexture() {
  return makeCanvasTexture('1ue-pylon', 128, 256, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#eef0f2');
    bg.addColorStop(1, '#dce0e4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c89b3c';
    ctx.fillRect(31, 17, 66, 10);
    ctx.fillRect(31, 34, 54, 10);
    ctx.fillRect(31, 51, 66, 10);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c81d77';
    ctx.font = 'bold 17px sans-serif';
    fitFillText(ctx, '1 UTAMA', w * 0.5, 84, w - 16);
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 11px sans-serif';
    fitFillText(ctx, 'DISTRICT', w * 0.5, 112, w - 16);
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 21px sans-serif';
    fitFillText(ctx, 'K', w * 0.5 + 24, 134, 40);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 13px sans-serif';
    fitFillText(ctx, '지구', w * 0.5 - 12, 132, 54);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 13px sans-serif';
    fitFillText(ctx, 'WINDLAB', w * 0.5, 165, w - 16);
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 7px sans-serif';
    fitFillText(ctx, 'INDOOR SKYDIVING', w * 0.5, 176, w - 12, 6);
    ctx.fillStyle = '#0284c7';
    ctx.font = 'italic bold 12px sans-serif';
    fitFillText(ctx, 'FLOWRIDER', w * 0.5, 206, w - 16);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, h - 19, w, 19);
  }, { isSignage: true });
}

// 5. Magenta-Pink Vertical AEON Exterior Sign
export function createAeonExteriorSignTexture() {
  return makeCanvasTexture('aeon-ext', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9c2569';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d9468f';
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 37px sans-serif';
    fitFillText(ctx, 'ÆON', w * 0.5, h * 0.44, w - 20);
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#fce7f3';
    fitFillText(ctx, 'BANDAR UTAMA', w * 0.5, h * 0.58, w - 16);
  }, { isSignage: true });
}

// 6. Iconic Red-and-Yellow "1" (1 Utama) Rooftop Emblem
export function createOneUtamaEmblemTexture() {
  return makeCanvasTexture('1u-emblem', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 164px serif';
    fitFillText(ctx, '1', 128, 138, 160);
  }, { isSignage: true });
}

// 7. MRT Bandar Utama Striped Geometric "BANDAR UTAMA STATION" Wall Art
export function createMrtStationWallArtTexture() {
  return makeCanvasTexture('mrt-wall-art', 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, w, h);
    const stripes = ['#0f766e', '#14b8a6', '#2563eb', '#60a5fa', '#facc15', '#334155'];
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = stripes[i % stripes.length];
      ctx.globalAlpha = 0.22;
      ctx.fillRect(i * 30, 0, 18, h);
    }
    ctx.globalAlpha = 1.0;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(26, 56, w - 52, 122);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(26, 56, w - 52, 8);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(26, 170, w - 52, 8);
    ctx.fillStyle = '#059669';
    ctx.fillRect(42, 78, 92, 42);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 24px sans-serif';
    fitFillText(ctx, 'KG09', 88, 107, 84);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    fitFillText(ctx, 'BANDAR UTAMA', 150, 108, w - 190);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 18px sans-serif';
    fitFillText(ctx, 'MRT KAJANG LINE  •  PINTU B', 150, 140, w - 190);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(w - 134, 14, 108, 32);
    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px monospace';
    fitFillText(ctx, '14:28', w - 80, 37, 96);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 18, w, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h - 12, w, 6);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, h - 6, w, 6);
  }, { isSignage: true });
}

// 8. Orange-Gold "1 UTAMA SHOPPING CENTRE" Welcome Mural at MRT Pintu B Entry
export function create1UtamaWelcomeMuralTexture() {
  return makeCanvasTexture('1u-welcome-mural', 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#eab308');
    g.addColorStop(0.55, '#f59e0b');
    g.addColorStop(1, '#ea580c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(190, 0);
    ctx.lineTo(90, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(82, 128, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 74px serif';
    fitFillText(ctx, '1', 82, 134, 84);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    fitFillText(ctx, '1 UTAMA', 154, 96, w - 170);
    ctx.font = 'bold 20px sans-serif';
    ctx.fillStyle = '#fffbeb';
    fitFillText(ctx, 'SHOPPING CENTRE', 154, 130, w - 170);
    ctx.font = 'italic 15px sans-serif';
    ctx.fillStyle = '#fef3c7';
    fitFillText(ctx, "It's all in one  •  Welcome from MRT Pintu B", 154, 162, w - 170);
    ctx.fillStyle = 'rgba(24, 24, 27, 0.72)';
    ctx.fillRect(0, h - 42, w, 42);
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px sans-serif';
    fitFillText(ctx, 'FLOWRIDER  •  WINDLAB  •  DISTRICT K  •  SECRET GARDEN  •  1PAY', w * 0.5, h - 20, w * 0.84);
  }, { isSignage: true });
}

// 9. Crisp Horizontal Architectural Signboard Texture
export function createOutdoorSignTexture(title, subtitle, bgHex, fgHex, accentHex) {
  return makeCanvasTexture(
    `sign:${title}:${subtitle}:${bgHex}:${fgHex}:${accentHex}`,
    1024,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = fgHex;
      ctx.font = subtitle ? 'bold 74px sans-serif' : 'bold 90px sans-serif';
      fitFillText(ctx, title, w * 0.5, subtitle ? 98 : 128, w - 56);
      if (subtitle) {
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 34px sans-serif';
        fitFillText(ctx, subtitle, w * 0.5, 186, w - 56);
      }
    },
    { isSignage: true }
  );
}

// 10. Sunway International Schools Roadside Billboard
export function createSunwayBillboardTexture() {
  return makeCanvasTexture(
    'sunway-billboard',
    1024,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(0, 0, w * 0.34, h);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, h - 76, w, 76);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 30px sans-serif';
      fitFillText(ctx, 'OPEN DAY', w * 0.17, 68, w * 0.3);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 44px sans-serif';
      fitFillText(ctx, '19 APRIL', w * 0.17, 126, w * 0.3);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      fitFillText(ctx, 'SUNWAY INTERNATIONAL SCHOOLS', w * 0.67, 68, w * 0.6);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 28px sans-serif';
      fitFillText(ctx, 'BANDAR UTAMA CAMPUS', w * 0.67, 126, w * 0.6);
      ctx.fillStyle = '#b91c1c';
      ctx.font = 'bold 30px sans-serif';
      fitFillText(ctx, 'PERSONALISED COUNSELLING  •  IMMERSIVE WORKSHOPS', w * 0.5, h - 38, w - 48);
    },
    { isSignage: true }
  );
}

// 11. UR Secret Garden 360° Engraved Brass Skyline Horizon Plaque
export function createSkylineCompassPlaqueTexture(heading, landmarksText) {
  return makeCanvasTexture(
    `compass:${heading}:${landmarksText}`,
    512,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#272018');
      g.addColorStop(1, '#1a1510');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.strokeStyle = '#e6c665';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(72, 128, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.moveTo(72, 92);
      ctx.lineTo(80, 128);
      ctx.lineTo(72, 164);
      ctx.lineTo(64, 128);
      ctx.closePath();
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 24px sans-serif';
      fitFillText(ctx, heading, 128, 66, 360);
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(128, 82, 344, 2);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '18px sans-serif';
      const lines = landmarksText.split('\n');
      lines.forEach((line, idx) => {
        fitFillText(ctx, line, 128, 118 + idx * 34, 360);
      });
    },
    { isSignage: true }
  );
}

// 12. MRT Bandar Utama Hanging Blue LCD Train Arrival Board
export function createMrtArrivalLcdTexture() {
  return makeCanvasTexture(
    'mrt-lcd-arrival',
    1024,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#0c2340';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#065f46';
      ctx.fillRect(0, 0, w, 54);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, 'KG09  BANDAR UTAMA  •  KAJANG LINE', 28, 27, w * 0.68);
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'right';
      fitFillText(ctx, 'NEXT TRAIN', w - 28, 27, w * 0.25);

      ctx.fillStyle = '#103460';
      ctx.fillRect(18, 70, w - 36, 74);
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'left';
      ctx.font = 'bold 26px sans-serif';
      fitFillText(ctx, 'PLATFORM 1', 38, 107, 210);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px sans-serif';
      fitFillText(ctx, 'KAJANG', 274, 107, 500);
      ctx.fillStyle = '#4ade80';
      ctx.textAlign = 'right';
      ctx.font = 'bold 36px monospace';
      fitFillText(ctx, '2 min', w - 40, 107, 160);

      ctx.fillStyle = '#103460';
      ctx.fillRect(18, 160, w - 36, 74);
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'left';
      ctx.font = 'bold 26px sans-serif';
      fitFillText(ctx, 'PLATFORM 2', 38, 197, 210);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px sans-serif';
      fitFillText(ctx, 'KWASA DAMANSARA', 274, 197, 500);
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'right';
      ctx.font = 'bold 36px monospace';
      fitFillText(ctx, '4 min', w - 40, 197, 160);
    },
    { isSignage: true }
  );
}

// 13. Bilingual Grey/White MRT Vestibule Wayfinding Board (4:1 aspect ratio)
export function createMrtWayfindingSignTexture() {
  return makeCanvasTexture(
    'mrt-wayfinding',
    1024,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#27303b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, 0, 178, h);
      ctx.fillStyle = '#111827';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 72px sans-serif';
      fitFillText(ctx, 'B', 89, 102, 148);
      ctx.font = '700 28px sans-serif';
      fitFillText(ctx, 'PINTU', 89, 184, 154);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.font = 'bold 48px sans-serif';
      fitFillText(ctx, 'Keluar / Way Out  →  1 Utama', 214, 94, w - 242);
      ctx.fillStyle = '#d1d5db';
      ctx.font = '600 34px sans-serif';
      fitFillText(ctx, '← Platform 1 & 2  •  MRT Park & Ride', 214, 176, w - 242);
    },
    { isSignage: true }
  );
}

// 14. Recessed White Vertical Anchor-Tenant Stack: AEON / Harvey Norman / UNIQLO (#122 item 6!)
export function createOchreTowerAnchorStackTexture() {
  return makeCanvasTexture('ochre-anchor-stack', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    // Top: AEON magenta
    ctx.fillStyle = '#a21caf';
    ctx.fillRect(10, 12, w - 20, 66);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 30px sans-serif';
    fitFillText(ctx, 'ÆON', w * 0.5, 45, w - 28);

    // Middle: Harvey Norman deep navy + yellow underline
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(10, 92, w - 20, 66);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 16px sans-serif';
    fitFillText(ctx, 'Harvey', w * 0.5, 114, w - 28);
    fitFillText(ctx, 'Norman', w * 0.5, 134, w - 28);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(22, 148, w - 44, 4);

    // Bottom: UNIQLO twin crimson squares
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(16, 174, 44, 54);
    ctx.fillRect(68, 174, 44, 54);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13px sans-serif';
    fitFillText(ctx, 'UNI', 38, 193, 38, 8);
    fitFillText(ctx, 'QLO', 38, 212, 38, 8);
    fitFillText(ctx, 'ユニ', 90, 193, 38, 8);
    fitFillText(ctx, 'クロ', 90, 212, 38, 8);
  }, { isSignage: true });
}

// 15. Curved Alternating Ochre / Cream / Terracotta Banded Rotunda Drum Texture (#122 item 6!)
export function createRotundaBandedDrumTexture() {
  return makeCanvasTexture(
    'rotunda-drum',
    256,
    256,
    (ctx, w, h) => {
      const bands = [
        { y: 0, bh: 28, col: '#d49530' },
        { y: 28, bh: 18, col: '#f2eadc' },
        { y: 46, bh: 32, col: '#b95338' },
        { y: 78, bh: 20, col: '#f2eadc' },
        { y: 98, bh: 38, col: '#d49530' },
        { y: 136, bh: 18, col: '#e8dec9' },
        { y: 154, bh: 34, col: '#b95338' },
        { y: 188, bh: 22, col: '#f2eadc' },
        { y: 210, bh: 46, col: '#c98828' }
      ];
      for (const b of bands) {
        ctx.fillStyle = b.col;
        ctx.fillRect(0, b.y, w, b.bh);
        ctx.fillStyle = 'rgba(40,28,16,0.22)';
        ctx.fillRect(0, b.y + b.bh - 3, w, 3);
      }
      ctx.strokeStyle = 'rgba(55, 40, 24, 0.18)';
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    { repeatX: 3, repeatY: 1 }
  );
}

// 16. Textured Precast-Concrete Block Retaining Wall (Lebuh Bandar Utama cut, #124 item 11!)
export function createHighwayRetainingWallTexture() {
  return makeCanvasTexture(
    'hwy-retaining',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#9aa1a8';
      ctx.fillRect(0, 0, w, h);
      const rows = 8;
      const cols = 4;
      const rh = h / rows;
      const cw = w / cols;
      for (let r = 0; r < rows; r++) {
        const shift = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const v = ((r * 17 + (c + 2) * 11) % 7) * 3 - 9;
          ctx.fillStyle = `rgb(${152 + v}, ${156 + v}, ${160 + v})`;
          ctx.fillRect(c * cw + shift + 2, r * rh + 2, cw - 4, rh - 4);
          ctx.strokeStyle = 'rgba(45, 50, 56, 0.45)';
          ctx.lineWidth = 2;
          ctx.strokeRect(c * cw + shift + 1, r * rh + 1, cw - 2, rh - 2);
        }
      }
      // Subtle weathering streaks from top coping
      const grad = ctx.createLinearGradient(0, 0, 0, h * 0.35);
      grad.addColorStop(0, 'rgba(35, 40, 45, 0.34)');
      grad.addColorStop(1, 'rgba(35, 40, 45, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h * 0.35);
    },
    { repeatX: 6, repeatY: 2 }
  );
}

// 17. Interlocking Grey Cobblestone Drop-Off Pavers (#122 item 6!)
export function createCobblestonePaverTexture() {
  return makeCanvasTexture(
    'cobble-paver',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#6b7280';
      ctx.fillRect(0, 0, w, h);
      const bw = 32;
      const bh = 16;
      for (let r = 0; r < h / bh; r++) {
        const off = (r % 2) * (bw * 0.5);
        for (let c = -1; c <= w / bw; c++) {
          const shade = 128 + ((r * 19 + (c + 3) * 13) % 5) * 10;
          ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 5})`;
          ctx.fillRect(c * bw + off + 1.5, r * bh + 1.5, bw - 3, bh - 3);
        }
      }
    },
    { repeatX: 8, repeatY: 4 }
  );
}

// 18. Glossy Sky-Blue/Cyan ACP Wall Cladding (MRT Bandar Utama Station Interior)
export function createMrtSkyBlueAcpTexture() {
  return makeCanvasTexture(
    'mrt-skyblue-acp',
    256,
    256,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#44a8d8');
      grad.addColorStop(0.5, '#3898c8');
      grad.addColorStop(1, '#2b82b2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle glossy horizontal sheen band
      const sheen = ctx.createLinearGradient(0, h * 0.12, 0, h * 0.42);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, h * 0.12, w, h * 0.3);

      // Architectural ACP panel joints
      ctx.strokeStyle = 'rgba(15, 45, 68, 0.42)';
      ctx.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    { repeatX: 4, repeatY: 2 }
  );
}

// 19. MRT Bandar Utama Cylindrical Column Skincare Ad Wrap
export function createMrtColumnSkincareAdTexture() {
  return makeCanvasTexture(
    'mrt-col-skincare-ad',
    512,
    256,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#f0f9ff');
      bg.addColorStop(0.5, '#e0f2fe');
      bg.addColorStop(1, '#bae6fd');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft botanical aqua wave accent
      ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
      ctx.beginPath();
      ctx.arc(w * 0.22, h * 0.85, 110, 0, Math.PI * 2);
      ctx.arc(w * 0.78, h * 0.18, 95, 0, Math.PI * 2);
      ctx.fill();

      // Top & bottom dark trim bands
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);

      // Repeat panel twice around cylinder circumference
      for (const cx of [w * 0.25, w * 0.75]) {
        ctx.fillStyle = '#0369a1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 28px sans-serif';
        fitFillText(ctx, 'HYDRA GLOW', cx, 78, w * 0.42);
        ctx.fillStyle = '#0f172a';
        ctx.font = '600 18px sans-serif';
        fitFillText(ctx, 'DERMA SKINCARE SERUM', cx, 118, w * 0.42);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(cx - 56, 142, 112, 34);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px sans-serif';
        fitFillText(ctx, 'NEW AT 1 UTAMA', cx, 159, 102);
        ctx.fillStyle = '#475569';
        ctx.font = '600 14px sans-serif';
        fitFillText(ctx, 'GF & LG BEAUTY HALL', cx, 206, w * 0.42);
      }
    },
    { isSignage: true }
  );
}

// 20. Dark Striped Stone / Glossy Charcoal Porcelain Floor Texture (MRT Station & Skywalk)
export function createMrtStripedStoneFloorTexture() {
  return makeCanvasTexture(
    'mrt-striped-stone',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#252a31';
      ctx.fillRect(0, 0, w, h);
      const stripeH = 32;
      for (let r = 0; r < h / stripeH; r++) {
        ctx.fillStyle = r % 2 === 0 ? '#2b313a' : '#20252c';
        ctx.fillRect(0, r * stripeH, w, stripeH);
      }
      // Subtle porcelain tile grout lines
      ctx.strokeStyle = 'rgba(10, 12, 16, 0.55)';
      ctx.lineWidth = 2;
      for (let x = 0; x <= w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    { repeatX: 4, repeatY: 6 }
  );
}

// 21. 1UE GF Entrance Cream Ceramic Tiles with Scattered Red/Ochre/Blue Diamond Inlays
export function create1UEEntranceDiamondTileTexture() {
  return makeCanvasTexture(
    '1ue-entrance-diamond-tile',
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#ebe3d3';
      ctx.fillRect(0, 0, w, h);
      const tile = 64;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const delta = ((r * 7 + c * 11) % 3) * 3 - 3;
          ctx.fillStyle = `rgb(${235 + delta}, ${227 + delta}, ${211 + delta})`;
          ctx.fillRect(c * tile + 1, r * tile + 1, tile - 2, tile - 2);
        }
      }
      // Tile grout grid
      ctx.strokeStyle = 'rgba(150, 140, 124, 0.45)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(i * tile, 0);
        ctx.lineTo(i * tile, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * tile);
        ctx.lineTo(w, i * tile);
        ctx.stroke();
      }
      // Scattered red / ochre / blue diamond inlays at tile intersections
      const diamonds = [
        { x: 64, y: 64, col: '#b83b3b' },
        { x: 192, y: 64, col: '#c88a2e' },
        { x: 128, y: 128, col: '#2f6a9e' },
        { x: 64, y: 192, col: '#c88a2e' },
        { x: 192, y: 192, col: '#b83b3b' }
      ];
      for (const d of diamonds) {
        ctx.fillStyle = d.col;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y - 10);
        ctx.lineTo(d.x + 10, d.y);
        ctx.lineTo(d.x, d.y + 10);
        ctx.lineTo(d.x - 10, d.y);
        ctx.closePath();
        ctx.fill();
      }
    },
    { repeatX: 2, repeatY: 4 }
  );
}

// 22. Freestanding Silver-Framed Skywalk Directional Sign Stand ('1 Utama / 1 FIRST AVENUE / IBM / KPMG ←')
// Exact 160x256 (0.625 = 5:8) portrait aspect ratio matching 0.80m x 1.28m sign face (zero oval distortion!)
export function createSkywalkDirectionalStandTexture() {
  return makeCanvasTexture(
    'skywalk-dir-stand',
    160,
    256,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#eef2f6');
      bg.addColorStop(1, '#dce2e8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Dark header bar
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, w, 34);
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 12px sans-serif';
      fitFillText(ctx, 'SKYWALK DIRECTORY', w * 0.5, 17, w - 14);

      // True-circle Red/gold '1' badge + 1 Utama
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(24, 66, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.font = 'bold 18px serif';
      fitFillText(ctx, '1', 24, 67, 22);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 17px sans-serif';
      fitFillText(ctx, '1 Utama', 44, 66, 84);

      const rows = [
        { label: '1 FIRST AVE', y: 112, col: '#1e3a8a' },
        { label: 'IBM', y: 158, col: '#0369a1' },
        { label: 'KPMG', y: 204, col: '#1d4ed8' }
      ];
      for (const r of rows) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(10, r.y - 23);
        ctx.lineTo(w - 10, r.y - 23);
        ctx.stroke();
        ctx.fillStyle = r.col;
        ctx.font = 'bold 16px sans-serif';
        fitFillText(ctx, r.label, 14, r.y, 112);
      }

      // Left arrow column on right edge
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'right';
      ctx.font = 'bold 20px sans-serif';
      for (const ay of [66, 112, 158, 204]) {
        fitFillText(ctx, '←', w - 10, ay, 24);
      }

      ctx.fillStyle = '#334155';
      ctx.fillRect(0, h - 18, w, 18);
    },
    { isSignage: true }
  );
}

// 23. Illuminated Emerald-Green KELUAR Exit Sign with Running-Man Pictogram
export function createKeluarExitSignTexture() {
  return makeCanvasTexture(
    'keluar-exit-sign',
    512,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#047857';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#ecfdf5';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);

      // Doorway + simplified running-man icon on left
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(36, 24, 58, 80);
      ctx.fillStyle = '#047857';
      ctx.beginPath();
      ctx.arc(68, 44, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(62, 54, 12, 24);
      ctx.fillRect(50, 76, 14, 10);
      ctx.fillRect(72, 74, 14, 10);

      // Bold KELUAR text
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 58px sans-serif';
      fitFillText(ctx, 'KELUAR', w * 0.62, h * 0.52, w * 0.66);
    },
    { isSignage: true }
  );
}

// 24. MRT Platform Screen Door (PSD) Kajang Line Header Strip
export function createMrtPsdHeaderTexture() {
  return makeCanvasTexture(
    'mrt-psd-header',
    1024,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#181c22';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#059669';
      ctx.fillRect(0, h - 18, w, 18);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 26px sans-serif';
      fitFillText(ctx, 'KG08 MUTIARA DAMANSARA', w * 0.18, h * 0.44, w * 0.3);

      ctx.fillStyle = '#059669';
      ctx.fillRect(w * 0.36, 18, w * 0.28, 70);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 30px sans-serif';
      fitFillText(ctx, 'KG09 BANDAR UTAMA', w * 0.5, 53, w * 0.26);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 26px sans-serif';
      fitFillText(ctx, 'KG10 TTDI  →', w * 0.82, h * 0.44, w * 0.3);
    },
    { isSignage: true }
  );
}
