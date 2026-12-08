// ============================================================================
// FIDELITY GRAPHICS MODULE — OLD WING 1F, 2F & 3F (zone-oldwing-1f-3f)
// Photo-matched fascia, backwall & kiosk canvas painters (2025 video l3GO3u6Keaw)
// ============================================================================

const isOldWing1Fto3F = (store) => {
  if (!store) return false;
  if (store.id === 'f-ue-es' || store.lot === 'F625') return true;
  const f = store.floor;
  if (f !== 2 && f !== 3 && f !== 4) return false;
  const w = (store.wing || '').toLowerCase();
  return w.includes('old wing');
};

import { fitFillText } from '../textFit.js';

export const brandStyleOverrides = [
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('HARVEY NORMAN'),
    brandKey: 'ow-harvey-norman',
    facadeType: 'minimalist-tech',
    fasciaH: 1.40,
    materialStyle: 'harvey-norman-white',
    font: 'classicSerif',
    weight: '800',
    tracking: 4,
    displayTitle: 'Harvey Norman',
    bg: '#f5f5f4',
    bg2: '#e7e5e4',
    fg: '#1e3a5f',
    accent: '#dc2626',
    isLight: true,
    interiorKey: 'int-tech'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('NITORI'),
    brandKey: 'ow-nitori',
    facadeType: 'minimalist-tech',
    fasciaH: 1.40,
    materialStyle: 'nitori-white-teal',
    font: 'geometric',
    weight: '800',
    tracking: 8,
    displayTitle: 'NITORI JAPAN',
    bg: '#f8fafc',
    bg2: '#f1f5f9',
    fg: '#008375',
    accent: '#008375',
    isLight: true,
    interiorKey: 'int-nitori'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('GINTELL'),
    brandKey: 'ow-gintell',
    facadeType: 'minimalist-tech',
    fasciaH: 1.32,
    materialStyle: 'gintell-slate',
    font: 'geometric',
    weight: '800',
    tracking: 12,
    displayTitle: 'GINTELL',
    bg: '#52565c',
    bg2: '#3f4348',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false,
    interiorKey: 'int-massage-wellness'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('FIPPER'),
    brandKey: 'ow-fipper',
    facadeType: 'sports-industrial',
    fasciaH: 1.32,
    materialStyle: 'fipper-oak-slats',
    font: 'geometric',
    weight: '800',
    tracking: 6,
    displayTitle: 'fipper  •  LI-NING',
    bg: '#b89e76',
    bg2: '#9f835c',
    fg: '#ffffff',
    accent: '#dc2626',
    isLight: true,
    interiorKey: 'int-footwear'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('MOTHERCARE'),
    brandKey: 'ow-mothercare',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    materialStyle: 'mothercare-white',
    font: 'geometric',
    weight: '600',
    tracking: 6,
    displayTitle: 'mothercare',
    bg: '#f5f5f4',
    bg2: '#e7e5e4',
    fg: '#52525b',
    accent: '#94a3b8',
    isLight: true,
    interiorKey: 'int-toys-bright'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('WONDERMAMA'),
    brandKey: 'ow-wondermama',
    facadeType: 'modern-bistro',
    fasciaH: 1.38,
    materialStyle: 'wondermama-oak',
    font: 'geometric',
    weight: '800',
    tracking: 8,
    displayTitle: 'WONDERMAMA',
    bg: '#2d241e',
    bg2: '#1f1813',
    fg: '#e0f2fe',
    accent: '#86efac',
    isLight: false,
    interiorKey: 'int-bistro'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('FEI FAN'),
    brandKey: 'ow-feifan',
    facadeType: 'modern-bistro',
    fasciaH: 1.38,
    materialStyle: 'feifan-espresso',
    font: 'cjkSerif',
    weight: '800',
    tracking: 6,
    displayTitle: '飛凡 FEI FAN HOTPOT',
    bg: '#4a3728',
    bg2: '#332419',
    fg: '#ffffff',
    accent: '#d97706',
    isLight: false,
    interiorKey: 'int-hotpot'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('THE FACE SHOP'),
    brandKey: 'ow-the-face-shop',
    facadeType: 'luxury-fashion',
    fasciaH: 1.26,
    materialStyle: 'faceshop-cream-gold',
    font: 'classicSerif',
    weight: '700',
    tracking: 10,
    displayTitle: 'THE FACE SHOP',
    bg: '#f3ede0',
    bg2: '#e5dcc8',
    fg: '#8c6b32',
    accent: '#c9a66b',
    isLight: true,
    interiorKey: 'int-beauty-cosmetics'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('SOXWORLD'),
    brandKey: 'ow-soxworld',
    facadeType: 'luxury-fashion',
    fasciaH: 1.28,
    materialStyle: 'soxworld-split',
    font: 'geometric',
    weight: '800',
    tracking: 6,
    displayTitle: 'THE NAIL SHOP  •  SOXWORLD',
    bg: '#a83b32',
    bg2: '#f8fafc',
    fg: '#ffffff',
    accent: '#1e3a8a',
    isLight: false,
    interiorKey: 'int-salon-spa'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && (u.includes('GAMER') || s.lot === 'S103'),
    brandKey: 'ow-gamers-hideout',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.36,
    materialStyle: 'gamers-hideout-neon',
    font: 'condensed',
    weight: '800',
    tracking: 6,
    displayTitle: "GAMER'S HIDEOUT  •  Crystal Corner",
    bg: '#111214',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false,
    interiorKey: 'int-tech'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('MELVITA'),
    brandKey: 'ow-melvita',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    materialStyle: 'melvita-espresso-honeycomb',
    font: 'classicSerif',
    weight: '700',
    tracking: 8,
    displayTitle: 'Melvita',
    bg: '#2b1d14',
    bg2: '#1c120b',
    fg: '#ffffff',
    accent: '#e5b84b',
    isLight: false,
    interiorKey: 'int-beauty-cosmetics'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('MONSTER CURRY'),
    brandKey: 'ow-monster-curry',
    facadeType: 'modern-bistro',
    fasciaH: 1.34,
    materialStyle: 'monster-curry-crimson',
    font: 'geometric',
    weight: '800',
    tracking: 6,
    displayTitle: 'MONSTER CURRY & CAFE',
    bg: '#7f1d1d',
    bg2: '#5c1414',
    fg: '#fef08a',
    accent: '#f59e0b',
    isLight: false,
    interiorKey: 'int-bistro'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && (u.includes('U TWO') || u.includes('U-TWO')),
    brandKey: 'ow-u-two',
    facadeType: 'luxury-fashion',
    fasciaH: 1.28,
    materialStyle: 'utwo-beauty-ivory',
    font: 'classicSerif',
    weight: '700',
    tracking: 8,
    displayTitle: 'U TWO',
    bg: '#f8f5f0',
    bg2: '#ebe4d8',
    fg: '#27201c',
    accent: '#c9a66b',
    isLight: true,
    interiorKey: 'int-salon-spa'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('VOIR'),
    brandKey: 'ow-voir',
    facadeType: 'luxury-fashion',
    fasciaH: 1.28,
    materialStyle: 'voir-taupe-stone',
    font: 'classicSerif',
    weight: '700',
    tracking: 12,
    displayTitle: 'VOIR',
    bg: '#e8e2d8',
    bg2: '#d6cec2',
    fg: '#1c1814',
    accent: '#8b6a44',
    isLight: true,
    interiorKey: 'int-fashion'
  },
  {
    match: (s, u) => isOldWing1Fto3F(s) && u.includes('MISSION Q'),
    brandKey: 'ow-mission-q',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.44,
    materialStyle: 'mission-q-concrete',
    font: 'condensed',
    weight: '800',
    tracking: 10,
    displayTitle: 'MISSION Q',
    bg: '#272a30',
    bg2: '#181a1f',
    fg: '#ffffff',
    accent: '#a855f7',
    isLight: false,
    interiorKey: 'int-mission-q'
  }
];

function drawStar(ctx, cx, cy, rOuter, rInner, pts = 5) {
  ctx.beginPath();
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i * Math.PI) / pts - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawMicroLotLabel(ctx, text, x, y, color = '#52525b') {
  ctx.save();
  ctx.font = '600 16px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(text, x, y);
  ctx.restore();
}

// ============================================================================
// CUSTOM FASCIA PAINTERS (w x h logical, h=192, w=768..2048)
// ============================================================================
export const fasciaPainters = {
  // 2F S101 HARVEY NORMAN — Crisp white fascia, dark charcoal left pier, navy serif + wavy red underline
  's101-harvey': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(0, 0, w, h);
    // Subtle vertical panel seams
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 2;
    for (let x = 160; x < w; x += 180) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    // Left dark charcoal department pier (ELECTRICAL COMPUTERS FURNITURE BEDDING)
    const pierW = Math.min(220, w * 0.22);
    ctx.fillStyle = '#272625';
    ctx.fillRect(0, 0, pierW, h);
    ctx.fillStyle = '#e7e5e4';
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const depts = ['ELECTRICAL', 'COMPUTERS', 'FURNITURE', 'BEDDING'];
    depts.forEach((d, i) => ctx.fillText(d, pierW * 0.5, 36 + i * 38));

    // Main Harvey Norman navy serif wordmark
    const cx = pierW + (w - pierW) * 0.5;
    ctx.font = '800 84px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#1b355c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Harvey Norman', cx, h * 0.44);

    // Signature wavy crimson-red brushstroke underline
    const uW = Math.min(540, (w - pierW) * 0.68);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - uW * 0.5, h * 0.74);
    ctx.bezierCurveTo(cx - uW * 0.18, h * 0.66, cx + uW * 0.18, h * 0.80, cx + uW * 0.5, h * 0.71);
    ctx.stroke();

    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(pierW, 0, w - pierW, h);
      ctxE.font = '800 84px Georgia, "Times New Roman", serif';
      ctxE.fillStyle = '#3b6ea5';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('Harvey Norman', cx, h * 0.44);
      ctxE.strokeStyle = '#ef4444';
      ctxE.lineWidth = 11;
      ctxE.lineCap = 'round';
      ctxE.beginPath();
      ctxE.moveTo(cx - uW * 0.5, h * 0.74);
      ctxE.bezierCurveTo(cx - uW * 0.18, h * 0.66, cx + uW * 0.18, h * 0.80, cx + uW * 0.5, h * 0.71);
      ctxE.stroke();
    }
    drawMicroLotLabel(ctx, 'LOT S101', pierW + 18, 12, '#64748b');
    return true;
  },

  // 1F F101 NITORI JAPAN — Crisp white fascia with signature teal square house emblem & NITORI JAPAN
  'f101-nitori': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    // Top & bottom thin teal trim bar
    ctx.fillStyle = '#008375';
    ctx.fillRect(0, h - 10, w, 10);

    const cx = w * 0.5;
    // Square Nitori house emblem left of wordmark
    const boxSize = 78;
    const bx = cx - 260;
    const by = h * 0.5 - boxSize * 0.5 - 4;
    ctx.fillStyle = '#008375';
    ctx.fillRect(bx, by, boxSize, boxSize);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.strokeRect(bx + 12, by + 18, boxSize - 24, boxSize - 28);
    ctx.beginPath();
    ctx.moveTo(bx + 10, by + 26);
    ctx.lineTo(bx + boxSize * 0.5, by + 8);
    ctx.lineTo(bx + boxSize - 10, by + 26);
    ctx.stroke();

    ctx.font = '800 74px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#008375';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('NITORI', bx + boxSize + 22, h * 0.44);

    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#0f766e';
    ctx.fillText('JAPAN  •  ニトリ  HOME FURNISHINGS', bx + boxSize + 24, h * 0.76);

    if (ctxE) {
      ctxE.fillStyle = '#0d9488';
      ctxE.fillRect(bx, by, boxSize, boxSize);
      ctxE.font = '800 74px "Inter", "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#2dd4bf';
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('NITORI', bx + boxSize + 22, h * 0.44);
    }
    drawMicroLotLabel(ctx, 'LOT F101 • KEDAI PERABOT', 20, 12, '#64748b');
    return true;
  },

  // 2F S140 TOYS"R"US — Royal blue fascia with colorful scattered stars & multicolor TOYS"R"US
  'S140': (ctx, w, h, _store, _prof, ctxE) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(0.5, '#1d4ed8');
    grad.addColorStop(1, '#1e40af');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Decorative stars flanking the wordmark
    const starCols = ['#facc15', '#f472b6', '#4ade80', '#fb923c', '#38bdf8'];
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = starCols[i % starCols.length];
      const sx = (i < 6 ? 60 + i * 52 : w - 340 + (i - 6) * 52);
      const sy = 36 + ((i * 47) % 120);
      drawStar(ctx, sx, sy, 12 + (i % 3) * 4, 5 + (i % 2) * 2);
    }

    const letters = [
      { ch: 'T', col: '#ef4444' },
      { ch: 'O', col: '#fb923c' },
      { ch: 'Y', col: '#facc15' },
      { ch: 'S', col: '#4ade80' },
      { ch: 'Я', col: '#ffffff', star: true },
      { ch: 'U', col: '#38bdf8' },
      { ch: 'S', col: '#f472b6' }
    ];
    const step = 76;
    const startX = w * 0.5 - ((letters.length - 1) * step) * 0.5;
    ctx.font = '900 92px "Arial Black", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    letters.forEach((item, idx) => {
      const lx = startX + idx * step;
      const ly = h * 0.52 + (idx % 2 === 0 ? -4 : 4);
      if (item.star) {
        ctx.fillStyle = '#0ea5e9';
        drawStar(ctx, lx, ly, 58, 28);
      }
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#ffffff';
      ctx.strokeText(item.ch, lx, ly);
      ctx.fillStyle = item.col;
      ctx.fillText(item.ch, lx, ly);

      if (ctxE) {
        ctxE.font = '900 92px "Arial Black", Impact, sans-serif';
        ctxE.textAlign = 'center';
        ctxE.textBaseline = 'middle';
        ctxE.fillStyle = item.col;
        ctxE.fillText(item.ch, lx, ly);
      }
    });

    drawMicroLotLabel(ctx, 'LOT S140 KEDAI ALAT PERMAINAN KANAK KANAK', 22, 10, '#dbeafe');
    return true;
  },

  // 2F S116 POPULAR BOOKSTORE — Deep crimson fascia + bold white POPULAR + 大众书局
  'S116': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, h - 14, w, 14);

    const cx = w * 0.5;
    // White circular book emblem
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 265, h * 0.5, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.font = '900 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', cx - 265, h * 0.52);

    ctx.font = '900 84px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText('POPULAR', cx - 205, h * 0.48);

    ctx.font = '700 32px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#fee2e2';
    ctx.fillText('大众书局', cx + 225, h * 0.50);

    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 84px "Inter", "Helvetica Neue", Arial, sans-serif';
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('POPULAR', cx - 205, h * 0.48);
      ctxE.font = '700 32px "Noto Sans SC", "Microsoft YaHei", sans-serif';
      ctxE.fillText('大众书局', cx + 225, h * 0.50);
    }
    drawMicroLotLabel(ctx, 'LOT S116 • KEDAI BUKU & ALAT TULIS', 22, 10, '#fecaca');
    return true;
  },

  // 1F F625 MISSION Q — Industrial grey concrete portal + crisp glowing white MISSION Q + violet accent
  'f-ue-es': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#2d3138';
    ctx.fillRect(0, 0, w, h);
    // Concrete panel seam lines
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    for (let x = 128; x < w; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.fillStyle = '#a855f7';
    ctx.fillRect(0, h - 8, w, 8);

    ctx.font = '900 84px "Inter", "Arial Black", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MISSION Q', w * 0.5, h * 0.46);

    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#d8b4fe';
    ctx.fillText('ESCAPE ROOM  •  LOT F625  •  60-MIN MYSTERY CHALLENGE', w * 0.5, h * 0.78);

    if (ctxE) {
      ctxE.fillStyle = '#a855f7';
      ctxE.fillRect(0, h - 8, w, 8);
      ctxE.font = '900 84px "Inter", "Arial Black", sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('MISSION Q', w * 0.5, h * 0.46);
    }
    return true;
  },

  // 2F S142 GINTELL — Slate-grey curved fascia + glowing white GINTELL + yellow swoosh
  'S142': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#52565c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.76, 190, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '900 84px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GINTELL', w * 0.5, h * 0.46);

    if (ctxE) {
      ctxE.font = '900 84px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('GINTELL', w * 0.5, h * 0.46);
      ctxE.fillStyle = '#facc15';
      ctxE.fillRect(w * 0.5 - 170, h * 0.73, 340, 8);
    }
    drawMicroLotLabel(ctx, 'LOT S142 • WELLNESS & MASSAGE CHAIRS', 20, 10, '#e4e4e7');
    return true;
  },

  // 2F S139 FIPPER • LI-NING — Warm light-oak vertical slats + white fipper & crisp white LI-NING split
  'S139': (ctx, w, h, _store, _prof, ctxE) => {
    const split = w * 0.55;
    // Left: Warm light-oak vertical wood slats (Fipper)
    ctx.fillStyle = '#b89e76';
    ctx.fillRect(0, 0, split, h);
    for (let x = 0; x < split; x += 22) {
      ctx.fillStyle = x % 44 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(92,64,36,0.18)';
      ctx.fillRect(x, 0, 6, h);
    }
    ctx.font = '800 72px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('fipper', split * 0.5, h * 0.52);

    // Right: Crisp white fascia with bold red LI-NING
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(split, 0, w - split, h);
    ctx.font = 'italic 900 66px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#dc2626';
    ctx.fillText('LI-NING', split + (w - split) * 0.5, h * 0.52);

    if (ctxE) {
      ctxE.font = '800 72px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('fipper', split * 0.5, h * 0.52);
      ctxE.font = 'italic 900 66px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ef4444';
      ctxE.fillText('LI-NING', split + (w - split) * 0.5, h * 0.52);
    }
    drawMicroLotLabel(ctx, 'LOT S139', 18, 10, '#fef3c7');
    return true;
  },

  // 2F S135 MOTHERCARE — Crisp alabaster white fascia + clean lowercase grey mothercare
  'S135': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f5f5f4';
    ctx.fillRect(0, 0, w, h);
    ctx.font = '700 78px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#52525b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('mothercare', w * 0.5, h * 0.52);
    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '700 78px "Inter", "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#a1a1aa';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('mothercare', w * 0.5, h * 0.52);
    }
    drawMicroLotLabel(ctx, 'LOT S135', 20, 10, '#71717a');
    return true;
  },

  // 2F S120A WONDERMAMA — Warm natural-oak slats + dark charcoal inset panel + glowing white-cyan WONDERMAMA (POV-17!)
  'S120A': (ctx, w, h, _store, _prof, ctxE, corrX = 1) => {
    ctx.fillStyle = '#b49263';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 18) {
      ctx.fillStyle = 'rgba(60, 40, 20, 0.22)';
      ctx.fillRect(x, 0, 5, h);
    }
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    // Dark charcoal recessed signboard in center
    const sw = Math.min(540, w * 0.72);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(w * 0.5 - sw * 0.5, 32, sw, h - 60);

    const drawText = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.51);
      c.scale(sx, 1);
      c.font = '800 68px "Inter", Arial, sans-serif';
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, 'WONDERMAMA', 0, 0, Math.min(sw / sx * 0.86, 520));
      c.restore();
    };
    drawText(ctx, '#67e8f9');

    if (ctxE) {
      drawText(ctxE, '#67e8f9');
    }
    drawMicroLotLabel(ctx, 'LOT S120A • RESTORAN', 20, 10, '#fef3c7');
    return true;
  },

  // 2F S122 FEI FAN HOTPOT — Espresso-brown wood fascia + glowing white calligraphy 飛凡
  'S122': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.fillRect(0, y, w, 3);
    }
    ctx.font = '800 76px "Noto Serif SC", Georgia, serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '飛凡  FEI FAN HOTPOT', w * 0.5, h * 0.48, w * 0.84);

    ctx.font = '600 22px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'HONG KONG ARTISAN HOTPOT BUFFET  •  RM39.80 / RM49.80', w * 0.5, h * 0.80, w * 0.84);

    if (ctxE) {
      ctxE.font = '800 76px "Noto Serif SC", Georgia, serif';
      ctxE.fillStyle = '#fffbeb';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, '飛凡  FEI FAN HOTPOT', w * 0.5, h * 0.48, w * 0.84);
    }
    drawMicroLotLabel(ctx, 'LOT S122 • RESTORAN', 20, 10, '#fde68a');
    return true;
  },

  // 1F F141 MELVITA — Dark espresso-brown fascia, crisp white 3D lettering & glowing golden honeycomb hex outlines (vid-04 00:54:32)
  'F141': (ctx, w, h, _store, _prof, ctxE) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#332217');
    grad.addColorStop(0.5, '#2b1d14');
    grad.addColorStop(1, '#1c120b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle golden honeycomb hexagon pattern flanking the central wordmark
    const drawHex = (c, cx, cy, r) => {
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.stroke();
    };
    const hexCenters = [
      [84, 58], [134, 88], [84, 118], [134, 146],
      [w - 84, 58], [w - 134, 88], [w - 84, 118], [w - 134, 146]
    ];
    ctx.strokeStyle = '#e5b84b';
    ctx.lineWidth = 3;
    for (const [hx, hy] of hexCenters) drawHex(ctx, hx, hy, 26);

    ctx.fillStyle = '#e5b84b';
    ctx.fillRect(0, h - 7, w, 7);

    ctx.font = '700 84px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Melvita', w * 0.5, h * 0.44, w * 0.62);

    ctx.font = '600 20px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#f3d47c';
    fitFillText(ctx, 'PARIS  •  ORGANIC BOTANICAL BEAUTY', w * 0.5, h * 0.78, w * 0.66);

    if (ctxE) {
      ctxE.strokeStyle = '#fbbf24';
      ctxE.lineWidth = 3;
      for (const [hx, hy] of hexCenters) drawHex(ctxE, hx, hy, 26);
      ctxE.fillStyle = '#fbbf24';
      ctxE.fillRect(0, h - 7, w, 7);
      ctxE.font = '700 84px Georgia, "Times New Roman", serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Melvita', w * 0.5, h * 0.44, w * 0.62);
    }
    drawMicroLotLabel(ctx, 'LOT F141', 20, 10, '#f3d47c');
    return true;
  },
  'ow-melvita': (ctx, w, h, store, prof, ctxE) => fasciaPainters['F141'](ctx, w, h, store, prof, ctxE),

  // 1F F131B VOIR — Warm taupe travertine stone fascia + clean dark serif VOIR (vid-04 00:58:25)
  'F131B': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#e8e2d8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8b6a44';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.font = '700 80px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#1c1814';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'V O I R', w * 0.5, h * 0.50, w * 0.78);
    if (ctxE) {
      ctxE.fillStyle = '#27201c';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '700 80px Georgia, "Times New Roman", serif';
      ctxE.fillStyle = '#f5efe6';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'V O I R', w * 0.5, h * 0.50, w * 0.78);
    }
    drawMicroLotLabel(ctx, 'LOT F131B', 20, 10, '#57534e');
    return true;
  },

  // 2F S131 MONSTER CURRY & CAFE — Deep crimson fascia + golden-yellow Japanese curry dining lettering
  'S131': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 9, w, 9);
    ctx.font = '900 64px "Inter", "Arial Black", sans-serif';
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'MONSTER CURRY & CAFE', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 20px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'JAPANESE DEMI-GLACE KATSU CURRY  •  LOT S131', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.font = '900 64px "Inter", "Arial Black", sans-serif';
      ctxE.fillStyle = '#fef08a';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'MONSTER CURRY & CAFE', w * 0.5, h * 0.44, w * 0.84);
    }
    return true;
  },

  // 2F S113 U TWO — Refined ivory & champagne-gold Hair Care & Wig Beauty Studio fascia
  'S113': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f8f5f0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c9a66b';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.font = '700 76px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#27201c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'U TWO', w * 0.5, h * 0.44, w * 0.78);
    ctx.font = '600 20px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#786246';
    fitFillText(ctx, 'HAIR CARE  •  WIG & BEAUTY STUDIO', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#1c1917';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '700 76px Georgia, "Times New Roman", serif';
      ctxE.fillStyle = '#e7d5b4';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'U TWO', w * 0.5, h * 0.44, w * 0.78);
    }
    drawMicroLotLabel(ctx, 'LOT S113', 20, 10, '#78716c');
    return true;
  },

  // 2F S107 DREAME — Sleek matte-black fascia with crisp white DREAME
  'S107': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 7, w, 7);
    ctx.font = '800 74px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'DREAME', w * 0.5, h * 0.48, w * 0.82);
    if (ctxE) {
      ctxE.font = '800 74px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'DREAME', w * 0.5, h * 0.48, w * 0.82);
    }
    drawMicroLotLabel(ctx, 'LOT S107', 20, 10, '#94a3b8');
    return true;
  },

  // 2F S138 LI-NING — Crisp white fascia with bold italic red LI-NING
  'S138': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.font = 'italic 900 78px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LI-NING', w * 0.5, h * 0.50, w * 0.82);
    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = 'italic 900 78px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ef4444';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'LI-NING', w * 0.5, h * 0.50, w * 0.82);
    }
    drawMicroLotLabel(ctx, 'LOT S138', 20, 10, '#64748b');
    return true;
  },

  // 2F S126 THE NAIL SHOP — Warm terracotta-rose fascia + crisp white THE NAIL SHOP
  'S126': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#a83b32';
    ctx.fillRect(0, 0, w, h);
    ctx.font = '800 62px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'THE NAIL SHOP', w * 0.5, h * 0.50, w * 0.84);
    if (ctxE) {
      ctxE.font = '800 62px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'THE NAIL SHOP', w * 0.5, h * 0.50, w * 0.84);
    }
    drawMicroLotLabel(ctx, 'LOT S126', 20, 10, '#fecaca');
    return true;
  },

  // 2F S108 LE CREUSET — Flame-red fascia + crisp white pill lightbox
  'S108': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#b83d2c';
    ctx.fillRect(0, 0, w, h);
    const pw = Math.min(w * 0.72, 540);
    const ph = 84;
    const px = (w - pw) * 0.5;
    const py = (h - ph) * 0.5;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 40);
    ctx.fill();
    ctx.font = '800 50px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LE CREUSET', w * 0.5, h * 0.51, pw * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#f8fafc';
      ctxE.beginPath();
      ctxE.roundRect(px, py, pw, ph, 40);
      ctxE.fill();
      ctxE.fillStyle = '#1e293b';
      ctxE.font = '800 50px "Inter", Arial, sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'LE CREUSET', w * 0.5, h * 0.51, pw * 0.84);
    }
    drawMicroLotLabel(ctx, 'LOT S108', 20, 10, '#fed7aa');
    return true;
  },

  // 2F S126A SOXWORLD — Crisp white fascia + bold navy SOXWORLD
  'S126A': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.font = '900 74px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e3a8a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SOXWORLD', w * 0.5, h * 0.50, w * 0.84);
    drawMicroLotLabel(ctx, 'LOT S126A • KEDAI STOKING', 20, 10, '#64748b');
    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(0, 0, w, h);
      ctxE.fillStyle = '#3b82f6';
      ctxE.font = '900 74px "Inter", Arial, sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SOXWORLD', w * 0.5, h * 0.50, w * 0.84);
    }
    return true;
  },

  // 2F S103 GAMER'S HIDEOUT • CRYSTAL CORNER — Matte black + glowing red neon + ice-blue script
  'S103': (ctx, w, h, _store, _prof, ctxE) => {
    const split = w * 0.54;
    ctx.fillStyle = '#111214';
    ctx.fillRect(0, 0, w, h);

    ctx.font = '900 48px "Arial Black", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 5;
    ctx.strokeText("GAMER'S HIDEOUT", split * 0.5, h * 0.50);
    ctx.fillStyle = '#ffffff';
    ctx.fillText("GAMER'S HIDEOUT", split * 0.5, h * 0.50);

    ctx.font = 'italic 700 48px Georgia, serif';
    ctx.fillStyle = '#bae6fd';
    ctx.fillText('Crystal Corner', split + (w - split) * 0.5, h * 0.50);

    if (ctxE) {
      ctxE.font = '900 48px "Arial Black", Impact, sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.strokeStyle = '#ef4444';
      ctxE.lineWidth = 6;
      ctxE.strokeText("GAMER'S HIDEOUT", split * 0.5, h * 0.50);
      ctxE.fillStyle = '#fca5a5';
      ctxE.fillText("GAMER'S HIDEOUT", split * 0.5, h * 0.50);
      ctxE.font = 'italic 700 48px Georgia, serif';
      ctxE.fillStyle = '#7dd3fc';
      ctxE.fillText('Crystal Corner', split + (w - split) * 0.5, h * 0.50);
    }
    return true;
  },

  // 1F F137A (also F136) THE FACE SHOP — Warm cream-gold fascia with delicate gold serif
  'F137A': (ctx, w, h, _store, _prof, ctxE) => {
    ctx.fillStyle = '#f3ede0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c9a66b';
    ctx.fillRect(0, h - 8, w, 8);

    ctx.font = '700 66px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#8c6b32';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'THE FACE SHOP', w * 0.5, h * 0.50, w * 0.84);

    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '700 66px Georgia, serif';
      ctxE.fillStyle = '#d4af37';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'THE FACE SHOP', w * 0.5, h * 0.50, w * 0.84);
    }
    drawMicroLotLabel(ctx, 'LOT F137A', 20, 10, '#92400e');
    return true;
  },
  'F136': (ctx, w, h, store, prof, ctxE) => fasciaPainters['F137A'](ctx, w, h, store, prof, ctxE),

  // 1F F118 BRANDS OUTLET — Vibrant glowing cove-lit orange fascia + crisp white BRANDS OUTLET
  'F118': (ctx, w, h, _store, _prof, ctxE) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#f97316');
    grad.addColorStop(0.5, '#e66016');
    grad.addColorStop(1, '#c2410c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.font = '900 84px "Inter", "Arial Black", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'BRANDS OUTLET', w * 0.5, h * 0.52, w * 0.84);

    if (ctxE) {
      ctxE.fillStyle = '#9a3412';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '900 84px "Inter", "Arial Black", sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'BRANDS OUTLET', w * 0.5, h * 0.52, w * 0.84);
    }
    return true;
  },

  // 1F & 2F AEON Upper Floors — Bright white/cream marble fascia + glowing magenta ÆON
  'f125-aeon': (ctx, w, h, store, _prof, ctxE) => {
    ctx.fillStyle = '#fdf8fa';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, h - 10, w, 10);

    ctx.font = '900 94px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#c0268d';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ÆON', w * 0.5, h * 0.45);

    ctx.font = '700 22px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#831843';
    const sub = store.floor === 3 ? 'HOME  •  KIDS WORLD  •  LEGO' : 'FASHION  •  STYLE  •  DEPARTMENT STORE';
    ctx.fillText(sub, w * 0.5, h * 0.80);

    if (ctxE) {
      ctxE.fillStyle = '#24141d';
      ctxE.fillRect(0, 0, w, h);
      ctxE.font = '900 94px "Inter", "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ec4899';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('ÆON', w * 0.5, h * 0.45);
    }
    return true;
  },
  'f125b-aeon': (ctx, w, h, store, prof, ctxE) => fasciaPainters['f125-aeon'](ctx, w, h, store, prof, ctxE),
  's125-aeon': (ctx, w, h, store, prof, ctxE) => fasciaPainters['f125-aeon'](ctx, w, h, store, prof, ctxE),
  's125b-aeon': (ctx, w, h, store, prof, ctxE) => fasciaPainters['f125-aeon'](ctx, w, h, store, prof, ctxE)
};

// ============================================================================
// CUSTOM BACKWALL PAINTERS (1024 x 512 logical)
// ============================================================================
export const backwallPainters = {
  // Melvita F141 — Dark espresso-brown walls + glowing golden honeycomb BEST SELLERS hex column (vid-04 00:54:32)
  'F141': (ctx, w, h) => {
    ctx.fillStyle = '#2b1d14';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1c120b';
    ctx.fillRect(0, 0, w, 72);
    ctx.fillStyle = '#e5b84b';
    ctx.fillRect(0, 72, w, 5);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 36px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Melvita  •  ORGANIC ARGAN OIL  •  BOTANICAL APOTHECARY', w * 0.5, 36, w * 0.84);

    // Backlit golden honeycomb BEST SELLERS column on left
    ctx.fillStyle = '#3a2719';
    ctx.fillRect(46, 98, 220, 384);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 2; c++) {
        const hx = 104 + c * 96 + (r % 2) * 18;
        const hy = 152 + r * 82;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i - Math.PI / 6;
          const px = hx + Math.cos(a) * 34;
          const py = hy + Math.sin(a) * 34;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 22px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'BEST SELLERS', 156, 114, 196);

    // Warm backlit botanical oil display shelving bays on right
    for (let bay = 0; bay < 3; bay++) {
      const bx = 310 + bay * 224;
      ctx.fillStyle = '#382518';
      ctx.fillRect(bx, 98, 196, 384);
      for (let row = 0; row < 4; row++) {
        const sy = 176 + row * 80;
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(bx + 10, sy - 6, 176, 4);
        ctx.fillStyle = '#5c4028';
        ctx.fillRect(bx + 8, sy, 180, 10);
        for (let b = 0; b < 5; b++) {
          ctx.fillStyle = b % 2 === 0 ? '#d97706' : '#fef3c7';
          ctx.fillRect(bx + 20 + b * 32, sy - 42, 18, 40);
        }
      }
    }
    return true;
  },
  'ow-melvita': (ctx, w, h) => backwallPainters['F141'](ctx, w, h),

  // Nitori F101 — Japandi warm-white interior with shelving bays, bedding & teal accents
  'f101-nitori': (ctx, w, h) => {
    ctx.fillStyle = '#f5f2ec';
    ctx.fillRect(0, 0, w, h);
    // Warm light-oak vertical room dividers
    for (let x = 0; x < w; x += 256) {
      ctx.fillStyle = '#d6c3a5';
      ctx.fillRect(x, 0, 18, h);
    }
    // Teal NITORI header stripe
    ctx.fillStyle = '#008375';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'NITORI JAPAN  •  LIVING  •  DINING  •  BEDDING  •  KITCHEN', w * 0.5, 36, w * 0.84);

    // Display shelves with Japandi homeware silhouettes
    for (let bay = 0; bay < 4; bay++) {
      const bx = bay * 256 + 30;
      for (let row = 0; row < 4; row++) {
        const sy = 135 + row * 82;
        ctx.fillStyle = '#e7dfd3';
        ctx.fillRect(bx, sy, 206, 12);
        for (let item = 0; item < 5; item++) {
          ctx.fillStyle = (bay + row + item) % 3 === 0 ? '#0d9488' : (item % 2 === 0 ? '#cbd5e1' : '#a8a29e');
          ctx.fillRect(bx + 10 + item * 38, sy - 42, 28, 42);
        }
      }
    }
    return true;
  },

  // Harvey Norman S101 — Bright white tech & appliance gallery with purple Electrolux & oak HP bays
  's101-harvey': (ctx, w, h) => {
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(0, 0, w, h);
    // Top department banner
    ctx.fillStyle = '#1b355c';
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Harvey Norman  •  ELECTRICAL  •  COMPUTERS  •  FURNITURE  •  BEDDING', w * 0.5, 34, w * 0.84);

    // OLED TV Wall (left)
    for (let i = 0; i < 3; i++) {
      const tx = 40 + i * 115;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(tx, 105, 102, 64);
      const tvGrad = ctx.createLinearGradient(tx, 105, tx + 102, 169);
      tvGrad.addColorStop(0, '#0ea5e9');
      tvGrad.addColorStop(1, '#7c3aed');
      ctx.fillStyle = tvGrad;
      ctx.fillRect(tx + 5, 110, 92, 54);
    }
    // Purple Electrolux pillar (center)
    ctx.fillStyle = '#4c1d95';
    ctx.fillRect(430, 88, 170, 390);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 28px "Inter", Arial, sans-serif';
    ctx.fillText('Electrolux', 515, 136);
    // Fluted oak HP laptops wall (right)
    ctx.fillStyle = '#c8aa82';
    ctx.fillRect(640, 88, 340, 390);
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(810, 160, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 42px "Inter", Arial, sans-serif';
    ctx.fillText('hp', 810, 164);
    return true;
  },

  // Popular Bookstore S116 — Warm timber bookshelves packed with colorful book spines & crimson category headers
  'S116': (ctx, w, h) => {
    ctx.fillStyle = '#f8f5ef';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, 66);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 32px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'POPULAR 大众书局  •  FICTION  •  MANGA  •  STATIONERY  •  GADGETS', w * 0.5, 35, w * 0.84);

    const spineCols = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#be185d', '#334155'];
    for (let row = 0; row < 5; row++) {
      const sy = 140 + row * 72;
      ctx.fillStyle = '#d6c3a5';
      ctx.fillRect(24, sy, w - 48, 10);
      let bx = 30;
      let idx = row * 7;
      while (bx < w - 50) {
        const bw = 12 + (idx % 4) * 5;
        const bh = 44 + (idx % 3) * 8;
        ctx.fillStyle = spineCols[idx % spineCols.length];
        ctx.fillRect(bx, sy - bh, bw - 2, bh);
        bx += bw;
        idx++;
      }
    }
    return true;
  },

  // Toys"R"Us S140 — Bright playful blue/yellow toy shelves & star graphics
  'S140': (ctx, w, h) => {
    ctx.fillStyle = '#eff6ff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = '#facc15';
    ctx.font = '900 36px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TOYS"R"US  •  LEGO  •  NERF  •  BARBIE  •  GACHAPON', w * 0.5, 38, w * 0.84);

    const boxCols = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#f97316'];
    for (let row = 0; row < 4; row++) {
      const sy = 160 + row * 85;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(28, sy, w - 56, 10);
      for (let c = 0; c < 11; c++) {
        ctx.fillStyle = boxCols[(row * 3 + c) % boxCols.length];
        ctx.fillRect(38 + c * 86, sy - 62, 72, 60);
      }
    }
    return true;
  }
};

// ============================================================================
// CUSTOM KIOSK SIGN PAINTERS (512 x 128 logical)
// ============================================================================
export const kioskSignPainters = {
  // Opposite Soxworld 2F: Matte-black HWC COFFEE + 3 blue digital menu panels
  'k-mynews2f': (ctx, w, h) => {
    ctx.fillStyle = '#111214';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px "Inter", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('HWC COFFEE', 28, h * 0.48);
    // 3 glowing blue menu screens on right
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(320 + i * 58, 22, 48, 84);
      ctx.fillStyle = '#93c5fd';
      ctx.fillRect(326 + i * 58, 32, 36, 12);
      ctx.fillRect(326 + i * 58, 52, 36, 44);
    }
    return true;
  },

  'k-salon-du-chocolat': (ctx, w, h) => {
    ctx.fillStyle = '#2b1e16';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'italic 700 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Salon du Chocolat', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 18px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#e7d5b4';
    fitFillText(ctx, 'CHOCOLATE FOUNTAINS  •  CREPES  •  WAFFLES', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-champignon-2f': (ctx, w, h) => {
    ctx.fillStyle = '#f5f0e6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b89468';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#3f3024';
    ctx.font = 'italic 700 40px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Champignons Pâtisserie', w * 0.5, h * 0.48, w * 0.84);
    return true;
  },

  // 1F Centre Court Official Kiosks
  'k-maison-berger-1f': (ctx, w, h) => {
    ctx.fillStyle = '#1e1b26';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 36px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'MAISON BERGER PARIS', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#d4af37';
    fitFillText(ctx, 'FRENCH FRAGRANCE LAMPS  •  LOT FK102', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-hygr-1f': (ctx, w, h) => {
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#14532d';
    ctx.font = '900 44px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'HYGR', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#3f6212';
    fitFillText(ctx, 'NATURAL BODY CARE  •  LOT FK103', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'k-dolize-1f': (ctx, w, h) => {
    ctx.fillStyle = '#fdf2f8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#db2777';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#831843';
    ctx.font = 'italic 700 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Dolize', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#be185d';
    fitFillText(ctx, 'ARTISAN DESSERTS  •  LOT FK105', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'k-nyonya-colors-1f': (ctx, w, h) => {
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#a7f3d0';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 38px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'NYONYA COLORS', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#a7f3d0';
    fitFillText(ctx, 'TRADITIONAL KUIH & LAKSA  •  LOT FK106', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-oiyo-1f': (ctx, w, h) => {
    ctx.fillStyle = '#f4f0e8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#18181b';
    ctx.font = '900 38px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'OIYO BY MONTIGO', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#c2410c';
    fitFillText(ctx, 'INSULATED TUMBLERS  •  LOT FK108', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'k-tgv-2f': (ctx, w, h) => {
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 40px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TGV CINEMAS', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 17px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#facc15';
    fitFillText(ctx, 'EXPRESS TICKETING • 3F MAYBANK IMAX • SK110', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'k-caudalie-1f': (ctx, w, h) => {
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8c6b32';
    ctx.font = '700 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CAUDALIE', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '600 18px Georgia, serif';
    fitFillText(ctx, 'PARIS  •  VINOTHÉRAPIE', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-tgv-pop': (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 40px "Inter", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'BANPRESTO  •  BANDAI', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 18px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#0284c7';
    fitFillText(ctx, 'TGV COLLECTIBLES & TAMAGOTCHI SHOWCASE', w * 0.5, h * 0.78, w * 0.84);
    return true;
  }
};
