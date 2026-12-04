// ============================================================================
// POV-05 HERO MODULE — 1 Utama E Ground Floor Open-Air Giant Chess Courtyard
// Architectural surround calibrated to locked cam (-145.0, 3.2, yaw 2.433, pitch -0.08)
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
      // Soft matte weathered tropical architectural concrete base
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, '#c7c5bf');
      grad.addColorStop(0.5, '#bfbdb7');
      grad.addColorStop(1.0, '#c5c3bd');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Large cast-in-place architectural concrete panels (4x4 grid)
      const step = w / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const tone = 188 + ((r * 7 + c * 13) % 7) * 2;
          ctx.fillStyle = `rgb(${tone}, ${tone - 1}, ${tone - 4})`;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);

          // Subtle trowel clouding inside each concrete bay
          const rg = ctx.createRadialGradient(
            c * step + step * (0.35 + ((r + c) % 3) * 0.14),
            r * step + step * (0.38 + ((r * 2 + c) % 3) * 0.12),
            12,
            c * step + step * 0.5,
            r * step + step * 0.5,
            step * 0.65
          );
          rg.addColorStop(0, 'rgba(245, 244, 240, 0.11)');
          rg.addColorStop(1, 'rgba(110, 108, 102, 0.08)');
          ctx.fillStyle = rg;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);
        }
      }

      // Crisp recessed expansion joints
      ctx.strokeStyle = 'rgba(115, 113, 107, 0.58)';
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

      // Fine exposed aggregate mineral micro-speckle
      for (let i = 0; i < 4200; i++) {
        const sx = (i * 197 + (i % 19) * 37) % w;
        const sy = (i * 313 + (i % 23) * 53) % h;
        const dark = i % 3 !== 0;
        ctx.fillStyle = dark ? 'rgba(84, 82, 78, 0.13)' : 'rgba(248, 247, 242, 0.15)';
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
      // Exposed-aggregate weathered speckled grey concrete curb (matches real POV-05 left curb)
      ctx.fillStyle = '#9b9c98';
      ctx.fillRect(0, 0, w, h);

      // Subtle rain-streak vertical patina
      for (let x = 0; x < w; x += 6) {
        const alpha = 0.03 + ((x * 29) % 10) * 0.008;
        ctx.fillStyle = x % 12 === 0 ? `rgba(68,70,66,${alpha})` : `rgba(220,222,218,${alpha})`;
        ctx.fillRect(x, 0, 4, h);
      }

      // Exposed pebble aggregate speckle
      for (let i = 0; i < 5600; i++) {
        const px = (i * 131 + (i % 17) * 23) % w;
        const py = (i * 257 + (i % 29) * 19) % h;
        const r = 1 + (i % 3);
        const pick = i % 5;
        ctx.fillStyle =
          pick === 0
            ? 'rgba(54, 56, 54, 0.34)'
            : pick === 1
              ? 'rgba(226, 226, 220, 0.32)'
              : pick === 2
                ? 'rgba(112, 114, 108, 0.28)'
                : 'rgba(84, 86, 82, 0.22)';
        ctx.fillRect(px, py, r, r);
      }

      // Subtle cast concrete joint seams
      ctx.strokeStyle = 'rgba(66, 68, 65, 0.42)';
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
      // Crisp bright off-white painted architectural concrete pier with subtle formwork seams
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0.0, '#dcded9');
      g.addColorStop(0.15, '#e8eae6');
      g.addColorStop(0.85, '#e5e7e3');
      g.addColorStop(1.0, '#d5d8d3');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Subtle horizontal architectural panel reveals
      ctx.strokeStyle = 'rgba(150, 154, 150, 0.32)';
      ctx.lineWidth = 2;
      for (let y = 128; y < h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Faint concrete micro-grain
      for (let i = 0; i < 1600; i++) {
        const px = (i * 173) % w;
        const py = (i * 293) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 134, 130, 0.06)' : 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    1,
    2
  );
}

function createTaiErCladdingTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      // Rich matte charcoal-black architectural aluminum composite cladding
      ctx.fillStyle = '#121417';
      ctx.fillRect(0, 0, w, h);

      // Subtle vertical composite panel joints & micro-sheen variation
      const cols = 4;
      const cw = w / cols;
      for (let c = 0; c < cols; c++) {
        const tone = 16 + (c % 2) * 3;
        ctx.fillStyle = `rgb(${tone}, ${tone + 1}, ${tone + 3})`;
        ctx.fillRect(c * cw + 2, 0, cw - 4, h);
        ctx.fillStyle = '#08090b';
        ctx.fillRect(c * cw, 0, 2, h);
      }
      // Subtle horizontal seam lines
      ctx.fillStyle = 'rgba(6, 7, 9, 0.72)';
      for (let y = 128; y < h; y += 128) {
        ctx.fillRect(0, y, w, 2);
      }
      // Fine matte powder-coat grain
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

// Hand-crafted vector calligraphy for "太二 / SICHUAN CUISINE / TAI ER"
// Guaranteed 100% crisp & identical on every OS/headless browser without CJK font dependency!
function drawTaiErSignCanvas(ctx, w, h, isEmissive) {
  // Background: matte black for diffuse, pure black for emissive mask
  ctx.fillStyle = isEmissive ? '#000000' : '#0f1114';
  ctx.fillRect(0, 0, w, h);

  if (!isEmissive) {
    // Subtle dark-metal panel seam & warm/cool halo wash behind glowing channel letters
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    const whiteHalo = ctx.createRadialGradient(w * 0.5, h * 0.30, 30, w * 0.5, h * 0.30, w * 0.44);
    whiteHalo.addColorStop(0.0, 'rgba(255, 253, 245, 0.16)');
    whiteHalo.addColorStop(1.0, 'rgba(15, 17, 20, 0.0)');
    ctx.fillStyle = whiteHalo;
    ctx.fillRect(0, 0, w, h * 0.65);

    const goldHalo = ctx.createRadialGradient(w * 0.5, h * 0.59, 12, w * 0.5, h * 0.59, w * 0.40);
    goldHalo.addColorStop(0.0, 'rgba(251, 191, 36, 0.18)');
    goldHalo.addColorStop(1.0, 'rgba(15, 17, 20, 0.0)');
    ctx.fillStyle = goldHalo;
    ctx.fillRect(0, h * 0.42, w, h * 0.34);
  }

  // Helper: draw bold brush-calligraphy strokes with subtle outer glow
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // --- ROW 1: "太" (left) and "二" (right) in crisp luminous pure white ---
  const whiteFill = '#ffffff';
  ctx.fillStyle = whiteFill;
  ctx.strokeStyle = whiteFill;
  ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.65)';
  ctx.shadowBlur = isEmissive ? 22 : 16;

  // Character "太" centered around x = 315, y = 215
  // 1) Bold horizontal crossbar (一)
  ctx.beginPath();
  ctx.moveTo(155, 186);
  ctx.quadraticCurveTo(315, 174, 468, 178);
  ctx.lineTo(474, 218);
  ctx.quadraticCurveTo(315, 214, 152, 224);
  ctx.closePath();
  ctx.fill();

  // 2) Sweeping left diagonal leg (撇) from top center curving down-left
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

  // 3) Bold right sweeping leg (捺) from center curving down-right
  ctx.beginPath();
  ctx.moveTo(324, 198);
  ctx.lineTo(366, 196);
  ctx.quadraticCurveTo(404, 286, 488, 356);
  ctx.lineTo(458, 396);
  ctx.quadraticCurveTo(368, 332, 318, 222);
  ctx.closePath();
  ctx.fill();

  // 4) Bold Tai Er bottom-center calligraphic dot (丶)
  ctx.beginPath();
  ctx.moveTo(298, 312);
  ctx.quadraticCurveTo(334, 336, 354, 382);
  ctx.lineTo(316, 404);
  ctx.quadraticCurveTo(292, 362, 274, 334);
  ctx.closePath();
  ctx.fill();

  // Character "二" centered around x = 710, y = 240
  // 1) Upper shorter bold horizontal bar
  ctx.beginPath();
  ctx.moveTo(576, 144);
  ctx.quadraticCurveTo(706, 134, 838, 140);
  ctx.lineTo(844, 188);
  ctx.quadraticCurveTo(706, 182, 572, 192);
  ctx.closePath();
  ctx.fill();

  // 2) Lower longer dramatic horizontal bar
  ctx.beginPath();
  ctx.moveTo(532, 326);
  ctx.quadraticCurveTo(712, 312, 888, 320);
  ctx.lineTo(896, 376);
  ctx.quadraticCurveTo(712, 368, 526, 380);
  ctx.closePath();
  ctx.fill();

  // --- ROW 2: "SICHUAN CUISINE" in radiant golden-amber yellow ---
  const goldColor = '#ffd026';
  ctx.fillStyle = goldColor;
  ctx.shadowColor = isEmissive ? 'rgba(255, 200, 30, 0.92)' : 'rgba(255, 196, 24, 0.72)';
  ctx.shadowBlur = isEmissive ? 18 : 12;
  ctx.font = '900 58px "Arial Black", "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Crisp golden tracking aligned cleanly with 太二 width above
  const midText = 'SICHUAN CUISINE';
  const midSpan = 710;
  const midStartX = w * 0.5 - midSpan * 0.5;
  const midStep = midSpan / (midText.length - 1);
  for (let i = 0; i < midText.length; i++) {
    ctx.fillText(midText[i], midStartX + i * midStep, 466);
  }

  // --- ROW 3: "TAI ER" in huge bold crisp glowing white ---
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.72)';
  ctx.shadowBlur = isEmissive ? 22 : 16;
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

function createLightwellChasmTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (ctx, w, h) => {
    // Seen looking downward through the left tempered-glass balustrade:
    // U = 0 (at our courtyard concrete curb) -> U = 1 (across chasm toward opposite LG lightwell wall)
    // Top/bottom of V runs along the courtyard length.
    // Creates deep architectural multi-level void drop illusion (6m drop to LG below!).
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#363c42');  // deep drop shadow immediately under our slab curb
    base.addColorStop(0.11, '#58626b'); // vertical concrete slab fascia drop edge
    base.addColorStop(0.16, '#c4ced6'); // sunlit bright air & pale lower-level atrium well
    base.addColorStop(0.46, '#dce6ee'); // luminous cool-white lower atrium skylight bounce
    base.addColorStop(0.55, '#5b646e'); // opposite LG slab overhang band & dark glass rail shadow
    base.addColorStop(0.61, '#262b31'); // dark charcoal lower balcony soffit shadow
    base.addColorStop(0.68, '#d2dce4'); // lower-level LG floor terrace & bright tile reflection
    base.addColorStop(0.90, '#e5edf2'); // bright sunlit lower-level atrium concourse
    base.addColorStop(1.0, '#c8d2da');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle lower-level checkerboard / terrazzo architectural tile bands visible deep below
    ctx.fillStyle = 'rgba(28, 34, 42, 0.22)';
    for (let y = 0; y < h; y += 96) {
      ctx.fillRect(w * 0.68, y, w * 0.14, 48);
      ctx.fillRect(w * 0.82, y + 48, w * 0.14, 48);
    }

    // Crisp horizontal stainless lower-level atrium balustrade reflection lines across the void
    ctx.strokeStyle = 'rgba(240, 246, 252, 0.72)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.535, 0);
    ctx.lineTo(w * 0.535, h);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(30, 36, 44, 0.45)';
    ctx.lineWidth = 3;
    for (let y = 0; y < h; y += 128) {
      ctx.beginPath();
      ctx.moveTo(w * 0.16, y);
      ctx.lineTo(w * 0.54, y);
      ctx.stroke();
    }

    // Soft daylight shaft gradient across the lightwell depth
    const light = ctx.createLinearGradient(0, 0, 0, h);
    light.addColorStop(0.0, 'rgba(230, 242, 252, 0.14)');
    light.addColorStop(0.55, 'rgba(255, 255, 255, 0.04)');
    light.addColorStop(1.0, 'rgba(24, 30, 38, 0.22)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
  });
}

function createRightExteriorVistaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (ctx, w, h) => {
    // Bright Malaysian afternoon sky + sunlit architectural facade fins + lush green exterior canopy
    // Seen THROUGH the multi-storey transparent glass curtain wall & diagonal steel I-beam struts!
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#c2dff4');
    sky.addColorStop(0.32, '#e2f0fa');
    sky.addColorStop(0.62, '#f2f7fb');
    sky.addColorStop(0.84, '#d8e4dc');
    sky.addColorStop(1.0, '#b9c7bf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft luminous afternoon cumulus clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.76)';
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

    // Distant sunlit exterior architectural vertical facade louvers & concrete wings (atmospheric haze)
    for (let i = 0; i < 16; i++) {
      const bx = i * 66 + 12;
      const bw = 26 + (i % 3) * 10;
      const bh = 210 + (i % 4) * 58;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(218, 226, 232, 0.62)' : 'rgba(186, 200, 212, 0.50)';
      ctx.fillRect(bx, h - bh, bw, bh);
      // Horizontal floor window bands on distant sunlit facade
      ctx.fillStyle = 'rgba(130, 152, 172, 0.30)';
      for (let fy = h - bh + 24; fy < h - 30; fy += 38) {
        ctx.fillRect(bx + 3, fy, bw - 6, 14);
      }
    }

    // Lush bright emerald-jade exterior architectural greenery / vertical planter screen on near-right bays
    // (Matches the distinctive green tropical vertical accents glimpsed through the right glass wall in POV-05!)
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

    // Subtle sunlit vertical exterior steel fin ribs & bright sky highlight streaks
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
    // Deep recessed shaded mall link corridor & glass entrance doors (behind right half of center-back piers)
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#1f2226');
    bg.addColorStop(0.35, '#2b2e33');
    bg.addColorStop(0.72, '#3a3d42');
    bg.addColorStop(1.0, '#5a5c5a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle perspective ceiling cove & recessed warm hallway downlights deep inside
    ctx.fillStyle = '#181a1d';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w * 0.80, h * 0.26);
    ctx.lineTo(w * 0.20, h * 0.26);
    ctx.closePath();
    ctx.fill();

    // Recessed warm-white corridor ceiling light strips receding into depth
    for (const [lx, ly, lw, lh, a] of [
      [w * 0.34, h * 0.16, w * 0.32, 8, 0.45],
      [w * 0.39, h * 0.22, w * 0.22, 6, 0.36],
      [w * 0.43, h * 0.27, w * 0.14, 5, 0.30]
    ]) {
      ctx.fillStyle = `rgba(255, 246, 224, ${a})`;
      ctx.fillRect(lx, ly, lw, lh);
    }

    // Distant double glass entrance portal & softly lit indoor concourse glow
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

    // Dark anodized glass door mullions & handles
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

    // Subtle stainless push bars on center doors
    ctx.fillStyle = '#c4cbd4';
    ctx.fillRect(portalX + portalW * 0.44, portalY + portalH * 0.54, 5, 42);
    ctx.fillRect(portalX + portalW * 0.54, portalY + portalH * 0.54, 5, 42);

    // Shaded concrete passageway floor reflection
    const fl = ctx.createLinearGradient(0, h * 0.84, 0, h);
    fl.addColorStop(0.0, '#4d5052');
    fl.addColorStop(1.0, '#727472');
    ctx.fillStyle = fl;
    ctx.fillRect(0, h * 0.84, w, h * 0.16);

    // Soft side-wall AO vignetting for authentic recessed shadow depth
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
    g.addColorStop(0.0, 'rgba(14, 16, 18, 0.0)');
    g.addColorStop(0.5, 'rgba(14, 16, 18, 0.42)');
    g.addColorStop(1.0, 'rgba(14, 16, 18, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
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
  const Fx = -Math.sin(CAM_YAW); // -0.6508 (SW forward X)
  const Fz = -Math.cos(CAM_YAW); // +0.7593 (SW forward Z)
  const Rx = Math.cos(CAM_YAW);  // -0.7593 (NW camera-right X)
  const Rz = -Math.sin(CAM_YAW); // -0.6508 (NW camera-right Z)

  // Helper: convert camera-aligned (f, r) to world (x, z)
  function frToXZ(f, r) {
    return [CAM_X + f * Fx + r * Rx, CAM_Z + f * Fz + r * Rz];
  }

  // Helper: place mesh cleanly with .position.set / .rotation.set (NEVER Object.assign!)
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
  const concreteDeckTex = createCourtyardConcreteTexture(THREE);
  const concreteDeckMat = new THREE.MeshStandardMaterial({
    map: concreteDeckTex,
    color: '#d4d3ce',
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const curbConcreteTex = createCurbConcreteTexture(THREE);
  const curbConcreteMat = new THREE.MeshStandardMaterial({
    map: curbConcreteTex,
    color: '#b6b7b2',
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const whitePierTex = createWhitePierTexture(THREE);
  const whitePierMat = new THREE.MeshStandardMaterial({
    map: whitePierTex,
    color: '#f2f3f0',
    roughness: 0.68,
    metalness: 0.03,
    envMapIntensity: 0.28
  });

  const shadedConcreteMat = new THREE.MeshStandardMaterial({
    color: '#8e908c',
    roughness: 0.84,
    metalness: 0.02,
    envMapIntensity: 0.16
  });

  const stairTreadMat = new THREE.MeshStandardMaterial({
    color: '#767874',
    roughness: 0.86,
    metalness: 0.03,
    envMapIntensity: 0.14
  });

  const stairRiserMat = new THREE.MeshStandardMaterial({
    color: '#5a5c59',
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.12
  });

  const stairNosingMat = new THREE.MeshStandardMaterial({
    color: '#2c2f33',
    roughness: 0.56,
    metalness: 0.35
  });

  const darkSkirtMat = new THREE.MeshStandardMaterial({
    color: '#23262b',
    roughness: 0.52,
    metalness: 0.32
  });

  const brushedStainlessMat = new THREE.MeshStandardMaterial({
    color: '#d4dce4',
    roughness: 0.22,
    metalness: 0.86,
    envMapIntensity: 0.95
  });

  const darkSteelBeamMat = new THREE.MeshStandardMaterial({
    color: '#2a313b',
    roughness: 0.34,
    metalness: 0.78,
    envMapIntensity: 0.72
  });

  const steelFlangeMat = new THREE.MeshStandardMaterial({
    color: '#535e6c',
    roughness: 0.28,
    metalness: 0.84,
    envMapIntensity: 0.88
  });

  const silverLouverMat = new THREE.MeshStandardMaterial({
    color: '#b8c3ce',
    roughness: 0.30,
    metalness: 0.76,
    envMapIntensity: 0.78
  });

  const brightSpineMat = new THREE.MeshStandardMaterial({
    color: '#dde4ec',
    roughness: 0.24,
    metalness: 0.84,
    envMapIntensity: 0.92
  });

  const clearTemperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#c8dfe4',
    transparent: true,
    opacity: 0.24,
    roughness: 0.07,
    metalness: 0.26,
    envMapIntensity: 0.96,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#cbe0ee',
    transparent: true,
    opacity: 0.20,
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
    emissiveIntensity: 1.48,
    roughness: 0.38,
    metalness: 0.08
  });

  const lightwellChasmTex = createLightwellChasmTexture(THREE);
  const lightwellChasmMat = new THREE.MeshStandardMaterial({
    map: lightwellChasmTex,
    roughness: 0.76,
    metalness: 0.06,
    envMapIntensity: 0.28
  });

  const rightVistaTex = createRightExteriorVistaTexture(THREE);
  const rightVistaMat = new THREE.MeshStandardMaterial({
    map: rightVistaTex,
    emissive: '#e8f4fc',
    emissiveMap: rightVistaTex,
    emissiveIntensity: 0.42, // Bright tropical exterior sky daylight (stays < 0.92 bloom threshold!)
    roughness: 0.90,
    metalness: 0.0,
    side: THREE.FrontSide
  });

  const passageDepthTex = createPassagewayDepthTexture(THREE);
  const passageDepthMat = new THREE.MeshStandardMaterial({
    map: passageDepthTex,
    emissive: '#9ca4ac',
    emissiveMap: passageDepthTex,
    emissiveIntensity: 0.18,
    roughness: 0.84,
    metalness: 0.04
  });

  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: createLinearAOTexture(THREE),
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });

  const warmInteriorGlowMat = new THREE.MeshStandardMaterial({
    color: '#f5d292',
    emissive: '#ffcf76',
    emissiveIntensity: 1.05,
    roughness: 0.5
  });

  const patioChairMat = new THREE.MeshStandardMaterial({
    color: '#d4d6d8',
    roughness: 0.62,
    metalness: 0.08
  });

  // ==========================================================================
  // PART 1: SEAMLESS MATTE CONCRETE COURTYARD DECK & AO STRIPS (y = yGF+0.029)
  // Strictly wraps OUTSIDE boardFrame [-153.11..-146.09] x [5.89..12.91] -> ZERO Z-fighting!
  // ==========================================================================
  {
    const deckY = yGF + 0.029;
    // Left curb line runs from (-141.40, 9.40) to (-148.10, 14.95)
    // Right guardrail runs along x = -153.32 from z = 2.0 to z = 10.30
    // Build 4 crisp non-overlapping matte concrete perimeter deck slabs cleanly inside the courtyard:

    // 1A. Foreground concrete deck (between camera z=2.0 and chessboard North edge z=5.89)
    // Covers x in [-153.32, -142.80], z in [2.00, 5.89] (eliminates foreground glossy indoor tile!)
    const fgDeck = new THREE.Mesh(new THREE.PlaneGeometry(10.52, 3.89), concreteDeckMat);
    fgDeck.position.set(-148.06, deckY, 3.945);
    fgDeck.rotation.set(-Math.PI / 2, 0, 0);
    fgDeck.receiveShadow = true;
    root.add(fgDeck);

    // 1B. Right slim concrete concrete walkway strip between chessboard West edge (-153.11) and right curb (-153.35)
    const rStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 7.05), concreteDeckMat);
    rStrip.position.set(-153.27, deckY, 9.415);
    rStrip.rotation.set(-Math.PI / 2, 0, 0);
    rStrip.receiveShadow = true;
    root.add(rStrip);

    // 1C. Rear matte-concrete courtyard apron (behind chessboard South edge z=12.91 to piers/stairwell z=15.05)
    // Strictly stays WEST of the Left Curb line (-148.10 at z=14.95, -145.64 at z=12.91)!
    const rearShape = new THREE.Shape();
    // Shape in (x, -z) plane for rotation.x = -PI/2
    rearShape.moveTo(-153.35, -12.91);
    rearShape.lineTo(-145.64, -12.91);
    rearShape.lineTo(-148.10, -14.95);
    rearShape.lineTo(-153.35, -14.95);
    rearShape.closePath();
    const rearGeo = new THREE.ShapeGeometry(rearShape);
    // Normalize planar UVs to world meters (~3m tile scale)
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

    // 1D. Left courtyard deck wedge (between chessboard East edge x=-146.09 and Left Curb line!)
    // At z=5.89, curb is off-line toward (-141.40, 9.40); connect cleanly from (-146.09, 5.89) -> (-142.80, 5.89) -> (-141.40, 9.40) -> (-145.64, 12.91) -> (-146.09, 12.91)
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
    const spanLen = Math.hypot(dx, dz); // ~8.70m continuous balustrade run
    const midX = (x0 + x1) * 0.5;
    const midZ = (z0 + z1) * 0.5;
    // Direction vector along balustrade (from near-left to Left Pier)
    const ux = dx / spanLen;
    const uz = dz / spanLen;
    // Outward normal pointing into the open lightwell void (South-East, camera-left)
    // Check: (uz, -ux) = (+0.638, +0.770) -> points +X, +Z (South-East into lightwell!)
    const nx = uz;
    const nz = -ux;
    // Rotation around Y so local +Z aligns with (ux, uz) and local +X aligns with (nx, nz)?
    // Three.js rotation.y = theta maps local (0,0,1) -> (sin(theta), 0, cos(theta)) and local (1,0,0) -> (cos(theta), 0, -sin(theta))
    const rotY = Math.atan2(ux, uz);

    // Unified local container for the entire Left Curb + Tempered-Glass Balustrade assembly
    // Local +Z = along balustrade (near-left -> Left Pier); local +X = outward into lightwell; local -X = inward toward courtyard!
    const railLineX = midX + nx * 0.14;
    const railLineZ = midZ + nz * 0.14;
    const railContainer = new THREE.Group();
    railContainer.position.set(railLineX, yGF, railLineZ);
    railContainer.rotation.set(0, rotY, 0);
    root.add(railContainer);

    // 2A. Low Textured Exposed-Aggregate Concrete Lightwell Curb (0.22m tall x 0.30m wide)
    placeMesh(railContainer, new THREE.BoxGeometry(0.30, 0.21, spanLen + 0.16), curbConcreteMat, 0.0, 0.115, 0.0);
    // Crisp beveled concrete curb top cap
    placeMesh(railContainer, new THREE.BoxGeometry(0.26, 0.032, spanLen + 0.12), curbConcreteMat, 0.0, 0.226, 0.0);
    // Dark recessed drip shadow trim along outer curb drop edge
    placeMesh(railContainer, new THREE.BoxGeometry(0.04, 0.16, spanLen + 0.12), darkSkirtMat, 0.155, 0.09, 0.0);
    // Grounded soft AO shadow strip hugging inner courtyard side of curb (zero Euler gimbal risk!)
    placeMesh(railContainer, new THREE.PlaneGeometry(0.42, spanLen), aoShadowMat, -0.30, 0.032, 0.0, -Math.PI / 2, 0, 0, 4);

    // 2B. Clear Tempered-Glass Balustrade Panels + Brushed Stainless Posts, Clamps & Tubular Handrail
    const bayCount = 7;
    const bayLen = spanLen / bayCount;
    const postGeo = new THREE.BoxGeometry(0.046, 1.06, 0.046);
    const postFootGeo = new THREE.BoxGeometry(0.11, 0.022, 0.11);
    const clampGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.042, 8);
    const bracketArmGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.095, 6);
    const glassGeo = new THREE.BoxGeometry(0.016, 0.88, bayLen - 0.06);

    for (let i = 0; i <= bayCount; i++) {
      const lz = -spanLen * 0.5 + i * bayLen;
      // Vertical brushed-stainless structural stanchion post
      placeMesh(railContainer, postGeo, brushedStainlessMat, 0.0, 0.76, lz);
      // Bolted stainless base shoe flange on top of concrete curb
      placeMesh(railContainer, postFootGeo, brushedStainlessMat, 0.0, 0.242, lz);
      // Inward-offset angled bracket supporting the circular stainless top handrail
      placeMesh(railContainer, bracketArmGeo, brushedStainlessMat, -0.040, 1.24, lz, 0, 0, Math.PI * 0.34);
    }

    for (let i = 0; i < bayCount; i++) {
      const lzMid = -spanLen * 0.5 + (i + 0.5) * bayLen;
      // Clear tempered glass panel (between curb y+0.30 and top stainless rail y+1.18)
      placeMesh(railContainer, glassGeo, clearTemperedGlassMat, 0.0, 0.74, lzMid, 0, 0, 0, 2);

      // 4 circular brushed-stainless glass spider clamp fixings per panel
      const halfSpan = bayLen * 0.41;
      for (const sgn of [-1, 1]) {
        for (const cy of [0.42, 1.04]) {
          placeMesh(railContainer, clampGeo, brushedStainlessMat, 0.0, cy, lzMid + halfSpan * sgn, 0, 0, Math.PI / 2);
        }
      }
    }

    // Continuous brushed-stainless top tubular handrail (slightly offset inward toward courtyard)
    const topTubeGeo = new THREE.CylinderGeometry(0.031, 0.031, spanLen + 0.12, 12);
    placeMesh(railContainer, topTubeGeo, brushedStainlessMat, -0.070, 1.27, 0, Math.PI / 2, 0, 0);

    // Main post-cap stainless top rail (directly crowning stanchions)
    const capTubeGeo = new THREE.CylinderGeometry(0.022, 0.022, spanLen + 0.10, 10);
    placeMesh(railContainer, capTubeGeo, brushedStainlessMat, 0.0, 1.29, 0, Math.PI / 2, 0, 0);

    // Secondary horizontal mid-upper & lower stainless stiffening bars
    const midBarGeo = new THREE.CylinderGeometry(0.013, 0.013, spanLen + 0.06, 8);
    placeMesh(railContainer, midBarGeo, brushedStainlessMat, 0.0, 1.15, 0, Math.PI / 2, 0, 0);
    placeMesh(railContainer, midBarGeo, brushedStainlessMat, 0.0, 0.34, 0, Math.PI / 2, 0, 0);

    // 2C. OPEN MULTI-LEVEL LIGHTWELL VOID CHASM (strictly OUTSIDE the left concrete curb!)
    // Covers the triangular/trapezoidal open chasm between Left Curb and Tai Er facade (z = 14.95)
    // and far-left lightwell wall (x = -140.4) at y = yGF + 0.032 (above solid GF slab, strictly outside curb!).
    const chasmShape = new THREE.Shape();
    // Shape in (x, -z) for rotation.x = -PI/2
    chasmShape.moveTo(x0 + nx * 0.28, -(z0 + nz * 0.28));
    chasmShape.lineTo(x1 + nx * 0.28, -(z1 + nz * 0.28));
    chasmShape.lineTo(-140.4, -14.95);
    chasmShape.lineTo(-140.4, -9.40);
    chasmShape.closePath();
    const chasmGeo = new THREE.ShapeGeometry(chasmShape);
    // Project clean UVs: U = perpendicular distance outward from curb (0..6.5m -> 0..1), V = along curb
    const cPos = chasmGeo.attributes.position;
    const cUv = chasmGeo.attributes.uv;
    for (let i = 0; i < cPos.count; i++) {
      const wx = cPos.getX(i);
      const wz = -cPos.getY(i);
      const distOut = (wx - (x0 + nx * 0.28)) * nx + (wz - (z0 + nz * 0.28)) * nz;
      const distAlong = (wx - x0) * ux + (wz - z0) * uz;
      cUv.setXY(i, Math.max(0, Math.min(1, distOut / 6.2)), Math.max(0, Math.min(1, distAlong / spanLen)));
    }
    const chasmMesh = new THREE.Mesh(chasmGeo, lightwellChasmMat);
    chasmMesh.position.set(0, yGF + 0.032, 0);
    chasmMesh.rotation.set(-Math.PI / 2, 0, 0);
    root.add(chasmMesh);

    // Far-left bright sky-lit lightwell return wall (x = -140.4, z = 8.8..15.05, seals Busking/SportsDirect!)
    placeMesh(
      root,
      new THREE.BoxGeometry(0.28, 8.6, 6.4),
      whitePierMat,
      -140.35,
      yGF + 4.30,
      11.95
    );
    // Horizontal lower-level lightwell architectural reveal band on far-left return wall
    placeMesh(
      root,
      new THREE.BoxGeometry(0.32, 0.16, 6.3),
      shadedConcreteMat,
      -140.36,
      yGF + 2.95,
      11.95
    );
  }

  // ==========================================================================
  // PART 3: UPPER-LEFT MATTE-BLACK TAI ER FACADE + STACKED 3D GLOWING CHANNEL
  //         LETTERS "太二 / SICHUAN CUISINE / TAI ER" (ACROSS LIGHTWELL GAP!)
  // Placed along z = 14.95 (25cm strictly IN FRONT of 1F Void South edge z = 15.20
  // and 4.45m IN FRONT of SportsDirect z = 19.40 -> ZERO slab clipping, ZERO SportsDirect!)
  // ==========================================================================
  {
    const taiZ = 14.95;
    const taiLeftX = -140.30;
    const taiRightX = -148.12;
    const taiW = Math.abs(taiRightX - taiLeftX); // 7.82m wide
    const taiCx = (taiLeftX + taiRightX) * 0.5;  // -144.21

    // 3A. Main Full-Height Matte-Black Architectural Facade Backing (y = 6.0 .. 14.6)
    // Upper continuous matte-black billboard & architectural wall (y = 8.45 .. 14.60)
    placeMesh(
      root,
      new THREE.BoxGeometry(taiW, 6.18, 0.36),
      taiErBlackMat,
      taiCx,
      yGF + 5.54, // y = 11.54 -> spans 8.45..14.63 (cy = 11.54 -> F2_ue visible on G!)
      taiZ + 0.18
    );

    // Lower dark recessed dining terrace backing wall behind opposite balcony (y = 6.0 .. 8.5)
    placeMesh(
      root,
      new THREE.BoxGeometry(taiW, 2.55, 0.24),
      taiErBlackMat,
      taiCx,
      yGF + 1.28,
      taiZ + 0.85
    );
    // Dark side & ceiling enclosure for Tai Er lower dining terrace
    placeMesh(
      root,
      new THREE.BoxGeometry(0.32, 2.55, 0.95),
      taiErBlackMat,
      taiRightX + 0.16,
      yGF + 1.28,
      taiZ + 0.45
    );
    placeMesh(
      root,
      new THREE.BoxGeometry(taiW, 0.16, 0.95),
      darkSkirtMat,
      taiCx,
      yGF + 2.48,
      taiZ + 0.45
    );
    // Warm sunlit restaurant interior accent strip visible at upper-far-left (matches warm amber booth in ref photo!)
    placeMesh(
      root,
      new THREE.PlaneGeometry(1.45, 0.88),
      warmInteriorGlowMat,
      -142.35,
      yGF + 5.95,
      taiZ - 0.01,
      0,
      Math.PI,
      0
    );
    // Dark soffit frame boxing the warm far-left opening
    placeMesh(
      root,
      new THREE.BoxGeometry(1.56, 0.10, 0.16),
      darkSkirtMat,
      -142.35,
      yGF + 5.48,
      taiZ - 0.03
    );

    // 3B. Opposite-Side Concrete Balcony Edge + Tempered-Glass Rail + Dining Chairs across the Lightwell Gap
    // (Matches the sleek glass balustrade & patio chairs seen directly under the Tai Er sign in POV-05!)
    placeMesh(
      root,
      new THREE.BoxGeometry(taiW, 0.24, 0.26),
      shadedConcreteMat,
      taiCx,
      yGF + 0.14,
      taiZ - 0.12
    );
    // Opposite balcony clear glass rail & brushed stainless top rail (y = 6.26..7.45)
    placeMesh(
      root,
      new THREE.PlaneGeometry(taiW - 0.2, 1.05),
      clearTemperedGlassMat,
      taiCx,
      yGF + 0.82,
      taiZ - 0.16,
      0,
      Math.PI,
      0,
      2
    );
    placeMesh(
      root,
      new THREE.CylinderGeometry(0.026, 0.026, taiW, 10),
      brushedStainlessMat,
      taiCx,
      yGF + 1.38,
      taiZ - 0.16,
      0,
      0,
      Math.PI / 2
    );
    placeMesh(
      root,
      new THREE.CylinderGeometry(0.014, 0.014, taiW, 8),
      brushedStainlessMat,
      taiCx,
      yGF + 1.24,
      taiZ - 0.16,
      0,
      0,
      Math.PI / 2
    );
    const oppPostGeo = new THREE.BoxGeometry(0.04, 1.16, 0.04);
    for (let ox = -147.6; ox <= -141.0; ox += 1.65) {
      placeMesh(root, oppPostGeo, brushedStainlessMat, ox, yGF + 0.82, taiZ - 0.16);
    }

    // 2 compact bistro tables & 4 pale modern dining chairs subtly visible behind the opposite glass rail
    const chairSeatGeo = new THREE.BoxGeometry(0.42, 0.05, 0.40);
    const chairBackGeo = new THREE.BoxGeometry(0.42, 0.42, 0.05);
    const chairLegGeo = new THREE.CylinderGeometry(0.016, 0.014, 0.44, 6);
    const tableTopGeo = new THREE.BoxGeometry(0.68, 0.045, 0.62);
    const tableLegGeo = new THREE.CylinderGeometry(0.032, 0.042, 0.72, 8);
    for (const tx of [-144.1, -146.1]) {
      const tz = taiZ + 0.34;
      placeMesh(root, tableTopGeo, darkSkirtMat, tx, yGF + 0.74, tz);
      placeMesh(root, tableLegGeo, darkSkirtMat, tx, yGF + 0.38, tz);
      for (const sgn of [-1, 1]) {
        const cx = tx + sgn * 0.48;
        placeMesh(root, chairSeatGeo, patioChairMat, cx, yGF + 0.46, tz);
        placeMesh(root, chairBackGeo, patioChairMat, cx + sgn * 0.18, yGF + 0.68, tz, 0, Math.PI / 2, 0);
        placeMesh(root, chairLegGeo, darkSkirtMat, cx - 0.14, yGF + 0.23, tz - 0.14);
        placeMesh(root, chairLegGeo, darkSkirtMat, cx + 0.14, yGF + 0.23, tz + 0.14);
      }
    }

    // 3C. HERO ILLUMINATED 3D CHANNEL-LETTER SIGN: "太二 / SICHUAN CUISINE / TAI ER"
    // Centered cleanly at x = -146.05, y = 10.65 (yGF + 4.65), z = 14.95 facing -Z (toward camera!)
    // Projects to upper-left sx = 14%..26%, sy = 67%..92% — dead-on match to real POV-05!
    const signX = -146.05;
    const signY = yGF + 4.65;
    const signW = 3.55;
    const signH = 2.66;

    // 3D recessed dark mounting box (gives real physical standoff relief on the black facade)
    placeMesh(
      root,
      new THREE.BoxGeometry(signW + 0.18, signH + 0.14, 0.11),
      darkSkirtMat,
      signX,
      signY,
      taiZ - 0.03
    );

    // 3D sculpted dimensional channel-letter backing pads behind each row for side-view depth
    placeMesh(
      root,
      new THREE.BoxGeometry(signW * 0.78, signH * 0.36, 0.09),
      darkSkirtMat,
      signX,
      signY + signH * 0.22,
      taiZ - 0.08
    );
    placeMesh(
      root,
      new THREE.BoxGeometry(signW * 0.72, signH * 0.11, 0.08),
      darkSkirtMat,
      signX,
      signY - signH * 0.10,
      taiZ - 0.075
    );
    placeMesh(
      root,
      new THREE.BoxGeometry(signW * 0.76, signH * 0.24, 0.09),
      darkSkirtMat,
      signX,
      signY - signH * 0.30,
      taiZ - 0.08
    );

    // Front glowing channel-letter faceplane (rotation.y = Math.PI so normal points -Z toward camera, UNFLIPPED!)
    // Double-check UV orientation: PlaneGeometry facing +Z has U=0 at -X (left), U=1 at +X (right).
    // Rotating by Math.PI around Y flips +Z -> -Z AND swaps +X -> -X, so U=0 sits at +X (camera-LEFT!)
    // and U=1 sits at -X (camera-RIGHT!) -> 100% CORRECT LEFT-TO-RIGHT READING FROM CAMERA!
    placeMesh(
      root,
      new THREE.PlaneGeometry(signW, signH),
      taiErSignMat,
      signX,
      signY,
      taiZ - 0.132,
      0,
      Math.PI,
      0
    );
  }

  // ==========================================================================
  // PART 4: CENTER-BACK TWO CRISP WHITE ARCHITECTURAL PIERS FRAMING A RECESSED
  //         SHADED CONCRETE STAIRWELL (LEFT) & SHADED PASSAGEWAY (RIGHT)
  // Strictly clears chessboard SW corner (-153.11, 12.91) and strictly encloses
  // inside 1F Void (x >= -153.35, z <= 14.95) so ZERO 1F slab/duct/Wilford leaks!
  // ==========================================================================
  {
    // 4A. LEFT CRISP WHITE ARCHITECTURAL PIER (sx = 30.4%..34.0%, rises cleanly y = 6.0..14.6)
    const lpX = -148.68;
    const lpZ = 15.42;
    const lpW = 0.96;
    const lpD = 0.96;
    // Split pier cleanly into GF shaft (y=6.0..10.4) & upper shaft (y=10.4..14.6) so bounding centers stay strictly in F1/F2!
    placeMesh(root, new THREE.BoxGeometry(lpW, 4.40, lpD), whitePierMat, lpX, yGF + 2.20, lpZ);
    placeMesh(root, new THREE.BoxGeometry(lpW, 4.25, lpD), whitePierMat, lpX, yGF + 6.52, lpZ);
    // Dark recessed architectural shadow reveal joint separating Left Pier from black Tai Er facade
    placeMesh(root, new THREE.BoxGeometry(0.14, 8.60, 0.42), darkSkirtMat, -148.14, yGF + 4.30, 15.05);
    // Dark recessed base skirting reveal + grounded AO shadow
    placeMesh(root, new THREE.BoxGeometry(lpW + 0.02, 0.09, lpD + 0.02), darkSkirtMat, lpX, yGF + 0.065, lpZ);
    placeMesh(root, new THREE.PlaneGeometry(1.26, 1.26), aoShadowMat, lpX, yGF + 0.032, lpZ - 0.14, -Math.PI / 2, 0, 0, 4);

    // 4B. RIGHT CRISP WHITE ARCHITECTURAL PIER (sx = 53.8%..56.9%, rises cleanly y = 6.0..14.6)
    const rpX = -153.85;
    const rpZ = 10.76;
    const rpW = 1.00;
    const rpD = 1.04;
    placeMesh(root, new THREE.BoxGeometry(rpW, 4.40, rpD), whitePierMat, rpX, yGF + 2.20, rpZ);
    placeMesh(root, new THREE.BoxGeometry(rpW, 4.25, rpD), whitePierMat, rpX, yGF + 6.52, rpZ);
    // Crisp satin-silver vertical trim bead where Right Pier meets the right glazed curtain wall
    placeMesh(root, new THREE.BoxGeometry(0.06, 8.60, 0.06), brushedStainlessMat, -153.35, yGF + 4.30, 10.24);
    // Dark recessed base skirting reveal + grounded AO shadow
    placeMesh(root, new THREE.BoxGeometry(rpW + 0.02, 0.09, rpD + 0.02), darkSkirtMat, rpX, yGF + 0.065, rpZ);
    placeMesh(root, new THREE.PlaneGeometry(1.28, 1.28), aoShadowMat, rpX + 0.14, yGF + 0.032, rpZ, -Math.PI / 2, 0, 0, 4);

    // 4C. RECESSED SHADED CONCRETE STAIRWELL (LEFT HALF) & PASSAGEWAY (RIGHT HALF)
    // Oriented squarely in the camera-aligned courtyard portal frame!
    // Portal center at (f = 12.6, r = -1.72), facing -F directly toward camera!
    // Check: Left Pier inner corner (-149.15, 14.95) is at (f=11.63, r=-4.53)
    //        Right Pier inner corner (-153.35, 11.25) is at (f=11.55, r=+1.10)
    //        Chessboard SW tip (-153.11, 12.91) is at (f=12.65, r=-0.16)
    // So stairwell starts at f = 12.50 (r = -4.50..-1.65 -> >1.1m clear behind board!),
    // and open shaded passageway floor continues smoothly at y = yGF + 0.029 from f = 12.50 to f = 15.85!
    const [portalCx, portalCz] = frToXZ(11.60, -1.72);
    const portalGroup = new THREE.Group();
    portalGroup.position.set(portalCx, yGF, portalCz);
    // Align portalGroup local -Z along -F (toward camera), so local +Z goes deeper into stairwell (+F),
    // and local +X goes along +R (camera-RIGHT)!
    // Check Three.js rotation.y = CAM_YAW:
    //   local (0,0,-1) -> (-sin(yaw), 0, -cos(yaw)) = (Fx, 0, Fz) = +F!
    //   local (1,0,0)  -> (cos(yaw), 0, -sin(yaw))  = (Rx, 0, Rz) = +R!
    // So with rotation.y = CAM_YAW: local -Z is +F (DEEPER into portal!), local +X is +R (RIGHT)!
    portalGroup.rotation.set(0, CAM_YAW, 0);
    root.add(portalGroup);

    // Coordinates inside portalGroup:
    //   x = r - (-1.72): Left Pier inner face is x = -2.82, Stair/Pass divider is x = +0.08, Right Pier inner face is x = +2.82
    //   z = -(f - 11.60): Pier front line is z = 0.0, Stairwell start is z = -0.95 (f=12.55), Back wall is z = -4.25 (f=15.85)!

    // Shaded concrete floor slab running back into the recessed passageway (strictly behind Board SW z <= -1.2!)
    placeMesh(portalGroup, new THREE.BoxGeometry(5.80, 0.05, 3.15), shadedConcreteMat, 0.0, 0.005, -2.72);

    // Side wing walls enclosing the recessed stairwell (left x = -2.86) and passageway (right x = +2.86)
    placeMesh(portalGroup, new THREE.BoxGeometry(0.18, 6.20, 4.35), shadedConcreteMat, -2.88, 3.10, -2.15);
    placeMesh(portalGroup, new THREE.BoxGeometry(0.18, 6.20, 4.35), shadedConcreteMat, +2.88, 3.10, -2.15);

    // --- LEFT HALF (x = -2.78 .. +0.02): 14-STEP ASCENDING SHADED CONCRETE STAIRWELL ---
    const stepCount = 14;
    const stepW = 2.78;
    const stepRun = 0.23;
    const stepRise = 0.225;
    const stairStartZ = -0.95; // f = 12.55 (100% clear behind chessboard!)
    const treadGeo = new THREE.BoxGeometry(stepW, 0.055, stepRun + 0.02);
    const riserGeo = new THREE.BoxGeometry(stepW, stepRise, 0.045);
    const nosingGeo = new THREE.BoxGeometry(stepW, 0.024, 0.032);

    for (let s = 0; s < stepCount; s++) {
      const sy = (s + 1) * stepRise;
      const sz = stairStartZ - s * stepRun;
      // Vertical concrete riser
      placeMesh(portalGroup, riserGeo, stairRiserMat, -1.39, sy - stepRise * 0.5, sz);
      // Horizontal matte concrete tread
      placeMesh(portalGroup, treadGeo, stairTreadMat, -1.39, sy - 0.022, sz - stepRun * 0.5);
      // Crisp dark anti-slip stair nosing edge strip
      placeMesh(portalGroup, nosingGeo, stairNosingMat, -1.39, sy - 0.008, sz - 0.015);
    }

    // Solid concrete stair underside mass (swallows background clutter cleanly!)
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.08, 3.25, 1.45), stairRiserMat, -1.39, 1.62, -3.55);
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.08, 1.75, 1.35), stairRiserMat, -1.39, 0.87, -2.35);

    // Upper stair landing slab (at top of 14th step, y = 3.15) & shaded rear stairwell wall
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.10, 0.22, 0.90), shadedConcreteMat, -1.39, 3.06, -4.10);
    placeMesh(portalGroup, new THREE.BoxGeometry(stepW + 0.20, 6.20, 0.18), stairRiserMat, -1.39, 3.10, -4.32);

    // Concrete stringer curb + angled brushed-stainless stair handrail separating stairwell from passageway (x = +0.06)
    const stairLen = Math.hypot(stepCount * stepRun, stepCount * stepRise);
    const stairSlope = Math.atan2(stepCount * stepRise, stepCount * stepRun);
    const stairMidY = (stepCount * stepRise) * 0.5;
    const stairMidZ = stairStartZ - (stepCount * stepRun) * 0.5;
    placeMesh(
      portalGroup,
      new THREE.BoxGeometry(0.14, 0.34, stairLen + 0.18),
      shadedConcreteMat,
      0.06,
      stairMidY + 0.04,
      stairMidZ,
      stairSlope,
      0,
      0
    );
    // Vertical solid concrete divider wall beneath stair stringer
    placeMesh(portalGroup, new THREE.BoxGeometry(0.14, 2.85, 2.20), stairRiserMat, 0.06, 1.42, -3.20);
    // Brushed stainless angled top handrail & mid bar on stair divider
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
    const stairPostGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.88, 8);
    for (const frac of [0.05, 0.50, 0.95]) {
      const py = frac * stepCount * stepRise + 0.52;
      const pz = stairStartZ - frac * stepCount * stepRun;
      placeMesh(portalGroup, stairPostGeo, brushedStainlessMat, 0.06, py, pz);
    }

    // --- RIGHT HALF (x = +0.14 .. +2.78): RECESSED SHADED PASSAGEWAY & HORIZONTAL LANDING BEAM ---
    // Deep recessed softly lit indoor mall corridor backdrop at z = -4.24 (f = 15.84, strictly in front of Wilford!)
    placeMesh(
      portalGroup,
      new THREE.PlaneGeometry(2.74, 3.65),
      passageDepthMat,
      1.46,
      1.82,
      -4.22,
      0,
      0,
      0
    );

    // Crisp horizontal concrete landing / mezzanine fascia lintel spanning across passageway (y = 3.55..4.12)
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 0.58, 0.42), whitePierMat, 1.44, 3.84, -0.55);
    // Recessed shaded soffit ceiling inside the passageway (y = 3.56, z = -0.55..-4.25)
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 0.16, 3.80), stairRiserMat, 1.44, 3.60, -2.40);
    // Warm recessed soffit downlight strip tucked under the passageway lintel
    placeMesh(portalGroup, new THREE.PlaneGeometry(1.50, 0.14), warmInteriorGlowMat, 1.44, 3.51, -1.65, Math.PI / 2, 0, 0);

    // Dark vertical slatted handrail along the right inner wall of the shaded passageway (matches ref photo!)
    const passRailBarGeo = new THREE.BoxGeometry(0.03, 0.035, 3.20);
    placeMesh(portalGroup, passRailBarGeo, darkSteelBeamMat, 2.72, 1.05, -2.55);
    placeMesh(portalGroup, passRailBarGeo, darkSteelBeamMat, 2.72, 0.18, -2.55);
    const passPicketGeo = new THREE.BoxGeometry(0.022, 0.88, 0.022);
    for (let pz = -1.10; pz >= -4.00; pz -= 0.24) {
      placeMesh(portalGroup, passPicketGeo, darkSteelBeamMat, 2.72, 0.61, pz);
    }

    // Upper shaded 1F stairwell gallery above the horizontal landing beam (y_local = 4.12..5.42)
    // Gives authentic two-storey depth inside the stairwell void strictly under the 1F ceiling!
    placeMesh(portalGroup, new THREE.BoxGeometry(2.86, 1.45, 0.18), stairRiserMat, 1.44, 4.80, -4.26);
    placeMesh(portalGroup, new THREE.BoxGeometry(2.84, 0.04, 0.04), darkSteelBeamMat, 1.44, 5.04, -0.58);
    for (let px = 0.22; px <= 2.66; px += 0.22) {
      placeMesh(portalGroup, new THREE.BoxGeometry(0.02, 0.90, 0.02), darkSteelBeamMat, px, 4.58, -0.58);
    }

    // 4D. RECESSED SHADED CONCRETE UPPER HEADER & SOFFIT (y_local = 5.42..8.62 -> y = 11.42..14.62)
    // Recessed 0.40m behind the two bright-white piers so both white piers retain crisp full-height
    // vertical silhouettes from floor to top edge while 100% masking the 1F slab edge/duct behind!
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 3.22, 0.36), shadedConcreteMat, 0.0, 7.03, -0.45);
    // Shaded underside soffit cap closing the upper stairwell ceiling cleanly at y = yGF + 5.42
    placeMesh(portalGroup, new THREE.BoxGeometry(5.86, 0.16, 4.15), stairRiserMat, 0.0, 5.42, -2.35);
  }

  // ==========================================================================
  // PART 5: RIGHT BRUSHED-STAINLESS VERTICAL PICKET GUARDRAIL + MULTI-STOREY
  //         TRANSPARENT GLASS CURTAIN WALL + SLENDER DIAGONAL STEEL I-BEAM
  //         STRUTS/LOUVERS + BRIGHT SUNLIT EXTERIOR DEPTH (x = -153.32..-154.45)
  // Strictly clears chessboard West edge (-153.11) by 21cm & strictly masks
  // South Duct (-154.5), Baffle W (-155.6), 1F Void W edge (-153.5) & HangSign!
  // ==========================================================================
  {
    const zStart = 1.80;
    const zEnd = 10.30;
    const wallLen = zEnd - zStart; // 8.50m soaring right courtyard wall
    const zMid = (zStart + zEnd) * 0.5; // 6.05
    const guardX = -153.32;
    const glassX = -153.76;
    const vistaX = -154.42;

    // 5A. Foreground Low Concrete Curb + Brushed-Stainless Vertical Picket Guardrail (x = -153.32)
    placeMesh(root, new THREE.BoxGeometry(0.16, 0.13, wallLen + 0.10), curbConcreteMat, guardX, yGF + 0.075, zMid);
    // Grounded soft AO contact shadow strip along inner side of right curb
    placeMesh(
      root,
      new THREE.PlaneGeometry(0.34, wallLen),
      aoShadowMat,
      guardX + 0.22,
      yGF + 0.032,
      zMid,
      -Math.PI / 2,
      0,
      0,
      4
    );

    // Continuous brushed-stainless horizontal guardrail tubes (top rail, secondary upper rail, bottom rail)
    placeMesh(
      root,
      new THREE.CylinderGeometry(0.028, 0.028, wallLen + 0.06, 12),
      brushedStainlessMat,
      guardX,
      yGF + 1.22,
      zMid,
      Math.PI / 2,
      0,
      0
    );
    placeMesh(
      root,
      new THREE.CylinderGeometry(0.016, 0.016, wallLen + 0.04, 8),
      brushedStainlessMat,
      guardX,
      yGF + 1.06,
      zMid,
      Math.PI / 2,
      0,
      0
    );
    placeMesh(
      root,
      new THREE.CylinderGeometry(0.016, 0.016, wallLen + 0.04, 8),
      brushedStainlessMat,
      guardX,
      yGF + 0.26,
      zMid,
      Math.PI / 2,
      0,
      0
    );

    // Vertical stainless structural stanchion posts (spaced ~1.40m) with base plates
    const rPostGeo = new THREE.BoxGeometry(0.044, 1.09, 0.044);
    const rFootGeo = new THREE.BoxGeometry(0.10, 0.020, 0.10);
    for (let pz = zStart + 0.15; pz <= zEnd - 0.05; pz += 1.38) {
      placeMesh(root, rPostGeo, brushedStainlessMat, guardX, yGF + 0.68, pz);
      placeMesh(root, rFootGeo, brushedStainlessMat, guardX, yGF + 0.15, pz);
    }

    // Dense slender vertical brushed-stainless guardrail pickets (every 0.15m -> matches ref photo!)
    const picketGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.80, 6);
    for (let pz = zStart + 0.10; pz <= zEnd - 0.08; pz += 0.15) {
      placeMesh(root, picketGeo, brushedStainlessMat, guardX, yGF + 0.66, pz);
    }

    // Recessed architectural floor slot / dark reveal channel between guardrail and curtain wall
    placeMesh(root, new THREE.BoxGeometry(0.46, 0.05, wallLen), darkSkirtMat, -153.58, yGF + 0.03, zMid);

    // 5B. Multi-Storey Transparent Glass Curtain Wall (y = 6.0 .. 14.6, split cleanly in F1/F2 height bands)
    // Lower glazed tier (y = 6.0 .. 10.3) & upper glazed tier (y = 10.3 .. 14.6)
    placeMesh(
      root,
      new THREE.PlaneGeometry(wallLen + 0.4, 4.30),
      curtainGlassMat,
      glassX,
      yGF + 2.15,
      zMid,
      0,
      Math.PI / 2,
      0,
      2
    );
    placeMesh(
      root,
      new THREE.PlaneGeometry(wallLen + 0.4, 4.30),
      curtainGlassMat,
      glassX,
      yGF + 6.45,
      zMid,
      0,
      Math.PI / 2,
      0,
      2
    );

    // Slim anodized vertical curtain-wall mullions & horizontal floor transoms
    const vMullionGeo = new THREE.BoxGeometry(0.09, 8.60, 0.055);
    for (let mz = zStart; mz <= zEnd + 0.05; mz += 1.42) {
      placeMesh(root, vMullionGeo, darkSteelBeamMat, glassX, yGF + 4.30, mz);
    }
    const hTransomGeo = new THREE.BoxGeometry(0.11, 0.075, wallLen + 0.4);
    for (const ty of [yGF + 1.75, yGF + 3.95, yGF + 6.15, yGF + 8.35]) {
      placeMesh(root, hTransomGeo, darkSteelBeamMat, glassX, ty, zMid);
    }

    // 5C. SLENDER 3D FLANGED DIAGONAL STEEL I-BEAM STRUTS & ARCHITECTURAL LOUVERS
    // Tilted rotation.x = +0.34 rad (~19.5 deg) so struts sweep cleanly top-left to bottom-right (\)
    // in camera screen space — matching the iconic angled steel curtain wall in POV-05!
    const diagTilt = 0.34;
    const beamH = 9.10;
    const webGeo = new THREE.BoxGeometry(0.16, beamH, 0.024);
    const flangeGeo = new THREE.BoxGeometry(0.026, beamH, 0.088);
    const accentSpineGeo = new THREE.BoxGeometry(0.040, beamH, 0.055);

    // Full-height diagonal I-beams stop cleanly at z = 9.05 (top reaches z = 10.57, anchored INSIDE Right Pier!)
    const strutZs = [2.05, 3.05, 4.05, 5.05, 6.05, 7.05, 8.05, 9.05];
    for (let idx = 0; idx < strutZs.length; idx++) {
      const sz = strutZs[idx];
      const bx = glassX + 0.04;
      const by = yGF + 4.30;
      // Central dark charcoal I-beam web
      placeMesh(root, webGeo, darkSteelBeamMat, bx, by, sz, diagTilt, 0, 0);
      // Front & rear brushed steel I-beam flanges (gives razor-sharp specular architectural highlights!)
      placeMesh(root, flangeGeo, steelFlangeMat, bx + 0.085, by, sz, diagTilt, 0, 0);
      placeMesh(root, flangeGeo, steelFlangeMat, bx - 0.085, by, sz, diagTilt, 0, 0);
      // Every 3rd bay carries a bright satin-silver double-ribbed architectural spine (matches POV-05 right highlight!)
      if (idx % 3 === 1) {
        placeMesh(root, accentSpineGeo, brightSpineMat, bx + 0.115, by, sz - 0.045, diagTilt, 0, 0);
        placeMesh(root, accentSpineGeo, brightSpineMat, bx + 0.115, by, sz + 0.045, diagTilt, 0, 0);
      }
    }
    // Shorter lower-tier diagonal strut bridging the corner bay cleanly into the Right White Pier (top Z <= 10.22!)
    {
      const shortH = 3.60;
      const bx = glassX + 0.04;
      placeMesh(root, new THREE.BoxGeometry(0.16, shortH, 0.024), darkSteelBeamMat, bx, yGF + 1.80, 9.60, diagTilt, 0, 0);
      placeMesh(root, new THREE.BoxGeometry(0.026, shortH, 0.088), steelFlangeMat, bx + 0.085, yGF + 1.80, 9.60, diagTilt, 0, 0);
      placeMesh(root, new THREE.BoxGeometry(0.026, shortH, 0.088), steelFlangeMat, bx - 0.085, yGF + 1.80, 9.60, diagTilt, 0, 0);
    }

    // Slim horizontal exterior silver sun-louver fins set gently behind the glass bays
    const louverBladeGeo = new THREE.BoxGeometry(0.10, 0.018, wallLen);
    for (const ly of [yGF + 2.45, yGF + 3.20, yGF + 4.65, yGF + 5.40, yGF + 6.85, yGF + 7.60]) {
      placeMesh(root, louverBladeGeo, silverLouverMat, glassX - 0.24, ly, zMid, 0, 0, 0.28);
    }

    // 5D. BRIGHT SUNLIT TROPICAL EXTERIOR DEPTH BACKDROP (x = -154.42, facing +X ONLY via FrontSide!)
    // Creates authentic sunlit daylight sky & tropical greenery depth right behind the transparent glass
    // while cleanly sealing off 1UE indoor dark baffles/ducts from POV-05!
    placeMesh(
      root,
      new THREE.PlaneGeometry(wallLen + 0.6, 8.65),
      rightVistaMat,
      vistaX,
      yGF + 4.32,
      zMid,
      0,
      Math.PI / 2,
      0
    );

    // Clean vertical bright-white edge trim capping the near-right outer frame (z = 1.65)
    placeMesh(root, new THREE.BoxGeometry(0.75, 8.65, 0.18), whitePierMat, -154.05, yGF + 4.32, zStart - 0.12);
  }

  return { group: root };
}
