// Round-29 Phase 3B Hero Module — POV-14 (G Old Wing Sephora Striped Portal & Gloss Marble Corridor)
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
  const T = 0.145; // clean medium-bold geometric stroke width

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

  // 'S': smooth ribbon offset along clean geometric S centerline (zero self-intersections)
  const W = 0.58;
  const halfT = T * 0.49;
  const spine = [];
  // Upper arc from right-top curving around top-left to center waist
  const n1 = 10;
  for (let i = 0; i <= n1; i++) {
    const t = i / n1;
    const a = 0.30 + t * (Math.PI * 1.25 - 0.30);
    spine.push([W * 0.50 + Math.cos(a) * (W * 0.41), 0.74 + Math.sin(a) * 0.20]);
  }
  // Lower arc from center waist curving around bottom-right to bottom-left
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
// HIGH-RES EDITORIAL CANVAS2D PAINTERS
// ============================================================================

function createBridalHoardingTexture(THREE) {
  // 1024x512 luxury bridal jewellery hoarding:
  // u in [0.00..0.585] (left/far): glossy pastel blush-pink panel w/ Love & Co. script + diamond gift terrarium
  // u in [0.585..1.00] (right/near): bright pearl-white studio backdrop w/ refined Asian bridal couple editorial portrait
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    const splitX = Math.round(W * 0.585); // 599px

    // --- LEFT HALF: Glossy Pastel Blush-Pink Luxury Bridal Panel ---
    const pinkGrad = g.createLinearGradient(0, 0, splitX, H);
    pinkGrad.addColorStop(0.0, '#d8a5b8');
    pinkGrad.addColorStop(0.45, '#e8bed0');
    pinkGrad.addColorStop(0.82, '#f1cedc');
    pinkGrad.addColorStop(1.0, '#e2b2c5');
    g.fillStyle = pinkGrad;
    g.fillRect(0, 0, splitX, H);

    // Soft studio sheen sweep across blush panel
    const sheen = g.createRadialGradient(splitX * 0.52, H * 0.34, 24, splitX * 0.52, H * 0.34, 340);
    sheen.addColorStop(0, 'rgba(255, 246, 250, 0.42)');
    sheen.addColorStop(1, 'rgba(255, 246, 250, 0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, splitX, H);

    // Subtle vertical white reflection haze at far left (matching glossy corridor glare in real photo)
    const glare = g.createLinearGradient(0, 0, 120, 0);
    glare.addColorStop(0, 'rgba(255, 252, 254, 0.36)');
    glare.addColorStop(1, 'rgba(255, 252, 254, 0)');
    g.fillStyle = glare;
    g.fillRect(0, 0, 120, H);

    // Refined editorial script header "Love & Co."
    g.save();
    g.fillStyle = '#9e536d';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 600 44px Georgia, "Times New Roman", serif';
    g.fillText('Love & Co.', splitX * 0.54, 152);
    g.fillStyle = 'rgba(136, 68, 92, 0.72)';
    g.font = '600 13px "Inter", Arial, sans-serif';
    g.fillText('BESPOKE BRIDAL  •  DIAMOND SOLITAIRES', splitX * 0.54, 194);
    g.fillStyle = 'rgba(158, 83, 109, 0.32)';
    g.fillRect(splitX * 0.54 - 88, 214, 176, 1.5);
    g.restore();

    // Minimalist Rose-Gold Geometric Glass Ring Terrarium & Bridal Gift Box Vignette
    g.save();
    const gx = splitX * 0.55;
    const gy = 342;
    // Soft shadow ellipse
    const shGrad = g.createRadialGradient(gx, gy + 58, 8, gx, gy + 58, 92);
    shGrad.addColorStop(0, 'rgba(128, 68, 90, 0.28)');
    shGrad.addColorStop(1, 'rgba(128, 68, 90, 0)');
    g.fillStyle = shGrad;
    g.beginPath();
    g.ellipse(gx, gy + 58, 92, 22, 0, 0, Math.PI * 2);
    g.fill();

    // Inner blush-gold velvet gift box
    const boxGrad = g.createLinearGradient(gx - 54, gy - 12, gx + 54, gy + 52);
    boxGrad.addColorStop(0, '#f5e1d8');
    boxGrad.addColorStop(0.5, '#e8c4b4');
    boxGrad.addColorStop(1, '#c99782');
    g.fillStyle = boxGrad;
    g.beginPath();
    g.moveTo(gx - 58, gy + 44);
    g.lineTo(gx - 68, gy + 6);
    g.lineTo(gx, gy - 42);
    g.lineTo(gx + 68, gy + 6);
    g.lineTo(gx + 58, gy + 44);
    g.closePath();
    g.fill();

    // Faceted translucent glass highlights
    g.fillStyle = 'rgba(255, 255, 255, 0.42)';
    g.beginPath();
    g.moveTo(gx, gy - 42);
    g.lineTo(gx + 68, gy + 6);
    g.lineTo(gx + 14, gy + 24);
    g.closePath();
    g.fill();

    // Rose-gold geometric wireframe facets
    g.strokeStyle = '#c59472';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(gx, gy - 42);
    g.lineTo(gx - 68, gy + 6);
    g.lineTo(gx - 58, gy + 44);
    g.lineTo(gx + 58, gy + 44);
    g.lineTo(gx + 68, gy + 6);
    g.closePath();
    g.moveTo(gx, gy - 42);
    g.lineTo(gx - 18, gy + 12);
    g.lineTo(gx - 58, gy + 44);
    g.moveTo(gx, gy - 42);
    g.lineTo(gx + 18, gy + 12);
    g.lineTo(gx + 58, gy + 44);
    g.moveTo(gx - 18, gy + 12);
    g.lineTo(gx + 18, gy + 12);
    g.stroke();

    // Sparkling solitaire ring inside terrarium
    g.strokeStyle = '#fff5e6';
    g.lineWidth = 3.2;
    g.beginPath();
    g.arc(gx, gy + 14, 15, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(gx, gy - 8);
    g.lineTo(gx + 7, gy - 1);
    g.lineTo(gx, gy + 5);
    g.lineTo(gx - 7, gy - 1);
    g.closePath();
    g.fill();
    g.restore();

    // Subtle editorial footer lines on blush panel
    g.fillStyle = 'rgba(130, 62, 86, 0.48)';
    g.font = '500 11px "Inter", Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText('LOT G • OLD WING • COMING SOON', splitX * 0.55, 430);

    // --- RIGHT HALF: Pearl-White Studio Editorial Bridal Couple Portrait ---
    const studioGrad = g.createLinearGradient(splitX, 0, W, H);
    studioGrad.addColorStop(0.0, '#f3f0f4');
    studioGrad.addColorStop(0.5, '#eae7ee');
    studioGrad.addColorStop(1.0, '#ded9e4');
    g.fillStyle = studioGrad;
    g.fillRect(splitX, 0, W - splitX, H);

    // Clean vertical seam between blush panel and portrait panel
    g.fillStyle = 'rgba(140, 118, 128, 0.25)';
    g.fillRect(splitX - 1, 0, 2, H);

    // Subtle top-left editorial campaign typography ("LOVE ALL OVER AGAIN")
    g.save();
    g.textAlign = 'left';
    g.fillStyle = '#1f7a7c';
    g.font = '800 18px "Inter", Arial, sans-serif';
    g.fillText('LOVE', splitX + 34, 62);
    g.fillStyle = '#c24d6a';
    g.font = '700 13px "Inter", Arial, sans-serif';
    g.fillText('ALL OVER AGAIN', splitX + 92, 62);
    g.restore();

    // -------- BRIDE (left side of studio portrait, gracefully behind groom) --------
    const bx = splitX + 126;
    const by = 186;

    // Soft ambient shadow behind bride
    const bHalo = g.createRadialGradient(bx + 12, by + 95, 20, bx + 12, by + 95, 145);
    bHalo.addColorStop(0, 'rgba(162, 148, 165, 0.22)');
    bHalo.addColorStop(1, 'rgba(162, 148, 165, 0)');
    g.fillStyle = bHalo;
    g.fillRect(splitX, 110, 250, 400);

    // Bride sleek dark bridal updo hair (back silhouette)
    const hairDark = g.createLinearGradient(bx - 36, by - 52, bx + 36, by + 35);
    hairDark.addColorStop(0, '#2a2024');
    hairDark.addColorStop(0.5, '#191316');
    hairDark.addColorStop(1, '#2f2428');
    g.fillStyle = hairDark;
    g.beginPath();
    g.ellipse(bx, by - 12, 34, 44, -0.05, 0, Math.PI * 2);
    g.fill();

    // Bride neck & collarbone with smooth warm-ivory studio skin shading
    const bSkin = g.createLinearGradient(bx - 35, by + 20, bx + 48, by + 110);
    bSkin.addColorStop(0, '#f3d4c2');
    bSkin.addColorStop(0.55, '#e8bfa9');
    bSkin.addColorStop(1, '#d3a28b');
    g.fillStyle = bSkin;
    g.beginPath();
    g.moveTo(bx - 12, by + 20);
    g.lineTo(bx + 14, by + 20);
    g.lineTo(bx + 20, by + 64);
    g.lineTo(bx - 18, by + 64);
    g.closePath();
    g.fill();

    // Bride shoulders & arms
    g.beginPath();
    g.moveTo(bx - 52, by + 96);
    g.quadraticCurveTo(bx - 42, by + 62, bx - 16, by + 58);
    g.lineTo(bx + 24, by + 58);
    g.quadraticCurveTo(bx + 54, by + 66, bx + 62, by + 115);
    g.lineTo(bx + 46, by + 175);
    g.lineTo(bx - 58, by + 175);
    g.closePath();
    g.fill();

    // Bride flowing strapless pearl-white satin bridal gown (extends smoothly to bottom edge H)
    const gownGrad = g.createLinearGradient(bx - 64, by + 115, bx + 66, H);
    gownGrad.addColorStop(0.0, '#fbf9fc');
    gownGrad.addColorStop(0.35, '#ebe5ef');
    gownGrad.addColorStop(0.75, '#d6cedd');
    gownGrad.addColorStop(1.0, '#c7becf');
    g.fillStyle = gownGrad;
    g.beginPath();
    g.moveTo(bx - 48, by + 114);
    g.quadraticCurveTo(bx, by + 124, bx + 46, by + 112);
    g.quadraticCurveTo(bx + 76, by + 230, bx + 84, H);
    g.lineTo(bx - 82, H);
    g.quadraticCurveTo(bx - 74, by + 218, bx - 48, by + 114);
    g.closePath();
    g.fill();

    // Soft satin drapery shadow folds on bridal gown
    g.strokeStyle = 'rgba(175, 165, 184, 0.45)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(bx - 18, by + 135);
    g.quadraticCurveTo(bx - 24, by + 230, bx - 38, H);
    g.moveTo(bx + 18, by + 135);
    g.quadraticCurveTo(bx + 28, by + 230, bx + 36, H);
    g.stroke();

    // Bride sculpted face with soft multi-stop studio illumination
    const bFaceGrad = g.createRadialGradient(bx - 6, by - 4, 4, bx, by + 2, 34);
    bFaceGrad.addColorStop(0.0, '#f9dfd0');
    bFaceGrad.addColorStop(0.62, '#ebc4ae');
    bFaceGrad.addColorStop(1.0, '#cfa089');
    g.fillStyle = bFaceGrad;
    g.beginPath();
    g.moveTo(bx - 24, by - 16);
    g.quadraticCurveTo(bx - 26, by + 14, bx - 10, by + 30);
    g.quadraticCurveTo(bx, by + 37, bx + 11, by + 30);
    g.quadraticCurveTo(bx + 26, by + 14, bx + 24, by - 16);
    g.quadraticCurveTo(bx, by - 36, bx - 24, by - 16);
    g.closePath();
    g.fill();

    // Bride soft cheek blush
    g.fillStyle = 'rgba(219, 134, 146, 0.22)';
    g.beginPath();
    g.ellipse(bx - 12, by + 8, 7, 5, 0, 0, Math.PI * 2);
    g.ellipse(bx + 12, by + 8, 7, 5, 0, 0, Math.PI * 2);
    g.fill();

    // Bride parted sweeping hair framing temples
    g.fillStyle = hairDark;
    g.beginPath();
    g.moveTo(bx - 30, by - 14);
    g.quadraticCurveTo(bx - 18, by - 42, bx + 2, by - 38);
    g.quadraticCurveTo(bx + 24, by - 40, bx + 30, by - 10);
    g.quadraticCurveTo(bx + 22, by - 24, bx + 4, by - 26);
    g.quadraticCurveTo(bx - 18, by - 24, bx - 25, by - 6);
    g.closePath();
    g.fill();

    // Bride refined eyes, brows, nose shadow & soft rose lips
    g.strokeStyle = '#3c2a2a';
    g.lineWidth = 2.0;
    g.beginPath();
    g.moveTo(bx - 15, by - 8);
    g.quadraticCurveTo(bx - 10, by - 11, bx - 4, by - 8);
    g.moveTo(bx + 4, by - 8);
    g.quadraticCurveTo(bx + 10, by - 11, bx + 15, by - 8);
    g.stroke();
    g.fillStyle = '#251a1b';
    g.beginPath();
    g.ellipse(bx - 10, by - 2, 3.2, 2.2, 0, 0, Math.PI * 2);
    g.ellipse(bx + 10, by - 2, 3.2, 2.2, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(182, 128, 108, 0.45)';
    g.beginPath();
    g.ellipse(bx, by + 9, 2.4, 1.5, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c97682';
    g.beginPath();
    g.ellipse(bx, by + 19, 6.2, 2.6, 0, 0, Math.PI * 2);
    g.fill();

    // Bride gracefully raised right hand displaying diamond ring near chin/shoulder (signature pose in real photo!)
    g.fillStyle = '#efd0bd';
    g.beginPath();
    g.moveTo(bx + 18, by + 114);
    g.quadraticCurveTo(bx + 40, by + 76, bx + 30, by + 44);
    g.quadraticCurveTo(bx + 24, by + 26, bx + 14, by + 30);
    g.quadraticCurveTo(bx + 6, by + 36, bx + 14, by + 56);
    g.quadraticCurveTo(bx + 20, by + 84, bx + 6, by + 114);
    g.closePath();
    g.fill();
    // Sparkling diamond ring on bride's raised finger
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(bx + 18, by + 46, 3.5, 0, Math.PI * 2);
    g.fill();

    // -------- GROOM (right foreground, tailored black tuxedo & warm smile) --------
    const gx2 = splitX + 278;
    const gy2 = 152;

    // Groom broad tailored pitch-black tuxedo jacket + shoulders (fills right-bottom dramatically like photo!)
    const tuxGrad = g.createLinearGradient(gx2 - 96, gy2 + 88, gx2 + 118, H);
    tuxGrad.addColorStop(0.0, '#1e2026');
    tuxGrad.addColorStop(0.42, '#111216');
    tuxGrad.addColorStop(0.85, '#191b20');
    tuxGrad.addColorStop(1.0, '#0d0e11');
    g.fillStyle = tuxGrad;
    g.beginPath();
    g.moveTo(gx2 - 96, H);
    g.quadraticCurveTo(gx2 - 102, gy2 + 130, gx2 - 78, gy2 + 94);
    g.quadraticCurveTo(gx2 - 48, gy2 + 76, gx2 - 22, gy2 + 72);
    g.lineTo(gx2 + 30, gy2 + 72);
    g.quadraticCurveTo(gx2 + 82, gy2 + 82, gx2 + 104, gy2 + 118);
    g.quadraticCurveTo(gx2 + 126, gy2 + 230, gx2 + 126, H);
    g.closePath();
    g.fill();

    // Crisp pure-white dress shirt V-front & starched collar
    const shirtGrad = g.createLinearGradient(gx2 - 26, gy2 + 74, gx2 + 22, gy2 + 215);
    shirtGrad.addColorStop(0, '#ffffff');
    shirtGrad.addColorStop(1, '#e4e7ee');
    g.fillStyle = shirtGrad;
    g.beginPath();
    g.moveTo(gx2 - 28, gy2 + 72);
    g.lineTo(gx2 + 26, gy2 + 72);
    g.lineTo(gx2 - 2, gy2 + 218);
    g.closePath();
    g.fill();

    // Satin tuxedo peak lapels catching crisp studio rim light
    g.fillStyle = '#262932';
    g.beginPath();
    g.moveTo(gx2 - 28, gy2 + 72);
    g.lineTo(gx2 - 50, gy2 + 108);
    g.lineTo(gx2 - 34, gy2 + 122);
    g.lineTo(gx2 - 2, gy2 + 218);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(gx2 + 26, gy2 + 72);
    g.lineTo(gx2 + 48, gy2 + 108);
    g.lineTo(gx2 + 32, gy2 + 122);
    g.lineTo(gx2 - 2, gy2 + 218);
    g.closePath();
    g.fill();

    // Classic satin black bow tie
    g.fillStyle = '#0c0d10';
    g.beginPath();
    g.moveTo(gx2 - 2, gy2 + 94);
    g.lineTo(gx2 - 24, gy2 + 84);
    g.lineTo(gx2 - 24, gy2 + 104);
    g.closePath();
    g.moveTo(gx2 - 2, gy2 + 94);
    g.lineTo(gx2 + 20, gy2 + 84);
    g.lineTo(gx2 + 20, gy2 + 104);
    g.closePath();
    g.fill();
    g.fillStyle = '#22242c';
    g.fillRect(gx2 - 6, gy2 + 89, 8, 10);

    // Crisp white shirt cuff & groom's hand resting calmly near cuff (matches right-bottom corner of portrait!)
    g.fillStyle = '#f8f9fc';
    g.fillRect(gx2 + 18, H - 72, 34, 24);
    g.fillStyle = '#e2b59c';
    g.beginPath();
    g.ellipse(gx2 + 34, H - 30, 18, 24, 0.1, 0, Math.PI * 2);
    g.fill();

    // Groom neck
    const gNeck = g.createLinearGradient(gx2 - 18, gy2 + 32, gx2 + 18, gy2 + 86);
    gNeck.addColorStop(0, '#e6b89e');
    gNeck.addColorStop(1, '#c89379');
    g.fillStyle = gNeck;
    g.beginPath();
    g.moveTo(gx2 - 17, gy2 + 36);
    g.lineTo(gx2 + 18, gy2 + 36);
    g.lineTo(gx2 + 24, gy2 + 80);
    g.lineTo(gx2 - 24, gy2 + 80);
    g.closePath();
    g.fill();

    // Groom sculpted face (3/4 studio-lit handsome portrait)
    const gFaceGrad = g.createRadialGradient(gx2 - 10, gy2 - 4, 6, gx2, gy2 + 4, 46);
    gFaceGrad.addColorStop(0.0, '#f4cfb8');
    gFaceGrad.addColorStop(0.58, '#e3b297');
    gFaceGrad.addColorStop(1.0, '#be8b70');
    g.fillStyle = gFaceGrad;
    g.beginPath();
    g.moveTo(gx2 - 30, gy2 - 22);
    g.quadraticCurveTo(gx2 - 32, gy2 + 18, gx2 - 14, gy2 + 40);
    g.quadraticCurveTo(gx2 - 2, gy2 + 48, gx2 + 12, gy2 + 40);
    g.quadraticCurveTo(gx2 + 30, gy2 + 22, gx2 + 30, gy2 - 18);
    g.quadraticCurveTo(gx2 + 2, gy2 - 44, gx2 - 30, gy2 - 22);
    g.closePath();
    g.fill();

    // Groom styled dark swept hair with soft studio highlight
    const gHair = g.createLinearGradient(gx2 - 38, gy2 - 66, gx2 + 36, gy2 + 6);
    gHair.addColorStop(0, '#2e292b');
    gHair.addColorStop(0.45, '#171416');
    gHair.addColorStop(1, '#241f22');
    g.fillStyle = gHair;
    g.beginPath();
    g.moveTo(gx2 - 34, gy2 - 6);
    g.quadraticCurveTo(gx2 - 42, gy2 - 50, gx2 - 6, gy2 - 62);
    g.quadraticCurveTo(gx2 + 30, gy2 - 66, gx2 + 38, gy2 - 28);
    g.quadraticCurveTo(gx2 + 40, gy2 + 4, gx2 + 28, gy2 + 8);
    g.quadraticCurveTo(gx2 + 28, gy2 - 24, gx2 + 12, gy2 - 34);
    g.quadraticCurveTo(gx2 - 16, gy2 - 36, gx2 - 26, gy2 - 18);
    g.closePath();
    g.fill();

    // Groom expressive brows, eyes, nose bridge & confident warm smile
    g.strokeStyle = '#2a1e1c';
    g.lineWidth = 2.8;
    g.beginPath();
    g.moveTo(gx2 - 20, gy2 - 10);
    g.quadraticCurveTo(gx2 - 13, gy2 - 14, gx2 - 5, gy2 - 10);
    g.moveTo(gx2 + 5, gy2 - 10);
    g.quadraticCurveTo(gx2 + 13, gy2 - 14, gx2 + 20, gy2 - 10);
    g.stroke();
    g.fillStyle = '#1e1616';
    g.beginPath();
    g.ellipse(gx2 - 12, gy2 - 2, 3.6, 2.3, 0, 0, Math.PI * 2);
    g.ellipse(gx2 + 12, gy2 - 2, 3.6, 2.3, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(164, 112, 88, 0.55)';
    g.lineWidth = 2.0;
    g.beginPath();
    g.moveTo(gx2 - 1, gy2 - 2);
    g.lineTo(gx2 - 3, gy2 + 13);
    g.lineTo(gx2 + 4, gy2 + 14);
    g.stroke();
    // Warm smile
    g.fillStyle = '#c47976';
    g.beginPath();
    g.ellipse(gx2 - 1, gy2 + 25, 10, 4.0, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff9f5';
    g.beginPath();
    g.ellipse(gx2 - 1, gy2 + 24.5, 7.5, 2.0, 0, 0, Math.PI * 2);
    g.fill();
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

    // Subtle luxury satin vertical sheen
    const sheen = g.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0.0, 'rgba(255, 210, 224, 0.14)');
    sheen.addColorStop(0.28, 'rgba(255, 210, 224, 0.02)');
    sheen.addColorStop(0.65, 'rgba(30, 6, 14, 0.10)');
    sheen.addColorStop(1.0, 'rgba(255, 210, 224, 0.08)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, W, H);

    // Soft cast shadow behind draped gold jewellery chains
    g.strokeStyle = 'rgba(42, 6, 18, 0.34)';
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(64, 0);
    g.bezierCurveTo(58, 220, 128, 330, 260, 355);
    g.bezierCurveTo(370, 375, 438, 240, 456, 0);
    g.stroke();

    // Subtle secondary fine gold necklace chain motif printed on burgundy lacquer
    g.strokeStyle = 'rgba(232, 194, 102, 0.52)';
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

    // Luminous organic swirling honey-gold & ivory backlit onyx veins (signature Sephora upper frieze!)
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

    // Soft backlit bloom center glow
    const glow = g.createRadialGradient(W * 0.48, H * 0.5, 20, W * 0.48, H * 0.5, W * 0.52);
    glow.addColorStop(0, 'rgba(255, 252, 236, 0.45)');
    glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
  });
}

function createDrJartHeaderTexture(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    g.fillStyle = '#0c0d10';
    g.fillRect(0, 0, W, H);

    // Subtle crisp vertical divider separating Dr.Jart+ (left/near) & Sephora Skincare (right/far)
    g.fillStyle = '#252830';
    g.fillRect(W * 0.50, 14, 3, H - 28);

    // Left Bay: Iconic Crisp Backlit White "Dr.Jart+" Logo
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 72px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.fillText('Dr.Jart+', W * 0.25, H * 0.52);

    // Subtle bright yellow clinical accent bar below Dr.Jart+
    g.fillStyle = '#fde047';
    g.fillRect(W * 0.14, H - 18, W * 0.22, 6);

    // Right Bay: Clean Skincare / Clinical Beauty Header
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
    // Left half (Dr.Jart+ clinical aqua/mint/yellow backlit bay)
    const leftBg = g.createLinearGradient(0, 0, 0, H);
    leftBg.addColorStop(0.0, '#10141c');
    leftBg.addColorStop(0.24, '#e0f7ff');
    leftBg.addColorStop(0.56, '#c8f5e8');
    leftBg.addColorStop(0.82, '#e6f6ff');
    leftBg.addColorStop(1.0, '#c2eef8');
    g.fillStyle = leftBg;
    g.fillRect(0, 0, 512, H);

    // Right half (Rose/Pink/Lavender backlit skincare bay)
    const rightBg = g.createLinearGradient(0, 0, 0, H);
    rightBg.addColorStop(0.0, '#18141a');
    rightBg.addColorStop(0.24, '#ffe4ee');
    rightBg.addColorStop(0.58, '#ffd4e6');
    rightBg.addColorStop(0.84, '#e8f4ff');
    rightBg.addColorStop(1.0, '#ffdbe9');
    g.fillStyle = rightBg;
    g.fillRect(512, 0, 512, H);

    // Upper graphic campaign lightbox row (y = 8..126)
    // Card 1: Vibrant Yellow Ceramidin / Cicapair hero graphic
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

    // Card 2: Vital Hydra Cyan/White clinical card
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

    // Card 3: Rose-pink beauty editorial card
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

    // Card 4: Cool Sky/Lavender editorial card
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

    // Luminous under-shelf LED strip bands for 4 shelf tiers
    const shelfYs = [146, 238, 330, 422];
    for (let i = 0; i < shelfYs.length; i++) {
      const sy = shelfYs[i];
      // Bright luminous LED wash right under each shelf header
      const lgL = g.createLinearGradient(0, sy, 0, sy + 72);
      lgL.addColorStop(0, '#ffffff');
      lgL.addColorStop(0.28, i % 2 === 0 ? '#a7f3d0' : '#bae6fd');
      lgL.addColorStop(1, i % 2 === 0 ? '#67e8f9' : '#fef08a');
      g.fillStyle = lgL;
      g.fillRect(14, sy, 484, 76);

      const lgR = g.createLinearGradient(0, sy, 0, sy + 72);
      lgR.addColorStop(0, '#ffffff');
      lgR.addColorStop(0.30, i % 2 === 0 ? '#fbcfe8' : '#e0f2fe');
      lgR.addColorStop(1, i % 2 === 0 ? '#f9a8d4' : '#ddd6fe');
      g.fillStyle = lgR;
      g.fillRect(526, sy, 484, 76);

      // Subtle dark crisp shelf shadow slot
      g.fillStyle = '#1f2937';
      g.fillRect(0, sy - 6, W, 6);
    }

    // Center pitch-black stanchion divider
    g.fillStyle = '#111216';
    g.fillRect(506, 0, 12, H);
  });
}

function createSephoraCurvedFloorTexture(THREE) {
  // Mirror-gloss black granite interior floor with sweeping pure-white curved inlay
  // and subtle vertical inverted reflection of the glowing cyan/mint/pink Dr.Jart+ shelving!
  return makeCanvasTex(THREE, 1024, 512, (g, W, H) => {
    // Deep mirror-gloss obsidian granite base
    g.fillStyle = '#090b0f';
    g.fillRect(0, 0, W, H);

    // Subtle inverted luminous reflection of Dr.Jart+ cyan/mint & rose shelves in the glossy black granite zone
    const reflGrad = g.createLinearGradient(0, H * 0.08, 0, H * 0.92);
    reflGrad.addColorStop(0.0, 'rgba(130, 232, 248, 0.36)');
    reflGrad.addColorStop(0.28, 'rgba(125, 240, 200, 0.24)');
    reflGrad.addColorStop(0.55, 'rgba(248, 170, 208, 0.18)');
    reflGrad.addColorStop(1.0, 'rgba(20, 28, 40, 0.04)');
    g.fillStyle = reflGrad;
    g.fillRect(W * 0.06, H * 0.06, W * 0.88, H * 0.86);

    // Subtle blurred vertical shelf-band streaks in black marble reflection
    const bandCols = [
      'rgba(103, 232, 249, 0.22)',
      'rgba(167, 243, 208, 0.24)',
      'rgba(254, 240, 138, 0.18)',
      'rgba(249, 168, 212, 0.22)'
    ];
    for (let i = 0; i < 8; i++) {
      g.fillStyle = bandCols[i % bandCols.length];
      g.fillRect(W * (0.10 + i * 0.10), H * 0.08, W * 0.075, H * 0.56);
    }

    // Sweeping glossy pure-white curved Sephora signature floor island inlay (occupying center-front of opening!)
    const whiteGrad = g.createRadialGradient(W * 0.42, H * 0.55, 20, W * 0.42, H * 0.55, W * 0.46);
    whiteGrad.addColorStop(0.0, '#ffffff');
    whiteGrad.addColorStop(0.78, '#f1f5f9');
    whiteGrad.addColorStop(1.0, '#e2e8f0');
    g.fillStyle = whiteGrad;
    g.beginPath();
    g.ellipse(W * 0.40, H * 0.58, W * 0.34, H * 0.31, -0.06, 0, Math.PI * 2);
    g.fill();

    // Subtle crisp metallic-grey marble seam joint lines
    g.strokeStyle = 'rgba(180, 188, 198, 0.22)';
    g.lineWidth = 2;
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
      // Softly cool-lit recessed plenum background behind aluminum egg-crate cells
      const plenum = g.createLinearGradient(0, 0, 0, H);
      plenum.addColorStop(0.0, '#9eb0cc');
      plenum.addColorStop(0.5, '#b6c5dc');
      plenum.addColorStop(1.0, '#96a8c4');
      g.fillStyle = plenum;
      g.fillRect(0, 0, W, H);

      // Subtle inner cell depth shadows
      const cell = 16;
      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < W; x += cell) {
          g.fillStyle = 'rgba(72, 84, 108, 0.38)';
          g.fillRect(x + 3, y + 3, cell - 5, cell - 5);
          g.fillStyle = 'rgba(218, 228, 244, 0.45)';
          g.fillRect(x + 6, y + 6, cell - 9, cell - 9);
        }
      }

      // Crisp bright-white anodized aluminum egg-crate louver bars
      g.fillStyle = '#f6f7f9';
      for (let x = 0; x <= W; x += cell) {
        g.fillRect(x, 0, 3.5, H);
      }
      for (let y = 0; y <= H; y += cell) {
        g.fillRect(0, y, W, 3.5);
      }

      // Crisp panel module cross-mullion
      g.fillStyle = '#e5e7eb';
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

    // Iconic red coiled Malaysian fire hose reel spiral symbol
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
    // Hose nozzle spout tail
    g.beginPath();
    g.moveTo(cx + 50, cy + 48);
    g.lineTo(cx + 76, cy + 78);
    g.stroke();
    g.fillStyle = '#c81e1e';
    g.fillRect(cx - 58, H - 44, 116, 12);
  });
}

function createLevelGMaroonSignTexture(THREE) {
  // Slim dark-maroon Old Wing hanging sign with compact "Level G" badge on the RIGHT end!
  return makeCanvasTex(THREE, 1024, 192, (g, W, H) => {
    // Rich Old Wing dark terracotta-maroon body
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0, '#7a1f28');
    bg.addColorStop(0.5, '#681821');
    bg.addColorStop(1.0, '#541219');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Subtle satin bevel lines top & bottom
    g.fillStyle = 'rgba(255, 226, 214, 0.22)';
    g.fillRect(0, 4, W, 3);
    g.fillStyle = 'rgba(30, 6, 10, 0.45)';
    g.fillRect(0, H - 7, W, 7);

    // Compact "Level G" badge on RIGHT END (x = 858..1004)
    g.fillStyle = '#4e1017';
    g.fillRect(856, 18, 150, H - 36);
    g.strokeStyle = 'rgba(255, 236, 224, 0.55)';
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

    // Directional icons & crisp white wayfinding rows to the LEFT of the G badge
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.font = '800 44px "Inter", Arial, sans-serif';
    g.fillText('←', 36, 94);

    // Minimalist crisp mall pictogram tiles (Restrooms, Lift, Escalator, Centre Court)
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

    // Center divider & right arrow group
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
    // Subtle dark metallic border
    g.strokeStyle = '#2d313b';
    g.lineWidth = 6;
    g.strokeRect(3, 3, W - 6, H - 6);
    // Delicate rose-crimson hairline bottom accent
    g.fillStyle = '#b93152';
    g.fillRect(10, H - 16, W - 20, 7);

    // Crisp luminous white "LOVE & CO." wordmark
    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '700 54px "Montserrat", "Inter", Arial, sans-serif';
    g.fillText('LOVE & CO.', 32, H * 0.48);

    // Iconic compact 4-square white/ice-blue geometric brand badge on right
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
    g.fillStyle = '#0e0f13';
    g.fillRect(0, 0, W, H);
    // Subtle horizontal satin sheen
    const sh = g.createLinearGradient(0, 0, 0, H);
    sh.addColorStop(0, 'rgba(255,255,255,0.06)');
    sh.addColorStop(0.5, 'rgba(255,255,255,0)');
    sh.addColorStop(1, 'rgba(0,0,0,0.22)');
    g.fillStyle = sh;
    g.fillRect(0, 0, W, H);

    // Bold, super-crisp pure-white glowing "URBAN REVIVO" channel lettering centered on fascia
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 80px "Montserrat", "Inter", Arial, sans-serif';
    g.fillText('URBAN REVIVO', W * 0.50, H * 0.53);
  });
}

function createUrbanRevivoGreenWallTexture(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, W, H) => {
    // Luminous backlit botanical lime-green editorial wall (signature POV-14 reflection!)
    const bg = g.createRadialGradient(W * 0.50, H * 0.45, 24, W * 0.50, H * 0.48, W * 0.68);
    bg.addColorStop(0.0, '#c6f655');
    bg.addColorStop(0.45, '#8fd42c');
    bg.addColorStop(0.85, '#64a81d');
    bg.addColorStop(1.0, '#498214');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Sculptural sunlit botanical arch & warm ivory editorial glow highlights
    g.fillStyle = 'rgba(248, 255, 210, 0.34)';
    g.beginPath();
    g.ellipse(W * 0.50, H * 0.42, W * 0.30, H * 0.34, 0, 0, Math.PI * 2);
    g.fill();

    // Soft leaf silhouette overlays for AAA editorial boutique texture
    g.fillStyle = 'rgba(56, 108, 18, 0.24)';
    for (let i = 0; i < 6; i++) {
      const lx = W * (0.20 + i * 0.12);
      const ly = H * (0.25 + (i % 3) * 0.20);
      g.beginPath();
      g.ellipse(lx, ly, 42, 16, (i % 2 ? 0.5 : -0.5), 0, Math.PI * 2);
      g.fill();
    }
  });
}

function createLeafTexture(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const grad = g.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0.0, '#2a5a38');
    grad.addColorStop(0.45, '#1d472b');
    grad.addColorStop(0.85, '#163520');
    grad.addColorStop(1.0, '#24462c');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(W * 0.5, H * 0.04);
    g.bezierCurveTo(W * 0.92, H * 0.22, W * 0.94, H * 0.72, W * 0.5, H * 0.96);
    g.bezierCurveTo(W * 0.06, H * 0.72, W * 0.08, H * 0.22, W * 0.5, H * 0.04);
    g.closePath();
    g.fill();

    // Glossy light vein highlight + central botanical midrib (Ficus elastica!)
    g.strokeStyle = 'rgba(136, 186, 118, 0.55)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(W * 0.5, H * 0.08);
    g.lineTo(W * 0.5, H * 0.94);
    g.stroke();

    g.strokeStyle = 'rgba(122, 174, 106, 0.28)';
    g.lineWidth = 2;
    for (let i = 1; i <= 5; i++) {
      const vy = H * (0.16 + i * 0.13);
      g.beginPath();
      g.moveTo(W * 0.5, vy);
      g.quadraticCurveTo(W * 0.68, vy - 12, W * 0.80, vy - 24);
      g.moveTo(W * 0.5, vy);
      g.quadraticCurveTo(W * 0.32, vy - 12, W * 0.20, vy - 24);
      g.stroke();
    }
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

  // Locked POV-14 corridor spatial constants (mathematically verified against cam (-86, 7.68, 17.6, yaw 1.62))
  const zL = 21.05; // Left wall front face (Sephora + left boutiques) — strictly covers legacy piers at z>=21.34
  const zR = 14.30; // Right wall front face (bridal hoarding + LOVE & CO. + jewellery vitrines)
  const zMid = (zL + zR) * 0.5; // 17.675
  const ceilY = fy + 4.80; // 10.80m — cleanly replaces legacy 11.16 grey bar & 11.395 ceiling
  const xStart = -83.5; // Behind camera (-86.0) so left/right/ceiling edges are 100% sealed
  const xEnd = -108.5; // Center-far URBAN REVIVO corridor terminus (d = 22.5m)

  // Sephora portal exact X spans (ray-verified: zero protrusion from legacy east pier at x=-90.71/-90.09)
  const xNearInner = -90.15;
  const xFarOpen = -94.65; // 4.50m clear portal width
  const xFarEnd = -97.65;  // 3.00m bold striped far pilaster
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
    color: '#14151a',
    roughness: 0.34,
    metalness: 0.22
  });
  const sephoraWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f5f3ef',
    roughness: 0.28,
    metalness: 0.04
  });
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#eeece8',
    emissive: '#e9e5dc',
    emissiveIntensity: 0.22,
    roughness: 0.72,
    metalness: 0.02
  });
  const warmCreamBackMat = new THREE.MeshStandardMaterial({
    color: '#ece5d8',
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
  const goldChainMat = new THREE.MeshStandardMaterial({
    color: '#e5be5c',
    roughness: 0.22,
    metalness: 0.90
  });
  const fireRedMat = new THREE.MeshStandardMaterial({
    color: '#c81e1e',
    roughness: 0.22,
    metalness: 0.45
  });
  const glowWhiteChannelMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f4f8ff',
    emissiveIntensity: 1.55,
    roughness: 0.16,
    metalness: 0.05
  });
  const trofferGlowMat = new THREE.MeshStandardMaterial({
    color: '#fffdf7',
    emissive: '#fff9eb',
    emissiveIntensity: 1.28,
    roughness: 0.20,
    metalness: 0.02
  });
  const downlightGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff8e8',
    emissiveIntensity: 1.45,
    roughness: 0.15
  });
  const shelfCyanGlowMat = new THREE.MeshStandardMaterial({
    color: '#ecfeff',
    emissive: '#a5f3fc',
    emissiveIntensity: 1.12,
    roughness: 0.22
  });
  const shelfPinkGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff1f7',
    emissive: '#fbcfe8',
    emissiveIntensity: 1.08,
    roughness: 0.22
  });
  const sephoraCeilWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    emissive: '#eef4ff',
    emissiveIntensity: 0.56,
    roughness: 0.42
  });
  const warmVitrineBackMat = new THREE.MeshStandardMaterial({
    color: '#f7e5c6',
    emissive: '#ffdca4',
    emissiveIntensity: 0.72,
    roughness: 0.48
  });
  const warmVitrineLedMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#fde68a',
    emissiveIntensity: 1.40,
    roughness: 0.20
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

  // Shared helper for crisp boxes
  function addBox(w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    group.add(m);
    return m;
  }

  // ==========================================================================
  // 1. LEFT WALL: SEPHORA STRIPED PORTAL, 3D CHANNEL LETTERS & DEEP DR.JART+ INTERIOR
  // ==========================================================================
  {
    const stripeCount = 12; // 12 bold alternating horizontal stripes across 4.80m => 0.40m each!
    const bandH = (ceilY - fy) / stripeCount;

    // 1A. Near-Left Wide Horizontal Black-and-White Striped Pilaster (x in [-90.15, -83.5], floor-to-ceiling)
    const nearW = xStart - xNearInner; // 6.65m
    const nearCx = (xStart + xNearInner) * 0.5;
    for (let i = 0; i < stripeCount; i++) {
      const isBlack = i % 2 === 0;
      const mat = isBlack ? sephoraBlackMat : sephoraWhiteMat;
      const by = fy + (i + 0.5) * bandH;
      // Front protruding clad slab (z = 21.05..21.62)
      addBox(nearW, bandH - 0.006, 0.58, mat, nearCx, by, zL + 0.29);
    }
    // Hidden rear step behind z=21.62..22.40 extending to x=-90.78 to swallow legacy piers cleanly
    addBox(xStart - -90.78, ceilY - fy, 0.78, sephoraBlackMat, (xStart - 90.78) * 0.5, (fy + ceilY) * 0.5, zL + 0.96);
    // Crisp black inner vertical door jamb return along x = -90.15 & stainless skirting plinth
    addBox(0.14, eaveY - fy, 0.66, sephoraBlackMat, xNearInner + 0.05, (fy + eaveY) * 0.5, zL + 0.30);
    addBox(nearW, 0.075, 0.04, chromeMat, nearCx, fy + 0.038, zL - 0.015);

    // Mounted Authentic Malaysian Life-Safety Props on Near-Left Striped Pilaster:
    // (1) Red Fire Alarm Bell (x=-89.98, y=8.34, z=20.99)
    const bellPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.03, 16), darkMetalMat);
    bellPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bellPlate.position.set(-89.98, fy + 2.34, zL - 0.015);
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      fireRedMat
    );
    bellDome.rotation.set(-Math.PI * 0.5, 0, 0);
    bellDome.position.set(-89.98, fy + 2.34, zL - 0.028);
    const bellNut = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.025, 10), chromeMat);
    bellNut.rotation.set(Math.PI * 0.5, 0, 0);
    bellNut.position.set(-89.98, fy + 2.34, zL - 0.135);
    group.add(bellPlate, bellDome, bellNut);

    // (2) White Square Fire Hose Reel Signage Plaque (x=-89.20, y=7.66, z=21.02)
    const fhrPlaqueTex = createFireHoseReelPlaqueTexture(THREE);
    const fhrPlaqueMat = new THREE.MeshStandardMaterial({ map: fhrPlaqueTex, roughness: 0.25, metalness: 0.05 });
    const fhrPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.30, 0.34, 0.022),
      [sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, sephoraWhiteMat, fhrPlaqueMat]
    );
    fhrPlaque.position.set(-89.20, fy + 1.66, zL - 0.012);
    group.add(fhrPlaque);

    // (3) Red Break-Glass Fire Alarm Call Point (x=-89.90, y=7.52, z=21.01)
    addBox(0.11, 0.13, 0.045, fireRedMat, -89.90, fy + 1.52, zL - 0.022);
    addBox(0.055, 0.055, 0.01, sephoraWhiteMat, -89.90, fy + 1.52, zL - 0.046);

    // 1B. Far-Left Bold Horizontal Black-and-White Striped Pilaster (x in [-97.65, -94.65], y in [fy, eaveY])
    const farW = xFarOpen - xFarEnd; // 3.00m
    const farCx = (xFarOpen + xFarEnd) * 0.5;
    const farStripes = 9; // matches 0.40m pitch cleanly up to eaveY = fy + 3.58
    for (let i = 0; i < farStripes; i++) {
      const isBlack = i % 2 === 0;
      const mat = isBlack ? sephoraBlackMat : sephoraWhiteMat;
      const by = fy + (i + 0.5) * bandH;
      const h = i === farStripes - 1 ? Math.max(0.12, eaveY - (fy + i * bandH)) : bandH - 0.006;
      const cy = i === farStripes - 1 ? fy + i * bandH + h * 0.5 : by;
      addBox(farW, h, 0.64, mat, farCx, cy, zL + 0.32);
    }
    addBox(0.14, eaveY - fy, 0.68, sephoraBlackMat, xFarOpen - 0.05, (fy + eaveY) * 0.5, zL + 0.32);
    addBox(0.08, ceilY - fy, 0.70, chromeMat, xFarEnd + 0.02, (fy + ceilY) * 0.5, zL + 0.30);

    // Small vertical pink/white Sephora promo standee tucked neatly inside far doorway edge
    const promoTex = createPromoStandeeTexture(THREE);
    const promoMat = new THREE.MeshStandardMaterial({
      map: promoTex,
      emissive: '#fbcfe8',
      emissiveMap: promoTex,
      emissiveIntensity: 0.25,
      roughness: 0.28
    });
    const standee = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 1.32, 0.44),
      [promoMat, promoMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
    );
    standee.position.set(xFarOpen + 0.08, fy + 0.72, zL + 0.52);
    group.add(standee);

    // 1C. Sleek Monolithic Matte-Black Sephora Overhead Fascia (ZERO gold trim!)
    const fasciaW = xNearInner - xFarEnd + 0.06; // spans portal + far pilaster (-97.68..-90.12)
    const fasciaCx = (xNearInner + xFarEnd) * 0.5;
    addBox(fasciaW, fasciaH, 1.80, sephoraFasciaMat, fasciaCx, fasciaCy, zL + 0.90);
    // Crisp dark architectural recessed shadow reveal right along underside of fascia
    addBox(fasciaW, 0.045, 0.14, sephoraBlackMat, fasciaCx, eaveY - 0.02, zL + 0.08);

    // 1D. TRUE 3D EXTRUDED PROJECTING GLOWING WHITE "SEPHORA" CHANNEL LETTERS
    // Facing -Z into corridor -> rotation.y = Math.PI maps local +X to world -X (screen left -> right!)
    const letterHeight = 0.64;
    const letterDepth = 0.135;
    const tracking = 0.14;
    const word = 'SEPHORA';
    const letterDefs = word.split('').map((ch) => buildLetterShape(THREE, ch));
    const totalWordW =
      letterDefs.reduce((acc, d) => acc + d.width * letterHeight, 0) +
      tracking * (letterDefs.length - 1);

    const lettersGroup = new THREE.Group();
    // Centered cleanly across x = -91.35 .. -95.20 -> center at x = -93.25
    lettersGroup.position.set(-93.25, eaveY + (fasciaH - letterHeight) * 0.50, zL - 0.01);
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
      // ExtrudeGeometry uses material index 0 for front/back caps, 1 for extruded side walls
      const mesh = new THREE.Mesh(geo, [glowWhiteChannelMat, sephoraBlackMat]);
      mesh.position.set(cursorX, 0, 0);
      lettersGroup.add(mesh);
      cursorX += def.width * letterHeight + tracking;
    }
    group.add(lettersGroup);

    // 1E. DEEP RECESSED 3D BACKLIT SEPHORA INTERIOR (z in [21.05, 22.86], strictly in FRONT of legacy z=22.98 BEAUTY PASS slab!)
    const intXMin = -99.35;
    const intXMax = -90.20;
    const intW = intXMax - intXMin; // 9.15m
    const intCx = (intXMin + intXMax) * 0.5;
    const zBack = 22.74; // Real 1.69m physical room depth cleanly masking BEAUTY PASS at z=22.98!

    // Glossy Black & Sweeping Pure-White Curved Sephora Interior Floor (y = 6.085, cleanly above legacy intFloor 6.05 & ovalInlay 6.075)
    const sephFloorTex = createSephoraCurvedFloorTexture(THREE);
    const sephFloorMat = new THREE.MeshStandardMaterial({
      map: sephFloorTex,
      roughness: 0.07,
      metalness: 0.16,
      envMapIntensity: 1.35
    });
    const sephFloor = new THREE.Mesh(new THREE.PlaneGeometry(intW, zBack - zL + 0.12), sephFloorMat);
    sephFloor.rotation.set(-Math.PI * 0.5, 0, 0);
    sephFloor.position.set(intCx, fy + 0.085, (zL + zBack) * 0.5);
    group.add(sephFloor);
    // Slim brushed-aluminum threshold transition strip at doorway edge (y = 6.028 > Reflector 6.022)
    addBox(xNearInner - xFarOpen, 0.014, 0.08, chromeMat, (xNearInner + xFarOpen) * 0.5, fy + 0.028, zL + 0.02);

    // Bright White Recessed Interior Ceiling w/ Twin Dark Recessed Linear Light Slots (matching real photo!)
    addBox(intW, 0.08, zBack - zL + 0.20, sephoraCeilWhiteMat, intCx, eaveY - 0.04, (zL + zBack) * 0.5);
    for (const slotZ of [zL + 0.55, zL + 1.18]) {
      addBox(intW - 0.8, 0.025, 0.11, sephoraBlackMat, intCx, eaveY - 0.085, slotZ);
      addBox(intW - 1.0, 0.015, 0.04, downlightGlowMat, intCx, eaveY - 0.082, slotZ);
    }

    // Solid pitch-black rear & side enclosure walls sealing out any legacy interior geometry 100%
    addBox(intW + 0.4, eaveY - fy, 0.14, sephoraBlackMat, intCx, (fy + eaveY) * 0.5, zBack + 0.09);
    addBox(0.18, eaveY - fy, zBack - zL + 0.25, sephoraBlackMat, intXMin, (fy + eaveY) * 0.5, (zL + zBack) * 0.5);

    // Warm Golden-Amber Backlit Marble Upper Frieze spanning above Dr.Jart+ (y = fy + 2.48 .. fy + 3.48)
    const amberFriezeTex = createAmberMarbleFriezeTexture(THREE);
    const amberFriezeMat = new THREE.MeshStandardMaterial({
      map: amberFriezeTex,
      emissive: '#ffdf9e',
      emissiveMap: amberFriezeTex,
      emissiveIntensity: 1.05,
      roughness: 0.22,
      metalness: 0.04
    });
    const amberFrieze = new THREE.Mesh(new THREE.PlaneGeometry(intW - 0.1, 1.02), amberFriezeMat);
    amberFrieze.rotation.set(0, Math.PI, 0);
    amberFrieze.position.set(intCx, fy + 3.00, zBack - 0.02);
    group.add(amberFrieze);

    // Deep Backlit 3D "Dr.Jart+" + Pastel Rose Skincare Shelving Fixture (x in [-99.1, -92.1], centered in portal sightline!)
    const shelfXMin = -99.05;
    const shelfXMax = -92.05;
    const shelfW = shelfXMax - shelfXMin; // 7.0m (Dr.Jart+ left half: -95.55..-92.05, Rose skincare right half: -99.05..-95.55)
    const shelfCx = (shelfXMin + shelfXMax) * 0.5;
    const shelfDepth = 0.44;
    const shelfFrontZ = zBack - shelfDepth;

    // Glossy black lower base cabinet plinth (y = 6.085..6.68)
    addBox(shelfW, 0.60, shelfDepth + 0.06, sephoraBlackMat, shelfCx, fy + 0.385, zBack - shelfDepth * 0.5);
    addBox(shelfW, 0.025, 0.03, chromeMat, shelfCx, fy + 0.685, shelfFrontZ - 0.03);

    // Pitch-black "Dr.Jart+" brand header fascia (y = 8.12..8.48)
    const drJartHeaderTex = createDrJartHeaderTexture(THREE);
    const drJartHeaderMat = new THREE.MeshStandardMaterial({
      map: drJartHeaderTex,
      emissive: '#ffffff',
      emissiveMap: drJartHeaderTex,
      emissiveIntensity: 1.25,
      roughness: 0.24
    });
    const drJartHeader = new THREE.Mesh(
      new THREE.BoxGeometry(shelfW, 0.38, shelfDepth + 0.04),
      [sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, sephoraBlackMat, drJartHeaderMat]
    );
    drJartHeader.position.set(shelfCx, fy + 2.31, zBack - shelfDepth * 0.5);
    group.add(drJartHeader);

    // Backlit glowing skincare wall panel behind the 3D shelves (y = 6.68..8.12)
    const drWallTex = createDrJartBacklitWallTexture(THREE);
    const drWallMat = new THREE.MeshStandardMaterial({
      map: drWallTex,
      emissive: '#ffffff',
      emissiveMap: drWallTex,
      emissiveIntensity: 1.08,
      roughness: 0.24
    });
    const drWall = new THREE.Mesh(new THREE.PlaneGeometry(shelfW, 1.44), drWallMat);
    drWall.rotation.set(0, Math.PI, 0);
    drWall.position.set(shelfCx, fy + 1.40, zBack - 0.03);
    group.add(drWall);

    // Vertical black structural bay dividers framing the 2 skincare bays
    for (const vx of [shelfXMin + 0.04, shelfCx, shelfXMax - 0.04]) {
      addBox(0.08, 1.82, shelfDepth + 0.02, sephoraBlackMat, vx, fy + 1.58, zBack - shelfDepth * 0.5);
    }

    // 4 Tiers of Translucent Backlit 3D Shelves + ~96 3D Skincare Bottles, Jars & Boxes (shared lean geos!)
    const prodBottleGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.145, 8);
    const prodJarGeo = new THREE.CylinderGeometry(0.045, 0.042, 0.075, 8);
    const prodBoxGeo = new THREE.BoxGeometry(0.075, 0.135, 0.055);
    const prodPalette = [
      new THREE.MeshStandardMaterial({ color: '#34d399', roughness: 0.22, metalness: 0.08 }), // Cicapair green
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.24, metalness: 0.08 }), // Ceramidin yellow
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.20, metalness: 0.12 }), // Vital Hydra cyan
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.18, metalness: 0.08 }), // Clinical white
      new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.22, metalness: 0.10 }), // Rose serum pink
      new THREE.MeshStandardMaterial({ color: '#fda4af', roughness: 0.24, metalness: 0.08 }), // Coral peach
      new THREE.MeshStandardMaterial({ color: '#c4b5fd', roughness: 0.22, metalness: 0.10 })  // Lavender mask
    ];

    const shelfTierYs = [fy + 0.78, fy + 1.04, fy + 1.30, fy + 1.56];
    const halfBayW = shelfW * 0.5 - 0.10;
    for (let t = 0; t < shelfTierYs.length; t++) {
      const sy = shelfTierYs[t];
      // Translucent backlit shelf decks (left bay cool aqua-white, right bay soft rose-white)
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfCyanGlowMat, shelfCx + shelfW * 0.25, sy, zBack - shelfDepth * 0.48);
      addBox(halfBayW, 0.028, shelfDepth - 0.04, shelfPinkGlowMat, shelfCx - shelfW * 0.25, sy, zBack - shelfDepth * 0.48);

      // Populate 12 neat 3D products per bay per tier (96 products total!)
      for (let bay = 0; bay < 2; bay++) {
        const bayStart = bay === 0 ? shelfCx + 0.14 : shelfXMin + 0.14;
        for (let pIdx = 0; pIdx < 12; pIdx++) {
          const px = bayStart + (pIdx + 0.5) * ((halfBayW - 0.18) / 12);
          const pz = zBack - 0.22 - (pIdx % 2) * 0.08;
          const kind = (t + pIdx) % 3;
          const matIdx = bay === 0 ? (t + Math.floor(pIdx / 3)) % 4 : 3 + ((t + Math.floor(pIdx / 3)) % 4);
          const geo = kind === 0 ? prodBottleGeo : kind === 1 ? prodBoxGeo : prodJarGeo;
          const hOff = kind === 0 ? 0.086 : kind === 1 ? 0.081 : 0.052;
          const item = new THREE.Mesh(geo, prodPalette[matIdx]);
          item.position.set(px, sy + hOff, pz);
          group.add(item);
        }
      }
    }

    // 1F. Left Corridor Boutiques Beyond Sephora (x in [-108.5, -97.65], cleanly sealing left wall down to Urban Revivo)
    const leftFarW = xFarEnd - xEnd; // 10.85m
    const leftFarCx = (xFarEnd + xEnd) * 0.5;
    // Matte-charcoal upper fascia & recessed dark steel pilasters
    addBox(leftFarW, ceilY - eaveY, 0.60, sephoraFasciaMat, leftFarCx, fasciaCy, zL + 0.30);
    // Warm backlit luxury boutique recessed backing wall
    addBox(leftFarW, eaveY - fy, 0.14, warmVitrineBackMat, leftFarCx, (fy + eaveY) * 0.5, zL + 0.56);
    // Glossy frameless glazing & vertical dark charcoal mullions every ~2.7m
    const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(leftFarW - 0.2, eaveY - fy - 0.12), clearGlassMat);
    leftGlass.rotation.set(0, Math.PI, 0);
    leftGlass.position.set(leftFarCx, (fy + eaveY) * 0.5, zL + 0.05);
    group.add(leftGlass);
    for (let lx = xFarEnd - 2.7; lx > xEnd + 0.5; lx -= 2.7) {
      addBox(0.28, eaveY - fy, 0.58, darkMetalMat, lx, (fy + eaveY) * 0.5, zL + 0.29);
    }
    addBox(leftFarW, 0.10, 0.62, darkMetalMat, leftFarCx, fy + 0.05, zL + 0.30);
  }

  // ==========================================================================
  // 2. CORRIDOR CEILING, WHITE EGG-CRATE SOFFIT GRILLE, TROFFERS & LEVEL G SIGN
  // ==========================================================================
  {
    const corrLen = xStart - xEnd; // 25.0m
    const corrCx = (xStart + xEnd) * 0.5; // -96.0
    const grilleW = 0.86; // z = 20.19..21.05 continuous white aluminum egg-crate soffit along Sephora edge
    const zGrilleEdge = zL - grilleW; // 20.19
    const mainCeilW = zGrilleEdge - zR; // 5.89m smooth matte white gallery plaster ceiling
    const mainCeilCz = (zGrilleEdge + zR) * 0.5;

    // 2A. Main Smooth White Plaster Corridor Ceiling Slab (y = 10.80, 100% covers legacy grey bars & seams!)
    const mainCeil = new THREE.Mesh(new THREE.PlaneGeometry(corrLen + 0.8, mainCeilW + 0.2), whitePlasterMat);
    mainCeil.rotation.set(Math.PI * 0.5, 0, 0);
    mainCeil.position.set(corrCx, ceilY, mainCeilCz);
    group.add(mainCeil);

    // Crisp recessed plaster step bulkhead dividing smooth ceiling from Sephora's egg-crate soffit grille
    addBox(corrLen + 0.4, 0.10, 0.08, whitePlasterMat, corrCx, ceilY + 0.04, zGrilleEdge);

    // 2B. Continuous Recessed White Aluminum Egg-Crate Ventilation Grille along Sephora Upper Edge!
    const eggTex = createEggCrateGrilleTexture(THREE);
    const eggMat = new THREE.MeshStandardMaterial({
      map: eggTex,
      emissive: '#dce8ff',
      emissiveMap: eggTex,
      emissiveIntensity: 0.36,
      roughness: 0.36,
      metalness: 0.28
    });
    const eggPlane = new THREE.Mesh(new THREE.PlaneGeometry(corrLen, grilleW), eggMat);
    eggPlane.rotation.set(Math.PI * 0.5, 0, 0);
    eggPlane.position.set(corrCx, ceilY + 0.055, zL - grilleW * 0.5);
    group.add(eggPlane);

    // Physical 3D white aluminum transverse ribs & longitudinal runners giving authentic architectural depth
    const ribGeo = new THREE.BoxGeometry(0.032, 0.045, grilleW);
    for (let rx = xStart - 1.0; rx >= xEnd + 0.5; rx -= 1.25) {
      const rib = new THREE.Mesh(ribGeo, sephoraWhiteMat);
      rib.position.set(rx, ceilY + 0.025, zL - grilleW * 0.5);
      group.add(rib);
    }
    addBox(corrLen, 0.045, 0.036, sephoraWhiteMat, corrCx, ceilY + 0.02, zL - grilleW * 0.5);
    addBox(corrLen, 0.045, 0.045, sephoraWhiteMat, corrCx, ceilY + 0.02, zGrilleEdge + 0.04);

    // Narrow white slatted ceiling AC vent strip hugging the top edge of the RIGHT bridal hoarding wall (matches top-right of photo!)
    const rightVent = new THREE.Mesh(new THREE.PlaneGeometry(corrLen, 0.26), eggMat);
    rightVent.rotation.set(Math.PI * 0.5, 0, 0);
    rightVent.position.set(corrCx, ceilY - 0.005, zR + 0.14);
    group.add(rightVent);

    // 2C. 4 Transverse Recessed Frosted Rectangular Ceiling Light Troffers + Twin Dark Linear AC Slots
    const trofferXs = [-91.4, -96.4, -101.4, -105.8];
    const trofferZ = zMid - 0.15; // 17.525
    const trofferW = 2.65; // transverse across corridor
    const trofferL = 0.72; // along corridor
    for (const tx of trofferXs) {
      // Crisp white beveled plaster recess frame
      addBox(trofferL + 0.14, 0.04, 0.07, sephoraWhiteMat, tx, ceilY - 0.015, trofferZ - trofferW * 0.5 - 0.03);
      addBox(trofferL + 0.14, 0.04, 0.07, sephoraWhiteMat, tx, ceilY - 0.015, trofferZ + trofferW * 0.5 + 0.03);
      addBox(0.07, 0.04, trofferW + 0.12, sephoraWhiteMat, tx - trofferL * 0.5 - 0.03, ceilY - 0.015, trofferZ);
      addBox(0.07, 0.04, trofferW + 0.12, sephoraWhiteMat, tx + trofferL * 0.5 + 0.03, ceilY - 0.015, trofferZ);
      // Glowing frosted warm-white opal diffuser lens
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(trofferL, trofferW), trofferGlowMat);
      lens.rotation.set(Math.PI * 0.5, 0, 0);
      lens.position.set(tx, ceilY - 0.006, trofferZ);
      group.add(lens);
    }

    // Slim dark linear air-conditioning slot diffusers between troffers
    const acSlotXs = [-93.9, -98.9, -103.6];
    for (const ax of acSlotXs) {
      addBox(0.048, 0.014, 1.75, darkMetalMat, ax - 0.14, ceilY - 0.006, trofferZ);
      addBox(0.048, 0.014, 1.75, darkMetalMat, ax + 0.14, ceilY - 0.006, trofferZ);
    }

    // Twin neat rows of circular recessed LED pin-spot downlights down corridor ceiling margins
    const bezelGeo = new THREE.RingGeometry(0.085, 0.125, 16);
    const lensGeo = new THREE.CircleGeometry(0.086, 16);
    for (let dx = -89.2; dx >= -107.2; dx -= 2.55) {
      for (const dz of [zR + 1.05, zGrilleEdge - 0.85]) {
        const bz = new THREE.Mesh(bezelGeo, chromeMat);
        bz.rotation.set(Math.PI * 0.5, 0, 0);
        bz.position.set(dx, ceilY - 0.008, dz);
        const ln = new THREE.Mesh(lensGeo, downlightGlowMat);
        ln.rotation.set(Math.PI * 0.5, 0, 0);
        ln.position.set(dx, ceilY - 0.010, dz);
        group.add(bz, ln);
      }
    }

    // 2D. Slim Centered Dark-Maroon Old Wing "Level G" Hanging Wayfinding Sign (Compact 'G' Badge on RIGHT End!)
    const signX = -99.5;
    const signY = fy + 3.72; // 9.72m
    const signZ = zMid - 0.15; // 17.525
    const signW = 2.90;
    const signH = 0.48;
    const levelGTex = createLevelGMaroonSignTexture(THREE);
    const levelGMat = new THREE.MeshStandardMaterial({
      map: levelGTex,
      emissive: '#ffffff',
      emissiveMap: levelGTex,
      emissiveIntensity: 0.42,
      roughness: 0.34,
      metalness: 0.08
    });
    // Board faces +X (toward camera at -86) -> BoxGeometry face +X is index 0, -X is index 1
    // Note: BoxGeometry +X face maps U=0 to +Z (screen-LEFT!) and U=1 to -Z (screen-RIGHT -> 'Level G' badge on RIGHT end!)
    const levelGBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, signH, signW),
      [levelGMat, levelGMat, maroonTrimMat, maroonTrimMat, maroonTrimMat, maroonTrimMat]
    );
    levelGBoard.position.set(signX, signY, signZ);
    group.add(levelGBoard);

    // Twin slim vertical brushed-chrome suspension rods up to corridor ceiling
    const rodH = ceilY - (signY + signH * 0.5);
    const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, rodH, 8);
    for (const rzOff of [-signW * 0.36, signW * 0.36]) {
      const rod = new THREE.Mesh(rodGeo, chromeMat);
      rod.position.set(signX, signY + signH * 0.5 + rodH * 0.5, signZ + rzOff);
      group.add(rod);
    }

    // Twin subtle compact dark hanging aisle/tenant blades further down corridor (matching real photo depth!)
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
    const miniRodGeo = new THREE.CylinderGeometry(0.011, 0.011, ceilY - (fy + 3.68), 6);
    for (const mz of [zMid + 1.85, zMid - 1.75]) {
      const mb = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.24, 0.66),
        [miniBladeMat, miniBladeMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
      );
      mb.position.set(-103.6, fy + 3.56, mz);
      const mr = new THREE.Mesh(miniRodGeo, chromeMat);
      mr.position.set(-103.6, fy + 3.68 + (ceilY - (fy + 3.68)) * 0.5, mz);
      group.add(mb, mr);
    }
  }

  // ==========================================================================
  // 3. RIGHT WALL: BRIDAL JEWELRY HOARDING, POTTED PLANT, LOVE & CO. BLADE & VITRINES
  // ==========================================================================
  {
    const wallH = ceilY - fy; // 4.80m
    const wallCy = fy + wallH * 0.5;
    const xBurgSplit = -89.65; // Burgundy chain panel (-83.5..-89.65) | Bridal hoarding (-89.65..-97.60)
    const xHoardEnd = -97.60;  // Luxury jewellery vitrines (-97.60..-108.5)

    // Finished satin cream architectural back wall facing -Z (toward Centre Court) so there is zero raw backside
    addBox(xStart - xEnd, wallH, 0.16, warmCreamBackMat, (xStart + xEnd) * 0.5, wallCy, zR - 0.14);

    // 3A. Foreground Right Glossy Burgundy Panel + Real 3D Draped Metallic Gold Jewellery Chains
    const burgW = xStart - xBurgSplit; // 6.15m
    const burgCx = (xStart + xBurgSplit) * 0.5;
    const burgTex = createBurgundyHoardingTexture(THREE);
    const burgMat = new THREE.MeshStandardMaterial({
      map: burgTex,
      roughness: 0.22,
      metalness: 0.06,
      envMapIntensity: 0.85
    });
    const burgFace = new THREE.Mesh(new THREE.PlaneGeometry(burgW, wallH), burgMat);
    burgFace.position.set(burgCx, wallCy, zR);
    group.add(burgFace);

    // Real 3D sculpted catenary metallic gold jewellery chains draped cleanly across the burgundy foreground panel!
    const chainCurves = [
      // Primary sweeping long gold chain loop visible right behind the potted plant (matching photo!)
      [
        new THREE.Vector3(-89.38, ceilY - 0.08, zR + 0.03),
        new THREE.Vector3(-89.25, fy + 2.75, zR + 0.045),
        new THREE.Vector3(-88.78, fy + 1.55, zR + 0.05),
        new THREE.Vector3(-87.95, fy + 1.65, zR + 0.045),
        new THREE.Vector3(-87.45, fy + 3.10, zR + 0.035),
        new THREE.Vector3(-87.32, ceilY - 0.08, zR + 0.03)
      ],
      // Secondary higher draped gold chain loop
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

    // 3B. Main Glossy Pastel Blush-Pink & Pearl-White Bridal Couple Editorial Hoarding (-97.60..-89.65)
    // PlaneGeometry facing +Z has U=0 at -X (far blush-pink) & U=1 at +X (near bridal couple!) — 100% photo-accurate!
    const hoardW = xBurgSplit - xHoardEnd; // 7.95m
    const hoardCx = (xBurgSplit + xHoardEnd) * 0.5;
    const bridalTex = createBridalHoardingTexture(THREE);
    const bridalMat = new THREE.MeshStandardMaterial({
      map: bridalTex,
      roughness: 0.22,
      metalness: 0.04,
      envMapIntensity: 0.80
    });
    const bridalFace = new THREE.Mesh(new THREE.PlaneGeometry(hoardW, wallH), bridalMat);
    bridalFace.position.set(hoardCx, wallCy, zR);
    group.add(bridalFace);

    // Flush dark-charcoal skirting plinth, slim vertical silver hoarding seam trim & crisp top chrome trim
    addBox(xStart - xHoardEnd, 0.085, 0.03, darkMetalMat, (xStart + xHoardEnd) * 0.5, fy + 0.042, zR + 0.014);
    addBox(xStart - xHoardEnd, 0.055, 0.04, chromeMat, (xStart + xHoardEnd) * 0.5, ceilY - 0.025, zR + 0.018);
    addBox(0.03, wallH, 0.025, chromeMat, xBurgSplit, wallCy, zR + 0.012);
    addBox(0.06, wallH, 0.06, darkMetalMat, xHoardEnd, wallCy, zR + 0.025);

    // 3C. Compact Projecting Matte-Black "LOVE & CO." Blade Sign (cleanly cantilevered off right wall!)
    const bladeX = -97.85;
    const bladeY = fy + 3.80; // 9.80m
    const bladeDepth = 0.78;
    const bladeH = 0.36;
    const loveTex = createLoveAndCoBladeTexture(THREE);
    const loveFaceMat = new THREE.MeshStandardMaterial({
      map: loveTex,
      emissive: '#ffffff',
      emissiveMap: loveTex,
      emissiveIntensity: 1.28,
      roughness: 0.26,
      metalness: 0.12
    });
    // BoxGeometry +X face (index 0) faces camera cleanly!
    const loveBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, bladeH, bladeDepth),
      [loveFaceMat, loveFaceMat, darkMetalMat, darkMetalMat, darkMetalMat, darkMetalMat]
    );
    loveBlade.position.set(bladeX, bladeY, zR + bladeDepth * 0.5 + 0.04);
    group.add(loveBlade);
    // Twin slim steel mounting brackets anchoring blade to right wall
    for (const dy of [-0.11, 0.11]) {
      addBox(0.04, 0.032, 0.08, chromeMat, bladeX, bladeY + dy, zR + 0.03);
    }

    // 3D. Foreground Right Lush Broad-Leafed Potted Floor Plant in Dark Matte Square Planter!
    const plantX = -89.22;
    const plantZ = zR + 0.58; // 14.88 (d = 3.1m from camera — frames bottom-right cleanly, zero lens clip!)
    // Grounded soft dark AO contact shadow disc (y = fy + 0.027, renderOrder = 4)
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

    // Matte charcoal architectural square planter (sits strictly at fy + 0.028 > Reflector 6.022)
    addBox(0.54, 0.52, 0.54, sephoraBlackMat, plantX, fy + 0.028 + 0.26, plantZ);
    addBox(0.58, 0.045, 0.58, darkMetalMat, plantX, fy + 0.555, plantZ);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.92 });
    addBox(0.46, 0.04, 0.46, soilMat, plantX, fy + 0.545, plantZ);

    // Multi-stemmed woody indoor Ficus Elastica branches + 26 glossy sculpted arched broad tropical leaves!
    const stemMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.82 });
    const leafTex = createLeafTexture(THREE);
    const leafMat = new THREE.MeshStandardMaterial({
      map: leafTex,
      transparent: true,
      alphaTest: 0.35,
      roughness: 0.28,
      metalness: 0.04,
      side: THREE.DoubleSide
    });

    // Gently arched organic broad leaf geometry (2x2 subdivided curved plane — lush 3D botanical silhouette!)
    const leafGeo = new THREE.PlaneGeometry(0.28, 0.38, 2, 3);
    const lPos = leafGeo.attributes.position;
    for (let vi = 0; vi < lPos.count; vi++) {
      const lx = lPos.getX(vi);
      const ly = lPos.getY(vi);
      const t = (ly + 0.19) / 0.38; // 0 at base -> 1 at tip
      const archZ = Math.sin(t * Math.PI) * 0.045 - (lx * lx) * 0.65;
      lPos.setZ(vi, archZ);
    }
    leafGeo.computeVertexNormals();
    leafGeo.translate(0, 0.18, 0); // pivot at stem base!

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
      stem.position.set(plantX + st.dx, fy + 0.54 + st.h * 0.5, plantZ + st.dz);
      stem.rotation.set(st.rx, 0, st.rz);
      group.add(stem);
    }

    // Arrange 26 broad glossy leaves arching gracefully outward toward the corridor & camera
    for (let li = 0; li < 26; li++) {
      const tier = li / 26; // 0 (lower) .. 1 (crown)
      const angle = li * 2.39996 + 0.35; // golden-angle phyllotaxis!
      const rad = 0.05 + (1 - tier * 0.55) * 0.18;
      const lx = plantX + Math.cos(angle) * rad;
      const lz = plantZ + Math.sin(angle) * rad + 0.06;
      const ly = fy + 0.62 + tier * 0.58;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const sc = 0.85 + (1 - Math.abs(tier - 0.55)) * 0.42;
      leaf.scale.set(sc, sc, sc);
      leaf.position.set(lx, ly, lz);
      // Pitch outward naturally so broad glossy leaf blades read cleanly toward POV-14!
      leaf.rotation.set(0.55 + (1 - tier) * 0.68, angle, 0.12 * Math.sin(li * 1.7));
      group.add(leaf);
    }

    // 3E. Mid-Far Right Wall Luxury Jewellery Vitrines Beyond Hoarding (x in [-108.5, -97.60])
    const vitSpan = xHoardEnd - xEnd; // 10.90m
    const vitCx = (xHoardEnd + xEnd) * 0.5;
    // Matte-charcoal luxury boutique fascia overhead (y = eaveY..ceilY)
    addBox(vitSpan, ceilY - eaveY, 0.56, sephoraFasciaMat, vitCx, fasciaCy, zR - 0.24);
    // Warm cream-gold illuminated showcase backdrop recessed cleanly 0.44m behind zR
    addBox(vitSpan, eaveY - fy, 0.12, warmVitrineBackMat, vitCx, (fy + eaveY) * 0.5, zR - 0.46);
    // Glowing golden linear showcase LED cornice strip inside vitrines (casts warm amber floor bounce!)
    addBox(vitSpan - 0.4, 0.06, 0.08, warmVitrineLedMat, vitCx, eaveY - 0.14, zR - 0.28);
    // Lower satin-stone jewellery showcase counter plinth + velvet display pedestals
    addBox(vitSpan, 0.96, 0.48, warmCreamBackMat, vitCx, fy + 0.48, zR - 0.24);
    addBox(vitSpan, 0.05, 0.50, goldChainMat, vitCx, fy + 0.97, zR - 0.24);
    const bustGeo = new THREE.ConeGeometry(0.08, 0.26, 8);
    for (let bx = xHoardEnd - 1.1; bx > xEnd + 0.8; bx -= 1.35) {
      const bust = new THREE.Mesh(bustGeo, sephoraBlackMat);
      bust.position.set(bx, fy + 1.13, zR - 0.24);
      group.add(bust);
    }
    // Framed dark-bronze pilasters & clear vitrine glass along zR
    const vitGlass = new THREE.Mesh(new THREE.PlaneGeometry(vitSpan - 0.2, eaveY - fy - 1.05), clearGlassMat);
    vitGlass.position.set(vitCx, fy + 0.98 + (eaveY - fy - 1.02) * 0.5, zR - 0.02);
    group.add(vitGlass);
    for (let vx = xHoardEnd - 2.7; vx > xEnd + 0.4; vx -= 2.7) {
      addBox(0.32, eaveY - fy, 0.56, darkMetalMat, vx, (fy + eaveY) * 0.5, zR - 0.24);
      addBox(0.04, eaveY - fy, 0.04, goldChainMat, vx + 0.16, (fy + eaveY) * 0.5, zR + 0.02);
    }
  }

  // ==========================================================================
  // 4. CENTER-FAR CORRIDOR TERMINUS: BRIGHT MATTE-BLACK "URBAN REVIVO" STOREFRONT
  //    w/ LUMINOUS BOTANICAL-GREEN BACKLIT BACKDROP REFLECTING UPSIDE-DOWN ON MARBLE!
  // ==========================================================================
  {
    const termW = zL - zR; // 6.75m full corridor width
    const termH = ceilY - fy; // 4.80m
    const urEaveY = fy + 3.68; // 9.68m
    const urFasciaH = ceilY - urEaveY; // 1.12m
    const urDepth = 2.65;

    // 4A. Sleek Matte-Black Overhead Fascia Spanning Entire Corridor Terminus w/ Glowing White "URBAN REVIVO"
    const urFasciaTex = createUrbanRevivoFasciaTexture(THREE);
    const urFasciaMat = new THREE.MeshStandardMaterial({
      map: urFasciaTex,
      emissive: '#ffffff',
      emissiveMap: urFasciaTex,
      emissiveIntensity: 1.75, // High brightness for crisp bloom + crystal-clear upside-down marble reflection!
      roughness: 0.24,
      metalness: 0.14
    });
    // BoxGeometry +X face (index 0) faces straight down corridor toward camera (-86)!
    const urFascia = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, urFasciaH, termW + 0.30),
      [urFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat, sephoraFasciaMat]
    );
    urFascia.position.set(xEnd - 0.15, urEaveY + urFasciaH * 0.5, zMid);
    group.add(urFascia);

    // Flanking slim dark-charcoal terminus portal piers
    addBox(0.45, urEaveY - fy, 0.42, sephoraBlackMat, xEnd - 0.18, (fy + urEaveY) * 0.5, zL - 0.20);
    addBox(0.45, urEaveY - fy, 0.95, sephoraBlackMat, xEnd - 0.18, (fy + urEaveY) * 0.5, zR + 0.45);

    // 4B. Deep Recessed URBAN REVIVO Boutique Interior (x in [-111.15, -108.5])
    // Bright white interior ceiling & warm travertine floor pad (fy + 0.028 > Reflector 6.022)
    addBox(urDepth + 0.4, 0.08, termW + 0.2, sephoraCeilWhiteMat, xEnd - urDepth * 0.5, urEaveY - 0.04, zMid);
    addBox(urDepth, 0.012, termW, warmCreamBackMat, xEnd - urDepth * 0.5, fy + 0.028, zMid);
    // Solid enclosed side walls inside Urban Revivo
    addBox(urDepth, urEaveY - fy, 0.16, warmVitrineBackMat, xEnd - urDepth * 0.5, (fy + urEaveY) * 0.5, zL - 0.08);
    addBox(urDepth, urEaveY - fy, 0.16, sephoraFasciaMat, xEnd - urDepth * 0.5, (fy + urEaveY) * 0.5, zR + 0.08);

    // Left Third of Urban Revivo Interior (z = 18.2..20.8): Bright Sunlit Cream Boutique Portal & Glowing Lightbox
    const urWarmPortalMat = new THREE.MeshStandardMaterial({
      color: '#fdf3dc',
      emissive: '#ffe9be',
      emissiveIntensity: 0.92,
      roughness: 0.36
    });
    const urLeftBack = new THREE.Mesh(new THREE.PlaneGeometry(2.65, urEaveY - fy), urWarmPortalMat);
    urLeftBack.rotation.set(0, Math.PI * 0.5, 0);
    urLeftBack.position.set(xEnd - urDepth + 0.08, (fy + urEaveY) * 0.5, 19.50);
    group.add(urLeftBack);
    // Glowing recessed vertical cream/cool display panel inside left boutique bay
    const urLeftGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 2.15), trofferGlowMat);
    urLeftGlow.rotation.set(0, Math.PI * 0.5, 0);
    urLeftGlow.position.set(xEnd - urDepth + 0.14, fy + 1.85, 19.35);
    group.add(urLeftGlow);

    // Center-Right Hero Feature (z = 15.25..18.25): LUMINOUS BOTANICAL-GREEN BACKLIT BACKDROP WALL!
    const urGreenTex = createUrbanRevivoGreenWallTexture(THREE);
    const urGreenMat = new THREE.MeshStandardMaterial({
      map: urGreenTex,
      emissive: '#b4f244',
      emissiveMap: urGreenTex,
      emissiveIntensity: 1.48, // Vivid backlit glow reflecting brightly upside-down on corridor marble!
      roughness: 0.24,
      metalness: 0.04
    });
    const urGreenWall = new THREE.Mesh(new THREE.PlaneGeometry(3.05, urEaveY - fy), urGreenMat);
    urGreenWall.rotation.set(0, Math.PI * 0.5, 0);
    urGreenWall.position.set(xEnd - urDepth + 0.06, (fy + urEaveY) * 0.5, 16.75);
    group.add(urGreenWall);

    // Sculptural minimalist cream runway display pedestals & apparel rack silhouettes in front of the green glow!
    const pedGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.95, 12);
    const torsoGeo = new THREE.CylinderGeometry(0.14, 0.11, 0.72, 10);
    const headGeo = new THREE.SphereGeometry(0.095, 10, 8);
    const runwayWhiteMat = new THREE.MeshStandardMaterial({ color: '#f5f2ec', roughness: 0.32 });
    for (const [pz, hScale] of [[17.35, 1.0], [16.35, 0.88]]) {
      const ped = new THREE.Mesh(pedGeo, runwayWhiteMat);
      ped.position.set(xEnd - 1.35, fy + 0.48, pz);
      const torso = new THREE.Mesh(torsoGeo, sephoraWhiteMat);
      torso.scale.set(1, hScale, 0.75);
      torso.position.set(xEnd - 1.35, fy + 1.32, pz);
      const hd = new THREE.Mesh(headGeo, runwayWhiteMat);
      hd.position.set(xEnd - 1.35, fy + 1.82, pz);
      group.add(ped, torso, hd);
    }

    // Crisp dark espresso-charcoal right-end return backing inside Urban Revivo (z = 14.3..15.25)
    addBox(0.25, urEaveY - fy, 1.15, sephoraFasciaMat, xEnd - urDepth + 0.12, (fy + urEaveY) * 0.5, 14.85);

    // Overhead luminous LED light bar just inside Urban Revivo portal header (amplifies crisp floor sheen!)
    addBox(0.18, 0.06, termW - 1.2, trofferGlowMat, xEnd - 0.55, urEaveY - 0.08, zMid);
  }

  // ==========================================================================
  // 5. CALIBRATED WARM/COOL RETAIL BOUNCE ACCENT LIGHTING (2 lightweight non-shadow PointLights)
  // ==========================================================================
  {
    const sephoraBounce = new THREE.PointLight('#fff4e4', 2.6, 11, 2);
    sephoraBounce.position.set(-92.6, fy + 2.55, zL + 0.45);
    sephoraBounce.castShadow = false;
    group.add(sephoraBounce);

    const corridorWarmGlow = new THREE.PointLight('#ffe8c4', 3.0, 15, 2);
    corridorWarmGlow.position.set(-103.5, fy + 2.85, zMid);
    corridorWarmGlow.castShadow = false;
    group.add(corridorWarmGlow);
  }

  return { group };
}
