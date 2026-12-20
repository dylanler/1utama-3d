// Stage 3 Fidelity Graphics Registry — Old Wing Lower Ground (LG) & Ground Floor (G)
// Photo-matched brand profiles, backlit emissive fascia signs, interior backwalls, and kiosk signs.

import { fitFillText } from '../textFit.js';

function drawMicroLot(ctx, w, h, lot, category, color = 'rgba(248,250,252,0.72)') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = '600 18px "Plus Jakarta Sans", "Montserrat", sans-serif';
  ctx.textBaseline = 'top';
  if (category) {
    ctx.textAlign = 'left';
    fitFillText(ctx, category, 28, 16, w * 0.44);
  }
  if (lot) {
    ctx.textAlign = 'right';
    fitFillText(ctx, lot, w - 28, 16, w * 0.42);
  }
  ctx.restore();
}

function drawSpacedText(ctx, text, cx, cy, tracking = 0, maxW = null) {
  const str = String(text ?? '');
  if (!str) return;
  if (!tracking) {
    ctx.textAlign = 'center';
    fitFillText(ctx, str, cx, cy, maxW || undefined);
    return;
  }
  const chars = [...str];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
  if (maxW && totalW > maxW) {
    ctx.textAlign = 'center';
    fitFillText(ctx, str, cx, cy, maxW);
    return;
  }
  let x = cx - totalW * 0.5;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    fitFillText(ctx, chars[i], x, cy, widths[i] + 2);
    x += widths[i] + tracking;
  }
}

export const brandStyleOverrides = [
  // === GF OLD WING ===
  {
    match: (store) => store && store.lot === 'G102',
    brandKey: 'ow-g102-uniqlo',
    bg: '#f4f2ee',
    bg2: '#ece9e2',
    fg: '#dc2626',
    accent: '#dc2626',
    isLight: true,
    fasciaH: 1.38
  },
  {
    match: (store) => store && store.lot === 'G102A',
    brandKey: 'ow-g102a-urban-revivo',
    bg: '#2a2320',
    bg2: '#1f1a18',
    fg: '#ffffff',
    accent: '#e7e5e4',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G106',
    brandKey: 'ow-g106-watatime',
    bg: '#1f293b',
    bg2: '#141b28',
    fg: '#d4af37',
    accent: '#d4af37',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G108-G109',
    brandKey: 'ow-g108-cotton-on',
    bg: '#9b2c2c',
    bg2: '#7f1d1d',
    fg: '#ffffff',
    accent: '#fef2f2',
    isLight: false,
    fasciaH: 1.30
  },
  {
    match: (store) => store && store.lot === 'G110',
    brandKey: 'ow-g110-lovebonito',
    bg: '#f6efe8',
    bg2: '#ece1d6',
    fg: '#2b241d',
    accent: '#c89b72',
    isLight: true,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'G116-G117A',
    brandKey: 'ow-g116-haidilao',
    bg: '#991b1b',
    bg2: '#7f1d1d',
    fg: '#ffffff',
    accent: '#f87171',
    isLight: false,
    fasciaH: 1.34
  },
  {
    match: (store) => store && store.lot === 'G117-G118-G119',
    brandKey: 'ow-g117-skechers',
    bg: '#1e32a8',
    bg2: '#16257d',
    fg: '#ffffff',
    accent: '#3b82f6',
    isLight: false,
    fasciaH: 1.36
  },
  {
    match: (store) => store && store.lot === 'G120-G121-G122',
    brandKey: 'ow-g120-footlocker',
    bg: '#1c1e22',
    bg2: '#121316',
    fg: '#ffffff',
    accent: '#e84c22',
    isLight: false,
    fasciaH: 1.36
  },
  {
    match: (store) => store && (store.lot === 'G125' || store.lot === 'LG125' || store.lot === 'LG125A' || store.lot === 'LG125B'),
    brandKey: 'ow-aeon',
    bg: '#f8fafc',
    bg2: '#f1f5f9',
    fg: '#b83b7a',
    accent: '#b83b7a',
    isLight: true,
    fasciaH: 1.42
  },
  {
    match: (store) => store && store.lot === 'G126',
    brandKey: 'ow-g126-tomei',
    bg: '#b8bbc0',
    bg2: '#a4a8ae',
    fg: '#ffffff',
    accent: '#f8fafc',
    isLight: true,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G127',
    brandKey: 'ow-g127-opulence',
    bg: '#16161a',
    bg2: '#0f0f12',
    fg: '#f8fafc',
    accent: '#d4af37',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G129',
    brandKey: 'ow-g129-sacoor',
    bg: '#1c212b',
    bg2: '#141820',
    fg: '#ffffff',
    accent: '#3b82f6',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G129A',
    brandKey: 'ow-g129a-gigi',
    bg: '#0f172a',
    bg2: '#090f1d',
    fg: '#38bdf8',
    accent: '#38bdf8',
    isLight: false,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'G130',
    brandKey: 'ow-g130-charleskeith',
    bg: '#e5e2dc',
    bg2: '#d6d2ca',
    fg: '#18181b',
    accent: '#52525b',
    isLight: true,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G130A',
    brandKey: 'ow-g130a-congcaphe',
    bg: '#2b3a29',
    bg2: '#1f2b1e',
    fg: '#f0e48c',
    accent: '#dc2626',
    isLight: false,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'G135',
    brandKey: 'ow-g135-muji',
    bg: '#5e363a',
    bg2: '#4b2a2e',
    fg: '#ffffff',
    accent: '#f5f5f4',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G138',
    brandKey: 'ow-g138-loveco',
    bg: '#f5efe7',
    bg2: '#eae0d4',
    fg: '#231b15',
    accent: '#c8a64c',
    isLight: true,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'G139C',
    brandKey: 'ow-g139c-sephora',
    bg: '#161618',
    bg2: '#0f0f11',
    fg: '#ffffff',
    accent: '#ffffff',
    isLight: false,
    fasciaH: 1.36
  },
  {
    match: (store) => store && store.lot === 'G142',
    brandKey: 'ow-g142-mac',
    bg: '#111113',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#f43f5e',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G143A',
    brandKey: 'ow-g143a-guardian',
    bg: '#ea580c',
    bg2: '#6d28d9',
    fg: '#ffffff',
    accent: '#fde047',
    isLight: false,
    fasciaH: 1.28
  },

  // === LG OLD WING ===
  {
    match: (store) => store && store.lot === 'LG101',
    brandKey: 'ow-lg101-allit',
    bg: '#0f2b5b',
    bg2: '#0a1f44',
    fg: '#ffffff',
    accent: '#38bdf8',
    isLight: false,
    fasciaH: 1.38
  },
  {
    match: (store) => store && store.lot === 'LG102',
    brandKey: 'ow-lg102-senq',
    bg: '#991b1b',
    bg2: '#7f1d1d',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false,
    fasciaH: 1.34
  },
  {
    match: (store) => store && store.lot === 'LG103',
    brandKey: 'ow-lg103-lohongka',
    bg: '#422006',
    bg2: '#2d1504',
    fg: '#fef08a',
    accent: '#f59e0b',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG103B',
    brandKey: 'ow-lg103b-euyansang',
    bg: '#5c181e',
    bg2: '#3f0f14',
    fg: '#fde68a',
    accent: '#eab308',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG107',
    brandKey: 'ow-lg107-sweetflorist',
    bg: '#fdf2f8',
    bg2: '#fce7f3',
    fg: '#831843',
    accent: '#ec4899',
    isLight: true,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'LG109A5',
    brandKey: 'ow-lg109a5-cimb-atm',
    bg: '#be123c',
    bg2: '#9f1239',
    fg: '#ffffff',
    accent: '#fecdd3',
    isLight: false,
    fasciaH: 1.30
  },
  {
    match: (store) => store && store.lot === 'LG110',
    brandKey: 'ow-lg110-minitcobbler',
    bg: '#2c1e16',
    bg2: '#1f140f',
    fg: '#fde68a',
    accent: '#d97706',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG116',
    brandKey: 'ow-lg116-kohyang',
    bg: '#5c2414',
    bg2: '#3d160b',
    fg: '#fef3c7',
    accent: '#f59e0b',
    isLight: false,
    fasciaH: 1.36
  },
  {
    match: (store) => store && store.lot === 'LG117',
    brandKey: 'ow-lg117-iloveyoo',
    bg: '#f59e0b',
    bg2: '#d97706',
    fg: '#1c1917',
    accent: '#dc2626',
    isLight: true,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG120',
    brandKey: 'ow-lg120-magbit',
    bg: '#1e293b',
    bg2: '#0f172a',
    fg: '#f8fafc',
    accent: '#f472b6',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG121',
    brandKey: 'ow-lg121-aknoodles',
    bg: '#7f1d1d',
    bg2: '#5c1414',
    fg: '#fef3c7',
    accent: '#f59e0b',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG122',
    brandKey: 'ow-lg122-samtai',
    bg: '#2c1e16',
    bg2: '#1c130e',
    fg: '#fde68a',
    accent: '#d97706',
    isLight: false,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'LG123',
    brandKey: 'ow-lg123-melakacorner',
    bg: '#78350f',
    bg2: '#5c280a',
    fg: '#fef3c7',
    accent: '#f59e0b',
    isLight: false,
    fasciaH: 1.26
  }
];

export const fasciaPainters = {
  // === GF OLD WING HERO STOREFRONTS ===
  G102(ctx, w, h, store, prof, ctxE) {
    // Photo-matched UNIQLO (c1_04.jpg & c1_07.jpg): Crisp matte off-white wall with twin crimson-red square plaques
    ctx.fillStyle = '#f4f2ee';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e5e0d8';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'G102 BUTIK', 'KEDAI PAKAIAN', '#52525b');

    const boxS = Math.min(h * 0.64, 152);
    const gap = 22;
    const cy = h * 0.54;
    const drawPlaque = (cx, line1, line2) => {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - boxS * 0.5, cy - boxS * 0.5, boxS, boxS);
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(boxS * 0.34)}px "Plus Jakarta Sans", "Montserrat", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, line1, cx, cy - boxS * 0.19, boxS * 0.88);
      fitFillText(ctx, line2, cx, cy + boxS * 0.21, boxS * 0.88);
      if (ctxE) {
        ctxE.fillStyle = '#b91c1c';
        ctxE.fillRect(cx - boxS * 0.5, cy - boxS * 0.5, boxS, boxS);
        ctxE.fillStyle = '#ffffff';
        ctxE.font = ctx.font;
        ctxE.textAlign = 'center';
        ctxE.textBaseline = 'middle';
        fitFillText(ctxE, line1, cx, cy - boxS * 0.19, boxS * 0.88);
        fitFillText(ctxE, line2, cx, cy + boxS * 0.21, boxS * 0.88);
      }
    };
    drawPlaque(w * 0.5 - boxS * 0.5 - gap * 0.5, 'ユニ', 'クロ');
    drawPlaque(w * 0.5 + boxS * 0.5 + gap * 0.5, 'UNI', 'QLO');
    return true;
  },

  G102A(ctx, w, h, store, prof, ctxE) {
    // Photo-matched URBAN REVIVO: Matte dark espresso-charcoal fascia + wide-tracked glowing white URBAN REVIVO
    ctx.fillStyle = '#2a2320';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3d332f';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G102A', 'BUTIK', 'rgba(231,229,228,0.65)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'URBAN REVIVO', w * 0.5, h * 0.55, 10, w * 0.86);
    if (ctxE) {
      ctxE.fillStyle = '#f8fafc';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'URBAN REVIVO', w * 0.5, h * 0.55, 10, w * 0.86);
    }
    return true;
  },

  G106(ctx, w, h, store, prof, ctxE) {
    // Official WATATIME (Lot G106): Deep navy-slate Swiss horology fascia + brushed champagne-gold serif lettering
    ctx.fillStyle = '#1f293b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'LOT G106', 'SWISS WATCHES', 'rgba(253,230,138,0.72)');
    ctx.fillStyle = '#e6c567';
    ctx.font = `700 ${Math.round(h * 0.38)}px "Georgia", serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'WATATIME', w * 0.5, h * 0.54, 10, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'WATATIME', w * 0.5, h * 0.54, 10, w * 0.84);
    }
    return true;
  },

  'G108-G109'(ctx, w, h, store, prof, ctxE) {
    // Photo-matched COTTON ON: Deep terracotta-crimson fascia + bold white backlit block letters
    ctx.fillStyle = '#9b2c2c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'G108-G109', 'BUTIK PAKAIAN', 'rgba(254,226,226,0.75)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.42)}px "Plus Jakarta Sans", "Montserrat", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'COTTON:ON', w * 0.5, h * 0.54, 6, w * 0.86);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'COTTON:ON', w * 0.5, h * 0.54, 6, w * 0.86);
    }
    return true;
  },

  G110(ctx, w, h, store, prof, ctxE) {
    // Official LOVE, BONITO (Lot G110): Warm sand-ivory plaster fascia + refined charcoal editorial serif
    ctx.fillStyle = '#f6efe8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(0, h - 7, w, 7);
    drawMicroLot(ctx, w, h, 'LOT G110', 'WOMENSWEAR', '#78716c');
    ctx.fillStyle = '#292524';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LOVE, BONITO', w * 0.5, h * 0.55, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fef3c7';
      ctxE.fillRect(0, h - 7, w, 7);
    }
    return true;
  },

  'G116-G117A'(ctx, w, h, store, prof, ctxE) {
    // Official HAIDILAO HOT POT (Lot G116-G117A): Iconic crimson fascia + white circular HI emblem
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'G116-G117A', 'HOT POT DINING', 'rgba(254,226,226,0.75)');
    const cx = w * 0.20;
    const cy = h * 0.54;
    const r = h * 0.27;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.font = `900 ${Math.round(r * 1.15)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'HI', cx, cy + 2, r * 1.7);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.36)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'HAIDILAO  海底捞', w * 0.60, h * 0.54, w * 0.62);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.beginPath();
      ctxE.arc(cx, cy, r, 0, Math.PI * 2);
      ctxE.fill();
      ctxE.font = `900 ${Math.round(h * 0.36)}px "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'HAIDILAO  海底捞', w * 0.60, h * 0.54, w * 0.62);
    }
    return true;
  },

  'G117-G118-G119'(ctx, w, h, store, prof, ctxE) {
    // Official SKECHERS (Lot G117-G118-G119): Electric cobalt-blue louvered LED fascia + bold italic SKECHERS
    ctx.fillStyle = '#1e32a8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3b82f6';
    for (let x = 16; x < w - 16; x += 28) {
      ctx.fillRect(x, 12, 8, h - 24);
    }
    ctx.fillStyle = '#192a8f';
    ctx.fillRect(w * 0.08, h * 0.22, w * 0.84, h * 0.56);
    drawMicroLot(ctx, w, h, 'G117-G119', 'FOOTWEAR', 'rgba(219,234,254,0.82)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `italic 900 ${Math.round(h * 0.42)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SKECHERS', w * 0.5, h * 0.52, w * 0.78);
    if (ctxE) {
      ctxE.fillStyle = '#2563eb';
      for (let x = 16; x < w - 16; x += 28) {
        ctxE.fillRect(x, 12, 6, h - 24);
      }
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `italic 900 ${Math.round(h * 0.42)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SKECHERS', w * 0.5, h * 0.52, w * 0.78);
    }
    return true;
  },

  'G120-G121-G122'(ctx, w, h, store, prof, ctxE) {
    // Official FOOT LOCKER (Lot G120-G121-G122): Matte charcoal fascia + glowing orange-red Foot Locker
    ctx.fillStyle = '#1c1e22';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e84c22';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'G120-G122', 'SNEAKERS', 'rgba(226,232,240,0.72)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Foot Locker', w * 0.5, h * 0.52, w * 0.82);
    if (ctxE) {
      ctxE.fillStyle = '#ff5a2c';
      ctxE.fillRect(0, h - 10, w, 10);
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Foot Locker', w * 0.5, h * 0.52, w * 0.82);
    }
    return true;
  },

  G126(ctx, w, h, store, prof, ctxE) {
    // Photo-matched TOMEI (Lot G126): Cool light-grey matte fascia (#b8bbc0) + glowing white TOMEI 3D letters
    ctx.fillStyle = '#b8bbc0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G126', 'KEDAI EMAS', '#374151');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.44)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'TOMEI', w * 0.5, h * 0.54, 16, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'TOMEI', w * 0.5, h * 0.54, 16, w * 0.84);
    }
    return true;
  },

  G127(ctx, w, h, store, prof, ctxE) {
    // Official OPULENCE BY FOCUS POINT (Lot G127): Obsidian luxury optical boutique + champagne-gold emblem
    ctx.fillStyle = '#16161a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    drawMicroLot(ctx, w, h, 'LOT G127', 'LUXURY EYEWEAR', 'rgba(212,175,55,0.78)');
    ctx.fillStyle = '#f8fafc';
    ctx.font = `700 ${Math.round(h * 0.34)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'OPULENCE', w * 0.5, h * 0.48, w * 0.82);
    ctx.fillStyle = '#d4af37';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Montserrat", sans-serif`;
    fitFillText(ctx, 'BY FOCUS POINT  •  OPTICAL BOUTIQUE', w * 0.5, h * 0.76, w * 0.82);
    if (ctxE) {
      ctxE.fillStyle = '#fef3c7';
      ctxE.font = `700 ${Math.round(h * 0.34)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'OPULENCE', w * 0.5, h * 0.48, w * 0.82);
    }
    return true;
  },

  G129(ctx, w, h, store, prof, ctxE) {
    // Official SACOOR BLUE+ONE (Lot G129): Matte charcoal portal + cobalt-blue architectural stripe
    ctx.fillStyle = '#1c212b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'LOT G129', 'MENSWEAR', 'rgba(191,219,254,0.75)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.34)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SACOOR BLUE+ONE', w * 0.5, h * 0.52, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SACOOR BLUE+ONE', w * 0.5, h * 0.52, w * 0.84);
      ctxE.fillStyle = '#3b82f6';
      ctxE.fillRect(0, h - 10, w, 10);
    }
    return true;
  },

  G129A(ctx, w, h, store, prof, ctxE) {
    // Official GIGI COFFEE (Lot G129A): Midnight navy fascia + electric sky-blue neon GIGI COFFEE
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'LOT G129A', 'COFFEE', 'rgba(186,230,253,0.75)');
    ctx.fillStyle = '#38bdf8';
    ctx.font = `900 ${Math.round(h * 0.36)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'GIGI COFFEE', w * 0.5, h * 0.54, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#38bdf8';
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'GIGI COFFEE', w * 0.5, h * 0.54, w * 0.84);
    }
    return true;
  },

  G130(ctx, w, h, store, prof, ctxE) {
    // Official CHARLES & KEITH (Lot G130): Cool textured travertine stone + minimalist black wide-tracked type
    ctx.fillStyle = '#e5e2dc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4d0c8';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G130', 'FOOTWEAR & BAGS', '#52525b');
    ctx.fillStyle = '#18181b';
    ctx.font = `700 ${Math.round(h * 0.32)}px "Montserrat", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'CHARLES & KEITH', w * 0.5, h * 0.54, 6, w * 0.86);
    if (ctxE) {
      ctxE.fillStyle = '#18181b';
      ctxE.fillRect(0, h - 4, w, 4);
    }
    return true;
  },

  G130A(ctx, w, h, store, prof, ctxE) {
    // Official CÔNG CÀ PHÊ (Lot G130A): Hanoi vintage olive-green + cream-yellow plaque + red underline
    ctx.fillStyle = '#2b3a29';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f0e48c';
    ctx.fillRect(22, 26, w - 44, h - 46);
    ctx.fillStyle = '#15803d';
    ctx.font = `900 ${Math.round(h * 0.30)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CỘNG CÀ PHÊ', w * 0.5, h * 0.49, w * 0.78);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.20, h * 0.68, w * 0.60, 6);
    if (ctxE) {
      ctxE.fillStyle = '#f0e48c';
      ctxE.fillRect(22, 26, w - 44, h - 46);
    }
    return true;
  },

  G135(ctx, w, h, store, prof, ctxE) {
    // Photo-matched MUJI (Lot G135): Muted maroon-brown (#5e363a) fascia + crisp white MUJI 無印良品
    ctx.fillStyle = '#5e363a';
    ctx.fillRect(0, 0, w, h);
    drawMicroLot(ctx, w, h, 'LOT G135', 'KEDAI SERBANEKA', 'rgba(245,245,244,0.72)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.38)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'MUJI  無印良品', w * 0.5, h * 0.54, w * 0.86);
    if (ctxE) {
      ctxE.fillStyle = '#f8fafc';
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'MUJI  無印良品', w * 0.5, h * 0.54, w * 0.86);
    }
    return true;
  },

  G138(ctx, w, h, store, prof, ctxE) {
    // Official LOVE & CO. (Lot G138): Warm champagne-ivory + rose-gold bridal jewellery typography
    ctx.fillStyle = '#f5efe7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c8a64c';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G138', 'BRIDAL JEWELLERY', '#78716c');
    ctx.fillStyle = '#231b15';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LOVE & CO.', w * 0.5, h * 0.54, w * 0.82);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.fillRect(0, h - 6, w, 6);
    }
    return true;
  },

  G139C(ctx, w, h, store, prof, ctxE) {
    // Photo-matched SEPHORA: Matte charcoal fascia + iconic horizontal B&W zebra stripes on edges + glowing white SEPHORA
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    const stripeW = w * 0.14;
    const bands = 6;
    const bh = h / bands;
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#f8fafc' : '#111113';
      ctx.fillRect(0, i * bh, stripeW, bh + 1);
      ctx.fillRect(w - stripeW, i * bh, stripeW, bh + 1);
    }
    drawMicroLot(ctx, w, h, 'LOT G139C', 'KOSMETIK', 'rgba(226,232,240,0.75)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(h * 0.44)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'SEPHORA', w * 0.5, h * 0.54, 16, w * 0.66);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'SEPHORA', w * 0.5, h * 0.54, 16, w * 0.66);
    }
    return true;
  },

  G142(ctx, w, h, store, prof, ctxE) {
    // Official M·A·C COSMETICS (Lot G142): Matte obsidian studio fascia + crisp glowing white M·A·C
    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G142', 'COSMETICS', 'rgba(226,232,240,0.72)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.44)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'M·A·C', w * 0.5, h * 0.54, w * 0.80);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'M·A·C', w * 0.5, h * 0.54, w * 0.80);
    }
    return true;
  },

  G143A(ctx, w, h, store, prof, ctxE) {
    // Official GUARDIAN PHARMACY (Lot G143A): Signature vibrant orange-to-violet gradient + crisp white guardian
    const gGrad = ctx.createLinearGradient(0, 0, w, 0);
    gGrad.addColorStop(0, '#ea580c');
    gGrad.addColorStop(1, '#6d28d9');
    ctx.fillStyle = gGrad;
    ctx.fillRect(0, 0, w, h);
    drawMicroLot(ctx, w, h, 'LOT G143A', 'PHARMACY', 'rgba(255,255,255,0.82)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.40)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'guardian', w * 0.5, h * 0.48, w * 0.82);
    ctx.fillStyle = '#fef08a';
    ctx.font = `700 ${Math.round(h * 0.15)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'HEALTH • BEAUTY • PHARMACY', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.40)}px "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'guardian', w * 0.5, h * 0.48, w * 0.82);
    }
    return true;
  },

  'ow-aeon'(ctx, w, h, store, prof, ctxE) {
    // Photo-matched AEON GF (Supermarket & Wellness) & LG (Electrical, Petemo & Molly Fantasy)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b83b7a';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    const isGF = store && store.floor === 1;
    const label = isGF ? 'AEON' : (store && store.lot === 'LG125A' ? 'AEON ELECTRICAL & PETEMO' : 'AEON');
    const subTag = isGF ? 'SUPERMARKET & WELLNESS' : 'ELECTRICAL • PETEMO • MOLLY FANTASY';
    drawMicroLot(ctx, w, h, store.lot || '', subTag, '#64748b');
    ctx.fillStyle = '#b83b7a';
    ctx.font = `900 ${Math.round(h * (label.length > 8 ? 0.32 : 0.44))}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, label, w * 0.5, h * 0.56, label.length > 8 ? 2 : 18, w * 0.88);
    if (ctxE) {
      ctxE.fillStyle = '#d9468f';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, label, w * 0.5, h * 0.56, label.length > 8 ? 2 : 18, w * 0.88);
    }
    return true;
  },

  // === LG OLD WING HERO STOREFRONTS ===
  LG101(ctx, w, h, store, prof, ctxE) {
    // ALL IT HYPERMARKET: Deep tech navy + electric cyan/red accents
    ctx.fillStyle = '#0f2b5b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, 0, w * 0.16, h - 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.34)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'IT', w * 0.08, h * 0.5, w * 0.14);
    ctx.font = `900 ${Math.round(h * 0.36)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'ALL IT HYPERMARKET', w * 0.56, h * 0.46, w * 0.72);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = `700 ${Math.round(h * 0.15)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'COMPUTERS • GAMING • SMARTPHONES • LOT LG101', w * 0.56, h * 0.76, w * 0.72);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.36)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'ALL IT HYPERMARKET', w * 0.56, h * 0.46, w * 0.72);
      ctxE.fillStyle = '#38bdf8';
      ctxE.fillRect(0, h - 10, w, 10);
    }
    return true;
  },

  LG102(ctx, w, h, store, prof, ctxE) {
    // Official senQ DIGITAL STATION (Lot LG102): Signature crimson + golden-yellow senQ electronics anchor
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'LOT LG102', 'ELECTRONICS', 'rgba(254,240,138,0.82)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'senQ DIGITAL STATION', w * 0.5, h * 0.48, w * 0.86);
    ctx.fillStyle = '#fef08a';
    ctx.font = `700 ${Math.round(h * 0.15)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'OLED TVs • SMART HOME • APPLIANCES', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'senQ DIGITAL STATION', w * 0.5, h * 0.48, w * 0.86);
      ctxE.fillStyle = '#facc15';
      ctxE.fillRect(0, h - 10, w, 10);
    }
    return true;
  },

  LG103(ctx, w, h, store, prof, ctxE) {
    // LO HONG KA: Warm imperial brown & gold bird's nest apothecary
    ctx.fillStyle = '#422006';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#fef08a';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LO HONG KA  老行家', w * 0.5, h * 0.48, w * 0.84);
    ctx.fillStyle = '#fbbf24';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'IMPERIAL BIRD’S NEST & HERBAL WELLNESS', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fef08a';
      ctxE.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'LO HONG KA  老行家', w * 0.5, h * 0.48, w * 0.84);
    }
    return true;
  },

  LG103B(ctx, w, h, store, prof, ctxE) {
    // EU YAN SANG: Classic heritage burgundy + gold TCM apothecary
    ctx.fillStyle = '#5c181e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#fde68a';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Eu Yan Sang  余仁生', w * 0.5, h * 0.48, w * 0.84);
    ctx.fillStyle = '#f59e0b';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'TRADITIONAL CHINESE MEDICINE • EST. 1879', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Eu Yan Sang  余仁生', w * 0.5, h * 0.48, w * 0.84);
    }
    return true;
  },

  LG107(ctx, w, h, store, prof, ctxE) {
    // Official SWEET FLORIST (Lot LG107): Soft floral blush + plum botanical script
    ctx.fillStyle = '#fdf2f8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'LOT LG107', 'FLORIST', '#9d174d');
    ctx.fillStyle = '#831843';
    ctx.font = `italic 700 ${Math.round(h * 0.38)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Sweet Florist', w * 0.5, h * 0.48, w * 0.82);
    ctx.fillStyle = '#be185d';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'FRESH BOUQUETS • ORCHIDS • HAMPERS', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#f472b6';
      ctxE.fillRect(0, h - 8, w, 8);
    }
    return true;
  },

  LG109A5(ctx, w, h, store, prof, ctxE) {
    // Official CIMB ATM (Lot LG109A5): Signature crimson (#be123c) + white double-chevron emblem
    ctx.fillStyle = '#be123c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#881337';
    ctx.fillRect(0, h - 8, w, 8);
    const cx = w * 0.20;
    const cy = h * 0.50;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 28);
    ctx.lineTo(cx + 8, cy - 28);
    ctx.lineTo(cx + 32, cy);
    ctx.lineTo(cx + 8, cy + 28);
    ctx.lineTo(cx - 24, cy + 28);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.fill();
    ctx.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CIMB ATM', cx + 48, h * 0.46, w * 0.66);
    ctx.fillStyle = '#fecdd3';
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, '24-HOUR SELF-SERVICE BANKING • LOT LG109A5', cx + 50, h * 0.76, w * 0.66);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'CIMB ATM', cx + 48, h * 0.46, w * 0.66);
    }
    return true;
  },

  LG110(ctx, w, h, store, prof, ctxE) {
    // Official MINIT COBBLER (Lot LG110): Heritage leather-espresso + antique brass workshop plaque
    ctx.fillStyle = '#2c1e16';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    drawMicroLot(ctx, w, h, 'LOT LG110', 'SERVICES', 'rgba(253,230,138,0.75)');
    ctx.fillStyle = '#fde68a';
    ctx.font = `800 ${Math.round(h * 0.34)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'MINIT COBBLER', w * 0.5, h * 0.48, w * 0.84);
    ctx.fillStyle = '#f59e0b';
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'SHOE REPAIR • KEY DUPLICATION • WATCH BATTERY', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `800 ${Math.round(h * 0.34)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'MINIT COBBLER', w * 0.5, h * 0.48, w * 0.84);
    }
    return true;
  },

  LG116(ctx, w, h, store, prof, ctxE) {
    // Official KO HYANG 고향 (Lot LG116): Korean Country Delights warm timber & terracotta dining hall
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#6b2714');
    grad.addColorStop(1, '#3d160b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#fef3c7';
    ctx.font = `900 ${Math.round(h * 0.38)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'KO HYANG  고향', w * 0.5, h * 0.46, w * 0.84);
    ctx.fillStyle = '#fb923c';
    ctx.font = `700 ${Math.round(h * 0.15)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'KOREAN COUNTRY DELIGHTS • BIBIMBAP • STEWS • LOT LG116', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `900 ${Math.round(h * 0.38)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'KO HYANG  고향', w * 0.5, h * 0.46, w * 0.84);
    }
    return true;
  },

  LG117(ctx, w, h, store, prof, ctxE) {
    // Official I LOVE YOO! (Lot LG117): Vibrant golden-yellow fascia + bold crimson I LOVE YOO!
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'LOT LG117', 'SNACKS & SOYA', '#451a03');
    ctx.fillStyle = '#b91c1c';
    ctx.font = `900 ${Math.round(h * 0.38)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'I LOVE YOO!', w * 0.5, h * 0.48, w * 0.82);
    ctx.fillStyle = '#1c1917';
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'FRESH YOU TIAO • SOYA MILK • PORRIDGE', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fef08a';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  LG120(ctx, w, h, store, prof, ctxE) {
    // Official MAGBIT (Lot LG120): Sleek midnight slate + rose-pink accent fashion accessories boutique
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(0, h - 8, w, 8);
    drawMicroLot(ctx, w, h, 'LOT LG120', 'ACCESSORIES', 'rgba(244,114,182,0.82)');
    ctx.fillStyle = '#f8fafc';
    ctx.font = `800 ${Math.round(h * 0.40)}px "Montserrat", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'MAGBIT', w * 0.5, h * 0.52, 12, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'MAGBIT', w * 0.5, h * 0.52, 12, w * 0.84);
    }
    return true;
  },

  LG121(ctx, w, h, store, prof, ctxE) {
    // Official AK NOODLES HOUSE (Lot LG121): Rich crimson dining fascia + warm gold typography
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'LOT LG121', 'NOODLE HOUSE', 'rgba(254,243,199,0.78)');
    ctx.fillStyle = '#fef3c7';
    ctx.font = `900 ${Math.round(h * 0.34)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'AK NOODLES HOUSE', w * 0.5, h * 0.48, w * 0.84);
    ctx.fillStyle = '#fcd34d';
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'SIGNATURE NOODLES • DUMPLINGS • CLAYPOT', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `900 ${Math.round(h * 0.34)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'AK NOODLES HOUSE', w * 0.5, h * 0.48, w * 0.84);
    }
    return true;
  },

  LG122(ctx, w, h, store, prof, ctxE) {
    // Official SAMTAI YAMCH'A (Lot LG122): Hong Kong dim sum tea-house — dark timber + gold trim
    ctx.fillStyle = '#2c1e16';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#fde68a';
    ctx.font = `800 ${Math.round(h * 0.34)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SAMTAI YAMCH’A  三泰飲茶', w * 0.5, h * 0.46, w * 0.84);
    ctx.fillStyle = '#fbbf24';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'HONG KONG DIM SUM • CONGEE • LOT LG122', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `800 ${Math.round(h * 0.34)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SAMTAI YAMCH’A  三泰飲茶', w * 0.5, h * 0.46, w * 0.84);
    }
    return true;
  },

  LG123(ctx, w, h, store, prof, ctxE) {
    // Official MELAKA CORNER (Lot LG123): Heritage Nyonya mahogany + warm gold lettering
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'LOT LG123', 'PERANAKAN DINING', 'rgba(254,243,199,0.78)');
    ctx.fillStyle = '#fef3c7';
    ctx.font = `800 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'MELAKA CORNER', w * 0.5, h * 0.48, w * 0.84);
    ctx.fillStyle = '#fcd34d';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'NYONYA LAKSA • CHICKEN RICE BALLS • CENDOL', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fef3c7';
      ctxE.font = `800 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'MELAKA CORNER', w * 0.5, h * 0.48, w * 0.84);
    }
    return true;
  }
};

export const backwallPainters = {
  G102(ctx, w, h) {
    // UNIQLO bright white LifeWear folded-knit cubby wall
    ctx.fillStyle = '#f8f8f6';
    ctx.fillRect(0, 0, w, h);
    const cols = 12;
    const rows = 5;
    const palette = ['#e2e8f0', '#cbd5e1', '#fecaca', '#fed7aa', '#fef08a', '#bbf7d0', '#bfdbfe', '#ddd6fe', '#334155', '#1e293b'];
    const padX = 48;
    const padY = 58;
    const cellW = (w - padX * 2) / cols;
    const cellH = (h - padY * 2) / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(padX, padY + r * cellH - 4, w - padX * 2, 6);
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = palette[(r * 3 + c) % palette.length];
        ctx.fillRect(padX + c * cellW + 8, padY + r * cellH + 14, cellW - 16, cellH - 22);
      }
    }
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.5 - 70, 12, 140, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LifeWear', w * 0.5, 29, 128);
    return true;
  },

  G139C(ctx, w, h) {
    // Photo-matched SEPHORA backlit skincare & makeup wall
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    const brands = ['DRUNK ELEPHANT', 'TATCHA', 'CAUDALIE', 'RARE BEAUTY'];
    const tints = ['#fef3c7', '#e9d5ff', '#dcfce7', '#fce7f3'];
    const bayW = (w - 60) / 4;
    for (let i = 0; i < 4; i++) {
      const x = 30 + i * bayW;
      ctx.fillStyle = '#111113';
      ctx.fillRect(x + 6, 36, bayW - 12, 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 18px "Montserrat", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, brands[i], x + bayW * 0.5, 57, bayW - 20);
      ctx.fillStyle = tints[i];
      ctx.fillRect(x + 10, 86, bayW - 20, h - 130);
      for (let s = 0; s < 5; s++) {
        const sy = 116 + s * 68;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x + 14, sy + 42, bayW - 28, 6);
        for (let b = 0; b < 6; b++) {
          ctx.fillStyle = (b + i) % 2 === 0 ? '#ffffff' : '#f472b6';
          ctx.fillRect(x + 22 + b * ((bayW - 52) / 6), sy + 8, 18, 34);
        }
      }
    }
    return true;
  },

  'G117-G118-G119'(ctx, w, h) {
    // SKECHERS illuminated Slip-Ins & Arch Fit sneaker display wall
    ctx.fillStyle = '#131d3a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2b44e0';
    ctx.fillRect(0, 0, w, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 26px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SKECHERS SLIP-INS  •  ARCH FIT  •  GO WALK', w * 0.5, 31, w * 0.88);
    const shoeCols = ['#f8fafc', '#38bdf8', '#ef4444', '#facc15', '#22c55e', '#94a3b8'];
    for (let r = 0; r < 4; r++) {
      const sy = 104 + r * 92;
      ctx.fillStyle = '#334155';
      ctx.fillRect(32, sy + 52, w - 64, 8);
      for (let c = 0; c < 10; c++) {
        ctx.fillStyle = shoeCols[(r + c) % shoeCols.length];
        ctx.fillRect(48 + c * 94, sy + 18, 62, 28);
      }
    }
    return true;
  },

  'G120-G121-G122'(ctx, w, h) {
    // FOOT LOCKER matte-charcoal & orange-red sneaker culture wall
    ctx.fillStyle = '#1c1e22';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e84c22';
    ctx.fillRect(0, 0, w, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'FOOT LOCKER  •  NIKE • ADIDAS • NEW BALANCE • ASICS', w * 0.5, 31, w * 0.88);
    const shoeCols = ['#f8fafc', '#ef4444', '#facc15', '#a855f7', '#38bdf8', '#22c55e'];
    for (let r = 0; r < 4; r++) {
      const sy = 104 + r * 92;
      ctx.fillStyle = '#2d323a';
      ctx.fillRect(32, sy + 52, w - 64, 8);
      for (let c = 0; c < 10; c++) {
        ctx.fillStyle = shoeCols[(r * 2 + c) % shoeCols.length];
        ctx.fillRect(48 + c * 94, sy + 18, 62, 28);
      }
    }
    return true;
  },

  G127(ctx, w, h) {
    // OPULENCE BY FOCUS POINT backlit designer eyewear vitrine wall
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = '#111113';
    ctx.font = '700 22px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'OPULENCE BY FOCUS POINT  •  DESIGNER EYEWEAR', w * 0.5, 27, w * 0.88);
    for (let r = 0; r < 4; r++) {
      const sy = 96 + r * 94;
      ctx.fillStyle = '#27272a';
      ctx.fillRect(36, sy + 44, w - 72, 8);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(36, sy + 40, w - 72, 3);
      for (let c = 0; c < 8; c++) {
        const gx = 72 + c * 114;
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 3;
        ctx.strokeRect(gx, sy + 14, 24, 18);
        ctx.strokeRect(gx + 32, sy + 14, 24, 18);
        ctx.beginPath();
        ctx.moveTo(gx + 24, sy + 22);
        ctx.lineTo(gx + 32, sy + 22);
        ctx.stroke();
      }
    }
    return true;
  },

  LG101(ctx, w, h) {
    // ALL IT HYPERMARKET glowing RGB gaming & laptop showcase wall
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(0.5, '#7c3aed');
    grad.addColorStop(1, '#ef4444');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 26px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'ALL IT HYPERMARKET • GAMING • LAPTOPS • DIY PC', w * 0.5, 27, w * 0.90);
    for (let i = 0; i < 4; i++) {
      const mx = 42 + i * 242;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx, 86, 212, 136);
      ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#a855f7';
      ctx.fillRect(mx + 8, 94, 196, 120);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(mx + 18, 252, 176, 190);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(mx + 18, 252, 176, 190);
    }
    return true;
  },

  LG102(ctx, w, h) {
    // senQ DIGITAL STATION OLED TV wall & smart home appliance showcase
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, 58);
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 26px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'senQ DIGITAL STATION • 4K OLED TVs • SMART HOME', w * 0.5, 29, w * 0.88);
    const screenCols = ['#0284c7', '#7c3aed', '#059669', '#ea580c'];
    for (let i = 0; i < 4; i++) {
      const mx = 36 + i * 244;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(mx, 92, 220, 148);
      ctx.fillStyle = screenCols[i];
      ctx.fillRect(mx + 8, 100, 204, 132);
      ctx.fillStyle = '#27272a';
      ctx.fillRect(mx + 20, 272, 180, 176);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(mx + 20, 272, 180, 8);
    }
    return true;
  },

  LG109A5(ctx, w, h) {
    // CIMB ATM interior self-service terminal hall
    ctx.fillStyle = '#fff1f2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#be123c';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 30px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CIMB ATM • 24-HOUR SELF-SERVICE TERMINAL', w * 0.5, 34, w * 0.88);
    for (let i = 0; i < 4; i++) {
      const ax = 54 + i * 238;
      ctx.fillStyle = '#27272a';
      ctx.fillRect(ax, 108, 196, 340);
      ctx.fillStyle = '#be123c';
      ctx.fillRect(ax + 12, 120, 172, 34);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(ax + 24, 172, 148, 96);
    }
    return true;
  },

  LG116(ctx, w, h) {
    // KO HYANG Korean Country Delights warm menu boards
    ctx.fillStyle = '#3b1c0e';
    ctx.fillRect(0, 0, w, h);
    const dishes = ['DOLSO BIBIMBAP', 'KIMCHI JJIGAE', 'BULGOGI HOTPLATE', 'GINSENG CHICKEN'];
    const cols = ['#b91c1c', '#d97706', '#9a3412', '#78350f'];
    for (let i = 0; i < 4; i++) {
      const sx = 24 + i * 246;
      ctx.fillStyle = cols[i];
      ctx.fillRect(sx, 28, 226, 72);
      ctx.fillStyle = '#fef3c7';
      ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, dishes[i], sx + 113, 64, 210);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(sx + 10, 118, 206, 150);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(sx, 286, 226, 196);
    }
    return true;
  },

  LG103B(ctx, w, h) {
    // EU YAN SANG traditional Chinese herbal medicine apothecary cabinet wall (百子柜)
    ctx.fillStyle = '#4a2614';
    ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 12; c++) {
        const dx = 28 + c * 80;
        const dy = 36 + r * 72;
        ctx.fillStyle = '#6b361c';
        ctx.fillRect(dx, dy, 72, 62);
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 2;
        ctx.strokeRect(dx + 2, dy + 2, 68, 58);
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(dx + 36, dy + 34, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return true;
  }
};

export const kioskSignPainters = {
  'k-ticco-gf'(ctx, w, h) {
    // Official TICCO (Lot GK105): Sleek dark-slate & warm amber gelato/waffle kiosk
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '900 46px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TICCO', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'ARTISAN GELATO • WAFFLES • LOT GK105', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-nespresso'(ctx, w, h) {
    // Official NESPRESSO (Lot GK106): Matte espresso-black + champagne-gold Grand Cru emblem
    ctx.fillStyle = '#181513';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 40px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'NESPRESSO', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#e6c567';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'GRAND CRU COFFEE PAVILION • LOT GK106', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-nadeje'(ctx, w, h) {
    // Photo-matched NADEJE PATISSERIE: Royal navy-blue + gold trim + white Nadeje + red starburst
    ctx.fillStyle = '#22306a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c8a64c';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(w * 0.18, h * 0.5, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 700 48px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Nadeje', w * 0.54, h * 0.44, w * 0.62);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'HANDMADE MILLE CRÊPE • PATISSERIE', w * 0.54, h * 0.78, w * 0.68);
    return true;
  },

  'k-cinnabon'(ctx, w, h) {
    // Photo-matched CINNABON (Lot GK103): Deep royal navy + warm bakery cream
    ctx.fillStyle = '#1a2b56';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c8a64c';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CINNABON', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'BAKE & BREW • FRESH CINNAMON ROLLS • GK103', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-bungkus'(ctx, w, h) {
    // Photo-matched BUNGKUS KAW KAW (LGK105-LGK108): Kopitiam forest-green + golden yellow
    ctx.fillStyle = '#2c3a24';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 36px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'BUNGKUS KAW KAW', w * 0.5, h * 0.44, w * 0.88);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'KOPI • TEH TARIK • NASI LEMAK KOPITIAM', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-jynns-lg'(ctx, w, h) {
    // Official JYNNS (Lot LGK101A): Imperial mahogany + brushed gold bird's nest wellness kiosk
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#fef08a';
    ctx.font = '800 44px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'JYNNS', w * 0.5, h * 0.44, w * 0.80);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'BIRD’S NEST & HERBAL WELLNESS • LGK101A', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-gindaco-lg'(ctx, w, h) {
    // Official GINDACO 銀だこ (Lot LGK102): Fiery crimson + bold golden Japanese takoyaki kiosk
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 40px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'GINDACO  銀だこ', w * 0.5, h * 0.44, w * 0.86);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'CRISPY JAPANESE TAKOYAKI • LOT LGK102', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-chunkndunk-lg'(ctx, w, h) {
    // Official CHUNK & DUNK (Lot LGK102A-LGK103): Royal blue + warm cookie-gold typography
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CHUNK & DUNK', w * 0.5, h * 0.44, w * 0.86);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'SOFT-BAKED COOKIES & MILK • LGK102A-LGK103', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-eggette-lab-lg'(ctx, w, h) {
    // Official EGGETTE LAB (Lot LGK107): Matte black + warm honeycomb-amber waffle branding
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '900 40px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'EGGETTE LAB', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'HONG KONG BUBBLE WAFFLES • LOT LGK107', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-gokugoku-gf'(ctx, w, h) {
    ctx.fillStyle = '#d4d925';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.font = '900 46px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'GOKUGOKU', w * 0.5, h * 0.42, w * 0.86);
    ctx.fillStyle = '#14532d';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'WATERMELON SODA • FRESH FRUIT JUICE', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-coconut-shake-lg'(ctx, w, h) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#16a34a';
    ctx.font = '900 38px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'COCONUT SHAKE', w * 0.5, h * 0.46, w * 0.88);
    ctx.fillStyle = '#15803d';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    fitFillText(ctx, 'FRESH BLENDED • LG OLD WING', w * 0.5, h * 0.78, w * 0.86);
    return true;
  }
};
