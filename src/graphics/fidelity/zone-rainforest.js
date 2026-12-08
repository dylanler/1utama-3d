// Stage 3 Fidelity Graphics Module: Rainforest Atrium (LG–3F)
// Photo-matched brandStyleOverrides, fasciaPainters, and backwallPainters for Rainforest-ringing storefronts.
// Strictly additive via src/graphics/fidelity/index.js — zero edits to proceduralTextures.js.

import { fitFillText } from '../textFit.js';

export const brandStyleOverrides = [
  {
    match: (store) => store && store.lot === 'S346-S347',
    brandKey: 'rf-food-district',
    facadeType: 'open-dining',
    fasciaH: 1.12,
    materialStyle: 'matte-charcoal',
    title: 'FOOD DISTRICT',
    displayTitle: 'FOOD DISTRICT',
    subTag: 'PORK-FREE ARTISAN FOOD HALL • LOT S346-S347',
    bg: '#141519',
    bg2: '#1f2128',
    fg: '#ffffff',
    accent: '#9f1239',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'S302',
    brandKey: 'rf-asics',
    facadeType: 'flagship-glass',
    fasciaH: 1.05,
    materialStyle: 'slatted-light',
    title: 'asics',
    displayTitle: 'asics',
    subTag: 'S302 KEDAI PAKAIAN SUKAN',
    bg: '#dcd8cf',
    bg2: '#ece8df',
    fg: '#1e3a8a',
    accent: '#2563eb',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'S303',
    brandKey: 'rf-converse',
    facadeType: 'flagship-glass',
    fasciaH: 1.04,
    materialStyle: 'matte-black',
    title: 'CONVERSE ★',
    displayTitle: 'CONVERSE ★',
    subTag: 'CHUCK TAYLOR ALL STAR • LOT S303',
    bg: '#141416',
    bg2: '#1e1e22',
    fg: '#ffffff',
    accent: '#f8fafc',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'S303A-S303B',
    brandKey: 'rf-new-balance',
    facadeType: 'flagship-glass',
    fasciaH: 1.04,
    materialStyle: 'matte-charcoal',
    title: 'new balance',
    displayTitle: 'new balance',
    subTag: 'MADE IN USA 990 • LOT S303A-S303B',
    bg: '#232428',
    bg2: '#18191c',
    fg: '#ffffff',
    accent: '#dc2626',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'S341',
    brandKey: 'rf-casebang',
    facadeType: 'flagship-glass',
    fasciaH: 1.04,
    materialStyle: 'matte-black',
    title: 'CASEBANG',
    displayTitle: 'CASEBANG',
    subTag: 'CUSTOM TECH ACCESSORIES • LOT S341',
    bg: '#18181b',
    bg2: '#27272a',
    fg: '#facc15',
    accent: '#ec4899',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G355',
    brandKey: 'rf-hotpot-kitchen',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'sage-plaster',
    title: 'HOTPOT KITCHEN',
    displayTitle: 'HOTPOT KITCHEN',
    subTag: 'SELF SERVING • LOT G355',
    bg: '#a8b4b4',
    bg2: '#95a3a3',
    fg: '#f59e0b',
    accent: '#ea580c',
    isLight: true
  },
  {
    match: (store) => store && (store.id === 'g353-yunnans' || (store.lot === 'G359' && /YUN\s*NANS/i.test(store.name || ''))),
    brandKey: 'rf-yun-nans',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'espresso-wood',
    title: 'YUN NANS 云海肴',
    displayTitle: 'YUN NANS  云海肴',
    subTag: 'HIGHLAND STEAM POT CHICKEN • LOT G359',
    bg: '#1f1f1f',
    bg2: '#2d2622',
    fg: '#f5d08a',
    accent: '#d97706',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G353' && /STEVE\s*MADDEN/i.test(store.name || ''),
    brandKey: 'rf-steve-madden',
    facadeType: 'luxury-fashion',
    fasciaH: 1.06,
    materialStyle: 'matte-black',
    title: 'STEVE MADDEN',
    displayTitle: 'STEVE MADDEN',
    subTag: 'NEW YORK FOOTWEAR • LOT G353',
    bg: '#141416',
    bg2: '#1f1f24',
    fg: '#ffffff',
    accent: '#e4e4e7',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G356-G357',
    brandKey: 'rf-brooks-brothers',
    facadeType: 'luxury-fashion',
    fasciaH: 1.08,
    materialStyle: 'heritage-navy',
    title: 'Brooks Brothers',
    displayTitle: 'Brooks Brothers',
    subTag: 'EST. 1818 • LOT G356-G357',
    bg: '#0f1e3a',
    bg2: '#16294d',
    fg: '#f8fafc',
    accent: '#d4af37',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G358',
    brandKey: 'rf-melange',
    facadeType: 'beauty-boutique',
    fasciaH: 1.04,
    materialStyle: 'porcelain-cream',
    title: 'MELANGE',
    displayTitle: 'MELANGE',
    subTag: 'KOREAN BOTANICAL SKINCARE • LOT G358',
    bg: '#f6f3ee',
    bg2: '#ebe5dc',
    fg: '#1f2937',
    accent: '#84a98c',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'G343A',
    brandKey: 'rf-sushiro',
    facadeType: 'open-dining',
    fasciaH: 1.08,
    materialStyle: 'hinoki-crimson',
    title: 'SUSHIRO スシロー',
    displayTitle: 'SUSHIRO スシロー',
    subTag: 'JAPAN’S NO.1 KAITEN SUSHI • LOT G343A',
    bg: '#b91c1c',
    bg2: '#991b1b',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G360',
    brandKey: 'rf-strangers',
    facadeType: 'cafe-patisserie',
    fasciaH: 1.04,
    materialStyle: 'espresso-brass',
    title: 'STRANGERS',
    displayTitle: 'STRANGERS',
    subTag: 'SPECIALTY COFFEE & CREPES • LOT G360',
    bg: '#1c1917',
    bg2: '#292524',
    fg: '#f5efe6',
    accent: '#c9a66b',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G362',
    brandKey: 'rf-space-panda',
    facadeType: 'arcade-neon',
    fasciaH: 1.06,
    materialStyle: 'neon-indigo',
    title: 'SPACE PANDA',
    displayTitle: 'SPACE PANDA',
    subTag: 'CLAW MACHINE ARCADE • LOT G362',
    bg: '#1e1b4b',
    bg2: '#312e81',
    fg: '#67e8f9',
    accent: '#ec4899',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'G342-G343',
    brandKey: 'rf-madam-kwans',
    facadeType: 'open-dining',
    fasciaH: 1.08,
    materialStyle: 'forest-lacquer',
    title: "Madam Kwan's",
    displayTitle: "Madam Kwan's",
    subTag: 'MALAYSIAN HERITAGE CUISINE • G342-G343',
    bg: '#1b4332',
    bg2: '#122e22',
    fg: '#d9f99d',
    accent: '#a3e635',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'LG302',
    brandKey: 'rf-montigo',
    facadeType: 'flagship-glass',
    fasciaH: 1.06,
    materialStyle: 'midnight-slate',
    title: 'MONTIGO',
    displayTitle: 'MONTIGO',
    subTag: 'INSULATED DRINKWARE • LOT LG302',
    bg: '#0f172a',
    bg2: '#1e293b',
    fg: '#fde68a',
    accent: '#38bdf8',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'LG305',
    brandKey: 'rf-best-denki',
    facadeType: 'flagship-glass',
    fasciaH: 1.06,
    materialStyle: 'gloss-white',
    title: 'BEST DENKI',
    displayTitle: 'BEST DENKI',
    subTag: 'JAPANESE HOME ELECTRONICS • LOT LG305',
    bg: '#f4f5f7',
    bg2: '#e5e7eb',
    fg: '#dc2626',
    accent: '#dc2626',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'LG306',
    brandKey: 'rf-anta',
    facadeType: 'flagship-glass',
    fasciaH: 1.06,
    materialStyle: 'matte-black',
    title: 'ANTA SUPERSTORE',
    displayTitle: 'ANTA SUPERSTORE',
    subTag: 'KEEP MOVING • LOT LG306',
    bg: '#111827',
    bg2: '#1f2937',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'LG303-LG303A',
    brandKey: 'rf-huawei',
    facadeType: 'minimalist-tech',
    fasciaH: 1.06,
    materialStyle: 'gloss-white',
    title: 'HUAWEI',
    displayTitle: 'HUAWEI',
    subTag: 'EXPERIENCE STORE • LOT LG303-LG303A',
    bg: '#f4f4f5',
    bg2: '#e4e4e7',
    fg: '#111827',
    accent: '#dc2626',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'LG349',
    brandKey: 'rf-tim-hortons',
    facadeType: 'cafe-patisserie',
    fasciaH: 1.06,
    materialStyle: 'warm-cream',
    title: 'Tim Hortons',
    displayTitle: 'Tim Hortons',
    subTag: 'FRESH BREWED COFFEE • LOT LG349',
    bg: '#efe7d6',
    bg2: '#e2d6be',
    fg: '#c8102e',
    accent: '#c8102e',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'LG357-LG358',
    brandKey: 'rf-parks-bagels',
    facadeType: 'cafe-patisserie',
    fasciaH: 1.04,
    materialStyle: 'warm-linen',
    title: "PARK'S BAGELS",
    displayTitle: "PARK'S BAGELS",
    subTag: 'HAND-ROLLED BAGELS • LOT LG357-LG358',
    bg: '#f5efe6',
    bg2: '#e8decb',
    fg: '#1c1814',
    accent: '#d97706',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'LG350',
    brandKey: 'rf-fish-and-co',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'nautical-timber',
    title: 'Fish & Co.',
    displayTitle: 'Fish & Co.',
    subTag: 'SEAFOOD IN A PAN • LOT LG350',
    bg: '#23262e',
    bg2: '#181b22',
    fg: '#d9f99d',
    accent: '#f97316',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'LG351',
    brandKey: 'rf-absolute-thai',
    facadeType: 'open-dining',
    fasciaH: 1.04,
    materialStyle: 'matte-black',
    title: 'absolute thai',
    displayTitle: 'absolute thai',
    subTag: 'AUTHENTIC THAI CUISINE • LOT LG351',
    bg: '#18181a',
    bg2: '#232327',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'F301',
    brandKey: 'rf-clarins',
    facadeType: 'beauty-boutique',
    fasciaH: 1.08,
    materialStyle: 'gloss-black',
    title: 'CLARINS',
    displayTitle: 'CLARINS',
    subTag: 'PARIS • PLANT-BASED SKINCARE • LOT F301',
    bg: '#161414',
    bg2: '#241c1a',
    fg: '#ffffff',
    accent: '#dc2626',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'F305B',
    brandKey: 'rf-infinite-watch',
    facadeType: 'luxury-fashion',
    fasciaH: 1.08,
    materialStyle: 'fluted-cream',
    title: 'INFINITE WATCH & CO',
    displayTitle: 'INFINITE WATCH & CO',
    subTag: 'MIDO • SWISS HOROLOGY • LOT F305B',
    bg: '#f3ede2',
    bg2: '#e4dac8',
    fg: '#1c1917',
    accent: '#f97316',
    isLight: true
  },
  {
    match: (store) => store && store.lot === 'F351',
    brandKey: 'rf-nandos',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'charred-concrete',
    title: "Nando's",
    displayTitle: "Nando's",
    subTag: 'FLAME-GRILLED PERi-PERi • LOT F351',
    bg: '#1b1817',
    bg2: '#2a2421',
    fg: '#ef4444',
    accent: '#ef4444',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'F352',
    brandKey: 'rf-shake-shack',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'charcoal-oak',
    title: 'SHAKE SHACK',
    displayTitle: 'SHAKE SHACK',
    subTag: 'SHACKBURGERS • FRIES • SHAKES • LOT F352',
    bg: '#18181b',
    bg2: '#27272a',
    fg: '#ffffff',
    accent: '#4ade80',
    isLight: false
  },
  {
    match: (store) => store && store.lot === 'S335A',
    brandKey: 'rf-kaison',
    facadeType: 'flagship-glass',
    fasciaH: 1.04,
    materialStyle: 'taupe-oak',
    title: 'KAISON',
    displayTitle: 'KAISON',
    subTag: 'HOME DÉCOR & FLORALS • LOT S335A',
    bg: '#9c856b',
    bg2: '#877159',
    fg: '#ffffff',
    accent: '#e8dcc8',
    isLight: false
  }
];

function drawLotBadge(ctx, w, h, text, darkText = false) {
  ctx.save();
  ctx.font = `600 ${Math.round(h * 0.11)}px "Inter", system-ui, sans-serif`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = darkText ? 'rgba(30, 34, 42, 0.72)' : 'rgba(255, 255, 255, 0.70)';
  fitFillText(ctx, text, w - Math.round(w * 0.03), Math.round(h * 0.10), w * 0.34);
  ctx.restore();
}

export const fasciaPainters = {
  // 2F S346-S347 FOOD DISTRICT — verified video 00:01:36 & 00:38:39 (matte black fascia + crisp white geometric sans)
  'S346-S347'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141519';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let x = w * 0.12; x < w; x += w * 0.12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.fillStyle = '#881337';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `800 ${Math.round(h * 0.44)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'FOOD DISTRICT', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#f8fafc';
      fitFillText(ctxE, 'FOOD DISTRICT', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#e5d4c0';
    fitFillText(ctx, 'PORK-FREE ARTISAN FOOD HALL  •  RAINFOREST BRIDGE', w * 0.5, h * 0.76, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT S346-S347');
    return true;
  },

  // 2F S302 ASICS — verified video 00:04:36 (horizontal grey-cream slatted fascia + glowing white/blue asics)
  'S302'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#dcd8cf';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += Math.max(6, Math.round(h * 0.07))) {
      ctx.fillStyle = 'rgba(70, 66, 58, 0.14)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(0, y + 2, w, 1);
    }
    const cx = w * 0.34;
    const cy = h * 0.50;
    const r = h * 0.22;
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = Math.max(5, h * 0.055);
    ctx.beginPath();
    ctx.arc(cx, cy, r, -0.4, Math.PI * 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + r * 0.22, cy, r * 0.48, 0.3, Math.PI * 1.65);
    ctx.stroke();

    ctx.font = `italic 800 ${Math.round(h * 0.48)}px "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1e3a8a';
    fitFillText(ctx, 'asics', cx + r * 1.55, cy + h * 0.02, w * 0.44);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#dbeafe';
      fitFillText(ctxE, 'asics', cx + r * 1.55, cy + h * 0.02, w * 0.44);
    }
    drawLotBadge(ctx, w, h, 'S302 KEDAI PAKAIAN SUKAN', true);
    return true;
  },

  // 2F S303 CONVERSE — verified video 00:04:48 (matte black fascia + glowing white CONVERSE ★)
  'S303'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'CONVERSE ★', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'CONVERSE ★', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#a1a1aa';
    fitFillText(ctx, 'CHUCK TAYLOR ALL STAR  •  S303 BUTIK', w * 0.5, h * 0.78, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT S303');
    return true;
  },

  // 2F S303A-S303B NEW BALANCE — charcoal architectural fascia + bold crimson NB emblem
  'S303A-S303B'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#232428';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `italic 900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'NB  new balance', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'NB  new balance', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#d4d4d8';
    fitFillText(ctx, 'MADE IN USA 990  •  LIFESTYLE & RUNNING', w * 0.5, h * 0.76, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT S303A-S303B');
    return true;
  },

  // 2F S341 CASEBANG — sleek matte-black & electric-yellow/pink custom tech accessories
  'S341'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `900 ${Math.round(h * 0.44)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#facc15';
    fitFillText(ctx, 'CASEBANG', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fde047';
      fitFillText(ctxE, 'CASEBANG', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#f8fafc';
    fitFillText(ctx, 'DESIGNER PHONE CASES & TECH ACCESSORIES', w * 0.5, h * 0.76, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT S341');
    return true;
  },

  // 2F S335A KAISON — verified video 00:03:24 (warm taupe-wood frame + crisp white serif KAISON)
  'S335A'(ctx, w, h, _store, _prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#a68f75');
    grad.addColorStop(1, '#8c755c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 14) {
      ctx.fillStyle = x % 28 === 0 ? 'rgba(60, 42, 24, 0.08)' : 'rgba(255, 248, 236, 0.06)';
      ctx.fillRect(x, 0, 5, h);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.font = `600 ${Math.round(h * 0.44)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'K A I S O N', w * 0.5, h * 0.50, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fff9f0';
      fitFillText(ctxE, 'K A I S O N', w * 0.5, h * 0.50, w * 0.82);
    }
    drawLotBadge(ctx, w, h, 'LOT S335A');
    return true;
  },

  // GF G355 HOTPOT KITCHEN — verified video 01:29:03 & 01:33:15 (pale sage-grey fascia + glowing amber-orange HOTPOT KITCHEN)
  'G355'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#a8b4b4';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8f9d9d';
    ctx.fillRect(0, h * 0.84, w, h * 0.16);
    const bx = w * 0.17;
    const by = h * 0.48;
    const br = h * 0.27;
    ctx.fillStyle = '#c2410c';
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(bx, by + br * 0.12, br * 0.48, 0, Math.PI);
    ctx.fill();
    ctx.font = `800 ${Math.round(h * 0.36)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ea580c';
    fitFillText(ctx, 'HOTPOT KITCHEN', w * 0.25, h * 0.45, w * 0.70);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fb923c';
      fitFillText(ctxE, 'HOTPOT KITCHEN', w * 0.25, h * 0.45, w * 0.70);
    }
    ctx.font = `600 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#273030';
    fitFillText(ctx, 'SELF SERVING  •  RAINFOREST CANOPY TERRACE', w * 0.25, h * 0.74, w * 0.70);
    drawLotBadge(ctx, w, h, 'LOT G355', true);
    return true;
  },

  // GF G359 YUN NANS 云海肴 — official lot G359 (matte espresso-charcoal + gold YUN NANS 云海肴)
  'G359'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#1f1d1b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.font = `700 ${Math.round(h * 0.38)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f5d08a';
    fitFillText(ctx, 'YUN NANS  云海肴', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, 'YUN NANS  云海肴', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `500 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#d6c8b0';
    fitFillText(ctx, 'HIGHLAND YUNNAN STEAM POT CHICKEN', w * 0.5, h * 0.76, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT G359');
    return true;
  },

  // GF G353 STEVE MADDEN — official lot G353 (matte-black NYC footwear fascia)
  'G353'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e4e4e7';
    ctx.fillRect(0, h * 0.90, w, h * 0.10);
    ctx.font = `900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'STEVE MADDEN', w * 0.5, h * 0.47, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'STEVE MADDEN', w * 0.5, h * 0.47, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#a1a1aa';
    fitFillText(ctx, 'NEW YORK  •  FOOTWEAR & HANDBAGS', w * 0.5, h * 0.77, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT G353');
    return true;
  },

  // GF G356-G357 BROOKS BROTHERS — heritage navy fascia + gold script
  'G356-G357'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#0f1e3a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.font = `italic 700 ${Math.round(h * 0.42)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f8fafc';
    fitFillText(ctx, 'Brooks Brothers', w * 0.5, h * 0.46, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fef3c7';
      fitFillText(ctxE, 'Brooks Brothers', w * 0.5, h * 0.46, w * 0.82);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#d4af37';
    fitFillText(ctx, 'ESTABLISHED 1818  •  AMERICAN TAILORING', w * 0.5, h * 0.76, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT G356-G357');
    return true;
  },

  // GF G358 MELANGE — Korean botanical skincare minimalist porcelain-cream fascia
  'G358'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#f6f3ee';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#84a98c';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `500 ${Math.round(h * 0.42)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1f2937';
    fitFillText(ctx, 'M E L A N G E', w * 0.5, h * 0.46, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#d1fae5';
      fitFillText(ctxE, 'M E L A N G E', w * 0.5, h * 0.46, w * 0.82);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#52796f';
    fitFillText(ctx, 'KOREAN BOTANICAL SKINCARE & BEAUTY', w * 0.5, h * 0.74, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT G358', true);
    return true;
  },

  // GF G343A SUSHIRO スシロー — Japanese kaiten-sushi crimson & warm hinoki-wood branding (replaced Din Tai Fung Jul 2026)
  'G343A'(ctx, w, h, _store, _prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#c81e1e');
    grad.addColorStop(1, '#991b1b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    // Warm hinoki timber trim bands top & bottom
    ctx.fillStyle = '#d6a96c';
    ctx.fillRect(0, 0, w, h * 0.10);
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    // Iconic Japanese kaiten-sushi oval crest on left
    const cx = w * 0.15;
    const cy = h * 0.49;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy, h * 0.28, h * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(cx, cy - h * 0.03, h * 0.18, h * 0.10, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'SUSHIRO  スシロー', w * 0.24, h * 0.45, w * 0.68);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'SUSHIRO  スシロー', w * 0.24, h * 0.45, w * 0.68);
    }
    ctx.font = `700 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#fef08a';
    fitFillText(ctx, 'JAPAN’S NO.1 KAITEN SUSHI  •  GF RAINFOREST', w * 0.24, h * 0.74, w * 0.68);
    drawLotBadge(ctx, w, h, 'LOT G343A');
    return true;
  },

  // GF G360 STRANGERS — specialty coffee & artisan creperie
  'G360'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c9a66b';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.font = `700 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f5efe6';
    fitFillText(ctx, 'S T R A N G E R S', w * 0.5, h * 0.46, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fef3c7';
      fitFillText(ctxE, 'S T R A N G E R S', w * 0.5, h * 0.46, w * 0.82);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#c9a66b';
    fitFillText(ctx, 'SPECIALTY COFFEE  •  ARTISAN CREPES', w * 0.5, h * 0.76, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT G360');
    return true;
  },

  // GF G362 SPACE PANDA — neon cyber-panda claw machine arcade
  'G362'(ctx, w, h, _store, _prof, ctxE) {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#1e1b4b');
    g.addColorStop(0.5, '#312e81');
    g.addColorStop(1, '#581c87');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    // Cute astronaut panda emblem on left
    const px = w * 0.15;
    const py = h * 0.47;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px, py, h * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(px - h * 0.17, py - h * 0.18, h * 0.08, 0, Math.PI * 2);
    ctx.arc(px + h * 0.17, py - h * 0.18, h * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px, py, h * 0.29, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = `900 ${Math.round(h * 0.40)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#67e8f9';
    fitFillText(ctx, 'SPACE PANDA', w * 0.25, h * 0.45, w * 0.68);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#a5f3fc';
      fitFillText(ctxE, 'SPACE PANDA', w * 0.25, h * 0.45, w * 0.68);
    }
    ctx.font = `700 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#fbcfe8';
    fitFillText(ctx, 'CLAW MACHINE ARCADE  •  PLUSHIE CATCHER', w * 0.25, h * 0.74, w * 0.68);
    drawLotBadge(ctx, w, h, 'LOT G362');
    return true;
  },

  // GF G342-G343 MADAM KWAN'S — verified video 01:31:15 & 01:33:51 (rich emerald-green + lime-gold serif, corrX-aware!)
  'G342-G343'(ctx, w, h, _store, _prof, ctxE, corrX = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#166534');
    g.addColorStop(0.5, '#14532d');
    g.addColorStop(1, '#0f3d23');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#a3e635';
    ctx.fillRect(0, h - 6, w, 6);
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const paint = (c, fg, ring) => {
      c.save();
      c.translate(w * 0.5, h * 0.50);
      c.scale(sx, 1);
      c.strokeStyle = ring;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(-252, 0, 34, 0, Math.PI * 2);
      c.stroke();
      c.font = `italic 700 ${Math.round(h * 0.39)}px Georgia, "Times New Roman", serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = fg;
      fitFillText(c, "Madam Kwan's", 30, 2, 480);
      c.restore();
    };
    paint(ctx, '#ecfccb', '#bef264');
    if (ctxE) {
      ctxE.fillStyle = 'rgba(22, 101, 52, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      paint(ctxE, '#d9f99d', '#a3e635');
    }
    drawLotBadge(ctx, w, h, 'LOT G342-G343');
    return true;
  },

  // LG LG302 MONTIGO — official lot LG302 (midnight slate + gold wordmark + cyan accent)
  'LG302'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `800 ${Math.round(h * 0.44)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'M O N T I G O', w * 0.5, h * 0.46, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fef3c7';
      fitFillText(ctxE, 'M O N T I G O', w * 0.5, h * 0.46, w * 0.82);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#bae6fd';
    fitFillText(ctx, 'INSULATED TUMBLERS & DRINKWARE', w * 0.5, h * 0.75, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT LG302');
    return true;
  },

  // LG LG305 BEST DENKI — official lot LG305 (crisp white fascia + bold crimson-red curved BEST emblem)
  'LG305'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#f4f5f7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(w * 0.36, h * 0.48, w * 0.14, h * 0.30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `900 ${Math.round(h * 0.36)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'BEST', w * 0.36, h * 0.49, w * 0.24);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1f2937';
    fitFillText(ctx, 'DENKI', w * 0.53, h * 0.49, w * 0.38);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fca5a5';
      fitFillText(ctxE, 'BEST', w * 0.36, h * 0.49, w * 0.24);
    }
    drawLotBadge(ctx, w, h, 'LOT LG305', true);
    return true;
  },

  // LG LG306 ANTA SUPERSTORE — official lot LG306 (matte charcoal + glowing white/red ANTA)
  'LG306'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `italic 900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'ANTA SUPERSTORE', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'ANTA SUPERSTORE', w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#fca5a5';
    fitFillText(ctx, 'KEEP MOVING  •  PERFORMANCE FOOTWEAR', w * 0.5, h * 0.76, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT LG306');
    return true;
  },

  // LG LG303-LG303A HUAWEI EXPERIENCE — official lot LG303-LG303A
  'LG303-LG303A'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h * 0.90, w, h * 0.10);
    ctx.font = `800 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#111827';
    fitFillText(ctx, 'HUAWEI', w * 0.5, h * 0.46, w * 0.80);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#f87171';
      fitFillText(ctxE, 'HUAWEI', w * 0.5, h * 0.46, w * 0.80);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#52525b';
    fitFillText(ctx, 'EXPERIENCE STORE  •  LG RAINFOREST', w * 0.5, h * 0.75, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT LG303-LG303A', true);
    return true;
  },

  // LG LG349 TIM HORTONS — official lot LG349
  'LG349'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#efe7d6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c8102e';
    ctx.fillRect(0, h * 0.86, w, h * 0.14);
    ctx.font = `italic 800 ${Math.round(h * 0.46)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#c8102e';
    fitFillText(ctx, 'Tim Hortons', w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fca5a5';
      fitFillText(ctxE, 'Tim Hortons', w * 0.5, h * 0.46, w * 0.84);
    }
    drawLotBadge(ctx, w, h, 'LOT LG349', true);
    return true;
  },

  // LG LG357-LG358 PARK'S BAGELS — official lot LG357-LG358
  'LG357-LG358'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#f5efe6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `800 ${Math.round(h * 0.40)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1c1814';
    fitFillText(ctx, "PARK'S BAGELS", w * 0.5, h * 0.46, w * 0.84);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, "PARK'S BAGELS", w * 0.5, h * 0.46, w * 0.84);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#78350f';
    fitFillText(ctx, 'HAND-ROLLED ARTISAN BAGELS', w * 0.5, h * 0.74, w * 0.84);
    drawLotBadge(ctx, w, h, 'LOT LG357-LG358', true);
    return true;
  },

  // LG LG350 FISH & CO. — verified video 01:39:03 (dark navy-charcoal & timber nautical frame + lime-yellow script)
  'LG350'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#23262e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7c4a26';
    ctx.fillRect(0, 0, w, h * 0.12);
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `italic 800 ${Math.round(h * 0.44)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#d9f99d';
    fitFillText(ctx, 'Fish & Co.', w * 0.5, h * 0.49, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#d9f99d';
      fitFillText(ctxE, 'Fish & Co.', w * 0.5, h * 0.49, w * 0.82);
    }
    drawLotBadge(ctx, w, h, 'LOT LG350');
    return true;
  },

  // LG LG351 ABSOLUTE THAI — official lot LG351 (matte black fascia + white 'absolute' + red 'thai')
  'LG351'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#18181a';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `700 ${Math.round(h * 0.40)}px "Inter", sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'absolute ', w * 0.57, h * 0.50, w * 0.46);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ef4444';
    fitFillText(ctx, 'thai', w * 0.57, h * 0.50, w * 0.34);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      ctxE.textAlign = 'right';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'absolute ', w * 0.57, h * 0.50, w * 0.46);
      ctxE.textAlign = 'left';
      ctxE.fillStyle = '#ef4444';
      fitFillText(ctxE, 'thai', w * 0.57, h * 0.50, w * 0.34);
    }
    drawLotBadge(ctx, w, h, 'LOT LG351');
    return true;
  },

  // 1F F301 CLARINS — vid-05 01:15:50 (glossy black fascia + crisp white CLARINS + crimson Parisian bar)
  'F301'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141213';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `700 ${Math.round(h * 0.44)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'C L A R I N S', w * 0.5, h * 0.44, w * 0.82);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'C L A R I N S', w * 0.5, h * 0.44, w * 0.82);
    }
    ctx.font = `600 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#f5d0a9';
    fitFillText(ctx, 'PARIS  •  DOUBLE SERUM BOTANICAL SKINCARE', w * 0.5, h * 0.74, w * 0.82);
    drawLotBadge(ctx, w, h, 'LOT F301');
    return true;
  },

  // 1F F305B INFINITE WATCH & CO / MIDO — vid-05 01:16:19 (cream vertically fluted surround + bright white backlit 3D lettering + MIDO orange tag)
  'F305B'(ctx, w, h, _store, _prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#f6f0e6');
    grad.addColorStop(1, '#e6dccb');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    // Vertical architectural fluting ribs matching vid-05 01:16:19
    for (let x = 0; x < w; x += 14) {
      ctx.fillStyle = 'rgba(120, 102, 78, 0.14)';
      ctx.fillRect(x, 0, 4, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(x + 4, 0, 3, h);
    }
    // Recessed dark-charcoal backing strip behind backlit 3D lettering
    ctx.fillStyle = '#18181b';
    ctx.fillRect(w * 0.06, h * 0.18, w * 0.66, h * 0.64);
    ctx.font = `700 ${Math.round(h * 0.30)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'INFINITE WATCH & CO', w * 0.39, h * 0.50, w * 0.60);
    // Recessed black-and-orange MIDO badge on right
    ctx.fillStyle = '#111113';
    ctx.fillRect(w * 0.75, h * 0.18, w * 0.19, h * 0.64);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(w * 0.75, h * 0.74, w * 0.19, h * 0.08);
    ctx.font = `900 ${Math.round(h * 0.28)}px "Montserrat", "Inter", sans-serif`;
    ctx.fillStyle = '#f97316';
    fitFillText(ctx, 'MIDO', w * 0.845, h * 0.48, w * 0.16);
    if (ctxE) {
      ctxE.font = `700 ${Math.round(h * 0.30)}px "Montserrat", "Inter", sans-serif`;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'INFINITE WATCH & CO', w * 0.39, h * 0.50, w * 0.60);
      ctxE.font = `900 ${Math.round(h * 0.28)}px "Montserrat", "Inter", sans-serif`;
      ctxE.fillStyle = '#fb923c';
      fitFillText(ctxE, 'MIDO', w * 0.845, h * 0.48, w * 0.16);
    }
    drawLotBadge(ctx, w, h, 'LOT F305B', true);
    return true;
  },

  // 1F F351 NANDO'S — verified video 00:51:39 & 01:16:19 (dark wood/charcoal + glowing crimson-red script)
  'F351'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#1b1817';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c8c4bc';
    ctx.fillRect(0, 0, w * 0.08, h);
    ctx.fillRect(w * 0.92, 0, w * 0.08, h);
    ctx.font = `italic 900 ${Math.round(h * 0.48)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ef4444';
    fitFillText(ctx, "Nando's", w * 0.5, h * 0.48, w * 0.78);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ef4444';
      fitFillText(ctxE, "Nando's", w * 0.5, h * 0.48, w * 0.78);
    }
    ctx.font = `700 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#facc15';
    fitFillText(ctx, 'PERi-PERi CHICKEN  •  1F RAINFOREST', w * 0.5, h * 0.80, w * 0.80);
    return true;
  },

  // 1F F352 SHAKE SHACK — official directory F352 (matte-charcoal fascia + glowing white SHAKE SHACK + green burger icon)
  'F352'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    // Iconic green neon burger outline icon on left
    const bx = w * 0.16;
    const by = h * 0.48;
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(bx, by - 4, h * 0.20, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(bx - h * 0.22, by + 2, h * 0.44, 6);
    ctx.fillRect(bx - h * 0.20, by + 13, h * 0.40, 7);

    ctx.font = `800 ${Math.round(h * 0.38)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'SHAKE SHACK', w * 0.25, h * 0.46, w * 0.68);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'SHAKE SHACK', w * 0.25, h * 0.46, w * 0.68);
    }
    ctx.font = `600 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#bbf7d0';
    fitFillText(ctx, 'SHACKBURGERS  •  CRINKLE FRIES  •  SHAKES', w * 0.25, h * 0.74, w * 0.68);
    drawLotBadge(ctx, w, h, 'LOT F352');
    return true;
  }
};

export const backwallPainters = {
  // 2F S346-S347 FOOD DISTRICT interior: open black industrial ceiling, white subway-tile stalls & burgundy MORE SEATS MORE FOOD portal
  'S346-S347'(ctx, w, h) {
    ctx.fillStyle = '#18191e';
    ctx.fillRect(0, 0, w, h * 0.24);
    ctx.fillStyle = '#ede7dc';
    ctx.fillRect(0, h * 0.24, w, h * 0.76);

    const stalls = [
      { x: 24, w: 220, bg: '#1c1917', fg: '#facc15', name: 'WESTERN & GRILL', sub: 'MD IDRIS' },
      { x: 262, w: 220, bg: '#7f1d1d', fg: '#fef3c7', name: 'TORII TEPPANYAKI', sub: 'SIZZLING BAR' },
      { x: 500, w: 240, bg: '#701a32', fg: '#ffffff', name: 'MORE SEATS', sub: 'MORE FOOD  →' },
      { x: 758, w: 242, bg: '#ca8a04', fg: '#1c1917', name: 'HON KEE PORRIDGE', sub: 'THAI & GRILL' }
    ];
    for (const st of stalls) {
      ctx.fillStyle = st.bg;
      ctx.fillRect(st.x, h * 0.24, st.w, h * 0.18);
      ctx.font = '800 22px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = st.fg;
      fitFillText(ctx, st.name, st.x + st.w * 0.5, h * 0.31, st.w - 16);
      ctx.font = '600 14px "Inter", sans-serif';
      ctx.fillStyle = '#f8fafc';
      fitFillText(ctx, st.sub, st.x + st.w * 0.5, h * 0.38, st.w - 16);

      if (st.name === 'MORE SEATS') {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(st.x + 14, h * 0.42, st.w - 28, h * 0.56);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(st.x + st.w * 0.5, h * 0.64, 72, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#fef3c7';
        for (let i = 0; i < 9; i++) {
          const a = Math.PI + (i / 8) * Math.PI;
          ctx.beginPath();
          ctx.arc(st.x + st.w * 0.5 + Math.cos(a) * 62, h * 0.64 + Math.sin(a) * 62, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = '#fef7e5';
        ctx.fillRect(st.x + 8, h * 0.42, st.w - 16, h * 0.24);
        ctx.fillStyle = '#f4f2ee';
        ctx.fillRect(st.x + 8, h * 0.66, st.w - 16, h * 0.30);
        ctx.strokeStyle = 'rgba(0,0,0,0.12)';
        ctx.lineWidth = 1.5;
        for (let ty = h * 0.68; ty < h * 0.96; ty += 16) {
          ctx.beginPath();
          ctx.moveTo(st.x + 8, ty);
          ctx.lineTo(st.x + st.w - 8, ty);
          ctx.stroke();
        }
      }
    }
    return true;
  },

  // 2F S302 ASICS interior: bright white footwear wall + backlit sneaker video screen on right
  'S302'(ctx, w, h) {
    ctx.fillStyle = '#f5f4f0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d6d3cd';
    for (let row = 0; row < 4; row++) {
      const sy = 110 + row * 85;
      ctx.fillRect(42, sy, 520, 10);
      for (let col = 0; col < 5; col++) {
        ctx.fillStyle = col % 2 === 0 ? '#2563eb' : '#e11d48';
        ctx.fillRect(68 + col * 98, sy - 22, 62, 20);
      }
      ctx.fillStyle = '#d6d3cd';
    }
    const vg = ctx.createLinearGradient(610, 60, 980, 450);
    vg.addColorStop(0, '#0f172a');
    vg.addColorStop(0.5, '#1d4ed8');
    vg.addColorStop(1, '#38bdf8');
    ctx.fillStyle = vg;
    ctx.fillRect(610, 60, 370, 390);
    ctx.font = 'italic 800 54px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'GEL-KAYANO', 795, 240, 340);
    ctx.font = '600 22px "Inter", sans-serif';
    ctx.fillStyle = '#bae6fd';
    fitFillText(ctx, 'SOUND MIND, SOUND BODY', 795, 290, 340);
    return true;
  },

  // GF G343A SUSHIRO interior: warm hinoki wood slats, noren curtains & kaiten conveyor belt sushi bar
  'G343A'(ctx, w, h) {
    ctx.fillStyle = '#f5ede0';
    ctx.fillRect(0, 0, w, h);
    // Warm hinoki timber vertical slat wall
    for (let x = 0; x < w; x += 28) {
      ctx.fillStyle = x % 56 === 0 ? '#d6a96c' : '#c69353';
      ctx.fillRect(x, 0, 18, h * 0.62);
    }
    // Red Japanese noren banners along top
    for (let i = 0; i < 5; i++) {
      const nx = 44 + i * 194;
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(nx, 24, 152, 124);
      ctx.font = '800 26px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      fitFillText(ctx, i % 2 === 0 ? 'スシロー' : 'SUSHIRO', nx + 76, 92, 136);
    }
    // Kaiten sushi counter & conveyor plates
    ctx.fillStyle = '#3b2618';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, h * 0.66, w, 26);
    const plateCols = ['#dc2626', '#facc15', '#18181b', '#dc2626', '#38bdf8'];
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = plateCols[i % plateCols.length];
      ctx.fillRect(46 + i * 120, h * 0.61, 72, 18);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(58 + i * 120, h * 0.57, 48, 14);
    }
    return true;
  },

  // GF G362 SPACE PANDA interior: glowing pastel-pink & cyan claw machine arcade cabinets
  'G362'(ctx, w, h) {
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, 0, w, h);
    const cols = ['#ec4899', '#38bdf8', '#a855f7', '#f43f5e', '#22d3ee'];
    for (let i = 0; i < 5; i++) {
      const cx = 36 + i * 192;
      ctx.fillStyle = cols[i];
      ctx.fillRect(cx, 54, 168, h - 84);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(cx + 14, 118, 140, 210);
      // Plushie silhouettes inside glass cabinet
      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath();
      ctx.arc(cx + 56, 290, 24, 0, Math.PI * 2);
      ctx.arc(cx + 112, 294, 22, 0, Math.PI * 2);
      ctx.fill();
      // Metal claw gantry
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx + 84, 118);
      ctx.lineTo(cx + 84, 195);
      ctx.stroke();
    }
    return true;
  },

  // 1F F301 CLARINS interior: vid-05 01:15:50 full-height backlit dark-amber Double Serum editorial poster wall
  'F301'(ctx, w, h) {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#1a0e08');
    bg.addColorStop(0.5, '#451a03');
    bg.addColorStop(1, '#1c100a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // Warm golden serum glow lightbox center
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.48, 24, w * 0.5, h * 0.48, 280);
    glow.addColorStop(0, 'rgba(251, 191, 36, 0.78)');
    glow.addColorStop(0.5, 'rgba(217, 119, 6, 0.34)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    // Stylized amber Double Serum flacon silhouette
    ctx.fillStyle = '#b45309';
    ctx.fillRect(w * 0.44, h * 0.24, w * 0.12, h * 0.48);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(w * 0.46, h * 0.28, w * 0.08, h * 0.40);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.46, h * 0.16, w * 0.08, h * 0.08);
    ctx.font = '700 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'DOUBLE SERUM', w * 0.5, h * 0.82, w * 0.76);
    return true;
  },

  // 1F F305B INFINITE WATCH & CO / MIDO interior: vid-05 01:16:19 cream fluted gallery + recessed black-and-orange MIDO display alcove
  'F305B'(ctx, w, h) {
    ctx.fillStyle = '#f2ece1';
    ctx.fillRect(0, 0, w, h);
    // Left warm cream watch display vitrines
    ctx.fillStyle = '#e5dbc9';
    ctx.fillRect(36, 48, 520, h - 96);
    for (let i = 0; i < 3; i++) {
      const vx = 68 + i * 164;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(vx, 120, 128, 210);
      ctx.strokeStyle = '#c9a66b';
      ctx.lineWidth = 4;
      ctx.strokeRect(vx, 120, 128, 210);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(vx + 64, 225, 28, 0, Math.PI * 2);
      ctx.fill();
    }
    // Right recessed matte-black & orange MIDO Swiss watch alcove
    ctx.fillStyle = '#111114';
    ctx.fillRect(596, 36, 390, h - 72);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(596, 36, 390, 14);
    ctx.fillRect(596, h - 50, 390, 14);
    ctx.font = '900 58px "Montserrat", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f97316';
    fitFillText(ctx, 'MIDO', 791, 140, 340);
    ctx.font = '600 20px "Inter", sans-serif';
    ctx.fillStyle = '#f8fafc';
    fitFillText(ctx, 'SWISS WATCHES SINCE 1918', 791, 195, 340);
    // Backlit watch dial showcase
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(791, 325, 68, 0, Math.PI * 2);
    ctx.stroke();
    return true;
  },

  // GF G355 HOTPOT KITCHEN interior: rustic warm brick + black-framed industrial windows
  'G355'(ctx, w, h) {
    ctx.fillStyle = '#7c3f2c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(42, 20, 12, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
      const off = (Math.floor(y / 26) % 2) * 32;
      for (let x = off; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 26);
        ctx.stroke();
      }
    }
    for (const px of [200, 512, 824]) {
      const g = ctx.createRadialGradient(px, 140, 10, px, 160, 150);
      g.addColorStop(0, 'rgba(255, 224, 150, 0.55)');
      g.addColorStop(1, 'rgba(255, 224, 150, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - 160, 0, 320, 340);
    }
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 10;
    for (let x = 160; x < w; x += 220) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.lineTo(w, h * 0.58);
    ctx.stroke();
    return true;
  },

  // LG LG350 FISH & CO. interior: nautical dark timber, warm brass portholes & ocean blueprint wall
  'LG350'(ctx, w, h) {
    ctx.fillStyle = '#1e2430';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(0, h * 0.60, w, h * 0.40);
    for (const px of [220, 512, 804]) {
      ctx.fillStyle = '#0c4a6e';
      ctx.beginPath();
      ctx.arc(px, h * 0.34, 64, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    return true;
  }
};
