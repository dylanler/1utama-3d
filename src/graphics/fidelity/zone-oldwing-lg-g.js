// Stage 3 Fidelity Graphics Registry — Old Wing Lower Ground (LG) & Ground Floor (G)
// Photo-matched brand profiles, backlit emissive fascia signs, interior backwalls, and kiosk signs.

function drawMicroLot(ctx, w, h, lot, category, color = 'rgba(248,250,252,0.72)') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = '600 18px "Plus Jakarta Sans", "Montserrat", sans-serif';
  ctx.textBaseline = 'top';
  if (category) {
    ctx.textAlign = 'left';
    ctx.fillText(category, 28, 16);
  }
  if (lot) {
    ctx.textAlign = 'right';
    ctx.fillText(lot, w - 28, 16);
  }
  ctx.restore();
}

function drawSpacedText(ctx, text, cx, cy, tracking = 0) {
  if (!tracking) {
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, cy);
    return;
  }
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
  let x = cx - totalW * 0.5;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, cy);
    x += widths[i] + tracking;
  }
}

import { fitFillText } from '../textFit.js';

export const brandStyleOverrides = [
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
    match: (store) => store && store.lot === 'G117-G119',
    brandKey: 'ow-g117-skechers-footlocker',
    bg: '#1c2448',
    bg2: '#181a1f',
    fg: '#ffffff',
    accent: '#2b44e0',
    isLight: false,
    fasciaH: 1.36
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
    match: (store) => store && store.lot === 'G139A',
    brandKey: 'ow-g139a-mac-guardian',
    bg: '#141416',
    bg2: '#ea580c',
    fg: '#ffffff',
    accent: '#f97316',
    isLight: false,
    fasciaH: 1.30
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
    match: (store) => store && store.lot === 'G106',
    brandKey: 'ow-g106-watatime-patchi',
    bg: '#111114',
    bg2: '#263042',
    fg: '#ffffff',
    accent: '#d4af37',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'G128',
    brandKey: 'ow-g128-cong-gigi',
    bg: '#2b3a29',
    bg2: '#16213e',
    fg: '#f0e48c',
    accent: '#38bdf8',
    isLight: false,
    fasciaH: 1.26
  },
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
    match: (store) => store && store.lot === 'LG109A',
    brandKey: 'ow-lg109a-maybank',
    bg: '#facc15',
    bg2: '#eab308',
    fg: '#111827',
    accent: '#111827',
    isLight: true,
    fasciaH: 1.30
  },
  {
    match: (store) => store && store.lot === 'LG110',
    brandKey: 'ow-lg110-cimb',
    bg: '#be123c',
    bg2: '#9f1239',
    fg: '#ffffff',
    accent: '#fecdd3',
    isLight: false,
    fasciaH: 1.30
  },
  {
    match: (store) => store && store.lot === 'LG116',
    brandKey: 'ow-lg116-foodstreet',
    bg: '#6c2714',
    bg2: '#4a190c',
    fg: '#fef3c7',
    accent: '#fb923c',
    isLight: false,
    fasciaH: 1.36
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
    match: (store) => store && store.lot === 'LG120',
    brandKey: 'ow-lg120-guardian',
    bg: '#ea580c',
    bg2: '#c2410c',
    fg: '#ffffff',
    accent: '#1d4ed8',
    isLight: false,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG121',
    brandKey: 'ow-lg121-caring',
    bg: '#f8fafc',
    bg2: '#ecfdf5',
    fg: '#15803d',
    accent: '#22c55e',
    isLight: true,
    fasciaH: 1.28
  },
  {
    match: (store) => store && store.lot === 'LG122',
    brandKey: 'ow-lg122-laboheme',
    bg: '#2c221e',
    bg2: '#1f1714',
    fg: '#fde68a',
    accent: '#d97706',
    isLight: false,
    fasciaH: 1.26
  },
  {
    match: (store) => store && store.lot === 'LG123',
    brandKey: 'ow-lg123-bakerscottage',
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
    // Photo-matched UNIQLO (c1_04.jpg & c1_07.jpg): Crisp matte off-white wall with twin crimson-red square plaques!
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
      ctx.fillText(line1, cx, cy - boxS * 0.19);
      ctx.fillText(line2, cx, cy + boxS * 0.21);
      if (ctxE) {
        ctxE.fillStyle = '#b91c1c';
        ctxE.fillRect(cx - boxS * 0.5, cy - boxS * 0.5, boxS, boxS);
        ctxE.fillStyle = '#ffffff';
        ctxE.font = ctx.font;
        ctxE.textAlign = 'center';
        ctxE.textBaseline = 'middle';
        ctxE.fillText(line1, cx, cy - boxS * 0.19);
        ctxE.fillText(line2, cx, cy + boxS * 0.21);
      }
    };
    drawPlaque(w * 0.5 - boxS * 0.5 - gap * 0.5, 'ユニ', 'クロ');
    drawPlaque(w * 0.5 + boxS * 0.5 + gap * 0.5, 'UNI', 'QLO');
    return true;
  },

  G139C(ctx, w, h, store, prof, ctxE) {
    // Photo-matched SEPHORA (c1_05.jpg & c1_08.jpg): Matte charcoal fascia + iconic horizontal B&W zebra stripes on edges + glowing white SEPHORA!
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
    drawSpacedText(ctx, 'SEPHORA', w * 0.5, h * 0.54, 16);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'SEPHORA', w * 0.5, h * 0.54, 16);
    }
    return true;
  },

  G102A(ctx, w, h, store, prof, ctxE) {
    // Photo-matched URBAN REVIVO (c1_07.jpg): Matte dark espresso-charcoal fascia + wide-tracked glowing white URBAN REVIVO
    ctx.fillStyle = '#2a2320';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3d332f';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G102A', 'BUTIK', 'rgba(231,229,228,0.65)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(h * 0.36)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'URBAN REVIVO', w * 0.5, h * 0.55, 10);
    if (ctxE) {
      ctxE.fillStyle = '#f8fafc';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'URBAN REVIVO', w * 0.5, h * 0.55, 10);
    }
    return true;
  },

  'G108-G109'(ctx, w, h, store, prof, ctxE) {
    // Photo-matched COTTON ON (01:49:27 & 01:53:03): Deep terracotta-crimson fascia + bold white backlit block letters
    ctx.fillStyle = '#9b2c2c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    drawMicroLot(ctx, w, h, 'G108-G109', 'BUTIK PAKAIAN', 'rgba(254,226,226,0.75)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.42)}px "Plus Jakarta Sans", "Montserrat", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'COTTON:ON', w * 0.5, h * 0.54, 6);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'COTTON:ON', w * 0.5, h * 0.54, 6);
    }
    return true;
  },

  'G117-G119'(ctx, w, h, store, prof, ctxE) {
    // Photo-matched SKECHERS (cobalt chevron LED) + FOOT LOCKER (charcoal + bold orange-red 3D text) (01:51:03–01:51:27)
    const mid = w * 0.5;
    // Left half: SKECHERS electric cobalt-blue louvered fascia
    ctx.fillStyle = '#1e32a8';
    ctx.fillRect(0, 0, mid, h);
    ctx.fillStyle = '#3b82f6';
    for (let x = 14; x < mid - 12; x += 26) {
      ctx.fillRect(x, 12, 8, h - 24);
    }
    ctx.fillStyle = '#1d32a8';
    ctx.fillRect(mid * 0.08, h * 0.24, mid * 0.84, h * 0.54);
    ctx.fillStyle = '#ffffff';
    ctx.font = `italic 900 ${Math.round(h * 0.34)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SKECHERS', mid * 0.5, h * 0.53, mid * 0.84);

    // Right half: FOOT LOCKER matte charcoal + bright orange-red 3D letters
    ctx.fillStyle = '#1e2024';
    ctx.fillRect(mid, 0, mid, h);
    ctx.fillStyle = '#e84c22';
    ctx.fillRect(mid, h - 10, mid, 10);
    ctx.font = `900 ${Math.round(h * 0.33)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'Foot Locker', mid + mid * 0.5, h * 0.53, mid * 0.84);

    if (ctxE) {
      ctxE.fillStyle = '#2563eb';
      for (let x = 14; x < mid - 12; x += 26) {
        ctxE.fillRect(x, 12, 6, h - 24);
      }
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `italic 900 ${Math.round(h * 0.34)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SKECHERS', mid * 0.5, h * 0.53, mid * 0.84);
      ctxE.fillStyle = '#ff5a2c';
      ctxE.font = `900 ${Math.round(h * 0.33)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      fitFillText(ctxE, 'Foot Locker', mid + mid * 0.5, h * 0.53, mid * 0.84);
    }
    return true;
  },

  G126(ctx, w, h, store, prof, ctxE) {
    // Photo-matched TOMEI (01:50:15): Cool light-grey matte fascia (#b8bbc0) + glowing white TOMEI 3D letters
    ctx.fillStyle = '#b8bbc0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, h - 6, w, 6);
    drawMicroLot(ctx, w, h, 'LOT G126', 'KEDAI EMAS', '#374151');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.44)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'TOMEI', w * 0.5, h * 0.54, 18);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'TOMEI', w * 0.5, h * 0.54, 18);
    }
    return true;
  },

  G135(ctx, w, h, store, prof, ctxE) {
    // Photo-matched MUJI (01:47:03): Muted maroon-brown (#5e363a) fascia + crisp white MUJI 無印良品
    ctx.fillStyle = '#5e363a';
    ctx.fillRect(0, 0, w, h);
    drawMicroLot(ctx, w, h, 'LOT G135', 'KEDAI SERBANEKA', 'rgba(245,245,244,0.72)');
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.38)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MUJI  無印良品', w * 0.5, h * 0.54);
    if (ctxE) {
      ctxE.fillStyle = '#f8fafc';
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('MUJI  無印良品', w * 0.5, h * 0.54);
    }
    return true;
  },

  G106(ctx, w, h, store, prof, ctxE) {
    // Photo-matched PATCHI (jet-black + white floral emblem) + WATATIME (deep navy-slate + gold) (01:53:39)
    const mid = w * 0.5;
    ctx.fillStyle = '#263042';
    ctx.fillRect(0, 0, mid, h);
    ctx.fillStyle = '#d4af37';
    ctx.font = `700 ${Math.round(h * 0.32)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WATATIME', mid * 0.5, h * 0.54);

    ctx.fillStyle = '#111114';
    ctx.fillRect(mid, 0, mid, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(h * 0.34)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('Patchi', mid + mid * 0.5, h * 0.50);
    ctx.fillStyle = '#d4af37';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('KEDAI COKLAT', mid + mid * 0.5, h * 0.78);

    if (ctxE) {
      ctxE.fillStyle = '#facc15';
      ctxE.font = `700 ${Math.round(h * 0.32)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('WATATIME', mid * 0.5, h * 0.54);
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `700 ${Math.round(h * 0.34)}px "Plus Jakarta Sans", sans-serif`;
      ctxE.fillText('Patchi', mid + mid * 0.5, h * 0.50);
    }
    return true;
  },

  G139A(ctx, w, h, store, prof, ctxE) {
    // Photo-matched M·A·C + GUARDIAN PHARMACY COSMETICS (c1_03.jpg)
    const mid = w * 0.44;
    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, mid, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(h * 0.40)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M·A·C', mid * 0.5, h * 0.54);

    const gGrad = ctx.createLinearGradient(mid, 0, w, 0);
    gGrad.addColorStop(0, '#ea580c');
    gGrad.addColorStop(1, '#6d28d9');
    ctx.fillStyle = gGrad;
    ctx.fillRect(mid, 0, w - mid, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.36)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('guardian', mid + (w - mid) * 0.5, h * 0.46);
    ctx.font = `700 ${Math.round(h * 0.16)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('PHARMACY • COSMETICS', mid + (w - mid) * 0.5, h * 0.78);

    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `800 ${Math.round(h * 0.40)}px "Montserrat", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('M·A·C', mid * 0.5, h * 0.54);
      ctxE.fillStyle = '#fef08a';
      ctxE.font = `900 ${Math.round(h * 0.36)}px "Plus Jakarta Sans", sans-serif`;
      ctxE.fillText('guardian', mid + (w - mid) * 0.5, h * 0.46);
    }
    return true;
  },

  G128(ctx, w, h, store, prof, ctxE) {
    // Photo-matched CÔNG CÀ PHÊ (olive/yellow box + red underline) & GIGI COFFEE (blue neon) (01:48:03)
    const mid = w * 0.52;
    ctx.fillStyle = '#2d3b2b';
    ctx.fillRect(0, 0, mid, h);
    ctx.fillStyle = '#f0e48c';
    ctx.fillRect(24, 24, mid - 48, h - 48);
    ctx.fillStyle = '#15803d';
    ctx.font = `900 ${Math.round(h * 0.28)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CỘNG CÀ PHÊ', mid * 0.5, h * 0.48, mid - 72);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(mid * 0.22, h * 0.66, mid * 0.56, 6);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(mid, 0, w - mid, h);
    ctx.fillStyle = '#38bdf8';
    ctx.font = `800 ${Math.round(h * 0.30)}px "Montserrat", sans-serif`;
    fitFillText(ctx, 'GIGI COFFEE', mid + (w - mid) * 0.5, h * 0.52, (w - mid) * 0.86);

    if (ctxE) {
      ctxE.fillStyle = '#f0e48c';
      ctxE.fillRect(24, 24, mid - 48, h - 48);
      ctxE.fillStyle = '#38bdf8';
      ctxE.font = `800 ${Math.round(h * 0.30)}px "Montserrat", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'GIGI COFFEE', mid + (w - mid) * 0.5, h * 0.52, (w - mid) * 0.86);
    }
    return true;
  },

  'ow-aeon'(ctx, w, h, store, prof, ctxE) {
    // Photo-matched AEON GF & LG (01:50:27): Crisp white fascia + iconic magenta-pink AEON logo (#b83b7a)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b83b7a';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    const isSuper = (store.name || '').toUpperCase().includes('SUPERMARKET');
    drawMicroLot(ctx, w, h, store.lot || '', isSuper ? 'PASAR RAYA' : 'GEDUNG MEMBELI-BELAH', '#64748b');
    ctx.fillStyle = '#b83b7a';
    ctx.font = `900 ${Math.round(h * 0.44)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, isSuper ? 'AEON SUPERMARKET' : 'AEON', w * 0.5, h * 0.54, isSuper ? 4 : 18);
    if (ctxE) {
      ctxE.fillStyle = '#d9468f';
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, isSuper ? 'AEON SUPERMARKET' : 'AEON', w * 0.5, h * 0.54, isSuper ? 4 : 18);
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
    ctx.fillText('IT', w * 0.08, h * 0.5);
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

  LG109A(ctx, w, h, store, prof, ctxE) {
    // MAYBANK: Iconic Maybank yellow (#facc15) + stylized black tiger crest + bold Maybank
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, h - 8, w, 8);
    // Stylized geometric tiger-head badge
    const bx = w * 0.24;
    const by = h * 0.50;
    const br = h * 0.30;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(bx - br * 0.5, by - br * 0.35);
    ctx.lineTo(bx + br * 0.5, by - br * 0.35);
    ctx.lineTo(bx, by + br * 0.52);
    ctx.closePath();
    ctx.fill();
    const mbMaxW = Math.max(180, w - (bx + br + 44));
    ctx.fillStyle = '#111827';
    ctx.font = `900 ${Math.round(h * 0.42)}px "Plus Jakarta Sans", "Montserrat", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Maybank', bx + br + 22, h * 0.48, mbMaxW);
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'ATM • CDM • BRANCH  |  LOT LG109A', bx + br + 24, h * 0.78, mbMaxW);
    if (ctxE) {
      ctxE.fillStyle = '#eab308';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  LG110(ctx, w, h, store, prof, ctxE) {
    // CIMB BANK: Deep signature crimson (#be123c) + white forward chevron emblem + CIMB BANK
    ctx.fillStyle = '#be123c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#881337';
    ctx.fillRect(0, h - 8, w, 8);
    // White double-chevron emblem
    const cx = w * 0.22;
    const cy = h * 0.50;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 30);
    ctx.lineTo(cx + 8, cy - 30);
    ctx.lineTo(cx + 34, cy);
    ctx.lineTo(cx + 8, cy + 30);
    ctx.lineTo(cx - 26, cy + 30);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.fill();
    const cimbMaxW = Math.max(180, w - (cx + 76));
    ctx.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CIMB BANK', cx + 52, h * 0.48, cimbMaxW);
    ctx.fillStyle = '#fecdd3';
    ctx.font = `700 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, '24-HOUR ATM • SELF-SERVICE BANKING  |  LG110', cx + 54, h * 0.78, cimbMaxW);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'CIMB BANK', cx + 52, h * 0.48, cimbMaxW);
    }
    return true;
  },

  LG116(ctx, w, h, store, prof, ctxE) {
    // FOOD STREET: Warm heritage timber/terracotta with glowing golden lantern motif
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#7c2d12');
    grad.addColorStop(1, '#451a03');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#fef3c7';
    ctx.font = `900 ${Math.round(h * 0.38)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'FOOD STREET  美食街', w * 0.5, h * 0.46, w * 0.84);
    ctx.fillStyle = '#fb923c';
    ctx.font = `700 ${Math.round(h * 0.16)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'MALAYSIAN HAWKER FAVORITES • NOODLES • CLAYPOT • LOT LG116', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `900 ${Math.round(h * 0.38)}px "Montserrat", "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'FOOD STREET  美食街', w * 0.5, h * 0.46, w * 0.84);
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
    ctx.fillText('Eu Yan Sang  余仁生', w * 0.5, h * 0.48);
    ctx.fillStyle = '#f59e0b';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('TRADITIONAL CHINESE MEDICINE • EST. 1879', w * 0.5, h * 0.78);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('Eu Yan Sang  余仁生', w * 0.5, h * 0.48);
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
    ctx.fillText('LO HONG KA  老行家', w * 0.5, h * 0.48);
    ctx.fillStyle = '#fbbf24';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('IMPERIAL BIRD’S NEST & HERBAL WELLNESS', w * 0.5, h * 0.78);
    if (ctxE) {
      ctxE.fillStyle = '#fef08a';
      ctxE.font = `700 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('LO HONG KA  老行家', w * 0.5, h * 0.48);
    }
    return true;
  },

  LG120(ctx, w, h, store, prof, ctxE) {
    // GUARDIAN PHARMACY LG: Vibrant orange & blue pharmacy fascia
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(h * 0.42)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('guardian', w * 0.5, h * 0.44);
    ctx.fillStyle = '#ffedd5';
    ctx.font = `700 ${Math.round(h * 0.15)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('HEALTH & BEAUTY PHARMACY • LOT LG120', w * 0.5, h * 0.74);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = `900 ${Math.round(h * 0.42)}px "Plus Jakarta Sans", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('guardian', w * 0.5, h * 0.44);
    }
    return true;
  },

  LG121(ctx, w, h, store, prof, ctxE) {
    // CARING PHARMACY LG: Clean white & emerald green with pharmacy cross
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, h - 10, w, 10);
    // Green cross
    const cx = w * 0.18;
    const cy = h * 0.48;
    ctx.fillRect(cx - 10, cy - 28, 20, 56);
    ctx.fillRect(cx - 28, cy - 10, 56, 20);
    const carMaxW = Math.max(180, w - (cx + 68));
    ctx.fillStyle = '#15803d';
    ctx.font = `900 ${Math.round(h * 0.36)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CARiNG PHARMACY', cx + 44, h * 0.46, carMaxW);
    ctx.fillStyle = '#475569';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    fitFillText(ctx, 'LICENSED PHARMACISTS • LOT LG121', cx + 46, h * 0.76, carMaxW);
    if (ctxE) {
      ctxE.fillStyle = '#22c55e';
      ctxE.fillRect(cx - 10, cy - 28, 20, 56);
      ctxE.fillRect(cx - 28, cy - 10, 56, 20);
    }
    return true;
  },

  LG122(ctx, w, h, store, prof, ctxE) {
    // LA BOHEME BAKERY
    ctx.fillStyle = '#2c221e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#fde68a';
    ctx.font = `italic 700 ${Math.round(h * 0.40)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('La Boheme', w * 0.5, h * 0.46);
    ctx.fillStyle = '#fbbf24';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('ARTISAN BAKERY & COFFEE • LOT LG122', w * 0.5, h * 0.78);
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = `italic 700 ${Math.round(h * 0.40)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('La Boheme', w * 0.5, h * 0.46);
    }
    return true;
  },

  LG123(ctx, w, h, store, prof, ctxE) {
    // BAKER'S COTTAGE
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#fef3c7';
    ctx.font = `800 ${Math.round(h * 0.36)}px "Georgia", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Baker’s Cottage', w * 0.5, h * 0.46);
    ctx.fillStyle = '#fcd34d';
    ctx.font = `600 ${Math.round(h * 0.14)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('FRESH PASTRIES • EGG TARTS • ROAST CHICKEN', w * 0.5, h * 0.76);
    if (ctxE) {
      ctxE.fillStyle = '#fef3c7';
      ctxE.font = `800 ${Math.round(h * 0.36)}px "Georgia", serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillText('Baker’s Cottage', w * 0.5, h * 0.46);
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
    // Red square LIFEWEAR header badge
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.5 - 70, 12, 140, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LifeWear', w * 0.5, 29);
    return true;
  },

  G139C(ctx, w, h) {
    // Photo-matched SEPHORA backlit skincare & makeup wall (c1_05.jpg: Drunk Elephant, Tatcha, Caudalie, Rare Beauty)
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
      ctx.fillText(brands[i], x + bayW * 0.5, 57);
      // Glowing backlit display bay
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

  'G117-G119'(ctx, w, h) {
    // SKECHERS / FOOT LOCKER illuminated sneaker display wall (01:51:03)
    ctx.fillStyle = '#1e2024';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2b44e0';
    ctx.fillRect(0, 0, w * 0.5, 62);
    ctx.fillStyle = '#e84c22';
    ctx.fillRect(w * 0.5, 0, w * 0.5, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SKECHERS SLIP-INS', w * 0.25, 31);
    ctx.fillText('LACOSTE • PUMA • ASICS • NB', w * 0.75, 31);
    const shoeCols = ['#f8fafc', '#ef4444', '#38bdf8', '#facc15', '#22c55e', '#a855f7'];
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
    ctx.fillText('ALL IT HYPERMARKET • GAMING • LAPTOPS • DIY PC', w * 0.5, 27);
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

  LG109A(ctx, w, h) {
    // MAYBANK interior teller & ATM banking hall
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#111827';
    ctx.font = '900 30px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Maybank • Humanising Financial Services', w * 0.5, 34);
    for (let i = 0; i < 4; i++) {
      const ax = 54 + i * 238;
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(ax, 108, 196, 340);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(ax + 12, 120, 172, 34);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ax + 24, 172, 148, 96);
    }
    return true;
  },

  LG110(ctx, w, h) {
    // CIMB BANK interior ATM & service counters
    ctx.fillStyle = '#fff1f2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#be123c';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 30px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CIMB BANK • SELF-SERVICE TERMINAL', w * 0.5, 34);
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
    // FOOD STREET warm Malaysian hawker stall menu boards
    ctx.fillStyle = '#3b1c0e';
    ctx.fillRect(0, 0, w, h);
    const stalls = ['PENANG CHAR KWAY TEOW', 'CLAYPOT CHICKEN RICE', 'IPOH HOR FUN', 'LAKSA & NASI LEMAK'];
    const cols = ['#dc2626', '#d97706', '#15803d', '#b45309'];
    for (let i = 0; i < 4; i++) {
      const sx = 24 + i * 246;
      ctx.fillStyle = cols[i];
      ctx.fillRect(sx, 28, 226, 72);
      ctx.fillStyle = '#fef3c7';
      ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stalls[i], sx + 113, 64);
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
  'k-gokugoku-gf'(ctx, w, h) {
    // Photo-matched GOKUGOKU (01:52:03): Vibrant chartreuse-yellow (#d4d925) with bold green typography
    ctx.fillStyle = '#d4d925';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.font = '900 46px "Montserrat", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GOKUGOKU', w * 0.5, h * 0.42);
    ctx.fillStyle = '#14532d';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WATERMELON SODA • FRESH FRUIT JUICE', w * 0.5, h * 0.76);
    return true;
  },

  'k-famous-amos-gf'(ctx, w, h) {
    // Photo-matched FAMOUS AMOS (c1_01.jpg): Warm terracotta-orange (#d97c36) with purple-outlined white cursive Famous Amos
    ctx.fillStyle = '#d97c36';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#581c87';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.font = 'italic 900 48px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#4c1d95';
    ctx.strokeText('Famous Amos', w * 0.5, h * 0.44);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Famous Amos', w * 0.5, h * 0.44);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('FRESHLY BAKED CHOCOLATE CHIP COOKIES', w * 0.5, h * 0.78);
    return true;
  },

  'k-coconut-shake-lg'(ctx, w, h) {
    // Photo-matched MR. COCONUT SHAKE (c1_02.jpg): Crisp white with bright lime-green neon lettering
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#16a34a';
    ctx.font = '900 38px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('COCONUT SHAKE', w * 0.5, h * 0.46);
    ctx.fillStyle = '#15803d';
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('FRESH BLENDED • LG OLD WING', w * 0.5, h * 0.78);
    return true;
  },

  'k-nadeje'(ctx, w, h) {
    // Photo-matched NADEJE PATISSERIE (01:50:39, 01:52:03): Royal navy-blue + gold trim + white Nadeje + red starburst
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
    ctx.fillText('Nadeje', w * 0.54, h * 0.44);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('HANDMADE MILLE CRÊPE • PATISSERIE', w * 0.54, h * 0.78);
    return true;
  },

  'k-cinnabon'(ctx, w, h) {
    // Photo-matched WHITTARD OF CHELSEA 1886 & CINNABON (01:50:15)
    ctx.fillStyle = '#26282b';
    ctx.fillRect(0, 0, w * 0.46, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WHITTARD', w * 0.23, h * 0.42);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 14px "Georgia", serif';
    ctx.fillText('CHELSEA 1886', w * 0.23, h * 0.70);

    ctx.fillStyle = '#1a2b56';
    ctx.fillRect(w * 0.46, 0, w * 0.54, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px "Montserrat", sans-serif';
    ctx.fillText('CINNABON', w * 0.73, h * 0.44);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('BAKE & BREW', w * 0.73, h * 0.74);
    return true;
  }
};
