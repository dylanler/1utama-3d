// ============================================================================
// Stage 3 Fidelity Graphics Module: sys-booths-kiosks
// Crisp photo-matched 512x128 kiosk header sign painters for 2025 walkthrough.
// ============================================================================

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

import { fitFillText, fitStrokeText } from '../textFit.js';

export const kioskSignPainters = {
  'k-pokedots': (ctx, w, h) => {
    ctx.fillStyle = '#ec1878';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(36 + i * 64, i % 2 === 0 ? 22 : 106, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 58px "Inter", "Segoe UI", sans-serif';
    ctx.fillText('pokédots.', w / 2, h * 0.48);
    ctx.fillStyle = '#fce7f3';
    ctx.font = '600 14px "Inter", sans-serif';
    ctx.fillText('LOT SK29 • 2F PROMENADE EAST', w / 2, h * 0.84);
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
    ctx.fillText('SAMSUNG', w / 2, h * 0.42);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '600 15px "Inter", sans-serif';
    ctx.fillText('Galaxy S25 Ultra  •  Galaxy AI  •  SK2A', w / 2, h * 0.78);
    return true;
  },

  'k-chizu': (ctx, w, h) => {
    ctx.fillStyle = '#d6c3a5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(0, h - 30, w, 30);
    ctx.fillStyle = '#3f2e1e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 46px "Georgia", serif';
    ctx.fillText('CHIZU チズ', w / 2, h * 0.40);
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('NO.1 CHEESE TEA IN MALAYSIA  •  LOT SK28', w / 2, h - 15);
    return true;
  },

  'k-mynews2f': (ctx, w, h) => {
    ctx.fillStyle = '#111317';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 44px "Inter", sans-serif';
    ctx.fillText('HWC COFFEE', w / 2, h * 0.44);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 14px "Inter", sans-serif';
    ctx.fillText('SPECIALTY COFFEE  •  91-PT ARABICA  •  SK109', w / 2, h * 0.79);
    return true;
  },

  'k-nadeje': (ctx, w, h) => {
    ctx.fillStyle = '#1f2470';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 4;
    fillRoundedRect(ctx, 10, 10, w - 20, h - 20, 18);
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
    ctx.fillText('Nadeje', w * 0.54, h * 0.45);
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.fillText('HANDMADE MILLE CRÊPE  •  GK101', w * 0.54, h * 0.80);
    return true;
  },

  'k-cinnabon': (ctx, w, h) => {
    // Left half: CINNABON navy oval; Right half: WHITTARD OF CHELSEA 1886
    ctx.fillStyle = '#1a2b56';
    ctx.fillRect(0, 0, w / 2, h);
    ctx.fillStyle = '#24272c';
    ctx.fillRect(w / 2, 0, w / 2, h);
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w * 0.25, h * 0.48, 108, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 30px "Georgia", serif';
    ctx.fillText('CINNABON', w * 0.25, h * 0.48);
    ctx.font = '700 26px "Georgia", serif';
    ctx.fillText('WHITTARD', w * 0.75, h * 0.40);
    ctx.fillStyle = '#d1d5db';
    ctx.font = '600 13px "Georgia", serif';
    ctx.fillText('OF CHELSEA • 1886', w * 0.75, h * 0.68);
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
    fitStrokeText(ctx, 'POP MART', w * 0.36, h * 0.42, w * 0.52);
    fitFillText(ctx, 'POP MART', w * 0.36, h * 0.42, w * 0.52);
    ctx.fillStyle = '#111827';
    ctx.font = '800 18px "Inter", sans-serif';
    fitFillText(ctx, 'ROBO SHOP', w * 0.78, h * 0.44, w * 0.28);
    ctx.fillStyle = '#facc15';
    ctx.font = '700 13px "Inter", sans-serif';
    fitFillText(ctx, 'BLIND-BOX VENDING  •  LOT GK602  •  1UE GF', w / 2, h - 13, w * 0.84);
    return true;
  },

  'k-photoism': (ctx, w, h) => {
    ctx.fillStyle = '#121316';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 48px "Inter", sans-serif';
    fitFillText(ctx, 'Photoism', w / 2, h * 0.46, w * 0.84);
    ctx.fillStyle = '#d1d5db';
    ctx.font = '600 13px "Inter", sans-serif';
    fitFillText(ctx, 'KOREAN 4-CUT SELF STUDIO  •  GK601', w / 2, h * 0.80, w * 0.84);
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
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 42px "Inter", sans-serif';
    fitFillText(ctx, 'BR  baskin robbins', w / 2, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fbcfe8';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, '31 FLAVOURS  •  LOT FK-8  •  1F PROMENADE', w / 2, h * 0.77, w * 0.84);
    return true;
  },

  'k-ogawa': (ctx, w, h) => {
    ctx.fillStyle = '#1f2024';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, 18, h);
    ctx.fillRect(w - 18, 0, 18, h);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 46px "Inter", sans-serif';
    ctx.fillText('OGAWA', w / 2, h * 0.42);
    ctx.fillStyle = '#fca5a5';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('MASTER DRIVE WELLNESS PAVILION  •  FK7', w / 2, h * 0.78);
    return true;
  },

  'k-havaianas': (ctx, w, h) => {
    ctx.fillStyle = '#d84315';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 800 48px "Georgia", serif';
    fitFillText(ctx, 'havaianas', w / 2, h * 0.44, w * 0.84);
    ctx.fillStyle = '#fef08a';
    ctx.font = '700 14px "Inter", sans-serif';
    fitFillText(ctx, '1F HIGHSTREET WEST  •  LOT FK4', w / 2, h * 0.78, w * 0.84);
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
    ctx.font = '900 46px "Inter", sans-serif';
    ctx.fillText('boost JUICE BARS', w / 2, h * 0.42);
    ctx.fillStyle = '#ecfccb';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('LOVE LIFE  •  LOT FK101  •  1F OLD WING EAST', w / 2, h * 0.74);
    return true;
  },

  'k-bungkus': (ctx, w, h) => {
    ctx.fillStyle = '#2c3a24';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 38px "Inter", sans-serif';
    ctx.fillText('BUNGKUS KAW KAW', w / 2, h * 0.44);
    ctx.fillStyle = '#fde047';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('KOPITIAM & CHAM  •  LGK105–LGK108', w / 2, h * 0.78);
    return true;
  },

  'k-memori': (ctx, w, h) => {
    ctx.fillStyle = '#6d5fa8';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px "Inter", sans-serif';
    ctx.fillText('MEMORI 추억', w / 2, h * 0.44);
    ctx.fillStyle = '#fbcfe8';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('KOREAN 4-CUT SELF-PHOTO  •  FK113', w / 2, h * 0.78);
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
    ctx.fillText('tealive plus', w / 2, h * 0.44);
    ctx.fillStyle = '#e9d5ff';
    ctx.font = '700 14px "Inter", sans-serif';
    ctx.fillText('EXCLUSIVE TEA BLENDS  •  POSITIVITY', w / 2, h * 0.78);
    return true;
  }
};
