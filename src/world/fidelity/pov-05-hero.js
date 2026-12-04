// ============================================================================
// POV-05 HERO MODULE — 1 Utama E Ground Floor Open-Air Giant Chess Courtyard
// Phase-4 AAA Convergence Polish calibrated to locked cam (-145.0, 3.2, yaw 2.433, pitch -0.08)
// Strictly additive: preserves Stage-A open sky lightwell, concrete deck & expanded
// 6.72m Staunton chessboard/pieces without duplicating any chess piece or board tile.
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  return tex;
}

// ----------------------------------------------------------------------------
// 1. PROCEDURAL HIGH-RES ARCHITECTURAL TEXTURES (Canvas2D, willReadFrequently)
// ----------------------------------------------------------------------------

function createCourtyardConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    1024,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, '#c8c6c0');
      grad.addColorStop(0.5, '#bfbdb7');
      grad.addColorStop(1.0, '#c6c4be');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Large cast-in-place architectural concrete bays (4x4 grid)
      const step = w / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const tone = 188 + ((r * 7 + c * 13) % 7) * 2;
          ctx.fillStyle = `rgb(${tone}, ${tone - 1}, ${tone - 4})`;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);

          const rg = ctx.createRadialGradient(
            c * step + step * (0.35 + ((r + c) % 3) * 0.14),
            r * step + step * (0.38 + ((r * 2 + c) % 3) * 0.12),
            12,
            c * step + step * 0.5,
            r * step + step * 0.5,
            step * 0.65
          );
          rg.addColorStop(0, 'rgba(246, 245, 241, 0.12)');
          rg.addColorStop(1, 'rgba(104, 102, 96, 0.09)');
          ctx.fillStyle = rg;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);
        }
      }

      // Crisp recessed expansion joints
      ctx.strokeStyle = 'rgba(112, 110, 104, 0.54)';
      ctx.lineWidth = 3;
      for (let k = 0; k <= w; k += step) {
        ctx.beginPath();
        ctx.moveTo(k, 0);
        ctx.lineTo(k, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, k);
        ctx.lineTo(w, k);
        ctx.stroke();
      }

      // Fine mineral aggregate micro-speckle
      for (let i = 0; i < 4200; i++) {
        const sx = (i * 197 + (i % 19) * 37) % w;
        const sy = (i * 313 + (i % 23) * 53) % h;
        const dark = i % 3 !== 0;
        ctx.fillStyle = dark ? 'rgba(82, 80, 76, 0.13)' : 'rgba(248, 247, 242, 0.15)';
        ctx.fillRect(sx, sy, (i % 2) + 1, (i % 2) + 1);
      }
    },
    3,
    3
  );
}

function createCurbConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      // Exposed-aggregate speckled outdoor weathered concrete curb
      ctx.fillStyle = '#a4a6a1';
      ctx.fillRect(0, 0, w, h);

      for (let x = 0; x < w; x += 6) {
        const alpha = 0.03 + ((x * 29) % 10) * 0.008;
        ctx.fillStyle = x % 12 === 0 ? `rgba(68,70,66,${alpha})` : `rgba(228,230,226,${alpha})`;
        ctx.fillRect(x, 0, 4, h);
      }

      for (let i = 0; i < 6200; i++) {
        const px = (i * 131 + (i % 17) * 23) % w;
        const py = (i * 257 + (i % 29) * 19) % h;
        const r = 1 + (i % 3);
        const pick = i % 5;
        ctx.fillStyle =
          pick === 0
            ? 'rgba(54, 56, 54, 0.36)'
            : pick === 1
              ? 'rgba(234, 234, 228, 0.36)'
              : pick === 2
                ? 'rgba(116, 118, 112, 0.28)'
                : 'rgba(82, 84, 80, 0.24)';
        ctx.fillRect(px, py, r, r);
      }

      ctx.strokeStyle = 'rgba(64, 66, 63, 0.44)';
      ctx.lineWidth = 2;
      for (let y = 128; y < h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    },
    4,
    1
  );
}

function createWhitePierTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0.0, '#d8dad5');
      g.addColorStop(0.14, '#e9ebe7');
      g.addColorStop(0.86, '#e6e8e4');
      g.addColorStop(1.0, '#d2d5d0');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(146, 150, 146, 0.34)';
      ctx.lineWidth = 2;
      for (let y = 128; y < h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      for (let i = 0; i < 1600; i++) {
        const px = (i * 173) % w;
        const py = (i * 293) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(126, 130, 126, 0.06)' : 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    1,
    2
  );
}

// Crisp architectural poured-concrete formwork + soft baked AO gradient for stairwell upper header & side walls
function createArchitecturalConcreteHeaderTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.0, '#cfd2ce');  // bright sky-lit upper courtyard parapet
    base.addColorStop(0.45, '#bfc2be'); // clean cool-neutral architectural concrete
    base.addColorStop(0.82, '#aeb2ae'); // subtle soft soffit shadow approach
    base.addColorStop(1.0, '#8d918d');  // crisp underside chamfer AO lip
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle poured-concrete formwork panels (4 columns x 2 rows)
    const cw = w / 4;
    const rh = h / 2;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const delta = ((r * 3 + c * 5) % 4) * 3 - 4;
        ctx.fillStyle = delta >= 0 ? `rgba(255,255,255,${delta * 0.012})` : `rgba(30,34,36,${-delta * 0.012})`;
        ctx.fillRect(c * cw + 3, r * rh + 3, cw - 6, rh - 6);

        // Subtle concrete form tie-cone dimples inside each panel
        for (const [tx, ty] of [
          [c * cw + cw * 0.22, r * rh + rh * 0.28],
          [c * cw + cw * 0.78, r * rh + rh * 0.28],
          [c * cw + cw * 0.22, r * rh + rh * 0.72],
          [c * cw + cw * 0.78, r * rh + rh * 0.72]
        ]) {
          ctx.fillStyle = 'rgba(72, 76, 74, 0.34)';
          ctx.beginPath();
          ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(240, 242, 240, 0.28)';
          ctx.beginPath();
          ctx.arc(tx - 1, ty - 1, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Recessed architectural concrete reveal grooves
    ctx.strokeStyle = 'rgba(74, 78, 76, 0.42)';
    ctx.lineWidth = 3;
    for (let x = cw; x < w; x += cw) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, rh);
    ctx.lineTo(w, rh);
    ctx.stroke();

    // Soft side-pier ambient occlusion shading along left & right edges
    const aoL = ctx.createLinearGradient(0, 0, w * 0.14, 0);
    aoL.addColorStop(0.0, 'rgba(38, 42, 44, 0.36)');
    aoL.addColorStop(1.0, 'rgba(38, 42, 44, 0.0)');
    ctx.fillStyle = aoL;
    ctx.fillRect(0, 0, w * 0.14, h);

    const aoR = ctx.createLinearGradient(w, 0, w * 0.86, 0);
    aoR.addColorStop(0.0, 'rgba(38, 42, 44, 0.36)');
    aoR.addColorStop(1.0, 'rgba(38, 42, 44, 0.0)');
    ctx.fillStyle = aoR;
    ctx.fillRect(w * 0.86, 0, w * 0.14, h);

    // Fine concrete speckle
    for (let i = 0; i < 2800; i++) {
      const px = (i * 211) % w;
      const py = (i * 337) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(64, 68, 66, 0.08)' : 'rgba(248, 250, 248, 0.09)';
      ctx.fillRect(px, py, 2, 2);
    }
  });
}

// High-res shaded concrete stair tread texture with natural central traffic wear & side AO
function createStairTreadTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#727572');
    g.addColorStop(0.22, '#929591');
    g.addColorStop(0.84, '#888b87');
    g.addColorStop(1.0, '#5a5d5b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed anti-slip micro-grooves near front nose
    ctx.fillStyle = 'rgba(34, 37, 40, 0.42)';
    ctx.fillRect(0, h * 0.78, w, 5);
    ctx.fillRect(0, h * 0.87, w, 5);

    // Side-wall ambient occlusion darkening on left & right tread ends
    const aoL = ctx.createLinearGradient(0, 0, w * 0.16, 0);
    aoL.addColorStop(0, 'rgba(26, 28, 30, 0.48)');
    aoL.addColorStop(1, 'rgba(26, 28, 30, 0)');
    ctx.fillStyle = aoL;
    ctx.fillRect(0, 0, w * 0.16, h);

    const aoR = ctx.createLinearGradient(w, 0, w * 0.84, 0);
    aoR.addColorStop(0, 'rgba(26, 28, 30, 0.44)');
    aoR.addColorStop(1, 'rgba(26, 28, 30, 0)');
    ctx.fillStyle = aoR;
    ctx.fillRect(w * 0.84, 0, w * 0.16, h);

    for (let i = 0; i < 900; i++) {
      const px = (i * 157) % w;
      const py = (i * 73) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(50,52,50,0.12)' : 'rgba(230,232,228,0.10)';
      ctx.fillRect(px, py, 2, 2);
    }
  });
}

function createTaiErCladdingTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#121417';
      ctx.fillRect(0, 0, w, h);

      const cols = 4;
      const cw = w / cols;
      for (let c = 0; c < cols; c++) {
        const tone = 16 + (c % 2) * 3;
        ctx.fillStyle = `rgb(${tone}, ${tone + 1}, ${tone + 3})`;
        ctx.fillRect(c * cw + 2, 0, cw - 4, h);
        ctx.fillStyle = '#08090b';
        ctx.fillRect(c * cw, 0, 2, h);
      }
      ctx.fillStyle = 'rgba(6, 7, 9, 0.72)';
      for (let y = 128; y < h; y += 128) {
        ctx.fillRect(0, y, w, 2);
      }
      for (let i = 0; i < 1200; i++) {
        const px = (i * 191) % w;
        const py = (i * 277) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    2,
    2
  );
}

// Warm-lit Tai Er Restaurant Interior Vista visible below the iconic matte-black signage
function createTaiErDiningInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    // Rich warm amber-lit modern Sichuan restaurant dining room background
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#1e1914');
    bg.addColorStop(0.28, '#36291c');
    bg.addColorStop(0.68, '#4a3622');
    bg.addColorStop(1.0, '#29211a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Warm vertical timber slatted accent paneling along back dining wall
    for (let x = 18; x < w; x += 26) {
      const shade = 52 + ((x * 7) % 18);
      ctx.fillStyle = `rgba(${shade + 28}, ${shade + 8}, ${shade - 12}, 0.52)`;
      ctx.fillRect(x, h * 0.14, 15, h * 0.62);
    }

    // Soft warm amber wall-wash pools under hanging lanterns (gives inviting restaurant depth!)
    for (const lx of [w * 0.18, w * 0.40, w * 0.62, w * 0.84]) {
      const glow = ctx.createRadialGradient(lx, h * 0.34, 12, lx, h * 0.44, 195);
      glow.addColorStop(0.0, 'rgba(255, 214, 134, 0.72)');
      glow.addColorStop(0.45, 'rgba(242, 168, 72, 0.32)');
      glow.addColorStop(1.0, 'rgba(42, 30, 18, 0.0)');
      ctx.fillStyle = glow;
      ctx.fillRect(lx - 210, 0, 420, h * 0.92);

      // Suspended dark-bronze pendant cord & warm glowing lantern shade
      ctx.strokeStyle = '#181410';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx, h * 0.25);
      ctx.stroke();

      ctx.fillStyle = '#241e18';
      ctx.fillRect(lx - 22, h * 0.24, 44, 18);
      ctx.fillStyle = '#ffe5a8';
      ctx.beginPath();
      ctx.ellipse(lx, h * 0.30, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Framed illuminated Tai Er graphic wall artwork & warm shelving alcoves in center-left & center-right
    for (const [ax, ay, aw, ah] of [
      [w * 0.24, h * 0.32, 118, 124],
      [w * 0.66, h * 0.32, 134, 124]
    ]) {
      ctx.fillStyle = '#15120f';
      ctx.fillRect(ax - 6, ay - 6, aw + 12, ah + 12);
      const pg = ctx.createLinearGradient(ax, ay, ax, ay + ah);
      pg.addColorStop(0, '#f4e6c8');
      pg.addColorStop(1, '#d8c29a');
      ctx.fillStyle = pg;
      ctx.fillRect(ax, ay, aw, ah);
      // Stylized ink-brush strokes inside framed art
      ctx.strokeStyle = '#24201c';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(ax + 24, ay + 38);
      ctx.quadraticCurveTo(ax + aw * 0.5, ay + 24, ax + aw - 22, ay + 44);
      ctx.moveTo(ax + 32, ay + 74);
      ctx.lineTo(ax + aw - 28, ay + 70);
      ctx.stroke();
      ctx.fillStyle = '#c83428';
      ctx.fillRect(ax + aw - 32, ay + ah - 32, 14, 14);
    }

    // Perspective dark-walnut dining tables & softly shaded curved leather banquette booths (foreground dining depth)
    const fillRoundedRect = (x, y, rw, rh, rad) => {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + rw - rad, y);
      ctx.quadraticCurveTo(x + rw, y, x + rw, y + rad);
      ctx.lineTo(x + rw, y + rh - rad);
      ctx.quadraticCurveTo(x + rw, y + rh, x + rw - rad, y + rh);
      ctx.lineTo(x + rad, y + rh);
      ctx.quadraticCurveTo(x, y + rh, x, y + rh - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
      ctx.fill();
    };
    ctx.fillStyle = '#201812';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    for (const bx of [w * 0.16, w * 0.42, w * 0.68, w * 0.88]) {
      // Soft dark-tan padded chair silhouettes & tabletop sheen
      ctx.fillStyle = '#6c5138';
      fillRoundedRect(bx - 76, h * 0.58, 42, 74, 10);
      fillRoundedRect(bx + 34, h * 0.58, 42, 74, 10);

      // Warm-lit tabletop surface with subtle tableware highlights
      ctx.fillStyle = '#8b6844';
      ctx.fillRect(bx - 52, h * 0.67, 104, 14);
      ctx.fillStyle = 'rgba(255, 240, 210, 0.55)';
      ctx.fillRect(bx - 30, h * 0.64, 18, 6);
      ctx.fillRect(bx + 12, h * 0.64, 18, 6);
      ctx.fillStyle = '#2a2018';
      ctx.fillRect(bx - 8, h * 0.70, 16, 82);
    }

    // Dark anodized storefront window mullions framing the dining bay
    ctx.fillStyle = 'rgba(14, 16, 18, 0.88)';
    for (const mx of [0, w * 0.33, w * 0.66, w - 12]) {
      ctx.fillRect(mx, 0, 12, h);
    }
    ctx.fillRect(0, 0, w, 16);

    // Subtle soft diagonal window glass specular reflection
    const refl = ctx.createLinearGradient(0, 0, w * 0.6, h);
    refl.addColorStop(0.0, 'rgba(210, 232, 246, 0.0)');
    refl.addColorStop(0.45, 'rgba(210, 232, 246, 0.08)');
    refl.addColorStop(0.55, 'rgba(210, 232, 246, 0.0)');
    ctx.fillStyle = refl;
    ctx.fillRect(0, 0, w, h);
  });
}

// Hand-crafted vector calligraphy for "太二 / SICHUAN CUISINE / TAI ER"
function drawTaiErSignCanvas(ctx, w, h, isEmissive) {
  ctx.fillStyle = isEmissive ? '#000000' : '#0f1114';
  ctx.fillRect(0, 0, w, h);

  if (!isEmissive) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    const whiteHalo = ctx.createRadialGradient(w * 0.5, h * 0.30, 30, w * 0.5, h * 0.30, w * 0.44);
    whiteHalo.addColorStop(0.0, 'rgba(255, 253, 245, 0.18)');
    whiteHalo.addColorStop(1.0, 'rgba(15, 17, 20, 0.0)');
    ctx.fillStyle = whiteHalo;
    ctx.fillRect(0, 0, w, h * 0.65);

    const goldHalo = ctx.createRadialGradient(w * 0.5, h * 0.59, 12, w * 0.5, h * 0.59, w * 0.40);
    goldHalo.addColorStop(0.0, 'rgba(251, 191, 36, 0.22)');
    goldHalo.addColorStop(1.0, 'rgba(15, 17, 20, 0.0)');
    ctx.fillStyle = goldHalo;
    ctx.fillRect(0, h * 0.42, w, h * 0.34);
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // --- ROW 1: "太" (left) and "二" (right) ---
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ffffff';
  ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.90)' : 'rgba(255, 255, 255, 0.68)';
  ctx.shadowBlur = isEmissive ? 24 : 16;

  // "太"
  ctx.beginPath();
  ctx.moveTo(155, 186);
  ctx.quadraticCurveTo(315, 174, 468, 178);
  ctx.lineTo(474, 218);
  ctx.quadraticCurveTo(315, 214, 152, 224);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(294, 68);
  ctx.lineTo(346, 74);
  ctx.quadraticCurveTo(340, 210, 276, 304);
  ctx.quadraticCurveTo(222, 372, 148, 396);
  ctx.lineTo(130, 364);
  ctx.quadraticCurveTo(206, 326, 256, 252);
  ctx.quadraticCurveTo(294, 188, 294, 68);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(324, 198);
  ctx.lineTo(366, 196);
  ctx.quadraticCurveTo(404, 286, 488, 356);
  ctx.lineTo(458, 396);
  ctx.quadraticCurveTo(368, 332, 318, 222);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(298, 312);
  ctx.quadraticCurveTo(334, 336, 354, 382);
  ctx.lineTo(316, 404);
  ctx.quadraticCurveTo(292, 362, 274, 334);
  ctx.closePath();
  ctx.fill();

  // "二"
  ctx.beginPath();
  ctx.moveTo(576, 144);
  ctx.quadraticCurveTo(706, 134, 838, 140);
  ctx.lineTo(844, 188);
  ctx.quadraticCurveTo(706, 182, 572, 192);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(532, 326);
  ctx.quadraticCurveTo(712, 312, 888, 320);
  ctx.lineTo(896, 376);
  ctx.quadraticCurveTo(712, 368, 526, 380);
  ctx.closePath();
  ctx.fill();

  // --- ROW 2: "SICHUAN CUISINE" ---
  ctx.fillStyle = '#ffd22b';
  ctx.shadowColor = isEmissive ? 'rgba(255, 204, 32, 0.94)' : 'rgba(255, 196, 24, 0.74)';
  ctx.shadowBlur = isEmissive ? 20 : 12;
  ctx.font = '900 58px "Arial Black", "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const midText = 'SICHUAN CUISINE';
  const midSpan = 710;
  const midStartX = w * 0.5 - midSpan * 0.5;
  const midStep = midSpan / (midText.length - 1);
  for (let i = 0; i < midText.length; i++) {
    ctx.fillText(midText[i], midStartX + i * midStep, 466);
  }

  // --- ROW 3: "TAI ER" ---
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.74)';
  ctx.shadowBlur = isEmissive ? 24 : 16;
  ctx.font = '900 162px "Arial Black", "Impact", "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const botChars = ['T', 'A', 'I', 'E', 'R'];
  const botXs = [194, 336, 444, 594, 756];
  for (let i = 0; i < botChars.length; i++) {
    ctx.fillText(botChars[i], botXs[i], 612);
  }

  ctx.restore();
}

// Bright, airy sky-lit open multi-level lower-floor lightwell drop seen through left tempered glass
function createLightwellChasmTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (ctx, w, h) => {
    // U = 0 (at our courtyard concrete curb drop) -> U = 1 (across open void toward opposite LG atrium wall)
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#626b73');  // narrow shadow lip immediately beneath our concrete slab curb
    base.addColorStop(0.07, '#9aa5ae'); // vertical precast concrete slab edge dropping downward
    base.addColorStop(0.13, '#dde8f0'); // bright sky-lit open atrium air & sunlit pale precast void wall
    base.addColorStop(0.44, '#edf4f9'); // luminous tropical daylight pouring down into LG lightwell
    base.addColorStop(0.50, '#727c86'); // crisp lower-level LG balcony slab fascia edge far below
    base.addColorStop(0.54, '#363d45'); // slim recessed shadow slot under LG balcony handrail
    base.addColorStop(0.60, '#dce6ee'); // sunlit pale-grey lower-level LG concourse floor 6m below
    base.addColorStop(0.86, '#eef4f8'); // bright lower-level terrazzo daylight bounce
    base.addColorStop(1.0, '#d5e0e8');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp lower-level architectural terrazzo floor grid & dark accent inlay bands visible below
    ctx.fillStyle = 'rgba(34, 42, 52, 0.24)';
    for (let y = 0; y < h; y += 112) {
      ctx.fillRect(w * 0.62, y, w * 0.16, 54);
      ctx.fillRect(w * 0.78, y + 56, w * 0.16, 54);
    }

    // Crisp gleaming stainless lower-level atrium railing & glass-balustrade reflection line across void
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.49, 0);
    ctx.lineTo(w * 0.49, h);
    ctx.stroke();

    // Subtle lower-level vertical structural pilaster rhythm along the bright atrium drop wall
    ctx.strokeStyle = 'rgba(130, 146, 160, 0.34)';
    ctx.lineWidth = 4;
    for (let y = 64; y < h; y += 148) {
      ctx.beginPath();
      ctx.moveTo(w * 0.13, y);
      ctx.lineTo(w * 0.48, y);
      ctx.stroke();
    }

    // Soft bright skylight bounce gradient along the void length
    const light = ctx.createLinearGradient(0, 0, 0, h);
    light.addColorStop(0.0, 'rgba(240, 249, 255, 0.22)');
    light.addColorStop(0.65, 'rgba(255, 255, 255, 0.08)');
    light.addColorStop(1.0, 'rgba(42, 52, 62, 0.14)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
  });
}

function createRightExteriorVistaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#c2dff4');
    sky.addColorStop(0.32, '#e2f0fa');
    sky.addColorStop(0.62, '#f2f7fb');
    sky.addColorStop(0.84, '#d8e4dc');
    sky.addColorStop(1.0, '#b9c7bf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    for (const [cx, cy, rx, ry] of [
      [180, 96, 170, 48],
      [490, 74, 210, 56],
      [810, 112, 185, 50],
      [340, 165, 160, 40],
      [700, 178, 175, 42]
    ]) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 16; i++) {
      const bx = i * 66 + 12;
      const bw = 26 + (i % 3) * 10;
      const bh = 210 + (i % 4) * 58;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(218, 226, 232, 0.62)' : 'rgba(186, 200, 212, 0.50)';
      ctx.fillRect(bx, h - bh, bw, bh);
      ctx.fillStyle = 'rgba(130, 152, 172, 0.30)';
      for (let fy = h - bh + 24; fy < h - 30; fy += 38) {
        ctx.fillRect(bx + 3, fy, bw - 6, 14);
      }
    }

    const foliageClusters = [
      [760, 320, 118, '#387d56', 0.68],
      [865, 290, 134, '#2f6e4b', 0.72],
      [955, 340, 128, '#418c60', 0.66],
      [645, 380, 96, '#4b9268', 0.52],
      [190, 410, 92, '#4d8a64', 0.44],
      [380, 420, 88, '#3f7c58', 0.40]
    ];
    for (const [fx, fy, fr, col, alpha] of foliageClusters) {
      ctx.save();
      ctx.globalAlpha = alpha;
      const fg = ctx.createRadialGradient(fx - fr * 0.2, fy - fr * 0.25, fr * 0.1, fx, fy, fr);
      fg.addColorStop(0, '#6db686');
      fg.addColorStop(0.55, col);
      fg.addColorStop(1, 'rgba(34, 78, 54, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let x = 36; x < w; x += 72) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
      ctx.fillRect(x, 0, 5, h);
      ctx.fillStyle = 'rgba(92, 112, 128, 0.16)';
      ctx.fillRect(x + 5, 0, 4, h);
    }
  });
}

function createPassagewayDepthTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#1f2226');
    bg.addColorStop(0.35, '#2b2e33');
    bg.addColorStop(0.72, '#3a3d42');
    bg.addColorStop(1.0, '#5a5c5a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#181a1d';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w * 0.80, h * 0.26);
    ctx.lineTo(w * 0.20, h * 0.26);
    ctx.closePath();
    ctx.fill();

    for (const [lx, ly, lw, lh, a] of [
      [w * 0.34, h * 0.16, w * 0.32, 8, 0.45],
      [w * 0.39, h * 0.22, w * 0.22, 6, 0.36],
      [w * 0.43, h * 0.27, w * 0.14, 5, 0.30]
    ]) {
      ctx.fillStyle = `rgba(255, 246, 224, ${a})`;
      ctx.fillRect(lx, ly, lw, lh);
    }

    const portalX = w * 0.26;
    const portalY = h * 0.28;
    const portalW = w * 0.48;
    const portalH = h * 0.56;
    const glow = ctx.createLinearGradient(portalX, portalY, portalX, portalY + portalH);
    glow.addColorStop(0.0, '#6a727a');
    glow.addColorStop(0.5, '#8c949b');
    glow.addColorStop(1.0, '#50555c');
    ctx.fillStyle = glow;
    ctx.fillRect(portalX, portalY, portalW, portalH);

    ctx.strokeStyle = '#181a1e';
    ctx.lineWidth = 6;
    ctx.strokeRect(portalX, portalY, portalW, portalH);
    for (const frac of [0.25, 0.5, 0.75]) {
      ctx.beginPath();
      ctx.moveTo(portalX + portalW * frac, portalY);
      ctx.lineTo(portalX + portalW * frac, portalY + portalH);
      ctx.stroke();
    }
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(portalX, portalY + portalH * 0.24);
    ctx.lineTo(portalX + portalW, portalY + portalH * 0.24);
    ctx.stroke();

    ctx.fillStyle = '#c4cbd4';
    ctx.fillRect(portalX + portalW * 0.44, portalY + portalH * 0.54, 5, 42);
    ctx.fillRect(portalX + portalW * 0.54, portalY + portalH * 0.54, 5, 42);

    const fl = ctx.createLinearGradient(0, h * 0.84, 0, h);
    fl.addColorStop(0.0, '#4d5052');
    fl.addColorStop(1.0, '#727472');
    ctx.fillStyle = fl;
    ctx.fillRect(0, h * 0.84, w, h * 0.16);

    const aoL = ctx.createLinearGradient(0, 0, w * 0.24, 0);
    aoL.addColorStop(0, 'rgba(10, 12, 14, 0.72)');
    aoL.addColorStop(1, 'rgba(10, 12, 14, 0)');
    ctx.fillStyle = aoL;
    ctx.fillRect(0, 0, w * 0.24, h);

    const aoR = ctx.createLinearGradient(w, 0, w * 0.76, 0);
    aoR.addColorStop(0, 'rgba(10, 12, 14, 0.72)');
    aoR.addColorStop(1, 'rgba(10, 12, 14, 0)');
    ctx.fillStyle = aoR;
    ctx.fillRect(w * 0.76, 0, w * 0.24, h);
  });
}

function createLinearAOTexture(THREE) {
  return makeCanvasTexture(THREE, 64, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0.0, 'rgba(14, 18, 22, 0.0)');
    g.addColorStop(0.5, 'rgba(14, 18, 22, 0.46)');
    g.addColorStop(1.0, 'rgba(14, 18, 22, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

// Soft feathered directional tropical skylight shadow ellipse (grounds Staunton pieces & curbs!)
function createSoftOvalShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 128, (ctx, w, h) => {
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0.0, 'rgba(16, 20, 26, 0.48)');
    rg.addColorStop(0.55, 'rgba(16, 20, 26, 0.22)');
    rg.addColorStop(1.0, 'rgba(16, 20, 26, 0.0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
}

// Soft dappled skylight strut cast-shadow bands falling across the right courtyard concrete floor
function createSkylightStrutShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Soft diffuse skylight falloff away from right wall (U=0 at right wall -> U=1 inward)
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, 'rgba(20, 26, 34, 0.24)');
    base.addColorStop(0.55, 'rgba(20, 26, 34, 0.09)');
    base.addColorStop(1.0, 'rgba(20, 26, 34, 0.0)');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft diagonal strut & picket cast shadow streaks from high afternoon tropical sun
    for (let y = -128; y < h + 128; y += 64) {
      const sg = ctx.createLinearGradient(0, y, w * 0.85, y + 48);
      sg.addColorStop(0.0, 'rgba(16, 22, 30, 0.16)');
      sg.addColorStop(0.7, 'rgba(16, 22, 30, 0.06)');
      sg.addColorStop(1.0, 'rgba(16, 22, 30, 0.0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w * 0.85, y + 44);
      ctx.lineTo(w * 0.85, y + 66);
      ctx.lineTo(0, y + 20);
      ctx.closePath();
      ctx.fill();
    }
  });
}

// ----------------------------------------------------------------------------
// 2. MAIN MODULE EXPORT — build(ctx)
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const root = new THREE.Group();
  root.name = 'POV05_GiantChessCourtyard_Hero';
  group.add(root);

  const yGF = FLOORS[1]?.y ?? 6.0;

  // Locked POV-05 camera basis: (-145.0, 3.2), yaw = 2.433 rad
  const CAM_X = -145.0;
  const CAM_Z = 3.2;
  const CAM_YAW = 2.433;
  const Fx = -Math.sin(CAM_YAW);
  const Fz = -Math.cos(CAM_YAW);
  const Rx = Math.cos(CAM_YAW);
  const Rz = -Math.sin(CAM_YAW);

  function frToXZ(f, r) {
    return [CAM_X + f * Fx + r * Rx, CAM_Z + f * Fz + r * Rz];
  }

  function placeMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) {
      m.rotation.set(rx, ry, rz);
    }
    if (renderOrder !== 0) {
      m.renderOrder = renderOrder;
    }
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial transmission>0!) ----
  const concreteDeckMat = new THREE.MeshStandardMaterial({
    map: createCourtyardConcreteTexture(THREE),
    color: '#d4d3ce',
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const curbConcreteMat = new THREE.MeshStandardMaterial({
    map: createCurbConcreteTexture(THREE),
    color: '#bebfb9',
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const whitePierMat = new THREE.MeshStandardMaterial({
    map: createWhitePierTexture(THREE),
    color: '#f2f3f0',
    roughness: 0.68,
    metalness: 0.03,
    envMapIntensity: 0.28
  });

  const archHeaderConcreteMat = new THREE.MeshStandardMaterial({
    map: createArchitecturalConcreteHeaderTexture(THREE),
    color: '#e8eae6',
    roughness: 0.78,
    metalness: 0.03,
    envMapIntensity: 0.22
  });

  const shadedConcreteMat = new THREE.MeshStandardMaterial({
    color: '#959894',
    roughness: 0.84,
    metalness: 0.02,
    envMapIntensity: 0.18
  });

  const stairTreadMat = new THREE.MeshStandardMaterial({
    map: createStairTreadTexture(THREE),
    color: '#d8dad6',
    roughness: 0.84,
    metalness: 0.03,
    envMapIntensity: 0.16
  });

  const stairRiserMat = new THREE.MeshStandardMaterial({
    color: '#636664',
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.12
  });

  const stairNosingMat = new THREE.MeshStandardMaterial({
    color: '#282b30',
    roughness: 0.54,
    metalness: 0.36
  });

  const darkSkirtMat = new THREE.MeshStandardMaterial({
    color: '#22252a',
    roughness: 0.52,
    metalness: 0.34
  });

  const brushedStainlessMat = new THREE.MeshStandardMaterial({
    color: '#d6dee6',
    roughness: 0.21,
    metalness: 0.88,
    envMapIntensity: 0.96
  });

  const darkSteelBeamMat = new THREE.MeshStandardMaterial({
    color: '#29303a',
    roughness: 0.34,
    metalness: 0.78,
    envMapIntensity: 0.72
  });

  const steelFlangeMat = new THREE.MeshStandardMaterial({
    color: '#55606e',
    roughness: 0.27,
    metalness: 0.85,
    envMapIntensity: 0.88
  });

  const silverLouverMat = new THREE.MeshStandardMaterial({
    color: '#bac5d0',
    roughness: 0.30,
    metalness: 0.76,
    envMapIntensity: 0.78
  });

  const brightSpineMat = new THREE.MeshStandardMaterial({
    color: '#e0e6ee',
    roughness: 0.23,
    metalness: 0.85,
    envMapIntensity: 0.94
  });

  const clearTemperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#d4e8ee',
    transparent: true,
    opacity: 0.18, // Crystal-clear so bright lower-level lightwell chasm reads unmistakably!
    roughness: 0.06,
    metalness: 0.24,
    envMapIntensity: 0.96,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#cde2f0',
    transparent: true,
    opacity: 0.19,
    roughness: 0.08,
    metalness: 0.24,
    envMapIntensity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const taiErBlackMat = new THREE.MeshStandardMaterial({
    map: createTaiErCladdingTexture(THREE),
    color: '#ffffff',
    roughness: 0.84,
    metalness: 0.14,
    envMapIntensity: 0.22
  });

  const taiErSignDiffuseTex = makeCanvasTexture(THREE, 1024, 768, (c, w, h) =>
    drawTaiErSignCanvas(c, w, h, false)
  );
  const taiErSignEmissiveTex = makeCanvasTexture(THREE, 1024, 768, (c, w, h) =>
    drawTaiErSignCanvas(c, w, h, true)
  );
  const taiErSignMat = new THREE.MeshStandardMaterial({
    map: taiErSignDiffuseTex,
    emissive: '#ffffff',
    emissiveMap: taiErSignEmissiveTex,
    emissiveIntensity: 1.65, // Selective bloom halo on 太二 / SICHUAN CUISINE / TAI ER!
    roughness: 0.36,
    metalness: 0.08
  });

  const taiErDiningTex = createTaiErDiningInteriorTexture(THREE);
  const taiErDiningMat = new THREE.MeshStandardMaterial({
    map: taiErDiningTex,
    emissive: '#ffcf86',
    emissiveMap: taiErDiningTex,
    emissiveIntensity: 0.56,
    roughness: 0.62,
    metalness: 0.06
  });

  const lightwellChasmTex = createLightwellChasmTexture(THREE);
  const lightwellChasmMat = new THREE.MeshStandardMaterial({
    map: lightwellChasmTex,
    emissive: '#d8e8f4',
    emissiveMap: lightwellChasmTex,
    emissiveIntensity: 0.30, // Natural bright sky-lit lower atrium glow (strictly < 0.92 bloom threshold)
    roughness: 0.72,
    metalness: 0.06,
    envMapIntensity: 0.32
  });

  const rightVistaTex = createRightExteriorVistaTexture(THREE);
  const rightVistaMat = new THREE.MeshStandardMaterial({
    map: rightVistaTex,
    emissive: '#e8f4fc',
    emissiveMap: rightVistaTex,
    emissiveIntensity: 0.44,
    roughness: 0.90,
    metalness: 0.0,
    side: THREE.FrontSide
  });

  const passageDepthTex = createPassagewayDepthTexture(THREE);
  const passageDepthMat = new THREE.MeshStandardMaterial({
    map: passageDepthTex,
    emissive: '#9ca4ac',
    emissiveMap: passageDepthTex,
    emissiveIntensity: 0.20,
    roughness: 0.84,
    metalness: 0.04
  });

  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: createLinearAOTexture(THREE),
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  const softOvalShadowMat = new THREE.MeshBasicMaterial({
    map: createSoftOvalShadowTexture(THREE),
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });

  const skylightFloorShadowMat = new THREE.MeshBasicMaterial({
    map: createSkylightStrutShadowTexture(THREE),
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });

  const warmInteriorGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffd898',
    emissive: '#ffcb6b',
    emissiveIntensity: 1.22,
    roughness: 0.45
  });

  const warmLanternGlobeMat = new THREE.MeshStandardMaterial({
    color: '#fff1d0',
    emissive: '#ffd27a',
    emissiveIntensity: 1.38,
    roughness: 0.32
  });

  // ==========================================================================
  // PART 1: SEAMLESS MATTE CONCRETE COURTYARD DECK & DIRECTIONAL SKYLIGHT SHADOWS
  // Strictly wraps OUTSIDE boardFrame [-153.11..-146.09] x [5.89..12.91] -> ZERO Z-fighting!
  // ==========================================================================
  {
    const deckY = yGF + 0.029;

    // 1A. Foreground concrete deck (z = 2.00..5.89)
    const fgDeck = new THREE.Mesh(new THREE.PlaneGeometry(10.52, 3.89), concreteDeckMat);
    fgDeck.position.set(-148.06, deckY, 3.945);
    fgDeck.rotation.set(-Math.PI / 2, 0, 0);
    fgDeck.receiveShadow = true;
    root.add(fgDeck);

    // 1B. Right slim concrete walkway strip between chessboard West edge (-153.11) and right curb (-153.35)
    const rStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 7.05), concreteDeckMat);
    rStrip.position.set(-153.27, deckY, 9.415);
    rStrip.rotation.set(-Math.PI / 2, 0, 0);
    rStrip.receiveShadow = true;
    root.add(rStrip);

    // 1C. Rear matte-concrete courtyard apron (z = 12.91..14.95)
    const rearShape = new THREE.Shape();
    rearShape.moveTo(-153.35, -12.91);
    rearShape.lineTo(-145.64, -12.91);
    rearShape.lineTo(-148.10, -14.95);
    rearShape.lineTo(-153.35, -14.95);
    rearShape.closePath();
    const rearGeo = new THREE.ShapeGeometry(rearShape);
    const rPos = rearGeo.attributes.position;
    const rUv = rearGeo.attributes.uv;
    for (let i = 0; i < rPos.count; i++) {
      rUv.setXY(i, rPos.getX(i) * 0.25, rPos.getY(i) * 0.25);
    }
    const rearApron = new THREE.Mesh(rearGeo, concreteDeckMat);
    rearApron.position.set(0, deckY, 0);
    rearApron.rotation.set(-Math.PI / 2, 0, 0);
    rearApron.receiveShadow = true;
    root.add(rearApron);

    // 1D. Left courtyard deck wedge (between chessboard East edge x=-146.09 and Left Curb line)
    const leftWedgeShape = new THREE.Shape();
    leftWedgeShape.moveTo(-146.09, -5.89);
    leftWedgeShape.lineTo(-142.80, -5.89);
    leftWedgeShape.lineTo(-141.40, -9.40);
    leftWedgeShape.lineTo(-145.64, -12.91);
    leftWedgeShape.lineTo(-146.09, -12.91);
    leftWedgeShape.closePath();
    const leftWedgeGeo = new THREE.ShapeGeometry(leftWedgeShape);
    const lwPos = leftWedgeGeo.attributes.position;
    const lwUv = leftWedgeGeo.attributes.uv;
    for (let i = 0; i < lwPos.count; i++) {
      lwUv.setXY(i, lwPos.getX(i) * 0.25, lwPos.getY(i) * 0.25);
    }
    const leftWedge = new THREE.Mesh(leftWedgeGeo, concreteDeckMat);
    leftWedge.position.set(0, deckY, 0);
    leftWedge.rotation.set(-Math.PI / 2, 0, 0);
    leftWedge.receiveShadow = true;
    root.add(leftWedge);

    // 1E. Soft Directional Skylight Cast Shadows grounding the 20 Stage-A Staunton pieces on the board
    // (Zero chess pieces duplicated — purely feathered afternoon skylight shadow ellipses at y=6.047!)
    const boardCx = -149.6;
    const boardCz = 9.4;
    const sqSize = 0.84;
    const pieceShadowGeo = new THREE.PlaneGeometry(0.66, 1.06);
    const pieceCoords = [
      // Black pieces (West/SW ranks)
      [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [6, 7], [7, 7], [1, 5], [3, 4], [5, 5],
      // White pieces (East/NE ranks — gives crisp separation & AAA skylight grounding!)
      [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [6, 0], [7, 0], [2, 2], [4, 3], [6, 2]
    ];
    for (const [col, row] of pieceCoords) {
      const px = boardCx + (col - 3.5) * sqSize;
      const pz = boardCz + (row - 3.5) * sqSize;
      // Offset subtly away from high right-side skylight toward rear-left courtyard shade
      placeMesh(
        root,
        pieceShadowGeo,
        softOvalShadowMat,
        px + 0.14,
        yGF + 0.0475,
        pz + 0.16,
        -Math.PI / 2,
        0,
        -0.72,
        4
      );
    }

    // Soft dappled skylight strut shadow wash falling across right foreground concrete walkway
    placeMesh(
      root,
      new THREE.PlaneGeometry(2.60, 4.40),
      skylightFloorShadowMat,
      -152.00,
      yGF + 0.032,
      3.90,
      -Math.PI / 2,
      0,
      0,
      4
    );
  }

  // ==========================================================================
  // PART 2: OPEN MULTI-LEVEL LIGHTWELL VOID + LOW CONCRETE CURB + BRUSHED
  //         STAINLESS HANDRAIL & CLEAR TEMPERED-GLASS BALUSTRADE (CAMERA-LEFT)
  // ==========================================================================
  {
    const x0 = -141.40;
    const z0 = 9.40;
    const x1 = -148.10;
    const z1 = 14.95;
    const dx = x1 - x0;
    const dz = z1 - z0;
    const spanLen = Math.hypot(dx, dz);
    const midX = (x0 + x1) * 0.5;
    const midZ = (z0 + z1) * 0.5;
    const ux = dx / spanLen;
    const uz = dz / spanLen;
    const nx = uz;
    const nz = -ux;
    const rotY = Math.atan2(ux, uz);

    const railLineX = midX + nx * 0.14;
    const railLineZ = midZ + nz * 0.14;
    const railContainer = new THREE.Group();
    railContainer.position.set(railLineX, yGF, railLineZ);
    railContainer.rotation.set(0, rotY, 0);
    root.add(railContainer);

    // 2A. Low Textured Exposed-Aggregate Concrete Lightwell Curb (0.22m tall x 0.30m wide)
    placeMesh(railContainer, new THREE.BoxGeometry(0.30, 0.21, spanLen + 0.16), curbConcreteMat, 0.0, 0.115, 0.0);
    placeMesh(railContainer, new THREE.BoxGeometry(0.26, 0.032, spanLen + 0.12), curbConcreteMat, 0.0, 0.226, 0.0);
    placeMesh(railContainer, new THREE.BoxGeometry(0.04, 0.16, spanLen + 0.12), darkSkirtMat, 0.155, 0.09, 0.0);
    // Soft directional concrete AO shadow strip hugging inner courtyard side of curb
    placeMesh(railContainer, new THREE.PlaneGeometry(0.56, spanLen), aoShadowMat, -0.34, 0.032, 0.0, -Math.PI / 2, 0, 0, 4);

    // 2B. Clear Tempered-Glass Balustrade Panels + Brushed Stainless Posts, Clamps & Tubular Handrail
    const bayCount = 7;
    const bayLen = spanLen / bayCount;
    const postGeo = new THREE.BoxGeometry(0.046, 1.06, 0.046);
    const postFootGeo = new THREE.BoxGeometry(0.11, 0.022, 0.11);
    const clampGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.038, 8);
    const bracketArmGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 6);
    const glassGeo = new THREE.BoxGeometry(0.014, 0.88, bayLen - 0.06);

    for (let i = 0; i <= bayCount; i++) {
      const lz = -spanLen * 0.5 + i * bayLen;
      placeMesh(railContainer, postGeo, brushedStainlessMat, 0.0, 0.76, lz);
      placeMesh(railContainer, postFootGeo, brushedStainlessMat, 0.0, 0.242, lz);
      placeMesh(railContainer, bracketArmGeo, brushedStainlessMat, -0.040, 1.24, lz, 0, 0, Math.PI * 0.34);
    }

    for (let i = 0; i < bayCount; i++) {
      const lzMid = -spanLen * 0.5 + (i + 0.5) * bayLen;
      placeMesh(railContainer, glassGeo, clearTemperedGlassMat, 0.0, 0.74, lzMid, 0, 0, 0, 2);

      const halfSpan = bayLen * 0.41;
      for (const sgn of [-1, 1]) {
        for (const cy of [0.42, 1.04]) {
          placeMesh(railContainer, clampGeo, brushedStainlessMat, 0.0, cy, lzMid + halfSpan * sgn, 0, 0, Math.PI / 2);
        }
      }
    }

    const topTubeGeo = new THREE.CylinderGeometry(0.031, 0.031, spanLen + 0.12, 12);
    placeMesh(railContainer, topTubeGeo, brushedStainlessMat, -0.070, 1.27, 0, Math.PI / 2, 0, 0);
    const capTubeGeo = new THREE.CylinderGeometry(0.022, 0.022, spanLen + 0.10, 10);
    placeMesh(railContainer, capTubeGeo, brushedStainlessMat, 0.0, 1.29, 0, Math.PI / 2, 0, 0);
    const midBarGeo = new THREE.CylinderGeometry(0.013, 0.013, spanLen + 0.06, 8);
    placeMesh(railContainer, midBarGeo, brushedStainlessMat, 0.0, 1.15, 0, Math.PI / 2, 0, 0);
    placeMesh(railContainer, midBarGeo, brushedStainlessMat, 0.0, 0.34, 0, Math.PI / 2, 0, 0);

    // 2C. BRIGHT SUNLIT OPEN MULTI-LEVEL LIGHTWELL VOID CHASM (strictly outside Left Curb!)
    const chasmShape = new THREE.Shape();
    chasmShape.moveTo(x0 + nx * 0.28, -(z0 + nz * 0.28));
    chasmShape.lineTo(x1 + nx * 0.28, -(z1 + nz * 0.28));
    chasmShape.lineTo(-140.4, -14.95);
    chasmShape.lineTo(-140.4, -9.40);
    chasmShape.closePath();
    const chasmGeo = new THREE.ShapeGeometry(chasmShape);
    const cPos = chasmGeo.attributes.position;
    const cUv = chasmGeo.attributes.uv;
    for (let i = 0; i < cPos.count; i++) {
      const wx = cPos.getX(i);
      const wz = -cPos.getY(i);
      const distOut = (wx - (x0 + nx * 0.28)) * nx + (wz - (z0 + nz * 0.28)) * nz;
      const distAlong = (wx - x0) * ux + (wz - z0) * uz;
      cUv.setXY(i, Math.max(0, Math.min(1, distOut / 5.4)), Math.max(0, Math.min(1, distAlong / spanLen)));
    }
    const chasmMesh = new THREE.Mesh(chasmGeo, lightwellChasmMat);
    chasmMesh.position.set(0, yGF + 0.032, 0);
    chasmMesh.rotation.set(-Math.PI / 2, 0, 0);
    root.add(chasmMesh);

    // Far-left bright sky-lit lightwell return wall (x = -140.4, bounces bright tropical daylight into void)
    placeMesh(root, new THREE.BoxGeometry(0.28, 8.6, 6.4), whitePierMat, -140.35, yGF + 4.30, 11.95);
    placeMesh(root, new THREE.BoxGeometry(0.32, 0.16, 6.3), shadedConcreteMat, -140.36, yGF + 2.95, 11.95);
  }

  // ==========================================================================
  // PART 3: UPPER-LEFT MATTE-BLACK TAI ER FACADE + WARM-LIT DINING INTERIOR
  //         + STACKED 3D GLOWING CHANNEL LETTERS "太二 / SICHUAN CUISINE / TAI ER"
  // Placed along z = 14.95 (strictly IN FRONT of 1F Void South edge z = 15.20!)
  // ==========================================================================
  {
    const taiZ = 14.95;
    const taiLeftX = -140.30;
    const taiRightX = -148.12;
    const taiW = Math.abs(taiRightX - taiLeftX);
    const taiCx = (taiLeftX + taiRightX) * 0.5;

    // 3A. Upper Continuous Matte-Black Architectural Cladding (y = 8.48 .. 14.62)
    placeMesh(root, new THREE.BoxGeometry(taiW, 6.16, 0.36), taiErBlackMat, taiCx, yGF + 5.56, taiZ + 0.18);

    // Warm sunlit upper-far-left retail alcove accent (matches warm amber upper-left glow in ref photo!)
    placeMesh(root, new THREE.PlaneGeometry(1.55, 1.10), warmInteriorGlowMat, -143.15, yGF + 6.08, taiZ - 0.015, 0, Math.PI, 0);
    placeMesh(root, new THREE.BoxGeometry(1.66, 0.10, 0.16), darkSkirtMat, -143.15, yGF + 5.50, taiZ - 0.03);

    // 3B. WARM-LIT RECESSED TAI ER RESTAURANT DINING INTERIOR (y = 6.26..8.48 — ZERO "L J" side-profile chairs!)
    // Rich warm amber timber slats, glowing hanging lanterns, dining booths & framed artwork recessed cleanly inside
    placeMesh(
      root,
      new THREE.PlaneGeometry(taiW - 0.30, 2.26),
      taiErDiningMat,
      taiCx,
      yGF + 1.38,
      taiZ + 0.62,
      0,
      Math.PI,
      0
    );
    // Dark architectural ceiling soffit & side piers framing the warm restaurant opening
    placeMesh(root, new THREE.BoxGeometry(0.32, 2.55, 0.85), taiErBlackMat, taiRightX + 0.16, yGF + 1.28, taiZ + 0.36);
    placeMesh(root, new THREE.BoxGeometry(taiW, 0.14, 0.85), darkSkirtMat, taiCx, yGF + 2.48, taiZ + 0.36);
    // Warm golden recessed ceiling wash strip tucked inside the Tai Er storefront overhang
    placeMesh(root, new THREE.PlaneGeometry(taiW - 0.60, 0.14), warmInteriorGlowMat, taiCx, yGF + 2.39, taiZ + 0.18, Math.PI / 2, 0, 0);

    // 3 real 3D warm-glowing hanging dining pendant lamps inside the Tai Er overhang
    const cordGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.42, 6);
    const shadeGeo = new THREE.CylinderGeometry(0.085, 0.115, 0.14, 10);
    const bulbGeo = new THREE.SphereGeometry(0.072, 10, 8);
    for (const lx of [-143.8, -145.4, -147.0]) {
      placeMesh(root, cordGeo, darkSkirtMat, lx, yGF + 2.22, taiZ + 0.24);
      placeMesh(root, shadeGeo, darkSteelBeamMat, lx, yGF + 1.98, taiZ + 0.24);
      placeMesh(root, bulbGeo, warmLanternGlobeMat, lx, yGF + 1.88, taiZ + 0.24);
    }

    // Opposite-Side Bright Concrete Balcony Slab Fascia + Clear Tempered-Glass Rail across the Lightwell Gap
    placeMesh(root, new THREE.BoxGeometry(taiW, 0.26, 0.28), whitePierMat, taiCx, yGF + 0.15, taiZ - 0.14);
    placeMesh(root, new THREE.PlaneGeometry(taiW - 0.2, 1.02), clearTemperedGlassMat, taiCx, yGF + 0.82, taiZ - 0.18, 0, Math.PI, 0, 2);
    placeMesh(root, new THREE.CylinderGeometry(0.025, 0.025, taiW, 10), brushedStainlessMat, taiCx, yGF + 1.36, taiZ - 0.18, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(0.013, 0.013, taiW, 8), brushedStainlessMat, taiCx, yGF + 1.22, taiZ - 0.18, 0, 0, Math.PI / 2);
    const oppPostGeo = new THREE.BoxGeometry(0.038, 1.14, 0.038);
    for (let ox = -147.6; ox <= -141.0; ox += 1.65) {
      placeMesh(root, oppPostGeo, brushedStainlessMat, ox, yGF + 0.80, taiZ - 0.18);
    }

    // 3C. HERO ILLUMINATED 3D CHANNEL-LETTER SIGN: "太二 / SICHUAN CUISINE / TAI ER"
    const signX = -146.05;
    const signY = yGF + 4.65;
    const signW = 3.55;
    const signH = 2.66;

    placeMesh(root, new THREE.BoxGeometry(signW + 0.18, signH + 0.14, 0.11), darkSkirtMat, signX, signY, taiZ - 0.03);
    placeMesh(root, new THREE.BoxGeometry(signW * 0.78, signH * 0.36, 0.09), darkSkirtMat, signX, signY + signH * 0.22, taiZ - 0.08);
    placeMesh(root, new THREE.BoxGeometry(signW * 0.72, signH * 0.11, 0.08), darkSkirtMat, signX, signY - signH * 0.10, taiZ - 0.075);
    placeMesh(root, new THREE.BoxGeometry(signW * 0.76, signH * 0.24, 0.09), darkSkirtMat, signX, signY - signH * 0.30, taiZ - 0.08);
    placeMesh(root, new THREE.PlaneGeometry(signW, signH), taiErSignMat, signX, signY, taiZ - 0.132, 0, Math.PI, 0);
  }

  // ==========================================================================
  // PART 4: CENTER-BACK TWO CRISP WHITE ARCHITECTURAL PIERS FRAMING FULL
  //         16-STEP CONCRETE STAIRWELL (WITH LEFT & RIGHT HANDRAILS) & PASSAGEWAY
  // ==========================================================================
  {
    // 4A. LEFT CRISP WHITE ARCHITECTURAL PIER (sx = 30.4%..34.0%, rises cleanly y = 6.0..14.65)
    const lpX = -148.68;
    const lpZ = 15.42;
    const lpW = 0.96;
    const lpD = 0.96;
    placeMesh(root, new THREE.BoxGeometry(lpW, 4.40, lpD), whitePierMat, lpX, yGF + 2.20, lpZ);
    placeMesh(root, new THREE.BoxGeometry(lpW, 4.25, lpD), whitePierMat, lpX, yGF + 6.52, lpZ);
    placeMesh(root, new THREE.BoxGeometry(0.14, 8.60, 0.42), darkSkirtMat, -148.14, yGF + 4.30, 15.05);
    placeMesh(root, new THREE.BoxGeometry(lpW + 0.02, 0.09, lpD + 0.02), darkSkirtMat, lpX, yGF + 0.065, lpZ);
    placeMesh(root, new THREE.PlaneGeometry(1.42, 1.42), aoShadowMat, lpX, yGF + 0.032, lpZ - 0.16, -Math.PI / 2, 0, 0, 4);

    // 4B. RIGHT CRISP WHITE ARCHITECTURAL PIER (sx = 53.8%..56.9%, rises cleanly y = 6.0..14.65)
    const rpX = -153.85;
    const rpZ = 10.76;
    const rpW = 1.00;
    const rpD = 1.04;
    placeMesh(root, new THREE.BoxGeometry(rpW, 4.40, rpD), whitePierMat, rpX, yGF + 2.20, rpZ);
    placeMesh(root, new THREE.BoxGeometry(rpW, 4.25, rpD), whitePierMat, rpX, yGF + 6.52, rpZ);
    placeMesh(root, new THREE.BoxGeometry(0.06, 8.60, 0.06), brushedStainlessMat, -153.35, yGF + 4.30, 10.24);
    placeMesh(root, new THREE.BoxGeometry(rpW + 0.02, 0.09, rpD + 0.02), darkSkirtMat, rpX, yGF + 0.065, rpZ);
    placeMesh(root, new THREE.PlaneGeometry(1.42, 1.42), aoShadowMat, rpX + 0.16, yGF + 0.032, rpZ, -Math.PI / 2, 0, 0, 4);

    // 4C. RECESSED SHADED CONCRETE STAIRWELL (LEFT) & SHADED PASSAGEWAY (RIGHT)
    const [portalCx, portalCz] = frToXZ(11.60, -1.72);
    const portalGroup = new THREE.Group();
    portalGroup.position.set(portalCx, yGF, portalCz);
    portalGroup.rotation.set(0, CAM_YAW, 0);
    root.add(portalGroup);

    // Shaded concrete passageway floor (strictly behind Board SW z <= -1.2!)
    placeMesh(portalGroup, new THREE.BoxGeometry(5.80, 0.05, 3.15), shadedConcreteMat, 0.0, 0.005, -2.72);

    // Full-height textured architectural concrete side wing walls (rises to y=8.65 -> seals stray 1F railing slivers!)
    placeMesh(portalGroup, new THREE.BoxGeometry(0.20, 8.62, 4.45), archHeaderConcreteMat, -2.88, 4.31, -2.18);
    placeMesh(portalGroup, new THREE.BoxGeometry(0.20, 8.62, 4.45), archHeaderConcreteMat, +2.88, 4.31, -2.18);

    // --- LEFT HALF (x = -2.78 .. +0.02): CONTINUOUS 16-STEP CRISP CONCRETE STAIRWELL ---
    // Zero poking flat underside blocks — EVERY step rises cleanly to the upper landing at y = 3.52!
    const stepCount = 16;
    const stepW = 2.78;
    const stepRun = 0.21;
    const stepRise = 0.22;
    const stairStartZ = -0.92; // f = 12.52 (cleanly behind chessboard!)
    const treadGeo = new THREE.BoxGeometry(stepW, 0.055, stepRun + 0.024);
    const riserGeo = new THREE.BoxGeometry(stepW, stepRise + 0.01, 0.048);
    const nosingGeo = new THREE.BoxGeometry(stepW, 0.026, 0.034);

    for (let s = 0; s < stepCount; s++) {
      const sy = (s + 1) * stepRise;
      const sz = stairStartZ - s * stepRun;
      // Crisp shaded concrete vertical riser
      placeMesh(portalGroup, riserGeo, stairRiserMat, -1.39, sy - stepRise * 0.5, sz);
      // Shaded weathered architectural concrete horizontal tread
      placeMesh(portalGroup, treadGeo, stairTreadMat, -1.39, sy - 0.022, sz - stepRun * 0.5);
      // Dark grooved anti-slip stair nosing edge strip
      placeMesh(portalGroup, nosingGeo, stairNosingMat, -1.39, sy - 0.006, sz - 0.014);
    }

    // Sloped concrete stair carriage strictly UNDER the 16 treads (offset -0.24m below noses -> ZERO poke-through!)
    const totalRun = stepCount * stepRun;
    const totalRise = stepCount * stepRise;
    const stairLen = Math.hypot(totalRun, totalRise);
    const stairSlope = Math.atan2(totalRise, totalRun);
    const stairMidY = totalRise * 0.5;
    const stairMidZ = stairStartZ - totalRun * 0.5;
    placeMesh(
      portalGroup,
      new THREE.BoxGeometry(stepW + 0.08, 0.26, stairLen + 0.16),
      stairRiserMat,
      -1.39,
      stairMidY - 0.26,
      stairMidZ,
      stairSlope,
      0,
      0
    );

    // Upper concrete landing slab (at top of 16th step, y = 3.52) & shaded rear stairwell wall w/ subtle warm landing wash
    const landingZ = stairStartZ - totalRun; // -4.28
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.10, 0.20, 0.55), shadedConcreteMat, -1.39, totalRise - 0.10, landingZ - 0.18);
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.24, 5.50, 0.18), archHeaderConcreteMat, -1.39, 2.75, landingZ - 0.34);
    // Subtle recessed warm stairwell upper-landing light fixture tucked at top of stairs
    placeMesh(portalGroup, new THREE.PlaneGeometry(1.55, 0.12), warmInteriorGlowMat, -1.39, 5.26, landingZ + 0.45, Math.PI / 2, 0, 0);

    // LEFT WALL BRUSHED-STAINLESS HANDRAIL (mounted on sleek brackets along x = -2.74!)
    placeMesh(
      portalGroup,
      new THREE.CylinderGeometry(0.024, 0.024, stairLen + 0.26, 10),
      brushedStainlessMat,
      -2.68,
      stairMidY + 0.94,
      stairMidZ,
      Math.PI / 2 + stairSlope,
      0,
      0
    );
    const wallBracketGeo = new THREE.BoxGeometry(0.11, 0.026, 0.026);
    for (const frac of [0.08, 0.36, 0.64, 0.92]) {
      const by = frac * totalRise + 0.92;
      const bz = stairStartZ - frac * totalRun;
      placeMesh(portalGroup, wallBracketGeo, brushedStainlessMat, -2.74, by, bz);
    }

    // RIGHT STAIR STRINGER + BRUSHED-STAINLESS BALUSTRADE separating stairwell from passageway (x = +0.06)
    placeMesh(
      portalGroup,
      new THREE.BoxGeometry(0.14, 0.34, stairLen + 0.18),
      shadedConcreteMat,
      0.06,
      stairMidY + 0.02,
      stairMidZ,
      stairSlope,
      0,
      0
    );
    // Vertical solid concrete divider panel strictly under the upper half of the stair stringer
    placeMesh(portalGroup, new THREE.BoxGeometry(0.14, 2.05, 1.95), stairRiserMat, 0.06, 1.02, -3.45);
    placeMesh(
      portalGroup,
      new THREE.CylinderGeometry(0.024, 0.024, stairLen + 0.24, 10),
      brushedStainlessMat,
      0.06,
      stairMidY + 0.96,
      stairMidZ,
      Math.PI / 2 + stairSlope,
      0,
      0
    );
    placeMesh(
      portalGroup,
      new THREE.CylinderGeometry(0.012, 0.012, stairLen + 0.16, 8),
      brushedStainlessMat,
      0.06,
      stairMidY + 0.62,
      stairMidZ,
      Math.PI / 2 + stairSlope,
      0,
      0
    );
    const stairPostGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.90, 8);
    for (const frac of [0.05, 0.50, 0.95]) {
      const py = frac * totalRise + 0.50;
      const pz = stairStartZ - frac * totalRun;
      placeMesh(portalGroup, stairPostGeo, brushedStainlessMat, 0.06, py, pz);
    }

    // --- RIGHT HALF (x = +0.14 .. +2.78): RECESSED SHADED PASSAGEWAY & CHAMFERED LANDING BEAM ---
    placeMesh(portalGroup, new THREE.PlaneGeometry(2.74, 3.65), passageDepthMat, 1.46, 1.82, -4.22, 0, 0, 0);

    // Crisp horizontal concrete landing fascia beam with chamfered lower soffit reveal
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 0.56, 0.44), whitePierMat, 1.44, 3.84, -0.55);
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 0.07, 0.07), shadedConcreteMat, 1.44, 3.55, -0.36, Math.PI / 4, 0, 0);
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 0.16, 3.80), stairRiserMat, 1.44, 3.59, -2.40);
    placeMesh(portalGroup, new THREE.PlaneGeometry(1.50, 0.14), warmInteriorGlowMat, 1.44, 3.50, -1.65, Math.PI / 2, 0, 0);

    // Dark vertical slatted handrail along right inner edge of passageway
    const passRailBarGeo = new THREE.BoxGeometry(0.03, 0.035, 3.20);
    placeMesh(portalGroup, passRailBarGeo, darkSteelBeamMat, 2.72, 1.05, -2.55);
    placeMesh(portalGroup, passRailBarGeo, darkSteelBeamMat, 2.72, 0.18, -2.55);
    const passPicketGeo = new THREE.BoxGeometry(0.022, 0.88, 0.022);
    for (let pz = -1.10; pz >= -4.00; pz -= 0.24) {
      placeMesh(portalGroup, passPicketGeo, darkSteelBeamMat, 2.72, 0.61, pz);
    }

    // Upper shaded 1F stairwell gallery above horizontal landing beam
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 1.50, 0.18), archHeaderConcreteMat, 1.44, 4.82, -4.26);
    placeMesh(portalGroup, new THREE.BoxGeometry(2.84, 0.04, 0.04), darkSteelBeamMat, 1.44, 5.04, -0.58);
    for (let px = 0.22; px <= 2.66; px += 0.22) {
      placeMesh(portalGroup, new THREE.BoxGeometry(0.02, 0.90, 0.02), darkSteelBeamMat, px, 4.58, -0.58);
    }

    // 4D. TEXTURED ARCHITECTURAL POURED-CONCRETE UPPER HEADER WITH CHAMFERED SOFFIT BEVELS
    // Replaces flat olive-grey slab with crisp formwork concrete panels, tie-cones & baked AO shading!
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 3.20, 0.36), archHeaderConcreteMat, 0.0, 7.04, -0.45);
    // Crisp 45-deg chamfered architectural soffit bevel & shadow drip groove along the header underside
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 0.11, 0.11), whitePierMat, 0.0, 5.45, -0.29, Math.PI / 4, 0, 0);
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 0.04, 0.05), darkSkirtMat, 0.0, 5.40, -0.34);
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 0.16, 4.15), stairRiserMat, 0.0, 5.42, -2.35);
    // Grounded soft stairwell threshold AO shadow strip
    placeMesh(portalGroup, new THREE.PlaneGeometry(5.70, 0.65), aoShadowMat, 0.0, 0.032, -0.62, -Math.PI / 2, 0, Math.PI / 2, 4);
  }

  // ==========================================================================
  // PART 5: RIGHT BRUSHED-STAINLESS VERTICAL PICKET GUARDRAIL + MULTI-STOREY
  //         TRANSPARENT GLASS CURTAIN WALL + CONTINUOUS DIAGONAL STEEL I-BEAM
  //         STRUTS (ALL ANCHORED INTO UPPER BEAM / PIER!) + TOP-RIGHT BAFFLE MASK
  // ==========================================================================
  {
    const zStart = 1.60;
    const zEnd = 10.30;
    const wallLen = zEnd - zStart;
    const zMid = (zStart + zEnd) * 0.5;
    const guardX = -153.32;
    const glassX = -153.76;
    const vistaX = -154.42;

    // 5A. Foreground Low Concrete Curb + Brushed-Stainless Vertical Picket Guardrail (x = -153.32)
    placeMesh(root, new THREE.BoxGeometry(0.16, 0.13, wallLen + 0.10), curbConcreteMat, guardX, yGF + 0.075, zMid);
    placeMesh(root, new THREE.PlaneGeometry(0.46, wallLen), aoShadowMat, guardX + 0.26, yGF + 0.032, zMid, -Math.PI / 2, 0, 0, 4);

    placeMesh(root, new THREE.CylinderGeometry(0.028, 0.028, wallLen + 0.06, 12), brushedStainlessMat, guardX, yGF + 1.22, zMid, Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.CylinderGeometry(0.016, 0.016, wallLen + 0.04, 8), brushedStainlessMat, guardX, yGF + 1.06, zMid, Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.CylinderGeometry(0.016, 0.016, wallLen + 0.04, 8), brushedStainlessMat, guardX, yGF + 0.26, zMid, Math.PI / 2, 0, 0);

    const rPostGeo = new THREE.BoxGeometry(0.044, 1.09, 0.044);
    const rFootGeo = new THREE.BoxGeometry(0.10, 0.020, 0.10);
    for (let pz = zStart + 0.25; pz <= zEnd - 0.05; pz += 1.38) {
      placeMesh(root, rPostGeo, brushedStainlessMat, guardX, yGF + 0.68, pz);
      placeMesh(root, rFootGeo, brushedStainlessMat, guardX, yGF + 0.15, pz);
    }

    const picketGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.80, 6);
    for (let pz = zStart + 0.18; pz <= zEnd - 0.08; pz += 0.15) {
      placeMesh(root, picketGeo, brushedStainlessMat, guardX, yGF + 0.66, pz);
    }

    placeMesh(root, new THREE.BoxGeometry(0.46, 0.05, wallLen), darkSkirtMat, -153.58, yGF + 0.03, zMid);

    // 5B. Multi-Storey Transparent Glass Curtain Wall (y = 6.0 .. 14.65)
    placeMesh(root, new THREE.PlaneGeometry(wallLen + 0.4, 4.32), curtainGlassMat, glassX, yGF + 2.16, zMid, 0, Math.PI / 2, 0, 2);
    placeMesh(root, new THREE.PlaneGeometry(wallLen + 0.4, 4.32), curtainGlassMat, glassX, yGF + 6.48, zMid, 0, Math.PI / 2, 0, 2);

    const vMullionGeo = new THREE.BoxGeometry(0.09, 8.64, 0.055);
    for (let mz = zStart; mz <= zEnd + 0.05; mz += 1.42) {
      placeMesh(root, vMullionGeo, darkSteelBeamMat, glassX, yGF + 4.32, mz);
    }
    const hTransomGeo = new THREE.BoxGeometry(0.11, 0.075, wallLen + 0.4);
    for (const ty of [yGF + 1.75, yGF + 3.95, yGF + 5.88, yGF + 8.35]) {
      placeMesh(root, hTransomGeo, darkSteelBeamMat, glassX, ty, zMid);
    }

    // Continuous Upper Structural Steel Header I-Beam crowning the glazed bay cleanly at y = yGF + 5.88 (11.88)
    // and secondary top header at y = yGF + 8.52 (14.52) so EVERY diagonal steel strut terminates cleanly into solid structure!
    placeMesh(root, new THREE.BoxGeometry(0.28, 0.24, wallLen + 0.5), darkSteelBeamMat, glassX + 0.06, yGF + 5.90, zMid);
    placeMesh(root, new THREE.BoxGeometry(0.32, 0.04, wallLen + 0.5), steelFlangeMat, glassX + 0.06, yGF + 5.78, zMid);
    placeMesh(root, new THREE.BoxGeometry(0.32, 0.24, wallLen + 0.5), darkSteelBeamMat, glassX + 0.06, yGF + 8.52, zMid);

    // 5C. SLENDER 3D FLANGED DIAGONAL STEEL I-BEAM STRUTS — ZERO FLOATING TIPS!
    // Every full-height strut runs continuously floor-to-top-header (y = 6.0 .. 14.55),
    // and the leftmost strut (z_bot = 8.95) runs solidly INTO the Right White Pier at z = 10.45 with a steel shoe plate!
    const diagTilt = 0.34;
    const tanTilt = Math.tan(diagTilt);
    const cosTilt = Math.cos(diagTilt);

    function addDiagonalIBeam(zBot, yStart, yEnd, hasBrightSpine) {
      const dy = yEnd - yStart;
      const len = dy / cosTilt;
      const yMid = (yStart + yEnd) * 0.5;
      const zMidStrut = zBot + ((yMid - yGF) * tanTilt);
      const bx = glassX + 0.04;
      placeMesh(root, new THREE.BoxGeometry(0.16, len, 0.024), darkSteelBeamMat, bx, yMid, zMidStrut, diagTilt, 0, 0);
      placeMesh(root, new THREE.BoxGeometry(0.026, len, 0.088), steelFlangeMat, bx + 0.085, yMid, zMidStrut, diagTilt, 0, 0);
      placeMesh(root, new THREE.BoxGeometry(0.026, len, 0.088), steelFlangeMat, bx - 0.085, yMid, zMidStrut, diagTilt, 0, 0);
      if (hasBrightSpine) {
        placeMesh(root, new THREE.BoxGeometry(0.040, len, 0.055), brightSpineMat, bx + 0.115, yMid, zMidStrut - 0.045, diagTilt, 0, 0);
        placeMesh(root, new THREE.BoxGeometry(0.040, len, 0.055), brightSpineMat, bx + 0.115, yMid, zMidStrut + 0.045, diagTilt, 0, 0);
      }
    }

    // 7 continuous full-height diagonal I-beams (bases z = 0.70..7.30 -> tops strictly <= 10.32 anchored into top header / Right Pier!)
    const fullStrutBases = [0.70, 1.80, 2.90, 4.00, 5.10, 6.20, 7.30];
    for (let idx = 0; idx < fullStrutBases.length; idx++) {
      addDiagonalIBeam(fullStrutBases[idx], yGF, yGF + 8.55, idx % 3 === 1);
    }
    // Leftmost bay diagonal I-beam (z_bot = 8.40 -> enters SOLIDLY INTO Right White Pier z=10.25 at y=11.23, embedded to z=10.55!)
    addDiagonalIBeam(8.40, yGF, yGF + 6.08, false);
    // Steel gusset shoe plate anchoring leftmost diagonal strut cleanly into the Right White Pier face (z = 10.24)
    placeMesh(root, new THREE.BoxGeometry(0.24, 0.34, 0.08), darkSteelBeamMat, glassX + 0.05, yGF + 5.23, 10.24);

    // Slim horizontal exterior silver sun-louver fins set gently behind the glass bays
    const louverBladeGeo = new THREE.BoxGeometry(0.10, 0.018, wallLen);
    for (const ly of [yGF + 2.45, yGF + 3.20, yGF + 4.65, yGF + 5.30, yGF + 6.85, yGF + 7.60]) {
      placeMesh(root, louverBladeGeo, silverLouverMat, glassX - 0.24, ly, zMid, 0, 0, 0.28);
    }

    // 5D. BRIGHT SUNLIT TROPICAL EXTERIOR DEPTH BACKDROP (x = -154.42, FrontSide facing +X ONLY)
    placeMesh(root, new THREE.PlaneGeometry(wallLen + 0.6, 8.65), rightVistaMat, vistaX, yGF + 4.32, zMid, 0, Math.PI / 2, 0);
    placeMesh(root, new THREE.BoxGeometry(0.75, 8.65, 0.18), whitePierMat, -154.05, yGF + 4.32, zStart - 0.12);

    // 5E. CRISP WHITE ARCHITECTURAL GALLERY SKYLIGHT HEAD SOFFIT (TOP-RIGHT CORNER BAFFLE MASK!)
    // Cleanly encloses the stray orange-red 1UE GF indoor ceiling baffles peeking at sx=90..100%, sy_top=0..8%
    // Strictly stays at z <= 4.35, y = 10.65..11.65 (leaves 100% of the open sky over the chessboard unobstructed!)
    placeMesh(root, new THREE.BoxGeometry(4.80, 0.96, 0.24), whitePierMat, -151.35, yGF + 5.12, 4.34);
    placeMesh(root, new THREE.BoxGeometry(4.80, 0.14, 2.95), whitePierMat, -151.35, yGF + 4.68, 2.92);
    // Crisp brushed-aluminum skylight rim trim along the lower soffit edge
    placeMesh(root, new THREE.BoxGeometry(4.82, 0.06, 0.06), brushedStainlessMat, -151.35, yGF + 4.63, 4.44);
  }

  return { group: root };
}
