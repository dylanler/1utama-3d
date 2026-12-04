// ============================================================================
// FIDELITY WORLD 3D HERO MODULE — POV-15: 1F OLD WING HOOGA & CHROME COLUMN
// Phase 4 AAA Polish + Strict BUG-02 Compliance:
//   - 100% of HOOGA showroom geometry strictly confined inside real F140B store
//     footprint (x in [-119.02, -113.02], recessed behind z >= 21.60 — ZERO
//     walls/props in z < 21.5 or over F140A MELVITA or 0.32m demising wall!).
//   - Foreground brushed-chrome hero column (-115.10, 12.50, behind BUG-02 cam!)
//     w/ high-contrast mirror-brushed specular reflections, front-arc curved
//     glossy white lower wrap, clean plinth (no harsh black base ring) &
//     luminous 3D recessed circular cool-white ceiling halo well.
//   - Dead-smooth matte-white architectural drywall soffit (zero checkerboard
//     tiling!) stepping cleanly up at z=16.0 (above BUG-02 FOV) into the full
//     5.25m 1F soffit w/ continuous white egg-crate grille & warm fascia LED.
//   - AAA F140B HOOGA interior: warm dark-walnut horizontal timber fascia w/
//     3D extruded glowing white 'H O O G A' channel letters; 3D volumetric
//     dried eucalyptus/pampas foliage clusters + warm fairy lights; open curved
//     cream linen drapery framing a warm-oak candle/diffuser console (no cone
//     teepee!); sculpted four-poster lavender-grey bed w/ soft rounded duvet &
//     realistic piped cushions (cleanly encasing legacy zone-oldwing-1f-3f bed);
//     bedside stool + leaning champagne-gold mirror w/ reflective tinted glass;
//     warm-grazed dark rear wall w/ 5x4 backlit ceramic/diffuser shelves &
//     glowing cursive neon quote 'Finding Hooga Every Day, Every Moment'.
//   - Left corridor vista (strictly East of BUG-02 left frustum edge): dark-
//     maroon 'Level 1' hanging sign, brushed-chrome square pier, warm directory
//     totem (pulled back clear of walkers), glazed Old Wing escalator bank w/
//     curved chrome underside soffit & softly lit glass shopfront vista behind.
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
// Procedural AAA Textures (512x512 – 1024x512, calibrated PBR contrast)
// ----------------------------------------------------------------------------
function createBrushedChromeTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    // High-contrast vertical mirror-brushed stainless reflections: crisp bright
    // ceiling-light highlights contrasting against rich deep warm-bronze & slate reflections!
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#3a3530');
    grad.addColorStop(0.09, '#7a756f');
    grad.addColorStop(0.17, '#ffffff');
    grad.addColorStop(0.22, '#e8eef5');
    grad.addColorStop(0.28, '#554d45');
    grad.addColorStop(0.37, '#292420');
    grad.addColorStop(0.47, '#645c53');
    grad.addColorStop(0.54, '#f8fafc');
    grad.addColorStop(0.60, '#cbd2da');
    grad.addColorStop(0.70, '#332b24');
    grad.addColorStop(0.80, '#6e645a');
    grad.addColorStop(0.89, '#f2f5f8');
    grad.addColorStop(0.96, '#847e77');
    grad.addColorStop(1.00, '#3a3530');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Subtle specular ceiling-halo light bounce near top & marble floor bounce near bottom
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(232, 246, 255, 0.45)');
    vGrad.addColorStop(0.15, 'rgba(255, 255, 255, 0.12)');
    vGrad.addColorStop(0.48, 'rgba(18, 14, 10, 0.10)');
    vGrad.addColorStop(0.86, 'rgba(236, 226, 208, 0.22)');
    vGrad.addColorStop(1.00, 'rgba(165, 156, 142, 0.16)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    // Ultra-fine hairline anisotropic stainless brushing (never coarse stripes!)
    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(16,18,22,0.028)';
      g.fillRect(0, y, w, 1);
    }
  });
}

function createHaloWellTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    const rad = g.createRadialGradient(cx, cy, w * 0.12, cx, cy, w * 0.50);
    rad.addColorStop(0.00, '#ffffff');
    rad.addColorStop(0.36, '#f6fbff');
    rad.addColorStop(0.68, '#dff0ff');
    rad.addColorStop(0.90, '#c8e4fb');
    rad.addColorStop(1.00, '#b5d6f2');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createEggCrateTex(THREE) {
  return makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    g.fillStyle = '#363534';
    g.fillRect(0, 0, w, h);
    const cell = 16;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const cg = g.createLinearGradient(x, y, x + cell, y + cell);
        cg.addColorStop(0.0, '#2a2928');
        cg.addColorStop(0.55, '#595753');
        cg.addColorStop(1.0, '#928f89');
        g.fillStyle = cg;
        g.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }
    g.fillStyle = '#f4f2ec';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 3, h);
    for (let y = 0; y < h; y += cell) g.fillRect(0, y, w, 3);
    g.fillStyle = '#ffffff';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 1, h);
    g.fillStyle = '#ccc8c0';
    g.fillRect(0, 0, w, 5);
    g.fillRect(0, h - 5, w, 5);
  }, { repeatX: 10, repeatY: 1 });
}

function createWalnutFasciaTex(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.00, '#5c412d');
    base.addColorStop(0.14, '#402c1e');
    base.addColorStop(0.52, '#312015');
    base.addColorStop(0.86, '#261810');
    base.addColorStop(1.00, '#1c120b');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const plankCount = 5;
    const ph = h / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const y0 = Math.round(p * ph);
      g.fillStyle = p % 2 === 0 ? 'rgba(148, 106, 72, 0.14)' : 'rgba(12, 7, 3, 0.15)';
      g.fillRect(0, y0, w, ph);
      for (let s = 0; s < 24; s++) {
        const sy = y0 + 2 + ((s * 17 + p * 7) % Math.max(4, Math.floor(ph - 4)));
        const sx = (s * 131 + p * 89) % w;
        const sw = 180 + ((s * 97) % 420);
        g.fillStyle = s % 3 === 0 ? 'rgba(182, 134, 92, 0.11)' : 'rgba(12, 7, 3, 0.18)';
        g.fillRect(sx, sy, sw, 1.5);
        if (sx + sw > w) g.fillRect(0, sy, sx + sw - w, 1.5);
      }
      g.fillStyle = 'rgba(8, 4, 2, 0.65)';
      g.fillRect(0, y0, w, 2.5);
      g.fillStyle = 'rgba(196, 150, 106, 0.16)';
      g.fillRect(0, y0 + 2.5, w, 1.2);
    }
    for (let x = 256; x < w; x += 256) {
      g.fillStyle = 'rgba(8, 4, 2, 0.30)';
      g.fillRect(x, 0, 2, h);
    }
    const coveSheen = g.createLinearGradient(0, 0, 0, h * 0.34);
    coveSheen.addColorStop(0.0, 'rgba(255, 242, 212, 0.26)');
    coveSheen.addColorStop(1.0, 'rgba(255, 242, 212, 0.0)');
    g.fillStyle = coveSheen;
    g.fillRect(0, 0, w, h * 0.34);
  });
}

function createGrazedRearWallTex(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Warm architectural espresso-walnut rear showroom wall bathed in soft warm ceiling wall-grazers
    // (eliminates flat dead #1a1c1e wall!)
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.00, '#46372a');
    base.addColorStop(0.28, '#322820');
    base.addColorStop(0.65, '#251e19');
    base.addColorStop(1.00, '#1b1613');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // 4 overlapping warm downlight graze scallops across upper rear wall
    for (const gx of [0.16, 0.38, 0.62, 0.84]) {
      const rg = g.createRadialGradient(w * gx, h * 0.14, 16, w * gx, h * 0.26, w * 0.24);
      rg.addColorStop(0.0, 'rgba(255, 228, 178, 0.34)');
      rg.addColorStop(0.45, 'rgba(218, 176, 122, 0.14)');
      rg.addColorStop(1.0, 'rgba(180, 140, 96, 0.0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    }

    // Subtle warm backlit halo behind neon quote band
    const neonGlow = g.createRadialGradient(w * 0.5, h * 0.34, 18, w * 0.5, h * 0.34, w * 0.36);
    neonGlow.addColorStop(0.0, 'rgba(255, 236, 194, 0.26)');
    neonGlow.addColorStop(1.0, 'rgba(255, 236, 194, 0.0)');
    g.fillStyle = neonGlow;
    g.fillRect(0, 0, w, h);

    // Subtle vertical wood-slat architectural shadow ribs
    for (let x = 0; x < w; x += 32) {
      g.fillStyle = 'rgba(12, 8, 5, 0.18)';
      g.fillRect(x, 0, 2, h);
      g.fillStyle = 'rgba(210, 176, 136, 0.05)';
      g.fillRect(x + 2, 0, 2, h);
    }
  });
}

function createNeonQuoteTex(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const phrase = 'Finding Hooga Every Day, Every Moment';
    g.font = 'italic 600 50px "Brush Script MT", "Segoe Script", "Cormorant Garamond", Georgia, serif';

    g.save();
    g.shadowColor = 'rgba(255, 214, 138, 0.96)';
    g.shadowBlur = 28;
    g.fillStyle = 'rgba(255, 232, 178, 0.78)';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 40);
    g.restore();

    g.save();
    g.shadowColor = '#fff2c2';
    g.shadowBlur = 12;
    g.strokeStyle = '#fffae8';
    g.lineWidth = 3.2;
    g.strokeText(phrase, w * 0.5, h * 0.52, w - 40);
    g.restore();

    g.fillStyle = '#ffffff';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 40);
  });
}

function createBacklitShelfWallTex(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    g.fillStyle = '#181513';
    g.fillRect(0, 0, w, h);
    const cols = 5, rows = 4, padX = 14, padY = 14;
    const cw = (w - padX * (cols + 1)) / cols;
    const ch = (h - padY * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x0 = padX + c * (cw + padX);
        const y0 = padY + r * (ch + padY);
        const bg = g.createLinearGradient(x0, y0, x0, y0 + ch);
        bg.addColorStop(0.0, '#fffaf0');
        bg.addColorStop(0.36, '#f7ecd9');
        bg.addColorStop(0.84, '#e6d6bc');
        bg.addColorStop(1.0, '#c5b498');
        g.fillStyle = bg;
        g.fillRect(x0, y0, cw, ch);

        const itemCount = 3 + ((r + c) % 2);
        const step = (cw - 20) / itemCount;
        const palette = ['#ede7dc', '#d5c9b8', '#b8ad9f', '#8e6b4f', '#3c342e', '#c8c2d2'];
        for (let k = 0; k < itemCount; k++) {
          const ix = x0 + 10 + k * step + step * 0.14;
          const iw = step * 0.72;
          const ih = ch * (0.34 + ((r * 3 + c + k * 5) % 4) * 0.08);
          const iy = y0 + ch - ih - 4;
          g.fillStyle = palette[(r * 4 + c * 2 + k) % palette.length];
          g.fillRect(ix, iy, iw, ih);
          g.fillStyle = 'rgba(42, 34, 28, 0.34)';
          g.fillRect(ix + iw * 0.18, iy + ih * 0.36, iw * 0.64, Math.max(3, ih * 0.16));
        }
        g.fillStyle = 'rgba(255, 250, 232, 0.94)';
        g.fillRect(x0 + 4, y0, cw - 8, 5);
      }
    }
  });
}

function createLavenderLinenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#cbc3d8');
    grad.addColorStop(0.35, '#b8b0c7');
    grad.addColorStop(0.70, '#a39bb2');
    grad.addColorStop(1.0, '#c4bcd2');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    for (let i = 0; i < 18; i++) {
      const fx = (i * 47) % w, fy = (i * 83) % h;
      const r = 68 + (i % 4) * 32;
      const fg = g.createRadialGradient(fx, fy, 4, fx, fy, r);
      if (i % 2 === 0) {
        fg.addColorStop(0.0, 'rgba(246, 242, 254, 0.30)');
        fg.addColorStop(1.0, 'rgba(246, 242, 254, 0.0)');
      } else {
        fg.addColorStop(0.0, 'rgba(72, 64, 92, 0.25)');
        fg.addColorStop(1.0, 'rgba(72, 64, 92, 0.0)');
      }
      g.fillStyle = fg;
      g.fillRect(0, 0, w, h);
    }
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
    grad.addColorStop(0.16, '#f6f0e5');
    grad.addColorStop(0.32, '#cfc4ae');
    grad.addColorStop(0.50, '#faf6ee');
    grad.addColorStop(0.66, '#d4cab6');
    grad.addColorStop(0.84, '#f7f2e7');
    grad.addColorStop(1.00, '#d6ccb8');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(255, 252, 244, 0.24)');
    vg.addColorStop(0.65, 'rgba(255, 248, 232, 0.04)');
    vg.addColorStop(1.0, 'rgba(92, 80, 64, 0.20)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 22) {
      g.fillStyle = 'rgba(96, 84, 68, 0.09)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(255, 255, 255, 0.14)';
      g.fillRect(x + 4, 0, 2, h);
    }
  });
}

function createBotanicalSprigTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    // Crisp high-res hanging dried eucalyptus, sage fern & golden pampas cluster (for 3D volumetric cross-tufts!)
    const stems = [
      { x0: 128, y0: 8, x1: 64, y1: 232, col: '#4a5332' },
      { x0: 128, y0: 8, x1: 128, y1: 244, col: '#6e7246' },
      { x0: 128, y0: 8, x1: 192, y1: 228, col: '#9d8c60' },
      { x0: 112, y0: 14, x1: 42, y1: 175, col: '#b6a072' },
      { x0: 144, y0: 14, x1: 214, y1: 178, col: '#3c4529' }
    ];
    for (const st of stems) {
      g.strokeStyle = '#383024';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(st.x0, st.y0);
      g.quadraticCurveTo((st.x0 + st.x1) * 0.5 + 10, (st.y0 + st.y1) * 0.5, st.x1, st.y1);
      g.stroke();

      const steps = 11;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const lx = st.x0 + (st.x1 - st.x0) * t;
        const ly = st.y0 + (st.y1 - st.y0) * t;
        const ang = Math.atan2(st.y1 - st.y0, st.x1 - st.x0);
        for (const side of [-1, 1]) {
          g.save();
          g.translate(lx, ly);
          g.rotate(ang + side * 0.72);
          g.fillStyle = i % 3 === 0 ? '#c8b588' : st.col;
          g.beginPath();
          g.ellipse(10 * side, 0, 14, 6.5, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
      }
    }
  });
}

function createMirrorGlassTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (g, w, h) => {
    // Realistic reflective silver-champagne mirror reflection catching warm showroom light & diagonal highlight!
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.00, '#c8c4bc');
    bg.addColorStop(0.24, '#f5f2ec');
    bg.addColorStop(0.38, '#a49e96');
    bg.addColorStop(0.62, '#dcd8d2');
    bg.addColorStop(0.80, '#8d8780');
    bg.addColorStop(1.00, '#cfc8be');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle soft warm interior reflection streaks (backlit shelves & ceiling glow)
    g.fillStyle = 'rgba(255, 248, 232, 0.42)';
    g.beginPath();
    g.moveTo(0, h * 0.16); g.lineTo(w, h * 0.04); g.lineTo(w, h * 0.22); g.lineTo(0, h * 0.34);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 240, 210, 0.26)';
    g.beginPath();
    g.moveTo(0, h * 0.56); g.lineTo(w, h * 0.42); g.lineTo(w, h * 0.52); g.lineTo(0, h * 0.66);
    g.closePath();
    g.fill();

    // Subtle beveled mirror inner border
    g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    g.lineWidth = 5;
    g.strokeRect(6, 6, w - 12, h - 12);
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
    g.fillStyle = 'rgba(248, 236, 208, 0.48)';
    g.beginPath(); g.arc(w * 0.42, h * 0.36, 78, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(218, 192, 146, 0.52)';
    g.beginPath(); g.arc(w * 0.56, h * 0.42, 62, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(130, 108, 78, 0.32)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(w * 0.48, h * 0.38, 96, 0, Math.PI * 2); g.stroke();
  });
}

function createMaroonLevel1SignTex(THREE) {
  return makeCanvasTex(THREE, 768, 160, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#781d2b');
    bg.addColorStop(0.5, '#681724');
    bg.addColorStop(1.0, '#50101a');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#3a2228';
    g.fillRect(0, 0, w, 10);
    g.fillRect(0, h - 10, w, 10);
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.fillRect(0, 10, w, 2);

    g.fillStyle = '#ffffff';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    for (const ix of [36, 118, 200]) {
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.lineWidth = 3;
      g.strokeRect(ix, 36, 56, 56);
    }
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(54, 52, 6, 0, Math.PI * 2); g.fill();
    g.fillRect(49, 60, 10, 22);
    g.beginPath(); g.arc(74, 52, 6, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(74, 59); g.lineTo(66, 82); g.lineTo(82, 82); g.closePath(); g.fill();

    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(128, 78); g.lineTo(140, 78); g.lineTo(156, 52); g.lineTo(166, 52); g.stroke();

    g.fillStyle = '#ffffff';
    g.fillRect(216, 48, 24, 34);
    g.fillStyle = '#681724';
    g.fillRect(220, 52, 7, 26);
    g.fillRect(229, 52, 7, 26);

    g.fillStyle = '#ffffff';
    g.font = '800 28px "Inter", Arial, sans-serif';
    g.fillText('←  Escalator  •  Lift  •  Centre Court', 278, 56);
    g.fillStyle = '#fde68a';
    g.font = '700 24px "Inter", Arial, sans-serif';
    g.fillText('↑  AEON  •  Old Wing  •  Promenade', 278, 106);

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
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(w * 0.5, h * 0.34, 82, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#dc2626';
    g.beginPath(); g.arc(w * 0.5, h * 0.34, 62, 0, Math.PI * 2); g.fill();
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

function createCorridorGlassVistaTex(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
    // Softly lit glazed Old Wing corridor & sunlit boutique shopfront vista behind left escalator
    // (eliminates flat dark wall behind left escalator!)
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#c8c3ba');
    bg.addColorStop(0.18, '#ded9d0');
    bg.addColorStop(0.22, '#625e58');
    bg.addColorStop(0.24, '#e9eff2');
    bg.addColorStop(0.76, '#dce4e8');
    bg.addColorStop(0.84, '#b8b2a6');
    bg.addColorStop(1.00, '#a39c90');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // 4 Illuminated Glazed Boutique Bays across the rear corridor
    const bays = [
      { x: 18, bw: 230, tint: '#dcf4fb', accent: '#0284c7', warm: '#fef9c3' },
      { x: 274, bw: 230, tint: '#f7f1e6', accent: '#92400e', warm: '#ffedd5' },
      { x: 530, bw: 230, tint: '#f3efe9', accent: '#52525b', warm: '#fef3c7' },
      { x: 786, bw: 220, tint: '#ece7df', accent: '#78716c', warm: '#ffedd5' }
    ];
    for (const b of bays) {
      // Softly lit interior shop depth gradient
      const sg = g.createLinearGradient(b.x, 125, b.x, 405);
      sg.addColorStop(0.0, b.warm);
      sg.addColorStop(0.45, b.tint);
      sg.addColorStop(1.0, '#c9c2b6');
      g.fillStyle = sg;
      g.fillRect(b.x, 125, b.bw, 280);

      // Subtle architectural fascia header & illuminated shelving displays inside
      g.fillStyle = '#3f3d3a';
      g.fillRect(b.x, 96, b.bw, 29);
      g.fillStyle = 'rgba(255, 250, 238, 0.85)';
      g.fillRect(b.x + 28, 106, b.bw - 56, 9);

      // Recessed backlit display niches
      g.fillStyle = 'rgba(255, 252, 245, 0.72)';
      g.fillRect(b.x + 18, 154, b.bw * 0.40, 178);
      g.fillRect(b.x + b.bw * 0.52, 154, b.bw * 0.40, 178);

      g.fillStyle = 'rgba(120, 112, 102, 0.35)';
      for (let r = 0; r < 3; r++) {
        g.fillRect(b.x + 24, 198 + r * 42, b.bw * 0.34, 6);
        g.fillRect(b.x + b.bw * 0.56, 198 + r * 42, b.bw * 0.34, 6);
      }

      // Subtle diagonal glass reflection sheen
      g.fillStyle = 'rgba(255, 255, 255, 0.16)';
      g.beginPath();
      g.moveTo(b.x, 125); g.lineTo(b.x + b.bw * 0.55, 125);
      g.lineTo(b.x + b.bw * 0.25, 405); g.lineTo(b.x, 405);
      g.closePath();
      g.fill();

      // Slim dark-bronze curtain-wall mullion frame
      g.strokeStyle = '#524f4b';
      g.lineWidth = 4;
      g.strokeRect(b.x, 125, b.bw, 280);
    }

    // Soft warm ceiling recessed linear glow strip along top of corridor vista
    g.fillStyle = '#fff9eb';
    g.fillRect(0, 62, w, 12);
  });
}

function createAoShadowTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rad.addColorStop(0.00, 'rgba(18, 15, 12, 0.52)');
    rad.addColorStop(0.48, 'rgba(18, 15, 12, 0.26)');
    rad.addColorStop(0.80, 'rgba(18, 15, 12, 0.06)');
    rad.addColorStop(1.00, 'rgba(18, 15, 12, 0.00)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createShowroomFloorTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#ddd7ce');
    bg.addColorStop(0.5, '#e6e1d8');
    bg.addColorStop(1.0, '#d6d0c7');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(140, 132, 122, 0.22)';
    g.lineWidth = 2;
    for (let x = 0; x < w; x += 128) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let y = 0; y < h; y += 128) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  }, { repeatX: 3, repeatY: 2 });
}

// ----------------------------------------------------------------------------
// True 3D Extruded Geometric Channel Letters: H O O G A
// ----------------------------------------------------------------------------
function buildHoogaChannelLetters(THREE, faceMat, sideMat) {
  const lettersGroup = new THREE.Group();
  const h = 0.56;
  const t = 0.056;
  const depth = 0.065;
  const extrudeOpts = { depth, bevelEnabled: false, curveSegments: 12 };

  function addExtruded(shape, xOff) {
    const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
    const mesh = new THREE.Mesh(geo, [faceMat, sideMat]);
    mesh.position.set(xOff, -h * 0.5, 0);
    lettersGroup.add(mesh);
  }

  // 'H'
  {
    const w = 0.34;
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(t, 0); s.lineTo(t, h * 0.5 - t * 0.5);
    s.lineTo(w - t, h * 0.5 - t * 0.5); s.lineTo(w - t, 0); s.lineTo(w, 0);
    s.lineTo(w, h); s.lineTo(w - t, h); s.lineTo(w - t, h * 0.5 + t * 0.5);
    s.lineTo(t, h * 0.5 + t * 0.5); s.lineTo(t, h); s.lineTo(0, h);
    s.closePath();
    addExtruded(s, 0.0);
  }

  const makeO = (xOff) => {
    const rx = 0.22, ry = h * 0.5;
    const s = new THREE.Shape();
    s.absellipse(rx, ry, rx, ry, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(rx, ry, rx - t, ry - t, 0, Math.PI * 2, true, 0);
    s.holes.push(hole);
    addExtruded(s, xOff);
  };
  makeO(0.64);
  makeO(1.36);

  // 'G'
  {
    const rx = 0.225, ry = h * 0.5;
    const cx = rx, cy = ry;
    const s = new THREE.Shape();
    const segs = 18;
    const aStart = 0.42;
    const aEnd = Math.PI * 2 - 0.08;
    for (let i = 0; i <= segs; i++) {
      const a = aStart + (aEnd - aStart) * (i / segs);
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      if (i === 0) s.moveTo(px, py);
      else s.lineTo(px, py);
    }
    s.lineTo(cx + rx, cy + t * 0.35);
    s.lineTo(cx + 0.01, cy + t * 0.35);
    s.lineTo(cx + 0.01, cy - t * 0.65);
    s.lineTo(cx + rx - t, cy - t * 0.65);
    const aInnerEnd = Math.PI * 2 - 0.24;
    for (let i = segs; i >= 0; i--) {
      const a = aStart + (aInnerEnd - aStart) * (i / segs);
      s.lineTo(cx + Math.cos(a) * (rx - t), cy + Math.sin(a) * (ry - t));
    }
    s.closePath();
    addExtruded(s, 2.08);
  }

  // 'A'
  {
    const w = 0.42;
    const midX = w * 0.5;
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(t * 1.15, 0);
    s.lineTo(t * 1.15 + 0.052, h * 0.31);
    s.lineTo(w - t * 1.15 - 0.052, h * 0.31);
    s.lineTo(w - t * 1.15, 0);
    s.lineTo(w, 0);
    s.lineTo(midX + t * 0.55, h);
    s.lineTo(midX - t * 0.55, h);
    s.closePath();
    const hole = new THREE.Path();
    hole.moveTo(midX, h - t * 1.55);
    hole.lineTo(t * 1.15 + 0.078, h * 0.41);
    hole.lineTo(w - t * 1.15 - 0.078, h * 0.41);
    hole.closePath();
    s.holes.push(hole);
    addExtruded(s, 2.82);
  }

  return lettersGroup;
}

// Helper: Sculpted plump rounded cushion geometry (authentic piped square cushion — NOT upright egg!)
function createPlumpCushionGeo(THREE, w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d, 4, 3, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = x / (w * 0.5);
    const ny = y / (h * 0.5);
    const nz = z / (d * 0.5);
    // Soft pillow belly inflation in center & gently pinched corner edges
    const bulge = Math.max(0, 1 - 0.55 * (nx * nx + ny * ny));
    const taper = 1.0 - 0.14 * (nx * nx * ny * ny);
    const newZ = z * (0.45 + 0.78 * bulge);
    const newY = y * taper;
    const newX = x * (1.0 - 0.06 * ny * ny);
    pos.setXYZ(i, newX, newY, newZ + Math.sign(nz) * 0.012 * bulge);
  }
  geo.computeVertexNormals();
  return geo;
}

// Helper: Softly draped rounded duvet body with natural waterfall overhang (no sharp boxy edges!)
function createSoftDuvetGeo(THREE, w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d, 6, 2, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = x / (w * 0.5);
    const nz = z / (d * 0.5);
    const edgeDist = Math.max(Math.abs(nx), Math.abs(nz));
    if (y > 0) {
      // Soft lofted crown in center + rounded waterfall chamfer at perimeter
      const crown = Math.cos(nx * 1.15) * Math.cos(nz * 1.15) * 0.075;
      const chamfer = edgeDist > 0.78 ? -Math.pow((edgeDist - 0.78) / 0.22, 1.8) * 0.09 : 0;
      const drapeFold = Math.sin(x * 4.5 + z * 3.2) * 0.016;
      pos.setY(i, y + crown + chamfer + drapeFold);
    } else {
      // Subtle scalloped bottom hem wave
      const hem = Math.sin(x * 6.0 + z * 5.0) * 0.015;
      pos.setY(i, y + hem);
    }
  }
  geo.computeVertexNormals();
  return geo;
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
  const eggCrateTex = createEggCrateTex(THREE);
  const walnutFasciaTex = createWalnutFasciaTex(THREE);
  const grazedRearWallTex = createGrazedRearWallTex(THREE);
  const neonQuoteTex = createNeonQuoteTex(THREE);
  const backlitShelvesTex = createBacklitShelfWallTex(THREE);
  const lavenderLinenTex = createLavenderLinenTex(THREE);
  const drapedFabricTex = createDrapedFabricTex(THREE);
  const sprigTex = createBotanicalSprigTex(THREE);
  const mirrorGlassTex = createMirrorGlassTex(THREE);
  const warmArtWallTex = createWarmArtWallTex(THREE);
  const maroonSignTex = createMaroonLevel1SignTex(THREE);
  const promoStandTex = createPromoStandTex(THREE);
  const corridorVistaTex = createCorridorGlassVistaTex(THREE);
  const aoShadowTex = createAoShadowTex(THREE);
  const showroomFloorTex = createShowroomFloorTex(THREE);

  // High-contrast specular mirror-brushed stainless steel!
  const brushedChromeMat = new THREE.MeshStandardMaterial({
    map: chromeTex,
    color: '#f2f5fa',
    roughness: 0.13,
    metalness: 0.92,
    envMapIntensity: 1.55
  });
  const satinChromeMat = new THREE.MeshStandardMaterial({
    color: '#d4dae2',
    roughness: 0.20,
    metalness: 0.86,
    envMapIntensity: 1.25
  });
  const glossWhiteSleeveMat = new THREE.MeshStandardMaterial({
    color: '#f6f5f1',
    roughness: 0.17,
    metalness: 0.04,
    envMapIntensity: 0.85
  });
  // DEAD-SMOOTH matte warm-white architectural drywall (ZERO tiled texture / ZERO checkerboard!)
  const drywallCeilMat = new THREE.MeshStandardMaterial({
    color: '#e5e0d6',
    roughness: 0.88,
    metalness: 0.01
  });
  const haloGlowMat = new THREE.MeshStandardMaterial({
    map: haloWellTex,
    color: '#f2f9ff',
    emissive: '#dff2ff',
    emissiveMap: haloWellTex,
    emissiveIntensity: 1.48,
    roughness: 0.28,
    metalness: 0.02
  });
  const haloWellWallMat = new THREE.MeshStandardMaterial({
    color: '#f2f8ff',
    emissive: '#d0eaff',
    emissiveIntensity: 1.05,
    roughness: 0.40,
    side: THREE.BackSide
  });
  const coolCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#f6fbff',
    emissive: '#e4f4ff',
    emissiveIntensity: 1.55,
    roughness: 0.20
  });
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fff9eb',
    emissive: '#ffefc2',
    emissiveIntensity: 1.58,
    roughness: 0.20
  });
  const potLightLensMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff8e2',
    emissiveIntensity: 1.65,
    roughness: 0.14
  });
  const candleFlameMat = new THREE.MeshStandardMaterial({
    color: '#fff7d6',
    emissive: '#ffcf6e',
    emissiveIntensity: 1.72,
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
    emissiveIntensity: 1.62,
    roughness: 0.18,
    metalness: 0.04
  });
  const hoogaLetterSideMat = new THREE.MeshStandardMaterial({
    color: '#e5e2dc',
    roughness: 0.32,
    metalness: 0.20
  });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({
    color: '#1b1c1f',
    roughness: 0.36,
    metalness: 0.72
  });
  const grazedRearWallMat = new THREE.MeshStandardMaterial({
    map: grazedRearWallTex,
    emissive: '#f5d4a0',
    emissiveMap: grazedRearWallTex,
    emissiveIntensity: 0.34,
    roughness: 0.70,
    metalness: 0.04
  });
  const darkSideWallMat = new THREE.MeshStandardMaterial({
    color: '#2c251f',
    roughness: 0.76,
    metalness: 0.04
  });
  const darkThresholdMat = new THREE.MeshStandardMaterial({
    color: '#34271e',
    roughness: 0.34,
    metalness: 0.08
  });
  const showroomFloorMat = new THREE.MeshStandardMaterial({
    map: showroomFloorTex,
    color: '#ece7df',
    roughness: 0.46,
    metalness: 0.04
  });
  const lavenderLinenMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#dad4e8',
    roughness: 0.85,
    metalness: 0.02
  });
  const paleLilacThrowMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#eee9f7',
    roughness: 0.86,
    metalness: 0.02
  });
  const creamPillowMat = new THREE.MeshStandardMaterial({
    color: '#f4efe7',
    roughness: 0.84,
    metalness: 0.02
  });
  const heatherGreyPillowMat = new THREE.MeshStandardMaterial({
    color: '#8f8a9a',
    roughness: 0.85,
    metalness: 0.02
  });
  const drapedFabricMat = new THREE.MeshStandardMaterial({
    map: drapedFabricTex,
    color: '#fcf8f0',
    roughness: 0.80,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const warmOakMat = new THREE.MeshStandardMaterial({
    color: '#ad865b',
    roughness: 0.50,
    metalness: 0.05
  });
  const champagneBrassMat = new THREE.MeshStandardMaterial({
    color: '#cdb380',
    roughness: 0.24,
    metalness: 0.84
  });
  const mirrorGlassMat = new THREE.MeshStandardMaterial({
    map: mirrorGlassTex,
    color: '#f2f0ec',
    roughness: 0.08,
    metalness: 0.94,
    envMapIntensity: 1.5
  });
  const ceramicWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2ede5',
    roughness: 0.32,
    metalness: 0.06
  });
  const amberGlassMat = new THREE.MeshStandardMaterial({
    color: '#824b22',
    roughness: 0.20,
    metalness: 0.16
  });
  const sageBoxMat = new THREE.MeshStandardMaterial({
    color: '#8f9783',
    roughness: 0.68,
    metalness: 0.04
  });
  const terracottaPotMat = new THREE.MeshStandardMaterial({
    color: '#a67353',
    roughness: 0.62,
    metalness: 0.04
  });
  const pampasPlumeMat = new THREE.MeshStandardMaterial({
    color: '#bfa97e',
    roughness: 0.92,
    metalness: 0.01
  });
  const driedOliveMat = new THREE.MeshStandardMaterial({
    color: '#4e5635',
    roughness: 0.88,
    metalness: 0.02
  });
  const sprigMat = new THREE.MeshStandardMaterial({
    map: sprigTex,
    color: '#dcd6c2',
    roughness: 0.86,
    metalness: 0.02,
    transparent: true,
    alphaTest: 0.28,
    side: THREE.DoubleSide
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
    emissiveIntensity: 0.84,
    roughness: 0.42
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
  const corridorVistaMat = new THREE.MeshStandardMaterial({
    map: corridorVistaTex,
    emissive: '#f0efe9',
    emissiveMap: corridorVistaTex,
    emissiveIntensity: 0.42,
    roughness: 0.38,
    metalness: 0.08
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
  const maroonDecalMat = new THREE.MeshStandardMaterial({
    color: '#7c1d2a',
    roughness: 0.48,
    metalness: 0.04
  });
  const aoShadowMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    depthWrite: false
  });

  // ==========================================================================
  // 1. FOREGROUND-LEFT HERO BRUSHED-CHROME STRUCTURAL COLUMN
  //    Position (-115.10, 12.50, r=0.65):
  //    - 100% BEHIND BUG-02 camera (z=13.8 -> d=-1.30m -> ZERO BUG-02 impact!)
  //    - Frames sx=26.7%..44.9% in POV-15 & 100% occludes legacy (-113.8, 14.2)!
  //    - High-contrast specular brushed stainless upper shaft, front-arc glossy
  //      white wrap w/ exposed chrome side reveals, clean satin plinth (no harsh
  //      black rim!), & luminous 3D recessed circular ceiling halo well.
  // ==========================================================================
  const colX = -115.10;
  const colZ = 12.50;
  const colR = 0.65;
  const fgCeilH = 3.96; // Foreground corridor soffit height (y = 15.96m)
  const mainCeilH = 5.34; // Full Old Wing 1F storefront soffit height (y = 17.34m)
  const haloR = 1.36;
  const camX = -116.8, camZ = 9.4;
  const thetaToCam = Math.atan2(camX - colX, camZ - colZ);

  {
    const drumGeo = new THREE.CylinderGeometry(colR, colR, fgCeilH + 0.36, 28, 1, true);
    const drum = addMesh(drumGeo, brushedChromeMat, colX, fy + (fgCeilH + 0.36) * 0.5, colZ);
    drum.rotation.y = thetaToCam - Math.PI * 0.32;

    // Clean brushed-stainless base kick-plinth (NO harsh black rim line!)
    addMesh(new THREE.CylinderGeometry(colR + 0.014, colR + 0.020, 0.16, 28), satinChromeMat, colX, fy + 0.08, colZ);

    // Front-arc curved glossy white lower wrap leaving vertical brushed-chrome flanks exposed
    const sleeveH = 2.46;
    const sleeveY = fy + 0.16 + sleeveH * 0.5;
    const arcLen = 1.78;
    const arcStart = thetaToCam - arcLen * 0.5;
    const sleeveGeo = new THREE.CylinderGeometry(colR + 0.015, colR + 0.015, sleeveH, 22, 1, true, arcStart, arcLen);
    addMesh(sleeveGeo, glossWhiteSleeveMat, colX, sleeveY, colZ);

    for (const edgeAng of [arcStart, arcStart + arcLen]) {
      const ex = colX + Math.sin(edgeAng) * (colR + 0.008);
      const ez = colZ + Math.cos(edgeAng) * (colR + 0.008);
      addMesh(new THREE.BoxGeometry(0.020, sleeveH, 0.020), glossWhiteSleeveMat, ex, sleeveY, ez, 0, edgeAng, 0);
    }
    const trimLipGeo = new THREE.TorusGeometry(colR + 0.011, 0.009, 6, 28);
    addMesh(trimLipGeo, satinChromeMat, colX, fy + 0.16 + sleeveH, colZ, Math.PI / 2, 0, 0);
    addMesh(trimLipGeo, satinChromeMat, colX, fy + 0.16, colZ, Math.PI / 2, 0, 0);

    // Subtle recessed white electrical wall-outlet plate on lower-right chrome reveal
    const outAng = arcStart - 0.14;
    addMesh(
      new THREE.BoxGeometry(0.082, 0.082, 0.010),
      glossWhiteSleeveMat,
      colX + Math.sin(outAng) * (colR + 0.005),
      fy + 0.34,
      colZ + Math.cos(outAng) * (colR + 0.005),
      0, outAng, 0
    );

    // Soft grounded floor contact AO under column (y = fy + 0.027, above Reflector!)
    addMesh(new THREE.PlaneGeometry(colR * 3.0, colR * 3.0), aoShadowMat, colX, fy + 0.027, colZ, -Math.PI / 2, 0, 0);

    // ---- LUMINOUS 3D RECESSED CIRCULAR CEILING HALO WELL ----
    const recessH = 0.28;
    addMesh(new THREE.RingGeometry(colR * 0.96, haloR + 0.03, 32), haloGlowMat, colX, fy + fgCeilH + recessH, colZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.CylinderGeometry(haloR, haloR, recessH + 0.02, 32, 1, true), haloWellWallMat, colX, fy + fgCeilH + recessH * 0.5, colZ);
    // Clean drywall bevel rim + luminous cool-white hidden cove light ring around column top
    addMesh(new THREE.TorusGeometry(haloR, 0.026, 6, 32), drywallCeilMat, colX, fy + fgCeilH, colZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.TorusGeometry(colR + 0.06, 0.044, 6, 28), coolCoveLedMat, colX, fy + fgCeilH + recessH - 0.03, colZ, Math.PI / 2, 0, 0);
    // Soft outer luminous glow collar just inside halo perimeter for realistic cove spill!
    addMesh(new THREE.TorusGeometry(haloR - 0.06, 0.030, 6, 32), coolCoveLedMat, colX, fy + fgCeilH + 0.06, colZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. DEAD-SMOOTH MATTE-WHITE DRYWALL CEILING SOFFIT (ZERO CHECKERBOARD!)
  //    - Foreground coffer at y = 15.96m (z in [9.0, 15.8]) frames the circular
  //      column halo & pot lights in POV-15, while stepping cleanly UP at z=15.8
  //      to full 1F ceiling y = 17.34m (strictly ABOVE BUG-02's +32° top FOV!).
  //    - Continuous white aluminum egg-crate grille & warm linear fascia LED
  //      cove run cleanly along the storefront soffit line (y = 17.32m, z = 21.1).
  // ==========================================================================
  {
    const fgStepZ = 15.60;
    // Foreground dead-smooth matte-white drywall ceiling with true circular halo cutout
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(-125.0, 9.0);
    ceilShape.lineTo(-98.0, 9.0);
    ceilShape.lineTo(-98.0, fgStepZ);
    ceilShape.lineTo(-125.0, fgStepZ);
    ceilShape.closePath();

    const haloHole = new THREE.Path();
    haloHole.absarc(colX, colZ, haloR, 0, Math.PI * 2, true);
    ceilShape.holes.push(haloHole);

    addMesh(new THREE.ShapeGeometry(ceilShape, 28), drywallCeilMat, 0, fy + fgCeilH, 0, Math.PI / 2, 0, 0);

    // Clean vertical coffer riser stepping from y=15.96 up to y=17.34 at z=15.60 + warm architectural cove lip!
    const stepH = mainCeilH - fgCeilH;
    addMesh(new THREE.PlaneGeometry(27.0, stepH), drywallCeilMat, -111.5, fy + fgCeilH + stepH * 0.5, fgStepZ, 0, Math.PI, 0);
    addMesh(new THREE.BoxGeometry(27.0, 0.055, 0.08), warmCoveLedMat, -111.5, fy + fgCeilH + 0.06, fgStepZ + 0.04);

    // Upper dead-smooth matte-white drywall ceiling from z=15.60 to z=21.75 (cleanly ABOVE F140B & F140A fascias!)
    addMesh(new THREE.PlaneGeometry(27.0, 6.2), drywallCeilMat, -111.5, fy + mainCeilH, 18.68, Math.PI / 2, 0, 0);

    // Left corridor recessed cool-white linear ceiling light trough (sx=0..28%, sy=21..26% in POV-15; invisible in BUG-02!)
    const coveLen = 10.2;
    const coveX = -109.2, coveZ = 14.45;
    addMesh(new THREE.BoxGeometry(coveLen, 0.09, 0.36), drywallCeilMat, coveX, fy + fgCeilH - 0.045, coveZ - 0.22);
    addMesh(new THREE.BoxGeometry(coveLen, 0.09, 0.36), drywallCeilMat, coveX, fy + fgCeilH - 0.045, coveZ + 0.22);
    addMesh(new THREE.PlaneGeometry(coveLen, 0.24), coolCoveLedMat, coveX, fy + fgCeilH - 0.012, coveZ, Math.PI / 2, 0, 0);

    // Crisp recessed circular LED pot downlights (soft satin-white bezels — zero dark rings!)
    const potBezelGeo = new THREE.TorusGeometry(0.112, 0.016, 6, 18);
    const potLensGeo = new THREE.CircleGeometry(0.102, 16);
    for (const [px, pz, py] of [
      [-112.4, 12.6, fy + fgCeilH],
      [-117.0, 13.4, fy + fgCeilH],
      [-119.5, 14.5, fy + fgCeilH],
      [-108.5, 16.4, fy + mainCeilH],
      [-105.0, 17.2, fy + mainCeilH],
      [-114.5, 18.6, fy + mainCeilH],
      [-117.5, 18.6, fy + mainCeilH],
      [-121.0, 18.6, fy + mainCeilH]
    ]) {
      addMesh(potBezelGeo, glossWhiteSleeveMat, px, py - 0.008, pz, Math.PI / 2, 0, 0);
      addMesh(potLensGeo, potLightLensMat, px, py - 0.012, pz, Math.PI / 2, 0, 0);
    }

    // Tiny subtle ceiling fire sprinklers
    const sprGeo = new THREE.CylinderGeometry(0.020, 0.014, 0.038, 6);
    for (const [sx, sz] of [[-112.0, 12.3], [-118.2, 13.3]]) {
      addMesh(sprGeo, satinChromeMat, sx, fy + fgCeilH - 0.019, sz);
    }

    // Continuous white aluminum egg-crate soffit ventilation grille running cleanly along storefront line!
    // Spans x in [-125.2, -110.5] at z = 20.95, y = 17.32 (cleanly ABOVE both HOOGA & MELVITA!)
    addMesh(new THREE.BoxGeometry(15.2, 0.04, 0.68), eggCrateMat, -117.8, fy + mainCeilH - 0.02, 20.95);
    addMesh(new THREE.BoxGeometry(15.2, 0.045, 0.032), satinChromeMat, -117.8, fy + mainCeilH - 0.02, 20.60);
    addMesh(new THREE.BoxGeometry(15.2, 0.045, 0.032), satinChromeMat, -117.8, fy + mainCeilH - 0.02, 21.30);
  }

  // ==========================================================================
  // 3. F140B HOOGA — STRICTLY CONFINED INSIDE REAL STORE FOOTPRINT!
  //    Store bounds (mallLayout.js): x in [-119.04, -113.00], z = 22.2..25.65
  //    Local hoogaG: origin (-116.02, fy, 22.20), rotation.y = Math.PI
  //      local +X -> world -X (Left -> Right on screen!)
  //      local +Z -> world -Z (Outward toward corridor/camera!)
  //      local x in [-2.98, +2.98] -> world x in [-119.00, -113.04] (ZERO bleed into F140A MELVITA!)
  //      local z in [-3.25, +0.60] -> world z in [21.60, 25.45] (ZERO protrusion into concourse!)
  // ==========================================================================
  const hoogaG = new THREE.Group();
  hoogaG.position.set(-116.02, fy, 22.20);
  hoogaG.rotation.set(0, Math.PI, 0);
  group.add(hoogaG);

  const storeW = 5.96; // fits strictly inside 6.04m F140B bay (leaves 0.32m marble demising wall 100% crisp!)
  const innerW = 5.42; // inside side party walls (world x in [-118.73, -113.31])
  const eaveY = 3.95;
  const fasciaTop = 5.25;
  const fasciaH = fasciaTop - eaveY; // 1.30m matching mallArchitecture.js!

  // --- 3A. Warm Horizontal Dark-Walnut Timber Fascia + Glowing 3D 'H O O G A' Channel Letters + Warm LED Cove ---
  {
    // Flush dark-walnut horizontal timber cladding over F140B fascia front (local z = +0.55 -> world z = 21.65)
    addMesh(new THREE.BoxGeometry(storeW, fasciaH, 0.05), walnutFasciaMat, 0, eaveY + fasciaH * 0.5, 0.555, 0, 0, 0, hoogaG);
    // Crisp matte-black top & bottom fascia reveal trims
    addMesh(new THREE.BoxGeometry(storeW, 0.032, 0.07), matteBlackSteelMat, 0, fasciaTop - 0.015, 0.555, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW, 0.036, 0.07), matteBlackSteelMat, 0, eaveY + 0.018, 0.555, 0, 0, 0, hoogaG);
    // Warm linear recessed fascia LED cove strip crowning top of walnut fascia (world z = 21.60, y = 17.28)
    addMesh(new THREE.BoxGeometry(storeW, 0.075, 0.12), warmCoveLedMat, 0, fasciaTop + 0.04, 0.60, 0, 0, 0, hoogaG);

    // Wide-spaced glowing 3D extruded white 'H O O G A' channel letters mounted proud on walnut fascia!
    const letters = buildHoogaChannelLetters(THREE, hoogaLetterFaceMat, hoogaLetterSideMat);
    letters.position.set(-1.62, eaveY + fasciaH * 0.50, 0.585);
    hoogaG.add(letters);
  }

  // --- 3B. TRUE 3D VOLUMETRIC DRIED FOLIAGE CLUSTERS + TRACK SPOTLIGHTS UNDER EAVE ---
  //     (Replaces flat stretched leaf plane w/ 3D crossed botanical sprigs, sculpted pampas plumes & fairy lights!)
  {
    // Matte-black ceiling track rail + 5 angled spotlights inside upper F140B opening (world z = 22.45)
    addMesh(new THREE.BoxGeometry(innerW - 0.12, 0.045, 0.055), matteBlackSteelMat, 0, eaveY - 0.14, -0.25, 0, 0, 0, hoogaG);
    const spotGeo = new THREE.CylinderGeometry(0.040, 0.046, 0.12, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.035, 8);
    for (let sx = -2.1; sx <= 2.1; sx += 1.05) {
      addMesh(spotGeo, matteBlackSteelMat, sx, eaveY - 0.21, -0.25, 0.38, 0, 0, hoogaG);
      addMesh(spotLensGeo, potLightLensMat, sx, eaveY - 0.26, -0.29, 0.38 + Math.PI / 2, 0, 0, hoogaG);
    }

    // 3D Volumetric Dried Botanical Ceiling Clusters (crossed alpha-sprig cards + 3D pampas plume cones + fairy pearls!)
    const sprigGeo = new THREE.PlaneGeometry(0.56, 0.58);
    const plumeGeo = new THREE.ConeGeometry(0.075, 0.42, 5);
    const bushGeo = new THREE.OctahedronGeometry(0.16, 0);
    const fairyGeo = new THREE.OctahedronGeometry(0.020, 0);
    for (let i = 0; i < 14; i++) {
      const fx = -2.35 + (i / 13) * 4.70;
      const fz = -0.32 - (i % 3) * 0.24;
      const fyLoc = eaveY - 0.32 - (i % 2) * 0.10;
      const yaw = (i * 1.17) % Math.PI;
      // Criss-crossed 3D sprig pair (full volume from every angle!)
      addMesh(sprigGeo, sprigMat, fx, fyLoc, fz, 0.12, yaw, (i % 2 ? 0.14 : -0.14), hoogaG);
      addMesh(sprigGeo, sprigMat, fx, fyLoc, fz, -0.10, yaw + Math.PI * 0.5, 0.08, hoogaG);
      // 3D volumetric dried olive foliage knot & golden pampas plume
      addMesh(bushGeo, driedOliveMat, fx, eaveY - 0.16, fz, i * 0.4, i * 0.7, 0, hoogaG);
      addMesh(plumeGeo, pampasPlumeMat, fx + 0.10, fyLoc - 0.08, fz - 0.05, Math.PI + 0.25, i * 0.9, (i % 2 ? 0.32 : -0.32), hoogaG);
      // Warm glowing fairy-light pearl tucked inside foliage
      if (i % 2 === 0) {
        addMesh(fairyGeo, candleFlameMat, fx - 0.06, fyLoc - 0.14, fz + 0.06, 0, 0, 0, hoogaG);
      }
    }
  }

  // --- 3C. Recessed Interior Envelope (Pale-Ash Floor, Dark Threshold, Warm-Grazed Rear Wall) ---
  {
    // Pale-ash Nordic showroom floor (y = 0.076, cleanly above mallArchitecture intFloor at 0.072!)
    addMesh(new THREE.BoxGeometry(innerW, 0.010, 3.05), showroomFloorMat, 0, 0.076, -1.52, 0, 0, 0, hoogaG);
    // Dark-espresso threshold border strip flush inside portal (world z = 21.76..22.14, ZERO corridor jut!)
    addMesh(new THREE.BoxGeometry(storeW - 0.08, 0.012, 0.40), darkThresholdMat, 0, 0.078, 0.26, 0, 0, 0, hoogaG);
    // Moody dark ceiling panel cleanly inside F140B
    addMesh(new THREE.PlaneGeometry(innerW, 3.0), darkSideWallMat, 0, eaveY - 0.11, -1.50, Math.PI / 2, 0, 0, hoogaG);

    // Warm-Grazed Dark-Walnut/Espresso Rear Wall at local z = -2.76 (world z = 24.96)
    // CLEANLY MASKS legacy zone-oldwing-1f-3f.js shelves (z=25.15) & wrong "Finding Hygge" quote (z=25.05)!
    addMesh(new THREE.PlaneGeometry(innerW, eaveY - 0.12), grazedRearWallMat, 0, (eaveY - 0.12) * 0.5 + 0.06, -2.76, 0, 0, 0, hoogaG);

    // Warm sunlit botanical-arch plaster feature panel on East (left) return wall inside F140B
    addMesh(new THREE.PlaneGeometry(2.55, 3.45), warmArtWallMat, -innerW * 0.5 + 0.02, 1.82, -1.48, 0, Math.PI / 2, 0, hoogaG);
    // Warm dark side panel on West (right) return wall inside F140B
    addMesh(new THREE.PlaneGeometry(2.55, 3.45), darkSideWallMat, innerW * 0.5 - 0.02, 1.82, -1.48, 0, -Math.PI / 2, 0, hoogaG);
  }

  // --- 3D. Rear 5x4 Backlit Ceramic/Diffuser Shelving Wall + Glowing Cursive Neon Quote ---
  //     Positioned cleanly at local z = -2.74..-2.40 (world z = 24.60..24.94)
  //     Neon quote centered at y = 2.42 (world y = 14.42 -> 100% CLEAR BELOW doorTransomBar y=14.66 in BOTH cameras!)
  {
    const shW = 5.08, shH = 1.96, shZ = -2.72;
    addMesh(new THREE.PlaneGeometry(shW, shH), backlitShelvesMat, 0, 0.16 + shH * 0.5, shZ, 0, 0, 0, hoogaG);

    const cols = 5, rows = 4;
    const vPostGeo = new THREE.BoxGeometry(0.032, shH + 0.03, 0.30);
    for (let c = 0; c <= cols; c++) {
      const vx = -shW * 0.5 + (c / cols) * shW;
      addMesh(vPostGeo, matteBlackSteelMat, vx, 0.16 + shH * 0.5, shZ + 0.14, 0, 0, 0, hoogaG);
    }
    const hShelfGeo = new THREE.BoxGeometry(shW + 0.03, 0.032, 0.30);
    for (let r = 0; r <= rows; r++) {
      const hy = 0.16 + (r / rows) * shH;
      addMesh(hShelfGeo, matteBlackSteelMat, 0, hy, shZ + 0.14, 0, 0, 0, hoogaG);
    }

    // 3D Curated HOOGA Ceramics, Reed Diffusers, Gift Boxes & Lit Candles on Shelving Tiers
    const boxGeo = new THREE.BoxGeometry(0.22, 0.17, 0.16);
    const vaseGeo = new THREE.CylinderGeometry(0.038, 0.058, 0.19, 7);
    const diffGeo = new THREE.CylinderGeometry(0.032, 0.038, 0.12, 6);
    const reedGeo = new THREE.BoxGeometry(0.006, 0.18, 0.006);
    const merchMats = [ceramicWhiteMat, sageBoxMat, amberGlassMat, terracottaPotMat, creamPillowMat];
    for (let r = 0; r < rows; r++) {
      const sy = 0.16 + (r / rows) * shH + 0.018;
      for (let c = 0; c < cols; c++) {
        const cx = -shW * 0.5 + ((c + 0.5) / cols) * shW;
        if ((r + c) % 2 === 0) {
          addMesh(boxGeo, merchMats[(r + c) % merchMats.length], cx - 0.24, sy + 0.085, shZ + 0.16, 0, 0.05, 0, hoogaG);
        } else {
          addMesh(vaseGeo, ceramicWhiteMat, cx - 0.24, sy + 0.095, shZ + 0.16, 0, 0, 0, hoogaG);
        }
        addMesh(diffGeo, amberGlassMat, cx + 0.02, sy + 0.060, shZ + 0.18, 0, 0, 0, hoogaG);
        for (const ang of [-0.20, 0.20]) {
          addMesh(reedGeo, warmOakMat, cx + 0.02 + ang * 0.05, sy + 0.14, shZ + 0.18, 0, 0, ang, hoogaG);
        }
        addMesh(boxGeo, merchMats[(r * 2 + c + 1) % merchMats.length], cx + 0.26, sy + 0.075, shZ + 0.16, 0, -0.04, 0, hoogaG);
      }
    }

    // Glowing Warm-White Cursive Neon Script Quote RIGHT ABOVE Backlit Shelves (100% clear of transom & foliage!)
    addMesh(new THREE.PlaneGeometry(4.55, 0.62), neonQuoteMat, 0, 2.42, shZ + 0.12, 0, 0, 0, hoogaG);
  }

  // --- 3E. LEFT (EAST) OPEN CURVED DRAPED LINEN ARCH & WARM-OAK CANDLE/DIFFUSER CONSOLE ---
  //     (Replaces primitive ConeGeometry teepee with graceful open side-parted curved cream cloth drapes
  //      framing a sunlit warm-oak table stocked w/ glowing pillar candles, ceramic vessels & diffusers!)
  {
    const tblX = -1.96; // world x = -114.06 (cleanly East of bed, inside F140B!)
    const tblZ = -1.18; // world z = 23.38 (cleanly behind glass sidelight & door return!)
    const tblW = 1.24, tblD = 0.72, tblH = 0.78;

    // Grounded soft AO contact shadow on showroom floor
    addMesh(new THREE.PlaneGeometry(1.75, 1.25), aoShadowMat, tblX, 0.084, tblZ, -Math.PI / 2, 0, 0, hoogaG);

    // Matte-black steel slim frame legs + stepped warm-oak tabletop + lower oak shelf
    const legGeo = new THREE.BoxGeometry(0.036, tblH, 0.036);
    for (const lx of [-tblW * 0.45, tblW * 0.45]) {
      for (const lz of [-tblD * 0.42, tblD * 0.42]) {
        addMesh(legGeo, matteBlackSteelMat, tblX + lx, 0.08 + tblH * 0.5, tblZ + lz, 0, 0, 0, hoogaG);
      }
    }
    addMesh(new THREE.BoxGeometry(tblW, 0.042, tblD), warmOakMat, tblX, 0.08 + tblH, tblZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(tblW - 0.14, 0.030, tblD - 0.16), warmOakMat, tblX, 0.36, tblZ, 0, 0, 0, hoogaG);

    // Slim champagne-gold overhead drapery canopy arch frame rising cleanly above table
    const archH = 2.68;
    for (const lx of [-tblW * 0.48, tblW * 0.48]) {
      addMesh(new THREE.CylinderGeometry(0.015, 0.015, archH - 0.08, 8), champagneBrassMat, tblX + lx, archH * 0.5 + 0.04, tblZ - 0.28, 0, 0, 0, hoogaG);
    }
    addMesh(new THREE.CylinderGeometry(0.016, 0.016, tblW + 0.06, 8), champagneBrassMat, tblX, archH, tblZ - 0.28, 0, 0, Math.PI / 2, hoogaG);

    // TWO GRACEFUL OPEN CURVED CLOTH DRAPES (side-parted left & right swags — 100% OPEN center view of table!)
    for (const side of [-1, 1]) {
      const drapeH = archH - 0.34;
      const dGeo = new THREE.PlaneGeometry(0.56, drapeH, 4, 8);
      const dp = dGeo.attributes.position;
      for (let i = 0; i < dp.count; i++) {
        const px = dp.getX(i), py = dp.getY(i);
        const tDown = 0.5 - py / drapeH; // 0 at top bar -> 1 at bottom hem
        // Graceful S-curve parted swoop bowing outward at mid-height & cascading cleanly over tabletop edge!
        const swoopOut = side * Math.sin(tDown * Math.PI * 0.88) * 0.34;
        const forwardFlow = Math.pow(tDown, 1.3) * 0.42;
        const pleat = Math.sin(px * 22.0) * 0.026 * (0.35 + tDown * 0.65);
        dp.setXYZ(i, px * (0.72 + tDown * 0.32) + swoopOut, py, forwardFlow + pleat);
      }
      dGeo.computeVertexNormals();
      addMesh(dGeo, drapedFabricMat, tblX + side * 0.28, 0.34 + drapeH * 0.5, tblZ - 0.26, 0, side * -0.18, 0, hoogaG);
    }

    // Soft cream linen table runner + curated lit candles, diffusers & stoneware vessels!
    addMesh(new THREE.BoxGeometry(tblW * 0.72, 0.018, tblD + 0.14), drapedFabricMat, tblX, 0.08 + tblH + 0.028, tblZ + 0.04, 0, 0, 0, hoogaG);
    const topY = 0.08 + tblH + 0.036;
    // Lit pillar candles w/ glowing warm flames!
    for (const [cx, cz, ch] of [[-0.32, 0.08, 0.16], [-0.20, 0.14, 0.11], [0.24, 0.06, 0.14]]) {
      addMesh(new THREE.CylinderGeometry(0.036, 0.038, ch, 10), ceramicWhiteMat, tblX + cx, topY + ch * 0.5, tblZ + cz, 0, 0, 0, hoogaG);
      addMesh(new THREE.SphereGeometry(0.016, 6, 5), candleFlameMat, tblX + cx, topY + ch + 0.018, tblZ + cz, 0, 0, 0, hoogaG);
    }
    // Amber glass diffuser + wooden tray + ceramic vase + folded sage throw on lower shelf
    addMesh(new THREE.CylinderGeometry(0.040, 0.046, 0.13, 8), amberGlassMat, tblX + 0.04, topY + 0.065, tblZ + 0.10, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.048, 0.072, 0.22, 10), ceramicWhiteMat, tblX + 0.38, topY + 0.11, tblZ - 0.04, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.26, 0.14, 0.22), sageBoxMat, tblX - 0.05, topY + 0.07, tblZ - 0.10, 0, 0.14, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.32), creamPillowMat, tblX - 0.18, 0.44, tblZ + 0.02, 0, 0.08, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.32, 0.16, 0.28), terracottaPotMat, tblX + 0.24, 0.45, tblZ - 0.02, 0, -0.06, 0, hoogaG);

    // Round cream bouclé pouf tucked beside console
    addMesh(new THREE.CylinderGeometry(0.22, 0.20, 0.34, 14), creamPillowMat, tblX - 0.48, 0.25, tblZ + 0.42, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), creamPillowMat, tblX - 0.48, 0.42, tblZ + 0.42, 0, 0, 0, hoogaG);
  }

  // --- 3F. CENTER-RIGHT SCULPTED MATTE-BLACK FOUR-POSTER BED IN SOFT LAVENDER-GREY LINENS ---
  //     Cleanly aligned over & 100% ENCASING legacy zone-oldwing-1f-3f.js bed (world x=-115.8, z=24.0)
  //     so ZERO duplicate posts or boxy legacy mattresses ever poke through!
  {
    // Local x = -0.22 -> world x = -115.80; local z = -1.78 -> world z = 23.98!
    const bedX = -0.22;
    const bedZ = -1.78;
    const bedW = 1.94; // matches & encases legacy 1.92m post spacing!
    const bedL = 2.08; // matches & encases legacy 2.08m post spacing!
    const postH = 2.16; // taller than legacy 2.05m posts!

    const bedG = new THREE.Group();
    bedG.position.set(bedX, 0.082, bedZ);
    hoogaG.add(bedG);

    // Grounded soft AO pad beneath bed
    addMesh(new THREE.PlaneGeometry(bedW + 0.75, bedL + 0.55), aoShadowMat, 0, 0.004, 0, -Math.PI / 2, 0, 0, bedG);

    // Sleek matte-black square-tube four-poster canopy frame (0.068m tube 100% swallows legacy 0.028m cylinder!)
    const sqTube = 0.068;
    const postGeo = new THREE.BoxGeometry(sqTube, postH, sqTube);
    for (const bx of [-bedW * 0.5, bedW * 0.5]) {
      for (const bz of [-bedL * 0.5, bedL * 0.5]) {
        addMesh(postGeo, matteBlackSteelMat, bx, postH * 0.5, bz, 0, 0, 0, bedG);
      }
      addMesh(new THREE.BoxGeometry(0.056, 0.056, bedL + sqTube), matteBlackSteelMat, bx, postH, 0, 0, 0, 0, bedG);
      addMesh(new THREE.BoxGeometry(0.056, 0.065, bedL + sqTube), matteBlackSteelMat, bx, 0.16, 0, 0, 0, 0, bedG);
    }
    for (const bz of [-bedL * 0.5, bedL * 0.5]) {
      addMesh(new THREE.BoxGeometry(bedW + sqTube, 0.056, 0.056), matteBlackSteelMat, 0, postH, bz, 0, 0, 0, bedG);
      addMesh(new THREE.BoxGeometry(bedW + sqTube, 0.068, 0.056), matteBlackSteelMat, 0, 0.18, bz, 0, 0, 0, bedG);
    }
    // Warm dark-walnut upholstered headboard at rear (-Z) encasing legacy headboard
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 1.06, 0.12), walnutFasciaMat, 0, 0.74, -bedL * 0.45, 0, 0, 0, bedG);

    // Upholstered bed platform base + plush mattress encasing legacy boxes
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 0.34, bedL - 0.04), darkSideWallMat, 0, 0.22, 0, 0, 0, 0, bedG);
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 0.24, bedL - 0.06), creamPillowMat, 0, 0.46, 0, 0, 0, 0, bedG);

    // Softly Sculpted Rounded Lavender-Grey Duvet (replaces boxy slabs!)
    const duvetGeo = createSoftDuvetGeo(THREE, bedW + 0.06, 0.30, bedL - 0.04);
    addMesh(duvetGeo, lavenderLinenMat, 0, 0.66, 0.02, 0, 0, 0, bedG);

    // Soft folded pale-lilac knit throw blanket draped across foot (+Z) of bed
    const throwGeo = createSoftDuvetGeo(THREE, bedW + 0.10, 0.12, 0.72);
    addMesh(throwGeo, paleLilacThrowMat, 0, 0.78, 0.44, 0, 0, 0, bedG);

    // 4 Realistic Plump Piped Horizontal Cushions propped against rear headboard (NO giant upright eggs!)
    const bigPillowGeo = createPlumpCushionGeo(THREE, 0.78, 0.42, 0.22);
    const frontPillowGeo = createPlumpCushionGeo(THREE, 0.56, 0.34, 0.18);
    const accentCushGeo = createPlumpCushionGeo(THREE, 0.38, 0.34, 0.16);
    for (const px of [-0.46, 0.46]) {
      addMesh(bigPillowGeo, creamPillowMat, px, 0.96, -0.72, -0.26, 0, 0, bedG);
      addMesh(frontPillowGeo, lavenderLinenMat, px, 0.90, -0.50, -0.34, px < 0 ? 0.08 : -0.08, 0, bedG);
    }
    addMesh(accentCushGeo, heatherGreyPillowMat, 0.02, 0.86, -0.32, -0.40, 0.06, 0.04, bedG);
  }

  // --- 3G. RIGHT (WEST) BEDSIDE STOOL, GLOWING LAMP & REFLECTIVE LEANING CHAMPAGNE-GOLD MIRROR ---
  //     Positioned cleanly inside F140B West wing (local x in [+0.95, +2.55] -> world x in [-118.57, -116.97])!
  {
    // Bedside stool / nightstand beside West side of four-poster bed
    const stX = 1.38, stZ = -1.22;
    addMesh(new THREE.PlaneGeometry(0.85, 0.85), aoShadowMat, stX, 0.084, stZ, -Math.PI / 2, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.26, 0.26, 0.036, 16), warmOakMat, stX, 0.54, stZ, 0, 0, 0, hoogaG);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      addMesh(
        new THREE.CylinderGeometry(0.015, 0.013, 0.48, 6),
        matteBlackSteelMat,
        stX + Math.cos(a) * 0.15, 0.30, stZ + Math.sin(a) * 0.15,
        Math.sin(a) * 0.10, 0, -Math.cos(a) * 0.10,
        hoogaG
      );
    }
    // Warm glowing Scandinavian frosted-glass globe bedside lamp + ceramic diffuser!
    addMesh(new THREE.CylinderGeometry(0.048, 0.058, 0.12, 10), warmOakMat, stX - 0.05, 0.62, stZ - 0.02, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.095, 12, 10), potLightLensMat, stX - 0.05, 0.74, stZ - 0.02, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.032, 0.036, 0.11, 8), amberGlassMat, stX + 0.09, 0.61, stZ + 0.06, 0, 0, 0, hoogaG);

    // Leaning Champagne-Gold Full-Length Mirror WITH Reflective Tinted Mirror Glass Inside (NO empty wire frame!)
    const mirG = new THREE.Group();
    mirG.position.set(2.14, 0.90, -1.28);
    mirG.rotation.set(-0.16, -0.34, 0);
    hoogaG.add(mirG);
    const mW = 0.62, mH = 1.66;
    // Reflective mirror glass pane + dark backing plate
    addMesh(new THREE.PlaneGeometry(mW - 0.04, mH - 0.04), mirrorGlassMat, 0, 0, 0.008, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW - 0.02, mH - 0.02, 0.014), matteBlackSteelMat, 0, 0, -0.004, 0, 0, 0, mirG);
    // Beveled champagne-brass outer frame rails
    addMesh(new THREE.BoxGeometry(0.028, mH, 0.034), champagneBrassMat, -mW * 0.5, 0, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(0.028, mH, 0.034), champagneBrassMat, mW * 0.5, 0, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW + 0.028, 0.028, 0.034), champagneBrassMat, 0, mH * 0.5, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW + 0.028, 0.028, 0.034), champagneBrassMat, 0, -mH * 0.5, 0, 0, 0, 0, mirG);
  }

  // ==========================================================================
  // 4. LEFT-BACKGROUND OLD WING CORRIDOR VISTA (sx = 0%..27% in POV-15)
  //    Strictly East of BUG-02's left frustum edge -> 100% INVISIBLE in BUG-02!
  //    - Dark-maroon 'Level 1' hanging sign
  //    - Brushed-chrome square corridor pier w/ clean satin plinth
  //    - Warm yellow-orange directory totem (pushed deeper clear of NPC route!)
  //    - Glazed Old Wing escalator bank + sweeping curved chrome underside soffit
  //    - Softly lit glazed mall shopfront vista behind escalator (NO flat dark wall!)
  // ==========================================================================
  {
    // 4A. Dark-Maroon 'Level 1' Hanging Old Wing Wayfinding Sign (sx=9.5..23% in POV-15, sx=-126% in BUG-02!)
    const signX = -108.35, signZ = 16.55, signY = fy + 3.44;
    const signW = 3.15, signH = 0.54;
    const signG = new THREE.Group();
    signG.position.set(signX, signY, signZ);
    signG.rotation.set(0, Math.PI - 0.12, 0);
    group.add(signG);
    addMesh(
      new THREE.BoxGeometry(signW, signH, 0.11),
      [maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonSignFaceMat, maroonSignFaceMat],
      0, 0, 0, 0, 0, 0, signG
    );
    const rodH = (fy + mainCeilH) - (signY + signH * 0.5);
    for (const rx of [-signW * 0.38, signW * 0.38]) {
      addMesh(new THREE.CylinderGeometry(0.015, 0.015, rodH, 6), matteBlackSteelMat, rx, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signG);
    }

    // 4B. Brushed-Chrome Square Corridor Pier (sx=4.5..8.2% in POV-15, sx=-115% in BUG-02!)
    const pierX = -104.25, pierZ = 17.85;
    addMesh(new THREE.BoxGeometry(0.64, mainCeilH, 0.64), brushedChromeMat, pierX, fy + mainCeilH * 0.5, pierZ, 0, 0.12, 0);
    addMesh(new THREE.BoxGeometry(0.67, 0.15, 0.67), satinChromeMat, pierX, fy + 0.075, pierZ, 0, 0.12, 0);
    addMesh(new THREE.PlaneGeometry(1.30, 1.30), aoShadowMat, pierX, fy + 0.027, pierZ, -Math.PI / 2, 0, 0);

    // 4C. Warm Yellow-Orange Directory Totem (pulled back to z=18.95 clear of z=16.8 NPC walkway!)
    const standG = new THREE.Group();
    standG.position.set(-106.85, fy, 18.95);
    standG.rotation.set(0, Math.PI - 0.10, 0);
    group.add(standG);
    addMesh(
      new THREE.BoxGeometry(0.66, 1.92, 0.14),
      [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, promoStandMat, matteBlackSteelMat],
      0, 1.30, 0, 0, 0, 0, standG
    );
    addMesh(new THREE.BoxGeometry(0.74, 0.34, 0.30), matteBlackSteelMat, 0, 0.17, 0, 0, 0, 0, standG);
    addMesh(new THREE.PlaneGeometry(1.10, 0.68), aoShadowMat, 0, 0.027, 0, -Math.PI / 2, 0, 0, standG);

    // 4D. Glazed Old Wing Escalator Bank + Sweeping Curved Chrome Soffit + Lit Glass Shopfront Vista Behind!
    //     Strictly confined East of x = -111.0 at z = 19.6..21.2 -> 100% OFF-SCREEN LEFT in BUG-02!
    const escG = new THREE.Group();
    escG.position.set(-105.6, fy, 19.65);
    escG.rotation.set(0, Math.PI - 0.08, 0);
    group.add(escG);

    // Softly illuminated glazed Old Wing shopfront vista wall behind the escalator (NO flat dark slab!)
    addMesh(new THREE.PlaneGeometry(11.4, mainCeilH), corridorVistaMat, -0.4, mainCeilH * 0.5, -1.55, 0, 0, 0, escG);

    // Ascending glazed diagonal escalator bank
    const runLen = 5.6, riseH = 3.55;
    const slopeAng = Math.atan2(riseH, runLen);
    const diagLen = Math.hypot(runLen, riseH);
    const escMidX = -1.65, escMidY = riseH * 0.5 + 0.25;

    addMesh(new THREE.BoxGeometry(1.80, 0.22, 1.62), satinChromeMat, -5.25, 0.11, 0, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(0.18, 0.02, 1.44), escYellowCombMat, -4.45, 0.23, 0, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(diagLen, 0.60, 1.60), satinChromeMat, escMidX, escMidY - 0.12, 0, 0, 0, slopeAng, escG);

    const stepGeo = new THREE.BoxGeometry(0.35, 0.16, 1.30);
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14;
      addMesh(stepGeo, escTreadMat, -4.40 + t * (runLen - 0.28), 0.24 + t * (riseH - 0.15), 0, 0, 0, 0, escG);
    }

    const glassGeo = new THREE.BoxGeometry(diagLen + 0.36, 0.94, 0.030);
    const railGeo = new THREE.BoxGeometry(diagLen + 0.44, 0.065, 0.078);
    for (const gz of [-0.76, 0.76]) {
      addMesh(glassGeo, escGlassMat, escMidX, escMidY + 0.56, gz, 0, 0, slopeAng, escG);
      addMesh(railGeo, matteBlackSteelMat, escMidX, escMidY + 1.05, gz, 0, 0, slopeAng, escG);
      addMesh(new THREE.BoxGeometry(1.15, 0.065, 0.078), matteBlackSteelMat, -4.95, 1.02, gz, 0, 0, 0, escG);
      addMesh(new THREE.BoxGeometry(1.10, 0.86, 0.030), escGlassMat, -4.95, 0.56, gz, 0, 0, 0, escG);
    }

    // Sweeping Curved Brushed-Chrome Escalator Underside Soffit descending cleanly behind hero column left edge!
    const soffitCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.10, 3.88, 0.42),
      new THREE.Vector3(2.25, 3.12, 0.48),
      new THREE.Vector3(3.45, 2.08, 0.54),
      new THREE.Vector3(4.65, 1.18, 0.58)
    ]);
    const soffitPts = soffitCurve.getPoints(10);
    for (let i = 0; i < soffitPts.length - 1; i++) {
      const a = soffitPts[i], b = soffitPts[i + 1];
      const segLen = a.distanceTo(b) + 0.06;
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      addMesh(new THREE.BoxGeometry(segLen, 0.56, 1.48), brushedChromeMat, mid.x, mid.y, mid.z, 0, 0, ang, escG);
      addMesh(new THREE.BoxGeometry(segLen, 0.040, 1.50), satinChromeMat, mid.x, mid.y - 0.29, mid.z, 0, 0, ang, escG);
    }

    // Subtle maroon/burgundy floor promotional sticker accent near hero column (replaces harsh black dash!)
    addMesh(new THREE.PlaneGeometry(0.42, 0.22), maroonDecalMat, -115.65, fy + 0.026, 15.15, -Math.PI / 2, 0, -0.25);
  }

  return { group };
}
