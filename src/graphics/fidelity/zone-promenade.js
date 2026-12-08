// ============================================================================
// FIDELITY GRAPHICS — PROMENADE LINK (LG–3F)
// Photo-matched Brand Styles, Fascia Painters, Backwalls & Kiosk Signboards
// Round 35: 100% fitFillText, Official Directory Alignment & Video Audit Fixes
// ============================================================================
import { fitFillText } from '../textFit.js';

export const brandStyleOverrides = [
  // --- LG PROMENADE ---
  {
    match: 'LG218',
    brandKey: 'pr-yong-sheng',
    facadeType: 'cafe-patisserie',
    materialStyle: 'yong-sheng-crimson',
    displayTitle: 'YONG SHENG',
    subTag: 'TRADITIONAL GIFT SHOP • PASTRIES',
    bg: '#8c2318',
    bg2: '#5c140d',
    fg: '#fef3c7',
    accent: '#d4af37',
    isLight: false
  },
  {
    match: 'LG221',
    brandKey: 'pr-focus-point',
    facadeType: 'luxury-fashion',
    materialStyle: 'focus-point-navy',
    displayTitle: 'FOCUS POINT',
    subTag: 'OPTICAL & EYEWEAR SPECIALIST',
    bg: '#172554',
    bg2: '#0f172a',
    fg: '#ffffff',
    accent: '#38bdf8',
    isLight: false
  },
  {
    match: 'LG222',
    brandKey: 'pr-jungle-house',
    facadeType: 'cafe-patisserie',
    materialStyle: 'jungle-house-honey',
    displayTitle: 'JUNGLE HOUSE',
    subTag: 'RAW RAINFOREST HONEY',
    bg: '#5c3317',
    bg2: '#3b1f0d',
    fg: '#fef08a',
    accent: '#facc15',
    isLight: false
  },
  {
    match: 'LG211B',
    brandKey: 'pr-vivo',
    facadeType: 'tech-flagship',
    materialStyle: 'vivo-white-cobalt',
    displayTitle: 'vivo',
    subTag: 'ZEISS IMAGING EXPERIENCE STORE',
    bg: '#f8fafc',
    bg2: '#e2e8f0',
    fg: '#2563eb',
    accent: '#3b82f6',
    isLight: true
  },
  {
    match: 'P289',
    brandKey: 'pr-sealantis',
    facadeType: 'sports-flagship',
    materialStyle: 'sealantis-aqua',
    displayTitle: 'SEALANTIS',
    subTag: 'PADI 5★ INDOOR DIVE CENTRE',
    bg: '#0c4a6e',
    bg2: '#082f49',
    fg: '#e0f2fe',
    accent: '#38bdf8',
    isLight: false
  },

  // --- GF PROMENADE ---
  {
    match: 'G213A',
    brandKey: 'pr-putien',
    facadeType: 'casual-dining',
    materialStyle: 'putien-slate-sky',
    displayTitle: 'PUTIEN 莆田',
    subTag: 'MICHELIN FUJIAN CUISINE',
    bg: '#334155',
    bg2: '#1e293b',
    fg: '#ffffff',
    accent: '#7cb3cf',
    isLight: false
  },
  {
    match: 'G212',
    brandKey: 'pr-lavender',
    facadeType: 'cafe-patisserie',
    materialStyle: 'lavender-plum',
    displayTitle: 'Lavender',
    subTag: 'BAKERY & PATISSERIE',
    bg: '#3a323c',
    bg2: '#272129',
    fg: '#ffffff',
    accent: '#d8b4fe',
    isLight: false
  },
  {
    match: 'G210C',
    brandKey: 'pr-tai-er',
    facadeType: 'casual-dining',
    materialStyle: 'taier-black-slat',
    displayTitle: 'TAI ER 太二',
    subTag: 'SICHUAN CUISINE',
    bg: '#121316',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false
  },
  {
    match: 'G215-G216',
    brandKey: 'pr-johnnys',
    facadeType: 'casual-dining',
    materialStyle: 'johnnys-forest-green',
    displayTitle: 'JOHNNY’S RESTAURANT',
    subTag: 'THAI STEAMBOAT & CUISINE',
    bg: '#2e6e42',
    bg2: '#171717',
    fg: '#ffffff',
    accent: '#4ade80',
    isLight: false
  },
  {
    match: 'G211',
    brandKey: 'pr-chicken-rice',
    facadeType: 'casual-dining',
    materialStyle: 'tcrs-crimson-gold',
    displayTitle: 'THE CHICKEN RICE SHOP',
    subTag: 'HAINANESE CHICKEN RICE • HALAL',
    bg: '#991b1b',
    bg2: '#7f1d1d',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false
  },
  {
    match: 'G201',
    brandKey: 'pr-sun-moulin',
    facadeType: 'cafe-patisserie',
    materialStyle: 'sun-moulin-sage',
    displayTitle: 'SUNMOULIN',
    subTag: 'JAPANESE ARTISAN BAKERY',
    bg: '#eef2eb',
    bg2: '#dce6d8',
    fg: '#166534',
    accent: '#4ade80',
    isLight: true
  },
  {
    match: 'G203A-G205-G206',
    brandKey: 'pr-tgi-fridays',
    facadeType: 'casual-dining',
    materialStyle: 'fridays-red-stripe',
    displayTitle: 'TGI FRIDAYS',
    subTag: 'AMERICAN GRILL & BAR',
    bg: '#991b1b',
    bg2: '#18181b',
    fg: '#ffffff',
    accent: '#fef2f2',
    isLight: false
  },

  // --- 1F PROMENADE ---
  {
    match: 'F202-F203',
    brandKey: 'pr-cu-mart',
    facadeType: 'open-market',
    materialStyle: 'cu-purple-lime',
    displayTitle: 'CU 씨유',
    subTag: 'KEDAI SERBANEKA • KOREA NO.1',
    bg: '#6d28d9',
    bg2: '#4c1d95',
    fg: '#ffffff',
    accent: '#84cc16',
    isLight: false
  },
  {
    match: 'F220',
    brandKey: 'pr-ecesis',
    facadeType: 'luxury-fashion',
    materialStyle: 'ecesis-alabaster',
    displayTitle: 'ECESIS',
    subTag: 'CONTEMPORARY WOMENSWEAR',
    bg: '#f3efe8',
    bg2: '#e7e0d4',
    fg: '#1c1917',
    accent: '#78716c',
    isLight: true
  },
  {
    match: 'F220B',
    brandKey: 'pr-hydro-flask',
    facadeType: 'sports-flagship',
    materialStyle: 'hydro-flask-slate',
    displayTitle: 'HYDRO FLASK',
    subTag: 'TEMPSHIELD INSULATED HYDRATION',
    bg: '#0f172a',
    bg2: '#1e293b',
    fg: '#ffffff',
    accent: '#22d3ee',
    isLight: false
  },
  {
    match: 'F223',
    brandKey: 'pr-watsons',
    facadeType: 'beauty-flagship',
    materialStyle: 'watsons-teal',
    displayTitle: 'watsons',
    subTag: 'LOOK GOOD • DO GOOD • FEEL GREAT',
    bg: '#0097a7',
    bg2: '#007b8a',
    fg: '#ffffff',
    accent: '#67e8f9',
    isLight: false
  },
  {
    match: 'F221B',
    brandKey: 'pr-bega',
    facadeType: 'luxury-fashion',
    materialStyle: 'bega-cream-bronze',
    displayTitle: 'BEGA',
    subTag: 'CONTEMPORARY WOMENSWEAR',
    bg: '#ede6da',
    bg2: '#dfd4c4',
    fg: '#1c1814',
    accent: '#8b6a44',
    isLight: true
  },

  // --- 2F PROMENADE ---
  {
    match: 'S202C',
    brandKey: 'pr-trapo',
    facadeType: 'tech-flagship',
    materialStyle: 'trapo-white-cobalt',
    displayTitle: 'TRAPO',
    subTag: 'PRECISION CAR MATS & ACCESSORIES',
    bg: '#edf0f4',
    bg2: '#dfe4ea',
    fg: '#1d4ed8',
    accent: '#3b82f6',
    isLight: true
  },
  {
    match: 'S202D',
    brandKey: 'pr-inside-scoop',
    facadeType: 'cafe-patisserie',
    materialStyle: 'inside-scoop-chartreuse',
    displayTitle: 'INSIDE SCOOP',
    subTag: 'MALAYSIAN ARTISANAL ICE CREAM',
    bg: '#d4d838',
    bg2: '#c4c830',
    fg: '#1e293b',
    accent: '#ffffff',
    isLight: true
  },
  {
    match: 'S212',
    brandKey: 'pr-restoerun',
    facadeType: 'sports-flagship',
    materialStyle: 'restoerun-terracotta',
    displayTitle: 'Res|Toe|Run',
    subTag: 'KEDAI KASUT • FOOTWEAR BOUTIQUE',
    bg: '#f4f4f5',
    bg2: '#e4e4e7',
    fg: '#18181b',
    accent: '#b94130',
    isLight: true
  },
  {
    match: 'S213A2',
    brandKey: 'pr-itsu',
    facadeType: 'luxury-fashion',
    materialStyle: 'itsu-white',
    displayTitle: 'ITSU 御手',
    subTag: 'JAPANESE MASSAGE CHAIRS & WELLNESS',
    bg: '#f4f4f5',
    bg2: '#e5e7eb',
    fg: '#111827',
    accent: '#2563eb',
    isLight: true
  },
  {
    match: 'S216A',
    brandKey: 'pr-celeb-fit',
    facadeType: 'sports-flagship',
    materialStyle: 'celeb-fit-purple',
    displayTitle: 'CELEBRITY FITNESS',
    subTag: 'PUSAT GIMNASIUM • S-216A',
    bg: '#18181b',
    bg2: '#0f1014',
    fg: '#ffffff',
    accent: '#a855f7',
    isLight: false
  },
  {
    match: 'S218',
    brandKey: 'pr-north-face',
    facadeType: 'sports-flagship',
    materialStyle: 'tnf-black-red',
    displayTitle: 'THE NORTH FACE',
    subTag: 'NEVER STOP EXPLORING',
    bg: '#111113',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#dc2626',
    isLight: false
  },
  {
    match: 'S218B',
    brandKey: 'pr-shojikiya',
    facadeType: 'cafe-patisserie',
    materialStyle: 'shojikiya-reed-arch',
    displayTitle: 'shojikiya',
    subTag: 'JAPANESE SNACKS & CONFECTIONERY',
    bg: '#d6c3a5',
    bg2: '#b89f7d',
    fg: '#ffffff',
    accent: '#78716c',
    isLight: true
  }
];

function drawLotMicroTag(ctx, w, text, color = 'rgba(255,255,255,0.58)') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = '600 18px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  fitFillText(ctx, text, w - 22, 12, w * 0.38);
  ctx.restore();
}

export const fasciaPainters = {
  // --- LG PROMENADE ---
  LG218: (ctx, w, h, store, prof, ctxE) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#6b1911');
    g.addColorStop(0.5, '#8c2318');
    g.addColorStop(1, '#6b1911');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 12, w - 28, h - 24);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 72px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '榮成禮坊  YONG SHENG', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'TRADITIONAL HANDMADE PASTRIES & GIFT SHOP', w * 0.5, h * 0.78, w * 0.82);
    drawLotMicroTag(ctx, w, 'LOT LG218', 'rgba(254,243,199,0.72)');
    if (ctxE) {
      ctxE.fillStyle = '#fde68a';
      ctxE.font = '800 72px "Georgia", serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, '榮成禮坊  YONG SHENG', w * 0.5, h * 0.44, w * 0.84);
    }
    return true;
  },

  LG221: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#172554';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 78px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'FOCUS POINT', w * 0.5, h * 0.45, w * 0.84);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'OPTICAL • DESIGNER EYEWEAR & CONTACT LENSES', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT LG221');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 78px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'FOCUS POINT', w * 0.5, h * 0.45, w * 0.84);
    }
    return true;
  },

  LG211B: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#2563eb';
    ctx.font = '900 96px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'vivo', w * 0.5, h * 0.46, w * 0.60);
    ctx.fillStyle = '#475569';
    ctx.font = '600 21px "Inter", sans-serif';
    fitFillText(ctx, 'FLAGSHIP EXPERIENCE STORE • ZEISS IMAGING', w * 0.5, h * 0.80, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT LG211B', 'rgba(30,41,59,0.55)');
    if (ctxE) {
      ctxE.fillStyle = '#3b82f6';
      ctxE.font = '900 96px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'vivo', w * 0.5, h * 0.46, w * 0.60);
    }
    return true;
  },

  LG222: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#4e2b14';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(250,204,21,0.28)';
    ctx.lineWidth = 3;
    for (let hx = 50; hx < w; hx += 120) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        const px = hx + Math.cos(a) * 32;
        const py = h * 0.5 + Math.sin(a) * 32;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.fillStyle = '#fef08a';
    ctx.font = '800 76px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'JUNGLE HOUSE', w * 0.5, h * 0.46, w * 0.84);
    ctx.fillStyle = '#facc15';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'RAW RAINFOREST HONEY • BOTANICAL BAR', w * 0.5, h * 0.79, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT LG222');
    if (ctxE) {
      ctxE.fillStyle = '#facc15';
      ctxE.font = '800 76px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'JUNGLE HOUSE', w * 0.5, h * 0.46, w * 0.84);
    }
    return true;
  },

  P289: (ctx, w, h, store, prof, ctxE) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#082f49');
    grad.addColorStop(0.5, '#0c4a6e');
    grad.addColorStop(1, '#082f49');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '900 84px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SEALANTIS DIVE CENTRE', w * 0.5, h * 0.45, w * 0.84);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '700 24px "Inter", sans-serif';
    fitFillText(ctx, 'PADI 5★ INDOOR SCUBA TRAINING POOL • PROMENADE', w * 0.5, h * 0.79, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT P289');
    if (ctxE) {
      ctxE.fillStyle = '#38bdf8';
      ctxE.fillRect(0, h - 10, w, 10);
      ctxE.fillStyle = '#bae6fd';
      ctxE.font = '900 84px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SEALANTIS DIVE CENTRE', w * 0.5, h * 0.45, w * 0.84);
    }
    return true;
  },

  // --- GF PROMENADE ---
  G213A: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7cb3cf';
    ctx.fillRect(0, 0, 128, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 44px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '莆', 64, h * 0.34, 100);
    fitFillText(ctx, '田', 64, h * 0.68, 100);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 86px "Montserrat", "Inter", sans-serif';
    fitFillText(ctx, 'PUTIEN', w * 0.54, h * 0.46, w * 0.66);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 20px "Inter", sans-serif';
    fitFillText(ctx, 'MICHELIN ONE-STAR • FUJIAN CUISINE', w * 0.54, h * 0.80, w * 0.68);
    drawLotMicroTag(ctx, w, 'LOT G213A');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '700 86px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'PUTIEN', w * 0.54, h * 0.46, w * 0.66);
    }
    return true;
  },

  G212: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#3a323c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 600 104px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Lavender', w * 0.5, h * 0.50, w * 0.82);
    drawLotMicroTag(ctx, w, 'LOT G212');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = 'italic 600 104px "Georgia", serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Lavender', w * 0.5, h * 0.50, w * 0.82);
    }
    return true;
  },

  G210C: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#121316';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let sy = 12; sy < h; sy += 20) {
      ctx.fillRect(0, sy, w, 4);
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 84px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '太二  TAI ER', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#facc15';
    ctx.font = '800 26px "Inter", sans-serif';
    fitFillText(ctx, 'SICHUAN CUISINE • HIDANGAN SICHUAN', w * 0.5, h * 0.79, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT G210C');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 84px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, '太二  TAI ER', w * 0.5, h * 0.44, w * 0.84);
      ctxE.fillStyle = '#facc15';
      ctxE.font = '800 26px "Inter", sans-serif';
      fitFillText(ctxE, 'SICHUAN CUISINE • HIDANGAN SICHUAN', w * 0.5, h * 0.79, w * 0.84);
    }
    return true;
  },

  'G215-G216': (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#2e6e42';
    ctx.fillRect(0, 0, w, h * 0.36);
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, h * 0.36, w, h * 0.64);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 74px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'JOHNNY’S RESTAURANT', w * 0.5, h * 0.66, w * 0.84);
    ctx.fillStyle = '#bbf7d0';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'THAI STEAMBOAT & AUTHENTIC THAI CUISINE', w * 0.5, h * 0.20, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT G215-G216');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 74px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'JOHNNY’S RESTAURANT', w * 0.5, h * 0.66, w * 0.84);
    }
    return true;
  },

  G211: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'THE CHICKEN RICE SHOP', w * 0.5, h * 0.45, w * 0.86);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'HAINANESE CHICKEN RICE • HALAL', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT G211');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 68px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'THE CHICKEN RICE SHOP', w * 0.5, h * 0.45, w * 0.86);
    }
    return true;
  },

  G201: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#eef2eb';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#65a37e';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#1f6f4a';
    ctx.font = '800 84px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SUNMOULIN', w * 0.5, h * 0.45, w * 0.84);
    ctx.fillStyle = '#3f7a5c';
    ctx.font = '600 24px "Inter", sans-serif';
    fitFillText(ctx, 'JAPANESE ARTISAN BAKERY • LOT G201', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT G201', 'rgba(31,111,74,0.65)');
    if (ctxE) {
      ctxE.fillStyle = '#4ade80';
      ctxE.font = '800 84px "Georgia", serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'SUNMOULIN', w * 0.5, h * 0.45, w * 0.84);
    }
    return true;
  },

  'G203A-G205-G206': (ctx, w, h, store, prof, ctxE) => {
    // Classic TGI Fridays red & white vertical awning stripes + bold center plaque
    const stripeW = 36;
    for (let sx = 0; sx < w; sx += stripeW) {
      ctx.fillStyle = Math.floor(sx / stripeW) % 2 === 0 ? '#b91c1c' : '#f8fafc';
      ctx.fillRect(sx, 0, stripeW, h);
    }
    ctx.fillStyle = '#18181b';
    ctx.fillRect(w * 0.14, 16, w * 0.72, h - 32);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 6;
    ctx.strokeRect(w * 0.14, 16, w * 0.72, h - 32);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 82px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TGI FRIDAYS', w * 0.5, h * 0.46, w * 0.66);
    ctx.fillStyle = '#fca5a5';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'AMERICAN RIBS • BURGERS • BAR & GRILL', w * 0.5, h * 0.78, w * 0.66);
    drawLotMicroTag(ctx, w, 'LOT G203A-G205-G206', 'rgba(255,255,255,0.75)');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 82px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'TGI FRIDAYS', w * 0.5, h * 0.46, w * 0.66);
    }
    return true;
  },

  // --- 1F PROMENADE ---
  'F202-F203': (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#6d28d9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(0, 0, w * 0.34, h);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(42, 26, w * 0.34 - 84, h - 52, 42);
    ctx.fill();
    ctx.fillStyle = '#6d28d9';
    ctx.font = '900 104px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CU', w * 0.17, h * 0.52, w * 0.24);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 66px "Inter", sans-serif';
    fitFillText(ctx, '씨유  K-MART', w * 0.66, h * 0.45, w * 0.58);
    ctx.fillStyle = '#bef264';
    ctx.font = '700 24px "Inter", sans-serif';
    fitFillText(ctx, 'KEDAI SERBANEKA • NICE TO CU', w * 0.66, h * 0.78, w * 0.58);
    drawLotMicroTag(ctx, w, 'LOT F202-F203');
    if (ctxE) {
      ctxE.fillStyle = '#bef264';
      ctxE.fillRect(0, 0, w * 0.34, 14);
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 104px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'CU', w * 0.17, h * 0.52, w * 0.24);
      ctxE.font = '800 66px "Inter", sans-serif';
      fitFillText(ctxE, '씨유  K-MART', w * 0.66, h * 0.45, w * 0.58);
    }
    return true;
  },

  F220: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#f3efe8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d6cfc2';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#1c1917';
    ctx.font = '600 84px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'E C E S I S', w * 0.5, h * 0.46, w * 0.80);
    ctx.fillStyle = '#57534e';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'CONTEMPORARY WOMENSWEAR & APPAREL', w * 0.5, h * 0.80, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT F220', 'rgba(28,25,23,0.52)');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(243,239,232,0.35)';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  F220B: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 76px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Hydro Flask', w * 0.5, h * 0.45, w * 0.84);
    ctx.fillStyle = '#67e8f9';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'INSULATED BOTTLES • OUTDOOR HYDRATION', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT F220B');
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 76px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Hydro Flask', w * 0.5, h * 0.45, w * 0.84);
    }
    return true;
  },

  F223: (ctx, w, h, store, prof, ctxE) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#00838f');
    grad.addColorStop(0.5, '#0097a7');
    grad.addColorStop(1, '#00838f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 94px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'watsons', w * 0.5, h * 0.44, w * 0.80);
    ctx.fillStyle = '#cffafe';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'LOOK GOOD • DO GOOD • FEEL GREAT', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT F223 • PHARMACY');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(0,151,167,0.45)';
      ctxE.fillRect(0, 0, w, h);
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 94px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'watsons', w * 0.5, h * 0.44, w * 0.80);
    }
    return true;
  },

  F221B: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#ede6da';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8b6a44';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#1c1814';
    ctx.font = '700 88px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'B E G A', w * 0.5, h * 0.46, w * 0.78);
    ctx.fillStyle = '#6b5336';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'CONTEMPORARY WOMENSWEAR BOUTIQUE', w * 0.5, h * 0.80, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT F221B', 'rgba(28,24,20,0.52)');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(237,230,218,0.28)';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  // --- 2F PROMENADE ---
  S202C: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#edf0f4';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#1d4ed8';
    ctx.font = '900 88px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TRAPO', w * 0.5, h * 0.46, w * 0.80);
    ctx.fillStyle = '#334155';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'PRECISION CAR MATS & ACCESSORIES', w * 0.5, h * 0.80, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT S202C', 'rgba(30,41,59,0.55)');
    if (ctxE) {
      ctxE.fillStyle = '#3b82f6';
      ctxE.font = '900 88px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'TRAPO', w * 0.5, h * 0.46, w * 0.80);
    }
    return true;
  },

  S202D: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#d4d838';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(28, 22, w - 56, h - 44);
    ctx.fillStyle = '#1e293b';
    ctx.font = '900 72px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'INSIDE SCOOP', w * 0.5, h * 0.46, w * 0.80);
    ctx.fillStyle = '#65a30d';
    ctx.font = '700 21px "Inter", sans-serif';
    fitFillText(ctx, 'MALAYSIAN ARTISANAL ICE CREAM', w * 0.5, h * 0.76, w * 0.78);
    drawLotMicroTag(ctx, w, 'LOT S202D', 'rgba(30,41,59,0.58)');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.35)';
      ctxE.fillRect(28, 22, w - 56, h - 44);
    }
    return true;
  },

  S211: (ctx, w, h, store, prof, ctxE, corrX = 1) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1d4ed8');
    g.addColorStop(0.55, '#1e40af');
    g.addColorStop(1, '#172554');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 8, w, 8);
    const sx = Math.max(0.42, Math.min(1, corrX || 1));
    const draw = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.fillStyle = fg;
      c.font = '900 72px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, 'HYPERGEAR', 0, 0, Math.min((w / sx) * 0.84, 520));
      c.restore();
    };
    draw(ctx, '#ffffff');
    drawLotMicroTag(ctx, w, 'LOT S211 • DRY BAGS', 'rgba(224,242,254,0.75)');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(29, 78, 216, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      draw(ctxE, '#ffffff');
    }
    return true;
  },

  S212: (ctx, w, h, store, prof, ctxE, corrX = 1) => {
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#881337';
    ctx.fillRect(w * 0.18, 18, w * 0.64, h - 36);
    const sx = Math.max(0.42, Math.min(1, corrX || 1));
    const draw = (c, fg) => {
      c.save();
      c.translate(w * 0.5, h * 0.52);
      c.scale(sx, 1);
      c.fillStyle = fg;
      c.font = '800 74px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, 'Res|Toe|Run', 0, 0, Math.min((w * 0.58) / sx, 460));
      c.restore();
    };
    draw(ctx, '#ffffff');
    drawLotMicroTag(ctx, w, 'LOT S212 • KEDAI KASUT', 'rgba(24,24,27,0.55)');
    if (ctxE) {
      draw(ctxE, '#ffffff');
    }
    return true;
  },

  S213A2: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, h - 8, w, 8);
    ctx.fillStyle = '#111827';
    ctx.font = '900 78px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'ITSU  御手', w * 0.5, h * 0.45, w * 0.82);
    ctx.fillStyle = '#475569';
    ctx.font = '600 22px "Inter", sans-serif';
    fitFillText(ctx, 'JAPANESE MASSAGE CHAIRS & WELLNESS', w * 0.5, h * 0.78, w * 0.84);
    drawLotMicroTag(ctx, w, 'LOT S213A2', 'rgba(17,24,39,0.52)');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(244,244,245,0.32)';
      ctxE.fillRect(0, 0, w, h);
    }
    return true;
  },

  S216A: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#a855f7';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 68px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CELEBRITY FITNESS ★', w * 0.5, h * 0.46, w * 0.84);
    ctx.fillStyle = '#d8b4fe';
    ctx.font = '700 22px "Inter", sans-serif';
    fitFillText(ctx, 'PUSAT GIMNASIUM • S-216A', w * 0.5, h * 0.79, w * 0.84);
    if (ctxE) {
      ctxE.fillStyle = '#c084fc';
      ctxE.fillRect(0, h - 10, w, 10);
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 68px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'CELEBRITY FITNESS ★', w * 0.5, h * 0.46, w * 0.84);
    }
    return true;
  },

  S218: (ctx, w, h, store, prof, ctxE) => {
    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 8, w, 8);
    // Iconic red half-dome emblem on right
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.78, 28, w * 0.14, h - 64);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    for (let r = 18; r <= 44; r += 13) {
      ctx.beginPath();
      ctx.arc(w * 0.85, h - 42, r, Math.PI, Math.PI * 1.5);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 66px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'THE NORTH FACE', w * 0.40, h * 0.46, w * 0.68);
    ctx.fillStyle = '#d4d4d8';
    ctx.font = '700 20px "Inter", sans-serif';
    fitFillText(ctx, 'NEVER STOP EXPLORING • LOT S218', w * 0.40, h * 0.78, w * 0.68);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 66px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'THE NORTH FACE', w * 0.40, h * 0.46, w * 0.68);
    }
    return true;
  },

  S218B: (ctx, w, h, store, prof, ctxE) => {
    // Video-matched vid-03: Natural woven reed-fringe arch backdrop + grey mosaic side border bands + bold white lowercase 'shojikiya'
    ctx.fillStyle = '#c8b28e';
    ctx.fillRect(0, 0, w, h);
    // Grey mosaic side border bands
    for (const bx of [0, w - 76]) {
      ctx.fillStyle = '#78716c';
      ctx.fillRect(bx, 0, 76, h);
      for (let my = 6; my < h; my += 18) {
        for (let mx = bx + 4; mx < bx + 72; mx += 18) {
          ctx.fillStyle = (mx + my) % 36 === 0 ? '#a8a29e' : '#57534e';
          ctx.fillRect(mx, my, 14, 14);
        }
      }
    }
    // Natural woven reed-fringe texture lines
    ctx.strokeStyle = 'rgba(120, 92, 54, 0.34)';
    ctx.lineWidth = 3;
    for (let rx = 86; rx < w - 86; rx += 14) {
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + ((rx % 28) - 14) * 0.25, h);
      ctx.stroke();
    }
    // Bold 3D-shaded white lowercase 'shojikiya'
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 102px "Montserrat", "Inter", sans-serif';
    ctx.fillStyle = 'rgba(68, 48, 24, 0.42)';
    fitFillText(ctx, 'shojikiya', w * 0.5 + 4, h * 0.48 + 4, w * 0.72);
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'shojikiya', w * 0.5, h * 0.48, w * 0.72);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 20px "Inter", sans-serif';
    fitFillText(ctx, '正直屋 • JAPANESE SNACKS & CONFECTIONERY', w * 0.5, h * 0.82, w * 0.72);
    if (ctxE) {
      ctxE.fillStyle = '#ffffff';
      ctxE.font = '900 102px "Montserrat", "Inter", sans-serif';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'shojikiya', w * 0.5, h * 0.48, w * 0.72);
    }
    return true;
  }
};

export const backwallPainters = {
  LG218: (ctx, w, h) => {
    ctx.fillStyle = '#fdf6ec';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8c2318';
    ctx.fillRect(0, 0, w, 66);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 34px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'YONG SHENG • HERITAGE PASTRY SHOWCASE', w * 0.5, 34, w * 0.84);
    for (let r = 0; r < 3; r++) {
      const sy = 110 + r * 112;
      ctx.fillStyle = '#b4944e';
      ctx.fillRect(48, sy + 64, w - 96, 10);
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle = c % 2 === 0 ? '#b91c1c' : '#d97706';
        ctx.fillRect(68 + c * 110, sy + 8, 76, 54);
      }
    }
    return true;
  },

  G213A: (ctx, w, h) => {
    ctx.fillStyle = '#f3efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7cb3cf';
    ctx.fillRect(0, 0, w * 0.24, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 72px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '莆田', w * 0.12, h * 0.45, w * 0.20);
    ctx.strokeStyle = '#92704e';
    ctx.lineWidth = 8;
    for (let x = w * 0.28; x < w * 0.94; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 40);
      ctx.lineTo(x, h - 40);
      ctx.stroke();
    }
    return true;
  },

  G210C: (ctx, w, h) => {
    ctx.fillStyle = '#d8c068';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = '#18181b';
    ctx.font = '900 110px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '酸菜比魚好吃', w * 0.5, h * 0.48, w * 0.84);
    ctx.font = '800 34px "Inter", sans-serif';
    fitFillText(ctx, 'TAI ER • SICHUAN SAUERKRAUT FISH', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'G203A-G205-G206': (ctx, w, h) => {
    ctx.fillStyle = '#261812';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'TGI FRIDAYS • IN HERE IT’S ALWAYS FRIDAY', w * 0.5, 34, w * 0.86);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 5;
    ctx.strokeRect(48, 108, w - 96, h - 156);
    return true;
  },

  'F202-F203': (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#6d28d9';
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(0, 64, w, 16);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CU RAMYEON & K-SNACKS • OPEN DAILY', w * 0.5, 34, w * 0.84);
    const rowColors = ['#ef4444', '#f59e0b', '#3b82f6', '#84cc16', '#ec4899'];
    for (let r = 0; r < 4; r++) {
      const sy = 115 + r * 92;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(36, sy + 56, w - 72, 10);
      for (let c = 0; c < 14; c++) {
        ctx.fillStyle = rowColors[(r + c) % rowColors.length];
        ctx.fillRect(46 + c * 66, sy, 52, 52);
      }
    }
    return true;
  },

  F223: (ctx, w, h) => {
    // Bright white & teal Watsons skincare/pharmacy shelving wall
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0097a7';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'WATSONS • SKINCARE • COSMETICS • PHARMACY', w * 0.5, 34, w * 0.86);
    const tones = ['#0097a7', '#ec4899', '#38bdf8', '#a855f7', '#10b981'];
    for (let r = 0; r < 4; r++) {
      const sy = 108 + r * 94;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(36, sy + 56, w - 72, 10);
      for (let c = 0; c < 14; c++) {
        ctx.fillStyle = tones[(r + c) % tones.length];
        ctx.fillRect(48 + c * 66, sy + 8, 46, 46);
      }
    }
    return true;
  },

  F220B: (ctx, w, h) => {
    // Hydro Flask vibrant insulated bottle display wall
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = '#22d3ee';
    ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'HYDRO FLASK • COLOR WALL', w * 0.5, 32, w * 0.84);
    const flasks = ['#06b6d4', '#f43f5e', '#f59e0b', '#10b981', '#6366f1', '#1e293b'];
    for (let r = 0; r < 3; r++) {
      const sy = 108 + r * 118;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(44, sy + 76, w - 88, 10);
      for (let c = 0; c < 12; c++) {
        ctx.fillStyle = flasks[(r + c) % flasks.length];
        ctx.fillRect(62 + c * 76, sy + 12, 34, 64);
      }
    }
    return true;
  },

  LG222: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#451a03');
    g.addColorStop(0.5, '#78350f');
    g.addColorStop(1, '#3b1704');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 3; r++) {
      const y = 90 + r * 125;
      ctx.fillStyle = 'rgba(250,204,21,0.35)';
      ctx.fillRect(50, y + 66, w - 100, 12);
      for (let c = 0; c < 10; c++) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(72 + c * 88, y + 10, 48, 56);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(76 + c * 88, y + 26, 40, 20);
      }
    }
    return true;
  },

  S218B: (ctx, w, h) => {
    // Shojikiya warm wood Japanese confectionery & matcha snack shelves
    ctx.fillStyle = '#faf6ef';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b89f7d';
    ctx.fillRect(0, 0, w, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'shojikiya • JAPANESE SNACKS & MATCHA', w * 0.5, 32, w * 0.84);
    const packColors = ['#65a30d', '#f59e0b', '#ec4899', '#ef4444', '#8b5cf6'];
    for (let r = 0; r < 4; r++) {
      const sy = 104 + r * 94;
      ctx.fillStyle = '#c8b28e';
      ctx.fillRect(36, sy + 56, w - 72, 10);
      for (let c = 0; c < 13; c++) {
        ctx.fillStyle = packColors[(r + c) % packColors.length];
        ctx.fillRect(50 + c * 70, sy + 6, 50, 48);
      }
    }
    return true;
  }
};

export const kioskSignPainters = {
  'k-ogawa': (ctx, w, h) => {
    // Official FK7 kiosk: VINSTELLA
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c9a66b';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#292524';
    ctx.font = '700 50px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'VINSTELLA', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#8b6a44';
    ctx.font = '700 17px "Inter", sans-serif';
    fitFillText(ctx, 'CRYSTAL BRACELETS & ACCESSORIES • FK7', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-pokedots': (ctx, w, h) => {
    ctx.fillStyle = '#e01b78';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 66px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'pokédots.', w * 0.5, h * 0.50, w * 0.84);
    return true;
  },

  'k-lung-ngen': (ctx, w, h) => {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c45328';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'LUNG NGEN', w * 0.5, h * 0.38, w * 0.84);
    ctx.fillStyle = '#fdba74';
    ctx.font = '700 20px "Inter", sans-serif';
    fitFillText(ctx, 'CLAYPOT COFFEE • SK3', w * 0.5, h * 0.74, w * 0.84);
    return true;
  },

  'k-samsung': (ctx, w, h) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 54px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'SAMSUNG', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#2563eb';
    ctx.font = '700 18px "Inter", sans-serif';
    fitFillText(ctx, 'GALAXY S25 ULTRA • GALAXY AI', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-chizu': (ctx, w, h) => {
    ctx.fillStyle = '#c8a97e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(0, h - 26, w, 26);
    ctx.fillStyle = '#451a03';
    ctx.font = '800 50px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'CHIZU  チズ', w * 0.5, h * 0.40, w * 0.84);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 15px "Inter", sans-serif';
    fitFillText(ctx, 'NO.1 CHEESE TEA • LOT SK2E-SK2F', w * 0.5, h - 13, w * 0.84);
    return true;
  },

  'k-baskin': (ctx, w, h) => {
    ctx.fillStyle = '#6b21a8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 40px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'BASKIN-ROBBINS', w * 0.5, h * 0.42, w * 0.84);
    ctx.fillStyle = '#f9a8d4';
    ctx.font = '700 18px "Inter", sans-serif';
    fitFillText(ctx, '31 FLAVOURS • LOT FK-8', w * 0.5, h * 0.76, w * 0.84);
    return true;
  },

  'k-eureka-prom': (ctx, w, h) => {
    ctx.fillStyle = '#6b3a19';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.font = '800 44px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'eureka snack bar', w * 0.5, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '600 17px "Inter", sans-serif';
    fitFillText(ctx, 'GOURMET POPCORN • PROMENADE', w * 0.5, h * 0.78, w * 0.84);
    return true;
  }
};
