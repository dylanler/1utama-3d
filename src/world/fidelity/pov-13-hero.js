// ============================================================================
// POV-13 AAA HERO BUILDER (Round-30 360°-Cohesive Real Mall Architecture)
// Old Wing G Centre Court:
//  - Silky Mirror-Brushed Stainless-Steel 'CENTRE COURT' Column Wraps w/
//    4-Row Diagonal Diamond Terracotta Collars & Dual-Sided Emblem on all
//    4 GF North Centre Court structural columns (x = -99, -82, -65, -49, z = -11.3)
//  - Real Perimeter 'COTTON ON' Storefront strictly inside G108-G109
//    (x ∈ [-75.80, -66.40], fascia & 3D extruded channel letters z <= -21.52,
//     deep warm sunlit 3D apparel interior recessed inside z ∈ [-25.52, -22.32]!)
//  - Warm Travertine Floor Wash, Cotton On Retail Light Spill & Continuous
//    Flush Terracotta-Red Perimeter Floor Hairline (y = 6.028)
//  - Clean White Recessed Old Wing North Corridor Ceiling Soffit (y = 11.24,
//    flush w/ real 11.25 storefronts & 11.42 1F slab) w/ Frosted Light Troughs,
//    Softly Recessed Downlights, Chrome Sprinklers & Stainless Vent Grilles!
//
// ZERO freestanding corridor blockers, ZERO fake escalators, ZERO protruding
// pier walls, ZERO hijacked adjacent lots (G106B PATCHI & G115 SA SA 100% open!).
// ============================================================================

export const externalShowcaseLots = ['G108-G109'];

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
// 3D EXTRUDED WHITE BACKLIT CHANNEL LETTER BUILDER ('COTTON ON')
// Razor-sharp geometric 3D letter meshes with metallic side returns &
// crisp non-smearing pure-white illuminated acrylic front faces!
// ============================================================================
function buildExtrudedCottonOnLetters(THREE, faceMat, sideMat, centerX, centerY, backZ, letterH = 0.56, depth = 0.056) {
  const grp = new THREE.Group();
  const extrudeOpts = { depth, bevelEnabled: false, curveSegments: 12 };
  const s = letterH;
  const stroke = 0.215 * s;

  const makeRect = (w, h, x, y) => {
    const sh = new THREE.Shape();
    sh.moveTo(x, y);
    sh.lineTo(x + w, y);
    sh.lineTo(x + w, y + h);
    sh.lineTo(x, y + h);
    sh.closePath();
    return sh;
  };

  const letterSpecs = [
    { ch: 'C', w: 0.54 * s },
    { ch: 'O', w: 0.56 * s },
    { ch: 'T', w: 0.52 * s },
    { ch: 'T', w: 0.52 * s },
    { ch: 'O', w: 0.56 * s },
    { ch: 'N', w: 0.56 * s },
    { ch: ' ', w: 0.26 * s },
    { ch: 'O', w: 0.56 * s },
    { ch: 'N', w: 0.56 * s }
  ];
  const gap = 0.085 * s;
  let totalW = 0;
  for (let i = 0; i < letterSpecs.length; i++) {
    totalW += letterSpecs[i].w;
    if (i < letterSpecs.length - 1 && letterSpecs[i].ch !== ' ' && letterSpecs[i + 1].ch !== ' ') {
      totalW += gap;
    }
  }

  let cursorX = centerX - totalW * 0.5;
  const baseY = centerY - s * 0.5;
  const mats = [faceMat, sideMat];

  function createOvalRingShape(w, h, openRight) {
    const rx = w * 0.5;
    const ry = h * 0.5;
    const irx = Math.max(0.04 * s, rx - stroke * 0.86);
    const iry = Math.max(0.04 * s, ry - stroke * 0.82);
    const sh = new THREE.Shape();
    if (!openRight) {
      sh.absellipse(rx, ry, rx, ry, 0, Math.PI * 2, false, 0);
      const hole = new THREE.Path();
      hole.absellipse(rx, ry, irx, iry, 0, Math.PI * 2, true, 0);
      sh.holes.push(hole);
    } else {
      const a0 = 0.62;
      const a1 = Math.PI * 2 - 0.62;
      const segs = 18;
      for (let i = 0; i <= segs; i++) {
        const a = a0 + (i / segs) * (a1 - a0);
        const px = rx + Math.cos(a) * rx;
        const py = ry + Math.sin(a) * ry;
        if (i === 0) sh.moveTo(px, py);
        else sh.lineTo(px, py);
      }
      for (let i = segs; i >= 0; i--) {
        const a = a0 + (i / segs) * (a1 - a0);
        const px = rx + Math.cos(a) * irx;
        const py = ry + Math.sin(a) * iry;
        sh.lineTo(px, py);
      }
      sh.closePath();
    }
    return sh;
  }

  for (let i = 0; i < letterSpecs.length; i++) {
    const spec = letterSpecs[i];
    const lw = spec.w;
    if (spec.ch === ' ') {
      cursorX += lw;
      continue;
    }

    const shapes = [];
    if (spec.ch === 'C') {
      shapes.push(createOvalRingShape(lw, s, true));
    } else if (spec.ch === 'O') {
      shapes.push(createOvalRingShape(lw, s, false));
    } else if (spec.ch === 'T') {
      const sh = new THREE.Shape();
      const stemW = stroke * 0.92;
      const barH = stroke * 0.84;
      const sx0 = (lw - stemW) * 0.5;
      const sx1 = sx0 + stemW;
      sh.moveTo(sx0, 0);
      sh.lineTo(sx1, 0);
      sh.lineTo(sx1, s - barH);
      sh.lineTo(lw, s - barH);
      sh.lineTo(lw, s);
      sh.lineTo(0, s);
      sh.lineTo(0, s - barH);
      sh.lineTo(sx0, s - barH);
      sh.closePath();
      shapes.push(sh);
    } else if (spec.ch === 'N') {
      const st = stroke * 0.78;
      const sh = new THREE.Shape();
      sh.moveTo(0, 0);
      sh.lineTo(st, 0);
      sh.lineTo(st, s * 0.62);
      sh.lineTo(lw - st, 0);
      sh.lineTo(lw, 0);
      sh.lineTo(lw, s);
      sh.lineTo(lw - st, s);
      sh.lineTo(lw - st, s * 0.38);
      sh.lineTo(st, s);
      sh.lineTo(0, s);
      sh.closePath();
      shapes.push(sh);
    } else {
      shapes.push(makeRect(lw, s, 0, 0));
    }

    for (const sh of shapes) {
      const geo = new THREE.ExtrudeGeometry(sh, extrudeOpts);
      const mesh = new THREE.Mesh(geo, mats);
      mesh.position.set(cursorX, baseY, backZ);
      grp.add(mesh);
    }

    cursorX += lw + (i < letterSpecs.length - 1 && letterSpecs[i + 1].ch !== ' ' ? gap : 0);
  }
  return grp;
}

// ============================================================================
// HIGH-RESOLUTION METRIC-CALIBRATED CANVAS2D TEXTURES
// ============================================================================

// 1. Silky-Smooth Mirror-Brushed Stainless-Steel Chrome Cylinder Maps
function createSmoothChromeMaps(THREE) {
  const map = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.00, '#8d959f');
    g.addColorStop(0.10, '#cfd6de');
    g.addColorStop(0.20, '#6e7680');
    g.addColorStop(0.32, '#eef2f6');
    g.addColorStop(0.42, '#9fa8b2');
    g.addColorStop(0.49, '#ffffff');
    g.addColorStop(0.55, '#c6ced6');
    g.addColorStop(0.64, '#7d8590');
    g.addColorStop(0.75, '#e8edf2');
    g.addColorStop(0.86, '#767e88');
    g.addColorStop(0.95, '#bcc4ce');
    g.addColorStop(1.00, '#8d959f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(218,228,240,0.22)');
    vg.addColorStop(0.30, 'rgba(255,255,255,0.06)');
    vg.addColorStop(0.76, 'rgba(196,184,166,0.08)');
    vg.addColorStop(1.00, 'rgba(212,190,156,0.26)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const glints = [
      [w * 0.44, h * 0.14, 24, 46, 0.38],
      [w * 0.56, h * 0.18, 20, 42, 0.34],
      [w * 0.50, h * 0.08, 34, 28, 0.28],
      [w * 0.48, h * 0.94, 42, 22, 0.20]
    ];
    for (const [gx, gy, rx, ry, alpha] of glints) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(1, ry / rx);
      const rg = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      rg.addColorStop(0, `rgba(255,254,250,${alpha})`);
      rg.addColorStop(1, 'rgba(255,254,250,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const sx of [Math.round(w * 0.25), Math.round(w * 0.75)]) {
      ctx.fillStyle = 'rgba(34,40,48,0.34)';
      ctx.fillRect(sx, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,0.26)';
      ctx.fillRect(sx + 2, 0, 1, h);
    }
  }, { srgb: true, wrapS: THREE.RepeatWrapping });

  const roughnessMap = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, 'rgb(34,34,34)');
    g.addColorStop(0.35, 'rgb(26,26,26)');
    g.addColorStop(0.55, 'rgb(38,38,38)');
    g.addColorStop(0.80, 'rgb(28,28,28)');
    g.addColorStop(1.0, 'rgb(34,34,34)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false, wrapS: THREE.RepeatWrapping });

  return { map, roughnessMap };
}

// 2. Exact Old Wing Terracotta 'CENTRE COURT' Column Wrap (1024x1024, 1:1 World-Metric Calibrated!)
function createCentreCourtWrapTexture(THREE, wrapR, wrapH) {
  const circ = 2 * Math.PI * wrapR;
  return makeCanvasTex(THREE, 1024, 1024, (ctx, w, h) => {
    const pxX = w / circ;
    const pxY = h / wrapH;
    const aspectX = pxX / pxY;

    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, '#c23d1e');
    baseGrad.addColorStop(0.5, '#b83519');
    baseGrad.addColorStop(1.0, '#aa2f16');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // 4-row bold crisp 45° diagonal diamond red/white checker collars top & bottom
    const cols = 36;
    const diamondM = circ / cols;
    const dW = w / cols;
    const dH = diamondM * pxY * 0.88;
    const rows = 4;
    const bandH = rows * dH;

    const drawDiamondCollar = (yStart) => {
      ctx.fillStyle = '#b83519';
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
      const embCY = 446;
      ctx.save();
      ctx.translate(cx, embCY);
      ctx.scale(aspectX, 1.0);

      const barCount = 10;
      const bW = 13.5;
      const bGap = 9.5;
      const bStep = bW + bGap;
      const bTotW = (barCount - 1) * bStep + bW;
      const startX = -bTotW * 0.5;
      const halfTall = 94;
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

      ctx.strokeStyle = '#b83519';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, discR + 9, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#faf8f4';
      ctx.beginPath();
      ctx.arc(0, 0, discR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#faf8f4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 70px "Montserrat", "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
      ctx.fillText('CENTRE', 0, 174);
      ctx.fillText('COURT', 0, 244);
      ctx.restore();
    };

    // Dual-sided 360° placement (both Centre Court atrium side AND corridor side!)
    drawEmblemAndTitle(w * 0.5);
    drawEmblemAndTitle(0);
    drawEmblemAndTitle(w);
  }, { srgb: true, wrapS: THREE.RepeatWrapping });
}

// 3. Clean Satin Architectural Red Fascia Backing for 'COTTON ON'
function createCottonOnRedPanelTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, '#991313');
    g.addColorStop(0.16, '#b81a1a');
    g.addColorStop(0.84, '#b01717');
    g.addColorStop(1.00, '#8a1010');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(54,4,4,0.26)';
    for (const px of [96, 208, 320, 424]) ctx.fillRect(px, 0, 2, h);

    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.fillRect(0, 0, w, 6);
    ctx.fillStyle = 'rgba(255,210,200,0.10)';
    ctx.fillRect(0, h - 5, w, 2);
  }, { srgb: true });
}

// 4. Warm Sunlit Golden-Cream Cotton On Rear Denim Lab & Apparel Wall (1024x512)
function createCottonOnBackwallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f5e6ca');
    bg.addColorStop(0.5, '#ead4b0');
    bg.addColorStop(1.0, '#d6bc92');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (let sx = 72; sx < w; sx += 145) {
      const sg = ctx.createRadialGradient(sx, 48, 8, sx, 130, 135);
      sg.addColorStop(0, 'rgba(255,238,196,0.55)');
      sg.addColorStop(1, 'rgba(255,238,196,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - 135, 0, 270, 280);
    }

    ctx.fillStyle = '#f8efe0';
    ctx.fillRect(0, 0, w, 54);
    ctx.fillStyle = '#b81c1c';
    ctx.fillRect(0, 52, w, 5);
    ctx.save();
    ctx.translate(w * 0.5, 28);
    ctx.scale(0.68, 1.0);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'COTTON ON   •   EVERYDAY TEES   •   DENIM LAB   •   NEW SEASON', 0, 0, 1340, 24, '800', '"Montserrat", Arial, sans-serif');
    ctx.restore();

    const shirtPal = ['#ede7dc', '#111827', '#334155', '#b99f7d', '#3a4a3c', '#64748b', '#18181b', '#d4c0a1', '#1e3a5f'];
    for (const bx of [24, 688]) {
      ctx.fillStyle = '#f2e4cc';
      ctx.fillRect(bx, 74, 312, 354);
      ctx.strokeStyle = '#bfa682';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 74, 312, 354);

      ctx.fillStyle = '#ba8e5b';
      ctx.fillRect(bx + 12, 130, 288, 12);
      for (let st = 0; st < 4; st++) {
        for (let f = 0; f < 4; f++) {
          ctx.fillStyle = shirtPal[(st * 2 + f + (bx > 500 ? 2 : 0)) % shirtPal.length];
          ctx.fillRect(bx + 24 + st * 68, 120 - f * 9, 54, 8);
        }
      }

      for (const ry of [174, 302]) {
        ctx.fillStyle = '#27272a';
        ctx.fillRect(bx + 14, ry, 284, 5);
        for (let g = 0; g < 11; g++) {
          const gx = bx + 20 + g * 25;
          const gh = 92 + (g % 3) * 8;
          ctx.fillStyle = shirtPal[(g + (ry > 200 ? 4 : 0) + (bx > 500 ? 3 : 0)) % shirtPal.length];
          ctx.fillRect(gx, ry + 8, 20, gh);
          ctx.fillStyle = 'rgba(0,0,0,0.16)';
          ctx.fillRect(gx + 15, ry + 8, 5, gh);
        }
      }
    }

    ctx.fillStyle = '#e7dfd2';
    ctx.fillRect(356, 74, 312, 354);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(356, 74, 312, 40);
    ctx.save();
    ctx.translate(512, 95);
    ctx.scale(0.72, 1.0);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'THE DENIM WALL  •  STRAIGHT • WIDE • BAGGY', 0, 0, 400, 20, '800', '"Montserrat", Arial, sans-serif');
    ctx.restore();

    const denimPal = ['#172e6e', '#1d4ed8', '#2c4a7c', '#111827', '#475569', '#60a5fa', '#1e293b'];
    for (let r = 0; r < 4; r++) {
      const sy = 184 + r * 60;
      ctx.fillStyle = '#b98f5e';
      ctx.fillRect(366, sy, 292, 8);
      for (let c = 0; c < 5; c++) {
        const dx = 372 + c * 57;
        for (let f = 0; f < 4; f++) {
          ctx.fillStyle = denimPal[(r + c * 2 + f) % denimPal.length];
          ctx.fillRect(dx, sy - 9 - f * 9, 48, 8);
        }
      }
    }

    ctx.fillStyle = '#ccb38a';
    ctx.fillRect(0, 430, w, 82);
  }, { srgb: true });
}

// 5. Cotton On Warm Interior Lookbook Poster (256x512)
function createCottonOnPosterTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fff6e4');
    bg.addColorStop(0.65, '#f0dec0');
    bg.addColorStop(1.0, '#dec59f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#c42222';
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 30px "Impact", "Montserrat", sans-serif';
    ctx.fillText('COTTON ON', w * 0.5, 33);

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(22, 86, w - 44, 280);
    ctx.strokeStyle = '#d4bf9d';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 86, w - 44, 280);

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
    ctx.fillStyle = '#fffdf8';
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

// 6. Corridor Ceiling Frosted Recessed Light Trough (256x512)
function createFrostedTroughTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#dde4ec');
    bg.addColorStop(0.18, '#f7faff');
    bg.addColorStop(0.50, '#ffffff');
    bg.addColorStop(0.82, '#f7faff');
    bg.addColorStop(1.0, '#dde4ec');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const tx of [w * 0.34, w * 0.66]) {
      const tg = ctx.createLinearGradient(tx - 34, 0, tx + 34, 0);
      tg.addColorStop(0, 'rgba(255,255,255,0)');
      tg.addColorStop(0.5, 'rgba(255,255,255,0.72)');
      tg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = tg;
      ctx.fillRect(tx - 34, 16, 68, h - 32);
    }
    ctx.strokeStyle = '#cbd4df';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
  }, { srgb: true });
}

// 7. Soft Recessed Downlight Ceiling Glow Halo (128x128)
function createDownlightGlowTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.00, 'rgba(255, 252, 240, 0.92)');
    g.addColorStop(0.32, 'rgba(255, 248, 232, 0.52)');
    g.addColorStop(0.68, 'rgba(255, 246, 224, 0.14)');
    g.addColorStop(1.00, 'rgba(255, 246, 224, 0.00)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: true });
}

// 8. Soft Warm Golden Cotton On Floor Spill Glow (256x256)
function createWarmSpillTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.12, 16, w * 0.5, h * 0.35, w * 0.55);
    g.addColorStop(0.00, 'rgba(255, 230, 178, 0.42)');
    g.addColorStop(0.45, 'rgba(248, 214, 152, 0.22)');
    g.addColorStop(1.00, 'rgba(242, 206, 146, 0.00)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: true });
}

// 9. Recessed Stainless Louvered Ceiling AC Vent Grille (256x256)
function createVentGrilleTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e8ecf2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#58606c';
    ctx.fillRect(14, 14, w - 28, h - 28);
    for (let y = 22; y < h - 22; y += 16) {
      ctx.fillStyle = '#dce2ea';
      ctx.fillRect(18, y, w - 36, 8);
      ctx.fillStyle = '#9ea7b4';
      ctx.fillRect(18, y + 8, w - 36, 3);
    }
    ctx.strokeStyle = '#c4ccd6';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
  }, { srgb: true });
}

// 10. Subtle Warm Travertine-Matched Tactile Guide Paving Strip (256x256)
function createTravertineTactileTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4c3a4';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const rx = 24 + i * 56;
      ctx.fillStyle = '#dccdb1';
      ctx.fillRect(rx, 8, 26, h - 16);
      ctx.fillStyle = '#bfa988';
      ctx.fillRect(rx + 26, 8, 5, h - 16);
    }
    ctx.fillStyle = '#b9a585';
    ctx.fillRect(0, h - 4, w, 4);
  }, { srgb: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, repeatX: 1, repeatY: 6 });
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
  const chromeMaps = createSmoothChromeMaps(THREE);
  const brushedChromeColMat = new THREE.MeshStandardMaterial({
    color: '#eef2f7',
    map: chromeMaps.map,
    roughnessMap: chromeMaps.roughnessMap,
    roughness: 0.13,
    metalness: 0.92,
    envMapIntensity: 1.55
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d4dae2',
    roughness: 0.22,
    metalness: 0.84,
    envMapIntensity: 1.15
  });
  const satinSilverTrimMat = new THREE.MeshStandardMaterial({
    color: '#cfd5de',
    roughness: 0.30,
    metalness: 0.55
  });
  const softRecessCanMat = new THREE.MeshStandardMaterial({
    color: '#b6beca',
    roughness: 0.44,
    metalness: 0.25
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#181b21',
    roughness: 0.34,
    metalness: 0.52
  });
  const whiteCeilMat = new THREE.MeshStandardMaterial({
    color: '#f2f5fa',
    emissive: '#dce4ef',
    emissiveIntensity: 0.08,
    roughness: 0.58,
    metalness: 0.02
  });
  const crispWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2f4f7',
    roughness: 0.36,
    metalness: 0.04
  });
  const warmCreamWallMat = new THREE.MeshStandardMaterial({
    color: '#f3e3c6',
    emissive: '#ebd1a7',
    emissiveIntensity: 0.10,
    roughness: 0.52,
    metalness: 0.02
  });
  const warmCreamFloorMat = new THREE.MeshStandardMaterial({
    color: '#ebd7b5',
    emissive: '#dec293',
    emissiveIntensity: 0.04,
    roughness: 0.26,
    metalness: 0.04,
    envMapIntensity: 0.72
  });
  const lightOakMat = new THREE.MeshStandardMaterial({
    color: '#c49662',
    roughness: 0.46,
    metalness: 0.04
  });
  const cottonRedMat = new THREE.MeshStandardMaterial({
    color: '#b01818',
    roughness: 0.34,
    metalness: 0.08
  });
  const cottonLetterFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#ffffff',
    emissiveIntensity: 0.92,
    roughness: 0.18,
    metalness: 0.02
  });
  const cottonLetterSideMat = new THREE.MeshStandardMaterial({
    color: '#cfd5dc',
    roughness: 0.30,
    metalness: 0.65
  });
  const warmIntPillarMat = new THREE.MeshStandardMaterial({
    color: '#ccc6bc',
    roughness: 0.42,
    metalness: 0.05
  });
  const terracottaHairlineMat = new THREE.MeshStandardMaterial({
    color: '#a8382e',
    roughness: 0.30,
    metalness: 0.05
  });
  const warmDownlightLedMat = new THREE.MeshStandardMaterial({
    color: '#fffcf4',
    emissive: '#fff5df',
    emissiveIntensity: 1.32,
    roughness: 0.18
  });
  const warmIntLightMat = new THREE.MeshStandardMaterial({
    color: '#fff3da',
    emissive: '#ffe4b2',
    emissiveIntensity: 0.88,
    roughness: 0.22
  });

  // ==========================================================================
  // 1. ALL 4 GF NORTH CENTRE COURT MIRROR-BRUSHED CHROME 'CENTRE COURT' COLUMNS
  //    (x = -99, -82, -65, -49, z = -11.3 — 360° cohesive real structural
  //     columns standing cleanly in open concourse, ZERO adjacent stage walls!)
  // ==========================================================================
  {
    const colZ = -11.3;
    const shaftR = 0.668;
    const wrapR = 0.678;
    const shaftH = 5.24; // floorY (6.0) .. ceiling soffit (11.24)
    const wrapH = 2.68; // y = 6.30 .. 8.98

    const wrapTex = createCentreCourtWrapTexture(THREE, wrapR, wrapH);
    const wrapMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.36,
      metalness: 0.04,
      envMapIntensity: 0.45
    });

    const shaftGeo = new THREE.CylinderGeometry(shaftR, shaftR, shaftH, 28, 1, false);
    const revealGeo = new THREE.CylinderGeometry(shaftR + 0.003, shaftR + 0.004, 0.018, 24, 1, true);
    const wrapGeo = new THREE.CylinderGeometry(wrapR, wrapR, wrapH, 28, 1, true);
    const collarGeo = new THREE.TorusGeometry(shaftR + 0.032, 0.022, 6, 24);

    for (const colX of [-99.0, -82.0, -65.0, -49.0]) {
      // Align (-65.0, -11.3) cleanly toward POV-13 sightline; others align squarely N/S for 360° rhythm
      const colRotY = colX === -65.0 ? Math.PI + Math.atan2(-66.0 - colX, -7.2 - colZ) : Math.PI;

      const chromeShaft = new THREE.Mesh(shaftGeo, brushedChromeColMat);
      chromeShaft.position.set(colX, floorY + shaftH * 0.5, colZ);
      chromeShaft.rotation.set(0, colRotY, 0);

      const floorReveal = new THREE.Mesh(revealGeo, satinSilverTrimMat);
      floorReveal.position.set(colX, floorY + 0.012, colZ);

      const wrapMesh = new THREE.Mesh(wrapGeo, wrapMat);
      wrapMesh.position.set(colX, floorY + 0.30 + wrapH * 0.5, colZ);
      wrapMesh.rotation.set(0, colRotY, 0);

      const ceilCollar = new THREE.Mesh(collarGeo, satinSilverTrimMat);
      ceilCollar.rotation.set(Math.PI / 2, 0, 0);
      ceilCollar.position.set(colX, floorY + shaftH - 0.02, colZ);

      group.add(chromeShaft, floorReveal, wrapMesh, ceilCollar);
    }
  }

  // ==========================================================================
  // 2. WARM TRAVERTINE FLOOR TINT, CONTINUOUS FLUSH RED PERIMETER HAIRLINE
  //    & SUBTLE FOREGROUND TACTILE STRIP (Strictly Flush at y <= 6.028!)
  // ==========================================================================
  {
    const warmFloorWashMat = new THREE.MeshBasicMaterial({
      color: '#e5c898',
      transparent: true,
      opacity: 0.10,
      depthWrite: false
    });
    const warmFloorWash = new THREE.Mesh(new THREE.PlaneGeometry(48.0, 10.6), warmFloorWashMat);
    warmFloorWash.rotation.set(-Math.PI / 2, 0, 0);
    warmFloorWash.position.set(-74.0, floorY + 0.024, -15.9);
    warmFloorWash.renderOrder = 3;
    group.add(warmFloorWash);

    const spillTex = createWarmSpillTexture(THREE);
    const spillMat = new THREE.MeshBasicMaterial({
      map: spillTex,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    });
    const cottonSpill = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 4.4), spillMat);
    cottonSpill.rotation.set(-Math.PI / 2, 0, 0);
    cottonSpill.position.set(-71.10, floorY + 0.025, -19.8);
    cottonSpill.renderOrder = 3;
    group.add(cottonSpill);

    // Continuous razor-thin flush terracotta-red perimeter hairline across North Centre Court rim
    const lineZ = -10.68;
    const lineLen = 48.0; // -98.0 .. -50.0
    const hairlineW = new THREE.Mesh(
      new THREE.BoxGeometry(lineLen, 0.002, 0.026),
      terracottaHairlineMat
    );
    hairlineW.position.set(-74.0, floorY + 0.028, lineZ);
    hairlineW.renderOrder = 4;
    group.add(hairlineW);

    const tactileTex = createTravertineTactileTexture(THREE);
    const tactileMat = new THREE.MeshStandardMaterial({
      map: tactileTex,
      roughness: 0.44,
      metalness: 0.02
    });
    const tactileStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.002, 2.8),
      tactileMat
    );
    tactileStrip.position.set(-68.4, floorY + 0.027, -9.15);
    tactileStrip.renderOrder = 3;
    group.add(tactileStrip);
  }

  // ==========================================================================
  // 3. REAL PERIMETER 'COTTON ON' STOREFRONT (G108-G109, x ∈ [-75.80, -66.40])
  //    - Strictly recessed to real perimeter z <= -21.52 (BEHIND walkZ = -21.4!)
  //    - ZERO overlap onto G106B PATCHI (x <= -75.92) or G115 SA SA (x >= -66.28)!
  //    - Deep warm sunlit 3D Cotton On interior strictly inside G108-G109's
  //      real 3.45m recessed room (z ∈ [-25.52, -22.32])!
  // ==========================================================================
  {
    const portXMin = -75.80;
    const portXMax = -66.40;
    const portW = portXMax - portXMin; // 9.40m exact G108-G109 lot width
    const portCX = (portXMin + portXMax) * 0.5; // -71.10
    const fasciaBotY = floorY + 3.96; // 9.96 (matches real storefront eave height!)
    const fasciaH = 1.28; // 9.96 .. 11.24 (flush with corridor ceiling soffit!)
    const fasciaMidY = fasciaBotY + fasciaH * 0.5; // 10.60
    const fasciaFrontZ = -21.58; // strictly <= -21.50; sits 6cm proud of base fascia (-21.64)!
    const fasciaDepth = 0.72; // spans z = -22.30 .. -21.58 cleanly wrapping base bulkhead!

    // 3A. Clean Satin Architectural Red Fascia Bulkhead
    const redPanelTex = createCottonOnRedPanelTexture(THREE);
    const redPanelFaceMat = new THREE.MeshStandardMaterial({
      map: redPanelTex,
      emissive: '#1e0303',
      emissiveIntensity: 0.06,
      roughness: 0.32,
      metalness: 0.06
    });
    const fasciaBox = new THREE.Mesh(
      new THREE.BoxGeometry(portW, fasciaH, fasciaDepth),
      [cottonRedMat, cottonRedMat, cottonRedMat, darkMetalMat, redPanelFaceMat, cottonRedMat]
    );
    fasciaBox.position.set(portCX, fasciaMidY, fasciaFrontZ - fasciaDepth * 0.5);
    group.add(fasciaBox);

    // Crisp recessed dark shadow-gap trim + warm entrance soffit light bar
    const fasciaLip = new THREE.Mesh(new THREE.BoxGeometry(portW, 0.04, 0.12), darkMetalMat);
    fasciaLip.position.set(portCX, fasciaBotY - 0.015, fasciaFrontZ - 0.06);
    const entranceWash = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.5, 0.035, 0.14), warmIntLightMat);
    entranceWash.position.set(portCX, fasciaBotY - 0.018, fasciaFrontZ - 0.32);
    group.add(fasciaLip, entranceWash);

    // 3B. RAZOR-SHARP 3D EXTRUDED WHITE BACKLIT CHANNEL LETTERS 'COTTON ON'
    //     Extruded z = -21.580 .. -21.524 (strictly z <= -21.50!)
    const lettersGrp = buildExtrudedCottonOnLetters(
      THREE,
      cottonLetterFaceMat,
      cottonLetterSideMat,
      portCX,
      fasciaMidY,
      fasciaFrontZ,
      0.56,
      0.056
    );
    group.add(lettersGrp);

    // 3C. Deep Warm Sunlit 3D Cotton On Retail Interior strictly inside G108-G109 room (z ∈ [-25.52, -22.32])
    const intInnerW = portW - 0.72; // 8.68m clear inside base demising party walls!
    const roomD = 3.20;
    const roomCZ = -23.92; // -25.52 .. -22.32
    const intFloor = new THREE.Mesh(new THREE.BoxGeometry(intInnerW, 0.03, roomD), warmCreamFloorMat);
    intFloor.position.set(portCX, floorY + 0.075, roomCZ);
    const intCeil = new THREE.Mesh(new THREE.BoxGeometry(intInnerW, 0.06, roomD), warmCreamWallMat);
    intCeil.position.set(portCX, fasciaBotY - 0.06, roomCZ);
    group.add(intFloor, intCeil);

    // Solid backlit warm sunlit Denim Lab & Apparel rear wall (solid box, ZERO 1-sided backfaces!)
    const backTex = createCottonOnBackwallTexture(THREE);
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      emissive: '#ffe6b8',
      emissiveMap: backTex,
      emissiveIntensity: 0.28,
      roughness: 0.44
    });
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(intInnerW - 0.04, fasciaBotY - floorY - 0.12, 0.08),
      [warmCreamWallMat, warmCreamWallMat, warmCreamWallMat, warmCreamWallMat, backMat, warmCreamWallMat]
    );
    backWall.position.set(portCX, floorY + (fasciaBotY - floorY) * 0.5, -25.46);
    group.add(backWall);

    // Bright warm recessed interior ceiling troffers + black architectural spotlight track rail
    const intLightGeo = new THREE.BoxGeometry(1.55, 0.035, 0.58);
    for (const lx of [-73.9, -71.1, -68.3]) {
      for (const lz of [-23.1, -24.6]) {
        const panel = new THREE.Mesh(intLightGeo, warmIntLightMat);
        panel.position.set(lx, fasciaBotY - 0.105, lz);
        group.add(panel);
      }
    }
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(intInnerW - 0.5, 0.04, 0.05), darkMetalMat);
    trackRail.position.set(portCX, fasciaBotY - 0.14, -22.62);
    group.add(trackRail);
    const spotCanGeo = new THREE.CylinderGeometry(0.048, 0.06, 0.12, 8);
    for (let sx = -74.5; sx <= -67.6; sx += 1.72) {
      const can = new THREE.Mesh(spotCanGeo, darkMetalMat);
      can.position.set(sx, fasciaBotY - 0.22, -22.62);
      can.rotation.set(0.32, 0, 0);
      group.add(can);
    }

    // Signature round satin warm-grey structural interior display pillar + lookbook plaque inside store
    const intPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, fasciaBotY - floorY - 0.12, 18),
      warmIntPillarMat
    );
    intPillar.position.set(portCX, floorY + (fasciaBotY - floorY) * 0.5, -23.55);
    const intPillarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.10, 18),
      satinSilverTrimMat
    );
    intPillarBase.position.set(portCX, floorY + 0.12, -23.55);

    const posterTex = createCottonOnPosterTexture(THREE);
    const posterMat = new THREE.MeshStandardMaterial({
      map: posterTex,
      emissive: '#fff0d4',
      emissiveMap: posterTex,
      emissiveIntensity: 0.24,
      roughness: 0.28
    });
    const posterFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 1.08, 0.04),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, posterMat, darkMetalMat]
    );
    posterFrame.position.set(portCX, floorY + 2.02, -23.17);
    group.add(intPillar, intPillarBase, posterFrame);

    // 3D. 4 Elevated Sculpted Torso Display Mannequins inside Cotton On window line (z = -22.82)
    const outfitMats = [
      new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#2c2019', roughness: 0.80 }),
      new THREE.MeshStandardMaterial({ color: '#e6dfd3', roughness: 0.74 }),
      new THREE.MeshStandardMaterial({ color: '#334234', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#1d3c6a', roughness: 0.76 }),
      new THREE.MeshStandardMaterial({ color: '#b5a287', roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.78 })
    ];
    const plinthGeo = new THREE.BoxGeometry(0.48, 0.68, 0.44);
    const stemGeo = new THREE.CylinderGeometry(0.022, 0.030, 0.88, 6);
    const torsoGeo = new THREE.BoxGeometry(0.44, 0.62, 0.21);
    const shoulderGeo = new THREE.BoxGeometry(0.56, 0.21, 0.19);
    const sleeveGeo = new THREE.BoxGeometry(0.13, 0.32, 0.15);
    const neckGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.13, 6);

    const elevatedMannequins = [
      { x: -74.25, z: -22.80, matIdx: 0, rotY: 0.18 },
      { x: -72.65, z: -22.84, matIdx: 1, rotY: -0.05 },
      { x: -69.55, z: -22.84, matIdx: 2, rotY: -0.15 },
      { x: -67.95, z: -22.80, matIdx: 4, rotY: -0.22 }
    ];
    for (const m of elevatedMannequins) {
      const mg = new THREE.Group();
      mg.position.set(m.x, floorY + 0.09, m.z);
      mg.rotation.set(0, m.rotY, 0);

      const plinth = new THREE.Mesh(plinthGeo, crispWhiteMat);
      plinth.position.set(0, 0.34, 0);
      const stem = new THREE.Mesh(stemGeo, brushedSteelMat);
      stem.position.set(0, 1.12, 0);
      const oMat = outfitMats[m.matIdx];
      const torso = new THREE.Mesh(torsoGeo, oMat);
      torso.position.set(0, 1.80, 0);
      const sh = new THREE.Mesh(shoulderGeo, oMat);
      sh.position.set(0, 2.00, 0);
      const slL = new THREE.Mesh(sleeveGeo, oMat);
      slL.position.set(-0.28, 1.86, 0);
      slL.rotation.set(0, 0, 0.14);
      const slR = new THREE.Mesh(sleeveGeo, oMat);
      slR.position.set(0.28, 1.86, 0);
      slR.rotation.set(0, 0, -0.14);
      const neck = new THREE.Mesh(neckGeo, lightOakMat);
      neck.position.set(0, 2.15, 0);

      mg.add(plinth, stem, torso, sh, slL, slR, neck);
      group.add(mg);
    }

    // 4 Standing Steel & Light-Oak 3D Apparel Racks Loaded w/ Hanging Garments (z = -24.55)
    const rackPostGeo = new THREE.CylinderGeometry(0.020, 0.020, 1.52, 6);
    const rackBarUnitGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6);
    const rackFootGeo = new THREE.BoxGeometry(0.07, 0.036, 0.48);
    const garmentGeo = new THREE.BoxGeometry(0.072, 0.70, 0.38);
    const hangerHookGeo = new THREE.BoxGeometry(0.018, 0.08, 0.34);

    function addApparelRack(cx, cz, len, seed) {
      const rg = new THREE.Group();
      rg.position.set(cx, floorY + 0.09, cz);
      const bar = new THREE.Mesh(rackBarUnitGeo, darkMetalMat);
      bar.scale.set(1, len, 1);
      bar.rotation.set(0, 0, Math.PI / 2);
      bar.position.set(0, 1.50, 0);
      const lowShelf = new THREE.Mesh(new THREE.BoxGeometry(len, 0.036, 0.42), lightOakMat);
      lowShelf.position.set(0, 0.14, 0);
      rg.add(bar, lowShelf);

      for (const sx of [-len * 0.48, len * 0.48]) {
        const post = new THREE.Mesh(rackPostGeo, darkMetalMat);
        post.position.set(sx, 0.76, 0);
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
        gMesh.position.set(gx, 1.40 - 0.35 * hScale, 0);
        const hook = new THREE.Mesh(hangerHookGeo, brushedSteelMat);
        hook.position.set(gx, 1.44, 0);
        rg.add(gMesh, hook);
      }
      group.add(rg);
    }

    addApparelRack(-74.05, -24.58, 1.72, 1);
    addApparelRack(-72.05, -24.58, 1.65, 4);
    addApparelRack(-70.10, -24.58, 1.65, 2);
    addApparelRack(-68.15, -24.58, 1.72, 6);

    // 2 Warm Light-Oak Nesting Merchandising Tables w/ Neatly Folded Denim & Tee Stacks (z = -23.62)
    const tblTopGeo = new THREE.BoxGeometry(1.42, 0.055, 0.72);
    const tblLegGeo = new THREE.BoxGeometry(0.05, 0.74, 0.05);
    const foldGeo = new THREE.BoxGeometry(0.28, 0.062, 0.24);
    const signCardGeo = new THREE.BoxGeometry(0.22, 0.30, 0.022);

    function addMerchTable(cx, cz, seed) {
      const tg = new THREE.Group();
      tg.position.set(cx, floorY + 0.09, cz);
      const top = new THREE.Mesh(tblTopGeo, lightOakMat);
      top.position.set(0, 0.76, 0);
      tg.add(top);
      for (const lx of [-0.62, 0.62]) {
        for (const lz of [-0.30, 0.30]) {
          const leg = new THREE.Mesh(tblLegGeo, darkMetalMat);
          leg.position.set(lx, 0.37, lz);
          tg.add(leg);
        }
      }
      for (let st = 0; st < 4; st++) {
        const sx = -0.48 + st * 0.32;
        const layers = 3 + ((seed + st) % 2);
        const fMat = outfitMats[(seed + st * 2) % outfitMats.length];
        for (let l = 0; l < layers; l++) {
          const fold = new THREE.Mesh(foldGeo, fMat);
          fold.position.set(sx, 0.82 + l * 0.065, (st % 2 === 0 ? -0.12 : 0.12));
          tg.add(fold);
        }
      }
      const holder = new THREE.Mesh(signCardGeo, crispWhiteMat);
      holder.position.set(0.50, 0.94, -0.20);
      tg.add(holder);
      group.add(tg);
    }

    addMerchTable(-73.55, -23.62, 2);
    addMerchTable(-68.65, -23.62, 5);

    // Calibrated warm golden retail PointLight inside Cotton On portal
    const cottonWarmLight = new THREE.PointLight('#ffdca6', 1.15, 11.5, 1.6);
    cottonWarmLight.position.set(portCX, floorY + 2.85, -23.15);
    group.add(cottonWarmLight);
  }

  // ==========================================================================
  // 4. CRISP WHITE RECESSED OLD WING NORTH CORRIDOR CEILING SOFFIT (y = 11.24)
  //    Flush with real 11.25 storefronts & tucked cleanly under 11.42 1F slab!
  //    ZERO diagonal escalator bulkheads, ZERO dangling south drops!
  // ==========================================================================
  {
    const ceilY = floorY + 5.24; // 11.24 (strictly overhead, flush with 11.25 storefronts!)

    // Continuous pure-white corridor ceiling soffit spanning Centre Court North corridor (x = -98..-50, z = -21.45..-10.52)
    const mainCeilW = 48.0;
    const mainCeilD = 10.92;
    const mainCeilCX = -74.0;
    const mainCeilCZ = -15.98;
    const mainCeil = new THREE.Mesh(new THREE.BoxGeometry(mainCeilW, 0.16, mainCeilD), whiteCeilMat);
    mainCeil.position.set(mainCeilCX, ceilY + 0.08, mainCeilCZ);
    group.add(mainCeil);

    // 3 Centered Rectangular Frosted Recessed Ceiling Light Troughs (uniform architectural rhythm across bays!)
    const trW = 1.04;
    const trL = 4.60;
    const troughTex = createFrostedTroughTexture(THREE);
    const troughMat = new THREE.MeshStandardMaterial({
      map: troughTex,
      emissive: '#eef5ff',
      emissiveMap: troughTex,
      emissiveIntensity: 0.88,
      roughness: 0.22
    });
    const trFrameNSGeo = new THREE.BoxGeometry(trW + 0.16, 0.08, 0.08);
    const trFrameEWGeo = new THREE.BoxGeometry(0.08, 0.08, trL);
    const trDiffuserGeo = new THREE.PlaneGeometry(trW, trL);

    for (const trCX of [-90.5, -70.35, -57.0]) {
      const trCZ = -16.2;
      const trFrameN = new THREE.Mesh(trFrameNSGeo, crispWhiteMat);
      trFrameN.position.set(trCX, ceilY - 0.032, trCZ - trL * 0.5 - 0.04);
      const trFrameS = new THREE.Mesh(trFrameNSGeo, crispWhiteMat);
      trFrameS.position.set(trCX, ceilY - 0.032, trCZ + trL * 0.5 + 0.04);
      const trFrameW = new THREE.Mesh(trFrameEWGeo, crispWhiteMat);
      trFrameW.position.set(trCX - trW * 0.5 - 0.04, ceilY - 0.032, trCZ);
      const trFrameE = new THREE.Mesh(trFrameEWGeo, crispWhiteMat);
      trFrameE.position.set(trCX + trW * 0.5 + 0.04, ceilY - 0.032, trCZ);
      const trDiffuser = new THREE.Mesh(trDiffuserGeo, troughMat);
      trDiffuser.rotation.set(Math.PI / 2, 0, 0);
      trDiffuser.position.set(trCX, ceilY - 0.012, trCZ);
      group.add(trFrameN, trFrameS, trFrameW, trFrameE, trDiffuser);
    }

    // Softly Recessed Glowing Circular Downlight Cans across the entire North corridor soffit
    const ringBezelGeo = new THREE.TorusGeometry(0.145, 0.018, 6, 16);
    const innerConeGeo = new THREE.CylinderGeometry(0.128, 0.108, 0.026, 14, 1, true);
    const ledDiscGeo = new THREE.CircleGeometry(0.112, 14);
    const haloTex = createDownlightGlowTexture(THREE);
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false
    });
    const haloGeo = new THREE.PlaneGeometry(0.62, 0.62);

    const downlightCoords = [
      [-94.0, -12.4], [-94.0, -16.2], [-94.0, -19.6],
      [-86.0, -12.4], [-86.0, -16.2], [-86.0, -19.6],
      [-78.0, -12.4], [-78.0, -16.2], [-78.0, -19.6],
      [-72.8, -12.4], [-72.8, -19.6],
      [-67.6, -12.4], [-67.6, -16.2], [-67.6, -19.6],
      [-61.5, -12.4], [-61.5, -19.6],
      [-53.5, -12.4], [-53.5, -16.2], [-53.5, -19.6]
    ];
    for (const [dx, dz] of downlightCoords) {
      const bezel = new THREE.Mesh(ringBezelGeo, crispWhiteMat);
      bezel.rotation.set(Math.PI / 2, 0, 0);
      bezel.position.set(dx, ceilY - 0.008, dz);
      const cone = new THREE.Mesh(innerConeGeo, softRecessCanMat);
      cone.position.set(dx, ceilY - 0.006, dz);
      const disc = new THREE.Mesh(ledDiscGeo, warmDownlightLedMat);
      disc.rotation.set(Math.PI / 2, 0, 0);
      disc.position.set(dx, ceilY - 0.018, dz);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.set(Math.PI / 2, 0, 0);
      halo.position.set(dx, ceilY - 0.022, dz);
      halo.renderOrder = 3;
      group.add(bezel, cone, disc, halo);
    }

    // Subtle slim brushed-chrome ceiling fire sprinklers
    const sprinklerGeo = new THREE.CylinderGeometry(0.010, 0.016, 0.048, 6);
    for (const [sx, sz] of [
      [-88.0, -13.5], [-80.0, -13.5], [-70.2, -13.2],
      [-68.8, -18.2], [-72.2, -18.2], [-59.0, -13.5]
    ]) {
      const sp = new THREE.Mesh(sprinklerGeo, satinSilverTrimMat);
      sp.position.set(sx, ceilY - 0.024, sz);
      group.add(sp);
    }

    // Clean Recessed Stainless Louvered Ventilation Grilles across Corridor Ceiling
    const ventTex = createVentGrilleTexture(THREE);
    const ventMat = new THREE.MeshStandardMaterial({ map: ventTex, roughness: 0.36, metalness: 0.44 });
    const ventGeo = new THREE.PlaneGeometry(1, 1);
    const ventCoords = [
      { x: -83.5, z: -14.2, w: 0.85, d: 0.34 },
      { x: -75.2, z: -13.4, w: 0.85, d: 0.34 },
      { x: -65.5, z: -14.2, w: 0.85, d: 0.34 },
      { x: -73.8, z: -19.2, w: 1.15, d: 0.36 },
      { x: -69.6, z: -19.8, w: 1.35, d: 0.36 },
      { x: -55.2, z: -18.8, w: 1.15, d: 0.36 }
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
