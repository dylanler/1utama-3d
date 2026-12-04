// ============================================================================
// POV-13 AAA HERO BUILDER — Old Wing G Centre Court, Brushed-Chrome Terracotta
// 'CENTRE COURT' Column, Wide Red-Fascia 'COTTON ON' Anchor Portal,
// Sloped Crimson 'ANTA SUPERSTORE' Escalator + Glowing LED Apparel Bay,
// Travertine Foreground Red Perimeter Hairline & White Recessed Cove Ceiling
//
// Locked Camera: floor 1 (G, y=6.0), pos (-66.0, 7.68, -7.2), yaw 0.273, pitch 0.01
// ============================================================================

export const externalShowcaseLots = ['G108-G109', 'G106B'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    srgb = true,
    wrapS = THREE.ClampToEdgeWrapping,
    wrapT = THREE.ClampToEdgeWrapping,
    repeatX = 1,
    repeatY = 1
  } = opts;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = wrapS;
  tex.wrapT = wrapT;
  if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function fillFitText(ctx, text, x, y, maxW, fontSize, weight, family) {
  let fs = fontSize;
  ctx.font = `${weight} ${fs}px ${family}`;
  const m = ctx.measureText(text);
  if (m.width > maxW && m.width > 0) {
    fs = Math.max(10, Math.floor(fs * (maxW / m.width)));
    ctx.font = `${weight} ${fs}px ${family}`;
  }
  ctx.fillText(text, x, y);
}

// ============================================================================
// HIGH-RESOLUTION METRIC-CALIBRATED CANVAS2D TEXTURES (512x512 — 1024x1024)
// ============================================================================

// 1. Brushed Stainless-Steel Chrome Cylinder Maps (albedo + roughness)
function createBrushedChromeMaps(THREE) {
  const map = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.00, '#9aa2ac');
    g.addColorStop(0.14, '#dde3ea');
    g.addColorStop(0.26, '#818994');
    g.addColorStop(0.40, '#f5f8fc');
    g.addColorStop(0.50, '#bcc4ce');
    g.addColorStop(0.62, '#eff3f8');
    g.addColorStop(0.76, '#7a828d');
    g.addColorStop(0.88, '#d6dde4');
    g.addColorStop(1.00, '#9aa2ac');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Vertical ambient bounce (cool daylight ceiling top, warm travertine bounce bottom)
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(226,236,248,0.24)');
    vg.addColorStop(0.28, 'rgba(255,255,255,0.06)');
    vg.addColorStop(0.75, 'rgba(182,174,164,0.06)');
    vg.addColorStop(1.0, 'rgba(214,196,168,0.24)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Fine circumferential brushed stainless micro-grain
    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + (((y * 37) % 13) / 13) * 0.045;
      ctx.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${a})` : `rgba(38,44,52,${a})`;
      ctx.fillRect(0, y, w, 1);
    }

    // Crisp architectural vertical sheet-metal panel join seams
    for (const sx of [Math.round(w * 0.25), Math.round(w * 0.75)]) {
      ctx.fillStyle = 'rgba(32,38,46,0.45)';
      ctx.fillRect(sx, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(sx + 2, 0, 1, h);
    }
  }, { srgb: true, wrapS: THREE.RepeatWrapping });

  const roughnessMap = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    ctx.fillStyle = 'rgb(42,42,42)';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      const v = 34 + ((y * 19) % 24);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, w, 2);
    }
  }, { srgb: false, wrapS: THREE.RepeatWrapping });

  return { map, roughnessMap };
}

// 2. Exact Old Wing Terracotta 'CENTRE COURT' Column Wrap (1024x1024, 1:1 World-Metric Calibrated!)
//    Mapped onto cylinder r = 0.678m (circ = 4.260m), h = 2.68m:
//    pxPerM_X = 1024 / 4.260 = 240.38 px/m | pxPerM_Y = 1024 / 2.68 = 382.09 px/m
//    Applying exact aspect ratio (pxPerM_X / pxPerM_Y = 0.6291) guarantees true 45° diamonds,
//    true circular Centre Court emblem disc, and distortion-free 'CENTRE / COURT' typography!
function createCentreCourtWrapTexture(THREE, wrapR, wrapH) {
  const circ = 2 * Math.PI * wrapR; // 4.260m
  return makeCanvasTex(THREE, 1024, 1024, (ctx, w, h) => {
    const pxX = w / circ; // 240.38 px/m
    const pxY = h / wrapH; // 382.09 px/m
    const aspectX = pxX / pxY; // 0.6291

    // Rich burnt terracotta vinyl base
    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, '#c43e1f');
    baseGrad.addColorStop(0.5, '#ba361a');
    baseGrad.addColorStop(1.0, '#ad3117');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle matte architectural vinyl micro-grain
    for (let i = 0; i < 640; i++) {
      const gx = (i * 197) % w;
      const gy = (i * 353) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,235,220,0.032)' : 'rgba(60,12,4,0.038)';
      ctx.fillRect(gx, gy, 3, 2);
    }

    // 4-row true 45° diagonal diamond red/white checker collars top & bottom!
    // 48 seamless horizontal diamond columns around 4.26m -> diamond world width = 0.08875m (true square!)
    const cols = 48;
    const diamondM = circ / cols; // 0.08875m
    const dW = w / cols; // 21.333px
    const dH = diamondM * pxY; // 33.91px (true 45° diamond in 3D!)
    const rows = 4;
    const bandH = rows * dH; // 135.6px = 0.355m

    const drawDiamondCollar = (yStart) => {
      ctx.fillStyle = '#ba361a';
      ctx.fillRect(0, yStart, w, bandH);
      ctx.fillStyle = '#f8f5ef';
      const halfW = dW * 0.5;
      const halfH = dH * 0.5;
      for (let r = 0; r < rows; r++) {
        const cy = yStart + (r + 0.5) * dH;
        const xShift = (r % 2) * halfW;
        for (let c = -1; c <= cols; c++) {
          const cx = c * dW + xShift;
          ctx.beginPath();
          ctx.moveTo(cx, cy - halfH);
          ctx.lineTo(cx + halfW, cy);
          ctx.lineTo(cx, cy + halfH);
          ctx.lineTo(cx - halfW, cy);
          ctx.closePath();
          ctx.fill();
        }
      }
    };
    drawDiamondCollar(0);
    drawDiamondCollar(h - bandH);

    // Metric-exact white vertical-bar-and-circle Centre Court emblem + 2-line 'CENTRE / COURT'
    const drawEmblemAndTitle = (cx) => {
      // Emblem centered at y = 442 (world y = 7.82m -> sy = 52.6%!)
      const embCY = 442;
      ctx.save();
      ctx.translate(cx, embCY);
      ctx.scale(aspectX, 1.0); // Now 1px horizontally == 1px vertically in real world meters!

      // 10 crisp vertical white bars split across a narrow horizontal center gap,
      // framing a crisp circular terracotta cutout + solid white central circle!
      const barCount = 10;
      const barW = 18;
      const barGap = 13;
      const step = barW + barGap; // 31px
      const totalW = (barCount - 1) * step + barW; // 297px (~0.78m? Let's make 0.54m -> scale 0.72!)
      const s = 0.74;
      const bW = barW * s;
      const bStep = step * s;
      const bTotW = totalW * s; // 220px -> 0.57m world width!
      const startX = -bTotW * 0.5;
      const halfTall = 96; // 192px -> 0.50m world height!
      const midGapHalf = 9;
      const cutoutR = 45;
      const discR = 27;

      ctx.fillStyle = '#faf8f4';
      for (let i = 0; i < barCount; i++) {
        const bx = startX + i * bStep;
        const barCX = bx + bW * 0.5;
        const dxCenter = Math.abs(barCX);

        let upperBot = -midGapHalf;
        let lowerTop = midGapHalf;
        if (dxCenter < cutoutR) {
          const arcY = Math.sqrt(Math.max(0, cutoutR * cutoutR - dxCenter * dxCenter));
          upperBot = Math.min(upperBot, -arcY);
          lowerTop = Math.max(lowerTop, arcY);
        }
        const upperH = upperBot - (-halfTall);
        if (upperH > 4) ctx.fillRect(bx, -halfTall, bW, upperH);
        const lowerH = halfTall - lowerTop;
        if (lowerH > 4) ctx.fillRect(bx, lowerTop, bW, lowerH);
      }

      // Clean circular terracotta ring cutout + solid white circle in exact center
      ctx.strokeStyle = '#ba361a';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, discR + 9, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#faf8f4';
      ctx.beginPath();
      ctx.arc(0, 0, discR, 0, Math.PI * 2);
      ctx.fill();

      // 2-line crisp white 'CENTRE' / 'COURT' text directly underneath emblem
      ctx.fillStyle = '#faf8f4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 72px "Montserrat", "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
      ctx.fillText('CENTRE', 0, 178);
      ctx.fillText('COURT', 0, 250);
      ctx.restore();
    };

    // Primary hero face at u = 0.50 (dead-square toward POV-13 camera!) + back face at seam u = 0/1
    drawEmblemAndTitle(w * 0.5);
    drawEmblemAndTitle(0);
    drawEmblemAndTitle(w);
  }, { srgb: true, wrapS: THREE.RepeatWrapping });
}

// 3. Wide Bright Red-Fascia 'COTTON ON' Sign Maps (1024x256, 1:1 World-Metric Calibrated!)
//    Mapped onto 12.6m x 1.08m fascia: pxPerM_X = 81.27, pxPerM_Y = 237.04 -> aspectX = 0.343
function createCottonOnFasciaMaps(THREE, fasciaW, fasciaH) {
  // Logo center at world x = -71.6 on x = -79.4..-66.8 -> u = 7.8 / 12.6 = 0.619
  const logoU = 0.619;
  const aspectX = (1024 / fasciaW) / (256 / fasciaH); // 0.343

  const drawLogo = (ctx, w, h, isEmissive) => {
    const lx = w * logoU;
    const ly = h * 0.54;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.scale(aspectX * 0.90, 1.0); // True condensed Cotton On proportion (~2.6m wide x 0.56m tall!)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 138px "Impact", "Arial Narrow", "Montserrat", sans-serif';
    if (isEmissive) {
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffffff';
      ctx.fillText('COTTON ON', 0, 0);
    } else {
      ctx.fillStyle = 'rgba(65,6,6,0.45)';
      ctx.fillText('COTTON ON', 6, 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('COTTON ON', 0, 0);
    }
    ctx.restore();
  };

  const map = makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#b51c1c');
    g.addColorStop(0.18, '#c82323');
    g.addColorStop(0.84, '#c12020');
    g.addColorStop(1.0, '#9c1717');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical composite aluminum fascia panel seams
    ctx.fillStyle = 'rgba(72,8,8,0.22)';
    for (const px of [180, 390, 820]) ctx.fillRect(px, 0, 2, h);

    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillStyle = 'rgba(255,215,215,0.14)';
    ctx.fillRect(0, h - 8, w, 4);

    drawLogo(ctx, w, h, false);
  }, { srgb: true });

  const emissiveMap = makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#220404';
    ctx.fillRect(0, 0, w, h);
    drawLogo(ctx, w, h, true);
  }, { srgb: false });

  return { map, emissiveMap };
}

// 4. Cotton On Deep Sunlit Rear Denim Lab & Apparel Wall (1024x512)
function createCottonOnBackwallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fbf6eb');
    bg.addColorStop(0.55, '#f2e8d6');
    bg.addColorStop(1.0, '#e2d4be');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Warm overhead track-light scallops washing down the ivory boutique wall
    for (let sx = 80; sx < w; sx += 160) {
      const sg = ctx.createRadialGradient(sx, 50, 8, sx, 120, 125);
      sg.addColorStop(0, 'rgba(255,248,225,0.58)');
      sg.addColorStop(1, 'rgba(255,248,225,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - 125, 0, 250, 260);
    }

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, w, 58);
    ctx.fillStyle = '#c42222';
    ctx.fillRect(0, 56, w, 6);
    ctx.save();
    ctx.translate(w * 0.5, 30);
    ctx.scale(0.62, 1.0);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'COTTON ON   •   EVERYDAY TEES   •   DENIM LAB   •   NEW SEASON', 0, 0, 1380, 26, '800', '"Montserrat", Arial, sans-serif');
    ctx.restore();

    const shirtPal = ['#f8fafc', '#1e293b', '#475569', '#d6c7b2', '#526052', '#94a3b8', '#27272a', '#e8dfd1', '#2c4268'];
    for (const bx of [26, 686]) {
      ctx.fillStyle = '#f8f4ec';
      ctx.fillRect(bx, 78, 312, 348);
      ctx.strokeStyle = '#d4c6b0';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 78, 312, 348);

      ctx.fillStyle = '#cba477';
      ctx.fillRect(bx + 12, 134, 288, 12);
      for (let st = 0; st < 4; st++) {
        for (let f = 0; f < 4; f++) {
          ctx.fillStyle = shirtPal[(st * 2 + f + (bx > 500 ? 2 : 0)) % shirtPal.length];
          ctx.fillRect(bx + 24 + st * 68, 124 - f * 9, 54, 8);
        }
      }

      for (const ry of [176, 302]) {
        ctx.fillStyle = '#3f3f46';
        ctx.fillRect(bx + 14, ry, 284, 5);
        for (let g = 0; g < 11; g++) {
          const gx = bx + 20 + g * 25;
          const gh = 92 + (g % 3) * 8;
          ctx.fillStyle = shirtPal[(g + (ry > 200 ? 4 : 0) + (bx > 500 ? 3 : 0)) % shirtPal.length];
          ctx.fillRect(gx, ry + 8, 20, gh);
          ctx.fillStyle = 'rgba(0,0,0,0.10)';
          ctx.fillRect(gx + 15, ry + 8, 5, gh);
        }
      }
    }

    // Center Cotton On DENIM WALL cubbies
    ctx.fillStyle = '#eef2f6';
    ctx.fillRect(356, 78, 312, 348);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(356, 78, 312, 42);
    ctx.save();
    ctx.translate(512, 100);
    ctx.scale(0.65, 1.0);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'THE DENIM WALL  •  STRAIGHT • WIDE • BAGGY', 0, 0, 440, 20, '800', '"Montserrat", Arial, sans-serif');
    ctx.restore();

    const denimPal = ['#1e3a8a', '#2563eb', '#3b5b92', '#1e293b', '#64748b', '#93c5fd', '#27364f'];
    for (let r = 0; r < 4; r++) {
      const sy = 186 + r * 60;
      ctx.fillStyle = '#c8aa82';
      ctx.fillRect(366, sy, 292, 8);
      for (let c = 0; c < 5; c++) {
        const dx = 372 + c * 57;
        for (let f = 0; f < 4; f++) {
          ctx.fillStyle = denimPal[(r + c * 2 + f) % denimPal.length];
          ctx.fillRect(dx, sy - 9 - f * 9, 48, 8);
        }
      }
    }

    ctx.fillStyle = '#d9cbb6';
    ctx.fillRect(0, 428, w, 84);
  }, { srgb: true });
}

// 5. Cotton On Interior Pier Lookbook Poster (256x512 on 0.56m x 1.12m -> exact 1:1!)
function createCottonOnPosterTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f8f2e6');
    bg.addColorStop(0.65, '#eadbc6');
    bg.addColorStop(1.0, '#d8c3a8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#c42222';
    ctx.fillRect(0, 0, w, 66);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 32px "Impact", "Montserrat", sans-serif';
    ctx.fillText('COTTON ON', w * 0.5, 34);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(22, 88, w - 44, 280);
    ctx.strokeStyle = '#d4c5b0';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 88, w - 44, 280);

    // Shaded denim overshirt editorial graphic
    ctx.fillStyle = '#2c4268';
    ctx.beginPath();
    ctx.moveTo(94, 134);
    ctx.lineTo(162, 134);
    ctx.lineTo(196, 174);
    ctx.lineTo(174, 200);
    ctx.lineTo(160, 184);
    ctx.lineTo(160, 306);
    ctx.lineTo(96, 306);
    ctx.lineTo(96, 184);
    ctx.lineTo(82, 200);
    ctx.lineTo(60, 174);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(108, 144, 11, 152);
    ctx.fillRect(140, 150, 8, 146);
    ctx.fillStyle = '#f8f5ef';
    ctx.beginPath();
    ctx.arc(128, 136, 15, 0, Math.PI);
    ctx.fill();

    ctx.fillStyle = '#18181b';
    ctx.font = '800 22px "Montserrat", Arial, sans-serif';
    ctx.fillText('NEW ESSENTIALS', w * 0.5, 412);
    ctx.fillStyle = '#c42222';
    ctx.font = '800 18px "Montserrat", Arial, sans-serif';
    ctx.fillText('2 FOR RM99', w * 0.5, 448);
    ctx.fillStyle = '#52525b';
    ctx.font = '600 13px "Montserrat", Arial, sans-serif';
    ctx.fillText('TEEs • DENIM • EVERYDAY', w * 0.5, 480);
  }, { srgb: true });
}

// 6. Sloped Crimson 'ANTA SUPERSTORE' Escalator Side Wrap (1024x256, 1:1 World-Metric Calibrated!)
//    Mapped onto 8.72m x 0.94m sloped skirt: aspectX = (1024/8.72) / (256/0.94) = 0.431
function createAntaWrapTexture(THREE, panelLen, panelH) {
  const aspectX = (1024 / panelLen) / (256 / panelH); // ~0.431
  return makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, '#a3161c');
    g.addColorStop(0.35, '#c41e25');
    g.addColorStop(0.75, '#b61920');
    g.addColorStop(1.0, '#961318');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Crisp white architectural upper & lower border stripes flanking crimson band
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillRect(0, h - 30, w, 30);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 34, w, 5);
    ctx.fillRect(0, h - 35, w, 5);

    // Dynamic subtle diagonal speed stripes
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let sx = 40; sx < w; sx += 110) {
      ctx.beginPath();
      ctx.moveTo(sx, h - 35);
      ctx.lineTo(sx + 34, 39);
      ctx.lineTo(sx + 52, 39);
      ctx.lineTo(sx + 18, h - 35);
      ctx.closePath();
      ctx.fill();
    }

    // Metric-exact ANTA swoosh + crisp 'ANTA SUPERSTORE' centered nicely on the visible mid-upper slope (u=0.48)
    ctx.save();
    ctx.translate(w * 0.48, h * 0.51);
    ctx.scale(aspectX, 1.0);

    // Iconic ANTA sweeping white arch-swoosh mark (left of wordmark)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-620, 44);
    ctx.quadraticCurveTo(-552, -56, -482, 32);
    ctx.lineTo(-512, 44);
    ctx.quadraticCurveTo(-552, -14, -592, 44);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-572, 20);
    ctx.lineTo(-504, 2);
    ctx.lineTo(-512, 16);
    ctx.lineTo(-568, 34);
    ctx.closePath();
    ctx.fill();

    // Bold crisp italic white 'ANTA SUPERSTORE' wordmark
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'ANTA SUPERSTORE', -454, -4, 1080, 96, 'italic 900', '"Montserrat", "Segoe UI", Arial, sans-serif');

    ctx.fillStyle = '#fde8e8';
    ctx.font = '700 28px "Montserrat", Arial, sans-serif';
    ctx.fillText('KEEP MOVING  •  OLD WING 1F', -446, 62);
    ctx.restore();
  }, { srgb: true });
}

// 7. Glowing Backlit LED Apparel Lookbook Screen Behind Escalator (1024x512 albedo + emissive)
function createBacklitLedApparelMaps(THREE) {
  const paintScreen = (ctx, w, h, isEmissive) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, isEmissive ? '#dff0ff' : '#eef6ff');
    bg.addColorStop(0.5, isEmissive ? '#cde7ff' : '#e2f0fe');
    bg.addColorStop(1.0, isEmissive ? '#b8dcf9' : '#d2e7fb');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const panels = [
      { x: 18, w: 318, bgTop: '#e8f3ff', bgBot: '#cfe4fa', shirt: '#3b82f6', accent: '#1d4ed8', pants: '#1e293b', label: 'SPRING DROP' },
      { x: 352, w: 320, bgTop: '#f0f7ff', bgBot: '#d9ecfc', shirt: '#f472b6', accent: '#60a5fa', pants: '#334155', label: 'EVERYDAY STYLE' },
      { x: 688, w: 318, bgTop: '#e6f2fe', bgBot: '#c7e0f7', shirt: '#38bdf8', accent: '#0f172a', pants: '#475569', label: 'NEW ARRIVALS' }
    ];

    for (const p of panels) {
      const pg = ctx.createLinearGradient(0, 18, 0, h - 18);
      pg.addColorStop(0, p.bgTop);
      pg.addColorStop(1, p.bgBot);
      ctx.fillStyle = pg;
      ctx.fillRect(p.x, 18, p.w, h - 36);

      const cx = p.x + p.w * 0.5;
      const rad = ctx.createRadialGradient(cx, h * 0.52, 20, cx, h * 0.52, 160);
      rad.addColorStop(0, 'rgba(255,255,255,0.86)');
      rad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rad;
      ctx.fillRect(p.x, 18, p.w, h - 36);

      // Metric-adjusted outfit proportions (6.4m x 2.12m -> scaleX 0.68 keeps shirts athletic & crisp!)
      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(0.68, 1.0);

      ctx.fillStyle = 'rgba(30,58,95,0.14)';
      ctx.beginPath();
      ctx.ellipse(0, 444, 82, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.pants;
      ctx.fillRect(-48, 286, 42, 142);
      ctx.fillRect(6, 286, 42, 142);
      ctx.fillRect(-48, 274, 96, 24);

      ctx.fillStyle = p.shirt;
      ctx.beginPath();
      ctx.moveTo(-56, 126);
      ctx.lineTo(56, 126);
      ctx.lineTo(106, 178);
      ctx.lineTo(74, 214);
      ctx.lineTo(54, 190);
      ctx.lineTo(54, 290);
      ctx.lineTo(-54, 290);
      ctx.lineTo(-54, 190);
      ctx.lineTo(-74, 214);
      ctx.lineTo(-106, 178);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 128, 22, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(-34, 152, 15, 124);
      ctx.fillStyle = p.accent;
      ctx.fillRect(-30, 196, 60, 15);

      ctx.fillStyle = '#1e3a5f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 26px "Montserrat", Arial, sans-serif';
      ctx.fillText(p.label, 0, 66);
      ctx.restore();
    }

    ctx.fillStyle = isEmissive ? '#182433' : '#1e293b';
    ctx.fillRect(336, 0, 16, h);
    ctx.fillRect(672, 0, 16, h);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
  };

  const map = makeCanvasTex(THREE, 1024, 512, (c, w, h) => paintScreen(c, w, h, false), { srgb: true });
  const emissiveMap = makeCanvasTex(THREE, 1024, 512, (c, w, h) => paintScreen(c, w, h, true), { srgb: false });
  return { map, emissiveMap };
}

// 8. Yellow-and-Black Malaysian Escalator Safety Caution Decal (256x256)
function createEscalatorCautionTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.fillStyle = '#dc2626';
    ctx.fillRect(14, 14, w - 28, 44);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 22px Arial, sans-serif';
    ctx.fillText('AWAS • CAUTION', w * 0.5, 36);

    const icons = [[76, 114, 'HOLD'], [180, 114, 'STEP'], [76, 194, 'CHILD'], [180, 194, 'NO CART']];
    for (const [ix, iy, lbl] of icons) {
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(ix, iy, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 13px Arial, sans-serif';
      ctx.fillText(lbl, ix, iy + 1);
    }
  }, { srgb: true });
}

// 9. Ribbed Brushed-Aluminum Escalator Step Tread Texture (256x256)
function createEscalatorTreadTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#525862';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 12) {
      ctx.fillStyle = '#8b939e';
      ctx.fillRect(x, 0, 6, h);
      ctx.fillStyle = '#2b3038';
      ctx.fillRect(x + 6, 0, 6, h);
    }
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);
  }, { srgb: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
}

// 10. Corridor Ceiling Frosted Recessed Light Trough (256x512)
function createFrostedTroughTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#d8e0e8');
    bg.addColorStop(0.18, '#f5f8fc');
    bg.addColorStop(0.50, '#ffffff');
    bg.addColorStop(0.82, '#f5f8fc');
    bg.addColorStop(1.0, '#d8e0e8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const tx of [w * 0.34, w * 0.66]) {
      const tg = ctx.createLinearGradient(tx - 32, 0, tx + 32, 0);
      tg.addColorStop(0, 'rgba(255,255,255,0)');
      tg.addColorStop(0.5, 'rgba(255,255,255,0.65)');
      tg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = tg;
      ctx.fillRect(tx - 32, 16, 64, h - 32);
    }
    ctx.strokeStyle = '#c2ccd8';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  }, { srgb: true });
}

// 11. Recessed Stainless Louvered Ceiling AC Vent Grille (256x256)
function createVentGrilleTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e5e9ef';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2d333d';
    ctx.fillRect(14, 14, w - 28, h - 28);
    for (let y = 22; y < h - 22; y += 16) {
      ctx.fillStyle = '#cfd6df';
      ctx.fillRect(18, y, w - 36, 7);
      ctx.fillStyle = '#8d97a4';
      ctx.fillRect(18, y + 7, w - 36, 3);
    }
    ctx.strokeStyle = '#b9c2ce';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
  }, { srgb: true });
}

// 12. Travertine Tactile Guide Paving Strip (256x512)
function createTravertineTactileTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#dfd2bc';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const rx = 24 + i * 56;
      ctx.fillStyle = '#ebe0cd';
      ctx.fillRect(rx, 8, 28, h - 16);
      ctx.fillStyle = '#c4b397';
      ctx.fillRect(rx + 28, 8, 6, h - 16);
      ctx.fillStyle = '#f3eadb';
      ctx.fillRect(rx, 8, 4, h - 16);
    }
    ctx.fillStyle = '#bba88a';
    ctx.fillRect(0, h - 5, w, 5);
  }, { srgb: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, repeatX: 1, repeatY: 16 });
}

// 13. Mid-Right Cool-White & Cobalt-Blue Adjacent Boutique Sign (512x128)
function createRightBoutiqueFasciaTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#eef5ff');
    bg.addColorStop(0.5, '#ffffff');
    bg.addColorStop(1, '#dce9fa');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#1e3a8a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 34px "Montserrat", Arial, sans-serif';
    ctx.fillText('STYLE  &  BEAUTY', w * 0.5, h * 0.48);
  }, { srgb: true });
}

// 14. Left Concierge/Directory Pedestal Illuminated Emblem (256x512, metric-exact circular badge!)
function createLeftPedestalTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#252930';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#383e48';
    ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#1b1f25';
    ctx.fillRect(18, 18, w - 36, h - 36);

    // Glowing circular mall badge at top-center (metric aspect 0.68/1.88 vs 256/512 -> scaleX = 1.38!)
    ctx.save();
    ctx.translate(w * 0.5, 134);
    ctx.scale(1.38, 1.0);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 34px "Montserrat", Arial, sans-serif';
    ctx.fillText('1U', 0, 2);
    ctx.restore();

    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 18px Arial, sans-serif';
    ctx.fillText('OLD WING  •  G', w * 0.5, 224);
    for (let r = 0; r < 4; r++) {
      ctx.fillStyle = r % 2 === 0 ? '#2b323d' : '#232933';
      ctx.fillRect(32, 260 + r * 46, w - 64, 34);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(46, 274 + r * 46, 98, 6);
    }
  }, { srgb: true });
}

// 15. Soft Grounded Contact Shadow Disc (128x128)
function createSoftShadowTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(18, 16, 14, 0.44)');
    g.addColorStop(0.55, 'rgba(18, 16, 14, 0.20)');
    g.addColorStop(1.0, 'rgba(18, 16, 14, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: true });
}

// ============================================================================
// MAIN BUILD ENTRYPOINT
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // ==========================================================================
  // SHARED CALIBRATED STANDARD PBR MATERIALS
  // ==========================================================================
  const chromeMaps = createBrushedChromeMaps(THREE);
  const brushedChromeColMat = new THREE.MeshStandardMaterial({
    color: '#eef2f7',
    map: chromeMaps.map,
    roughnessMap: chromeMaps.roughnessMap,
    roughness: 0.17,
    metalness: 0.88,
    envMapIntensity: 1.42
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d2d8e0',
    roughness: 0.22,
    metalness: 0.84,
    envMapIntensity: 1.15
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#181b21',
    roughness: 0.34,
    metalness: 0.52
  });
  const handrailRubberMat = new THREE.MeshStandardMaterial({
    color: '#111317',
    roughness: 0.28,
    metalness: 0.14
  });
  const escalatorGlassMat = new THREE.MeshStandardMaterial({
    color: '#d8e8f8',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const whiteCeilMat = new THREE.MeshStandardMaterial({
    color: '#f5f7fb',
    emissive: '#dce4ef',
    emissiveIntensity: 0.14,
    roughness: 0.58,
    metalness: 0.02
  });
  const crispWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f7f8fa',
    roughness: 0.36,
    metalness: 0.04
  });
  const warmCreamWallMat = new THREE.MeshStandardMaterial({
    color: '#f5efe3',
    emissive: '#ede0ca',
    emissiveIntensity: 0.16,
    roughness: 0.54,
    metalness: 0.02
  });
  const warmCreamFloorMat = new THREE.MeshStandardMaterial({
    color: '#efe4d0',
    roughness: 0.26,
    metalness: 0.04,
    envMapIntensity: 0.72
  });
  const lightOakMat = new THREE.MeshStandardMaterial({
    color: '#cca678',
    roughness: 0.48,
    metalness: 0.04
  });
  const cottonRedMat = new THREE.MeshStandardMaterial({
    color: '#c22020',
    roughness: 0.34,
    metalness: 0.08
  });
  const warmIntPillarMat = new THREE.MeshStandardMaterial({
    color: '#d1cfc9',
    roughness: 0.42,
    metalness: 0.05
  });
  const terracottaHairlineMat = new THREE.MeshStandardMaterial({
    color: '#b83226',
    roughness: 0.26,
    metalness: 0.06
  });
  const cobaltFeatureMat = new THREE.MeshStandardMaterial({
    color: '#163b8c',
    emissive: '#102c6e',
    emissiveIntensity: 0.28,
    roughness: 0.32,
    metalness: 0.10
  });
  const crateTaupeMat = new THREE.MeshStandardMaterial({
    color: '#8f7d69',
    roughness: 0.78,
    metalness: 0.02
  });
  const pureWhiteLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#ffffff',
    emissiveIntensity: 1.62,
    roughness: 0.18
  });
  const warmDownlightLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbf2',
    emissive: '#fff4dc',
    emissiveIntensity: 1.50,
    roughness: 0.20
  });
  const warmIntLightMat = new THREE.MeshStandardMaterial({
    color: '#fff8ea',
    emissive: '#ffefd0',
    emissiveIntensity: 1.32,
    roughness: 0.22
  });
  const coolBlueWhiteGlowMat = new THREE.MeshStandardMaterial({
    color: '#f2f7ff',
    emissive: '#dbeafe',
    emissiveIntensity: 1.24,
    roughness: 0.22
  });
  const shadowTex = createSoftShadowTexture(THREE);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false
  });
  const shadowPlaneGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(x, z, w, d) {
    const s = new THREE.Mesh(shadowPlaneGeo, contactShadowMat);
    s.scale.set(w, d, 1);
    s.rotation.set(-Math.PI / 2, 0, 0);
    s.position.set(x, floorY + 0.027, z);
    s.renderOrder = 4;
    group.add(s);
  }

  // ==========================================================================
  // 1. HERO NEAR-RIGHT BRUSHED-CHROME 'CENTRE COURT' COLUMN (-65.0, -11.3)
  // ==========================================================================
  {
    const colX = -65.0;
    const colZ = -11.3;
    const shaftR = 0.668;
    const wrapR = 0.678;
    const shaftH = 4.90; // floorY (6.00) -> ceiling soffit (10.90)
    const wrapH = 2.68; // y = 6.30 .. 8.98
    // Rotate so CylinderGeometry u=0.5 (local -Z) points straight toward camera (-66.0, -7.2)
    const colRotY = Math.PI + Math.atan2(-66.0 - colX, -7.2 - colZ);

    // Full-height gleaming brushed stainless-steel cylindrical shaft
    const chromeShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(shaftR, shaftR, shaftH, 32, 1, false),
      brushedChromeColMat
    );
    chromeShaft.position.set(colX, floorY + shaftH * 0.5, colZ);
    chromeShaft.rotation.set(0, colRotY, 0);
    group.add(chromeShaft);

    // Subtle 2.5cm dark recessed steel shadow-reveal at floor junction (ZERO dark floor smudge!)
    const floorReveal = new THREE.Mesh(
      new THREE.CylinderGeometry(shaftR + 0.004, shaftR + 0.006, 0.026, 28, 1, true),
      darkMetalMat
    );
    floorReveal.position.set(colX, floorY + 0.015, colZ);
    group.add(floorReveal);

    // Exact burnt-terracotta 'CENTRE / COURT' wrap w/ 4-row diagonal diamond checkers & emblem
    const wrapTex = createCentreCourtWrapTexture(THREE, wrapR, wrapH);
    const wrapMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.38,
      metalness: 0.04,
      envMapIntensity: 0.45
    });
    const wrapMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(wrapR, wrapR, wrapH, 32, 1, true),
      wrapMat
    );
    wrapMesh.position.set(colX, floorY + 0.30 + wrapH * 0.5, colZ);
    wrapMesh.rotation.set(0, colRotY, 0);
    group.add(wrapMesh);

    // Slim brushed-chrome edge trim bands at top & bottom borders of terracotta wrap
    const edgeRingGeo = new THREE.CylinderGeometry(wrapR + 0.004, wrapR + 0.004, 0.016, 28, 1, true);
    for (const ry of [floorY + 0.30, floorY + 2.98]) {
      const ring = new THREE.Mesh(edgeRingGeo, brushedSteelMat);
      ring.position.set(colX, ry, colZ);
      group.add(ring);
    }

    // Recessed dark shadow-gap collar where brushed chrome cylinder meets crisp white ceiling
    const ceilCollar = new THREE.Mesh(
      new THREE.TorusGeometry(shaftR + 0.035, 0.028, 6, 28),
      darkMetalMat
    );
    ceilCollar.rotation.set(Math.PI / 2, 0, 0);
    ceilCollar.position.set(colX, floorY + 4.86, colZ);
    group.add(ceilCollar);
  }

  // ==========================================================================
  // 2. FOREGROUND CRISP RED PERIMETER FLOOR HAIRLINE & TRAVERTINE TACTILE STRIP
  // ==========================================================================
  {
    const lineZ = -10.68;
    const westLen = 20.33; // x = -86.0 .. -65.67
    const hairlineW = new THREE.Mesh(
      new THREE.BoxGeometry(westLen, 0.004, 0.048),
      terracottaHairlineMat
    );
    hairlineW.position.set(-86.0 + westLen * 0.5, floorY + 0.028, lineZ);
    hairlineW.renderOrder = 3;
    group.add(hairlineW);

    const eastLen = 14.33; // x = -64.33 .. -50.0
    const hairlineE = new THREE.Mesh(
      new THREE.BoxGeometry(eastLen, 0.004, 0.048),
      terracottaHairlineMat
    );
    hairlineE.position.set(-64.33 + eastLen * 0.5, floorY + 0.028, lineZ);
    hairlineE.renderOrder = 3;
    group.add(hairlineE);

    const tactileTex = createTravertineTactileTexture(THREE);
    const tactileMat = new THREE.MeshStandardMaterial({
      map: tactileTex,
      roughness: 0.42,
      metalness: 0.02
    });
    const tactileStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.003, 7.2),
      tactileMat
    );
    tactileStrip.position.set(-69.5, floorY + 0.027, -13.1);
    tactileStrip.renderOrder = 3;
    group.add(tactileStrip);
  }

  // ==========================================================================
  // 3. DEAD-CENTER WIDE RED-FASCIA 'COTTON ON' ANCHOR PORTAL & DEEP BRIGHTLY
  //    LIT 3D APPAREL INTERIOR (x = -79.4 .. -66.8, z = -21.14 .. -25.60)
  // ==========================================================================
  {
    const portXMin = -79.4;
    const portXMax = -66.8;
    const portW = portXMax - portXMin; // 12.6m
    const portCX = (portXMin + portXMax) * 0.5; // -73.1
    const fasciaBotY = floorY + 3.56; // 9.56
    const fasciaH = 1.08; // 9.56 .. 10.64
    const fasciaMidY = fasciaBotY + fasciaH * 0.5; // 10.10

    const cottonMaps = createCottonOnFasciaMaps(THREE, portW, fasciaH);
    const cottonFaceMat = new THREE.MeshStandardMaterial({
      map: cottonMaps.map,
      emissive: '#ffffff',
      emissiveMap: cottonMaps.emissiveMap,
      emissiveIntensity: 1.50,
      roughness: 0.30,
      metalness: 0.06
    });
    const fasciaBox = new THREE.Mesh(
      new THREE.BoxGeometry(portW, fasciaH, 0.54),
      [cottonRedMat, cottonRedMat, cottonRedMat, darkMetalMat, cottonFaceMat, cottonRedMat]
    );
    fasciaBox.position.set(portCX, fasciaMidY, -21.41);
    group.add(fasciaBox);

    const fasciaLip = new THREE.Mesh(new THREE.BoxGeometry(portW + 0.04, 0.045, 0.14), darkMetalMat);
    fasciaLip.position.set(portCX, fasciaBotY - 0.015, -21.22);
    const entranceWash = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.4, 0.04, 0.12), warmIntLightMat);
    entranceWash.position.set(portCX, fasciaBotY - 0.02, -21.52);
    group.add(fasciaLip, entranceWash);

    const framePierGeo = new THREE.BoxGeometry(0.18, fasciaBotY - floorY, 0.46);
    for (const px of [portXMin + 0.09, portXMax - 0.09]) {
      const pier = new THREE.Mesh(framePierGeo, darkMetalMat);
      pier.position.set(px, floorY + (fasciaBotY - floorY) * 0.5, -21.55);
      group.add(pier);
    }

    // Deep brightly lit 3D Cotton On retail sales floor
    const intD = 3.92;
    const intCZ = -23.58;
    const intFloor = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.24, 0.05, intD), warmCreamFloorMat);
    intFloor.position.set(portCX, floorY + 0.026, intCZ);
    const intCeil = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.20, 0.08, intD), warmCreamWallMat);
    intCeil.position.set(portCX, fasciaBotY - 0.04, intCZ);
    group.add(intFloor, intCeil);

    const backTex = createCottonOnBackwallTexture(THREE);
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      emissive: '#fff6e4',
      emissiveMap: backTex,
      emissiveIntensity: 0.42,
      roughness: 0.42
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(portW - 0.30, fasciaBotY - floorY - 0.06), backMat);
    backWall.position.set(portCX, floorY + (fasciaBotY - floorY) * 0.5, -25.44);
    group.add(backWall);

    // Bright recessed warm-white ceiling troffers + black track spotlight rails
    const intLightGeo = new THREE.BoxGeometry(1.45, 0.04, 0.62);
    for (const lx of [-77.5, -74.3, -71.5, -68.6]) {
      for (const lz of [-22.55, -24.35]) {
        const panel = new THREE.Mesh(intLightGeo, warmIntLightMat);
        panel.position.set(lx, fasciaBotY - 0.09, lz);
        group.add(panel);
      }
    }
    const trackRailGeo = new THREE.BoxGeometry(portW - 0.8, 0.045, 0.06);
    const spotCanGeo = new THREE.CylinderGeometry(0.055, 0.068, 0.14, 8);
    for (const tz of [-22.10, -23.40]) {
      const rail = new THREE.Mesh(trackRailGeo, darkMetalMat);
      rail.position.set(portCX, fasciaBotY - 0.14, tz);
      group.add(rail);
      for (let sx = -78.2; sx <= -67.8; sx += 1.75) {
        const can = new THREE.Mesh(spotCanGeo, darkMetalMat);
        can.position.set(sx, fasciaBotY - 0.23, tz);
        can.rotation.set(0.32, 0, 0);
        group.add(can);
      }
    }

    // Warm-white interior feature pier wrapping demising wall at x = -75.86 w/ illuminated Cotton On poster
    const pierWrap = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, fasciaBotY - floorY - 0.04, 3.45),
      warmCreamWallMat
    );
    pierWrap.position.set(-75.86, floorY + (fasciaBotY - floorY) * 0.5, -23.72);
    const posterTex = createCottonOnPosterTexture(THREE);
    const posterMat = new THREE.MeshStandardMaterial({
      map: posterTex,
      emissive: '#ffffff',
      emissiveMap: posterTex,
      emissiveIntensity: 0.45,
      roughness: 0.24
    });
    const posterMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.12), posterMat);
    posterMesh.position.set(-75.86, floorY + 2.08, -21.98);
    group.add(pierWrap, posterMesh);

    // Signature round satin light-grey structural interior pillar dead-center under 'COTTON ON' (-71.0, -22.65)
    const intPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.43, 0.43, fasciaBotY - floorY - 0.04, 20),
      warmIntPillarMat
    );
    intPillar.position.set(-71.0, floorY + (fasciaBotY - floorY) * 0.5, -22.65);
    const intPillarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.14, 20),
      darkMetalMat
    );
    intPillarBase.position.set(-71.0, floorY + 0.09, -22.65);
    group.add(intPillar, intPillarBase);

    // 4 Elevated Sculpted Torso Display Mannequins on Tall Brushed-Steel Stems
    const outfitMats = [
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.80 }),
      new THREE.MeshStandardMaterial({ color: '#f1ede6', roughness: 0.74 }),
      new THREE.MeshStandardMaterial({ color: '#4f5d4e', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#2b4c7e', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#c4b59d', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.78 })
    ];
    const plinthGeo = new THREE.BoxGeometry(0.54, 0.72, 0.54);
    const stemGeo = new THREE.CylinderGeometry(0.024, 0.032, 0.92, 6);
    const torsoGeo = new THREE.BoxGeometry(0.46, 0.64, 0.22);
    const shoulderGeo = new THREE.BoxGeometry(0.58, 0.22, 0.20);
    const sleeveGeo = new THREE.BoxGeometry(0.14, 0.34, 0.16);
    const neckGeo = new THREE.CylinderGeometry(0.055, 0.062, 0.14, 6);

    const elevatedMannequins = [
      { x: -77.15, z: -22.50, matIdx: 0, rotY: 0.18 },
      { x: -74.55, z: -22.42, matIdx: 1, rotY: -0.06 },
      { x: -72.65, z: -22.52, matIdx: 2, rotY: -0.16 },
      { x: -68.90, z: -22.55, matIdx: 4, rotY: -0.22 }
    ];
    for (const m of elevatedMannequins) {
      const mg = new THREE.Group();
      mg.position.set(m.x, floorY + 0.05, m.z);
      mg.rotation.set(0, m.rotY, 0);

      const plinth = new THREE.Mesh(plinthGeo, crispWhiteMat);
      plinth.position.set(0, 0.36, 0);
      const stem = new THREE.Mesh(stemGeo, brushedSteelMat);
      stem.position.set(0, 1.18, 0);
      const oMat = outfitMats[m.matIdx];
      const torso = new THREE.Mesh(torsoGeo, oMat);
      torso.position.set(0, 1.88, 0);
      const sh = new THREE.Mesh(shoulderGeo, oMat);
      sh.position.set(0, 2.08, 0);
      const slL = new THREE.Mesh(sleeveGeo, oMat);
      slL.position.set(-0.29, 1.94, 0);
      slL.rotation.set(0, 0, 0.14);
      const slR = new THREE.Mesh(sleeveGeo, oMat);
      slR.position.set(0.29, 1.94, 0);
      slR.rotation.set(0, 0, -0.14);
      const neck = new THREE.Mesh(neckGeo, lightOakMat);
      neck.position.set(0, 2.24, 0);

      mg.add(plinth, stem, torso, sh, slL, slR, neck);
      group.add(mg);
    }

    // 5 Standing Steel & Light-Oak 3D Apparel Racks Loaded w/ Hanging Garments
    const rackPostGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.56, 6);
    const rackBarUnitGeo = new THREE.CylinderGeometry(0.020, 0.020, 1.0, 6);
    const rackFootGeo = new THREE.BoxGeometry(0.08, 0.04, 0.56);
    const garmentGeo = new THREE.BoxGeometry(0.075, 0.72, 0.42);
    const hangerHookGeo = new THREE.BoxGeometry(0.02, 0.09, 0.36);

    function addApparelRack(cx, cz, len, rotY, seed) {
      const rg = new THREE.Group();
      rg.position.set(cx, floorY + 0.05, cz);
      rg.rotation.set(0, rotY, 0);

      const bar = new THREE.Mesh(rackBarUnitGeo, darkMetalMat);
      bar.scale.set(1, len, 1);
      bar.rotation.set(0, 0, Math.PI / 2);
      bar.position.set(0, 1.54, 0);
      const lowShelf = new THREE.Mesh(new THREE.BoxGeometry(len, 0.04, 0.46), lightOakMat);
      lowShelf.position.set(0, 0.14, 0);
      rg.add(bar, lowShelf);

      for (const sx of [-len * 0.48, len * 0.48]) {
        const post = new THREE.Mesh(rackPostGeo, darkMetalMat);
        post.position.set(sx, 0.78, 0);
        const foot = new THREE.Mesh(rackFootGeo, darkMetalMat);
        foot.position.set(sx, 0.02, 0);
        rg.add(post, foot);
      }

      const count = Math.max(5, Math.floor((len - 0.24) / 0.18));
      for (let i = 0; i < count; i++) {
        const gx = -len * 0.42 + (i / Math.max(1, count - 1)) * (len * 0.84);
        const gMat = outfitMats[(seed + i * 3) % outfitMats.length];
        const gMesh = new THREE.Mesh(garmentGeo, gMat);
        const hScale = 0.88 + ((seed + i) % 3) * 0.10;
        gMesh.scale.set(1, hScale, 1);
        gMesh.position.set(gx, 1.44 - 0.36 * hScale, 0);
        const hook = new THREE.Mesh(hangerHookGeo, brushedSteelMat);
        hook.position.set(gx, 1.48, 0);
        rg.add(gMesh, hook);
      }
      group.add(rg);
    }

    addApparelRack(-78.15, -23.75, 1.75, 0.0, 1);
    addApparelRack(-74.20, -23.95, 2.05, 0.0, 4);
    addApparelRack(-71.85, -24.10, 1.95, 0.0, 2);
    addApparelRack(-68.25, -23.85, 1.85, 0.0, 6);
    addApparelRack(-76.80, -24.75, 1.60, Math.PI * 0.08, 3);

    // 3 Warm Light-Oak Nesting Merchandising Tables w/ Neatly Folded Denim & Tee Stacks
    const tblTopGeo = new THREE.BoxGeometry(1.56, 0.06, 0.86);
    const tblLegGeo = new THREE.BoxGeometry(0.055, 0.76, 0.055);
    const foldGeo = new THREE.BoxGeometry(0.30, 0.065, 0.26);
    const signCardGeo = new THREE.BoxGeometry(0.24, 0.32, 0.025);

    function addMerchTable(cx, cz, seed) {
      const tg = new THREE.Group();
      tg.position.set(cx, floorY + 0.05, cz);
      const top = new THREE.Mesh(tblTopGeo, lightOakMat);
      top.position.set(0, 0.78, 0);
      tg.add(top);
      for (const lx of [-0.70, 0.70]) {
        for (const lz of [-0.36, 0.36]) {
          const leg = new THREE.Mesh(tblLegGeo, darkMetalMat);
          leg.position.set(lx, 0.38, lz);
          tg.add(leg);
        }
      }
      for (let st = 0; st < 4; st++) {
        const sx = -0.54 + st * 0.36;
        const layers = 3 + ((seed + st) % 2);
        const fMat = outfitMats[(seed + st * 2) % outfitMats.length];
        for (let l = 0; l < layers; l++) {
          const fold = new THREE.Mesh(foldGeo, fMat);
          fold.position.set(sx, 0.84 + l * 0.068, (st % 2 === 0 ? -0.14 : 0.14));
          tg.add(fold);
        }
      }
      const holder = new THREE.Mesh(signCardGeo, crispWhiteMat);
      holder.position.set(0.56, 0.97, -0.24);
      tg.add(holder);
      group.add(tg);
    }

    addMerchTable(-77.55, -22.95, 2);
    addMerchTable(-73.40, -23.15, 5);
    addMerchTable(-69.10, -23.10, 1);
  }

  // ==========================================================================
  // 4. MID-RIGHT COOL-WHITE & COBALT-BLUE BOUTIQUE PORTAL RETURN (sx=59%..67%)
  // ==========================================================================
  {
    const rbXMin = -66.78;
    const rbXMax = -62.55;
    const rbW = rbXMax - rbXMin;
    const rbCX = (rbXMin + rbXMax) * 0.5;
    const rbTex = createRightBoutiqueFasciaTexture(THREE);
    const rbFasciaMat = new THREE.MeshStandardMaterial({
      map: rbTex,
      emissive: '#e8f1ff',
      emissiveMap: rbTex,
      emissiveIntensity: 0.95,
      roughness: 0.24
    });

    const rbFascia = new THREE.Mesh(
      new THREE.BoxGeometry(rbW, 1.08, 0.52),
      [crispWhiteMat, crispWhiteMat, crispWhiteMat, coolBlueWhiteGlowMat, rbFasciaMat, crispWhiteMat]
    );
    rbFascia.position.set(rbCX, floorY + 4.10, -21.42);
    group.add(rbFascia);

    const rbPier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.56, 0.56), coolBlueWhiteGlowMat);
    rbPier.position.set(rbXMin + 0.22, floorY + 1.78, -21.55);
    const cobaltCol = new THREE.Mesh(new THREE.BoxGeometry(0.68, 3.50, 0.55), cobaltFeatureMat);
    cobaltCol.position.set(-65.10, floorY + 1.75, -22.15);
    cobaltCol.rotation.set(0, 0.22, 0);
    group.add(rbPier, cobaltCol);
  }

  // ==========================================================================
  // 5. FAR-LEFT FORE/MIDGROUND SLOPED OLD WING 'ANTA SUPERSTORE' ESCALATOR
  //    + DARK CHARCOAL WINDOW-MULLIONED BAY & GLOWING BACKLIT LED APPAREL SCREEN
  // ==========================================================================
  {
    // 5A. Dark Matte-Charcoal Window-Mullioned Bay Behind Escalator (x = -88.4 .. -79.4, z = -21.22)
    const bayXMin = -88.4;
    const bayXMax = -79.4;
    const bayW = bayXMax - bayXMin;
    const bayCX = (bayXMin + bayXMax) * 0.5;
    const bayH = 4.64;

    const darkBayWall = new THREE.Mesh(new THREE.BoxGeometry(bayW, bayH, 0.36), darkMetalMat);
    darkBayWall.position.set(bayCX, floorY + bayH * 0.5, -21.34);
    group.add(darkBayWall);

    const mezGlassMat = new THREE.MeshStandardMaterial({
      color: '#3a342c',
      emissive: '#6e5e48',
      emissiveIntensity: 0.34,
      roughness: 0.24,
      metalness: 0.18
    });
    const mezPane = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.6, 0.96), mezGlassMat);
    mezPane.position.set(bayCX, floorY + 4.02, -21.14);
    group.add(mezPane);

    const mullionVGeo = new THREE.BoxGeometry(0.08, 1.06, 0.10);
    for (let mx = bayXMin + 0.5; mx <= bayXMax - 0.3; mx += 1.35) {
      const mv = new THREE.Mesh(mullionVGeo, darkMetalMat);
      mv.position.set(mx, floorY + 4.02, -21.11);
      group.add(mv);
    }
    const mullionHGeo = new THREE.BoxGeometry(bayW, 0.09, 0.12);
    for (const my of [floorY + 3.54, floorY + 4.02, floorY + 4.52]) {
      const mh = new THREE.Mesh(mullionHGeo, darkMetalMat);
      mh.position.set(bayCX, my, -21.10);
      group.add(mh);
    }

    // 5B. Glowing Backlit LED Apparel Lookbook Screen Nested Inside Dark Bay
    const ledMaps = createBacklitLedApparelMaps(THREE);
    const ledScreenMat = new THREE.MeshStandardMaterial({
      map: ledMaps.map,
      emissive: '#ffffff',
      emissiveMap: ledMaps.emissiveMap,
      emissiveIntensity: 1.38,
      roughness: 0.16,
      metalness: 0.08
    });
    const ledW = 6.40;
    const ledH = 2.12;
    const ledCX = -83.00;
    const ledCY = floorY + 2.48;
    const ledBezel = new THREE.Mesh(new THREE.BoxGeometry(ledW + 0.18, ledH + 0.16, 0.14), darkMetalMat);
    ledBezel.position.set(ledCX, ledCY, -21.12);
    const ledFace = new THREE.Mesh(new THREE.PlaneGeometry(ledW, ledH), ledScreenMat);
    ledFace.position.set(ledCX, ledCY, -21.04);
    group.add(ledBezel, ledFace);

    // 5C. Sloped 3D Old Wing Escalator Clad in Crimson 'ANTA SUPERSTORE' Side Wrap
    const escZ = -15.40;
    const escW = 1.64;
    const halfEscW = escW * 0.5;
    const xTop = -82.40;
    const yTop = floorY + 4.45; // 10.45
    const xToe = -74.80;
    const yToe = floorY + 0.38; // 6.38
    const dx = xToe - xTop; // 7.60m
    const dy = yTop - yToe; // 4.07m
    const slopeLen = Math.hypot(dx, dy); // 8.62m
    const slopeAng = Math.atan2(dy, dx); // 0.4917 rad (28.2°)
    const midX = (xTop + xToe) * 0.5;
    const midY = (yTop + yToe) * 0.5;

    const trussCore = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.88, escW - 0.06), darkMetalMat);
    trussCore.position.set(midX, midY - 0.16, escZ);
    trussCore.rotation.set(0, 0, -slopeAng);
    const trussSoffit = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.06, escW + 0.02), brushedSteelMat);
    trussSoffit.position.set(midX, midY - 0.62, escZ);
    trussSoffit.rotation.set(0, 0, -slopeAng);
    group.add(trussCore, trussSoffit);

    const antaPanelLen = slopeLen + 0.10;
    const antaPanelH = 0.94;
    const antaTex = createAntaWrapTexture(THREE, antaPanelLen, antaPanelH);
    const antaMat = new THREE.MeshStandardMaterial({
      map: antaTex,
      emissive: '#38080a',
      emissiveMap: antaTex,
      emissiveIntensity: 0.22,
      roughness: 0.28,
      metalness: 0.10
    });
    const antaPanel = new THREE.Mesh(
      new THREE.BoxGeometry(antaPanelLen, antaPanelH, 0.06),
      [darkMetalMat, darkMetalMat, brushedSteelMat, darkMetalMat, antaMat, darkMetalMat]
    );
    antaPanel.position.set(midX, midY - 0.14, escZ + halfEscW + 0.02);
    antaPanel.rotation.set(0, 0, -slopeAng);

    const rearSkirt = new THREE.Mesh(new THREE.BoxGeometry(antaPanelLen, antaPanelH, 0.05), brushedSteelMat);
    rearSkirt.position.set(midX, midY - 0.14, escZ - halfEscW - 0.02);
    rearSkirt.rotation.set(0, 0, -slopeAng);
    group.add(antaPanel, rearSkirt);

    // 22 Stepped Brushed-Aluminum Ribbed Escalator Treads
    const treadTex = createEscalatorTreadTexture(THREE);
    const treadMat = new THREE.MeshStandardMaterial({ map: treadTex, roughness: 0.42, metalness: 0.65 });
    const stepGeo = new THREE.BoxGeometry(0.38, 0.18, escW - 0.24);
    const numSteps = 22;
    for (let i = 0; i < numSteps; i++) {
      const t = (i + 0.5) / numSteps;
      const step = new THREE.Mesh(stepGeo, treadMat);
      step.position.set(xToe - t * dx, yToe - 0.18 + t * dy, escZ);
      group.add(step);
    }

    // Horizontal Lower Landing Deck + Brushed Stainless Comb Plate
    const landLen = 1.42;
    const landCX = xToe + landLen * 0.42;
    const landDeck = new THREE.Mesh(new THREE.BoxGeometry(landLen, 0.24, escW + 0.04), brushedSteelMat);
    landDeck.position.set(landCX, floorY + 0.12, escZ);
    const combPlate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.010, escW + 0.08), brushedSteelMat);
    combPlate.position.set(xToe + 1.35, floorY + 0.030, escZ);
    group.add(landDeck, combPlate);
    addContactShadow(landCX + 0.1, escZ, 2.6, escW + 0.6);

    // Dual Frameless Tempered Glass Balustrades + Chrome Deck Shoes + Matte-Black Handrails w/ Curved Newels
    const glassSlopeGeo = new THREE.BoxGeometry(slopeLen, 0.96, 0.028);
    const glassFlatGeo = new THREE.BoxGeometry(1.18, 0.96, 0.028);
    const shoeSlopeGeo = new THREE.BoxGeometry(slopeLen, 0.12, 0.085);
    const shoeFlatGeo = new THREE.BoxGeometry(1.22, 0.14, 0.085);
    const railSlopeGeo = new THREE.BoxGeometry(slopeLen + 0.06, 0.085, 0.095);
    const railFlatGeo = new THREE.BoxGeometry(1.16, 0.085, 0.095);
    const newelCurveGeo = new THREE.TorusGeometry(0.36, 0.044, 8, 14, Math.PI);
    const newelHousingGeo = new THREE.BoxGeometry(0.36, 0.72, 0.11);

    for (const zSide of [-1, 1]) {
      const bz = escZ + zSide * (halfEscW - 0.03);
      const gSlope = new THREE.Mesh(glassSlopeGeo, escalatorGlassMat);
      gSlope.position.set(midX, midY + 0.72, bz);
      gSlope.rotation.set(0, 0, -slopeAng);
      const sSlope = new THREE.Mesh(shoeSlopeGeo, brushedSteelMat);
      sSlope.position.set(midX, midY + 0.28, bz);
      sSlope.rotation.set(0, 0, -slopeAng);
      const rSlope = new THREE.Mesh(railSlopeGeo, handrailRubberMat);
      rSlope.position.set(midX, midY + 1.22, bz);
      rSlope.rotation.set(0, 0, -slopeAng);

      const gFlat = new THREE.Mesh(glassFlatGeo, escalatorGlassMat);
      gFlat.position.set(xToe + 0.56, floorY + 0.68, bz);
      const sFlat = new THREE.Mesh(shoeFlatGeo, brushedSteelMat);
      sFlat.position.set(xToe + 0.56, floorY + 0.24, bz);
      const rFlat = new THREE.Mesh(railFlatGeo, handrailRubberMat);
      rFlat.position.set(xToe + 0.54, floorY + 1.16, bz);
      const newelCurve = new THREE.Mesh(newelCurveGeo, handrailRubberMat);
      newelCurve.position.set(xToe + 1.12, floorY + 0.80, bz);
      newelCurve.rotation.set(0, 0, -Math.PI / 2);
      const newelBox = new THREE.Mesh(newelHousingGeo, brushedSteelMat);
      newelBox.position.set(xToe + 1.06, floorY + 0.42, bz);

      group.add(gSlope, sSlope, rSlope, gFlat, sFlat, rFlat, newelCurve, newelBox);
    }

    // Authentic Yellow-and-Black Escalator Safety Caution Decal
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({ map: cautionTex, roughness: 0.34, metalness: 0.06 });
    const cautionPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), cautionMat);
    cautionPlate.position.set(xToe + 0.46, floorY + 0.54, escZ + halfEscW + 0.03);
    group.add(cautionPlate);

    // Tidy architectural underside plinth & muted-taupe store-ops crates beneath escalator skirt
    const underCrate1 = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.88, 0.72), crateTaupeMat);
    underCrate1.position.set(-76.85, floorY + 0.44, escZ + 0.42);
    const underCrate2 = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.66), crateTaupeMat);
    underCrate2.position.set(-76.95, floorY + 1.19, escZ + 0.40);
    const underBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.30, escW + 0.02), darkMetalMat);
    underBase.position.set(-78.5, floorY + 0.15, escZ);
    group.add(underCrate1, underCrate2, underBase);

    // 3 Matte-Black Safety Stanchion Posts w/ Taut Retractable Belt
    const postCylGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.92, 8);
    const postBaseGeo = new THREE.CylinderGeometry(0.16, 0.17, 0.032, 12);
    for (const sx of [-76.8, -75.4, -74.0]) {
      const post = new THREE.Mesh(postCylGeo, darkMetalMat);
      post.position.set(sx, floorY + 0.48, -13.92);
      const base = new THREE.Mesh(postBaseGeo, darkMetalMat);
      base.position.set(sx, floorY + 0.044, -13.92);
      group.add(post, base);
      addContactShadow(sx, -13.92, 0.42, 0.42);
    }
    const beltSpan = new THREE.Mesh(new THREE.BoxGeometry(2.80, 0.048, 0.012), darkMetalMat);
    beltSpan.position.set(-75.4, floorY + 0.84, -13.92);
    group.add(beltSpan);

    // Far-left Foreground Concierge/Directory Pedestal Cabinet w/ Illuminated Circular '1U' Badge
    const pedTex = createLeftPedestalTexture(THREE);
    const pedFaceMat = new THREE.MeshStandardMaterial({
      map: pedTex,
      emissive: '#ffffff',
      emissiveMap: pedTex,
      emissiveIntensity: 0.48,
      roughness: 0.28
    });
    const pedBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 1.88, 0.52),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, pedFaceMat, darkMetalMat]
    );
    pedBox.position.set(-77.65, floorY + 0.96, -13.30);
    pedBox.rotation.set(0, 0.34, 0);
    group.add(pedBox);
    addContactShadow(-77.65, -13.30, 0.95, 0.82);
  }

  // ==========================================================================
  // 6. CRISP WHITE RECESSED COVE CORRIDOR CEILING (y = 10.88)
  // ==========================================================================
  {
    const ceilY = floorY + 4.88; // 10.88

    // Main Pure-White Corridor Ceiling Plaster Slab + South Fascia Bulkhead + North Valance
    const mainCeilW = 36.5;
    const mainCeilD = 11.33;
    const mainCeilCX = -70.25;
    const mainCeilCZ = -15.885;
    const mainCeil = new THREE.Mesh(new THREE.BoxGeometry(mainCeilW, 0.14, mainCeilD), whiteCeilMat);
    mainCeil.position.set(mainCeilCX, ceilY + 0.07, mainCeilCZ);
    const southBulkhead = new THREE.Mesh(new THREE.BoxGeometry(mainCeilW, 0.56, 0.18), whiteCeilMat);
    southBulkhead.position.set(mainCeilCX, ceilY + 0.28, -10.22);
    const northValance = new THREE.Mesh(new THREE.BoxGeometry(34.0, 0.26, 0.42), whiteCeilMat);
    northValance.position.set(-71.5, floorY + 4.76, -21.34);
    const leftWingCeil = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.48, 0.85), whiteCeilMat);
    leftWingCeil.position.set(-79.75, ceilY + 0.24, -9.88);
    group.add(mainCeil, southBulkhead, northValance, leftWingCeil);

    // Stepped Upper-Left Recessed Escalator Cove + Continuous Bright Glowing White LED Strip
    const coveP0 = new THREE.Vector3(-73.6, ceilY - 0.18, -10.4);
    const coveP1 = new THREE.Vector3(-80.6, ceilY - 0.18, -20.6);
    const coveVec = coveP1.clone().sub(coveP0);
    const coveLen = coveVec.length();
    const coveMid = coveP0.clone().add(coveP1).multiplyScalar(0.5);
    const coveYaw = Math.atan2(coveVec.x, coveVec.z);

    const coveStepBeam = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, coveLen), whiteCeilMat);
    coveStepBeam.position.set(coveMid.x - 0.22, ceilY - 0.12, coveMid.z);
    coveStepBeam.rotation.set(0, coveYaw, 0);
    const coveLedStrip = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.055, coveLen - 0.2), pureWhiteLedMat);
    coveLedStrip.position.set(coveMid.x + 0.02, ceilY - 0.16, coveMid.z);
    coveLedStrip.rotation.set(0, coveYaw, 0);
    group.add(coveStepBeam, coveLedStrip);

    // Far top-left glazed mezzanine skylight slot reveal above escalator
    const topLeftSlotFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.42, 0.14), darkMetalMat);
    topLeftSlotFrame.position.set(-77.8, ceilY - 0.26, -11.4);
    topLeftSlotFrame.rotation.set(0, 0.28, 0);
    const topLeftSlotGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 0.28), coolBlueWhiteGlowMat);
    topLeftSlotGlow.position.set(-77.74, ceilY - 0.26, -11.32);
    topLeftSlotGlow.rotation.set(0, 0.28, 0);
    group.add(topLeftSlotFrame, topLeftSlotGlow);

    // Centered Rectangular Frosted Recessed Ceiling Light Trough
    const trCX = -70.35;
    const trCZ = -16.85;
    const trW = 1.04;
    const trL = 4.65;
    const troughTex = createFrostedTroughTexture(THREE);
    const troughMat = new THREE.MeshStandardMaterial({
      map: troughTex,
      emissive: '#f4f8ff',
      emissiveMap: troughTex,
      emissiveIntensity: 1.28,
      roughness: 0.22
    });
    const trFrameN = new THREE.Mesh(new THREE.BoxGeometry(trW + 0.16, 0.10, 0.08), crispWhiteMat);
    trFrameN.position.set(trCX, ceilY - 0.04, trCZ - trL * 0.5 - 0.04);
    const trFrameS = new THREE.Mesh(new THREE.BoxGeometry(trW + 0.16, 0.10, 0.08), crispWhiteMat);
    trFrameS.position.set(trCX, ceilY - 0.04, trCZ + trL * 0.5 + 0.04);
    const trFrameW = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, trL), crispWhiteMat);
    trFrameW.position.set(trCX - trW * 0.5 - 0.04, ceilY - 0.04, trCZ);
    const trFrameE = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, trL), crispWhiteMat);
    trFrameE.position.set(trCX + trW * 0.5 + 0.04, ceilY - 0.04, trCZ);
    const trDiffuser = new THREE.Mesh(new THREE.PlaneGeometry(trW, trL), troughMat);
    trDiffuser.rotation.set(Math.PI / 2, 0, 0);
    trDiffuser.position.set(trCX, ceilY - 0.012, trCZ);
    group.add(trFrameN, trFrameS, trFrameW, trFrameE, trDiffuser);

    // 10 Recessed Circular Trim-Ring LED Downlights (2 crisp longitudinal corridor rows + east pair)
    const ringBezelGeo = new THREE.TorusGeometry(0.145, 0.022, 6, 16);
    const baffleGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.03, 14);
    const ledDiscGeo = new THREE.CircleGeometry(0.105, 14);

    const downlightCoords = [
      [-71.2, -12.0], [-72.8, -14.8], [-74.3, -17.6], [-75.8, -20.2],
      [-67.6, -12.2], [-68.0, -15.2], [-68.6, -18.2], [-69.2, -20.4],
      [-62.4, -13.8], [-63.0, -17.8]
    ];
    for (const [dx, dz] of downlightCoords) {
      const bezel = new THREE.Mesh(ringBezelGeo, crispWhiteMat);
      bezel.rotation.set(Math.PI / 2, 0, 0);
      bezel.position.set(dx, ceilY - 0.012, dz);
      const baffle = new THREE.Mesh(baffleGeo, darkMetalMat);
      baffle.position.set(dx, ceilY - 0.008, dz);
      const disc = new THREE.Mesh(ledDiscGeo, warmDownlightLedMat);
      disc.rotation.set(Math.PI / 2, 0, 0);
      disc.position.set(dx, ceilY - 0.024, dz);
      group.add(bezel, baffle, disc);
    }

    // Miniature black fire-sprinkler heads & corner dome CCTV sensor beside chrome column
    const sprinklerGeo = new THREE.CylinderGeometry(0.014, 0.024, 0.075, 6);
    for (const [sx, sz] of [[-70.2, -12.8], [-68.8, -13.6], [-72.2, -16.8], [-70.4, -19.8]]) {
      const sp = new THREE.Mesh(sprinklerGeo, darkMetalMat);
      sp.position.set(sx, ceilY - 0.036, sz);
      group.add(sp);
    }
    const sensorBase = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.10), crispWhiteMat);
    sensorBase.position.set(-66.05, ceilY - 0.03, -11.35);
    const sensorDome = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), darkMetalMat);
    sensorDome.position.set(-66.05, ceilY - 0.065, -11.35);
    group.add(sensorBase, sensorDome);

    // 5 Clean Recessed Stainless Louvered Ventilation Grilles across Corridor Ceiling
    const ventTex = createVentGrilleTexture(THREE);
    const ventMat = new THREE.MeshStandardMaterial({ map: ventTex, roughness: 0.36, metalness: 0.48 });
    const ventGeo = new THREE.PlaneGeometry(1, 1);
    const ventCoords = [
      { x: -72.0, z: -13.4, w: 0.72, d: 0.34 },
      { x: -68.2, z: -16.6, w: 0.72, d: 0.34 },
      { x: -73.8, z: -19.6, w: 1.15, d: 0.36 },
      { x: -69.6, z: -20.8, w: 1.35, d: 0.36 },
      { x: -77.6, z: -20.8, w: 1.35, d: 0.36 }
    ];
    for (const v of ventCoords) {
      const vent = new THREE.Mesh(ventGeo, ventMat);
      vent.scale.set(v.w, v.d, 1);
      vent.rotation.set(Math.PI / 2, 0, 0);
      vent.position.set(v.x, ceilY - 0.010, v.z);
      group.add(vent);
    }
  }

  return { group };
}
