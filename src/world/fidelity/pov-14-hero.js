// Round-29 Phase 4 AAA Hero Module — POV-14 (G Old Wing Sephora Striped Portal & Gloss Marble Corridor)
// Locked camera: { floor: 1, x: -86.0, z: 17.6, yaw: 1.62, pitch: 0.01 } (facing -X, eyeY = 7.68)
// Photo-matched 1:1 to 2025 1 Utama Walkthrough (turn_456_06381s.jpg)

export const externalShowcaseLots = ['G139C'];

function makeCanvasTex(THREE, w, h, drawFn, opts = {}) {
  const {
    repeatX = 1,
    repeatY = 1,
    srgb = true,
    wrapS = null,
    wrapT = null,
    anisotropy = 2
  } = opts;

  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([240, 240, 240, 255]), 1, 1);
    tex.needsUpdate = true;
    return tex;
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    drawFn(ctx, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (wrapS) tex.wrapS = wrapS;
  if (wrapT) tex.wrapT = wrapT;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = wrapS || THREE.RepeatWrapping;
    tex.wrapT = wrapT || THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// TRUE 3D GEOMETRIC CHANNEL LETTER SHAPES FOR "SEPHORA"
// Normalized to height = 1.0 (y in [0, 1]), origin at bottom-left of letter
// ============================================================================
function buildLetterShape(THREE, ch) {
  const s = new THREE.Shape();
  const T = 0.145;

  if (ch === 'E') {
    const W = 0.56;
    s.moveTo(0, 0);
    s.lineTo(W, 0);
    s.lineTo(W, T);
    s.lineTo(T, T);
    s.lineTo(T, 0.5 - T * 0.45);
    s.lineTo(W * 0.86, 0.5 - T * 0.45);
    s.lineTo(W * 0.86, 0.5 + T * 0.45);
    s.lineTo(T, 0.5 + T * 0.45);
    s.lineTo(T, 1 - T);
    s.lineTo(W, 1 - T);
    s.lineTo(W, 1);
    s.lineTo(0, 1);
    s.closePath();
    return { shape: s, width: W };
  }

  if (ch === 'H') {
    const W = 0.64;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, 0.5 - T * 0.48);
    s.lineTo(W - T, 0.5 - T * 0.48);
    s.lineTo(W - T, 0);
    s.lineTo(W, 0);
    s.lineTo(W, 1);
    s.lineTo(W - T, 1);
    s.lineTo(W - T, 0.5 + T * 0.48);
    s.lineTo(T, 0.5 + T * 0.48);
    s.lineTo(T, 1);
    s.lineTo(0, 1);
    s.closePath();
    return { shape: s, width: W };
  }

  if (ch === 'O') {
    const W = 0.76;
    const rx = W * 0.5;
    const ry = 0.5;
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = rx + Math.cos(a) * rx;
      const y = ry + Math.sin(a) * ry;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    const hole = new THREE.Path();
    const irx = rx - T;
    const iry = ry - T;
    for (let i = 0; i < segs; i++) {
      const a = -(i / segs) * Math.PI * 2;
      const x = rx + Math.cos(a) * irx;
      const y = ry + Math.sin(a) * iry;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'P') {
    const W = 0.58;
    const bowlBot = 0.42;
    const r = (1 - bowlBot) * 0.5;
    const cy = bowlBot + r;
    const cx = W - r;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, bowlBot);
    s.lineTo(cx, bowlBot);
    const arcSegs = 12;
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      s.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    s.lineTo(0, 1);
    s.closePath();

    const hole = new THREE.Path();
    const ir = Math.max(0.06, r - T);
    hole.moveTo(T, bowlBot + T);
    hole.lineTo(cx, bowlBot + T);
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      hole.lineTo(cx + Math.cos(a) * ir, cy + Math.sin(a) * ir);
    }
    hole.lineTo(T, 1 - T);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'R') {
    const W = 0.62;
    const bowlBot = 0.44;
    const r = (1 - bowlBot) * 0.5;
    const cy = bowlBot + r;
    const cx = W - r - 0.02;
    s.moveTo(0, 0);
    s.lineTo(T, 0);
    s.lineTo(T, bowlBot);
    s.lineTo(cx - 0.05, bowlBot);
    s.lineTo(W - T * 1.05, 0);
    s.lineTo(W + 0.02, 0);
    s.lineTo(cx + 0.11, bowlBot + 0.03);
    const arcSegs = 12;
    for (let i = 2; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      s.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    s.lineTo(0, 1);
    s.closePath();

    const hole = new THREE.Path();
    const ir = Math.max(0.055, r - T);
    hole.moveTo(T, bowlBot + T);
    hole.lineTo(cx, bowlBot + T);
    for (let i = 1; i <= arcSegs; i++) {
      const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
      hole.lineTo(cx + Math.cos(a) * ir, cy + Math.sin(a) * ir);
    }
    hole.lineTo(T, 1 - T);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  if (ch === 'A') {
    const W = 0.70;
    const barY = 0.28;
    s.moveTo(0, 0);
    s.lineTo(T * 1.05, 0);
    s.lineTo(T * 1.05 + barY * 0.28, barY);
    s.lineTo(W - (T * 1.05 + barY * 0.28), barY);
    s.lineTo(W - T * 1.05, 0);
    s.lineTo(W, 0);
    s.lineTo(W * 0.5 + T * 0.52, 1);
    s.lineTo(W * 0.5 - T * 0.52, 1);
    s.closePath();

    const hole = new THREE.Path();
    const hb = barY + T * 0.92;
    const xL = T * 1.02 + hb * 0.27;
    hole.moveTo(xL, hb);
    hole.lineTo(W - xL, hb);
    hole.lineTo(W * 0.5, 1 - T * 1.38);
    hole.closePath();
    s.holes.push(hole);
    return { shape: s, width: W };
  }

  // 'S': smooth ribbon offset along clean geometric S centerline
  const W = 0.58;
  const halfT = T * 0.49;
  const spine = [];
  const n1 = 10;
  for (let i = 0; i <= n1; i++) {
    const t = i / n1;
    const a = 0.30 + t * (Math.PI * 1.25 - 0.30);
    spine.push([W * 0.50 + Math.cos(a) * (W * 0.41), 0.74 + Math.sin(a) * 0.20]);
  }
  const n2 = 10;
  for (let i = 1; i <= n2; i++) {
    const t = i / n2;
    const a = Math.PI * 0.60 - t * (Math.PI * 1.35);
    spine.push([W * 0.50 + Math.cos(a) * (W * 0.42), 0.27 + Math.sin(a) * 0.21]);
  }

  const leftPts = [];
  const rightPts = [];
  for (let i = 0; i < spine.length; i++) {
    const prev = spine[Math.max(0, i - 1)];
    const next = spine[Math.min(spine.length - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;
    leftPts.push([spine[i][0] + nx * halfT, spine[i][1] + ny * halfT]);
    rightPts.push([spine[i][0] - nx * halfT, spine[i][1] - ny * halfT]);
  }
  s.moveTo(leftPts[0][0], leftPts[0][1]);
  for (let i = 1; i < leftPts.length; i++) s.lineTo(leftPts[i][0], leftPts[i][1]);
  for (let i = rightPts.length - 1; i >= 0; i--) s.lineTo(rightPts[i][0], rightPts[i][1]);
  s.closePath();
  return { shape: s, width: W };
}

// ============================================================================
// HIGH-RES AAA PROCEDURAL TEXTURE PAINTERS
// ============================================================================

function createWarmChampagneMarbleTexture(THREE) {
  // Subtle refined warm golden-beige champagne travertine marble glaze (low tile contrast ->
  // lets real-time planar Reflector at y=6.022 shine cleanly without checkerboard clutter!)
  return makeCanvasTex(
    THREE,
    512,
    512,
    (g, W, H) => {
      g.fillStyle = '#dec9a6';
      g.fillRect(0, 0, W, H);

      const grid = 4;
      const cell = W / grid;
      const tones = ['#e2cea9', '#dac5a0', '#dfcaa5', '#d8c29c'];
      for (let r = 0; r < grid; r++) {
        for (let c = 0; c < grid; c++) {
          const x = c * cell;
          const y = r * cell;
          const t1 = tones[(r * 3 + c) % tones.length];
          const t2 = tones[(r + c * 3 + 1) % tones.length];
          const tg = g.createLinearGradient(x, y, x + cell, y + cell);
          tg.addColorStop(0, t1);
          tg.addColorStop(1, t2);
          g.fillStyle = tg;
          g.fillRect(x, y, cell, cell);

          g.save();
          g.beginPath();
          g.rect(x, y, cell, cell);
          g.clip();
          const seed = (r * 13 + c * 29) % 11;
          for (let v = 0; v < 2; v++) {
            g.strokeStyle = v === 0 ? 'rgba(176, 148, 108, 0.16)' : 'rgba(255, 246, 228, 0.18)';
            g.lineWidth = 1.8;
            g.beginPath();
            const vy = y + ((seed * 19 + v * 41) % Math.floor(cell));
            g.moveTo(x - 6, vy);
            g.bezierCurveTo(x + cell * 0.35, vy + 9, x + cell * 0.70, vy - 8, x + cell + 6, vy + 3);
            g.stroke();
          }
          g.restore();
        }
      }

      // Ultra-delicate warm champagne grout hairlines
      g.strokeStyle = 'rgba(164, 142, 110, 0.28)';
      g.lineWidth = 1.2;
      for (let i = 0; i <= grid; i++) {
        const p = i * cell;
        g.beginPath();
        g.moveTo(p, 0);
        g.lineTo(p, H);
        g.moveTo(0, p);
        g.lineTo(W, p);
        g.stroke();
      }
    },
    { repeatX: 6.5, repeatY: 1.8 }
  );
}

// Helper: Soft Gaussian-blended studio photographic shadow/highlight pass
function withSoftBlur(g, px, fn) {
  g.save();
  if ('filter' in g) g.filter = `blur(${px}px)`;
  fn();
  g.restore();
}

function createCorridorMirrorReflectionTexture(THREE) {
  // Exact optical grazing mirror-gloss reflection boost layer (sits at y=6.025, renderOrder=3, depthWrite=false)
  // PlaneGeometry(xSpan=25.0, zSpan=6.08) rotated -PI/2 around X:
  //   Canvas x=0 -> world xEnd (-108.5, Urban Revivo) | Canvas x=W -> world xStart (-83.5, behind cam)
  //   Canvas y=0 -> world zR (14.30, right hoarding)  | Canvas y=H -> world zL (20.38, left Sephora)
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const x2u = (wx) => ((wx - -108.5) / 25.0) * W;
    const z2v = (wz) => ((wz - 14.30) / 6.08) * H;

    // 1. Luminous botanical-green URBAN REVIVO reflection stretching from terminus (-108.5) forward to -93.8!
    withSoftBlur(g, 14, () => {
      const gx0 = x2u(-108.5);
      const gx1 = x2u(-93.8);
      const gy0 = z2v(15.45);
      const gy1 = z2v(18.05);
      const greenRefl = g.createLinearGradient(gx0, 0, gx1, 0);
      greenRefl.addColorStop(0.0, 'rgba(134, 214, 48, 0.56)');
      greenRefl.addColorStop(0.55, 'rgba(138, 216, 56, 0.34)');
      greenRefl.addColorStop(1.0, 'rgba(138, 216, 56, 0.0)');
      g.fillStyle = greenRefl;
      g.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
    });

    // 2. Warm sunlit left Urban Revivo portal reflection (z = 18.0..20.1)
    withSoftBlur(g, 12, () => {
      const wx0 = x2u(-108.5);
      const wx1 = x2u(-95.5);
      const wy0 = z2v(18.0);
      const wy1 = z2v(20.1);
      const warmRefl = g.createLinearGradient(wx0, 0, wx1, 0);
      warmRefl.addColorStop(0.0, 'rgba(255, 240, 206, 0.48)');
      warmRefl.addColorStop(1.0, 'rgba(255, 240, 206, 0.0)');
      g.fillStyle = warmRefl;
      g.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
    });

    // 3. Dark matte fascia reflection band + CRISP UPSIDE-DOWN "URBAN REVIVO" glowing white reflection!
    // Exact mirror ray intersection: cam (-86, 7.68, 17.6) -> UR fascia (-108.5, 10.24, 17.34) => x_refl = -92.35!
    const fxMid = x2u(-92.35);
    const fzMid = z2v(17.53);
    withSoftBlur(g, 5, () => {
      g.fillStyle = 'rgba(24, 22, 26, 0.38)';
      g.fillRect(x2u(-93.15), z2v(16.65), x2u(-91.75) - x2u(-93.15), z2v(18.40) - z2v(16.65));
    });
    // Render upside-down URBAN REVIVO reading LEFT-TO-RIGHT (world +Z -> -Z = Canvas +Y -> -Y)
    // and inverted top-to-bottom (letter top toward +X = Canvas +X, letter bottom toward -X = Canvas -X)!
    // Standard Canvas2D text runs along +X with ascenders along -Y.
    // Rotating by -PI/2 maps text +X to Canvas -Y (world -Z = screen-RIGHT!) and text -Y (ascenders) to Canvas -X.
    // Scaling Y by -1 flips ascenders to Canvas +X (world +X = TOWARD camera = UPSIDE-DOWN reflection!).
    g.save();
    g.translate(fxMid, fzMid);
    g.rotate(-Math.PI * 0.5);
    g.scale(0.76, -1.35);
    withSoftBlur(g, 1.2, () => {
      g.fillStyle = 'rgba(255, 253, 248, 0.78)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 18px "Montserrat", "Inter", Arial, sans-serif';
      g.fillText('URBAN REVIVO', 0, 0);
    });
    g.restore();

    // 4. Right-wall warm jewellery vitrines & pastel blush-pink bridal hoarding floor reflections (z = 14.30..16.25)
    withSoftBlur(g, 14, () => {
      // Warm amber jewellery vitrines reflection (-108.0..-97.6)
      const jx0 = x2u(-108.2);
      const jx1 = x2u(-97.5);
      const jGrad = g.createLinearGradient(0, z2v(14.30), 0, z2v(16.10));
      jGrad.addColorStop(0.0, 'rgba(255, 224, 162, 0.52)');
      jGrad.addColorStop(0.55, 'rgba(255, 220, 156, 0.24)');
      jGrad.addColorStop(1.0, 'rgba(255, 220, 156, 0.0)');
      g.fillStyle = jGrad;
      g.fillRect(jx0, z2v(14.30), jx1 - jx0, z2v(16.10) - z2v(14.30));

      // Blush-pink hoarding reflection (-97.6..-92.2)
      const px0 = x2u(-97.6);
      const px1 = x2u(-92.2);
      const pGrad = g.createLinearGradient(0, z2v(14.30), 0, z2v(16.20));
      pGrad.addColorStop(0.0, 'rgba(232, 178, 198, 0.44)');
      pGrad.addColorStop(0.6, 'rgba(232, 178, 198, 0.18)');
      pGrad.addColorStop(1.0, 'rgba(232, 178, 198, 0.0)');
      g.fillStyle = pGrad;
      g.fillRect(px0, z2v(14.30), px1 - px0, z2v(16.20) - z2v(14.30));

      // Dark tuxedo & burgundy reflection near foreground-right (-92.2..-86.2)
      const tx0 = x2u(-92.2);
      const tx1 = x2u(-86.2);
      const tGrad = g.createLinearGradient(0, z2v(14.30), 0, z2v(15.70));
      tGrad.addColorStop(0.0, 'rgba(64, 34, 48, 0.34)');
      tGrad.addColorStop(0.55, 'rgba(92, 54, 68, 0.14)');
      tGrad.addColorStop(1.0, 'rgba(92, 54, 68, 0.0)');
      g.fillStyle = tGrad;
      g.fillRect(tx0, z2v(14.30), tx1 - tx0, z2v(15.70) - z2v(14.30));
    });

    // 5. Left-wall Sephora B&W striped pilaster & glowing Dr.Jart+ reflection along z = 18.8..20.38!
    withSoftBlur(g, 10, () => {
      // Dark/white Sephora stripes reflection near & far pilasters
      const sGrad = g.createLinearGradient(0, z2v(20.38), 0, z2v(18.65));
      sGrad.addColorStop(0.0, 'rgba(24, 26, 32, 0.46)');
      sGrad.addColorStop(0.55, 'rgba(24, 26, 32, 0.16)');
      sGrad.addColorStop(1.0, 'rgba(24, 26, 32, 0.0)');
      g.fillStyle = sGrad;
      g.fillRect(x2u(-96.8), z2v(18.65), x2u(-93.5) - x2u(-96.8), z2v(20.38) - z2v(18.65));
      g.fillRect(x2u(-89.4), z2v(18.65), x2u(-85.5) - x2u(-89.4), z2v(20.38) - z2v(18.65));

      // Soft glowing Dr.Jart+ pastel cyan/white doorway spill onto floor (-93.6..-89.3)
      const dGrad = g.createLinearGradient(0, z2v(20.38), 0, z2v(18.40));
      dGrad.addColorStop(0.0, 'rgba(205, 242, 250, 0.42)');
      dGrad.addColorStop(0.55, 'rgba(225, 244, 246, 0.16)');
      dGrad.addColorStop(1.0, 'rgba(225, 244, 246, 0.0)');
      g.fillStyle = dGrad;
      g.fillRect(x2u(-93.7), z2v(18.40), x2u(-89.3) - x2u(-93.7), z2v(20.38) - z2v(18.40));
    });

    // 6. Soft glowing overhead rectangular ceiling troffer reflection pools down the center marble!
    withSoftBlur(g, 14, () => {
      // Reflected positions of troffers (-91.4, -96.4, -101.4, -105.8) at y=10.80 (t = 1.656 / (1.656 + 4.776) = 0.2575)
      for (const tx of [-91.4, -96.4, -101.4, -105.8]) {
        const rx = -86.0 + (tx - -86.0) * 0.2575;
        const cx = x2u(rx);
        const cy = z2v(17.42);
        const rg = g.createRadialGradient(cx, cy, 4, cx, cy, 44);
        rg.addColorStop(0.0, 'rgba(255, 250, 236, 0.42)');
        rg.addColorStop(0.6, 'rgba(255, 248, 230, 0.16)');
        rg.addColorStop(1.0, 'rgba(255, 248, 230, 0.0)');
        g.fillStyle = rg;
        g.beginPath();
        g.ellipse(cx, cy, 18, 52, 0, 0, Math.PI * 2);
        g.fill();
      }
    });
  });
}

// Helper: Ultra-Subtle Soft-Focus Photographic Editorial Eye (NATURAL human proportions, ZERO cartoon outlines!)
function drawEditorialEye(g, cx, cy, rx, ry, isMale) {
  g.save();
  // Soft atmospheric orbital socket shading (creates photographic depth without hard lines!)
  withSoftBlur(g, 3.2, () => {
    g.fillStyle = 'rgba(104, 68, 56, 0.34)';
    g.beginPath();
    g.ellipse(cx, cy - ry * 0.55, rx * 1.55, ry * 1.55, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(122, 82, 68, 0.16)';
    g.beginPath();
    g.ellipse(cx, cy + ry * 1.15, rx * 1.15, ry * 0.85, 0, 0, Math.PI * 2);
    g.fill();
  });

  // Soft muted warm-ivory eye opening (ZERO stark white cartoon almond!)
  withSoftBlur(g, 0.8, () => {
    g.fillStyle = 'rgba(226, 214, 206, 0.88)';
    g.beginPath();
    g.ellipse(cx, cy, rx * 0.96, ry * 0.92, 0, 0, Math.PI * 2);
    g.fill();

    // Soft smoky dark-espresso iris (blended organically into upper lid shadow)
    const irisR = ry * 1.12;
    g.fillStyle = '#241713';
    g.beginPath();
    g.arc(cx, cy - ry * 0.08, irisR, 0, Math.PI * 2);
    g.fill();

    // Subtle soft warm upper-lash shadow smudge (NO thick black cartoon stroke!)
    g.fillStyle = isMale ? 'rgba(34, 22, 18, 0.68)' : 'rgba(26, 16, 16, 0.78)';
    g.beginPath();
    g.ellipse(cx + rx * 0.06, cy - ry * 0.65, rx * 1.05, ry * 0.42, 0, 0, Math.PI * 2);
    g.fill();
  });

  // Delicate pinpoint studio catchlight
  g.fillStyle = 'rgba(255, 248, 244, 0.76)';
  g.beginPath();
  g.arc(cx - rx * 0.14, cy - ry * 0.18, Math.max(0.9, ry * 0.28), 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function createBridalHoardingTexture(THREE) {
  // Ultra-crisp 1536x768 SOFT-FOCUS PHOTOGRAPHIC luxury wedding jewelry hoarding ("LOVE & CO."):
  // Zero cartoon outlines, natural small photographic eyes, natural collar-hugging neck proportions,
  // soft Gaussian editorial chiaroscuro, luminous translucent bridal tulle veil, draped satin tuxedo folds & print grain!
  return makeCanvasTex(THREE, 1536, 768, (g, W, H) => {
    const splitX = Math.round(W * 0.545); // 837px blush-pink | 699px pearl-studio portrait

    // --- LEFT HALF: Satin Pastel Blush-Pink Luxury Bridal Panel ---
    const pinkGrad = g.createLinearGradient(0, 0, splitX, H);
    pinkGrad.addColorStop(0.0, '#d29fb3');
    pinkGrad.addColorStop(0.45, '#e2b5c7');
    pinkGrad.addColorStop(0.82, '#ebc4d4');
    pinkGrad.addColorStop(1.0, '#dca9bc');
    g.fillStyle = pinkGrad;
    g.fillRect(0, 0, splitX, H);

    const sheen = g.createRadialGradient(splitX * 0.52, H * 0.34, 30, splitX * 0.52, H * 0.34, 500);
    sheen.addColorStop(0, 'rgba(255, 244, 248, 0.34)');
    sheen.addColorStop(1, 'rgba(255, 244, 248, 0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, splitX, H);

    const glare = g.createLinearGradient(0, 0, 175, 0);
    glare.addColorStop(0, 'rgba(255, 248, 252, 0.30)');
    glare.addColorStop(1, 'rgba(255, 248, 252, 0)');
    g.fillStyle = glare;
    g.fillRect(0, 0, 175, H);

    g.save();
    g.fillStyle = '#924862';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 600 66px Georgia, "Times New Roman", serif';
    g.fillText('Love & Co.', splitX * 0.54, 224);
    g.fillStyle = 'rgba(126, 58, 82, 0.78)';
    g.font = '600 18px "Inter", Arial, sans-serif';
    g.fillText('BESPOKE BRIDAL  •  DIAMOND SOLITAIRES', splitX * 0.54, 286);
    g.fillStyle = 'rgba(148, 72, 98, 0.36)';
    g.fillRect(splitX * 0.54 - 126, 316, 252, 2);
    g.restore();

    // Rose-Gold Geometric Glass Ring Terrarium
    g.save();
    const gx = splitX * 0.54;
    const gy = 510;
    const shGrad = g.createRadialGradient(gx, gy + 88, 12, gx, gy + 88, 145);
    shGrad.addColorStop(0, 'rgba(116, 58, 80, 0.32)');
    shGrad.addColorStop(1, 'rgba(116, 58, 80, 0)');
    g.fillStyle = shGrad;
    g.beginPath();
    g.ellipse(gx, gy + 88, 145, 32, 0, 0, Math.PI * 2);
    g.fill();

    const boxGrad = g.createLinearGradient(gx - 84, gy - 18, gx + 84, gy + 78);
    boxGrad.addColorStop(0, '#f5e1d8');
    boxGrad.addColorStop(0.5, '#e6c1b1');
    boxGrad.addColorStop(1, '#c28e78');
    g.fillStyle = boxGrad;
    g.beginPath();
    g.moveTo(gx - 88, gy + 66);
    g.lineTo(gx - 104, gy + 10);
    g.lineTo(gx, gy - 64);
    g.lineTo(gx + 104, gy + 10);
    g.lineTo(gx + 88, gy + 66);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.42)';
    g.beginPath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx + 104, gy + 10);
    g.lineTo(gx + 22, gy + 36);
    g.closePath();
    g.fill();

    g.strokeStyle = '#be8a68';
    g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx - 104, gy + 10);
    g.lineTo(gx - 88, gy + 66);
    g.lineTo(gx + 88, gy + 66);
    g.lineTo(gx + 104, gy + 10);
    g.closePath();
    g.moveTo(gx, gy - 64);
    g.lineTo(gx - 28, gy + 18);
    g.lineTo(gx - 88, gy + 66);
    g.moveTo(gx, gy - 64);
    g.lineTo(gx + 28, gy + 18);
    g.lineTo(gx + 88, gy + 66);
    g.moveTo(gx - 28, gy + 18);
    g.lineTo(gx + 28, gy + 18);
    g.stroke();

    g.strokeStyle = '#fff5e8';
    g.lineWidth = 4.6;
    g.beginPath();
    g.arc(gx, gy + 22, 22, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(gx, gy - 12);
    g.lineTo(gx + 11, gy - 1);
    g.lineTo(gx, gy + 8);
    g.lineTo(gx - 11, gy - 1);
    g.closePath();
    g.fill();
    g.restore();

    g.fillStyle = 'rgba(124, 56, 80, 0.56)';
    g.font = '500 16px "Inter", Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText('LOT G • OLD WING • BRIDAL GALLERY', splitX * 0.54, 646);

    // --- RIGHT HALF: Soft High-Key Photographic Pearl-Platinum Studio Backdrop ---
    const studioGrad = g.createLinearGradient(splitX, 0, W, H);
    studioGrad.addColorStop(0.0, '#e6e2ea');
    studioGrad.addColorStop(0.50, '#dcd7e2');
    studioGrad.addColorStop(1.0, '#ccc5d4');
    g.fillStyle = studioGrad;
    g.fillRect(splitX, 0, W - splitX, H);

    const softbox = g.createRadialGradient(splitX + 250, 175, 40, splitX + 290, 260, 460);
    softbox.addColorStop(0, 'rgba(252, 248, 250, 0.52)');
    softbox.addColorStop(1, 'rgba(182, 174, 194, 0.16)');
    g.fillStyle = softbox;
    g.fillRect(splitX, 0, W - splitX, H);

    g.fillStyle = 'rgba(136, 114, 126, 0.28)';
    g.fillRect(splitX - 1.5, 0, 3, H);

    g.save();
    g.textAlign = 'left';
    g.fillStyle = '#186a6c';
    g.font = '800 24px "Inter", Arial, sans-serif';
    g.fillText('LOVE', splitX + 40, 78);
    g.fillStyle = '#b44260';
    g.font = '700 17px "Inter", Arial, sans-serif';
    g.fillText('ALL OVER AGAIN', splitX + 116, 78);
    g.restore();

    // ========================================================================
    // BRIDE — Soft-Focus Editorial Fashion Portrait (Airy Tulle Veil, Natural Features, ZERO Cartoon Lines!)
    // ========================================================================
    const bx = splitX + 194;
    const by = 286;

    withSoftBlur(g, 22, () => {
      g.fillStyle = 'rgba(128, 114, 134, 0.28)';
      g.beginPath();
      g.ellipse(bx + 22, by + 165, 132, 260, 0.03, 0, Math.PI * 2);
      g.fill();
    });

    // Airy layered translucent ivory silk bridal veil cascading gracefully behind shoulders & arms
    withSoftBlur(g, 7, () => {
      const veilGrad = g.createLinearGradient(bx - 135, by - 44, bx + 60, by + 400);
      veilGrad.addColorStop(0.0, 'rgba(255, 252, 255, 0.56)');
      veilGrad.addColorStop(0.48, 'rgba(246, 240, 250, 0.36)');
      veilGrad.addColorStop(1.0, 'rgba(232, 224, 240, 0.08)');
      g.fillStyle = veilGrad;
      g.beginPath();
      g.moveTo(bx - 12, by - 56);
      g.bezierCurveTo(bx - 102, by - 16, bx - 144, by + 130, bx - 156, H);
      g.lineTo(bx + 68, H);
      g.bezierCurveTo(bx + 76, by + 190, bx + 54, by + 18, bx + 28, by - 42);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 2.5, () => {
      g.strokeStyle = 'rgba(255, 252, 255, 0.52)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(bx - 22, by - 46);
      g.bezierCurveTo(bx - 88, by + 44, bx - 114, by + 210, bx - 124, H);
      g.moveTo(bx + 18, by - 36);
      g.bezierCurveTo(bx + 54, by + 65, bx + 72, by + 205, bx + 84, H);
      g.stroke();
    });

    // Bride soft feathered dark-espresso hair back mass (blurred edges -> natural photographic hair, never vector helmet!)
    const bHairGrad = g.createLinearGradient(bx - 64, by - 78, bx + 62, by + 48);
    bHairGrad.addColorStop(0.0, '#3a2a2b');
    bHairGrad.addColorStop(0.45, '#1d1416');
    bHairGrad.addColorStop(0.85, '#2d1f21');
    bHairGrad.addColorStop(1.0, '#171012');
    withSoftBlur(g, 2.4, () => {
      g.fillStyle = bHairGrad;
      g.beginPath();
      g.ellipse(bx - 3, by - 18, 56, 56, -0.05, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.ellipse(bx - 24, by + 18, 38, 26, 0.12, 0, Math.PI * 2);
      g.fill();
    });

    // Bride natural slender neck & softly modeled shoulders (shorter realistic neck height!)
    withSoftBlur(g, 1.5, () => {
      const bNeckGrad = g.createLinearGradient(bx - 26, by + 24, bx + 30, by + 88);
      bNeckGrad.addColorStop(0.0, '#ebd0c2');
      bNeckGrad.addColorStop(0.55, '#d4aa96');
      bNeckGrad.addColorStop(1.0, '#b58470');
      g.fillStyle = bNeckGrad;
      g.beginPath();
      g.moveTo(bx - 20, by + 26);
      g.lineTo(bx + 20, by + 26);
      g.quadraticCurveTo(bx + 26, by + 62, bx + 42, by + 82);
      g.lineTo(bx - 42, by + 82);
      g.quadraticCurveTo(bx - 26, by + 62, bx - 20, by + 26);
      g.closePath();
      g.fill();

      const bShoulGrad = g.createLinearGradient(bx - 96, by + 76, bx + 100, by + 182);
      bShoulGrad.addColorStop(0.0, '#f2d9cc');
      bShoulGrad.addColorStop(0.48, '#deb7a5');
      bShoulGrad.addColorStop(0.88, '#c08f7c');
      bShoulGrad.addColorStop(1.0, '#a67664');
      g.fillStyle = bShoulGrad;
      g.beginPath();
      g.moveTo(bx - 94, by + 158);
      g.quadraticCurveTo(bx - 82, by + 82, bx - 34, by + 74);
      g.lineTo(bx + 42, by + 74);
      g.quadraticCurveTo(bx + 90, by + 84, bx + 104, by + 166);
      g.lineTo(bx + 82, by + 258);
      g.lineTo(bx - 102, by + 258);
      g.closePath();
      g.fill();
    });

    // Soft neck chin cast shadow & clavicle hollows
    withSoftBlur(g, 7, () => {
      g.fillStyle = 'rgba(116, 72, 58, 0.44)';
      g.beginPath();
      g.ellipse(bx + 4, by + 40, 26, 14, 0.06, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(142, 96, 80, 0.36)';
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(bx - 52, by + 100);
      g.quadraticCurveTo(bx - 16, by + 108, bx - 4, by + 104);
      g.moveTo(bx + 8, by + 104);
      g.quadraticCurveTo(bx + 26, by + 108, bx + 54, by + 100);
      g.stroke();
    });

    // Bride couture pearl-ivory draped satin bridal gown w/ rich layered silk pleats & translucent tulle sheen!
    withSoftBlur(g, 1.5, () => {
      const gownGrad = g.createLinearGradient(bx - 110, by + 150, bx + 114, H);
      gownGrad.addColorStop(0.0, '#f4f0f7');
      gownGrad.addColorStop(0.32, '#e4dee9');
      gownGrad.addColorStop(0.72, '#cbc2d6');
      gownGrad.addColorStop(1.0, '#b5abc2');
      g.fillStyle = gownGrad;
      g.beginPath();
      g.moveTo(bx - 84, by + 148);
      g.quadraticCurveTo(bx - 30, by + 138, bx, by + 156);
      g.quadraticCurveTo(bx + 32, by + 138, bx + 80, by + 146);
      g.quadraticCurveTo(bx + 130, by + 325, bx + 144, H);
      g.lineTo(bx - 138, H);
      g.quadraticCurveTo(bx - 126, by + 314, bx - 84, by + 148);
      g.closePath();
      g.fill();
    });

    // Deep sculpted satin gown fold chiaroscuro (alternating soft lavender-grey shadows & luminous pearl highlights)
    withSoftBlur(g, 10, () => {
      const folds = [
        [bx - 64, by + 178, bx - 82, by + 340, bx - 108, H, 'rgba(128, 116, 144, 0.44)', 22],
        [bx - 34, by + 172, bx - 44, by + 345, bx - 62, H, 'rgba(255, 252, 255, 0.62)', 18],
        [bx - 4, by + 182, bx - 10, by + 355, bx - 16, H, 'rgba(138, 126, 154, 0.42)', 20],
        [bx + 26, by + 172, bx + 42, by + 345, bx + 56, H, 'rgba(255, 252, 255, 0.54)', 16],
        [bx + 54, by + 182, bx + 78, by + 350, bx + 98, H, 'rgba(126, 114, 142, 0.46)', 22]
      ];
      for (const [x0, y0, cx1, cy1, x1, y1, col, lw] of folds) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(x0, y0);
        g.quadraticCurveTo(cx1, cy1, x1, y1);
        g.stroke();
      }
    });

    // Bride soft-focus sculpted face (natural proportions, soft feathered contour, ZERO hard edge!)
    const bFacePath = () => {
      g.beginPath();
      g.moveTo(bx - 38, by - 24);
      g.bezierCurveTo(bx - 41, by + 4, bx - 32, by + 28, bx - 12, by + 42);
      g.quadraticCurveTo(bx + 4, by + 48, bx + 18, by + 40);
      g.bezierCurveTo(bx + 34, by + 26, bx + 40, by + 2, bx + 36, by - 24);
      g.quadraticCurveTo(bx + 2, by - 48, bx - 38, by - 24);
      g.closePath();
    };
    g.save();
    withSoftBlur(g, 1.4, () => {
      bFacePath();
      const bFaceGrad = g.createRadialGradient(bx - 12, by - 10, 6, bx + 4, by + 6, 56);
      bFaceGrad.addColorStop(0.0, '#f4ddd2');
      bFaceGrad.addColorStop(0.50, '#e3beab');
      bFaceGrad.addColorStop(0.84, '#c79985');
      bFaceGrad.addColorStop(1.0, '#a87966');
      g.fillStyle = bFaceGrad;
      g.fill();
    });
    bFacePath();
    g.clip();
    withSoftBlur(g, 9, () => {
      g.fillStyle = 'rgba(126, 78, 62, 0.36)';
      g.beginPath();
      g.ellipse(bx + 28, by + 10, 20, 42, 0.14, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(206, 118, 126, 0.22)';
      g.beginPath();
      g.ellipse(bx - 18, by + 11, 14, 10, -0.1, 0, Math.PI * 2);
      g.ellipse(bx + 18, by + 11, 12, 9, 0.1, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255, 246, 240, 0.42)';
      g.beginPath();
      g.ellipse(bx - 10, by - 20, 16, 9, 0, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Bride subtle realistic photographic eyes (45% smaller than P5 cartoon eyes!) + soft feathered brows
    drawEditorialEye(g, bx - 13, by - 4, 6.4, 2.5, false);
    drawEditorialEye(g, bx + 16, by - 4, 6.2, 2.4, false);

    withSoftBlur(g, 2.2, () => {
      g.strokeStyle = 'rgba(54, 36, 32, 0.56)';
      g.lineWidth = 3.0;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(bx - 23, by - 12);
      g.quadraticCurveTo(bx - 13, by - 16, bx - 4, by - 12);
      g.moveTo(bx + 6, by - 12);
      g.quadraticCurveTo(bx + 16, by - 16, bx + 25, by - 12);
      g.stroke();
    });

    // Soft-focus shaded nose (ZERO lines!)
    withSoftBlur(g, 3.5, () => {
      g.fillStyle = 'rgba(126, 80, 64, 0.34)';
      g.beginPath();
      g.moveTo(bx + 2, by - 5);
      g.lineTo(bx + 9, by + 13);
      g.lineTo(bx - 2, by + 15);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255, 246, 240, 0.52)';
      g.lineWidth = 2.8;
      g.beginPath();
      g.moveTo(bx, by - 4);
      g.lineTo(bx + 1, by + 11);
      g.stroke();
    });

    // Soft muted rose-nude lips (feathered edge, natural editorial photography!)
    withSoftBlur(g, 1.5, () => {
      g.fillStyle = '#b46a72';
      g.beginPath();
      g.ellipse(bx + 2, by + 24, 9.5, 3.2, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#c88088';
      g.beginPath();
      g.ellipse(bx + 2, by + 26.5, 8.2, 2.8, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255, 238, 240, 0.42)';
      g.beginPath();
      g.ellipse(bx + 2, by + 26.8, 4.2, 1.2, 0, 0, Math.PI * 2);
      g.fill();
    });

    // Bride soft feathered hair framing temples & forehead
    withSoftBlur(g, 2.0, () => {
      g.fillStyle = bHairGrad;
      g.beginPath();
      g.moveTo(bx - 50, by - 12);
      g.quadraticCurveTo(bx - 34, by - 62, bx + 2, by - 56);
      g.quadraticCurveTo(bx + 42, by - 58, bx + 48, by - 10);
      g.quadraticCurveTo(bx + 32, by - 36, bx + 5, by - 36);
      g.quadraticCurveTo(bx - 26, by - 34, bx - 40, by - 4);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(218, 204, 212, 0.24)';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(bx - 2, by - 22, 42, -Math.PI * 0.78, -Math.PI * 0.24);
      g.stroke();
    });

    // Bride gracefully raised slender arm & soft-lit hand showing solitaire ring
    withSoftBlur(g, 1.4, () => {
      const bHandGrad = g.createLinearGradient(bx + 18, by + 50, bx + 70, by + 168);
      bHandGrad.addColorStop(0, '#f3d8ca');
      bHandGrad.addColorStop(0.6, '#dfb6a2');
      bHandGrad.addColorStop(1, '#c08e78');
      g.fillStyle = bHandGrad;
      g.beginPath();
      g.moveTo(bx + 34, by + 164);
      g.quadraticCurveTo(bx + 72, by + 104, bx + 54, by + 54);
      g.quadraticCurveTo(bx + 46, by + 34, bx + 34, by + 38);
      g.quadraticCurveTo(bx + 22, by + 42, bx + 30, by + 78);
      g.quadraticCurveTo(bx + 40, by + 120, bx + 14, by + 164);
      g.closePath();
      g.fill();
    });
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(bx + 39, by + 60, 4.4, 0, Math.PI * 2);
    g.fill();

    // ========================================================================
    // GROOM — Soft-Focus Editorial Studio Portrait (Snug Wing-Collar Tuxedo, Natural Small Eyes, Draped Lapel Folds!)
    // ========================================================================
    const gx2 = splitX + 466;
    const gy2 = 242; // lowered slightly so collar hugs neck naturally (ZERO giraffe neck!)

    // Groom tailored obsidian-wool tuxedo jacket w/ soft shoulder slope & draped fabric shadow folds!
    withSoftBlur(g, 1.8, () => {
      const tuxGrad = g.createLinearGradient(gx2 - 175, gy2 + 86, gx2 + 210, H);
      tuxGrad.addColorStop(0.0, '#2c303a');
      tuxGrad.addColorStop(0.32, '#16181f');
      tuxGrad.addColorStop(0.72, '#1f222a');
      tuxGrad.addColorStop(1.0, '#0e1015');
      g.fillStyle = tuxGrad;
      g.beginPath();
      g.moveTo(gx2 - 174, H);
      g.quadraticCurveTo(gx2 - 184, gy2 + 162, gx2 - 142, gy2 + 110);
      g.quadraticCurveTo(gx2 - 90, gy2 + 84, gx2 - 44, gy2 + 74);
      g.lineTo(gx2 + 52, gy2 + 74);
      g.quadraticCurveTo(gx2 + 146, gy2 + 92, gx2 + 184, gy2 + 148);
      g.quadraticCurveTo(gx2 + 220, gy2 + 310, gx2 + 224, H);
      g.closePath();
      g.fill();
    });

    // Soft tailored sleeve creases, shoulder sheen & waist contour shading on tuxedo
    withSoftBlur(g, 10, () => {
      g.strokeStyle = 'rgba(218, 224, 238, 0.22)';
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(gx2 - 138, gy2 + 114);
      g.quadraticCurveTo(gx2 - 88, gy2 + 86, gx2 - 42, gy2 + 76);
      g.stroke();
      g.strokeStyle = 'rgba(84, 92, 112, 0.26)';
      g.lineWidth = 14;
      g.beginPath();
      g.moveTo(gx2 - 122, gy2 + 168);
      g.quadraticCurveTo(gx2 - 114, gy2 + 290, gx2 - 126, H);
      g.moveTo(gx2 + 132, gy2 + 180);
      g.quadraticCurveTo(gx2 + 142, gy2 + 305, gx2 + 138, H);
      g.stroke();
    });

    // Crisp ivory-white wing-collar tuxedo shirt rising snugly up around neck
    withSoftBlur(g, 1.0, () => {
      const shirtGrad = g.createLinearGradient(gx2 - 48, gy2 + 68, gx2 + 44, gy2 + 298);
      shirtGrad.addColorStop(0, '#f3f5f9');
      shirtGrad.addColorStop(0.65, '#e2e6ef');
      shirtGrad.addColorStop(1, '#cbd1df');
      g.fillStyle = shirtGrad;
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 + 72);
      g.lineTo(gx2 + 44, gy2 + 72);
      g.lineTo(gx2 - 6, gy2 + 306);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 2.0, () => {
      g.strokeStyle = 'rgba(154, 162, 180, 0.44)';
      g.lineWidth = 2.4;
      for (const pxOff of [-22, -10, 6, 18]) {
        g.beginPath();
        g.moveTo(gx2 + pxOff, gy2 + 122);
        g.lineTo(gx2 + pxOff * 0.35 - 4, gy2 + 266);
        g.stroke();
      }
    });

    // Sculpted satin peak lapels w/ soft silk highlight gradient & pocket square
    withSoftBlur(g, 1.4, () => {
      const lapelGrad = g.createLinearGradient(gx2 - 92, gy2 + 76, gx2 + 86, gy2 + 225);
      lapelGrad.addColorStop(0, '#363c4c');
      lapelGrad.addColorStop(0.5, '#1e222c');
      lapelGrad.addColorStop(1, '#313746');
      g.fillStyle = lapelGrad;
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 + 72);
      g.lineTo(gx2 - 96, gy2 + 132);
      g.lineTo(gx2 - 64, gy2 + 158);
      g.lineTo(gx2 - 6, gy2 + 308);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(gx2 + 44, gy2 + 72);
      g.lineTo(gx2 + 88, gy2 + 132);
      g.lineTo(gx2 + 58, gy2 + 158);
      g.lineTo(gx2 - 6, gy2 + 308);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 2.0, () => {
      g.strokeStyle = 'rgba(182, 192, 214, 0.36)';
      g.lineWidth = 3.0;
      g.beginPath();
      g.moveTo(gx2 - 96, gy2 + 132);
      g.lineTo(gx2 - 64, gy2 + 158);
      g.lineTo(gx2 - 6, gy2 + 308);
      g.stroke();
    });
    g.fillStyle = '#e8ebf2';
    g.beginPath();
    g.moveTo(gx2 + 64, gy2 + 206);
    g.lineTo(gx2 + 114, gy2 + 198);
    g.lineTo(gx2 + 110, gy2 + 214);
    g.lineTo(gx2 + 66, gy2 + 218);
    g.closePath();
    g.fill();

    // Sculpted silk black bow tie tucked snugly at collar
    withSoftBlur(g, 1.2, () => {
      const bowGrad = g.createLinearGradient(gx2 - 44, gy2 + 88, gx2 + 38, gy2 + 118);
      bowGrad.addColorStop(0, '#2a2e3a');
      bowGrad.addColorStop(0.5, '#0c0e12');
      bowGrad.addColorStop(1, '#2d3240');
      g.fillStyle = bowGrad;
      g.beginPath();
      g.moveTo(gx2 - 4, gy2 + 104);
      g.quadraticCurveTo(gx2 - 28, gy2 + 86, gx2 - 44, gy2 + 90);
      g.quadraticCurveTo(gx2 - 48, gy2 + 104, gx2 - 44, gy2 + 118);
      g.quadraticCurveTo(gx2 - 26, gy2 + 118, gx2 - 4, gy2 + 104);
      g.moveTo(gx2 - 4, gy2 + 104);
      g.quadraticCurveTo(gx2 + 20, gy2 + 86, gx2 + 38, gy2 + 90);
      g.quadraticCurveTo(gx2 + 42, gy2 + 104, gx2 + 38, gy2 + 118);
      g.quadraticCurveTo(gx2 + 20, gy2 + 118, gx2 - 4, gy2 + 104);
      g.fill();
      g.fillStyle = '#262a36';
      g.fillRect(gx2 - 11, gy2 + 96, 15, 16);
    });

    // Crisp white cuff + shaded hand
    g.fillStyle = '#eceef5';
    g.fillRect(gx2 + 28, H - 102, 62, 32);
    withSoftBlur(g, 1.5, () => {
      const gHandGrad = g.createLinearGradient(gx2 + 24, H - 68, gx2 + 94, H);
      gHandGrad.addColorStop(0, '#e4baa2');
      gHandGrad.addColorStop(1, '#bc876e');
      g.fillStyle = gHandGrad;
      g.beginPath();
      g.ellipse(gx2 + 58, H - 42, 30, 34, 0.1, 0, Math.PI * 2);
      g.fill();
    });

    // Groom short natural neck meeting white wing collar cleanly
    withSoftBlur(g, 1.8, () => {
      const gNeckGrad = g.createLinearGradient(gx2 - 34, gy2 + 44, gx2 + 36, gy2 + 86);
      gNeckGrad.addColorStop(0, '#e2b79f');
      gNeckGrad.addColorStop(0.55, '#c8957c');
      gNeckGrad.addColorStop(1, '#a26e58');
      g.fillStyle = gNeckGrad;
      g.beginPath();
      g.moveTo(gx2 - 30, gy2 + 44);
      g.lineTo(gx2 + 32, gy2 + 44);
      g.lineTo(gx2 + 40, gy2 + 82);
      g.lineTo(gx2 - 40, gy2 + 82);
      g.closePath();
      g.fill();
    });
    withSoftBlur(g, 7, () => {
      g.fillStyle = 'rgba(102, 58, 44, 0.56)';
      g.beginPath();
      g.ellipse(gx2 + 4, gy2 + 56, 36, 16, 0.06, 0, Math.PI * 2);
      g.fill();
    });

    // Sculpted ear on shaded side
    withSoftBlur(g, 1.6, () => {
      g.fillStyle = '#c49078';
      g.beginPath();
      g.ellipse(gx2 + 52, gy2 + 4, 10, 18, 0.10, 0, Math.PI * 2);
      g.fill();
    });

    // Groom soft-focus sculpted 3/4 editorial face (natural masculine jaw, soft chiaroscuro, ZERO vector lines!)
    const gFacePath = () => {
      g.beginPath();
      g.moveTo(gx2 - 48, gy2 - 30);
      g.bezierCurveTo(gx2 - 50, gy2 + 6, gx2 - 42, gy2 + 34, gx2 - 22, gy2 + 52);
      g.quadraticCurveTo(gx2 - 4, gy2 + 60, gx2 + 20, gy2 + 50);
      g.bezierCurveTo(gx2 + 44, gy2 + 34, gx2 + 50, gy2 + 8, gx2 + 48, gy2 - 28);
      g.quadraticCurveTo(gx2 + 4, gy2 - 58, gx2 - 48, gy2 - 30);
      g.closePath();
    };
    g.save();
    withSoftBlur(g, 1.5, () => {
      gFacePath();
      const gFaceGrad = g.createRadialGradient(gx2 - 18, gy2 - 12, 8, gx2 + 6, gy2 + 6, 74);
      gFaceGrad.addColorStop(0.0, '#efd0bc');
      gFaceGrad.addColorStop(0.46, '#dcb097');
      gFaceGrad.addColorStop(0.80, '#ba8870');
      gFaceGrad.addColorStop(1.0, '#96644f');
      g.fillStyle = gFaceGrad;
      g.fill();
    });
    gFacePath();
    g.clip();
    withSoftBlur(g, 11, () => {
      g.fillStyle = 'rgba(108, 64, 48, 0.44)';
      g.beginPath();
      g.ellipse(gx2 + 34, gy2 + 14, 26, 52, 0.14, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255, 240, 230, 0.34)';
      g.beginPath();
      g.ellipse(gx2 - 18, gy2 - 22, 22, 12, -0.05, 0, Math.PI * 2);
      g.ellipse(gx2 - 24, gy2 + 12, 16, 10, 0, 0, Math.PI * 2);
      g.fill();
    });
    g.restore();

    // Groom subtle natural photographic eyes (45% smaller than P5 cartoon eyes!) + soft blurred brow shadows
    drawEditorialEye(g, gx2 - 20, gy2 - 4, 7.8, 2.8, true);
    drawEditorialEye(g, gx2 + 15, gy2 - 4, 8.0, 2.9, true);

    withSoftBlur(g, 2.8, () => {
      g.strokeStyle = 'rgba(34, 22, 18, 0.64)';
      g.lineWidth = 4.6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(gx2 - 34, gy2 - 13);
      g.quadraticCurveTo(gx2 - 20, gy2 - 18, gx2 - 7, gy2 - 12);
      g.moveTo(gx2 + 3, gy2 - 12);
      g.quadraticCurveTo(gx2 + 16, gy2 - 18, gx2 + 30, gy2 - 13);
      g.stroke();
    });

    // Soft-focus shaded nose (ZERO hard lines!)
    withSoftBlur(g, 4.2, () => {
      g.fillStyle = 'rgba(116, 68, 52, 0.40)';
      g.beginPath();
      g.moveTo(gx2 - 1, gy2 - 5);
      g.lineTo(gx2 + 11, gy2 + 18);
      g.lineTo(gx2 - 8, gy2 + 21);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255, 244, 234, 0.50)';
      g.lineWidth = 3.6;
      g.beginPath();
      g.moveTo(gx2 - 5, gy2 - 3);
      g.lineTo(gx2 - 6, gy2 + 16);
      g.stroke();
    });

    // Groom subtle warm natural editorial smile (softly blended lip tones, ZERO sharp outline!)
    withSoftBlur(g, 1.8, () => {
      g.fillStyle = 'rgba(108, 62, 50, 0.30)';
      g.beginPath();
      g.ellipse(gx2 - 4, gy2 + 43, 14, 4, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#a86562';
      g.beginPath();
      g.ellipse(gx2 - 4, gy2 + 33, 14, 4.2, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(244, 236, 228, 0.85)';
      g.beginPath();
      g.ellipse(gx2 - 4, gy2 + 33.5, 9.5, 2.0, 0, 0, Math.PI * 2);
      g.fill();
    });

    // Groom feathered layered swept studio hair (blurred edge integration -> natural hair, zero helmet!)
    const gHairGrad = g.createLinearGradient(gx2 - 66, gy2 - 88, gx2 + 64, gy2 + 12);
    gHairGrad.addColorStop(0.0, '#3a3234');
    gHairGrad.addColorStop(0.40, '#181416');
    gHairGrad.addColorStop(0.80, '#272124');
    gHairGrad.addColorStop(1.0, '#130f11');
    withSoftBlur(g, 2.5, () => {
      g.fillStyle = gHairGrad;
      g.beginPath();
      g.moveTo(gx2 - 54, gy2 - 6);
      g.quadraticCurveTo(gx2 - 68, gy2 - 68, gx2 - 10, gy2 - 82);
      g.quadraticCurveTo(gx2 + 52, gy2 - 88, gx2 + 66, gy2 - 36);
      g.quadraticCurveTo(gx2 + 66, gy2 + 8, gx2 + 48, gy2 + 14);
      g.quadraticCurveTo(gx2 + 46, gy2 - 32, gx2 + 16, gy2 - 46);
      g.quadraticCurveTo(gx2 - 26, gy2 - 48, gx2 - 44, gy2 - 20);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(206, 198, 212, 0.24)';
      g.lineWidth = 4;
      for (let h = 0; h < 6; h++) {
        g.beginPath();
        g.moveTo(gx2 - 40 + h * 14, gy2 - 50 - (h % 2) * 7);
        g.quadraticCurveTo(gx2 + h * 10 - 6, gy2 - 74, gx2 + 40 + (h % 3) * 8, gy2 - 40 + h * 4);
        g.stroke();
      }
    });

    // Subtle vertical glossy vinyl hoarding specular reflection ribbon (authentic printed vinyl sheen!)
    withSoftBlur(g, 16, () => {
      const vinylSheen = g.createLinearGradient(splitX + 120, 0, splitX + 260, 0);
      vinylSheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
      vinylSheen.addColorStop(0.5, 'rgba(255, 252, 248, 0.14)');
      vinylSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      g.fillStyle = vinylSheen;
      g.fillRect(splitX + 110, 0, 170, H);
    });
  });
}

function createBurgundyHoardingTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#7c213d');
    bg.addColorStop(0.5, '#892745');
    bg.addColorStop(1.0, '#681931');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const sheen = g.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0.0, 'rgba(255, 210, 224, 0.16)');
    sheen.addColorStop(0.28, 'rgba(255, 210, 224, 0.02)');
    sheen.addColorStop(0.65, 'rgba(30, 6, 14, 0.10)');
    sheen.addColorStop(1.0, 'rgba(255, 210, 224, 0.08)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, W, H);

    // Cast shadow behind 3D draped gold chains
    g.strokeStyle = 'rgba(42, 6, 18, 0.36)';
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(64, 0);
    g.bezierCurveTo(58, 220, 128, 330, 260, 355);
    g.bezierCurveTo(370, 375, 438, 240, 456, 0);
    g.stroke();

    g.strokeStyle = 'rgba(232, 194, 102, 0.56)';
    g.lineWidth = 3.2;
    g.setLineDash([7, 5]);
    g.beginPath();
    g.moveTo(148, 0);
    g.bezierCurveTo(144, 155, 228, 232, 342, 238);
    g.bezierCurveTo(418, 240, 466, 140, 484, 0);
    g.stroke();
    g.setLineDash([]);
  });
}

function createAmberMarbleFriezeTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0.0, '#ffe8b8');
    bg.addColorStop(0.35, '#fbd284');
    bg.addColorStop(0.70, '#f3b75c');
    bg.addColorStop(1.0, '#ffe4ae');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    const waves = [
      { y: 58, amp: 32, freq: 0.011, ph: 0.4, w: 38, col: 'rgba(255, 251, 238, 0.58)' },
      { y: 126, amp: 44, freq: 0.0085, ph: 1.8, w: 46, col: 'rgba(236, 154, 52, 0.40)' },
      { y: 186, amp: 28, freq: 0.013, ph: 3.1, w: 34, col: 'rgba(255, 248, 226, 0.54)' },
      { y: 92, amp: 36, freq: 0.015, ph: 4.5, w: 18, col: 'rgba(218, 128, 34, 0.34)' },
      { y: 158, amp: 38, freq: 0.010, ph: 2.3, w: 22, col: 'rgba(255, 255, 245, 0.46)' }
    ];
    for (const wv of waves) {
      g.strokeStyle = wv.col;
      g.lineWidth = wv.w;
      g.lineCap = 'round';
      g.beginPath();
      for (let x = -20; x <= W + 20; x += 16) {
        const y = wv.y + Math.sin(x * wv.freq + wv.ph) * wv.amp + Math.cos(x * wv.freq * 0.5) * 14;
        if (x === -20) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }

    const glow = g.createRadialGradient(W * 0.48, H * 0.5, 20, W * 0.48, H * 0.5, W * 0.52);
    glow.addColorStop(0, 'rgba(255, 252, 236, 0.48)');
    glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
  });
}

function createDrJartHeaderTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    g.fillStyle = '#0c0d10';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#252830';
    g.fillRect(W * 0.50, 14, 3, H - 28);

    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 72px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.fillText('Dr.Jart+', W * 0.25, H * 0.52);

    g.fillStyle = '#fde047';
    g.fillRect(W * 0.14, H - 18, W * 0.22, 6);

    g.fillStyle = '#f8fafc';
    g.font = '700 44px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.fillText('SKINCARE', W * 0.75, H * 0.46);
    g.fillStyle = '#f9a8d4';
    g.font = '600 22px "Inter", Arial, sans-serif';
    g.fillText('GLOW  •  HYDRATE  •  REPAIR', W * 0.75, H * 0.78);
  });
}

function createDrJartBacklitWallTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    const leftBg = g.createLinearGradient(0, 0, 0, H);
    leftBg.addColorStop(0.0, '#10141c');
    leftBg.addColorStop(0.24, '#daf7ff');
    leftBg.addColorStop(0.56, '#bdf5e6');
    leftBg.addColorStop(0.82, '#e2f7ff');
    leftBg.addColorStop(1.0, '#b8eef8');
    g.fillStyle = leftBg;
    g.fillRect(0, 0, 512, H);

    const rightBg = g.createLinearGradient(0, 0, 0, H);
    rightBg.addColorStop(0.0, '#18141a');
    rightBg.addColorStop(0.24, '#ffe0ec');
    rightBg.addColorStop(0.58, '#ffcce2');
    rightBg.addColorStop(0.84, '#e2f2ff');
    rightBg.addColorStop(1.0, '#ffd4e6');
    g.fillStyle = rightBg;
    g.fillRect(512, 0, 512, H);

    const c1 = g.createLinearGradient(16, 12, 240, 122);
    c1.addColorStop(0, '#facc15');
    c1.addColorStop(0.55, '#86efac');
    c1.addColorStop(1, '#38bdf8');
    g.fillStyle = c1;
    g.fillRect(16, 12, 232, 112);
    g.fillStyle = '#0f172a';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.textAlign = 'left';
    g.fillText('CICAPAIR™', 30, 52);
    g.font = '700 15px "Inter", Arial, sans-serif';
    g.fillText('SOOTHING DERMA CARE', 30, 82);

    const c2 = g.createLinearGradient(264, 12, 496, 122);
    c2.addColorStop(0, '#bae6fd');
    c2.addColorStop(1, '#38bdf8');
    g.fillStyle = c2;
    g.fillRect(264, 12, 232, 112);
    g.fillStyle = '#0c4a6e';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('VITAL HYDRA', 278, 52);
    g.font = '700 15px "Inter", Arial, sans-serif';
    g.fillText('SOLUTION™ MASK', 278, 82);

    const c3 = g.createLinearGradient(528, 12, 760, 122);
    c3.addColorStop(0, '#f472b6');
    c3.addColorStop(1, '#fda4af');
    g.fillStyle = c3;
    g.fillRect(528, 12, 232, 112);
    g.fillStyle = '#ffffff';
    g.font = '800 24px "Inter", Arial, sans-serif';
    g.fillText('GLOW RECIPE', 544, 58);
    g.font = '600 14px "Inter", Arial, sans-serif';
    g.fillText('WATERMELON DEW DROPS', 544, 86);

    const c4 = g.createLinearGradient(776, 12, 1008, 122);
    c4.addColorStop(0, '#93c5fd');
    c4.addColorStop(1, '#c4b5fd');
    g.fillStyle = c4;
    g.fillRect(776, 12, 232, 112);
    g.fillStyle = '#1e1b4b';
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('LANEIGE', 794, 58);
    g.font = '600 14px "Inter", Arial, sans-serif';
    g.fillText('WATER BANK BLUE', 794, 86);

    const shelfYs = [146, 238, 330, 422];
    for (let i = 0; i < shelfYs.length; i++) {
      const sy = shelfYs[i];
      const lgL = g.createLinearGradient(0, sy, 0, sy + 72);
      lgL.addColorStop(0, '#ffffff');
      lgL.addColorStop(0.28, i % 2 === 0 ? '#99f6e4' : '#bae6fd');
      lgL.addColorStop(1, i % 2 === 0 ? '#67e8f9' : '#fef08a');
      g.fillStyle = lgL;
      g.fillRect(14, sy, 484, 76);

      const lgR = g.createLinearGradient(0, sy, 0, sy + 72);
      lgR.addColorStop(0, '#ffffff');
      lgR.addColorStop(0.30, i % 2 === 0 ? '#fbcfe8' : '#e0f2fe');
      lgR.addColorStop(1, i % 2 === 0 ? '#f9a8d4' : '#ddd6fe');
      g.fillStyle = lgR;
      g.fillRect(526, sy, 484, 76);

      g.fillStyle = '#1f2937';
      g.fillRect(0, sy - 6, W, 6);
    }

    g.fillStyle = '#111216';
    g.fillRect(506, 0, 12, H);
  });
}

function createSephoraCurvedFloorTexture(THREE) {
  // Mirror-gloss JET-BLACK granite border framing a crisp pure-white sweeping curved inlay
  // with sharp vertical cyan/mint/yellow/rose Dr.Jart+ shelf reflections along the glossy black border!
  // PlaneGeometry rotated -PI/2 around X: u=0 is -X (far), u=1 is +X (near), canvas y=0 is +Z (back wall), y=H is -Z (corridor edge).
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    // Deep mirror-gloss jet-black obsidian granite border
    g.fillStyle = '#050609';
    g.fillRect(0, 0, W, H);

    // Rich vertical inverted reflections of glowing cyan/mint/pink Dr.Jart+ shelves across the mirror-black granite!
    const bandCols = [
      'rgba(103, 232, 249, 0.48)',
      'rgba(134, 239, 172, 0.42)',
      'rgba(254, 240, 138, 0.34)',
      'rgba(249, 168, 212, 0.42)',
      'rgba(147, 197, 253, 0.38)'
    ];
    for (let i = 0; i < 10; i++) {
      const bx = W * (0.04 + i * 0.09);
      const rg = g.createLinearGradient(bx, H * 0.04, bx, H * 0.96);
      rg.addColorStop(0.0, 'rgba(10, 14, 22, 0.14)');
      rg.addColorStop(0.28, bandCols[i % bandCols.length]);
      rg.addColorStop(0.75, bandCols[(i + 1) % bandCols.length]);
      rg.addColorStop(1.0, 'rgba(8, 10, 14, 0.32)');
      g.fillStyle = rg;
      g.fillRect(bx, H * 0.04, W * 0.072, H * 0.92);
    }

    // Crisp horizontal dark shelf-bar reflection lines inside glossy black marble
    g.fillStyle = 'rgba(4, 6, 10, 0.65)';
    for (let r = 0; r < 4; r++) {
      g.fillRect(0, H * (0.18 + r * 0.20), W, 11);
    }

    // Refined glossy pure-white sweeping curved Sephora inlay cleanly inset behind a bold 0.7m mirror-gloss JET-BLACK border
    // (cy=0 is corridor doorway edge z=20.33, cy=1 is back shelf wall z=22.71 -> cy=0.0..0.30 stays jet-black!)
    const whiteGrad = g.createRadialGradient(W * 0.72, H * 0.56, 20, W * 0.72, H * 0.56, W * 0.30);
    whiteGrad.addColorStop(0.0, '#eef0f5');
    whiteGrad.addColorStop(0.82, '#e2e6ed');
    whiteGrad.addColorStop(1.0, '#d2d8e2');
    g.fillStyle = whiteGrad;
    g.beginPath();
    g.moveTo(W * 0.94, H * 0.34);
    g.bezierCurveTo(W * 0.70, H * 0.28, W * 0.44, H * 0.42, W * 0.42, H * 0.64);
    g.bezierCurveTo(W * 0.40, H * 0.84, W * 0.68, H * 0.86, W * 0.94, H * 0.80);
    g.closePath();
    g.fill();

    g.strokeStyle = 'rgba(10, 12, 18, 0.60)';
    g.lineWidth = 4;
    g.stroke();

    // Fine polished granite tile joint grid
    g.strokeStyle = 'rgba(165, 175, 190, 0.16)';
    g.lineWidth = 1.5;
    for (let x = 128; x < W; x += 128) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H);
      g.stroke();
    }
    for (let y = 128; y < H; y += 128) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W, y);
      g.stroke();
    }
  });
}

function createEggCrateGrilleTexture(THREE) {
  return makeCanvasTex(
    THREE,
    512,
    256,
    (g, W, H) => {
      // Crisp luminous cool daylight-blue/white recessed cove plenum behind white aluminum grid!
      const plenum = g.createLinearGradient(0, 0, 0, H);
      plenum.addColorStop(0.0, '#c8dcfa');
      plenum.addColorStop(0.5, '#dceaff');
      plenum.addColorStop(1.0, '#b5ccf0');
      g.fillStyle = plenum;
      g.fillRect(0, 0, W, H);

      const cell = 16;
      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < W; x += cell) {
          g.fillStyle = 'rgba(84, 104, 138, 0.34)';
          g.fillRect(x + 3, y + 3, cell - 5, cell - 5);
          g.fillStyle = 'rgba(232, 242, 255, 0.62)';
          g.fillRect(x + 5, y + 5, cell - 8, cell - 8);
        }
      }

      g.fillStyle = '#f8f9fb';
      for (let x = 0; x <= W; x += cell) {
        g.fillRect(x, 0, 3.5, H);
      }
      for (let y = 0; y <= H; y += cell) {
        g.fillRect(0, y, W, 3.5);
      }

      g.fillStyle = '#edf0f5';
      g.fillRect(W * 0.5 - 3, 0, 6, H);
      g.fillRect(0, 0, W, 6);
      g.fillRect(0, H - 6, W, 6);
    },
    { repeatX: 14, repeatY: 1 }
  );
}

function createFireHoseReelPlaqueTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, W, H) => {
    g.fillStyle = '#f8f7f4';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#d6d3ce';
    g.lineWidth = 8;
    g.strokeRect(4, 4, W - 8, H - 8);

    const cx = W * 0.50;
    const cy = H * 0.46;
    g.strokeStyle = '#c81e1e';
    g.lineWidth = 14;
    g.lineCap = 'round';
    for (const r of [68, 44, 22]) {
      g.beginPath();
      g.arc(cx, cy, r, -Math.PI * 0.3, Math.PI * 1.65);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(cx + 50, cy + 48);
    g.lineTo(cx + 76, cy + 78);
    g.stroke();
    g.fillStyle = '#c81e1e';
    g.fillRect(cx - 58, H - 44, 116, 12);
  });
}

function createLevelGMaroonSignTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#7a1f28');
    bg.addColorStop(0.5, '#681821');
    bg.addColorStop(1.0, '#541219');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.fillStyle = 'rgba(255, 226, 214, 0.22)';
    g.fillRect(0, 4, W, 3);
    g.fillStyle = 'rgba(30, 6, 10, 0.45)';
    g.fillRect(0, H - 7, W, 7);

    // Compact "Level G" badge cleanly on RIGHT end
    g.fillStyle = '#4e1017';
    g.fillRect(856, 18, 150, H - 36);
    g.strokeStyle = 'rgba(255, 236, 224, 0.58)';
    g.lineWidth = 3;
    g.strokeRect(856, 18, 150, H - 36);

    g.fillStyle = '#f8e7df';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '600 28px "Inter", Arial, sans-serif';
    g.fillText('Level', 931, 56);
    g.fillStyle = '#ffffff';
    g.font = '800 84px "Inter", Arial, sans-serif';
    g.fillText('G', 931, 124);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('←', 36, 94);

    const iconXs = [108, 180, 252, 476, 548, 620];
    for (let i = 0; i < iconXs.length; i++) {
      const ix = iconXs[i];
      g.fillStyle = 'rgba(255, 255, 255, 0.16)';
      g.fillRect(ix, 46, 56, 56);
      g.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      g.lineWidth = 2.5;
      g.strokeRect(ix, 46, 56, 56);
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(ix + 28, 64, 7, 0, Math.PI * 2);
      g.fill();
      g.fillRect(ix + 21, 74, 14, 20);
    }

    g.fillStyle = '#f9e8df';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('SEPHORA  •  RESTROOMS', 108, 142);

    g.fillStyle = 'rgba(255, 255, 255, 0.35)';
    g.fillRect(422, 34, 2, H - 68);

    g.fillStyle = '#ffffff';
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('→', 706, 94);
    g.fillStyle = '#fde8d8';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('CENTRE COURT  •  LIFT', 476, 142);
  });
}

function createLoveAndCoBladeTexture(THREE) {
  return makeCanvasTex(THREE, 512, 256, (g, W, H) => {
    g.fillStyle = '#111216';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#2d313b';
    g.lineWidth = 6;
    g.strokeRect(3, 3, W - 6, H - 6);
    g.fillStyle = '#b93152';
    g.fillRect(10, H - 16, W - 20, 7);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '700 54px "Montserrat", "Inter", Arial, sans-serif';
    g.fillText('LOVE & CO.', 32, H * 0.48);

    const bx = W - 102;
    const by = H * 0.48 - 34;
    g.fillStyle = '#e0f2fe';
    g.fillRect(bx, by, 30, 30);
    g.fillRect(bx + 36, by, 30, 30);
    g.fillRect(bx, by + 36, 30, 30);
    g.fillStyle = '#f472b6';
    g.fillRect(bx + 36, by + 36, 30, 30);
  });
}

function createUrbanRevivoFasciaTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    g.fillStyle = '#090a0e';
    g.fillRect(0, 0, W, H);
    const sh = g.createLinearGradient(0, 0, 0, H);
    sh.addColorStop(0, 'rgba(255,255,255,0.06)');
    sh.addColorStop(0.5, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(0,0,0,0.28)');
    g.fillStyle = sh;
    g.fillRect(0, 0, W, H);

    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 82px "Montserrat", "Inter", Arial, sans-serif';
    g.fillText('URBAN REVIVO', W * 0.50, H * 0.53);
  });
}

function createUrbanRevivoGreenWallTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    // Rich sunlit emerald-to-chartreuse backlit editorial backdrop with sculptural fluted architectural depth!
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#5ea81e');
    bg.addColorStop(0.35, '#8ad22c');
    bg.addColorStop(0.75, '#6cb822');
    bg.addColorStop(1.0, '#447c14');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle vertical backlit glass flutes & soft golden-lime overhead gallery spotlight cone
    for (let x = 0; x < W; x += 32) {
      g.fillStyle = x % 64 === 0 ? 'rgba(255, 255, 220, 0.10)' : 'rgba(32, 64, 10, 0.12)';
      g.fillRect(x, 0, 14, H);
    }

    const spot = g.createRadialGradient(W * 0.50, H * 0.30, 16, W * 0.50, H * 0.45, W * 0.56);
    spot.addColorStop(0.0, 'rgba(235, 255, 168, 0.55)');
    spot.addColorStop(0.55, 'rgba(164, 232, 68, 0.22)');
    spot.addColorStop(1.0, 'rgba(42, 82, 12, 0.32)');
    g.fillStyle = spot;
    g.fillRect(0, 0, W, H);

    // Crisp recessed botanical showroom archway outline
    g.strokeStyle = 'rgba(238, 255, 192, 0.34)';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(W * 0.5, H * 0.42, W * 0.34, Math.PI, 0);
    g.lineTo(W * 0.84, H);
    g.moveTo(W * 0.16, H * 0.42);
    g.lineTo(W * 0.16, H);
    g.stroke();
  });
}

function createFicusLeafTexture(THREE) {
  // High-res 512x512 glossy Ficus Elastica (Burgundy/Emerald Rubber Plant) botanical leaf texture!
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);

    // Organic oval-pointed rubber-plant leaf silhouette
    const traceLeaf = () => {
      g.beginPath();
      g.moveTo(W * 0.50, H * 0.03);
      g.bezierCurveTo(W * 0.88, H * 0.18, W * 0.94, H * 0.72, W * 0.50, H * 0.97);
      g.bezierCurveTo(W * 0.06, H * 0.72, W * 0.12, H * 0.18, W * 0.50, H * 0.03);
      g.closePath();
    };

    g.save();
    traceLeaf();
    const grad = g.createLinearGradient(W * 0.15, H * 0.10, W * 0.85, H * 0.90);
    grad.addColorStop(0.0, '#2c5f3a');
    grad.addColorStop(0.35, '#1e4a2c');
    grad.addColorStop(0.72, '#173822');
    grad.addColorStop(1.0, '#2d3b26');
    g.fillStyle = grad;
    g.fill();

    // Clip interior glossy specular & subtle burgundy-emerald margin tint (matches turn_456_06381s.jpg!)
    g.clip();
    const edgeTint = g.createRadialGradient(W * 0.5, H * 0.5, W * 0.24, W * 0.5, H * 0.5, W * 0.48);
    edgeTint.addColorStop(0, 'rgba(92, 42, 48, 0.0)');
    edgeTint.addColorStop(1, 'rgba(110, 42, 54, 0.34)');
    g.fillStyle = edgeTint;
    g.fillRect(0, 0, W, H);

    // Soft glossy left-blade light reflection
    const spec = g.createLinearGradient(W * 0.16, H * 0.24, W * 0.52, H * 0.55);
    spec.addColorStop(0, 'rgba(182, 224, 168, 0.28)');
    spec.addColorStop(1, 'rgba(182, 224, 168, 0.0)');
    g.fillStyle = spec;
    g.fillRect(0, 0, W * 0.52, H);

    // Pale-rose/cream botanical central midrib & delicate parallel lateral veins
    const ribGrad = g.createLinearGradient(0, H * 0.06, 0, H * 0.95);
    ribGrad.addColorStop(0, 'rgba(168, 198, 146, 0.42)');
    ribGrad.addColorStop(0.65, 'rgba(186, 152, 136, 0.58)');
    ribGrad.addColorStop(1, 'rgba(176, 118, 108, 0.72)');
    g.strokeStyle = ribGrad;
    g.lineWidth = 6.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(W * 0.50, H * 0.08);
    g.lineTo(W * 0.50, H * 0.95);
    g.stroke();

    g.strokeStyle = 'rgba(148, 196, 134, 0.22)';
    g.lineWidth = 2.4;
    for (let i = 1; i <= 9; i++) {
      const vy = H * (0.12 + i * 0.082);
      g.beginPath();
      g.moveTo(W * 0.50, vy);
      g.quadraticCurveTo(W * 0.70, vy - 12, W * 0.86, vy - 22);
      g.moveTo(W * 0.50, vy);
      g.quadraticCurveTo(W * 0.30, vy - 12, W * 0.14, vy - 22);
      g.stroke();
    }
    g.restore();
  });
}

function createSoftAoDiscTexture(THREE) {
  return makeCanvasTex(THREE, 128, 128, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const rg = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, W * 0.48);
    rg.addColorStop(0.0, 'rgba(16, 14, 12, 0.48)');
    rg.addColorStop(0.55, 'rgba(16, 14, 12, 0.22)');
    rg.addColorStop(1.0, 'rgba(16, 14, 12, 0.0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  });
}

function createPromoStandeeTexture(THREE) {
  return makeCanvasTex(THREE, 256, 512, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#fbcfe8');
    bg.addColorStop(0.5, '#f9a8d4');
    bg.addColorStop(1, '#f472b6');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#ffffff';
    g.fillRect(16, 18, W - 32, H - 36);
    const inner = g.createLinearGradient(0, 24, 0, H - 24);
    inner.addColorStop(0, '#fdf2f8');
    inner.addColorStop(0.5, '#fce7f3');
    inner.addColorStop(1, '#fbcfe8');
    g.fillStyle = inner;
    g.fillRect(24, 26, W - 48, H - 52);
    g.fillStyle = '#9d174d';
    g.textAlign = 'center';
    g.font = '800 28px "Inter", Arial, sans-serif';
    g.fillText('SEPHORA', W * 0.5, 92);
    g.fillStyle = '#be185d';
    g.font = '700 20px "Inter", Arial, sans-serif';
    g.fillText('NEW IN', W * 0.5, 148);
    g.fillText('SKINCARE', W * 0.5, 182);
  });
}

// ============================================================================
// MAIN MODULE ENTRYPOINT
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // Locked POV-14 corridor spatial constants (cam (-86, 7.68, 17.6, yaw 1.62)):
  // zL = 20.38 sits 6cm in front of legacy South tenant blade signs (z = 20.44..21.40) -> 0 protruding corners/specks!
  const zL = 20.38;
  const zR = 14.30;
  const zMid = (zL + zR) * 0.5; // 17.34
  const ceilY = fy + 4.80; // 10.80m
  const xStart = -83.5;
  const xEnd = -108.5;

  // Sephora portal exact X spans (ray-verified strictly clear of legacy piers at -90.09 / -90.71)
  const xNearInner = -89.30;
  const xFarOpen = -93.65; // 4.35m clear portal width
  const xFarEnd = -96.65;  // 3.00m bold striped far pilaster
  const eaveY = fy + 3.58; // 9.58m portal eave height
  const fasciaH = ceilY - eaveY; // 1.22m
  const fasciaCy = eaveY + fasciaH * 0.5;

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const sephoraBlackMat = new THREE.MeshStandardMaterial({
    color: '#111216',
    roughness: 0.26,
    metalness: 0.16
  });
  const sephoraFasciaMat = new THREE.MeshStandardMaterial({
    color: '#131419',
    roughness: 0.34,
    metalness: 0.22
  });
  const sephoraWhiteMat = new THREE.MeshStandardMaterial({
    color: '#e5e3de',
    roughness: 0.30,
    metalness: 0.04
  });
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#e2e0dc',
    emissive: '#dcd8cf',
    emissiveIntensity: 0.08,
    roughness: 0.74,
    metalness: 0.02
  });
  const warmCreamBackMat = new THREE.MeshStandardMaterial({
    color: '#e4dccb',
    roughness: 0.54,
    metalness: 0.04
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#1d2026',
    roughness: 0.38,
    metalness: 0.72
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#d8dee6',
    roughness: 0.18,
    metalness: 0.88
  });
  const softBezelMat = new THREE.MeshStandardMaterial({
    color: '#dcd9d2',
    roughness: 0.36,
    metalness: 0.22
  });
  const goldChainMat = new THREE.MeshStandardMaterial({
    color: '#e5be5c',
    roughness: 0.24,
    metalness: 0.88
  });
  const fireRedMat = new THREE.MeshStandardMaterial({
    color: '#c81e1e',
    roughness: 0.22,
    metalness: 0.45
  });
  const glowWhiteChannelMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f8ff',
    emissiveIntensity: 1.38,
    roughness: 0.16,
    metalness: 0.05
  });
  const coolCoveGlowMat = new THREE.MeshStandardMaterial({
    color: '#dcecff',
    emissive: '#a8ccff',
    emissiveIntensity: 0.88,
    roughness: 0.20
  });
  const trofferGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff8ea',
    emissive: '#ffefd0',
    emissiveIntensity: 0.84,
    roughness: 0.22,
    metalness: 0.02
  });
  const downlightGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffdf8',
    emissive: '#fff4dc',
    emissiveIntensity: 0.92,
    roughness: 0.16
  });
  const shelfCyanGlowMat = new THREE.MeshStandardMaterial({
    color: '#ddf9ff',
    emissive: '#7eeaf8',
    emissiveIntensity: 0.62,
    roughness: 0.22
  });
  const shelfPinkGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe6f0',
    emissive: '#f8b4d9',
    emissiveIntensity: 0.58,
    roughness: 0.22
  });
  const sephoraCeilWhiteMat = new THREE.MeshStandardMaterial({
    color: '#e2e6ec',
    emissive: '#dbe4f0',
    emissiveIntensity: 0.18,
    roughness: 0.46
  });
  const warmVitrineBackMat = new THREE.MeshStandardMaterial({
    color: '#ead3ac',
    emissive: '#f0c47a',
    emissiveIntensity: 0.36,
    roughness: 0.50
  });
  const warmVitrineLedMat = new THREE.MeshStandardMaterial({
    color: '#fff5dc',
    emissive: '#f5d484',
    emissiveIntensity: 0.82,
    roughness: 0.22
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#e8f2fb',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.24,
    depthWrite: false
  });
  const maroonTrimMat = new THREE.MeshStandardMaterial({
    color: '#5a141c',
    roughness: 0.40,
    metalness: 0.28
  });

  function addBox(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  }

  // ==========================================================================
  // 0. MIRROR-GLOSS WARM CHAMPAGNE CORRIDOR FLOOR & REAL-TIME REFLECTION BOOST!
  //    (a) Narrow 26cm cream-marble patch strictly over legacy z=19.4 red line (y=6.012 < Reflector 6.022)
  //    (b) Semi-transparent glossy champagne marble glaze (opacity 0.44, roughness 0.06, depthWrite false, y=6.024)
  //        preserving real-time planar Reflector + live shopper reflections cleanly!
  //    (c) Perspective-exact grazing mirror reflection boost (URBAN REVIVO upside-down, green wall, Sephora, hoarding, troffers!)
  // ==========================================================================
  {
    // Narrow opaque travertine strip strictly covering ONLY the legacy 7.5cm red line at z=19.4 (y=6.008..6.010)
    const redMaskMat = new THREE.MeshStandardMaterial({
      color: '#e5d6bc',
      roughness: 0.16,
      metalness: 0.04
    });
    const redLineMask = new THREE.Mesh(new THREE.PlaneGeometry(xStart - xEnd + 0.6, 0.28), redMaskMat);
    redLineMask.rotation.set(-Math.PI * 0.5, 0, 0);
    redLineMask.position.set((xStart + xEnd) * 0.5, fy + 0.012, 19.40);
    group.add(redLineMask);

    // Semi-transparent warm champagne marble gloss glaze (opacity 0.44, roughness 0.06, depthWrite false -> full planar reflections shine through!)
    const marbleTex = createWarmChampagneMarbleTexture(THREE);
    const warmMarbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.06,
      metalness: 0.08,
      envMapIntensity: 1.15,
      transparent: true,
      opacity: 0.44,
      depthWrite: false
    });
    const floorOverlay = new THREE.Mesh(
      new THREE.PlaneGeometry(xStart - xEnd + 0.6, zL - zR + 0.16),
      warmMarbleMat
    );
    floorOverlay.rotation.set(-Math.PI * 0.5, 0, 0);
    floorOverlay.position.set((xStart + xEnd) * 0.5, fy + 0.018, zMid);
    group.add(floorOverlay);

    // Optical grazing mirror reflection enhancer (y=6.025, renderOrder=3, noMerge -> pixel-locked on top of planar Reflector!)
    const reflBoostTex = createCorridorMirrorReflectionTexture(THREE);
    const reflBoostMat = new THREE.MeshBasicMaterial({
      map: reflBoostTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });
    const reflBoost = new THREE.Mesh(
      new THREE.PlaneGeometry(xStart - xEnd, zL - zR),
      reflBoostMat
    );
    reflBoost.rotation.set(-Math.PI * 0.5, 0, 0);
    reflBoost.position.set((xStart + xEnd) * 0.5, fy + 0.025, zMid);
    reflBoost.renderOrder = 3;
    reflBoost.userData.noMerge = true;
    group.add(reflBoost);
  }

  // ==========================================================================
  // 1. LEFT WALL: SEPHORA STRIPED PORTAL, 3D CHANNEL LETTERS & DEEP DR.JART+ INTERIOR
  // ==========================================================================
  {
    const stripeCount = 12;
    const bandH = (ceilY - fy) / stripeCount;

    // 1A. Near-Left Wide Horizontal Black-and-White Striped Pilaster (x in [-89.30, -83.5], z >= 20.38 -> swallows legacy G139C blade at z=20.44!)
    const nearW = xStart - xNearInner; // 5.80m
    const nearCx = (xStart + xNearInner) * 0.5;
    for (let i = 0; i < stripeCount; i++) {
      const mat = i % 2 === 0 ? sephoraBlackMat : sephoraWhiteMat;
      const by = fy + (i + 0.5) * bandH;
      addBox(nearW, bandH - 0.006, 1.12, mat, nearCx, by, zL + 0.56);
    }
    // Hidden rear enclosure behind z=21.50..22.40 extending to x=-90.78 to swallow legacy piers cleanly
    addBox(xStart - -90.78, ceilY - fy, 0.92, sephoraBlackMat, (xStart - 90.78) * 0.5, (fy + ceilY) * 0.5, zL + 1.56);
    // Crisp black inner vertical door jamb & stainless skirting plinth
    addBox(0.14, eaveY - fy, 1.16, sephoraBlackMat, xNearInner + 0.05, (fy + eaveY) * 0.5, zL + 0.56);
    addBox(nearW, 0.075, 0.04, chromeMat, nearCx, fy + 0.038, zL - 0.015);

    // Authentic Malaysian Life-Safety Props on Near-Left Pilaster:
    // (1) Red Fire Alarm Bell
    const bellPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.03, 16), darkMetalMat);
    bellPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bellPlate.position.set(-89.14, fy + 2.32, zL - 0.015);
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      fireRedMat
    );
    bellDome.rotation.set(-Math.PI * 0.5, 0, 0);
    bellDome.position.set(-89.14, fy + 2.32, zL - 0.028);
    const bellNut = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.025, 10), chromeMat);
    bellNut.rotation.set(Math.PI * 0.5, 0, 0);
    bellNut.position.set(-89.14, fy + 2.32, zL - 0.135);
    group.add(bellPlate, bellDome, bellNut);

    // (2) White Square Fire Hose Reel Signage Plaque
    const fhrPlaqueTex = createFireHoseReelPlaqueTexture(THREE);
    const fhrPlaqueMat = new THREE.MeshStandardMaterial({ map: fhrPlaqueTex, roughness: 0.25, metalness: 0.05 });
    const fhrPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.30, 0.34, 0.022),
      [sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, fhrPlaqueMat]
    );
    fhrPlaque.position.set(-88.48, fy + 1.66, zL - 0.012);
    group.add(fhrPlaque);

    // (3) Red Break-Glass Fire Alarm Call Point
    addBox(0.11, 0.13, 0.045, fireRedMat, -89.08, fy + 1.52, zL - 0.022);
    addBox(0.055, 0.055, 0.01, sephoraWhiteMat, -89.08, fy + 1.52, zL - 0.046);

    // 1B. Far-Left Bold Horizontal B&W Striped Pilaster (x in [-96.65, -93.65], y in [fy, eaveY])
    const farW = xFarOpen - xFarEnd; // 3.00m
    const farCx = (xFarOpen + xFarEnd) * 0.5;
    const farStripes = 9;
    for (let i = 0; i < farStripes; i++) {
      const mat = i % 2 === 0 ? sephoraBlackMat : sephoraWhiteMat;
      const by = fy + (i + 0.5) * bandH;
      const h = i === farStripes - 1 ? Math.max(0.12, eaveY - (fy + i * bandH)) : bandH - 0.006;
      const cy = i === farStripes - 1 ? fy + i * bandH + h * 0.5 : by;
      addBox(farW, h, 1.12, mat, farCx, cy, zL + 0.56);
    }
    addBox(0.14, eaveY - fy, 1.16, sephoraBlackMat, xFarOpen - 0.05, (fy + eaveY) * 0.5, zL + 0.56);
    addBox(0.08, ceilY - fy, 1.18, chromeMat, xFarEnd + 0.02, (fy + ceilY) * 0.5, zL + 0.56);

    // Sleek vertical pink/white Sephora promo standee tucked neatly at far doorway edge
    const promoTex = createPromoStandeeTexture(THREE);
    const promoMat = new THREE.MeshStandardMaterial({
      map: promoTex,
      emissive: '#fbcfe8',
      emissiveMap: promoTex,
      emissiveIntensity: 0.08,
      roughness: 0.34
    });
    const standee = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 1.32, 0.44),
      [promoMat, promoMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
    );
    standee.position.set(xFarOpen + 0.08, fy + 0.72, zL + 0.62);
    group.add(standee);

    // 1C. Sleek Monolithic Matte-Black Sephora Overhead Fascia (ZERO gold trim!)
    const fasciaW = xNearInner - xFarEnd + 0.06;
    const fasciaCx = (xNearInner + xFarEnd) * 0.5;
    addBox(fasciaW, fasciaH, 2.38, sephoraFasciaMat, fasciaCx, fasciaCy, zL + 1.19);
    addBox(fasciaW, 0.045, 0.14, sephoraBlackMat, fasciaCx, eaveY - 0.02, zL + 0.08);

    // 1D. TRUE 3D EXTRUDED PROJECTING GLOWING WHITE "SEPHORA" CHANNEL LETTERS
    const letterHeight = 0.62;
    const letterDepth = 0.135;
    const tracking = 0.13;
    const word = 'SEPHORA';
    const letterDefs = word.split('').map((ch) => buildLetterShape(THREE, ch));
    const totalWordW =
      letterDefs.reduce((acc, d) => acc + d.width * letterHeight, 0) +
      tracking * (letterDefs.length - 1);

    const lettersGroup = new THREE.Group();
    lettersGroup.position.set(-92.65, eaveY + (fasciaH - letterHeight) * 0.48, zL - 0.01);
    lettersGroup.rotation.set(0, Math.PI, 0);

    let cursorX = -totalWordW * 0.5;
    for (let i = 0; i < letterDefs.length; i++) {
      const def = letterDefs[i];
      const geo = new THREE.ExtrudeGeometry(def.shape, {
        depth: letterDepth,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.008,
        bevelSegments: 2,
        curveSegments: 6
      });
      geo.scale(letterHeight, letterHeight, 1);
      const mesh = new THREE.Mesh(geo, [glowWhiteChannelMat, sephoraBlackMat]);
      mesh.position.set(cursorX, 0, 0);
      lettersGroup.add(mesh);
      cursorX += def.width * letterHeight + tracking;
    }
    group.add(lettersGroup);

    // 1E. DEEP RECESSED 3D BACKLIT SEPHORA INTERIOR (z in [20.38, 22.68], strictly in FRONT of legacy BEAUTY PASS slab at z=22.98!)
    const intXMin = -99.85;
    const intXMax = -89.35;
    const intW = intXMax - intXMin; // 10.50m
    const intCx = (intXMin + intXMax) * 0.5;
    const zBack = 22.66; // 2.28m real physical room depth!

    // Widened Glossy Black & Sweeping Pure-White Curved Sephora Interior Floor
    // Front threshold apron (z=20.38..21.78 at y=6.028 flush w/ corridor, seamless rise to y=6.088 over legacy intFloor at z>=21.81)
    const sephFloorTex = createSephoraCurvedFloorTexture(THREE);
    const sephFloorMat = new THREE.MeshStandardMaterial({
      map: sephFloorTex,
      roughness: 0.05,
      metalness: 0.24,
      envMapIntensity: 1.40
    });
    const sephFloor = new THREE.Mesh(new THREE.PlaneGeometry(intW, zBack - zL + 0.10), sephFloorMat);
    sephFloor.rotation.set(-Math.PI * 0.5, 0, 0);
    sephFloor.position.set(intCx, fy + 0.088, (zL + zBack) * 0.5);
    group.add(sephFloor);
    // Clean sleek dark-granite threshold bevel strip along doorway line (hides 6cm edge cleanly)
    const threshRamp = new THREE.Mesh(new THREE.BoxGeometry(xNearInner - xFarOpen, 0.072, 0.12), sephoraBlackMat);
    threshRamp.position.set((xNearInner + xFarOpen) * 0.5, fy + 0.052, zL + 0.04);
    threshRamp.rotation.set(0.32, 0, 0);
    group.add(threshRamp);

    // Bright White Recessed Interior Ceiling w/ Twin Dark Recessed Linear Light Slots
    addBox(intW, 0.08, zBack - zL + 0.20, sephoraCeilWhiteMat, intCx, eaveY - 0.04, (zL + zBack) * 0.5);
    for (const slotZ of [zL + 0.65, zL + 1.38]) {
      addBox(intW - 0.8, 0.025, 0.11, sephoraBlackMat, intCx, eaveY - 0.085, slotZ);
      addBox(intW - 1.0, 0.015, 0.04, downlightGlowMat, intCx, eaveY - 0.082, slotZ);
    }

    // Solid rear & far enclosure walls sealing out all legacy geometry
    addBox(intW + 0.4, eaveY - fy, 0.16, sephoraBlackMat, intCx, (fy + eaveY) * 0.5, zBack + 0.10);
    addBox(0.18, eaveY - fy, zBack - zL + 0.25, sephoraBlackMat, intXMin, (fy + eaveY) * 0.5, (zL + zBack) * 0.5);

    // Warm Golden-Amber Backlit Marble Upper Frieze (calibrated <= 0.55 emissive -> rich warm veins, ZERO whiteout!)
    const amberFriezeTex = createAmberMarbleFriezeTexture(THREE);
    const amberFriezeMat = new THREE.MeshStandardMaterial({
      map: amberFriezeTex,
      emissive: '#f5bd62',
      emissiveMap: amberFriezeTex,
      emissiveIntensity: 0.52,
      roughness: 0.26,
      metalness: 0.04
    });
    const amberFrieze = new THREE.Mesh(new THREE.PlaneGeometry(intW - 0.1, 1.02), amberFriezeMat);
    amberFrieze.rotation.set(0, Math.PI, 0);
    amberFrieze.position.set(intCx, fy + 3.00, zBack - 0.02);
    group.add(amberFrieze);

    // Deep Backlit 3D "Dr.Jart+" + Pastel Rose Skincare Shelving Fixture (x in [-99.4, -91.8], dead-center in portal sightline!)
    const shelfXMin = -99.40;
    const shelfXMax = -91.80;
    const shelfW = shelfXMax - shelfXMin; // 7.60m
    const shelfCx = (shelfXMin + shelfXMax) * 0.5;
    const shelfDepth = 0.48;
    const shelfFrontZ = zBack - shelfDepth;

    addBox(shelfW, 0.60, shelfDepth + 0.06, sephoraBlackMat, shelfCx, fy + 0.388, zBack - shelfDepth * 0.5);
    addBox(shelfW, 0.025, 0.03, chromeMat, shelfCx, fy + 0.688, shelfFrontZ - 0.03);

    const drJartHeaderTex = createDrJartHeaderTexture(THREE);
    const drJartHeaderMat = new THREE.MeshStandardMaterial({
      map: drJartHeaderTex,
      emissive: '#ffffff',
      emissiveMap: drJartHeaderTex,
      emissiveIntensity: 0.72,
      roughness: 0.26
    });
    const drJartHeader = new THREE.Mesh(
      new THREE.BoxGeometry(shelfW, 0.38, shelfDepth + 0.04),
      [sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, drJartHeaderMat]
    );
    drJartHeader.position.set(shelfCx, fy + 2.31, zBack - shelfDepth * 0.5);
    group.add(drJartHeader);

    const drWallTex = createDrJartBacklitWallTexture(THREE);
    const drWallMat = new THREE.MeshStandardMaterial({
      map: drWallTex,
      emissive: '#ffffff',
      emissiveMap: drWallTex,
      emissiveIntensity: 0.54,
      roughness: 0.28
    });
    const drWall = new THREE.Mesh(new THREE.PlaneGeometry(shelfW, 1.44), drWallMat);
    drWall.rotation.set(0, Math.PI, 0);
    drWall.position.set(shelfCx, fy + 1.40, zBack - 0.03);
    group.add(drWall);

    for (const vx of [shelfXMin + 0.04, shelfCx, shelfXMax - 0.04]) {
      addBox(0.08, 1.82, shelfDepth + 0.02, sephoraBlackMat, vx, fy + 1.58, zBack - shelfDepth * 0.5);
    }

    const prodBottleGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.15, 8);
    const prodJarGeo = new THREE.CylinderGeometry(0.046, 0.044, 0.078, 8);
    const prodBoxGeo = new THREE.BoxGeometry(0.078, 0.14, 0.058);
    const prodPalette = [
      new THREE.MeshStandardMaterial({ color: '#34d399', roughness: 0.22, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.24, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.20, metalness: 0.12 }),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.18, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.22, metalness: 0.10 }),
      new THREE.MeshStandardMaterial({ color: '#fda4af', roughness: 0.24, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: '#c4b5fd', roughness: 0.22, metalness: 0.10 })
    ];

    const shelfTierYs = [fy + 0.78, fy + 1.04, fy + 1.30, fy + 1.56];
    const halfBayW = shelfW * 0.5 - 0.10;
    for (let t = 0; t < shelfTierYs.length; t++) {
      const sy = shelfTierYs[t];
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfCyanGlowMat, shelfCx + shelfW * 0.25, sy, zBack - shelfDepth * 0.48);
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfPinkGlowMat, shelfCx - shelfW * 0.25, sy, zBack - shelfDepth * 0.48);

      for (let bay = 0; bay < 2; bay++) {
        const bayStart = bay === 0 ? shelfCx + 0.14 : shelfXMin + 0.14;
        for (let pIdx = 0; pIdx < 12; pIdx++) {
          const px = bayStart + (pIdx + 0.5) * ((halfBayW - 0.18) / 12);
          const pz = zBack - 0.24 - (pIdx % 2) * 0.08;
          const kind = (t + pIdx) % 3;
          const matIdx = bay === 0 ? (t + Math.floor(pIdx / 3)) % 4 : 3 + ((t + Math.floor(pIdx / 3)) % 4);
          const geo = kind === 0 ? prodBottleGeo : kind === 1 ? prodBoxGeo : prodJarGeo;
          const hOff = kind === 0 ? 0.088 : kind === 1 ? 0.083 : 0.054;
          const item = new THREE.Mesh(geo, prodPalette[matIdx]);
          item.position.set(px, sy + hOff, pz);
          group.add(item);
        }
      }
    }

    // 1F. Left Corridor Boutiques Beyond Sephora (x in [-108.5, -96.65], z=20.38 -> swallows orange Guardian blade cleanly!)
    const leftFarW = xFarEnd - xEnd; // 11.85m
    const leftFarCx = (xFarEnd + xEnd) * 0.5;
    addBox(leftFarW, ceilY - eaveY, 1.16, sephoraFasciaMat, leftFarCx, fasciaCy, zL + 0.58);
    addBox(leftFarW, eaveY - fy, 0.16, warmVitrineBackMat, leftFarCx, (fy + eaveY) * 0.5, zL + 1.08);
    const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(leftFarW - 0.2, eaveY - fy - 0.12), clearGlassMat);
    leftGlass.rotation.set(0, Math.PI, 0);
    leftGlass.position.set(leftFarCx, (fy + eaveY) * 0.5, zL + 0.05);
    group.add(leftGlass);
    for (let lx = xFarEnd - 2.9; lx > xEnd + 0.5; lx -= 2.9) {
      addBox(0.30, eaveY - fy, 1.12, darkMetalMat, lx, (fy + eaveY) * 0.5, zL + 0.56);
    }
    addBox(leftFarW, 0.10, 1.14, darkMetalMat, leftFarCx, fy + 0.05, zL + 0.56);
  }

  // ==========================================================================
  // 2. CORRIDOR CEILING, COOL-LIT EGG-CRATE SOFFIT GRILLE, TROFFERS & RAISED LEVEL G SIGN
  // ==========================================================================
  {
    const corrLen = xStart - xEnd; // 25.0m
    const corrCx = (xStart + xEnd) * 0.5;
    const grilleW = 0.86; // z = 19.52..20.38
    const zGrilleEdge = zL - grilleW; // 19.52
    const mainCeilW = zGrilleEdge - zR; // 5.22m
    const mainCeilCz = (zGrilleEdge + zR) * 0.5;

    // 2A. Smooth Matte-White Gallery Plaster Corridor Ceiling Slab
    const mainCeil = new THREE.Mesh(new THREE.PlaneGeometry(corrLen + 0.8, mainCeilW + 0.2), whitePlasterMat);
    mainCeil.rotation.set(Math.PI * 0.5, 0, 0);
    mainCeil.position.set(corrCx, ceilY, mainCeilCz);
    group.add(mainCeil);

    // Crisp white stepped bulkhead dividing smooth ceiling from cool-lit egg-crate soffit trough
    addBox(corrLen + 0.4, 0.10, 0.08, whitePlasterMat, corrCx, ceilY + 0.04, zGrilleEdge);

    // 2B. Continuous Recessed White Aluminum Egg-Crate Ventilation Grille w/ Cool-White Cove Glow!
    const eggTex = createEggCrateGrilleTexture(THREE);
    const eggMat = new THREE.MeshStandardMaterial({
      map: eggTex,
      emissive: '#b8d4ff',
      emissiveMap: eggTex,
      emissiveIntensity: 0.34,
      roughness: 0.36,
      metalness: 0.28
    });
    const eggPlane = new THREE.Mesh(new THREE.PlaneGeometry(corrLen, grilleW), eggMat);
    eggPlane.rotation.set(Math.PI * 0.5, 0, 0);
    eggPlane.position.set(corrCx, ceilY + 0.06, zL - grilleW * 0.5);
    group.add(eggPlane);

    // Luminous Cool-White/Ice-Blue Linear Cove Strip tucked cleanly inside the egg-crate bulkhead lip (warm/cool AAA contrast!)
    addBox(corrLen, 0.032, 0.045, coolCoveGlowMat, corrCx, ceilY + 0.036, zGrilleEdge + 0.05);

    const ribGeo = new THREE.BoxGeometry(0.032, 0.045, grilleW);
    for (let rx = xStart - 1.0; rx >= xEnd + 0.5; rx -= 1.25) {
      const rib = new THREE.Mesh(ribGeo, sephoraWhiteMat);
      rib.position.set(rx, ceilY + 0.025, zL - grilleW * 0.5);
      group.add(rib);
    }
    addBox(corrLen, 0.045, 0.036, sephoraWhiteMat, corrCx, ceilY + 0.02, zL - grilleW * 0.5);
    addBox(corrLen, 0.045, 0.045, sephoraWhiteMat, corrCx, ceilY + 0.02, zGrilleEdge + 0.04);

    // Narrow white ceiling vent grille hugging the top edge of the RIGHT bridal hoarding wall
    const rightVent = new THREE.Mesh(new THREE.PlaneGeometry(corrLen, 0.26), eggMat);
    rightVent.rotation.set(Math.PI * 0.5, 0, 0);
    rightVent.position.set(corrCx, ceilY - 0.005, zR + 0.14);
    group.add(rightVent);

    // 2C. 4 Transverse Recessed Frosted Rectangular Ceiling Light Troffers + Twin Dark Linear AC Slots
    const trofferXs = [-91.4, -96.4, -101.4, -105.8];
    const trofferZ = zMid - 0.05; // 17.29
    const trofferW = 2.45;
    const trofferL = 0.70;
    for (const tx of trofferXs) {
      addBox(trofferL + 0.14, 0.04, 0.07, sephoraWhiteMat, tx, ceilY - 0.015, trofferZ - trofferW * 0.5 - 0.03);
      addBox(trofferL + 0.14, 0.04, 0.07, sephoraWhiteMat, tx, ceilY - 0.015, trofferZ + trofferW * 0.5 + 0.03);
      addBox(0.07, 0.04, trofferW + 0.12, sephoraWhiteMat, tx - trofferL * 0.5 - 0.03, ceilY - 0.015, trofferZ);
      addBox(0.07, 0.04, trofferW + 0.12, sephoraWhiteMat, tx + trofferL * 0.5 + 0.03, ceilY - 0.015, trofferZ);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(trofferL, trofferW), trofferGlowMat);
      lens.rotation.set(Math.PI * 0.5, 0, 0);
      lens.position.set(tx, ceilY - 0.006, trofferZ);
      group.add(lens);
    }

    const acSlotXs = [-93.9, -98.9, -103.6];
    for (const ax of acSlotXs) {
      addBox(0.045, 0.014, 1.65, darkMetalMat, ax - 0.14, ceilY - 0.006, trofferZ);
      addBox(0.045, 0.014, 1.65, darkMetalMat, ax + 0.14, ceilY - 0.006, trofferZ);
    }

    // Softly recessed satin-white circular LED pin-spot downlights (NO harsh dark cartoon outlines!)
    const bezelGeo = new THREE.RingGeometry(0.082, 0.118, 16);
    const lensGeo = new THREE.CircleGeometry(0.083, 16);
    for (let dx = -89.2; dx >= -107.2; dx -= 2.55) {
      for (const dz of [zR + 1.00, zGrilleEdge - 0.72]) {
        const bz = new THREE.Mesh(bezelGeo, softBezelMat);
        bz.rotation.set(Math.PI * 0.5, 0, 0);
        bz.position.set(dx, ceilY - 0.007, dz);
        const ln = new THREE.Mesh(lensGeo, downlightGlowMat);
        ln.rotation.set(Math.PI * 0.5, 0, 0);
        ln.position.set(dx, ceilY - 0.009, dz);
        group.add(bz, ln);
      }
    }

    // 2D. RAISED Slim Centered Dark-Maroon Old Wing "Level G" Hanging Sign (CLEAR above URBAN REVIVO fascia!)
    // Raised +0.34m to fy + 4.06 (bottom sy=63.4% vs URBAN REVIVO fascia top sy=60.1% -> 3.3% clean white gap!)
    const signX = -98.2;
    const signY = fy + 4.06; // 10.06m
    const signZ = zMid;      // 17.34
    const signW = 2.80;
    const signH = 0.44;
    const levelGTex = createLevelGMaroonSignTexture(THREE);
    const levelGMat = new THREE.MeshStandardMaterial({
      map: levelGTex,
      emissive: '#ffffff',
      emissiveMap: levelGTex,
      emissiveIntensity: 0.44,
      roughness: 0.34,
      metalness: 0.08
    });
    const levelGBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, signH, signW),
      [levelGMat, levelGMat, maroonTrimMat, maroonTrimMat, maroonTrimMat, maroonTrimMat]
    );
    levelGBoard.position.set(signX, signY, signZ);
    group.add(levelGBoard);

    const rodH = ceilY - (signY + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.013, 0.013, rodH, 8);
    for (const rzOff of [-signW * 0.36, signW * 0.36]) {
      const rod = new THREE.Mesh(rodGeo, chromeMat);
      rod.position.set(signX, signY + signH * 0.5 + rodH * 0.5, signZ + rzOff);
      group.add(rod);
    }

    // Twin subtle compact dark hanging aisle blades raised cleanly above URBAN REVIVO fascia
    const miniBladeTex = makeCanvasTex(THREE, 256, 96, (g, W, H) => {
      g.fillStyle = '#181a24';
      g.fillRect(0, 0, W, H);
      g.fillStyle = '#8b1e34';
      g.fillRect(0, H - 12, W, 12);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 28px "Inter", Arial, sans-serif';
      g.fillText('OLD WING  G', W * 0.5, H * 0.44);
    });
    const miniBladeMat = new THREE.MeshStandardMaterial({
      map: miniBladeTex,
      emissive: '#ffffff',
      emissiveMap: miniBladeTex,
      emissiveIntensity: 0.45,
      roughness: 0.35
    });
    const miniY = fy + 4.30;
    const miniRodH = ceilY - (miniY + 0.11);
    const miniRodGeo = new THREE.CylinderGeometry(0.010, 0.010, miniRodH, 6);
    for (const mz of [zMid + 1.92, zMid - 1.88]) {
      const mb = new THREE.Mesh(
        new THREE.BoxGeometry(0.048, 0.22, 0.62),
        [miniBladeMat, miniBladeMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
      );
      mb.position.set(-102.8, miniY, mz);
      const mr = new THREE.Mesh(miniRodGeo, chromeMat);
      mr.position.set(-102.8, miniY + 0.11 + miniRodH * 0.5, mz);
      group.add(mb, mr);
    }
  }

  // ==========================================================================
  // 3. RIGHT WALL: PHOTOREALISTIC BRIDAL HOARDING, LUSH SOFT FICUS, LOVE & CO. BLADE & VITRINES
  // ==========================================================================
  {
    const wallH = ceilY - fy;
    const wallCy = fy + wallH * 0.5;
    const xBurgSplit = -89.65;
    const xHoardEnd = -97.60;

    // Clean satin cream architectural backing wall facing -Z (Centre Court side)
    addBox(xStart - xEnd, wallH, 0.16, warmCreamBackMat, (xStart + xEnd) * 0.5, wallCy, zR - 0.14);

    // 3A. Foreground Right Glossy Burgundy Panel + 3D Draped Metallic Gold Jewellery Chains
    const burgW = xStart - xBurgSplit;
    const burgCx = (xStart + xBurgSplit) * 0.5;
    const burgTex = createBurgundyHoardingTexture(THREE);
    const burgMat = new THREE.MeshStandardMaterial({
      map: burgTex,
      roughness: 0.36,
      metalness: 0.04,
      envMapIntensity: 0.48
    });
    const burgFace = new THREE.Mesh(new THREE.PlaneGeometry(burgW, wallH), burgMat);
    burgFace.position.set(burgCx, wallCy, zR);
    group.add(burgFace);

    const chainCurves = [
      [
        new THREE.Vector3(-89.38, ceilY - 0.08, zR + 0.03),
        new THREE.Vector3(-89.25, fy + 2.75, zR + 0.045),
        new THREE.Vector3(-88.78, fy + 1.55, zR + 0.05),
        new THREE.Vector3(-87.95, fy + 1.65, zR + 0.045),
        new THREE.Vector3(-87.45, fy + 3.10, zR + 0.035),
        new THREE.Vector3(-87.32, ceilY - 0.08, zR + 0.03)
      ],
      [
        new THREE.Vector3(-89.02, ceilY - 0.08, zR + 0.03),
        new THREE.Vector3(-88.82, fy + 3.22, zR + 0.042),
        new THREE.Vector3(-88.32, fy + 2.42, zR + 0.046),
        new THREE.Vector3(-87.78, fy + 3.25, zR + 0.042),
        new THREE.Vector3(-87.62, ceilY - 0.08, zR + 0.03)
      ]
    ];
    const beadGeo = new THREE.SphereGeometry(0.032, 8, 6);
    for (const pts of chainCurves) {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.018, 6, false), goldChainMat);
      group.add(tube);
      for (let b = 1; b <= 5; b++) {
        const bp = curve.getPoint(b / 6);
        const bead = new THREE.Mesh(beadGeo, goldChainMat);
        bead.position.set(bp.x, bp.y, bp.z);
        group.add(bead);
      }
    }

    // 3B. Main Glossy Pastel Blush-Pink & Pearl-White Luxury Bridal Editorial Hoarding (1536x768)
    const hoardW = xBurgSplit - xHoardEnd;
    const hoardCx = (xBurgSplit + xHoardEnd) * 0.5;
    const bridalTex = createBridalHoardingTexture(THREE);
    const bridalMat = new THREE.MeshStandardMaterial({
      map: bridalTex,
      roughness: 0.30,
      metalness: 0.04,
      envMapIntensity: 0.58
    });
    const bridalFace = new THREE.Mesh(new THREE.PlaneGeometry(hoardW, wallH), bridalMat);
    bridalFace.position.set(hoardCx, wallCy, zR);
    group.add(bridalFace);

    addBox(xStart - xHoardEnd, 0.085, 0.03, darkMetalMat, (xStart + xHoardEnd) * 0.5, fy + 0.042, zR + 0.014);
    addBox(xStart - xHoardEnd, 0.055, 0.04, softBezelMat, (xStart + xHoardEnd) * 0.5, ceilY - 0.025, zR + 0.018);
    addBox(0.018, wallH, 0.016, softBezelMat, xBurgSplit, wallCy, zR + 0.008);
    addBox(0.06, wallH, 0.06, darkMetalMat, xHoardEnd, wallCy, zR + 0.025);

    // 3C. Compact Projecting Matte-Black "LOVE & CO." Blade Sign
    const bladeX = -97.85;
    const bladeY = fy + 3.84;
    const bladeDepth = 0.78;
    const bladeH = 0.36;
    const loveTex = createLoveAndCoBladeTexture(THREE);
    const loveFaceMat = new THREE.MeshStandardMaterial({
      map: loveTex,
      emissive: '#ffffff',
      emissiveMap: loveTex,
      emissiveIntensity: 0.88,
      roughness: 0.26,
      metalness: 0.12
    });
    const loveBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, bladeH, bladeDepth),
      [loveFaceMat, loveFaceMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
    );
    loveBlade.position.set(bladeX, bladeY, zR + bladeDepth * 0.5 + 0.04);
    group.add(loveBlade);
    for (const dy of [-0.11, 0.11]) {
      addBox(0.04, 0.032, 0.08, chromeMat, bladeX, bladeY + dy, zR + 0.03);
    }

    // 3D. Foreground Right Lush Broad-Leafed Ficus Elastica Floor Plant (Smooth High-Curvature Botanical Leaves!)
    const plantX = -89.22;
    const plantZ = zR + 0.58;
    const aoDiscTex = createSoftAoDiscTexture(THREE);
    const aoDiscMat = new THREE.MeshBasicMaterial({
      map: aoDiscTex,
      transparent: true,
      depthWrite: false
    });
    const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.18), aoDiscMat);
    aoDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    aoDisc.position.set(plantX, fy + 0.027, plantZ);
    aoDisc.renderOrder = 4;
    group.add(aoDisc);

    // Matte charcoal architectural square planter w/ beveled rim & slim satin-bronze base reveal
    addBox(0.54, 0.50, 0.54, sephoraBlackMat, plantX, fy + 0.028 + 0.26, plantZ);
    addBox(0.56, 0.03, 0.56, goldChainMat, plantX, fy + 0.045, plantZ);
    addBox(0.59, 0.042, 0.59, darkMetalMat, plantX, fy + 0.548, plantZ);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.92 });
    addBox(0.46, 0.04, 0.46, soilMat, plantX, fy + 0.538, plantZ);

    const stemMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.80 });
    const leafTex = createFicusLeafTexture(THREE);
    const leafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      transparent: true,
      alphaTest: 0.32,
      roughness: 0.24,
      metalness: 0.05,
      side: THREE.DoubleSide
    });

    // Smooth organic 4x6 subdivided arched Ficus Elastica leaf blade w/ graceful natural tip droop & cup curvature!
    const leafGeo = new THREE.PlaneGeometry(0.30, 0.42, 4, 6);
    const lPos = leafGeo.attributes.position;
    for (let vi = 0; vi < lPos.count; vi++) {
      const lx = lPos.getX(vi);
      const ly = lPos.getY(vi);
      const t = (ly + 0.21) / 0.42; // 0 base -> 1 tip
      // Natural botanical arch: rises smoothly then droops gracefully toward leaf apex, gently cupped across midrib
      const archZ = Math.sin(t * Math.PI * 0.85) * 0.068 - Math.pow(t, 2.4) * 0.055 - (lx * lx) * 0.72;
      lPos.setZ(vi, archZ);
    }
    leafGeo.computeVertexNormals();
    leafGeo.translate(0, 0.19, 0);

    const stemConfigs = [
      { dx: 0.0, dz: 0.0, h: 0.68, rx: 0.06, rz: -0.05 },
      { dx: -0.10, dz: 0.12, h: 0.58, rx: 0.24, rz: 0.18 },
      { dx: 0.11, dz: 0.08, h: 0.62, rx: 0.18, rz: -0.22 },
      { dx: -0.06, dz: -0.10, h: 0.52, rx: -0.16, rz: 0.12 }
    ];
    const stemGeo = new THREE.CylinderGeometry(0.014, 0.022, 1.0, 6);
    for (let si = 0; si < stemConfigs.length; si++) {
      const st = stemConfigs[si];
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.scale.set(1, st.h, 1);
      stem.position.set(plantX + st.dx, fy + 0.53 + st.h * 0.5, plantZ + st.dz);
      stem.rotation.set(st.rx, 0, st.rz);
      group.add(stem);
    }

    for (let li = 0; li < 24; li++) {
      const tier = li / 24;
      const angle = li * 2.39996 + 0.42;
      const rad = 0.05 + (1 - tier * 0.55) * 0.19;
      const lx = plantX + Math.cos(angle) * rad;
      const lz = plantZ + Math.sin(angle) * rad + 0.06;
      const ly = fy + 0.60 + tier * 0.58;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const sc = 0.84 + (1 - Math.abs(tier - 0.52)) * 0.44;
      leaf.scale.set(sc, sc, sc);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(0.50 + (1 - tier) * 0.72, angle, 0.14 * Math.sin(li * 1.9));
      group.add(leaf);
    }

    // 3E. Mid-Far Right Wall Warm-Lit Luxury Jewellery Vitrines Beyond Hoarding
    const vitSpan = xHoardEnd - xEnd;
    const vitCx = (xHoardEnd + xEnd) * 0.5;
    addBox(vitSpan, ceilY - eaveY, 0.56, sephoraFasciaMat, vitCx, fasciaCy, zR - 0.24);
    addBox(vitSpan, eaveY - fy, 0.12, warmVitrineBackMat, vitCx, (fy + eaveY) * 0.5, zR - 0.46);
    addBox(vitSpan - 0.4, 0.06, 0.08, warmVitrineLedMat, vitCx, eaveY - 0.14, zR - 0.28);
    addBox(vitSpan, 0.96, 0.48, warmCreamBackMat, vitCx, fy + 0.48, zR - 0.24);
    addBox(vitSpan, 0.05, 0.50, goldChainMat, vitCx, fy + 0.97, zR - 0.24);
    const bustGeo = new THREE.ConeGeometry(0.08, 0.26, 8);
    for (let bx = xHoardEnd - 1.1; bx > xEnd + 0.8; bx -= 1.35) {
      const bust = new THREE.Mesh(bustGeo, sephoraBlackMat);
      bust.position.set(bx, fy + 1.13, zR - 0.24);
      group.add(bust);
    }
    const vitGlass = new THREE.Mesh(new THREE.PlaneGeometry(vitSpan - 0.2, eaveY - fy - 1.05), clearGlassMat);
    vitGlass.position.set(vitCx, fy + 0.98 + (eaveY - fy - 1.02) * 0.5, zR - 0.02);
    group.add(vitGlass);
    for (let vx = xHoardEnd - 2.7; vx > xEnd + 0.4; vx -= 2.7) {
      addBox(0.32, eaveY - fy, 0.56, darkMetalMat, vx, (fy + eaveY) * 0.5, zR - 0.24);
      addBox(0.04, eaveY - fy, 0.04, goldChainMat, vx + 0.16, (fy + eaveY) * 0.5, zR + 0.02);
    }
  }

  // ==========================================================================
  // 4. CENTER-FAR CORRIDOR TERMINUS: MATTE-BLACK "URBAN REVIVO" STOREFRONT
  //    w/ DEEP RUNWAY SHOWROOM, LIT DRESSED MANNEQUINS & BOTANICAL-GREEN GLOW!
  // ==========================================================================
  {
    const termW = zL - zR; // 6.08m full corridor width
    const urEaveY = fy + 3.68;
    const urFasciaH = ceilY - urEaveY;
    const urDepth = 3.15;

    // 4A. High-Contrast Pitch-Black Fascia w/ Crisp White "URBAN REVIVO" Channel Letters (crisp upside-down marble reflection!)
    const urFasciaTex = createUrbanRevivoFasciaTexture(THREE);
    const urFasciaMat = new THREE.MeshStandardMaterial({
      map: urFasciaTex,
      emissive: '#ffffff',
      emissiveMap: urFasciaTex,
      emissiveIntensity: 1.42,
      roughness: 0.24,
      metalness: 0.14
    });
    const urFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, urFasciaH, termW + 0.30),
      [urFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat]
    );
    urFascia.position.set(xEnd - 0.15, urEaveY + urFasciaH * 0.5, zMid);
    group.add(urFascia);

    // Flanking sleek obsidian portal piers
    addBox(0.45, urEaveY - fy, 0.38, sephoraBlackMat, xEnd - 0.18, (fy + urEaveY) * 0.5, zL - 0.18);
    addBox(0.45, urEaveY - fy, 0.88, sephoraBlackMat, xEnd - 0.18, (fy + urEaveY) * 0.5, zR + 0.42);

    // 4B. Deep Recessed URBAN REVIVO Runway Showroom Interior (x in [-111.65, -108.5])
    addBox(urDepth + 0.4, 0.08, termW + 0.2, sephoraCeilWhiteMat, xEnd - urDepth * 0.5, urEaveY - 0.04, zMid);
    addBox(urDepth, 0.012, termW, warmCreamBackMat, xEnd - urDepth * 0.5, fy + 0.028, zMid);
    addBox(urDepth, urEaveY - fy, 0.16, warmVitrineBackMat, xEnd - urDepth * 0.5, (fy + urEaveY) * 0.5, zL - 0.08);
    addBox(urDepth, urEaveY - fy, 0.16, sephoraFasciaMat, xEnd - urDepth * 0.5, (fy + urEaveY) * 0.5, zR + 0.08);

    // Recessed architectural black ceiling spotlight tracks inside Urban Revivo
    for (const tz of [15.8, 17.3, 18.9]) {
      addBox(urDepth - 0.6, 0.04, 0.06, sephoraBlackMat, xEnd - urDepth * 0.5, urEaveY - 0.10, tz);
    }

    // Left Boutique Bay (z = 18.0..20.2): Sunlit Cream Runway Alcove + Illuminated Lightbox + Sleek Hanging Apparel Rail
    const urWarmPortalMat = new THREE.MeshStandardMaterial({
      color: '#ebd9b8',
      emissive: '#f0cf96',
      emissiveIntensity: 0.34,
      roughness: 0.42
    });
    const urLeftBack = new THREE.Mesh(new THREE.PlaneGeometry(2.35, urEaveY - fy), urWarmPortalMat);
    urLeftBack.rotation.set(0, Math.PI * 0.5, 0);
    urLeftBack.position.set(xEnd - urDepth + 0.08, (fy + urEaveY) * 0.5, 19.15);
    group.add(urLeftBack);
    const urLeftGlowMat = new THREE.MeshStandardMaterial({
      color: '#fff6e4',
      emissive: '#ffe6bd',
      emissiveIntensity: 0.62,
      roughness: 0.26
    });
    const urLeftGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 2.25), urLeftGlowMat);
    urLeftGlow.rotation.set(0, Math.PI * 0.5, 0);
    urLeftGlow.position.set(xEnd - urDepth + 0.14, fy + 1.85, 19.05);
    group.add(urLeftGlow);
    // Brass apparel rail w/ draped boutique garments in left bay
    addBox(0.04, 1.68, 0.04, darkMetalMat, xEnd - 1.55, fy + 0.85, 18.35);
    addBox(0.04, 1.68, 0.04, darkMetalMat, xEnd - 1.55, fy + 0.85, 19.65);
    addBox(0.035, 0.035, 1.34, goldChainMat, xEnd - 1.55, fy + 1.66, 19.00);
    const garmentColors = ['#1f2937', '#d6c6b2', '#7c2d12', '#f3f4f6', '#334155'];
    for (let gi = 0; gi < 5; gi++) {
      const gMat = new THREE.MeshStandardMaterial({ color: garmentColors[gi], roughness: 0.65 });
      addBox(0.18, 0.78, 0.16, gMat, xEnd - 1.55, fy + 1.24, 18.56 + gi * 0.22);
    }

    // Center-Right Hero Showcase (z = 15.20..18.00): Illuminated Botanical-Green Fluted Backdrop + Dark Framing + 3 Dressed Runway Mannequins!
    const urGreenTex = createUrbanRevivoGreenWallTexture(THREE);
    const urGreenMat = new THREE.MeshStandardMaterial({
      map: urGreenTex,
      emissive: '#7ed422',
      emissiveMap: urGreenTex,
      emissiveIntensity: 0.76,
      roughness: 0.28,
      metalness: 0.04
    });
    const urGreenWall = new THREE.Mesh(new THREE.PlaneGeometry(2.80, urEaveY - fy), urGreenMat);
    urGreenWall.rotation.set(0, Math.PI * 0.5, 0);
    urGreenWall.position.set(xEnd - urDepth + 0.06, (fy + urEaveY) * 0.5, 16.60);
    group.add(urGreenWall);

    // Dark recessed architectural divider framing the botanical-green runway showcase cleanly
    addBox(0.42, urEaveY - fy, 0.14, sephoraBlackMat, xEnd - urDepth + 0.26, (fy + urEaveY) * 0.5, 18.02);
    addBox(0.42, urEaveY - fy, 0.14, sephoraBlackMat, xEnd - urDepth + 0.26, (fy + urEaveY) * 0.5, 15.18);
    // Warm sunlit runway stage platform plinth in front of green backdrop
    addBox(1.45, 0.22, 2.58, warmCreamBackMat, xEnd - 1.75, fy + 0.13, 16.60);
    addBox(1.48, 0.03, 2.60, trofferGlowMat, xEnd - 1.75, fy + 0.04, 16.60);

    // 3 Sculpted Dressed Runway Mannequins (tailored blazers/dresses, distinct shoulders, waist, legs & bases!)
    const coatCharcoalMat = new THREE.MeshStandardMaterial({ color: '#1b1e26', roughness: 0.55 });
    const coatIvoryMat = new THREE.MeshStandardMaterial({ color: '#f2ece2', roughness: 0.45 });
    const coatOliveMat = new THREE.MeshStandardMaterial({ color: '#3b4a2b', roughness: 0.55 });
    const mannequinSkinMat = new THREE.MeshStandardMaterial({ color: '#e6dfd5', roughness: 0.35 });
    const manConfigs = [
      { x: xEnd - 1.55, z: 17.45, h: 1.00, coatMat: coatCharcoalMat, skirt: false },
      { x: xEnd - 1.92, z: 16.62, h: 1.06, coatMat: coatIvoryMat, skirt: true },
      { x: xEnd - 1.58, z: 15.82, h: 0.96, coatMat: coatOliveMat, skirt: false }
    ];
    const mBaseGeo = new THREE.CylinderGeometry(0.18, 0.20, 0.05, 10);
    const mLegGeo = new THREE.CylinderGeometry(0.045, 0.036, 0.78, 8);
    const mTorsoGeo = new THREE.CylinderGeometry(0.17, 0.12, 0.56, 10);
    const mSkirtGeo = new THREE.CylinderGeometry(0.13, 0.24, 0.64, 10);
    const mHeadGeo = new THREE.SphereGeometry(0.092, 10, 8);
    for (const mc of manConfigs) {
      const baseY = fy + 0.24;
      const base = new THREE.Mesh(mBaseGeo, darkMetalMat);
      base.position.set(mc.x, baseY + 0.025, mc.z);
      group.add(base);
      for (const lz of [-0.07, 0.07]) {
        const leg = new THREE.Mesh(mLegGeo, mc.skirt ? mannequinSkinMat : coatCharcoalMat);
        leg.position.set(mc.x, baseY + 0.42 * mc.h, mc.z + lz);
        group.add(leg);
      }
      if (mc.skirt) {
        const sk = new THREE.Mesh(mSkirtGeo, mc.coatMat);
        sk.position.set(mc.x, baseY + 0.72 * mc.h, mc.z);
        group.add(sk);
      }
      const torso = new THREE.Mesh(mTorsoGeo, mc.coatMat);
      torso.scale.set(0.76, mc.h, 1.05);
      torso.position.set(mc.x, baseY + 1.08 * mc.h, mc.z);
      const head = new THREE.Mesh(mHeadGeo, mannequinSkinMat);
      head.position.set(mc.x, baseY + 1.48 * mc.h, mc.z);
      group.add(torso, head);
    }

    // Crisp dark right-end return inside Urban Revivo
    addBox(0.25, urEaveY - fy, 1.05, sephoraFasciaMat, xEnd - urDepth + 0.12, (fy + urEaveY) * 0.5, 14.78);
    // Overhead luminous LED cornice bar just inside Urban Revivo portal header
    addBox(0.18, 0.06, termW - 1.0, trofferGlowMat, xEnd - 0.55, urEaveY - 0.08, zMid);
  }

  // ==========================================================================
  // 5. CALIBRATED WARM/COOL RETAIL BOUNCE ACCENT LIGHTING (zero glare orbs on right hoarding!)
  // ==========================================================================
  {
    const sephoraBounce = new THREE.PointLight('#fff0dc', 1.35, 9, 2);
    sephoraBounce.position.set(-93.2, fy + 2.45, zL + 1.15);
    sephoraBounce.castShadow = false;
    group.add(sephoraBounce);

    const corridorWarmGlow = new THREE.PointLight('#ffe0b0', 1.45, 14, 2);
    corridorWarmGlow.position.set(-104.2, fy + 2.85, zMid);
    corridorWarmGlow.castShadow = false;
    group.add(corridorWarmGlow);
  }

  return { group };
}
