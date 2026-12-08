// ============================================================================
// STAGE 3 FIDELITY GRAPHICS: MALL-WIDE SIGNAGE, WAYFINDING & CEILING BANNERS
// Photo-matched to 2025 1 Utama Shopping Centre walkthrough:
//   Hi-DPI signage (up to 1024x256, isSignage: true, anisotropy 8, ClampToEdge)
//   with zero-squish auto-fit typography via fitFillText (src/graphics/textFit.js).
// ============================================================================
import * as THREE from 'three';
import { createFidelityCanvasTexture } from './index.js';
import { fitFillText } from '../textFit.js';

function cachedCanvasTex(key, w, h, drawFn, opts = {}) {
  return createFidelityCanvasTexture(THREE, `sig:${key}`, w, h, drawFn, {
    isSignage: true,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    ...opts
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ---------------------------------------------------------------------------
// 1. WING COLOR-CODED PILL-INSET OVERHEAD WAYFINDING SIGNS (Hi-DPI 1024x224)
//    (Promenade slate-blue, Rainforest forest-green, Highstreet rose-mauve,
//     LUXE G champagne-gold, Oval olive-chartreuse — matched to 2025 photos!)
// ---------------------------------------------------------------------------
export function createPillWayfindingTexture(cfg) {
  const key = `pill-wf:${cfg.wingName}:${cfg.floorCode}:${cfg.leftText}:${cfg.leftSub || ''}:${cfg.rightText}:${cfg.rightSub || ''}`;
  return cachedCanvasTex(key, 1024, 224, (ctx, w, h) => {
    // Brushed wing-colored aluminum body with subtle vertical sheen
    ctx.fillStyle = cfg.outerHex;
    ctx.fillRect(0, 0, w, h);
    const sheen = ctx.createLinearGradient(0, 0, 0, h);
    sheen.addColorStop(0, 'rgba(255,255,255,0.16)');
    sheen.addColorStop(0.45, 'rgba(255,255,255,0.02)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Crisp aluminum top highlight & bottom shadow bevel
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(0, 0, w, 6);
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.fillRect(0, h - 6, w, 6);

    // Left Zone Badge (Emblem + Wing Name + Floor Code)
    const isDarkText = !!cfg.darkText;
    const fg = isDarkText ? '#1c1917' : '#ffffff';
    ctx.fillStyle = fg;
    ctx.strokeStyle = fg;

    const ex = 88;
    const ey = 56;
    ctx.lineWidth = 4;
    if (cfg.emblem === 'oval') {
      ctx.beginPath();
      ctx.ellipse(ex, ey, 28, 17, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(ex, ey, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.emblem === 'wave') {
      ctx.lineCap = 'round';
      for (const dy of [-5, 7]) {
        ctx.beginPath();
        ctx.moveTo(ex - 28, ey + dy + 4);
        ctx.quadraticCurveTo(ex - 14, ey + dy - 12, ex, ey + dy + 2);
        ctx.quadraticCurveTo(ex + 14, ey + dy + 14, ex + 28, ey + dy - 4);
        ctx.stroke();
      }
    } else if (cfg.emblem === 'leaf') {
      ctx.beginPath();
      ctx.ellipse(ex, ey, 22, 12, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = cfg.outerHex;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ex - 14, ey + 6);
      ctx.lineTo(ex + 14, ey - 6);
      ctx.stroke();
      ctx.strokeStyle = fg;
    } else {
      ctx.strokeRect(ex - 20, ey - 14, 40, 28);
      ctx.fillRect(ex - 10, ey - 6, 20, 12);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 21px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, cfg.wingName, 88, 102, 156);

    // Thin separator bar between wing name and floor code
    ctx.fillStyle = isDarkText ? 'rgba(28,25,23,0.28)' : 'rgba(255,255,255,0.34)';
    ctx.fillRect(34, 120, 108, 2);

    ctx.fillStyle = fg;
    ctx.font = '900 64px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, cfg.floorCode, 88, 166, 156);

    // Two darker recessed rounded-rectangle inset pill panels (exact 2025 Promenade/Highstreet/Oval style)
    const pillY = 22;
    const pillH = h - 44;
    const pills = [
      { x: 184, w: 404, top: cfg.leftText, sub: cfg.leftSub || '' },
      { x: 604, w: 400, top: cfg.rightText, sub: cfg.rightSub || '' }
    ];

    for (const p of pills) {
      // Subtle inset drop shadow
      ctx.fillStyle = 'rgba(0,0,0,0.20)';
      roundRect(ctx, p.x, pillY + 3, p.w, pillH, 20);
      ctx.fill();

      // Main pill surface
      ctx.fillStyle = cfg.pillHex;
      roundRect(ctx, p.x, pillY, p.w, pillH, 20);
      ctx.fill();

      // Subtle top inner sheen
      const pGrad = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
      pGrad.addColorStop(0, 'rgba(255,255,255,0.08)');
      pGrad.addColorStop(0.5, 'rgba(255,255,255,0)');
      pGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = pGrad;
      roundRect(ctx, p.x, pillY, p.w, pillH, 20);
      ctx.fill();

      // Crisp hairline border inside pill
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 2.5;
      roundRect(ctx, p.x, pillY, p.w, pillH, 20);
      ctx.stroke();

      // Subtle mid-row divider inside pill
      ctx.fillStyle = isDarkText ? 'rgba(28,25,23,0.14)' : 'rgba(255,255,255,0.14)';
      ctx.fillRect(p.x + 24, pillY + pillH * 0.5, p.w - 48, 2);

      // Primary row text
      ctx.textAlign = 'left';
      ctx.fillStyle = isDarkText ? '#1c1917' : '#ffffff';
      ctx.font = '800 34px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, p.top, p.x + 28, pillY + pillH * 0.28, p.w - 52);

      // Secondary row text
      ctx.fillStyle = isDarkText ? 'rgba(28,25,23,0.84)' : 'rgba(248,250,252,0.90)';
      ctx.font = '600 28px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, p.sub, p.x + 28, pillY + pillH * 0.74, p.w - 52);
    }
  });
}

// ---------------------------------------------------------------------------
// 2. OLD WING TERRACOTTA-MAROON HORIZONTAL HANGING DIRECTIONAL SIGN (1024x208)
//    ("YOU ARE AT CENTRE COURT | <- ... | -> ... | Level X")
// ---------------------------------------------------------------------------
export function createOldWingSignTexture(floorLabel, col1Top, col1Bot, col2Top, col2Bot) {
  const key = `ow-wf:${floorLabel}:${col1Top}:${col1Bot}:${col2Top}:${col2Bot}`;
  return cachedCanvasTex(key, 1024, 208, (ctx, w, h) => {
    // Dark charcoal outer aluminum frame
    ctx.fillStyle = '#222428';
    ctx.fillRect(0, 0, w, h);

    // Signature Old Wing terracotta-maroon inner body with subtle metallic sheen
    const bodyGrad = ctx.createLinearGradient(0, 10, 0, h - 10);
    bodyGrad.addColorStop(0, '#a64133');
    bodyGrad.addColorStop(0.5, '#9b3b2e');
    bodyGrad.addColorStop(1, '#842f24');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(10, 10, w - 20, h - 20);

    // Subtle inner warm-gold hairline trim
    ctx.strokeStyle = 'rgba(253,230,138,0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    // Left "YOU ARE AT CENTRE COURT" vertical-bar emblem box
    ctx.fillStyle = '#75271d';
    roundRect(ctx, 20, 20, 212, h - 40, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    roundRect(ctx, 20, 20, 212, h - 40, 8);
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 18px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'YOU ARE AT', 126, 46, 188);

    // Stylized Centre Court 6-bar-and-circle architectural mark
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 6; i++) {
      const bx = 74 + i * 18;
      ctx.fillRect(bx, 68, 8, 50);
    }
    ctx.fillStyle = '#9b3b2e';
    ctx.beginPath();
    ctx.arc(124, 93, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'CENTRE COURT', 126, 152, 194);

    // Vertical frosted divider between Column 1 and Column 2
    ctx.fillStyle = 'rgba(255,255,255,0.30)';
    ctx.fillRect(548, 30, 3, h - 60);

    // Middle & right directional columns
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, col1Top, 254, 72, 278);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '600 26px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, col1Bot, 254, 136, 278);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, col2Top, 570, 72, 296);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '600 26px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, col2Bot, 570, 136, 296);

    // Far-right "Level X" recessed badge
    ctx.fillStyle = '#641e16';
    roundRect(ctx, w - 138, 20, 118, h - 40, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253,230,138,0.28)';
    ctx.lineWidth = 2;
    roundRect(ctx, w - 138, 20, 118, h - 40, 8);
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.font = '700 22px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'Level', w - 79, 68, 100);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 56px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, floorLabel, w - 79, 134, 100);
  });
}

// ---------------------------------------------------------------------------
// 2B. OLD WING MAROON LEVEL BANNER (POV-14 / POV-15 South Corridor, 1024x208)
// ---------------------------------------------------------------------------
export function createOldWingLevelBannerTexture(levelCode, row1, row2) {
  const key = `ow-lvl:${levelCode}:${row1}:${row2}`;
  return cachedCanvasTex(key, 1024, 208, (ctx, w, h) => {
    ctx.fillStyle = '#5c1424';
    ctx.fillRect(0, 0, w, h);
    const sheen = ctx.createLinearGradient(0, 0, 0, h);
    sheen.addColorStop(0, 'rgba(255,255,255,0.08)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.16)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Top & bottom architectural burgundy rails
    ctx.fillStyle = '#8b2238';
    ctx.fillRect(0, 0, w, 13);
    ctx.fillRect(0, h - 13, w, 13);

    // Cream recessed Level badge
    ctx.fillStyle = '#f8f4ec';
    roundRect(ctx, 26, 28, 218, h - 56, 10);
    ctx.fill();
    ctx.strokeStyle = '#d4b483';
    ctx.lineWidth = 3;
    roundRect(ctx, 26, 28, 218, h - 56, 10);
    ctx.stroke();

    ctx.fillStyle = '#5c1424';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 34px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'Level', 135, 68, 186);
    ctx.font = '900 78px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, levelCode, 135, 136, 186);

    // Subtle divider between row 1 & row 2
    ctx.fillStyle = 'rgba(253,230,138,0.22)';
    ctx.fillRect(280, h * 0.5, w - 316, 2);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 38px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, row1, 284, 68, w - 318);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 33px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, row2, 284, 144, w - 318);
  });
}

// ---------------------------------------------------------------------------
// 2C. CHAMPAGNE-GOLD & MATTE-BLACK "LUXE G" DIRECTIONAL BLADE (1024x224)
// ---------------------------------------------------------------------------
export function createLuxeBladeTexture(rows) {
  const rowKey = rows.map((r) => r.cols.map((c) => c[0]).join('|')).join(';');
  return cachedCanvasTex(`luxe-g:${rowKey}`, 1024, 224, (ctx, w, h) => {
    ctx.fillStyle = '#141518';
    ctx.fillRect(0, 0, w, h);

    // Subtle matte charcoal radial highlight
    const bgGrad = ctx.createLinearGradient(210, 0, w, h);
    bgGrad.addColorStop(0, '#1d1f24');
    bgGrad.addColorStop(1, '#111215');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(214, 10, w - 224, h - 20);

    // Brushed champagne-gold LUXE G left block
    const goldGrad = ctx.createLinearGradient(0, 0, 210, h);
    goldGrad.addColorStop(0, '#e0c994');
    goldGrad.addColorStop(0.5, '#c4a769');
    goldGrad.addColorStop(1, '#a98b4e');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(10, 10, 204, h - 20);

    // Champagne-gold outer bezel
    ctx.strokeStyle = '#cbb074';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px Georgia, "Times New Roman", serif';
    fitFillText(ctx, 'LUXE', 112, 56, 176);
    ctx.fillStyle = 'rgba(24,24,27,0.32)';
    ctx.fillRect(52, 82, 120, 2);
    ctx.fillStyle = '#18181b';
    ctx.font = '300 110px "Plus Jakarta Sans", "Inter", "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'G', 112, 148, 176);

    ctx.textAlign = 'left';
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      ctx.fillStyle = '#f8f6f0';
      ctx.font = '600 30px "Plus Jakarta Sans", "Inter", "Helvetica Neue", Arial, sans-serif';
      for (let ci = 0; ci < row.cols.length; ci++) {
        const [txt, rx] = row.cols[ci];
        const maxColW = ci < row.cols.length - 1 ? Math.max(80, row.cols[ci + 1][1] - rx - 18) : Math.max(80, 984 - rx);
        fitFillText(ctx, txt, rx, row.y, maxColW);
      }
      if (r < rows.length - 1) {
        ctx.fillStyle = 'rgba(203, 176, 116, 0.48)';
        ctx.fillRect(236, row.y + 32, 756, 2.5);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 3. 1 UTAMA E MODULAR STAGGERED 4-PANEL HANGING SIGN TEXTURES (340x256)
//    (Exact match to photo 4: Navy / Burgundy / Charcoal Gold-E Floor / Orange)
// ---------------------------------------------------------------------------
export function create1UEPanelTexture(bgHex, title, sub, arrow, isFloorHub = false) {
  const key = `1ue-p:${bgHex}:${title}:${sub}:${arrow}:${isFloorHub}`;
  return cachedCanvasTex(key, 340, 256, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical anodized aluminum sheen
    const sheen = ctx.createLinearGradient(0, 0, 0, h);
    sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Clean top & bottom aluminum trim bars
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(0, 0, w, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, h - 6, w, 6);

    ctx.textBaseline = 'middle';
    if (isFloorHub) {
      // Golden 3-stroke stylized "E" crest with metallic highlight
      const goldGrad = ctx.createLinearGradient(w / 2 - 36, 26, w / 2 + 36, 106);
      goldGrad.addColorStop(0, '#f6d57a');
      goldGrad.addColorStop(0.5, '#e5b94c');
      goldGrad.addColorStop(1, '#c4962c');
      ctx.fillStyle = goldGrad;
      const strokes = [
        [44, 30, 44, 58],
        [68, 56, 70, 82],
        [92, 80, 94, 106]
      ];
      for (const [y1, y2, y3, y4] of strokes) {
        ctx.beginPath();
        ctx.moveTo(w / 2 - 30, y1);
        ctx.lineTo(w / 2 + 32, y2);
        ctx.lineTo(w / 2 + 27, y3);
        ctx.lineTo(w / 2 - 35, y4);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#e5b94c';
      ctx.textAlign = 'center';
      ctx.font = '800 18px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA E', w / 2, 130, w - 40);

      ctx.fillStyle = 'rgba(229,185,76,0.35)';
      ctx.fillRect(w / 2 - 48, 148, 96, 2);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 76px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, title, w / 2, 198, w - 40);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.font = '800 36px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, title, 28, 70, w - 56);
      if (sub) {
        ctx.font = '600 28px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        fitFillText(ctx, sub, 28, 120, w - 56);
      }
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(28, 154, w - 56, 2);
      if (arrow) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 58px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, arrow, 28, 202, w - 56);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 4. ICONIC OLD WING "1 UTAMA Wi Fi HOTSPOT" PILL SIGN & MALAYSIAN "KELUAR"
// ---------------------------------------------------------------------------
export function createWifiPillTexture() {
  return cachedCanvasTex('wifi-pill', 512, 224, (ctx, w, h) => {
    ctx.fillStyle = '#6a1b2b';
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic outer bezel
    ctx.strokeStyle = '#9f3248';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Crisp illuminated white stadium pill
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 20, 20, w - 40, h - 40, 76);
    ctx.fill();
    ctx.strokeStyle = 'rgba(106,27,43,0.18)';
    ctx.lineWidth = 3;
    roundRect(ctx, 26, 26, w - 52, h - 52, 70);
    ctx.stroke();

    // Vector 3-arc WiFi wave icon on left of text
    const wx = 112;
    const wy = 118;
    ctx.strokeStyle = '#6a1b2b';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    for (const r of [18, 32, 46]) {
      ctx.beginPath();
      ctx.arc(wx, wy, r, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx.stroke();
    }
    ctx.fillStyle = '#6a1b2b';
    ctx.beginPath();
    ctx.arc(wx, wy + 2, 7, 0, Math.PI * 2);
    ctx.fill();

    // Bold maroon "Wi Fi" + "1 UTAMA HOTSPOT"
    ctx.fillStyle = '#6a1b2b';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '900 84px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'Wi Fi', 176, 98, 286);
    ctx.font = '800 22px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, '1 UTAMA HOTSPOT', 178, 160, 286);
  });
}

export function createKeluarExitTexture(dir = 'right') {
  return cachedCanvasTex(`keluar:${dir}`, 512, 192, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#059669');
    grad.addColorStop(1, '#047857');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#d1fae5';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    // ISO running-man exit doorway pictogram badge
    const iconX = dir === 'left' ? w - 92 : 34;
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, iconX, 34, 58, 124, 6);
    ctx.fill();
    ctx.fillStyle = '#047857';
    // Door frame + runner silhouette
    ctx.fillRect(iconX + 8, 42, 42, 108);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(iconX + 29, 64, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(iconX + 29, 76);
    ctx.lineTo(iconX + 27, 108);
    ctx.moveTo(iconX + 16, 92);
    ctx.lineTo(iconX + 42, 86);
    ctx.moveTo(iconX + 27, 108);
    ctx.lineTo(iconX + 18, 134);
    ctx.moveTo(iconX + 27, 108);
    ctx.lineTo(iconX + 41, 132);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 72px "Plus Jakarta Sans", "Inter", sans-serif';
    const label = dir === 'left' ? '← KELUAR' : dir === 'none' ? 'KELUAR' : 'KELUAR →';
    const textCenterX = dir === 'left' ? (w - 104) * 0.5 + 14 : 104 + (w - 118) * 0.5;
    fitFillText(ctx, label, textCenterX, h / 2 + 4, w - 148);
  });
}

// ---------------------------------------------------------------------------
// 5. OLD WING MAROON TENANT BLADE SIGN & NEW WING WHITE LOT-NUMBER PLAQUE
// ---------------------------------------------------------------------------
export function createOldWingMaroonBladeTexture(name, lot) {
  const cleanName = (name || 'BOUTIQUE').split('•')[0].trim().toUpperCase().slice(0, 22);
  const key = `ow-blade:${cleanName}:${lot || ''}`;
  return cachedCanvasTex(key, 512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#6a1b2b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3b0d17';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Small white ONE CARD badge on far right
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, w - 88, 48, 60, 60, 10);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 36px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, '1', w - 58, 78, 44);

    // Crisp white uppercase tenant name + lot code
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.font = '800 42px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, cleanName, 28, 76, w - 136);

    ctx.fillStyle = '#fecdd3';
    ctx.font = '700 26px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, lot ? `LOT ${lot}` : 'OLD WING', 28, 140, w - 136);
  });
}

export function createLotPlaqueTexture(lot, malaySub) {
  const key = `lot-plq:${lot}:${malaySub}`;
  return cachedCanvasTex(key, 512, 144, (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, `${lot}  ${malaySub}`, w / 2, h / 2 + 2, w - 40);
  });
}

// ---------------------------------------------------------------------------
// 6. AUTHENTIC 2025 COLUMN WRAPS (ONESHOP Polka-Dot, ONE CARD Diamond, Brands)
// ---------------------------------------------------------------------------
export function createColumnWrapTexture(variant) {
  return cachedCanvasTex(`colwrap:${variant}`, 512, 512, (ctx, w, h) => {
    if (variant === 'oneshop-polka') {
      // Yellow/amber/terracotta retro polka-dot vinyl wrap (seg-01, seg-02, seg-07)
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, 0, w, h);
      const colors = ['#fef08a', '#ea580c', '#9a3412', '#ffffff', '#fbbf24'];
      for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {
          ctx.fillStyle = colors[(row * 3 + col * 7) % colors.length];
          ctx.beginPath();
          ctx.arc(col * 52 + (row % 2) * 26, row * 52 + 24, 15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // White center band with ONESHOP.COM.MY + red ONE CARD badge
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 172, w, 168);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 172, w, 10);
      ctx.fillRect(0, 330, w, 10);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#18181b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 28px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'ONESHOP.COM.MY', cx, 226, 228);
        ctx.fillStyle = '#dc2626';
        ctx.font = '800 18px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'SHOP 1 UTAMA ONLINE', cx, 264, 228);
        ctx.fillStyle = '#b91c1c';
        roundRect(ctx, cx - 60, 286, 120, 30, 7);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 15px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'ONE CARD', cx, 301, 108);
      }
    } else if (variant === 'onecard-diamond') {
      // Geometric red/cobalt/mustard/cream diamond-chevron ONE CARD wrap (seg-04, seg-07)
      ctx.fillStyle = '#f8f5ee';
      ctx.fillRect(0, 0, w, h);
      const pal = ['#c83e2b', '#2563eb', '#eab308', '#334155'];
      const s = 32;
      for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
          ctx.fillStyle = pal[(r + c) % pal.length];
          ctx.beginPath();
          ctx.moveTo(c * s + s / 2, r * s);
          ctx.lineTo(c * s + s, r * s + s / 2);
          ctx.lineTo(c * s + s / 2, r * s + s);
          ctx.lineTo(c * s, r * s + s / 2);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 180, w, 152);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 180, w, 8);
      ctx.fillRect(0, 324, w, 8);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#b91c1c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 32px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'ONE CARD', cx, 234, 228);
        ctx.fillStyle = '#1e293b';
        ctx.font = '700 18px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'privileges+ • 1PAY', cx, 276, 228);
        ctx.fillStyle = '#64748b';
        ctx.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, '1 UTAMA LOYALTY REWARDS', cx, 304, 224);
      }
    } else if (variant === 'decathlon') {
      // Royal-blue "DECATHLON Ready to play?" wrap (exact photo 7!)
      ctx.fillStyle = '#2541b2';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, 0, w, 52);
      ctx.fillRect(0, h - 52, w, 52);
      // Dynamic diagonal athletic stripe
      ctx.fillStyle = 'rgba(56,189,248,0.16)';
      ctx.beginPath();
      ctx.moveTo(0, 140);
      ctx.lineTo(w, 80);
      ctx.lineTo(w, 150);
      ctx.lineTo(0, 210);
      ctx.closePath();
      ctx.fill();
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 36px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'DECATHLON', cx, 206, 228);
        ctx.fillStyle = '#93c5fd';
        ctx.font = 'italic 700 22px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'Ready to play?', cx, 258, 228);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(cx - 64, 286, 128, 3);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 16px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, '1F HIGHSTREET • F319', cx, 316, 228);
      }
    } else if (variant === 'tanyu') {
      // Black & orange "探鱼 TANYU" wrap (seg-05 & seg-06)
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, 0, w, 38);
      ctx.fillRect(0, h - 82, w, 82);
      ctx.strokeStyle = 'rgba(251,146,60,0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 146);
      ctx.lineTo(w, 146);
      ctx.moveTo(0, 326);
      ctx.lineTo(w, 326);
      ctx.stroke();
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#fb923c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 44px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, '探鱼 TANYU', cx, 204, 228);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 19px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'SIGNATURE GRILLED FISH', cx, 260, 228);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 17px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, '1F RAINFOREST • F337', cx, h - 41, 228);
      }
    } else if (variant === 'hla') {
      // Burgundy "HLA concept store" wrap (seg-05)
      ctx.fillStyle = '#6b1428';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(0, 146, w, 5);
      ctx.fillRect(0, 158, w, 2);
      ctx.fillRect(0, 348, w, 2);
      ctx.fillRect(0, 358, w, 5);
      for (const cx of [128, 384]) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 56px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'HLA', cx, 226, 220);
        ctx.fillStyle = '#fde68a';
        ctx.font = '700 18px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'CONCEPT STORE • 1F', cx, 290, 224);
      }
    } else {
      // Samsung Galaxy S25 Ultra wrap (LG Oval LG316A — verified 2025 directory)
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#070b17');
      grad.addColorStop(0.5, '#1e293b');
      grad.addColorStop(1, '#091527');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      for (const cx of [128, 384]) {
        // Subtle Galaxy AI luminous halo
        ctx.strokeStyle = 'rgba(56,189,248,0.28)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, 236, 92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 22px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'SAMSUNG', cx, 174, 220);
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 28px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'Galaxy S25 Ultra', cx, 232, 228);
        ctx.fillStyle = '#93c5fd';
        ctx.font = '700 18px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, '✦ Galaxy AI is here', cx, 280, 228);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 14px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, 'LG OVAL • LG316A', cx, 336, 220);
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 7. VERTICAL HANGING ATRIUM BANNERS (Photo 3 Treetop Adventure + Mall Events)
// ---------------------------------------------------------------------------
export function createAtriumBannerFidelityTexture(variant) {
  return cachedCanvasTex(`atr-bn:${variant}`, 256, 512, (ctx, w, h) => {
    if (variant === 'treetop-adventure') {
      // Exact match to Photo 3 (clip_00003.jpg)!
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e3a1e');
      grad.addColorStop(0.45, '#3b4d23');
      grad.addColorStop(1, '#261e14');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stylized diagonal climbing rope-net texture
      ctx.strokeStyle = 'rgba(214, 184, 124, 0.35)';
      ctx.lineWidth = 3;
      for (let i = -h; i < w + h; i += 28) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 180, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i + 180, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }

      // Top 1 Utama & Treetop Adventure header strip
      ctx.fillStyle = 'rgba(15, 23, 15, 0.78)';
      ctx.fillRect(0, 0, w, 102);
      ctx.fillStyle = '#a3e635';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 26px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'TREETOP', w / 2, 36, w - 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 20px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'ADVENTURE', w / 2, 68, w - 24);

      // White pill URL + headline
      ctx.fillStyle = '#ffffff';
      roundRect(ctx, 18, 174, w - 36, 30, 15);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'www.treetopadventure.my', w / 2, 189, w - 52);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 20px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'Rope Course Adventure', w / 2, 236, w - 24);
      fitFillText(ctx, 'for Kids to Explore', w / 2, 266, w - 24);

      // Circular white floorplan locator badge (exact photo 3 detail!)
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(82, 388, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(82, 362, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = '800 12px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'G FLOOR', 82, 384, 82);
      fitFillText(ctx, 'RAINFOREST', 82, 402, 82);

      // Bottom address bar
      ctx.fillStyle = 'rgba(0,0,0,0.74)';
      ctx.fillRect(0, h - 58, w, 58);
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'G363, GF Rainforest', w / 2, h - 36, w - 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 12px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 Utama Shopping Centre', w / 2, h - 16, w - 20);
    } else if (variant === 'secret-garden') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#064e3b');
      grad.addColorStop(0.55, '#047857');
      grad.addColorStop(1, '#022c22');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Decorative botanical leaf arcs
      ctx.strokeStyle = 'rgba(167,243,208,0.16)';
      ctx.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(w / 2, 270, 56 + i * 16, 110 + i * 12, 0.22, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 14px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA ROOFTOP', w / 2, 64, w - 40);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'THE SECRET', w / 2, 148, w - 36);
      fitFillText(ctx, 'GARDEN', w / 2, 190, w - 36);
      ctx.fillStyle = '#a7f3d0';
      ctx.font = '700 15px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, "SE ASIA'S LARGEST", w / 2, 260, w - 36);
      fitFillText(ctx, 'ROOFTOP GARDEN', w / 2, 286, w - 36);
      ctx.fillStyle = '#fbbf24';
      roundRect(ctx, 32, 358, w - 64, 48, 10);
      ctx.fill();
      ctx.fillStyle = '#022c22';
      ctx.font = '900 18px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'UPPER ROOF UR603A', w / 2, 382, w - 80);
    } else if (variant === 'windlab-1ue') {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(0.5, '#701a75');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Luminous wind-tunnel rings
      ctx.strokeStyle = 'rgba(56,189,248,0.18)';
      ctx.lineWidth = 3;
      for (const r of [42, 74, 106]) {
        ctx.beginPath();
        ctx.arc(w / 2, 210, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      ctx.fillStyle = '#e5b94c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 28px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA E', w / 2, 64, w - 32);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 28px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'WINDLAB', w / 2, 152, w - 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'INDOOR SKYDIVING • 2F', w / 2, 184, w - 32);
      ctx.fillStyle = '#f472b6';
      ctx.font = '900 26px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'FLOWRIDER', w / 2, 266, w - 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'SURF THE WAVES • LG', w / 2, 298, w - 32);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 20px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'DISTRICT K • PJPAC', w / 2, 386, w - 32);
    } else {
      // Treetop Adventure GF Rainforest green/yellow pricing banner (seg-06 01:28:03)
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 0, w, 96);
      ctx.fillStyle = '#14532d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'TREETOP', w / 2, 34, w - 24);
      ctx.font = '800 18px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'ADVENTURE', w / 2, 68, w - 24);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '20% OFF', w / 2, 168, w - 24);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 24px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'RM 132', w / 2, 212, w - 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '40% OFF', w / 2, 300, w - 24);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 24px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'RM 330', w / 2, 344, w - 24);
      ctx.fillStyle = '#dcfce7';
      ctx.font = '700 14px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'MONDAY TO FRIDAY', w / 2, 434, w - 24);
    }
  });
}

// ---------------------------------------------------------------------------
// 8. DIGITAL DIRECTORY TOTEM & PROMO STAND TEXTURES
// ---------------------------------------------------------------------------
export function createTotemScreenTexture(variant) {
  return cachedCanvasTex(`totem:${variant}`, 256, 448, (ctx, w, h) => {
    if (variant === 'onecard-dir') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, 58);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 20px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA DIRECTORY', w / 2, 29, w - 24);

      // Floor switcher pill strip
      const floorTags = ['LG', 'G', '1F', '2F', '3F', '4F', 'UR'];
      floorTags.forEach((ft, idx) => {
        const fx = 14 + idx * 33;
        ctx.fillStyle = idx === 2 ? '#eab308' : '#1e293b';
        roundRect(ctx, fx, 68, 29, 22, 5);
        ctx.fill();
        ctx.fillStyle = idx === 2 ? '#0f172a' : '#cbd5e1';
        ctx.font = '800 11px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, ft, fx + 14.5, 79, 25);
      });

      // Interactive map preview block with wing-colored schematic zones
      ctx.fillStyle = '#1e293b';
      roundRect(ctx, 16, 100, w - 32, 138, 10);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 114, 52, 44);
      ctx.strokeStyle = '#9b3b2e';
      ctx.strokeRect(86, 114, 62, 44);
      ctx.strokeStyle = '#10b981';
      ctx.strokeRect(154, 114, 72, 44);
      ctx.strokeStyle = '#a6ad32';
      ctx.strokeRect(28, 168, 198, 54);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(118, 136, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'TAP TO SEARCH STORES', w / 2, 195, w - 64);

      // Quick category pills
      const cats = [
        { t: 'DINING & CAFES', c: '#ea580c' },
        { t: 'FASHION & LUXE G', c: '#7c3aed' },
        { t: 'CINEMA & SPORTS', c: '#0284c7' },
        { t: '1PAY CAR PARK / MRT', c: '#15803d' }
      ];
      cats.forEach((ct, i) => {
        ctx.fillStyle = ct.c;
        roundRect(ctx, 18, 254 + i * 44, w - 36, 34, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 14px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, ct.t, w / 2, 271 + i * 44, w - 52);
      });
    } else if (variant === 'sports-play-poster') {
      // Exact match to seg-06 01:20:39 "SPORTS & PLAY" stand!
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0c4a6e');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#facc15';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 28px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'SPORTS & PLAY', w / 2, 54, w - 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 14px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA EXPERIENCE HUB', w / 2, 86, w - 24);
      const list = [
        'NEXTGEN THEME PARK',
        'ROLLERWA SKATING',
        'CAMP5 CLIMBING',
        'WINDLAB SKYDIVING',
        'FLOWRIDER SURFING',
        'ASCARO PADEL',
        'PADANG FUTSAL'
      ];
      list.forEach((item, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#f8fafc';
        ctx.font = '800 16px "Plus Jakarta Sans", "Inter", sans-serif';
        fitFillText(ctx, `• ${item}`, w / 2, 146 + i * 40, w - 28);
      });
    } else if (variant === 'secret-garden-trail') {
      // Exact match to seg-04 00:56:27 "The SECRET GARDEN Location Trail"!
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(14, 14, w - 28, h - 28);
      ctx.fillStyle = '#065f46';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'The SECRET', w / 2, 84, w - 44);
      fitFillText(ctx, 'GARDEN', w / 2, 116, w - 44);
      ctx.fillStyle = '#15803d';
      ctx.font = '700 15px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'Follow Our Location Trail', w / 2, 182, w - 44);
      fitFillText(ctx, "& Visit SE Asia's Largest", w / 2, 212, w - 44);
      fitFillText(ctx, 'Rooftop Garden', w / 2, 242, w - 44);
      ctx.fillStyle = '#064e3b';
      roundRect(ctx, 32, 312, w - 64, 52, 10);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = '900 18px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'UPPER ROOF UR603A', w / 2, 338, w - 80);
    } else {
      // Bright silver-framed Oval digital event/directory screen (photo 6!)
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e3a8a');
      grad.addColorStop(0.5, '#3b82f6');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 24px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA', w / 2, 54, w - 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 18px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'INTERACTIVE MAP', w / 2, 92, w - 28);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      roundRect(ctx, 20, 126, w - 40, 220, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      roundRect(ctx, 20, 126, w - 40, 220, 12);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = '800 20px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'SHARING HAPPINESS', w / 2, 206, w - 56);
      ctx.fillStyle = '#e0f2fe';
      ctx.font = '700 13px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'IT\'S ALL IN ONE', w / 2, 248, w - 56);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 14px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'Press [E] to Navigate', w / 2, 392, w - 32);
    }
  });
}

// ---------------------------------------------------------------------------
// 9. TOPPER CUBE FOR ONECARD TOTEMS (Gold "1 Utama" / Crimson "ONE CARD")
// ---------------------------------------------------------------------------
export function createOneCardCubeFaceTexture(side) {
  return cachedCanvasTex(`oc-cube:${side}`, 256, 256, (ctx, w, h) => {
    if (side === 'gold') {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#facc15');
      g.addColorStop(0.5, '#eab308');
      g.addColorStop(1, '#ca8a04');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);

      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 72px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1', w / 2, 86, w - 48);
      ctx.fillStyle = '#1c1917';
      ctx.font = '900 46px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'Utama', w / 2, 170, w - 40);
    } else {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#dc2626');
      g.addColorStop(0.5, '#b91c1c');
      g.addColorStop(1, '#991b1b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(253,224,71,0.45)';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 40px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'ONE CARD', w / 2, 102, w - 36);
      ctx.fillStyle = '#fde047';
      ctx.font = '800 30px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'privilege+', w / 2, 166, w - 40);
    }
  });
}

// ---------------------------------------------------------------------------
// 10. ARCHITECTURAL WALL PLAQUES (Hi-DPI 768x256: Rainforest, E-Street, 1st Ave, PJPAC, MRT)
// ---------------------------------------------------------------------------
export function createWallPlaqueTexture(variant) {
  return cachedCanvasTex(`wall-plq:${variant}`, 768, 256, (ctx, w, h) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (variant === 'rf-1f') {
      // Dark brown architectural plaque: "1st Floor Rainforest" (seg-04 00:51:51)
      ctx.fillStyle = '#3f2e24';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#a38b72';
      ctx.lineWidth = 8;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 54px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1st Floor Rainforest', w / 2, h / 2, w - 72);
    } else if (variant === 'estreet-1ue') {
      // White directional plaque with red/yellow accent corners (seg-04/05 01:04:15)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, 52, 52);
      ctx.fillRect(w - 52, h - 52, 52, 52);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(w - 52, 0, 52, 52);
      ctx.fillRect(0, h - 52, 52, 52);
      ctx.fillStyle = '#18181b';
      ctx.font = '900 48px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'THIS WAY TO E-STREET 1UE →', w / 2, h / 2, w - 128);
    } else if (variant === 'first-ave') {
      // White wall plaque "THIS WAY TO 1ST AVENUE →" (seg-01 00:15:48)
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#9b3b2e';
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#7c2228';
      ctx.font = '900 48px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'THIS WAY TO 1ST AVENUE →', w / 2, h / 2, w - 72);
    } else if (variant === 'pjpac-stack') {
      // Stacked black-and-gold PJPAC / Stage 1 / Nero Event Space (seg-02 00:22:39)
      ctx.fillStyle = '#111114';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e5b94c';
      ctx.fillRect(0, 84, w, 4);
      ctx.fillRect(0, 168, w, 4);
      ctx.textAlign = 'left';
      ctx.font = '800 40px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'PJPAC   ›', 48, 44, w - 96);
      fitFillText(ctx, 'STAGE 1 THEATRE   ›', 48, 128, w - 96);
      fitFillText(ctx, 'NERO EVENT SPACE   ›', 48, 212, w - 96);
    } else if (variant === 'water-police') {
      // Terracotta plaque "WATER REFILL STATION / AUXILIARY POLICE ->" (seg-08 01:52:27)
      ctx.fillStyle = '#9b3b2e';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#25262a';
      ctx.lineWidth = 8;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 40px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'WATER REFILL STATION →', w / 2, 84, w - 56);
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 40px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, 'AUXILIARY POLICE →', w / 2, 172, w - 56);
    } else {
      // Orange-gold "1 UTAMA SHOPPING CENTRE" MRT welcome mural header (seg-08 02:01:39)
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#ea580c');
      grad.addColorStop(0.5, '#eab308');
      grad.addColorStop(1, '#ea580c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 56px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, '1 UTAMA SHOPPING CENTRE', w / 2, 88, w - 56);
      ctx.fillStyle = '#1c1917';
      ctx.font = '800 32px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, "IT'S ALL IN ONE • WINDLAB • FLOWRIDER • 1PAY", w / 2, 176, w - 56);
    }
  });
}

// ---------------------------------------------------------------------------
// 11. 1F HIGHSTREET SLOPED TOUCHSCREEN LECTERN & CORRIDOR FIRE HOSE CABINET
// ---------------------------------------------------------------------------
export function createHighstreetLecternTexture() {
  return cachedCanvasTex('hs-lectern-ui', 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#b06275';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 17px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, '1F HIGHSTREET DIRECTORY', w / 2, 24, w - 16);

    // Stylized interactive floorplan schematic
    ctx.fillStyle = '#172033';
    roundRect(ctx, 14, 56, w - 28, 114, 6);
    ctx.fill();
    ctx.strokeStyle = '#e2c48c';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 70, w - 48, 86);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(w * 0.5, 112, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w * 0.5, 112, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 10px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'YOU ARE HERE • HIGHSTREET', w / 2, 142, w - 56);

    // Quick-tap pills
    const pills = ['STORES', 'DINING', 'RESTROOMS', 'PARKING'];
    pills.forEach((lbl, idx) => {
      const px = 14 + (idx % 2) * 116;
      const py = 182 + Math.floor(idx / 2) * 32;
      ctx.fillStyle = idx === 0 ? '#b06275' : '#334155';
      roundRect(ctx, px, py, 108, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 11px "Plus Jakarta Sans", "Inter", sans-serif';
      fitFillText(ctx, lbl, px + 54, py + 12, 96);
    });
  });
}

export function createFireHoseReelTexture() {
  return cachedCanvasTex('corridor-fhr', 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, w - 6, h - 6);

    // Signature Malaysian crimson Fire Hose Reel header band
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(10, 12, w - 20, 48);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 15px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'FIRE HOSE', w / 2, 28, w - 28);
    ctx.font = '800 13px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'REEL', w / 2, 46, w - 28);

    // Recessed door seam + red circular reel icon
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 70, w - 24, h - 84);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(w / 2, 146, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(w / 2, 146, 7, 0, Math.PI * 2);
    ctx.fill();

    // Recessed chrome handle slot
    ctx.fillStyle = '#374151';
    ctx.fillRect(w - 24, 134, 6, 28);
    ctx.fillStyle = '#991b1b';
    ctx.font = '700 10px "Plus Jakarta Sans", "Inter", sans-serif';
    fitFillText(ctx, 'BOMBA • KEEP CLEAR', w / 2, h - 24, w - 20);
  });
}
