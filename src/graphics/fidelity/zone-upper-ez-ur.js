// ============================================================================
// FIDELITY GRAPHICS MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone, 4F-5F Entertainment Zone, UR Rooftop
// Custom Hi-DPI canvas fascia, backwall & kiosk textures (cached & VRAM-capped)
// Verified against 2025 1 Utama Walkthrough Video & Official Directory Audit
// ============================================================================
import { fitFillText } from '../textFit.js';

function drawFivePointStar(ctx, cx, cy, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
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

function paintCelebrityFitnessFascia(ctx, w, h, _store, _prof, ctxE) {
  // 2025 Video Verified (00:05:36): Matte charcoal fascia (#18181b) with subtle vertical ribbing,
  // "PUSAT GIMNASIUM" on LEFT, white/purple 3D "CELEBRITY FITNESS" CENTER, star emblem on RIGHT,
  // and lot "S-216A" on far RIGHT (no "TRIBE LEADERS" fascia pill).
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical architectural steel ribs
  for (let x = 0; x < w; x += 18) {
    ctx.fillStyle = 'rgba(255,255,255,0.032)';
    ctx.fillRect(x, 0, 5, h);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + 6, 0, 4, h);
  }

  // Bottom violet LED accent bar
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#581c87');
  grad.addColorStop(0.5, '#a855f7');
  grad.addColorStop(1, '#581c87');
  ctx.fillStyle = grad;
  ctx.fillRect(0, h - 7, w, 7);
  if (ctxE) {
    ctxE.fillStyle = '#a855f7';
    ctxE.fillRect(0, h - 7, w, 7);
  }

  // Left: "PUSAT GIMNASIUM"
  ctx.fillStyle = 'rgba(226,232,240,0.78)';
  ctx.font = '700 20px "Montserrat", "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'PUSAT GIMNASIUM', 28, h * 0.50, w * 0.19);

  // Center: Bold white CELEBRITY + glowing purple FITNESS
  const centerX = w * 0.485;
  ctx.font = '900 58px "Montserrat", "Arial Black", sans-serif';
  const celebStr = 'CELEBRITY ';
  const fitStr = 'FITNESS';
  const celebW = ctx.measureText(celebStr).width;
  const fitW = ctx.measureText(fitStr).width;
  const totalW = celebW + fitW;
  const maxBrandW = w * 0.50;
  const scale = totalW > maxBrandW ? maxBrandW / totalW : 1;
  const startX = centerX - (totalW * scale) * 0.5;

  ctx.save();
  ctx.translate(startX, h * 0.50);
  ctx.scale(scale, scale);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  fitFillText(ctx, celebStr, 0, 0, celebW + 4);
  ctx.fillStyle = '#c084fc';
  fitFillText(ctx, fitStr, celebW, 0, fitW + 4);
  ctx.restore();

  if (ctxE) {
    ctxE.save();
    ctxE.translate(startX, h * 0.50);
    ctxE.scale(scale, scale);
    ctxE.textAlign = 'left';
    ctxE.textBaseline = 'middle';
    ctxE.font = '900 58px "Montserrat", "Arial Black", sans-serif';
    ctxE.fillStyle = '#ffffff';
    fitFillText(ctxE, celebStr, 0, 0, celebW + 4);
    ctxE.fillStyle = '#d8b4fe';
    fitFillText(ctxE, fitStr, celebW, 0, fitW + 4);
    ctxE.restore();
  }

  // Right of wordmark: Glowing 5-point star emblem
  const starX = w * 0.79;
  const starY = h * 0.50;
  const starGrad = ctx.createLinearGradient(starX - 38, starY - 38, starX + 38, starY + 38);
  starGrad.addColorStop(0, '#e879f9');
  starGrad.addColorStop(0.5, '#a855f7');
  starGrad.addColorStop(1, '#7e22ce');
  drawFivePointStar(ctx, starX, starY, 38, 16);
  ctx.fillStyle = starGrad;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  if (ctxE) {
    drawFivePointStar(ctxE, starX, starY, 38, 16);
    ctxE.fillStyle = '#c084fc';
    ctxE.fill();
  }

  // Far right: official lot label "S-216A"
  ctx.fillStyle = 'rgba(226,232,240,0.82)';
  ctx.font = '700 22px "Montserrat", "Inter", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'S-216A', w - 28, h * 0.50, w * 0.14);
  return true;
}

function paintCelebrityFitnessBackwall(ctx, w, h) {
  // 2025 Video Verified (00:05:36): Vertical white corrugated wall ("TRIBE LEADERS / START TRAINING TODAY"),
  // exposed dark ceiling with intersecting white LED bars, purple studio wall wash
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#0f1014';
  ctx.fillRect(0, 0, w, 108);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    const bx = 70 + i * 170;
    ctx.beginPath();
    ctx.moveTo(bx, 18);
    ctx.lineTo(bx + 120, 88);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx + 120, 18);
    ctx.lineTo(bx, 88);
    ctx.stroke();
  }

  const pGrad = ctx.createLinearGradient(0, 108, 0, h);
  pGrad.addColorStop(0, '#3b0764');
  pGrad.addColorStop(0.55, '#1e1b4b');
  pGrad.addColorStop(1, '#111116');
  ctx.fillStyle = pGrad;
  ctx.fillRect(0, 108, w, h - 108);

  const wallX = 280;
  const wallW = 464;
  ctx.fillStyle = '#f4f4f5';
  ctx.fillRect(wallX, 114, wallW, h - 134);
  for (let x = wallX; x < wallX + wallW; x += 14) {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, 114, 4, h - 134);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(x + 4, 114, 4, h - 134);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#18181b';
  ctx.font = '900 44px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'TRIBE LEADERS', wallX + wallW * 0.5, 228, wallW - 40);

  ctx.fillStyle = '#7e22ce';
  ctx.fillRect(wallX + 76, 266, wallW - 152, 8);

  ctx.fillStyle = '#3f3f46';
  ctx.font = '800 28px "Montserrat", sans-serif';
  fitFillText(ctx, 'START TRAINING TODAY', wallX + wallW * 0.5, 316, wallW - 40);

  ctx.fillStyle = 'rgba(168,85,247,0.45)';
  ctx.fillRect(0, h - 20, w, 20);
  return true;
}

function paintXzqtFascia(ctx, w, h, _store, _prof, ctxE, corrX = 1) {
  // 2025 Video Verified (00:40:51, 00:41:39, 01:31:51):
  // Matte obsidian black glass transom with subtle dark aluminum mullions,
  // stacked 2-row "XZ / QT" portrait black plaques ("Where Design Matters...") on outer bays,
  // and black vertical SALE tag with red "SALE / Shop Now! / STOREWIDE DISCOUNTS" accent.
  // Aspect-corrected via corrX so 45–57m wide 3F Oval fascias NEVER stretch glyphs horizontally!
  const sx = Math.max(0.18, Math.min(1, corrX || 1));

  ctx.fillStyle = '#141416';
  ctx.fillRect(0, 0, w, h);

  // Subtle dark aluminum transom frame & vertical glass mullion lines
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let x = Math.round(w * 0.25); x < w; x += Math.round(w * 0.25)) {
    ctx.fillRect(x, 8, 3, h - 16);
  }

  // Helper to draw aspect-corrected stacked 2-row "XZ / QT" plaque
  const drawStackedPlaque = (cx) => {
    const pw = 220;
    const ph = h - 24;
    const drawInto = (target, emissiveOnly) => {
      target.save();
      target.translate(cx, h * 0.5);
      target.scale(sx, 1);
      if (!emissiveOnly) {
        target.fillStyle = '#09090b';
        target.fillRect(-pw * 0.5, -ph * 0.5, pw, ph);
        target.strokeStyle = 'rgba(255,255,255,0.32)';
        target.lineWidth = 3;
        target.strokeRect(-pw * 0.5, -ph * 0.5, pw, ph);
      }
      target.textAlign = 'center';
      target.textBaseline = 'middle';
      target.fillStyle = '#ffffff';
      target.font = '700 54px "Cormorant Garamond", Georgia, serif';
      fitFillText(target, 'X  Z', 0, -ph * 0.23, pw - 24);
      fitFillText(target, 'Q  T', 0, ph * 0.08, pw - 24);
      if (!emissiveOnly) {
        target.fillStyle = '#d4d4d8';
        target.font = 'italic 500 17px "Cormorant Garamond", Georgia, serif';
        fitFillText(target, 'Where Design Matters...', 0, ph * 0.36, pw - 20);
      }
      target.restore();
    };
    drawInto(ctx, false);
    if (ctxE) drawInto(ctxE, true);
  };

  // Left & center stacked XZ/QT plaques matching Oval 3F outer bays
  drawStackedPlaque(w * 0.16);
  drawStackedPlaque(w * 0.50);

  // Center-right aspect-corrected subtitle tag
  ctx.save();
  ctx.translate(w * 0.72, h * 0.5);
  ctx.scale(sx, 1);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#e4e4e7';
  ctx.font = 'italic 500 32px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'Where Design Matters...', 0, -h * 0.14, 460);
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 22px "Montserrat", sans-serif';
  fitFillText(ctx, 'CALLIGARIS  •  OV301', 0, h * 0.18, 460);
  ctx.restore();

  // Right aspect-corrected black SALE panel with bold red "SALE / Shop Now! / STOREWIDE DISCOUNTS"
  const drawSalePanel = (cx) => {
    const sw = 230;
    const sh = h - 24;
    const drawInto = (target, emissiveOnly) => {
      target.save();
      target.translate(cx, h * 0.5);
      target.scale(sx, 1);
      if (!emissiveOnly) {
        target.fillStyle = '#09090b';
        target.fillRect(-sw * 0.5, -sh * 0.5, sw, sh);
        target.strokeStyle = '#dc2626';
        target.lineWidth = 4;
        target.strokeRect(-sw * 0.5, -sh * 0.5, sw, sh);
      }
      target.textAlign = 'center';
      target.textBaseline = 'middle';
      target.fillStyle = '#ef4444';
      target.font = '900 56px "Montserrat", "Arial Black", sans-serif';
      fitFillText(target, 'SALE', 0, -sh * 0.18, sw - 22);
      if (!emissiveOnly) {
        target.fillStyle = '#ffffff';
        target.font = 'italic 700 24px "Montserrat", sans-serif';
        fitFillText(target, 'Shop Now!', 0, sh * 0.12, sw - 22);
        target.fillStyle = '#fca5a5';
        target.font = '700 16px "Montserrat", sans-serif';
        fitFillText(target, 'STOREWIDE DISCOUNTS', 0, sh * 0.34, sw - 18);
      }
      target.restore();
    };
    drawInto(ctx, false);
    if (ctxE) drawInto(ctxE, true);
  };
  drawSalePanel(w * 0.90);
  return true;
}

function paintCelliniFascia(ctx, w, h, _store, _prof, ctxE) {
  // 2025 Video Verified (00:41:39, 01:31:51):
  // Sleek matte-black transom bar inside dark-mullioned glass bay with crisp white serif CELLINI
  // and ZERO blue accent.
  ctx.fillStyle = '#121316';
  ctx.fillRect(0, 0, w, h);

  // Fine dark architectural glass mullions
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let x = 160; x < w; x += 220) {
    ctx.fillRect(x, 0, 3, h);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(0, 0, w, 4);
  ctx.fillRect(0, h - 4, w, 4);

  // Crisp centered white serif CELLINI wordmark
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 84px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'C E L L I N I', w * 0.5, h * 0.50, w * 0.72);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#ffffff';
    ctxE.font = '600 84px "Cormorant Garamond", Georgia, serif';
    fitFillText(ctxE, 'C E L L I N I', w * 0.5, h * 0.50, w * 0.72);
  }
  return true;
}

function paintStanzoFascia(ctx, w, h, _store, _prof, ctxE) {
  // 2025 Video Verified (00:41:39, 01:31:51):
  // Minimalist deep obsidian glass transom with oversized backlit white lowercase "stanzo"
  // behind sleek dark mullions — no clutter subtitle/lot lines.
  ctx.fillStyle = '#0d0f14';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical dark glass mullions
  ctx.fillStyle = 'rgba(255,255,255,0.055)';
  for (let x = 128; x < w; x += 256) {
    ctx.fillRect(x, 0, 3, h);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '300 96px "Montserrat", "Helvetica Neue", sans-serif';
  fitFillText(ctx, 's  t  a  n  z  o', w * 0.5, h * 0.52, w * 0.76);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#ffffff';
    ctxE.font = '300 96px "Montserrat", "Helvetica Neue", sans-serif';
    fitFillText(ctxE, 's  t  a  n  z  o', w * 0.5, h * 0.52, w * 0.76);
  }
  return true;
}

function paintTheLedgeFascia(ctx, w, h, _store, _prof, ctxE) {
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 16, w - 36, h - 32);

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, h * 0.28, 52, 72);
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(72, h * 0.36, 20, 44);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 66px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'THE LEDGE ART GALLERY', w * 0.53, h * 0.45, w * 0.76);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '600 20px "Montserrat", sans-serif';
  fitFillText(ctx, '3F HIGHSTREET  •  CONTEMPORARY MALAYSIAN VISUAL ARTS  •  FREE ADMISSION', w * 0.53, h * 0.76, w * 0.76);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#e2e8f0';
    ctxE.font = '700 66px "Cormorant Garamond", Georgia, serif';
    fitFillText(ctxE, 'THE LEDGE ART GALLERY', w * 0.53, h * 0.45, w * 0.76);
    ctxE.strokeStyle = '#38bdf8';
    ctxE.lineWidth = 4;
    ctxE.strokeRect(56, h * 0.28, 52, 72);
  }
  return true;
}

function paintTheLedgeBackwall(ctx, w, h) {
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, w, 34);

  const frames = [
    { x: 110, y: 115, fw: 210, fh: 260, bg: '#0f172a', a1: '#f59e0b', a2: '#38bdf8' },
    { x: 407, y: 100, fw: 210, fh: 285, bg: '#1e1b4b', a1: '#ec4899', a2: '#fde047' },
    { x: 704, y: 115, fw: 210, fh: 260, bg: '#064e3b', a1: '#34d399', a2: '#fbbf24' }
  ];
  for (const f of frames) {
    const spot = ctx.createRadialGradient(f.x + f.fw * 0.5, 65, 10, f.x + f.fw * 0.5, f.y + 80, 200);
    spot.addColorStop(0, 'rgba(254,243,199,0.55)');
    spot.addColorStop(1, 'rgba(254,243,199,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(f.x - 60, 34, f.fw + 120, 340);

    ctx.fillStyle = '#b45309';
    ctx.fillRect(f.x - 8, f.y - 8, f.fw + 16, f.fh + 16);
    ctx.fillStyle = f.bg;
    ctx.fillRect(f.x, f.y, f.fw, f.fh);

    ctx.fillStyle = f.a1;
    ctx.beginPath();
    ctx.arc(f.x + f.fw * 0.42, f.y + f.fh * 0.44, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = f.a2;
    ctx.fillRect(f.x + 28, f.y + f.fh * 0.56, f.fw - 56, 26);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(f.x + 22, f.y + 22, f.fw - 44, f.fh - 44);
  }

  ctx.fillStyle = '#334155';
  ctx.fillRect(0, h - 38, w, 38);
  return true;
}

function paintGscFascia(ctx, w, h, store, _prof, ctxE) {
  // Sept 2025 Reopening: Warm honey-oak vertical timber slat fascia + luminous GSC gold/black marquee
  // 13 Upgraded Halls (1,595 Seats) — Hong Leong Bank BIG Hall, Prestige Hall, GSC PlayPark, ScreenX, 4DX
  ctx.fillStyle = '#c5a87e';
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = 'rgba(92,58,28,0.22)';
    ctx.fillRect(x, 0, 4, h);
    ctx.fillStyle = 'rgba(255,244,224,0.26)';
    ctx.fillRect(x + 5, 0, 4, h);
  }

  ctx.fillStyle = '#141416';
  drawRoundedRect(ctx, 40, 16, w - 80, h - 32, 14);
  ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Golden GSC emblem circle on left
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(124, h * 0.5, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#141416';
  ctx.font = '900 36px "Montserrat", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'GSC', 124, h * 0.52, 82);

  const isPrest = (store.lot || '').includes('PREST') || (store.name || '').toUpperCase().includes('PRESTIGE');
  const titleStr = isPrest ? 'GSC PRESTIGE & PLAYPARK' : 'GSC 1 UTAMA  •  13 HALLS';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 46px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, titleStr, 196, h * 0.40, w - 256);

  const pills = isPrest
    ? ['HLB PRESTIGE HALL', 'VIP RECLINER DINING', 'GSC PLAYPARK']
    : ['HLB BIG HALL', 'DOLBY ATMOS', 'SCREENX', '4DX'];
  let px = 196;
  ctx.font = '800 16px "Montserrat", sans-serif';
  for (const p of pills) {
    const pw = Math.min(ctx.measureText(p).width + 24, 210);
    if (px + pw > w - 52) break;
    ctx.fillStyle = '#27272a';
    drawRoundedRect(ctx, px, h * 0.62, pw, 30, 8);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fitFillText(ctx, p, px + pw * 0.5, h * 0.62 + 16, pw - 12);
    px += pw + 10;
  }

  if (ctxE) {
    ctxE.fillStyle = '#facc15';
    ctxE.beginPath();
    ctxE.arc(124, h * 0.5, 46, 0, Math.PI * 2);
    ctxE.fill();
    ctxE.textAlign = 'left';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#fde047';
    ctxE.font = '900 46px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, titleStr, 196, h * 0.40, w - 256);
  }
  return true;
}

function paintWangsaBowlFascia(ctx, w, h, _store, _prof, ctxE) {
  // 4F EZ401 Wangsa Bowl: Deep tournament-navy fascia with electric cyan cosmic lane stripes & gold wordmark
  const bgGrad = ctx.createLinearGradient(0, 0, w, 0);
  bgGrad.addColorStop(0, '#0a1638');
  bgGrad.addColorStop(0.5, '#132863');
  bgGrad.addColorStop(1, '#0a1638');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Top & bottom electric cyan cosmic neon rails
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(0, 8, w, 5);
  ctx.fillRect(0, h - 13, w, 5);

  // Stylized bowling ball + 3 pin icons on left
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(98, h * 0.52, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0a1638';
  for (const [dx, dy] of [[-9, -10], [8, -10], [0, 2]]) {
    ctx.beginPath();
    ctx.arc(98 + dx, h * 0.52 + dy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wordmark
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 62px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'WANGSA BOWL', w * 0.53, h * 0.42, w * 0.70);

  ctx.fillStyle = '#bae6fd';
  ctx.font = '700 19px "Montserrat", sans-serif';
  fitFillText(ctx, 'TEN-PIN BOWLING  •  COSMIC GLOW LANES  •  PRO SHOP  •  EZ401', w * 0.53, h * 0.76, w * 0.74);

  if (ctxE) {
    ctxE.fillStyle = '#38bdf8';
    ctxE.fillRect(0, 8, w, 5);
    ctxE.fillRect(0, h - 13, w, 5);
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#fde047';
    ctxE.font = '900 62px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, 'WANGSA BOWL', w * 0.53, h * 0.42, w * 0.70);
  }
  return true;
}

function paintToyCatcherFascia(ctx, w, h, _store, _prof, ctxE) {
  // 4F EZ402 Toy Catcher: Vibrant kawaii magenta-rose gradient with pastel yellow/cyan stars
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#701a4a');
  grad.addColorStop(0.5, '#be185d');
  grad.addColorStop(1, '#701a4a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#f9a8d4';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  // Kawaii stars flanking logo
  for (const [sx, col] of [[92, '#fde047'], [w - 92, '#67e8f9']]) {
    drawFivePointStar(ctx, sx, h * 0.50, 30, 13);
    ctx.fillStyle = col;
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 62px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'TOY CATCHER', w * 0.5, h * 0.42, w * 0.66);

  ctx.fillStyle = '#fbcfe8';
  ctx.font = '700 19px "Montserrat", sans-serif';
  fitFillText(ctx, '100+ PLUSHIE CLAW MACHINES  •  GACHAPON WALL  •  EZ402', w * 0.5, h * 0.76, w * 0.72);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#fbcfe8';
    ctxE.font = '900 62px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, 'TOY CATCHER', w * 0.5, h * 0.42, w * 0.66);
  }
  return true;
}

function paintCamp5Fascia(ctx, w, h, _store, _prof, ctxE) {
  // 5F EZ501 Camp5 Climbing Gym: Architectural charcoal & burnt-orange geometric peak badge
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, w, h);

  // Diagonal burnt-orange mountain accent stripe on left
  ctx.fillStyle = '#ea580c';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(185, 0);
  ctx.lineTo(145, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Mountain peak silhouette inside orange badge
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.moveTo(28, h - 28);
  ctx.lineTo(74, 34);
  ctx.lineTo(106, 84);
  ctx.lineTo(126, 54);
  ctx.lineTo(156, h - 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fb923c';
  ctx.fillRect(0, h - 7, w, 7);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 68px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'CAMP5 CLIMBING', w * 0.57, h * 0.42, w * 0.72);

  ctx.fillStyle = '#fed7aa';
  ctx.font = '700 19px "Montserrat", sans-serif';
  fitFillText(ctx, '5F  •  24M GLASS LEAD WALL  •  BOULDERING  •  EAT WELL CAFÉ  •  EZ501', w * 0.57, h * 0.76, w * 0.74);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#fdba74';
    ctxE.font = '900 68px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, 'CAMP5 CLIMBING', w * 0.57, h * 0.42, w * 0.72);
  }
  return true;
}

function paintDivaKaraokeFascia(ctx, w, h, _store, _prof, ctxE) {
  // 5F EZ502 DIVA KARAOKE: Opulent deep royal violet with brushed gold filigree border & glowing magenta accent
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#1e0836');
  grad.addColorStop(0.5, '#3b0764');
  grad.addColorStop(1, '#1e0836');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, w - 28, h - 28);
  ctx.strokeStyle = 'rgba(232,121,249,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, w - 44, h - 44);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f5d0fe';
  ctx.font = '700 66px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'D I V A   K A R A O K E', w * 0.5, h * 0.42, w * 0.78);

  ctx.fillStyle = '#fde68a';
  ctx.font = '600 19px "Montserrat", sans-serif';
  fitFillText(ctx, '5F ENTERTAINMENT ZONE  •  VIP THEMED KTV SUITES  •  EZ502', w * 0.5, h * 0.76, w * 0.76);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#e879f9';
    ctxE.font = '700 66px "Cormorant Garamond", Georgia, serif';
    fitFillText(ctxE, 'D I V A   K A R A O K E', w * 0.5, h * 0.42, w * 0.78);
  }
  return true;
}

function paintCrossFireFascia(ctx, w, h, _store, _prof, ctxE) {
  // 5F EZ503 CROSS FIRE: Obsidian cyber-arcade fascia with neon cyan & orange racing chevrons
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, w, h);

  // Subtle cyber grid lines
  ctx.strokeStyle = 'rgba(34,211,238,0.12)';
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, h);
    ctx.stroke();
  }

  // Cyan top bar & orange bottom bar
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(0, 0, w, 6);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(0, h - 6, w, 6);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#67e8f9';
  ctx.font = '900 64px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'CROSS FIRE', w * 0.5, h * 0.42, w * 0.74);

  ctx.fillStyle = '#fdba74';
  ctx.font = '700 19px "Montserrat", sans-serif';
  fitFillText(ctx, '5F ARCADE  •  MAIMAI DX  •  SOUND VOLTEX  •  TAIKO  •  EZ503', w * 0.5, h * 0.76, w * 0.78);

  if (ctxE) {
    ctxE.fillStyle = '#22d3ee';
    ctxE.fillRect(0, 0, w, 6);
    ctxE.fillStyle = '#f97316';
    ctxE.fillRect(0, h - 6, w, 6);
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#22d3ee';
    ctxE.font = '900 64px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, 'CROSS FIRE', w * 0.5, h * 0.42, w * 0.74);
  }
  return true;
}

function paintXzqtBackwall(ctx, w, h) {
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, w, h);

  for (let x = 64; x < w - 64; x += 22) {
    ctx.fillStyle = x % 44 === 0 ? '#5c3d28' : '#4a301f';
    ctx.fillRect(x, 42, 12, h - 108);
  }

  const wash = ctx.createLinearGradient(0, 30, 0, 190);
  wash.addColorStop(0, 'rgba(253,230,138,0.45)');
  wash.addColorStop(1, 'rgba(253,230,138,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(48, 30, w - 96, 160);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 60px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'X  Z', w * 0.5, 165, w * 0.5);
  fitFillText(ctx, 'Q  T', w * 0.5, 222, w * 0.5);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'italic 600 22px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'Where Design Matters...  •  Calligaris  •  Italian Designer Living', w * 0.5, 276, w * 0.80);

  ctx.fillStyle = '#d6d3d1';
  drawRoundedRect(ctx, 210, 330, 604, 92, 16);
  ctx.fill();
  ctx.fillStyle = '#a8a29e';
  drawRoundedRect(ctx, 224, 370, 576, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#292524';
  ctx.fillRect(0, h - 64, w, 64);
  return true;
}

function paintGscBackwall(ctx, w, h, store) {
  // 4F EZ403 / EZ403-PREST GSC 1 Utama Cinema Foyer Backwall (Sept 2025 Reopening):
  // Warm honey-oak vertical timber slats + obsidian cinema backdrop + luminous GSC gold marquee
  // featuring Hong Leong Bank BIG Hall, 4DX, ScreenX, Dolby Atmos & GSC PlayPark (ZERO TGV text!)
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#121216');
  bg.addColorStop(1, '#08080b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle warm honey-oak vertical slat accents framing left/right foyer piers
  for (let x = 0; x < w; x += 28) {
    ctx.fillStyle = 'rgba(197, 168, 126, 0.08)';
    ctx.fillRect(x, 62, 10, h - 140);
  }

  // Top luminous GSC gold header bar
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, 64);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 60, w, 5);

  const isPrest = ((store && store.lot) || '').includes('PREST') || ((store && store.name) || '').toUpperCase().includes('PRESTIGE');
  const headerStr = isPrest
    ? 'GSC 1 UTAMA  •  HONG LEONG BANK PRESTIGE HALL  •  GSC PLAYPARK  •  VIP DINING'
    : 'GSC 1 UTAMA  •  HONG LEONG BANK BIG HALL  •  4DX  •  SCREENX  •  PLAYPARK';
  ctx.fillStyle = '#fef08a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 22px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, headerStr, w * 0.5, 31, w * 0.90);

  // 4 illuminated GSC hall/movie poster lightboxes
  const posters = isPrest
    ? [
        { title: 'HLB PRESTIGE', sub: 'VIP RECLINER HALL', c0: '#2e1d0b', c1: '#120b04', glow: 'rgba(250,204,21,0.48)' },
        { title: 'GSC PLAYPARK', sub: 'FAMILY PLAY & LOUNGE', c0: '#3b1530', c1: '#140812', glow: 'rgba(244,114,182,0.46)' },
        { title: 'DOLBY ATMOS', sub: '13 UPGRADED HALLS', c0: '#1c2438', c1: '#090d16', glow: 'rgba(253,224,71,0.42)' },
        { title: 'e-TICKETING', sub: 'GSC 1 UTAMA • EZ403', c0: '#271e10', c1: '#0e0b06', glow: 'rgba(245,158,11,0.48)' }
      ]
    : [
        { title: 'HLB BIG HALL', sub: 'GIANT LASER SCREEN', c0: '#2b1f0c', c1: '#0f0b05', glow: 'rgba(250,204,21,0.52)' },
        { title: '4DX MOTION', sub: 'MULTI-SENSORY CINEMA', c0: '#33141c', c1: '#12070a', glow: 'rgba(251,146,60,0.48)' },
        { title: 'SCREENX 270°', sub: 'PANORAMIC PROJECTION', c0: '#182235', c1: '#080c14', glow: 'rgba(253,224,71,0.44)' },
        { title: 'GSC PLAYPARK', sub: 'FAMILY HALL & CAFE', c0: '#2b1630', c1: '#100814', glow: 'rgba(232,121,249,0.42)' }
      ];

  for (let p = 0; p < posters.length; p++) {
    const item = posters[p];
    const px = 38 + p * 244;
    const pg = ctx.createLinearGradient(px, 82, px, 380);
    pg.addColorStop(0, item.c0);
    pg.addColorStop(1, item.c1);
    ctx.fillStyle = pg;
    ctx.fillRect(px, 82, 200, 298);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.strokeRect(px, 82, 200, 298);

    // Warm cinematic spotlight orb
    const og = ctx.createRadialGradient(px + 100, 185, 8, px + 100, 185, 84);
    og.addColorStop(0, item.glow);
    og.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = og;
    ctx.fillRect(px, 82, 200, 220);

    // GSC emblem medallion at top of poster
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(px + 100, 134, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#141416';
    ctx.font = '900 18px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctx, 'GSC', px + 100, 135, 40);

    // Poster title & subtitle plate
    ctx.fillStyle = 'rgba(18, 18, 22, 0.86)';
    ctx.fillRect(px + 10, 304, 180, 62);
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 18px "Montserrat", sans-serif';
    fitFillText(ctx, item.title, px + 100, 326, 164);
    ctx.fillStyle = '#e4e4e7';
    ctx.font = '600 12px "Montserrat", sans-serif';
    fitFillText(ctx, item.sub, px + 100, 350, 164);
  }

  // Lower obsidian concession dado with gold trim
  ctx.fillStyle = '#141416';
  ctx.fillRect(0, 398, w, h - 398);
  ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
  ctx.fillRect(0, 398, w, 4);
  return true;
}

function paintCelliniBackwall(ctx, w, h) {
  // 4F OV401 CELLINI: Matte charcoal & warm smoked-walnut gallery backdrop with crisp white serif CELLINI
  // and ZERO cyan/blue accent.
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#18181b');
  bg.addColorStop(1, '#111114');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 3 warm smoked-walnut slatted showroom alcoves
  for (let b = 0; b < 3; b++) {
    const bx = 36 + b * 326;
    ctx.fillStyle = '#2d231c';
    ctx.fillRect(bx, 48, 286, 286);
    for (let sl = 0; sl < 286; sl += 14) {
      ctx.fillStyle = sl % 28 === 0 ? '#4a382b' : '#3a2b20';
      ctx.fillRect(bx + sl, 48, 8, 286);
    }
    const cove = ctx.createLinearGradient(bx, 48, bx, 148);
    cove.addColorStop(0, 'rgba(254, 243, 199, 0.36)');
    cove.addColorStop(1, 'rgba(254, 243, 199, 0)');
    ctx.fillStyle = cove;
    ctx.fillRect(bx, 48, 286, 100);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, 48, 286, 286);
  }

  // Matte-black center brand plaque with crisp white serif CELLINI
  ctx.fillStyle = '#121316';
  ctx.fillRect(w * 0.5 - 210, 128, 420, 120);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(w * 0.5 - 210, 128, 420, 120);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'C E L L I N I', w * 0.5, 174, 380);
  ctx.fillStyle = '#d4d4d8';
  ctx.font = '500 16px "Montserrat", sans-serif';
  fitFillText(ctx, 'CONTEMPORARY LIVING  •  OV401', w * 0.5, 222, 360);

  // Neutral dark charcoal floor baseboard
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, h - 76, w, 76);
  ctx.fillStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.fillRect(0, h - 76, w, 2);
  return true;
}

export const brandStyleOverrides = [
  {
    match: (store, uName) => uName.includes('CELEBRITY FITNESS') && store.floor === 4,
    brandKey: 'celebrity-fitness-3f',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.44,
    materialStyle: 'custom-brand',
    bg: '#18181b',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#a855f7',
    isLight: false,
    font: 'montserrat',
    weight: '900',
    tracking: 6,
    title: 'CELEBRITY FITNESS',
    subTag: 'PUSAT GIMNASIUM • S-216A'
  },
  {
    match: /\bXZQT\b/,
    brandKey: 'xzqt',
    facadeType: 'minimalist-tech',
    fasciaH: 1.38,
    materialStyle: 'custom-brand',
    bg: '#141416',
    bg2: '#09090b',
    fg: '#ffffff',
    accent: '#dc2626',
    isLight: false,
    font: 'didone',
    weight: '700',
    tracking: 18,
    title: 'XZQT',
    subTag: 'WHERE DESIGN MATTERS...',
    interiorKey: 'int-cellini'
  },
  {
    match: /\bCELLINI\b/,
    brandKey: 'cellini',
    facadeType: 'minimalist-tech',
    fasciaH: 1.38,
    materialStyle: 'custom-brand',
    bg: '#121316',
    bg2: '#0a0b0d',
    fg: '#ffffff',
    accent: '#e2e8f0',
    isLight: false,
    font: 'didone',
    weight: '600',
    tracking: 16,
    title: 'CELLINI',
    subTag: '4F THE OVAL',
    interiorKey: 'int-cellini'
  },
  {
    match: /STANZO/,
    brandKey: 'stanzo',
    facadeType: 'minimalist-tech',
    fasciaH: 1.38,
    materialStyle: 'custom-brand',
    bg: '#0d0f14',
    bg2: '#08090d',
    fg: '#ffffff',
    accent: '#e2e8f0',
    isLight: false,
    font: 'montserrat',
    weight: '300',
    tracking: 22,
    title: 'stanzo',
    subTag: '5F OVAL',
    interiorKey: 'int-cellini'
  },
  {
    match: /\bGSC\b/,
    brandKey: 'gsc-1utama',
    facadeType: 'entertainment-marquee',
    fasciaH: 1.50,
    materialStyle: 'custom-brand',
    bg: '#c5a87e',
    bg2: '#141416',
    fg: '#fef08a',
    accent: '#facc15',
    isLight: false,
    font: 'montserrat',
    weight: '900',
    tracking: 4,
    title: 'GSC 1 UTAMA',
    subTag: '13 HALLS • BIG • SCREENX • 4DX'
  }
];

export const fasciaPainters = {
  'ez216a-celeb-n': paintCelebrityFitnessFascia,
  'ez216a-celeb-s': paintCelebrityFitnessFascia,
  'celebrity-fitness-3f': paintCelebrityFitnessFascia,
  OV301: paintXzqtFascia,
  OV302: paintXzqtFascia,
  OV303: paintXzqtFascia,
  'OV301-N': paintXzqtFascia,
  'ov301-xzqt': paintXzqtFascia,
  'ov301-xzqt-s': paintXzqtFascia,
  OV401: paintCelliniFascia,
  cellini: paintCelliniFascia,
  OV501: paintStanzoFascia,
  'ov501-stanzo': paintStanzoFascia,
  '3F-LEDGE': paintTheLedgeFascia,
  EZ403: paintGscFascia,
  'EZ403-PREST': paintGscFascia,
  'gsc-1utama': paintGscFascia,
  EZ401: paintWangsaBowlFascia,
  EZ402: paintToyCatcherFascia,
  EZ501: paintCamp5Fascia,
  'ez501-camp5-w': paintCamp5Fascia,
  EZ502: paintDivaKaraokeFascia,
  EZ503: paintCrossFireFascia
};

export const backwallPainters = {
  'ez216a-celeb-n': paintCelebrityFitnessBackwall,
  'ez216a-celeb-s': paintCelebrityFitnessBackwall,
  '3F-LEDGE': paintTheLedgeBackwall,
  OV301: paintXzqtBackwall,
  OV302: paintXzqtBackwall,
  OV303: paintXzqtBackwall,
  'OV301-N': paintXzqtBackwall,
  'ov301-xzqt': paintXzqtBackwall,
  'ov301-xzqt-s': paintXzqtBackwall,
  OV401: paintCelliniBackwall,
  cellini: paintCelliniBackwall,
  EZ403: paintGscBackwall,
  'EZ403-PREST': paintGscBackwall,
  'gsc-1utama': paintGscBackwall
};

export const kioskSignPainters = {
  'k-newsplus': (ctx, w, h) => {
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 14, h);
    ctx.fillRect(w - 14, 0, 14, h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#facc15';
    ctx.font = '900 44px "Montserrat", sans-serif';
    fitFillText(ctx, 'newsplus', w * 0.5, h * 0.38, w * 0.80);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 17px "Montserrat", sans-serif';
    fitFillText(ctx, 'NEWSPAPERS • MAGAZINES • COFFEE • SNACKS • EK5', w * 0.5, h * 0.76, w * 0.86);
    return true;
  },
  'k-sarang-sajin': (ctx, w, h) => {
    // Official 4F EK3: Pink Korean self-photo booth (Sarang Sajin 사랑사진 Foto Cinta)
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#db2777');
    grad.addColorStop(0.5, '#f472b6');
    grad.addColorStop(1, '#db2777');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px "Montserrat", sans-serif';
    fitFillText(ctx, 'SARANG SAJIN  사랑사진', w * 0.5, h * 0.38, w * 0.86);
    ctx.fillStyle = '#fdf2f8';
    ctx.font = '700 17px "Montserrat", sans-serif';
    fitFillText(ctx, 'FOTO CINTA  •  KOREAN SELF-PHOTO BOOTH  •  EK3', w * 0.5, h * 0.74, w * 0.86);
    return true;
  },
  'k-pocketmart': (ctx, w, h) => {
    // Official 4F EK3A: Pocketmart Smart Vending Machine
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px "Montserrat", sans-serif';
    fitFillText(ctx, 'POCKETMART', w * 0.5, h * 0.38, w * 0.84);
    ctx.fillStyle = '#bae6fd';
    ctx.font = '700 17px "Montserrat", sans-serif';
    fitFillText(ctx, '24/7 SMART VENDING  •  SNACKS & DRINKS  •  EK3A', w * 0.5, h * 0.74, w * 0.86);
    return true;
  },
  'k-gsc-epop': (ctx, w, h) => {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fde047';
    ctx.font = '900 34px "Montserrat", sans-serif';
    fitFillText(ctx, 'GSC e-TICKETING', w * 0.5, h * 0.38, w * 0.84);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 17px "Montserrat", sans-serif';
    fitFillText(ctx, 'HLB BIG HALL  •  4DX  •  SCREENX  •  PLAYPARK', w * 0.5, h * 0.74, w * 0.86);
    return true;
  }
};
