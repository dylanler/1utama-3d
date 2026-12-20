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
    match: (store) => store && store.lot === 'S303A-S303B',
    brandKey: 'rf-converse-nb',
    facadeType: 'flagship-glass',
    fasciaH: 1.04,
    materialStyle: 'matte-black',
    title: 'CONVERSE ★',
    displayTitle: 'CONVERSE ★',
    subTag: 'S303 BUTIK • NEW BALANCE',
    bg: '#141416',
    bg2: '#1e1e22',
    fg: '#ffffff',
    accent: '#f8fafc',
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
    match: (store) => store && store.lot === 'G353',
    brandKey: 'rf-yun-nans',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'espresso-wood',
    title: 'YUN NANS 云海肴',
    displayTitle: 'YUN NANS  云海肴',
    subTag: 'HIGHLAND STEAM POT CHICKEN • LOT G353',
    bg: '#1f1f1f',
    bg2: '#2d2622',
    fg: '#f5d08a',
    accent: '#d97706',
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
    brandKey: 'rf-best-denki',
    facadeType: 'flagship-glass',
    fasciaH: 1.06,
    materialStyle: 'gloss-white',
    title: 'BEST DENKI',
    displayTitle: 'BEST DENKI',
    subTag: 'JAPANESE HOME ELECTRONICS • LOT LG302',
    bg: '#f4f5f7',
    bg2: '#e5e7eb',
    fg: '#dc2626',
    accent: '#dc2626',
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
    match: (store) => store && store.lot === 'LG348',
    brandKey: 'rf-absolute-thai',
    facadeType: 'open-dining',
    fasciaH: 1.04,
    materialStyle: 'matte-black',
    title: 'absolute thai',
    displayTitle: 'absolute thai',
    subTag: 'AUTHENTIC THAI CUISINE • LOT LG348',
    bg: '#18181a',
    bg2: '#232327',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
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
    brandKey: 'rf-starbucks-1f',
    facadeType: 'open-dining',
    fasciaH: 1.06,
    materialStyle: 'charcoal-oak',
    title: 'STARBUCKS',
    displayTitle: 'STARBUCKS',
    subTag: 'RAINFOREST CANOPY COFFEE • LOT F352',
    bg: '#1e1e20',
    bg2: '#292724',
    fg: '#ffffff',
    accent: '#15803d',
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
  fitFillText(ctx, text, w - Math.round(w * 0.03), Math.round(h * 0.10), Math.max(120, w * 0.45));
  ctx.restore();
}

export const fasciaPainters = {
  // 2F S346-S347 FOOD DISTRICT — verified video 00:01:36 & 00:38:39 (matte black fascia + crisp white geometric sans)
  'S346-S347'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141519';
    ctx.fillRect(0, 0, w, h);
    // Subtle dark vertical architectural panel seams
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    for (let x = w * 0.12; x < w; x += w * 0.12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    // Burgundy bottom accent trim (echoing MORE SEATS MORE FOOD portal)
    ctx.fillStyle = '#881337';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    // Crisp glowing white FOOD DISTRICT lettering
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
    // Horizontal slatted grooves
    for (let y = 0; y < h; y += Math.max(6, Math.round(h * 0.07))) {
      ctx.fillStyle = 'rgba(70, 66, 58, 0.14)';
      ctx.fillRect(0, y, w, 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(0, y + 2, w, 1);
    }
    // Spiral emblem + lowercase italic asics wordmark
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

    const asicsX = cx + r * 1.55;
    const asicsMaxW = Math.max(120, w - asicsX - w * 0.05);
    ctx.font = `italic 800 ${Math.round(h * 0.48)}px "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1e3a8a';
    fitFillText(ctx, 'asics', asicsX, cy + h * 0.02, asicsMaxW);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#dbeafe';
      fitFillText(ctxE, 'asics', asicsX, cy + h * 0.02, asicsMaxW);
    }
    drawLotBadge(ctx, w, h, 'S302 KEDAI PAKAIAN SUKAN', true);
    return true;
  },

  // 2F S303 CONVERSE • NEW BALANCE — verified video 00:04:48 (matte black fascia + glowing white CONVERSE ★)
  'S303A-S303B'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `900 ${Math.round(h * 0.42)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'CONVERSE ★', w * 0.5, h * 0.46, w * 0.86);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'CONVERSE ★', w * 0.5, h * 0.46, w * 0.86);
    }
    ctx.font = `600 ${Math.round(h * 0.13)}px "Inter", sans-serif`;
    ctx.fillStyle = '#a1a1aa';
    fitFillText(ctx, 'S303 BUTIK  •  NEW BALANCE', w * 0.5, h * 0.78, w * 0.86);
    drawLotBadge(ctx, w, h, 'LOT S303');
    return true;
  },

  // 2F S335A KAISON — verified video 00:03:24 (warm taupe-wood frame + crisp white serif KAISON)
  'S335A'(ctx, w, h, _store, _prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#a68f75');
    grad.addColorStop(1, '#8c755c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    // Subtle vertical wood grain streaks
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
    fitFillText(ctx, 'K A I S O N', w * 0.5, h * 0.50, w - 56);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fff9f0';
      fitFillText(ctxE, 'K A I S O N', w * 0.5, h * 0.50, w - 56);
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
    // Warm amber flame-pot circle badge on left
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

  // GF G353 YUN NANS 云海肴 — verified video 01:25:03 & 01:38:39 (matte espresso-charcoal + gold YUN NANS 云海肴)
  'G353'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#1f1d1b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.font = `700 ${Math.round(h * 0.38)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f5d08a';
    fitFillText(ctx, 'YUN NANS  云海肴', w * 0.5, h * 0.46, w - 56);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, 'YUN NANS  云海肴', w * 0.5, h * 0.46, w - 56);
    }
    ctx.font = `500 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#d6c8b0';
    fitFillText(ctx, 'HIGHLAND YUNNAN STEAM POT CHICKEN', w * 0.5, h * 0.76, w - 56);
    drawLotBadge(ctx, w, h, 'LOT G353');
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

  // LG LG302 BEST DENKI — verified video 01:38:51 (crisp white fascia + bold crimson-red curved BEST emblem)
  'LG302'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#f4f5f7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    // Red oval pill badge for BEST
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
    fitFillText(ctx, 'DENKI', w * 0.53, h * 0.49, w * 0.42);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#fca5a5';
      fitFillText(ctxE, 'BEST', w * 0.36, h * 0.49, w * 0.24);
    }
    drawLotBadge(ctx, w, h, 'LOT LG302', true);
    return true;
  },

  // LG LG350 FISH & CO. — verified video 01:39:03 (dark navy-charcoal & timber nautical frame + lime-yellow script)
  'LG350'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#23262e';
    ctx.fillRect(0, 0, w, h);
    // Warm timber top & bottom trim
    ctx.fillStyle = '#7c4a26';
    ctx.fillRect(0, 0, w, h * 0.12);
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    ctx.font = `italic 800 ${Math.round(h * 0.44)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#d9f99d';
    fitFillText(ctx, 'Fish & Co.', w * 0.5, h * 0.49, w * 0.86);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#d9f99d';
      fitFillText(ctxE, 'Fish & Co.', w * 0.5, h * 0.49, w * 0.86);
    }
    drawLotBadge(ctx, w, h, 'LOT LG350');
    return true;
  },

  // LG LG348 ABSOLUTE THAI — verified video 01:39:03 (matte black fascia + white 'absolute' + red 'thai')
  'LG348'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#18181a';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `700 ${Math.round(h * 0.40)}px "Inter", sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'absolute ', w * 0.57, h * 0.50, w * 0.52);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ef4444';
    fitFillText(ctx, 'thai', w * 0.57, h * 0.50, w * 0.38);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textBaseline = 'middle';
      ctxE.textAlign = 'right';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'absolute ', w * 0.57, h * 0.50, w * 0.52);
      ctxE.textAlign = 'left';
      ctxE.fillStyle = '#ef4444';
      fitFillText(ctxE, 'thai', w * 0.57, h * 0.50, w * 0.38);
    }
    drawLotBadge(ctx, w, h, 'LOT LG348');
    return true;
  },

  // 1F F351 NANDO'S — verified video 00:51:39 & 01:23:39 (dark wood/charcoal + glowing crimson-red script)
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
    fitFillText(ctx, "Nando's", w * 0.5, h * 0.48, w * 0.80);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ef4444';
      fitFillText(ctxE, "Nando's", w * 0.5, h * 0.48, w * 0.80);
    }
    ctx.font = `700 ${Math.round(h * 0.12)}px "Inter", sans-serif`;
    ctx.fillStyle = '#facc15';
    fitFillText(ctx, 'PERi-PERi CHICKEN  •  1F RAINFOREST', w * 0.5, h * 0.80, w * 0.80);
    return true;
  },

  // 1F F352 STARBUCKS — verified video 00:51:39 & 01:16:09 (charcoal fascia + white STARBUCKS + green Siren circle)
  'F352'(ctx, w, h, _store, _prof, ctxE) {
    ctx.fillStyle = '#1e1e20';
    ctx.fillRect(0, 0, w, h);
    // Warm light-oak accent strip
    ctx.fillStyle = '#b69062';
    ctx.fillRect(0, h * 0.86, w, h * 0.14);
    // Green Siren emblem circle
    const sx = w * 0.20;
    const sy = h * 0.46;
    ctx.fillStyle = '#00704a';
    ctx.beginPath();
    ctx.arc(sx, sy, h * 0.27, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(sx, sy, h * 0.20, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = `800 ${Math.round(h * 0.36)}px "Montserrat", "Inter", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'STARBUCKS', w * 0.30, h * 0.47, w * 0.65);
    if (ctxE) {
      ctxE.font = ctx.font;
      ctxE.textAlign = 'left';
      ctxE.textBaseline = 'middle';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'STARBUCKS', w * 0.30, h * 0.47, w * 0.65);
    }
    drawLotBadge(ctx, w, h, 'LOT F352');
    return true;
  }
};

export const backwallPainters = {
  // 2F S346-S347 FOOD DISTRICT interior: open black industrial ceiling, white subway-tile stalls & burgundy MORE SEATS MORE FOOD portal
  'S346-S347'(ctx, w, h) {
    // Open industrial black ceiling
    ctx.fillStyle = '#18191e';
    ctx.fillRect(0, 0, w, h * 0.24);
    // Warm cream dining wall
    ctx.fillStyle = '#ede7dc';
    ctx.fillRect(0, h * 0.24, w, h * 0.76);

    // 4 Open-counter food stalls matching video 00:00:24–00:05:00
    const stalls = [
      { x: 24, w: 220, bg: '#1c1917', fg: '#facc15', name: 'WESTERN & GRILL', sub: 'MD IDRIS' },
      { x: 262, w: 220, bg: '#7f1d1d', fg: '#fef3c7', name: 'TORII TEPPANYAKI', sub: 'SIZZLING BAR' },
      { x: 500, w: 240, bg: '#701a32', fg: '#ffffff', name: 'MORE SEATS', sub: 'MORE FOOD  →' },
      { x: 758, w: 242, bg: '#ca8a04', fg: '#1c1917', name: 'HON KEE PORRIDGE', sub: 'THAI & GRILL' }
    ];
    for (const st of stalls) {
      // Stall fascia header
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
        // Green foliage arch tunnel interior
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
        // White subway-tile counter & warm glowing kitchen pass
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
    // Horizontal floating sneaker display shelves on left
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
    // Backlit sneaker video wall on right (video 00:04:36)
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

  // GF G355 HOTPOT KITCHEN interior: rustic warm brick + black-framed industrial windows
  'G355'(ctx, w, h) {
    ctx.fillStyle = '#7c3f2c';
    ctx.fillRect(0, 0, w, h);
    // Rustic brick pattern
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
    // Warm pendant glow pools
    for (const px of [200, 512, 824]) {
      const g = ctx.createRadialGradient(px, 140, 10, px, 160, 150);
      g.addColorStop(0, 'rgba(255, 224, 150, 0.55)');
      g.addColorStop(1, 'rgba(255, 224, 150, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - 160, 0, 320, 340);
    }
    // Black industrial steel mullions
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
    // Lower vertical timber wainscoting
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(0, h * 0.60, w, h * 0.40);
    // 3 Brass portholes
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
