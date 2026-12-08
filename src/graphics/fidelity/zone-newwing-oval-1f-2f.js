// Stage 3 Fidelity Graphics Module: New Wing & The Oval Atrium (1F & 2F)
// Photo-matched fascia, backwall, and kiosk sign painters from the 2025 1 Utama walkthrough (incl. vid-07).
// All text uses fitFillText + corrX aspect-ratio correction for crisp Hi-DPI signage with zero clipping/stretching.

import { fitFillText } from '../textFit.js';

function paintLotTag(ctx, w, h, lot, sub, lightBg = false) {
  ctx.save();
  ctx.font = '600 18px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = lightBg ? 'rgba(24,24,27,0.58)' : 'rgba(255,255,255,0.62)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fitFillText(ctx, lot || '', 26, 16, w * 0.28);
  if (sub) {
    ctx.textAlign = 'right';
    fitFillText(ctx, sub, w - 26, 16, w * 0.42);
  }
  ctx.restore();
}

export const brandStyleOverrides = [
  {
    match: (store) => store.lot === 'F319',
    brandKey: 'nw1f-decathlon',
    facadeType: 'sports-industrial',
    fasciaH: 1.48,
    bg: '#364095',
    fg: '#ffffff',
    accent: '#818cf8',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F320' || store.lot === 'S320',
    brandKey: 'nw-parkson-elite',
    facadeType: 'luxury-fashion',
    fasciaH: 1.56,
    bg: '#e8ecf2',
    fg: '#ffffff',
    accent: '#cbd5e1',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F330',
    brandKey: 'nw1f-sometime',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#f5efe6',
    fg: '#181512',
    accent: '#b4944e',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F331' || store.lot === 'F330-F331',
    brandKey: 'nw1f-padini',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#eab308',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F352' || store.lot === 'F352B',
    brandKey: 'nw1f-shakeshack',
    facadeType: 'modern-bistro',
    fasciaH: 1.32,
    bg: '#141716',
    fg: '#ffffff',
    accent: '#4ade80',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F352A',
    brandKey: 'nw1f-starbucks',
    facadeType: 'modern-bistro',
    fasciaH: 1.32,
    bg: '#1b241d',
    fg: '#ffffff',
    accent: '#4ade80',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F351',
    brandKey: 'nw1f-nandos',
    facadeType: 'modern-bistro',
    fasciaH: 1.34,
    bg: '#211915',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F353',
    brandKey: 'nw1f-lovisa',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#e2c275',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F342',
    brandKey: 'nw1f-bath-body-works',
    facadeType: 'luxury-fashion',
    fasciaH: 1.34,
    bg: '#2e4b8d',
    fg: '#ffffff',
    accent: '#93c5fd',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F343-F343A',
    brandKey: 'nw1f-victorias-secret',
    facadeType: 'luxury-fashion',
    fasciaH: 1.34,
    bg: '#0d0d10',
    fg: '#ffffff',
    accent: '#f472b6',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F348',
    brandKey: 'nw1f-swarovski',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    bg: '#d8d5dc',
    fg: '#ffffff',
    accent: '#f4c2d7',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F349-F350',
    brandKey: 'nw1f-xixili',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    bg: '#1c1f26',
    fg: '#ffffff',
    accent: '#f472b6',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F337-F338',
    brandKey: 'nw1f-tanyu',
    facadeType: 'modern-bistro',
    fasciaH: 1.36,
    bg: '#111316',
    fg: '#ffffff',
    accent: '#f97316',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F328',
    brandKey: 'nw1f-shu-uemura',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#ec4899',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F308-F309',
    brandKey: 'nw1f-mango',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#ebe7df',
    fg: '#18181b',
    accent: '#d6d0c4',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F311A',
    brandKey: 'nw1f-buttonscarves',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#f2f0ec',
    fg: '#27272a',
    accent: '#c9a66b',
    isLight: true
  },
  {
    match: (store) => store.lot === 'F311' || store.lot === 'F311B',
    brandKey: 'nw1f-dyson',
    facadeType: 'minimalist-tech',
    fasciaH: 1.30,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#a855f7',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S319',
    brandKey: 'nw2f-mrdiy',
    facadeType: 'open-market',
    fasciaH: 1.42,
    bg: '#111114',
    fg: '#facc15',
    accent: '#dc2626',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S333',
    brandKey: 'nw2f-popmart',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.46,
    bg: '#ec1878',
    fg: '#ffffff',
    accent: '#fde047',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S306-S307-S308' || store.lot === 'S306-S308',
    brandKey: 'nw2f-nike',
    facadeType: 'sports-industrial',
    fasciaH: 1.36,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S308A' || store.lot === 'S306A',
    brandKey: 'nw2f-bata',
    facadeType: 'luxury-fashion',
    fasciaH: 1.30,
    bg: '#f8fafc',
    fg: '#dc2626',
    accent: '#dc2626',
    isLight: true
  },
  {
    match: (store) => store.lot === 'S309-S310',
    brandKey: 'nw2f-machines',
    facadeType: 'minimalist-tech',
    fasciaH: 1.32,
    bg: '#1f2126',
    fg: '#ffffff',
    accent: '#e2e8f0',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S305A',
    brandKey: 'nw2f-jdsports',
    facadeType: 'sports-industrial',
    fasciaH: 1.38,
    bg: '#0f0f12',
    fg: '#ffffff',
    accent: '#d4e82b',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S305B',
    brandKey: 'nw2f-oppo',
    facadeType: 'minimalist-tech',
    fasciaH: 1.28,
    bg: '#e2e4cf',
    fg: '#ffffff',
    accent: '#a3b18a',
    isLight: true
  },
  {
    match: (store) => store.lot === 'S312',
    brandKey: 'nw2f-phovietz',
    facadeType: 'modern-bistro',
    fasciaH: 1.34,
    bg: '#e5cf48',
    fg: '#18181b',
    accent: '#ca8a04',
    isLight: true
  },
  {
    match: (store) => store.lot === 'S342',
    brandKey: 'nw2f-salomon',
    facadeType: 'sports-industrial',
    fasciaH: 1.28,
    bg: '#f4f4f5',
    fg: '#111114',
    accent: '#38bdf8',
    isLight: true
  },
  {
    match: (store) => store.lot === 'S345' || store.lot === 'S345A',
    brandKey: 'nw2f-puma',
    facadeType: 'sports-industrial',
    fasciaH: 1.32,
    bg: '#0d0d10',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S345B',
    brandKey: 'nw2f-daiso-japan',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.42,
    bg: '#c81d77',
    fg: '#ffffff',
    accent: '#f472b6',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S330C-S331',
    brandKey: 'nw2f-samsung-service',
    facadeType: 'minimalist-tech',
    fasciaH: 1.32,
    bg: '#0c1f4a',
    fg: '#ffffff',
    accent: '#38bdf8',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S335A',
    brandKey: 'nw2f-kaison',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    bg: '#9c856b',
    fg: '#ffffff',
    accent: '#e8dcc8',
    isLight: false
  },
  {
    match: (store) => store.lot === 'S330' || store.lot === 'S330A',
    brandKey: 'nw2f-toptoy',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.34,
    bg: '#38bdf8',
    fg: '#0f172a',
    accent: '#ec4899',
    isLight: true
  }
];

function paintHonorFascia(ctx, w, h, store, prof, ctxE, corrX = 1) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#0a2257');
  g.addColorStop(0.5, '#0f3885');
  g.addColorStop(1, '#081b44');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, h - 7, w, 7);
  const sx = Math.max(0.36, Math.min(1, corrX || 1));
  const draw = (c, fg) => {
    c.save();
    c.translate(w * 0.5, h * 0.50);
    c.scale(sx, 1);
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'H O N O R', 0, 0, Math.min((w / sx) * 0.84, 600));
    c.restore();
  };
  draw(ctx, '#ffffff');
  if (ctxE) {
    ctxE.fillStyle = 'rgba(14, 116, 214, 0.45)';
    ctxE.fillRect(0, 0, w, h);
    ctxE.fillStyle = '#38bdf8';
    ctxE.fillRect(0, h - 7, w, 7);
    draw(ctxE, '#ffffff');
  }
  paintLotTag(ctx, w, h, store?.lot || 'S331A-S332', 'MAGIC FLAGSHIP');
  return true;
}

function paintHonorBackwall(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0c275e');
  g.addColorStop(0.65, '#133a82');
  g.addColorStop(1, '#1e293b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, 0, w, 12);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'HONOR  •  MAGIC SERIES FLAGSHIP', w * 0.5, 48, w * 0.84);
  for (let i = 0; i < 4; i++) {
    const bx = 56 + i * 236;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(bx, 108, 198, 260);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, 108, 198, 260);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(bx + 24, 146, 150, 150);
  }
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(40, 396, w - 80, 96);
  return true;
}

function paintNikeFascia(ctx, w, h, store, prof, ctxE, corrX = 1) {
  ctx.fillStyle = '#111114';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(0, h - 5, w, 5);
  const sx = Math.max(0.38, Math.min(1, corrX || 1));
  const drawNike = (c, col) => {
    c.save();
    c.translate(w * 0.5, h * 0.52);
    c.scale(sx, 1);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-210, 14);
    c.quadraticCurveTo(-155, 48, -32, -26);
    c.quadraticCurveTo(-132, 16, -166, -2);
    c.closePath();
    c.fill();
    c.font = '900 92px "Inter", "Helvetica Neue", Arial, sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    fitFillText(c, 'NIKE', -10, 2, 260);
    c.restore();
  };
  drawNike(ctx, '#ffffff');
  if (ctxE) drawNike(ctxE, '#ffffff');
  paintLotTag(ctx, w, h, store?.lot || 'S306-S307-S308', 'FLAGSHIP');
  return true;
}

function paintNikeBackwall(ctx, w, h) {
  ctx.fillStyle = '#141418';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#27272a';
  ctx.fillRect(0, 0, w, 64);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px "Inter", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'NIKE  •  RUNNING  •  JORDAN  •  FOOTBALL', w * 0.5, 34, w * 0.86);
  for (let row = 0; row < 4; row++) {
    const sy = 120 + row * 86;
    ctx.fillStyle = 'rgba(255,245,220,0.92)';
    ctx.fillRect(48, sy, w - 96, 6);
    for (let sx = 68; sx < w - 88; sx += 82) {
      ctx.fillStyle = ((sx + row * 41) % 3 === 0) ? '#f8fafc' : ((sx + row) % 2 === 0 ? '#fb923c' : '#ef4444');
      ctx.fillRect(sx, sy - 24, 48, 20);
    }
  }
  return true;
}

function paintBataFascia(ctx, w, h, store, prof, ctxE, corrX = 1) {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, h - 7, w, 7);
  const sx = Math.max(0.38, Math.min(1, corrX || 1));
  const draw = (c, col) => {
    c.save();
    c.translate(w * 0.5, h * 0.50);
    c.scale(sx, 1);
    c.fillStyle = col;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'italic 900 92px "Georgia", serif';
    fitFillText(c, 'Bata', 0, 0, Math.min((w / sx) * 0.82, 420));
    c.restore();
  };
  draw(ctx, '#dc2626');
  if (ctxE) draw(ctxE, '#ef4444');
  paintLotTag(ctx, w, h, store?.lot || 'S308A', 'FOOTWEAR', true);
  return true;
}

export const fasciaPainters = {
  // 1F DECATHLON (F319): 2024-2025 cobalt-indigo rebrand with white orbit-swoosh icon + bold DECATHLON
  F319(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#2e3682');
    grad.addColorStop(0.5, '#364095');
    grad.addColorStop(1, '#2b3378');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    for (let x = w * 0.16; x < w; x += w * 0.16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const drawLogo = (c, fill) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = fill;
      c.strokeStyle = fill;
      const ox = -290;
      c.lineWidth = 10;
      c.beginPath();
      c.arc(ox, 0, 34, Math.PI * 0.18, Math.PI * 1.82);
      c.stroke();
      c.beginPath();
      c.moveTo(ox - 16, 12);
      c.quadraticCurveTo(ox + 2, -24, ox + 28, 10);
      c.stroke();

      c.font = '900 90px "Inter", "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      fitFillText(c, 'DECATHLON', ox + 56, 4, 540);
      c.restore();
    };

    drawLogo(ctx, '#ffffff');
    if (ctxE) drawLogo(ctxE, '#e0e7ff');
    paintLotTag(ctx, w, h, 'F319', 'KEDAI BARANGAN SUKAN');
    return true;
  },

  // 1F & 2F PARKSON ELITE (F320 / S320): Brushed silver-white horizontal metal rails + aspect-corrected crisp PARKSON Elite 百盛!
  'nw-parkson-elite'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#eef1f6');
    grad.addColorStop(0.5, '#dfe4ec');
    grad.addColorStop(1, '#cfd6e0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(100,116,139,0.28)';
    ctx.fillRect(0, h * 0.36, w, 5);
    ctx.fillRect(0, h * 0.64, w, 5);

    for (const bx of [0, w - 92]) {
      ctx.fillStyle = '#d4dae3';
      ctx.fillRect(bx, 0, 92, h);
      for (let gx = bx + 10; gx < bx + 86; gx += 18) {
        for (let gy = 14; gy < h - 10; gy += 22) {
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.fillRect(gx, gy, 5, 5);
          if (ctxE) {
            ctxE.fillStyle = 'rgba(240,248,255,0.85)';
            ctxE.fillRect(gx, gy, 5, 5);
          }
        }
      }
    }

    const sx = Math.max(0.32, Math.min(1, corrX || 1));
    const drawTitle = (c, color, shadow) => {
      c.save();
      c.translate(w * 0.5, 0);
      c.scale(sx, 1);
      c.fillStyle = color;
      if (shadow) {
        c.shadowColor = 'rgba(15,23,42,0.38)';
        c.shadowBlur = 10;
        c.shadowOffsetY = 3;
      }
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.font = '600 96px "Didot", "Bodoni MT", "Times New Roman", serif';
      fitFillText(c, 'PARKSON', -220, h * 0.52, 460);
      c.font = 'italic 400 78px "Georgia", "Times New Roman", serif';
      fitFillText(c, 'Elite', 135, h * 0.52, 180);
      c.font = '600 84px "Noto Serif SC", "Songti SC", serif';
      fitFillText(c, '百盛', 345, h * 0.52, 200);
      c.restore();
    };

    drawTitle(ctx, '#1e293b', true);
    if (ctxE) drawTitle(ctxE, 'rgba(255,255,255,0.45)', false);
    const deptTag = store?.lot === 'F320' ? "KIDS & MEN'S WEAR" : 'TOYS & HOMES';
    paintLotTag(ctx, w, h, store?.lot || 'F320', deptTag, true);
    return true;
  },

  // 1F SOMETIME (F330): Minimalist warm-ivory leather boutique fascia
  F330(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b4944e';
    ctx.fillRect(0, h - 5, w, 5);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '400 78px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'sometime', 0, 0, Math.min((w / sx) * 0.82, 480));
      c.restore();
    };
    draw(ctx, '#181512');
    paintLotTag(ctx, w, h, 'F330', 'DESIGNER HANDBAGS', true);
    return true;
  },

  // 1F PADINI CONCEPT STORE (F331): Matte jet-black + warm champagne-gold serif PADINI
  F331(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(212,175,55,0.55)';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, mainCol, goldCol) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = goldCol;
      c.font = '700 84px "Times New Roman", Georgia, serif';
      fitFillText(c, 'PADINI', 0, -14, 480);
      c.fillStyle = mainCol;
      c.font = '500 28px "Inter", Arial, sans-serif';
      fitFillText(c, 'CONCEPT STORE', 0, 42, 420);
      c.restore();
    };
    draw(ctx, '#ffffff', '#f3d58d');
    if (ctxE) draw(ctxE, '#e5e7eb', '#fde68a');
    paintLotTag(ctx, w, h, 'F331', 'BUTIK PAKAIAN');
    return true;
  },

  // 1F SHAKE SHACK (F352): Matte charcoal-black + glowing neon green burger icon + crisp white SHAKE SHACK
  F352(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#141716';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, white, green) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      const bx = -245;
      c.strokeStyle = green;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(bx, -8, 22, Math.PI, 0);
      c.stroke();
      c.fillStyle = green;
      c.fillRect(bx - 24, -2, 48, 6);
      c.fillRect(bx - 22, 10, 44, 7);

      c.fillStyle = white;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '800 66px "Inter", Arial, sans-serif';
      fitFillText(c, 'SHAKE SHACK', bx + 42, 2, 450);
      c.restore();
    };
    draw(ctx, '#ffffff', '#4ade80');
    if (ctxE) draw(ctxE, '#e5e7eb', '#4ade80');
    paintLotTag(ctx, w, h, 'F352', 'BURGERS & SHAKES');
    return true;
  },

  // 1F STARBUCKS (F352A): Warm light-oak horizontal timber slats + green Siren roundel + white STARBUCKS
  F352A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#8b6844';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(34,20,8,0.24)';
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 4);

    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, white, green, drawCircle) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      if (drawCircle) {
        c.fillStyle = green;
        c.beginPath();
        c.arc(-220, 0, 44, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = white;
        c.lineWidth = 4;
        c.stroke();
      }
      c.fillStyle = white;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '800 66px "Inter", Arial, sans-serif';
      fitFillText(c, 'STARBUCKS', -154, 2, 410);
      c.restore();
    };
    draw(ctx, '#ffffff', '#00704a', true);
    if (ctxE) draw(ctxE, '#e5e7eb', '#22c55e', false);
    paintLotTag(ctx, w, h, 'F352A', 'ESPRESSO LOUNGE');
    return true;
  },

  // 1F NANDO'S (F351): Warm charcoal-timber + fiery red Barci accent + Nando's
  F351(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#211915';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, h - 8, w, 8);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, white, red) => {
      c.save();
      c.translate(w * 0.5, h * 0.48);
      c.scale(sx, 1);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = white;
      c.font = '800 84px "Georgia", "Times New Roman", serif';
      fitFillText(c, "Nando's", 0, -6, 460);
      c.fillStyle = red;
      c.font = '700 24px "Inter", Arial, sans-serif';
      fitFillText(c, 'FLAME-GRILLED PERi-PERi CHICKEN', 0, 44, 480);
      c.restore();
    };
    draw(ctx, '#ffffff', '#f87171');
    if (ctxE) draw(ctxE, '#ffffff', '#ef4444');
    paintLotTag(ctx, w, h, 'F351', 'RESTORAN');
    return true;
  },

  // 1F LOVISA (F353): Matte jet-black + champagne-gold elegant serif Lovisa
  F353(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e2c275';
    ctx.fillRect(0, h - 5, w, 5);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 90px "Didot", "Georgia", serif';
      fitFillText(c, 'Lovisa', 0, 0, Math.min((w / sx) * 0.80, 460));
      c.restore();
    };
    draw(ctx, '#f8fafc');
    if (ctxE) draw(ctxE, '#fef3c7');
    paintLotTag(ctx, w, h, 'F353', 'FASHION JEWELLERY');
    return true;
  },

  // 1F XIXILI (F349-F350): Glossy charcoal-slate + soft blush-pink XIXILI
  'F349-F350'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#242832');
    g.addColorStop(1, '#15181f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(0, h - 5, w, 5);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 84px "Didot", "Georgia", serif';
      fitFillText(c, 'X I X I L I', 0, 0, Math.min((w / sx) * 0.82, 520));
      c.restore();
    };
    draw(ctx, '#fce7f3');
    if (ctxE) draw(ctxE, '#fbcfe8');
    paintLotTag(ctx, w, h, 'F349-F350', 'DESIGNER LINGERIE');
    return true;
  },

  // 1F VICTORIA'S SECRET (F343-F343A): Glossy jet-black portal + blush-pink classic serif
  'F343-F343A'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0d0d10';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 74px "Didot", "Times New Roman", serif';
      fitFillText(c, "VICTORIA'S SECRET", 0, 0, Math.min((w / sx) * 0.86, 680));
      c.restore();
    };
    draw(ctx, '#fce7f3');
    if (ctxE) draw(ctxE, '#fbcfe8');
    paintLotTag(ctx, w, h, 'F343-F343A', 'BEAUTY & LINGERIE');
    return true;
  },

  // 1F BATH & BODY WORKS (F342): Iconic blue-and-white gingham checkered plaid!
  F342(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const cell = 32;
    for (let x = 0; x < w; x += cell * 2) {
      ctx.fillStyle = 'rgba(46, 75, 141, 0.35)';
      ctx.fillRect(x, 0, cell, h);
    }
    for (let y = 0; y < h; y += cell * 2) {
      ctx.fillStyle = 'rgba(46, 75, 141, 0.35)';
      ctx.fillRect(0, y, w, cell);
    }
    const px = w * 0.16;
    const py = h * 0.20;
    const pw = w * 0.68;
    const ph = h * 0.60;
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(px - 6, py - 6, pw + 12, ph + 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px, py, pw, ph);

    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const drawTitle = (c) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = '#1e3a8a';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 66px "Georgia", "Times New Roman", serif';
      fitFillText(c, 'Bath & Body Works', 0, 0, Math.min((pw / sx) * 0.90, 560));
      c.restore();
    };
    drawTitle(ctx);
    if (ctxE) {
      ctxE.fillStyle = '#dbeafe';
      ctxE.fillRect(px + 4, py + 4, pw - 8, ph - 8);
      drawTitle(ctxE);
    }
    return true;
  },

  // 1F TANYU GRILLED FISH 探鱼 (F337-F338): Matte jet-black + glowing white TANYU 探魚 + fiery orange bottom LED bar
  'F337-F338'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#111316';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 14, w, 14);
    if (ctxE) {
      ctxE.fillStyle = '#fb923c';
      ctxE.fillRect(0, h - 14, w, 14);
    }

    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, white, orange) => {
      c.save();
      c.translate(w * 0.5, h * 0.48);
      c.scale(sx, 1);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = white;
      c.font = '800 84px "Inter", Arial, sans-serif';
      fitFillText(c, 'TAN YU   探魚', 0, -10, 560);
      c.fillStyle = orange;
      c.font = '600 24px "Inter", Arial, sans-serif';
      fitFillText(c, 'CHONGQING CHARCOAL GRILLED FISH  •  脆皮烤鱼', 0, 48, 560);
      c.restore();
    };
    draw(ctx, '#ffffff', '#fb923c');
    if (ctxE) draw(ctxE, '#ffffff', '#f97316');
    paintLotTag(ctx, w, h, 'F337-F338', 'RESTORAN');
    return true;
  },

  // 1F SWAROVSKI (F348): Sparkling crystal-glitter metallic fascia + white SWAROVSKI
  F348(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c8c5cf');
    grad.addColorStop(0.5, '#e2dfe8');
    grad.addColorStop(1, '#bbb7c4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 95; i++) {
      const sxp = ((i * 73) % (w - 20)) + 10;
      const syp = ((i * 41) % (h - 20)) + 10;
      const r = 2 + (i % 3);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(244,194,215,0.6)';
      ctx.fillRect(sxp, syp, r, r);
      if (ctxE && i % 3 === 0) {
        ctxE.fillStyle = 'rgba(255,255,255,0.55)';
        ctxE.fillRect(sxp, syp, r, r);
      }
    }

    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 84px "Didot", "Times New Roman", serif';
      fitFillText(c, 'S W A R O V S K I', 0, 0, Math.min((w / sx) * 0.84, 640));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'F348', 'CRYSTAL SALON', true);
    return true;
  },

  // 1F BUTTONSCARVES (F311A): Ivory minimalist modest couture fascia
  F311A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#f2f0ec';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c9a66b';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(w * 0.5, h * 0.52);
    ctx.scale(sx, 1);
    ctx.fillStyle = '#27272a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 66px "Georgia", serif';
    fitFillText(ctx, 'buttonscarves', 0, 0, Math.min((w / sx) * 0.84, 480));
    ctx.restore();
    paintLotTag(ctx, w, h, 'F311A', 'COUTURE SCARVES', true);
    return true;
  },

  // 1F DYSON (F311): Jet-black minimalist demo lab + violet LED base + glowing white dyson
  F311(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0e0e10';
    ctx.fillRect(0, 0, w, h);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const drawDyson = (c, col, glow) => {
      c.save();
      c.fillStyle = glow;
      c.fillRect(0, h - 10, w, 10);
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 92px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'dyson', 0, 0, Math.min((w / sx) * 0.82, 440));
      c.restore();
    };
    drawDyson(ctx, '#ffffff', '#a855f7');
    if (ctxE) drawDyson(ctxE, '#ffffff', '#a855f7');
    paintLotTag(ctx, w, h, 'F311', 'DEMO LAB');
    return true;
  },

  // 1F SHU UEMURA (F328): Glossy jet-black + white lowercase shu uemura + hot-pink neon tokyo tag
  F328(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0e0e11';
    ctx.fillRect(0, 0, w, h);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, white, pink) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = white;
      c.font = '500 80px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'shu uemura', 0, -8, 520);
      c.fillStyle = pink;
      c.font = '600 24px "Inter", Arial, sans-serif';
      fitFillText(c, 'tokyo makeup atelier', 0, 44, 420);
      c.restore();
    };
    draw(ctx, '#ffffff', '#f472b6');
    if (ctxE) draw(ctxE, '#ffffff', '#ec4899');
    paintLotTag(ctx, w, h, 'F328', 'ATELIER');
    return true;
  },

  // 2F POP MART (S333): Vivid hot-pink #ec1878 with tonal pink heart/star graphics + glowing white POP MART (corrX-aware!)
  S333(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#e1136e');
    grad.addColorStop(0.5, '#ec1878');
    grad.addColorStop(1, '#db126a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let x = 60; x < w; x += 140) {
      ctx.beginPath();
      ctx.arc(x, (x % 280 === 60) ? 44 : h - 44, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.53);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 100px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'POP MART', 0, 0, Math.min((w / sx) * 0.84, 680));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(236, 24, 120, 0.44)';
      ctxE.fillRect(0, 0, w, h);
      draw(ctxE, '#ffffff');
    }
    paintLotTag(ctx, w, h, 'S333', 'DESIGNER TOYS');
    return true;
  },

  // 2F MR. D.I.Y. (S319): Matte jet-black fascia + bold glowing yellow MR.D.I.Y. + red hammer icon (corrX-aware!)
  S319(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, yellow, red) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = red;
      c.fillRect(-310, -44, 68, 22);
      c.fillRect(-284, -22, 18, 52);
      c.fillStyle = yellow;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '900 94px "Inter", "Arial Black", sans-serif';
      fitFillText(c, 'MR.D.I.Y.', -218, 0, 520);
      c.restore();
    };
    draw(ctx, '#facc15', '#dc2626');
    if (ctxE) draw(ctxE, '#fde047', '#ef4444');
    paintLotTag(ctx, w, h, 'S319', 'ALWAYS LOW PRICES');
    return true;
  },

  // 1F Oval North BREO (F338A)
  F338A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1e2430');
    g.addColorStop(1, '#11151d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 5, w, 5);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 98px "Jost", "Inter", "Helvetica Neue", sans-serif';
      fitFillText(c, 'breo', 0, 0, Math.min((w / sx) * 0.80, 520));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctxE.fillRect(0, h - 5, w, 5);
      draw(ctxE, '#f0f9ff');
    }
    paintLotTag(ctx, w, h, 'F338A', 'SMART MASSAGERS');
    return true;
  },

  // 1F Oval North SELECTIV' (F339A)
  F339A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#191620');
    g.addColorStop(1, '#0e0c12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, h - 5, w, 5);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 76px "Playfair Display", Georgia, serif';
      fitFillText(c, "S E L E C T I V '", 0, 0, Math.min((w / sx) * 0.84, 620));
      c.restore();
    };
    draw(ctx, '#fef9e7');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(212, 175, 55, 0.45)';
      ctxE.fillRect(0, h - 5, w, 5);
      draw(ctxE, '#ffffff');
    }
    paintLotTag(ctx, w, h, 'F339A', 'FINE PERFUMERY');
    return true;
  },

  // 2F Oval North HONOR (S331A-S332 & S332)
  S332: paintHonorFascia,
  'S331A-S332': paintHonorFascia,

  // 2F Oval North REMAX (S332A)
  S332A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#131d33');
    g.addColorStop(1, '#090f1d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 84px "Montserrat", "Inter", sans-serif';
      fitFillText(c, 'REMAX', 0, 0, Math.min((w / sx) * 0.82, 540));
      c.restore();
    };
    draw(ctx, '#e0f2fe');
    if (ctxE) {
      ctxE.fillStyle = '#38bdf8';
      ctxE.fillRect(0, h - 6, w, 6);
      draw(ctxE, '#67e8f9');
    }
    paintLotTag(ctx, w, h, 'S332A', 'MOBILE TECH & AUDIO');
    return true;
  },

  // 2F NIKE (S306-S307-S308 & S306-S308)
  'S306-S308': paintNikeFascia,
  'S306-S307-S308': paintNikeFascia,

  // 2F BATA (S308A & S306A)
  S306A: paintBataFascia,
  S308A: paintBataFascia,

  // 2F MACHINES (S309-S310): Dark charcoal fascia with glowing white lowercase machines
  'S309-S310'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#1f2126';
    ctx.fillRect(0, 0, w, h);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 88px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'machines', -60, 0, 440);
      c.font = '500 22px "Inter", Arial, sans-serif';
      c.fillStyle = 'rgba(226,232,240,0.82)';
      fitFillText(c, 'Apple Premium Partner', 235, 8, 220);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S309-S310', 'AUTHORIZED RESELLER');
    return true;
  },

  // 2F JD SPORTS (S305A): Black glass portal + neon lime-yellow #d4e82b header stripe + white JD
  S305A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0f0f12';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4e82b';
    ctx.fillRect(0, h - 30, w, 22);
    if (ctxE) {
      ctxE.fillStyle = '#d4e82b';
      ctxE.fillRect(0, h - 30, w, 22);
    }
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.44);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 90px "Inter", "Arial Black", sans-serif';
      fitFillText(c, 'JD', -200, 0, 180);
      c.font = '800 46px "Inter", Arial, sans-serif';
      fitFillText(c, 'KING OF TRAINERS', 110, 2, 420);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S305A', 'JDSPORTS.MY');
    return true;
  },

  // 2F OPPO (S305B): Pale sage-cream matte wall + flush glowing white lowercase oppo
  S305B(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#e2e4cf';
    ctx.fillRect(0, 0, w, h);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 96px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'oppo', 0, 0, Math.min((w / sx) * 0.80, 440));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S305B', 'FLAGSHIP STORE', true);
    return true;
  },

  // 2F PHỞ VIETZ (S312): Bright mustard-yellow colonial arch frame with crisp black ornamental border
  S312(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#e5cf48';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 16, w - 36, h - 32);
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 28, w - 60, h - 56);

    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(w * 0.5, h * 0.52);
    ctx.scale(sx, 1);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 84px "Georgia", "Times New Roman", serif';
    fitFillText(ctx, 'PHỞ VIETZ', 0, 0, Math.min((w / sx) * 0.80, 520));
    ctx.restore();
    if (ctxE) {
      ctxE.fillStyle = 'rgba(229, 207, 72, 0.28)';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  // 2F SALOMON (S342): Crisp white minimalist gallery + bold black SALOMON
  S342(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(w * 0.5, h * 0.52);
    ctx.scale(sx, 1);
    ctx.fillStyle = '#111114';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 86px "Inter", "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'S A L O M O N', 0, 0, Math.min((w / sx) * 0.84, 560));
    ctx.restore();
    paintLotTag(ctx, w, h, 'S342', 'TRAIL RUNNING', true);
    return true;
  },

  // 2F PUMA (S345): Matte jet-black + bold white PUMA + crimson racing stripe
  S345(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0d0d10';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, h - 7, w, 7);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 94px "Inter", "Arial Black", sans-serif';
      fitFillText(c, 'PUMA', 0, 0, Math.min((w / sx) * 0.80, 440));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S345', 'SPORTSWEAR');
    return true;
  },

  // 2F DAISO JAPAN (S345B — vid-07 verified): Glossy magenta-plum portal + glowing white DAISO JAPAN + 3 stacked white upward chevrons!
  S345B(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#b5176b');
    grad.addColorStop(0.5, '#c81d77');
    grad.addColorStop(1, '#9d145c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      // 3 stacked white upward chevrons emblem on left
      c.strokeStyle = col;
      c.lineWidth = 9;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      for (let i = 0; i < 3; i++) {
        const cy = -24 + i * 24;
        c.beginPath();
        c.moveTo(-250, cy + 12);
        c.lineTo(-222, cy - 8);
        c.lineTo(-194, cy + 12);
        c.stroke();
      }
      c.fillStyle = col;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = '900 76px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'DAISO JAPAN', -170, 2, 460);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(200, 29, 119, 0.36)';
      ctxE.fillRect(0, 0, w, h);
      draw(ctxE, '#ffffff');
    }
    paintLotTag(ctx, w, h, 'S345B', 'JAPANESE LIVING');
    return true;
  },

  // 2F SAMSUNG SERVICE CENTRE (S330C-S331): Deep Samsung blue-navy + glowing white SAMSUNG
  'S330C-S331'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#0c1f4a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.48);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 76px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'SAMSUNG', 0, -10, 440);
      c.font = '600 24px "Inter", Arial, sans-serif';
      fitFillText(c, 'SERVICE CENTRE', 0, 42, 420);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#e0f2fe');
    paintLotTag(ctx, w, h, 'S330C-S331', 'GALAXY CARE');
    return true;
  },

  // 2F KAISON (S335A): Warm taupe-oak woodgrain fascia + crisp white KAISON
  S335A(ctx, w, h, store, prof, ctxE, corrX = 1) {
    ctx.fillStyle = '#9c856b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(42,30,18,0.16)';
    for (let y = 0; y < h; y += 14) ctx.fillRect(0, y, w, 3);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 84px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'K A I S O N', 0, 0, Math.min((w / sx) * 0.82, 540));
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#fef9e7');
    paintLotTag(ctx, w, h, 'S335A', 'HOME & FLORALS');
    return true;
  },

  // 2F TOP TOY (S330): Vibrant sky-cyan + hot-pink trendy blind-box marquee
  S330(ctx, w, h, store, prof, ctxE, corrX = 1) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(1, '#7dd3fc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h - 10, w, 10);
    const sx = Math.max(0.38, Math.min(1, corrX || 1));
    const draw = (c, col) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 86px "Inter", "Arial Black", sans-serif';
      fitFillText(c, 'TOP TOY', 0, 0, Math.min((w / sx) * 0.82, 460));
      c.restore();
    };
    draw(ctx, '#0f172a');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S330', 'BLIND BOXES', true);
    return true;
  }
};

export const backwallPainters = {
  // 1F DECATHLON interior backwall: dark industrial ceiling + cobalt signage + bike/camping gear racks
  F319(ctx, w, h) {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = '#364095';
    ctx.fillRect(0, 92, w, 42);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    fitFillText(ctx, 'CYCLING   •   CAMPING & HIKING   •   RUNNING   •   FITNESS   •   WATER SPORTS', w * 0.5, 120, w * 0.84);

    for (let x = 44; x < w - 44; x += 120) {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(x, 154, 96, 330);
      ctx.fillStyle = '#334155';
      for (let sy = 186; sy < 460; sy += 58) {
        ctx.fillRect(x + 8, sy, 80, 10);
      }
      ctx.fillStyle = (x % 240 === 44) ? '#3b82f6' : '#f97316';
      ctx.fillRect(x + 14, 198, 28, 36);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(x + 52, 256, 26, 36);
    }
    return true;
  },

  // 2F HONOR interior backwall (S331A-S332 & S332)
  S332: paintHonorBackwall,
  'S331A-S332': paintHonorBackwall,

  // 2F REMAX interior backwall (S332A)
  S332A(ctx, w, h) {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 72, w, 6);
    ctx.fillStyle = '#67e8f9';
    ctx.font = '800 32px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'REMAX  •  AUDIO  •  POWER  •  SMART TECH', w * 0.5, 38, w * 0.84);
    for (let col = 0; col < 6; col++) {
      const bx = 42 + col * 158;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 102, 138, 274);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 102, 138, 274);
      for (let r = 0; r < 4; r++) {
        ctx.fillStyle = r % 2 === 0 ? '#0284c7' : '#334155';
        ctx.fillRect(bx + 16, 122 + r * 62, 106, 36);
      }
    }
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(40, 396, w - 80, 96);
    return true;
  },

  // 2F POP MART interior backwall: bright white + glowing yellow blind-box wall shelves
  S333(ctx, w, h) {
    ctx.fillStyle = '#fff5f8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec1878';
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(40, 390, w - 80, 110);

    const palette = ['#f472b6', '#60a5fa', '#facc15', '#a78bfa', '#34d399', '#fb923c'];
    for (let col = 0; col < 8; col++) {
      const bx = 46 + col * 118;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx, 98, 102, 276);
      ctx.strokeStyle = '#fbcfe8';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, 98, 102, 276);
      for (let row = 0; row < 4; row++) {
        const by = 114 + row * 64;
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(bx + 6, by + 44, 90, 6);
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = palette[(col + row + k) % palette.length];
          ctx.fillRect(bx + 12 + k * 28, by + 8, 22, 34);
        }
      }
    }
    return true;
  },

  // 2F DAISO JAPAN interior backwall (S345B): bright white shelving bays + magenta-plum header + colorful Japanese value goods
  S345B(ctx, w, h) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c81d77';
    ctx.fillRect(0, 0, w, 76);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'DAISO JAPAN  •  HOMEWARE  •  STATIONERY  •  SNACKS', w * 0.5, 38, w * 0.86);
    const items = ['#f472b6', '#38bdf8', '#facc15', '#34d399', '#fb923c', '#a78bfa'];
    for (let col = 0; col < 6; col++) {
      const bx = 42 + col * 158;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx, 100, 138, 340);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 100, 138, 340);
      for (let row = 0; row < 4; row++) {
        const sy = 154 + row * 72;
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(bx + 8, sy, 122, 6);
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = items[(col + row + k) % items.length];
          ctx.fillRect(bx + 14 + k * 38, sy - 38, 28, 36);
        }
      }
    }
    return true;
  },

  // 2F NIKE backwall (S306-S307-S308 & S306-S308)
  'S306-S308': paintNikeBackwall,
  'S306-S307-S308': paintNikeBackwall,

  // 2F MACHINES backwall: bright minimalist white Apple showroom w/ product bays & iPhone/Mac posters
  'S309-S310'(ctx, w, h) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(w * 0.34, 96, w * 0.32, 230);
    const g = ctx.createLinearGradient(w * 0.34, 96, w * 0.66, 326);
    g.addColorStop(0, '#38bdf8');
    g.addColorStop(0.5, '#818cf8');
    g.addColorStop(1, '#f472b6');
    ctx.fillStyle = g;
    ctx.fillRect(w * 0.36, 112, w * 0.28, 198);

    for (const startX of [48, w * 0.72]) {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          ctx.fillStyle = ['#e2e8f0', '#cbd5e1', '#bae6fd', '#fde68a'][(r + c) % 4];
          ctx.fillRect(startX + c * 56, 110 + r * 72, 42, 54);
        }
      }
    }
    return true;
  },

  // 1F BATH & BODY WORKS backwall: blue gingham trim + colorful candle & mist wall shelves
  F342(ctx, w, h) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2e4b8d';
    ctx.fillRect(0, 0, w, 64);
    const cols = ['#f472b6', '#60a5fa', '#fbbf24', '#34d399', '#c084fc', '#fb7185'];
    for (let r = 0; r < 5; r++) {
      const y = 104 + r * 74;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(42, y + 48, w - 84, 8);
      for (let x = 60; x < w - 80; x += 48) {
        ctx.fillStyle = cols[(r * 3 + x) % cols.length];
        ctx.fillRect(x, y + 10, 30, 38);
      }
    }
    return true;
  }
};

export const kioskSignPainters = {
  'k-havaianas'(ctx, w, h) {
    ctx.fillStyle = '#d84315';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 800 50px "Georgia", serif';
    fitFillText(ctx, 'havaianas', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 15px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'ORIGINAL BRAZILIAN FLIP-FLOPS  •  LOT FK1A', w * 0.5, h * 0.78, w * 0.86);
    return true;
  },

  'k-aveda-1f'(ctx, w, h) {
    ctx.fillStyle = '#3b2a20';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 44px "Georgia", serif';
    fitFillText(ctx, 'A V E D A', w * 0.5, h * 0.42, w * 0.84);
    ctx.font = '500 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#d6d3d1';
    fitFillText(ctx, 'LOT FK3C  •  BOTANICAL HAIR & SKIN', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-nateskin-1f'(ctx, w, h) {
    ctx.fillStyle = '#e9e19f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#25368b';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 46px "Inter", Arial, sans-serif';
    fitFillText(ctx, '✦ LUMI', w * 0.5, h * 0.42, w * 0.84);
    ctx.font = '600 16px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#334155';
    fitFillText(ctx, 'RADIANT SKINCARE  •  LOT FK3A', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-juiceworks-1f'(ctx, w, h) {
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 42px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'JUICE WORKS', w * 0.5, h * 0.42, w * 0.86);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'FRESH SMOOTHIES & JUICES  •  LOT FK3B', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-tlj-1f'(ctx, w, h) {
    ctx.fillStyle = '#1f4e3d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e6c98a';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 36px "Georgia", serif';
    fitFillText(ctx, 'TOUS les JOURS', w * 0.5, h * 0.42, w * 0.86);
    ctx.fillStyle = '#e6c98a';
    ctx.font = '600 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'BAKERY & CAFÉ  •  LOT FK3', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-although-1f'(ctx, w, h) {
    ctx.fillStyle = '#374151';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 34px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'ALTHOUGH', w * 0.5, h * 0.40, w * 0.84);
    ctx.fillStyle = '#f9a8d4';
    ctx.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'PATISSERIE  •  1F HIGHSTREET', w * 0.5, h * 0.74, w * 0.84);
    return true;
  },

  'k-chatime-2f'(ctx, w, h) {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#4c1d95');
    g.addColorStop(0.5, '#6d28d9');
    g.addColorStop(1, '#4c1d95');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 46px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'Chatime', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#e9d5ff';
    ctx.font = '600 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'BUBBLE TEA BAR  •  2F HIGHSTREET', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-nateskin-2f'(ctx, w, h) {
    ctx.fillStyle = '#25368b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#93c5fd';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'Nateskin.', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'PERSONAL CARE  •  LOT SK9C', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-karafu-2f'(ctx, w, h) {
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'KARAFU', w * 0.5, h * 0.40, w * 0.84);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'KEDAI CENDERAMATA  •  PLUSHIES & GIFTS', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-myeureka-2f'(ctx, w, h) {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, h - 12, w, 12);
    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'myEUREKA', w * 0.5, h * 0.40, w * 0.84);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'GOURMET POPCORN SNACK BAR  •  2F', w * 0.5, h * 0.74, w * 0.86);
    return true;
  }
};
