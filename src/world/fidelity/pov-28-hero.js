// ============================================================================
// ROUND-30 360° FREE-ROAM HERO MODULE: POV-28 (1F Highstreet South Concourse)
// Cleanly de-staged for seamless 360° Rainforest <-> Highstreet walkability:
//  1. Iconic curving Highstreet 1F horizontal-banded rectangular porcelain-granite
//     floor runner (y = floorY + 0.028) w/ smooth convex rounded charcoal corner
//  2. Unburied 6-ring deeply stepped concentric dark slate-blue oval ceiling
//     medallions + milk-glass globe pendants, ribbed cream-beige acoustic ceiling,
//     rounded dark slate-blue bulkhead & louvered storefront soffit (strictly overhead)
//  3. Flush 1F South perimeter storefront finishes (|z| >= 19.5 strictly!):
//     • F349-F350 XIXILI designer lingerie vitrine (x = 68.4..79.0)
//     • F351 NANDO'S flame-grilled portal & concrete pier (x = 57.0..68.4)
//     • F352A STARBUCKS coffee portal & pin-light canopy (x = 51.4..57.0)
// ZERO mid-corridor stage walls, ZERO partitions, ZERO floor-visibility pop-in!
// ============================================================================

function makeCanvasTexture(
  THREE,
  w,
  h,
  drawFn,
  { repeatX = 1, repeatY = 1, srgb = true, clamp = true } = {}
) {
  if (typeof document === 'undefined' || !document.createElement) {
    const data = new Uint8Array([220, 215, 208, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    if (srgb && 'SRGBColorSpace' in THREE) fallback.colorSpace = THREE.SRGBColorSpace;
    fallback.needsUpdate = true;
    return fallback;
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    drawFn(ctx, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && 'SRGBColorSpace' in THREE) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  if (!clamp) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function detRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

// 1. Highstreet 1F Signature Alternating Satin Charcoal / Mid-Grey / Light-Grey / Warm-Ivory Rectangular Tile Runner
//    Wide architectural tile scale (12 transverse bands per tile, repeat=1 on texture, UV scaled in world meters!)
function createBandedRunnerTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    1024,
    (ctx, w, h) => {
      const rand = detRand(2811);
      ctx.fillStyle = '#5a5d62';
      ctx.fillRect(0, 0, w, h);

      // Rich harmonious satin stone palette (kept <= 0.78 luminance so light tiles never glare white!)
      const tones = {
        charcoal: ['#464a50', '#4e5258', '#565a61'],
        mid: ['#6f7277', '#797c81', '#83868b'],
        light: ['#9c9c9a', '#a7a6a2', '#b1b0aa'],
        ivory: ['#c2bdb2', '#cac5ba', '#d0cbc0']
      };
      const rowPattern = [
        ['charcoal', 'charcoal', 'mid', 'charcoal', 'mid'],
        ['mid', 'light', 'ivory', 'light', 'mid'],
        ['ivory', 'light', 'mid', 'ivory', 'light'],
        ['charcoal', 'mid', 'charcoal', 'mid', 'charcoal'],
        ['light', 'ivory', 'light', 'mid', 'ivory'],
        ['mid', 'charcoal', 'mid', 'light', 'charcoal'],
        ['ivory', 'ivory', 'light', 'ivory', 'mid'],
        ['charcoal', 'mid', 'light', 'charcoal', 'mid'],
        ['light', 'mid', 'ivory', 'light', 'mid'],
        ['charcoal', 'charcoal', 'mid', 'light', 'charcoal'],
        ['ivory', 'light', 'ivory', 'mid', 'light'],
        ['mid', 'charcoal', 'mid', 'charcoal', 'mid']
      ];

      const borderW = 34;
      const innerW = w - borderW * 2;
      const numRows = 12; // ~0.38m architectural porcelain plank width per row!
      const rowH = h / numRows;

      // Crisp dark-charcoal perimeter stone borders along both flanks
      ctx.fillStyle = '#4e5258';
      ctx.fillRect(0, 0, borderW, h);
      ctx.fillRect(w - borderW, 0, borderW, h);

      for (let r = 0; r < numRows; r++) {
        const y0 = r * rowH;
        const pat = rowPattern[r % rowPattern.length];
        const segWeights = [0.22, 0.19, 0.22, 0.18, 0.19];
        const shift = (r % 3 - 1) * 0.035;
        let curX = borderW;

        for (let c = 0; c < pat.length; c++) {
          const frac =
            c === pat.length - 1
              ? 1.0 - (curX - borderW) / innerW
              : segWeights[(c + (r % 2)) % segWeights.length] + (c === 0 ? shift : c === 2 ? -shift : 0);
          const tileW = Math.max(54, frac * innerW);
          const drawW = Math.min(w - borderW - curX, tileW);
          if (drawW <= 2) break;

          const toneList = tones[pat[c]];
          const baseHex = toneList[Math.floor(rand() * toneList.length)];
          ctx.fillStyle = baseHex;
          ctx.fillRect(curX + 1.5, y0 + 1.5, drawW - 3.0, rowH - 3.0);

          // Subtle natural stone directional polish gradient across each tile
          const gr = ctx.createLinearGradient(curX, y0, curX + drawW, y0 + rowH);
          gr.addColorStop(0, 'rgba(255,252,246,0.08)');
          gr.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          gr.addColorStop(1, 'rgba(25,28,34,0.08)');
          ctx.fillStyle = gr;
          ctx.fillRect(curX + 1.5, y0 + 1.5, drawW - 3.0, rowH - 3.0);

          // Crisp honed grout seam
          ctx.strokeStyle = 'rgba(42,45,52,0.34)';
          ctx.lineWidth = 2.0;
          ctx.strokeRect(curX + 1.0, y0 + 1.0, drawW - 2.0, rowH - 2.0);

          curX += drawW;
        }

        // Subtle dark-charcoal flank stone joint lines
        ctx.fillStyle = 'rgba(24,26,32,0.28)';
        ctx.fillRect(0, y0, borderW, 2);
        ctx.fillRect(w - borderW, y0, borderW, 2);
      }

      // Fine honed stone mineral texture
      for (let i = 0; i < 6000; i++) {
        const sx = rand() * w;
        const sy = rand() * h;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255,252,246,0.055)' : 'rgba(28,30,36,0.055)';
        ctx.fillRect(sx, sy, 2.0, 2.0);
      }
    },
    { repeatX: 1, repeatY: 1, srgb: true, clamp: false }
  );
}

// Textured honed dark charcoal-slate granite (immune to untextured material pool quantization -> NEVER turns purple!)
function createDarkCharcoalGraniteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      const rand = detRand(2899);
      const gr = ctx.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#44484e');
      gr.addColorStop(0.5, '#4b4f56');
      gr.addColorStop(1, '#3e4248');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2200; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(220,224,230,0.065)' : 'rgba(18,20,24,0.08)';
        ctx.fillRect(rand() * w, rand() * h, 2, 2);
      }
      ctx.strokeStyle = 'rgba(24,26,30,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, w - 2, h - 2);
    },
    { repeatX: 2, repeatY: 2, srgb: true, clamp: false }
  );
}

// Subtle warm cream-ivory marble tile texture (masks orphan legacy floor trim line cleanly!)
function createCreamMarbleMaskTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      const gr = ctx.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#eae6de');
      gr.addColorStop(0.5, '#f0ece4');
      gr.addColorStop(1, '#e5e0d7');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(182,175,164,0.32)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, w - 2, h - 2);
    },
    { repeatX: 4, repeatY: 1, srgb: true, clamp: false }
  );
}

// 2. Finely-Ribbed Cream-Beige Cross-Slat Acoustic Ceiling Texture (16 crisp slats per 512px -> ZERO mipmap wash-out!)
function createRibbedCeilingTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#ded5c3';
      ctx.fillRect(0, 0, w, h);
      const numSlats = 16;
      const pitch = h / numSlats; // 32px per architectural acoustic rib!
      for (let i = 0; i < numSlats; i++) {
        const y = i * pitch;
        // Deep recessed acoustic shadow gap (high contrast so slats stay razor-sharp down the corridor!)
        ctx.fillStyle = '#6f6657';
        ctx.fillRect(0, y, w, 9.5);
        ctx.fillStyle = '#998f7d';
        ctx.fillRect(0, y + 9.5, w, 2.5);
        // Sunlit cream-beige acoustic wood/plaster slat face
        const sg = ctx.createLinearGradient(0, y + 12, 0, y + pitch);
        sg.addColorStop(0, '#f5efe2');
        sg.addColorStop(0.65, '#e8dfd0');
        sg.addColorStop(1, '#cfc5b2');
        ctx.fillStyle = sg;
        ctx.fillRect(0, y + 12, w, pitch - 12);
      }
    },
    { repeatX: 1, repeatY: 1, srgb: true, clamp: false }
  );
}

// 3. High-Contrast 6-Ring Stepped Dark Slate-Blue Concentric Oval Medallion Texture
//    Mapped along Lathe V: 0 (bottom of canvas) = bright warm cream center -> 1 (top) = outer dark slate-blue ring
function createSteppedMedallionTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    256,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#475568';
      ctx.fillRect(0, 0, w, h);

      // 6 bold crisp stepped slate-blue & deep-shadow concentric bands (exact turn_224_03097s.jpg contrast!)
      // Matches the 6 physical 3D Lathe terraces strictly below ceilY!
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        const t0 = 0.14 + (i / steps) * 0.84;
        const t1 = 0.14 + ((i + 1) / steps) * 0.84;
        const yBot = h * (1 - t0);
        const yTop = h * (1 - t1);
        const bandH = yBot - yTop;
        const warmth = Math.max(0, 1 - i / 3.8);

        // Crisp deep dark-slate recessed vertical riser (inner 44% of each step)
        const rDark = Math.round(32 + warmth * 38);
        const gDark = Math.round(41 + warmth * 34);
        const bDark = Math.round(54 + warmth * 22);
        ctx.fillStyle = `rgb(${rDark},${gDark},${bDark})`;
        ctx.fillRect(0, yBot - bandH * 0.46, w, bandH * 0.46);

        // Bold cool slate-blue satin terrace face gently warmed by inner milk-glass globe glow (outer 54%)
        const rLit = Math.round(98 + warmth * 116);
        const gLit = Math.round(112 + warmth * 98);
        const bLit = Math.round(130 + warmth * 56);
        const lg = ctx.createLinearGradient(0, yTop, 0, yBot - bandH * 0.46);
        lg.addColorStop(0, `rgb(${Math.min(255, rLit + 18)},${Math.min(255, gLit + 16)},${Math.min(255, bLit + 12)})`);
        lg.addColorStop(1, `rgb(${Math.max(0, rLit - 18)},${Math.max(0, gLit - 16)},${Math.max(0, bLit - 12)})`);
        ctx.fillStyle = lg;
        ctx.fillRect(0, yTop, w, bandH * 0.54);

        // Crisp bevel highlight edge catching pendant light
        ctx.fillStyle = 'rgba(255,244,218,0.28)';
        ctx.fillRect(0, yTop, w, 2.5);
      }

      // Bright warm cream-gold center ceiling rose dish directly above milk-glass globe
      const cg = ctx.createLinearGradient(0, h, 0, h * 0.85);
      cg.addColorStop(0, '#fffdf4');
      cg.addColorStop(0.65, '#f8ecd4');
      cg.addColorStop(1, '#c8b89a');
      ctx.fillStyle = cg;
      ctx.fillRect(0, h * 0.85, w, h * 0.15);
    },
    { srgb: true, clamp: true }
  );
}

// 4. XIXILI Warm Cream & Champagne-Gold Molded Boutique Interior Backwall (calibrated <= 0.85 albedo so zero bloom washout!)
function createXixiliInteriorTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    512,
    (ctx, w, h) => {
      const wallGr = ctx.createLinearGradient(0, 0, 0, h);
      wallGr.addColorStop(0, '#ede4d5');
      wallGr.addColorStop(0.55, '#e4d8c5');
      wallGr.addColorStop(1, '#d3c2aa');
      ctx.fillStyle = wallGr;
      ctx.fillRect(0, 0, w, h);

      // Warm boutique spotlight cones washing down across the molded cream walls
      for (const sx of [160, 415, 675, 890]) {
        const sp = ctx.createRadialGradient(sx, 68, 12, sx, 160, 215);
        sp.addColorStop(0, 'rgba(255,244,220,0.58)');
        sp.addColorStop(0.6, 'rgba(255,236,200,0.22)');
        sp.addColorStop(1, 'rgba(255,236,200,0.0)');
        ctx.fillStyle = sp;
        ctx.fillRect(sx - 215, 0, 430, 400);
      }

      // Classic French dark-charcoal & champagne-gold upper wall molding panels (turn_224_03097s.jpg!)
      const moldBoxes = [
        [28, 26, 260, 108],
        [308, 26, 270, 108],
        [598, 26, 250, 108],
        [868, 26, 130, 108]
      ];
      for (const [mx, my, mw, mh] of moldBoxes) {
        ctx.fillStyle = '#faeae3';
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeStyle = '#473f3d';
        ctx.lineWidth = 3;
        ctx.strokeRect(mx, my, mw, mh);
        ctx.strokeStyle = '#cea765';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mx + 8, my + 8, mw - 16, mh - 16);
      }

      // Soft pastel boutique lingerie accents inside upper shelf niche
      ctx.fillStyle = '#c8586a';
      ctx.beginPath();
      ctx.ellipse(222, 92, 15, 9, -0.2, 0, Math.PI * 2);
      ctx.ellipse(249, 92, 15, 9, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f7d8e0';
      ctx.fillRect(140, 74, 54, 42);

      // Left backlit cream shelving bay w/ neatly stacked lingerie sets & warm under-shelf glow
      ctx.fillStyle = '#fffdf8';
      ctx.fillRect(36, 152, 460, 286);
      ctx.strokeStyle = '#d3b278';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 152, 460, 286);

      const lingerieCols = ['#f6dde4', '#f8f2e8', '#e5c8d2', '#d7c9bc', '#f2e0d5', '#c8b2be'];
      for (let row = 0; row < 4; row++) {
        const sy = 204 + row * 58;
        ctx.fillStyle = '#e8dcc9';
        ctx.fillRect(46, sy, 440, 6);
        ctx.fillStyle = 'rgba(255,240,204,0.78)';
        ctx.fillRect(46, sy + 6, 440, 5);
        for (let col = 0; col < 7; col++) {
          const bx = 58 + col * 61;
          ctx.fillStyle = lingerieCols[(row * 3 + col) % lingerieCols.length];
          roundRectPath(ctx, bx, sy - 34, 46, 32, 4);
          ctx.fill();
          ctx.strokeStyle = 'rgba(130,105,88,0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Right-center backlit champagne-ivory feature wall w/ brushed-gold XIXILI wordmark
      ctx.fillStyle = '#f8f1e5';
      ctx.fillRect(520, 152, 476, 286);
      ctx.strokeStyle = '#d2b27a';
      ctx.lineWidth = 3;
      ctx.strokeRect(520, 152, 476, 286);

      const lg = ctx.createRadialGradient(758, 248, 16, 758, 248, 195);
      lg.addColorStop(0, 'rgba(255,250,238,0.95)');
      lg.addColorStop(1, 'rgba(248,241,229,0.0)');
      ctx.fillStyle = lg;
      ctx.fillRect(530, 160, 456, 260);

      ctx.fillStyle = '#bc9c64';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 54px "Georgia", "Times New Roman", serif';
      ctx.fillText('X I X I L I', 758, 246);
      ctx.fillStyle = '#8b7a68';
      ctx.font = '500 17px "Inter", "Segoe UI", sans-serif';
      ctx.fillText('DESIGNER LINGERIE  •  PERSONAL FIT SALON', 758, 294);

      ctx.fillStyle = '#d8c8b1';
      ctx.fillRect(0, 450, w, 62);
    },
    { srgb: true, clamp: true }
  );
}

// Clear showcase glass with subtle crisp architectural specular reflection streaks
function createVitrineGlassTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    256,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(232,244,252,0.10)';
      ctx.fillRect(0, 0, w, h);
      // Soft diagonal showcase reflections mimicking overhead mall lights
      const streaks = [
        [44, 72, 0.22],
        [140, 26, 0.14],
        [275, 58, 0.18],
        [410, 38, 0.16]
      ];
      for (const [sx, sw, al] of streaks) {
        const g = ctx.createLinearGradient(sx, 0, sx + sw, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, `rgba(255,254,250,${al})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(sx + 40, 0);
        ctx.lineTo(sx + sw + 40, 0);
        ctx.lineTo(sx + sw - 40, h);
        ctx.lineTo(sx - 40, h);
        ctx.closePath();
        ctx.fill();
      }
      // Top transom subtle specular sheen
      const topG = ctx.createLinearGradient(0, 0, 0, 42);
      topG.addColorStop(0, 'rgba(255,255,255,0.20)');
      topG.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = topG;
      ctx.fillRect(0, 0, w, 42);
    },
    { srgb: true, clamp: true }
  );
}

// 5. XIXILI Glowing Vertical Promo Lightbox ("RM 90" Pastel Lavender Editorial Poster)
function createXixiliPromoLightboxTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    768,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ddd6f7');
      bg.addColorStop(0.45, '#ece4fa');
      bg.addColorStop(0.82, '#cfc8f2');
      bg.addColorStop(1, '#c0bae8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(w * 0.5, h * 0.44, 24, w * 0.5, h * 0.44, 260);
      halo.addColorStop(0, 'rgba(255,255,255,0.85)');
      halo.addColorStop(1, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#4c3e70';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 22px "Georgia", serif';
      ctx.fillText('ESSENTIAL COMFORT', w * 0.5, 68);
      ctx.fillStyle = '#736598';
      ctx.font = '600 15px "Inter", sans-serif';
      ctx.fillText('SEASONAL LINGERIE COLLECTION', w * 0.5, 102);

      function drawEditorialBra(cx, cy, sc, mainHex, darkHex, hiHex) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);
        ctx.fillStyle = 'rgba(72,58,112,0.16)';
        ctx.beginPath();
        ctx.ellipse(4, 18, 86, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = darkHex;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-42, -14);
        ctx.quadraticCurveTo(-52, -74, -36, -110);
        ctx.moveTo(42, -14);
        ctx.quadraticCurveTo(52, -74, 36, -110);
        ctx.stroke();
        for (const side of [-1, 1]) {
          const cg = ctx.createRadialGradient(side * 34, -8, 6, side * 36, 4, 46);
          cg.addColorStop(0, hiHex);
          cg.addColorStop(0.65, mainHex);
          cg.addColorStop(1, darkHex);
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.moveTo(0, 14);
          ctx.bezierCurveTo(side * 10, -24, side * 46, -40, side * 66, -10);
          ctx.bezierCurveTo(side * 78, 12, side * 56, 36, side * 24, 32);
          ctx.bezierCurveTo(side * 8, 30, side * 2, 22, 0, 14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.38)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
        ctx.fillStyle = hiHex;
        ctx.beginPath();
        ctx.arc(0, 16, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawEditorialBra(158, 308, 1.04, '#36416b', '#202848', '#6877a8');
      drawEditorialBra(354, 308, 1.04, '#5a4e82', '#392f59', '#9486bf');

      const badgeX = w * 0.5;
      const badgeY = 516;
      const bGrad = ctx.createRadialGradient(badgeX - 18, badgeY - 18, 12, badgeX, badgeY, 94);
      bGrad.addColorStop(0, '#f46b94');
      bGrad.addColorStop(1, '#d13668');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(badgeX, badgeY, 88, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#fff5f8';
      ctx.font = '700 22px "Inter", sans-serif';
      ctx.fillText('RM', badgeX, badgeY - 36);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 72px "Montserrat", "Inter", sans-serif';
      ctx.fillText('90', badgeX, badgeY + 14);
      ctx.fillStyle = '#ffe2ec';
      ctx.font = '600 13px "Inter", sans-serif';
      ctx.fillText('SELECTED STYLES', badgeX, badgeY + 56);

      ctx.fillStyle = '#3f345e';
      ctx.font = '700 32px "Georgia", serif';
      ctx.fillText('X I X I L I', w * 0.5, 688);
      ctx.fillStyle = '#6c608f';
      ctx.font = '500 14px "Inter", sans-serif';
      ctx.fillText('1F HIGHSTREET  •  F349–F350', w * 0.5, 722);
    },
    { srgb: true, clamp: true }
  );
}

// 6. Single Vibrant Glowing Crimson-Red 3D Script "Nando's" Sign (Alpha-cutout)
function createNandosScriptTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    256,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 900 166px "Georgia", "Times New Roman", serif';

      ctx.lineJoin = 'round';
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#700810';
      ctx.strokeText("Nando's", w * 0.5, h * 0.54);

      const lg = ctx.createLinearGradient(0, 42, 0, 214);
      lg.addColorStop(0, '#ff5c66');
      lg.addColorStop(0.45, '#ff1c2b');
      lg.addColorStop(1, '#e00f1e');
      ctx.fillStyle = lg;
      ctx.fillText("Nando's", w * 0.5, h * 0.54);

      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,205,205,0.55)';
      ctx.strokeText("Nando's", w * 0.5, h * 0.54);
      ctx.restore();
    },
    { srgb: true, clamp: true }
  );
}

// 7. Textured Board-Formed Light-Grey Architectural Concrete/Stone Pier Texture
function createConcretePierTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    1024,
    (ctx, w, h) => {
      const rand = detRand(2807);
      const base = ctx.createLinearGradient(0, 0, 0, h);
      base.addColorStop(0, '#aba9a3');
      base.addColorStop(0.55, '#9d9b95');
      base.addColorStop(1, '#84827d');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 160; i++) {
        const cx = rand() * w;
        const cy = rand() * h;
        const r = 18 + rand() * 68;
        const light = rand() > 0.48;
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
        g.addColorStop(0, light ? 'rgba(235,232,224,0.12)' : 'rgba(65,64,60,0.13)');
        g.addColorStop(1, 'rgba(150,148,142,0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      }

      for (let py = 128; py < h; py += 128) {
        ctx.fillStyle = 'rgba(55,54,50,0.34)';
        ctx.fillRect(0, py, w, 2.5);
        ctx.fillStyle = 'rgba(235,232,226,0.22)';
        ctx.fillRect(0, py + 2.5, w, 1.5);
        for (const tx of [96, 256, 416]) {
          ctx.fillStyle = 'rgba(62,60,56,0.36)';
          ctx.beginPath();
          ctx.arc(tx, py - 64, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < 4200; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255,252,245,0.08)' : 'rgba(42,40,38,0.09)';
        ctx.fillRect(rand() * w, rand() * h, 2, 2);
      }

      const ao = ctx.createLinearGradient(0, h - 110, 0, h);
      ao.addColorStop(0, 'rgba(30,28,26,0.0)');
      ao.addColorStop(1, 'rgba(30,28,26,0.32)');
      ctx.fillStyle = ao;
      ctx.fillRect(0, h - 110, w, 110);
    },
    { srgb: true, clamp: true }
  );
}

// 8. Nando's Framed Rustic Wall Menu Texture
function createNandosMenuTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    768,
    (ctx, w, h) => {
      ctx.fillStyle = '#f3ead9';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#2d241e';
      ctx.lineWidth = 10;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.strokeStyle = '#c81e24';
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 30, w - 60, h - 60);

      ctx.fillStyle = '#1b1614';
      ctx.fillRect(36, 38, w - 72, 102);
      ctx.fillStyle = '#ef2330';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 900 54px "Georgia", serif';
      ctx.fillText("Nando's", w * 0.5, 82);
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 15px "Inter", sans-serif';
      ctx.fillText('FLAME-GRILLED PERi-PERi CHICKEN  •  MENU', w * 0.5, 122);

      const periColors = ['#22a06b', '#84cc16', '#f59e0b', '#ea580c', '#dc2626'];
      const periLabels = ['PLAIN', 'HERB', 'MILD', 'HOT', 'X-HOT'];
      for (let i = 0; i < 5; i++) {
        const bx = 46 + i * 84;
        ctx.fillStyle = periColors[i];
        roundRectPath(ctx, bx, 158, 78, 30, 5);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 12px "Inter", sans-serif';
        ctx.fillText(periLabels[i], bx + 39, 173);
      }

      const sections = [
        { x: 52, y: 222, title: 'PERi-PERi CHICKEN', items: ['1/4 Chicken & Sides', '1/2 Chicken Flame-Grilled', 'Espetada Carnival', 'Full Chicken Platter', 'PERi-PERi Chicken Wings'] },
        { x: 52, y: 452, title: 'BURGERS & WRAPS', items: ['Grilled Chicken Burger', 'Sunset Burger', 'Classic Chicken Pita', 'PERi-PERi Chicken Wrap', 'Portobello Veggie Pita'] },
        { x: 274, y: 222, title: 'SHARING PLATTERS', items: ['Full Platter for 2', 'Jumbo Platter for 4', 'Family Feast Combo', 'Wing Roulette (10 pcs)', 'All-Together Platter'] },
        { x: 274, y: 452, title: 'SIDES & DRINKS', items: ['Spicy Rice / PERi Chips', 'Garlic Bread & Coleslaw', 'Corn on the Cob', 'Bottomless Soft Drinks', 'Portuguese Custard Tart'] }
      ];
      ctx.textAlign = 'left';
      for (const sec of sections) {
        ctx.fillStyle = '#b91c1c';
        ctx.font = '800 16px "Inter", sans-serif';
        ctx.fillText(sec.title, sec.x, sec.y);
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(sec.x, sec.y + 12, 186, 2.5);
        ctx.fillStyle = '#2c2520';
        ctx.font = '600 13px "Inter", sans-serif';
        sec.items.forEach((it, idx) => {
          ctx.fillText(`• ${it}`, sec.x, sec.y + 36 + idx * 30);
        });
      }

      ctx.fillStyle = '#3d3129';
      ctx.textAlign = 'center';
      ctx.font = '700 14px "Inter", sans-serif';
      ctx.fillText('HALAL CERTIFIED  •  LOT F351  •  1F HIGHSTREET', w * 0.5, 706);
    },
    { srgb: true, clamp: true }
  );
}

// 9. Nando's Warm Afro-Portuguese Open Dining Interior Backwall
function createNandosInteriorTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    512,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#2a1d14');
      bg.addColorStop(0.45, '#4c301c');
      bg.addColorStop(1, '#261810');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      for (const px of [170, 410, 650, 880]) {
        const g = ctx.createRadialGradient(px, 165, 16, px, 210, 210);
        g.addColorStop(0, 'rgba(255,216,138,0.72)');
        g.addColorStop(0.45, 'rgba(218,136,56,0.32)');
        g.addColorStop(1, 'rgba(60,34,18,0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - 210, 0, 420, 440);
      }

      for (let cx = 0; cx < w; cx += 256) {
        ctx.fillStyle = '#20150f';
        ctx.fillRect(cx, 0, 24, h);
        ctx.fillStyle = '#8c4a26';
        ctx.fillRect(cx + 56, 130, 148, 120);
        ctx.strokeStyle = '#d9a45b';
        ctx.lineWidth = 4;
        ctx.strokeRect(cx + 56, 130, 148, 120);
        ctx.fillStyle = '#c83e2b';
        ctx.beginPath();
        ctx.moveTo(cx + 130, 148);
        ctx.lineTo(cx + 180, 190);
        ctx.lineTo(cx + 130, 232);
        ctx.lineTo(cx + 80, 190);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#ffe5ad';
      ctx.fillRect(310, 260, 404, 88);
      const kg = ctx.createLinearGradient(0, 260, 0, 348);
      kg.addColorStop(0, '#ffcb74');
      kg.addColorStop(1, '#d97724');
      ctx.fillStyle = kg;
      ctx.fillRect(316, 266, 392, 76);
      ctx.fillStyle = '#291b12';
      ctx.fillRect(300, 346, 424, 166);
      ctx.fillStyle = '#5c3b23';
      ctx.fillRect(42, 340, 230, 172);
      ctx.fillRect(750, 340, 230, 172);
    },
    { srgb: true, clamp: true }
  );
}

// 10. Starbucks Signature Perforated Brass/Wood Glowing Pin-Light Soffit Canopy Texture
function createStarbucksPinLightTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    256,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#6e5028');
      bg.addColorStop(0.5, '#8c6735');
      bg.addColorStop(1, '#634622');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.52);
      glow.addColorStop(0, 'rgba(255,230,162,0.52)');
      glow.addColorStop(1, 'rgba(255,205,120,0.12)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const cols = 28;
      const rows = 12;
      const sx = w / cols;
      const sy = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = (c + 0.5) * sx;
          const py = (r + 0.5) * sy;
          const pg = ctx.createRadialGradient(px, py, 1, px, py, 7.5);
          pg.addColorStop(0, '#ffffff');
          pg.addColorStop(0.42, '#fff4cc');
          pg.addColorStop(0.75, 'rgba(255,212,115,0.45)');
          pg.addColorStop(1, 'rgba(255,190,80,0.0)');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.strokeStyle = '#3b2914';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);
    },
    { srgb: true, clamp: true }
  );
}

// 11. Starbucks Glowing White Channel Letters on Matte Espresso-Wood Fascia
function createStarbucksFasciaTextures(THREE) {
  const draw = (isEmissive) =>
    makeCanvasTexture(
      THREE,
      1024,
      256,
      (ctx, w, h) => {
        if (isEmissive) {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.fillStyle = '#1b1714';
          ctx.fillRect(0, 0, w, h);
          for (let y = 0; y < h; y += 16) {
            ctx.fillStyle = y % 32 === 0 ? 'rgba(255,235,210,0.035)' : 'rgba(0,0,0,0.16)';
            ctx.fillRect(0, y, w, 8);
          }
        }
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 104px "Montserrat", "Arial Black", "Inter", sans-serif';
        ctx.fillText('STARBUCKS', w * 0.5, h * 0.54);
      },
      { srgb: true, clamp: true }
    );
  return { map: draw(false), emissiveMap: draw(true) };
}

// 12. Circular Emerald-Green Starbucks Siren Medallion Texture
function createStarbucksSirenTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    256,
    256,
    (ctx, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#00704a';
      ctx.beginPath();
      ctx.arc(cx, cy, 122, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, 112, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 82);
      ctx.lineTo(cx + 12, cy - 52);
      ctx.lineTo(cx + 34, cy - 64);
      ctx.lineTo(cx + 26, cy - 36);
      ctx.lineTo(cx - 26, cy - 36);
      ctx.lineTo(cx - 34, cy - 64);
      ctx.lineTo(cx - 12, cy - 52);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy - 12, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(cx + side * (22 + k * 14), cy - 26 + k * 8);
          ctx.bezierCurveTo(
            cx + side * (56 + k * 12),
            cy + 4,
            cx + side * (42 + k * 12),
            cy + 46,
            cx + side * (64 + k * 8),
            cy + 74 - k * 12
          );
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#00704a';
      ctx.beginPath();
      ctx.arc(cx - 6, cy - 14, 2.5, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy - 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    },
    { srgb: true, clamp: true }
  );
}

// 13. Starbucks Warm Inviting Café Interior Backwall
function createStarbucksInteriorTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    512,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#231b15');
      bg.addColorStop(0.5, '#3b2b1e');
      bg.addColorStop(1, '#1e1611');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const boards = [
        { x: 110, t: 'ESPRESSO & LATTE', lines: ['Caffè Latte', 'Caramel Macchiato', 'Flat White', 'Cappuccino'] },
        { x: 390, t: 'FRAPPUCCINO®', lines: ['Java Chip', 'Caramel Cream', 'Green Tea Cream', 'Dark Mocha'] },
        { x: 670, t: 'COLD BREW & TEA', lines: ['Vanilla Sweet Cream', 'Nitro Cold Brew', 'Iced Shaken Hibiscus', 'Matcha Espresso'] }
      ];
      for (const b of boards) {
        ctx.fillStyle = '#181a18';
        ctx.fillRect(b.x, 76, 240, 178);
        ctx.strokeStyle = '#9c7849';
        ctx.lineWidth = 4;
        ctx.strokeRect(b.x, 76, 240, 178);
        ctx.fillStyle = '#f5d999';
        ctx.textAlign = 'center';
        ctx.font = '800 18px "Inter", sans-serif';
        ctx.fillText(b.t, b.x + 120, 108);
        ctx.fillStyle = '#e5e0d5';
        ctx.font = '500 14px "Inter", sans-serif';
        b.lines.forEach((ln, idx) => ctx.fillText(ln, b.x + 120, 142 + idx * 26));
      }

      for (const gx of [230, 512, 790]) {
        const g = ctx.createRadialGradient(gx, 290, 14, gx, 310, 185);
        g.addColorStop(0, 'rgba(255,226,158,0.62)');
        g.addColorStop(1, 'rgba(255,190,100,0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(gx - 185, 160, 370, 310);
      }

      ctx.fillStyle = '#f5e6c8';
      ctx.fillRect(88, 304, 248, 86);
      ctx.strokeStyle = '#d4b47e';
      ctx.lineWidth = 3;
      ctx.strokeRect(88, 304, 248, 86);
      ctx.fillStyle = '#4f3826';
      ctx.fillRect(80, 390, 864, 122);
      ctx.fillStyle = '#c9a673';
      ctx.fillRect(80, 390, 864, 10);
    },
    { srgb: true, clamp: true }
  );
}

// 14. Starbucks Wooden A-Frame Chalkboard Easel Poster Texture
function createStarbucksAFrameTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    768,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#252927');
      bg.addColorStop(1, '#181b19');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = '#d4b475';
      ctx.lineWidth = 6;
      ctx.strokeRect(22, 22, w - 44, h - 44);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#4ade80';
      ctx.font = '800 22px "Inter", sans-serif';
      ctx.fillText('STARBUCKS®  HIGHSTREET', w * 0.5, 72);

      ctx.fillStyle = '#fef3c7';
      ctx.font = 'italic 800 40px "Georgia", serif';
      ctx.fillText('Seasonal', w * 0.5, 134);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 44px "Montserrat", "Inter", sans-serif';
      ctx.fillText('HANDCRAFTED', w * 0.5, 188);

      ctx.fillStyle = '#e7c391';
      ctx.beginPath();
      ctx.moveTo(118, 340);
      ctx.lineTo(222, 340);
      ctx.lineTo(206, 515);
      ctx.lineTo(134, 515);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.fillRect(130, 390, 80, 12);
      ctx.fillRect(134, 444, 72, 10);
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(170, 340, 50, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#00704a';
      ctx.fillRect(166, 256, 10, 62);
      ctx.beginPath();
      ctx.arc(170, 424, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8f5ef';
      ctx.beginPath();
      ctx.moveTo(286, 370);
      ctx.lineTo(392, 370);
      ctx.lineTo(378, 515);
      ctx.lineTo(300, 515);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c29b6b';
      ctx.fillRect(292, 412, 94, 44);
      ctx.fillStyle = '#00704a';
      ctx.beginPath();
      ctx.arc(339, 434, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e5e0d5';
      ctx.fillRect(280, 352, 118, 20);

      ctx.fillStyle = '#fde68a';
      ctx.font = '800 24px "Inter", sans-serif';
      ctx.fillText('ICED CARAMEL MACCHIATO', w * 0.5, 584);
      ctx.fillStyle = '#e5e7eb';
      ctx.font = '600 18px "Inter", sans-serif';
      ctx.fillText('MATCHA CREAM  •  COLD BREW', w * 0.5, 626);
      ctx.fillStyle = '#86efac';
      ctx.font = '700 17px "Inter", sans-serif';
      ctx.fillText('FRESH PASTRIES AVAILABLE DAILY', w * 0.5, 686);
    },
    { srgb: true, clamp: true }
  );
}

// 15. Dusty-Rose Highstreet 1F Overhead Wayfinding Blade Texture
function createHighstreetBladeTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    144,
    (ctx, w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d898a5');
      bg.addColorStop(1, '#c27e8d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 4;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 34px "Montserrat", "Inter", sans-serif';
      ctx.fillText('1F  HIGHSTREET', w * 0.5, h * 0.40);
      ctx.fillStyle = '#fff0f3';
      ctx.font = '600 20px "Inter", sans-serif';
      ctx.fillText('← RAINFOREST • PROMENADE   |   THE OVAL →', w * 0.5, h * 0.74);
    },
    { srgb: true, clamp: true }
  );
}

// Rich grounded radial AO contact shadow texture for floor props, column & planters
function createAoShadowTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    128,
    128,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.49);
      g.addColorStop(0.0, 'rgba(12,14,18,0.88)');
      g.addColorStop(0.46, 'rgba(12,14,18,0.60)');
      g.addColorStop(0.76, 'rgba(12,14,18,0.24)');
      g.addColorStop(1.0, 'rgba(12,14,18,0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    { srgb: true, clamp: true }
  );
}

// Build curved ribbon BufferGeometry along a sequence of centerline points
function createCurvedRibbonGeo(THREE, samples, y, uvRepeatV = 0.22) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let accumLen = 0;

  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    if (i > 0) {
      const p = samples[i - 1];
      accumLen += Math.hypot(s.x - p.x, (s.zL + s.zR) * 0.5 - (p.zL + p.zR) * 0.5);
    }
    const vCoord = accumLen * uvRepeatV;
    positions.push(s.x, y, s.zL);
    positions.push(s.x, y, s.zR);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, vCoord, 1, vCoord);
    if (i < samples.length - 1) {
      const b = i * 2;
      indices.push(b, b + 1, b + 2);
      indices.push(b + 1, b + 3, b + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// Downward-facing curved ceiling ribbon BufferGeometry (-Y normal)
function createCurvedCeilingGeo(THREE, samples, y, uvRepeatV = 0.42, uvRepeatU = 0.16) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let accumLen = 0;

  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    if (i > 0) {
      const p = samples[i - 1];
      accumLen += Math.hypot(s.x - p.x, (s.zL + s.zR) * 0.5 - (p.zL + p.zR) * 0.5);
    }
    const vCoord = accumLen * uvRepeatV;
    const spanZ = Math.abs(s.zL - s.zR);
    positions.push(s.x, y, s.zL);
    positions.push(s.x, y, s.zR);
    normals.push(0, -1, 0, 0, -1, 0);
    uvs.push(0, vCoord, spanZ * uvRepeatU, vCoord);
    if (i < samples.length - 1) {
      const b = i * 2;
      indices.push(b, b + 2, b + 1);
      indices.push(b + 1, b + 2, b + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// Sculpted 6-ring deeply stepped concentric oval ceiling medallion LatheGeometry
// CRITICAL PHASE-5 FIX: Three.js LatheGeometry with increasing r (0 -> 2.12) ALREADY winds triangles
// downward (-Y, ny = -1.00)! Removing the accidental winding flip unburies ALL 6 bold concentric slate-blue rings!
function createSteppedMedallionGeo(THREE, radialSegments = 18) {
  const pts = [
    new THREE.Vector2(0.0, -0.025), // Center ceiling rose (strictly below ceilY!)
    new THREE.Vector2(0.42, -0.025),
    new THREE.Vector2(0.45, -0.065), // Step 1 bold riser
    new THREE.Vector2(0.68, -0.065),
    new THREE.Vector2(0.71, -0.105), // Step 2 bold riser
    new THREE.Vector2(0.95, -0.105),
    new THREE.Vector2(0.98, -0.145), // Step 3 bold riser
    new THREE.Vector2(1.22, -0.145),
    new THREE.Vector2(1.25, -0.185), // Step 4 bold riser
    new THREE.Vector2(1.50, -0.185),
    new THREE.Vector2(1.53, -0.222), // Step 5 bold riser
    new THREE.Vector2(1.78, -0.222),
    new THREE.Vector2(1.81, -0.258), // Step 6 bold outer slate-blue drop ring!
    new THREE.Vector2(2.08, -0.258) // Clean outer rim
  ];
  const geo = new THREE.LatheGeometry(pts, radialSegments);
  geo.computeVertexNormals();
  return geo;
}

// Sculpted ergonomic feminine lingerie mannequin torso LatheGeometry
function createMannequinTorsoGeo(THREE, halfBust = false) {
  const fullPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.135, 0.0),
    new THREE.Vector2(0.168, 0.10),
    new THREE.Vector2(0.185, 0.22),
    new THREE.Vector2(0.162, 0.34),
    new THREE.Vector2(0.118, 0.46),
    new THREE.Vector2(0.136, 0.58),
    new THREE.Vector2(0.168, 0.68),
    new THREE.Vector2(0.156, 0.78),
    new THREE.Vector2(0.125, 0.86),
    new THREE.Vector2(0.056, 0.90),
    new THREE.Vector2(0.052, 0.96),
    new THREE.Vector2(0.0, 0.98)
  ];
  const bustPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.115, 0.0),
    new THREE.Vector2(0.138, 0.11),
    new THREE.Vector2(0.172, 0.22),
    new THREE.Vector2(0.158, 0.33),
    new THREE.Vector2(0.122, 0.42),
    new THREE.Vector2(0.056, 0.46),
    new THREE.Vector2(0.052, 0.52),
    new THREE.Vector2(0.0, 0.54)
  ];
  const geo = new THREE.LatheGeometry(halfBust ? bustPts : fullPts, 10);
  geo.scale(1.06, 1.0, 0.78);
  geo.computeVertexNormals();
  return geo;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  // ============================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ============================================================================
  const runnerTex = createBandedRunnerTexture(THREE);
  const runnerMat = new THREE.MeshStandardMaterial({
    map: runnerTex,
    roughness: 0.34,
    metalness: 0.05,
    envMapIntensity: 0.52
  });
  const charcoalStoneMat = new THREE.MeshStandardMaterial({
    map: createDarkCharcoalGraniteTexture(THREE),
    roughness: 0.36,
    metalness: 0.08
  });
  const creamMarbleMaskMat = new THREE.MeshStandardMaterial({
    map: createCreamMarbleMaskTexture(THREE),
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 0.72
  });

  const ribbedCeilTex = createRibbedCeilingTexture(THREE);
  const ribbedCeilMat = new THREE.MeshStandardMaterial({
    map: ribbedCeilTex,
    roughness: 0.56,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  const slateBulkheadMat = new THREE.MeshStandardMaterial({
    color: '#445366',
    roughness: 0.38,
    metalness: 0.16,
    side: THREE.DoubleSide
  });
  const darkLouverMat = new THREE.MeshStandardMaterial({
    color: '#262b34',
    roughness: 0.46,
    metalness: 0.22,
    side: THREE.DoubleSide
  });
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fffdf4',
    emissive: '#ffefc4',
    emissiveIntensity: 1.48,
    roughness: 0.18,
    metalness: 0.0
  });
  const medallionTex = createSteppedMedallionTexture(THREE);
  const medallionMat = new THREE.MeshStandardMaterial({
    map: medallionTex,
    roughness: 0.42,
    metalness: 0.10
  });
  const medallionCoreMat = new THREE.MeshStandardMaterial({
    color: '#e6dcc8',
    emissive: '#ffe9ba',
    emissiveIntensity: 0.18,
    roughness: 0.38,
    metalness: 0.02
  });
  const globePendantMat = new THREE.MeshStandardMaterial({
    color: '#fffcf0',
    emissive: '#ffedc2',
    emissiveIntensity: 1.30,
    roughness: 0.18,
    metalness: 0.02
  });
  const brushedChromeMat = new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.86
  });

  // Storefront architectural materials
  const matteCharcoalFrameMat = new THREE.MeshStandardMaterial({
    color: '#30343e',
    roughness: 0.42,
    metalness: 0.24
  });
  const gunmetalBevelMat = new THREE.MeshStandardMaterial({
    color: '#484e5c',
    roughness: 0.32,
    metalness: 0.56
  });
  const matteBlackFasciaMat = new THREE.MeshStandardMaterial({
    color: '#161515',
    roughness: 0.46,
    metalness: 0.20
  });
  const warmCreamInteriorMat = new THREE.MeshStandardMaterial({
    color: '#faf4ea',
    roughness: 0.42,
    metalness: 0.04
  });
  const champagneGoldMat = new THREE.MeshStandardMaterial({
    color: '#c9a66b',
    roughness: 0.28,
    metalness: 0.80
  });
  const warmHoneyTimberMat = new THREE.MeshStandardMaterial({
    color: '#c98e49',
    emissive: '#b86d24',
    emissiveIntensity: 0.55,
    roughness: 0.44,
    metalness: 0.06
  });
  const backlitAmberSoffitMat = new THREE.MeshStandardMaterial({
    color: '#ffe3a6',
    emissive: '#ffba4d',
    emissiveIntensity: 1.42,
    roughness: 0.28,
    metalness: 0.02
  });
  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: '#3c2a1e',
    roughness: 0.54,
    metalness: 0.06
  });
  const warmOakMat = new THREE.MeshStandardMaterial({
    color: '#9e7043',
    roughness: 0.50,
    metalness: 0.06
  });
  const espressoTimberMat = new THREE.MeshStandardMaterial({
    color: '#1e1915',
    roughness: 0.48,
    metalness: 0.12
  });
  const satinWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f5f3ee',
    roughness: 0.34,
    metalness: 0.06
  });
  const oliveFabricMat = new THREE.MeshStandardMaterial({
    color: '#6e763a',
    roughness: 0.78,
    metalness: 0.02
  });
  const vitrineGlassTex = createVitrineGlassTexture(THREE);
  const vitrineGlassMat = new THREE.MeshStandardMaterial({
    map: vitrineGlassTex,
    color: '#ffffff',
    roughness: 0.08,
    metalness: 0.16,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  // Rich grounded AO Contact Shadow helper (batched per spatial cell preserving renderOrder = 4)
  const aoTex = createAoShadowTexture(THREE);
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.94
  });
  const aoPlaneGeo = new THREE.PlaneGeometry(1, 1);

  function addAoShadow(x, z, w, d, rotY = 0) {
    const m = new THREE.Mesh(aoPlaneGeo, aoMat);
    m.rotation.set(-Math.PI / 2, 0, rotY);
    m.scale.set(w, d, 1);
    m.position.set(x, floorY + 0.031, z);
    m.renderOrder = 4;
    group.add(m);
    return m;
  }

  // Persistent internally-batched hero group (noMerge=true) for 1F Highstreet ceiling,
  // stepped medallions, dark louver plenum, LED cove & flush Starbucks canopy!
  // Prevents index.js's F3_rainforest (cy>=15, cx<62, dx>14m) cell cull from hiding
  // ceiling slats/bulkhead/medallions/Starbucks canopy when viewed from x=77.2!
  const persistentStage = new THREE.Group();
  const persistentHeroGrp = new THREE.Group();
  persistentHeroGrp.name = 'POV28_HighstreetPersistentHero';
  persistentHeroGrp.userData.noMerge = true;

  function addSmart(mesh, persist = false) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (persist) {
      persistentStage.add(mesh);
    } else {
      group.add(mesh);
    }
    return mesh;
  }

  // ============================================================================
  // 1. ICONIC HIGHSTREET 1F CURVING HORIZONTAL-BANDED FLOOR RUNNER (y = floorY + 0.028)
  //    Clean unified satin granite-plank ribbon + strictly convex rounded dark-charcoal corner
  //    (ZERO colliding barcode patch, ZERO crescent shards, masks legacy z=13.44 orphan line!)
  // ============================================================================
  {
    const runnerY = floorY + 0.028;

    // Mask orphan legacy mallArchitecture.js z=13.44 dark line across foreground-left cream walkway (x=75.0..81.0)
    const trimMask = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 0.56), creamMarbleMaskMat);
    trimMask.rotation.set(-Math.PI / 2, 0, 0);
    trimMask.position.set(78.1, floorY + 0.0265, 13.44);
    addSmart(trimMask);

    // Main curving banded granite-plank runner from foreground corner (x=75.0) smoothly down Highstreet (x=34.0)
    // uvRepeatV = 0.22 -> 12 rows per tile => ~0.38m realistic architectural plank width!
    const runnerSamples = [
      { x: 75.0, zL: 13.60, zR: 7.40 },
      { x: 72.5, zL: 14.35, zR: 7.80 },
      { x: 69.0, zL: 15.10, zR: 8.35 },
      { x: 65.0, zL: 15.75, zR: 9.05 },
      { x: 61.0, zL: 16.25, zR: 9.80 },
      { x: 57.0, zL: 16.55, zR: 10.55 },
      { x: 52.5, zL: 16.70, zR: 11.40 },
      { x: 47.5, zL: 16.65, zR: 12.15 },
      { x: 41.5, zL: 16.45, zR: 12.75 },
      { x: 34.0, zL: 16.10, zR: 13.10 }
    ];
    const ribbonGeo = createCurvedRibbonGeo(THREE, runnerSamples, runnerY, 0.22);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, runnerMat);
    addSmart(ribbonMesh);

    // Strictly convex smooth rounded dark-charcoal foreground corner seamlessly joining x=75.0, z=7.40..13.60!
    // Shape sits in XY rotated -PI/2 around X => world (x, y, -shapeY).
    // Center of fillet arc at (x=75.0, shapeY=-(13.60 - 1.30) = -12.30), radius 1.30 -> extends cleanly from x=75.0 to x=76.30!
    const noseShape = new THREE.Shape();
    const xJoin = 75.0;
    const zLeft = 13.60;
    const zRight = 7.40;
    const cornerR = 1.30;
    const xTip = xJoin + cornerR; // 76.30 (strictly > xJoin, ZERO self-intersection!)
    noseShape.moveTo(xJoin, -zRight);
    noseShape.lineTo(xTip, -zRight);
    noseShape.lineTo(xTip, -(zLeft - cornerR));
    noseShape.absarc(xJoin, -(zLeft - cornerR), cornerR, 0, -Math.PI * 0.5, true);
    noseShape.lineTo(xJoin, -zLeft);
    noseShape.closePath();

    const noseMesh = new THREE.Mesh(new THREE.ShapeGeometry(noseShape, 16), charcoalStoneMat);
    noseMesh.rotation.set(-Math.PI / 2, 0, 0);
    noseMesh.position.set(0, runnerY - 0.0006, 0);
    addSmart(noseMesh);
  }

  // ============================================================================
  // 2. CURVED RIBBED CREAM-BEIGE ACOUSTIC CEILING, ENCLOSED DARK-CHARCOAL LOUVER
  //    PLENUM w/ CONTINUOUS WARM LED COVE & 7 SMOOTH 32-SEG STEPPED MEDALLIONS
  //    All placed in persistentHeroGrp (noMerge=true, internally batched!) so ZERO
  //    F3_rainforest spatial-cell culling ever hides the ceiling or medallions!
  // ============================================================================
  {
    const ceilY = floorY + 4.84; // 16.84m (strictly below legacy 17.26m soffit & 17.35m ceiling!)
    const soffitY = floorY + 4.88; // 16.88m (solidly encloses dark louver plenum -> ZERO beige gaps!)

    // Curved ribbed ceiling sweeping cleanly past camera x=79.2 & North to z=3.2 while staying
    // strictly outside the open 1F Rainforest courtyard void (cx=38, cz=0, rx=17.6, rz=12.8)!
    const ceilSamples = [
      { x: 79.4, zL: 15.20, zR: 3.20 },
      { x: 76.0, zL: 15.90, zR: 3.30 },
      { x: 72.0, zL: 16.65, zR: 3.50 },
      { x: 67.5, zL: 17.30, zR: 3.90 },
      { x: 62.5, zL: 17.85, zR: 4.80 },
      { x: 57.5, zL: 18.20, zR: 7.10 },
      { x: 52.0, zL: 18.40, zR: 10.60 },
      { x: 46.0, zL: 18.50, zR: 12.60 },
      { x: 39.5, zL: 18.55, zR: 13.55 },
      { x: 33.5, zL: 18.55, zR: 13.45 }
    ];
    const ceilMesh = new THREE.Mesh(createCurvedCeilingGeo(THREE, ceilSamples, ceilY, 0.42, 0.16), ribbedCeilMat);
    addSmart(ceilMesh, true);

    // Helper: interpolate curved bulkhead Z at any X along ceilSamples
    function sampleBulkheadZ(x) {
      if (x >= ceilSamples[0].x) return ceilSamples[0].zL;
      for (let i = 0; i < ceilSamples.length - 1; i++) {
        const a = ceilSamples[i];
        const b = ceilSamples[i + 1];
        if (x <= a.x && x >= b.x) {
          const t = (a.x - x) / (a.x - b.x);
          return a.zL + t * (b.zL - a.zL);
        }
      }
      return ceilSamples[ceilSamples.length - 1].zL;
    }

    // Bold sculptural rounded dark slate-blue curved bulkhead hugging the exact louver soffit edge!
    const bhLocalPts = ceilSamples.map((s) => new THREE.Vector3(s.x, 0, s.zL));
    const bhCurve = new THREE.CatmullRomCurve3(bhLocalPts);
    const bhTubeGeo = new THREE.TubeGeometry(bhCurve, 28, 0.23, 8, false);
    bhTubeGeo.scale(1.0, 0.78, 1.0);
    const bhTube = new THREE.Mesh(bhTubeGeo, slateBulkheadMat);
    bhTube.position.set(0, ceilY - 0.12, 0);
    addSmart(bhTube, true);

    const bhEndCap = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 8), slateBulkheadMat);
    bhEndCap.scale.set(1.0, 0.78, 1.0);
    bhEndCap.position.set(bhLocalPts[0].x, ceilY - 0.12, bhLocalPts[0].z);
    addSmart(bhEndCap, true);

    // Upper slate-blue fascia apron sealing the bulkhead cleanly into the ribbed ceiling (zero gap!)
    const bhApronSamples = ceilSamples.map((s) => ({ x: s.x, zL: s.zL + 0.28, zR: s.zL - 0.26 }));
    const bhCap = new THREE.Mesh(createCurvedCeilingGeo(THREE, bhApronSamples, ceilY - 0.02, 0.2, 0.2), slateBulkheadMat);
    addSmart(bhCap, true);

    // ENCLOSED solid dark-charcoal storefront louver plenum strictly below legacy ceiling (ZERO bright beige gaps!)
    const louverSamples = ceilSamples.map((s) => ({ x: s.x, zL: 22.85, zR: s.zL - 0.06 }));
    const louverCeil = new THREE.Mesh(createCurvedCeilingGeo(THREE, louverSamples, soffitY, 0.2, 0.2), darkLouverMat);
    addSmart(louverCeil, true);

    // Physical 3D transverse dark-charcoal acoustic louver fins flush from bulkhead edge to storefront wall
    for (let fx = 79.0; fx >= 48.6; fx -= 0.78) {
      const zStart = sampleBulkheadZ(fx) + 0.18;
      const zEnd = 22.55;
      const finD = Math.max(1.2, zEnd - zStart);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.15, finD), darkLouverMat);
      fin.position.set(fx, soffitY - 0.075, (zStart + zEnd) * 0.5);
      addSmart(fin, true);
    }

    // Continuous blazing warm-white LED cove strip tucked neatly along the curved slate-blue bulkhead lip!
    const ledLocalPts = bhLocalPts.map((p) => new THREE.Vector3(p.x, 0, p.z + 0.25));
    const ledTubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledLocalPts), 28, 0.048, 6, false);
    const ledStrip = new THREE.Mesh(ledTubeGeo, warmCoveLedMat);
    ledStrip.position.set(0, soffitY - 0.075, 0);
    addSmart(ledStrip, true);

    // 7 ULTRA-SMOOTH 30-SEGMENT 6-Ring Deeply Stepped Slate-Blue Concentric Oval Medallions + Milk-Glass Globes!
    const heroMedGeo = createSteppedMedallionGeo(THREE, 30);
    const globeGeo = new THREE.SphereGeometry(0.32, 10, 7);
    const dropRodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.44, 5, 1, true);
    const coreDiscGeo = new THREE.CircleGeometry(0.45, 16);

    const medallions = [
      { x: 73.2, z: 10.4, sc: 1.02 },
      { x: 69.2, z: 13.5, sc: 0.98 },
      { x: 63.6, z: 14.3, sc: 0.94 },
      { x: 58.0, z: 14.9, sc: 0.90 },
      { x: 52.4, z: 15.4, sc: 0.86 },
      { x: 46.8, z: 15.9, sc: 0.82 },
      { x: 41.2, z: 16.2, sc: 0.78 }
    ];

    for (const md of medallions) {
      const dish = new THREE.Mesh(heroMedGeo, medallionMat);
      dish.scale.set(1.24 * md.sc, 1.0, 0.78 * md.sc);
      dish.position.set(md.x, ceilY, md.z);
      addSmart(dish, true);

      const core = new THREE.Mesh(coreDiscGeo, medallionCoreMat);
      core.rotation.set(Math.PI / 2, 0, 0);
      core.scale.set(1.18 * md.sc, 0.74 * md.sc, 1.0);
      core.position.set(md.x, ceilY - 0.032, md.z);
      addSmart(core, true);

      const rod = new THREE.Mesh(dropRodGeo, brushedChromeMat);
      rod.position.set(md.x, ceilY - 0.22, md.z);
      addSmart(rod, true);

      const globe = new THREE.Mesh(globeGeo, globePendantMat);
      globe.position.set(md.x, floorY + 4.42, md.z);
      addSmart(globe, true);
    }

    // Grounded soft radial AO contact shadows under real 1F Highstreet columns (zero 3D obstacle!)
    addAoShadow(70.2, 6.8, 2.55, 2.55);
    addAoShadow(85.0, 6.8, 2.55, 2.55);

    // Subtle dusty-rose Highstreet 1F wayfinding blade suspended cleanly BELOW dark louvered soffit (ZERO crop/clip!)
    const bladeTex = createHighstreetBladeTexture(THREE);
    const bladeFaceMat = new THREE.MeshStandardMaterial({
      map: bladeTex,
      emissive: '#ffffff',
      emissiveMap: bladeTex,
      emissiveIntensity: 0.14,
      roughness: 0.38
    });
    const bladeMesh = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.30, 0.07), [
      brushedChromeMat,
      brushedChromeMat,
      brushedChromeMat,
      brushedChromeMat,
      bladeFaceMat,
      bladeFaceMat
    ]);
    bladeMesh.position.set(72.8, floorY + 4.24, 17.65);
    bladeMesh.rotation.set(0, 1.32, 0);
    addSmart(bladeMesh, true);
    const bladeRodGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.48, 6);
    for (const sOff of [-0.50, 0.50]) {
      const bRod = new THREE.Mesh(bladeRodGeo, brushedChromeMat);
      bRod.position.set(72.8 + Math.cos(1.32) * sOff, floorY + 4.62, 17.65 - Math.sin(1.32) * sOff);
      addSmart(bRod, true);
    }
  }

  // ============================================================================
  // 3. FOREGROUND-LEFT HERO STOREFRONT: XIXILI DESIGNER LINGERIE VITRINE
  //    World span: x = 68.38 .. 79.05, matte slate-charcoal beveled frame z = 21.86
  //    vitBack placed at z = 22.84 (14cm cleanly IN FRONT of legacy z=22.98 yellow mullions!)
  // ============================================================================
  {
    const zFront = 21.86;
    const zBack = 22.84;
    const frameH = 4.98;

    // A. Architectural matte slate-charcoal frame w/ beveled gunmetal reveal trims (ZERO flat pitch-black!)
    const eastPier = new THREE.Mesh(new THREE.BoxGeometry(5.15, frameH, 1.38), matteCharcoalFrameMat);
    eastPier.position.set(76.48, floorY + frameH * 0.5, 22.54);
    addSmart(eastPier);

    const upperFascia = new THREE.Mesh(new THREE.BoxGeometry(10.72, 1.38, 1.38), matteCharcoalFrameMat);
    upperFascia.position.set(73.72, floorY + 4.29, 22.54);
    addSmart(upperFascia);

    const westPier = new THREE.Mesh(new THREE.BoxGeometry(0.48, frameH, 1.38), matteCharcoalFrameMat);
    westPier.position.set(68.62, floorY + frameH * 0.5, 22.54);
    addSmart(westPier);

    const bottomSill = new THREE.Mesh(new THREE.BoxGeometry(5.20, 0.24, 1.06), matteCharcoalFrameMat);
    bottomSill.position.set(71.36, floorY + 0.12, 22.38);
    addSmart(bottomSill);

    // Crisp beveled gunmetal architectural window surround moldings & upper fascia reveal strip
    const bevelTop = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.06, 0.10), gunmetalBevelMat);
    bevelTop.position.set(71.36, floorY + 3.60, zFront + 0.01);
    const bevelBot = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.05, 0.10), gunmetalBevelMat);
    bevelBot.position.set(71.36, floorY + 0.25, zFront + 0.01);
    const bevelLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.38, 0.10), gunmetalBevelMat);
    bevelLeft.position.set(73.92, floorY + 1.92, zFront + 0.01);
    const bevelRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.38, 0.10), gunmetalBevelMat);
    bevelRight.position.set(68.86, floorY + 1.92, zFront + 0.01);
    const fasciaReveal = new THREE.Mesh(new THREE.BoxGeometry(10.68, 0.045, 0.06), gunmetalBevelMat);
    fasciaReveal.position.set(73.72, floorY + 4.92, zFront);
    addSmart(bevelTop);
    addSmart(bevelBot);
    addSmart(bevelLeft);
    addSmart(bevelRight);
    addSmart(fasciaReveal);

    // Slim charcoal entrance door mullion separating display vitrine & boutique doorway
    const doorMullion = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.38, 0.08), gunmetalBevelMat);
    doorMullion.position.set(69.74, floorY + 1.92, zFront + 0.03);
    addSmart(doorMullion);

    // Gleaming clear vitrine glass w/ soft diagonal architectural light reflections
    const vitGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.04, 3.32), vitrineGlassMat);
    vitGlass.rotation.set(0, Math.PI, 0);
    vitGlass.position.set(71.38, floorY + 1.93, zFront + 0.02);
    addSmart(vitGlass);

    // B. Crisp sunlit warm cream & champagne-gold molded interior salon (emissive <= 0.15 so mannequins & counter pop!)
    const xixBackTex = createXixiliInteriorTexture(THREE);
    const xixBackMat = new THREE.MeshStandardMaterial({
      map: xixBackTex,
      emissive: '#f5e6cc',
      emissiveMap: xixBackTex,
      emissiveIntensity: 0.15,
      roughness: 0.44
    });
    const vitBack = new THREE.Mesh(new THREE.PlaneGeometry(5.16, 3.45), xixBackMat);
    vitBack.rotation.set(0, Math.PI, 0);
    vitBack.position.set(71.38, floorY + 1.92, zBack);
    addSmart(vitBack);

    const vitFloor = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.08, 0.98), warmCreamInteriorMat);
    vitFloor.position.set(71.38, floorY + 0.24, 22.36);
    addSmart(vitFloor);

    const vitCeil = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.08, 1.02), warmCreamInteriorMat);
    vitCeil.position.set(71.38, floorY + 3.58, 22.38);
    addSmart(vitCeil);

    const spotDiscGeo = new THREE.CircleGeometry(0.085, 10);
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(spotDiscGeo, warmCoveLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(73.45 - i * 0.92, floorY + 3.53, 22.32);
      addSmart(sp);
    }

    // Warm champagne-oak & cream reception counter cleanly inside vitrine
    const counterBase = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.88, 0.28), warmOakMat);
    counterBase.position.set(72.55, floorY + 0.72, 22.68);
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.05, 0.32), warmCreamInteriorMat);
    counterTop.position.set(72.55, floorY + 1.18, 22.68);
    const counterTrim = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.04, 0.30), champagneGoldMat);
    counterTrim.position.set(72.55, floorY + 1.14, 22.68);
    addSmart(counterBase);
    addSmart(counterTop);
    addSmart(counterTrim);

    // C. 4 Sculpted AAA Lingerie Mannequins on Brushed-Gold Round & Wireframe Stands
    const fullTorsoGeo = createMannequinTorsoGeo(THREE, false);
    const bustTorsoGeo = createMannequinTorsoGeo(THREE, true);
    const standDiscGeo = new THREE.CylinderGeometry(0.18, 0.19, 0.025, 12);
    const standPoleGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.82, 6);
    const mannequinSkinMat = new THREE.MeshStandardMaterial({
      color: '#f4efe8',
      roughness: 0.34,
      metalness: 0.04
    });

    const garmentSpecs = [
      { x: 73.42, z: 22.28, bust: false, slip: true, garmentHex: '#3e224a', trimHex: '#6c417d' },
      { x: 72.52, z: 22.28, bust: false, slip: false, garmentHex: '#8d9476', trimHex: '#d5d8c8' },
      { x: 71.64, z: 22.28, bust: false, slip: false, garmentHex: '#e6b7ae', trimHex: '#fff0eb' },
      { x: 70.94, z: 22.28, bust: true, slip: false, garmentHex: '#9280a1', trimHex: '#cfc2db' }
    ];

    const skirtGeo = new THREE.CylinderGeometry(0.16, 0.25, 0.50, 10);
    const braBandGeo = new THREE.CylinderGeometry(0.175, 0.145, 0.18, 10);
    const briefGeo = new THREE.CylinderGeometry(0.185, 0.140, 0.20, 10);
    const neckCapGeo = new THREE.CylinderGeometry(0.048, 0.055, 0.04, 8);
    const wireLegGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.86, 6);
    const wireBarGeo = new THREE.BoxGeometry(0.42, 0.02, 0.02);
    const wireSideGeo = new THREE.BoxGeometry(0.02, 0.02, 0.34);

    for (const ms of garmentSpecs) {
      const gMat = new THREE.MeshStandardMaterial({ color: ms.garmentHex, roughness: 0.52, metalness: 0.04 });
      const tMat = new THREE.MeshStandardMaterial({ color: ms.trimHex, roughness: 0.42, metalness: 0.08 });

      if (ms.bust) {
        const baseY = floorY + 0.28;
        const topY = baseY + 0.86;
        for (const dx of [-0.20, 0.20]) {
          for (const dz of [-0.16, 0.16]) {
            const leg = new THREE.Mesh(wireLegGeo, champagneGoldMat);
            leg.position.set(ms.x + dx, baseY + 0.43, ms.z + dz);
            addSmart(leg);
          }
        }
        for (const hy of [baseY + 0.03, topY]) {
          for (const dz of [-0.16, 0.16]) {
            const bar = new THREE.Mesh(wireBarGeo, champagneGoldMat);
            bar.position.set(ms.x, hy, ms.z + dz);
            addSmart(bar);
          }
          for (const dx of [-0.20, 0.20]) {
            const sbar = new THREE.Mesh(wireSideGeo, champagneGoldMat);
            sbar.position.set(ms.x + dx, hy, ms.z);
            addSmart(sbar);
          }
        }
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.025, 0.32), warmCreamInteriorMat);
        shelf.position.set(ms.x, topY + 0.01, ms.z);
        addSmart(shelf);

        const bust = new THREE.Mesh(bustTorsoGeo, mannequinSkinMat);
        bust.position.set(ms.x, topY + 0.03, ms.z);
        addSmart(bust);

        const bra = new THREE.Mesh(braBandGeo, gMat);
        bra.scale.set(1.06, 1.0, 0.79);
        bra.position.set(ms.x, topY + 0.26, ms.z);
        addSmart(bra);

        const cap = new THREE.Mesh(neckCapGeo, champagneGoldMat);
        cap.position.set(ms.x, topY + 0.56, ms.z);
        addSmart(cap);
      } else {
        const baseY = floorY + 0.28;
        const disc = new THREE.Mesh(standDiscGeo, champagneGoldMat);
        disc.position.set(ms.x, baseY + 0.015, ms.z);
        const pole = new THREE.Mesh(standPoleGeo, champagneGoldMat);
        pole.position.set(ms.x, baseY + 0.42, ms.z);
        const torso = new THREE.Mesh(fullTorsoGeo, mannequinSkinMat);
        torso.position.set(ms.x, baseY + 0.66, ms.z);
        const cap = new THREE.Mesh(neckCapGeo, champagneGoldMat);
        cap.position.set(ms.x, baseY + 1.64, ms.z);
        addSmart(disc);
        addSmart(pole);
        addSmart(torso);
        addSmart(cap);

        if (ms.slip) {
          const slipSkirt = new THREE.Mesh(skirtGeo, gMat);
          slipSkirt.scale.set(1.04, 1.0, 0.80);
          slipSkirt.position.set(ms.x, baseY + 0.90, ms.z);
          const slipTop = new THREE.Mesh(braBandGeo, gMat);
          slipTop.scale.set(1.08, 1.15, 0.80);
          slipTop.position.set(ms.x, baseY + 1.32, ms.z);
          const laceTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.06, 10), tMat);
          laceTrim.scale.set(1.04, 1.0, 0.80);
          laceTrim.position.set(ms.x, baseY + 0.66, ms.z);
          addSmart(slipSkirt);
          addSmart(slipTop);
          addSmart(laceTrim);
        } else {
          const bra = new THREE.Mesh(braBandGeo, gMat);
          bra.scale.set(1.07, 1.05, 0.80);
          bra.position.set(ms.x, baseY + 1.34, ms.z);
          const brief = new THREE.Mesh(briefGeo, gMat);
          brief.scale.set(1.05, 1.0, 0.80);
          brief.position.set(ms.x, baseY + 0.86, ms.z);
          const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.035, 10), tMat);
          trim.scale.set(1.07, 1.0, 0.80);
          trim.position.set(ms.x, baseY + 1.24, ms.z);
          addSmart(bra);
          addSmart(brief);
          addSmart(trim);
        }
      }
    }

    // D. Glowing Pastel-Lavender Vertical Promo Lightbox ("RM 90") swallowing legacy x=70.35 plinth
    const lbTex = createXixiliPromoLightboxTexture(THREE);
    const lbFaceMat = new THREE.MeshStandardMaterial({
      map: lbTex,
      emissive: '#ffffff',
      emissiveMap: lbTex,
      emissiveIntensity: 0.40,
      roughness: 0.24
    });
    const lbPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.76, 0.82), satinWhiteMat);
    lbPedestal.position.set(70.34, floorY + 0.38, 22.48);
    addSmart(lbPedestal);

    const lbBody = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.08, 0.82), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      lbFaceMat
    ]);
    lbBody.position.set(70.34, floorY + 1.78, 22.48);
    addSmart(lbBody);

    // Subtle grounded AO strip hugging base of XIXILI storefront
    addAoShadow(71.5, 21.80, 6.2, 0.72);
  }

  // ============================================================================
  // 4. MID-LEFT HERO STOREFRONT: NANDO'S FLAME-GRILLED PORTAL
  //    World span: x = 57.02 .. 68.38
  //    Vibrant crimson 3D script, bright backlit amber timber-slat soffit,
  //    carved geometric wooden host desk swallowing legacy lectern + olive stools,
  //    warm open dining interior & board-formed concrete right pier w/ rustic menu!
  // ============================================================================
  {
    const nanFascia = new THREE.Mesh(new THREE.BoxGeometry(8.84, 1.84, 1.50), matteBlackFasciaMat);
    nanFascia.position.set(63.96, floorY + 4.06, 22.64);
    addSmart(nanFascia, true);

    // Vibrant single glowing 3D crimson-red script "Nando's" sign
    const nanScriptTex = createNandosScriptTexture(THREE);
    const nanScriptMat = new THREE.MeshStandardMaterial({
      map: nanScriptTex,
      emissive: '#ff2230',
      emissiveMap: nanScriptTex,
      emissiveIntensity: 1.75,
      transparent: true,
      alphaTest: 0.12,
      roughness: 0.20,
      metalness: 0.08
    });
    const nanScriptMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.15, 1.30), nanScriptMat);
    nanScriptMesh.rotation.set(0, Math.PI, 0);
    nanScriptMesh.position.set(63.95, floorY + 3.88, 21.82);
    addSmart(nanScriptMesh, true);

    const nanShadowMat = new THREE.MeshStandardMaterial({
      map: nanScriptTex,
      color: '#2b0608',
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.55
    });
    const nanScriptBack = new THREE.Mesh(new THREE.PlaneGeometry(5.19, 1.32), nanShadowMat);
    nanScriptBack.rotation.set(0, Math.PI, 0);
    nanScriptBack.position.set(63.95, floorY + 3.86, 21.87);
    addSmart(nanScriptBack, true);

    // Luminous warm golden backlit timber-slat soffit clearly visible right beneath Nando's red script!
    const nanGlowPanel = new THREE.Mesh(new THREE.BoxGeometry(8.62, 0.14, 1.58), backlitAmberSoffitMat);
    nanGlowPanel.position.set(63.96, floorY + 3.12, 22.60);
    addSmart(nanGlowPanel, true);

    const nanSlatGeo = new THREE.BoxGeometry(0.11, 0.24, 1.62);
    for (let sx = 59.82; sx <= 68.08; sx += 0.42) {
      const sl = new THREE.Mesh(nanSlatGeo, warmHoneyTimberMat);
      sl.position.set(sx, floorY + 3.00, 22.58);
      addSmart(sl, true);
    }

    const nanEastFrame = new THREE.Mesh(new THREE.BoxGeometry(1.32, 3.06, 1.42), matteBlackFasciaMat);
    nanEastFrame.position.set(67.72, floorY + 1.53, 22.62);
    addSmart(nanEastFrame);

    // Warm open dining interior
    const nanIntTex = createNandosInteriorTexture(THREE);
    const nanIntMat = new THREE.MeshStandardMaterial({
      map: nanIntTex,
      emissive: '#ffb866',
      emissiveMap: nanIntTex,
      emissiveIntensity: 0.42,
      roughness: 0.54
    });
    const nanBackWall = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.05), nanIntMat);
    nanBackWall.rotation.set(0, Math.PI, 0);
    nanBackWall.position.set(63.35, floorY + 1.52, 24.45);
    addSmart(nanBackWall);

    const rattanShadeGeo = new THREE.CylinderGeometry(0.14, 0.24, 0.30, 10);
    const bulbGeo = new THREE.SphereGeometry(0.085, 8, 6);
    const cordGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.56, 6);
    for (const px of [62.2, 64.2, 66.0]) {
      const cord = new THREE.Mesh(cordGeo, matteBlackFasciaMat);
      cord.position.set(px, floorY + 2.66, 23.25);
      const shade = new THREE.Mesh(rattanShadeGeo, warmHoneyTimberMat);
      shade.position.set(px, floorY + 2.34, 23.25);
      const bulb = new THREE.Mesh(bulbGeo, backlitAmberSoffitMat);
      bulb.position.set(px, floorY + 2.24, 23.25);
      addSmart(cord);
      addSmart(shade);
      addSmart(bulb);
    }

    // Carved Geometric-Lattice Wooden Host Desk widened flush into concrete pier (swallows legacy red/white stand 100%!)
    const deskX = 60.22;
    const deskZ = 22.08;
    const deskCore = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.12, 0.88), darkWalnutMat);
    deskCore.position.set(deskX, floorY + 0.56, deskZ);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.06, 0.94), warmOakMat);
    deskTop.position.set(deskX, floorY + 1.15, deskZ);
    const deskScreen = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.52, 0.42), darkWalnutMat);
    deskScreen.position.set(deskX, floorY + 1.42, deskZ + 0.12);
    addSmart(deskCore);
    addSmart(deskTop);
    addSmart(deskScreen);

    const latVGeo = new THREE.BoxGeometry(0.05, 0.98, 0.04);
    for (let i = -3; i <= 3; i++) {
      const lv = new THREE.Mesh(latVGeo, warmOakMat);
      lv.position.set(deskX + i * 0.24, floorY + 0.57, deskZ - 0.45);
      addSmart(lv);
    }
    const latDGeo = new THREE.BoxGeometry(0.38, 0.045, 0.04);
    for (let i = -2; i <= 2; i++) {
      for (const tilt of [-0.62, 0.62]) {
        const ld = new THREE.Mesh(latDGeo, warmOakMat);
        ld.position.set(deskX + i * 0.28, floorY + 0.59, deskZ - 0.46);
        ld.rotation.set(0, 0, tilt);
        addSmart(ld);
      }
    }
    addAoShadow(deskX, deskZ, 2.05, 1.25);

    const stoolTopGeo = new THREE.CylinderGeometry(0.22, 0.21, 0.12, 10);
    const stoolLegGeo = new THREE.CylinderGeometry(0.018, 0.016, 0.40, 6);
    for (const sx of [61.46, 62.02]) {
      const st = new THREE.Mesh(stoolTopGeo, oliveFabricMat);
      st.position.set(sx, floorY + 0.44, 22.02);
      addSmart(st);
      for (const [lx, lz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) {
        const sl = new THREE.Mesh(stoolLegGeo, matteBlackFasciaMat);
        sl.position.set(sx + lx, floorY + 0.20, 22.02 + lz);
        addSmart(sl);
      }
      addAoShadow(sx, 22.02, 0.62, 0.62);
    }

    // Textured Board-Formed Light-Grey Concrete/Stone Right Pier (x = 57.60 .. 59.56 — slimmed cleanly so wide Starbucks shines!)
    const pierTex = createConcretePierTexture(THREE);
    const pierMat = new THREE.MeshStandardMaterial({
      map: pierTex,
      roughness: 0.72,
      metalness: 0.05
    });
    const concretePier = new THREE.Mesh(new THREE.BoxGeometry(1.96, 4.98, 1.24), pierMat);
    concretePier.position.set(58.58, floorY + 2.49, 22.74);
    addSmart(concretePier);
    addAoShadow(58.58, 22.36, 2.55, 1.45);

    // Chunky rustic timber-framed backlit Nando's menu box on front of concrete pier
    const menuTex = createNandosMenuTexture(THREE);
    const menuFaceMat = new THREE.MeshStandardMaterial({
      map: menuTex,
      emissive: '#fff6e0',
      emissiveMap: menuTex,
      emissiveIntensity: 0.36,
      roughness: 0.32
    });
    const menuFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.52, 0.14), darkWalnutMat);
    menuFrame.position.set(58.56, floorY + 1.74, 22.06);
    const menuInset = new THREE.Mesh(new THREE.BoxGeometry(0.94, 1.40, 0.15), warmOakMat);
    menuInset.position.set(58.56, floorY + 1.74, 22.06);
    const menuPage = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.28), menuFaceMat);
    menuPage.rotation.set(0, Math.PI, 0);
    menuPage.position.set(58.56, floorY + 1.74, 21.975);
    const menuHood = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.18), champagneGoldMat);
    menuHood.position.set(58.56, floorY + 2.56, 22.00);
    const menuLed = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.08), warmCoveLedMat);
    menuLed.position.set(58.56, floorY + 2.52, 21.98);
    addSmart(menuFrame);
    addSmart(menuInset);
    addSmart(menuPage);
    addSmart(menuHood);
    addSmart(menuLed);

    const pierLanternShade = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.18, 10), oliveFabricMat);
    pierLanternShade.position.set(57.68, floorY + 2.52, 21.92);
    const pierLanternBulb = new THREE.Mesh(bulbGeo, backlitAmberSoffitMat);
    pierLanternBulb.position.set(57.68, floorY + 2.40, 21.92);
    addSmart(pierLanternShade);
    addSmart(pierLanternBulb);
  }

  // ============================================================================
  // 5. MID-CENTER-LEFT UNBLOCKED FULL-WIDTH HERO STOREFRONT: STARBUCKS PORTAL
  //    World span: x = 49.60 .. 57.60 (8.00m wide!) — bold cantilevered glowing
  //    perforated brass/wood pin-light soffit canopy (z = 20.12..22.84) + blazing
  //    pure-white backlit STARBUCKS channel letters, placed in persistentHeroGrp
  //    so F3_rainforest spatial culling NEVER hides the glowing canopy or fascia!
  // ============================================================================
  {
    const sbCx = 53.60;
    const sbW = 8.00;

    const sbUpperMask = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.18, 0.72, 1.56), espressoTimberMat);
    sbUpperMask.position.set(sbCx, floorY + 4.56, 22.10);
    addSmart(sbUpperMask, true);

    // Signature cantilevered glowing perforated brass/wood pin-light soffit canopy (overhead z = 20.12..22.84!)
    const pinLightTex = createStarbucksPinLightTexture(THREE);
    const pinLightMat = new THREE.MeshStandardMaterial({
      map: pinLightTex,
      emissive: '#ffd985',
      emissiveMap: pinLightTex,
      emissiveIntensity: 1.72,
      roughness: 0.26,
      metalness: 0.22
    });
    const canopyBox = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.24, 0.56, 2.72), [
      champagneGoldMat,
      champagneGoldMat,
      espressoTimberMat,
      pinLightMat,
      champagneGoldMat,
      pinLightMat
    ]);
    canopyBox.position.set(sbCx, floorY + 3.92, 21.48);
    addSmart(canopyBox, true);

    const canopyLipTop = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.28, 0.09, 2.78), espressoTimberMat);
    canopyLipTop.position.set(sbCx, floorY + 4.24, 21.48);
    const canopyLipBot = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.26, 0.07, 0.10), champagneGoldMat);
    canopyLipBot.position.set(sbCx, floorY + 3.63, 20.14);
    const canopyGlowLip = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.18, 0.048, 0.09), warmCoveLedMat);
    canopyGlowLip.position.set(sbCx, floorY + 3.61, 20.28);
    addSmart(canopyLipTop, true);
    addSmart(canopyLipBot, true);
    addSmart(canopyGlowLip, true);

    // Matte espresso-timber header fascia + blazing pure-white "STARBUCKS" channel letters right under canopy!
    const sbFasciaTex = createStarbucksFasciaTextures(THREE);
    const sbFasciaMat = new THREE.MeshStandardMaterial({
      map: sbFasciaTex.map,
      emissive: '#ffffff',
      emissiveMap: sbFasciaTex.emissiveMap,
      emissiveIntensity: 1.85,
      roughness: 0.34,
      metalness: 0.08
    });
    const sbHeader = new THREE.Mesh(new THREE.BoxGeometry(sbW, 0.86, 1.54), [
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      sbFasciaMat
    ]);
    sbHeader.position.set(sbCx, floorY + 3.20, 21.92);
    addSmart(sbHeader, true);

    const sbEastPier = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.86, 1.48), espressoTimberMat);
    sbEastPier.position.set(57.36, floorY + 1.43, 22.02);
    const sbWestPier = new THREE.Mesh(new THREE.BoxGeometry(1.28, 2.86, 1.48), espressoTimberMat);
    sbWestPier.position.set(50.24, floorY + 1.43, 22.02);
    addSmart(sbEastPier, true);
    addSmart(sbWestPier, true);

    const sirenTex = createStarbucksSirenTexture(THREE);
    const sirenMat = new THREE.MeshStandardMaterial({
      map: sirenTex,
      emissive: '#10b981',
      emissiveMap: sirenTex,
      emissiveIntensity: 0.36,
      transparent: true,
      alphaTest: 0.1,
      roughness: 0.26
    });
    const sirenDisc = new THREE.Mesh(new THREE.CircleGeometry(0.46, 18), sirenMat);
    sirenDisc.rotation.set(0, Math.PI, 0);
    sirenDisc.position.set(50.24, floorY + 2.12, 21.26);
    addSmart(sirenDisc, true);

    // Warm inviting Starbucks café interior + illuminated pastry display case
    const sbIntTex = createStarbucksInteriorTexture(THREE);
    const sbIntMat = new THREE.MeshStandardMaterial({
      map: sbIntTex,
      emissive: '#ffd28a',
      emissiveMap: sbIntTex,
      emissiveIntensity: 0.48,
      roughness: 0.50
    });
    const sbBackWall = new THREE.Mesh(new THREE.PlaneGeometry(6.35, 2.88), sbIntMat);
    sbBackWall.rotation.set(0, Math.PI, 0);
    sbBackWall.position.set(54.05, floorY + 1.44, 23.38);
    addSmart(sbBackWall, true);

    const pastryBase = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.92, 0.68), darkWalnutMat);
    pastryBase.position.set(55.75, floorY + 0.46, 22.35);
    const pastryGlow = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.56, 0.60), backlitAmberSoffitMat);
    pastryGlow.position.set(55.75, floorY + 1.22, 22.35);
    const pastryCap = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.05, 0.70), espressoTimberMat);
    pastryCap.position.set(55.75, floorY + 1.52, 22.35);
    addSmart(pastryBase, true);
    addSmart(pastryGlow, true);
    addSmart(pastryCap, true);

    // Warm-oak wooden A-frame chalkboard easel tucked flush beside Starbucks entrance (z = 21.18 >= 19.5)
    const afX = 55.65;
    const afZ = 21.18;
    const afGroup = new THREE.Group();
    afGroup.position.set(afX, floorY, afZ);
    afGroup.rotation.set(0, -0.32, 0);

    const afTex = createStarbucksAFrameTexture(THREE);
    const afFaceMat = new THREE.MeshStandardMaterial({
      map: afTex,
      emissive: '#fff4d6',
      emissiveMap: afTex,
      emissiveIntensity: 0.18,
      roughness: 0.55
    });

    const boardGeo = new THREE.BoxGeometry(0.64, 1.04, 0.04);
    const frontBoard = new THREE.Mesh(boardGeo, [warmOakMat, warmOakMat, warmOakMat, warmOakMat, afFaceMat, warmOakMat]);
    frontBoard.position.set(0, 0.54, 0.16);
    frontBoard.rotation.set(-0.22, 0, 0);
    const backBoard = new THREE.Mesh(boardGeo, [warmOakMat, warmOakMat, warmOakMat, warmOakMat, warmOakMat, afFaceMat]);
    backBoard.position.set(0, 0.54, -0.16);
    backBoard.rotation.set(0.22, 0, 0);
    const hingeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.66, 8), warmOakMat);
    hingeTop.rotation.set(0, 0, Math.PI / 2);
    hingeTop.position.set(0, 1.04, 0);
    afGroup.add(frontBoard, backBoard, hingeTop);
    persistentHeroGrp.add(afGroup);
    addAoShadow(afX, afZ, 1.05, 0.84, -0.32);

    // Warm sunlit distant boutique framing past Starbucks (x = 38.0 .. 49.5)
    const distFascia = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.24, 0.86), satinWhiteMat);
    distFascia.position.set(43.8, floorY + 4.32, 22.38);
    const distGlowStrip = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.08, 0.12), warmCoveLedMat);
    distGlowStrip.position.set(43.8, floorY + 3.68, 21.92);
    addSmart(distFascia, true);
    addSmart(distGlowStrip, true);
  }

  // ============================================================================
  // INTERNAL PURE-THREE STATIC BATCHER FOR persistentHeroGrp (~20 draw calls!)
  // ============================================================================
  persistentStage.updateMatrixWorld(true);
  const pBuckets = new Map();
  const pPos = new THREE.Vector3();
  const pNorm = new THREE.Vector3();
  const pNormMat = new THREE.Matrix3();

  persistentStage.traverse((node) => {
    if (!node.isMesh || !node.geometry || !node.material) return;
    const src = node.geometry;
    const posAttr = src.attributes.position;
    if (!posAttr) return;

    const g = src.index ? src.toNonIndexed() : src;
    const pA = g.attributes.position;
    if (!g.attributes.normal) g.computeVertexNormals();
    const nA = g.attributes.normal;
    const uA = g.attributes.uv;
    const mw = node.matrixWorld;
    pNormMat.getNormalMatrix(mw);

    const pushRange = (mat, start, count) => {
      if (!mat) return;
      let b = pBuckets.get(mat.uuid);
      if (!b) {
        b = { material: mat, pos: [], norm: [], uv: [] };
        pBuckets.set(mat.uuid, b);
      }
      const end = Math.min(pA.count, start + count);
      for (let i = start; i < end; i++) {
        pPos.fromBufferAttribute(pA, i).applyMatrix4(mw);
        b.pos.push(pPos.x, pPos.y, pPos.z);
        pNorm.fromBufferAttribute(nA, i).applyMatrix3(pNormMat).normalize();
        b.norm.push(pNorm.x, pNorm.y, pNorm.z);
        if (uA) b.uv.push(uA.getX(i), uA.getY(i));
        else b.uv.push(0, 0);
      }
    };

    if (Array.isArray(node.material) && g.groups && g.groups.length > 0) {
      for (const grp of g.groups) {
        pushRange(node.material[grp.materialIndex], grp.start, grp.count);
      }
    } else if (!Array.isArray(node.material)) {
      pushRange(node.material, 0, pA.count);
    }
    if (g !== src) g.dispose();
  });

  for (const b of pBuckets.values()) {
    if (b.pos.length === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, b.material);
    m.castShadow = false;
    m.receiveShadow = false;
    m.userData.noMerge = true;
    persistentHeroGrp.add(m);
  }
  group.add(persistentHeroGrp);

  return { group };
}
