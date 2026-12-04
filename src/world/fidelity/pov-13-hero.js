// ============================================================================
// POV-13 AAA HERO BUILDER (Phase 4 Final Convergence Polish)
// Old Wing G Centre Court: Smooth Mirror-Brushed Stainless 'CENTRE COURT'
// Column w/ 4-Row Diagonal Diamond Terracotta Wrap & Right Cream Wall/Fire Door,
// Wide Red-Fascia 'COTTON ON' w/ 3D Extruded White Channel Letters & Warm
// Sunlit 3D Apparel Interior (Zero Legacy Mullions!), Sloped Crimson
// 'ANTA SUPERSTORE' Escalator + Unobstructed Glowing Blue-White LED Apparel
// Bay Behind, Warm Travertine Floor w/ Continuous Flush Red Hairline &
// Softly Recessed White Cove Corridor Ceiling!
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
// 3D EXTRUDED WHITE BACKLIT CHANNEL LETTER BUILDER ('COTTON ON')
// Razor-sharp geometric 3D letter meshes with metallic side returns &
// crisp non-smearing pure-white illuminated acrylic front faces!
// ============================================================================
function buildExtrudedCottonOnLetters(THREE, faceMat, sideMat, centerX, centerY, frontZ, letterH = 0.56) {
  const grp = new THREE.Group();
  const depth = 0.068;
  const extrudeOpts = { depth, bevelEnabled: false, curveSegments: 14 };
  const s = letterH; // normalized unit height = 1.0 -> scaled by s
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

  // Build crisp condensed sans-serif letter shapes in local [0..w] x [0..s]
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
      // Crisp uppercase 'C' arc from +36° counter-clockwise to +324°
      const a0 = 0.62;
      const a1 = Math.PI * 2 - 0.62;
      const segs = 20;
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
      // Left stem, right stem, and crisp diagonal bar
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
      mesh.position.set(cursorX, baseY, frontZ);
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
//    (Sweeping vertical mall-light reflection streaks + subtle oval ceiling
//     glints — ZERO horizontal washboard banding!)
function createSmoothChromeMaps(THREE) {
  const map = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    // Rich smooth horizontal reflection bands across cylinder circumference (creates vertical streaks on shaft!)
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

    // Smooth vertical environmental bounce (soft cool ceiling sheen top, warm travertine reflection bottom)
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(218,228,240,0.22)');
    vg.addColorStop(0.30, 'rgba(255,255,255,0.06)');
    vg.addColorStop(0.76, 'rgba(196,184,166,0.08)');
    vg.addColorStop(1.00, 'rgba(212,190,156,0.26)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Soft curved overhead downlight specular reflection ovals on upper brushed stainless zone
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

    // Crisp hairline vertical sheet-metal panel join seams (only 2 subtle seams)
    for (const sx of [Math.round(w * 0.25), Math.round(w * 0.75)]) {
      ctx.fillStyle = 'rgba(34,40,48,0.34)';
      ctx.fillRect(sx, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,0.26)';
      ctx.fillRect(sx + 2, 0, 1, h);
    }
  }, { srgb: true, wrapS: THREE.RepeatWrapping });

  const roughnessMap = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    // Silky uniform low-roughness stainless steel with gentle vertical polish variation (ZERO horizontal stripes!)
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
    // 36 columns around 4.26m -> 0.118m diamonds matching photo's crisp geometric diamond rhythm!
    const cols = 36;
    const diamondM = circ / cols; // 0.118m
    const dW = w / cols; // 28.44px
    const dH = diamondM * pxY * 0.88; // 39.8px -> 4 rows = 159px (0.415m collar)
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

    drawEmblemAndTitle(w * 0.5);
    drawEmblemAndTitle(0);
    drawEmblemAndTitle(w);
  }, { srgb: true, wrapS: THREE.RepeatWrapping });
}

// 3. Clean Satin Architectural Red Fascia Backing for 'COTTON ON' (deep rich crimson —
//    crisp 3D extruded white channel letters mount proud directly in front!)
function createCottonOnRedPanelTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, '#991313');
    g.addColorStop(0.16, '#b81a1a');
    g.addColorStop(0.84, '#b01717');
    g.addColorStop(1.00, '#8a1010');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical architectural composite aluminum panel seams
    ctx.fillStyle = 'rgba(54,4,4,0.26)';
    for (const px of [96, 208, 320, 424]) ctx.fillRect(px, 0, 2, h);

    // Subtle top shadow reveal & crisp lower satin edge highlight
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.fillRect(0, 0, w, 6);
    ctx.fillStyle = 'rgba(255,210,200,0.10)';
    ctx.fillRect(0, h - 5, w, 2);
  }, { srgb: true });
}

// 4. Warm Sunlit Golden-Cream Cotton On Rear Denim Lab & Apparel Wall (1024x512, rich contrast!)
function createCottonOnBackwallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (ctx, w, h) => {
    // Rich warm golden-sand sunlit retail wall with crisp non-washed contrast
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#f5e6ca');
    bg.addColorStop(0.5, '#ead4b0');
    bg.addColorStop(1.0, '#d6bc92');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Warm overhead track-light scallops washing down the golden-ivory wall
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
    ctx.scale(0.60, 1.0);
    ctx.fillStyle = '#18181b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'COTTON ON   •   EVERYDAY TEES   •   DENIM LAB   •   NEW SEASON', 0, 0, 1380, 24, '800', '"Montserrat", Arial, sans-serif');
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

    // Center signature Cotton On DENIM WALL cubbies
    ctx.fillStyle = '#e7dfd2';
    ctx.fillRect(356, 74, 312, 354);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(356, 74, 312, 40);
    ctx.save();
    ctx.translate(512, 95);
    ctx.scale(0.65, 1.0);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'THE DENIM WALL  •  STRAIGHT • WIDE • BAGGY', 0, 0, 440, 20, '800', '"Montserrat", Arial, sans-serif');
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

// 5. Cotton On Warm Interior Pier Lookbook Graphic (256x512)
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

// 6. Sloped Crimson 'ANTA SUPERSTORE' Escalator Side Wrap (1024x256, 1:1 World-Metric Calibrated!)
function createAntaWrapTexture(THREE, panelLen, panelH) {
  const aspectX = (1024 / panelLen) / (256 / panelH);
  return makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, '#a3161c');
    g.addColorStop(0.35, '#c41e25');
    g.addColorStop(0.75, '#b61920');
    g.addColorStop(1.0, '#961318');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillRect(0, h - 30, w, 30);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 34, w, 5);
    ctx.fillRect(0, h - 35, w, 5);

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

    ctx.save();
    ctx.translate(w * 0.54, h * 0.51);
    ctx.scale(aspectX, 1.0);

    // ANTA arch-swoosh mark
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-610, 44);
    ctx.quadraticCurveTo(-542, -56, -472, 32);
    ctx.lineTo(-502, 44);
    ctx.quadraticCurveTo(-542, -14, -582, 44);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-562, 20);
    ctx.lineTo(-494, 2);
    ctx.lineTo(-502, 16);
    ctx.lineTo(-558, 34);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    fillFitText(ctx, 'ANTA SUPERSTORE', -444, -4, 1060, 94, 'italic 900', '"Montserrat", "Segoe UI", Arial, sans-serif');

    ctx.fillStyle = '#fde8e8';
    ctx.font = '700 28px "Montserrat", Arial, sans-serif';
    ctx.fillText('KEEP MOVING  •  OLD WING 1F', -436, 62);
    ctx.restore();
  }, { srgb: true });
}

// 7. Crisp Backlit Blue-White LED Apparel Lookbook Screen (1024x512, vivid non-bleached garments!)
function createBacklitLedApparelMaps(THREE) {
  const paintScreen = (ctx, w, h, isEmissive) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, isEmissive ? '#bfe0fc' : '#d6ebfd');
    bg.addColorStop(0.5, isEmissive ? '#a8d3f9' : '#c2e2fc');
    bg.addColorStop(1.0, isEmissive ? '#92c5f4' : '#afd6f8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 4-panel luminous cool daylight fashion lookbook grid with crisp vibrant streetwear contrast
    const panels = [
      { x: 14, w: 238, shirt: '#0284c7', accent: '#0369a1', pants: '#0f172a', label: 'SPRING' },
      { x: 266, w: 238, shirt: '#2563eb', accent: '#1e3a8a', pants: '#1e293b', label: 'ESSENTIALS' },
      { x: 518, w: 238, shirt: '#db2777', accent: '#1d4ed8', pants: '#334155', label: 'GRAPHIC TEES' },
      { x: 770, w: 240, shirt: '#1e3a8a', accent: '#38bdf8', pants: '#0f172a', label: 'NEW IN' }
    ];

    for (const p of panels) {
      const pg = ctx.createLinearGradient(0, 14, 0, h - 14);
      pg.addColorStop(0, '#d8ecfe');
      pg.addColorStop(1, '#a9d3f8');
      ctx.fillStyle = pg;
      ctx.fillRect(p.x, 14, p.w, h - 28);

      const cx = p.x + p.w * 0.5;
      const rad = ctx.createRadialGradient(cx, h * 0.50, 14, cx, h * 0.50, 145);
      rad.addColorStop(0, 'rgba(240,248,255,0.68)');
      rad.addColorStop(1, 'rgba(240,248,255,0)');
      ctx.fillStyle = rad;
      ctx.fillRect(p.x, 14, p.w, h - 28);

      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(0.66, 1.0);

      // Soft studio floor shadow
      ctx.fillStyle = 'rgba(15,35,68,0.26)';
      ctx.beginPath();
      ctx.ellipse(0, 444, 74, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Styled bottoms
      ctx.fillStyle = p.pants;
      ctx.fillRect(-44, 284, 38, 144);
      ctx.fillRect(6, 284, 38, 144);
      ctx.fillRect(-44, 272, 88, 22);

      // Styled streetwear top / jacket
      ctx.fillStyle = p.shirt;
      ctx.beginPath();
      ctx.moveTo(-52, 126);
      ctx.lineTo(52, 126);
      ctx.lineTo(96, 178);
      ctx.lineTo(68, 212);
      ctx.lineTo(50, 190);
      ctx.lineTo(50, 288);
      ctx.lineTo(-50, 288);
      ctx.lineTo(-50, 190);
      ctx.lineTo(-68, 212);
      ctx.lineTo(-96, 178);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e8f3ff';
      ctx.beginPath();
      ctx.arc(0, 128, 20, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.fillRect(-30, 150, 14, 122);
      ctx.fillStyle = p.accent;
      ctx.fillRect(-26, 196, 52, 15);

      ctx.fillStyle = '#0f294a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 26px "Montserrat", Arial, sans-serif';
      ctx.fillText(p.label, 0, 62);
      ctx.restore();
    }

    // Crisp slim dark-slate dividers between LED modules
    ctx.fillStyle = isEmissive ? '#101c2a' : '#182230';
    for (const dx of [252, 504, 756]) ctx.fillRect(dx, 0, 14, h);
    ctx.strokeStyle = '#182230';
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

// 11. Soft Recessed Downlight Ceiling Glow Halo (128x128) — eliminates cartoon black rings!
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

// 12. Soft Warm Golden Cotton On Floor Spill Glow (256x256)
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

// 13. Recessed Stainless Louvered Ceiling AC Vent Grille (256x256)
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

// 14. Subtle Warm Travertine-Matched Tactile Guide Paving Strip (256x256)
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

// 15. Clean Luminous Cool-White/Ice-Blue Adjacent Right Boutique Fascia (512x128, ZERO clipped text!)
function createRightBoutiqueFasciaTexture(THREE) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#edf5ff');
    bg.addColorStop(0.5, '#ffffff');
    bg.addColorStop(1.0, '#d8e8fc');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(0, h - 9, w, 9);
    // Subtle translucent backlit architectural light-line graphic
    ctx.fillStyle = 'rgba(37,99,235,0.14)';
    ctx.fillRect(28, 36, 160, 12);
    ctx.fillRect(28, 62, 118, 10);
  }, { srgb: true });
}

// 16. Left Concierge/Directory Pedestal Illuminated Emblem (256x512)
function createLeftPedestalTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#2b3038';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#3c434e';
    ctx.fillRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#20252c';
    ctx.fillRect(18, 18, w - 36, h - 36);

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
      ctx.fillStyle = r % 2 === 0 ? '#2f3743' : '#262d38';
      ctx.fillRect(32, 260 + r * 46, w - 64, 34);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(46, 274 + r * 46, 98, 6);
    }
  }, { srgb: true });
}

// 17. Right-Side Cream Wall & Recessed Fire-Door Textures w/ Warm Ambient Bounce & AO Depth (256x512)
function createRightWallTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    // Warm architectural ivory-lavender plaster gradient: soft cool daylight near ceiling, warm travertine bounce below!
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, '#dedae2');
    vg.addColorStop(0.42, '#e4dde0');
    vg.addColorStop(0.78, '#e8dfd6');
    vg.addColorStop(1.00, '#dfd0bd');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical ambient occlusion gradient along left edge tucked behind brushed-chrome column
    const ao = ctx.createLinearGradient(0, 0, 56, 0);
    ao.addColorStop(0.0, 'rgba(38,32,36,0.28)');
    ao.addColorStop(0.5, 'rgba(38,32,36,0.08)');
    ao.addColorStop(1.0, 'rgba(38,32,36,0.00)');
    ctx.fillStyle = ao;
    ctx.fillRect(0, 0, 56, h);

    // Subtle fine matte plaster micro-texture
    for (let i = 0; i < 360; i++) {
      const px = (i * 113) % w;
      const py = (i * 239) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,242,0.05)' : 'rgba(60,52,48,0.04)';
      ctx.fillRect(px, py, 2, 2);
    }
  }, { srgb: true });
}

function createFireDoorTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (ctx, w, h) => {
    // Satin painted metal fire door w/ warm travertine lower bounce & subtle beveled recess shading
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, '#d8cfd3');
    vg.addColorStop(0.45, '#dfd5d5');
    vg.addColorStop(0.82, '#e1d4c8');
    vg.addColorStop(1.00, '#d3c2b0');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    // Subtle recessed inner door-stop shadow along top & left/right edges
    const topSh = ctx.createLinearGradient(0, 0, 0, 26);
    topSh.addColorStop(0, 'rgba(42,36,40,0.34)');
    topSh.addColorStop(1, 'rgba(42,36,40,0)');
    ctx.fillStyle = topSh;
    ctx.fillRect(0, 0, w, 26);

    const leftSh = ctx.createLinearGradient(0, 0, 20, 0);
    leftSh.addColorStop(0, 'rgba(42,36,40,0.26)');
    leftSh.addColorStop(1, 'rgba(42,36,40,0)');
    ctx.fillStyle = leftSh;
    ctx.fillRect(0, 0, 20, h);

    const rightSh = ctx.createLinearGradient(w - 18, 0, w, 0);
    rightSh.addColorStop(0, 'rgba(42,36,40,0)');
    rightSh.addColorStop(1, 'rgba(42,36,40,0.22)');
    ctx.fillStyle = rightSh;
    ctx.fillRect(w - 18, 0, 18, h);

    // Subtle crisp satin highlight along door bevel & brushed stainless bottom kickplate
    ctx.strokeStyle = 'rgba(255,250,244,0.38)';
    ctx.lineWidth = 2;
    ctx.strokeRect(7, 7, w - 14, h - 14);

    // Subtle red/white fire-door safety plaque near upper-left
    ctx.fillStyle = '#f8f5f0';
    ctx.fillRect(28, 178, 56, 32);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 178, 56, 32);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(32, 182, 48, 10);
    ctx.fillStyle = '#475569';
    ctx.fillRect(34, 196, 44, 4);
    ctx.fillRect(34, 203, 32, 3);
  }, { srgb: true });
}

// 18. Soft Grounded Contact Shadow Disc (128x128)
function createSoftShadowTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(18, 16, 14, 0.42)');
    g.addColorStop(0.55, 'rgba(18, 16, 14, 0.18)');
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
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide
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
  const rightWallTex = createRightWallTexture(THREE);
  const rightCreamWallMat = new THREE.MeshStandardMaterial({
    color: '#f2ecee',
    map: rightWallTex,
    emissive: '#e6d8cc',
    emissiveIntensity: 0.06,
    roughness: 0.56,
    metalness: 0.02
  });
  const doorFrameTaupeMat = new THREE.MeshStandardMaterial({
    color: '#8f8589',
    roughness: 0.42,
    metalness: 0.16
  });
  const doorArchitraveMat = new THREE.MeshStandardMaterial({
    color: '#a89fa3',
    roughness: 0.38,
    metalness: 0.14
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
  const cobaltFeatureMat = new THREE.MeshStandardMaterial({
    color: '#163b8c',
    emissive: '#102c6e',
    emissiveIntensity: 0.22,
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
    emissiveIntensity: 1.38,
    roughness: 0.18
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
  const coolBlueWhiteGlowMat = new THREE.MeshStandardMaterial({
    color: '#eef5ff',
    emissive: '#cfe2fc',
    emissiveIntensity: 0.42,
    roughness: 0.24
  });
  const skyClerestoryGlassMat = new THREE.MeshStandardMaterial({
    color: '#bfd8ee',
    emissive: '#9ecae8',
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.10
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
  // 1. HERO NEAR-RIGHT SMOOTH MIRROR-BRUSHED CHROME 'CENTRE COURT' COLUMN
  //    (-65.0, -11.3) + RIGHT-SIDE CREAM ARCHITECTURAL WALL & FLUSH FIRE DOOR!
  // ==========================================================================
  {
    const colX = -65.0;
    const colZ = -11.3;
    const shaftR = 0.668;
    const wrapR = 0.678;
    const shaftH = 4.90;
    const wrapH = 2.68; // y = 6.30 .. 8.98
    const colRotY = Math.PI + Math.atan2(-66.0 - colX, -7.2 - colZ);

    // Smooth vertical-reflection mirror stainless-steel shaft (ZERO horizontal banding!)
    const chromeShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(shaftR, shaftR, shaftH, 32, 1, false),
      brushedChromeColMat
    );
    chromeShaft.position.set(colX, floorY + shaftH * 0.5, colZ);
    chromeShaft.rotation.set(0, colRotY, 0);
    group.add(chromeShaft);

    // Subtle flush hairline brushed-steel base reveal (ZERO thick dark black ring or smudge!)
    const floorReveal = new THREE.Mesh(
      new THREE.CylinderGeometry(shaftR + 0.003, shaftR + 0.004, 0.018, 28, 1, true),
      satinSilverTrimMat
    );
    floorReveal.position.set(colX, floorY + 0.012, colZ);
    group.add(floorReveal);

    // Exact burnt-terracotta 'CENTRE / COURT' wrap w/ 4-row bold diagonal diamond checkers & emblem
    const wrapTex = createCentreCourtWrapTexture(THREE, wrapR, wrapH);
    const wrapMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.36,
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

    // Subtle satin-silver ceiling transition collar where stainless shaft enters crisp white ceiling
    const ceilCollar = new THREE.Mesh(
      new THREE.TorusGeometry(shaftR + 0.032, 0.022, 6, 28),
      satinSilverTrimMat
    );
    ceilCollar.rotation.set(Math.PI / 2, 0, 0);
    ceilCollar.position.set(colX, floorY + 4.86, colZ);
    group.add(ceilCollar);

    // 1B. RIGHT-SIDE CREAM ARCHITECTURAL WALL PIER & RECESSED FLUSH FIRE DOOR RETURN
    //     Tucked flush against right flank of chrome column (sx = 79.5%..97%, leaving 12m+ open east!)
    const wallXMin = -64.52;
    const wallXMax = -63.02; // 1.50m compact pier framing fire door cleanly beside column
    const wallW = wallXMax - wallXMin;
    const wallCX = (wallXMin + wallXMax) * 0.5;
    const wallZ = -11.55;
    const wallH = 4.90;

    const rightPierWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallW, wallH, 0.38),
      rightCreamWallMat
    );
    rightPierWall.position.set(wallCX, floorY + wallH * 0.5, wallZ);

    // Subtle flush dark-taupe baseboard kickplate along wall pier
    const wallBaseboard = new THREE.Mesh(
      new THREE.BoxGeometry(wallW + 0.02, 0.11, 0.40),
      doorFrameTaupeMat
    );
    wallBaseboard.position.set(wallCX, floorY + 0.055, wallZ);

    // Recessed flush painted-metal fire/service door w/ 3D stepped beveled architrave casing & warm bounce
    const doorW = 0.94;
    const doorH = 2.30;
    const doorCX = -63.88;
    const doorFrontZ = wallZ + 0.195;

    // 3D stepped beveled outer architrave trim (left jamb, right jamb, head header) proud of wall!
    const jambW = 0.062;
    const jambDepth = 0.052;
    const casingL = new THREE.Mesh(new THREE.BoxGeometry(jambW, doorH + jambW, jambDepth), doorArchitraveMat);
    casingL.position.set(doorCX - doorW * 0.5 - jambW * 0.5, floorY + (doorH + jambW) * 0.5, doorFrontZ + 0.014);
    const casingR = new THREE.Mesh(new THREE.BoxGeometry(jambW, doorH + jambW, jambDepth), doorArchitraveMat);
    casingR.position.set(doorCX + doorW * 0.5 + jambW * 0.5, floorY + (doorH + jambW) * 0.5, doorFrontZ + 0.014);
    const casingTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + jambW * 2 + 0.016, jambW + 0.01, jambDepth + 0.01), doorArchitraveMat);
    casingTop.position.set(doorCX, floorY + doorH + jambW * 0.5 + 0.005, doorFrontZ + 0.018);

    // Recessed inner door-stop rabbet frame creating authentic architectural shadow depth around leaf!
    const innerRevealL = new THREE.Mesh(new THREE.BoxGeometry(0.022, doorH + 0.01, 0.032), doorFrameTaupeMat);
    innerRevealL.position.set(doorCX - doorW * 0.5 + 0.006, floorY + doorH * 0.5, doorFrontZ + 0.014);
    const innerRevealR = new THREE.Mesh(new THREE.BoxGeometry(0.022, doorH + 0.01, 0.032), doorFrameTaupeMat);
    innerRevealR.position.set(doorCX + doorW * 0.5 - 0.006, floorY + doorH * 0.5, doorFrontZ + 0.014);
    const innerRevealTop = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.024, 0.032), doorFrameTaupeMat);
    innerRevealTop.position.set(doorCX, floorY + doorH - 0.004, doorFrontZ + 0.014);

    const doorTex = createFireDoorTexture(THREE);
    const doorFaceMat = new THREE.MeshStandardMaterial({
      map: doorTex,
      emissive: '#e5d4c0',
      emissiveIntensity: 0.05,
      roughness: 0.42,
      metalness: 0.14
    });
    const doorLeaf = new THREE.Mesh(new THREE.PlaneGeometry(doorW, doorH), doorFaceMat);
    doorLeaf.position.set(doorCX, floorY + doorH * 0.5 + 0.005, doorFrontZ + 0.008);

    // Brushed stainless bottom kickplate on fire door + warm floor shadow crevice strip
    const doorKickplate = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.03, 0.22, 0.008), brushedSteelMat);
    doorKickplate.position.set(doorCX, floorY + 0.12, doorFrontZ + 0.012);

    // Authentic brushed-silver hydraulic door closer body + 2-bar articulated scissor arm + header shoe
    const closerBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.054, 0.052), brushedSteelMat);
    closerBody.position.set(doorCX - 0.16, floorY + doorH - 0.09, doorFrontZ + 0.036);
    const closerArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 0.020), brushedSteelMat);
    closerArm1.position.set(doorCX - 0.05, floorY + doorH - 0.045, doorFrontZ + 0.052);
    closerArm1.rotation.set(0, 0, 0.22);
    const closerArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.014, 0.018), brushedSteelMat);
    closerArm2.position.set(doorCX + 0.05, floorY + doorH - 0.015, doorFrontZ + 0.046);
    closerArm2.rotation.set(0, 0, -0.34);
    const closerShoe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.028, 0.032), brushedSteelMat);
    closerShoe.position.set(doorCX + 0.09, floorY + doorH + 0.012, doorFrontZ + 0.042);

    // Vertical brushed stainless push-plate, escutcheon rose & sculpted lever handle
    const pushPlate = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.36, 0.012), brushedSteelMat);
    pushPlate.position.set(doorCX + 0.34, floorY + 1.06, doorFrontZ + 0.016);
    const leverRose = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.018, 12), brushedSteelMat);
    leverRose.rotation.set(Math.PI / 2, 0, 0);
    leverRose.position.set(doorCX + 0.34, floorY + 1.02, doorFrontZ + 0.026);
    const leverHandle = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.022, 0.026), brushedSteelMat);
    leverHandle.position.set(doorCX + 0.30, floorY + 1.02, doorFrontZ + 0.052);
    const leverShank = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.032), brushedSteelMat);
    leverShank.position.set(doorCX + 0.34, floorY + 1.02, doorFrontZ + 0.038);

    // Far-right upper glazed bay header framing sunlit glass opening at sx = 96%..100%
    const farRightHeader = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.96, 0.38), rightCreamWallMat);
    farRightHeader.position.set(wallXMax + 1.30, floorY + 4.42, wallZ);
    const farRightGlaze = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.35), skyClerestoryGlassMat);
    farRightGlaze.position.set(wallXMax + 1.25, floorY + 3.30, wallZ - 0.08);
    const farRightTransom = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, 0.10), satinSilverTrimMat);
    farRightTransom.position.set(wallXMax + 1.25, floorY + 3.92, wallZ - 0.02);

    group.add(
      rightPierWall, wallBaseboard,
      casingL, casingR, casingTop, innerRevealL, innerRevealR, innerRevealTop,
      doorLeaf, doorKickplate,
      closerBody, closerArm1, closerArm2, closerShoe,
      pushPlate, leverRose, leverHandle, leverShank,
      farRightHeader, farRightGlaze, farRightTransom
    );
  }

  // ==========================================================================
  // 2. WARM TRAVERTINE FLOOR TINT, CONTINUOUS FLUSH RED PERIMETER HAIRLINE
  //    & SUBTLE FOREGROUND TACTILE STRIP
  // ==========================================================================
  {
    // Subtle warm travertine-cream marble wash warming cool-grey tiles while keeping 100% of planar reflections crisp!
    const warmFloorWashMat = new THREE.MeshBasicMaterial({
      color: '#e5c898',
      transparent: true,
      opacity: 0.12,
      depthWrite: false
    });
    const warmFloorWash = new THREE.Mesh(new THREE.PlaneGeometry(34.0, 14.5), warmFloorWashMat);
    warmFloorWash.rotation.set(-Math.PI / 2, 0, 0);
    warmFloorWash.position.set(-72.0, floorY + 0.024, -14.2);
    warmFloorWash.renderOrder = 3;
    group.add(warmFloorWash);

    // Soft warm golden retail light-spill wash radiating out of Cotton On's wide entrance onto the travertine tiles
    const spillTex = createWarmSpillTexture(THREE);
    const spillMat = new THREE.MeshBasicMaterial({
      map: spillTex,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });
    const cottonSpill = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 6.2), spillMat);
    cottonSpill.rotation.set(-Math.PI / 2, 0, 0);
    cottonSpill.position.set(-73.0, floorY + 0.025, -17.8);
    cottonSpill.renderOrder = 3;
    group.add(cottonSpill);

    // Continuous razor-thin flush terracotta-red perimeter hairline (x = -86.0 -> -65.0, tucked INTO column -> ZERO gap!)
    const lineZ = -10.68;
    const lineLen = 21.0; // -86.0 .. -65.0
    const hairlineW = new THREE.Mesh(
      new THREE.BoxGeometry(lineLen, 0.002, 0.026),
      terracottaHairlineMat
    );
    hairlineW.position.set(-86.0 + lineLen * 0.5, floorY + 0.028, lineZ);
    hairlineW.renderOrder = 4;
    group.add(hairlineW);

    // Subtle warm travertine-matched tactile guide paving strip strictly in bottom-left foreground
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
  // 3. DEAD-CENTER WIDE RED-FASCIA 'COTTON ON' ANCHOR PORTAL
  //    - Clean satin crimson fascia (z = -20.55) w/ RAZOR-SHARP 3D EXTRUDED
  //      WHITE BACKLIT CHANNEL LETTERS 'COTTON ON' (ZERO smearing!)
  //    - Deep warm sunlit 3D retail interior (z = -21.86 .. -20.58) completely
  //      masking ALL legacy yellow/gold mullions, Patchi awning & blade sign!
  // ==========================================================================
  {
    const portXMin = -79.35;
    const portXMax = -66.75;
    const portW = portXMax - portXMin; // 12.60m
    const portCX = (portXMin + portXMax) * 0.5; // -73.05
    const fasciaBotY = floorY + 3.28; // 9.28 (swallows Patchi awning 9.49..9.95 & blade 9.33..9.85 cleanly!)
    const fasciaH = 1.14; // 9.28 .. 10.42
    const fasciaMidY = fasciaBotY + fasciaH * 0.5; // 9.85
    const fasciaFrontZ = -20.55;
    const fasciaDepth = 1.38; // spans z = -21.93 .. -20.55 cleanly sealing all upper legacy brackets!

    // 3A. Clean Satin Architectural Red Fascia Bulkhead (deep rich crimson, never pale!)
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

    // Crisp recessed dark shadow-gap trim along underside of red fascia + warm entrance soffit light bar
    const fasciaLip = new THREE.Mesh(new THREE.BoxGeometry(portW + 0.04, 0.04, 0.12), darkMetalMat);
    fasciaLip.position.set(portCX, fasciaBotY - 0.015, fasciaFrontZ - 0.06);
    const entranceWash = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.4, 0.035, 0.14), warmIntLightMat);
    entranceWash.position.set(portCX, fasciaBotY - 0.018, fasciaFrontZ - 0.32);
    group.add(fasciaLip, entranceWash);

    // 3B. RAZOR-SHARP 3D EXTRUDED WHITE BACKLIT CHANNEL LETTERS 'COTTON ON'
    //     Slightly right-of-center (x = -71.20, y = 9.85, z = -20.55 -> front -20.482)
    const lettersGrp = buildExtrudedCottonOnLetters(
      THREE,
      cottonLetterFaceMat,
      cottonLetterSideMat,
      -71.20,
      fasciaMidY,
      fasciaFrontZ,
      0.56
    );
    group.add(lettersGrp);

    // Clean slim portal return piers framing left (-79.30) & right (-66.65, wrapping legacy right gold pier!)
    const leftPortalPier = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, fasciaBotY - floorY, 1.32),
      darkMetalMat
    );
    leftPortalPier.position.set(portXMin + 0.09, floorY + (fasciaBotY - floorY) * 0.5, -21.24);
    const rightPortalPier = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, fasciaBotY - floorY, 1.32),
      crispWhiteMat
    );
    rightPortalPier.position.set(-66.68, floorY + (fasciaBotY - floorY) * 0.5, -21.24);
    group.add(leftPortalPier, rightPortalPier);

    // 3C. Deep Warm Sunlit 3D Cotton On Retail Stage (z = -21.86 .. -20.58 -> 100% IN FRONT OF legacy z=-22.00 gold mullions!)
    const stageD = 1.28;
    const stageCZ = -21.22;
    const intFloor = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.20, 0.04, stageD + 0.12), warmCreamFloorMat);
    intFloor.position.set(portCX, floorY + 0.026, stageCZ);
    const intCeil = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.20, 0.08, stageD + 0.12), warmCreamWallMat);
    intCeil.position.set(portCX, fasciaBotY - 0.04, stageCZ);
    group.add(intFloor, intCeil);

    // Warm golden sunlit Denim Lab & Apparel rear wall cleanly sealing z = -21.86 (capped <= 0.26 emissive -> ultra-crisp racks!)
    const backTex = createCottonOnBackwallTexture(THREE);
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      emissive: '#ffe6b8',
      emissiveMap: backTex,
      emissiveIntensity: 0.26,
      roughness: 0.44
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(portW - 0.24, fasciaBotY - floorY - 0.04), backMat);
    backWall.position.set(portCX, floorY + (fasciaBotY - floorY) * 0.5, -21.86);
    group.add(backWall);

    // Bright warm recessed interior ceiling troffers + black architectural spotlight track rail
    const intLightGeo = new THREE.BoxGeometry(1.55, 0.035, 0.52);
    for (const lx of [-77.6, -74.5, -71.5, -68.6]) {
      const panel = new THREE.Mesh(intLightGeo, warmIntLightMat);
      panel.position.set(lx, fasciaBotY - 0.085, -21.22);
      group.add(panel);
    }
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.8, 0.04, 0.05), darkMetalMat);
    trackRail.position.set(portCX, fasciaBotY - 0.13, -20.88);
    group.add(trackRail);
    const spotCanGeo = new THREE.CylinderGeometry(0.048, 0.06, 0.12, 8);
    for (let sx = -78.2; sx <= -67.8; sx += 1.75) {
      const can = new THREE.Mesh(spotCanGeo, darkMetalMat);
      can.position.set(sx, fasciaBotY - 0.21, -20.88);
      can.rotation.set(0.32, 0, 0);
      group.add(can);
    }

    // Sleek warm-ivory interior feature pier cleanly wrapping legacy G106B/G108 pier flutes at x = -75.80 (-76.34..-75.24, z = -21.88..-21.38)
    const pierWrap = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, fasciaBotY - floorY - 0.04, 0.50),
      warmCreamWallMat
    );
    pierWrap.position.set(-75.79, floorY + (fasciaBotY - floorY) * 0.5, -21.63);
    const posterTex = createCottonOnPosterTexture(THREE);
    const posterMat = new THREE.MeshStandardMaterial({
      map: posterTex,
      emissive: '#fff0d4',
      emissiveMap: posterTex,
      emissiveIntensity: 0.24,
      roughness: 0.28
    });
    const posterMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.12), posterMat);
    posterMesh.position.set(-75.79, floorY + 1.98, -21.37);
    group.add(pierWrap, posterMesh);

    // Signature round satin warm-grey structural interior pillar cleanly under 'COTTON ON' (-70.80, -21.10, ZERO clipping!)
    const intPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, fasciaBotY - floorY - 0.04, 20),
      warmIntPillarMat
    );
    intPillar.position.set(-70.80, floorY + (fasciaBotY - floorY) * 0.5, -21.10);
    const intPillarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 0.12, 20),
      satinSilverTrimMat
    );
    intPillarBase.position.set(-70.80, floorY + 0.08, -21.10);
    group.add(intPillar, intPillarBase);

    // 3D. 4 Elevated Sculpted Torso Display Mannequins on Tall Steel Stems & Crisp White Plinths (rich high-contrast garments!)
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
    const plinthGeo = new THREE.BoxGeometry(0.50, 0.70, 0.46);
    const stemGeo = new THREE.CylinderGeometry(0.022, 0.030, 0.90, 6);
    const torsoGeo = new THREE.BoxGeometry(0.44, 0.62, 0.21);
    const shoulderGeo = new THREE.BoxGeometry(0.56, 0.21, 0.19);
    const sleeveGeo = new THREE.BoxGeometry(0.13, 0.32, 0.15);
    const neckGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.13, 6);

    const elevatedMannequins = [
      { x: -77.35, z: -21.05, matIdx: 0, rotY: 0.18 },
      { x: -74.45, z: -21.02, matIdx: 1, rotY: -0.05 },
      { x: -72.60, z: -21.06, matIdx: 2, rotY: -0.15 },
      { x: -68.90, z: -21.05, matIdx: 4, rotY: -0.22 }
    ];
    for (const m of elevatedMannequins) {
      const mg = new THREE.Group();
      mg.position.set(m.x, floorY + 0.05, m.z);
      mg.rotation.set(0, m.rotY, 0);

      const plinth = new THREE.Mesh(plinthGeo, crispWhiteMat);
      plinth.position.set(0, 0.35, 0);
      const stem = new THREE.Mesh(stemGeo, brushedSteelMat);
      stem.position.set(0, 1.15, 0);
      const oMat = outfitMats[m.matIdx];
      const torso = new THREE.Mesh(torsoGeo, oMat);
      torso.position.set(0, 1.84, 0);
      const sh = new THREE.Mesh(shoulderGeo, oMat);
      sh.position.set(0, 2.04, 0);
      const slL = new THREE.Mesh(sleeveGeo, oMat);
      slL.position.set(-0.28, 1.90, 0);
      slL.rotation.set(0, 0, 0.14);
      const slR = new THREE.Mesh(sleeveGeo, oMat);
      slR.position.set(0.28, 1.90, 0);
      slR.rotation.set(0, 0, -0.14);
      const neck = new THREE.Mesh(neckGeo, lightOakMat);
      neck.position.set(0, 2.19, 0);

      mg.add(plinth, stem, torso, sh, slL, slR, neck);
      group.add(mg);
    }

    // 4 Standing Steel & Light-Oak 3D Apparel Racks Loaded w/ Hanging Garments
    const rackPostGeo = new THREE.CylinderGeometry(0.020, 0.020, 1.52, 6);
    const rackBarUnitGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6);
    const rackFootGeo = new THREE.BoxGeometry(0.07, 0.036, 0.48);
    const garmentGeo = new THREE.BoxGeometry(0.072, 0.70, 0.38);
    const hangerHookGeo = new THREE.BoxGeometry(0.018, 0.08, 0.34);

    function addApparelRack(cx, cz, len, seed) {
      const rg = new THREE.Group();
      rg.position.set(cx, floorY + 0.05, cz);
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

    addApparelRack(-78.10, -21.52, 1.75, 1);
    addApparelRack(-73.95, -21.54, 2.05, 4);
    addApparelRack(-71.85, -21.56, 1.75, 2);
    addApparelRack(-68.35, -21.52, 1.85, 6);

    // 3 Warm Light-Oak Nesting Merchandising Tables w/ Neatly Folded Denim & Tee Stacks
    const tblTopGeo = new THREE.BoxGeometry(1.42, 0.055, 0.72);
    const tblLegGeo = new THREE.BoxGeometry(0.05, 0.74, 0.05);
    const foldGeo = new THREE.BoxGeometry(0.28, 0.062, 0.24);
    const signCardGeo = new THREE.BoxGeometry(0.22, 0.30, 0.022);

    function addMerchTable(cx, cz, seed) {
      const tg = new THREE.Group();
      tg.position.set(cx, floorY + 0.05, cz);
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

    addMerchTable(-77.70, -20.92, 2);
    addMerchTable(-73.45, -20.92, 5);
    addMerchTable(-68.90, -20.92, 1);

    // Calibrated warm golden retail PointLight (rich warm bounce without washing out racks or floor reflections!)
    const cottonWarmLight = new THREE.PointLight('#ffdca6', 1.15, 13.0, 1.6);
    cottonWarmLight.position.set(-72.8, floorY + 2.75, -20.65);
    group.add(cottonWarmLight);
  }

  // ==========================================================================
  // 4. MID-RIGHT COOL-WHITE & COBALT-BLUE BOUTIQUE PORTAL RETURN (sx=59%..66%)
  //    Flush with Cotton On at z = -20.55 (capped emissive -> ZERO bloom orb!)
  // ==========================================================================
  {
    const rbXMin = -66.75;
    const rbXMax = -62.55;
    const rbW = rbXMax - rbXMin;
    const rbCX = (rbXMin + rbXMax) * 0.5;
    const rbTex = createRightBoutiqueFasciaTexture(THREE);
    const rbFasciaMat = new THREE.MeshStandardMaterial({
      map: rbTex,
      emissive: '#dceaff',
      emissiveMap: rbTex,
      emissiveIntensity: 0.38,
      roughness: 0.28
    });

    const rbFascia = new THREE.Mesh(
      new THREE.BoxGeometry(rbW, 1.14, 1.38),
      [crispWhiteMat, crispWhiteMat, crispWhiteMat, coolBlueWhiteGlowMat, rbFasciaMat, crispWhiteMat]
    );
    rbFascia.position.set(rbCX, floorY + 3.85, -21.24);
    group.add(rbFascia);

    // Clean satin white return pier (widened to seal legacy gold SA SA flute sliver) + royal-cobalt display column
    const rbBack = new THREE.Mesh(new THREE.PlaneGeometry(rbW - 0.1, 3.28), warmCreamWallMat);
    rbBack.position.set(rbCX, floorY + 1.64, -21.85);
    const rbPier = new THREE.Mesh(new THREE.BoxGeometry(0.86, 3.28, 1.28), coolBlueWhiteGlowMat);
    rbPier.position.set(rbXMin + 0.44, floorY + 1.64, -21.24);
    const cobaltCol = new THREE.Mesh(new THREE.BoxGeometry(0.68, 3.24, 0.58), cobaltFeatureMat);
    cobaltCol.position.set(-65.45, floorY + 1.62, -21.10);
    cobaltCol.rotation.set(0, 0.22, 0);
    group.add(rbBack, rbPier, cobaltCol);
  }

  // ==========================================================================
  // 5. FAR-LEFT FORE/MIDGROUND SLOPED OLD WING 'ANTA SUPERSTORE' ESCALATOR
  //    + DARK CHARCOAL WINDOW-MULLIONED BAY & UNOBSTRUCTED GLOWING BLUE-WHITE
  //      LED APPAREL LOOKBOOK SCREEN BEHIND (sx = 15.7%..26.4%, sy = 48.2%..57.6%!)
  // ==========================================================================
  {
    // 5A. Dark Matte-Charcoal Window-Mullioned Bay Behind Escalator (x = -88.8 .. -79.35, z = -20.75)
    const bayXMin = -88.8;
    const bayXMax = -79.35;
    const bayW = bayXMax - bayXMin;
    const bayCX = (bayXMin + bayXMax) * 0.5;
    const bayH = 4.44; // floorY .. 10.44

    const darkBayWall = new THREE.Mesh(new THREE.BoxGeometry(bayW, bayH, 1.24), darkMetalMat);
    darkBayWall.position.set(bayCX, floorY + bayH * 0.5, -21.37);
    group.add(darkBayWall);

    // Dimly lit upper mezzanine glazed gallery panes framed by crisp black steel window mullions above LED screen
    const mezGlassMat = new THREE.MeshStandardMaterial({
      color: '#3c362d',
      emissive: '#75644d',
      emissiveIntensity: 0.36,
      roughness: 0.24,
      metalness: 0.16
    });
    const mezPane = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.5, 0.88), mezGlassMat);
    mezPane.position.set(bayCX, floorY + 3.96, -20.73);
    group.add(mezPane);

    const mullionVGeo = new THREE.BoxGeometry(0.08, 0.96, 0.10);
    for (let mx = bayXMin + 0.5; mx <= bayXMax - 0.3; mx += 1.32) {
      const mv = new THREE.Mesh(mullionVGeo, darkMetalMat);
      mv.position.set(mx, floorY + 3.96, -20.70);
      group.add(mv);
    }
    const mullionHGeo = new THREE.BoxGeometry(bayW, 0.085, 0.12);
    for (const my of [floorY + 3.54, floorY + 3.98, floorY + 4.40]) {
      const mh = new THREE.Mesh(mullionHGeo, darkMetalMat);
      mh.position.set(bayCX, my, -20.69);
      group.add(mh);
    }

    // 5B. UNOBSTRUCTED Crisp Backlit Blue-White LED Apparel Screen (emissive capped <= 0.72 -> vivid apparel graphics!)
    const ledMaps = createBacklitLedApparelMaps(THREE);
    const ledScreenMat = new THREE.MeshStandardMaterial({
      map: ledMaps.map,
      emissive: '#e6f3ff',
      emissiveMap: ledMaps.emissiveMap,
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.08
    });
    const ledW = 5.75;
    const ledH = 2.10;
    const ledCX = -82.35; // -85.22 .. -79.48
    const ledCY = floorY + 2.50; // 7.45 .. 9.55 -> cleanly ABOVE escalator landing handrail (sy=44.4% < 48.2%!)
    const ledBezel = new THREE.Mesh(new THREE.BoxGeometry(ledW + 0.18, ledH + 0.16, 0.14), darkMetalMat);
    ledBezel.position.set(ledCX, ledCY, -20.70);
    const ledFace = new THREE.Mesh(new THREE.PlaneGeometry(ledW, ledH), ledScreenMat);
    ledFace.position.set(ledCX, ledCY, -20.62);
    group.add(ledBezel, ledFace);

    // Gentle cool cyan-white PointLight casting cool specular contrast onto escalator glass & floor
    const ledCoolLight = new THREE.PointLight('#bce0ff', 0.85, 10.0, 1.6);
    ledCoolLight.position.set(-82.0, floorY + 2.5, -19.2);
    group.add(ledCoolLight);

    // 5C. Sloped 3D Old Wing Escalator Clad in Crimson 'ANTA SUPERSTORE' Side Wrap
    //     Shifted cleanly to xTop = -83.8 (y=9.75) -> xToe = -76.4 (y=6.26), landing -76.4..-74.8
    //     so the entire backlit LED apparel screen shines 100% unobstructed directly above the landing!
    const escZ = -15.40;
    const escW = 1.64;
    const halfEscW = escW * 0.5;
    const xTop = -83.80;
    const yTop = floorY + 3.75; // 9.75
    const xToe = -76.40;
    const yToe = floorY + 0.26; // 6.26
    const dx = xToe - xTop; // 7.40m
    const dy = yTop - yToe; // 3.49m
    const slopeLen = Math.hypot(dx, dy); // 8.18m
    const slopeAng = Math.atan2(dy, dx); // 0.4407 rad (25.25°)
    const midX = (xTop + xToe) * 0.5; // -80.10
    const midY = (yTop + yToe) * 0.5; // 8.005

    const trussCore = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.84, escW - 0.06), darkMetalMat);
    trussCore.position.set(midX, midY - 0.14, escZ);
    trussCore.rotation.set(0, 0, -slopeAng);
    const trussSoffit = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.06, escW + 0.02), brushedSteelMat);
    trussSoffit.position.set(midX, midY - 0.58, escZ);
    trussSoffit.rotation.set(0, 0, -slopeAng);
    group.add(trussCore, trussSoffit);

    const antaPanelLen = slopeLen + 0.10;
    const antaPanelH = 0.90;
    const antaTex = createAntaWrapTexture(THREE, antaPanelLen, antaPanelH);
    const antaMat = new THREE.MeshStandardMaterial({
      map: antaTex,
      emissive: '#38080a',
      emissiveMap: antaTex,
      emissiveIntensity: 0.20,
      roughness: 0.28,
      metalness: 0.10
    });
    const antaPanel = new THREE.Mesh(
      new THREE.BoxGeometry(antaPanelLen, antaPanelH, 0.06),
      [darkMetalMat, darkMetalMat, brushedSteelMat, darkMetalMat, antaMat, darkMetalMat]
    );
    antaPanel.position.set(midX, midY - 0.12, escZ + halfEscW + 0.02);
    antaPanel.rotation.set(0, 0, -slopeAng);

    const rearSkirt = new THREE.Mesh(new THREE.BoxGeometry(antaPanelLen, antaPanelH, 0.05), brushedSteelMat);
    rearSkirt.position.set(midX, midY - 0.12, escZ - halfEscW - 0.02);
    rearSkirt.rotation.set(0, 0, -slopeAng);
    group.add(antaPanel, rearSkirt);

    // 20 Stepped Brushed-Aluminum Ribbed Escalator Treads
    const treadTex = createEscalatorTreadTexture(THREE);
    const treadMat = new THREE.MeshStandardMaterial({ map: treadTex, roughness: 0.42, metalness: 0.65 });
    const stepGeo = new THREE.BoxGeometry(0.38, 0.18, escW - 0.24);
    const numSteps = 20;
    for (let i = 0; i < numSteps; i++) {
      const t = (i + 0.5) / numSteps;
      const step = new THREE.Mesh(stepGeo, treadMat);
      step.position.set(xToe - t * dx, yToe - 0.16 + t * dy, escZ);
      group.add(step);
    }

    // Horizontal Lower Landing Deck + Brushed Stainless Comb Plate (x = -76.4 .. -74.6)
    const landLen = 1.60;
    const landCX = xToe + landLen * 0.45;
    const landDeck = new THREE.Mesh(new THREE.BoxGeometry(landLen, 0.22, escW + 0.04), brushedSteelMat);
    landDeck.position.set(landCX, floorY + 0.11, escZ);
    const combPlate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.008, escW + 0.08), brushedSteelMat);
    combPlate.position.set(xToe + 1.50, floorY + 0.030, escZ);
    group.add(landDeck, combPlate);
    addContactShadow(landCX + 0.1, escZ, 2.7, escW + 0.6);

    // Dual Frameless Tempered Glass Balustrades + Chrome Shoes + Matte-Black Moving Handrails w/ Curved Newels
    const glassSlopeGeo = new THREE.BoxGeometry(slopeLen, 0.90, 0.026);
    const glassFlatGeo = new THREE.BoxGeometry(1.32, 0.88, 0.026);
    const shoeSlopeGeo = new THREE.BoxGeometry(slopeLen, 0.11, 0.085);
    const shoeFlatGeo = new THREE.BoxGeometry(1.36, 0.13, 0.085);
    const railSlopeGeo = new THREE.BoxGeometry(slopeLen + 0.06, 0.08, 0.092);
    const railFlatGeo = new THREE.BoxGeometry(1.30, 0.08, 0.092);
    const newelCurveGeo = new THREE.TorusGeometry(0.34, 0.042, 8, 14, Math.PI);
    const newelHousingGeo = new THREE.BoxGeometry(0.36, 0.68, 0.11);

    for (const zSide of [-1, 1]) {
      const bz = escZ + zSide * (halfEscW - 0.03);
      const gSlope = new THREE.Mesh(glassSlopeGeo, escalatorGlassMat);
      gSlope.position.set(midX, midY + 0.66, bz);
      gSlope.rotation.set(0, 0, -slopeAng);
      const sSlope = new THREE.Mesh(shoeSlopeGeo, brushedSteelMat);
      sSlope.position.set(midX, midY + 0.25, bz);
      sSlope.rotation.set(0, 0, -slopeAng);
      const rSlope = new THREE.Mesh(railSlopeGeo, handrailRubberMat);
      rSlope.position.set(midX, midY + 1.13, bz);
      rSlope.rotation.set(0, 0, -slopeAng);

      const gFlat = new THREE.Mesh(glassFlatGeo, escalatorGlassMat);
      gFlat.position.set(xToe + 0.64, floorY + 0.62, bz);
      const sFlat = new THREE.Mesh(shoeFlatGeo, brushedSteelMat);
      sFlat.position.set(xToe + 0.64, floorY + 0.22, bz);
      const rFlat = new THREE.Mesh(railFlatGeo, handrailRubberMat);
      rFlat.position.set(xToe + 0.62, floorY + 1.08, bz);
      const newelCurve = new THREE.Mesh(newelCurveGeo, handrailRubberMat);
      newelCurve.position.set(xToe + 1.26, floorY + 0.74, bz);
      newelCurve.rotation.set(0, 0, -Math.PI / 2);
      const newelBox = new THREE.Mesh(newelHousingGeo, brushedSteelMat);
      newelBox.position.set(xToe + 1.20, floorY + 0.38, bz);

      group.add(gSlope, sSlope, rSlope, gFlat, sFlat, rFlat, newelCurve, newelBox);
    }

    // Authentic Yellow-and-Black Escalator Safety Caution Decal
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({ map: cautionTex, roughness: 0.34, metalness: 0.06 });
    const cautionPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), cautionMat);
    cautionPlate.position.set(xToe + 0.56, floorY + 0.52, escZ + halfEscW + 0.03);
    group.add(cautionPlate);

    // Tidy architectural underside plinth & muted-taupe store-ops crates beneath escalator skirt
    const underCrate1 = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.84, 0.72), crateTaupeMat);
    underCrate1.position.set(-78.30, floorY + 0.42, escZ + 0.42);
    const underCrate2 = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.58, 0.66), crateTaupeMat);
    underCrate2.position.set(-78.45, floorY + 1.13, escZ + 0.40);
    const underBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, escW + 0.02), darkMetalMat);
    underBase.position.set(-79.9, floorY + 0.14, escZ);
    group.add(underCrate1, underCrate2, underBase);

    // 3 Matte-Black Safety Stanchion Posts w/ Taut Retractable Belt
    const postCylGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.88, 8);
    const postBaseGeo = new THREE.CylinderGeometry(0.15, 0.16, 0.03, 12);
    for (const sx of [-78.2, -76.7, -75.2]) {
      const post = new THREE.Mesh(postCylGeo, darkMetalMat);
      post.position.set(sx, floorY + 0.46, -13.95);
      const base = new THREE.Mesh(postBaseGeo, darkMetalMat);
      base.position.set(sx, floorY + 0.043, -13.95);
      group.add(post, base);
      addContactShadow(sx, -13.95, 0.40, 0.40);
    }
    const beltSpan = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.045, 0.012), darkMetalMat);
    beltSpan.position.set(-76.7, floorY + 0.81, -13.95);
    group.add(beltSpan);

    // Far-left Foreground Concierge/Directory Pedestal Cabinet w/ Illuminated Circular '1U' Badge (nudged left clear of ANTA letters!)
    const pedTex = createLeftPedestalTexture(THREE);
    const pedFaceMat = new THREE.MeshStandardMaterial({
      map: pedTex,
      emissive: '#ffffff',
      emissiveMap: pedTex,
      emissiveIntensity: 0.35,
      roughness: 0.28
    });
    const pedBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.76, 0.48),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, pedFaceMat, darkMetalMat]
    );
    pedBox.position.set(-79.05, floorY + 0.90, -13.10);
    pedBox.rotation.set(0, 0.34, 0);
    group.add(pedBox);
    addContactShadow(-79.05, -13.10, 0.88, 0.76);
  }

  // ==========================================================================
  // 6. CRISP WHITE RECESSED COVE CORRIDOR CEILING (y = 10.88)
  //    - ZERO clipped far-left black box (continuous smooth stepped white soffit!)
  //    - Softly recessed glowing circular cans (ZERO harsh black comic rings!)
  //    - Centered frosted rectangular light trough, glowing left cove LED & vents!
  // ==========================================================================
  {
    const ceilY = floorY + 4.88; // 10.88

    // Main Pure-White Corridor Ceiling Plaster Slab + South Bulkhead + North Valance (links 10.88 -> Cotton On top 10.42!)
    const mainCeilW = 38.0;
    const mainCeilD = 11.40;
    const mainCeilCX = -70.6;
    const mainCeilCZ = -15.88;
    const mainCeil = new THREE.Mesh(new THREE.BoxGeometry(mainCeilW, 0.14, mainCeilD), whiteCeilMat);
    mainCeil.position.set(mainCeilCX, ceilY + 0.07, mainCeilCZ);
    const southBulkhead = new THREE.Mesh(new THREE.BoxGeometry(mainCeilW, 0.56, 0.18), whiteCeilMat);
    southBulkhead.position.set(mainCeilCX, ceilY + 0.28, -10.18);
    const northValance = new THREE.Mesh(new THREE.BoxGeometry(36.0, 0.48, 1.10), whiteCeilMat);
    northValance.position.set(-72.0, floorY + 4.65, -21.05);
    const leftWingCeil = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.52, 1.25), whiteCeilMat);
    leftWingCeil.position.set(-80.5, ceilY + 0.26, -9.65);
    group.add(mainCeil, southBulkhead, northValance, leftWingCeil);

    // Stepped Upper-Left Recessed Escalator Cove + Continuous Bright Glowing White LED Strip!
    const coveP0 = new THREE.Vector3(-73.8, ceilY - 0.18, -10.2);
    const coveP1 = new THREE.Vector3(-80.8, ceilY - 0.18, -20.5);
    const coveVec = coveP1.clone().sub(coveP0);
    const coveLen = coveVec.length();
    const coveMid = coveP0.clone().add(coveP1).multiplyScalar(0.5);
    const coveYaw = Math.atan2(coveVec.x, coveVec.z);

    const coveStepBeam = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, coveLen), whiteCeilMat);
    coveStepBeam.position.set(coveMid.x - 0.24, ceilY - 0.13, coveMid.z);
    coveStepBeam.rotation.set(0, coveYaw, 0);
    const coveLedStrip = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.055, coveLen - 0.2), pureWhiteLedMat);
    coveLedStrip.position.set(coveMid.x + 0.02, ceilY - 0.16, coveMid.z);
    coveLedStrip.rotation.set(0, coveYaw, 0);
    group.add(coveStepBeam, coveLedStrip);

    // Smooth upper-left stepped white plaster soffit strictly left of the diagonal LED cove (ZERO overhang or stray clipped box at sx 0..2%!)
    const coveTan = coveVec.clone().normalize();
    const coveNormRight = new THREE.Vector3(-coveTan.z, 0, coveTan.x);
    const leftEscalatorBulkhead = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.28, coveLen + 2.4), whiteCeilMat);
    leftEscalatorBulkhead.position.set(
      coveMid.x - coveNormRight.x * 3.85,
      ceilY - 0.14,
      coveMid.z - coveNormRight.z * 3.85
    );
    leftEscalatorBulkhead.rotation.set(0, coveYaw, 0);
    group.add(leftEscalatorBulkhead);

    // Centered Rectangular Frosted Recessed Ceiling Light Trough
    const trCX = -70.35;
    const trCZ = -16.65;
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
    const trFrameN = new THREE.Mesh(new THREE.BoxGeometry(trW + 0.16, 0.09, 0.08), crispWhiteMat);
    trFrameN.position.set(trCX, ceilY - 0.035, trCZ - trL * 0.5 - 0.04);
    const trFrameS = new THREE.Mesh(new THREE.BoxGeometry(trW + 0.16, 0.09, 0.08), crispWhiteMat);
    trFrameS.position.set(trCX, ceilY - 0.035, trCZ + trL * 0.5 + 0.04);
    const trFrameW = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, trL), crispWhiteMat);
    trFrameW.position.set(trCX - trW * 0.5 - 0.04, ceilY - 0.035, trCZ);
    const trFrameE = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, trL), crispWhiteMat);
    trFrameE.position.set(trCX + trW * 0.5 + 0.04, ceilY - 0.035, trCZ);
    const trDiffuser = new THREE.Mesh(new THREE.PlaneGeometry(trW, trL), troughMat);
    trDiffuser.rotation.set(Math.PI / 2, 0, 0);
    trDiffuser.position.set(trCX, ceilY - 0.012, trCZ);
    group.add(trFrameN, trFrameS, trFrameW, trFrameE, trDiffuser);

    // 10 Softly Recessed Glowing Circular Downlight Cans (satin-white bezel + pale-silver cone + soft glow halo — ZERO harsh black outlines!)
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
      [-71.2, -12.0], [-72.8, -14.8], [-74.3, -17.6], [-75.8, -19.8],
      [-67.6, -12.2], [-68.0, -15.2], [-68.6, -18.0], [-69.2, -19.9],
      [-62.4, -13.8], [-63.0, -17.6]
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

    // Subtle slim brushed-chrome ceiling fire sprinklers (no heavy black spikes!)
    const sprinklerGeo = new THREE.CylinderGeometry(0.010, 0.016, 0.048, 6);
    for (const [sx, sz] of [[-70.2, -12.8], [-68.8, -13.6], [-72.2, -16.8], [-70.4, -19.4]]) {
      const sp = new THREE.Mesh(sprinklerGeo, satinSilverTrimMat);
      sp.position.set(sx, ceilY - 0.024, sz);
      group.add(sp);
    }

    // 5 Clean Recessed Stainless Louvered Ventilation Grilles across Corridor Ceiling
    const ventTex = createVentGrilleTexture(THREE);
    const ventMat = new THREE.MeshStandardMaterial({ map: ventTex, roughness: 0.36, metalness: 0.44 });
    const ventGeo = new THREE.PlaneGeometry(1, 1);
    const ventCoords = [
      { x: -72.0, z: -13.4, w: 0.72, d: 0.34 },
      { x: -68.2, z: -16.6, w: 0.72, d: 0.34 },
      { x: -73.8, z: -19.2, w: 1.15, d: 0.36 },
      { x: -69.6, z: -20.1, w: 1.35, d: 0.36 },
      { x: -77.4, z: -20.1, w: 1.35, d: 0.36 }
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
