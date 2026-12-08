// ============================================================================
// POV-22 HERO MODULE — 2F PROMENADE OPEN VOID, CLERESTORY, SAMSUNG & RES|TOE|RUN
// Round-32 Polish:
//   - Raised 2F Promenade dropped ceiling soffit from 22.90m -> >= 23.285m (Bug #1)
//   - Deleted all 3 straddling duplicate fascias (c=-6.53, -12.39, -17.65) +
//     far-left S221/S222 masking wall; relocated 3D Res|Toe|Run shoe interior
//     strictly inside real lot S212 ([-12.92..-8.18]) so S202D..S213A2 align 1:1
//   - Applied shared fitFillText (<= 0.84*w margin) + signage anisotropy=8 tags
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['S212'];
export const externalFullFacadeLots = ['S212'];

function makeCanvasTexture(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, isSignage = false } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = (!isSignage && repeatX > 1) ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = (!isSignage && repeatY > 1) ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (!isSignage && (repeatX > 1 || repeatY > 1)) tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = isSignage ? 8 : 2;
  if (isSignage) tex.userData = { ...(tex.userData || {}), isSignage: true };
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// HIGH-RESOLUTION PROCEDURAL CANVAS2D TEXTURE PAINTERS
// ============================================================================

function createSatinCreamTileTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#e8e2d7';
    ctx.fillRect(0, 0, w, h);

    const rows = 8;
    const cols = 4;
    const tileH = h / rows;
    const tileW = w / cols;
    const tones = ['#ebe5da', '#e6dfd4', '#eee8de', '#e3dcd0', '#eae4d9', '#e5ded2'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (tileW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x0 = c * tileW + offset;
        const y0 = r * tileH;
        const idx = Math.abs(r * 7 + c * 13) % tones.length;
        const g = ctx.createLinearGradient(x0, y0, x0 + tileW, y0 + tileH);
        g.addColorStop(0, tones[idx]);
        g.addColorStop(0.48, '#f4efe7');
        g.addColorStop(1, tones[(idx + 2) % tones.length]);
        ctx.fillStyle = g;
        ctx.fillRect(x0 + 2, y0 + 2, tileW - 4, tileH - 4);

        // Subtle honed porcelain veining
        ctx.fillStyle = 'rgba(165, 155, 140, 0.08)';
        for (let s = 0; s < 3; s++) {
          const sy = y0 + 18 + ((r * 23 + c * 11 + s * 37) % Math.max(20, tileH - 32));
          ctx.fillRect(x0 + 10, sy, tileW - 20, 3);
        }

        // Crisp satin polish highlight along tile bevel
        ctx.fillStyle = 'rgba(255, 253, 248, 0.28)';
        ctx.fillRect(x0 + 3, y0 + 3, tileW - 6, 4);

        ctx.strokeStyle = 'rgba(142, 134, 122, 0.38)';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(x0 + 1, y0 + 1, tileW - 2, tileH - 2);
      }
    }
  }, { repeatX: 6, repeatY: 2 });
}

function createBlondeOakBorderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ddd0b8';
    ctx.fillRect(0, 0, w, h);

    const planks = 6;
    const ph = h / planks;
    const plankColors = ['#dfd2bc', '#d8cab2', '#e2d6c0', '#d5c6ad', '#ddd0b9', '#e0d3bd'];
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      const g = ctx.createLinearGradient(0, y0, w, y0);
      g.addColorStop(0, plankColors[p]);
      g.addColorStop(0.45, '#e7dcc8');
      g.addColorStop(1, plankColors[(p + 2) % planks]);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0 + 1, w, ph - 2);

      ctx.strokeStyle = 'rgba(138, 114, 82, 0.16)';
      ctx.lineWidth = 1.2;
      for (let gLine = 0; gLine < 5; gLine++) {
        const gy = y0 + 6 + gLine * (ph / 5.5);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + (gLine % 2 ? 2 : -2), w * 0.66, gy - (gLine % 2 ? 2 : -2), w, gy);
        ctx.stroke();
      }

      const jx = ((p * 293 + 140) % (w - 160)) + 80;
      ctx.fillStyle = 'rgba(115, 96, 70, 0.30)';
      ctx.fillRect(jx, y0, 2, ph);

      ctx.fillStyle = 'rgba(122, 104, 78, 0.36)';
      ctx.fillRect(0, y0, w, 1.5);
    }
  }, { repeatX: 5, repeatY: 1 });
}

function createFlutedColumnOmbreTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    const tierTopY = Math.round(h * 0.70);
    const tierMidY = Math.round(h * 0.80);
    const tierBotY = Math.round(h * 0.90);

    ctx.fillStyle = '#f3f1ec';
    ctx.fillRect(0, 0, w, tierTopY);
    ctx.fillStyle = '#7ba6bc';
    ctx.fillRect(0, tierTopY, w, tierMidY - tierTopY);
    ctx.fillStyle = '#47758f';
    ctx.fillRect(0, tierMidY, w, tierBotY - tierMidY);
    ctx.fillStyle = '#1e4b64';
    ctx.fillRect(0, tierBotY, w, h - tierBotY);

    const fluteCount = 48;
    const fw = w / fluteCount;
    for (let i = 0; i < fluteCount; i++) {
      const x0 = i * fw;
      const fg = ctx.createLinearGradient(x0, 0, x0 + fw, 0);
      fg.addColorStop(0.0, 'rgba(16, 26, 36, 0.24)');
      fg.addColorStop(0.22, 'rgba(255, 255, 255, 0.14)');
      fg.addColorStop(0.48, 'rgba(255, 255, 255, 0.28)');
      fg.addColorStop(0.78, 'rgba(20, 32, 44, 0.10)');
      fg.addColorStop(1.0, 'rgba(12, 22, 32, 0.26)');
      ctx.fillStyle = fg;
      ctx.fillRect(x0, 0, fw, h);
    }

    for (const gy of [tierTopY, tierMidY, tierBotY]) {
      ctx.fillStyle = 'rgba(14, 28, 38, 0.34)';
      ctx.fillRect(0, gy - 1, w, 3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
      ctx.fillRect(0, gy + 2, w, 2);
    }

    const topAO = ctx.createLinearGradient(0, 0, 0, h * 0.08);
    topAO.addColorStop(0, 'rgba(28, 32, 38, 0.22)');
    topAO.addColorStop(1, 'rgba(28, 32, 38, 0)');
    ctx.fillStyle = topAO;
    ctx.fillRect(0, 0, w, h * 0.08);

    const botAO = ctx.createLinearGradient(0, h * 0.94, 0, h);
    botAO.addColorStop(0, 'rgba(10, 18, 26, 0)');
    botAO.addColorStop(1, 'rgba(10, 18, 26, 0.36)');
    ctx.fillStyle = botAO;
    ctx.fillRect(0, h * 0.94, w, h * 0.06);
  });
}

function createClerestoryDaylightTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Soft pale tropical Malaysian afternoon sky gradient (never clips to stark #FFF!)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#7dbce4');
    g.addColorStop(0.32, '#a7d4f0');
    g.addColorStop(0.68, '#cde6f7');
    g.addColorStop(1.0, '#e6f3fb');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft bright afternoon cumulus cloud wisps
    const c1 = ctx.createRadialGradient(w * 0.28, h * 0.36, 12, w * 0.28, h * 0.36, 145);
    c1.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    c1.addColorStop(0.55, 'rgba(242, 249, 255, 0.30)');
    c1.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, w, h);

    const c2 = ctx.createRadialGradient(w * 0.74, h * 0.56, 10, w * 0.74, h * 0.56, 125);
    c2.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
    c2.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = c2;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft window reveal shading along top & edges
    const topSh = ctx.createLinearGradient(0, 0, 0, 24);
    topSh.addColorStop(0, 'rgba(56, 84, 112, 0.22)');
    topSh.addColorStop(1, 'rgba(56, 84, 112, 0)');
    ctx.fillStyle = topSh;
    ctx.fillRect(0, 0, w, 24);
  });
}

function createCofferCeilingBounceTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Soft sky-daylight bounce gradient across recessed vaulted plaster coffers
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#dce8f2');
    g.addColorStop(0.5, '#eef3f7');
    g.addColorStop(1.0, '#e6e4de');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft coffer perimeter ambient occlusion shadow
    ctx.strokeStyle = 'rgba(92, 104, 118, 0.24)';
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, w - 18, h - 18);
  });
}

function createRecessedDownlightTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    // Soft photorealistic recessed plaster downlight can (ZERO harsh cartoon black ring!)
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.clearRect(0, 0, w, h);

    // Soft warm plaster halo glow fading smoothly to alpha=0 on white soffit
    const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, 124);
    halo.addColorStop(0.0, 'rgba(255, 244, 214, 0.92)');
    halo.addColorStop(0.38, 'rgba(255, 236, 194, 0.44)');
    halo.addColorStop(0.72, 'rgba(255, 228, 178, 0.14)');
    halo.addColorStop(1.0, 'rgba(255, 224, 172, 0.0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 124, 0, Math.PI * 2);
    ctx.fill();

    // Subtle soft warm-greige recessed plaster trim flange (soft, architectural, never jet-black!)
    const rim = ctx.createRadialGradient(cx, cy, 34, cx, cy, 56);
    rim.addColorStop(0.0, 'rgba(202, 194, 180, 0.55)');
    rim.addColorStop(0.65, 'rgba(176, 168, 156, 0.48)');
    rim.addColorStop(0.88, 'rgba(235, 230, 222, 0.35)');
    rim.addColorStop(1.0, 'rgba(235, 230, 222, 0.0)');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fill();

    // Luminous warm recessed LED optical core
    const core = ctx.createRadialGradient(cx, cy, 4, cx, cy, 38);
    core.addColorStop(0.0, '#ffffff');
    core.addColorStop(0.55, '#fff9e6');
    core.addColorStop(0.88, '#fce2ad');
    core.addColorStop(1.0, 'rgba(248, 218, 162, 0.0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fill();
  });
}

function createFloorSpecPoolTexture(THREE, innerRgba, midRgba) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.clearRect(0, 0, w, h);
    const rad = ctx.createRadialGradient(cx, cy, 6, cx, cy, 122);
    rad.addColorStop(0.0, innerRgba);
    rad.addColorStop(0.45, midRgba);
    rad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  });
}

function createSamsungHeaderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f6f7f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, 6);

    ctx.fillStyle = '#242d3b';
    ctx.font = '700 34px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SK 2A   KEDAI ALAT TELEKOMUNIKASI', 82, h * 0.52, w * 0.56);

    ctx.fillStyle = '#1428a0';
    ctx.font = '800 30px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'right';
    fitFillText(ctx, '|   SAMSUNG', w - 82, h * 0.52, w * 0.24);
  }, { isSignage: true });
}

function createSamsungScreenTexture(THREE, title, subtitle, accentHex) {
  return makeCanvasTexture(THREE, 768, 480, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#050d20');
    g.addColorStop(0.5, '#0f285c');
    g.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle Galaxy AI luminous ambient orb
    const orb = ctx.createRadialGradient(w * 0.72, h * 0.44, 12, w * 0.72, h * 0.44, 215);
    orb.addColorStop(0, accentHex);
    orb.addColorStop(0.45, 'rgba(56, 189, 248, 0.38)');
    orb.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    // Sleek titanium smartphone silhouette w/ luminous OLED display & quad camera rings
    const px = w * 0.63;
    const py = 46;
    const pw = 186;
    const ph = 376;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.strokeRect(px, py, pw, ph);

    const scrG = ctx.createLinearGradient(px + 8, py + 10, px + pw - 8, py + ph - 10);
    scrG.addColorStop(0, '#38bdf8');
    scrG.addColorStop(0.45, '#818cf8');
    scrG.addColorStop(0.8, '#0284c7');
    scrG.addColorStop(1, '#0f172a');
    ctx.fillStyle = scrG;
    ctx.fillRect(px + 9, py + 10, pw - 18, ph - 20);

    // Lockscreen clock & subtle camera punch-hole
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(px + pw * 0.5, py + 24, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 42px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, '12:45', px + pw * 0.5, py + 94, pw - 36);

    // Titanium back-camera lens cluster preview on right edge
    for (let li = 0; li < 3; li++) {
      const ly = py + 58 + li * 48;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(px + pw + 26, ly, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px + pw + 26, ly, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Left editorial typography
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '800 50px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, title, 54, 162, 396);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 28px "Inter", sans-serif';
    fitFillText(ctx, subtitle, 54, 218, 396);

    // Galaxy AI 4-point star badge
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '700 30px "Inter", sans-serif';
    fitFillText(ctx, '✦ Galaxy AI is here', 54, 326, 396);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.font = '600 20px "Inter", sans-serif';
    fitFillText(ctx, 'SAMSUNG EXPERIENCE • SK2A 2F', 54, 386, 396);
  }, { isSignage: true });
}

function createChizuModernMenuTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 384, (ctx, w, h) => {
    // Sleek warm-cream & espresso minimalist Japanese bakery kiosk header
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f7f2ea');
    bg.addColorStop(1, '#ede4d6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#3b2416';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillRect(0, h - 24, w, 24);

    // Warm gold hairline inner accent
    ctx.fillStyle = '#c49a52';
    ctx.fillRect(48, 42, w - 96, 4);
    ctx.fillRect(48, h - 46, w - 96, 4);

    // Authentic Japanese hanko red square seal stamp on left
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(72, 118, 92, 92);
    ctx.strokeStyle = '#f7f2ea';
    ctx.lineWidth = 4;
    ctx.strokeRect(80, 126, 76, 76);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 32px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'チズ', 118, 166, 68);

    ctx.fillStyle = '#29170d';
    ctx.font = '800 102px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'CHIZU  チズ', w * 0.54, h * 0.44, w * 0.68);
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 36px "Inter", sans-serif';
    fitFillText(ctx, 'JAPANESE CHEESE TEA • HONZU TOAST', w * 0.54, h * 0.74, w * 0.72);
  }, { isSignage: true });
}

function createChizuBoardMenuTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#261a14';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c49a52';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 28px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'SIGNATURE MENU • SK28', w * 0.5, 48, w * 0.82);

    const items = [
      ['Japanese Cheese Tea', 'RM 13.90'],
      ['Uji Matcha Cheese', 'RM 15.90'],
      ['Hokkaido Honzu Toast', 'RM 14.50'],
      ['Roasted Hojicha Latte', 'RM 14.90']
    ];
    for (let i = 0; i < items.length; i++) {
      const y = 108 + i * 50;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.fillRect(32, y + 22, w - 64, 2);
      ctx.fillStyle = '#f8f5ef';
      ctx.textAlign = 'left';
      ctx.font = '600 22px "Inter", sans-serif';
      fitFillText(ctx, items[i][0], 36, y, 290);
      ctx.fillStyle = '#fbbf24';
      ctx.textAlign = 'right';
      ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
      fitFillText(ctx, items[i][1], w - 36, y, 130);
    }
  }, { isSignage: true });
}

function createResToeRunFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 320, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#81172f');
    g.addColorStop(0.5, '#691023');
    g.addColorStop(1, '#4c0a18');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.save();
    ctx.shadowColor = 'rgba(255, 245, 240, 0.92)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 138px "Montserrat", "Inter", "Segoe UI", sans-serif';
    fitFillText(ctx, 'Res', w * 0.20, h * 0.47, w * 0.24);
    fitFillText(ctx, 'Toe', w * 0.505, h * 0.47, w * 0.24);
    fitFillText(ctx, 'Run', w * 0.81, h * 0.47, w * 0.24);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(w * 0.352, h * 0.14, 10, h * 0.62);
    ctx.fillRect(w * 0.658, h * 0.14, 10, h * 0.62);
    ctx.restore();

    ctx.fillStyle = 'rgba(254, 240, 138, 0.88)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'CURATED COMFORT FOOTWEAR • LOT S212', w * 0.5, h * 0.86, w * 0.80);
  }, { isSignage: true });
}

function createRtrBackwallBrandTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 320, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#6e1125');
    g.addColorStop(0.55, '#590d1d');
    g.addColorStop(1, '#3f0814');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 110px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'Res | Toe | Run', w * 0.5, h * 0.42, w * 0.82);

    ctx.fillStyle = '#fef08a';
    ctx.font = '600 24px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'FITFLOP • HOKA • ON • BIRKENSTOCK • VIONIC • NATIVE', w * 0.5, h * 0.78, w * 0.84);
  }, { isSignage: true });
}

function createRtrEastPosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f4ebe1');
    g.addColorStop(0.55, '#e8d7c3');
    g.addColorStop(1, '#d8be9e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Warm burgundy architectural accent band
    ctx.fillStyle = '#6b1124';
    ctx.fillRect(0, 0, 22, h);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(w - 18, 0, 18, h);

    ctx.fillStyle = '#6b1124';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'NEW SEASON COLLECTION', 48, 66, w - 96);

    ctx.fillStyle = '#18181b';
    ctx.font = '900 44px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'EVERYDAY LUXURY', 48, 126, w - 96);

    ctx.fillStyle = '#52525b';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'BIRKENSTOCK • VIONIC • NATIVE', 48, 188, w - 96);
  }, { isSignage: true });
}

function createLotPlaqueTexture(THREE, lotCode) {
  return makeCanvasTexture(THREE, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1f2630';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 54px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, lotCode, w * 0.5, h * 0.54, w * 0.78);
  }, { isSignage: true });
}

function createKedaiKasutPierTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    // Bright crisp architectural cream-white plaster pier w/ BOLD unmistakable 'KEDAI KASUT'!
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f8f6f0');
    g.addColorStop(1, '#efeae0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp hairline vertical molding groove on left border
    ctx.fillStyle = 'rgba(90, 96, 106, 0.18)';
    ctx.fillRect(10, 0, 4, h);

    ctx.fillStyle = '#1f2630';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 74px "Montserrat", "Inter", "Segoe UI", sans-serif';
    fitFillText(ctx, 'KEDAI', w * 0.54, h * 0.36, w * 0.74);
    fitFillText(ctx, 'KASUT', w * 0.54, h * 0.69, w * 0.74);
  }, { isSignage: true });
}

function createIndulgeStylePosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2a8ab5');
    g.addColorStop(0.45, '#59b5d6');
    g.addColorStop(0.85, '#3b95be');
    g.addColorStop(1, '#1d6990');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.28, h * 0.45, 10, w * 0.28, h * 0.45, 190);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.36)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.75;
    const cy = h * 0.50;
    const med = ctx.createRadialGradient(cx, cy, 8, cx, cy, 88);
    med.addColorStop(0, '#fef08a');
    med.addColorStop(0.45, '#f97316');
    med.addColorStop(0.82, '#dc2626');
    med.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = med;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 248, 220, 0.85)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
      ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = 'italic 700 54px "Georgia", "Playfair Display", serif';
    fitFillText(ctx, 'Indulge', 42, 96, 232);
    ctx.font = '600 24px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, '— in —', 110, 144, 160);
    ctx.font = '900 50px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'STYLE', 48, 206, 224);
  }, { isSignage: true });
}

function createLifestyleEditorialPosterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f8d8de');
    g.addColorStop(0.55, '#f4c0cc');
    g.addColorStop(1, '#e89eb0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const vg = ctx.createRadialGradient(w * 0.42, h * 0.45, 20, w * 0.42, h * 0.45, 230);
    vg.addColorStop(0, 'rgba(255, 250, 252, 0.55)');
    vg.addColorStop(1, 'rgba(190, 24, 93, 0.08)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const mx = w * 0.36;
    ctx.fillStyle = '#271a16';
    ctx.beginPath();
    ctx.ellipse(mx, 98, 42, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    const topG = ctx.createLinearGradient(mx - 65, 138, mx + 65, 256);
    topG.addColorStop(0, '#4c1d95');
    topG.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = topG;
    ctx.beginPath();
    ctx.moveTo(mx - 68, h);
    ctx.quadraticCurveTo(mx - 58, 146, mx, 142);
    ctx.quadraticCurveTo(mx + 58, 146, mx + 68, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e3b296';
    ctx.fillRect(mx - 12, 118, 24, 30);
    const faceG = ctx.createRadialGradient(mx - 4, 84, 6, mx, 88, 30);
    faceG.addColorStop(0, '#f3cbb2');
    faceG.addColorStop(1, '#d69e80');
    ctx.fillStyle = faceG;
    ctx.beginPath();
    ctx.ellipse(mx, 88, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(mx - 22, 198, 86, 16);
    ctx.fillStyle = '#be123c';
    ctx.beginPath();
    ctx.moveTo(mx - 18, 198);
    ctx.lineTo(mx + 14, 174);
    ctx.lineTo(mx + 58, 186);
    ctx.lineTo(mx + 62, 198);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#500724';
    ctx.textAlign = 'left';
    ctx.font = '800 32px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'COMFORT', w * 0.56, 102, 182);
    ctx.fillStyle = '#9f1239';
    ctx.font = '700 28px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'IN EVERY STEP', w * 0.56, 146, 182);
    ctx.fillStyle = '#4c0519';
    ctx.font = '600 18px "Inter", sans-serif';
    fitFillText(ctx, 'FITFLOP • HOKA • ON', w * 0.56, 196, 182);
  }, { isSignage: true });
}

function createPromoCardTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 192, (ctx, w, h) => {
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.font = '900 24px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'SPECIAL', w * 0.5, 58, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'RM299', w * 0.5, 114, 92);
    ctx.font = '700 16px "Inter", sans-serif';
    fitFillText(ctx, 'NEW ARRIVAL', w * 0.5, 158, 92);
  }, { isSignage: true });
}

function createYellowShoeboxFrontTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 0, w, 28);
    ctx.fillStyle = 'rgba(161, 98, 7, 0.35)';
    ctx.fillRect(0, 28, w, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 46, 104, 62);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'left';
    ctx.font = '800 15px "Inter", sans-serif';
    fitFillText(ctx, 'US 9  EU 42', 26, 68, 92, 8);
    for (let bx = 26; bx < 116; bx += 6) {
      ctx.fillRect(bx, 78, (bx % 12 === 0) ? 3 : 1.5, 22);
    }
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '800 18px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'Res|Toe|Run', 136, 86, 98, 9);
  }, { isSignage: true });
}

function createPromenade2FSignTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a5572');
    g.addColorStop(0.5, '#304964');
    g.addColorStop(1, '#243a52');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(226, 240, 255, 0.60)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // Left 2F Promenade zone badge
    ctx.fillStyle = '#1b2e44';
    ctx.fillRect(16, 16, 198, h - 32);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(16, 16, 198, 8);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    fitFillText(ctx, 'PROMENADE', 115, 68, 172);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 104px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, '2F', 115, 178, 172);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 16px "Inter", sans-serif';
    fitFillText(ctx, 'SECOND FLOOR', 115, 214, 172);

    ctx.fillStyle = 'rgba(226, 240, 255, 0.28)';
    ctx.fillRect(228, 28, 3, h - 56);
    ctx.fillRect(610, 28, 3, h - 56);

    // Subtle directional arrow pills
    const drawPill = (px, py, sym) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(px, py - 24, 36, 36);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '800 26px "Inter", sans-serif';
      fitFillText(ctx, sym, px + 18, py + 2, 30);
    };

    drawPill(246, 86, '↑');
    drawPill(246, 162, '↑');
    drawPill(628, 86, '←');
    drawPill(628, 162, '←');

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 30px "Inter", sans-serif';
    fitFillText(ctx, 'Old Wing • Centre Court', 294, 92, 302);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 25px "Inter", sans-serif';
    fitFillText(ctx, '1 Utama E • PJPAC • MRT', 294, 168, 302);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 30px "Inter", sans-serif';
    fitFillText(ctx, 'Toilet • Lift • Baby', 676, 92, 268);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 25px "Inter", sans-serif';
    fitFillText(ctx, 'Escalator • Samsung', 676, 168, 268);

    // Crisp WC / Lift icon badges on far right
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(952, 62, 42, 42);
    ctx.fillStyle = '#1b2e44';
    ctx.textAlign = 'center';
    ctx.font = '900 18px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'WC', 973, 90, 36);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(952, 138, 42, 42);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 16px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, '⇅', 973, 166, 34);
  }, { isSignage: true });
}

function createEscalatorCautionTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, 62);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '900 34px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'CAUTION', w * 0.5, 44, w * 0.80);

    const cy = 122;
    const xs = [56, 128, 200];
    for (let i = 0; i < 3; i++) {
      const cx = xs[i];
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.fillStyle = '#18181b';
      if (i === 0) {
        // Hold handrail figure
        ctx.beginPath();
        ctx.arc(cx, cy - 11, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - 5, cy - 4, 10, 14);
        ctx.fillRect(cx + 5, cy - 2, 10, 3);
      } else if (i === 1) {
        // No stroller / trolley prohibition slash
        ctx.fillRect(cx - 10, cy - 4, 18, 10);
        ctx.beginPath();
        ctx.arc(cx - 6, cy + 10, 3.5, 0, Math.PI * 2);
        ctx.arc(cx + 5, cy + 10, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 17, cy - 17);
        ctx.lineTo(cx + 17, cy + 17);
        ctx.stroke();
      } else {
        // Watch step / feet inside yellow line
        ctx.fillRect(cx - 11, cy + 5, 22, 5);
        ctx.fillRect(cx - 7, cy - 9, 6, 12);
        ctx.fillRect(cx + 2, cy - 9, 6, 12);
      }
    }

    ctx.fillStyle = '#18181b';
    ctx.font = '800 20px "Inter", sans-serif';
    fitFillText(ctx, 'HOLD HANDRAIL', w * 0.5, 190, w * 0.82);
    fitFillText(ctx, 'WATCH YOUR STEP', w * 0.5, 224, w * 0.82);
  }, { isSignage: true });
}

function createSoftAoDiscTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, 18, w * 0.5, h * 0.5, w * 0.49);
    rad.addColorStop(0.0, 'rgba(18, 22, 28, 0.58)');
    rad.addColorStop(0.42, 'rgba(18, 22, 28, 0.34)');
    rad.addColorStop(0.75, 'rgba(18, 22, 28, 0.11)');
    rad.addColorStop(1.0, 'rgba(18, 22, 28, 0.0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createSoftAoStripTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, 'rgba(18, 22, 28, 0.0)');
    g.addColorStop(0.28, 'rgba(18, 22, 28, 0.24)');
    g.addColorStop(0.5, 'rgba(18, 22, 28, 0.42)');
    g.addColorStop(0.72, 'rgba(18, 22, 28, 0.24)');
    g.addColorStop(1.0, 'rgba(18, 22, 28, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false });
}

// ============================================================================
// TRUE 3D BACKLIT CHANNEL-LETTER BUILDER ('SAMSUNG')
// ============================================================================
const CHANNEL_FONT = {
  S: [
    [0.06, 0.82, 0.88, 0.18],
    [0.06, 0.44, 0.88, 0.17],
    [0.06, 0.0, 0.88, 0.18],
    [0.06, 0.44, 0.22, 0.56],
    [0.72, 0.0, 0.22, 0.56]
  ],
  A: [
    [0.08, 0.0, 0.21, 0.94],
    [0.71, 0.0, 0.21, 0.94],
    [0.14, 0.82, 0.72, 0.18],
    [0.16, 0.34, 0.68, 0.16]
  ],
  M: [
    [0.04, 0.0, 0.20, 1.0],
    [0.76, 0.0, 0.20, 1.0],
    [0.24, 0.56, 0.18, 0.44],
    [0.58, 0.56, 0.18, 0.44],
    [0.39, 0.34, 0.22, 0.34]
  ],
  U: [
    [0.06, 0.14, 0.22, 0.86],
    [0.72, 0.14, 0.22, 0.86],
    [0.08, 0.0, 0.84, 0.19]
  ],
  N: [
    [0.06, 0.0, 0.21, 1.0],
    [0.73, 0.0, 0.21, 1.0],
    [0.25, 0.56, 0.19, 0.36],
    [0.41, 0.32, 0.19, 0.34],
    [0.56, 0.08, 0.19, 0.34]
  ],
  G: [
    [0.06, 0.82, 0.88, 0.18],
    [0.06, 0.0, 0.88, 0.18],
    [0.06, 0.0, 0.22, 1.0],
    [0.72, 0.0, 0.22, 0.54],
    [0.48, 0.38, 0.46, 0.17]
  ]
};

function build3DChannelWord(THREE, parent, word, {
  x = 0,
  y = 0,
  z = 0,
  rotY = 0,
  letterW = 0.44,
  letterH = 0.46,
  gap = 0.14,
  depth = 0.09,
  faceMat,
  casingMat
}) {
  const wordGroup = new THREE.Group();
  wordGroup.position.set(x, y, z);
  if (rotY) wordGroup.rotation.y = rotY;

  const chars = Array.from(word);
  const totalW = chars.length * letterW + (chars.length - 1) * gap;
  const startX = -totalW * 0.5;

  for (let i = 0; i < chars.length; i++) {
    const strokes = CHANNEL_FONT[chars[i]];
    if (!strokes) continue;
    const lx = startX + i * (letterW + gap);
    for (let s = 0; s < strokes.length; s++) {
      const [sx, sy, sw, sh] = strokes[s];
      const bw = sw * letterW;
      const bh = sh * letterH;
      const cx = lx + (sx + sw * 0.5) * letterW;
      const cy = (sy + sh * 0.5 - 0.5) * letterH;

      const back = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), casingMat);
      back.position.set(cx, cy, 0);
      wordGroup.add(back);

      const face = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.94, bh * 0.94, 0.018), faceMat);
      face.position.set(cx, cy, depth * 0.5 + 0.008);
      wordGroup.add(face);
    }
  }
  parent.add(wordGroup);
  return wordGroup;
}

// ============================================================================
// MAIN BUILD ENTRYPOINT
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0; // 2F = 18.0m

  const heroGroup = new THREE.Group();
  heroGroup.name = 'POV22_Promenade2F_Hero';
  group.add(heroGroup);

  function addStatic(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = heroGroup) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (Bloom 1.25/0.14 tuned: diffuse <= 0.85!)
  // ==========================================================================
  const plasterWhiteMat = new THREE.MeshStandardMaterial({ color: '#e6e2d9', roughness: 0.56, metalness: 0.03 });
  const soffitStepMat = new THREE.MeshStandardMaterial({ color: '#d4cfc4', roughness: 0.58, metalness: 0.04 });
  const brightWhiteMat = new THREE.MeshStandardMaterial({ color: '#e8e6e0', roughness: 0.42, metalness: 0.04 });
  // Warm matte Res|Toe|Run showroom backwall (emissiveIntensity <= 0.14 so black shelves, shoes & yellow boxes pop crisply!)
  const luminousWhiteWallMat = new THREE.MeshStandardMaterial({
    color: '#e8e4dc',
    emissive: '#fff6e6',
    emissiveIntensity: 0.14,
    roughness: 0.54,
    metalness: 0.02
  });
  const warmCreamWallMat = new THREE.MeshStandardMaterial({ color: '#e5e0d6', roughness: 0.48, metalness: 0.03 });
  const concretePierMat = new THREE.MeshStandardMaterial({ color: '#dfdcd4', roughness: 0.62, metalness: 0.04 });
  const softVentMat = new THREE.MeshStandardMaterial({ color: '#bab6ae', roughness: 0.68, metalness: 0.12 });
  // Refined anodized slate-bronze aluminum mullions (never harsh pure #000!)
  const slateMullionMat = new THREE.MeshStandardMaterial({ color: '#333b46', roughness: 0.42, metalness: 0.45 });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({ color: '#1b1e24', roughness: 0.36, metalness: 0.62 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ color: '#cfd7df', roughness: 0.20, metalness: 0.88 });
  const darkPlinthMat = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.32, metalness: 0.42 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: '#6b1124', roughness: 0.34, metalness: 0.12 });
  const cobaltBlueMat = new THREE.MeshStandardMaterial({ color: '#16388f', roughness: 0.34, metalness: 0.14 });
  const coralShopMat = new THREE.MeshStandardMaterial({ color: '#d85447', roughness: 0.42, metalness: 0.08 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: '#c09f76', roughness: 0.44, metalness: 0.06 });

  // Emissive HDR materials calibrated for tightened UnrealBloomPass (threshold: 1.25, strength: 0.14)
  const whiteChannelGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f9ff',
    emissiveIntensity: 1.55,
    roughness: 0.16,
    metalness: 0.05
  });
  const warmDownlightMat = new THREE.MeshStandardMaterial({
    color: '#fffef7',
    emissive: '#ffefd0',
    emissiveIntensity: 1.28,
    roughness: 0.18
  });
  const warmCoveWashMat = new THREE.MeshStandardMaterial({
    color: '#f5efe2',
    emissive: '#ffe9be',
    emissiveIntensity: 0.55,
    roughness: 0.32
  });
  const coolShelfLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#fff2d6',
    emissiveIntensity: 0.88,
    roughness: 0.22
  });
  const cyanKioskLedMat = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#7dd3fc',
    emissiveIntensity: 1.15,
    roughness: 0.22
  });
  const signEdgeGlowMat = new THREE.MeshStandardMaterial({
    color: '#e8f3ff',
    emissive: '#bae6fd',
    emissiveIntensity: 1.05,
    roughness: 0.22
  });

  // Tempered clear architectural glass + frosted architectural modesty glass
  const temperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#b8dce8',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const frostedModestyGlassMat = new THREE.MeshStandardMaterial({
    color: '#d4e2ea',
    roughness: 0.26,
    metalness: 0.10,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glassEdgeMat = new THREE.MeshStandardMaterial({
    color: '#88c5d4',
    emissive: '#8fd1e0',
    emissiveIntensity: 0.24,
    roughness: 0.12,
    metalness: 0.22,
    transparent: true,
    opacity: 0.60,
    depthWrite: false
  });

  // High-res Procedural Canvas2D Textures & Materials (calibrated <= 0.85 albedo so zero bloom washout!)
  const creamTileTex = createSatinCreamTileTexture(THREE);
  const satinCreamFloorMat = new THREE.MeshStandardMaterial({
    color: '#e2dcd1',
    map: creamTileTex,
    roughness: 0.16,
    metalness: 0.20,
    envMapIntensity: 1.45
  });

  const blondeOakTex = createBlondeOakBorderTexture(THREE);
  const blondeOakBorderMat = new THREE.MeshStandardMaterial({
    color: '#dfd3bf',
    map: blondeOakTex,
    roughness: 0.22,
    metalness: 0.12,
    envMapIntensity: 1.18
  });

  const flutedColTex = createFlutedColumnOmbreTexture(THREE);
  const flutedColMat = new THREE.MeshStandardMaterial({
    color: '#f0eee9',
    map: flutedColTex,
    roughness: 0.32,
    metalness: 0.09
  });

  // Soft pale sky-blue clerestory glass (emissiveIntensity 0.62 preserves rich sky-blue gradient cleanly!)
  const clerestoryTex = createClerestoryDaylightTexture(THREE);
  const clerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#cde5f6',
    map: clerestoryTex,
    emissive: '#9fd2f2',
    emissiveMap: clerestoryTex,
    emissiveIntensity: 0.62,
    roughness: 0.16,
    metalness: 0.06
  });

  const cofferBounceTex = createCofferCeilingBounceTexture(THREE);
  const cofferBounceMat = new THREE.MeshStandardMaterial({
    color: '#e6eaee',
    map: cofferBounceTex,
    emissive: '#cfe3f2',
    emissiveMap: cofferBounceTex,
    emissiveIntensity: 0.14,
    roughness: 0.56,
    metalness: 0.03
  });

  // Soft photorealistic recessed plaster downlight decal material (NO cartoon black rings!)
  const downlightTex = createRecessedDownlightTexture(THREE);
  const softDownlightDecalMat = new THREE.MeshBasicMaterial({
    color: '#fffbf2',
    map: downlightTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false
  });

  // Delicate satin floor specular reflection bounce pools (subtle sheen, NEVER milky white fog!)
  const warmFloorReflTex = createFloorSpecPoolTexture(THREE, 'rgba(255, 246, 224, 0.24)', 'rgba(255, 236, 200, 0.08)');
  const warmFloorReflMat = new THREE.MeshBasicMaterial({
    color: '#fff8e6',
    map: warmFloorReflTex,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const skyFloorReflTex = createFloorSpecPoolTexture(THREE, 'rgba(195, 224, 244, 0.22)', 'rgba(184, 216, 238, 0.07)');
  const skyFloorReflMat = new THREE.MeshBasicMaterial({
    color: '#d8edfc',
    map: skyFloorReflTex,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const colReflTex = createFloorSpecPoolTexture(THREE, 'rgba(24, 66, 92, 0.24)', 'rgba(30, 78, 106, 0.08)');
  const colReflMat = new THREE.MeshBasicMaterial({
    color: '#1c4d66',
    map: colReflTex,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });

  const aoDiscTex = createSoftAoDiscTexture(THREE);
  const aoDiscMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoDiscTex,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const aoStripTex = createSoftAoStripTexture(THREE);
  const aoStripMat = new THREE.MeshBasicMaterial({
    color: '#11161d',
    map: aoStripTex,
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });

  function addAoDisc(x, z, radius) {
    const m = addStatic(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      aoDiscMat,
      x,
      floorY + 0.0315,
      z,
      -Math.PI / 2
    );
    m.renderOrder = 4;
    return m;
  }

  function addAoStrip(x, z, width, length, rotY = 0) {
    const m = addStatic(
      new THREE.PlaneGeometry(width, length),
      aoStripMat,
      x,
      floorY + 0.0315,
      z,
      -Math.PI / 2,
      rotY,
      0
    );
    m.renderOrder = 4;
    return m;
  }

  // ==========================================================================
  // 1. ELEVATED 2F/3F VAULTED CLERESTORY DAYLIGHT ATRIUM (TOP-LEFT sx=0..44%)
  //    Round-30 360° Cohesion: strictly tucked inside pv3 void (z<=4.02),
  //    solid double-sided glazing (0 FrontSide paper backfaces), and ZERO 3F
  //    walkway cross-walls or opaque North void blockers!
  // ==========================================================================
  {
    const clerZ = 3.92; // Strictly inside 3F pv3 void (zMin=-4.2..zMax=+4.2) so 0 overlap w/ 3F South walkway!
    const bayXs = [-24.0, -19.5, -15.0, -10.5, -6.0, -1.5];

    // Creamy-white architectural spandrel beam below clerestory windows (y=23.35..24.35)
    addStatic(new THREE.BoxGeometry(24.0, 1.02, 0.30), concretePierMat, -12.75, 23.86, clerZ);
    // Brushed-aluminum clerestory window-sill flashing & upper cornice reveal trim
    addStatic(new THREE.BoxGeometry(24.0, 0.05, 0.36), brushedSteelMat, -12.75, 24.36, clerZ - 0.02);
    // Soft pale recessed architectural vent grilles facing -Z into atrium
    const ventGeo = new THREE.CircleGeometry(0.10, 10);
    for (let vx = -21.75; vx <= -3.75; vx += 2.25) {
      addStatic(ventGeo, softVentMat, vx, 23.78, clerZ - 0.155, 0, Math.PI, 0);
    }

    // Structural white concrete piers (strictly inside pv3 z<=4.08) + transverse vaulted white roof beams
    const pierGeo = new THREE.BoxGeometry(0.64, 3.62, 0.50);
    const transBeamGeo = new THREE.BoxGeometry(0.54, 0.42, 8.20);
    for (let i = 0; i < bayXs.length; i++) {
      const px = bayXs[i];
      addStatic(pierGeo, concretePierMat, px, 25.15, clerZ - 0.10);
      addStatic(transBeamGeo, plasterWhiteMat, px, 26.85, 0.0);
    }

    // Solid double-sided luminous pale sky-blue 5x2 clerestory glazing (BoxGeometry -> 0 FrontSide backfaces on 3F!)
    const paneW = 3.88;
    const paneH = 2.32;
    const paneGeo = new THREE.BoxGeometry(paneW, paneH, 0.045);
    const mullVGeo = new THREE.BoxGeometry(0.055, paneH + 0.04, 0.10);
    const mullHGeo = new THREE.BoxGeometry(paneW + 0.06, 0.065, 0.10);
    const roofCofferGeo = new THREE.BoxGeometry(3.96, 0.12, 8.15);
    const roofSkylightGeo = new THREE.BoxGeometry(3.84, 0.04, 5.4);

    for (let i = 0; i < bayXs.length - 1; i++) {
      const bx = (bayXs[i] + bayXs[i + 1]) * 0.5;
      addStatic(paneGeo, clerestoryGlassMat, bx, 25.52, clerZ + 0.02);

      for (const hy of [24.38, 25.52, 26.66]) {
        addStatic(mullHGeo, slateMullionMat, bx, hy, clerZ);
      }
      for (let m = 0; m <= 5; m++) {
        const mx = bx - paneW * 0.5 + (m / 5) * paneW;
        addStatic(mullVGeo, slateMullionMat, mx, 25.52, clerZ);
      }

      // Soft daylight-tinted vaulted coffer ceiling panels strictly overhead (cy <= 26.94 -> 100% visible on 2F!)
      addStatic(roofCofferGeo, cofferBounceMat, bx, 26.94, 0.0);
      addStatic(roofSkylightGeo, clerestoryGlassMat, bx, 26.86, 0.4);
    }

    // Slim overhead North clerestory cornice beam strictly ABOVE 3F headroom (y=26.64..26.98)
    // Leaves 3F North Promenade 100% open & unobstructed (0 trapped 3F pockets, 0 walkway walls!)
    addStatic(new THREE.BoxGeometry(24.0, 0.34, 0.28), plasterWhiteMat, -12.75, 26.81, -4.02);
  }

  // ==========================================================================
  // 2. 'SK 2A KEDAI ALAT TELEKOMUNIKASI | SAMSUNG' WHITE-FRAMED EXPERIENCE KIOSK,
  //    UNOBSTRUCTED 'Good2U' FAR-LEFT & MODERN MINIMALIST WRAP ON k-chizu
  // ==========================================================================
  {
    const kx = -11.0;
    const kz = 6.3;
    const kw = 4.96;
    const kd = 3.16;
    const kFrontZ = kz - kd * 0.5; // +4.72
    const kBackZ = kz + kd * 0.5;  // +7.88
    const kEastX = kx + kw * 0.5;  // -8.52
    const kWestX = kx - kw * 0.5;  // -13.48

    // Crisp architectural raised kiosk platform + dark perimeter kick & contact AO
    addStatic(new THREE.BoxGeometry(kw + 0.06, 0.09, kd + 0.06), darkPlinthMat, kx, floorY + 0.045, kz);
    addStatic(new THREE.BoxGeometry(kw + 0.02, 0.035, kd + 0.02), brightWhiteMat, kx, floorY + 0.105, kz);
    addAoStrip(kx, kFrontZ - 0.18, 0.55, kw + 0.4, Math.PI / 2);

    // 4 crisp matte-white square aluminum corner posts
    const postGeo = new THREE.BoxGeometry(0.18, 3.44, 0.18);
    // Keep front-East post cleanly to the right of left fluted column (-8.92 -> sx=15.8%!)
    // and mask legacy rear-East corner cleanly in dark charcoal so ZERO white 'SA...' pokes left of column!
    addStatic(postGeo, brightWhiteMat, kWestX + 0.09, floorY + 1.80, kFrontZ + 0.09);
    addStatic(postGeo, brightWhiteMat, -8.92, floorY + 1.80, kFrontZ + 0.09);
    addStatic(postGeo, brightWhiteMat, kWestX + 0.09, floorY + 1.80, kBackZ - 0.09);
    addStatic(postGeo, matteBlackSteelMat, kEastX - 0.09, floorY + 1.80, kBackZ - 0.09);

    // Slim crisp matte-white front architrave beam strictly right of left column (x = -13.48..-8.84 -> sx = 15.6..29.8%)
    const samFrontW = 4.64;
    const samFrontX = -11.16;
    const samHdrTex = createSamsungHeaderTexture(THREE);
    const samHdrMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: samHdrTex,
      roughness: 0.34,
      metalness: 0.06
    });
    const frontBeamMats = [brightWhiteMat, brightWhiteMat, brightWhiteMat, brightWhiteMat, samHdrMat, samHdrMat];
    addStatic(new THREE.BoxGeometry(samFrontW, 0.28, 0.20), frontBeamMats, samFrontX, floorY + 3.48, kFrontZ + 0.06, 0, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(samFrontW, 0.28, 0.20), brightWhiteMat, samFrontX, floorY + 3.48, kBackZ - 0.08);
    addStatic(new THREE.BoxGeometry(0.20, 0.28, kd), brightWhiteMat, kWestX + 0.08, floorY + 3.48, kz);

    // Matte-charcoal architectural masking shield over base k-samsung East & Front gantry face
    // Completely eliminates legacy 'SA...' peeking left of COL (-7.5, +4.1) (sx 7..12%)!
    addStatic(new THREE.BoxGeometry(samFrontW - 0.22, 0.64, 0.16), matteBlackSteelMat, samFrontX, floorY + 3.00, kFrontZ + 0.14);
    addStatic(new THREE.BoxGeometry(0.46, 0.88, kd + 0.14), matteBlackSteelMat, kEastX - 0.12, floorY + 3.06, kz);
    addStatic(new THREE.BoxGeometry(0.14, 0.62, kd - 0.36), matteBlackSteelMat, kWestX + 0.14, floorY + 3.00, kz);

    // TRUE 3D EXTRUDED BACKLIT PURE-WHITE 'SAMSUNG' CHANNEL LETTERS (front -Z ONLY — zero duplicate side bleed!)
    build3DChannelWord(THREE, heroGroup, 'SAMSUNG', {
      x: samFrontX,
      y: floorY + 2.98,
      z: kFrontZ - 0.02,
      rotY: Math.PI,
      letterW: 0.42,
      letterH: 0.46,
      gap: 0.14,
      depth: 0.09,
      faceMat: whiteChannelGlowMat,
      casingMat: darkPlinthMat
    });

    // Illuminated underside canopy LED strips
    addStatic(new THREE.BoxGeometry(samFrontW - 0.6, 0.04, 0.10), whiteChannelGlowMat, samFrontX, floorY + 3.30, kFrontZ + 0.45);
    addStatic(new THREE.BoxGeometry(samFrontW - 0.6, 0.04, 0.10), whiteChannelGlowMat, samFrontX, floorY + 3.30, kBackZ - 0.45);

    // Illuminated smartphone experience demo island + live Galaxy S25 Ultra / Z Fold displays
    const scrTex1 = createSamsungScreenTexture(THREE, 'Galaxy S25 Ultra', 'TITANIUM • 200MP', '#38bdf8');
    const scrTex2 = createSamsungScreenTexture(THREE, 'Galaxy Z Fold6', 'UNFOLD GALAXY AI', '#818cf8');
    const scrMat1 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex1, emissive: '#e0f2fe', emissiveMap: scrTex1, emissiveIntensity: 0.95, roughness: 0.16
    });
    const scrMat2 = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: scrTex2, emissive: '#e0e7ff', emissiveMap: scrTex2, emissiveIntensity: 0.95, roughness: 0.16
    });

    const tblZ = kFrontZ + 0.68;
    addStatic(new THREE.BoxGeometry(3.45, 0.86, 0.86), brightWhiteMat, samFrontX, floorY + 0.54, tblZ);
    addStatic(new THREE.BoxGeometry(3.52, 0.06, 0.92), matteBlackSteelMat, samFrontX, floorY + 0.98, tblZ);
    addStatic(new THREE.BoxGeometry(3.48, 0.045, 0.04), cyanKioskLedMat, samFrontX, floorY + 0.16, tblZ - 0.43);

    const phoneBodyGeo = new THREE.BoxGeometry(0.11, 0.025, 0.20);
    const phoneScrGeo = new THREE.BoxGeometry(0.095, 0.01, 0.18);
    const riserGeo = new THREE.BoxGeometry(0.18, 0.08, 0.24);
    const tetherPuckGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.02, 10);
    const specCardGeo = new THREE.BoxGeometry(0.10, 0.11, 0.014);
    for (let p = 0; p < 4; p++) {
      const px = samFrontX - 1.26 + p * 0.84;
      addStatic(tetherPuckGeo, brushedSteelMat, px, floorY + 1.015, tblZ - 0.14);
      addStatic(riserGeo, brightWhiteMat, px, floorY + 1.04, tblZ - 0.14);
      addStatic(phoneBodyGeo, matteBlackSteelMat, px, floorY + 1.11, tblZ - 0.14, 0.36, 0, 0);
      addStatic(phoneScrGeo, cyanKioskLedMat, px, floorY + 1.125, tblZ - 0.14, 0.36, 0, 0);
      addStatic(specCardGeo, brightWhiteMat, px + 0.16, floorY + 1.06, tblZ - 0.24, -0.26, 0, 0);
    }
    // Galaxy Watch Ultra & Galaxy Buds display pucks on right wing of demo table
    const watchStandGeo = new THREE.CylinderGeometry(0.042, 0.052, 0.075, 10);
    const watchFaceGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.014, 10);
    for (const wz of [tblZ - 0.08, tblZ + 0.14]) {
      addStatic(watchStandGeo, brightWhiteMat, samFrontX + 1.50, floorY + 1.045, wz);
      addStatic(watchFaceGeo, cyanKioskLedMat, samFrontX + 1.50, floorY + 1.09, wz);
    }
    // Center Galaxy Tab S10 Ultra angled display between the two hero screens
    addStatic(new THREE.BoxGeometry(0.34, 0.22, 0.022), matteBlackSteelMat, samFrontX, floorY + 1.14, tblZ + 0.14, 0.28, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.31, 0.19, 0.008), cyanKioskLedMat, samFrontX, floorY + 1.142, tblZ + 0.125, 0.28, Math.PI, 0);

    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat1, scrMat1], samFrontX - 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.76, 0.44, 0.045), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, scrMat2, scrMat2], samFrontX + 0.85, floorY + 1.24, tblZ + 0.18, 0.22, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(0.68, 2.05, 0.14), matteBlackSteelMat, kWestX + 0.55, floorY + 1.14, kz + 0.55);
    addStatic(new THREE.PlaneGeometry(0.58, 1.35), scrMat1, kWestX + 0.55, floorY + 1.32, kz + 0.47, 0, Math.PI, 0);

    // Rear Samsung consultation & POS counter strictly inside kiosk platform (z = 7.32, clear of walkway!)
    const rearDeskZ = kBackZ - 0.56;
    const rearDeskX = samFrontX + 0.30;
    addStatic(new THREE.BoxGeometry(2.38, 0.86, 0.54), brightWhiteMat, rearDeskX, floorY + 0.55, rearDeskZ);
    addStatic(new THREE.BoxGeometry(2.42, 0.05, 0.58), matteBlackSteelMat, rearDeskX, floorY + 0.99, rearDeskZ);
    addStatic(new THREE.BoxGeometry(2.38, 0.08, 0.025), cobaltBlueMat, rearDeskX, floorY + 0.88, rearDeskZ - 0.275);
    addStatic(new THREE.BoxGeometry(2.30, 0.035, 0.03), cyanKioskLedMat, rearDeskX, floorY + 0.17, rearDeskZ - 0.275);
    // POS consultation monitor + two tucked minimalist stools
    addStatic(new THREE.BoxGeometry(0.42, 0.28, 0.03), matteBlackSteelMat, rearDeskX - 0.45, floorY + 1.18, rearDeskZ - 0.02, -0.18, 0, 0);
    addStatic(new THREE.BoxGeometry(0.38, 0.24, 0.01), cyanKioskLedMat, rearDeskX - 0.45, floorY + 1.18, rearDeskZ - 0.04, -0.18, 0, 0);
    const stoolSeatGeo = new THREE.CylinderGeometry(0.17, 0.16, 0.06, 12);
    const stoolLegGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.56, 8);
    const stoolBaseGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.025, 12);
    for (const sx of [rearDeskX - 0.55, rearDeskX + 0.55]) {
      addStatic(stoolBaseGeo, brushedSteelMat, sx, floorY + 0.135, rearDeskZ - 0.50);
      addStatic(stoolLegGeo, brushedSteelMat, sx, floorY + 0.42, rearDeskZ - 0.50);
      addStatic(stoolSeatGeo, matteBlackSteelMat, sx, floorY + 0.72, rearDeskZ - 0.50);
    }

    // --- SLIM NEUTRAL WARM-CREAM ARCHITECTURAL PIER MASKING FAR-LEFT YELLOW STRIPES (sx = 0..8.8%) ---
    // Calibrated at exact main.js fov=64°: spans x ∈ [-10.05 .. -7.85], z = +9.24..+9.64 (clear of walkway z<=9.0)
    // Tucks cleanly behind left fluted column (-7.5, +4.1 -> sx=8.4..14.2%) while leaving GOOD2U main fascia (-12.98)
    // and entrance (-17.78..-10.10) 100% open & visible behind SAMSUNG!
    addStatic(new THREE.BoxGeometry(2.20, 5.26, 0.36), warmCreamWallMat, -8.95, floorY + 2.63, 9.44);
    addStatic(new THREE.BoxGeometry(2.24, 0.14, 0.38), darkPlinthMat, -8.95, floorY + 0.07, 9.44);
    addStatic(new THREE.BoxGeometry(2.24, 0.10, 0.38), soffitStepMat, -8.95, floorY + 3.45, 9.42);
    for (const rx of [-9.65, -8.25]) {
      addStatic(new THREE.BoxGeometry(0.05, 5.16, 0.38), soffitStepMat, rx, floorY + 2.62, 9.42);
    }

    // --- REFINED MINIMALIST WRAP OVER LEGACY WOOD-STICK k-chizu (x=-17.0, z=6.3, sx=31..38%) ---
    // Cleanly encases the raw vertical wood sticks behind a sleek cream-plaster & warm-oak modern tea bar!
    const chizuTex = createChizuModernMenuTexture(THREE);
    const chizuHdrMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: chizuTex, emissive: '#fffbeb', emissiveMap: chizuTex, emissiveIntensity: 0.24, roughness: 0.36
    });
    const chizuBoardTex = createChizuBoardMenuTexture(THREE);
    const chizuBoardMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: chizuBoardTex, emissive: '#fde68a', emissiveMap: chizuBoardTex, emissiveIntensity: 0.22, roughness: 0.34
    });
    const pastryGoldMat = new THREE.MeshStandardMaterial({ color: '#d99b43', roughness: 0.48, metalness: 0.04 });
    addStatic(new THREE.BoxGeometry(4.42, 1.06, 2.38), warmCreamWallMat, -17.0, floorY + 0.53, 6.3);
    addStatic(new THREE.BoxGeometry(4.48, 0.08, 2.44), warmOakMat, -17.0, floorY + 1.08, 6.3);
    // Warm-oak vertical fluted architectural accent ribs across lower counter front
    const chizuSlatGeo = new THREE.BoxGeometry(0.045, 0.92, 0.025);
    for (let sx = -19.0; sx <= -15.0; sx += 0.25) {
      addStatic(chizuSlatGeo, warmOakMat, sx, floorY + 0.54, 5.10);
    }
    // Illuminated glass Honzu Toast & Cheese Pastry vitrine on right counter top (strictly within counter footprint!)
    addStatic(new THREE.BoxGeometry(1.42, 0.03, 0.54), warmOakMat, -16.15, floorY + 1.135, 5.52);
    addStatic(new THREE.BoxGeometry(1.42, 0.48, 0.022), temperedGlassMat, -16.15, floorY + 1.38, 5.26);
    addStatic(new THREE.BoxGeometry(1.42, 0.022, 0.54), temperedGlassMat, -16.15, floorY + 1.62, 5.52);
    addStatic(new THREE.BoxGeometry(0.022, 0.48, 0.54), temperedGlassMat, -16.86, floorY + 1.38, 5.52);
    addStatic(new THREE.BoxGeometry(0.022, 0.48, 0.54), temperedGlassMat, -15.44, floorY + 1.38, 5.52);
    addStatic(new THREE.BoxGeometry(1.32, 0.018, 0.03), warmCoveWashMat, -16.15, floorY + 1.59, 5.38);
    const toastGeo = new THREE.BoxGeometry(0.14, 0.09, 0.14);
    for (let ti = 0; ti < 5; ti++) {
      addStatic(toastGeo, pastryGoldMat, -16.65 + ti * 0.25, floorY + 1.195, 5.48);
    }
    // Clean solid warm-cream front transom masking stick wall cleanly + sleek header fascia + backlit menu board
    addStatic(new THREE.BoxGeometry(4.44, 0.72, 0.44), [warmOakMat, warmOakMat, warmOakMat, warmCreamWallMat, chizuHdrMat, chizuHdrMat], -17.0, floorY + 2.86, 5.42, 0, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(4.36, 1.62, 0.16), warmCreamWallMat, -17.0, floorY + 1.92, 5.20);
    addStatic(new THREE.BoxGeometry(1.46, 0.90, 0.04), matteBlackSteelMat, -17.95, floorY + 1.92, 5.11);
    addStatic(new THREE.PlaneGeometry(1.38, 0.82), chizuBoardMat, -17.95, floorY + 1.92, 5.085, 0, Math.PI, 0);
    addStatic(new THREE.BoxGeometry(3.85, 0.04, 0.06), warmCoveWashMat, -17.0, floorY + 2.48, 5.14);
    addAoStrip(-17.0, 5.05, 0.45, 4.5, Math.PI / 2);
  }

  // ==========================================================================
  // 3. FRAMELESS CLEAR TEMPERED-GLASS + BRUSHED-STAINLESS VOID BALUSTRADES
  //    (Duplicate 4-newel escalator loop REMOVED -> zero left-column clipping!)
  // ==========================================================================
  {
    function buildHeroGlassBalustrade(x1, z1, x2, z2) {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.2) return;
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const rotY = Math.atan2(dx, dz);

      const bg = new THREE.Group();
      bg.position.set(cx, floorY, cz);
      bg.rotation.y = rotY;
      heroGroup.add(bg);

      addStatic(new THREE.BoxGeometry(0.11, 0.15, len + 0.04), brushedSteelMat, 0, 0.075, 0, 0, 0, 0, bg);
      addStatic(new THREE.BoxGeometry(0.13, 0.03, len + 0.06), darkPlinthMat, 0, 0.015, 0, 0, 0, 0, bg);

      const segs = Math.max(1, Math.round(len / 1.45));
      const segLen = len / segs;
      const panelGeo = new THREE.BoxGeometry(0.022, 0.94, segLen - 0.022);
      const seamGeo = new THREE.BoxGeometry(0.026, 0.94, 0.014);
      const standoffLoGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.065, 6);
      const standoffHiGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.055, 6);
      const railBracketGeo = new THREE.BoxGeometry(0.075, 0.022, 0.022);
      for (let i = 0; i < segs; i++) {
        const lz = -len * 0.5 + (i + 0.5) * segLen;
        addStatic(panelGeo, temperedGlassMat, 0, 0.62, lz, 0, 0, 0, bg);
        if (i > 0) {
          addStatic(seamGeo, glassEdgeMat, 0, 0.62, -len * 0.5 + i * segLen, 0, 0, 0, bg);
        }
        addStatic(standoffLoGeo, brushedSteelMat, 0, 0.26, lz - segLen * 0.26, 0, 0, Math.PI / 2, bg);
        addStatic(standoffHiGeo, brushedSteelMat, 0, 0.92, lz + segLen * 0.26, 0, 0, Math.PI / 2, bg);
        addStatic(railBracketGeo, brushedSteelMat, -0.038, 0.96, lz, 0, 0, 0, bg);
      }

      addStatic(new THREE.BoxGeometry(0.028, 0.018, len), glassEdgeMat, 0, 1.095, 0, 0, 0, 0, bg);
      addStatic(new THREE.CylinderGeometry(0.038, 0.038, len + 0.08, 10), brushedSteelMat, 0, 1.125, 0, Math.PI / 2, 0, 0, bg);
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, len, 8), brushedSteelMat, -0.075, 0.96, 0, Math.PI / 2, 0, 0, bg);

      addAoStrip(cx, cz, 0.34, len + 0.16, rotY);
    }

    // Exact perimeter balustrades matching single-source 2F pv2 [-3.2..6.2,-2.9..2.9] & escWell [-16.2..-6.54,-2.25..2.25]
    // Leaves the 3.34m cross-bridge landing (x = -6.54..-3.2) 100% open & walkable!
    buildHeroGlassBalustrade(-3.22, -2.92, 6.20, -2.92);
    buildHeroGlassBalustrade(-3.22, -2.92, -3.22, 2.92);
    buildHeroGlassBalustrade(-16.2, -2.28, -6.54, -2.28);
    buildHeroGlassBalustrade(-16.2, -2.28, -16.2, 2.28);
    // Symmetric South escalator-well glass balustrade strictly aligned to escWell.xMax = -6.54
    buildHeroGlassBalustrade(-16.2, 2.30, -6.58, 2.30);
    addStatic(new THREE.BoxGeometry(2.10, 0.92, 0.03), frostedModestyGlassMat, -7.64, floorY + 0.60, 2.32);
    addStatic(new THREE.BoxGeometry(0.08, 1.14, 0.08), brushedSteelMat, -6.58, floorY + 0.57, 2.30);

    // Crisp yellow-and-red Malaysian escalator safety caution plaque mounted cleanly on near North void glass!
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: cautionTex,
      roughness: 0.32,
      metalness: 0.05
    });
    addStatic(new THREE.BoxGeometry(0.38, 0.40, 0.024), matteBlackSteelMat, -6.72, floorY + 0.56, -2.28);
    addStatic(new THREE.PlaneGeometry(0.35, 0.37), cautionMat, -6.72, floorY + 0.56, -2.30, 0, Math.PI, 0);
  }

  // ==========================================================================
  // 4. 3D FINE-FLUTED WHITE COLUMNS W/ 3-TIER SATIN TEAL-SLATE OMBRE COLLARS
  //    BOTH North (y=23.16) & South (y=23.42) columns seat FLUSH into capitals!
  // ==========================================================================
  {
    const colSpecs = [
      { cx: -7.5, cz: -4.1, topY: floorY + 5.36, reeds: 28 },  // Hero center-left col -> seats flush into raised 23.315m soffit
      { cx: -7.5, cz: 4.1, topY: floorY + 5.42, reeds: 18 },   // Left col beside Samsung -> seats into clerestory spandrel (23.35)
      { cx: -21.2, cz: -4.1, topY: floorY + 5.36, reeds: 0 },  // Distant North corridor col -> seats flush into raised soffit
      { cx: -21.2, cz: 4.1, topY: floorY + 5.42, reeds: 0 }    // Distant South void col
    ];

    const tierWhiteMat = new THREE.MeshStandardMaterial({ color: '#f3f1ec', roughness: 0.36, metalness: 0.06 });
    const tier1Mat = new THREE.MeshStandardMaterial({ color: '#7ea8bd', roughness: 0.28, metalness: 0.10 });
    const tier2Mat = new THREE.MeshStandardMaterial({ color: '#477690', roughness: 0.26, metalness: 0.12 });
    const tier3Mat = new THREE.MeshStandardMaterial({ color: '#1e4b64', roughness: 0.24, metalness: 0.14 });
    const plinthRingGeo = new THREE.CylinderGeometry(0.465, 0.475, 0.10, 20, 1, true);
    const steelTrimRingGeo = new THREE.CylinderGeometry(0.492, 0.492, 0.024, 20, 1, true);
    const grooveRingGeo = new THREE.CylinderGeometry(0.486, 0.486, 0.016, 20, 1, true);
    const capNeckGeo = new THREE.CylinderGeometry(0.515, 0.495, 0.10, 20, 1, true);
    const capCrownGeo = new THREE.CylinderGeometry(0.56, 0.54, 0.12, 20);
    const bandReedGeo = new THREE.BoxGeometry(0.022, 0.47, 0.016);

    for (let ci = 0; ci < colSpecs.length; ci++) {
      const { cx, cz, topY, reeds } = colSpecs[ci];
      const colH = topY - (floorY + 0.08);
      const shaftGeo = new THREE.CylinderGeometry(0.478, 0.478, colH, 24, 1, true);

      // Recessed dark metallic base plinth + brushed-stainless trim ring
      addStatic(plinthRingGeo, darkPlinthMat, cx, floorY + 0.05, cz);
      addStatic(steelTrimRingGeo, brushedSteelMat, cx, floorY + 0.105, cz);
      // Full-height flush fluted ombre shaft extending all the way into structural ceiling beam
      addStatic(shaftGeo, flutedColMat, cx, floorY + 0.08 + colH * 0.5, cz);
      // Sculpted 2-step architectural plaster capital collar flush into ceiling / spandrel beam!
      addStatic(steelTrimRingGeo, brushedSteelMat, cx, topY - 0.205, cz);
      addStatic(capNeckGeo, soffitStepMat, cx, topY - 0.15, cz);
      addStatic(capCrownGeo, plasterWhiteMat, cx, topY - 0.04, cz);

      for (const gy of [floorY + 1.56, floorY + 1.07, floorY + 0.58]) {
        addStatic(grooveRingGeo, darkPlinthMat, cx, gy, cz);
      }

      if (reeds > 0) {
        const upperH = topY - 0.20 - (floorY + 1.58);
        const upperReedGeo = new THREE.BoxGeometry(0.022, upperH, 0.016);
        const rRad = 0.483;
        for (let r = 0; r < reeds; r++) {
          const ang = (r / reeds) * Math.PI * 2;
          const rx = cx + Math.cos(ang) * rRad;
          const rz = cz + Math.sin(ang) * rRad;
          const ry = -ang;
          addStatic(upperReedGeo, tierWhiteMat, rx, floorY + 1.58 + upperH * 0.5, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier1Mat, rx, floorY + 1.32, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier2Mat, rx, floorY + 0.83, rz, 0, ry, 0);
          addStatic(bandReedGeo, tier3Mat, rx, floorY + 0.34, rz, 0, ry, 0);
        }
      }

      addAoDisc(cx, cz, 1.18);
    }

    // Subtle deep-teal satin floor reflection smear directly in front of hero column (-7.5, -4.1)
    const colRefl = addStatic(new THREE.PlaneGeometry(1.05, 1.95), colReflMat, -6.55, floorY + 0.0305, -4.45, -Math.PI / 2, 0.32, 0);
    colRefl.renderOrder = 3;
  }

  // ==========================================================================
  // 5. CENTERED HANGING '2F' PROMENADE WAYFINDING SIGN DOWN CORRIDOR
  // ==========================================================================
  {
    const sx = -17.2;
    const sy = floorY + 3.82;
    const sz = -6.35;
    const signW = 2.35;
    const signH = 0.58;

    const signTex = createPromenade2FSignTexture(THREE);
    const signFaceMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: signTex,
      emissive: '#dbeafe',
      emissiveMap: signTex,
      emissiveIntensity: 0.52,
      roughness: 0.24,
      metalness: 0.12
    });

    const signGrp = new THREE.Group();
    signGrp.position.set(sx, sy, sz);
    signGrp.rotation.y = Math.PI / 2;
    heroGroup.add(signGrp);

    addStatic(new THREE.BoxGeometry(signW, signH, 0.10), darkPlinthMat, 0, 0, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, signH * 0.5 + 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.BoxGeometry(signW + 0.04, 0.035, 0.12), signEdgeGlowMat, 0, -signH * 0.5 - 0.015, 0, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, 0.056, 0, 0, 0, signGrp);
    addStatic(new THREE.PlaneGeometry(signW - 0.04, signH - 0.04), signFaceMat, 0, 0, -0.056, 0, Math.PI, 0, signGrp);

    const rodH = (floorY + 5.29) - (sy + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.016, 0.016, rodH, 8);
    for (const rOff of [-0.78, 0.78]) {
      addStatic(rodGeo, brushedSteelMat, rOff, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signGrp);
      addStatic(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 10), brushedSteelMat, rOff, signH * 0.5 + rodH - 0.01, 0, 0, 0, 0, signGrp);
    }
  }

  // ==========================================================================
  // 6. FULL-FACADE 'Res|Toe|Run' (S212: x ∈ [-9.46..-3.32], w=6.14m) HERO
  //    FOOTWEAR BOUTIQUE + RAISED WHITE STEPPED SOFFIT (>= 23.285m -> ZERO
  //    CLIPPED PROMENADE SIGNS, ZERO STRADDLING INTO S211 HYPERGEAR OR S213A2 ITSU!)
  // ==========================================================================
  {
    const rtrStore = Array.isArray(ctx.STORES)
      ? ctx.STORES.find((s) => s.lot === 'S212' && s.floor === 3)
      : null;
    const lotCx = rtrStore ? rtrStore.x : -6.39;
    const lotW = rtrStore ? rtrStore.width : 6.14;
    const lotXMin = lotCx - lotW * 0.5; // -9.46
    const lotXMax = lotCx + lotW * 0.5; // -3.32
    const sealXMin = lotXMin - 0.05;    // -9.51 (7cm clear of S211 -9.58)
    const sealXMax = lotXMax + 0.05;    // -3.27 (7cm clear of S213A2 -3.20)
    const sealW = sealXMax - sealXMin;  // 6.24
    const sealCx = (sealXMin + sealXMax) * 0.5; // -6.39

    const pierW = Math.min(2.06, sealW * 0.34);
    const eastPierW = 0.59;
    const westOpenX = sealXMin + pierW;      // -7.45
    const eastOpenX = sealXMax - eastPierW;  // -3.86
    const openW = eastOpenX - westOpenX;     // 3.59
    const openCx = (westOpenX + eastOpenX) * 0.5; // -5.655
    const westPierCx = sealXMin + pierW * 0.5;    // -8.48
    const eastPierCx = sealXMax - eastPierW * 0.5; // -3.565

    // --- 6A. WARM-WHITE 'KEDAI KASUT' ARCHITECTURAL PIER & FULL-HEIGHT PORTAL SURROUND ---
    const kedaiTex = createKedaiKasutPierTexture(THREE);
    const kedaiMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: kedaiTex,
      roughness: 0.40,
      metalness: 0.03
    });

    // Upper full-width warm-white plaster fascia surround (y = floorY + 3.20 .. 5.34m -> FLUSH to 23.285m soffit!)
    addStatic(new THREE.BoxGeometry(sealW, 2.14, 0.52), warmCreamWallMat, sealCx, floorY + 4.27, -9.44);
    // Stepped crisp white architectural 'KEDAI KASUT' pier header proud at z=-9.03, unoccluded by burgundy signbox!
    const hdrW = Math.min(1.88, pierW - 0.14);
    const hdrCx = sealXMin + hdrW * 0.5 + 0.04;
    addStatic(new THREE.BoxGeometry(hdrW, 2.12, 0.24), warmCreamWallMat, hdrCx, floorY + 4.26, -9.15);
    addStatic(new THREE.PlaneGeometry(1.18, 0.84), kedaiMat, sealXMin + 0.67, floorY + 3.68, -9.02);

    // Solid warm-white vertical West portal pier + dark plinth + stainless outlet plate + contact AO
    addStatic(new THREE.BoxGeometry(pierW, 3.22, 0.64), warmCreamWallMat, westPierCx, floorY + 1.61, -9.50);
    addStatic(new THREE.BoxGeometry(pierW + 0.03, 0.10, 0.66), darkPlinthMat, westPierCx, floorY + 0.05, -9.50);
    addStatic(new THREE.BoxGeometry(0.02, 0.14, 0.10), brushedSteelMat, westOpenX + 0.01, floorY + 0.34, -9.32);
    addAoStrip(westPierCx, -9.15, 0.34, pierW + 0.06, Math.PI / 2);

    // Solid warm-white East framing pier + dark transom shadow reveal + crisp S212 lot plaque
    addStatic(new THREE.BoxGeometry(eastPierW, 3.22, 0.64), warmCreamWallMat, eastPierCx, floorY + 1.61, -9.50);
    addStatic(new THREE.BoxGeometry(eastPierW + 0.03, 0.10, 0.66), darkPlinthMat, eastPierCx, floorY + 0.05, -9.50);
    addStatic(new THREE.BoxGeometry(openW + 0.04, 0.05, 0.46), darkPlinthMat, openCx, floorY + 3.20, -9.46);
    const lotPlaqueTex = createLotPlaqueTexture(THREE, 'S212');
    const lotPlaqueMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: lotPlaqueTex, roughness: 0.30, metalness: 0.18 });
    addStatic(new THREE.BoxGeometry(0.32, 0.16, 0.02), brushedSteelMat, eastPierCx, floorY + 2.72, -9.175);
    addStatic(new THREE.PlaneGeometry(0.28, 0.13), lotPlaqueMat, eastPierCx, floorY + 2.72, -9.162);

    // Folded clear tempered-glass shopfront door pockets tucked cleanly against inner portal piers (0 threshold obstruction!)
    const doorGlassGeo = new THREE.BoxGeometry(0.025, 3.04, 0.42);
    const doorPatchGeo = new THREE.BoxGeometry(0.04, 0.08, 0.10);
    addStatic(doorGlassGeo, temperedGlassMat, westOpenX + 0.03, floorY + 1.64, -9.52);
    addStatic(doorGlassGeo, temperedGlassMat, eastOpenX - 0.03, floorY + 1.64, -9.52);
    addStatic(doorPatchGeo, brushedSteelMat, westOpenX + 0.03, floorY + 0.16, -9.44);
    addStatic(doorPatchGeo, brushedSteelMat, eastOpenX - 0.03, floorY + 0.16, -9.44);

    // --- 6B. PROTRUDING DEEP BURGUNDY 3D BACKLIT 'Res|Toe|Run' FASCIA SIGNBOX + OVERHEAD BLADE SIGN ---
    // Spans x ∈ [-7.64 .. -5.38] (w = 2.26m, front z = -8.88) — leaves 'KEDAI KASUT' 100% UNOCCLUDED!
    const rtrFasciaTex = createResToeRunFasciaTexture(THREE);
    const rtrFrontMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: rtrFasciaTex,
      emissive: '#fff6f0',
      emissiveMap: rtrFasciaTex,
      emissiveIntensity: 0.82,
      roughness: 0.26,
      metalness: 0.08
    });
    const rtrSignW = 2.26;
    const rtrSignCx = westOpenX + 0.94; // -6.51 (starts at -7.64, ends at -5.38)
    const rtrSignMats = [burgundyMat, burgundyMat, burgundyMat, burgundyMat, rtrFrontMat, burgundyMat];
    addStatic(new THREE.BoxGeometry(rtrSignW, 0.84, 0.26), rtrSignMats, rtrSignCx, floorY + 3.66, -9.01);
    addStatic(new THREE.BoxGeometry(rtrSignW + 0.04, 0.04, 0.28), darkPlinthMat, rtrSignCx, floorY + 4.09, -9.01);
    addStatic(new THREE.BoxGeometry(rtrSignW - 0.12, 0.025, 0.05), warmCoveWashMat, rtrSignCx, floorY + 3.23, -8.94);

    // Projecting double-sided burgundy Res|Toe|Run overhead corridor blade sign (y=floorY+3.55 -> well above head height!)
    const bladeX = sealXMin + 0.24;
    const bladeMats = [rtrFrontMat, rtrFrontMat, burgundyMat, burgundyMat, burgundyMat, burgundyMat];
    addStatic(new THREE.BoxGeometry(0.08, 0.44, 0.56), bladeMats, bladeX, floorY + 3.55, -8.72);
    addStatic(new THREE.BoxGeometry(0.04, 0.04, 0.20), brushedSteelMat, bladeX, floorY + 3.69, -9.02);
    addStatic(new THREE.BoxGeometry(0.04, 0.04, 0.20), brushedSteelMat, bladeX, floorY + 3.41, -9.02);

    // --- 6C. BRIGHTLY LIT LUMINOUS PURE-WHITE 'Res|Toe|Run' INTERIOR (100% LIGHT-TIGHT!) ---
    // Outer full-height structural back wall + side party walls sealing S212 from every 360° angle
    addStatic(new THREE.BoxGeometry(sealW, 5.36, 0.10), warmCreamWallMat, sealCx, floorY + 2.68, -13.26);
    addStatic(new THREE.BoxGeometry(0.10, 5.36, 3.84), warmCreamWallMat, sealXMin + 0.05, floorY + 2.68, -11.34);
    addStatic(new THREE.BoxGeometry(0.10, 5.36, 3.84), warmCreamWallMat, sealXMax - 0.05, floorY + 2.68, -11.34);

    addStatic(new THREE.PlaneGeometry(3.84, 3.48), luminousWhiteWallMat, westOpenX, floorY + 1.74, -11.30, 0, Math.PI / 2, 0);
    addStatic(new THREE.PlaneGeometry(openW + 0.04, 3.48), luminousWhiteWallMat, openCx, floorY + 1.74, -13.20);
    addStatic(new THREE.PlaneGeometry(3.84, 3.48), luminousWhiteWallMat, eastOpenX, floorY + 1.74, -11.30, 0, -Math.PI / 2, 0);
    // Seamless raised pale-cream showroom floor strictly inside S212 (top = floorY + 0.115)
    addStatic(new THREE.BoxGeometry(openW + 0.04, 0.04, 3.86), warmCreamWallMat, openCx, floorY + 0.095, -11.30);
    // Crisp beveled brushed-steel threshold strip at S212 portal line (z = -9.38)
    addStatic(new THREE.BoxGeometry(openW + 0.02, 0.086, 0.14), brushedSteelMat, openCx, floorY + 0.072, -9.38);
    // Bright luminous pure-white showroom ceiling w/ soft warm recessed downlights
    addStatic(new THREE.BoxGeometry(openW + 0.04, 0.08, 3.86), luminousWhiteWallMat, openCx, floorY + 3.58, -11.30);
    const intDlGeo = new THREE.PlaneGeometry(0.46, 0.46);
    for (const dlx of [openCx - 1.15, openCx, openCx + 1.15]) {
      for (const dlz of [-9.95, -11.05, -12.15]) {
        const m = addStatic(intDlGeo, softDownlightDecalMat, dlx, floorY + 3.532, dlz, Math.PI / 2, 0, 0);
        m.renderOrder = 2;
      }
    }

    // --- 6D. FLOOR-TO-CEILING MATTE-BLACK STEEL SHOE DISPLAY BAYS (STRICTLY INSIDE S212!) ---
    const posterTex1 = createIndulgeStylePosterTexture(THREE);
    const posterTex2 = createLifestyleEditorialPosterTexture(THREE);
    const posterMat1 = new THREE.MeshStandardMaterial({
      color: '#f2f6f8', map: posterTex1, emissive: '#cde8f7', emissiveMap: posterTex1, emissiveIntensity: 0.36, roughness: 0.26
    });
    const posterMat2 = new THREE.MeshStandardMaterial({
      color: '#f8f0f2', map: posterTex2, emissive: '#f8dce2', emissiveMap: posterTex2, emissiveIntensity: 0.34, roughness: 0.26
    });
    const promoTex = createPromoCardTexture(THREE);
    const promoMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: promoTex, emissive: '#fecaca', emissiveMap: promoTex, emissiveIntensity: 0.16, roughness: 0.36
    });
    const yellowBoxTex = createYellowShoeboxFrontTexture(THREE);
    const yellowBoxFrontMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: yellowBoxTex, roughness: 0.40 });
    const yellowBoxSideMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.42 });
    const yellowBoxTopMat = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.38 });
    const yellowBoxMats = [yellowBoxFrontMat, yellowBoxSideMat, yellowBoxTopMat, yellowBoxSideMat, yellowBoxSideMat, yellowBoxSideMat];

    const soleWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.40 });
    const soleGumMat = new THREE.MeshStandardMaterial({ color: '#b48252', roughness: 0.54 });
    const laceAccentMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
    const sneakerUpperMats = [
      new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.44 }), // crisp white leather
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.50 }), // midnight navy mesh
      new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.46 }), // charcoal runner
      new THREE.MeshStandardMaterial({ color: '#d6c4a8', roughness: 0.54 }), // cream suede
      new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.44 }), // burgundy lifestyle
      new THREE.MeshStandardMaterial({ color: '#4d5d47', roughness: 0.56 }), // sage olive
      new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.42 }), // cobalt sport
      new THREE.MeshStandardMaterial({ color: '#c2956b', roughness: 0.52 })  // tan sandal
    ];

    // Richer 4-part sculpted 3D sneaker (midsole + sloped toe vamp + collar heel + contrasting lace/tongue accent!)
    const soleGeo = new THREE.BoxGeometry(0.105, 0.034, 0.24);
    const vampGeo = new THREE.BoxGeometry(0.092, 0.052, 0.148);
    const heelGeo = new THREE.BoxGeometry(0.094, 0.082, 0.095);
    const tongueGeo = new THREE.BoxGeometry(0.058, 0.022, 0.075);

    function add3DSneaker(x, y, z, matIdx, rotY = 0) {
      const sg = new THREE.Group();
      sg.position.set(x, y, z);
      if (rotY) sg.rotation.y = rotY;
      const uMat = sneakerUpperMats[matIdx % sneakerUpperMats.length];
      const sMat = matIdx % 4 === 3 ? soleGumMat : soleWhiteMat;
      addStatic(soleGeo, sMat, 0, 0.017, 0, 0, 0, 0, sg);
      addStatic(vampGeo, uMat, 0, 0.049, -0.032, 0.14, 0, 0, sg);
      addStatic(heelGeo, uMat, 0, 0.070, 0.064, 0, 0, 0, sg);
      addStatic(tongueGeo, laceAccentMat, 0, 0.082, 0.008, 0.35, 0, 0, sg);
      heroGroup.add(sg);
    }

    const shelfDepth = 0.34;
    const shelfWallX = westOpenX + 0.02; // -7.43 (proud of luminous white West wall!)
    const shelfX = shelfWallX + shelfDepth * 0.5; // -7.26
    const bayConfigs = [
      { z0: -9.46, z1: -10.36, posterMat: posterMat1, hasPromo: true, seed: 0 },
      { z0: -10.44, z1: -11.34, posterMat: posterMat2, hasPromo: false, seed: 5 },
      { z0: -11.42, z1: -12.32, posterMat: posterMat1, hasPromo: false, seed: 2 }
    ];

    const postBarGeo = new THREE.BoxGeometry(0.036, 3.36, 0.036);
    const shelfBoardGeo = new THREE.BoxGeometry(shelfDepth, 0.028, 0.88);
    const shelfFrontRailGeo = new THREE.BoxGeometry(0.024, 0.028, 0.90);
    const shoeboxGeo = new THREE.BoxGeometry(0.28, 0.135, 0.20);

    for (let bi = 0; bi < bayConfigs.length; bi++) {
      const bay = bayConfigs[bi];
      const bcz = (bay.z0 + bay.z1) * 0.5;
      const bw = Math.abs(bay.z1 - bay.z0);

      // Floor-to-ceiling matte-black steel rectangular frame
      for (const px of [shelfWallX, shelfWallX + shelfDepth]) {
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z0);
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z1);
      }
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 3.46, bcz);
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, shelfX, floorY + 2.88, bcz);

      // Top backlit brand lifestyle header lightbox ('Indulge in STYLE' on Bay 1!)
      addStatic(new THREE.BoxGeometry(0.14, 0.54, bw - 0.04), matteBlackSteelMat, shelfWallX + 0.07, floorY + 3.17, bcz);
      addStatic(new THREE.PlaneGeometry(bw - 0.08, 0.49), bay.posterMat, shelfWallX + 0.145, floorY + 3.17, bcz, 0, Math.PI / 2, 0);

      // 4 horizontal illuminated black-framed white shoe display shelves w/ warm underside LED strips
      const shelfYs = [0.92, 1.42, 1.92, 2.42];
      for (let si = 0; si < shelfYs.length; si++) {
        const sy = floorY + shelfYs[si];
        addStatic(shelfBoardGeo, brightWhiteMat, shelfX, sy, bcz);
        addStatic(shelfFrontRailGeo, matteBlackSteelMat, shelfWallX + shelfDepth, sy, bcz);
        addStatic(new THREE.BoxGeometry(0.024, 0.018, bw - 0.05), coolShelfLedMat, shelfWallX + 0.06, sy - 0.02, bcz);

        const count = 3;
        for (let k = 0; k < count; k++) {
          const sz = bay.z0 - 0.16 - (k / Math.max(1, count - 1)) * (bw - 0.32);
          const rotAngle = (si + k) % 2 === 0 ? 0.25 : -0.35;
          add3DSneaker(shelfX + 0.02, sy + 0.015, sz, bay.seed + si * 3 + k, rotAngle);
        }
      }

      if (bay.hasPromo) {
        addStatic(new THREE.BoxGeometry(0.02, 0.22, 0.14), matteBlackSteelMat, shelfWallX + 0.26, floorY + 1.54, bcz - 0.02);
        addStatic(new THREE.PlaneGeometry(0.13, 0.20), promoMat, shelfWallX + 0.275, floorY + 1.54, bcz - 0.02, 0, Math.PI / 2, 0);
      }

      // 4-high stacked canary-yellow shoeboxes resting cleanly atop raised cream floor (y = floorY + 0.115)!
      {
        const cols = 4;
        for (let col = 0; col < cols; col++) {
          const boxZ = bay.z0 - 0.12 - col * 0.22;
          const stackH = col === 3 && bi === 0 ? 3 : 4;
          for (let st = 0; st < stackH; st++) {
            const jitterX = (st % 2 === 0 ? 0.0 : 0.012);
            addStatic(
              shoeboxGeo,
              yellowBoxMats,
              shelfWallX + 0.17 + jitterX,
              floorY + 0.185 + st * 0.140,
              boxZ
            );
          }
        }
      }
    }

    // --- 6D-2. SYMMETRIC EAST WALL MATTE-BLACK SHOE BAYS + FITTING MIRROR (360° INTERIOR COHESION!) ---
    const eastPosterTex = createRtrEastPosterTexture(THREE);
    const eastPosterMat = new THREE.MeshStandardMaterial({
      color: '#faf5ef', map: eastPosterTex, emissive: '#f5e8d8', emissiveMap: eastPosterTex, emissiveIntensity: 0.30, roughness: 0.28
    });
    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: '#dce6ee', roughness: 0.06, metalness: 0.88, envMapIntensity: 1.5
    });
    const eastShelfWallX = eastOpenX - 0.02; // -3.88
    const eastShelfX = eastShelfWallX - shelfDepth * 0.5; // -4.05
    const eastBays = [
      { z0: -9.50, z1: -10.40, posterMat: eastPosterMat, seed: 3 },
      { z0: -10.48, z1: -11.38, posterMat: posterMat2, seed: 6 }
    ];
    for (let bi = 0; bi < eastBays.length; bi++) {
      const bay = eastBays[bi];
      const bcz = (bay.z0 + bay.z1) * 0.5;
      const bw = Math.abs(bay.z1 - bay.z0);
      for (const px of [eastShelfWallX, eastShelfWallX - shelfDepth]) {
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z0);
        addStatic(postBarGeo, matteBlackSteelMat, px, floorY + 1.80, bay.z1);
      }
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, eastShelfX, floorY + 3.46, bcz);
      addStatic(new THREE.BoxGeometry(shelfDepth + 0.02, 0.042, bw + 0.04), matteBlackSteelMat, eastShelfX, floorY + 2.88, bcz);
      addStatic(new THREE.BoxGeometry(0.14, 0.54, bw - 0.04), matteBlackSteelMat, eastShelfWallX - 0.07, floorY + 3.17, bcz);
      addStatic(new THREE.PlaneGeometry(bw - 0.08, 0.49), bay.posterMat, eastShelfWallX - 0.145, floorY + 3.17, bcz, 0, -Math.PI / 2, 0);

      const shelfYs = [0.92, 1.42, 1.92, 2.42];
      for (let si = 0; si < shelfYs.length; si++) {
        const sy = floorY + shelfYs[si];
        addStatic(shelfBoardGeo, brightWhiteMat, eastShelfX, sy, bcz);
        addStatic(shelfFrontRailGeo, matteBlackSteelMat, eastShelfWallX - shelfDepth, sy, bcz);
        addStatic(new THREE.BoxGeometry(0.024, 0.018, bw - 0.05), coolShelfLedMat, eastShelfWallX - 0.06, sy - 0.02, bcz);
        for (let k = 0; k < 3; k++) {
          const sz = bay.z0 - 0.16 - (k / 2) * (bw - 0.32);
          const rotAngle = Math.PI + ((si + k) % 2 === 0 ? -0.25 : 0.35);
          add3DSneaker(eastShelfX - 0.02, sy + 0.015, sz, bay.seed + si * 3 + k, rotAngle);
        }
      }
      for (let col = 0; col < 4; col++) {
        const boxZ = bay.z0 - 0.12 - col * 0.22;
        for (let st = 0; st < 3; st++) {
          addStatic(shoeboxGeo, yellowBoxMats, eastShelfWallX - 0.17, floorY + 0.185 + st * 0.140, boxZ, 0, Math.PI, 0);
        }
      }
    }
    // Full-length framed customer fitting mirror on rear East wall
    addStatic(new THREE.BoxGeometry(0.04, 1.92, 0.68), matteBlackSteelMat, eastShelfWallX - 0.02, floorY + 1.08, -12.02);
    addStatic(new THREE.BoxGeometry(0.015, 1.82, 0.58), mirrorGlassMat, eastShelfWallX - 0.045, floorY + 1.08, -12.02);

    // --- 6D-3. BACK WALL BACKLIT 'Res|Toe|Run' BRAND FEATURE SIGN & POS CASHIER COUNTER ---
    const rtrBackTex = createRtrBackwallBrandTexture(THREE);
    const rtrBackMat = new THREE.MeshStandardMaterial({
      color: '#ffffff', map: rtrBackTex, emissive: '#fff6f0', emissiveMap: rtrBackTex, emissiveIntensity: 0.62, roughness: 0.28
    });
    addStatic(new THREE.BoxGeometry(2.44, 0.80, 0.08), burgundyMat, openCx, floorY + 2.38, -13.15);
    addStatic(new THREE.PlaneGeometry(2.36, 0.72), rtrBackMat, openCx, floorY + 2.38, -13.105);
    addStatic(new THREE.BoxGeometry(2.36, 0.03, 0.06), warmCoveWashMat, openCx, floorY + 2.84, -13.13);

    // Matte-white & warm-oak POS cashier counter resting cleanly on showroom floor (y = floorY + 0.115)
    addStatic(new THREE.BoxGeometry(1.88, 0.94, 0.52), brightWhiteMat, openCx, floorY + 0.585, -12.82);
    addStatic(new THREE.BoxGeometry(1.92, 0.05, 0.56), warmOakMat, openCx, floorY + 1.075, -12.82);
    addStatic(new THREE.BoxGeometry(1.88, 0.10, 0.02), burgundyMat, openCx, floorY + 0.94, -12.555);
    addStatic(new THREE.BoxGeometry(0.36, 0.24, 0.03), matteBlackSteelMat, openCx - 0.36, floorY + 1.24, -12.80, -0.20, 0, 0);
    addStatic(new THREE.BoxGeometry(0.32, 0.20, 0.01), coolShelfLedMat, openCx - 0.36, floorY + 1.24, -12.78, -0.20, 0, 0);

    // Upgraded tiered 2-level center showroom display island + customer fitting ottoman strictly inside S212
    const islandX = openCx - 0.12;
    const islandZ = -11.05;
    addStatic(new THREE.BoxGeometry(1.08, 0.76, 0.68), brightWhiteMat, islandX, floorY + 0.495, islandZ);
    addStatic(new THREE.BoxGeometry(1.12, 0.04, 0.72), matteBlackSteelMat, islandX, floorY + 0.895, islandZ);
    addStatic(new THREE.BoxGeometry(0.64, 0.12, 0.34), warmOakMat, islandX, floorY + 0.975, islandZ - 0.10);
    add3DSneaker(islandX - 0.18, floorY + 1.035, islandZ - 0.10, 1, 0.4);
    add3DSneaker(islandX + 0.18, floorY + 1.035, islandZ - 0.10, 4, -0.35);
    add3DSneaker(islandX - 0.32, floorY + 0.915, islandZ + 0.16, 0, 0.25);
    add3DSneaker(islandX + 0.32, floorY + 0.915, islandZ + 0.16, 6, -0.25);
    addStatic(new THREE.BoxGeometry(0.16, 0.22, 0.02), matteBlackSteelMat, islandX, floorY + 1.02, islandZ + 0.22, -0.24, 0, 0);
    addStatic(new THREE.PlaneGeometry(0.14, 0.19), promoMat, islandX, floorY + 1.02, islandZ + 0.232, -0.24, 0, 0);

    // Customer try-on fitting bench tucked near East mirror (clear of entrance aisle!)
    const benchX = openCx + 0.82;
    const benchZ = -11.98;
    addStatic(new THREE.BoxGeometry(0.82, 0.10, 0.38), burgundyMat, benchX, floorY + 0.46, benchZ);
    const benchLegGeo = new THREE.BoxGeometry(0.05, 0.30, 0.34);
    addStatic(benchLegGeo, warmOakMat, benchX - 0.34, floorY + 0.265, benchZ);
    addStatic(benchLegGeo, warmOakMat, benchX + 0.34, floorY + 0.265, benchZ);

    // --- 6E. RAISED WHITE STEPPED PLASTER CEILING SOFFIT (>= floorY + 5.285m = 23.285m!) ---
    // Clears ALL 2F Promenade storefront signs (S202C..S216A, top=22.96m) with 32.5cm headroom!
    addStatic(new THREE.BoxGeometry(31.5, 0.10, 4.30), plasterWhiteMat, -9.25, floorY + 5.335, -7.70);
    addStatic(new THREE.BoxGeometry(31.5, 0.08, 1.85), plasterWhiteMat, -9.25, floorY + 5.355, -4.62);
    // Soft stepped plaster shadow fascia & warm indirect cove strip (bottom >= 23.285m)
    addStatic(new THREE.BoxGeometry(31.5, 0.04, 0.05), soffitStepMat, -9.25, floorY + 5.305, -5.54);
    addStatic(new THREE.BoxGeometry(31.5, 0.018, 0.04), warmCoveWashMat, -9.25, floorY + 5.320, -5.51);

    // Softly recessed warm glowing plaster downlight cans (y >= 23.280m, 5mm proud below soffit bottom!)
    const soffitDlGeo = new THREE.PlaneGeometry(0.58, 0.58);
    const downlightCoords = [
      [-6.65, floorY + 5.310, -4.22],
      [-6.55, floorY + 5.310, -5.18],
      [-9.35, floorY + 5.310, -5.18],
      [-12.60, floorY + 5.310, -5.18],
      [-16.00, floorY + 5.310, -5.18],
      [-4.40, floorY + 5.280, -6.95],
      [-7.40, floorY + 5.280, -6.95],
      [-10.20, floorY + 5.280, -6.95],
      [-13.40, floorY + 5.280, -6.95],
      [-16.80, floorY + 5.280, -6.95],
      [-4.40, floorY + 5.280, -8.55],
      [-6.80, floorY + 5.280, -8.55],
      [-9.40, floorY + 5.280, -8.55],
      [-12.40, floorY + 5.280, -8.55]
    ];
    for (let di = 0; di < downlightCoords.length; di++) {
      const [dx, dy, dz] = downlightCoords[di];
      const dl = addStatic(soffitDlGeo, softDownlightDecalMat, dx, dy, dz, Math.PI / 2, 0, 0);
      dl.renderOrder = 2;
    }
  }

  // ==========================================================================
  // 7. SATIN-REFLECTIVE PALE CREAM PORCELAIN WALKWAY TILES + BLONDE-OAK BORDER
  //    + SOFT SATIN SPECULAR REFLECTION POOLS (downlights, clerestory, shops!)
  // ==========================================================================
  {
    addStatic(
      new THREE.PlaneGeometry(27.0, 5.47),
      satinCreamFloorMat,
      -11.5,
      floorY + 0.028,
      -5.715,
      -Math.PI / 2
    );
    addStatic(
      new THREE.PlaneGeometry(3.28, 5.96),
      satinCreamFloorMat,
      -4.88,
      floorY + 0.028,
      0.0,
      -Math.PI / 2
    );
    addStatic(
      new THREE.PlaneGeometry(23.0, 1.17),
      blondeOakBorderMat,
      -13.5,
      floorY + 0.029,
      -9.035,
      -Math.PI / 2
    );
    addStatic(
      new THREE.BoxGeometry(23.0, 0.008, 0.036),
      brushedSteelMat,
      -13.5,
      floorY + 0.030,
      -8.45
    );

    // Subtle satin-polished specular floor reflections matching ceiling downlights, Res|Toe|Run & clerestory sky!
    const warmPoolGeo = new THREE.PlaneGeometry(2.1, 1.15);
    const warmPools = [
      [-6.6, -6.95],
      [-9.5, -6.95],
      [-12.8, -6.95],
      [-6.4, -8.45], // Warm boutique light spill reflecting off satin tiles outside Res|Toe|Run!
      [-9.2, -8.45],
      [-6.6, -5.25]
    ];
    for (let i = 0; i < warmPools.length; i++) {
      const [rx, rz] = warmPools[i];
      const rp = addStatic(warmPoolGeo, warmFloorReflMat, rx, floorY + 0.0305, rz, -Math.PI / 2);
      rp.renderOrder = 3;
    }

    // Soft cool daylight clerestory reflection shimmer along void-side cream tiles
    const skyPoolGeo = new THREE.PlaneGeometry(3.8, 1.85);
    for (const sx of [-5.2, -9.8, -14.5]) {
      const sp = addStatic(skyPoolGeo, skyFloorReflMat, sx, floorY + 0.0305, -3.95, -Math.PI / 2);
      sp.renderOrder = 3;
    }
  }

  // ==========================================================================
  // 8. CALIBRATED LIGHTWEIGHT ATMOSPHERIC ACCENT LIGHTS (castShadow = false!)
  // ==========================================================================
  {
    const lightGroup = new THREE.Group();
    lightGroup.name = 'POV22_HeroLights';
    lightGroup.userData.noMerge = true;

    const skyLight = new THREE.PointLight('#d8efff', 2.2, 18.0, 1.5);
    skyLight.position.set(-9.5, floorY + 7.6, 1.2);
    skyLight.castShadow = false;
    lightGroup.add(skyLight);

    const rtrStoreL = Array.isArray(ctx.STORES)
      ? ctx.STORES.find((s) => s.lot === 'S212' && s.floor === 3)
      : null;
    const rtrLightX = rtrStoreL ? rtrStoreL.x + 0.74 : -5.65;
    const rtrLight = new THREE.PointLight('#fff3dc', 1.6, 9.5, 1.6);
    rtrLight.position.set(rtrLightX, floorY + 2.85, -10.85);
    rtrLight.castShadow = false;
    lightGroup.add(rtrLight);

    const samLight = new THREE.PointLight('#eef6ff', 1.6, 8.5, 1.6);
    samLight.position.set(-11.0, floorY + 2.65, 5.55);
    samLight.castShadow = false;
    lightGroup.add(samLight);

    heroGroup.add(lightGroup);
  }

  return { group };
}
