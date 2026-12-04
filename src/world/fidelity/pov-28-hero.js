// ============================================================================
// ROUND-29 PHASE 3B HERO MODULE: POV-28 (1F Highstreet South Concourse)
// Locked inspection camera: floor=2 (y=12.0), pos=(78.5, 13.68, 10.5), yaw=1.9215, pitch=0.01
// Photo-matched against real 2025 1 Utama walkthrough POV-28 (turn_224_03097s.jpg):
//  1. Iconic curving Highstreet 1F horizontal-banded rectangular granite-plank floor runner
//     (dark-charcoal, mid-grey, light-grey, warm-ivory) w/ smooth rounded dark-charcoal corner
//  2. Sculpted 6-ring deeply stepped dark slate-blue concentric oval ceiling medallions,
//     luminous milk-glass globe pendants, finely-ribbed cream-beige acoustic slatted ceiling,
//     bold rounded dark slate-blue curved bulkhead & dark-charcoal louvered storefront soffit w/ warm LED cove
//  3. Foreground-left XIXILI designer lingerie vitrine (matte dark-charcoal frame, warm cream/gold
//     molded interior, counter, shelves, 4 sculpted LatheGeometry lingerie mannequins on brushed-gold
//     round & wireframe stands, glowing pastel-lavender RM 90 vertical promo lightbox)
//  4. Mid-left Nando's flame-grilled portal (single glowing 3D crimson script on matte-black fascia,
//     warm backlit honey-timber slat soffit, carved geometric-lattice wooden host desk & olive stools,
//     open warm dining room, textured light-grey concrete/stone right pier w/ rustic framed backlit menu)
//  5. Mid-center-left unblocked STARBUCKS portal (cantilevered glowing perforated brass/wood pin-light
//     soffit canopy, matte espresso-timber header w/ glowing white STARBUCKS channel letters, circular
//     emerald Siren disc, warm café interior w/ lit pastry case, warm-oak A-frame chalkboard easel)
//  6. Right-perimeter Highstreet cohesion (curved warm travertine & lit glass gallery screen masking
//     legacy Rainforest moss/bogus Nando's sign, sleek champagne-taupe wrap on hs-col, curved walnut
//     seating planter island & grounded soft dark AO contact shadow discs under all floor props)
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

// 1. Highstreet 1F Signature Alternating Charcoal / Mid-Grey / Light-Grey / Warm-Ivory Rectangular Plank Runner
function createBandedRunnerTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    1024,
    (ctx, w, h) => {
      const rand = detRand(2801);
      ctx.fillStyle = '#4c5058';
      ctx.fillRect(0, 0, w, h);

      // Palette matched pixel-for-pixel to turn_224_03097s.jpg
      const tones = {
        charcoal: ['#43474f', '#4b4f57', '#535760'],
        mid: ['#72767d', '#7e828a', '#888c94'],
        light: ['#b0b2b5', '#bcbec0', '#c7c8ca'],
        ivory: ['#e2ddd3', '#eae5dc', '#f0ece3']
      };
      // Authentic architectural repeating transverse band rhythm
      const rowPattern = [
        ['charcoal', 'charcoal', 'mid', 'charcoal', 'mid'],
        ['mid', 'light', 'ivory', 'light', 'mid'],
        ['ivory', 'light', 'mid', 'ivory', 'light'],
        ['charcoal', 'mid', 'charcoal', 'mid', 'charcoal'],
        ['light', 'ivory', 'light', 'mid', 'ivory'],
        ['mid', 'charcoal', 'mid', 'light', 'charcoal'],
        ['ivory', 'ivory', 'light', 'ivory', 'mid'],
        ['charcoal', 'mid', 'light', 'charcoal', 'mid']
      ];

      const borderW = 36;
      const innerW = w - borderW * 2;
      const numRows = 32;
      const rowH = h / numRows;

      // Clean dark-charcoal perimeter stone borders along both flanks
      ctx.fillStyle = '#464a52';
      ctx.fillRect(0, 0, borderW, h);
      ctx.fillRect(w - borderW, 0, borderW, h);

      for (let r = 0; r < numRows; r++) {
        const y0 = r * rowH;
        const pat = rowPattern[r % rowPattern.length];
        const segWeights = [0.22, 0.18, 0.24, 0.17, 0.19];
        const shift = (r % 3) * 0.04;
        let curX = borderW;

        for (let c = 0; c < pat.length; c++) {
          const frac = c === pat.length - 1 ? 1.0 - (curX - borderW) / innerW : segWeights[(c + (r % 2)) % segWeights.length] + (c === 0 ? shift : c === 2 ? -shift : 0);
          const tileW = Math.max(40, frac * innerW);
          const drawW = Math.min(w - borderW - curX, tileW);
          if (drawW <= 2) break;

          const toneList = tones[pat[c]];
          const baseHex = toneList[Math.floor(rand() * toneList.length)];
          ctx.fillStyle = baseHex;
          ctx.fillRect(curX + 1.2, y0 + 1.2, drawW - 2.4, rowH - 2.4);

          // Subtle natural granite sheen & linear tonal gradient across each plank
          const gr = ctx.createLinearGradient(curX, y0, curX + drawW, y0 + rowH);
          gr.addColorStop(0, 'rgba(255,255,255,0.085)');
          gr.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          gr.addColorStop(1, 'rgba(0,0,0,0.085)');
          ctx.fillStyle = gr;
          ctx.fillRect(curX + 1.2, y0 + 1.2, drawW - 2.4, rowH - 2.4);

          // Micro-grout seam highlight
          ctx.strokeStyle = 'rgba(35,38,44,0.38)';
          ctx.lineWidth = 1.6;
          ctx.strokeRect(curX + 0.8, y0 + 0.8, drawW - 1.6, rowH - 1.6);

          curX += drawW;
        }

        // Border stone joint ticks
        ctx.fillStyle = 'rgba(22,24,28,0.32)';
        ctx.fillRect(0, y0, borderW, 1.5);
        ctx.fillRect(w - borderW, y0, borderW, 1.5);
      }

      // Fine deterministic honed granite mineral fleck across entire runner
      for (let i = 0; i < 6500; i++) {
        const sx = rand() * w;
        const sy = rand() * h;
        const bright = rand() > 0.5;
        ctx.fillStyle = bright ? 'rgba(255,255,255,0.07)' : 'rgba(20,22,28,0.07)';
        ctx.fillRect(sx, sy, 1.5 + rand() * 2.0, 1.5);
      }
    },
    { repeatX: 1, repeatY: 6.5, srgb: true, clamp: false }
  );
}

// 2. Finely-Ribbed Cream-Beige Linear Acoustic Slat Ceiling Texture
function createRibbedCeilingTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#e7dfd0';
      ctx.fillRect(0, 0, w, h);
      const pitch = 10.6667; // 48 crisp acoustic slats per tile
      for (let i = 0; i < 48; i++) {
        const y = i * pitch;
        ctx.fillStyle = '#a59a87';
        ctx.fillRect(0, y, w, 3.0);
        ctx.fillStyle = '#c9bfae';
        ctx.fillRect(0, y + 3.0, w, 1.4);
        ctx.fillStyle = '#f2ece0';
        ctx.fillRect(0, y + 4.4, w, 4.6);
        ctx.fillStyle = '#d7cebe';
        ctx.fillRect(0, y + 9.0, w, 1.7);
      }
    },
    { repeatX: 4, repeatY: 16, srgb: true, clamp: false }
  );
}

// 3. Stepped Concentric Dark Slate-Blue Oval Medallion Texture (mapped along Lathe V: 0=center -> 1=outer rim)
function createSteppedMedallionTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    256,
    512,
    (ctx, w, h) => {
      // Lathe V=0 at bottom of canvas (y=h) = center bright warm dome; V=1 at top (y=0) = outer slate ring
      const bg = ctx.createLinearGradient(0, h, 0, 0);
      bg.addColorStop(0.0, '#fff7e0');
      bg.addColorStop(0.16, '#ede2cc');
      bg.addColorStop(0.32, '#7d8898');
      bg.addColorStop(0.62, '#556375');
      bg.addColorStop(1.0, '#3e4b5c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 6 crisp stepped slate-blue & warm-lit shadow terrace bands matching physical Lathe steps
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        const t0 = 0.14 + (i / steps) * 0.84;
        const t1 = 0.14 + ((i + 1) / steps) * 0.84;
        const yBot = h * (1 - t0);
        const yTop = h * (1 - t1);
        const bandH = yBot - yTop;
        const warmth = Math.max(0, 1 - i / 4.2);

        // Dark vertical riser shadow band (inner half of step)
        const rDark = Math.round(44 + warmth * 68);
        const gDark = Math.round(54 + warmth * 56);
        const bDark = Math.round(69 + warmth * 34);
        ctx.fillStyle = `rgb(${rDark},${gDark},${bDark})`;
        ctx.fillRect(0, yBot - bandH * 0.44, w, bandH * 0.44);

        // Soft warm-lit satin slate-blue horizontal soffit ledge (outer half of step)
        const rLit = Math.round(92 + warmth * 110);
        const gLit = Math.round(104 + warmth * 92);
        const bLit = Math.round(120 + warmth * 52);
        const lg = ctx.createLinearGradient(0, yTop, 0, yBot - bandH * 0.44);
        lg.addColorStop(0, `rgb(${Math.min(255, rLit + 14)},${Math.min(255, gLit + 14)},${Math.min(255, bLit + 12)})`);
        lg.addColorStop(1, `rgb(${Math.max(0, rLit - 16)},${Math.max(0, gLit - 14)},${Math.max(0, bLit - 10)})`);
        ctx.fillStyle = lg;
        ctx.fillRect(0, yTop, w, bandH * 0.56);

        // Crisp hairline bevel edge
        ctx.fillStyle = 'rgba(255,244,218,0.22)';
        ctx.fillRect(0, yTop, w, 2);
      }

      // Central warm-ivory milk-glass ceiling rose cup
      const cg = ctx.createLinearGradient(0, h, 0, h * 0.84);
      cg.addColorStop(0, '#fffdf4');
      cg.addColorStop(0.65, '#f6ebd2');
      cg.addColorStop(1, '#c8b89a');
      ctx.fillStyle = cg;
      ctx.fillRect(0, h * 0.84, w, h * 0.16);
    },
    { srgb: true, clamp: true }
  );
}

// 4. XIXILI Bright Cream & Champagne-Gold Molded Boutique Interior Backwall
function createXixiliInteriorTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    512,
    (ctx, w, h) => {
      // Sunlit warm cream architectural plaster base
      const wallGr = ctx.createLinearGradient(0, 0, 0, h);
      wallGr.addColorStop(0, '#fcf8f1');
      wallGr.addColorStop(0.55, '#f5ecdf');
      wallGr.addColorStop(1, '#e6d8c4');
      ctx.fillStyle = wallGr;
      ctx.fillRect(0, 0, w, h);

      // Soft overhead boutique recessed spotlight washes
      for (const sx of [165, 420, 680, 895]) {
        const sp = ctx.createRadialGradient(sx, 78, 12, sx, 160, 210);
        sp.addColorStop(0, 'rgba(255,250,238,0.85)');
        sp.addColorStop(1, 'rgba(255,248,232,0.0)');
        ctx.fillStyle = sp;
        ctx.fillRect(sx - 210, 0, 420, 380);
      }

      // Upper French architectural charcoal-and-gold wall molding frames (exact detail in turn_224_03097s.jpg!)
      const moldBoxes = [
        [28, 26, 260, 108],
        [308, 26, 270, 108],
        [598, 26, 250, 108],
        [868, 26, 130, 108]
      ];
      for (const [mx, my, mw, mh] of moldBoxes) {
        ctx.fillStyle = '#f8e9e4';
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeStyle = '#4e4542';
        ctx.lineWidth = 3;
        ctx.strokeRect(mx, my, mw, mh);
        ctx.strokeStyle = '#cfa968';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(mx + 8, my + 8, mw - 16, mh - 16);
      }

      // Subtle framed editorial pastel lingerie display inside top-left niche
      ctx.fillStyle = '#c85b6d';
      ctx.beginPath();
      ctx.ellipse(222, 92, 16, 10, -0.2, 0, Math.PI * 2);
      ctx.ellipse(250, 92, 16, 10, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f7d8e0';
      ctx.fillRect(140, 74, 54, 42);

      // Left illuminated cream shelving bay (folded pastel lingerie stacks + silk displays)
      ctx.fillStyle = '#fffcf6';
      ctx.fillRect(36, 152, 460, 286);
      ctx.strokeStyle = '#d3b278';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 152, 460, 286);

      const lingerieCols = ['#f6dde4', '#f8f2e8', '#e5c8d2', '#d7c9bc', '#f2e0d5', '#c8b2be'];
      for (let row = 0; row < 4; row++) {
        const sy = 204 + row * 58;
        ctx.fillStyle = '#ede3d4';
        ctx.fillRect(46, sy, 440, 6);
        ctx.fillStyle = 'rgba(255,244,218,0.65)';
        ctx.fillRect(46, sy + 6, 440, 4);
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

      // Right-center clean backlit champagne-ivory feature panel with iconic brushed-gold XIXILI interior logo!
      ctx.fillStyle = '#f8f2e7';
      ctx.fillRect(520, 152, 476, 286);
      ctx.strokeStyle = '#d2b27a';
      ctx.lineWidth = 3;
      ctx.strokeRect(520, 152, 476, 286);

      // Subtle warm glow behind XIXILI interior wordmark
      const lg = ctx.createRadialGradient(758, 250, 16, 758, 250, 190);
      lg.addColorStop(0, 'rgba(255,250,240,0.92)');
      lg.addColorStop(1, 'rgba(248,242,231,0.0)');
      ctx.fillStyle = lg;
      ctx.fillRect(530, 160, 456, 260);

      ctx.fillStyle = '#bfa06b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 54px "Georgia", "Times New Roman", serif';
      ctx.fillText('X I X I L I', 758, 248);
      ctx.fillStyle = '#8b7a68';
      ctx.font = '500 17px "Inter", "Segoe UI", sans-serif';
      ctx.fillText('DESIGNER LINGERIE  •  PERSONAL FIT SALON', 758, 294);

      // Clean warm cream floor skirting band
      ctx.fillStyle = '#d9cab5';
      ctx.fillRect(0, 450, w, 62);
    },
    { srgb: true, clamp: true }
  );
}

// 5. XIXILI Glowing Vertical Promo Lightbox ("RM 90" Pastel Lavender Editorial Poster — right edge of vitrine!)
function createXixiliPromoLightboxTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    768,
    (ctx, w, h) => {
      // Soft dreamy periwinkle-lavender editorial gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#ddd6f7');
      bg.addColorStop(0.45, '#ece4fa');
      bg.addColorStop(0.82, '#cfc8f2');
      bg.addColorStop(1, '#c0bae8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft studio radial backlight halo
      const halo = ctx.createRadialGradient(w * 0.5, h * 0.44, 24, w * 0.5, h * 0.44, 260);
      halo.addColorStop(0, 'rgba(255,255,255,0.85)');
      halo.addColorStop(1, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Elegant top editorial header
      ctx.fillStyle = '#4c3e70';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 22px "Georgia", serif';
      ctx.fillText('ESSENTIAL COMFORT', w * 0.5, 68);
      ctx.fillStyle = '#736598';
      ctx.font = '600 15px "Inter", sans-serif';
      ctx.fillText('SEASONAL LINGERIE COLLECTION', w * 0.5, 102);

      // Two delicately shaded editorial lace bra illustrations (navy-indigo & soft violet-rose)
      function drawEditorialBra(cx, cy, sc, mainHex, darkHex, hiHex) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);
        // Soft drop shadow
        ctx.fillStyle = 'rgba(72,58,112,0.16)';
        ctx.beginPath();
        ctx.ellipse(4, 18, 86, 36, 0, 0, Math.PI * 2);
        ctx.fill();
        // Delicate shoulder straps
        ctx.strokeStyle = darkHex;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-42, -14);
        ctx.quadraticCurveTo(-52, -74, -36, -110);
        ctx.moveTo(42, -14);
        ctx.quadraticCurveTo(52, -74, 36, -110);
        ctx.stroke();
        // Contoured shaded cups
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
        // Center satin bow detail
        ctx.fillStyle = hiHex;
        ctx.beginPath();
        ctx.arc(0, 16, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawEditorialBra(158, 308, 1.04, '#36416b', '#202848', '#6877a8');
      drawEditorialBra(354, 308, 1.04, '#5a4e82', '#392f59', '#9486bf');

      // Iconic vibrant coral-rose circular "RM 90" promotional price badge (exact match to photo!)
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

      // Bottom clean XIXILI wordmark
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

// 6. Single Glowing Crimson-Red 3D Script "Nando's" Sign (Alpha-cutout for crisp proud floating letters!)
function createNandosScriptTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    256,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);

      // Subtle warm crimson halo bloom behind the script letters
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 900 162px "Georgia", "Times New Roman", serif';

      // Deep dark-crimson channel side outline for crisp 3D depth
      ctx.lineJoin = 'round';
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#7a0a12';
      ctx.strokeText("Nando's", w * 0.5, h * 0.54);

      // Vibrant luminous crimson-red acrylic channel face
      const lg = ctx.createLinearGradient(0, 44, 0, 212);
      lg.addColorStop(0, '#ff4d57');
      lg.addColorStop(0.45, '#ff1c2a');
      lg.addColorStop(1, '#d90e1c');
      ctx.fillStyle = lg;
      ctx.fillText("Nando's", w * 0.5, h * 0.54);

      // Crisp inner specular rim highlight
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(255,180,180,0.45)';
      ctx.strokeText("Nando's", w * 0.5, h * 0.54);
      ctx.restore();
    },
    { srgb: true, clamp: true }
  );
}

// 7. Textured Board-Formed Light-Grey Architectural Concrete/Stone Pier Texture (Nando's Right Pier!)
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

      // Soft troweled concrete mineral clouds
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

      // Architectural horizontal concrete panel formwork joints + tie-rod pin marks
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

      // Fine mineral aggregate speckle
      for (let i = 0; i < 4200; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255,252,245,0.08)' : 'rgba(42,40,38,0.09)';
        ctx.fillRect(rand() * w, rand() * h, 2, 2);
      }

      // Natural grounded floor-base shadow gradient
      const ao = ctx.createLinearGradient(0, h - 110, 0, h);
      ao.addColorStop(0, 'rgba(30,28,26,0.0)');
      ao.addColorStop(1, 'rgba(30,28,26,0.32)');
      ctx.fillStyle = ao;
      ctx.fillRect(0, h - 110, w, 110);
    },
    { srgb: true, clamp: true }
  );
}

// 8. Nando's Framed Rustic Wall Menu Texture (mounted on right concrete pier)
function createNandosMenuTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    768,
    (ctx, w, h) => {
      // Warm cream parchment board
      ctx.fillStyle = '#f3ead9';
      ctx.fillRect(0, 0, w, h);

      // Afro-Portuguese geometric dark border trim
      ctx.strokeStyle = '#2d241e';
      ctx.lineWidth = 10;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.strokeStyle = '#c81e24';
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 30, w - 60, h - 60);

      // Header band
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

      // PERi-ometer spice scale strip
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

      // Structured menu sections (left & right columns)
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

      // Footer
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
      // Moody warm amber-ochre dining interior backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#2a1d14');
      bg.addColorStop(0.45, '#4c301c');
      bg.addColorStop(1, '#261810');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Warm amber pendant light pools washing the textured ochre/terracotta walls
      for (const px of [170, 410, 650, 880]) {
        const g = ctx.createRadialGradient(px, 165, 16, px, 210, 210);
        g.addColorStop(0, 'rgba(255,216,138,0.68)');
        g.addColorStop(0.45, 'rgba(218,136,56,0.28)');
        g.addColorStop(1, 'rgba(60,34,18,0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - 210, 0, 420, 440);
      }

      // Warm geometric terracotta wall tiles & dark timber vertical columns
      for (let cx = 0; cx < w; cx += 256) {
        ctx.fillStyle = '#20150f';
        ctx.fillRect(cx, 0, 24, h);
        // Framed Portuguese-African wall artwork panel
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

      // Rear glowing flame-grill kitchen pass window
      ctx.fillStyle = '#ffe5ad';
      ctx.fillRect(310, 260, 404, 88);
      const kg = ctx.createLinearGradient(0, 260, 0, 348);
      kg.addColorStop(0, '#ffcb74');
      kg.addColorStop(1, '#d97724');
      ctx.fillStyle = kg;
      ctx.fillRect(316, 266, 392, 76);
      ctx.fillStyle = '#291b12';
      ctx.fillRect(300, 346, 424, 166);
      // Warm slatted wooden banquette silhouettes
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
      // Rich warm perforated satin-brass & honey-wood panel base
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#6e5028');
      bg.addColorStop(0.5, '#8c6735');
      bg.addColorStop(1, '#634622');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Warm ambient glow backing
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.52);
      glow.addColorStop(0, 'rgba(255,230,162,0.52)');
      glow.addColorStop(1, 'rgba(255,205,120,0.12)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Dense grid of sparkling warm pin-light LED perforations (exact iconic 1 Utama Starbucks soffit!)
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

      // Slim dark-bronze architectural panel seam framing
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
          // Matte dark espresso-walnut timber plank fascia
          ctx.fillStyle = '#1b1714';
          ctx.fillRect(0, 0, w, h);
          for (let y = 0; y < h; y += 16) {
            ctx.fillStyle = y % 32 === 0 ? 'rgba(255,235,210,0.035)' : 'rgba(0,0,0,0.16)';
            ctx.fillRect(0, y, w, 8);
          }
        }
        // Crisp glowing pure-white STARBUCKS channel letters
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

      // Stylized clean white twin-tail siren & star crown motif
      ctx.fillStyle = '#ffffff';
      // Crown & star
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
      // Face oval
      ctx.beginPath();
      ctx.ellipse(cx, cy - 12, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Flowing wavy locks & twin tails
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
      // Subtle emerald facial contours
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

      // Warm backlit chalkboard coffee menu panels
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

      // Warm golden café downlight glow pools over pastry case & espresso bar
      for (const gx of [230, 512, 790]) {
        const g = ctx.createRadialGradient(gx, 290, 14, gx, 310, 185);
        g.addColorStop(0, 'rgba(255,226,158,0.62)');
        g.addColorStop(1, 'rgba(255,190,100,0.0)');
        ctx.fillStyle = g;
        ctx.fillRect(gx - 185, 160, 370, 310);
      }

      // Illuminated glass pastry vitrine on left + dark walnut espresso bar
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
      // Matte slate chalkboard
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

      // Illustrated shaded iced Frappuccino & warm latte cups
      // Left cup: Iced Caramel Frappuccino
      ctx.fillStyle = '#e7c391';
      ctx.beginPath();
      ctx.moveTo(118, 340);
      ctx.lineTo(222, 340);
      ctx.lineTo(206, 515);
      ctx.lineTo(134, 515);
      ctx.closePath();
      ctx.fill();
      // Caramel drizzle bands
      ctx.fillStyle = '#b45309';
      ctx.fillRect(130, 390, 80, 12);
      ctx.fillRect(134, 444, 72, 10);
      // Whipped cream dome + green straw
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(170, 340, 50, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#00704a';
      ctx.fillRect(166, 256, 10, 62);
      ctx.beginPath();
      ctx.arc(170, 424, 22, 0, Math.PI * 2);
      ctx.fill();

      // Right cup: Hot Artisan Latte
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
      // Cup lid
      ctx.fillStyle = '#e5e0d5';
      ctx.fillRect(280, 352, 118, 20);

      // Chalkboard tasting notes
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

// 15. Cohesive Sunlit Highstreet 1F Right-Perimeter Architectural Gallery Screen Texture
function createRightGalleryTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    512,
    (ctx, w, h) => {
      // Bright sunlit warm travertine & boutique champagne-cream Highstreet gallery facade
      const wallGr = ctx.createLinearGradient(0, 0, 0, h);
      wallGr.addColorStop(0, '#eae2d4');
      wallGr.addColorStop(0.5, '#f2ece1');
      wallGr.addColorStop(1, '#ddd3c2');
      ctx.fillStyle = wallGr;
      ctx.fillRect(0, 0, w, h);

      // Upper matte slate-bronze cornice band aligning smoothly with Highstreet 1F palette
      ctx.fillStyle = '#3b4554';
      ctx.fillRect(0, 0, w, 62);
      ctx.fillStyle = '#d4b47a';
      ctx.fillRect(0, 62, w, 6);

      // Four sunlit architectural boutique glass showcase bays framed by travertine piers
      const bays = [
        { x: 34, w: 204, label: 'HIGHSTREET GALLERY', tint1: '#fffdf7', tint2: '#f0e5d2' },
        { x: 274, w: 212, label: '1F FASHION & CAFÉ', tint1: '#fdfaf3', tint2: '#e9decb' },
        { x: 522, w: 212, label: 'RAINFOREST ATRIUM', tint1: '#f8fbf7', tint2: '#dfeadc' },
        { x: 770, w: 218, label: 'PROMENADE LINK', tint1: '#fffcf5', tint2: '#eee3d1' }
      ];
      for (const b of bays) {
        // Dark-bronze architectural transom window frame
        ctx.fillStyle = '#2d3138';
        ctx.fillRect(b.x - 6, 86, b.w + 12, 376);
        const bg = ctx.createLinearGradient(b.x, 92, b.x, 456);
        bg.addColorStop(0, b.tint1);
        bg.addColorStop(1, b.tint2);
        ctx.fillStyle = bg;
        ctx.fillRect(b.x, 92, b.w, 364);

        // Soft sunlit interior glow & slim vertical architectural glazing reflection
        const sp = ctx.createRadialGradient(b.x + b.w * 0.5, 190, 12, b.x + b.w * 0.5, 220, 130);
        sp.addColorStop(0, 'rgba(255,252,240,0.85)');
        sp.addColorStop(1, 'rgba(255,248,232,0.0)');
        ctx.fillStyle = sp;
        ctx.fillRect(b.x, 92, b.w, 300);

        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath();
        ctx.moveTo(b.x + 22, 92);
        ctx.lineTo(b.x + 68, 92);
        ctx.lineTo(b.x + 18, 456);
        ctx.lineTo(b.x, 456);
        ctx.closePath();
        ctx.fill();

        // Subtle recessed display plinth & architectural horizon bar inside bay
        ctx.fillStyle = '#d5c7b2';
        ctx.fillRect(b.x + 18, 374, b.w - 36, 72);
        ctx.fillStyle = '#b99c6b';
        ctx.fillRect(b.x + 18, 372, b.w - 36, 5);

        // Subtle gallery bay fascia header
        ctx.fillStyle = '#5e554a';
        ctx.textAlign = 'center';
        ctx.font = '600 13px "Inter", sans-serif';
        ctx.fillText(b.label, b.x + b.w * 0.5, 122);
      }

      // Honed charcoal-granite base plinth skirting
      ctx.fillStyle = '#3f434a';
      ctx.fillRect(0, 466, w, 46);
    },
    { srgb: true, clamp: true }
  );
}

// 16. Dusty-Rose Highstreet 1F Overhead Wayfinding Blade Texture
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

// Soft radial AO contact shadow texture for grounded floor props
function createAoShadowTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    128,
    128,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.48);
      g.addColorStop(0, 'rgba(18,20,26,0.52)');
      g.addColorStop(0.55, 'rgba(18,20,26,0.22)');
      g.addColorStop(1, 'rgba(18,20,26,0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    { srgb: true, clamp: true }
  );
}

// Build curved ribbon BufferGeometry along a sequence of centerline points with varying left/right Z widths
function createCurvedRibbonGeo(THREE, samples, y, uvRepeatV = 1.0) {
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
    // Left (+Z) vertex & Right (-Z) vertex
    positions.push(s.x, y, s.zL);
    positions.push(s.x, y, s.zR);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, vCoord, 1, vCoord);
    if (i < samples.length - 1) {
      const b = i * 2;
      // Winding for +Y upward normal (x decreases along sample index, zL > zR)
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
function createCurvedCeilingGeo(THREE, samples, y, uvRepeatV = 0.28, uvRepeatU = 0.25) {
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
      // Reverse winding for -Y downward normal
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

// Sculpted 6-ring deeply stepped concentric oval ceiling coffer LatheGeometry (ultra-lean tris!)
function createSteppedMedallionGeo(THREE, radialSegments = 20) {
  // Profile in (radius, y) from inner center (y recessed UP into ceiling!) to outer rim (y flush/dropping slightly)
  const pts = [
    new THREE.Vector2(0.0, 0.26),
    new THREE.Vector2(0.46, 0.26),
    new THREE.Vector2(0.50, 0.21),
    new THREE.Vector2(0.76, 0.21),
    new THREE.Vector2(0.80, 0.16),
    new THREE.Vector2(1.06, 0.16),
    new THREE.Vector2(1.10, 0.11),
    new THREE.Vector2(1.36, 0.11),
    new THREE.Vector2(1.40, 0.06),
    new THREE.Vector2(1.66, 0.06),
    new THREE.Vector2(1.70, 0.01),
    new THREE.Vector2(1.96, 0.01),
    new THREE.Vector2(2.02, -0.045),
    new THREE.Vector2(2.26, -0.045),
    new THREE.Vector2(2.30, 0.0)
  ];
  const geo = new THREE.LatheGeometry(pts, radialSegments);
  // Flip triangle winding so underside faces downward (-Y) cleanly without DoubleSide cost
  const idx = geo.index;
  if (idx) {
    const arr = idx.array;
    for (let i = 0; i < arr.length; i += 3) {
      const tmp = arr[i + 1];
      arr[i + 1] = arr[i + 2];
      arr[i + 2] = tmp;
    }
    idx.needsUpdate = true;
  }
  geo.computeVertexNormals();
  return geo;
}

// Sculpted ergonomic feminine lingerie mannequin torso LatheGeometry (replaces cones/balls!)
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
  // Subtle natural front-to-back anatomical flattening
  geo.scale(1.06, 1.0, 0.78);
  geo.computeVertexNormals();
  return geo;
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  // Dedicated non-merged group for upper-West meshes (x < 62, y >= 15.0) so FidelityCell_F3_rainforest
  // distance culling (dx <= 14 from cam x=78.5) NEVER hides Starbucks canopy/sign or west ceiling medallions!
  const upperWestGroup = new THREE.Group();
  upperWestGroup.name = 'POV28_UpperWestUnCulled';
  upperWestGroup.userData.noMerge = true;
  group.add(upperWestGroup);

  // Dedicated AO contact shadow group preserving renderOrder = 4
  const aoShadowGroup = new THREE.Group();
  aoShadowGroup.name = 'POV28_AoContactShadows';
  aoShadowGroup.userData.noMerge = true;
  group.add(aoShadowGroup);

  // ============================================================================
  // SHARED CALIBRATED PBR MATERIALS (ZERO MeshPhysicalMaterial transmission!)
  // ============================================================================
  const runnerTex = createBandedRunnerTexture(THREE);
  const runnerMat = new THREE.MeshStandardMaterial({
    map: runnerTex,
    roughness: 0.36,
    metalness: 0.06,
    envMapIntensity: 0.65
  });
  const charcoalStoneMat = new THREE.MeshStandardMaterial({
    color: '#464a52',
    roughness: 0.38,
    metalness: 0.08
  });

  const ribbedCeilTex = createRibbedCeilingTexture(THREE);
  const ribbedCeilMat = new THREE.MeshStandardMaterial({
    map: ribbedCeilTex,
    roughness: 0.58,
    metalness: 0.04
  });

  const slateBulkheadMat = new THREE.MeshStandardMaterial({
    color: '#465466',
    roughness: 0.40,
    metalness: 0.14
  });
  const darkLouverMat = new THREE.MeshStandardMaterial({
    color: '#292e36',
    roughness: 0.48,
    metalness: 0.22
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
    roughness: 0.44,
    metalness: 0.10
  });
  const globePendantMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#ffefc6',
    emissiveIntensity: 1.56,
    roughness: 0.16,
    metalness: 0.02
  });
  const brushedChromeMat = new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.86
  });

  // Storefront architectural materials
  const matteCharcoalFrameMat = new THREE.MeshStandardMaterial({
    color: '#252830',
    roughness: 0.46,
    metalness: 0.26
  });
  const matteBlackFasciaMat = new THREE.MeshStandardMaterial({
    color: '#141313',
    roughness: 0.48,
    metalness: 0.18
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
    color: '#c48a47',
    emissive: '#a86424',
    emissiveIntensity: 0.42,
    roughness: 0.46,
    metalness: 0.06
  });
  const backlitAmberSoffitMat = new THREE.MeshStandardMaterial({
    color: '#ffdf9e',
    emissive: '#ffb84d',
    emissiveIntensity: 1.22,
    roughness: 0.30,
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
  const vitrineGlassMat = new THREE.MeshStandardMaterial({
    color: '#eef6fc',
    roughness: 0.06,
    metalness: 0.20,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  });
  const travertineColMat = new THREE.MeshStandardMaterial({
    color: '#e6dfd2',
    roughness: 0.38,
    metalness: 0.08
  });
  const champagneTaupeMat = new THREE.MeshStandardMaterial({
    color: '#c7b8a3',
    roughness: 0.34,
    metalness: 0.42
  });
  const foliageDeepMat = new THREE.MeshStandardMaterial({
    color: '#2b5e36',
    roughness: 0.74,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const foliageFreshMat = new THREE.MeshStandardMaterial({
    color: '#467d47',
    roughness: 0.68,
    metalness: 0.02,
    side: THREE.DoubleSide
  });

  // AO Contact Shadow helper
  const aoTex = createAoShadowTexture(THREE);
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.88
  });
  const aoPlaneGeo = new THREE.PlaneGeometry(1, 1);

  function addAoShadow(x, z, w, d, rotY = 0) {
    const m = new THREE.Mesh(aoPlaneGeo, aoMat);
    m.rotation.set(-Math.PI / 2, 0, rotY);
    m.scale.set(w, d, 1);
    m.position.set(x, floorY + 0.027, z);
    m.renderOrder = 4;
    aoShadowGroup.add(m);
    return m;
  }

  // Helper to route meshes cleanly so x<62 & y>=14.9 never get culled
  function addSmart(mesh, forceUpperWest = false) {
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (forceUpperWest) {
      upperWestGroup.add(mesh);
    } else {
      group.add(mesh);
    }
    return mesh;
  }

  // ============================================================================
  // 1. ICONIC HIGHSTREET 1F CURVING HORIZONTAL-BANDED FLOOR RUNNER (y = floorY + 0.028)
  //    Starts cleanly w/ smooth rounded dark-charcoal corner in foreground center (75.2, 13.4)
  //    and sweeps smoothly down Highstreet past XIXILI, Nando's, Starbucks & Pandora!
  // ============================================================================
  {
    const runnerY = floorY + 0.028;

    // Centerline & edge curve from foreground nose (x=75.1) down to far Highstreet (x=34.0)
    const runnerSamples = [
      { x: 75.1, zL: 13.55, zR: 7.40 },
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
    const ribbonGeo = createCurvedRibbonGeo(THREE, runnerSamples, runnerY, 0.042);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, runnerMat);
    addSmart(ribbonMesh);

    // Smooth rounded dark-charcoal foreground corner nose connecting seamlessly at x=75.1, z=7.40..13.55!
    // Shape sits in XY then rotated -PI/2 around X -> (X, 0, -Y), so Y = -Z
    const noseShape = new THREE.Shape();
    const xStart = 75.10;
    const zLeft = 13.55;
    const zRight = 7.40;
    const cornerR = 1.25;
    noseShape.moveTo(xStart, -zRight);
    noseShape.lineTo(xStart + 1.15, -zRight);
    noseShape.lineTo(xStart + 1.15, -(zLeft - cornerR));
    noseShape.absarc(xStart + 1.15 - cornerR, -(zLeft - cornerR), cornerR, 0, Math.PI * 0.5, false);
    noseShape.lineTo(xStart, -zLeft);
    noseShape.closePath();

    const noseMesh = new THREE.Mesh(new THREE.ShapeGeometry(noseShape, 16), charcoalStoneMat);
    noseMesh.rotation.set(-Math.PI / 2, 0, 0);
    noseMesh.position.set(0, runnerY - 0.0008, 0);
    addSmart(noseMesh);

    // Subtle banded plank insert inside the rounded nose so the transition into x=75.1 looks 100% seamless
    const noseInlay = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 4.95), runnerMat);
    noseInlay.rotation.set(-Math.PI / 2, 0, 0);
    noseInlay.position.set(75.52, runnerY + 0.0005, 10.12);
    addSmart(noseInlay);
  }

  // ============================================================================
  // 2. CURVED RIBBED CREAM-BEIGE ACOUSTIC CEILING, ROUNDED SLATE-BLUE BULKHEAD,
  //    LOUVERED STOREFRONT SOFFIT w/ WARM LED COVE & 8 STEPPED CONCENTRIC OVAL MEDALLIONS
  // ============================================================================
  {
    const ceilY = floorY + 4.96; // 16.96m (cleanly 3.5cm below legacy Phase-3A torus rings, hiding sparse flat rings!)
    const soffitY = floorY + 5.00; // 17.00m dark-charcoal louvered storefront soffit

    // Curved ceiling ribbon spanning from left curved bulkhead to right Highstreet perimeter
    const ceilSamples = [
      { x: 77.2, zL: 14.55, zR: 5.20 },
      { x: 74.2, zL: 15.40, zR: 5.50 },
      { x: 70.0, zL: 16.25, zR: 6.10 },
      { x: 65.0, zL: 17.05, zR: 6.85 },
      { x: 59.5, zL: 17.65, zR: 7.75 },
      { x: 53.5, zL: 18.05, zR: 8.75 },
      { x: 47.0, zL: 18.30, zR: 9.75 },
      { x: 39.5, zL: 18.40, zR: 10.65 },
      { x: 33.5, zL: 18.40, zR: 11.20 }
    ];
    const ceilMesh = new THREE.Mesh(createCurvedCeilingGeo(THREE, ceilSamples, ceilY, 0.26, 0.24), ribbedCeilMat);
    addSmart(ceilMesh, true);

    // Bold sculptural rounded dark slate-blue curved bulkhead fascia along left edge (zL curve)
    // Plus smooth foreground rounded corner sweeping back toward +X at top-left!
    const bhCurvePts = [
      new THREE.Vector3(76.4, ceilY - 0.14, 13.65),
      new THREE.Vector3(75.1, ceilY - 0.14, 14.85),
      new THREE.Vector3(73.8, ceilY - 0.14, 15.52),
      new THREE.Vector3(70.0, ceilY - 0.14, 16.28),
      new THREE.Vector3(65.0, ceilY - 0.14, 17.08),
      new THREE.Vector3(59.5, ceilY - 0.14, 17.68),
      new THREE.Vector3(53.5, ceilY - 0.14, 18.08),
      new THREE.Vector3(47.0, ceilY - 0.14, 18.32),
      new THREE.Vector3(39.5, ceilY - 0.14, 18.42),
      new THREE.Vector3(33.5, ceilY - 0.14, 18.42)
    ];
    const bhCurve = new THREE.CatmullRomCurve3(bhCurvePts);
    const bhTubeGeo = new THREE.TubeGeometry(bhCurve, 22, 0.185, 7, false);
    bhTubeGeo.scale(1.0, 0.85, 1.0);
    const bhTube = new THREE.Mesh(bhTubeGeo, slateBulkheadMat);
    addSmart(bhTube, true);

    // Crisp vertical slate-blue bulkhead fascia face rising cleanly up into ceiling slab
    const bhApronSamples = ceilSamples.map((s) => ({ x: s.x, zL: s.zL + 0.18, zR: s.zL - 0.14 }));
    const bhCap = new THREE.Mesh(createCurvedCeilingGeo(THREE, bhApronSamples, ceilY - 0.04, 0.2, 0.2), slateBulkheadMat);
    addSmart(bhCap, true);

    // Dark-charcoal louvered storefront soffit ceiling band above left storefronts (z = bulkheadZ .. 22.25)
    const louverSamples = ceilSamples.map((s) => ({ x: s.x, zL: 22.35, zR: s.zL + 0.12 }));
    const louverCeil = new THREE.Mesh(createCurvedCeilingGeo(THREE, louverSamples, soffitY, 0.2, 0.2), darkLouverMat);
    addSmart(louverCeil, true);

    // Physical 3D transverse dark-charcoal louver fins above XIXILI & Nando's foreground
    const finGeo = new THREE.BoxGeometry(0.08, 0.15, 3.8);
    for (let fx = 76.2; fx >= 54.0; fx -= 0.96) {
      const fin = new THREE.Mesh(finGeo, darkLouverMat);
      fin.position.set(fx, soffitY - 0.075, 20.15);
      addSmart(fin, true);
    }

    // Continuous crisp glowing warm-white LED cove strip tracing along the left louvered soffit edge!
    const ledCurvePts = bhCurvePts.map((p) => new THREE.Vector3(p.x, soffitY - 0.09, p.z + 0.42));
    const ledTubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledCurvePts), 20, 0.036, 5, false);
    const ledStrip = new THREE.Mesh(ledTubeGeo, warmCoveLedMat);
    addSmart(ledStrip, true);

    // 8 Sculpted 6-Ring Stepped Dark Slate-Blue Concentric Oval Ceiling Medallions + Glowing Milk-Glass Globes!
    // Aligned cleanly onto existing (70.5, 11.5) & (61.5, 11.5) globes so ZERO orphan globes ever appear!
    const heroMedGeo = createSteppedMedallionGeo(THREE, 18);
    const farMedGeo = createSteppedMedallionGeo(THREE, 12);
    const globeGeo = new THREE.SphereGeometry(0.318, 12, 8);
    const dropRodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.56, 6);
    const coreDiscGeo = new THREE.CircleGeometry(0.46, 12);

    const medallions = [
      // Row 1 (center-left hero curve)
      { x: 70.5, z: 11.5, sc: 1.00, hero: true },
      { x: 61.5, z: 11.5, sc: 0.96, hero: true },
      { x: 53.5, z: 12.6, sc: 0.90, hero: false },
      { x: 45.5, z: 13.8, sc: 0.84, hero: false },
      // Row 2 (staggered upper-right hero & receding right curve)
      { x: 72.6, z: 8.5, sc: 1.04, hero: true },
      { x: 65.5, z: 8.6, sc: 0.94, hero: true },
      { x: 57.5, z: 9.6, sc: 0.88, hero: false },
      { x: 50.0, z: 10.8, sc: 0.82, hero: false }
    ];

    for (const md of medallions) {
      const dish = new THREE.Mesh(md.hero ? heroMedGeo : farMedGeo, medallionMat);
      dish.scale.set(1.26 * md.sc, 1.0, 0.78 * md.sc);
      dish.position.set(md.x, ceilY - 0.012, md.z);
      addSmart(dish, true);

      // Glowing warm center downlight disc washing stepped rings in golden light
      const core = new THREE.Mesh(coreDiscGeo, warmCoveLedMat);
      core.rotation.set(Math.PI / 2, 0, 0);
      core.scale.set(1.22 * md.sc, 0.78 * md.sc, 1.0);
      core.position.set(md.x, ceilY + 0.23, md.z);
      addSmart(core, true);

      const rod = new THREE.Mesh(dropRodGeo, brushedChromeMat);
      rod.position.set(md.x, ceilY - 0.20, md.z);
      addSmart(rod, true);

      // Warm glowing spherical milk-glass globe pendant (r=0.318 wraps legacy r=0.30 at 70.5/61.5 cleanly!)
      const globe = new THREE.Mesh(globeGeo, globePendantMat);
      globe.position.set(md.x, floorY + 4.48, md.z);
      addSmart(globe, true);
    }

    // Subtle foreground upper-left dusty-rose Highstreet 1F hanging wayfinding blade (turn_224_03097s.jpg top-left peek!)
    const bladeTex = createHighstreetBladeTexture(THREE);
    const bladeFaceMat = new THREE.MeshStandardMaterial({
      map: bladeTex,
      emissive: '#ffffff',
      emissiveMap: bladeTex,
      emissiveIntensity: 0.22,
      roughness: 0.36
    });
    const bladeMesh = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.44, 0.08), [
      brushedChromeMat,
      brushedChromeMat,
      brushedChromeMat,
      brushedChromeMat,
      bladeFaceMat,
      bladeFaceMat
    ]);
    bladeMesh.position.set(74.2, floorY + 4.86, 14.55);
    bladeMesh.rotation.set(0, 1.24, 0);
    addSmart(bladeMesh, true);
  }

  // ============================================================================
  // 3. FOREGROUND-LEFT HERO STOREFRONT: XIXILI DESIGNER LINGERIE VITRINE
  //    World span: x = 68.38 .. 79.05, front architectural plane z = 21.88
  //    Cleanly encloses legacy plinths (x=70.35 & 77.05) + brass pilasters + maroon fascia!
  // ============================================================================
  {
    const zFront = 21.88;
    const zBack = 23.04; // 12cm clear in front of mallArchitecture.js generic fashion glass/mullions!
    const frameH = 5.04; // floorY + 0 .. + 5.04 (17.04m meeting louvered soffit cleanly!)

    // A. Monolithic matte dark-charcoal architectural frame (left pier, upper fascia, west jamb, bottom kickplate)
    const eastPier = new THREE.Mesh(new THREE.BoxGeometry(5.15, frameH, 1.38), matteCharcoalFrameMat);
    eastPier.position.set(76.48, floorY + frameH * 0.5, 22.56);
    addSmart(eastPier);

    const upperFascia = new THREE.Mesh(new THREE.BoxGeometry(10.72, 1.44, 1.38), matteCharcoalFrameMat);
    upperFascia.position.set(73.72, floorY + 4.32, 22.56);
    addSmart(upperFascia);

    const westPier = new THREE.Mesh(new THREE.BoxGeometry(0.48, frameH, 1.38), matteCharcoalFrameMat);
    westPier.position.set(68.62, floorY + frameH * 0.5, 22.56);
    addSmart(westPier);

    const bottomSill = new THREE.Mesh(new THREE.BoxGeometry(5.20, 0.24, 1.18), matteCharcoalFrameMat);
    bottomSill.position.set(71.36, floorY + 0.12, 22.46);
    addSmart(bottomSill);

    // Slim charcoal vertical entrance door mullion separating display vitrine & boutique entry
    const doorMullion = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.42, 0.08), matteCharcoalFrameMat);
    doorMullion.position.set(69.74, floorY + 1.92, zFront + 0.03);
    addSmart(doorMullion);

    // Clear frameless vitrine showcase glass pane
    const vitGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.04, 3.38), vitrineGlassMat);
    vitGlass.rotation.set(0, Math.PI, 0);
    vitGlass.position.set(71.38, floorY + 1.93, zFront + 0.02);
    addSmart(vitGlass);

    // B. Bright warm cream & champagne-gold molded interior salon
    const xixBackTex = createXixiliInteriorTexture(THREE);
    const xixBackMat = new THREE.MeshStandardMaterial({
      map: xixBackTex,
      emissive: '#fff4e0',
      emissiveMap: xixBackTex,
      emissiveIntensity: 0.36,
      roughness: 0.44
    });
    const vitBack = new THREE.Mesh(new THREE.PlaneGeometry(5.20, 3.55), xixBackMat);
    vitBack.rotation.set(0, Math.PI, 0);
    vitBack.position.set(71.38, floorY + 1.92, zBack);
    addSmart(vitBack);

    const vitFloor = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.08, 1.12), warmCreamInteriorMat);
    vitFloor.position.set(71.38, floorY + 0.24, 22.48);
    addSmart(vitFloor);

    const vitCeil = new THREE.Mesh(new THREE.BoxGeometry(5.16, 0.08, 1.16), warmCreamInteriorMat);
    vitCeil.position.set(71.38, floorY + 3.60, 22.48);
    addSmart(vitCeil);

    // 5 Glowing recessed boutique pin-spot downlight discs illuminating the vitrine mannequins
    const spotDiscGeo = new THREE.CircleGeometry(0.085, 12);
    for (let i = 0; i < 5; i++) {
      const sp = new THREE.Mesh(spotDiscGeo, warmCoveLedMat);
      sp.rotation.set(Math.PI / 2, 0, 0);
      sp.position.set(73.45 - i * 0.92, floorY + 3.55, 22.38);
      addSmart(sp);
    }

    // Warm champagne-oak & cream reception counter inside vitrine behind mannequins
    const counterBase = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.88, 0.34), warmOakMat);
    counterBase.position.set(72.55, floorY + 0.72, 22.84);
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.05, 0.38), warmCreamInteriorMat);
    counterTop.position.set(72.55, floorY + 1.18, 22.84);
    const counterTrim = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.04, 0.36), champagneGoldMat);
    counterTrim.position.set(72.55, floorY + 1.14, 22.84);
    addSmart(counterBase);
    addSmart(counterTop);
    addSmart(counterTrim);

    // C. 4 Sculpted AAA Lingerie Mannequins on Brushed-Gold Round & Wireframe Stands!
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
      // Mannequin 1 (far left, x=73.42): Deep plum-aubergine lace babydoll slip
      { x: 73.42, z: 22.32, bust: false, slip: true, garmentHex: '#3e224a', trimHex: '#6c417d' },
      // Mannequin 2 (left-center, x=72.52): Soft sage-olive silk bra & brief set
      { x: 72.52, z: 22.32, bust: false, slip: false, garmentHex: '#8d9476', trimHex: '#d5d8c8' },
      // Mannequin 3 (center-right, x=71.64): Blush rose-peach satin lingerie set
      { x: 71.64, z: 22.32, bust: false, slip: false, garmentHex: '#e6b7ae', trimHex: '#fff0eb' },
      // Mannequin 4 (right, x=70.94): Sculpted lavender-mauve bust on open brushed-gold tubular table!
      { x: 70.94, z: 22.32, bust: true, slip: false, garmentHex: '#9280a1', trimHex: '#cfc2db' }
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
        // Open brushed-gold wireframe rectangular pedestal stand (exact photo detail!)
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
        // Brushed-gold round base + slender pole + full ergonomic torso form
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
          const laceTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.06, 14), tMat);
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
          const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.035, 14), tMat);
          trim.scale.set(1.07, 1.0, 0.80);
          trim.position.set(ms.x, baseY + 1.24, ms.z);
          addSmart(bra);
          addSmart(brief);
          addSmart(trim);
        }
      }
    }

    // D. Glowing Pastel-Lavender Vertical Promo Lightbox ("RM 90") on Right Edge of Vitrine
    //    Positioned at x=69.92..70.76, z=22.12..22.92 — 100% swallows mallArchitecture.js legacy x=70.35 plinth!
    const lbTex = createXixiliPromoLightboxTexture(THREE);
    const lbFaceMat = new THREE.MeshStandardMaterial({
      map: lbTex,
      emissive: '#ffffff',
      emissiveMap: lbTex,
      emissiveIntensity: 0.72,
      roughness: 0.22
    });
    const lbPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.76, 0.82), satinWhiteMat);
    lbPedestal.position.set(70.34, floorY + 0.38, 22.52);
    addSmart(lbPedestal);

    const lbBody = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.08, 0.82), [
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      satinWhiteMat,
      lbFaceMat // -Z face toward concourse camera!
    ]);
    lbBody.position.set(70.34, floorY + 1.78, 22.52);
    addSmart(lbBody);
  }

  // ============================================================================
  // 4. MID-LEFT HERO STOREFRONT: NANDO'S FLAME-GRILLED PORTAL
  //    World span: x = 57.02 .. 68.38, front plane z = 21.88
  //    ZERO double logos! Single glowing 3D crimson script, warm backlit timber soffit,
  //    carved geometric wooden host desk, open dining room & right textured concrete pier w/ menu!
  // ============================================================================
  {
    // A. Matte-black upper bulkhead fascia (swallows legacy Nando's double-stacked fascia & steelCanopy!)
    const nanFascia = new THREE.Mesh(new THREE.BoxGeometry(8.84, 1.98, 1.50), matteBlackFasciaMat);
    nanFascia.position.set(63.96, floorY + 4.05, 22.64);
    addSmart(nanFascia, true);

    // Single glowing 3D crimson-red script "Nando's" sign mounted 6cm proud of matte-black fascia!
    const nanScriptTex = createNandosScriptTexture(THREE);
    const nanScriptMat = new THREE.MeshStandardMaterial({
      map: nanScriptTex,
      emissive: '#ff1f2d',
      emissiveMap: nanScriptTex,
      emissiveIntensity: 1.55,
      transparent: true,
      alphaTest: 0.12,
      roughness: 0.22,
      metalness: 0.08
    });
    const nanScriptMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.10, 1.28), nanScriptMat);
    nanScriptMesh.rotation.set(0, Math.PI, 0);
    nanScriptMesh.position.set(63.95, floorY + 3.84, 21.83);
    addSmart(nanScriptMesh, true);

    // Subtle dark 3D channel extrusion shadow layer 4cm behind glowing crimson script
    const nanShadowMat = new THREE.MeshStandardMaterial({
      map: nanScriptTex,
      color: '#2b0608',
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.55
    });
    const nanScriptBack = new THREE.Mesh(new THREE.PlaneGeometry(5.14, 1.30), nanShadowMat);
    nanScriptBack.rotation.set(0, Math.PI, 0);
    nanScriptBack.position.set(63.95, floorY + 3.82, 21.87);
    addSmart(nanScriptBack, true);

    // B. Warm backlit honey-timber slat soffit canopy directly under the black Nando's fascia!
    const nanGlowPanel = new THREE.Mesh(new THREE.BoxGeometry(8.56, 0.06, 1.48), backlitAmberSoffitMat);
    nanGlowPanel.position.set(63.96, floorY + 3.04, 22.66);
    addSmart(nanGlowPanel, true);

    const nanSlatGeo = new THREE.BoxGeometry(0.12, 0.22, 1.54);
    for (let sx = 59.85; sx <= 68.05; sx += 0.44) {
      const sl = new THREE.Mesh(nanSlatGeo, warmHoneyTimberMat);
      sl.position.set(sx, floorY + 2.94, 22.64);
      addSmart(sl, true);
    }

    // Left matte-black return framing covering legacy East louvers cleanly
    const nanEastFrame = new THREE.Mesh(new THREE.BoxGeometry(1.32, 3.06, 1.42), matteBlackFasciaMat);
    nanEastFrame.position.set(67.72, floorY + 1.53, 22.62);
    addSmart(nanEastFrame);

    // C. Warm Open Dining Interior (NO closed orange wall — genuine recessed lit restaurant depth!)
    const nanIntTex = createNandosInteriorTexture(THREE);
    const nanIntMat = new THREE.MeshStandardMaterial({
      map: nanIntTex,
      emissive: '#ffb866',
      emissiveMap: nanIntTex,
      emissiveIntensity: 0.38,
      roughness: 0.56
    });
    const nanBackWall = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.05), nanIntMat);
    nanBackWall.rotation.set(0, Math.PI, 0);
    nanBackWall.position.set(63.35, floorY + 1.52, 24.45);
    addSmart(nanBackWall);

    // Warm glowing woven-rattan/brass dining pendants suspended inside the open portal
    const rattanShadeGeo = new THREE.CylinderGeometry(0.14, 0.24, 0.30, 12);
    const bulbGeo = new THREE.SphereGeometry(0.085, 10, 8);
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

    // D. Carved Geometric-Lattice Wooden Nando's Host Desk + 2 Olive Waiting Stools!
    //    Positioned at x=59.72..61.18, z=22.02..22.68 -> 100% swallows legacy lectern at (60.23, 22.24)!
    const deskX = 60.45;
    const deskZ = 22.34;
    const deskCore = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.06, 0.62), darkWalnutMat);
    deskCore.position.set(deskX, floorY + 0.53, deskZ);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.06, 0.72), warmOakMat);
    deskTop.position.set(deskX, floorY + 1.09, deskZ);
    const deskScreen = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.44, 0.14), darkWalnutMat);
    deskScreen.position.set(deskX, floorY + 1.32, deskZ + 0.18);
    addSmart(deskCore);
    addSmart(deskTop);
    addSmart(deskScreen);

    // Decorative carved geometric wood lattice bars across front of host desk (iconic turn_224_03097s.jpg detail!)
    const latVGeo = new THREE.BoxGeometry(0.05, 0.96, 0.04);
    for (let i = -3; i <= 3; i++) {
      const lv = new THREE.Mesh(latVGeo, warmOakMat);
      lv.position.set(deskX + i * 0.21, floorY + 0.54, deskZ - 0.32);
      addSmart(lv);
    }
    const latDGeo = new THREE.BoxGeometry(0.36, 0.045, 0.04);
    for (let i = -2; i <= 2; i++) {
      for (const tilt of [-0.62, 0.62]) {
        const ld = new THREE.Mesh(latDGeo, warmOakMat);
        ld.position.set(deskX + i * 0.26, floorY + 0.56, deskZ - 0.33);
        ld.rotation.set(0, 0, tilt);
        addSmart(ld);
      }
    }
    addAoShadow(deskX, deskZ, 1.85, 1.05);

    // Two low olive-green upholstered waiting stools tucked beside the host desk (exact photo detail!)
    const stoolTopGeo = new THREE.CylinderGeometry(0.22, 0.21, 0.12, 12);
    const stoolLegGeo = new THREE.CylinderGeometry(0.018, 0.016, 0.40, 6);
    for (const sx of [61.48, 62.04]) {
      const st = new THREE.Mesh(stoolTopGeo, oliveFabricMat);
      st.position.set(sx, floorY + 0.44, 22.14);
      addSmart(st);
      for (const [lx, lz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) {
        const sl = new THREE.Mesh(stoolLegGeo, matteBlackFasciaMat);
        sl.position.set(sx + lx, floorY + 0.20, 22.14 + lz);
        addSmart(sl);
      }
      addAoShadow(sx, 22.14, 0.56, 0.56);
    }

    // E. Textured Light-Grey Architectural Concrete/Stone Right Pier (x = 57.02 .. 59.56, z = 21.80 .. 23.38)
    //    100% swallows legacy West Nando's louvers (57.26..58.22) and anchors transition into STARBUCKS!
    const pierTex = createConcretePierTexture(THREE);
    const pierMat = new THREE.MeshStandardMaterial({
      map: pierTex,
      roughness: 0.72,
      metalness: 0.05
    });
    const concretePier = new THREE.Mesh(new THREE.BoxGeometry(2.54, 5.04, 1.56), pierMat);
    concretePier.position.set(58.29, floorY + 2.52, 22.58);
    addSmart(concretePier, true);
    addAoShadow(58.29, 22.50, 2.95, 1.85);

    // Chunky rustic timber-framed backlit Nando's menu box mounted proudly on front of concrete pier!
    const menuTex = createNandosMenuTexture(THREE);
    const menuFaceMat = new THREE.MeshStandardMaterial({
      map: menuTex,
      emissive: '#fff6e0',
      emissiveMap: menuTex,
      emissiveIntensity: 0.34,
      roughness: 0.32
    });
    const menuFrame = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.52, 0.14), darkWalnutMat);
    menuFrame.position.set(58.32, floorY + 1.74, 21.74);
    const menuInset = new THREE.Mesh(new THREE.BoxGeometry(0.94, 1.40, 0.15), warmOakMat);
    menuInset.position.set(58.32, floorY + 1.74, 21.74);
    const menuPage = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.28), menuFaceMat);
    menuPage.rotation.set(0, Math.PI, 0);
    menuPage.position.set(58.32, floorY + 1.74, 21.655);
    // Warm mini gallery hood lamp crowning menu box
    const menuHood = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.18), champagneGoldMat);
    menuHood.position.set(58.32, floorY + 2.56, 21.68);
    const menuLed = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.08), warmCoveLedMat);
    menuLed.position.set(58.32, floorY + 2.52, 21.66);
    addSmart(menuFrame);
    addSmart(menuInset);
    addSmart(menuPage);
    addSmart(menuHood);
    addSmart(menuLed);

    // Charming small olive-green hanging café lantern on west corner of concrete pier (photo micro-detail!)
    const pierLanternShade = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.18, 10), oliveFabricMat);
    pierLanternShade.position.set(57.10, floorY + 2.52, 21.58);
    const pierLanternBulb = new THREE.Mesh(bulbGeo, backlitAmberSoffitMat);
    pierLanternBulb.position.set(57.10, floorY + 2.40, 21.58);
    addSmart(pierLanternShade);
    addSmart(pierLanternBulb);
  }

  // ============================================================================
  // 5. MID-CENTER-LEFT UNBLOCKED HERO STOREFRONT: STARBUCKS COFFEE PORTAL
  //    World span: x = 51.38 .. 57.02, cantilevered pin-light canopy z = 20.82 .. 23.16
  // ============================================================================
  {
    const sbCx = 54.20;
    const sbW = 5.66;

    // A. Signature Cantilevered Glowing Perforated Brass/Wood Pin-Light Soffit Canopy!
    //    Cleanly encloses zone-rainforest.js wave slats (y=15.72..16.09, z=21.17..23.02)!
    const pinLightTex = createStarbucksPinLightTexture(THREE);
    const pinLightMat = new THREE.MeshStandardMaterial({
      map: pinLightTex,
      emissive: '#ffd580',
      emissiveMap: pinLightTex,
      emissiveIntensity: 1.48,
      roughness: 0.30,
      metalness: 0.25
    });
    const canopyBox = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.14, 0.56, 2.38), [
      champagneGoldMat,
      champagneGoldMat,
      espressoTimberMat,
      pinLightMat, // Glowing perforated brass pin-light underside (-Y)!
      champagneGoldMat,
      pinLightMat // Chamfered glowing perforated front lip (-Z)!
    ]);
    canopyBox.position.set(sbCx, floorY + 3.92, 21.98);
    addSmart(canopyBox, true);

    // Crisp dark espresso top coping trim on canopy edge
    const canopyLipTop = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.18, 0.08, 2.42), espressoTimberMat);
    canopyLipTop.position.set(sbCx, floorY + 4.22, 21.98);
    const canopyLipBot = new THREE.Mesh(new THREE.BoxGeometry(sbW + 0.16, 0.06, 0.08), champagneGoldMat);
    canopyLipBot.position.set(sbCx, floorY + 3.63, 20.80);
    addSmart(canopyLipTop, true);
    addSmart(canopyLipBot, true);

    // B. Matte Espresso-Timber Header Fascia + Glowing Pure-White "STARBUCKS" Channel Letters!
    const sbFasciaTex = createStarbucksFasciaTextures(THREE);
    const sbFasciaMat = new THREE.MeshStandardMaterial({
      map: sbFasciaTex.map,
      emissive: '#ffffff',
      emissiveMap: sbFasciaTex.emissiveMap,
      emissiveIntensity: 1.55,
      roughness: 0.42,
      metalness: 0.08
    });
    const sbHeader = new THREE.Mesh(new THREE.BoxGeometry(sbW, 0.78, 1.54), [
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      espressoTimberMat,
      sbFasciaMat // -Z front face toward camera!
    ]);
    sbHeader.position.set(sbCx, floorY + 3.25, 22.38);
    addSmart(sbHeader, true);

    // Flanking dark espresso-timber portal jambs & west mullioned window bay w/ green Siren disc
    const sbEastPier = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.92, 1.48), espressoTimberMat);
    sbEastPier.position.set(56.78, floorY + 1.46, 22.38);
    const sbWestPier = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.92, 1.48), espressoTimberMat);
    sbWestPier.position.set(51.98, floorY + 1.46, 22.38);
    addSmart(sbEastPier);
    addSmart(sbWestPier);

    // Circular emerald-green Starbucks Siren roundel mounted cleanly on west espresso flank
    const sirenTex = createStarbucksSirenTexture(THREE);
    const sirenMat = new THREE.MeshStandardMaterial({
      map: sirenTex,
      emissive: '#10b981',
      emissiveMap: sirenTex,
      emissiveIntensity: 0.28,
      transparent: true,
      alphaTest: 0.1,
      roughness: 0.26
    });
    const sirenDisc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), sirenMat);
    sirenDisc.rotation.set(0, Math.PI, 0);
    sirenDisc.position.set(51.98, floorY + 2.12, 21.62);
    addSmart(sirenDisc);

    // C. Warm Inviting Starbucks Café Interior + Illuminated Glass Pastry Display Case!
    const sbIntTex = createStarbucksInteriorTexture(THREE);
    const sbIntMat = new THREE.MeshStandardMaterial({
      map: sbIntTex,
      emissive: '#ffd28a',
      emissiveMap: sbIntTex,
      emissiveIntensity: 0.42,
      roughness: 0.50
    });
    const sbBackWall = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.90), sbIntMat);
    sbBackWall.rotation.set(0, Math.PI, 0);
    sbBackWall.position.set(54.55, floorY + 1.45, 23.65);
    addSmart(sbBackWall);

    // Glowing glass pastry case inside left of opening (visible right past concrete pier in photo!)
    const pastryBase = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.92, 0.68), darkWalnutMat);
    pastryBase.position.set(55.65, floorY + 0.46, 22.65);
    const pastryGlow = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.56, 0.60), backlitAmberSoffitMat);
    pastryGlow.position.set(55.65, floorY + 1.22, 22.65);
    const pastryCap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.05, 0.70), espressoTimberMat);
    pastryCap.position.set(55.65, floorY + 1.52, 22.65);
    addSmart(pastryBase);
    addSmart(pastryGlow);
    addSmart(pastryCap);

    // D. Iconic Warm-Oak Wooden A-Frame Chalkboard Easel standing cleanly outside Starbucks!
    const afX = 55.25;
    const afZ = 21.12;
    const afGroup = new THREE.Group();
    afGroup.position.set(afX, floorY, afZ);
    afGroup.rotation.set(0, -0.32, 0);

    const afTex = createStarbucksAFrameTexture(THREE);
    const afFaceMat = new THREE.MeshStandardMaterial({
      map: afTex,
      emissive: '#fff4d6',
      emissiveMap: afTex,
      emissiveIntensity: 0.14,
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
    group.add(afGroup);
    addAoShadow(afX, afZ, 0.92, 0.72, -0.32);

    // E. Warm sunlit distant boutique framing past Starbucks (Shake Shack & Pandora warm glow!)
    const distFascia = new THREE.Mesh(new THREE.BoxGeometry(11.6, 1.24, 0.86), satinWhiteMat);
    distFascia.position.set(45.5, floorY + 4.35, 22.42);
    const distGlowStrip = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.08, 0.12), warmCoveLedMat);
    distGlowStrip.position.set(45.5, floorY + 3.70, 21.98);
    addSmart(distFascia, true);
    addSmart(distGlowStrip, true);
  }

  // ============================================================================
  // 6. RIGHT-PERIMETER HIGHSTREET 1F COHESION, BOGUS SIGN MASK & GROUNDED PROPS
  //    - Curved sunlit travertine & glass gallery screen strictly masking legacy
  //      bogus yellow-bordered Nando's sign (53.2, 15.4, 7.6) & raw Rainforest cutout!
  //    - Sleek champagne-taupe wrap on oversized fluted hs-col (70.2, 12..17, 6.8)
  //    - Sculpted curved walnut concourse bench & broadleaf planter island masking red kiosk pole
  // ============================================================================
  {
    // A. Curved Right-Perimeter Highstreet Gallery Arcade (rx=19.8, rz=14.0 around (38, 0), ang=0.18..1.20)
    //    Verified in 3D ray projection: sits strictly in front of ALL 4 corners of bogus Nando's sign (53.2, 15.4, 7.6)!
    const galTex = createRightGalleryTexture(THREE);
    const galMat = new THREE.MeshStandardMaterial({
      map: galTex,
      emissive: '#fff6e4',
      emissiveMap: galTex,
      emissiveIntensity: 0.24,
      roughness: 0.40,
      metalness: 0.08
    });

    const segs = 12;
    const aStart = 0.16;
    const aEnd = 1.24;
    const rx = 19.85;
    const rz = 14.05;
    const wallH = 5.00;

    const pos = [];
    const norm = [];
    const uv = [];
    const idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = aStart + t * (aEnd - aStart);
      const px = 38.0 + Math.cos(a) * rx;
      const pz = Math.sin(a) * rz;
      // Outward normal facing Highstreet concourse (+X, +Z)
      const nx = Math.cos(a) / rx;
      const nz = Math.sin(a) / rz;
      const nl = Math.hypot(nx, nz) || 1;
      pos.push(px, floorY, pz);
      pos.push(px, floorY + wallH, pz);
      norm.push(nx / nl, 0, nz / nl, nx / nl, 0, nz / nl);
      uv.push(t, 0, t, 1);
      if (i < segs) {
        const b = i * 2;
        idx.push(b, b + 1, b + 2);
        idx.push(b + 1, b + 3, b + 2);
      }
    }
    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    arcGeo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    arcGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    arcGeo.setIndex(idx);
    const arcWall = new THREE.Mesh(arcGeo, galMat);
    addSmart(arcWall, true);

    // Sculpted travertine pilasters & subtle warm sconce uplights pacing the curved right arcade
    const pilGeo = new THREE.BoxGeometry(0.46, wallH, 0.36);
    for (let i = 0; i <= 4; i++) {
      const a = aStart + (i / 4) * (aEnd - aStart);
      const px = 38.0 + Math.cos(a) * (rx + 0.08);
      const pz = Math.sin(a) * (rz + 0.08);
      const pil = new THREE.Mesh(pilGeo, travertineColMat);
      pil.position.set(px, floorY + wallH * 0.5, pz);
      pil.rotation.set(0, -a + Math.PI * 0.5, 0);
      addSmart(pil, true);
      addAoShadow(px, pz, 0.92, 0.92);
    }

    // B. Sleek Architectural Wrap on Oversized Fluted hs-col at (70.2, y, 6.8)
    //    Radius 0.61 cleanly encases legacy r=0.48 shaft + r=0.595 bulbous capital & bronze collar!
    const colX = 70.2;
    const colZ = 6.8;
    const colWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 4.98, 16), champagneTaupeMat);
    colWrap.position.set(colX, floorY + 2.49, colZ);
    addSmart(colWrap);

    // 3 Slim recessed brushed-slate architectural reveal rings + honed charcoal-granite plinth
    const ringGeo = new THREE.CylinderGeometry(0.628, 0.628, 0.055, 16);
    for (const ry of [1.25, 2.55, 3.85]) {
      const rRing = new THREE.Mesh(ringGeo, slateBulkheadMat);
      rRing.position.set(colX, floorY + ry, colZ);
      addSmart(rRing);
    }
    const colPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.66, 0.28, 16), charcoalStoneMat);
    colPlinth.position.set(colX, floorY + 0.14, colZ);
    const colTopTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.62, 0.16, 16), slateBulkheadMat);
    colTopTrim.position.set(colX, floorY + 4.92, colZ);
    addSmart(colPlinth);
    addSmart(colTopTrim, true);
    addAoShadow(colX, colZ, 1.85, 1.85);

    // C. Curated Highstreet 1F Right-Side Curved Seating & Botanical Planter Island (x=60.5..68.8, z=6.2..7.6)
    //    Grounds the right perimeter & softly frames past hs-col without blocking walkable concourse!
    const islandSpots = [
      { x: 66.2, z: 6.45, rotY: 0.12 },
      { x: 61.8, z: 7.05, rotY: 0.22 }
    ];
    const leafGeo = new THREE.PlaneGeometry(0.30, 0.64);
    const stemGeo = new THREE.CylinderGeometry(0.025, 0.036, 0.72, 6);
    const soilGeo = new THREE.BoxGeometry(1.18, 0.06, 0.78);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#2b221a', roughness: 0.92 });

    for (const sp of islandSpots) {
      const ig = new THREE.Group();
      ig.position.set(sp.x, floorY, sp.z);
      ig.rotation.set(0, sp.rotY, 0);

      // Travertine base + slatted warm-walnut bench + integrated square botanical planter
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.40, 0.44, 0.94), travertineColMat);
      base.position.set(0, 0.22, 0);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.07, 0.98), warmOakMat);
      seat.position.set(-0.62, 0.47, 0);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(3.44, 0.04, 0.98), champagneGoldMat);
      trim.position.set(0, 0.06, 0);

      const pot = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.66, 0.94), travertineColMat);
      pot.position.set(1.06, 0.33, 0);
      const soil = new THREE.Mesh(soilGeo, soilMat);
      soil.position.set(1.06, 0.64, 0);
      ig.add(base, seat, trim, pot, soil);

      // Sculpted organic indoor ficus / tropical broadleaf foliage cluster
      for (const sx of [0.80, 1.32]) {
        const stem = new THREE.Mesh(stemGeo, darkWalnutMat);
        stem.position.set(sx, 0.98, 0);
        ig.add(stem);
        for (let b = 0; b < 7; b++) {
          const ang = (b / 7) * Math.PI * 2 + sx;
          const lf = new THREE.Mesh(leafGeo, b % 2 === 0 ? foliageDeepMat : foliageFreshMat);
          lf.position.set(sx + Math.cos(ang) * 0.20, 1.24 + (b % 3) * 0.14, Math.sin(ang) * 0.18);
          lf.rotation.set(0.42, ang, 0.14);
          ig.add(lf);
        }
      }

      group.add(ig);
      addAoShadow(sp.x, sp.z, 3.85, 1.48, sp.rotY);
    }

    // Slim frosted architectural balustrade screen directly behind hs-col (x=67.6..70.0, z=5.8)
    // Softly masks stray red k-havaianas pole at far right edge!
    const rightScreenFrame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.35, 0.14), travertineColMat);
    rightScreenFrame.position.set(67.8, floorY + 1.18, 5.25);
    rightScreenFrame.rotation.set(0, 0.35, 0);
    const rightScreenAccent = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.85, 0.16), galMat);
    rightScreenAccent.position.set(67.8, floorY + 1.22, 5.25);
    rightScreenAccent.rotation.set(0, 0.35, 0);
    addSmart(rightScreenFrame);
    addSmart(rightScreenAccent);
    addAoShadow(67.8, 5.25, 3.55, 0.65, 0.35);
  }

  return {
    group,
    onFloorChange(fIdx) {
      upperWestGroup.visible = Math.abs(fIdx - 2) <= 1;
      aoShadowGroup.visible = fIdx === 2;
    }
  };
}
