// Stage 3 Fidelity Graphics Registry: 1 Utama E (LG – 3F)
// Photo-matched custom brand styles, fascia painters, backwall murals, and kiosk sign painters.

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function drawLotBadge(ctx, w, lot, darkText = false) {
  if (!lot) return;
  ctx.save();
  ctx.font = '600 18px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = darkText ? 'rgba(24,24,27,0.58)' : 'rgba(255,255,255,0.62)';
  ctx.fillText(`LOT ${lot}`, w - 26, 16);
  ctx.restore();
}

import { fitFillText, fitStrokeText } from '../textFit.js';

export const brandStyleOverrides = [
  {
    match: 'LG610-LG611',
    brandKey: '1ue-fengwangfu',
    facadeType: 'heritage-kopitiam',
    bg: '#7f1d1d',
    bg2: '#450a0a',
    fg: '#fde68a',
    accent: '#dc2626',
    isLight: false,
    title: 'FENG WANG FU 凤望府'
  },
  {
    match: 'G621-G622',
    brandKey: '1ue-ygf-malatang',
    facadeType: 'minimalist-tech',
    bg: '#f4f4f5',
    bg2: '#e4e4e7',
    fg: '#18181b',
    accent: '#facc15',
    isLight: true,
    title: 'DUA NASI KARI MALATANG'
  },
  {
    match: 'G619-G620',
    brandKey: '1ue-yatyatseng',
    facadeType: 'heritage-kopitiam',
    bg: '#5c221d',
    bg2: '#3f1512',
    fg: '#ffffff',
    accent: '#a49e46',
    isLight: false,
    title: 'YAT YAT SENG 日日升'
  },
  {
    match: 'G623-G625',
    brandKey: '1ue-pasareatai',
    facadeType: 'open-market',
    bg: '#3f2218',
    bg2: '#27130d',
    fg: '#fef3c7',
    accent: '#ea580c',
    isLight: false,
    title: 'PASAR EATAI'
  },
  {
    match: 'G627',
    brandKey: '1ue-mixue',
    facadeType: 'open-market',
    bg: '#c8281e',
    bg2: '#991b1b',
    fg: '#ffffff',
    accent: '#fef08a',
    isLight: false,
    title: 'MIXUE 蜜雪冰城'
  },
  {
    match: 'G613A-G613B',
    brandKey: '1ue-miltoast',
    facadeType: 'bakery-artisan',
    bg: '#ede6d8',
    bg2: '#dfd5c3',
    fg: '#2d2118',
    accent: '#d97706',
    isLight: true,
    title: 'Mil Toast House'
  },
  {
    match: 'G610-G613',
    brandKey: '1ue-wilford',
    facadeType: 'open-market',
    bg: '#b91c1c',
    bg2: '#7f1d1d',
    fg: '#ffffff',
    accent: '#facc15',
    isLight: false,
    title: 'WILFORD'
  },
  {
    match: 'G602-G609',
    brandKey: '1ue-sportsdirect',
    facadeType: 'sports-industrial',
    bg: '#1c1e24',
    bg2: '#111216',
    fg: '#ffffff',
    accent: '#ec4899',
    isLight: false,
    title: 'SPORTSDIRECT.COM'
  },
  {
    match: 'F619',
    brandKey: '1ue-little-palette',
    facadeType: 'open-market',
    bg: '#f8fafc',
    bg2: '#e2e8f0',
    fg: '#18181b',
    accent: '#3b82f6',
    isLight: true,
    title: 'LITTLE PALETTE'
  },
  {
    match: 'F616-F617',
    brandKey: '1ue-talent-cafe',
    facadeType: 'bakery-artisan',
    bg: '#1e1b26',
    bg2: '#111017',
    fg: '#fef3c7',
    accent: '#f59e0b',
    isLight: false,
    title: 'TALENT CAFE'
  },
  {
    match: 'F614',
    brandKey: '1ue-vrfunn',
    facadeType: 'sports-industrial',
    bg: '#facc15',
    bg2: '#eab308',
    fg: '#1e1b4b',
    accent: '#84cc16',
    isLight: true,
    title: 'VRFunn'
  },
  {
    match: 'F615',
    brandKey: '1ue-onair1',
    facadeType: 'sports-industrial',
    bg: '#3f4248',
    bg2: '#27292e',
    fg: '#ffffff',
    accent: '#ef4444',
    isLight: false,
    title: 'ON AIR 1'
  },
  {
    match: 'F603A-F613',
    brandKey: '1ue-rollerwa',
    facadeType: 'sports-industrial',
    bg: '#1e3a8a',
    bg2: '#172554',
    fg: '#ffffff',
    accent: '#ec4899',
    isLight: false,
    title: 'RollerWa • cafe DISCO'
  },
  {
    match: 'F601',
    brandKey: '1ue-gameon',
    facadeType: 'open-market',
    bg: '#f8fafc',
    bg2: '#e2e8f0',
    fg: '#18181b',
    accent: '#f97316',
    isLight: true,
    title: 'GAME ON SPORTS HUB'
  },
  {
    match: 'S223A-S225',
    brandKey: '1ue-babyshop',
    facadeType: 'open-market',
    bg: '#fefce8',
    bg2: '#fef9c3',
    fg: '#1e293b',
    accent: '#facc15',
    isLight: true,
    title: 'babyshop'
  },
  {
    match: 'SF1UEPK',
    brandKey: '1ue-playtime',
    facadeType: 'open-market',
    bg: '#065f46',
    bg2: '#064e3b',
    fg: '#fef08a',
    accent: '#34d399',
    isLight: false,
    title: 'PLAYTIME'
  },
  {
    match: 'T601',
    brandKey: '1ue-nextgen-3f',
    facadeType: 'open-market',
    bg: '#f8fafc',
    bg2: '#e2e8f0',
    fg: '#1e1b4b',
    accent: '#f43f5e',
    isLight: true,
    title: 'NEXT GEN'
  }
];

export const fasciaPainters = {
  'G621-G622'(ctx, w, h, store, _prof, ctxE) {
    // Bright white/light-grey fascia with bold black-outlined white DUA NASI KARI MALATANG + yellow Yangguofu band
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f8fafc');
    g.addColorStop(1, '#e4e4e7');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Signature bright yellow vertical pillar band on right
    ctx.fillStyle = '#facc15';
    ctx.fillRect(w - 138, 0, 138, h);
    ctx.fillStyle = '#18181b';
    ctx.font = '800 30px "Noto Sans SC", "PingFang SC", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, '楊國福', w - 69, h * 0.42, 120);
    ctx.font = '700 18px Arial, sans-serif';
    fitFillText(ctx, 'YANGGUOFU', w - 69, h * 0.72, 120);

    // Main black-outlined white lettering
    const cx = (w - 138) * 0.5;
    const maxW = (w - 138) * 0.86;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 62px "Inter", Arial, sans-serif';
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#18181b';
    fitStrokeText(ctx, 'DUA NASI KARI MALATANG', cx, h * 0.43, maxW);
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'DUA NASI KARI MALATANG', cx, h * 0.43, maxW);

    ctx.font = '700 28px "Noto Sans SC", Arial, sans-serif';
    ctx.fillStyle = '#27272a';
    fitFillText(ctx, '楊國福麻辣燙  •  SIGNATURE BONE BROTH & NASI KARI', cx, h * 0.78, maxW);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 62px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'DUA NASI KARI MALATANG', cx, h * 0.43, maxW);
    }
    drawLotBadge(ctx, w - 144, store.lot, true);
    return true;
  },

  'G619-G620'(ctx, w, h, store, _prof, ctxE) {
    // Olive-gold & deep maroon heritage fascia
    ctx.fillStyle = '#5c221d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#a49e46';
    ctx.fillRect(0, 0, w, 46);
    ctx.fillRect(0, h - 14, w, 14);

    // Subtle heritage diamond fretwork strip along olive header
    ctx.strokeStyle = 'rgba(92,34,29,0.45)';
    ctx.lineWidth = 2;
    for (let x = 20; x < w; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 23);
      ctx.lineTo(x + 12, 11);
      ctx.lineTo(x + 24, 23);
      ctx.lineTo(x + 12, 35);
      ctx.closePath();
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 78px "Georgia", serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'YAT YAT SENG  日日升', w * 0.5, h * 0.56, w * 0.84);

    ctx.font = '600 22px Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'IPOH CHICKEN HORFUN  •  HAINANESE CHICKEN RICE  •  IPOH CURRY MEE', w * 0.5, h * 0.83, w * 0.86);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '800 78px "Georgia", serif';
      ctxE.fillStyle = '#fff7d6';
      fitFillText(ctxE, 'YAT YAT SENG  日日升', w * 0.5, h * 0.56, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'G623-G625'(ctx, w, h, store, _prof, ctxE) {
    // Open Pasar Eatai Halal Chinese Muslim Restaurant fascia (Lanzhou Beef Noodles, Xinjiang Kebabs & Rotating Hotpot)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4a2518');
    g.addColorStop(1, '#2a130b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Warm gold Silk-Road upper & lower trim bars
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 12, w, 12);

    // Decorative warm amber lantern medallions flanking title
    for (const lx of [108, w - 108]) {
      ctx.fillStyle = 'rgba(234, 88, 12, 0.34)';
      ctx.beginPath();
      ctx.arc(lx, h * 0.5, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 80px "Georgia", serif';
    ctx.fillStyle = '#fef3c7';
    fitFillText(ctx, 'PASAR EATAI', w * 0.5, h * 0.40, w * 0.72);

    roundRect(ctx, w * 0.5 - 220, h * 0.64, 440, 44, 22);
    ctx.fillStyle = '#ea580c';
    ctx.fill();
    ctx.font = '800 20px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'CHINESE MUSLIM  •  LANZHOU BEEF NOODLES  •  KEBABS  •  HOTPOT', w * 0.5, h * 0.64 + 22, 412);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 80px "Georgia", serif';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, 'PASAR EATAI', w * 0.5, h * 0.40, w * 0.72);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'G627'(ctx, w, h, store, _prof, ctxE) {
    // Deep red ribbed Mixue fascia
    ctx.fillStyle = '#c8281e';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    for (let x = 0; x < w; x += 22) {
      ctx.fillRect(x, 0, 7, h);
    }

    // Snow King round medallion on left
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(118, h * 0.5, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(92, h * 0.34);
    ctx.lineTo(104, h * 0.21);
    ctx.lineTo(118, h * 0.30);
    ctx.lineTo(132, h * 0.21);
    ctx.lineTo(144, h * 0.34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c8281e';
    ctx.font = '900 24px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('蜜雪', 118, h * 0.56);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 94px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('MIXUE', w * 0.54, h * 0.44);

    ctx.font = '700 24px Arial, sans-serif';
    ctx.fillStyle = '#fef08a';
    ctx.fillText('SINCE 1997  •  ICE CREAM & TEA  •  蜜雪冰城', w * 0.54, h * 0.79);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 94px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.fillText('MIXUE', w * 0.54, h * 0.44);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'G613A-G613B'(ctx, w, h, store, _prof, ctxE) {
    // Sweeping warm-white/beige soffit with backlit white Mil Toast House lettering
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f3ede2');
    g.addColorStop(1, '#e3d8c5');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm oak lower trim
    ctx.fillStyle = '#6f4e37';
    ctx.fillRect(0, h - 18, w, 18);

    // Steamer basket minimalist emblem on left
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(140, h * 0.48, 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(140, h * 0.48, 22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 84px "Georgia", serif';
    ctx.fillStyle = '#3b2414';
    ctx.fillText('Mil Toast House', w * 0.53, h * 0.48);

    ctx.font = '500 22px Arial, sans-serif';
    ctx.fillStyle = '#78563c';
    ctx.fillText('SEOUL STEAMED BRIOCHE  •  밀토스트', w * 0.53, h * 0.78);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '600 84px "Georgia", serif';
      ctxE.fillStyle = '#ffe9c6';
      ctxE.fillText('Mil Toast House', w * 0.53, h * 0.48);
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'G610-G613'(ctx, w, h, store, _prof, ctxE) {
    // WILFORD crimson-red portal surround + rainbow LED inner header trim + white 3D channel letters
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, w, h);
    const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
    const segW = w / cols.length;
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * segW, h - 18, segW + 1, 18);
    });
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 94px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'WILFORD', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#fef08a';
    fitFillText(ctx, 'KIDS ELECTRIC SUPERCARS  •  RIDE-ON SHOWROOM', w * 0.5, h * 0.76, w * 0.84);
    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 94px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'WILFORD', w * 0.5, h * 0.44, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'G602-G609'(ctx, w, h, store, _prof, ctxE) {
    // Dark charcoal fascia with glowing blue/red/white SPORTSDIRECT.COM
    ctx.fillStyle = '#1c1e24';
    ctx.fillRect(0, 0, w, h);

    // Twin iconic blue + red stripe bars
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, h - 22, w * 0.55, 22);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.55, h - 22, w * 0.45, 22);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 86px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'SPORTSDIRECT.COM', w * 0.5, h * 0.46, w * 0.84);

    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#f472b6';
    fitFillText(ctx, 'FOOTBALL  •  RUNNING  •  CYCLING  •  TRAINING', w * 0.5, h * 0.77, w * 0.84);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = 'italic 900 86px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      fitFillText(ctxE, 'SPORTSDIRECT.COM', w * 0.5, h * 0.46, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'F603A-F613'(ctx, w, h, store, _prof, ctxE) {
    // Cobalt-blue walls with white <<< chevrons, purple >>> chevrons & script RollerWa • cafe DISCO
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#1e3a8a');
    g.addColorStop(0.5, '#1d4ed8');
    g.addColorStop(1, '#312e81');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Left white <<< chevrons & right pink >>> chevrons
    ctx.font = '900 66px Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText('<<<', 34, h * 0.5);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f472b6';
    ctx.fillText('>>>', w - 34, h * 0.5);

    ctx.textAlign = 'center';
    ctx.font = 'italic 900 92px "Georgia", serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('RollerWa', w * 0.42, h * 0.48);

    ctx.font = '800 44px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText('cafe DISCO', w * 0.73, h * 0.50);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = 'italic 900 92px "Georgia", serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.fillText('RollerWa', w * 0.42, h * 0.48);
      ctxE.font = '800 44px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#f472b6';
      ctxE.fillText('cafe DISCO', w * 0.73, h * 0.50);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'F601'(ctx, w, h, store, _prof, ctxE) {
    // Crisp white fascia with bold GAME ON + orange ninja-character O
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Rainbow bottom stripe matching the famous Game On arch tunnel
    const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
    const segW = w / cols.length;
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * segW, h - 18, segW + 1, 18);
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 92px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#18181b';
    ctx.fillText('GAME   N', w * 0.5, h * 0.44);

    // Orange circular ninja O emblem
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(w * 0.5 + 98, h * 0.44, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181b';
    ctx.fillRect(w * 0.5 + 70, h * 0.44 - 10, 56, 14);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(w * 0.5 + 86, h * 0.44 - 3, 5, 0, Math.PI * 2);
    ctx.arc(w * 0.5 + 110, h * 0.44 - 3, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '800 24px Arial, sans-serif';
    ctx.fillStyle = '#475569';
    fitFillText(ctx, 'SPORTS HUB  •  MINI BOWLING  •  BILLIARDS  •  KUNG FU DISTRICT', w * 0.5, h * 0.78, w * 0.84);

    if (ctxE) {
      ctxE.fillStyle = '#f97316';
      ctxE.beginPath();
      ctxE.arc(w * 0.5 + 98, h * 0.44, 40, 0, Math.PI * 2);
      ctxE.fill();
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'F614'(ctx, w, h, store, _prof, ctxE) {
    // VRFunn cyber-yellow & deep-indigo multiplayer VR arena fascia
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(0, h - 22, w, 22);
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(0, 0, w, 12);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 92px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e1b4b';
    fitFillText(ctx, 'VRFunn', w * 0.5, h * 0.44, w * 0.82);

    ctx.font = '800 22px Arial, sans-serif';
    ctx.fillStyle = '#312e81';
    fitFillText(ctx, 'VR ESCAPE ROOM  •  NEON MULTIPLAYER SHOOTING  •  VRFUNN.MY', w * 0.5, h * 0.76, w * 0.86);

    if (ctxE) {
      ctxE.fillStyle = '#84cc16';
      ctxE.fillRect(0, 0, w, 12);
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'F616-F617'(ctx, w, h, store, _prof, ctxE) {
    // TALENT CAFE (KICG Models / casting management) dark studio & gold spotlight fascia
    ctx.fillStyle = '#1e1b26';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 84px "Georgia", serif';
    ctx.fillStyle = '#fef3c7';
    fitFillText(ctx, 'TALENT CAFE', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#fbbf24';
    fitFillText(ctx, 'KICG MODELS  •  TALENT CASTING & CAFÉ  •  DISTRICT K', w * 0.5, h * 0.77, w * 0.86);
    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '800 84px "Georgia", serif';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, 'TALENT CAFE', w * 0.5, h * 0.44, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'F615'(ctx, w, h, store, _prof, ctxE) {
    // Dark concrete wall with glowing red & blue curved radio-wave ON AIR 1
    ctx.fillStyle = '#3f4248';
    ctx.fillRect(0, 0, w, h);

    // Curved radio waves
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(170, h * 0.5, 42, -0.9, 0.9);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(170, h * 0.5, 62, -0.9, 0.9);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 84px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('ON AIR 1', w * 0.52, h * 0.44);

    ctx.font = '700 24px Arial, sans-serif';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('BY AFORADIO  •  LIVE BROADCAST STUDIO', w * 0.52, h * 0.78);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 84px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ff5a5f';
      ctxE.fillText('ON AIR 1', w * 0.52, h * 0.44);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'F619'(ctx, w, h, store, _prof, ctxE) {
    // Matte white LITTLE PALETTE (Korea's 1st drawing kids' cafe in Malaysia) with colorful palette dots
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const dots = [
      [110, h * 0.38, '#3b82f6'],
      [148, h * 0.34, '#facc15'],
      [172, h * 0.56, '#22c55e'],
      [128, h * 0.66, '#f472b6']
    ];
    for (const [dx, dy, col] of dots) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(dx, dy, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 76px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#18181b';
    fitFillText(ctx, 'LITTLE PALETTE', w * 0.55, h * 0.46, w * 0.72);

    ctx.font = '600 21px Arial, sans-serif';
    ctx.fillStyle = '#64748b';
    fitFillText(ctx, "KOREA'S 1ST DRAWING KIDS' CAFÉ IN MALAYSIA  •  ART WORKSHOP", w * 0.55, h * 0.78, w * 0.74);

    if (ctxE) {
      ctxE.fillStyle = '#3b82f6';
      ctxE.fillRect(0, h - 10, w, 10);
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'F618'(ctx, w, h, store, _prof, ctxE) {
    // Dark navy backlit box with white tuning-fork emblem + YAMAHA
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, w, h);

    // Tuning fork circle badge
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(170, h * 0.5, 48, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(170, h * 0.5);
      ctx.lineTo(170 + Math.cos(a) * 38, h * 0.5 + Math.sin(a) * 38);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 88px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('YAMAHA', w * 0.55, h * 0.46);

    ctx.font = '600 22px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('MUSIC SCHOOL  •  PIANOS & GUITARS', w * 0.55, h * 0.79);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 88px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.fillText('YAMAHA', w * 0.55, h * 0.46);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'S223A-S225'(ctx, w, h, store, _prof, ctxE) {
    // Pastel cream-yellow Babyshop single-brand fascia
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#fefce8');
    g.addColorStop(1, '#fef3c7');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 94px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#eab308';
    fitFillText(ctx, 'babyshop', w * 0.5, h * 0.44, w * 0.80);

    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#475569';
    fitFillText(ctx, 'BABY APPAREL  •  STROLLERS  •  NURSERY ESSENTIALS', w * 0.5, h * 0.78, w * 0.84);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '800 94px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#fde047';
      fitFillText(ctxE, 'babyshop', w * 0.5, h * 0.44, w * 0.80);
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'SF1UEPK'(ctx, w, h, store, _prof, ctxE) {
    // Playtime Kids Inclusive Playground emerald & sunshine fascia
    ctx.fillStyle = '#065f46';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(0, h - 16, w, 16);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 72px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#fef08a';
    fitFillText(ctx, 'PLAYTIME', w * 0.5, h * 0.42, w * 0.84);
    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#ecfdf5';
    fitFillText(ctx, 'KIDS INCLUSIVE PLAYGROUND  •  2F 1UE', w * 0.5, h * 0.75, w * 0.86);
    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 72px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#fef08a';
      fitFillText(ctxE, 'PLAYTIME', w * 0.5, h * 0.42, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'T601'(ctx, w, h, store, _prof, ctxE) {
    // Next Gen Family Edutainment Park (Official 3F T601)
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    const cols = ['#ec4899', '#22c55e', '#facc15', '#38bdf8'];
    const sw = w / cols.length;
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * sw, h - 16, sw + 1, 16);
    });
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 84px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e1b4b';
    fitFillText(ctx, 'NEXT GEN', w * 0.5, h * 0.42, w * 0.84);
    ctx.font = '700 22px Arial, sans-serif';
    ctx.fillStyle = '#475569';
    fitFillText(ctx, 'FAMILY EDUTAINMENT PARK  •  UPPER MEZZANINE  •  T601', w * 0.5, h * 0.76, w * 0.86);
    if (ctxE) {
      ctxE.fillStyle = '#f43f5e';
      ctxE.fillRect(0, 0, w, 10);
    }
    drawLotBadge(ctx, w, store.lot, true);
    return true;
  },

  'LG610-LG611'(ctx, w, h, store, _prof, ctxE) {
    // Feng Wang Fu Hotpot Chengdu lacquered crimson & imperial gold fascia
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 78px "Georgia", serif';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'FENG WANG FU  凤望府', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 23px Arial, sans-serif';
    ctx.fillStyle = '#fef3c7';
    fitFillText(ctx, 'CHENGDU OLD-STYLE SICHUAN HOTPOT  •  E-STREET', w * 0.5, h * 0.78, w * 0.84);
    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '900 78px "Georgia", serif';
      ctxE.fillStyle = '#fde68a';
      fitFillText(ctxE, 'FENG WANG FU  凤望府', w * 0.5, h * 0.44, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'LG601'(ctx, w, h, store, _prof, ctxE) {
    // FlowRider 1 Utama dynamic ocean-blue wave fascia
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0c4a6e');
    g.addColorStop(0.55, '#0369a1');
    g.addColorStop(1, '#0284c7');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Foaming white wave crest curve
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.85);
    ctx.bezierCurveTo(w * 0.25, h * 0.55, w * 0.65, h * 1.05, w, h * 0.72);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 92px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'FLOWRIDER® 1 UTAMA', w * 0.5, h * 0.44, w * 0.84);

    ctx.font = '700 26px Arial, sans-serif';
    ctx.fillStyle = '#bae6fd';
    fitFillText(ctx, 'SURF THE WAVES  •  SHEET-WAVE ARENA & PRO SHOP', w * 0.5, h * 0.78, w * 0.84);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = 'italic 900 92px "Inter", Arial, sans-serif';
      ctxE.fillStyle = '#7dd3fc';
      fitFillText(ctxE, 'FLOWRIDER® 1 UTAMA', w * 0.5, h * 0.44, w * 0.84);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  },

  'LG602'(ctx, w, h, store, _prof, ctxE) {
    // MODU Samgyetang dark hanok slate + gold border
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 88px "Georgia", serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('MODU  모두', w * 0.5, h * 0.46);

    ctx.font = '600 24px Arial, sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('AUTHENTIC KOREAN SAMGYETANG  •  E-STREET', w * 0.5, h * 0.78);

    if (ctxE) {
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      ctxE.font = '800 88px "Georgia", serif';
      ctxE.fillStyle = '#fef3c7';
      ctxE.fillText('MODU  모두', w * 0.5, h * 0.46);
    }
    drawLotBadge(ctx, w, store.lot, false);
    return true;
  }
};

export const backwallPainters = {
  'G623-G625'(ctx, w, h) {
    // Open Pasar Eatai Halal Chinese Muslim Restaurant warm dining hall backwall mural
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4a2518');
    g.addColorStop(1, '#26110a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Warm Silk-Road arched wall alcoves
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const ax = w * (0.14 + i * 0.24);
      ctx.beginPath();
      ctx.arc(ax, h * 0.48, 76, Math.PI, 0);
      ctx.lineTo(ax + 76, h * 0.88);
      ctx.lineTo(ax - 76, h * 0.88);
      ctx.closePath();
      ctx.stroke();
    }

    // Hanging warm glowing lanterns
    for (const lx of [w * 0.16, w * 0.36, w * 0.64, w * 0.84]) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(lx, h * 0.2, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 84px "Georgia", serif';
    ctx.fillStyle = '#fef3c7';
    fitFillText(ctx, 'PASAR EATAI', w * 0.5, h * 0.38, w * 0.82);

    roundRect(ctx, w * 0.5 - 230, h * 0.52, 460, 56, 28);
    ctx.fillStyle = '#ea580c';
    ctx.fill();
    ctx.font = '800 28px Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'HALAL CHINESE MUSLIM DINING', w * 0.5, h * 0.52 + 28, 420);

    ctx.font = '600 23px Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    fitFillText(ctx, 'LANZHOU BEEF NOODLES  •  XINJIANG KEBABS  •  ROTATING HOTPOT', w * 0.5, h * 0.74, w * 0.86);
    return true;
  },

  'F603A-F613'(ctx, w, h) {
    // RollerWa LET THE GOOD TIMES ROLL geometric mural
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(w * 0.36, 0);
    ctx.lineTo(w * 0.56, 0);
    ctx.lineTo(w * 0.2, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.32, 110, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 72px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('LET THE GOOD', w * 0.5, h * 0.36);
    ctx.fillText('TIMES ROLL', w * 0.5, h * 0.56);
    ctx.font = 'italic 800 38px "Georgia", serif';
    ctx.fillStyle = '#fde047';
    fitFillText(ctx, 'RollerWa  •  cafe DISCO  •  F603A', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  // (Stale F614 INFINIT WAR backwall purged in R32 — canonical F614 is VRFUN ARCADE!)
  'S603-S610'(ctx, w, h) {
    // NextGen HAPPY MEMORIES FACTORY zone directory wall
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const zones = [
      { label: 'ENRICHMENT ZONE', col: '#ec4899', x: 60 },
      { label: 'EXPERIENCE ZONE', col: '#22c55e', x: 380 },
      { label: 'ENGAGEMENT ZONE', col: '#eab308', x: 700 }
    ];
    for (const z of zones) {
      roundRect(ctx, z.x, 180, 260, 190, 22);
      ctx.fillStyle = z.col;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 22px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitFillText(ctx, z.label, z.x + 130, 275, 224);
    }

    ctx.textAlign = 'center';
    ctx.font = '900 54px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e1b4b';
    fitFillText(ctx, 'NEXT GEN • HAPPY MEMORIES FACTORY', w * 0.5, 92, w * 0.84);
    ctx.font = '600 24px Arial, sans-serif';
    ctx.fillStyle = '#475569';
    fitFillText(ctx, 'NEXTGEN CAFE  •  PARTY SPACE  •  NINJA CHALLENGE  •  ARCADE', w * 0.5, 435, w * 0.84);
    return true;
  }
};

export const kioskSignPainters = {
  'k-popmart-robo'(ctx, w, h) {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 42px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 6;
    fitStrokeText(ctx, 'POP MART VENDING MACHINE', w * 0.5, h * 0.45, w * 0.86);
    fitFillText(ctx, 'POP MART VENDING MACHINE', w * 0.5, h * 0.45, w * 0.86);
    ctx.font = '700 18px Arial, sans-serif';
    ctx.fillStyle = '#18181b';
    fitFillText(ctx, 'BLIND-BOX ROBO VENDING  •  GV1', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-wk-gadget'(ctx, w, h) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 50px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'WK GADGET', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 17px Arial, sans-serif';
    ctx.fillStyle = '#7dd3fc';
    fitFillText(ctx, 'MOBILE ACCESSORIES & SMART AUDIO  •  GK602', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-dobi-valet'(ctx, w, h) {
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 50px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'DOBI VALET', w * 0.5, h * 0.44, w * 0.84);
    ctx.font = '700 17px Arial, sans-serif';
    ctx.fillStyle = '#fef9c3';
    fitFillText(ctx, 'EXPRESS LAUNDRY & SNEAKER CARE  •  GK603', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },

  'k-photoism'(ctx, w, h) {
    ctx.fillStyle = '#141418';
    ctx.fillRect(0, 0, w, h);
    // Warm gold fairy-light dots along upper edge
    ctx.fillStyle = '#fde68a';
    for (let x = 22; x < w; x += 34) {
      ctx.beginPath();
      ctx.arc(x, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 54px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'Photoism', w * 0.5, h * 0.52, w * 0.84);
    ctx.font = '600 16px Arial, sans-serif';
    ctx.fillStyle = '#a1a1aa';
    fitFillText(ctx, 'KOREAN 4-CUT SELF PHOTO STUDIO  •  GK601', w * 0.5, h * 0.84, w * 0.84);
    return true;
  },

  'k-december-kidspark'(ctx, w, h) {
    // Pastel blue/pink/cream striped banner
    const stripes = ['#bae6fd', '#fbcfe8', '#fef9c3'];
    const sw = w / 9;
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = stripes[i % 3];
      ctx.fillRect(i * sw, 0, sw + 1, h);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 34px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#1e1b4b';
    fitFillText(ctx, 'DECEMBER WAY KIDSPARK', w * 0.5, h * 0.42, w * 0.84);
    ctx.font = '800 18px Arial, sans-serif';
    ctx.fillStyle = '#be185d';
    fitFillText(ctx, 'ELECTRIC RIDE-ON CARS & ANIMALS  •  RM10', w * 0.5, h * 0.75, w * 0.84);
    return true;
  },

  'k-boxhunt'(ctx, w, h) {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e4e4e7';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 52px "Inter", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    fitFillText(ctx, 'BOX HUNT', w * 0.5, h * 0.46, w * 0.84);
    ctx.font = '700 18px Arial, sans-serif';
    ctx.fillStyle = '#38bdf8';
    fitFillText(ctx, 'FK112  •  BLIND BOXES & COLLECTIBLES', w * 0.5, h * 0.78, w * 0.84);
    return true;
  },

  'k-farmfresh'(ctx, w, h) {
    ctx.fillStyle = '#fafaf9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b94a3e';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillRect(0, h - 16, w, 16);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 38px "Georgia", serif';
    ctx.fillStyle = '#14532d';
    fitFillText(ctx, 'JOM CHA BY FARM FRESH', w * 0.5, h * 0.46, w * 0.86);
    ctx.font = '700 18px Arial, sans-serif';
    ctx.fillStyle = '#b94a3e';
    fitFillText(ctx, 'FRESH MILK TEA & SOFT SERVE  •  FK109', w * 0.5, h * 0.76, w * 0.84);
    return true;
  }
};
