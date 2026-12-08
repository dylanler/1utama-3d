// ============================================================================
// POV-13 AAA HERO BUILDER (Round-35 100% Real-World 1 Utama Fidelity)
// Old Wing G Centre Court:
//  1. Silky Mirror-Brushed Stainless-Steel 'CENTRE COURT' Column Wraps w/
//     4-Row Diagonal Diamond Terracotta Collars, Precision Retaining Rings &
//     Dual-Sided Emblem on all 4 GF North Centre Court structural columns
//     (x = -99, -82, -65, -49, z = -11.3) — 100% 360° open & walkable around!
//  2. Real Perimeter 'COTTON ON' Flagship strictly inside G108-G109
//     (x ∈ [-75.80, -66.40], satin crimson fascia, micro-lot plaque & 3D
//      extruded white channel letters z <= -21.52, deep sunlit 3D apparel
//      interior z ∈ [-25.52, -22.25] w/ finished side walls, POS counter & EAS)
//  3. Real Perimeter Glazed Fashion Lookbook Showcase Bay (G106B,
//     x ∈ [-80.16, -75.92]) Dark-Mullioned Bay & Vibrant Glowing Blue-White
//     Backlit 4-Panel Editorial LED Lookbook strictly inside z <= -21.60!
//  4. Real 360°-Finished GF->1F Old Wing Centre Court Escalator Flight rising
//     cleanly from GF floor (-73.70, 6.22, -13.80) up into the solid 1F North
//     soffit (-84.20, 12.0, -13.40) w/ dual-sided crimson 'ANTA SUPERSTORE'
//     directional ad wraps (pointing to official New Wing LG306 Oval),
//     tempered glass balustrades, LED skirt glow, green entry indicators,
//     brushed-silver soffit & safety stanchions (7.5m+ open North walkway)
//     + cohesive flush crimson ANTA branding on existing ow-west-up-1!
//  5. Warm Travertine Floor Wash, Brass Bay Dividers, Flush Red Perimeter
//     Hairline (y = 6.028) & Crisp Recessed White Corridor Ceiling Soffit
//     (y = 11.34) w/ Atrium-Rim LED Cove, Diagonal Cove, Frosted Troughs,
//     Downlights & Vent Grilles!
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['G108-G109', 'G106B'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    srgb = true,
    wrapS = THREE.ClampToEdgeWrapping,
    wrapT = THREE.ClampToEdgeWrapping,
    repeatX = 1,
    repeatY = 1,
    isSignage = false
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
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.anisotropy = 8;
  } else {
    tex.anisotropy = 2;
  }
  tex.needsUpdate = true;
  return tex;
}

function fillFitText(ctx, text, x, y, maxW, fontSize, weight, family) {
  ctx.font = `${weight} ${fontSize}px ${family}`;
  fitFillText(ctx, text, x, y, maxW, 10);
}

// ============================================================================
// 3D EXTRUDED WHITE BACKLIT CHANNEL LETTER BUILDER ('COTTON ON')
// ============================================================================
function buildExtrudedCottonOnLetters(THREE, faceMat, sideMat, centerX, centerY, backZ, letterH = 0.54, depth = 0.056) {
  const grp = new THREE.Group();
  const extrudeOpts = { depth, bevelEnabled: false, curveSegments: 8 };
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
      const segs = 12;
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

// 1. Bright Mirror-Brushed Stainless-Steel Chrome Cylinder Maps
function createSmoothChromeMaps(THREE) {
  const map = makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.00, '#a6aeb8');
    g.addColorStop(0.10, '#dce2e9');
    g.addColorStop(0.20, '#88919c');
    g.addColorStop(0.32, '#f4f7fa');
    g.addColorStop(0.42, '#b4bcc6');
    g.addColorStop(0.49, '#ffffff');
    g.addColorStop(0.55, '#d5dce4');
    g.addColorStop(0.64, '#929aa5');
    g.addColorStop(0.75, '#eef2f7');
    g.addColorStop(0.86, '#8d96a1');
    g.addColorStop(0.95, '#cbd2dc');
    g.addColorStop(1.00, '#a6aeb8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(232,238,246,0.28)');
    vg.addColorStop(0.30, 'rgba(255,255,255,0.10)');
    vg.addColorStop(0.76, 'rgba(206,194,174,0.10)');
    vg.addColorStop(1.00, 'rgba(222,202,168,0.28)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    const glints = [
      [w * 0.44, h * 0.14, 26, 48, 0.44],
      [w * 0.56, h * 0.18, 22, 44, 0.40],
      [w * 0.50, h * 0.08, 36, 30, 0.34],
      [w * 0.48, h * 0.94, 44, 24, 0.24]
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
      ctx.fillStyle = 'rgba(34,40,48,0.28)';
      ctx.fillRect(sx, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,0.30)';
      ctx.fillRect(sx + 2, 0, 1, h);
    }
  }, { srgb: true, wrapS: THREE.RepeatWrapping });

  const roughnessMap = makeCanvasTex(THREE, 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, 'rgb(30,30,30)');
    g.addColorStop(0.35, 'rgb(22,22,22)');
    g.addColorStop(0.55, 'rgb(34,34,34)');
    g.addColorStop(0.80, 'rgb(24,24,24)');
    g.addColorStop(1.0, 'rgb(30,30,30)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: false, wrapS: THREE.RepeatWrapping });

  return { map, roughnessMap };
}

// 2. Exact Old Wing Terracotta 'CENTRE COURT' Column Wrap (1024x1024, 1:1 Metric Calibrated!)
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

    // Crisp satin-cream architectural pinstripes framing both diamond collars
    ctx.fillStyle = '#f3e5c8';
    ctx.fillRect(0, bandH, w, 4);
    ctx.fillRect(0, h - bandH - 4, w, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, bandH + 4, w, 3);
    ctx.fillRect(0, h - bandH - 7, w, 3);

    // Subtle vertical printed-vinyl sheen across terracotta cladding
    const sheenG = ctx.createLinearGradient(0, 0, w, 0);
    sheenG.addColorStop(0.0, 'rgba(255,255,255,0.00)');
    sheenG.addColorStop(0.24, 'rgba(255,244,232,0.06)');
    sheenG.addColorStop(0.50, 'rgba(255,255,255,0.02)');
    sheenG.addColorStop(0.76, 'rgba(255,244,232,0.06)');
    sheenG.addColorStop(1.0, 'rgba(255,255,255,0.00)');
    ctx.fillStyle = sheenG;
    ctx.fillRect(0, bandH + 7, w, h - 2 * bandH - 14);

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
      fitFillText(ctx, 'CENTRE', 0, 174, 340);
      fitFillText(ctx, 'COURT', 0, 244, 340);
      ctx.restore();
    };

    drawEmblemAndTitle(w * 0.5);
    drawEmblemAndTitle(0);
    drawEmblemAndTitle(w);
  }, { srgb: true, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, isSignage: true });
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

// 3B. Crisp Brushed-Steel Micro-Lot Plaque ('LOT G108-G109') for Cotton On Fascia (256x64)
function createLotPlaqueTexture(THREE, lotText) {
  return makeCanvasTex(THREE, 256, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, '#1f232a');
    g.addColorStop(0.5, '#171a20');
    g.addColorStop(1.0, '#232830');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4dbe4';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 24px "Montserrat", "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, lotText, w * 0.5, h * 0.5 + 1, w * 0.86);
  }, { srgb: true, isSignage: true });
}

// 3C. Crisp Cotton On Table-Top Merchandising Promo Card Texture (256x384)
function createCottonPromoCardTexture(THREE) {
  return makeCanvasTex(THREE, 256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#faf7f2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b81c1c';
    ctx.fillRect(0, 0, w, 68);
    ctx.strokeStyle = '#d4c9b8';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 26px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'COTTON ON', w * 0.5, 34, w * 0.84);
    ctx.fillStyle = '#18181b';
    ctx.font = '800 24px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'EVERYDAY', w * 0.5, 128, w * 0.84);
    fitFillText(ctx, 'ESSENTIALS', w * 0.5, 162, w * 0.84);
    ctx.fillStyle = '#b81c1c';
    ctx.fillRect(28, 198, w - 56, 72);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, '2 FOR RM99', w * 0.5, 234, w * 0.78);
    ctx.fillStyle = '#3f3f46';
    ctx.font = '700 18px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'DENIM FROM RM129', w * 0.5, 310, w * 0.84);
    ctx.fillStyle = '#71717a';
    ctx.font = '600 14px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'MIX & MATCH IN-STORE', w * 0.5, 344, w * 0.84);
  }, { srgb: true, isSignage: true });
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

    // Subtle horizontal slatwall groove lines for authentic Cotton On retail millwork
    ctx.fillStyle = 'rgba(138,108,72,0.12)';
    for (let sy = 64; sy < 430; sy += 18) {
      ctx.fillRect(0, sy, w, 2);
    }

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
  }, { srgb: true, isSignage: true });
}

// 5. Cotton On Warm Interior Lookbook Poster (512x1024 Hi-DPI Signage)
function createCottonOnPosterTexture(THREE) {
  return makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fff7e8');
    bg.addColorStop(0.65, '#f0dec0');
    bg.addColorStop(1.0, '#dec59f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#b81c1c';
    ctx.fillRect(0, 0, w, 128);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 58px "Montserrat", "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, 'COTTON ON', w * 0.5, 66, w * 0.84);

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(44, 172, w - 88, 560);
    ctx.strokeStyle = '#d4bf9d';
    ctx.lineWidth = 6;
    ctx.strokeRect(44, 172, w - 88, 560);

    // Subtle studio backdrop glow inside frame
    const sg = ctx.createRadialGradient(w * 0.5, 420, 24, w * 0.5, 420, 220);
    sg.addColorStop(0, 'rgba(240,224,196,0.45)');
    sg.addColorStop(1, 'rgba(255,253,248,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(48, 176, w - 96, 552);

    // Indigo heavyweight pocket tee illustration with collar rib & stitching
    ctx.fillStyle = '#253b60';
    ctx.beginPath();
    ctx.moveTo(188, 268);
    ctx.lineTo(324, 268);
    ctx.lineTo(392, 348);
    ctx.lineTo(348, 400);
    ctx.lineTo(320, 368);
    ctx.lineTo(320, 612);
    ctx.lineTo(192, 612);
    ctx.lineTo(192, 368);
    ctx.lineTo(164, 400);
    ctx.lineTo(120, 348);
    ctx.closePath();
    ctx.fill();

    // Draped fabric highlights & chest pocket
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(216, 288, 22, 304);
    ctx.fillRect(280, 300, 16, 292);
    ctx.fillStyle = '#1e3252';
    ctx.fillRect(268, 372, 38, 42);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(268, 372, 38, 42);

    // Ribbed crew collar
    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.arc(256, 272, 30, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#192a46';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(256, 272, 34, 0.12, Math.PI - 0.12);
    ctx.stroke();

    ctx.fillStyle = '#18181b';
    ctx.font = '800 42px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'NEW ESSENTIALS', w * 0.5, 816, w * 0.84);
    ctx.fillStyle = '#b81c1c';
    ctx.font = '900 36px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, '2 FOR RM99', w * 0.5, 886, w * 0.84);
    ctx.fillStyle = '#52525b';
    ctx.font = '700 24px "Montserrat", Arial, sans-serif';
    fitFillText(ctx, 'TEES • DENIM • EVERYDAY', w * 0.5, 950, w * 0.84);
  }, { srgb: true, isSignage: true });
}

// 6. Sloped Crimson 'ANTA SUPERSTORE' Escalator Side Wrap (1024x256, 1:1 Metric Calibrated!)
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

    // Crisp white top/bottom architectural escalator wrap trim bands
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillRect(0, h - 30, w, 30);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 34, w, 5);
    ctx.fillRect(0, h - 35, w, 5);

    // Dynamic subtle diagonal athletic speed sheen lines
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

    // Place bold ANTA logo + 'ANTA SUPERSTORE' cleanly on the visible mid-lower span (u=0.22..0.92!)
    const drawBrandAt = (cx) => {
      ctx.save();
      ctx.translate(cx, h * 0.51);
      ctx.scale(aspectX, 1.0);

      // White ANTA arch-swoosh mark
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-540, 42);
      ctx.quadraticCurveTo(-476, -54, -408, 30);
      ctx.lineTo(-436, 42);
      ctx.quadraticCurveTo(-476, -12, -514, 42);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-494, 20);
      ctx.lineTo(-428, 2);
      ctx.lineTo(-436, 16);
      ctx.lineTo(-490, 34);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      fillFitText(ctx, 'ANTA SUPERSTORE', -382, -8, 940, 88, 'italic 900', '"Montserrat", "Segoe UI", Arial, sans-serif');

      // Official 1 Utama directory directional subtitle (LG306 New Wing Oval — never mislocated G106B!)
      ctx.fillStyle = '#fde8e8';
      ctx.font = '700 24px "Montserrat", Arial, sans-serif';
      fitFillText(ctx, 'KEEP MOVING  •  NEW WING LG306 OVAL', -376, 56, 720);

      // Crisp directional lot pill badge
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(368, 36, 196, 38);
      ctx.fillStyle = '#b61920';
      ctx.textAlign = 'center';
      ctx.font = '900 22px "Montserrat", Arial, sans-serif';
      fitFillText(ctx, 'LG306  →', 466, 56, 176);
      ctx.restore();
    };

    // Place bold ANTA SUPERSTORE lockup cleanly on BOTH lower visible span (u=0.62..0.97 -> sx=1..22%!) & upper 1F span (u=0.14..0.49)
    drawBrandAt(w * 0.31);
    drawBrandAt(w * 0.79);
  }, { srgb: true, isSignage: true });
}

// 7. Crisp Backlit Blue-White LED Apparel Lookbook Screen (1024x512, vivid non-bleached garments!)
function createBacklitLedApparelMaps(THREE) {
  const paintScreen = (ctx, w, h, isEmissive) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, isEmissive ? '#c2e2fd' : '#daf0fe');
    bg.addColorStop(0.5, isEmissive ? '#add6fa' : '#c6e5fc');
    bg.addColorStop(1.0, isEmissive ? '#97c8f5' : '#b2d8f9');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const panels = [
      { x: 14, w: 238, shirt: '#0284c7', accent: '#0369a1', pants: '#0f172a', label: 'NEW SEASON' },
      { x: 266, w: 238, shirt: '#2563eb', accent: '#1e3a8a', pants: '#1e293b', label: 'DENIM EDIT' },
      { x: 518, w: 238, shirt: '#db2777', accent: '#1d4ed8', pants: '#334155', label: 'ACTIVE STYLE' },
      { x: 770, w: 240, shirt: '#1e3a8a', accent: '#38bdf8', pants: '#0f172a', label: 'ESSENTIALS' }
    ];

    for (const p of panels) {
      const pg = ctx.createLinearGradient(0, 14, 0, h - 14);
      pg.addColorStop(0, '#d8ecfe');
      pg.addColorStop(1, '#a9d3f8');
      ctx.fillStyle = pg;
      ctx.fillRect(p.x, 14, p.w, h - 28);

      const cx = p.x + p.w * 0.5;
      const rad = ctx.createRadialGradient(cx, h * 0.50, 14, cx, h * 0.50, 145);
      rad.addColorStop(0, 'rgba(244,250,255,0.72)');
      rad.addColorStop(1, 'rgba(244,250,255,0)');
      ctx.fillStyle = rad;
      ctx.fillRect(p.x, 14, p.w, h - 28);

      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(0.68, 1.0);

      ctx.fillStyle = 'rgba(15,35,68,0.26)';
      ctx.beginPath();
      ctx.ellipse(0, 444, 74, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.pants;
      ctx.fillRect(-44, 284, 38, 144);
      ctx.fillRect(6, 284, 38, 144);
      ctx.fillRect(-44, 272, 88, 22);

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
      fitFillText(ctx, p.label, 0, 56, (p.w * 0.84) / 0.68);
      ctx.fillStyle = 'rgba(15,41,74,0.68)';
      ctx.font = '700 14px "Montserrat", Arial, sans-serif';
      fitFillText(ctx, '1 UTAMA  •  OLD WING GF', 0, 474, (p.w * 0.84) / 0.68);
      ctx.restore();
    }

    ctx.fillStyle = isEmissive ? '#101c2a' : '#182230';
    for (const dx of [252, 504, 756]) ctx.fillRect(dx, 0, 14, h);
    ctx.strokeStyle = '#182230';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
  };

  const map = makeCanvasTex(THREE, 1024, 512, (c, w, h) => paintScreen(c, w, h, false), { srgb: true, isSignage: true });
  const emissiveMap = makeCanvasTex(THREE, 1024, 512, (c, w, h) => paintScreen(c, w, h, true), { srgb: false, isSignage: true });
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
    fitFillText(ctx, 'AWAS • CAUTION', w * 0.5, 36, (w - 28) * 0.84);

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
      fitFillText(ctx, lbl, ix, iy + 1, 50);
    }
  }, { srgb: true, isSignage: true });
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

// 11. Soft Recessed Downlight Ceiling Glow Halo (128x128)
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

// 15. Soft Grounded Contact Shadow Disc (128x128)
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
  const floor1FY = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  // ==========================================================================
  // SHARED CALIBRATED STANDARD PBR MATERIALS
  // ==========================================================================
  const chromeMaps = createSmoothChromeMaps(THREE);
  const brushedChromeColMat = new THREE.MeshStandardMaterial({
    color: '#f2f5f9',
    map: chromeMaps.map,
    roughnessMap: chromeMaps.roughnessMap,
    roughness: 0.12,
    metalness: 0.92,
    envMapIntensity: 1.65
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d8dee6',
    roughness: 0.22,
    metalness: 0.84,
    envMapIntensity: 1.15
  });
  const satinSilverTrimMat = new THREE.MeshStandardMaterial({
    color: '#d2d8e0',
    roughness: 0.28,
    metalness: 0.58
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
    opacity: 0.24,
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
  const brushedBrassMat = new THREE.MeshStandardMaterial({
    color: '#c9a66b',
    roughness: 0.32,
    metalness: 0.72
  });
  const greenEntryLedMat = new THREE.MeshStandardMaterial({
    color: '#22c55e',
    emissive: '#16a34a',
    emissiveIntensity: 1.45,
    roughness: 0.20
  });
  const skirtYellowMat = new THREE.MeshStandardMaterial({
    color: '#eab308',
    roughness: 0.38,
    metalness: 0.12
  });
  const easAcrylicMat = new THREE.MeshStandardMaterial({
    color: '#e8f1fa',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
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
  // 1. ALL 4 GF NORTH CENTRE COURT MIRROR-BRUSHED CHROME 'CENTRE COURT' COLUMNS
  //    (x = -99, -82, -65, -49, z = -11.3 — 100% 360° open walkway all around!)
  // ==========================================================================
  {
    const colZ = -11.3;
    const shaftR = 0.668;
    const wrapR = 0.678;
    const shaftH = 5.34; // floorY (6.0) .. matte-white plaster corridor soffit (11.34)
    const wrapH = 2.68; // y = 6.30 .. 8.98

    const wrapTex = createCentreCourtWrapTexture(THREE, wrapR, wrapH);
    const wrapMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.36,
      metalness: 0.04,
      envMapIntensity: 0.45
    });

    const shaftGeo = new THREE.CylinderGeometry(shaftR, shaftR, shaftH, 22, 1, false);
    const revealGeo = new THREE.CylinderGeometry(shaftR + 0.003, shaftR + 0.004, 0.018, 18, 1, true);
    const wrapGeo = new THREE.CylinderGeometry(wrapR, wrapR, wrapH, 22, 1, true);
    const wrapRingGeo = new THREE.TorusGeometry(wrapR + 0.004, 0.011, 5, 18);
    const collarGeo = new THREE.TorusGeometry(shaftR + 0.032, 0.022, 5, 18);

    for (const colX of [-99.0, -82.0, -65.0, -49.0]) {
      const colRotY = colX === -65.0 ? Math.PI + Math.atan2(-66.0 - colX, -7.2 - colZ) : Math.PI;

      const chromeShaft = new THREE.Mesh(shaftGeo, brushedChromeColMat);
      chromeShaft.position.set(colX, floorY + shaftH * 0.5, colZ);
      chromeShaft.rotation.set(0, colRotY, 0);

      const floorReveal = new THREE.Mesh(revealGeo, satinSilverTrimMat);
      floorReveal.position.set(colX, floorY + 0.012, colZ);

      const wrapMesh = new THREE.Mesh(wrapGeo, wrapMat);
      wrapMesh.position.set(colX, floorY + 0.30 + wrapH * 0.5, colZ);
      wrapMesh.rotation.set(0, colRotY, 0);

      const wrapBotRing = new THREE.Mesh(wrapRingGeo, brushedSteelMat);
      wrapBotRing.rotation.set(Math.PI / 2, 0, 0);
      wrapBotRing.position.set(colX, floorY + 0.30, colZ);

      const wrapTopRing = new THREE.Mesh(wrapRingGeo, brushedSteelMat);
      wrapTopRing.rotation.set(Math.PI / 2, 0, 0);
      wrapTopRing.position.set(colX, floorY + 0.30 + wrapH, colZ);

      const ceilCollar = new THREE.Mesh(collarGeo, satinSilverTrimMat);
      ceilCollar.rotation.set(Math.PI / 2, 0, 0);
      ceilCollar.position.set(colX, floorY + shaftH - 0.02, colZ);

      group.add(chromeShaft, floorReveal, wrapMesh, wrapBotRing, wrapTopRing, ceilCollar);
      addContactShadow(colX, colZ, 1.85, 1.85);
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
      opacity: 0.34,
      depthWrite: false
    });
    const cottonSpill = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 4.8), spillMat);
    cottonSpill.rotation.set(-Math.PI / 2, 0, 0);
    cottonSpill.position.set(-71.10, floorY + 0.025, -19.6);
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

    // Flush travertine brass architectural bay expansion joints aligned with the 4 structural columns
    const bayJointGeo = new THREE.BoxGeometry(0.018, 0.002, 10.45);
    for (const jx of [-99.0, -82.0, -65.0, -49.0]) {
      const joint = new THREE.Mesh(bayJointGeo, brushedBrassMat);
      joint.position.set(jx, floorY + 0.026, -15.95);
      joint.renderOrder = 3;
      group.add(joint);
    }

    const tactileTex = createTravertineTactileTexture(THREE);
    const tactileMat = new THREE.MeshStandardMaterial({
      map: tactileTex,
      roughness: 0.44,
      metalness: 0.02
    });
    const tactileStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.002, 3.2),
      tactileMat
    );
    tactileStrip.position.set(-68.4, floorY + 0.027, -9.0);
    tactileStrip.renderOrder = 3;
    group.add(tactileStrip);
  }

  // ==========================================================================
  // 3. REAL PERIMETER 'COTTON ON' STOREFRONT (G108-G109, x ∈ [-75.80, -66.40])
  //    - Strictly recessed to real perimeter z <= -21.52 (BEHIND walkZ = -21.4!)
  //    - Deep warm sunlit 3D apparel interior strictly inside z ∈ [-25.52, -22.25]!
  // ==========================================================================
  {
    const portXMin = -75.80;
    const portXMax = -66.40;
    const portW = portXMax - portXMin; // 9.40m exact G108-G109 lot width
    const portCX = (portXMin + portXMax) * 0.5; // -71.10
    const fasciaBotY = floorY + 3.62; // 9.62 (authentic lower wide red band framing open portal!)
    const fasciaH = 1.06; // 9.62 .. 10.68
    const fasciaMidY = fasciaBotY + fasciaH * 0.5; // 10.15
    const fasciaFrontZ = -21.58; // strictly <= -21.50!
    const fasciaDepth = 0.72; // spans z = -22.30 .. -21.58

    // 3A. Clean Satin Architectural Red Fascia Bulkhead + Upper Crisp White Valance (10.68..11.24)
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

    const upperWhiteHeader = new THREE.Mesh(
      new THREE.BoxGeometry(portW, 0.74, fasciaDepth),
      whiteCeilMat
    );
    upperWhiteHeader.position.set(portCX, floorY + 5.04, fasciaFrontZ - fasciaDepth * 0.5);
    group.add(fasciaBox, upperWhiteHeader);

    // Crisp recessed dark shadow-gap trim + warm entrance soffit light bar
    const fasciaLip = new THREE.Mesh(new THREE.BoxGeometry(portW, 0.04, 0.12), darkMetalMat);
    fasciaLip.position.set(portCX, fasciaBotY - 0.015, fasciaFrontZ - 0.06);
    const entranceWash = new THREE.Mesh(new THREE.BoxGeometry(portW - 0.5, 0.035, 0.16), warmIntLightMat);
    entranceWash.position.set(portCX, fasciaBotY - 0.018, fasciaFrontZ - 0.32);
    group.add(fasciaLip, entranceWash);

    // 3B. RAZOR-SHARP 3D EXTRUDED WHITE BACKLIT CHANNEL LETTERS 'COTTON ON' + MICRO-LOT PLAQUE
    //     Extruded z = -21.580 .. -21.524 (strictly z <= -21.50!), aligned right above round interior column!
    const lettersGrp = buildExtrudedCottonOnLetters(
      THREE,
      cottonLetterFaceMat,
      cottonLetterSideMat,
      -70.65,
      fasciaMidY,
      fasciaFrontZ,
      0.54,
      0.056
    );
    group.add(lettersGrp);

    // Crisp Hi-DPI brushed-steel 'LOT G108-G109' plaque flush on right fascia edge
    const lotPlaqueTex = createLotPlaqueTexture(THREE, 'LOT G108-G109');
    const lotPlaqueMat = new THREE.MeshStandardMaterial({
      map: lotPlaqueTex,
      roughness: 0.28,
      metalness: 0.35
    });
    const lotPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.19, 0.016),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, lotPlaqueMat, darkMetalMat]
    );
    lotPlaque.position.set(portXMax - 0.56, fasciaBotY + 0.24, fasciaFrontZ + 0.008);
    group.add(lotPlaque);

    // Flanking architectural portal jamb pilasters strictly inside G108-G109 bounds (z <= -21.62, 8.72m open entrance!)
    const jambGeo = new THREE.BoxGeometry(0.32, fasciaBotY - floorY, 0.66);
    const jambKickGeo = new THREE.BoxGeometry(0.33, 0.14, 0.68);
    for (const jx of [portXMin + 0.16, portXMax - 0.16]) {
      const jamb = new THREE.Mesh(jambGeo, cottonRedMat);
      jamb.position.set(jx, floorY + (fasciaBotY - floorY) * 0.5, -21.95);
      const kick = new THREE.Mesh(jambKickGeo, brushedSteelMat);
      kick.position.set(jx, floorY + 0.07, -21.95);
      group.add(jamb, kick);
    }

    // 3C. Deep Warm Sunlit 3D Cotton On Retail Interior strictly inside G108-G109 room (z ∈ [-25.52, -22.25])
    const intInnerW = portW - 0.72; // 8.68m clear inside base demising party walls!
    const roomD = 3.26;
    const roomCZ = -23.89;
    const intFloor = new THREE.Mesh(new THREE.BoxGeometry(intInnerW, 0.03, roomD), warmCreamFloorMat);
    intFloor.position.set(portCX, floorY + 0.075, roomCZ);
    const intCeil = new THREE.Mesh(new THREE.BoxGeometry(intInnerW, 0.06, roomD), warmCreamWallMat);
    intCeil.position.set(portCX, fasciaBotY - 0.04, roomCZ);
    // Finished warm-cream interior side walls + oak trim ledges for 360° oblique views
    const sideWallGeo = new THREE.BoxGeometry(0.06, fasciaBotY - floorY - 0.08, roomD);
    const sideLedgeGeo = new THREE.BoxGeometry(0.18, 0.05, roomD - 0.4);
    for (const sideSign of [-1, 1]) {
      const swX = portCX + sideSign * (intInnerW * 0.5 - 0.03);
      const sideWall = new THREE.Mesh(sideWallGeo, warmCreamWallMat);
      sideWall.position.set(swX, floorY + (fasciaBotY - floorY) * 0.5, roomCZ);
      const sideLedge = new THREE.Mesh(sideLedgeGeo, lightOakMat);
      sideLedge.position.set(swX - sideSign * 0.10, floorY + 1.48, roomCZ);
      group.add(sideWall, sideLedge);
    }
    group.add(intFloor, intCeil);

    // Solid backlit warm sunlit Denim Lab & Apparel rear wall (solid box, ZERO 1-sided backfaces!)
    const backTex = createCottonOnBackwallTexture(THREE);
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      emissive: '#ffe6b8',
      emissiveMap: backTex,
      emissiveIntensity: 0.30,
      roughness: 0.44
    });
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(intInnerW - 0.04, fasciaBotY - floorY - 0.08, 0.08),
      [warmCreamWallMat, warmCreamWallMat, warmCreamWallMat, warmCreamWallMat, backMat, warmCreamWallMat]
    );
    backWall.position.set(portCX, floorY + (fasciaBotY - floorY) * 0.5, -25.46);
    group.add(backWall);

    // Warm recessed interior ceiling troffers + black architectural spotlight track rail
    const intLightGeo = new THREE.BoxGeometry(1.55, 0.035, 0.58);
    for (const lx of [-73.9, -71.1, -68.3]) {
      for (const lz of [-23.0, -24.5]) {
        const panel = new THREE.Mesh(intLightGeo, warmIntLightMat);
        panel.position.set(lx, fasciaBotY - 0.085, lz);
        group.add(panel);
      }
    }
    const trackRail = new THREE.Mesh(new THREE.BoxGeometry(intInnerW - 0.5, 0.04, 0.05), darkMetalMat);
    trackRail.position.set(portCX, fasciaBotY - 0.12, -22.52);
    group.add(trackRail);
    const spotCanGeo = new THREE.CylinderGeometry(0.048, 0.06, 0.12, 8);
    for (let sx = -74.5; sx <= -67.6; sx += 1.72) {
      const can = new THREE.Mesh(spotCanGeo, darkMetalMat);
      can.position.set(sx, fasciaBotY - 0.20, -22.52);
      can.rotation.set(0.32, 0, 0);
      group.add(can);
    }

    // Signature round satin warm-grey structural interior pillar prominently framed under 'COTTON ON'
    const intPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, fasciaBotY - floorY - 0.08, 20),
      warmIntPillarMat
    );
    intPillar.position.set(-70.65, floorY + (fasciaBotY - floorY) * 0.5, -23.05);
    const intPillarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 0.10, 20),
      satinSilverTrimMat
    );
    intPillarBase.position.set(-70.65, floorY + 0.12, -23.05);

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
    posterFrame.position.set(-70.65, floorY + 2.00, -22.61);
    group.add(intPillar, intPillarBase, posterFrame);

    // 3D. 4 Elevated Sculpted Torso Display Mannequins inside Cotton On portal (z = -22.72)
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
      { x: -74.25, z: -22.70, matIdx: 0, rotY: 0.18 },
      { x: -72.55, z: -22.76, matIdx: 1, rotY: -0.05 },
      { x: -69.25, z: -22.76, matIdx: 2, rotY: -0.15 },
      { x: -67.85, z: -22.70, matIdx: 4, rotY: -0.22 }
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

    // 2 Warm Light-Oak Nesting Merchandising Tables w/ Folded Denim, Tee Stacks & Printed Promo Cards
    const promoCardTex = createCottonPromoCardTexture(THREE);
    const promoCardMat = new THREE.MeshStandardMaterial({
      map: promoCardTex,
      roughness: 0.34,
      metalness: 0.04
    });
    const promoCardMats = [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, promoCardMat, promoCardMat];
    const tblTopGeo = new THREE.BoxGeometry(1.42, 0.055, 0.72);
    const tblLegGeo = new THREE.BoxGeometry(0.05, 0.74, 0.05);
    const foldGeo = new THREE.BoxGeometry(0.28, 0.062, 0.24);
    const signCardGeo = new THREE.BoxGeometry(0.22, 0.32, 0.018);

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
      const holder = new THREE.Mesh(signCardGeo, promoCardMats);
      holder.position.set(0.50, 0.95, -0.20);
      tg.add(holder);
      group.add(tg);
    }

    addMerchTable(-73.55, -23.62, 2);
    addMerchTable(-68.65, -23.62, 5);

    // Compact Light-Oak & White-Quartz POS Cashier Counter tucked at rear-right interior (z = -25.05)
    {
      const posX = -67.80;
      const posZ = -25.06;
      const posBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.92, 0.56), lightOakMat);
      posBody.position.set(posX, floorY + 0.55, posZ);
      const posTop = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.05, 0.62), crispWhiteMat);
      posTop.position.set(posX, floorY + 1.035, posZ);
      const monGeo = new THREE.BoxGeometry(0.28, 0.22, 0.03);
      const standGeo = new THREE.BoxGeometry(0.06, 0.14, 0.06);
      for (const mx of [posX - 0.44, posX + 0.44]) {
        const mon = new THREE.Mesh(monGeo, darkMetalMat);
        mon.position.set(mx, floorY + 1.24, posZ + 0.04);
        mon.rotation.set(-0.22, 0, 0);
        const st = new THREE.Mesh(standGeo, darkMetalMat);
        st.position.set(mx, floorY + 1.12, posZ + 0.04);
        group.add(mon, st);
      }
      group.add(posBody, posTop);
    }

    // Sleek Acrylic Sensormatic EAS Security Pedestals strictly inside G108-G109 doorway (z = -22.24, 8.0m open center!)
    {
      const easFrameGeo = new THREE.BoxGeometry(0.06, 1.48, 0.34);
      const easBaseGeo = new THREE.BoxGeometry(0.10, 0.08, 0.38);
      for (const ex of [-75.12, -67.08]) {
        const easBody = new THREE.Mesh(easFrameGeo, easAcrylicMat);
        easBody.position.set(ex, floorY + 0.82, -22.24);
        const easBase = new THREE.Mesh(easBaseGeo, brushedSteelMat);
        easBase.position.set(ex, floorY + 0.12, -22.24);
        group.add(easBody, easBase);
      }
    }

    const cottonWarmLight = new THREE.PointLight('#ffdca6', 1.20, 12.0, 1.6);
    cottonWarmLight.position.set(portCX, floorY + 2.85, -23.15);
    group.add(cottonWarmLight);
  }

  // ==========================================================================
  // 4. REAL PERIMETER GLAZED FASHION LOOKBOOK SHOWCASE BAY (G106B, x ∈ [-80.16, -75.92])
  //    Dark-Charcoal Window-Mullioned Glazed Bay + Vibrant Glowing Blue-White
  //    Backlit LED Editorial Apparel Lookbook Screen strictly recessed at z <= -21.62!
  //    (Note: Official ANTA Superstore is exclusively at New Wing LG306 Oval.)
  // ==========================================================================
  {
    const bayXMin = -80.12;
    const bayXMax = -75.96;
    const bayW = bayXMax - bayXMin; // 4.16m exact G106B width
    const bayCX = (bayXMin + bayXMax) * 0.5; // -78.04

    // Recessed dark-charcoal interior surround box behind G106B glazing (z = -25.4..-22.55)
    const darkBack = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.18, 3.65, 0.12), darkMetalMat);
    darkBack.position.set(bayCX, floorY + 1.85, -22.66);
    group.add(darkBack);

    // Dimly warm-lit upper mezzanine glazed gallery strip framed by crisp black steel mullions (y=9.65..10.55)
    const mezGlassMat = new THREE.MeshStandardMaterial({
      color: '#3c362d',
      emissive: '#75644d',
      emissiveIntensity: 0.36,
      roughness: 0.24,
      metalness: 0.16
    });
    const mezBox = new THREE.Mesh(
      new THREE.BoxGeometry(bayW - 0.14, 0.92, 0.12),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, mezGlassMat, darkMetalMat]
    );
    mezBox.position.set(bayCX, floorY + 4.10, -22.02);
    group.add(mezBox);

    // Crisp black steel window mullions flush inside real G106B shopfront plane (z = -21.92)
    const mulVGeo = new THREE.BoxGeometry(0.075, 4.58, 0.09);
    for (let mx = bayXMin + 0.08; mx <= bayXMax - 0.04; mx += (bayW - 0.16) / 4) {
      const mv = new THREE.Mesh(mulVGeo, darkMetalMat);
      mv.position.set(mx, floorY + 2.30, -21.92);
      group.add(mv);
    }
    const mulHGeo = new THREE.BoxGeometry(bayW - 0.08, 0.08, 0.10);
    for (const my of [floorY + 3.62, floorY + 4.10, floorY + 4.56]) {
      const mh = new THREE.Mesh(mulHGeo, darkMetalMat);
      mh.position.set(bayCX, my, -21.91);
      group.add(mh);
    }

    // Vibrant Glowing Blue-White Backlit 4-Panel LED Apparel Lookbook Screen (solid 6-sided box!)
    const ledMaps = createBacklitLedApparelMaps(THREE);
    const ledScreenMat = new THREE.MeshStandardMaterial({
      map: ledMaps.map,
      emissive: '#e6f3ff',
      emissiveMap: ledMaps.emissiveMap,
      emissiveIntensity: 0.78,
      roughness: 0.18,
      metalness: 0.08
    });
    const ledW = 3.84;
    const ledH = 2.08;
    const ledCY = floorY + 2.52; // 7.48 .. 9.56 -> shines cleanly ABOVE escalator landing!
    const ledBox = new THREE.Mesh(
      new THREE.BoxGeometry(ledW, ledH, 0.14),
      [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, ledScreenMat, darkMetalMat]
    );
    ledBox.position.set(bayCX, ledCY, -22.34);
    const ledFrameTop = new THREE.Mesh(new THREE.BoxGeometry(ledW + 0.14, 0.09, 0.18), darkMetalMat);
    ledFrameTop.position.set(bayCX, ledCY + ledH * 0.5 + 0.04, -22.34);
    const ledFrameBot = new THREE.Mesh(new THREE.BoxGeometry(ledW + 0.14, 0.09, 0.18), darkMetalMat);
    ledFrameBot.position.set(bayCX, ledCY - ledH * 0.5 - 0.04, -22.34);
    // Recessed brushed-stainless architectural kickplate & upper cool-white valance bar
    const bayKick = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.12, 0.14, 0.08), brushedSteelMat);
    bayKick.position.set(bayCX, floorY + 0.07, -21.95);
    const bayValanceLed = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.32, 0.032, 0.05), pureWhiteLedMat);
    bayValanceLed.position.set(bayCX, floorY + 3.55, -22.24);
    group.add(ledBox, ledFrameTop, ledFrameBot, bayKick, bayValanceLed);

    const ledCoolLight = new THREE.PointLight('#bce0ff', 0.90, 9.5, 1.6);
    ledCoolLight.position.set(bayCX, floorY + 2.5, -20.8);
    group.add(ledCoolLight);
  }

  // ==========================================================================
  // 5. REAL 360°-FINISHED GF->1F OLD WING CENTRE COURT ESCALATOR FLIGHT
  //    - Ascends at authentic 28.8° pitch from GF North walkway (-73.70, 6.0, -13.80)
  //      West-South-West cleanly up into a recessed white plaster ceiling well
  //      inside the solid 1F North balcony soffit (-84.20, 11.34..11.92, -13.40)!
  //    - 100% STRICTLY NORTH of 1F centreCourtVoid (maxZ <= -12.40 < -10.50 ->
  //      0.0% void overhang!), >= 0.80m clear North of column (-82.0, -11.3),
  //      and every sloped layer cleanly clipped strictly below 1F walkable tiles
  //      (maxY <= 11.94m < 12.00m -> ZERO 1F floor poke-through or floating deck!).
  //    - Dual-sided crimson 'ANTA SUPERSTORE' side wraps, tempered glass
  //      balustrades, brushed-silver underside soffit, ribbed aluminum treads,
  //      yellow AWAS caution decal & 3 tidy landing stanchions!
  //    - Leaves 7.5m+ unobstructed North walkway (2.75m clear of z=-17.4 NPCs!)
  // ==========================================================================
  {
    const escGrp = new THREE.Group();
    escGrp.name = 'POV13_CentreCourt_GF_1F_Escalator';
    escGrp.userData.noMerge = true;

    const pToe = new THREE.Vector3(-73.70, floorY + 0.22, -13.80);
    const pTop = new THREE.Vector3(-84.20, floor1FY, -13.40);
    const dx = pToe.x - pTop.x; // +10.50
    const dz = pToe.z - pTop.z; // -0.40
    const horizLen = Math.hypot(dx, dz); // 10.51m
    const dy = pTop.y - pToe.y; // 5.78m
    const slopeLen = Math.hypot(horizLen, dy); // 11.99m
    const slopeAng = Math.atan2(dy, horizLen); // 0.503 rad (28.8°)
    const sinA = Math.sin(slopeAng);
    const cosA = Math.cos(slopeAng);
    const escYaw = Math.atan2(-dz, dx); // rotates local +X along horizontal (pTop -> pToe)
    const escW = 1.56;
    const halfW = escW * 0.5;

    // Local frame anchored at horizontal midpoint (pTop -> pToe = +X; South POV-13 facing side = +Z)
    const flightRig = new THREE.Group();
    const midX = (pTop.x + pToe.x) * 0.5;
    const midY = (pTop.y + pToe.y) * 0.5;
    const midZ = (pTop.z + pToe.z) * 0.5;
    flightRig.position.set(midX, 0, midZ);
    flightRig.rotation.set(0, escYaw, 0);

    // Clip every sloped element cleanly inside the 1F ceiling slab (y <= yCap < 12.00m)
    // so zero handrail/glass/truss pokes above 1F walkable tiles while trussSoffit meets mainCeil flush!
    const clipSlopeBar = (yOff, barH, yCap = 11.90, sBotExtra = 0.0) => {
      const sBot = slopeLen * 0.5 + sBotExtra;
      const sTopMin = -slopeLen * 0.5;
      const sTopReq = (midY + yOff + (barH * 0.5) * cosA - yCap) / sinA;
      const sTop = Math.max(sTopMin, sTopReq);
      const len = Math.max(0.5, sBot - sTop);
      const sMid = (sBot + sTop) * 0.5;
      return {
        len,
        lx: sMid * cosA,
        ly: midY + yOff - sMid * sinA
      };
    };

    // Core structural truss + sleek brushed-stainless architectural underside soffit (360° cohesive!)
    const coreBar = clipSlopeBar(-0.18, 0.84, 11.90);
    const trussCore = new THREE.Mesh(new THREE.BoxGeometry(coreBar.len, 0.84, escW - 0.06), darkMetalMat);
    trussCore.position.set(coreBar.lx, coreBar.ly, 0);
    trussCore.rotation.set(0, 0, -slopeAng);

    const soffitBar = clipSlopeBar(-0.62, 0.07, 11.42, 0.04);
    const trussSoffit = new THREE.Mesh(new THREE.BoxGeometry(soffitBar.len, 0.07, escW + 0.04), brushedSteelMat);
    trussSoffit.position.set(soffitBar.lx, soffitBar.ly, 0);
    trussSoffit.rotation.set(0, 0, -slopeAng);
    flightRig.add(trussCore, trussSoffit);

    // Dual-sided metric-calibrated crimson 'ANTA SUPERSTORE' side wraps (BOTH +Z & -Z sides finished 360°!)
    const antaBar = clipSlopeBar(-0.16, 0.90, 11.88, 0.04);
    const antaH = 0.90;
    const antaTex = createAntaWrapTexture(THREE, antaBar.len, antaH);
    const antaMat = new THREE.MeshStandardMaterial({
      map: antaTex,
      emissive: '#38080a',
      emissiveMap: antaTex,
      emissiveIntensity: 0.22,
      roughness: 0.28,
      metalness: 0.10
    });
    const antaPanelGeo = new THREE.BoxGeometry(antaBar.len, antaH, 0.055);
    const antaMats = [darkMetalMat, darkMetalMat, brushedSteelMat, darkMetalMat, antaMat, antaMat];
    for (const zSide of [-1, 1]) {
      const panel = new THREE.Mesh(antaPanelGeo, antaMats);
      panel.position.set(antaBar.lx, antaBar.ly, zSide * (halfW + 0.015));
      panel.rotation.set(0, 0, -slopeAng);
      flightRig.add(panel);
    }

    // Stepped Brushed-Aluminum Ribbed Escalator Treads (clipped cleanly strictly below 1F floor y = 12.00m!)
    const treadTex = createEscalatorTreadTexture(THREE);
    const treadMat = new THREE.MeshStandardMaterial({ map: treadTex, roughness: 0.42, metalness: 0.65 });
    const stepGeo = new THREE.BoxGeometry(0.42, 0.20, escW - 0.22);
    const numSteps = 26;
    for (let i = 0; i < numSteps; i++) {
      const t = (i + 0.5) / numSteps;
      const sx = -horizLen * 0.5 + t * horizLen;
      const sy = pTop.y - 0.12 - t * dy;
      if (sy + 0.10 > 11.88) continue;
      const step = new THREE.Mesh(stepGeo, treadMat);
      step.position.set(sx, sy, 0);
      flightRig.add(step);
    }

    // Horizontal Lower Landing Deck + Brushed Stainless Comb Plate (minZ >= -14.65 -> 2.75m clear of z=-17.4 NPC lane!)
    const toeLocalX = horizLen * 0.5;
    const landLen = 1.15;
    const landDeck = new THREE.Mesh(new THREE.BoxGeometry(landLen, 0.22, escW + 0.04), brushedSteelMat);
    landDeck.position.set(toeLocalX + landLen * 0.46, floorY + 0.11, 0);
    const combPlate = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.010, escW + 0.08), brushedSteelMat);
    combPlate.position.set(toeLocalX + landLen + 0.18, floorY + 0.030, 0);
    // Compact solid architectural base plinth tucked strictly beneath lower 1.6m toe (no tall wall!)
    const toePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.58, escW - 0.02), darkMetalMat);
    toePlinth.position.set(toeLocalX - 0.72, floorY + 0.29, 0);
    flightRig.add(landDeck, combPlate, toePlinth);

    // Dual Frameless Tempered Glass Balustrades + Brushed Steel Shoes + LED Skirt Glow + Moving Handrails & Lower Newels
    const gBar = clipSlopeBar(0.62, 0.90, 11.90);
    const sBar = clipSlopeBar(0.20, 0.11, 11.90);
    const rBar = clipSlopeBar(1.09, 0.08, 11.92, 0.03);
    const skirtBar = clipSlopeBar(0.06, 0.024, 11.88);
    const glassSlopeGeo = new THREE.BoxGeometry(gBar.len, 0.90, 0.026);
    const glassFlatGeo = new THREE.BoxGeometry(1.02, 0.88, 0.026);
    const shoeSlopeGeo = new THREE.BoxGeometry(sBar.len, 0.11, 0.082);
    const shoeFlatGeo = new THREE.BoxGeometry(1.06, 0.13, 0.082);
    const skirtLedGeo = new THREE.BoxGeometry(sBar.len - 0.15, 0.020, 0.016);
    const skirtYellowGeo = new THREE.BoxGeometry(skirtBar.len, 0.024, 0.018);
    const railSlopeGeo = new THREE.BoxGeometry(rBar.len, 0.08, 0.090);
    const railFlatGeo = new THREE.BoxGeometry(1.02, 0.08, 0.090);
    const newelCurveGeo = new THREE.TorusGeometry(0.32, 0.042, 6, 10, Math.PI);
    const newelHousingGeo = new THREE.BoxGeometry(0.32, 0.68, 0.11);
    const entryLedGeo = new THREE.BoxGeometry(0.014, 0.11, 0.065);

    for (const zSide of [-1, 1]) {
      const bz = zSide * (halfW - 0.03);
      const gSlope = new THREE.Mesh(glassSlopeGeo, escalatorGlassMat);
      gSlope.position.set(gBar.lx, gBar.ly, bz);
      gSlope.rotation.set(0, 0, -slopeAng);
      const sSlope = new THREE.Mesh(shoeSlopeGeo, brushedSteelMat);
      sSlope.position.set(sBar.lx, sBar.ly, bz);
      sSlope.rotation.set(0, 0, -slopeAng);
      const skirtLed = new THREE.Mesh(skirtLedGeo, warmDownlightLedMat);
      skirtLed.position.set(sBar.lx, sBar.ly - 0.02, zSide * (halfW - 0.075));
      skirtLed.rotation.set(0, 0, -slopeAng);
      const skirtYellow = new THREE.Mesh(skirtYellowGeo, skirtYellowMat);
      skirtYellow.position.set(skirtBar.lx, skirtBar.ly, zSide * (halfW - 0.11));
      skirtYellow.rotation.set(0, 0, -slopeAng);
      const rSlope = new THREE.Mesh(railSlopeGeo, handrailRubberMat);
      rSlope.position.set(rBar.lx, rBar.ly, bz);
      rSlope.rotation.set(0, 0, -slopeAng);

      // Lower landing balustrades, curved newels & illuminated green entry indicator lights
      const gFlat = new THREE.Mesh(glassFlatGeo, escalatorGlassMat);
      gFlat.position.set(toeLocalX + 0.48, floorY + 0.62, bz);
      const sFlat = new THREE.Mesh(shoeFlatGeo, brushedSteelMat);
      sFlat.position.set(toeLocalX + 0.48, floorY + 0.22, bz);
      const rFlat = new THREE.Mesh(railFlatGeo, handrailRubberMat);
      rFlat.position.set(toeLocalX + 0.46, floorY + 1.08, bz);
      const newelCurve = new THREE.Mesh(newelCurveGeo, handrailRubberMat);
      newelCurve.position.set(toeLocalX + 0.96, floorY + 0.74, bz);
      newelCurve.rotation.set(0, 0, -Math.PI / 2);
      const newelBox = new THREE.Mesh(newelHousingGeo, brushedSteelMat);
      newelBox.position.set(toeLocalX + 0.92, floorY + 0.38, bz);
      const entryLed = new THREE.Mesh(entryLedGeo, greenEntryLedMat);
      entryLed.position.set(toeLocalX + 1.082, floorY + 0.46, bz);

      flightRig.add(gSlope, sSlope, skirtLed, skirtYellow, rSlope, gFlat, sFlat, rFlat, newelCurve, newelBox, entryLed);
    }

    // Authentic Yellow-and-Black Malaysian Escalator Safety Caution Decals on BOTH landing sides (360° finished!)
    const cautionTex = createEscalatorCautionTexture(THREE);
    const cautionMat = new THREE.MeshStandardMaterial({ map: cautionTex, roughness: 0.34, metalness: 0.06 });
    const cautionGeo = new THREE.BoxGeometry(0.42, 0.42, 0.015);
    const cautionMats = [darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat, cautionMat, cautionMat];
    for (const zSide of [-1, 1]) {
      const cautionPlate = new THREE.Mesh(cautionGeo, cautionMats);
      cautionPlate.position.set(toeLocalX + 0.42, floorY + 0.52, zSide * (halfW + 0.025));
      flightRig.add(cautionPlate);
    }

    // Sleek Recessed Plaster Ceiling-Well Throat Collar at y = 11.29..11.34m (strictly offscreen left of POV-13,
    // strictly North of z=-10.50 & column (-82,-11.3), cleanly framing the escalator entry into 1F soffit with 0 Z-fighting!)
    const wellCX = -4.25; // local X around world x ≈ -83.20 (spans x ≈ -84.50..-81.90, offscreen left sx < 0%)
    const wellLen = 2.60;
    const wellW = escW + 0.30;
    const wellThroat = new THREE.Mesh(new THREE.BoxGeometry(wellLen - 0.18, 0.020, wellW - 0.18), darkMetalMat);
    wellThroat.position.set(wellCX, floorY + 5.328, 0);
    const wellTrimNSGeo = new THREE.BoxGeometry(wellLen, 0.048, 0.11);
    const wellTrimEWGeo = new THREE.BoxGeometry(0.11, 0.048, wellW);
    const wellN = new THREE.Mesh(wellTrimNSGeo, whiteCeilMat);
    wellN.position.set(wellCX, floorY + 5.314, -wellW * 0.5 + 0.055);
    const wellS = new THREE.Mesh(wellTrimNSGeo, whiteCeilMat);
    wellS.position.set(wellCX, floorY + 5.314, wellW * 0.5 - 0.055);
    const wellWEdge = new THREE.Mesh(wellTrimEWGeo, whiteCeilMat);
    wellWEdge.position.set(wellCX - wellLen * 0.5 + 0.055, floorY + 5.314, 0);
    const wellEEdge = new THREE.Mesh(wellTrimEWGeo, whiteCeilMat);
    wellEEdge.position.set(wellCX + wellLen * 0.5 - 0.055, floorY + 5.314, 0);
    flightRig.add(wellThroat, wellN, wellS, wellWEdge, wellEEdge);

    escGrp.add(flightRig);

    group.add(escGrp);
    addContactShadow(-73.15, -13.80, 3.0, 2.0);

    // 3 Slim Matte-Black Safety Stanchion Posts w/ Retractable Belt neatly flanking South/East toe side
    const postCylGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.84, 6);
    const postBaseGeo = new THREE.CylinderGeometry(0.14, 0.15, 0.03, 10);
    const stPts = [[-75.8, -12.35], [-74.5, -12.40], [-73.2, -12.45]];
    for (const [sx, sz] of stPts) {
      const post = new THREE.Mesh(postCylGeo, darkMetalMat);
      post.position.set(sx, floorY + 0.44, sz);
      const base = new THREE.Mesh(postBaseGeo, darkMetalMat);
      base.position.set(sx, floorY + 0.043, sz);
      group.add(post, base);
      addContactShadow(sx, sz, 0.36, 0.36);
    }
    const beltVec = new THREE.Vector3(stPts[2][0] - stPts[0][0], 0, stPts[2][1] - stPts[0][1]);
    const beltSpan = new THREE.Mesh(new THREE.BoxGeometry(beltVec.length(), 0.042, 0.012), darkMetalMat);
    beltSpan.position.set((stPts[0][0] + stPts[2][0]) * 0.5, floorY + 0.78, (stPts[0][1] + stPts[2][1]) * 0.5);
    beltSpan.rotation.set(0, -Math.atan2(beltVec.z, beltVec.x), 0);
    group.add(beltSpan);

    // Flush 0.02m Crimson 'ANTA SUPERSTORE' Side Branding Strips on Existing Real ow-west-up-1 (x=-121..-110, z=-1.6)
    const owWestLen = Math.hypot(11.0, 6.0);
    const owWestSlope = Math.atan2(6.0, 11.0);
    const owWestStrip = new THREE.Mesh(
      new THREE.BoxGeometry(owWestLen - 0.6, 0.76, 0.03),
      [darkMetalMat, darkMetalMat, brushedSteelMat, darkMetalMat, antaMat, antaMat]
    );
    owWestStrip.position.set(-115.5, floorY + 2.85, -2.42);
    owWestStrip.rotation.set(0, 0, owWestSlope);
    group.add(owWestStrip);
  }

  // ==========================================================================
  // 6. CRISP MATTE-WHITE OLD WING NORTH CORRIDOR PLASTER SOFFIT (y = 11.34m)
  //    5.5cm cleanly BELOW mallArchitecture.js tan slab (11.395m -> occludes base
  //    tan ceiling, spotlights & troffers!) AND 38cm ABOVE storeH=4.96m (0 clips!)
  // ==========================================================================
  {
    const ceilY = floorY + 5.34; // 11.34m

    // Continuous matte-white plaster corridor soffit (y = 11.34..11.38m, 1.5cm clear of 11.395m slab!)
    const mainCeil = new THREE.Mesh(new THREE.BoxGeometry(48.0, 0.04, 10.92), whiteCeilMat);
    mainCeil.position.set(-74.0, ceilY + 0.02, -15.98);
    // Crisp recessed South atrium-rim shadow-gap reveal & continuous warm LED cove trim
    const rimTrim = new THREE.Mesh(new THREE.BoxGeometry(48.0, 0.036, 0.08), satinSilverTrimMat);
    rimTrim.position.set(-74.0, ceilY - 0.018, -10.56);
    const rimCoveLed = new THREE.Mesh(new THREE.BoxGeometry(47.8, 0.024, 0.05), warmDownlightLedMat);
    rimCoveLed.position.set(-74.0, ceilY - 0.016, -10.64);
    group.add(mainCeil, rimTrim, rimCoveLed);

    // Crisp Architectural Stepped Diagonal Cove + Continuous Glowing Pure-White LED Strip above Left Escalator Entry (>= 11.28m!)
    const coveP0 = new THREE.Vector3(-73.4, ceilY - 0.03, -10.52);
    const coveP1 = new THREE.Vector3(-79.6, ceilY - 0.03, -19.20);
    const coveVec = coveP1.clone().sub(coveP0);
    const coveLen = coveVec.length();
    const coveMid = coveP0.clone().add(coveP1).multiplyScalar(0.5);
    const coveYaw = Math.atan2(coveVec.x, coveVec.z);

    const coveStepBeam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, coveLen), whiteCeilMat);
    coveStepBeam.position.set(coveMid.x - 0.20, ceilY - 0.03, coveMid.z);
    coveStepBeam.rotation.set(0, coveYaw, 0);
    const coveLedStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.036, coveLen - 0.2), pureWhiteLedMat);
    coveLedStrip.position.set(coveMid.x + 0.02, ceilY - 0.042, coveMid.z);
    coveLedStrip.rotation.set(0, coveYaw, 0);
    group.add(coveStepBeam, coveLedStrip);

    // 3 Centered Rectangular Frosted Recessed Ceiling Light Troughs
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
    const trFrameNSGeo = new THREE.BoxGeometry(trW + 0.16, 0.045, 0.08);
    const trFrameEWGeo = new THREE.BoxGeometry(0.08, 0.045, trL);
    const trDiffuserGeo = new THREE.PlaneGeometry(trW, trL);

    for (const trCX of [-90.5, -70.35, -57.0]) {
      const trCZ = -16.2;
      const trFrameN = new THREE.Mesh(trFrameNSGeo, crispWhiteMat);
      trFrameN.position.set(trCX, ceilY - 0.022, trCZ - trL * 0.5 - 0.04);
      const trFrameS = new THREE.Mesh(trFrameNSGeo, crispWhiteMat);
      trFrameS.position.set(trCX, ceilY - 0.022, trCZ + trL * 0.5 + 0.04);
      const trFrameW = new THREE.Mesh(trFrameEWGeo, crispWhiteMat);
      trFrameW.position.set(trCX - trW * 0.5 - 0.04, ceilY - 0.022, trCZ);
      const trFrameE = new THREE.Mesh(trFrameEWGeo, crispWhiteMat);
      trFrameE.position.set(trCX + trW * 0.5 + 0.04, ceilY - 0.022, trCZ);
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
