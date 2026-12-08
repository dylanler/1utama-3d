// ============================================================================
// Stage 3 Fidelity Graphics Module: sys-booths-kiosks
// Crisp photo-matched 512x128 kiosk header sign painters for 2025 walkthrough.
// All text uses fitFillText / fitStrokeText to prevent overflow or clipping.
// ============================================================================

import { fitFillText, fitStrokeText } from '../textFit.js';

function fillRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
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

export const kioskSignPainters = {
  'k-pokedots': (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#db146f');
    grad.addColorStop(0.5, '#ec1878');
    grad.addColorStop(1, '#c81264');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(36 + i * 64, i % 2 === 0 ? 22 : 106, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 58px "Inter", "Segoe UI", sans-serif';
    fitFillText(ctx, 'pokédots.', w / 2, h * 0.46, w * 0.84);
    ctx.fillStyle = '#fce7f3';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'LOT SK29  •  2F PROMENADE EAST', w / 2, h * 0.83, w * 0.84);
    return true;
  },

  'k-samsung': (ctx, w, h) => {
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(0.5, '#1e293b');
    grad.addColorStop(1, '#0b1120');
    ctx.fillStyle = grad;
    ctx.fillRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    fitFillText(ctx, 'SAMSUNG', w / 2, h * 0.42, w * 0.82);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '600 15px "Inter", sans-serif';
    fitFillText(ctx, 'Galaxy S25 Ultra  •  Galaxy AI  •  SK2A', w / 2, h * 0.78, w * 0.84);
    return true;
  },

  'k-chizu': (ctx, w, h) => {
    ctx.fillStyle = '#e4d3b6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(0, 0, w, 6);
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, h - 30, w, 30);
    // Round dark-brown backlit チズ emblem on left
    ctx.fillStyle = '#3f2a1d';
    ctx.beginPath();
    ctx.arc(62, (h - 30) * 0.52, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6b47c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#f8f2e4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 20px "Inter", sans-serif';
    fitFillText(ctx, 'チズ', 62, (h - 30) * 0.53, 48);
    ctx.fillStyle = '#3f2e1e';
    ctx.font = '800 44px "Georgia", serif';
    fitFillText(ctx, 'CHIZU チズ', w * 0.55, h * 0.41, w * 0.68);
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'NO.1 CHEESE TEA IN MALAYSIA  •  LOT SK28', w / 2, h - 15, w * 0.88);
    return true;
  },

  'k-mynews2f': (ctx, w, h) => {
    ctx.fillStyle = '#111317';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(10, h - 14, w - 20, 4);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    fitFillText(ctx, 'HWC COFFEE', w / 2, h * 0.43, w * 0.82);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '700 13px "Inter", sans-serif';
    fitFillText(ctx, 'SPECIALTY COFFEE  •  91-PT ARABICA  •  LOT SK109', w / 2, h * 0.77, w * 0.84);
    return true;
  },

  'k-nadeje': (ctx, w, h) => {
    ctx.fillStyle = '#1f2470';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    fillRoundedRect(ctx, 10, 10, w - 20, h - 20, 18);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(253,230,138,0.45)';
    ctx.lineWidth = 1.5;
    fillRoundedRect(ctx, 16, 16, w - 32, h - 32, 14);
    ctx.stroke();
    // Red-heart starburst crest on left
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(72, h / 2, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.arc(72, h / 2, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 700 50px "Georgia", serif';
    fitFillText(ctx, 'Nadeje', w * 0.55, h * 0.44, w * 0.66);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 13px "Inter", sans-serif';
    fitFillText(ctx, 'HANDMADE MILLE CRÊPE  •  LOT GK101', w * 0.55, h * 0.79, w * 0.68);
    return true;
  },

  'k-cinnabon': (ctx, w, h) => {
    // Left half: CINNABON navy oval; Right half: WHITTARD OF CHELSEA 1886
    ctx.fillStyle = '#1a2b56';
    ctx.fillRect(0, 0, w / 2, h);
    ctx.fillStyle = '#24272c';
    ctx.fillRect(w / 2, 0, w / 2, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(w / 2 - 1.5, 10, 3, h - 20);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w * 0.25, h * 0.48, 106, 40, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 30px "Georgia", serif';
    fitFillText(ctx, 'CINNABON', w * 0.25, h * 0.48, w * 0.38);
    ctx.font = '700 26px "Georgia", serif';
    fitFillText(ctx, 'WHITTARD', w * 0.75, h * 0.40, w * 0.40);
    ctx.fillStyle = '#d1d5db';
    ctx.font = '600 13px "Georgia", serif';
    fitFillText(ctx, 'OF CHELSEA • 1886', w * 0.75, h * 0.68, w * 0.40);
    return true;
  },

  'k-popmart-robo': (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, h - 26, w, 26);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 4;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    fitStrokeText(ctx, 'POP MART', w * 0.35, h * 0.42, w * 0.52);
    fitFillText(ctx, 'POP MART', w * 0.35, h * 0.42, w * 0.52);
    // Black pill tag for ROBO SHOP
    ctx.fillStyle = '#111827';
    fillRoundedRect(ctx, w * 0.64, h * 0.24, w * 0.31, h * 0.36, 8);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.font = '800 17px "Inter", sans-serif';
    fitFillText(ctx, 'ROBO SHOP', w * 0.795, h * 0.42, w * 0.27);
    ctx.fillStyle = '#facc15';
    ctx.font = '700 13px "Inter", sans-serif';
    fitFillText(ctx, 'BLIND-BOX VENDING  •  LOT GV1  •  1UE GF', w / 2, h - 13, w * 0.88);
    return true;
  },

  'k-photoism': (ctx, w, h) => {
    ctx.fillStyle = '#121316';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    // Minimal 4-cut filmstrip emblem on left
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 24, 30, 80);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#f8fafc' : '#94a3b8';
      ctx.fillRect(36, 28 + i * 19, 22, 14);
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 48px "Inter", sans-serif';
    fitFillText(ctx, 'Photoism', w * 0.54, h * 0.44, w * 0.72);
    ctx.fillStyle = '#d1d5db';
    ctx.font = '600 13px "Inter", sans-serif';
    fitFillText(ctx, 'KOREAN 4-CUT SELF STUDIO  •  LOT GK601', w * 0.54, h * 0.80, w * 0.74);
    return true;
  },

  'k-baskin': (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#581c87');
    grad.addColorStop(0.5, '#6b21a8');
    grad.addColorStop(1, '#581c87');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ec4899';
    ctx.fillRect(0, h - 10, w, 10);
    // Pink circular BR emblem on left
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.arc(62, h * 0.45, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 26px "Inter", sans-serif';
    fitFillText(ctx, 'BR', 62, h * 0.46, 44);
    ctx.font = '900 40px "Inter", sans-serif';
    fitFillText(ctx, 'baskin robbins', w * 0.56, h * 0.43, w * 0.70);
    ctx.fillStyle = '#fbcfe8';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, '31 FLAVOURS  •  LOT FK8  •  1F PROMENADE', w * 0.54, h * 0.77, w * 0.76);
    return true;
  },

  'k-ogawa': (ctx, w, h) => {
    ctx.fillStyle = '#1f2024';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, 18, h);
    ctx.fillRect(w - 18, 0, 18, h);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(20, 0, 3, h);
    ctx.fillRect(w - 23, 0, 3, h);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 46px "Inter", sans-serif';
    fitFillText(ctx, 'OGAWA', w / 2, h * 0.42, w * 0.78);
    ctx.fillStyle = '#fca5a5';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'MASTER DRIVE WELLNESS PAVILION  •  LOT FK7', w / 2, h * 0.78, w * 0.80);
    return true;
  },

  'k-havaianas': (ctx, w, h) => {
    ctx.fillStyle = '#d84315';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h - 15, w, 5);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 800 48px "Georgia", serif';
    fitFillText(ctx, 'havaianas', w / 2, h * 0.42, w * 0.84);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, '1F HIGHSTREET WEST  •  LOT FK1A', w / 2, h * 0.76, w * 0.84);
    return true;
  },

  'k-boost': (ctx, w, h) => {
    ctx.fillStyle = '#65a30d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#bef264';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    fitFillText(ctx, 'boost JUICE BARS', w / 2, h * 0.42, w * 0.86);
    ctx.fillStyle = '#ecfccb';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'LOVE LIFE  •  LOT FK101  •  1F OLD WING EAST', w / 2, h * 0.74, w * 0.86);
    return true;
  },

  'k-bungkus': (ctx, w, h) => {
    ctx.fillStyle = '#2c3a24';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = 'rgba(253,224,71,0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 38px "Inter", sans-serif';
    fitFillText(ctx, 'BUNGKUS KAW KAW', w / 2, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fde047';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'KOPITIAM & CHAM  •  LGK105–LGK108', w / 2, h * 0.78, w * 0.84);
    return true;
  },

  'k-memori': (ctx, w, h) => {
    ctx.fillStyle = '#6d5fa8';
    ctx.fillRect(0, 0, w, h);
    // Hollywood vanity-bulb dots along top & bottom trim
    ctx.fillStyle = '#fef3c7';
    for (let i = 0; i < 12; i++) {
      const bx = 24 + i * 42;
      ctx.beginPath();
      ctx.arc(bx, 12, 4, 0, Math.PI * 2);
      ctx.arc(bx, h - 12, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px "Inter", sans-serif';
    fitFillText(ctx, 'MEMORI 추억', w / 2, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fbcfe8';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'KOREAN 4-CUT SELF-PHOTO  •  LOT FK113', w / 2, h * 0.76, w * 0.84);
    return true;
  },

  'k-tealive': (ctx, w, h) => {
    ctx.fillStyle = '#312e81';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 46px "Inter", sans-serif';
    fitFillText(ctx, 'tealive plus', w / 2, h * 0.43, w * 0.84);
    ctx.fillStyle = '#e9d5ff';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'EXCLUSIVE TEA BLENDS  •  LOT SK101', w / 2, h * 0.77, w * 0.84);
    return true;
  },

  // Newly upgraded flagship concourse kiosk painters (replacing generic fallbacks)
  'k-nespresso': (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#141210');
    grad.addColorStop(0.5, '#26211d');
    grad.addColorStop(1, '#141210');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    // Signature Nespresso N-monogram badge
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(36, 30, 56, 68);
    ctx.fillStyle = '#141210';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 44px "Georgia", serif';
    fitFillText(ctx, 'N', 64, 65, 44);
    ctx.fillStyle = '#f8f5ee';
    ctx.font = '700 42px "Inter", sans-serif';
    fitFillText(ctx, 'NESPRESSO', w * 0.57, h * 0.43, w * 0.68);
    ctx.fillStyle = '#d4af37';
    ctx.font = '600 13px "Inter", sans-serif';
    fitFillText(ctx, 'GRAND CRU BOUTIQUE  •  LOT GK104  •  CENTRE COURT', w * 0.57, h * 0.78, w * 0.70);
    return true;
  },

  'k-luxe-pop': (ctx, w, h) => {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = 'rgba(212,175,55,0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.fillStyle = '#f8f5ee';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 44px "Georgia", serif';
    fitFillText(ctx, 'TOM FORD', w / 2, h * 0.42, w * 0.80);
    ctx.fillStyle = '#d4af37';
    ctx.font = '600 14px "Inter", sans-serif';
    fitFillText(ctx, 'BEAUTY  •  PRIVATE BLEND  •  GF LUXE', w / 2, h * 0.77, w * 0.80);
    return true;
  },

  'k-yomaro': (ctx, w, h) => {
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(60, h * 0.46, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(60, h * 0.46, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    fitFillText(ctx, 'YOMARO', w * 0.55, h * 0.42, w * 0.68);
    ctx.fillStyle = '#dcfce7';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'FROZEN YOGURT  •  LOT FK5A  •  1F HIGHSTREET', w * 0.55, h * 0.74, w * 0.72);
    return true;
  },

  'k-haagen': (ctx, w, h) => {
    ctx.fillStyle = '#4c0519';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e5c158';
    ctx.lineWidth = 3.5;
    fillRoundedRect(ctx, 12, 10, w - 24, h - 20, 22);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(253,230,138,0.5)';
    ctx.lineWidth = 1.5;
    fillRoundedRect(ctx, 18, 16, w - 36, h - 32, 18);
    ctx.stroke();
    ctx.fillStyle = '#fffbeb';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 46px "Georgia", serif';
    fitFillText(ctx, 'Häagen-Dazs', w / 2, h * 0.44, w * 0.80);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 13px "Inter", sans-serif';
    fitFillText(ctx, 'CAFÉ & GELATO  •  LOT SK5  •  2F HIGHSTREET', w / 2, h * 0.78, w * 0.80);
    return true;
  },

  'k-sushizanmai': (ctx, w, h) => {
    ctx.fillStyle = '#7ea641';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#f8f5ec';
    ctx.fillRect(0, h - 28, w, 28);
    // Vermilion Japanese hanko seal on left
    ctx.fillStyle = '#b91c1c';
    fillRoundedRect(ctx, 28, 18, 66, 66, 8);
    ctx.fill();
    ctx.strokeStyle = '#fef2f2';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Inter", sans-serif';
    fitFillText(ctx, '寿司', 61, 38, 54);
    fitFillText(ctx, '三昧', 61, 64, 54);
    ctx.font = '900 40px "Inter", sans-serif';
    fitFillText(ctx, 'SUSHI ZANMAI', w * 0.58, h * 0.40, w * 0.68);
    ctx.fillStyle = '#365314';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, 'CONVEYOR SUSHI PAVILION  •  LOT SK9A  •  2F HIGHSTREET', w / 2, h - 14, w * 0.88);
    return true;
  }
};
