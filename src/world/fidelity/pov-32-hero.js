// ============================================================================
// POV-32 HERO MODULE — GF OVAL PARKSON ELITE 百盛 LUXURY COSMETICS PORTAL
// Photo-matched against 2025 1 Utama Walkthrough (turn_410_05741s.jpg)
// Locked Stage-A Camera: floor=1 (y=6.0), x=164.6, z=-15.2, yaw=-2.34, pitch=0.05
// ============================================================================

export const externalShowcaseLots = ['G320'];

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, alpha = false } = {}) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  if (!alpha) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.clearRect(0, 0, w, h);
  }
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// HIGH-RESOLUTION PROCEDURAL CANVAS2D TEXTURE PAINTERS
// ============================================================================

function createHoneyIvoryMarbleTex(THREE, repeatX, repeatY) {
  return makeCanvasTex(THREE, 1024, 512, (ctx, w, h) => {
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, '#f3ead9');
    baseGrad.addColorStop(0.5, '#ede0c8');
    baseGrad.addColorStop(1, '#f1e5cf');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle rectified 4x2 large-format Crema Marfil slab tonal variation
    const cols = 4;
    const rows = 2;
    const tw = w / cols;
    const th = h / rows;
    const tileTints = [
      'rgba(248,240,224,0.34)',
      'rgba(229,212,184,0.30)',
      'rgba(241,229,205,0.28)',
      'rgba(235,219,192,0.32)'
    ];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = tileTints[(r * 3 + c) % tileTints.length];
        ctx.fillRect(c * tw, r * th, tw, th);
        const cx = (c + 0.32 + ((r * 7 + c * 11) % 5) * 0.08) * tw;
        const cy = (r + 0.38 + ((r * 5 + c * 3) % 4) * 0.07) * th;
        const bloom = ctx.createRadialGradient(cx, cy, 8, cx, cy, tw * 0.62);
        bloom.addColorStop(0, 'rgba(214, 190, 152, 0.24)');
        bloom.addColorStop(0.6, 'rgba(232, 214, 184, 0.10)');
        bloom.addColorStop(1, 'rgba(232, 214, 184, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(c * tw, r * th, tw, th);
      }
    }

    // Organic translucent warm-caramel & champagne-taupe marble veining
    const seedVal = (n) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    for (let v = 0; v < 26; v++) {
      const y0 = seedVal(v * 3 + 1) * h;
      const y1 = y0 + (seedVal(v * 3 + 2) - 0.5) * 190;
      const y2 = y1 + (seedVal(v * 3 + 3) - 0.5) * 180;
      const y3 = y0 + (seedVal(v * 3 + 4) - 0.5) * 110;
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(186, 158, 118, 0.17)' : 'rgba(202, 178, 142, 0.14)';
      ctx.lineWidth = 4 + seedVal(v + 40) * 9;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.bezierCurveTo(w * 0.33, y1, w * 0.66, y2, w, y3);
      ctx.stroke();

      ctx.strokeStyle = v % 4 === 0 ? 'rgba(154, 126, 90, 0.22)' : 'rgba(255, 250, 240, 0.28)';
      ctx.lineWidth = 1.0 + seedVal(v + 80) * 1.4;
      ctx.beginPath();
      ctx.moveTo(0, y0 + 2);
      ctx.bezierCurveTo(w * 0.35, y1 - 4, w * 0.64, y2 + 5, w, y3 - 2);
      ctx.stroke();
    }

    // Ultra-fine warm-beige rectified marble grout lines
    ctx.strokeStyle = 'rgba(164, 144, 115, 0.34)';
    ctx.lineWidth = 2;
    for (let c = 1; c < cols; c++) {
      ctx.beginPath();
      ctx.moveTo(c * tw, 0);
      ctx.lineTo(c * tw, h);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * th);
      ctx.lineTo(w, r * th);
      ctx.stroke();
    }
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
  }, { repeatX, repeatY });
}

function createCrystalGlassBlockMaps(THREE) {
  const cols = 2;
  const rows = 11;

  const map = makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#5c5448';
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols;
    const rh = h / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 6;
        const y = r * rh + 6;
        const bw = cw - 12;
        const bh = rh - 12;

        // Outer glass-block bevel housing
        const outerG = ctx.createLinearGradient(x, y, x + bw, y + bh);
        outerG.addColorStop(0, '#fcf9f2');
        outerG.addColorStop(0.30, '#cac0b0');
        outerG.addColorStop(0.70, '#887e70');
        outerG.addColorStop(1, '#ebe2d0');
        ctx.fillStyle = outerG;
        ctx.fillRect(x, y, bw, bh);

        // Recessed faceted cut-crystal prism interior
        const ix = x + 13;
        const iy = y + 11;
        const iw = bw - 26;
        const ih = bh - 22;
        const prismG = ctx.createRadialGradient(
          ix + iw * 0.44, iy + ih * 0.42, 4,
          ix + iw * 0.5, iy + ih * 0.5, Math.max(iw, ih) * 0.68
        );
        prismG.addColorStop(0, '#fffef8');
        prismG.addColorStop(0.36, '#ebe3d2');
        prismG.addColorStop(0.72, '#a89f8f');
        prismG.addColorStop(1, '#6d6559');
        ctx.fillStyle = prismG;
        ctx.fillRect(ix, iy, iw, ih);

        // Faceted chamfer lines & optical glass caustic gleam
        ctx.strokeStyle = 'rgba(255, 253, 245, 0.78)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(ix + 1, iy + 1, iw - 2, ih - 2);
        ctx.strokeStyle = 'rgba(255, 248, 228, 0.40)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 4, y + 4); ctx.lineTo(ix, iy);
        ctx.moveTo(x + bw - 4, y + 4); ctx.lineTo(ix + iw, iy);
        ctx.moveTo(x + 4, y + bh - 4); ctx.lineTo(ix, iy + ih);
        ctx.moveTo(x + bw - 4, y + bh - 4); ctx.lineTo(ix + iw, iy + ih);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
        ctx.beginPath();
        ctx.ellipse(ix + iw * 0.34, iy + ih * 0.30, iw * 0.24, ih * 0.14, -0.25, 0, Math.PI * 2);
        ctx.fill();

        if ((r + c) % 2 === 0) {
          const sg = ctx.createRadialGradient(x + 4, y + 4, 1, x + 4, y + 4, 18);
          sg.addColorStop(0, '#ffffff');
          sg.addColorStop(0.35, 'rgba(255, 244, 214, 0.94)');
          sg.addColorStop(1, 'rgba(255, 244, 214, 0)');
          ctx.fillStyle = sg;
          ctx.fillRect(x - 14, y - 14, 36, 36);
        }
      }
    }
  });

  const emissiveMap = makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#1b1812';
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = (c + 0.5) * cw;
        const cy = (r + 0.5) * rh;
        const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, cw * 0.44);
        bg.addColorStop(0, 'rgba(255, 247, 224, 0.88)');
        bg.addColorStop(0.55, 'rgba(235, 216, 178, 0.42)');
        bg.addColorStop(1, 'rgba(80, 70, 54, 0.08)');
        ctx.fillStyle = bg;
        ctx.fillRect(c * cw + 6, r * rh + 6, cw - 12, rh - 12);

        const sx = c * cw + ((r % 2 === 0) ? 14 : cw - 14);
        const sy = r * rh + 12;
        const pg = ctx.createRadialGradient(sx, sy, 1, sx, sy, 20);
        pg.addColorStop(0, '#ffffff');
        pg.addColorStop(0.35, 'rgba(255, 248, 220, 0.96)');
        pg.addColorStop(1, 'rgba(255, 240, 200, 0)');
        ctx.fillStyle = pg;
        ctx.fillRect(sx - 20, sy - 20, 40, 40);
      }
    }
  });

  return { map, emissiveMap };
}

function createGoldCofferedColumnTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#b59d67');
    g.addColorStop(0.5, '#cbb47a');
    g.addColorStop(1, '#9d8450');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const step = 64;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const cx = x + step * 0.5;
        const cy = y + step * 0.5;
        ctx.fillStyle = ((x / step + y / step) % 2 === 0) ? 'rgba(255,244,205,0.28)' : 'rgba(116,94,52,0.24)';
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);

        ctx.strokeStyle = 'rgba(255, 248, 222, 0.44)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, y + 6);
        ctx.lineTo(x + step - 6, cy);
        ctx.lineTo(cx, y + step - 6);
        ctx.lineTo(x + 6, cy);
        ctx.closePath();
        ctx.stroke();

        const dot = ctx.createRadialGradient(cx, cy, 2, cx, cy, 18);
        dot.addColorStop(0, 'rgba(255, 251, 232, 0.75)');
        dot.addColorStop(0.55, 'rgba(218, 192, 128, 0.25)');
        dot.addColorStop(1, 'rgba(160, 134, 78, 0)');
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, { repeatX: 1, repeatY: 2.5 });
}

function createEliteChineseChannelTex(THREE, isReturnLayer) {
  return makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    const drawText = (fillStyle, strokeStyle, lineWidth) => {
      ctx.font = 'italic 600 156px Georgia, "Times New Roman", serif';
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.strokeText('Elite', 28, h * 0.53);
      }
      ctx.fillStyle = fillStyle;
      ctx.fillText('Elite', 28, h * 0.53);

      ctx.font = '700 154px "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.strokeText('百盛', 475, h * 0.52);
      }
      ctx.fillStyle = fillStyle;
      ctx.fillText('百盛', 475, h * 0.52);
    };

    if (isReturnLayer) {
      drawText('#25282e', '#1a1c20', 16);
    } else {
      const metalGrad = ctx.createLinearGradient(0, 20, 0, h - 20);
      metalGrad.addColorStop(0, '#ffffff');
      metalGrad.addColorStop(0.45, '#eef2f6');
      metalGrad.addColorStop(0.75, '#d5dde6');
      metalGrad.addColorStop(1, '#f8fafc');
      drawText(metalGrad, '#22262c', 12);
    }
  }, { alpha: true });
}

function createSKIIPortraitLightboxTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.52, h * 0.42, 24, w * 0.5, h * 0.5, w * 0.68);
    bg.addColorStop(0, '#fff9f6');
    bg.addColorStop(0.48, '#f6e4dd');
    bg.addColorStop(0.85, '#e2c2ba');
    bg.addColorStop(1, '#c99f98');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const [bx, by, br, op] of [
      [82, 92, 68, 0.34], [435, 118, 86, 0.28], [412, 380, 96, 0.22], [115, 420, 74, 0.25]
    ]) {
      const bk = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      bk.addColorStop(0, `rgba(255,255,255,${op})`);
      bk.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = bk;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    // Flowing dark espresso-chestnut hair framing portrait
    const hairGrad = ctx.createLinearGradient(30, 20, 290, 480);
    hairGrad.addColorStop(0, '#2c1e1a');
    hairGrad.addColorStop(0.5, '#19110f');
    hairGrad.addColorStop(1, '#3c2924');
    ctx.fillStyle = hairGrad;
    ctx.beginPath();
    ctx.moveTo(45, 512);
    ctx.bezierCurveTo(22, 310, 48, 92, 198, 66);
    ctx.bezierCurveTo(306, 52, 355, 128, 342, 246);
    ctx.bezierCurveTo(334, 345, 315, 445, 338, 512);
    ctx.closePath();
    ctx.fill();

    // Sculpted neck & studio silk-cream drape
    const skinNeck = ctx.createLinearGradient(150, 325, 315, 512);
    skinNeck.addColorStop(0, '#d8a996');
    skinNeck.addColorStop(0.45, '#f2cfc0');
    skinNeck.addColorStop(1, '#fce6dc');
    ctx.fillStyle = skinNeck;
    ctx.beginPath();
    ctx.moveTo(156, 335);
    ctx.bezierCurveTo(158, 412, 112, 445, 76, 512);
    ctx.lineTo(426, 512);
    ctx.bezierCurveTo(395, 445, 335, 405, 292, 335);
    ctx.closePath();
    ctx.fill();

    const silkGrad = ctx.createLinearGradient(76, 445, 420, 512);
    silkGrad.addColorStop(0, '#f8f2ee');
    silkGrad.addColorStop(0.5, '#fffdfb');
    silkGrad.addColorStop(1, '#e8dcd6');
    ctx.fillStyle = silkGrad;
    ctx.beginPath();
    ctx.moveTo(58, 512);
    ctx.quadraticCurveTo(240, 430, 446, 512);
    ctx.closePath();
    ctx.fill();

    // Sculpted editorial 3/4 face portrait
    ctx.save();
    ctx.translate(226, 232);
    ctx.rotate(-0.14);

    const faceGrad = ctx.createRadialGradient(22, -26, 12, 0, 12, 145);
    faceGrad.addColorStop(0, '#fff4ee');
    faceGrad.addColorStop(0.45, '#f8d8c8');
    faceGrad.addColorStop(0.82, '#e2b29e');
    faceGrad.addColorStop(1, '#c8917d');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.moveTo(0, -124);
    ctx.bezierCurveTo(86, -122, 108, -42, 96, 36);
    ctx.bezierCurveTo(86, 102, 40, 134, 0, 138);
    ctx.bezierCurveTo(-48, 134, -92, 92, -98, 22);
    ctx.bezierCurveTo(-104, -52, -78, -124, 0, -124);
    ctx.closePath();
    ctx.fill();

    for (const [cx, cy, rx, ry] of [[-46, 26, 34, 22], [52, 22, 36, 24]]) {
      const bl = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
      bl.addColorStop(0, 'rgba(225, 125, 118, 0.34)');
      bl.addColorStop(1, 'rgba(225, 125, 118, 0)');
      ctx.fillStyle = bl;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const specG = ctx.createRadialGradient(34, -8, 2, 34, -8, 42);
    specG.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    specG.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specG;
    ctx.beginPath();
    ctx.arc(34, -8, 42, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows & expressive almond eyes w/ catchlights
    ctx.strokeStyle = '#3c2a24';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-66, -40); ctx.quadraticCurveTo(-36, -53, -12, -43);
    ctx.moveTo(18, -44); ctx.quadraticCurveTo(46, -54, 72, -39);
    ctx.stroke();

    for (const [ex, ey] of [[-39, -18], [43, -18]]) {
      ctx.strokeStyle = 'rgba(130, 82, 68, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex - 20, ey - 7); ctx.quadraticCurveTo(ex, ey - 16, ex + 20, ey - 6);
      ctx.stroke();

      ctx.fillStyle = '#fcf9f7';
      ctx.beginPath();
      ctx.moveTo(ex - 19, ey + 1);
      ctx.quadraticCurveTo(ex, ey - 12, ex + 19, ey + 1);
      ctx.quadraticCurveTo(ex, ey + 10, ex - 19, ey + 1);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#291b16';
      ctx.beginPath(); ctx.arc(ex + 2, ey, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0e0908';
      ctx.beginPath(); ctx.arc(ex + 2, ey, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex + 5, ey - 3, 2.4, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#1c1210';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(ex - 21, ey + 1); ctx.quadraticCurveTo(ex, ey - 13, ex + 22, ey);
      ctx.stroke();
    }

    // Softly shaded nose bridge & rose-coral lips
    ctx.strokeStyle = 'rgba(176, 124, 106, 0.46)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, -22); ctx.quadraticCurveTo(9, 12, 12, 24); ctx.quadraticCurveTo(3, 32, -8, 26);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 250, 246, 0.65)';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(5, 20); ctx.stroke();

    const lipGrad = ctx.createLinearGradient(0, 56, 0, 86);
    lipGrad.addColorStop(0, '#c84b52');
    lipGrad.addColorStop(0.5, '#de656a');
    lipGrad.addColorStop(1, '#b63d46');
    ctx.fillStyle = lipGrad;
    ctx.beginPath();
    ctx.moveTo(-29, 68);
    ctx.quadraticCurveTo(-12, 57, 2, 62);
    ctx.quadraticCurveTo(16, 57, 32, 68);
    ctx.quadraticCurveTo(4, 86, -29, 68);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 230, 0.58)';
    ctx.beginPath(); ctx.ellipse(3, 73, 12, 3.2, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#1e1412';
    ctx.beginPath();
    ctx.moveTo(-98, -28);
    ctx.bezierCurveTo(-102, -110, -28, -142, 46, -124);
    ctx.bezierCurveTo(-18, -108, -68, -68, -88, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Frosted glass SK-II PITERA Essence flacon held beside cheek
    ctx.save();
    ctx.translate(362, 272);
    ctx.rotate(0.18);
    const btlGrad = ctx.createLinearGradient(-34, -85, 34, 90);
    btlGrad.addColorStop(0, 'rgba(255,255,255,0.94)');
    btlGrad.addColorStop(0.45, 'rgba(245,232,226,0.92)');
    btlGrad.addColorStop(1, 'rgba(220,204,198,0.94)');
    ctx.fillStyle = btlGrad;
    ctx.fillRect(-30, -68, 60, 152);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-30, -68, 60, 152);
    const capGrad = ctx.createLinearGradient(-22, -102, 22, -68);
    capGrad.addColorStop(0, '#d6dce2');
    capGrad.addColorStop(0.5, '#ffffff');
    capGrad.addColorStop(1, '#9ca3af');
    ctx.fillStyle = capGrad;
    ctx.fillRect(-20, -102, 40, 34);
    ctx.fillStyle = '#991b1b';
    ctx.font = '800 18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('SK-II', 0, -24);
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '600 9px Arial, sans-serif';
    ctx.fillText('FACIAL TREATMENT', 0, -2);
    ctx.fillText('ESSENCE', 0, 11);
    ctx.fillText('PITERA™', 0, 28);
    ctx.restore();

    const handGrad = ctx.createLinearGradient(310, 340, 445, 455);
    handGrad.addColorStop(0, '#f5d2c2');
    handGrad.addColorStop(1, '#dca995');
    ctx.fillStyle = handGrad;
    ctx.beginPath();
    ctx.ellipse(355, 378, 42, 22, -0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7f1d1d';
    ctx.font = '700 22px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('SK-II', w - 26, 44);
    ctx.font = '500 11px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#6b2025';
    ctx.fillText('CLEAR SKIN WITH PITERA™', w - 26, 62);
  });
}

function createMallDirectoryLCDTex(THREE) {
  return makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f4f8fc');
    bg.addColorStop(0.55, '#eef5fb');
    bg.addColorStop(1, '#e2edf7');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const hdr = ctx.createLinearGradient(0, 0, w, 120);
    hdr.addColorStop(0, '#182438');
    hdr.addColorStop(1, '#263956');
    ctx.fillStyle = hdr;
    ctx.fillRect(0, 0, w, 116);
    ctx.fillStyle = '#d4af52';
    ctx.fillRect(0, 112, w, 5);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 30px "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('1 UTAMA', 28, 52);
    ctx.fillStyle = '#facc15';
    ctx.font = '600 17px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('INTERACTIVE DIRECTORY  •  LEVEL G', 28, 86);
    ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'right';
    ctx.font = '700 24px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('15:39', w - 28, 60);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 138, w - 48, 286);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 138, w - 48, 286);

    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.ellipse(w * 0.44, 282, 124, 72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(w - 134, 174, 86, 214);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(w - 134, 174, 86, 214);
    ctx.fillStyle = '#92400e';
    ctx.font = '800 15px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PARKSON', w - 91, 268);
    ctx.fillText('ELITE', w - 91, 290);
    ctx.fillText('G320', w - 91, 312);

    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(w - 148, 270, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(w - 148, 270, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 15px Arial, sans-serif';
    ctx.fillText('THE OVAL • GF', w * 0.44, 286);

    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'left';
    ctx.font = '800 21px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('HAUTE BEAUTÉ & LUXE G HIGHLIGHTS', 28, 464);

    const tiles = [
      ['SK-II', 'G320 Beauty', '#991b1b', '#ffffff'],
      ['DIOR', 'G320 Beauty', '#18181b', '#fde68a'],
      ['ARMANI beauty', 'G320 Beauty', '#7f1d1d', '#ffffff'],
      ['ALBION', 'G320 Skincare', '#0369a1', '#ffffff'],
      ['LANCÔME', 'G328 Luxe', '#be185d', '#ffffff'],
      ['CHANEL', 'G330 Luxe', '#111827', '#ffffff'],
      ['ZARA', 'G319 Fashion', '#334155', '#ffffff'],
      ['M&S', 'G332 Flagship', '#065f46', '#ffffff']
    ];
    for (let i = 0; i < tiles.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const tx = 24 + col * 238;
      const ty = 486 + row * 102;
      ctx.fillStyle = tiles[i][2];
      ctx.fillRect(tx, ty, 224, 86);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(tx, ty, 224, 18);
      ctx.fillStyle = tiles[i][3];
      ctx.font = '800 24px "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tiles[i][0], tx + 112, ty + 48);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '500 15px "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(tiles[i][1], tx + 112, ty + 73);
    }

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, h - 104, w, 104);
    const navs = ['STORES', 'MAP', 'DINING', 'ONECARD'];
    const navCols = ['#38bdf8', '#fbbf24', '#34d399', '#f472b6'];
    for (let n = 0; n < navs.length; n++) {
      const nx = 18 + n * 121;
      ctx.fillStyle = navCols[n];
      ctx.fillRect(nx, h - 84, 110, 62);
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 16px "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(navs[n], nx + 55, h - 47);
    }
  });
}

function createAcrylicPromoStandTex(THREE) {
  return makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    ctx.fillStyle = '#f8f2e4';
    ctx.fillRect(0, 0, w, 530);

    const topG = ctx.createLinearGradient(0, 0, w, 118);
    topG.addColorStop(0, '#5b1322');
    topG.addColorStop(1, '#8c1d32');
    ctx.fillStyle = topG;
    ctx.fillRect(16, 18, w - 32, 98);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PARKSON Elite 百盛', w * 0.5, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('LUXURY BEAUTY FEST  •  LEVEL G', w * 0.5, 96);

    const cards = [
      { y: 136, h: 112, bg: '#f7d972', title: 'RM 50 BEAUTY VOUCHER', sub: 'With every RM 500 spend on Cosmetics' },
      { y: 264, h: 112, bg: '#f2e4c4', title: 'EXCLUSIVE GIFT WITH PURCHASE', sub: 'SK-II  •  DIOR  •  ARMANI  •  ALBION' },
      { y: 392, h: 116, bg: '#ebd296', title: 'PARKSON CARD & ONECARD', sub: 'Double Points  •  Complimentary Makeover' }
    ];
    for (const c of cards) {
      ctx.fillStyle = c.bg;
      ctx.fillRect(24, c.y, w - 48, c.h);
      ctx.strokeStyle = '#c5a050';
      ctx.lineWidth = 3;
      ctx.strokeRect(24, c.y, w - 48, c.h);
      ctx.fillStyle = '#291c12';
      ctx.font = '800 24px "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(c.title, w * 0.5, c.y + 48);
      ctx.fillStyle = '#5c4529';
      ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(c.sub, w * 0.5, c.y + 84);
    }

    const lowG = ctx.createLinearGradient(0, 536, 0, h);
    lowG.addColorStop(0, '#786a52');
    lowG.addColorStop(0.5, '#665943');
    lowG.addColorStop(1, '#4f4534');
    ctx.fillStyle = lowG;
    ctx.fillRect(0, 536, w, h - 536);

    ctx.strokeStyle = '#d4b468';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 560, w - 48, h - 592);

    ctx.fillStyle = '#f8ecd0';
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText('HAUTE BEAUTÉ', w * 0.5, 622);
    ctx.fillStyle = '#d4b468';
    ctx.fillRect(120, 642, w - 240, 2);

    const lines = [
      'SK-II  •  PITERA™ FLAGSHIP',
      'DIOR PARFUMS & BEAUTÉ',
      'GIORGIO ARMANI BEAUTY',
      'ALBION  •  TOKYO SKINCARE',
      'LANCÔME  •  ESTÉE LAUDER',
      'OPEN DAILY  10:00 AM – 10:00 PM'
    ];
    ctx.fillStyle = '#efe5cf';
    ctx.font = '600 19px "Helvetica Neue", Arial, sans-serif';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, w * 0.5, 696 + idx * 48);
    });
  });
}

function createBrandHeaderTex(THREE, label, sub, bgHex, fgHex, accentHex, fontSpec = '700 72px Georgia, serif') {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    const sheen = ctx.createLinearGradient(0, 0, 0, h * 0.45);
    sheen.addColorStop(0, 'rgba(255,255,255,0.16)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h * 0.45);

    if (accentHex) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, h - 7, w, 7);
    }
    ctx.fillStyle = fgHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = fontSpec;
    ctx.fillText(label, w * 0.5, sub ? h * 0.44 : h * 0.52, w - 40);
    if (sub) {
      ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
      ctx.fillStyle = accentHex || fgHex;
      ctx.fillText(sub, w * 0.5, h * 0.80, w - 48);
    }
  });
}

function createDiorCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#5fb8f5');
    bg.addColorStop(0.45, '#1966b8');
    bg.addColorStop(0.85, '#0b244e');
    bg.addColorStop(1, '#071226');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const ray = ctx.createRadialGradient(w * 0.5, h * 0.52, 12, w * 0.5, h * 0.52, 185);
    ray.addColorStop(0, 'rgba(230, 246, 255, 0.88)');
    ray.addColorStop(0.5, 'rgba(120, 198, 255, 0.25)');
    ray.addColorStop(1, 'rgba(120, 198, 255, 0)');
    ctx.fillStyle = ray;
    ctx.fillRect(0, 0, w, h);

    const flGrad = ctx.createLinearGradient(w * 0.38, 175, w * 0.62, 395);
    flGrad.addColorStop(0, '#091529');
    flGrad.addColorStop(0.45, '#1e4e8c');
    flGrad.addColorStop(0.78, '#7dd3fc');
    flGrad.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = flGrad;
    ctx.fillRect(w * 0.39, 205, w * 0.22, 182);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(w * 0.39, 205, w * 0.22, 182);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(w * 0.43, 148, w * 0.14, 57);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(w * 0.43, 198, w * 0.14, 7);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '700 66px Georgia, "Times New Roman", serif';
    ctx.fillText('DIOR', w * 0.5, 96);
    ctx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText('PARFUMS  •  HAUTE BEAUTÉ', w * 0.5, 444);
  });
}

function createArmaniCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.46, 20, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#dc2626');
    bg.addColorStop(0.42, '#7f1d1d');
    bg.addColorStop(0.88, '#1a0a0d');
    bg.addColorStop(1, '#09090b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const btl = ctx.createLinearGradient(w * 0.38, 195, w * 0.62, 395);
    btl.addColorStop(0, '#fca5a5');
    btl.addColorStop(0.35, '#dc2626');
    btl.addColorStop(1, '#450a0a');
    ctx.fillStyle = btl;
    ctx.fillRect(w * 0.39, 212, w * 0.22, 174);
    ctx.fillStyle = '#111114';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, 182, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d4af52';
    ctx.fillRect(w * 0.44, 204, w * 0.12, 9);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '700 44px "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('ARMANI', w * 0.5, 90);
    ctx.font = '400 26px Georgia, serif';
    ctx.fillStyle = '#fecaca';
    ctx.fillText('beauty', w * 0.5, 126);
    ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fef2f2';
    ctx.fillText('SÌ PASSIONE  •  LIP MAESTRO', w * 0.5, 444);
  });
}

function createCreamPlasterCeilTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f3ecdf');
    g.addColorStop(0.5, '#efe7d8');
    g.addColorStop(1, '#f4ede0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 48; i++) {
      const x = ((i * 97) % 512);
      const y = ((i * 151) % 512);
      const r = 45 + (i % 5) * 18;
      const rg = ctx.createRadialGradient(x, y, 4, x, y, r);
      rg.addColorStop(0, i % 2 === 0 ? 'rgba(255,252,245,0.16)' : 'rgba(220,206,184,0.10)');
      rg.addColorStop(1, 'rgba(240,232,216,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }, { repeatX: 3, repeatY: 9 });
}

function createContactShadowTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.48);
    g.addColorStop(0, 'rgba(24, 18, 12, 0.44)');
    g.addColorStop(0.52, 'rgba(24, 18, 12, 0.22)');
    g.addColorStop(1, 'rgba(24, 18, 12, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { alpha: true });
}

// ============================================================================
// LEAN TRUE 3D METALLIC CHANNEL LETTER BUILDER FOR 'PARKSON'
// Uses crisp low-poly 3D box/arc extrusions (< 1,100 tris per full word!)
// ============================================================================

function add3DParksonChannelWord(THREE, targetGroup, {
  xFront, yCenter, zStart, letterH, letterW, gap, depth, faceMat, returnMat, railMat
}) {
  const strokeT = letterH * 0.135;
  const zStep = letterW + gap;
  const totalZ = 7 * letterW + 6 * gap;
  const zMid = zStart + totalZ * 0.5;
  const halfH = letterH * 0.5;

  // Slim twin brushed-steel architectural mounting rails behind the 3D letters
  for (const ry of [yCenter - letterH * 0.30, yCenter + letterH * 0.30]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, totalZ + 0.14), railMat);
    rail.position.set(xFront + depth + 0.035, ry, zMid);
    targetGroup.add(rail);
  }

  const addBar = (zCenter, yOff, zLen, yLen, tiltX = 0) => {
    const ret = new THREE.Mesh(new THREE.BoxGeometry(depth, yLen, zLen), returnMat);
    ret.position.set(xFront + depth * 0.5 + 0.008, yCenter + yOff, zCenter);
    if (tiltX !== 0) ret.rotation.set(tiltX, 0, 0);
    targetGroup.add(ret);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.015, yLen * 0.88, zLen * 0.90), faceMat);
    cap.position.set(xFront, yCenter + yOff, zCenter);
    if (tiltX !== 0) cap.rotation.set(tiltX, 0, 0);
    targetGroup.add(cap);
  };

  const addArc = (zCenter, yOff, radius, arcAngle, startAngle, scaleZ = 1.0, scaleY = 1.0) => {
    const segs = arcAngle > Math.PI * 1.5 ? 12 : 7;
    const tubeR = strokeT * 0.52;
    const retGeo = new THREE.TorusGeometry(radius, tubeR, 4, segs, arcAngle);
    const ret = new THREE.Mesh(retGeo, returnMat);
    ret.rotation.set(0, -Math.PI / 2, startAngle);
    ret.scale.set(scaleZ, scaleY, depth / (tubeR * 2));
    ret.position.set(xFront + depth * 0.5 + 0.008, yCenter + yOff, zCenter);
    targetGroup.add(ret);

    const capGeo = new THREE.TorusGeometry(radius, tubeR * 0.80, 4, segs, arcAngle);
    const cap = new THREE.Mesh(capGeo, faceMat);
    cap.rotation.set(0, -Math.PI / 2, startAngle);
    cap.scale.set(scaleZ, scaleY, 0.28);
    cap.position.set(xFront, yCenter + yOff, zCenter);
    targetGroup.add(cap);
  };

  const letters = ['P', 'A', 'R', 'K', 'S', 'O', 'N'];
  for (let i = 0; i < letters.length; i++) {
    const ch = letters[i];
    const cz = zStart + i * zStep + letterW * 0.5;
    const lw = letterW;
    const hw = lw * 0.5;
    const t = strokeT;

    if (ch === 'P') {
      addBar(cz - hw + t * 0.5, 0, t, letterH);
      addBar(cz - t * 0.25, halfH - t * 0.5, lw * 0.58, t);
      addBar(cz - t * 0.25, 0.03 * letterH, lw * 0.58, t);
      addArc(cz + hw * 0.04, halfH * 0.53, halfH * 0.42, Math.PI, -Math.PI * 0.5, 1.08, 1.0);
    } else if (ch === 'A') {
      const legLen = Math.hypot(letterH, hw * 0.85);
      const tilt = Math.atan2(hw * 0.82, letterH);
      addBar(cz - hw * 0.44, 0, t, legLen, -tilt);
      addBar(cz + hw * 0.44, 0, t, legLen, tilt);
      addBar(cz, -letterH * 0.14, lw * 0.56, t * 0.92);
    } else if (ch === 'R') {
      addBar(cz - hw + t * 0.5, 0, t, letterH);
      addBar(cz - t * 0.25, halfH - t * 0.5, lw * 0.56, t);
      addBar(cz - t * 0.25, 0.03 * letterH, lw * 0.56, t);
      addArc(cz + hw * 0.02, halfH * 0.53, halfH * 0.42, Math.PI, -Math.PI * 0.5, 1.05, 1.0);
      const legLen = Math.hypot(halfH * 1.02, hw * 0.82);
      const tilt = Math.atan2(hw * 0.80, halfH);
      addBar(cz + hw * 0.34, -halfH * 0.48, t, legLen, tilt);
    } else if (ch === 'K') {
      addBar(cz - hw + t * 0.5, 0, t, letterH);
      const diagLen = Math.hypot(halfH * 1.05, lw * 0.72);
      addBar(cz + hw * 0.16, halfH * 0.44, t, diagLen, -0.78);
      addBar(cz + hw * 0.22, -halfH * 0.42, t, diagLen, 0.72);
    } else if (ch === 'S') {
      addArc(cz, halfH * 0.47, halfH * 0.44, Math.PI * 1.18, Math.PI * 0.18, 1.05, 0.96);
      addArc(cz, -halfH * 0.47, halfH * 0.44, Math.PI * 1.18, -Math.PI * 0.82, 1.05, 0.96);
      addBar(cz, 0, lw * 0.62, t * 0.95, 0.34);
    } else if (ch === 'O') {
      addArc(cz, 0, halfH - t * 0.45, Math.PI * 2, 0, (hw / halfH) * 1.06, 1.0);
    } else if (ch === 'N') {
      addBar(cz - hw + t * 0.5, 0, t, letterH);
      addBar(cz + hw - t * 0.5, 0, t, letterH);
      const diagLen = Math.hypot(letterH * 0.96, lw - t);
      const tilt = Math.atan2(lw - t, letterH);
      addBar(cz, 0, t, diagLen, tilt);
    }
  }
}

// ============================================================================
// MAIN MODULE BUILD
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const gfY = FLOORS[1]?.y ?? 6.0;

  // ===================== CALIBRATED PBR MATERIALS =====================
  const champagneTaupePierMat = new THREE.MeshStandardMaterial({
    color: '#958974',
    roughness: 0.34,
    metalness: 0.34
  });
  const champagneGoldMat = new THREE.MeshStandardMaterial({
    color: '#d8ba6e',
    roughness: 0.24,
    metalness: 0.84
  });
  const brushedBronzeRevealMat = new THREE.MeshStandardMaterial({
    color: '#2d2720',
    roughness: 0.36,
    metalness: 0.68
  });
  const satinSilverLetterMat = new THREE.MeshStandardMaterial({
    color: '#f4f7fa',
    emissive: '#ffffff',
    emissiveIntensity: 0.22,
    roughness: 0.20,
    metalness: 0.86
  });
  const gunmetalReturnMat = new THREE.MeshStandardMaterial({
    color: '#22262d',
    roughness: 0.32,
    metalness: 0.78
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#c8cfd8',
    roughness: 0.22,
    metalness: 0.86
  });
  const milkWhiteTransomMat = new THREE.MeshStandardMaterial({
    color: '#f4f9ff',
    emissive: '#e6f3ff',
    emissiveIntensity: 1.06,
    roughness: 0.22,
    metalness: 0.04
  });
  const warmPinLedMat = new THREE.MeshStandardMaterial({
    color: '#fffef5',
    emissive: '#fff4d2',
    emissiveIntensity: 1.65,
    roughness: 0.18
  });
  const crystalSparkleLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff6da',
    emissiveIntensity: 1.85,
    roughness: 0.12
  });
  const warmCoveMat = new THREE.MeshStandardMaterial({
    color: '#fff8e7',
    emissive: '#ffe9b8',
    emissiveIntensity: 1.28,
    roughness: 0.25
  });
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: '#7e101b',
    roughness: 0.18,
    metalness: 0.14
  });
  const crimsonBrightMat = new THREE.MeshStandardMaterial({
    color: '#a31624',
    roughness: 0.22,
    metalness: 0.10
  });
  const crimsonLeatherMat = new THREE.MeshStandardMaterial({
    color: '#8f1622',
    roughness: 0.44,
    metalness: 0.04
  });
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: '#141519',
    roughness: 0.20,
    metalness: 0.22
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#1b1c20',
    roughness: 0.52,
    metalness: 0.32
  });
  const ivoryCounterMat = new THREE.MeshStandardMaterial({
    color: '#f7f3eb',
    roughness: 0.18,
    metalness: 0.06
  });
  const alabasterMat = new THREE.MeshStandardMaterial({
    color: '#f4efe6',
    roughness: 0.30,
    metalness: 0.05
  });
  const frostedLightboxMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f5f8ff',
    emissiveIntensity: 1.24,
    roughness: 0.16
  });
  const clearAcrylicMat = new THREE.MeshStandardMaterial({
    color: '#eef6fc',
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const hvacLouverMat = new THREE.MeshStandardMaterial({
    color: '#d8d3c8',
    roughness: 0.48,
    metalness: 0.32
  });

  // Procedural Textured Materials
  const concourseMarbleTex = createHoneyIvoryMarbleTex(THREE, 6, 14);
  const concourseMarbleMat = new THREE.MeshStandardMaterial({
    color: '#faf4e8',
    map: concourseMarbleTex,
    roughness: 0.18,
    metalness: 0.04
  });

  const interiorMarbleTex = createHoneyIvoryMarbleTex(THREE, 2.5, 14);
  const interiorMarbleMat = new THREE.MeshStandardMaterial({
    color: '#fcf7ee',
    map: interiorMarbleTex,
    roughness: 0.14,
    metalness: 0.05
  });

  const crystalMaps = createCrystalGlassBlockMaps(THREE);
  const crystalBlockWallMat = new THREE.MeshStandardMaterial({
    color: '#f8f2e4',
    map: crystalMaps.map,
    emissive: '#fff2cf',
    emissiveMap: crystalMaps.emissiveMap,
    emissiveIntensity: 0.94,
    roughness: 0.10,
    metalness: 0.38
  });
  const crystalFacetBossMat = new THREE.MeshStandardMaterial({
    color: '#f9f5eb',
    emissive: '#ffefd0',
    emissiveIntensity: 0.48,
    roughness: 0.08,
    metalness: 0.42,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  const goldCofferedColTex = createGoldCofferedColumnTex(THREE);
  const goldCofferedColMat = new THREE.MeshStandardMaterial({
    color: '#e6d29e',
    map: goldCofferedColTex,
    roughness: 0.26,
    metalness: 0.62
  });

  const eliteFaceTex = createEliteChineseChannelTex(THREE, false);
  const eliteReturnTex = createEliteChineseChannelTex(THREE, true);
  const eliteFaceMat = new THREE.MeshStandardMaterial({
    map: eliteFaceTex,
    emissive: '#ffffff',
    emissiveMap: eliteFaceTex,
    emissiveIntensity: 0.22,
    roughness: 0.22,
    metalness: 0.80,
    alphaTest: 0.42,
    side: THREE.DoubleSide
  });
  const eliteReturnMat = new THREE.MeshStandardMaterial({
    map: eliteReturnTex,
    roughness: 0.36,
    metalness: 0.72,
    alphaTest: 0.42,
    side: THREE.DoubleSide
  });

  const skPortraitTex = createSKIIPortraitLightboxTex(THREE);
  const skPortraitMat = new THREE.MeshStandardMaterial({
    map: skPortraitTex,
    emissive: '#fff4ef',
    emissiveMap: skPortraitTex,
    emissiveIntensity: 0.96,
    roughness: 0.16
  });

  const lcdDirTex = createMallDirectoryLCDTex(THREE);
  const lcdDirMat = new THREE.MeshStandardMaterial({
    map: lcdDirTex,
    emissive: '#ffffff',
    emissiveMap: lcdDirTex,
    emissiveIntensity: 1.05,
    roughness: 0.12
  });

  const promoStandTex = createAcrylicPromoStandTex(THREE);
  const promoStandMat = new THREE.MeshStandardMaterial({
    map: promoStandTex,
    emissive: '#fff7e6',
    emissiveMap: promoStandTex,
    emissiveIntensity: 0.38,
    roughness: 0.24
  });

  const skHeaderTex = createBrandHeaderTex(THREE, 'SK-II', '', '#6f0d17', '#ffffff', '#d4af5e', '800 74px Georgia, serif');
  const skHeaderMat = new THREE.MeshStandardMaterial({
    map: skHeaderTex,
    emissive: '#ffffff',
    emissiveMap: skHeaderTex,
    emissiveIntensity: 0.58,
    roughness: 0.20
  });

  const diorHeaderTex = createBrandHeaderTex(THREE, 'DIOR', '', '#121318', '#ffffff', '#d4af5e', '700 72px Georgia, serif');
  const diorHeaderMat = new THREE.MeshStandardMaterial({
    map: diorHeaderTex,
    emissive: '#ffffff',
    emissiveMap: diorHeaderTex,
    emissiveIntensity: 0.62,
    roughness: 0.20
  });

  const albionHeaderTex = createBrandHeaderTex(THREE, 'A L B I O N', '', '#17171c', '#ffffff', '#d4b464', '600 54px "Helvetica Neue", Arial, sans-serif');
  const albionHeaderMat = new THREE.MeshStandardMaterial({
    map: albionHeaderTex,
    emissive: '#ffffff',
    emissiveMap: albionHeaderTex,
    emissiveIntensity: 0.58,
    roughness: 0.22
  });

  const armaniHeaderTex = createBrandHeaderTex(THREE, 'ARMANI beauty', '', '#140c0f', '#ffffff', '#dc2626', '700 52px "Helvetica Neue", Arial, sans-serif');
  const armaniHeaderMat = new THREE.MeshStandardMaterial({
    map: armaniHeaderTex,
    emissive: '#ffffff',
    emissiveMap: armaniHeaderTex,
    emissiveIntensity: 0.62,
    roughness: 0.22
  });

  const lancomeHeaderTex = createBrandHeaderTex(THREE, 'LANCÔME', 'PARIS', '#18181c', '#ffffff', '#f472b6', '600 56px Georgia, serif');
  const lancomeHeaderMat = new THREE.MeshStandardMaterial({
    map: lancomeHeaderTex,
    emissive: '#ffffff',
    emissiveMap: lancomeHeaderTex,
    emissiveIntensity: 0.54,
    roughness: 0.22
  });

  const diorScreenTex = createDiorCampaignScreenTex(THREE);
  const diorScreenMat = new THREE.MeshStandardMaterial({
    map: diorScreenTex,
    emissive: '#bfe4ff',
    emissiveMap: diorScreenTex,
    emissiveIntensity: 0.96,
    roughness: 0.14
  });

  const armaniScreenTex = createArmaniCampaignScreenTex(THREE);
  const armaniScreenMat = new THREE.MeshStandardMaterial({
    map: armaniScreenTex,
    emissive: '#ffd5d5',
    emissiveMap: armaniScreenTex,
    emissiveIntensity: 0.88,
    roughness: 0.16
  });

  const creamCeilTex = createCreamPlasterCeilTex(THREE);
  const creamCeilMat = new THREE.MeshStandardMaterial({
    color: '#f5eee2',
    map: creamCeilTex,
    roughness: 0.82,
    metalness: 0.02
  });

  const shadowTex = createContactShadowTex(THREE);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });

  // Perfume bottle / skincare jar materials
  const bottleAmberMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', roughness: 0.14, metalness: 0.42 });
  const bottleRubyMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.16, metalness: 0.18 });
  const bottleFrostMat = new THREE.MeshStandardMaterial({ color: '#f8f5ef', emissive: '#fff8eb', emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.12 });
  const bottleBlushMat = new THREE.MeshStandardMaterial({ color: '#f4b6c2', roughness: 0.16, metalness: 0.15 });
  const bottleOnyxMat = new THREE.MeshStandardMaterial({ color: '#1b1d24', roughness: 0.14, metalness: 0.55 });

  // Lean Shared Reusable Geometries (keeps total tris strictly < 11,500!)
  const bottleTallGeo = new THREE.BoxGeometry(0.056, 0.18, 0.056);
  const bottleCapGeo = new THREE.BoxGeometry(0.038, 0.048, 0.038);
  const bottleSquareGeo = new THREE.BoxGeometry(0.068, 0.12, 0.048);
  const jarGeo = new THREE.CylinderGeometry(0.042, 0.040, 0.075, 6);
  const stoolSeatGeo = new THREE.CylinderGeometry(0.21, 0.19, 0.085, 10);
  const stoolStemGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.58, 6);
  const stoolBaseGeo = new THREE.CylinderGeometry(0.20, 0.22, 0.03, 8);
  const pinBaffleGeo = new THREE.CylinderGeometry(0.095, 0.082, 0.032, 6, 1, true);
  const pinLensGeo = new THREE.CircleGeometry(0.064, 6);
  const crystalBossGeo = new THREE.BoxGeometry(0.046, 0.35, 0.27);
  const sparkleDotGeo = new THREE.OctahedronGeometry(0.030, 0);

  const addGroundedAO = (x, z, w, d) => {
    const ao = new THREE.Mesh(new THREE.PlaneGeometry(w, d), contactShadowMat);
    ao.rotation.set(-Math.PI / 2, 0, 0);
    ao.position.set(x, gfY + 0.027, z);
    ao.renderOrder = 4;
    ao.userData.noMerge = true;
    group.add(ao);
  };

  const addBeautyStool = (x, yFloor, z, seatMat) => {
    const base = new THREE.Mesh(stoolBaseGeo, brushedSteelMat);
    base.position.set(x, yFloor + 0.015, z);
    const stem = new THREE.Mesh(stoolStemGeo, brushedSteelMat);
    stem.position.set(x, yFloor + 0.31, z);
    const seat = new THREE.Mesh(stoolSeatGeo, seatMat);
    seat.position.set(x, yFloor + 0.64, z);
    group.add(base, stem, seat);
  };

  const addBottleCluster = (cx, ySurf, cz, count, spreadZ, style = 'skii') => {
    const bodyMats =
      style === 'skii'
        ? [bottleFrostMat, bottleRubyMat, bottleFrostMat, bottleAmberMat]
        : style === 'dior'
          ? [bottleAmberMat, bottleBlushMat, bottleFrostMat, bottleOnyxMat]
          : [bottleRubyMat, bottleOnyxMat, bottleAmberMat, bottleFrostMat];
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0 : (i / (count - 1)) - 0.5;
      const bz = cz + frac * spreadZ;
      const bx = cx + ((i % 2 === 0) ? -0.065 : 0.065);
      const bm = bodyMats[i % bodyMats.length];
      if (i % 3 === 2) {
        const jar = new THREE.Mesh(jarGeo, bm);
        jar.position.set(bx, ySurf + 0.038, bz);
        const cap = new THREE.Mesh(bottleCapGeo, champagneGoldMat);
        cap.scale.set(1.3, 0.45, 1.3);
        cap.position.set(bx, ySurf + 0.086, bz);
        group.add(jar, cap);
      } else if (style === 'dior' && i % 2 === 1) {
        const sq = new THREE.Mesh(bottleSquareGeo, bm);
        sq.position.set(bx, ySurf + 0.060, bz);
        const cap = new THREE.Mesh(bottleCapGeo, i % 4 === 1 ? brushedSteelMat : champagneGoldMat);
        cap.position.set(bx, ySurf + 0.142, bz);
        group.add(sq, cap);
      } else {
        const tall = new THREE.Mesh(bottleTallGeo, bm);
        tall.position.set(bx, ySurf + 0.090, bz);
        const cap = new THREE.Mesh(bottleCapGeo, style === 'skii' ? brushedSteelMat : champagneGoldMat);
        cap.position.set(bx, ySurf + 0.202, bz);
        group.add(tall, cap);
      }
    }
  };

  // ==========================================================================
  // 1. PORTAL ARCHITECTURE: BRUSHED CHAMPAGNE-GOLD BEVELED CORNICE, GLOWING
  //    MILK-WHITE BACKLIT TRANSOM & RAISED 3D METALLIC 'PARKSON Elite 百盛'
  // ==========================================================================
  {
    // Continuous stepped brushed metallic champagne-gold beveled cornice (y = 11.02 .. 11.33)
    const corniceMain = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 45.6), champagneGoldMat);
    corniceMain.position.set(172.06, gfY + 5.15, 0.0);
    const corniceBevelLip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 45.6), champagneGoldMat);
    corniceBevelLip.position.set(172.02, gfY + 5.02, 0.0);
    const corniceUpperReveal = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 45.6), brushedBronzeRevealMat);
    corniceUpperReveal.position.set(172.08, gfY + 5.29, 0.0);
    const crownCove = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 44.8), warmCoveMat);
    crownCove.position.set(171.68, gfY + 5.31, 0.0);
    group.add(corniceMain, corniceBevelLip, corniceUpperReveal, crownCove);

    // Sculpted vertical champagne-gold cornice divider fins above every pier edge
    for (const fz of [-20.72, -10.12, -7.08, 7.08, 10.12, 20.72]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.075), champagneGoldMat);
      fin.position.set(171.74, gfY + 5.14, fz);
      group.add(fin);
    }

    // Glowing Milk-White Backlit Transom Bands across all 3 Parkson portal bays
    const baySpans = [
      { zMin: -20.72, zMax: -10.12, signCenterZ: -12.75, parksonW: 2.86, eliteW: 1.98, letterH: 0.72 },
      { zMin: -7.08, zMax: 7.08, signCenterZ: -1.60, parksonW: 3.76, eliteW: 2.52, letterH: 0.80 },
      { zMin: 10.12, zMax: 20.72, signCenterZ: 15.30, parksonW: 3.20, eliteW: 2.18, letterH: 0.74 }
    ];

    for (const bay of baySpans) {
      const bw = bay.zMax - bay.zMin;
      const bz = (bay.zMin + bay.zMax) * 0.5;

      const transom = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.28, bw), milkWhiteTransomMat);
      transom.position.set(172.10, gfY + 4.36, bz);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.048, bw + 0.04), brushedBronzeRevealMat);
      topRail.position.set(172.02, gfY + 4.99, bz);
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, bw + 0.04), brushedBronzeRevealMat);
      botRail.position.set(172.05, gfY + 3.72, bz);
      const portalSoffit = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, bw + 0.04), creamCeilMat);
      portalSoffit.position.set(172.52, gfY + 3.66, bz);
      group.add(transom, topRail, botRail, portalSoffit);

      const seamCount = Math.max(2, Math.floor(bw / 4.2));
      for (let s = 1; s < seamCount; s++) {
        const sz = bay.zMin + (s / seamCount) * bw;
        const seam = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.24, 0.024), brushedSteelMat);
        seam.position.set(172.00, gfY + 4.36, sz);
        group.add(seam);
      }

      // RAISED 3D METALLIC CHANNEL LETTERS: 'PARKSON' + 'Elite 百盛'
      const totalSignW = bay.parksonW + 0.18 + bay.eliteW;
      const zWordStart = bay.signCenterZ - totalSignW * 0.5;
      const singleLetterW = (bay.parksonW - 6 * 0.09) / 7;

      add3DParksonChannelWord(THREE, group, {
        xFront: 171.85,
        yCenter: gfY + 4.36,
        zStart: zWordStart,
        letterH: bay.letterH,
        letterW: singleLetterW,
        gap: 0.09,
        depth: 0.09,
        faceMat: satinSilverLetterMat,
        returnMat: gunmetalReturnMat,
        railMat: brushedSteelMat
      });

      const eliteCenterZ = zWordStart + bay.parksonW + 0.14 + bay.eliteW * 0.5;
      const eliteH = bay.letterH * 1.08;
      for (const ry of [gfY + 4.36 - bay.letterH * 0.30, gfY + 4.36 + bay.letterH * 0.30]) {
        const erail = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, bay.eliteW + 0.12), brushedSteelMat);
        erail.position.set(171.975, ry, eliteCenterZ);
        group.add(erail);
      }
      for (const [xOff, mat] of [
        [171.94, eliteReturnMat],
        [171.915, eliteReturnMat],
        [171.89, eliteReturnMat],
        [171.862, eliteFaceMat]
      ]) {
        const plate = new THREE.Mesh(new THREE.PlaneGeometry(bay.eliteW, eliteH), mat);
        plate.rotation.set(0, -Math.PI / 2, 0);
        plate.position.set(xOff, gfY + 4.36, eliteCenterZ);
        group.add(plate);
      }
    }
  }

  // ==========================================================================
  // 2. WARM CHAMPAGNE-TAUPE PIERS + CHUNKY 3D FACETED CRYSTAL GLASS-BLOCK
  //    VERTICAL PILASTERS FLANKING BOTH EDGES + CENTRAL LCD DIRECTORY & STAND
  // ==========================================================================
  {
    const piers = [
      { z: -21.95, taupeW: 1.56, crystalW: 0.44, isCentral: false, detailedCrystal: false },
      { z: -8.60, taupeW: 1.70, crystalW: 0.67, isCentral: true, detailedCrystal: true },
      { z: 8.60, taupeW: 1.70, crystalW: 0.67, isCentral: false, detailedCrystal: true },
      { z: 21.95, taupeW: 1.56, crystalW: 0.44, isCentral: false, detailedCrystal: false }
    ];

    for (const p of piers) {
      const pierCore = new THREE.Mesh(new THREE.BoxGeometry(1.38, 5.00, p.taupeW), champagneTaupePierMat);
      pierCore.position.set(172.61, gfY + 2.50, p.z);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, p.taupeW + 0.04), brushedBronzeRevealMat);
      plinth.position.set(172.61, gfY + 0.07, p.z);
      group.add(pierCore, plinth);

      const revealOffsets = p.isCentral ? [-p.taupeW * 0.48, 0.34, p.taupeW * 0.48] : [-p.taupeW * 0.48, p.taupeW * 0.48];
      for (const rz of revealOffsets) {
        const rev = new THREE.Mesh(new THREE.BoxGeometry(0.032, 4.86, 0.036), brushedBronzeRevealMat);
        rev.position.set(171.912, gfY + 2.57, p.z + rz);
        group.add(rev);
      }

      addGroundedAO(172.10, p.z, 1.55, p.taupeW + p.crystalW * 2 + 0.55);

      // Chunky 3D Faceted Translucent Crystal Glass-Block Pilasters flanking BOTH edges!
      for (const side of [-1, 1]) {
        const cZ = p.z + side * (p.taupeW * 0.5 + p.crystalW * 0.5);
        const outerEdgeZ = p.z + side * (p.taupeW * 0.5 + p.crystalW);

        // Main chunky illuminated 3D crystal glass-block pilaster column (cleanly encases Stage A cubes by 10cm!)
        const crystalCol = new THREE.Mesh(new THREE.BoxGeometry(0.68, 4.96, p.crystalW), crystalBlockWallMat);
        crystalCol.position.set(171.90, gfY + 2.52, cZ);
        const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, p.crystalW + 0.06), brushedBronzeRevealMat);
        cBase.position.set(171.90, gfY + 0.07, cZ);
        const cCap = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.07, p.crystalW + 0.06), champagneGoldMat);
        cCap.position.set(171.90, gfY + 4.99, cZ);
        const edgeRail = new THREE.Mesh(new THREE.BoxGeometry(0.055, 4.96, 0.055), champagneGoldMat);
        edgeRail.position.set(171.56, gfY + 2.52, outerEdgeZ);
        group.add(crystalCol, cBase, cCap, edgeRail);

        // Physical 3D protruding faceted crystal glass-block bosses & sparkling pinpoint LED highlights on primary piers
        if (p.detailedCrystal) {
          const rowCount = 10;
          const yStep = 4.55 / rowCount;
          const colSubs = [-0.16, 0.16];
          for (let row = 0; row < rowCount; row++) {
            const by = gfY + 0.36 + row * yStep;
            for (let ci = 0; ci < colSubs.length; ci++) {
              const bz = cZ + colSubs[ci];
              const bossF = new THREE.Mesh(crystalBossGeo, crystalFacetBossMat);
              bossF.position.set(171.54, by, bz);
              group.add(bossF);
              if ((row + ci) % 2 === 0) {
                const sp = new THREE.Mesh(sparkleDotGeo, crystalSparkleLedMat);
                sp.position.set(171.512, by + 0.14, bz + (ci === 0 ? -0.11 : 0.11));
                group.add(sp);
              }
            }
            const bossS = new THREE.Mesh(crystalBossGeo, crystalFacetBossMat);
            bossS.rotation.set(0, Math.PI / 2, 0);
            bossS.position.set(171.78, by, outerEdgeZ + side * 0.02);
            group.add(bossS);
            if (row % 2 === 1) {
              const spS = new THREE.Mesh(sparkleDotGeo, crystalSparkleLedMat);
              spS.position.set(171.76, by + 0.14, outerEdgeZ + side * 0.048);
              group.add(spS);
            }
          }
        }
      }
    }

    // FLUSH GLOWING VERTICAL LCD MALL DIRECTORY ON CENTRAL PIER (cleanly left-of-center at z=-8.92 -> sx=47.7%!)
    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.08, 0.96), matteBlackMat);
    lcdBezel.position.set(171.85, gfY + 1.92, -8.92);
    const lcdTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.12, 1.00), brushedSteelMat);
    lcdTrim.position.set(171.91, gfY + 1.92, -8.92);
    const lcdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.94), lcdDirMat);
    lcdScreen.rotation.set(0, -Math.PI / 2, 0);
    lcdScreen.position.set(171.775, gfY + 1.92, -8.92);
    const lcdGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 1.96), clearAcrylicMat);
    lcdGlass.rotation.set(0, -Math.PI / 2, 0);
    lcdGlass.position.set(171.768, gfY + 1.92, -8.92);
    group.add(lcdBezel, lcdTrim, lcdScreen, lcdGlass);

    // FREESTANDING CLEAR ACRYLIC PROMO STAND (z=-8.44 -> sx=51.4%, cleanly centered between LCD & Right Crystal!)
    const standGroup = new THREE.Group();
    standGroup.position.set(171.10, gfY, -8.44);
    standGroup.rotation.set(0, -0.14, 0);

    const stBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.60), matteBlackMat);
    stBase.position.set(0, 0.0225, 0);
    const stNeck = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.52), brushedBronzeRevealMat);
    stNeck.position.set(0, 0.075, 0);
    const stCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 1.54, 0.50),
      [promoStandMat, promoStandMat, champagneGoldMat, champagneGoldMat, brushedBronzeRevealMat, brushedBronzeRevealMat]
    );
    stCore.position.set(0, 0.87, 0);
    const stAcrylic = new THREE.Mesh(new THREE.BoxGeometry(0.066, 1.60, 0.56), clearAcrylicMat);
    stAcrylic.position.set(0, 0.88, 0);
    for (const sz of [-0.275, 0.275]) {
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.072, 1.60, 0.018), champagneGoldMat);
      sideRail.position.set(0, 0.88, sz);
      standGroup.add(sideRail);
    }
    standGroup.add(stBase, stNeck, stCore, stAcrylic);
    group.add(standGroup);
    addGroundedAO(171.10, -8.44, 0.72, 0.90);
  }

  // ==========================================================================
  // 3. DEEP SUNLIT 3D LUXURY BEAUTY HALL INTERIOR (x = 172.60 .. 176.25)
  //    Every pavilion verified strictly clear of central pier sightline shadow!
  // ==========================================================================
  {
    const intY = gfY + 0.082;
    const intCeilY = gfY + 3.54;

    const intFloorMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.70, 44.6), interiorMarbleMat);
    intFloorMesh.rotation.set(-Math.PI / 2, 0, 0);
    intFloorMesh.position.set(174.45, intY, 0.0);
    const intCeilMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.75, 44.6), creamCeilMat);
    intCeilMesh.rotation.set(Math.PI / 2, 0, 0);
    intCeilMesh.position.set(174.45, intCeilY, 0.0);
    group.add(intFloorMesh, intCeilMesh);

    // Interior recessed circular pin-spot downlights & louvered square HVAC grilles
    for (let z = -18.5; z <= 18.5; z += 3.2) {
      for (const lx of [173.45, 174.85]) {
        const baf = new THREE.Mesh(pinBaffleGeo, matteBlackMat);
        baf.position.set(lx, intCeilY - 0.012, z);
        const lns = new THREE.Mesh(pinLensGeo, warmPinLedMat);
        lns.rotation.set(Math.PI / 2, 0, 0);
        lns.position.set(lx, intCeilY - 0.030, z);
        group.add(baf, lns);
      }
    }
    for (const gz of [-13.2, -1.8, 5.2, 14.5]) {
      const hvacFrame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.62), hvacLouverMat);
      hvacFrame.position.set(173.95, intCeilY - 0.015, gz);
      const hvacRecess = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.034, 0.50), brushedBronzeRevealMat);
      hvacRecess.position.set(173.95, intCeilY - 0.017, gz);
      group.add(hvacFrame, hvacRecess);
      for (let sl = -1; sl <= 1; sl++) {
        const vane = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.038, 0.03), hvacLouverMat);
        vane.position.set(173.95, intCeilY - 0.019, gz + sl * 0.13);
        group.add(vane);
      }
    }

    // 4 SIGNATURE PATTERNED CHAMPAGNE-GOLD COFFERED INTERIOR COLUMNS
    for (const [cx, cz] of [
      [175.45, -11.90],
      [175.50, -0.85],
      [175.50, 6.45],
      [175.50, 15.20]
    ]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.16, 3.46, 1.16), goldCofferedColMat);
      col.position.set(cx, intY + 1.73, cz);
      const colTrimTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.07, 1.22), champagneGoldMat);
      colTrimTop.position.set(cx, intCeilY - 0.035, cz);
      group.add(col, colTrimTop);
    }

    const addCosmeticVitrine = (x, z, wZ, h, bodyMat, style) => {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, h, wZ), bodyMat);
      back.position.set(x, intY + h * 0.5, z);
      const litPanel = new THREE.Mesh(new THREE.PlaneGeometry(wZ - 0.14, h - 0.55), frostedLightboxMat);
      litPanel.rotation.set(0, -Math.PI / 2, 0);
      litPanel.position.set(x - 0.235, intY + h * 0.54, z);
      group.add(back, litPanel);
      for (let s = 0; s < 3; s++) {
        const sy = intY + 0.88 + s * 0.46;
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, wZ - 0.12), ivoryCounterMat);
        shelf.position.set(x - 0.34, sy, z);
        group.add(shelf);
        addBottleCluster(x - 0.34, sy + 0.014, z, 2, wZ - 0.34, style);
      }
      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.48, wZ - 0.10), clearAcrylicMat);
      frontGlass.position.set(x - 0.47, intY + 1.54, z);
      group.add(frontGlass);
    };

    // ------------------------------------------------------------------------
    // 3A. LEFT BAY (NEAR BAY, z = -17.5 .. -8.0 — Fills sx = 0% .. 44%!)
    //     DIOR (Left) + HERO CRIMSON SK-II (Center) + ARMANI beauty (Right)
    // ------------------------------------------------------------------------
    {
      // 1) HERO OBSIDIAN-IVORY 'DIOR' ISLAND & BACK TOWER (z = -16.8 .. -14.2)
      const diorZ = -15.45;
      const diorDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.48, 0.90, 12), ivoryCounterMat);
      diorDrum.position.set(173.62, intY + 0.45, -14.55);
      const diorDrumTop = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 12), obsidianMat);
      diorDrumTop.position.set(173.62, intY + 0.925, -14.55);
      const diorDesk = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.90, 1.58), obsidianMat);
      diorDesk.position.set(173.92, intY + 0.45, -15.62);
      const diorDeskTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 1.65), ivoryCounterMat);
      diorDeskTop.position.set(173.92, intY + 0.925, -15.62);
      const diorDeskLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 1.52), frostedLightboxMat);
      diorDeskLed.position.set(173.47, intY + 0.88, -15.62);
      group.add(diorDrum, diorDrumTop, diorDesk, diorDeskTop, diorDeskLed);
      addBottleCluster(173.62, intY + 0.95, -14.55, 4, 0.56, 'dior');
      addBottleCluster(173.92, intY + 0.95, -15.62, 6, 1.18, 'dior');
      addBeautyStool(173.25, intY, -15.55, obsidianMat);

      const diorBack = new THREE.Mesh(new THREE.BoxGeometry(0.30, 2.75, 2.48), obsidianMat);
      diorBack.position.set(175.88, intY + 1.375, diorZ);
      const diorCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 2.54), obsidianMat);
      diorCanopy.position.set(175.56, gfY + 2.74, diorZ);
      const diorHeaderSign = new THREE.Mesh(new THREE.PlaneGeometry(2.22, 0.34), diorHeaderMat);
      diorHeaderSign.rotation.set(0, -Math.PI / 2, 0);
      diorHeaderSign.position.set(175.09, gfY + 2.74, diorZ);
      const diorScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.32), diorScreenMat);
      diorScreen.rotation.set(0, -Math.PI / 2, 0);
      diorScreen.position.set(175.71, intY + 1.62, diorZ);
      group.add(diorBack, diorCanopy, diorHeaderSign, diorScreen);
      addCosmeticVitrine(175.74, -14.48, 0.62, 2.38, obsidianMat, 'dior');

      // 2) HERO CRIMSON 'SK-II' PAVILION (z = -14.0 .. -10.4, dead-center of Left Bay!)
      const skZ = -12.20;
      const skCanopy = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.42, 3.48), crimsonLacquerMat);
      skCanopy.position.set(175.06, gfY + 2.74, skZ);
      const skCanopyRim = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.04, 3.54), champagneGoldMat);
      skCanopyRim.position.set(175.06, gfY + 2.52, skZ);
      const skSignFront = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.38), skHeaderMat);
      skSignFront.rotation.set(0, -Math.PI / 2, 0);
      skSignFront.position.set(174.04, gfY + 2.74, skZ);
      const skSignSide = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.36), skHeaderMat);
      skSignSide.position.set(174.92, gfY + 2.74, skZ + 1.75);
      group.add(skCanopy, skCanopyRim, skSignFront, skSignSide);

      const skBack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.55, 3.44), crimsonLacquerMat);
      skBack.position.set(175.95, intY + 1.275, skZ);
      const skFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.56, 1.62), ivoryCounterMat);
      skFrame.position.set(175.78, intY + 1.60, skZ);
      const skPortrait = new THREE.Mesh(new THREE.PlaneGeometry(1.50, 1.44), skPortraitMat);
      skPortrait.rotation.set(0, -Math.PI / 2, 0);
      skPortrait.position.set(175.71, intY + 1.60, skZ);
      group.add(skBack, skFrame, skPortrait);

      addCosmeticVitrine(175.72, -10.90, 0.84, 2.44, crimsonLacquerMat, 'skii');
      addCosmeticVitrine(175.72, -13.50, 0.84, 2.44, crimsonLacquerMat, 'skii');

      // Foreground L-shaped SK-II Counter w/ signature glowing pure-white front lightbox apron!
      const skCntMain = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.92, 2.18), crimsonLacquerMat);
      skCntMain.position.set(174.02, intY + 0.46, -12.35);
      const skCntTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.055, 2.26), ivoryCounterMat);
      skCntTop.position.set(174.02, intY + 0.945, -12.35);
      const skCntKick = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 2.20), champagneGoldMat);
      skCntKick.position.set(174.02, intY + 0.03, -12.35);
      const skWhiteFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.88, 1.14), champagneGoldMat);
      skWhiteFrame.position.set(173.68, intY + 0.46, -12.78);
      const skWhiteGlowF = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.78), frostedLightboxMat);
      skWhiteGlowF.rotation.set(0, -Math.PI / 2, 0);
      skWhiteGlowF.position.set(173.44, intY + 0.46, -12.78);
      const skWhiteGlowS = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.78), frostedLightboxMat);
      skWhiteGlowS.position.set(173.68, intY + 0.46, -12.20);
      const skRiser = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 1.65), frostedLightboxMat);
      skRiser.position.set(174.06, intY + 1.005, -12.35);
      const skMirStand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.32), champagneGoldMat);
      skMirStand.position.set(173.92, intY + 1.18, -11.42);
      const skMirGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.34), frostedLightboxMat);
      skMirGlow.rotation.set(0, -Math.PI / 2, 0);
      skMirGlow.position.set(173.88, intY + 1.19, -11.42);
      group.add(skCntMain, skCntTop, skCntKick, skWhiteFrame, skWhiteGlowF, skWhiteGlowS, skRiser, skMirStand, skMirGlow);

      addBottleCluster(174.06, intY + 1.04, -12.45, 7, 1.44, 'skii');
      addBeautyStool(173.32, intY, -11.15, crimsonLeatherMat);
      addBeautyStool(173.32, intY, -11.78, crimsonLeatherMat);

      // 3) SLEEK OBSIDIAN-VERMILION 'ARMANI beauty' PAVILION (z = -10.3 .. -7.9, peeking beside central pier!)
      const lArmZ = -9.15;
      const lArmBack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.75, 2.28), obsidianMat);
      lArmBack.position.set(175.94, intY + 1.375, lArmZ);
      const lArmCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.38, 2.32), obsidianMat);
      lArmCanopy.position.set(175.52, gfY + 2.74, lArmZ);
      const lArmSign = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 0.34), armaniHeaderMat);
      lArmSign.rotation.set(0, -Math.PI / 2, 0);
      lArmSign.position.set(174.96, gfY + 2.74, lArmZ);
      const lArmScr = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 1.34), armaniScreenMat);
      lArmScr.rotation.set(0, -Math.PI / 2, 0);
      lArmScr.position.set(175.79, intY + 1.60, lArmZ);
      group.add(lArmBack, lArmCanopy, lArmSign, lArmScr);
    }

    // ------------------------------------------------------------------------
    // 3B. CENTER BAY (SECOND BAY, z = -3.0 .. +12.5 — Fills sx = 54% .. 74%!)
    //     100% UNOBSTRUCTED past central pier shadow!
    //     Crimson 'SK-II' -> Alabaster 'ALBION' -> Obsidian 'DIOR' -> 'ARMANI beauty'
    // ------------------------------------------------------------------------
    {
      // 1) HERO CRIMSON 'SK-II' PAVILION (z = -2.8 .. +1.6, crowning base skBase at z=0.0!)
      const cSkZ = -0.60;
      const cSkCanopy = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.44, 4.30), crimsonLacquerMat);
      cSkCanopy.position.set(175.08, gfY + 2.74, cSkZ);
      const cSkCanopyRim = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.045, 4.36), champagneGoldMat);
      cSkCanopyRim.position.set(175.08, gfY + 2.51, cSkZ);
      const cSkSignFront = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 0.40), skHeaderMat);
      cSkSignFront.rotation.set(0, -Math.PI / 2, 0);
      cSkSignFront.position.set(174.06, gfY + 2.74, cSkZ);
      group.add(cSkCanopy, cSkCanopyRim, cSkSignFront);

      const cSkBack = new THREE.Mesh(new THREE.BoxGeometry(0.20, 2.55, 4.25), crimsonLacquerMat);
      cSkBack.position.set(175.98, intY + 1.275, cSkZ);
      const cSkFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.56, 1.64), ivoryCounterMat);
      cSkFrame.position.set(175.80, intY + 1.60, cSkZ);
      const cSkPortrait = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.44), skPortraitMat);
      cSkPortrait.rotation.set(0, -Math.PI / 2, 0);
      cSkPortrait.position.set(175.73, intY + 1.60, cSkZ);
      group.add(cSkBack, cSkFrame, cSkPortrait);

      addCosmeticVitrine(175.76, -2.18, 0.92, 2.44, crimsonLacquerMat, 'skii');
      addCosmeticVitrine(175.76, 0.96, 0.92, 2.44, crimsonLacquerMat, 'skii');

      // Upgrade base skBase counter (174.55, z=0.0) w/ glowing frosted-white front apron & 3D bottle riser
      const cSkFrontGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.72), frostedLightboxMat);
      cSkFrontGlow.rotation.set(0, -Math.PI / 2, 0);
      cSkFrontGlow.position.set(173.98, intY + 0.44, 0.0);
      const cSkRiser = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 1.95), frostedLightboxMat);
      cSkRiser.position.set(174.55, gfY + 1.015, 0.0);
      group.add(cSkFrontGlow, cSkRiser);
      addBottleCluster(174.55, gfY + 1.05, 0.0, 7, 1.68, 'skii');

      // 2) ALABASTER-GOLD 'ALBION' PAVILION (z = +1.8 .. +4.7)
      const cAlbZ = 3.25;
      const cAlbBack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.82, 2.80), alabasterMat);
      cAlbBack.position.set(175.96, intY + 1.41, cAlbZ);
      const cAlbCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 2.84), obsidianMat);
      cAlbCanopy.position.set(175.52, gfY + 2.74, cAlbZ);
      const cAlbSign = new THREE.Mesh(new THREE.PlaneGeometry(2.40, 0.34), albionHeaderMat);
      cAlbSign.rotation.set(0, -Math.PI / 2, 0);
      cAlbSign.position.set(174.95, gfY + 2.74, cAlbZ);
      group.add(cAlbBack, cAlbCanopy, cAlbSign);
      addCosmeticVitrine(175.78, cAlbZ, 1.95, 2.38, alabasterMat, 'dior');

      // 3) OBSIDIAN-IVORY 'DIOR' PAVILION w/ Sapphire Campaign Screen (z = +4.9 .. +8.1)
      const cDiorZ = 6.50;
      const cDiorBack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.82, 3.05), obsidianMat);
      cDiorBack.position.set(175.96, intY + 1.41, cDiorZ);
      const cDiorCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 3.08), obsidianMat);
      cDiorCanopy.position.set(175.52, gfY + 2.74, cDiorZ);
      const cDiorSign = new THREE.Mesh(new THREE.PlaneGeometry(2.50, 0.35), diorHeaderMat);
      cDiorSign.rotation.set(0, -Math.PI / 2, 0);
      cDiorSign.position.set(174.95, gfY + 2.74, cDiorZ);
      const cDiorScr = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.38), diorScreenMat);
      cDiorScr.rotation.set(0, -Math.PI / 2, 0);
      cDiorScr.position.set(175.81, intY + 1.60, cDiorZ);
      group.add(cDiorBack, cDiorCanopy, cDiorSign, cDiorScr);

      // Dress top of base circular island lnBase (174.45, y=6.92, z=+4.8) & elBase (z=-4.8) cleanly!
      const lnTray = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.76, 0.06, 10), ivoryCounterMat);
      lnTray.position.set(174.45, gfY + 0.95, 4.80);
      group.add(lnTray);
      addBottleCluster(174.45, gfY + 0.98, 4.80, 6, 1.05, 'dior');
      addBeautyStool(173.12, intY, 4.80, ivoryCounterMat);

      const armTray = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.06, 10), crimsonBrightMat);
      armTray.position.set(174.45, gfY + 1.01, -4.80);
      group.add(armTray);
      addBottleCluster(174.45, gfY + 1.04, -4.80, 5, 0.95, 'armani');

      // 4) OBSIDIAN-VERMILION 'ARMANI beauty' PAVILION (z = +8.3 .. +11.4, right of DIOR!)
      const cArmZ = 9.85;
      const cArmBack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.82, 2.95), obsidianMat);
      cArmBack.position.set(175.96, intY + 1.41, cArmZ);
      const cArmCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 2.98), obsidianMat);
      cArmCanopy.position.set(175.52, gfY + 2.74, cArmZ);
      const cArmSign = new THREE.Mesh(new THREE.PlaneGeometry(2.60, 0.35), armaniHeaderMat);
      cArmSign.rotation.set(0, -Math.PI / 2, 0);
      cArmSign.position.set(174.95, gfY + 2.74, cArmZ);
      const cArmScr = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 1.36), armaniScreenMat);
      cArmScr.rotation.set(0, -Math.PI / 2, 0);
      cArmScr.position.set(175.81, intY + 1.60, cArmZ);
      group.add(cArmBack, cArmCanopy, cArmSign, cArmScr);
    }

    // ------------------------------------------------------------------------
    // 3C. SOUTH BAY CONTINUITY (z = +11.8 .. +20.4) — Sunlit Luxury Counters
    // ------------------------------------------------------------------------
    {
      for (const [sz, hdrMat, bodyMat, style] of [
        [13.4, lancomeHeaderMat, obsidianMat, 'dior'],
        [17.4, diorHeaderMat, alabasterMat, 'skii']
      ]) {
        const bWall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.82, 3.2), bodyMat);
        bWall.position.set(175.96, intY + 1.41, sz);
        const can = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.38, 3.24), obsidianMat);
        can.position.set(175.54, gfY + 2.74, sz);
        const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.60, 0.34), hdrMat);
        sgn.rotation.set(0, -Math.PI / 2, 0);
        sgn.position.set(175.00, gfY + 2.74, sz);
        const cnt = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.90, 2.15), ivoryCounterMat);
        cnt.position.set(174.12, intY + 0.45, sz);
        group.add(bWall, can, sgn, cnt);
        addBottleCluster(174.12, intY + 0.90, sz, 4, 1.25, style);
      }
    }
  }

  // ==========================================================================
  // 4. CONCOURSE WARM HONEY-IVORY VEINED MARBLE FLOOR & SMOOTH CREAM PLASTER
  //    CEILING W/ PIN-SPOT DOWNLIGHTS & SLIM ARCHITECTURAL HVAC GRILLES
  // ==========================================================================
  {
    // Warm honey-ivory veined marble floor strictly at y = gfY + 0.014:
    // +14mm above base slab (6.000 -> ZERO Z-fighting) & -8mm BELOW planar Reflector (6.022 -> live mirror reflections!)
    const concourseFloor = new THREE.Mesh(new THREE.PlaneGeometry(10.42, 45.2), concourseMarbleMat);
    concourseFloor.rotation.set(-Math.PI / 2, 0, 0);
    concourseFloor.position.set(167.31, gfY + 0.014, 0.0);
    group.add(concourseFloor);

    // Subtle inlaid brushed champagne-bronze marble floor expansion strips
    for (const ex of [171.56, 172.52]) {
      const joint = new THREE.Mesh(new THREE.PlaneGeometry(0.032, 45.0), champagneGoldMat);
      joint.rotation.set(-Math.PI / 2, 0, 0);
      joint.position.set(ex, gfY + 0.016, 0.0);
      group.add(joint);
    }

    // Smooth Warm Cream Plaster Concourse Ceiling strictly at y = gfY + 5.33 (65mm below base slab soffit 11.395,
    // strictly East of Oval lift cutout x >= 162.10 -> ZERO blurry 2x1 light stickers & ZERO harsh black ceiling slots!)
    const ceilY = gfY + 5.33;
    const concourseCeil = new THREE.Mesh(new THREE.PlaneGeometry(10.42, 45.2), creamCeilMat);
    concourseCeil.rotation.set(Math.PI / 2, 0, 0);
    concourseCeil.position.set(167.31, ceilY, 0.0);
    group.add(concourseCeil);

    // Crisp recessed circular architectural pin-spot downlights across smooth cream ceiling
    for (let z = -19.5; z <= 19.5; z += 3.6) {
      for (const [dx, dzOff] of [[164.6, 0.0], [167.4, 1.8], [170.1, 0.0]]) {
        const lz = z + dzOff;
        if (lz > 21.0) continue;
        const baf = new THREE.Mesh(pinBaffleGeo, matteBlackMat);
        baf.position.set(dx, ceilY - 0.014, lz);
        const lns = new THREE.Mesh(pinLensGeo, warmPinLedMat);
        lns.rotation.set(Math.PI / 2, 0, 0);
        lns.position.set(dx, ceilY - 0.032, lz);
        group.add(baf, lns);
      }
    }

    // Slim recessed linear HVAC air-conditioning slot diffusers
    for (const [hx, hz, len] of [
      [169.35, -13.2, 2.4],
      [168.80, -4.5, 2.8],
      [169.35, 5.2, 2.6],
      [168.80, 14.5, 2.6]
    ]) {
      const slotFrame = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, len), hvacLouverMat);
      slotFrame.position.set(hx, ceilY - 0.012, hz);
      const slotCore = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.028, len - 0.06), brushedBronzeRevealMat);
      slotCore.position.set(hx, ceilY - 0.014, hz);
      group.add(slotFrame, slotCore);
    }

    // Subtle recessed architectural security dome in foreground cream ceiling
    for (const [cx, cz] of [[169.1, -11.4], [168.6, -2.4]]) {
      const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.03, 8), alabasterMat);
      domeBase.position.set(cx, ceilY - 0.015, cz);
      const domeLens = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), obsidianMat);
      domeLens.rotation.set(Math.PI, 0, 0);
      domeLens.position.set(cx, ceilY - 0.03, cz);
      group.add(domeBase, domeLens);
    }
  }

  return { group };
}
