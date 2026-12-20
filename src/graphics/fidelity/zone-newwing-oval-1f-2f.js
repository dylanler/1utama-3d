// Stage 3 Fidelity Graphics Module: New Wing & The Oval Atrium (1F & 2F)
// Photo-matched fascia, backwall, and kiosk sign painters from the 2025 1 Utama walkthrough.
import { fitFillText } from '../textFit.js';

function paintLotTag(ctx, w, h, lot, sub, lightBg = false) {
  ctx.save();
  ctx.font = '600 18px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = lightBg ? 'rgba(24,24,27,0.58)' : 'rgba(255,255,255,0.62)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fitFillText(ctx, lot || '', 26, 18, Math.max(120, w * 0.40));
  if (sub) {
    ctx.textAlign = 'right';
    fitFillText(ctx, sub, w - 26, 18, Math.max(140, w * 0.46));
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
    match: (store) => store.lot === 'F330-F331',
    brandKey: 'nw1f-padini-sometime',
    facadeType: 'luxury-fashion',
    fasciaH: 1.32,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#eab308',
    isLight: false
  },
  {
    match: (store) => store.lot === 'F352',
    brandKey: 'nw1f-starbucks-shakeshack',
    facadeType: 'modern-bistro',
    fasciaH: 1.32,
    bg: '#1b241d',
    fg: '#ffffff',
    accent: '#4ade80',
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
    match: (store) => store.lot === 'F311',
    brandKey: 'nw1f-buttonscarves-dyson',
    facadeType: 'minimalist-tech',
    fasciaH: 1.30,
    bg: '#141418',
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
    match: (store) => store.lot === 'S306-S308',
    brandKey: 'nw2f-nike-bata',
    facadeType: 'sports-industrial',
    fasciaH: 1.36,
    bg: '#111114',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false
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
  }
];

export const fasciaPainters = {
  // 1F DECATHLON (F319): 2024-2025 cobalt-indigo rebrand with white orbit-swoosh icon + bold DECATHLON
  F319(ctx, w, h, store, prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#2e3682');
    grad.addColorStop(0.5, '#364095');
    grad.addColorStop(1, '#2b3378');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical architectural panel seams
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    for (let x = w * 0.16; x < w; x += w * 0.16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const drawLogo = (c, fill) => {
      c.save();
      c.fillStyle = fill;
      c.strokeStyle = fill;
      // 2024 Decathlon orbit-swoosh emblem left of text
      const ox = w * 0.28;
      const oy = h * 0.52;
      c.lineWidth = 10;
      c.beginPath();
      c.arc(ox, oy, 36, Math.PI * 0.18, Math.PI * 1.82);
      c.stroke();
      c.beginPath();
      c.moveTo(ox - 16, oy + 12);
      c.quadraticCurveTo(ox + 2, oy - 24, ox + 28, oy + 10);
      c.stroke();

      c.font = '900 94px "Inter", "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      fitFillText(c, 'DECATHLON', ox + 58, oy + 4, Math.max(180, w - (ox + 58) - 28));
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

    // Horizontal silver metal mounting rails (seen behind PARKSON letters in video!)
    ctx.fillStyle = 'rgba(100,116,139,0.28)';
    ctx.fillRect(0, h * 0.36, w, 5);
    ctx.fillRect(0, h * 0.64, w, 5);

    // Sparkling silver LED-dotted mosaic glass-block border edges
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

    // Apply corrX horizontal-aspect correction so 45.6m wide anchor NEVER stretches 2.89x!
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
      fitFillText(c, 'Elite', 135, h * 0.52, 200);
      c.font = '600 84px "Noto Serif SC", "Songti SC", serif';
      fitFillText(c, '百盛', 345, h * 0.52, 190);
      c.restore();
    };

    drawTitle(ctx, '#1e293b', true);
    if (ctxE) drawTitle(ctxE, 'rgba(255,255,255,0.45)', false);
    paintLotTag(ctx, w, h, store.lot, 'DEPARTMENT STORE', true);
    return true;
  },

  // 1F SOMETIME • PADINI CONCEPT STORE (F330-F331)
  'F330-F331'(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    // Subtle gold divider between Sometime (left 36%) and Padini Concept Store (right 64%)
    ctx.fillStyle = 'rgba(212,175,55,0.45)';
    ctx.fillRect(w * 0.36, 22, 3, h - 44);

    const draw = (c, mainCol, goldCol) => {
      c.save();
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = mainCol;
      c.font = '400 66px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'sometime', w * 0.18, h * 0.52, w * 0.30);

      c.fillStyle = goldCol;
      c.font = '700 80px "Times New Roman", Georgia, serif';
      fitFillText(c, 'PADINI', w * 0.58, h * 0.44, w * 0.40);
      c.fillStyle = mainCol;
      c.font = '500 32px "Inter", Arial, sans-serif';
      fitFillText(c, 'CONCEPT STORE', w * 0.78, h * 0.58, w * 0.38);
      c.restore();
    };
    draw(ctx, '#ffffff', '#f3d58d');
    if (ctxE) draw(ctxE, '#e5e7eb', '#fde68a');
    paintLotTag(ctx, w, h, 'F330-F331', 'BUTIK PAKAIAN');
    return true;
  },

  // 1F STARBUCKS • SHAKE SHACK (F352)
  F352(ctx, w, h, store, prof, ctxE) {
    // Left half: warm light-oak horizontal timber slats (Starbucks)
    ctx.fillStyle = '#9c7851';
    ctx.fillRect(0, 0, w * 0.5, h);
    ctx.fillStyle = 'rgba(40,24,10,0.22)';
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w * 0.5, 4);

    // Right half: crisp matte charcoal-black (Shake Shack)
    ctx.fillStyle = '#141716';
    ctx.fillRect(w * 0.5, 0, w * 0.5, h);

    // Starbucks green Siren roundel + wordmark
    ctx.fillStyle = '#00704a';
    ctx.beginPath();
    ctx.arc(w * 0.12, h * 0.52, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.stroke();

    const drawText = (c, white, green) => {
      c.save();
      c.textBaseline = 'middle';
      c.fillStyle = white;
      c.textAlign = 'left';
      c.font = '800 54px "Inter", Arial, sans-serif';
      fitFillText(c, 'STARBUCKS', w * 0.19, h * 0.52, w * 0.29);

      // Shake Shack neon green burger icon + crisp white wordmark
      const bx = w * 0.58;
      const by = h * 0.52;
      c.strokeStyle = green;
      c.lineWidth = 5;
      c.beginPath();
      c.arc(bx, by - 8, 22, Math.PI, 0);
      c.stroke();
      c.fillStyle = green;
      c.fillRect(bx - 24, by - 2, 48, 6);
      c.fillRect(bx - 22, by + 10, 44, 7);

      c.fillStyle = white;
      c.font = '800 56px "Inter", Arial, sans-serif';
      fitFillText(c, 'SHAKE SHACK', w * 0.64, h * 0.52, w * 0.33);
      c.restore();
    };
    drawText(ctx, '#ffffff', '#4ade80');
    if (ctxE) drawText(ctxE, '#e5e7eb', '#4ade80');
    return true;
  },

  // 1F BATH & BODY WORKS (F342): Iconic blue-and-white gingham checkered plaid!
  F342(ctx, w, h, store, prof, ctxE) {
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
    // Central navy-bordered crisp white plaque
    const px = w * 0.18;
    const py = h * 0.2;
    const pw = w * 0.64;
    const ph = h * 0.6;
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(px - 6, py - 6, pw + 12, ph + 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px, py, pw, ph);

    ctx.fillStyle = '#1e3a8a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 68px "Georgia", "Times New Roman", serif';
    fitFillText(ctx, 'Bath & Body Works', w * 0.5, h * 0.52, pw - 24);

    if (ctxE) {
      ctxE.fillStyle = '#dbeafe';
      ctxE.fillRect(px + 4, py + 4, pw - 8, ph - 8);
      ctxE.fillStyle = '#1e3a8a';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '700 68px "Georgia", "Times New Roman", serif';
      fitFillText(ctxE, 'Bath & Body Works', w * 0.5, h * 0.52, pw - 24);
    }
    return true;
  },

  // 1F TANYU GRILLED FISH 探鱼 (F337-F338): Matte jet-black + glowing white TANYU 探魚 + fiery orange bottom LED bar
  'F337-F338'(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#111316';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 14, w, 14);
    if (ctxE) {
      ctxE.fillStyle = '#fb923c';
      ctxE.fillRect(0, h - 14, w, 14);
    }

    const draw = (c, white, orange) => {
      c.save();
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = white;
      c.font = '800 84px "Inter", Arial, sans-serif';
      fitFillText(c, 'TAN YU   探魚', w * 0.5, h * 0.44, w * 0.86);
      c.fillStyle = orange;
      c.font = '600 26px "Inter", Arial, sans-serif';
      fitFillText(c, 'CHONGQING CHARCOAL GRILLED FISH  •  脆皮烤鱼', w * 0.5, h * 0.76, w * 0.88);
      c.restore();
    };
    draw(ctx, '#ffffff', '#fb923c');
    if (ctxE) draw(ctxE, '#ffffff', '#f97316');
    paintLotTag(ctx, w, h, 'F337-F338', 'RESTORAN');
    return true;
  },

  // 1F SWAROVSKI (F348): Sparkling crystal-glitter metallic fascia + white SWAROVSKI
  F348(ctx, w, h, store, prof, ctxE) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c8c5cf');
    grad.addColorStop(0.5, '#e2dfe8');
    grad.addColorStop(1, '#bbb7c4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Crystal sparkle facets
    for (let i = 0; i < 95; i++) {
      const sx = ((i * 73) % (w - 20)) + 10;
      const sy = ((i * 41) % (h - 20)) + 10;
      const r = 2 + (i % 3);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.85)' : 'rgba(244,194,215,0.6)';
      ctx.fillRect(sx, sy, r, r);
      if (ctxE && i % 3 === 0) {
        ctxE.fillStyle = 'rgba(255,255,255,0.55)';
        ctxE.fillRect(sx, sy, r, r);
      }
    }

    const draw = (c, col) => {
      c.save();
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '600 84px "Didot", "Times New Roman", serif';
      fitFillText(c, 'S W A R O V S K I', w * 0.5, h * 0.52, w * 0.88);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    return true;
  },

  // 1F BUTTONSCARVES • DYSON (F311): Split ivory minimalist buttonscarves + jet-black dyson w/ violet glow
  F311(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#f2f0ec';
    ctx.fillRect(0, 0, w * 0.5, h);
    ctx.fillStyle = '#0e0e10';
    ctx.fillRect(w * 0.5, 0, w * 0.5, h);

    // Left: Buttonscarves
    ctx.fillStyle = '#3f3f46';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 54px "Georgia", serif';
    fitFillText(ctx, 'buttonscarves', w * 0.25, h * 0.52, w * 0.44);

    // Right: Dyson
    const drawDyson = (c, col, glow) => {
      c.save();
      c.fillStyle = glow;
      c.fillRect(w * 0.5, h - 10, w * 0.5, 10);
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 88px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'dyson', w * 0.75, h * 0.50, w * 0.44);
      c.restore();
    };
    drawDyson(ctx, '#ffffff', '#a855f7');
    if (ctxE) drawDyson(ctxE, '#ffffff', '#a855f7');
    return true;
  },

  // 1F SHU UEMURA (F328): Glossy jet-black + white lowercase shu uemura + hot-pink neon tokyo tag
  F328(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#0e0e11';
    ctx.fillRect(0, 0, w, h);
    const draw = (c, white, pink) => {
      c.save();
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      c.fillStyle = white;
      c.font = '500 82px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'shu uemura', w * 0.44, h * 0.52, w * 0.52);
      c.fillStyle = pink;
      c.font = '600 28px "Inter", Arial, sans-serif';
      fitFillText(c, 'tokyo makeup atelier', w * 0.82, h * 0.54, w * 0.30);
      c.restore();
    };
    draw(ctx, '#ffffff', '#f472b6');
    if (ctxE) draw(ctxE, '#ffffff', '#ec4899');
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

    // Subtle tonal pink graphic circles/stars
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
      fitFillText(c, 'POP MART', 0, 0, Math.min(w / sx * 0.84, 680));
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
      // Red hammer badge on left
      c.fillStyle = red;
      c.fillRect(-310, -44, 68, 22);
      c.fillRect(-284, -22, 18, 52);
      // Yellow MR.D.I.Y.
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

  // 1F Oval North BREO (F338A): Sleek charcoal-slate architectural fascia + glowing pure-white lowercase breo (POV-30!)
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
      fitFillText(c, 'breo', 0, 0, Math.min(w / sx * 0.80, 520));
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

  // 1F Oval North SELECTIV' (F339A): Matte-obsidian luxury perfumery fascia + glowing champagne-white SELECTIV' (POV-30!)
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
      fitFillText(c, "S E L E C T I V '", 0, 0, Math.min(w / sx * 0.84, 620));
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

  // 2F Oval North HONOR (S332): Glowing deep sapphire-azure architectural fascia + bright white geometric HONOR (POV-31!)
  S332(ctx, w, h, store, prof, ctxE, corrX = 1) {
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
      fitFillText(c, 'H O N O R', 0, 0, Math.min(w / sx * 0.84, 600));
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
    paintLotTag(ctx, w, h, 'S332', 'MAGIC FLAGSHIP');
    return true;
  },

  // 2F Oval North REMAX (S332A): Sleek dark-navy tech gallery fascia + glowing cyan-white REMAX (POV-31!)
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
      fitFillText(c, 'REMAX', 0, 0, Math.min(w / sx * 0.82, 540));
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

  // 2F NIKE • BATA (S306-S308): Left 68% monolithic black Nike + Swoosh; Right 32% crisp white Bata red script
  'S306-S308'(ctx, w, h, store, prof, ctxE) {
    const splitX = w * 0.68;
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, splitX, h);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(splitX, 0, w - splitX, h);

    const drawNike = (c, col) => {
      c.save();
      c.fillStyle = col;
      // Stylized Swoosh
      c.beginPath();
      c.moveTo(w * 0.14, h * 0.58);
      c.quadraticCurveTo(w * 0.19, h * 0.72, w * 0.31, h * 0.42);
      c.quadraticCurveTo(w * 0.21, h * 0.58, w * 0.18, h * 0.52);
      c.closePath();
      c.fill();
      c.font = '900 86px "Inter", "Helvetica Neue", Arial, sans-serif';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      fitFillText(c, 'NIKE', w * 0.34, h * 0.52, Math.max(120, splitX - w * 0.34 - 16));
      c.restore();
    };
    drawNike(ctx, '#ffffff');
    if (ctxE) drawNike(ctxE, '#ffffff');

    // Bata red script on right
    const bataMaxW = Math.max(80, (w - splitX) * 0.86);
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 76px "Georgia", serif';
    fitFillText(ctx, 'Bata', splitX + (w - splitX) * 0.5, h * 0.52, bataMaxW);
    if (ctxE) {
      ctxE.fillStyle = '#ef4444';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = 'italic 900 76px "Georgia", serif';
      fitFillText(ctxE, 'Bata', splitX + (w - splitX) * 0.5, h * 0.52, bataMaxW);
    }
    return true;
  },

  // 2F MACHINES (S309-S310): Dark charcoal fascia with glowing white lowercase machines (verified c2_machines.jpg!)
  'S309-S310'(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#1f2126';
    ctx.fillRect(0, 0, w, h);
    const draw = (c, col) => {
      c.save();
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 88px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'machines', w * 0.48, h * 0.50, w * 0.46);
      c.font = '500 22px "Inter", Arial, sans-serif';
      c.fillStyle = 'rgba(226,232,240,0.82)';
      fitFillText(c, 'Apple Premium Partner', w * 0.80, h * 0.54, w * 0.34);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    paintLotTag(ctx, w, h, 'S309-S310', 'AUTHORIZED RESELLER');
    return true;
  },

  // 2F JD SPORTS (S305A): Black glass portal + neon lime-yellow #d4e82b header stripe + white JD circle
  S305A(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#0f0f12';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4e82b';
    ctx.fillRect(0, h - 34, w, 24);
    if (ctxE) {
      ctxE.fillStyle = '#d4e82b';
      ctxE.fillRect(0, h - 34, w, 24);
    }

    const draw = (c, col) => {
      c.save();
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 94px "Inter", "Arial Black", sans-serif';
      fitFillText(c, 'JD', w * 0.34, h * 0.44, w * 0.24);
      c.font = '800 50px "Inter", Arial, sans-serif';
      fitFillText(c, 'KING OF TRAINERS', w * 0.65, h * 0.45, w * 0.58);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    return true;
  },

  // 2F OPPO (S305B): Pale sage-cream matte wall + flush glowing white lowercase oppo
  S305B(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#e2e4cf';
    ctx.fillRect(0, 0, w, h);
    const draw = (c, col) => {
      c.save();
      c.fillStyle = col;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 96px "Inter", "Helvetica Neue", Arial, sans-serif';
      fitFillText(c, 'oppo', w * 0.5, h * 0.52, w * 0.80);
      c.restore();
    };
    draw(ctx, '#ffffff');
    if (ctxE) draw(ctxE, '#ffffff');
    return true;
  },

  // 2F PHỞ VIETZ (S312): Bright mustard-yellow colonial arch frame with crisp black ornamental border
  S312(ctx, w, h, store, prof, ctxE) {
    ctx.fillStyle = '#e5cf48';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 16, w - 36, h - 32);
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 28, w - 60, h - 56);

    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 84px "Georgia", "Times New Roman", serif';
    fitFillText(ctx, 'PHỞ VIETZ', w * 0.5, h * 0.52, w - 84);
    if (ctxE) {
      ctxE.fillStyle = 'rgba(229, 207, 72, 0.28)';
      ctxE.fillRect(0, 0, w, h);
    }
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

    // Tall vertical gear bays
    for (let x = 44; x < w - 44; x += 120) {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(x, 154, 96, 330);
      ctx.fillStyle = '#334155';
      for (let sy = 186; sy < 460; sy += 58) {
        ctx.fillRect(x + 8, sy, 80, 10);
      }
      // Colorful sports gear silhouettes
      ctx.fillStyle = (x % 240 === 44) ? '#3b82f6' : '#f97316';
      ctx.fillRect(x + 14, 198, 28, 36);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(x + 52, 256, 26, 36);
    }
    return true;
  },

  // 2F HONOR interior backwall (S332): Illuminated azure flagship tech gallery
  S332(ctx, w, h) {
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
  },

  // 2F REMAX interior backwall (S332A): Bright cyan-and-white mobile-tech accessory gallery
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

  // 2F NIKE • BATA backwall: dark illuminated sneaker-shelf gallery on left + bright Bata shoe wall on right
  'S306-S308'(ctx, w, h) {
    const split = w * 0.68;
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, split, h);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(split, 0, w - split, h);

    // Nike illuminated sneaker shelves
    for (let row = 0; row < 4; row++) {
      const sy = 120 + row * 86;
      ctx.fillStyle = 'rgba(255,245,220,0.9)';
      ctx.fillRect(44, sy, split - 88, 6);
      for (let sx = 64; sx < split - 84; sx += 76) {
        ctx.fillStyle = (sx % 152 === 64) ? '#f8fafc' : '#fb923c';
        ctx.fillRect(sx, sy - 24, 46, 20);
      }
    }
    // Bata white shelves
    for (let row = 0; row < 4; row++) {
      const sy = 120 + row * 86;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(split + 28, sy, w - split - 56, 5);
    }
    return true;
  },

  // 2F MACHINES backwall: bright minimalist white Apple showroom w/ product bays & iPhone/Mac posters
  'S309-S310'(ctx, w, h) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    // Warm recessed overhead light strip
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, 46);
    // Central Apple hero display screen
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(w * 0.34, 96, w * 0.32, 230);
    const g = ctx.createLinearGradient(w * 0.34, 96, w * 0.66, 326);
    g.addColorStop(0, '#38bdf8');
    g.addColorStop(0.5, '#818cf8');
    g.addColorStop(1, '#f472b6');
    ctx.fillStyle = g;
    ctx.fillRect(w * 0.36, 112, w * 0.28, 198);

    // Left & right accessory pegboards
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
    // Single-brand HAVAIANAS terracotta-red kiosk banner (R32: purged stale dual-brand LiHO TEA!)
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
    fitFillText(ctx, 'ORIGINAL BRAZILIAN FLIP-FLOPS  •  LOT FK4', w * 0.5, h * 0.78, w * 0.84);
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
    fitFillText(ctx, 'A V E D A', w * 0.5, h * 0.42, w * 0.88);
    ctx.font = '500 18px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#d6d3d1';
    fitFillText(ctx, 'LOT FK3C  •  KNOW WHAT WE’RE MADE OF', w * 0.5, h * 0.76, w * 0.88);
    return true;
  },

  'k-nateskin-1f'(ctx, w, h) {
    ctx.fillStyle = '#25368b';
    ctx.fillRect(0, 0, w * 0.52, h);
    ctx.fillStyle = '#e9e19f';
    ctx.fillRect(w * 0.52, 0, w * 0.48, h);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 38px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'Nateskin.', w * 0.26, h * 0.52, w * 0.46);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 40px "Inter", Arial, sans-serif';
    fitFillText(ctx, '✦ LUMI', w * 0.76, h * 0.52, w * 0.42);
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
    fitFillText(ctx, 'ALTHOUGH', w * 0.5, h * 0.40, w - 40);
    ctx.fillStyle = '#f9a8d4';
    ctx.font = '600 20px "Inter", Arial, sans-serif';
    fitFillText(ctx, 'PATISSERIE  •  1F HIGHSTREET', w * 0.5, h * 0.74, w - 40);
    return true;
  }
};
