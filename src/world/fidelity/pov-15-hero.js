// ============================================================================
// FIDELITY WORLD 3D HERO MODULE — POV-15: 1F OLD WING HOOGA & CHROME COLUMN
// Locked camera: { floor: 2, x: -116.8, z: 9.4, yaw: -2.935, pitch: 0.04 }
// Photo-matched to 1 Utama Old Wing 1F walkthrough (turn_238_03297s.jpg):
//   1. Foreground-left mirror-brushed stainless chrome structural column w/
//      curved glossy white lower wrap, exposed chrome side reveals, stainless
//      base plinth & true 3D glowing recessed circular white ceiling halo well.
//   2. Smooth warm-white gallery plaster soffit w/ crisp recessed round LED
//      pot lights, left corridor cool-white light trough, continuous white
//      aluminum egg-crate storefront grille & warm linear fascia LED cove.
//   3. Full unobstructed open 'H O O G A' storefront (right 60% of frame) w/
//      warm horizontal dark-walnut timber cladding, wide-spaced glowing 3D
//      extruded white 'H O O G A' channel letters & feathery dried greenery frieze.
//   4. Deep curated Scandinavian hygge showroom vignette: right-side matte-black
//      steel four-poster bed dressed in soft lavender-grey linens + bedside stool
//      + leaning easel mirror; left-center sculptural draped cream linen canopy
//      display table + bouclé ottoman + house-frame display rack; rear dark
//      backlit ceramic/diffuser shelves + glowing warm-white cursive neon quote
//      'Finding Hooga Every Day, Every Moment'.
//   5. Left-background Old Wing corridor vista: dark-maroon 'Level 1' hanging
//      wayfinding sign, brushed-chrome square corridor pier, warm promo stand &
//      glazed Old Wing escalator bank w/ sweeping curved metallic underside soffit.
// ============================================================================

export const externalShowcaseLots = ['F140B'];

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, isColor = true } = {}) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 215, 208, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    if (isColor && THREE.SRGBColorSpace) fallback.colorSpace = THREE.SRGBColorSpace;
    fallback.needsUpdate = true;
    return fallback;
  }
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (isColor && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// Procedural AAA Textures (512x512 – 1024x512, photorealistic shading & type)
// ----------------------------------------------------------------------------
function createBrushedChromeTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Rich architectural brushed stainless reflection bands (dark warm storefront
    // reflections alternating with bright specular corridor light streaks!)
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#5a5550');
    grad.addColorStop(0.12, '#8b8782');
    grad.addColorStop(0.22, '#f1f3f5');
    grad.addColorStop(0.29, '#c7c5c0');
    grad.addColorStop(0.40, '#4e4842');
    grad.addColorStop(0.50, '#6a655e');
    grad.addColorStop(0.58, '#e6e8ec');
    grad.addColorStop(0.65, '#9d9a94');
    grad.addColorStop(0.76, '#48413a');
    grad.addColorStop(0.86, '#7b746c');
    grad.addColorStop(0.94, '#dcdad4');
    grad.addColorStop(1.00, '#5a5550');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Subtle vertical light falloff (brighter near circular ceiling halo, darker mid-band)
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(235, 245, 255, 0.36)');
    vGrad.addColorStop(0.16, 'rgba(220, 226, 232, 0.08)');
    vGrad.addColorStop(0.50, 'rgba(30, 24, 18, 0.14)');
    vGrad.addColorStop(0.88, 'rgba(210, 200, 184, 0.12)');
    vGrad.addColorStop(1.00, 'rgba(28, 26, 24, 0.28)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    // Fine horizontal brushed-steel micro-striations
    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + ((y * 37) % 11) * 0.004;
      g.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${a.toFixed(3)})` : `rgba(20,22,26,${a.toFixed(3)})`;
      g.fillRect(0, y, w, 1);
    }
  });
}

function createHaloWellTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    const rad = g.createRadialGradient(cx, cy, w * 0.14, cx, cy, w * 0.50);
    rad.addColorStop(0.00, '#ffffff');
    rad.addColorStop(0.32, '#f2f8ff');
    rad.addColorStop(0.62, '#dcecf9');
    rad.addColorStop(0.88, '#c6dff2');
    rad.addColorStop(1.00, '#9db9cf');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createPlasterCeilTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#ddd6ca');
    grad.addColorStop(0.5, '#e6e0d6');
    grad.addColorStop(1.0, '#d8d1c5');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // Ultra-subtle warm plaster mineral stipple (never grid lines or 2x2 quads)
    for (let i = 0; i < 2400; i++) {
      const x = (i * 197) % w;
      const y = (i * 353 + Math.floor(i / 50) * 19) % h;
      g.fillStyle = i % 2 === 0 ? 'rgba(255,252,246,0.08)' : 'rgba(130,120,108,0.06)';
      g.fillRect(x, y, 2, 2);
    }
  }, { repeatX: 3, repeatY: 2 });
}

function createEggCrateTex(THREE) {
  return makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    // Deep plenum cavity base
    g.fillStyle = '#363534';
    g.fillRect(0, 0, w, h);
    const cell = 16;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        // Shaded inner louver cell wall gradient
        const cg = g.createLinearGradient(x, y, x + cell, y + cell);
        cg.addColorStop(0.0, '#2a2a2a');
        cg.addColorStop(0.55, '#555350');
        cg.addColorStop(1.0, '#8d8b86');
        g.fillStyle = cg;
        g.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }
    // Crisp satin-white extruded aluminum grid bars
    g.fillStyle = '#f2efe9';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 3, h);
    for (let y = 0; y < h; y += cell) g.fillRect(0, y, w, 3);
    // Subtle specular bar edge highlight
    g.fillStyle = '#ffffff';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 1, h);
    // Anodized perimeter frame rails
    g.fillStyle = '#c8c5be';
    g.fillRect(0, 0, w, 5);
    g.fillRect(0, h - 5, w, 5);
  }, { repeatX: 7, repeatY: 1 });
}

function createWalnutFasciaTex(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
    // Rich dark-walnut horizontal timber cladding with warm top-cove specular falloff
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.00, '#5a3f2b');
    base.addColorStop(0.14, '#3e2a1c');
    base.addColorStop(0.50, '#2f1f14');
    base.addColorStop(0.85, '#24170f');
    base.addColorStop(1.00, '#1a100a');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // 5 Horizontal tongue-and-groove architectural timber planks
    const plankCount = 5;
    const ph = h / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const y0 = Math.round(p * ph);
      const toneShift = (p % 2 === 0 ? 1 : -1) * 8;
      g.fillStyle = toneShift > 0 ? 'rgba(138, 98, 66, 0.14)' : 'rgba(14, 8, 4, 0.16)';
      g.fillRect(0, y0, w, ph);

      // Organic horizontal wood grain striations
      for (let s = 0; s < 22; s++) {
        const sy = y0 + 2 + ((s * 17 + p * 7) % Math.max(4, Math.floor(ph - 4)));
        const sx = ((s * 131 + p * 89) % w);
        const sw = 180 + ((s * 97) % 420);
        g.fillStyle = s % 3 === 0 ? 'rgba(176, 128, 86, 0.10)' : 'rgba(12, 7, 3, 0.18)';
        g.fillRect(sx, sy, sw, 1.5);
        if (sx + sw > w) g.fillRect(0, sy, sx + sw - w, 1.5);
      }

      // Crisp horizontal tongue-and-groove shadow reveal seam
      g.fillStyle = 'rgba(8, 4, 2, 0.65)';
      g.fillRect(0, y0, w, 2.5);
      g.fillStyle = 'rgba(190, 146, 102, 0.16)';
      g.fillRect(0, y0 + 2.5, w, 1.2);
    }

    // Subtle vertical panel architectural joinery seams
    for (let x = 256; x < w; x += 256) {
      g.fillStyle = 'rgba(8, 4, 2, 0.32)';
      g.fillRect(x, 0, 2, h);
    }

    // Soft warm-white specular light sheen across upper walnut fascia from recessed LED cove above
    const coveSheen = g.createLinearGradient(0, 0, 0, h * 0.32);
    coveSheen.addColorStop(0.0, 'rgba(255, 240, 208, 0.24)');
    coveSheen.addColorStop(1.0, 'rgba(255, 240, 208, 0.0)');
    g.fillStyle = coveSheen;
    g.fillRect(0, 0, w, h * 0.32);
  });
}

function createNeonQuoteTex(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const phrase = 'Finding Hooga Every Day, Every Moment';
    const font = 'italic 600 50px "Brush Script MT", "Segoe Script", "Cormorant Garamond", Georgia, serif';
    g.font = font;

    // Pass 1: Wide warm-amber neon wall halo
    g.save();
    g.shadowColor = 'rgba(255, 214, 138, 0.95)';
    g.shadowBlur = 28;
    g.fillStyle = 'rgba(255, 232, 178, 0.72)';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 44);
    g.restore();

    // Pass 2: Medium warm-white tube glow
    g.save();
    g.shadowColor = '#fff2c2';
    g.shadowBlur = 12;
    g.strokeStyle = '#fffae8';
    g.lineWidth = 3.2;
    g.strokeText(phrase, w * 0.5, h * 0.52, w - 44);
    g.restore();

    // Pass 3: Razor-bright pure-white inner neon glass filament
    g.fillStyle = '#ffffff';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 44);
  });
}

function createBacklitShelfWallTex(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Dark charcoal architectural grid housing
    g.fillStyle = '#181615';
    g.fillRect(0, 0, w, h);

    const cols = 5;
    const rows = 4;
    const padX = 14, padY = 14;
    const cw = (w - padX * (cols + 1)) / cols;
    const ch = (h - padY * (rows + 1)) / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = padX + c * (cw + padX);
        const y0 = padY + r * (ch + padY);
        // Right bay (c===4) dimmer moody wood alcove like real photo; left 4 bays bright warm-white backlit!
        const isDim = c === 4 && r < 2;
        const bg = g.createLinearGradient(x0, y0, x0, y0 + ch);
        if (isDim) {
          bg.addColorStop(0.0, '#3a3026');
          bg.addColorStop(1.0, '#1e1914');
        } else {
          bg.addColorStop(0.0, '#fffaf0');
          bg.addColorStop(0.35, '#f6ebd8');
          bg.addColorStop(0.85, '#e8dac2');
          bg.addColorStop(1.0, '#cbbba2');
        }
        g.fillStyle = bg;
        g.fillRect(x0, y0, cw, ch);

        // Soft merchandise silhouettes & packaged boxes painted cleanly on recessed shelves
        const itemCount = 3 + ((r + c) % 2);
        const step = (cw - 20) / itemCount;
        for (let k = 0; k < itemCount; k++) {
          const ix = x0 + 10 + k * step + step * 0.14;
          const iw = step * 0.72;
          const ih = ch * (0.34 + ((r * 3 + c + k * 5) % 4) * 0.08);
          const iy = y0 + ch - ih - 4;
          const palette = ['#ede7dc', '#d5c9b8', '#b8ad9f', '#8e6b4f', '#3c342e', '#c8c2d2'];
          g.fillStyle = palette[(r * 4 + c * 2 + k) % palette.length];
          g.fillRect(ix, iy, iw, ih);
          // Tiny label band on diffuser / candle box
          g.fillStyle = 'rgba(42, 34, 28, 0.35)';
          g.fillRect(ix + iw * 0.18, iy + ih * 0.36, iw * 0.64, Math.max(3, ih * 0.16));
        }

        // Subtle warm under-shelf top LED glow strip
        if (!isDim) {
          g.fillStyle = 'rgba(255, 250, 232, 0.92)';
          g.fillRect(x0 + 4, y0, cw - 8, 5);
        }
      }
    }
  });
}

function createLavenderLinenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Soft Scandinavian lavender-grey cotton duvet (#bab2c8 -> #a098b0)
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#c8c0d5');
    grad.addColorStop(0.35, '#b6aec4');
    grad.addColorStop(0.70, '#a49cb3');
    grad.addColorStop(1.0, '#c2bad0');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Organic soft rumpled linen fold highlights & shadows
    for (let i = 0; i < 16; i++) {
      const fx = (i * 47) % w;
      const fy = (i * 83) % h;
      const r = 65 + (i % 4) * 35;
      const fg = g.createRadialGradient(fx, fy, 4, fx, fy, r);
      if (i % 2 === 0) {
        fg.addColorStop(0.0, 'rgba(242, 238, 250, 0.28)');
        fg.addColorStop(1.0, 'rgba(242, 238, 250, 0.0)');
      } else {
        fg.addColorStop(0.0, 'rgba(78, 70, 96, 0.24)');
        fg.addColorStop(1.0, 'rgba(78, 70, 96, 0.0)');
      }
      g.fillStyle = fg;
      g.fillRect(0, 0, w, h);
    }

    // Fine woven linen crosshatch
    g.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    g.fillStyle = 'rgba(60, 52, 74, 0.045)';
    for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);
  });
}

function createDrapedFabricTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#d8ceb9');
    grad.addColorStop(0.14, '#f5efe4');
    grad.addColorStop(0.28, '#cfc4ae');
    grad.addColorStop(0.44, '#faf6ee');
    grad.addColorStop(0.58, '#d4cab6');
    grad.addColorStop(0.74, '#f7f2e7');
    grad.addColorStop(0.88, '#c8bda6');
    grad.addColorStop(1.00, '#ece5d6');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Soft spotlight falloff from top canopy peak down to draped tabletop skirt
    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(255, 252, 244, 0.28)');
    vg.addColorStop(0.6, 'rgba(255, 248, 232, 0.06)');
    vg.addColorStop(1.0, 'rgba(92, 80, 64, 0.22)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    // Fine vertical pleated drapery creases
    for (let x = 0; x < w; x += 18) {
      g.fillStyle = 'rgba(96, 84, 68, 0.10)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(255, 255, 255, 0.14)';
      g.fillRect(x + 4, 0, 2, h);
    }
  });
}

function createDriedFoliageTex(THREE) {
  return makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    // Dense organic overhanging dried eucalyptus, sage fern & golden pampas frieze
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Dark recessed canopy shadow mass at very top
    const topShadow = g.createLinearGradient(0, 0, 0, h * 0.42);
    topShadow.addColorStop(0.0, 'rgba(24, 22, 16, 0.94)');
    topShadow.addColorStop(0.6, 'rgba(34, 34, 22, 0.65)');
    topShadow.addColorStop(1.0, 'rgba(34, 34, 22, 0.0)');
    g.fillStyle = topShadow;
    g.fillRect(0, 0, w, h * 0.42);

    // 180 layered hanging sprigs & organic feathery dried botanical clusters
    const leafColors = [
      '#3a4228', '#4d5434', '#636842', '#7d7850',
      '#998c62', '#b4a174', '#2e3520', '#585c39', '#c8b689'
    ];
    for (let i = 0; i < 210; i++) {
      const cx = rand() * w;
      const hangFrac = 0.12 + rand() * 0.72;
      const cy = hangFrac * h * (0.65 + 0.35 * Math.sin((cx / w) * Math.PI * 5 + i));
      const len = 18 + rand() * 38;
      const ang = Math.PI * 0.5 + (rand() - 0.5) * 1.35;
      const col = leafColors[Math.floor(rand() * leafColors.length)];

      // Stem
      g.strokeStyle = '#332d22';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(cx, Math.max(0, cy - len * 0.8));
      g.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      g.stroke();

      // Leaf/plume blades along stem
      const pairs = 4 + Math.floor(rand() * 4);
      g.fillStyle = col;
      for (let k = 0; k < pairs; k++) {
        const t = k / pairs;
        const lx = cx + Math.cos(ang) * (len * t);
        const ly = cy + Math.sin(ang) * (len * t);
        const rx = 5 + rand() * 7;
        const ry = 2.5 + rand() * 3.5;
        g.save();
        g.translate(lx, ly);
        g.rotate(ang + (k % 2 === 0 ? 0.65 : -0.65));
        g.beginPath();
        g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
    }

    // Subtle twinkling warm fairy-light sparks tucked inside the dried foliage!
    for (let s = 0; s < 22; s++) {
      const sx = 18 + rand() * (w - 36);
      const sy = 24 + rand() * (h * 0.52);
      const sg = g.createRadialGradient(sx, sy, 1, sx, sy, 9);
      sg.addColorStop(0.0, 'rgba(255, 250, 224, 0.98)');
      sg.addColorStop(0.35, 'rgba(255, 224, 152, 0.65)');
      sg.addColorStop(1.0, 'rgba(255, 210, 120, 0.0)');
      g.fillStyle = sg;
      g.beginPath();
      g.arc(sx, sy, 9, 0, Math.PI * 2);
      g.fill();
    }
  });
}

function createWarmArtWallTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const bg = g.createRadialGradient(w * 0.48, h * 0.34, 24, w * 0.48, h * 0.45, w * 0.65);
    bg.addColorStop(0.0, '#f4e6ca');
    bg.addColorStop(0.5, '#d6c19e');
    bg.addColorStop(1.0, '#8d7a62');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle Scandinavian organic overlapping cream/ochre arch relief art (visible left inside HOOGA!)
    g.fillStyle = 'rgba(248, 236, 208, 0.45)';
    g.beginPath();
    g.arc(w * 0.42, h * 0.36, 78, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(218, 192, 146, 0.52)';
    g.beginPath();
    g.arc(w * 0.56, h * 0.42, 62, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(130, 108, 78, 0.32)';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(w * 0.48, h * 0.38, 96, 0, Math.PI * 2);
    g.stroke();
  });
}

function createMaroonLevel1SignTex(THREE) {
  return makeCanvasTex(THREE, 768, 160, (g, w, h) => {
    // Authentic Old Wing burgundy-maroon directional hanging blade (turn_238_03297s.jpg)
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#781d2b');
    bg.addColorStop(0.5, '#681724');
    bg.addColorStop(1.0, '#50101a');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Slim brushed dark-silver architectural border strips top & bottom
    g.fillStyle = '#3a2228';
    g.fillRect(0, 0, w, 10);
    g.fillRect(0, h - 10, w, 10);
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.fillRect(0, 10, w, 2);

    // White minimalist pictograms & directional rows on left/center
    g.fillStyle = '#ffffff';
    g.textBaseline = 'middle';
    g.textAlign = 'left';

    // Crisp escalator / lift / restroom pictogram boxes
    const iconX = [36, 118, 200];
    for (const ix of iconX) {
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 3;
      g.strokeRect(ix, 36, 56, 56);
    }
    // Restroom icon
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(54, 52, 6, 0, Math.PI * 2); g.fill();
    g.fillRect(49, 60, 10, 22);
    g.beginPath(); g.arc(74, 52, 6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(74, 59); g.lineTo(66, 82); g.lineTo(82, 82); g.closePath(); g.fill();
    // Escalator icon
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(128, 78); g.lineTo(140, 78); g.lineTo(156, 52); g.lineTo(166, 52); g.stroke();
    // Lift icon
    g.fillStyle = '#ffffff';
    g.fillRect(216, 48, 24, 34);
    g.fillStyle = '#681724';
    g.fillRect(220, 52, 7, 26);
    g.fillRect(229, 52, 7, 26);

    // Directional text
    g.fillStyle = '#ffffff';
    g.font = '800 28px "Inter", Arial, sans-serif';
    g.fillText('←  Escalator  •  Lift  •  Centre Court', 278, 56);
    g.fillStyle = '#fde68a';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('↑  AEON  •  Old Wing  •  Promenade', 278, 106);

    // Right-hand signature Old Wing Level 1 badge (matches real photo!)
    g.fillStyle = '#430d15';
    g.fillRect(w - 118, 12, 106, h - 24);
    g.fillStyle = '#f8f4ec';
    g.fillRect(w - 110, 22, 90, 28);
    g.fillStyle = '#681724';
    g.textAlign = 'center';
    g.font = '800 19px "Inter", Arial, sans-serif';
    g.fillText('LEVEL', w - 65, 37);
    g.fillStyle = '#ffffff';
    g.font = '900 72px "Inter", Arial, sans-serif';
    g.fillText('1', w - 65, 102);
  });
}

function createPromoStandTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#facc15');
    bg.addColorStop(0.55, '#f59e0b');
    bg.addColorStop(1.0, '#dc2626');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Bold warm crimson-orange circular graphic badge matching turn_238_03297s.jpg left-corridor pop!
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(w * 0.5, h * 0.34, 82, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#dc2626';
    g.beginPath();
    g.arc(w * 0.5, h * 0.34, 62, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fef08a';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 32px "Inter", Arial, sans-serif';
    g.fillText('1 UTAMA', w * 0.5, h * 0.31);
    g.font = '800 22px "Inter", Arial, sans-serif';
    g.fillText('OLD WING', w * 0.5, h * 0.39);

    g.fillStyle = '#ffffff';
    g.font = '800 26px "Inter", Arial, sans-serif';
    g.fillText('LEVEL 1', w * 0.5, h * 0.68);
    g.font = '700 20px "Inter", Arial, sans-serif';
    g.fillText('DIRECTORY', w * 0.5, h * 0.76);
  });
}

function createFarCorridorShopTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Bright turquoise-white illuminated distant mall corridor storefront peeking past left escalator!
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#4a5562');
    bg.addColorStop(0.28, '#28313b');
    bg.addColorStop(0.30, '#e6f6fb');
    bg.addColorStop(0.75, '#c4e8f4');
    bg.addColorStop(0.82, '#8b99a3');
    bg.addColorStop(1.0, '#5a6066');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Bright backlit interior shelving panels & warm lightboxes inside distant shop
    g.fillStyle = '#ffffff';
    g.fillRect(36, 170, 180, 190);
    g.fillRect(256, 170, 210, 190);
    g.fillStyle = '#fef3c7';
    g.fillRect(46, 182, 160, 26);
    g.fillRect(266, 182, 190, 26);
    g.fillStyle = '#94a3b8';
    for (let r = 0; r < 3; r++) {
      g.fillRect(48, 232 + r * 42, 156, 8);
      g.fillRect(268, 232 + r * 42, 186, 8);
    }
    // Distant gold fascia strip hint
    g.fillStyle = '#d4af37';
    g.fillRect(0, 132, w, 18);
  });
}

function createAoShadowTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rad.addColorStop(0.00, 'rgba(18, 15, 12, 0.58)');
    rad.addColorStop(0.48, 'rgba(18, 15, 12, 0.30)');
    rad.addColorStop(0.80, 'rgba(18, 15, 12, 0.08)');
    rad.addColorStop(1.00, 'rgba(18, 15, 12, 0.00)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createShowroomFloorTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // Pale Nordic ash-limestone showroom floor catching warm interior downlights
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#ddd8d0');
    bg.addColorStop(0.5, '#e5e0d7');
    bg.addColorStop(1.0, '#d5cfc6');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(140, 132, 122, 0.24)';
    g.lineWidth = 2;
    for (let x = 0; x < w; x += 128) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let y = 0; y < h; y += 128) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  }, { repeatX: 4, repeatY: 2 });
}

// ----------------------------------------------------------------------------
// True 3D Extruded Geometric Channel Letters: H O O G A
// ----------------------------------------------------------------------------
function buildHoogaChannelLetters(THREE, faceMat, sideMat) {
  const lettersGroup = new THREE.Group();
  const h = 0.44;
  const t = 0.044; // sleek modern sans-serif stroke width matching real HOOGA
  const depth = 0.055;
  const extrudeOpts = {
    depth,
    bevelEnabled: false,
    curveSegments: 12
  };

  function addExtruded(shape, xOff) {
    const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
    const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
    mesh.position.set(xOff, -h * 0.5, 0);
    lettersGroup.add(mesh);
  }

  // 'H'
  {
    const w = 0.27;
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(t, 0); s.lineTo(t, h * 0.5 - t * 0.5);
    s.lineTo(w - t, h * 0.5 - t * 0.5); s.lineTo(w - t, 0); s.lineTo(w, 0);
    s.lineTo(w, h); s.lineTo(w - t, h); s.lineTo(w - t, h * 0.5 + t * 0.5);
    s.lineTo(t, h * 0.5 + t * 0.5); s.lineTo(t, h); s.lineTo(0, h);
    s.closePath();
    addExtruded(s, 0.0);
  }

  // 'O' builder (crisp geometric circular-oval ring matching HOOGA wordmark!)
  const makeO = (xOff) => {
    const rx = 0.175, ry = h * 0.5;
    const s = new THREE.Shape();
    s.absellipse(rx, ry, rx, ry, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(rx, ry, rx - t, ry - t, 0, Math.PI * 2, true, 0);
    s.holes.push(hole);
    addExtruded(s, xOff);
  };
  makeO(0.50);
  makeO(1.06);

  // 'G' (clean geometric open C-arc + crisp horizontal crossbar + lower stem)
  {
    const rx = 0.18, ry = h * 0.5;
    const cx = rx, cy = ry;
    const s = new THREE.Shape();
    const segs = 22;
    const aStart = 0.42; // upper-right opening
    const aEnd = Math.PI * 2 - 0.08; // lower-right horizontal bar join
    // Outer arc CCW from aStart to aEnd
    for (let i = 0; i <= segs; i++) {
      const a = aStart + (aEnd - aStart) * (i / segs);
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      if (i === 0) s.moveTo(px, py);
      else s.lineTo(px, py);
    }
    // Step up to horizontal G-bar at mid-height
    s.lineTo(cx + rx, cy + t * 0.35);
    s.lineTo(cx + 0.01, cy + t * 0.35);
    s.lineTo(cx + 0.01, cy - t * 0.65);
    s.lineTo(cx + rx - t, cy - t * 0.65);
    // Inner arc CW back to aStart
    const aInnerEnd = Math.PI * 2 - 0.24;
    for (let i = segs; i >= 0; i--) {
      const a = aStart + (aInnerEnd - aStart) * (i / segs);
      const px = cx + Math.cos(a) * (rx - t);
      const py = cy + Math.sin(a) * (ry - t);
      s.lineTo(px, py);
    }
    s.closePath();
    addExtruded(s, 1.62);
  }

  // 'A' (crisp modern pointed apex A with clean triangular cutout)
  {
    const w = 0.33;
    const midX = w * 0.5;
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(t * 1.15, 0);
    s.lineTo(t * 1.15 + 0.042, h * 0.31);
    s.lineTo(w - t * 1.15 - 0.042, h * 0.31);
    s.lineTo(w - t * 1.15, 0);
    s.lineTo(w, 0);
    s.lineTo(midX + t * 0.55, h);
    s.lineTo(midX - t * 0.55, h);
    s.closePath();
    const hole = new THREE.Path();
    hole.moveTo(midX, h - t * 1.55);
    hole.lineTo(t * 1.15 + 0.062, h * 0.41);
    hole.lineTo(w - t * 1.15 - 0.062, h * 0.41);
    hole.closePath();
    s.holes.push(hole);
    addExtruded(s, 2.20);
  }

  return lettersGroup;
}

// ============================================================================
// MAIN BUILD ENTRY POINT
// ============================================================================
export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const fy = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0; // 1F Old Wing (y = 12.0)

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ---- Shared Textures & Calibrated PBR MeshStandardMaterials ----
  const chromeTex = createBrushedChromeTex(THREE);
  const haloWellTex = createHaloWellTex(THREE);
  const plasterCeilTex = createPlasterCeilTex(THREE);
  const eggCrateTex = createEggCrateTex(THREE);
  const walnutFasciaTex = createWalnutFasciaTex(THREE);
  const neonQuoteTex = createNeonQuoteTex(THREE);
  const backlitShelvesTex = createBacklitShelfWallTex(THREE);
  const lavenderLinenTex = createLavenderLinenTex(THREE);
  const drapedFabricTex = createDrapedFabricTex(THREE);
  const driedFoliageTex = createDriedFoliageTex(THREE);
  const warmArtWallTex = createWarmArtWallTex(THREE);
  const maroonSignTex = createMaroonLevel1SignTex(THREE);
  const promoStandTex = createPromoStandTex(THREE);
  const farShopTex = createFarCorridorShopTex(THREE);
  const aoShadowTex = createAoShadowTex(THREE);
  const showroomFloorTex = createShowroomFloorTex(THREE);

  const brushedChromeMat = new THREE.MeshStandardMaterial({
    map: chromeTex,
    color: '#eef1f6',
    roughness: 0.16,
    metalness: 0.88,
    envMapIntensity: 1.35
  });
  const satinChromeMat = new THREE.MeshStandardMaterial({
    color: '#cfd5de',
    roughness: 0.24,
    metalness: 0.84,
    envMapIntensity: 1.15
  });
  const glossWhiteSleeveMat = new THREE.MeshStandardMaterial({
    color: '#f5f4f0',
    roughness: 0.18,
    metalness: 0.04,
    envMapIntensity: 0.85
  });
  const plasterCeilMat = new THREE.MeshStandardMaterial({
    map: plasterCeilTex,
    color: '#f2ede4',
    roughness: 0.82,
    metalness: 0.02
  });
  const haloGlowMat = new THREE.MeshStandardMaterial({
    map: haloWellTex,
    color: '#eef7ff',
    emissive: '#d8eeff',
    emissiveMap: haloWellTex,
    emissiveIntensity: 1.38,
    roughness: 0.32,
    metalness: 0.02
  });
  const coolCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#f5fbff',
    emissive: '#e2f2ff',
    emissiveIntensity: 1.48,
    roughness: 0.22
  });
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fff9eb',
    emissive: '#ffefc4',
    emissiveIntensity: 1.55,
    roughness: 0.22
  });
  const potLightLensMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff7e0',
    emissiveIntensity: 1.65,
    roughness: 0.15
  });
  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: eggCrateTex,
    color: '#f6f4ef',
    roughness: 0.36,
    metalness: 0.26
  });
  const walnutFasciaMat = new THREE.MeshStandardMaterial({
    map: walnutFasciaTex,
    color: '#ffffff',
    roughness: 0.34,
    metalness: 0.08
  });
  const hoogaLetterFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffdf7',
    emissiveIntensity: 1.58,
    roughness: 0.18,
    metalness: 0.04
  });
  const hoogaLetterSideMat = new THREE.MeshStandardMaterial({
    color: '#e5e2dc',
    roughness: 0.32,
    metalness: 0.20
  });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({
    color: '#191a1d',
    roughness: 0.36,
    metalness: 0.72
  });
  const darkCharcoalWallMat = new THREE.MeshStandardMaterial({
    color: '#1f1c19',
    roughness: 0.78,
    metalness: 0.04
  });
  const darkThresholdMat = new THREE.MeshStandardMaterial({
    color: '#34271e',
    roughness: 0.34,
    metalness: 0.08
  });
  const showroomFloorMat = new THREE.MeshStandardMaterial({
    map: showroomFloorTex,
    color: '#ebe6de',
    roughness: 0.48,
    metalness: 0.04
  });
  const lavenderLinenMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#d8d2e6',
    roughness: 0.84,
    metalness: 0.02
  });
  const paleLilacThrowMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#ebe6f5',
    roughness: 0.86,
    metalness: 0.02
  });
  const creamPillowMat = new THREE.MeshStandardMaterial({
    color: '#f3eee6',
    roughness: 0.82,
    metalness: 0.02
  });
  const heatherGreyPillowMat = new THREE.MeshStandardMaterial({
    color: '#8f8a99',
    roughness: 0.85,
    metalness: 0.02
  });
  const drapedFabricMat = new THREE.MeshStandardMaterial({
    map: drapedFabricTex,
    color: '#fbf7ef',
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const warmOakMat = new THREE.MeshStandardMaterial({
    color: '#a88358',
    roughness: 0.52,
    metalness: 0.05
  });
  const champagneBrassMat = new THREE.MeshStandardMaterial({
    color: '#c9b07e',
    roughness: 0.28,
    metalness: 0.78
  });
  const ceramicWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2ede5',
    roughness: 0.32,
    metalness: 0.06
  });
  const amberGlassMat = new THREE.MeshStandardMaterial({
    color: '#7c4720',
    roughness: 0.22,
    metalness: 0.14
  });
  const sageBoxMat = new THREE.MeshStandardMaterial({
    color: '#8e9682',
    roughness: 0.68,
    metalness: 0.04
  });
  const terracottaPotMat = new THREE.MeshStandardMaterial({
    color: '#a37152',
    roughness: 0.62,
    metalness: 0.04
  });
  const neonQuoteMat = new THREE.MeshStandardMaterial({
    map: neonQuoteTex,
    emissive: '#fff4d4',
    emissiveMap: neonQuoteTex,
    emissiveIntensity: 1.65,
    roughness: 0.20,
    transparent: true,
    depthWrite: false
  });
  const backlitShelvesMat = new THREE.MeshStandardMaterial({
    map: backlitShelvesTex,
    emissive: '#ffefd0',
    emissiveMap: backlitShelvesTex,
    emissiveIntensity: 0.82,
    roughness: 0.42
  });
  const driedFoliageMat = new THREE.MeshStandardMaterial({
    map: driedFoliageTex,
    color: '#d8d2bc',
    roughness: 0.84,
    metalness: 0.02,
    transparent: true,
    alphaTest: 0.24,
    side: THREE.DoubleSide
  });
  const warmArtWallMat = new THREE.MeshStandardMaterial({
    map: warmArtWallTex,
    emissive: '#f5dfb8',
    emissiveMap: warmArtWallTex,
    emissiveIntensity: 0.28,
    roughness: 0.72
  });
  const maroonSignFaceMat = new THREE.MeshStandardMaterial({
    map: maroonSignTex,
    emissive: '#ffdede',
    emissiveMap: maroonSignTex,
    emissiveIntensity: 0.48,
    roughness: 0.30
  });
  const maroonHousingMat = new THREE.MeshStandardMaterial({
    color: '#4f121d',
    roughness: 0.38,
    metalness: 0.35
  });
  const promoStandMat = new THREE.MeshStandardMaterial({
    map: promoStandTex,
    emissive: '#ffefc2',
    emissiveMap: promoStandTex,
    emissiveIntensity: 0.42,
    roughness: 0.36
  });
  const farShopMat = new THREE.MeshStandardMaterial({
    map: farShopTex,
    emissive: '#d8f1fa',
    emissiveMap: farShopTex,
    emissiveIntensity: 0.65,
    roughness: 0.45
  });
  const escGlassMat = new THREE.MeshStandardMaterial({
    color: '#c8d6dc',
    roughness: 0.14,
    metalness: 0.18,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const escTreadMat = new THREE.MeshStandardMaterial({
    color: '#2c2f34',
    roughness: 0.56,
    metalness: 0.48
  });
  const escYellowCombMat = new THREE.MeshStandardMaterial({
    color: '#eab308',
    roughness: 0.42,
    metalness: 0.12
  });
  const redFloorDecalMat = new THREE.MeshStandardMaterial({
    color: '#b91c1c',
    roughness: 0.45,
    metalness: 0.05
  });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    depthWrite: false
  });

  // ==========================================================================
  // 1. FOREGROUND-LEFT HERO BRUSHED-CHROME STRUCTURAL COLUMN
  //    (colX = -115.10, colZ = 12.50, r = 0.65 -> sx = 26.7%..44.9%,
  //     100% occludes legacy (-113.8, 14.2) col, base plinth at bottom edge,
  //     curved glossy white lower wrap w/ exposed chrome side reveals &
  //     true 3D glowing recessed circular white ceiling halo well!)
  // ==========================================================================
  const colX = -115.10;
  const colZ = 12.50;
  const colR = 0.65;
  const ceilH = 3.96; // fy + 3.96 = 15.96m (authentic Old Wing 1F headroom!)
  const haloR = 1.36;
  const camX = -116.8, camZ = 9.4;
  const thetaToCam = Math.atan2(camX - colX, camZ - colZ); // faces camera directly

  {
    // Main mirror-brushed stainless chrome structural drum (floor to inside halo recess)
    const drumGeo = new THREE.CylinderGeometry(colR, colR, ceilH + 0.34, 28, 1, true);
    const drum = addMesh(drumGeo, brushedChromeMat, colX, fy + (ceilH + 0.34) * 0.5, colZ);
    drum.rotation.y = thetaToCam - Math.PI * 0.35;

    // Stainless base kick-plinth + recessed floor shadow reveal
    addMesh(new THREE.CylinderGeometry(colR + 0.018, colR + 0.024, 0.16, 28), satinChromeMat, colX, fy + 0.08, colZ);
    addMesh(new THREE.CylinderGeometry(colR + 0.028, colR + 0.028, 0.018, 28), matteBlackSteelMat, colX, fy + 0.024, colZ);

    // Curved glossy pure-white lower architectural wrap covering the front ~102° arc
    // so authentic exposed brushed-chrome vertical margins gleam on BOTH left & right edges!
    const sleeveH = 2.46;
    const sleeveY = fy + 0.16 + sleeveH * 0.5;
    const arcLen = 1.78; // ~102 deg centered on camera -> leaves ~11% chrome strips on both flanks
    const arcStart = thetaToCam - arcLen * 0.5;
    const sleeveGeo = new THREE.CylinderGeometry(colR + 0.016, colR + 0.016, sleeveH, 22, 1, true, arcStart, arcLen);
    addMesh(sleeveGeo, glossWhiteSleeveMat, colX, sleeveY, colZ);

    // Subtle matte-white sleeve vertical edge returns & crisp top/bottom horizontal trim reveals
    for (const edgeAng of [arcStart, arcStart + arcLen]) {
      const ex = colX + Math.sin(edgeAng) * (colR + 0.008);
      const ez = colZ + Math.cos(edgeAng) * (colR + 0.008);
      addMesh(new THREE.BoxGeometry(0.022, sleeveH, 0.022), glossWhiteSleeveMat, ex, sleeveY, ez, 0, edgeAng, 0);
    }
    const topLipGeo = new THREE.TorusGeometry(colR + 0.012, 0.010, 6, 28);
    addMesh(topLipGeo, satinChromeMat, colX, fy + 0.16 + sleeveH, colZ, Math.PI / 2, 0, 0);
    addMesh(topLipGeo, satinChromeMat, colX, fy + 0.16, colZ, Math.PI / 2, 0, 0);

    // Tiny realistic white recessed electrical outlet plate on lower-right chrome flank (matches photo!)
    const outAng = arcStart - 0.14;
    const ox = colX + Math.sin(outAng) * (colR + 0.006);
    const oz = colZ + Math.cos(outAng) * (colR + 0.006);
    addMesh(new THREE.BoxGeometry(0.085, 0.085, 0.012), glossWhiteSleeveMat, ox, fy + 0.34, oz, 0, outAng, 0);

    // Soft grounded AO contact shadow ring at column floor base (y = fy + 0.027, above Reflector!)
    addMesh(new THREE.PlaneGeometry(colR * 3.1, colR * 3.1), aoShadowMat, colX, fy + 0.027, colZ, -Math.PI / 2, 0, 0);

    // ---- TRUE 3D GLOWING RECESSED CIRCULAR CEILING HALO WELL ----
    const recessH = 0.28;
    // Recessed circular luminous ceiling cap (facing down -Y at y = fy + ceilH + recessH)
    const haloDiscGeo = new THREE.RingGeometry(colR * 0.96, haloR + 0.03, 32);
    addMesh(haloDiscGeo, haloGlowMat, colX, fy + ceilH + recessH, colZ, Math.PI / 2, 0, 0);

    // Recessed vertical circular plaster drum wall facing inward (BackSide) glowing softly
    const wellWallMat = new THREE.MeshStandardMaterial({
      color: '#f2f7fc',
      emissive: '#cce5fa',
      emissiveIntensity: 0.72,
      roughness: 0.45,
      side: THREE.BackSide
    });
    const wellWallGeo = new THREE.CylinderGeometry(haloR, haloR, recessH + 0.02, 32, 1, true);
    addMesh(wellWallGeo, wellWallMat, colX, fy + ceilH + recessH * 0.5, colZ);

    // Crisp matte-white inner soffit rim ring & luminous hidden cove LED band hugging column top!
    addMesh(new THREE.TorusGeometry(haloR, 0.028, 6, 32), plasterCeilMat, colX, fy + ceilH, colZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.TorusGeometry(colR + 0.06, 0.042, 6, 28), coolCoveLedMat, colX, fy + ceilH + recessH - 0.03, colZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. SMOOTH WARM-WHITE GALLERY PLASTER CEILING w/ TRUE CIRCULAR CUTOUT,
  //    RECESSED ROUND LED POT LIGHTS, SPRINKLERS & LEFT CORRIDOR COVE TROUGH
  // ==========================================================================
  {
    // Build ceiling deck in XZ using Shape + circular Path hole around (colX, colZ)
    // With rotation.x = +Math.PI/2: local (sx, sy, 0) -> world (sx, ceilY, sy) & normal (0, 0, +1) -> (0, -1, 0)!
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(-125.0, 9.0);
    ceilShape.lineTo(-98.0, 9.0);
    ceilShape.lineTo(-98.0, 21.8);
    ceilShape.lineTo(-125.0, 21.8);
    ceilShape.closePath();

    const haloHole = new THREE.Path();
    haloHole.absarc(colX, colZ, haloR, 0, Math.PI * 2, true);
    ceilShape.holes.push(haloHole);

    const ceilGeo = new THREE.ShapeGeometry(ceilShape, 36);
    addMesh(ceilGeo, plasterCeilMat, 0, fy + ceilH, 0, Math.PI / 2, 0, 0);

    // Crisp 3D recessed circular LED pot downlights (recessed trim ring + glowing optical lens)
    const potBezelGeo = new THREE.TorusGeometry(0.115, 0.018, 6, 20);
    const potLensGeo = new THREE.CircleGeometry(0.105, 18);
    const potCoords = [
      [-112.4, 12.6], // Foreground-left pot light (sx ~ 10.5%, sy ~ 11%)
      [-117.0, 13.4], // Foreground-right pot light beside halo (sx ~ 64%, sy ~ 4%)
      [-108.5, 15.8], // Mid-left corridor pot light above maroon sign
      [-105.2, 16.2], // Far-left corridor pot light
      [-111.5, 16.0], // Corridor pot light right of sign
      [-102.5, 17.5], // Deep left corridor pot light
      [-107.2, 18.8]  // Above escalator landing
    ];
    for (const [px, pz] of potCoords) {
      addMesh(potBezelGeo, satinChromeMat, px, fy + ceilH - 0.008, pz, Math.PI / 2, 0, 0);
      addMesh(potLensGeo, potLightLensMat, px, fy + ceilH - 0.012, pz, Math.PI / 2, 0, 0);
    }

    // Tiny realistic ceiling fire sprinkler escutcheons (matches turn_238_03297s.jpg!)
    const sprGeo = new THREE.CylinderGeometry(0.024, 0.016, 0.045, 8);
    for (const [sx, sz] of [[-112.0, 12.3], [-118.2, 13.3]]) {
      addMesh(sprGeo, matteBlackSteelMat, sx, fy + ceilH - 0.022, sz);
    }

    // Left corridor recessed cool-white linear ceiling light trough (sx = 0%..28%, sy = 21%..26%!)
    const coveLen = 10.2;
    const coveX = -109.2;
    const coveZ = 14.45;
    addMesh(new THREE.BoxGeometry(coveLen, 0.10, 0.42), plasterCeilMat, coveX, fy + ceilH - 0.05, coveZ - 0.24);
    addMesh(new THREE.BoxGeometry(coveLen, 0.10, 0.42), plasterCeilMat, coveX, fy + ceilH - 0.05, coveZ + 0.24);
    addMesh(new THREE.PlaneGeometry(coveLen, 0.26), coolCoveLedMat, coveX, fy + ceilH - 0.015, coveZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 3. FULL UNOBSTRUCTED OPEN 'H O O G A' STOREFRONT & DEEP HYGGE SHOWROOM
  //    Local hoogaGroup coordinates:
  //      Origin = pLeft (-113.75, fy, 17.05) behind hero column right edge
  //      +X = left -> right across storefront (u = 0 .. 8.96m)
  //      +Y = up (0 .. 3.96m)
  //      +Z = outward toward camera (0 = threshold, -3.7 = rear shelving wall)
  // ==========================================================================
  const pLeft = { x: -113.75, z: 17.05 };
  const pRight = { x: -121.85, z: 13.22 };
  const spanX = pRight.x - pLeft.x;
  const spanZ = pRight.z - pLeft.z;
  const spanLen = Math.hypot(spanX, spanZ); // 8.96m
  const ux = spanX / spanLen;
  const uz = spanZ / spanLen;
  const hoogaRotY = Math.atan2(-uz, ux); // aligns local +X to (ux, uz) & local +Z toward camera!

  const hoogaG = new THREE.Group();
  hoogaG.position.set(pLeft.x, fy, pLeft.z);
  hoogaG.rotation.set(0, hoogaRotY, 0);
  group.add(hoogaG);

  const roomDepth = 4.25;
  const fasciaBot = 2.94;
  const fasciaTop = 3.74;
  const fasciaH = fasciaTop - fasciaBot;

  // --- 3A. Continuous White Aluminum Egg-Crate Soffit Grille + Warm Recessed Fascia LED Strip ---
  {
    const grilleD = 0.62;
    const grilleBox = addMesh(
      new THREE.BoxGeometry(spanLen + 0.8, 0.04, grilleD),
      eggCrateMat,
      spanLen * 0.5,
      ceilH - 0.025,
      0.42,
      0, 0, 0,
      hoogaG
    );
    void grilleBox;

    // Slim anodized aluminum outer edge rail framing the egg-crate grille
    addMesh(new THREE.BoxGeometry(spanLen + 0.8, 0.045, 0.035), satinChromeMat, spanLen * 0.5, ceilH - 0.025, 0.74, 0, 0, 0, hoogaG);

    // Warm recessed linear fascia LED cove channel running continuously beneath egg-crate grille!
    addMesh(new THREE.BoxGeometry(spanLen + 0.6, 0.16, 0.24), plasterCeilMat, spanLen * 0.5, fasciaTop + 0.13, 0.14, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(spanLen + 0.6, 0.075, 0.11), warmCoveLedMat, spanLen * 0.5, fasciaTop + 0.04, 0.18, 0, 0, 0, hoogaG);
  }

  // --- 3B. Warm Horizontal Dark-Walnut Timber Fascia + Wide-Spaced Glowing 3D 'H O O G A' Channel Letters ---
  {
    const fasciaDepth = 0.34;
    addMesh(
      new THREE.BoxGeometry(spanLen + 0.4, fasciaH, fasciaDepth),
      [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, walnutFasciaMat, darkCharcoalWallMat],
      spanLen * 0.5,
      fasciaBot + fasciaH * 0.5,
      -0.02,
      0, 0, 0,
      hoogaG
    );
    // Crisp dark architectural recessed shadow reveal strips top & bottom of walnut fascia
    addMesh(new THREE.BoxGeometry(spanLen + 0.42, 0.028, fasciaDepth + 0.02), matteBlackSteelMat, spanLen * 0.5, fasciaTop, -0.02, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(spanLen + 0.42, 0.032, fasciaDepth + 0.02), matteBlackSteelMat, spanLen * 0.5, fasciaBot, -0.02, 0, 0, 0, hoogaG);

    // Wide-spaced glowing 3D extruded white 'H O O G A' channel letters mounted proud on left half of walnut fascia!
    const letters = buildHoogaChannelLetters(THREE, hoogaLetterFaceMat, hoogaLetterSideMat);
    letters.position.set(1.36, fasciaBot + fasciaH * 0.48, fasciaDepth * 0.5 - 0.01);
    hoogaG.add(letters);
  }

  // --- 3C. Feathery Dried Botanical / Eucalyptus / Pampas Greenery Frieze Under Fascia ---
  {
    // Multi-layered depth-offset alpha-masked dried foliage garlands running strictly above neon quote!
    const friezeLen = spanLen - 1.25;
    const friezeX = 1.25 + friezeLen * 0.5;
    const friezeGeo = new THREE.PlaneGeometry(friezeLen, 0.46);
    for (let layer = 0; layer < 3; layer++) {
      const lz = -0.18 - layer * 0.22;
      const ly = fasciaBot - 0.14 + (layer === 1 ? 0.04 : -0.02);
      const tilt = (layer - 1) * 0.14;
      addMesh(friezeGeo, driedFoliageMat, friezeX, ly, lz, tilt, 0, 0, hoogaG);
    }
    // Dark recessed track-light rail tucked inside upper foliage overhang
    addMesh(new THREE.BoxGeometry(spanLen - 0.4, 0.05, 0.06), matteBlackSteelMat, spanLen * 0.5, fasciaBot - 0.10, -0.55, 0, 0, 0, hoogaG);
    const spotGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.13, 10);
    const spotLensGeo = new THREE.CircleGeometry(0.038, 10);
    for (let sx = 1.6; sx <= 7.8; sx += 1.25) {
      addMesh(spotGeo, matteBlackSteelMat, sx, fasciaBot - 0.17, -0.55, 0.42, 0, 0, hoogaG);
      addMesh(spotLensGeo, potLightLensMat, sx, fasciaBot - 0.22, -0.59, 0.42 + Math.PI / 2, 0, 0, hoogaG);
    }
  }

  // --- 3D. Showroom Architectural Envelope (Floor, Dark Threshold Strip, Walls, Ceiling) ---
  {
    // Pale-ash Nordic showroom floor cleanly above Reflector (top at y = fy + 0.034)
    addMesh(new THREE.BoxGeometry(spanLen + 0.4, 0.012, roomDepth + 0.2), showroomFloorMat, spanLen * 0.5, 0.028, -roomDepth * 0.5, 0, 0, 0, hoogaG);

    // Signature wide dark-espresso threshold band along entire storefront opening (top at y = fy + 0.036)
    addMesh(new THREE.BoxGeometry(spanLen + 0.6, 0.010, 0.78), darkThresholdMat, spanLen * 0.5, 0.031, 0.36, 0, 0, 0, hoogaG);

    // Subtle red retail floor promo decal just outside threshold near column (matches photo!)
    addMesh(new THREE.PlaneGeometry(0.42, 0.26), redFloorDecalMat, 1.35, 0.029, 1.05, -Math.PI / 2, 0, 0.08, hoogaG);
    addMesh(new THREE.PlaneGeometry(0.28, 0.05), creamPillowMat, 1.35, 0.030, 1.05, -Math.PI / 2, 0, 0.08, hoogaG);

    // Moody dark-charcoal interior ceiling & rear/side enclosing walls (watertight!)
    addMesh(new THREE.BoxGeometry(spanLen + 0.4, 0.12, roomDepth + 0.3), darkCharcoalWallMat, spanLen * 0.5, fasciaTop - 0.04, -roomDepth * 0.5, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(spanLen + 0.5, fasciaTop + 0.1, 0.18), darkCharcoalWallMat, spanLen * 0.5, fasciaTop * 0.5, -roomDepth, 0, 0, 0, hoogaG);
    // Left return party wall (tucked cleanly behind hero column at u = 0)
    addMesh(new THREE.BoxGeometry(0.22, ceilH, roomDepth + 0.5), darkCharcoalWallMat, -0.08, ceilH * 0.5, -roomDepth * 0.5, 0, 0, 0, hoogaG);
    // Right closing wall (well past right edge of frustum at u = spanLen)
    addMesh(new THREE.BoxGeometry(0.22, ceilH, roomDepth + 0.5), darkCharcoalWallMat, spanLen + 0.12, ceilH * 0.5, -roomDepth * 0.5, 0, 0, 0, hoogaG);

    // Left interior warm sunlit plaster botanical-arch feature wall behind draped table (matches photo!)
    addMesh(new THREE.PlaneGeometry(2.35, 2.85), warmArtWallMat, 1.65, 1.50, -2.55, 0, 0.12, 0, hoogaG);
  }

  // --- 3E. Rear Dark Backlit Ceramic/Diffuser Shelving Wall + Glowing Cursive Neon Quote ---
  {
    const shCenterX = 5.35;
    const shW = 4.65;
    const shH = 2.26;
    const shZ = -3.68;

    // Warm glowing backlit display backing panel
    addMesh(new THREE.PlaneGeometry(shW, shH), backlitShelvesMat, shCenterX, 0.18 + shH * 0.5, shZ, 0, 0, 0, hoogaG);

    // True 3D Matte-Black Steel Shelving Grid (6 verticals x 5 horizontals = 5x4 open backlit cubbies!)
    const cols = 5, rows = 4;
    const vPostGeo = new THREE.BoxGeometry(0.036, shH + 0.04, 0.34);
    for (let c = 0; c <= cols; c++) {
      const vx = shCenterX - shW * 0.5 + (c / cols) * shW;
      addMesh(vPostGeo, matteBlackSteelMat, vx, 0.18 + shH * 0.5, shZ + 0.16, 0, 0, 0, hoogaG);
    }
    const hShelfGeo = new THREE.BoxGeometry(shW + 0.04, 0.036, 0.34);
    for (let r = 0; r <= rows; r++) {
      const hy = 0.18 + (r / rows) * shH;
      addMesh(hShelfGeo, matteBlackSteelMat, shCenterX, hy, shZ + 0.16, 0, 0, 0, hoogaG);
    }

    // Curated 3D HOOGA Ceramics, Reed Diffusers, Gift Boxes & Scented Candles on Shelving Tiers!
    const boxGeo = new THREE.BoxGeometry(0.24, 0.19, 0.18);
    const vaseGeo = new THREE.CylinderGeometry(0.042, 0.064, 0.21, 7);
    const diffGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.13, 6);
    const reedGeo = new THREE.BoxGeometry(0.007, 0.20, 0.007);
    const merchMats = [ceramicWhiteMat, sageBoxMat, amberGlassMat, terracottaPotMat, creamPillowMat];
    for (let r = 0; r < rows; r++) {
      const sy = 0.18 + (r / rows) * shH + 0.02;
      for (let c = 0; c < cols; c++) {
        const cx = shCenterX - shW * 0.5 + ((c + 0.5) / cols) * shW;
        // Left item: linen gift box or stoneware vase
        if ((r + c) % 2 === 0) {
          addMesh(boxGeo, merchMats[(r + c) % merchMats.length], cx - 0.22, sy + 0.095, shZ + 0.18, 0, 0.06, 0, hoogaG);
        } else {
          addMesh(vaseGeo, ceramicWhiteMat, cx - 0.22, sy + 0.105, shZ + 0.18, 0, 0, 0, hoogaG);
        }
        // Center item: amber reed diffuser bottle + 2 crossed reeds
        addMesh(diffGeo, amberGlassMat, cx + 0.02, sy + 0.065, shZ + 0.20, 0, 0, 0, hoogaG);
        for (const ang of [-0.20, 0.20]) {
          addMesh(reedGeo, warmOakMat, cx + 0.02 + ang * 0.06, sy + 0.16, shZ + 0.20, 0, 0, ang, hoogaG);
        }
        // Right item: scented candle / stoneware vessel
        addMesh(boxGeo, merchMats[(r * 2 + c + 1) % merchMats.length], cx + 0.25, sy + 0.08, shZ + 0.18, 0, -0.05, 0, hoogaG);
      }
    }

    // Glowing Warm-White Cursive Neon Script Quote RIGHT ABOVE the Backlit Shelving Wall!
    // "Finding Hooga Every Day, Every Moment" -> sx = 67%..90%, sy = 42%..46% (100% clear of dried foliage!)
    addMesh(new THREE.PlaneGeometry(3.55, 0.62), neonQuoteMat, 5.05, 2.62, shZ + 0.16, 0, 0, 0, hoogaG);
  }

  // --- 3F. Left-Center Sculptural Draped Cream-White Linen Canopy Display Table + House-Frame Rack ---
  {
    const tblX = 2.65;
    const tblZ = -1.55;
    const tblW = 1.48, tblD = 0.88, tblH = 0.78;

    // Grounded soft AO contact shadow under table & ottoman
    addMesh(new THREE.PlaneGeometry(2.35, 1.55), aoShadowMat, tblX - 0.12, 0.036, tblZ, -Math.PI / 2, 0, 0, hoogaG);

    // Matte-black steel U-frame display table legs & crossbar
    const legGeo = new THREE.BoxGeometry(0.055, tblH, 0.055);
    for (const lx of [-tblW * 0.44, tblW * 0.44]) {
      for (const lz of [-tblD * 0.42, tblD * 0.42]) {
        addMesh(legGeo, matteBlackSteelMat, tblX + lx, tblH * 0.5 + 0.03, tblZ + lz, 0, 0, 0, hoogaG);
      }
      addMesh(new THREE.BoxGeometry(0.055, 0.05, tblD * 0.86), matteBlackSteelMat, tblX + lx, 0.08, tblZ, 0, 0, 0, hoogaG);
    }
    // Lower nested side bench / riser under left half of table
    addMesh(new THREE.BoxGeometry(0.68, 0.045, 0.62), warmOakMat, tblX - 0.36, 0.46, tblZ + 0.12, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(tblW, 0.05, tblD), warmOakMat, tblX, tblH + 0.03, tblZ, 0, 0, 0, hoogaG);

    // Sculptural Peaked Draped Cream-White Linen Canopy Cascading Down Over Display Table!
    // Vertical oak canopy mast rising to peak (h = 2.72m -> sy ~ 38%!)
    const peakY = 2.74;
    const peakX = tblX + 0.16;
    const peakZ = tblZ - 0.20;
    addMesh(new THREE.CylinderGeometry(0.022, 0.026, peakY - 0.04, 10), warmOakMat, peakX, peakY * 0.5 + 0.02, peakZ, 0, 0, 0, hoogaG);

    // Custom draped canopy geometry: flowing conical/triangular pleated cloth panels descending from peak to tabletop & spilling over edges!
    const canopyCone = new THREE.ConeGeometry(0.92, peakY - tblH + 0.12, 18, 6, true, -Math.PI * 0.65, Math.PI * 1.45);
    // Organic drapery pinch/ripple vertex displacement so cloth flows naturally instead of looking rigid!
    const cPos = canopyCone.attributes.position;
    for (let i = 0; i < cPos.count; i++) {
      const vx = cPos.getX(i), vy = cPos.getY(i), vz = cPos.getZ(i);
      const tDown = 0.5 - vy / (peakY - tblH + 0.12); // 0 at peak -> 1 at bottom skirt
      const ang = Math.atan2(vz, vx);
      const pleat = Math.sin(ang * 7.0) * 0.055 * tDown;
      const sag = Math.pow(tDown, 1.45) * 0.14;
      cPos.setXYZ(i, vx * (1.0 + pleat + sag * 0.6), vy, vz * (0.72 + pleat + sag * 0.4));
    }
    canopyCone.computeVertexNormals();
    addMesh(canopyCone, drapedFabricMat, peakX - 0.08, tblH + (peakY - tblH) * 0.5, peakZ + 0.24, 0, 0.25, 0, hoogaG);

    // Cascading front draped cloth skirt spilling cleanly over tabletop edges!
    const skirtGeo = new THREE.PlaneGeometry(1.52, 0.64, 10, 4);
    const sPos = skirtGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const sx = sPos.getX(i), sy = sPos.getY(i);
      const wave = Math.sin(sx * 9.5) * 0.038 * (0.5 - sy / 0.64);
      sPos.setZ(i, wave);
    }
    skirtGeo.computeVertexNormals();
    addMesh(skirtGeo, drapedFabricMat, tblX - 0.04, tblH - 0.14, tblZ + tblD * 0.5 + 0.02, -0.14, 0, 0, hoogaG);

    // Tabletop draped cream runner & curated HOOGA diffuser/candle/vase display props!
    addMesh(new THREE.BoxGeometry(tblW + 0.06, 0.04, tblD + 0.06), drapedFabricMat, tblX, tblH + 0.065, tblZ, 0, 0, 0, hoogaG);
    const propSpecs = [
      [-0.45, 0.12, 0.18, 0.15, ceramicWhiteMat, 'box'],
      [-0.18, 0.22, 0.16, 0.12, amberGlassMat, 'cyl'],
      [0.12, 0.16, 0.20, 0.16, sageBoxMat, 'box'],
      [0.42, 0.14, 0.14, 0.14, terracottaPotMat, 'cyl'],
      [-0.30, 0.02, 0.12, 0.18, ceramicWhiteMat, 'cyl'],
      [0.28, -0.12, 0.22, 0.15, creamPillowMat, 'box']
    ];
    for (const [ox, oz, pw, ph, mat, kind] of propSpecs) {
      const geo = kind === 'cyl'
        ? new THREE.CylinderGeometry(pw * 0.32, pw * 0.38, ph, 10)
        : new THREE.BoxGeometry(pw, ph, pw * 0.78);
      addMesh(geo, mat, tblX + ox, tblH + 0.085 + ph * 0.5, tblZ + oz, 0, ox * 0.8, 0, hoogaG);
    }

    // Round floral/logo floating medallion badge suspended right beside canopy peak (matches photo!)
    addMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.035, 22), ceramicWhiteMat, peakX + 0.42, peakY - 0.54, peakZ + 0.35, Math.PI / 2, 0, 0, hoogaG);
    addMesh(new THREE.TorusGeometry(0.24, 0.014, 6, 22), champagneBrassMat, peakX + 0.42, peakY - 0.54, peakZ + 0.37, 0, 0, 0, hoogaG);

    // Fluffy round cream bouclé ottoman/pouf tucked cleanly at left base of table!
    addMesh(new THREE.CylinderGeometry(0.24, 0.22, 0.36, 18), creamPillowMat, tblX - 0.92, 0.21, tblZ + 0.28, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.24, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), creamPillowMat, tblX - 0.92, 0.38, tblZ + 0.28, 0, 0, 0, hoogaG);

    // Far-left open pitched-roof black steel house-frame display rack (sx = 47%..56%!)
    const hrX = 1.05, hrZ = -1.45, hrW = 1.08, hrH = 1.85;
    const hrPost = new THREE.BoxGeometry(0.036, hrH, 0.036);
    for (const hx of [-hrW * 0.5, hrW * 0.5]) {
      for (const hz of [-0.30, 0.30]) {
        addMesh(hrPost, matteBlackSteelMat, hrX + hx, hrH * 0.5 + 0.03, hrZ + hz, 0, 0, 0, hoogaG);
      }
      // Pitched roof rafters meeting at apex
      addMesh(new THREE.BoxGeometry(0.036, 0.72, 0.036), matteBlackSteelMat, hrX + hx * 0.52, hrH + 0.26, hrZ + 0.30, 0, 0, hx < 0 ? -0.68 : 0.68, hoogaG);
      addMesh(new THREE.BoxGeometry(0.036, 0.72, 0.036), matteBlackSteelMat, hrX + hx * 0.52, hrH + 0.26, hrZ - 0.30, 0, 0, hx < 0 ? -0.68 : 0.68, hoogaG);
    }
    addMesh(new THREE.BoxGeometry(0.036, 0.036, 0.64), matteBlackSteelMat, hrX, hrH + 0.50, hrZ, 0, 0, 0, hoogaG);
    for (const shY of [0.55, 1.08, 1.56]) {
      addMesh(new THREE.BoxGeometry(hrW - 0.06, 0.032, 0.56), warmOakMat, hrX, shY, hrZ, 0, 0, 0, hoogaG);
      addMesh(new THREE.BoxGeometry(0.32, 0.16, 0.24), creamPillowMat, hrX - 0.22, shY + 0.10, hrZ, 0, 0.08, 0, hoogaG);
      addMesh(new THREE.CylinderGeometry(0.06, 0.075, 0.18, 10), ceramicWhiteMat, hrX + 0.24, shY + 0.11, hrZ, 0, 0, 0, hoogaG);
    }
  }

  // --- 3G. Right-Side Hero Matte-Black Steel Four-Poster Bed in Soft Lavender-Grey Linens + Bedside Stool ---
  {
    const bedX = 5.95;
    const bedZ = -1.55;
    const bedW = 2.08; // along storefront X (headboard on right, foot on left matching photo!)
    const bedD = 1.72; // depth into room
    const postH = 2.16;

    const bedG = new THREE.Group();
    bedG.position.set(bedX, 0.034, bedZ);
    bedG.rotation.set(0, -0.06, 0); // subtle inviting showcase angle
    hoogaG.add(bedG);

    // Soft grounded AO contact shadow beneath entire four-poster bed & bedside stool
    addMesh(new THREE.PlaneGeometry(bedW + 1.1, bedD + 0.85), aoShadowMat, 0.18, 0.004, 0, -Math.PI / 2, 0, 0, bedG);

    // Matte-black square-tube steel four-poster canopy frame (4 vertical posts + top canopy rails + low base rail)
    const sqTube = 0.044;
    const postGeo = new THREE.BoxGeometry(sqTube, postH, sqTube);
    for (const bx of [-bedW * 0.5, bedW * 0.5]) {
      for (const bz of [-bedD * 0.5, bedD * 0.5]) {
        addMesh(postGeo, matteBlackSteelMat, bx, postH * 0.5, bz, 0, 0, 0, bedG);
      }
      // Front-to-back top & bottom side rails
      addMesh(new THREE.BoxGeometry(sqTube, sqTube, bedD + sqTube), matteBlackSteelMat, bx, postH, 0, 0, 0, 0, bedG);
      addMesh(new THREE.BoxGeometry(sqTube, 0.055, bedD + sqTube), matteBlackSteelMat, bx, 0.18, 0, 0, 0, 0, bedG);
    }
    for (const bz of [-bedD * 0.5, bedD * 0.5]) {
      addMesh(new THREE.BoxGeometry(bedW + sqTube, sqTube, sqTube), matteBlackSteelMat, 0, postH, bz, 0, 0, 0, bedG);
      addMesh(new THREE.BoxGeometry(bedW + sqTube, 0.065, sqTube), matteBlackSteelMat, 0, 0.24, bz, 0, 0, 0, bedG);
    }
    // Minimalist black steel slatted headboard at right (+X) end of bed
    addMesh(new THREE.BoxGeometry(0.05, 0.86, bedD - 0.06), matteBlackSteelMat, bedW * 0.5 - 0.03, 0.72, 0, 0, 0, 0, bedG);

    // Plush Mattress + Soft Draped Lavender-Grey Duvet + Overhanging Fabric Folds!
    addMesh(new THREE.BoxGeometry(bedW - 0.08, 0.26, bedD - 0.08), creamPillowMat, 0, 0.40, 0, 0, 0, 0, bedG);

    // Sculpted slightly puffed lavender-grey duvet body
    const duvetGeo = new THREE.BoxGeometry(bedW - 0.04, 0.22, bedD - 0.02, 8, 2, 6);
    const dPos = duvetGeo.attributes.position;
    for (let i = 0; i < dPos.count; i++) {
      const dx = dPos.getX(i), dy = dPos.getY(i), dz = dPos.getZ(i);
      if (dy > 0) {
        const puff = Math.cos((dx / (bedW * 0.55)) * 1.2) * Math.cos((dz / (bedD * 0.55)) * 1.2) * 0.065;
        const wrinkle = Math.sin(dx * 5.2 + dz * 3.8) * 0.018;
        dPos.setY(i, dy + puff + wrinkle);
      }
    }
    duvetGeo.computeVertexNormals();
    addMesh(duvetGeo, lavenderLinenMat, -0.04, 0.62, 0, 0, 0, 0, bedG);

    // Soft draped lavender-grey duvet corners cascading over the foot-left (-X) & near-front (+Z) edges (iconic silhouette from photo!)
    addMesh(new THREE.BoxGeometry(0.24, 0.48, bedD - 0.12), lavenderLinenMat, -bedW * 0.5 - 0.02, 0.45, 0.02, 0, 0, 0.18, bedG);
    addMesh(new THREE.BoxGeometry(bedW * 0.62, 0.36, 0.14), lavenderLinenMat, -0.26, 0.48, bedD * 0.5 + 0.01, 0.16, 0, 0, bedG);

    // Folded pale-lilac / oatmeal knit throw blanket draped neatly across center of bed!
    addMesh(new THREE.BoxGeometry(0.68, 0.12, bedD + 0.08), paleLilacThrowMat, -0.22, 0.72, 0.02, 0, 0, 0, bedG);
    addMesh(new THREE.BoxGeometry(0.66, 0.30, 0.10), paleLilacThrowMat, -0.22, 0.55, bedD * 0.5 + 0.04, 0.14, 0, 0, bedG);

    // 5 Plump Layered Pillows & Cushions Propped Against Right Headboard (+X end)!
    const pillowGeo = new THREE.SphereGeometry(0.28, 10, 8);
    const pillowSpecs = [
      [0.74, 0.90, -0.44, 0.52, 0.85, 1.35, 0, 0, 0.28, creamPillowMat],
      [0.74, 0.90, 0.44, 0.52, 0.85, 1.35, 0, 0, 0.28, creamPillowMat],
      [0.54, 0.84, -0.34, 0.46, 0.78, 1.15, 0, 0.10, 0.34, lavenderLinenMat],
      [0.54, 0.84, 0.36, 0.46, 0.78, 1.15, 0, -0.10, 0.34, paleLilacThrowMat],
      [0.36, 0.78, 0.04, 0.40, 0.66, 0.88, 0, 0.12, 0.38, heatherGreyPillowMat]
    ];
    for (const [px, py, pz, sx, sy, sz, rx, ry, rz, mat] of pillowSpecs) {
      const p = addMesh(pillowGeo, mat, px, py, pz, rx, ry, rz, bedG);
      p.scale.set(sx, sy, sz);
    }

    // Bedside Stool / Nightstand right beside near-right corner of four-poster bed (sx = 91%..98%!)
    const stX = 0.72, stZ = bedD * 0.5 + 0.34;
    addMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.036, 18), warmOakMat, stX, 0.48, stZ, 0, 0, 0, bedG);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      addMesh(new THREE.CylinderGeometry(0.016, 0.014, 0.48, 6), matteBlackSteelMat, stX + Math.cos(a) * 0.15, 0.24, stZ + Math.sin(a) * 0.15, Math.sin(a) * 0.10, 0, -Math.cos(a) * 0.10, bedG);
    }
    // Ceramic diffuser & small botanical vase on bedside stool
    addMesh(new THREE.CylinderGeometry(0.045, 0.058, 0.16, 10), ceramicWhiteMat, stX - 0.06, 0.58, stZ - 0.02, 0, 0, 0, bedG);
    addMesh(new THREE.CylinderGeometry(0.032, 0.036, 0.11, 10), amberGlassMat, stX + 0.07, 0.55, stZ + 0.04, 0, 0, 0, bedG);

    // Slim champagne-gold leaning mirror/easel frame resting casually at front-left bed corner (matches photo!)
    const easelG = new THREE.Group();
    easelG.position.set(-bedW * 0.5 - 0.18, 0.64, bedD * 0.5 + 0.08);
    easelG.rotation.set(-0.22, 0.48, -0.18);
    bedG.add(easelG);
    addMesh(new THREE.BoxGeometry(0.024, 1.32, 0.024), champagneBrassMat, -0.26, 0, 0, 0, 0, 0, easelG);
    addMesh(new THREE.BoxGeometry(0.024, 1.32, 0.024), champagneBrassMat, 0.26, 0, 0, 0, 0, 0, easelG);
    addMesh(new THREE.BoxGeometry(0.54, 0.024, 0.024), champagneBrassMat, 0, 0.65, 0, 0, 0, 0, easelG);
    addMesh(new THREE.BoxGeometry(0.54, 0.024, 0.024), champagneBrassMat, 0, -0.65, 0, 0, 0, 0, easelG);
  }

  // ==========================================================================
  // 4. LEFT-BACKGROUND OLD WING CORRIDOR VISTA (sx = 0%..28%)
  //    - Dark-maroon 'Level 1' hanging wayfinding sign
  //    - Brushed-chrome square corridor pier w/ granite plinth
  //    - Warm yellow-orange directory stand
  //    - Glazed Old Wing corridor escalator bank w/ sweeping curved silver
  //      underside soffit, ribbed treads, black handrails & clear glass
  //    - Bright backlit distant mall shopfront vista behind far-left landing
  //    - Corridor floor recessed dark-grey joint strips
  // ==========================================================================
  {
    // 4A. Dark-Maroon 'Level 1' Hanging Old Wing Wayfinding Sign (sx = 9.5%..23.0%, sy = 33.5%..38.5%)
    const signX = -108.35;
    const signZ = 16.55;
    const signY = fy + 3.44;
    const signW = 3.15;
    const signH = 0.54;
    const signRotY = Math.PI - 0.12;

    const signG = new THREE.Group();
    signG.position.set(signX, signY, signZ);
    signG.rotation.set(0, signRotY, 0);
    group.add(signG);

    addMesh(
      new THREE.BoxGeometry(signW, signH, 0.11),
      [maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonSignFaceMat, maroonSignFaceMat],
      0, 0, 0, 0, 0, 0, signG
    );
    // Twin slim stainless suspension rods up to ceiling (y = fy + ceilH)
    const rodH = (fy + ceilH) - (signY + signH * 0.5);
    for (const rx of [-signW * 0.38, signW * 0.38]) {
      addMesh(new THREE.CylinderGeometry(0.016, 0.016, rodH, 8), matteBlackSteelMat, rx, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signG);
    }

    // 4B. Brushed-Chrome Square Corridor Structural Pier (sx = 4.5%..8.2%, sy = 34%..65%)
    const pierX = -104.25;
    const pierZ = 17.85;
    addMesh(new THREE.BoxGeometry(0.64, ceilH, 0.64), brushedChromeMat, pierX, fy + ceilH * 0.5, pierZ, 0, 0.12, 0);
    addMesh(new THREE.BoxGeometry(0.68, 0.16, 0.68), matteBlackSteelMat, pierX, fy + 0.08, pierZ, 0, 0.12, 0);
    addMesh(new THREE.PlaneGeometry(1.35, 1.35), aoShadowMat, pierX, fy + 0.027, pierZ, -Math.PI / 2, 0, 0);

    // 4C. Warm Yellow-Orange Vertical Directory / Promo Display Stand (sx = 16.5%..19.5%, sy = 43%..55%)
    const standX = -107.15;
    const standZ = 18.25;
    const standG = new THREE.Group();
    standG.position.set(standX, fy, standZ);
    standG.rotation.set(0, Math.PI - 0.10, 0);
    group.add(standG);
    addMesh(new THREE.BoxGeometry(0.68, 1.95, 0.14), [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, promoStandMat, matteBlackSteelMat], 0, 1.32, 0, 0, 0, 0, standG);
    addMesh(new THREE.BoxGeometry(0.76, 0.36, 0.32), matteBlackSteelMat, 0, 0.18, 0, 0, 0, 0, standG);
    addMesh(new THREE.PlaneGeometry(1.15, 0.72), aoShadowMat, 0, 0.027, 0, -Math.PI / 2, 0, 0, standG);

    // 4D. Glazed Old Wing Corridor Escalator Bank + Sweeping Curved Chrome Underside Soffit!
    //     Cleanly fills left-background corridor (sx = -2%..31%, sy = 34%..64%) while hiding
    //     unrelated F139 iORA / F136A THE FACE SHOP behind authentic solid escalator architecture!
    const escG = new THREE.Group();
    escG.position.set(-106.5, fy, 19.65);
    escG.rotation.set(0, Math.PI - 0.10, 0); // local +X goes left->right on screen, +Z toward camera!
    group.add(escG);

    // Clean architectural corridor rear wall sealing the escalator well (prevents iORA/Face Shop bleed!)
    addMesh(new THREE.BoxGeometry(16.5, ceilH + 0.2, 0.24), darkCharcoalWallMat, -0.5, ceilH * 0.5, -1.75, 0, 0, 0, escG);

    // Far-left bright backlit distant corridor shopfront vista peeking past escalator landing (sx = 0%..6%)
    addMesh(new THREE.PlaneGeometry(4.4, 3.2), farShopMat, -6.4, 1.75, -1.55, 0, 0.08, 0, escG);

    // Ascending main glazed escalator bank (rises from left-low x=-4.8, y=0 up to center-high x=+1.4, y=3.65)
    const runLen = 6.2;
    const riseH = 3.55;
    const slopeAng = Math.atan2(riseH, runLen); // ~29.8 deg
    const diagLen = Math.hypot(runLen, riseH);
    const escMidX = -1.75;
    const escMidY = riseH * 0.5 + 0.25;

    // Lower stainless landing apron + yellow comb safety plate
    addMesh(new THREE.BoxGeometry(1.85, 0.22, 1.68), satinChromeMat, -5.55, 0.11, 0.0, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(0.18, 0.02, 1.48), escYellowCombMat, -4.75, 0.23, 0.0, 0, 0, 0, escG);

    // Diagonal structural truss box clad in brushed stainless steel
    addMesh(new THREE.BoxGeometry(diagLen, 0.62, 1.66), satinChromeMat, escMidX, escMidY - 0.12, 0.0, 0, 0, slopeAng, escG);

    // Dark ribbed metallic escalator steps climbing the truss
    const stepGeo = new THREE.BoxGeometry(0.36, 0.16, 1.34);
    const stepCount = 15;
    for (let i = 0; i < stepCount; i++) {
      const t = (i + 0.5) / stepCount;
      const sx = -4.70 + t * (runLen - 0.3);
      const sy = 0.24 + t * (riseH - 0.15);
      addMesh(stepGeo, escTreadMat, sx, sy, 0.0, 0, 0, 0, escG);
    }

    // Twin clear tempered glass balustrades + matte-black rubber moving handrails (front & rear)
    const glassGeo = new THREE.BoxGeometry(diagLen + 0.4, 0.96, 0.032);
    const railGeo = new THREE.BoxGeometry(diagLen + 0.5, 0.068, 0.082);
    for (const gz of [-0.78, 0.78]) {
      addMesh(glassGeo, escGlassMat, escMidX, escMidY + 0.58, gz, 0, 0, slopeAng, escG);
      addMesh(railGeo, matteBlackSteelMat, escMidX, escMidY + 1.08, gz, 0, 0, slopeAng, escG);
      // Lower curved newel handrail turn at left landing
      addMesh(new THREE.BoxGeometry(1.2, 0.068, 0.082), matteBlackSteelMat, -5.25, 1.05, gz, 0, 0, 0, escG);
      addMesh(new THREE.BoxGeometry(1.15, 0.88, 0.032), escGlassMat, -5.25, 0.58, gz, 0, 0, 0, escG);
    }

    // Signature Sweeping Curved Brushed-Silver/Chrome Escalator Underside Soffit
    // Descending gracefully on the right side (between maroon sign and hero chrome column, sx = 19%..30%!)
    const soffitCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, 3.85, 0.45),
      new THREE.Vector3(2.45, 3.05, 0.52),
      new THREE.Vector3(3.85, 1.98, 0.58),
      new THREE.Vector3(5.35, 1.10, 0.62)
    ]);
    const soffitPts = soffitCurve.getPoints(12);
    for (let i = 0; i < soffitPts.length - 1; i++) {
      const a = soffitPts[i], b = soffitPts[i + 1];
      const segLen = a.distanceTo(b) + 0.06;
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      addMesh(new THREE.BoxGeometry(segLen, 0.58, 1.55), brushedChromeMat, mid.x, mid.y, mid.z, 0, 0, ang, escG);
      // Sleek dark shadow underside groove trim along soffit belly
      addMesh(new THREE.BoxGeometry(segLen, 0.045, 1.58), matteBlackSteelMat, mid.x, mid.y - 0.30, mid.z, 0, 0, ang, escG);
    }
    // Clean corridor bulkhead soffit wall above escalator bank right up to ceiling
    addMesh(new THREE.BoxGeometry(14.0, 0.56, 1.85), plasterCeilMat, 0.6, ceilH - 0.28, 0.25, 0, 0, 0, escG);

    // 4E. Subtle Dark-Grey Recessed Floor Expansion Strips on Foreground Corridor Marble (matches photo!)
    for (const [fx, fz, fLen] of [
      [-113.0, 14.5, 0.95],
      [-111.2, 15.8, 0.85],
      [-116.5, 13.8, 0.72]
    ]) {
      addMesh(new THREE.PlaneGeometry(fLen, 0.075), matteBlackSteelMat, fx, fy + 0.026, fz, -Math.PI / 2, 0, -0.44);
    }
  }

  return { group };
}
