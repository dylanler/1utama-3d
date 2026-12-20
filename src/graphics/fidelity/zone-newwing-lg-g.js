// ============================================================================
// STAGE 3 FIDELITY GRAPHICS PAINTERS — NEW WING & HIGHSTREET (LG & G)
// Photo-matched against 2025 1 Utama Walkthrough (01:24:10–01:39:35)
// ============================================================================
import { fitFillText } from '../textFit.js';

function drawSpacedText(ctx, text, cx, cy, tracking = 0, maxW = 0) {
  const str = String(text ?? '');
  if (!str) return;
  if (!tracking) {
    fitFillText(ctx, str, cx, cy, maxW > 0 ? maxW : undefined);
    return;
  }
  const origFont = ctx.font;
  const chars = Array.from(str);
  const measureAll = (tr) => {
    const widths = chars.map((c) => ctx.measureText(c).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tr * Math.max(0, chars.length - 1);
    return { widths, totalW };
  };
  let effTracking = tracking;
  let { widths, totalW } = measureAll(effTracking);
  if (maxW > 0 && totalW > maxW) {
    const ratio = maxW / totalW;
    effTracking = tracking * ratio;
    const m = origFont.match(/(\d+(?:\.\d+)?)px/);
    if (m) {
      const scaledPx = Math.max(9, Math.floor(parseFloat(m[1]) * ratio));
      ctx.font = origFont.replace(/(\d+(?:\.\d+)?)px/, `${scaledPx}px`);
      ({ widths, totalW } = measureAll(effTracking));
    }
  }
  let x = cx - totalW * 0.5;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    fitFillText(ctx, chars[i], x, cy, widths[i] + 2);
    x += widths[i] + effTracking;
  }
  ctx.textAlign = prevAlign;
  ctx.font = origFont;
}

function drawMicroLot(ctx, w, text, color = 'rgba(255,255,255,0.68)', align = 'right') {
  ctx.save();
  ctx.font = '600 18px "Inter", "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'top';
  fitFillText(ctx, text, align === 'right' ? w - 26 : 26, 16, Math.max(120, w * 0.42));
  ctx.restore();
}

export const brandStyleOverrides = [
  { match: (s) => s.lot === 'LG302', brandKey: 'nw-best-denki', facadeType: 'minimalist-tech', fasciaH: 1.30, bg: '#f4f5f7', fg: '#111827', accent: '#dc2626', isLight: true },
  { match: (s) => s.lot === 'LG357-LG358', brandKey: 'nw-tim-hortons', facadeType: 'cafe-patisserie', fasciaH: 1.32, bg: '#e8dfc8', fg: '#c8102e', accent: '#c8102e', isLight: true },
  { match: (s) => s.lot === 'LG350', brandKey: 'nw-fish-co', facadeType: 'modern-bistro', fasciaH: 1.32, bg: '#23262e', fg: '#bef264', accent: '#f97316', isLight: false },
  { match: (s) => s.lot === 'LG348', brandKey: 'nw-absolute-thai', facadeType: 'modern-bistro', fasciaH: 1.28, bg: '#18181a', fg: '#ffffff', accent: '#dc2626', isLight: false },
  { match: (s) => s.lot === 'LG330A', brandKey: 'nw-huawei', facadeType: 'minimalist-tech', fasciaH: 1.26, bg: '#2e3034', fg: '#ffffff', accent: '#dc2626', isLight: false },
  { match: (s) => s.lot === 'G319', brandKey: 'nw-zara-gf', facadeType: 'luxury-fashion', fasciaH: 1.36, bg: '#b7b4ae', fg: '#ffffff', accent: '#f5f2e6', isLight: true },
  { match: (s) => s.lot === 'G320', brandKey: 'nw-parkson-gf', facadeType: 'luxury-fashion', fasciaH: 1.54, bg: '#f4f4f5', fg: '#18181b', accent: '#c8b070', isLight: true },
  { match: (s) => s.lot === 'G332-G336', brandKey: 'nw-ms-gf', facadeType: 'luxury-fashion', fasciaH: 1.32, bg: '#e9e4da', fg: '#18181b', accent: '#b4944e', isLight: true },
  { match: (s) => s.lot === 'G359', brandKey: 'nw-lacoste-gf', facadeType: 'luxury-fashion', fasciaH: 1.22, bg: '#1c1d20', fg: '#ffffff', accent: '#22c55e', isLight: false },
  { match: (s) => s.lot === 'G357', brandKey: 'nw-ck-gf', facadeType: 'luxury-fashion', fasciaH: 1.22, bg: '#d6d4ce', fg: '#18181b', accent: '#52525b', isLight: true },
  { match: (s) => s.lot === 'G303', brandKey: 'nw-hm-gf', facadeType: 'luxury-fashion', fasciaH: 1.26, bg: '#f4f4f2', fg: '#dc2626', accent: '#dc2626', isLight: true },
  { match: (s) => s.lot === 'G341B1', brandKey: 'nw-maybank-gf', facadeType: 'minimalist-tech', fasciaH: 1.30, bg: '#facc15', fg: '#111827', accent: '#eab308', isLight: true },
  { match: (s) => s.lot === 'G342-G343', brandKey: 'nw-madam-kwans-gf', facadeType: 'modern-bistro', fasciaH: 1.30, bg: '#1b4332', fg: '#d9f99d', accent: '#a3e635', isLight: false },
  { match: (s) => s.lot === 'G315', brandKey: 'nw-tsl-gf', facadeType: 'luxury-fashion', fasciaH: 1.24, bg: '#d6d2c8', fg: '#18181b', accent: '#9d747d', isLight: true }
];

export const fasciaPainters = {
  // ===================== LG NEW WING =====================
  LG309(ctx, w, h, store, prof, ctxE) {
    // JAYA GROCER — Charcoal-slate gourmet market fascia + warm oak accent & crimson emblem
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#23201e');
    grad.addColorStop(1, '#141210');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical wood-slat accent on left & right wings
    ctx.fillStyle = '#5c4028';
    for (let x = 24; x < 160; x += 14) ctx.fillRect(x, 12, 8, h - 24);
    for (let x = w - 160; x < w - 24; x += 14) ctx.fillRect(x, 12, 8, h - 24);

    // Bottom crimson & fresh-green market accent stripe
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 10, w, 6);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, h - 4, w, 4);
    if (ctxE) {
      ctxE.fillStyle = '#b91c1c';
      ctxE.fillRect(0, h - 10, w, 6);
    }

    // Fresh leaf badge left of title
    const cx = w * 0.5;
    ctx.save();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(cx - 255, h * 0.46, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(cx - 248, h * 0.36, 18, 9, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'JG', cx - 255, h * 0.48, 60);

    ctx.font = '800 72px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    drawSpacedText(ctx, 'JAYA GROCER', cx + 22, h * 0.44, 6, w * 0.72);
    ctx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#e5e0d8';
    drawSpacedText(ctx, 'FRESH PRODUCE  •  GOURMET MARKET  •  BAKERY', cx + 22, h * 0.78, 3, w * 0.76);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '800 72px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'JAYA GROCER', cx + 22, h * 0.44, 6, w * 0.72);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG309 PASAR RAYA');
    return true;
  },

  LG313(ctx, w, h, store, prof, ctxE) {
    // HEYTEA 喜茶 — Brushed warm silver/stone minimalist fascia + black sipping-boy emblem
    ctx.fillStyle = '#ece9e2';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 18) {
      ctx.fillStyle = x % 36 === 0 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.22)';
      ctx.fillRect(x, 0, 9, h);
    }
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    // Minimalist HEYTEA emblem circle
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx - 210, h * 0.5, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(cx - 215, h * 0.44, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 202, h * 0.46, 12, 22);

    ctx.font = '800 72px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'HEYTEA  喜茶', cx + 30, h * 0.47, 8);
    ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#52525b';
    drawSpacedText(ctx, 'INSPIRATION OF TEA', cx + 30, h * 0.80, 6);
    ctx.restore();
    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.22)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'LG313 KAFE', 'rgba(24,24,27,0.65)');
    return true;
  },

  LG330A(ctx, w, h, store, prof, ctxE) {
    // HUAWEI EXPERIENCE STORE — Photo-matched charcoal-grey #2e3034 + glowing white HUAWEI & red flower
    ctx.fillStyle = '#2e3034';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3f4247';
    ctx.fillRect(0, 0, w, 8);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 5, w, 5);

    const cx = w * 0.5;
    // Iconic red fan petals
    ctx.save();
    ctx.translate(cx - 210, h * 0.52);
    ctx.fillStyle = '#dc2626';
    for (let i = -3; i <= 3; i++) {
      ctx.save();
      ctx.rotate(i * 0.28);
      ctx.beginPath();
      ctx.ellipse(0, -18, 6, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    ctx.save();
    ctx.font = '700 70px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'HUAWEI', cx + 28, h * 0.48, 12);
    ctx.font = '500 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#d4d4d8';
    drawSpacedText(ctx, 'EXPERIENCE STORE', cx + 28, h * 0.81, 6);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 70px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'HUAWEI', cx + 28, h * 0.48, 12);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG330A KEDAI TELEKOMUNIKASI');
    return true;
  },

  LG348(ctx, w, h, store, prof, ctxE) {
    // ABSOLUTE THAI — Photo-matched matte black #18181a + glowing white 'absolute' + red 'thai'
    ctx.fillStyle = '#18181a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#27272a';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    const drawAbsThai = (c) => {
      c.save();
      c.font = '700 74px "Helvetica Neue", Arial, sans-serif';
      c.textBaseline = 'middle';
      c.textAlign = 'left';
      const maxTotal = w * 0.86;
      let wAbs = c.measureText('absolute ').width;
      let wThai = c.measureText('thai').width;
      if (wAbs + wThai > maxTotal && wAbs + wThai > 0) {
        const px = Math.max(24, Math.floor(74 * (maxTotal / (wAbs + wThai))));
        c.font = `700 ${px}px "Helvetica Neue", Arial, sans-serif`;
        wAbs = c.measureText('absolute ').width;
        wThai = c.measureText('thai').width;
      }
      const startX = cx - (wAbs + wThai) * 0.5;
      c.fillStyle = '#ffffff';
      fitFillText(c, 'absolute ', startX, h * 0.52, wAbs + 4);
      c.fillStyle = '#ef4444';
      fitFillText(c, 'thai', startX + wAbs, h * 0.52, wThai + 4);
      c.restore();
    };
    drawAbsThai(ctx);
    if (ctxE) drawAbsThai(ctxE);
    drawMicroLot(ctx, w, 'RESTORAN  LG348', 'rgba(255,255,255,0.6)', 'left');
    return true;
  },

  LG306(ctx, w, h, store, prof, ctxE) {
    // MONTIGO — Matte slate-navy #0f172a + glowing champagne-white MONTIGO & tumbler icon
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    ctx.save();
    // Stylized insulated bottle icon
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 228, h * 0.26, 26, 60);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(cx - 222, h * 0.17, 14, 10);

    ctx.font = '800 70px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'MONTIGO', cx + 18, h * 0.46, 14);
    ctx.font = '600 19px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#bae6fd';
    drawSpacedText(ctx, 'THERMAL DRINKWARE', cx + 18, h * 0.80, 6);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '800 70px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'MONTIGO', cx + 18, h * 0.46, 14);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG306');
    return true;
  },

  'LG353-LG355'(ctx, w, h, store, prof, ctxE) {
    // SECRET RECIPE — Deep burgundy #881337 + warm cream serif italic Secret Recipe
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#9f1239');
    grad.addColorStop(1, '#700c27');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fda4af';
    ctx.fillRect(0, h - 5, w, 5);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = 'italic 700 76px Georgia, serif';
    ctx.fillStyle = '#fff1f2';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Secret Recipe', cx, h * 0.46, w * 0.86);
    ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fecdd3';
    drawSpacedText(ctx, 'CAKES & CAFÉ  •  SINCE 1997', cx, h * 0.80, 5, w * 0.86);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = 'italic 700 76px Georgia, serif';
      ctxE.fillStyle = '#ffe4e6';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Secret Recipe', cx, h * 0.46, w * 0.86);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG353-355 KAFE');
    return true;
  },

  'LG307-LG307A'(ctx, w, h, store, prof, ctxE) {
    // ADIDAS — Architectural light-concrete #eef1f5 + bold black 3-stripes mountain + adidas
    ctx.fillStyle = '#eef1f5';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, h - 7, w, 7);

    const cx = w * 0.5;
    // 3 diagonal performance bars
    ctx.save();
    ctx.fillStyle = '#111111';
    const bx = cx - 220;
    const by = h * 0.72;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(bx + i * 24, by);
      ctx.rotate(-0.48);
      ctx.fillRect(0, -(26 + i * 18), 14, 26 + i * 18);
      ctx.restore();
    }
    ctx.font = '800 78px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'adidas', cx + 38, h * 0.52, 6);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.28)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'LG307-307A KEDAI SUKAN', 'rgba(17,17,17,0.65)');
    return true;
  },

  LG308C(ctx, w, h, store, prof, ctxE) {
    // MINISO — All-pink IP flagship #f472b6 / #f9a8d4 + white smile shopping bag + MINISO
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#f472b6');
    grad.addColorStop(0.5, '#f9a8d4');
    grad.addColorStop(1, '#f472b6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 20) {
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(x, 0, 8, h);
    }

    const cx = w * 0.5;
    // Red/white shopping bag icon
    ctx.save();
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(cx - 215, h * 0.22, 66, 68);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx - 182, h * 0.22, 16, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 182, h * 0.52, 16, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    ctx.font = '800 76px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'MINISO', cx + 38, h * 0.52, 10);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '800 76px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'MINISO', cx + 38, h * 0.52, 10);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG308C IP FLAGSHIP');
    return true;
  },

  LG311(ctx, w, h, store, prof, ctxE) {
    // KYOCHON 1991 — Espresso wood slat fascia + warm golden KyoChon 1991
    ctx.fillStyle = '#2c1e16';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 18) {
      ctx.fillStyle = x % 36 === 0 ? '#3a281d' : '#241811';
      ctx.fillRect(x, 0, 12, h);
    }
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '800 68px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fef3c7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'KyoChon 1991', cx, h * 0.46, 5, w * 0.86);
    ctx.font = '600 19px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#f59e0b';
    drawSpacedText(ctx, 'KOREAN SOY GARLIC & RED PEPPER CHICKEN', cx, h * 0.80, 4, w * 0.88);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '800 68px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#fde68a';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'KyoChon 1991', cx, h * 0.46, 5, w * 0.86);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG311 RESTORAN');
    return true;
  },

  LG302(ctx, w, h, store, prof, ctxE) {
    // BEST DENKI — Photo-matched crisp white #f4f5f7 + red curved BEST emblem
    ctx.fillStyle = '#f4f5f7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    ctx.save();
    // Red double-swoosh emblem
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.ellipse(cx - 240, h * 0.42, 22, 12, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx - 216, h * 0.58, 22, 12, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '900 72px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'BEST DENKI', cx + 30, h * 0.50, 6);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.34)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'LG302 ELEKTRONIK', 'rgba(31,41,55,0.65)');
    return true;
  },

  'LG357-LG358'(ctx, w, h, store, prof, ctxE) {
    // TIM HORTONS — Photo-matched warm cream vertically-fluted wood #e8dfc8 + red cursive Tim Hortons
    ctx.fillStyle = '#e8dfc8';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 14) {
      ctx.fillStyle = x % 28 === 0 ? 'rgba(130,110,80,0.14)' : 'rgba(255,255,255,0.22)';
      ctx.fillRect(x, 0, 7, h);
    }
    ctx.fillStyle = '#5c4632';
    ctx.fillRect(0, h - 7, w, 7);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = 'italic 800 84px Georgia, serif';
    ctx.fillStyle = '#c8102e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Tim Hortons', cx, h * 0.50, w * 0.86);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = 'italic 800 84px Georgia, serif';
      ctxE.fillStyle = '#ef4444';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Tim Hortons', cx, h * 0.50, w * 0.86);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG357 KAFE', 'rgba(75,55,35,0.72)');
    return true;
  },

  LG350(ctx, w, h, store, prof, ctxE) {
    // FISH & CO. — Photo-matched dark navy-charcoal nautical fascia + glowing lime-yellow script
    ctx.fillStyle = '#23262e';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#5c3b28';
    ctx.lineWidth = 6;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 32, h);
      ctx.lineTo(x + 64, 0);
      ctx.stroke();
    }
    const cx = w * 0.5;
    ctx.save();
    ctx.font = 'italic 800 76px Georgia, serif';
    ctx.fillStyle = '#bef264';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Fish & Co.', cx, h * 0.45, w * 0.86);
    ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#e5e7eb';
    drawSpacedText(ctx, 'seafood in a pan', cx, h * 0.80, 4, w * 0.84);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = 'italic 800 76px Georgia, serif';
      ctxE.fillStyle = '#d9f99d';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'Fish & Co.', cx, h * 0.45, w * 0.86);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'LG350 RESTORAN');
    return true;
  },

  // ===================== GF NEW WING (LUXE G & THE OVAL) =====================
  G319(ctx, w, h, store, prof, ctxE, corrX = 1) {
    // ZARA — Photo-matched monolithic cool-grey concrete/travertine #b7b4ae + aspect-corrected glowing white serif ZARA
    ctx.fillStyle = '#b7b4ae';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 2;
    for (let x = 128; x < w; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    const cx = w * 0.5;
    const sx = Math.max(0.32, Math.min(1, corrX || 1));
    const paintZara = (c) => {
      c.save();
      c.translate(cx, h * 0.54);
      c.scale(sx, 1);
      c.font = '700 94px Didot, "Times New Roman", Georgia, serif';
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, 'ZARA', 0, 0, Math.min(w / sx * 0.78, 560));
      c.restore();
    };
    paintZara(ctx);
    if (ctxE) paintZara(ctxE);
    drawMicroLot(ctx, w, 'G319 BUTIK', 'rgba(255,255,255,0.75)');
    return true;
  },

  G320(ctx, w, h, store, prof, ctxE, corrX = 1) {
    // PARKSON Elite 百盛 — Photo-matched bright white backlit rail fascia + champagne-gold upper trim (aspect-corrected via corrX!)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#c8b88a');
    grad.addColorStop(0.24, '#e7e4dc');
    grad.addColorStop(0.28, '#f8fafc');
    grad.addColorStop(1, '#eceef2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Horizontal brushed aluminum rails behind letters (exact photo detail!)
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, h * 0.44, w, 3);
    ctx.fillRect(0, h * 0.66, w, 3);

    const sx = Math.max(0.32, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(w * 0.5, 0);
    ctx.scale(sx, 1);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 80px "Helvetica Neue", Arial, sans-serif';
    drawSpacedText(ctx, 'PARKSON', -215, h * 0.56, 8, 460);
    ctx.font = 'italic 600 80px Georgia, serif';
    fitFillText(ctx, 'Elite', 125, h * 0.56, 200);
    ctx.font = '700 72px "Noto Serif SC", Georgia, serif';
    fitFillText(ctx, '百盛', 310, h * 0.56, 180);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.52)';
      ctxE.fillRect(0, h * 0.28, w, h * 0.72);
    }
    drawMicroLot(ctx, w, 'G320 DEPARTMENT STORE', 'rgba(30,41,59,0.68)');
    return true;
  },

  G330(ctx, w, h, store, prof, ctxE) {
    // CHANEL — Photo-matched crisp white upper fascia with black CHANEL + glossy black lower rail
    ctx.fillStyle = '#f8f8f6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, h - 14, w, 14);
    ctx.fillRect(0, 0, w, 8);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '700 76px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#09090b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'CHANEL', cx, h * 0.48, 22);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.40)';
      ctxE.fillRect(0, 8, w, h - 22);
    }
    drawMicroLot(ctx, w, 'G330 BEAUTÉ', 'rgba(9,9,11,0.65)');
    return true;
  },

  'G332-G336'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    // MARKS & SPENCER — Photo-matched warm champagne-beige/cream #e9e4da + aspect-corrected M&S / MARKS & SPENCER
    ctx.fillStyle = '#e9e4da';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d4ccb9';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    const sx = Math.max(0.32, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(cx, h * 0.52);
    ctx.scale(sx, 1);
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#18181b';
    ctx.font = '800 58px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    fitFillText(ctx, 'M&S', -330, 0, 170);

    ctx.font = '700 56px "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'MARKS & SPENCER', 95, 0, 560);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.28)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'PASAR RAYA  G332-336', 'rgba(24,24,27,0.65)');
    return true;
  },

  G359(ctx, w, h, store, prof, ctxE) {
    // LACOSTE — Photo-matched dark charcoal #1c1d20 + glowing white LACOSTE & green crocodile + warm oak bottom
    ctx.fillStyle = '#1c1d20';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b89668';
    ctx.fillRect(0, h - 10, w, 10);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '700 68px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'LACOSTE', cx - 28, h * 0.48, 12);
    // Green crocodile silhouette
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(cx + 215, h * 0.48, 34, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx + 240, h * 0.44, 18, 8);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 68px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'LACOSTE', cx - 28, h * 0.48, 12);
      ctxE.fillStyle = '#22c55e';
      ctxE.beginPath();
      ctxE.ellipse(cx + 215, h * 0.48, 34, 14, 0, 0, Math.PI * 2);
      ctxE.fill();
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'G359 BUTIK');
    return true;
  },

  G357(ctx, w, h, store, prof, ctxE) {
    // CALVIN KLEIN — Photo-matched warm pale-grey concrete/stone #d6d4ce + clean Calvin Klein
    ctx.fillStyle = '#d6d4ce';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b8b4ac';
    ctx.fillRect(0, h - 5, w, 5);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '400 72px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'Calvin Klein', cx, h * 0.52, 8);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(255,255,255,0.22)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'G357 BUTIK', 'rgba(24,24,27,0.62)');
    return true;
  },

  G303(ctx, w, h, store, prof, ctxE) {
    // H&M — Photo-matched clean white portal #f4f4f2 + bold crimson-red italic H&M
    ctx.fillStyle = '#f4f4f2';
    ctx.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    ctx.save();
    ctx.font = 'italic 900 94px Georgia, serif';
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'H&M', cx, h * 0.52, w * 0.80);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = 'italic 900 94px Georgia, serif';
      ctxE.fillStyle = '#ef4444';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      fitFillText(ctxE, 'H&M', cx, h * 0.52, w * 0.80);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'G303 BUTIK', 'rgba(24,24,27,0.58)');
    return true;
  },

  G302(ctx, w, h, store, prof, ctxE) {
    // DeGem — Photo-matched warm taupe-grey surround #6c6862 + deep navy-indigo center panel #1d245e + white serif DeGem
    ctx.fillStyle = '#6c6862';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d245e';
    ctx.fillRect(w * 0.14, 10, w * 0.72, h - 20);
    ctx.strokeStyle = '#c8a96e';
    ctx.lineWidth = 3;
    ctx.strokeRect(w * 0.14, 10, w * 0.72, h - 20);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '600 72px Georgia, serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'DeGem', cx, h * 0.52, 10);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '600 72px Georgia, serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'DeGem', cx, h * 0.52, 10);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'G302 KEDAI BARANG KEMAS');
    return true;
  },

  G307(ctx, w, h, store, prof, ctxE) {
    // POLO RALPH LAUREN — Deep hunter-green wooden panelled #162018 + embossed gold serif
    ctx.fillStyle = '#162018';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#b4944e';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 10, w - 28, h - 20);

    const cx = w * 0.5;
    ctx.save();
    ctx.font = '700 58px Georgia, serif';
    ctx.fillStyle = '#d4af37';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'POLO RALPH LAUREN', cx, h * 0.52, 10, w - 56);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 58px Georgia, serif';
      ctxE.fillStyle = '#eab308';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'POLO RALPH LAUREN', cx, h * 0.52, 10, w - 56);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'G307 BUTIK', 'rgba(212,175,55,0.75)');
    return true;
  },

  G309(ctx, w, h, store, prof, ctxE) {
    // COACH — Photo-matched matte black portal with backlit warm-gold square-grid upper strip + white COACH
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    // Warm-gold illuminated square-grid panels flanking COACH (seen in frame 11!)
    for (let x = 20; x < w - 20; x += 26) {
      if (x > w * 0.30 && x < w * 0.70) continue;
      for (let y = 18; y < h - 18; y += 26) {
        ctx.fillStyle = '#c8a956';
        ctx.fillRect(x, y, 18, 18);
        if (ctxE) {
          ctxE.fillStyle = '#b49440';
          ctxE.fillRect(x, y, 18, 18);
        }
      }
    }
    const cx = w * 0.5;
    ctx.save();
    ctx.font = '700 72px Georgia, serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'COACH', cx, h * 0.52, 14);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 72px Georgia, serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'COACH', cx, h * 0.52, 14);
      ctxE.restore();
    }
    return true;
  },

  'G341B1'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    // MAYBANK — Vivid canary-yellow backlit banking fascia + black tiger crest medallion + bold Maybank (POV-30 Oval North!)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#fde047');
    g.addColorStop(0.5, '#facc15');
    g.addColorStop(1, '#eab308');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    ctx.save();
    ctx.translate(cx, h * 0.50);
    ctx.scale(sx, 1);
    // Bold black circular tiger crest
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(-215, 0, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-240, -14);
    ctx.lineTo(-228, -28);
    ctx.lineTo(-215, -16);
    ctx.lineTo(-202, -28);
    ctx.lineTo(-190, -14);
    ctx.lineTo(-196, 16);
    ctx.lineTo(-215, 28);
    ctx.lineTo(-234, 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.fillRect(-229, -4, 10, 6);
    ctx.fillRect(-211, -4, 10, 6);
    ctx.fillRect(-220, 8, 10, 6);
    // Crisp bold Maybank wordmark
    ctx.font = '900 84px "Helvetica Neue", "Inter", Arial, sans-serif';
    ctx.fillStyle = '#111827';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'Maybank', -148, 2, 420);
    ctx.restore();

    if (ctxE) {
      ctxE.fillStyle = 'rgba(250, 204, 21, 0.52)';
      ctxE.fillRect(0, 0, w, h);
    }
    drawMicroLot(ctx, w, 'G341B1  PREMIER BANKING', 'rgba(17,24,39,0.68)');
    return true;
  },

  'G342-G343'(ctx, w, h, store, prof, ctxE, corrX = 1) {
    // MADAM KWAN'S — Photo-matched rich emerald-green #14532d + bright lime-gold serif Madam Kwan's (POV-30 Oval North!)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#166534');
    g.addColorStop(0.5, '#14532d');
    g.addColorStop(1, '#0f3d23');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#a3e635';
    ctx.fillRect(0, h - 6, w, 6);

    const cx = w * 0.5;
    const sx = Math.max(0.36, Math.min(1, corrX || 1));
    const paintText = (c, fg, strokeCol) => {
      c.save();
      c.translate(cx, h * 0.50);
      c.scale(sx, 1);
      c.strokeStyle = strokeCol;
      c.lineWidth = 4;
      c.beginPath();
      c.arc(-252, 0, 34, 0, Math.PI * 2);
      c.stroke();
      c.font = 'italic 700 72px Georgia, "Times New Roman", serif';
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, "Madam Kwan's", 30, 2, 480);
      c.restore();
    };
    paintText(ctx, '#ecfccb', '#bef264');

    if (ctxE) {
      ctxE.fillStyle = 'rgba(22, 101, 52, 0.42)';
      ctxE.fillRect(0, 0, w, h);
      paintText(ctxE, '#d9f99d', '#a3e635');
    }
    drawMicroLot(ctx, w, 'G342-343 RESTORAN', 'rgba(217,249,157,0.75)');
    return true;
  },

  G314(ctx, w, h, store, prof, ctxE) {
    // DENZA — Photo-matched glossy matte-black EV showroom fascia + white droplet shield + DENZA
    ctx.fillStyle = '#111216';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, h - 5, w, 5);

    const cx = w * 0.5;
    ctx.save();
    // Stylized Denza shield emblem
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 210, h * 0.50, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 210, h * 0.28);
    ctx.lineTo(cx - 196, h * 0.56);
    ctx.lineTo(cx - 210, h * 0.72);
    ctx.lineTo(cx - 224, h * 0.56);
    ctx.closePath();
    ctx.stroke();

    ctx.font = '700 68px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawSpacedText(ctx, 'DENZA', cx + 18, h * 0.45, 18, w * 0.72);
    ctx.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    drawSpacedText(ctx, 'SIME DARBY BEYOND AUTO  •  PUSAT PAMERAN KERETA', cx + 18, h * 0.80, 3, w * 0.84);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 68px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'DENZA', cx + 18, h * 0.45, 18, w * 0.72);
      ctxE.restore();
    }
    return true;
  },

  G315(ctx, w, h, store, prof, ctxE) {
    // TSL | 謝瑞麟 — Photo-matched warm light-grey travertine stone #d6d2c8 + glowing white TSL | 謝瑞麟
    ctx.fillStyle = '#d6d2c8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    ctx.lineWidth = 2;
    for (let x = 96; x < w; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    const cx = w * 0.5;
    ctx.save();
    ctx.font = '700 72px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 6;
    drawSpacedText(ctx, 'TSL | 謝瑞麟', cx, h * 0.52, 8, w * 0.86);
    ctx.restore();

    if (ctxE) {
      ctxE.save();
      ctxE.font = '700 72px "Helvetica Neue", Arial, sans-serif';
      ctxE.fillStyle = '#ffffff';
      ctxE.textAlign = 'center';
      ctxE.textBaseline = 'middle';
      drawSpacedText(ctxE, 'TSL | 謝瑞麟', cx, h * 0.52, 8, w * 0.86);
      ctxE.restore();
    }
    drawMicroLot(ctx, w, 'G315 KEDAI EMAS', 'rgba(24,24,27,0.60)');
    return true;
  }
};

export const backwallPainters = {
  // JAYA GROCER LG309 gourmet produce market wall
  LG309(ctx, w, h) {
    ctx.fillStyle = '#1f1c19';
    ctx.fillRect(0, 0, w, h);
    // Warm timber upper valance with illuminated market section signs
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(0, 0, w, 108);
    const sections = [
      { x: 64, label: 'FRESH PRODUCE', col: '#22c55e' },
      { x: 310, label: 'ORGANIC PANTRY', col: '#eab308' },
      { x: 565, label: 'ARTISAN BAKERY', col: '#f59e0b' },
      { x: 810, label: 'WINE & DELI', col: '#dc2626' }
    ];
    ctx.font = '700 22px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    for (const s of sections) {
      ctx.fillStyle = '#141210';
      ctx.fillRect(s.x - 10, 26, 200, 56);
      ctx.fillStyle = s.col;
      ctx.fillRect(s.x - 10, 78, 200, 4);
      ctx.fillStyle = '#ffffff';
      fitFillText(ctx, s.label, s.x + 90, 62, 186);
    }
    // Illuminated gourmet shelving bays
    for (let bx = 28; bx < w - 28; bx += 248) {
      ctx.fillStyle = '#2c2722';
      ctx.fillRect(bx, 128, 224, 344);
      for (let sy = 160; sy < 440; sy += 64) {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(bx + 10, sy, 204, 4);
        for (let px = bx + 16; px < bx + 206; px += 22) {
          ctx.fillStyle = ['#dc2626', '#22c55e', '#f59e0b', '#e5e7eb', '#3b82f6'][(px + sy) % 5];
          ctx.fillRect(px, sy + 10, 16, 42);
        }
      }
    }
    return true;
  },

  // MONTIGO LG306 colorful insulated tumbler display wall
  LG306(ctx, w, h) {
    ctx.fillStyle = '#f4f1ea';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 40px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    drawSpacedText(ctx, 'MONTIGO  ACE  BOTTLE', w * 0.5, 58, 8, w - 80);
    const palette = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#6366f1', '#ec4899', '#1e293b'];
    for (let row = 0; row < 4; row++) {
      const y = 132 + row * 88;
      ctx.fillStyle = '#d6d1c4';
      ctx.fillRect(48, y + 60, w - 96, 8);
      for (let col = 0; col < 16; col++) {
        ctx.fillStyle = palette[(col + row * 2) % palette.length];
        ctx.fillRect(68 + col * 56, y + 8, 28, 52);
        ctx.fillStyle = '#18181b';
        ctx.fillRect(72 + col * 56, y, 20, 9);
      }
    }
    return true;
  },

  // TIM HORTONS LG357-LG358 warm cream cafe & triple backlit menu boards (frame 13!)
  'LG357-LG358'(ctx, w, h) {
    ctx.fillStyle = '#f3ece0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d8ccb8';
    ctx.fillRect(0, 320, w, 192);
    // Triple backlit digital menu boards
    for (let i = 0; i < 3; i++) {
      const mx = 160 + i * 244;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx, 72, 220, 128);
      ctx.fillStyle = '#dbeafe';
      ctx.fillRect(mx + 8, 80, 204, 112);
      ctx.fillStyle = '#c8102e';
      ctx.fillRect(mx + 14, 88, 192, 20);
      ctx.fillStyle = '#334155';
      for (let ly = 120; ly < 180; ly += 16) {
        ctx.fillRect(mx + 18, ly, 120, 6);
        ctx.fillRect(mx + 158, ly, 42, 6);
      }
    }
    // Red maple leaf accent emblem on right
    ctx.fillStyle = '#c8102e';
    ctx.beginPath();
    ctx.arc(930, 220, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 700 30px Georgia, serif';
    ctx.textAlign = 'center';
    fitFillText(ctx, 'TH', 930, 232, 76);
    return true;
  },

  // ZARA G319 iconic warm ivory-white backlit logo wall + stone gallery (frame 07!)
  G319(ctx, w, h) {
    ctx.fillStyle = '#dcd9d2';
    ctx.fillRect(0, 0, w, h);
    // Huge backlit warm ivory-white ZARA wall panel
    ctx.fillStyle = '#f8f6ea';
    ctx.fillRect(96, 68, 420, 376);
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 4;
    ctx.strokeRect(96, 68, 420, 376);
    ctx.fillStyle = '#111111';
    ctx.font = '700 84px Didot, "Times New Roman", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fitFillText(ctx, 'ZARA', 306, 256, 380);

    // Minimalist recessed wardrobe niches on right
    ctx.fillStyle = '#e7e5de';
    ctx.fillRect(560, 68, 390, 376);
    ctx.fillStyle = '#27272a';
    ctx.fillRect(590, 160, 330, 6);
    for (let x = 610; x < 900; x += 42) {
      ctx.fillStyle = ['#f5f5f4', '#d6d3d1', '#18181b', '#e7e5e4', '#a8a29e'][x % 5];
      ctx.fillRect(x, 166, 26, 170);
    }
    return true;
  },

  // DENZA G314 white minimalist EV gallery + warm gold recessed feature wall (frame 08!)
  G314(ctx, w, h) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    // Warm brushed-gold recessed display wall from frame 08!
    ctx.fillStyle = '#a0874c';
    ctx.fillRect(190, 108, 480, 272);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(280, 166, 300, 136);
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 32px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    drawSpacedText(ctx, 'DENZA  D9', 430, 245, 8, 280);
    // Silver ceiling slat projection strip at top
    for (let x = 0; x < w; x += 24) {
      ctx.fillStyle = x % 48 === 0 ? '#cbd5e1' : '#e2e8f0';
      ctx.fillRect(x, 0, 12, 64);
    }
    return true;
  },

  // PARKSON ELITE G320 luxury cosmetic hall (DIOR, SK-II, GUERLAIN — frame 06!)
  G320(ctx, w, h) {
    ctx.fillStyle = '#f4f3ef';
    ctx.fillRect(0, 0, w, h);
    // Gold mosaic columns
    for (const cx of [140, 512, 884]) {
      ctx.fillStyle = '#cbb982';
      ctx.fillRect(cx - 38, 0, 76, h);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let y = 16; y < h; y += 26) {
        ctx.fillRect(cx - 26, y, 16, 12);
        ctx.fillRect(cx + 8, y + 10, 16, 12);
      }
    }
    // SK-II crimson bay + DIOR black/white bay
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(210, 110, 240, 260);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px Georgia, serif';
    ctx.textAlign = 'center';
    fitFillText(ctx, 'SK-II', 330, 152, 220);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(236, 178, 188, 172);

    ctx.fillStyle = '#111114';
    ctx.fillRect(580, 110, 240, 260);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 38px Didot, Georgia, serif';
    fitFillText(ctx, 'DIOR', 700, 154, 220);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(606, 180, 188, 170);
    return true;
  }
};
