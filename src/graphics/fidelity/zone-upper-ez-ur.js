// ============================================================================
// FIDELITY GRAPHICS MODULE — zone-upper-ez-ur
// Scope: 3F New Wing & Sportszone, 4F-5F Entertainment Zone, UR Rooftop
// Custom canvas fascia, backwall & kiosk textures (cached & VRAM-capped)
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

function paintCelebrityFitnessFascia(ctx, w, h, store, _prof, ctxE) {
  // 2025 Video Verified (00:05:36): Matte charcoal fascia (#18181b) with subtle vertical ribbing,
  // glowing purple-and-white 3D star + CELEBRITY FITNESS wordmark, and Malay lot subtitle
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical architectural steel ribs
  for (let x = 0; x < w; x += 18) {
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fillRect(x, 0, 5, h);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x + 6, 0, 4, h);
  }

  // Top & bottom subtle violet accent trim
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#581c87');
  grad.addColorStop(0.5, '#a855f7');
  grad.addColorStop(1, '#581c87');
  ctx.fillStyle = grad;
  ctx.fillRect(0, h - 8, w, 8);
  if (ctxE) {
    ctxE.fillStyle = '#a855f7';
    ctxE.fillRect(0, h - 8, w, 8);
  }

  // Lot label top-left
  ctx.fillStyle = 'rgba(226,232,240,0.68)';
  ctx.font = '600 18px "Montserrat", "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fitFillText(ctx, 'EZ216A • PUSAT GIMNASIUM', 32, 18, Math.max(180, w - 280));

  // "TRIBE LEADERS" pill top-right
  ctx.fillStyle = 'rgba(168,85,247,0.24)';
  drawRoundedRect(ctx, w - 230, 16, 198, 30, 15);
  ctx.fill();
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f5f3ff';
  ctx.font = '700 15px "Montserrat", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'TRIBE LEADERS', w - 131, 31, 180);

  // Glowing 5-point star emblem
  const starX = w * 0.22;
  const starY = h * 0.56;
  const starGrad = ctx.createLinearGradient(starX - 42, starY - 42, starX + 42, starY + 42);
  starGrad.addColorStop(0, '#e879f9');
  starGrad.addColorStop(0.5, '#a855f7');
  starGrad.addColorStop(1, '#7e22ce');
  drawFivePointStar(ctx, starX, starY, 44, 19);
  ctx.fillStyle = starGrad;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  if (ctxE) {
    drawFivePointStar(ctxE, starX, starY, 44, 19);
    ctxE.fillStyle = '#c084fc';
    ctxE.fill();
  }

  // Bold white CELEBRITY + glowing purple FITNESS
  const isSpin = (store.name || '').toUpperCase().includes('SPIN');
  const textX = starX + 66;
  const availW = Math.max(180, w - textX - 28);
  const paintTitle = (c, purpleCol) => {
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    let px = 60;
    c.font = `900 ${px}px "Montserrat", "Arial Black", sans-serif`;
    let celebW = c.measureText('CELEBRITY ').width;
    let fitW = c.measureText('FITNESS').width;
    if (celebW + fitW > availW && celebW + fitW > 0) {
      px = Math.max(22, Math.floor(px * (availW / (celebW + fitW))));
      c.font = `900 ${px}px "Montserrat", "Arial Black", sans-serif`;
      celebW = c.measureText('CELEBRITY ').width;
      fitW = c.measureText('FITNESS').width;
    }
    c.fillStyle = '#ffffff';
    fitFillText(c, 'CELEBRITY', textX, h * 0.50, celebW + 4);
    c.fillStyle = purpleCol;
    fitFillText(c, 'FITNESS', textX + celebW, h * 0.50, fitW + 4);
  };
  paintTitle(ctx, '#c084fc');

  ctx.font = '600 20px "Montserrat", sans-serif';
  ctx.fillStyle = '#d4d4d8';
  fitFillText(
    ctx,
    isSpin ? 'PELOTON CYCLING • FLOATING YOGA • RECOVERY' : 'SALTAR TRAMPOLINE • DANCE • FREE WEIGHTS',
    textX,
    h * 0.78,
    availW
  );

  if (ctxE) {
    paintTitle(ctxE, '#d8b4fe');
  }
  return true;
}

function paintCelebrityFitnessBackwall(ctx, w, h) {
  // 2025 Video Verified (00:05:36): Vertical white corrugated wall ("TRIBE LEADERS / START TRAINING TODAY"),
  // exposed dark ceiling with intersecting white LED bars, purple studio wall wash
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);

  // Exposed dark gym ceiling strip with intersecting white LED light bars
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

  // Left & Right studio glass bays with purple ambient wash
  const pGrad = ctx.createLinearGradient(0, 108, 0, h);
  pGrad.addColorStop(0, '#3b0764');
  pGrad.addColorStop(0.55, '#1e1b4b');
  pGrad.addColorStop(1, '#111116');
  ctx.fillStyle = pGrad;
  ctx.fillRect(0, 108, w, h - 108);

  // Center vertical white corrugated feature wall (340px wide)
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

  // Bold motivational wall typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#18181b';
  ctx.font = '900 44px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, 'TRIBE LEADERS', wallX + wallW * 0.5, 228, wallW - 36);

  ctx.fillStyle = '#7e22ce';
  ctx.fillRect(wallX + 76, 266, wallW - 152, 8);

  ctx.fillStyle = '#3f3f46';
  ctx.font = '800 28px "Montserrat", sans-serif';
  fitFillText(ctx, 'START TRAINING TODAY', wallX + wallW * 0.5, 316, wallW - 36);

  // Subtle purple floor-edge light glow
  ctx.fillStyle = 'rgba(168,85,247,0.45)';
  ctx.fillRect(0, h - 20, w, 20);
  return true;
}

function paintXzqtFascia(ctx, w, h, store, _prof, ctxE) {
  // 2025 Video Verified (00:40:51, 01:31:51): Matte obsidian black glass fascia,
  // crisp white XZQT, italic "Where Design Matters...", red SALE accent tag on right
  ctx.fillStyle = '#141416';
  ctx.fillRect(0, 0, w, h);

  // Brushed dark aluminum framing lines
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  // Lot micro-label
  ctx.fillStyle = 'rgba(226,232,240,0.62)';
  ctx.font = '600 17px "Montserrat", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fitFillText(ctx, `${store.lot || 'OV301'} • 3F THE OVAL`, 34, 22, Math.max(160, w - 230));

  // Bold white wide-tracked XZQT
  const xzqtMaxW = Math.max(200, w - 230);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 84px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'X  Z  Q  T', w * 0.45, h * 0.48, xzqtMaxW);

  ctx.fillStyle = '#d4d4d8';
  ctx.font = 'italic 500 24px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'Where Design Matters...   •   Calligaris   •   Natuzzi', w * 0.45, h * 0.80, xzqtMaxW);

  // Red SALE banner tag on right edge (seen in Oval 3F audit)
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(w - 178, 18, 146, h - 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px "Montserrat", sans-serif';
  fitFillText(ctx, 'SALE', w - 105, h * 0.46, 134);
  ctx.font = '700 15px "Montserrat", sans-serif';
  fitFillText(ctx, 'DESIGNER LIVING', w - 105, h * 0.72, 134);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#ffffff';
    ctxE.font = '700 84px "Cormorant Garamond", Georgia, serif';
    fitFillText(ctxE, 'X  Z  Q  T', w * 0.45, h * 0.48, xzqtMaxW);
    ctxE.fillStyle = '#ef4444';
    ctxE.fillRect(w - 178, 18, 146, h - 36);
  }
  return true;
}

function paintStanzoFascia(ctx, w, h, _store, _prof, ctxE) {
  // 2025 Video Verified (00:41:39, 01:31:51): Deep obsidian black with luminous wide-spaced lowercase "s t a n z o"
  ctx.fillStyle = '#0f1117';
  ctx.fillRect(0, 0, w, h);

  // Architectural dark mullion dividers
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let x = 128; x < w; x += 256) {
    ctx.fillRect(x, 0, 3, h);
  }

  ctx.fillStyle = 'rgba(203,213,225,0.6)';
  ctx.font = '600 17px "Montserrat", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fitFillText(ctx, 'OV501 • 5F THE OVAL', 34, 20, Math.max(160, w * 0.45));

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '300 86px "Montserrat", "Helvetica Neue", sans-serif';
  fitFillText(ctx, 's   t   a   n   z   o', w * 0.5, h * 0.52, w * 0.88);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 19px "Montserrat", sans-serif';
  fitFillText(ctx, 'CONTEMPORARY GERMAN & ITALIAN INTERIORS', w * 0.5, h * 0.84, w * 0.88);

  if (ctxE) {
    ctxE.textAlign = 'center';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#ffffff';
    ctxE.font = '300 86px "Montserrat", "Helvetica Neue", sans-serif';
    fitFillText(ctxE, 's   t   a   n   z   o', w * 0.5, h * 0.52, w * 0.88);
  }
  return true;
}

function paintTheLedgeFascia(ctx, w, h, _store, _prof, ctxE) {
  // Museum architectural slate fascia with brushed gold gallery trim
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 16, w - 36, h - 32);

  // Minimalist geometric art frame glyph on left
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
  // Crisp white museum wall with warm spotlights & 3 Malaysian contemporary art pieces
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, w, h);

  // Ceiling cove + track lighting bar
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, w, 34);

  const frames = [
    { x: 110, y: 115, fw: 210, fh: 260, bg: '#0f172a', a1: '#f59e0b', a2: '#38bdf8' },
    { x: 407, y: 100, fw: 210, fh: 285, bg: '#1e1b4b', a1: '#ec4899', a2: '#fde047' },
    { x: 704, y: 115, fw: 210, fh: 260, bg: '#064e3b', a1: '#34d399', a2: '#fbbf24' }
  ];
  for (const f of frames) {
    // Warm spotlight cone above each artwork
    const spot = ctx.createRadialGradient(f.x + f.fw * 0.5, 65, 10, f.x + f.fw * 0.5, f.y + 80, 200);
    spot.addColorStop(0, 'rgba(254,243,199,0.55)');
    spot.addColorStop(1, 'rgba(254,243,199,0)');
    ctx.fillStyle = spot;
    ctx.fillRect(f.x - 60, 34, f.fw + 120, 340);

    // Brushed gold frame + canvas
    ctx.fillStyle = '#b45309';
    ctx.fillRect(f.x - 8, f.y - 8, f.fw + 16, f.fh + 16);
    ctx.fillStyle = f.bg;
    ctx.fillRect(f.x, f.y, f.fw, f.fh);

    // Abstract geometric composition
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

  // Dark walnut gallery baseboard
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, h - 38, w, 38);
  return true;
}

function paintGscFascia(ctx, w, h, store, _prof, ctxE) {
  // Warm honey-oak vertical timber slat fascia + luminous GSC gold/black cinema badge + format pills
  ctx.fillStyle = '#c5a87e';
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = 'rgba(92,58,28,0.22)';
    ctx.fillRect(x, 0, 4, h);
    ctx.fillStyle = 'rgba(255,244,224,0.26)';
    ctx.fillRect(x + 5, 0, 4, h);
  }

  // Matte-black recessed marquee header plaque
  ctx.fillStyle = '#141416';
  drawRoundedRect(ctx, 44, 18, w - 88, h - 36, 14);
  ctx.fill();
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Golden GSC emblem circle on left
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(130, h * 0.5, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#141416';
  ctx.font = '900 38px "Montserrat", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitFillText(ctx, 'GSC', 130, h * 0.52, 82);

  const isPrest = (store.lot || '').includes('PREST');
  const gscTitleMaxW = Math.max(180, w - 266);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 50px "Montserrat", "Arial Black", sans-serif';
  fitFillText(ctx, isPrest ? 'GSC PRESTIGE & PLAY' : 'GSC CINEMAS  •  15 HALLS', 206, h * 0.42, gscTitleMaxW);

  // Format pills
  const pills = isPrest
    ? ['VIP RECLINER SUITES', 'IN-HALL DINING', 'GSC PLAYPARK']
    : ['BIG 4K LASER', 'DOLBY ATMOS', 'SCREENX 270°', '4DX'];
  let px = 206;
  ctx.font = '800 18px "Montserrat", sans-serif';
  for (const p of pills) {
    const pw = ctx.measureText(p).width + 26;
    if (px + pw > w - 52) break;
    ctx.fillStyle = '#27272a';
    drawRoundedRect(ctx, px, h * 0.63, pw, 32, 8);
    ctx.fill();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    fitFillText(ctx, p, px + pw * 0.5, h * 0.63 + 17, pw - 14);
    px += pw + 12;
  }

  if (ctxE) {
    ctxE.fillStyle = '#facc15';
    ctxE.beginPath();
    ctxE.arc(130, h * 0.5, 48, 0, Math.PI * 2);
    ctxE.fill();
    ctxE.textAlign = 'left';
    ctxE.textBaseline = 'middle';
    ctxE.fillStyle = '#fde047';
    ctxE.font = '900 50px "Montserrat", "Arial Black", sans-serif';
    fitFillText(ctxE, isPrest ? 'GSC PRESTIGE & PLAY' : 'GSC CINEMAS  •  15 HALLS', 206, h * 0.42, gscTitleMaxW);
  }
  return true;
}

function paintXzqtBackwall(ctx, w, h) {
  // High-end Italian furniture showroom backdrop with walnut slats & warm recessed ceiling cove
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, w, h);

  // Warm walnut timber slats across central gallery bay
  for (let x = 64; x < w - 64; x += 22) {
    ctx.fillStyle = x % 44 === 0 ? '#5c3d28' : '#4a301f';
    ctx.fillRect(x, 42, 12, h - 108);
  }

  // Warm gold recessed ceiling light wash
  const wash = ctx.createLinearGradient(0, 30, 0, 190);
  wash.addColorStop(0, 'rgba(253,230,138,0.45)');
  wash.addColorStop(1, 'rgba(253,230,138,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(48, 30, w - 96, 160);

  // Backlit XZQT gallery emblem centered on walnut feature wall
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 68px "Cormorant Garamond", Georgia, serif';
  fitFillText(ctx, 'X  Z  Q  T', w * 0.5, 195, w - 160);
  ctx.fillStyle = '#fde68a';
  ctx.font = '600 22px "Montserrat", sans-serif';
  fitFillText(ctx, 'CALLIGARIS  •  NATUZZI  •  ITALIAN DESIGNER LIVING', w * 0.5, 252, w - 160);

  // Designer low-profile sofa silhouette & marble floor strip
  ctx.fillStyle = '#d6d3d1';
  drawRoundedRect(ctx, 210, 326, 604, 96, 16);
  ctx.fill();
  ctx.fillStyle = '#a8a29e';
  drawRoundedRect(ctx, 224, 366, 576, 56, 10);
  ctx.fill();
  ctx.fillStyle = '#292524';
  ctx.fillRect(0, h - 64, w, 64);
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
    subTag: 'TRIBE LEADERS • EZ216A'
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
    match: /STANZO/,
    brandKey: 'stanzo',
    facadeType: 'minimalist-tech',
    fasciaH: 1.38,
    materialStyle: 'custom-brand',
    bg: '#0f1117',
    bg2: '#08090d',
    fg: '#ffffff',
    accent: '#e2e8f0',
    isLight: false,
    font: 'montserrat',
    weight: '300',
    tracking: 22,
    title: 'stanzo',
    subTag: '5F OVAL • LUXURY INTERIORS',
    interiorKey: 'int-cellini'
  }
];

export const fasciaPainters = {
  'ez216a-celeb-n': paintCelebrityFitnessFascia,
  'ez216a-celeb-s': paintCelebrityFitnessFascia,
  'celebrity-fitness-3f': paintCelebrityFitnessFascia,
  OV301: paintXzqtFascia,
  'OV301-N': paintXzqtFascia,
  OV501: paintStanzoFascia,
  '3F-LEDGE': paintTheLedgeFascia
};

export const backwallPainters = {
  '3F-LEDGE': paintTheLedgeBackwall,
  OV301: paintXzqtBackwall,
  'OV301-N': paintXzqtBackwall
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
    fitFillText(ctx, 'newsplus', w * 0.5, h * 0.40, w - 44);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 18px "Montserrat", sans-serif';
    fitFillText(ctx, 'CINEMA SNACKS • POPCORN • BEVERAGES • EK5', w * 0.5, h * 0.76, w - 44);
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
    fitFillText(ctx, 'GSC e-TICKETING', w * 0.5, h * 0.38, w - 36);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 17px "Montserrat", sans-serif';
    fitFillText(ctx, 'BIG 4K  •  4DX  •  SCREENX  •  PLAY PARK', w * 0.5, h * 0.74, w - 36);
    return true;
  }
};
