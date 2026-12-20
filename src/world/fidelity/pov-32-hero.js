// ============================================================================
// POV-32 HERO MODULE — GF OVAL PARKSON ELITE 百盛 LUXURY COSMETICS PORTAL
// Phase 4 AAA Masterpiece — Photo-matched to 2025 1 Utama Walkthrough (turn_410_05741s.jpg)
// Locked Stage-A Camera: floor=1 (y=6.0), x=164.6, z=-15.2, yaw=-2.34, pitch=0.05
// ============================================================================

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['G320'];

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, alpha = false, isSignage = false } = {}) {
  if (typeof document === 'undefined') return null;
  const s = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((w * s) / 8) * 8);
  const rh = Math.max(64, Math.round((h * s) / 8) * 8);
  const c = document.createElement('canvas');
  c.width = rw;
  c.height = rh;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.save();
  if (rw !== w || rh !== h) {
    ctx.scale(rw / w, rh / h);
  }
  if (!alpha) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.clearRect(0, 0, w, h);
  }
  drawFn(ctx, w, h);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  if (srgb && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = isSignage ? 8 : 2;
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// HIGH-RESOLUTION PROCEDURAL CANVAS2D TEXTURE PAINTERS
// ============================================================================

function createHoneyIvoryMarbleTex(THREE, repeatX, repeatY) {
  return makeCanvasTex(THREE, 512, 256, (ctx, w, h) => {
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, '#f3ead9');
    baseGrad.addColorStop(0.5, '#ede0c8');
    baseGrad.addColorStop(1, '#f1e5cf');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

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
        const bloom = ctx.createRadialGradient(cx, cy, 4, cx, cy, tw * 0.62);
        bloom.addColorStop(0, 'rgba(214, 190, 152, 0.24)');
        bloom.addColorStop(0.6, 'rgba(232, 214, 184, 0.10)');
        bloom.addColorStop(1, 'rgba(232, 214, 184, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(c * tw, r * th, tw, th);
      }
    }

    const seedVal = (n) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    for (let v = 0; v < 22; v++) {
      const y0 = seedVal(v * 3 + 1) * h;
      const y1 = y0 + (seedVal(v * 3 + 2) - 0.5) * 95;
      const y2 = y1 + (seedVal(v * 3 + 3) - 0.5) * 90;
      const y3 = y0 + (seedVal(v * 3 + 4) - 0.5) * 55;
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(186, 158, 118, 0.17)' : 'rgba(202, 178, 142, 0.14)';
      ctx.lineWidth = 2 + seedVal(v + 40) * 4.5;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.bezierCurveTo(w * 0.33, y1, w * 0.66, y2, w, y3);
      ctx.stroke();

      ctx.strokeStyle = v % 4 === 0 ? 'rgba(154, 126, 90, 0.22)' : 'rgba(255, 250, 240, 0.28)';
      ctx.lineWidth = 0.8 + seedVal(v + 80) * 0.9;
      ctx.beginPath();
      ctx.moveTo(0, y0 + 1);
      ctx.bezierCurveTo(w * 0.35, y1 - 2, w * 0.64, y2 + 2.5, w, y3 - 1);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(164, 144, 115, 0.34)';
    ctx.lineWidth = 1.4;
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

function createBacklitTransomTex(THREE) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    // Clean softly glowing frosted milk-white backlit acrylic w/ gentle top/bottom depth vignette
    const vg = ctx.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0, '#c8d6e3');
    vg.addColorStop(0.14, '#e4edf5');
    vg.addColorStop(0.50, '#f2f6fa');
    vg.addColorStop(0.86, '#e2ebf3');
    vg.addColorStop(1, '#c4d2df');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(100, 116, 139, 0.16)';
    ctx.fillRect(w * 0.33, 0, 2, h);
    ctx.fillRect(w * 0.67, 0, 2, h);
  });
}

function createBrushedChampagneGoldTex(THREE) {
  return makeCanvasTex(THREE, 512, 64, (ctx, w, h) => {
    // Rich brushed metallic champagne-gold beveled specular gradient (#c8a258 core)
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#8d6c2c');
    g.addColorStop(0.24, '#e0be6e');
    g.addColorStop(0.48, '#c8a258');
    g.addColorStop(0.76, '#967330');
    g.addColorStop(1, '#6b4f1d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,244,210,0.10)' : 'rgba(48,34,10,0.08)';
      ctx.fillRect(0, y, w, 1);
    }
  }, { repeatX: 6, repeatY: 1 });
}

function createCrystalGlassBlockMaps(THREE) {
  // High-contrast recessed charcoal-pewter mortar backing behind clear specular beveled crystal cubes + pinpoint warm-white LED glints!
  const cols = 2;
  const rows = 11;

  const map = makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    // Dark recessed architectural mortar matrix for unmistakable crystal cube depth & contrast
    ctx.fillStyle = '#1b1e24';
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols;
    const rh = h / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 8;
        const y = r * rh + 7;
        const bw = cw - 16;
        const bh = rh - 14;

        // Crisp beveled clear/silver outer glass-block chamfer rim
        const outerG = ctx.createLinearGradient(x, y, x + bw, y + bh);
        outerG.addColorStop(0, '#f2f6fb');
        outerG.addColorStop(0.20, '#9ba5b3');
        outerG.addColorStop(0.55, '#3b414c');
        outerG.addColorStop(0.84, '#67707e');
        outerG.addColorStop(1, '#cfd8e4');
        ctx.fillStyle = outerG;
        ctx.fillRect(x, y, bw, bh);

        // Deeply recessed translucent clear/smoky-pewter crystal prism cavity
        const ix = x + 16;
        const iy = y + 13;
        const iw = bw - 32;
        const ih = bh - 26;
        const prismG = ctx.createRadialGradient(
          ix + iw * 0.40, iy + ih * 0.36, 3,
          ix + iw * 0.50, iy + ih * 0.50, Math.max(iw, ih) * 0.72
        );
        prismG.addColorStop(0, '#dce4ee');
        prismG.addColorStop(0.30, '#8c96a4');
        prismG.addColorStop(0.62, '#414752');
        prismG.addColorStop(0.86, '#272b33');
        prismG.addColorStop(1, '#181b21');
        ctx.fillStyle = prismG;
        ctx.fillRect(ix, iy, iw, ih);

        // Sharp cut-crystal diagonal chamfer lines & inner rim highlight
        ctx.strokeStyle = 'rgba(235, 242, 250, 0.85)';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(ix + 1, iy + 1, iw - 2, ih - 2);
        ctx.strokeStyle = 'rgba(210, 224, 242, 0.58)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 2, y + 2); ctx.lineTo(ix, iy);
        ctx.moveTo(x + bw - 2, y + 2); ctx.lineTo(ix + iw, iy);
        ctx.moveTo(x + 2, y + bh - 2); ctx.lineTo(ix, iy + ih);
        ctx.moveTo(x + bw - 2, y + bh - 2); ctx.lineTo(ix + iw, iy + ih);
        ctx.stroke();

        // Specular curved glass caustic glint inside block
        const caust = ctx.createRadialGradient(ix + iw * 0.32, iy + ih * 0.28, 2, ix + iw * 0.34, iy + ih * 0.32, iw * 0.34);
        caust.addColorStop(0, 'rgba(255, 255, 255, 0.90)');
        caust.addColorStop(0.45, 'rgba(215, 228, 244, 0.28)');
        caust.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = caust;
        ctx.fillRect(ix, iy, iw, ih);

        // Subtle warm champagne-gold mall bounce reflection inside lower prism facet
        ctx.fillStyle = 'rgba(220, 198, 152, 0.32)';
        ctx.fillRect(ix + iw * 0.42, iy + ih * 0.66, iw * 0.50, ih * 0.24);

        // Pinpoint warm-white LED star glint on outer cube corners
        const sx = (c === 0) ? x + 5 : x + bw - 5;
        const sy = y + 5;
        ctx.strokeStyle = '#fff9eb';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(sx - 12, sy); ctx.lineTo(sx + 12, sy);
        ctx.moveTo(sx, sy - 12); ctx.lineTo(sx, sy + 12);
        ctx.stroke();
      }
    }
  });

  const emissiveMap = makeCanvasTex(THREE, 512, 1024, (ctx, w, h) => {
    // Near-black mortar & backing so ONLY pinpoint warm-white LED glints & subtle facet edges glow!
    ctx.fillStyle = '#030406';
    ctx.fillRect(0, 0, w, h);
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 8;
        const y = r * rh + 7;
        const bw = cw - 16;
        const bh = rh - 14;

        // Delicate specular bevel edge catchlight
        ctx.strokeStyle = 'rgba(214, 224, 238, 0.34)';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(x + 14, y + 11, bw - 28, bh - 22);

        // Crisp pinpoint warm-white LED glint dots along crystal block corners
        const sx = (c === 0) ? x + 6 : x + bw - 6;
        const sy = y + 8;
        const pg = ctx.createRadialGradient(sx, sy, 1, sx, sy, 16);
        pg.addColorStop(0, '#ffffff');
        pg.addColorStop(0.28, 'rgba(255, 246, 220, 0.92)');
        pg.addColorStop(0.62, 'rgba(255, 236, 194, 0.22)');
        pg.addColorStop(1, 'rgba(255, 236, 194, 0)');
        ctx.fillStyle = pg;
        ctx.fillRect(sx - 16, sy - 16, 32, 32);
      }
    }
  });

  return { map, emissiveMap };
}

function createDappledChampagneColumnTex(THREE) {
  // Subtle dappled brushed metallic champagne architectural cladding (replaces Minecraft checkerboard!)
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#b8a579');
    g.addColorStop(0.35, '#cbb98c');
    g.addColorStop(0.70, '#ae9b70');
    g.addColorStop(1, '#c5b386');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Soft organic dappled metallic gold-ivory floral/bokeh light shimmer (zero blocky grid!)
    const seed = (n) => {
      const v = Math.sin(n * 91.3 + 17.7) * 43758.5453;
      return v - Math.floor(v);
    };
    for (let i = 0; i < 65; i++) {
      const px = seed(i * 3 + 1) * w;
      const py = seed(i * 3 + 2) * h;
      const rad = 22 + seed(i * 3 + 3) * 48;
      const light = i % 3 !== 0;
      const rg = ctx.createRadialGradient(px, py, 2, px, py, rad);
      if (light) {
        rg.addColorStop(0, 'rgba(255, 249, 226, 0.42)');
        rg.addColorStop(0.5, 'rgba(235, 218, 172, 0.16)');
        rg.addColorStop(1, 'rgba(210, 190, 140, 0)');
      } else {
        rg.addColorStop(0, 'rgba(118, 100, 62, 0.24)');
        rg.addColorStop(1, 'rgba(118, 100, 62, 0)');
      }
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine vertical brushed champagne architectural seam hairlines
    ctx.strokeStyle = 'rgba(128, 110, 72, 0.18)';
    ctx.lineWidth = 1.5;
    for (let x = 128; x < w; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
  }, { repeatX: 1, repeatY: 2 });
}

function createShadedVitrineBackTex(THREE, isDarkTheme = false) {
  // Warm spot-lit luxury retail display niche w/ recessed shelf drop-shadows & soft overhead light pools!
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (isDarkTheme) {
      bg.addColorStop(0, '#3a3430');
      bg.addColorStop(0.45, '#252120');
      bg.addColorStop(1, '#151314');
    } else {
      bg.addColorStop(0, '#fffaf0');
      bg.addColorStop(0.45, '#efe7da');
      bg.addColorStop(1, '#d7cbb8');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Soft side-wall AO framing inside vitrine recess
    const sideAO = ctx.createLinearGradient(0, 0, w, 0);
    sideAO.addColorStop(0, 'rgba(30, 22, 14, 0.28)');
    sideAO.addColorStop(0.14, 'rgba(30, 22, 14, 0)');
    sideAO.addColorStop(0.86, 'rgba(30, 22, 14, 0)');
    sideAO.addColorStop(1, 'rgba(30, 22, 14, 0.28)');
    ctx.fillStyle = sideAO;
    ctx.fillRect(0, 0, w, h);

    // 3 horizontal shelf bays with warm downlight pools & recessed AO shadow beneath each shelf
    const bayYs = [42, 188, 334];
    for (const by of bayYs) {
      // Warm scalloped downlight pool beneath each shelf edge
      const spot = ctx.createRadialGradient(w * 0.5, by + 18, 8, w * 0.5, by + 56, w * 0.52);
      spot.addColorStop(0, isDarkTheme ? 'rgba(255, 236, 198, 0.42)' : 'rgba(255, 250, 236, 0.78)');
      spot.addColorStop(0.6, isDarkTheme ? 'rgba(255, 224, 175, 0.14)' : 'rgba(246, 234, 210, 0.28)');
      spot.addColorStop(1, 'rgba(255, 240, 210, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, by, w, 138);

      // Crisp warm-gold under-shelf LED light bar + soft shadow lip above shelf
      ctx.fillStyle = 'rgba(42, 32, 22, 0.22)';
      ctx.fillRect(0, by - 10, w, 10);
      ctx.fillStyle = isDarkTheme ? 'rgba(255, 235, 195, 0.75)' : 'rgba(255, 248, 226, 0.90)';
      ctx.fillRect(16, by, w - 32, 5);
    }
  });
}

function createEliteChineseChannelTex(THREE, isReturnLayer) {
  return makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    const drawText = (fillStyle, strokeStyle, lineWidth) => {
      ctx.font = 'italic 600 150px Georgia, "Times New Roman", serif';
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        fitStrokeText(ctx, 'Elite', 84, h * 0.53, 370, 48);
      }
      ctx.fillStyle = fillStyle;
      fitFillText(ctx, 'Elite', 84, h * 0.53, 370, 48);

      ctx.font = '700 148px "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        fitStrokeText(ctx, '百盛', 504, h * 0.52, 434, 48);
      }
      ctx.fillStyle = fillStyle;
      fitFillText(ctx, '百盛', 504, h * 0.52, 434, 48);
    };

    if (isReturnLayer) {
      drawText('#161920', '#111318', 12);
    } else {
      // Rich dark satin-metallic beveled gunmetal-silver face (pops razor-sharp against milk-white backlit transom!)
      const metalGrad = ctx.createLinearGradient(0, 20, 0, h - 20);
      metalGrad.addColorStop(0, '#5a606c');
      metalGrad.addColorStop(0.38, '#3a3e47');
      metalGrad.addColorStop(0.72, '#2b2f38');
      metalGrad.addColorStop(1, '#4c525e');
      drawText(metalGrad, '#14171d', 7);
    }
  }, { alpha: true, isSignage: true });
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

    ctx.save();
    ctx.translate(226, 232);
    ctx.rotate(-0.14);

    const faceGrad = ctx.createRadialGradient(22, -26, 12, 0, 12, 145);
    faceGrad.addColorStop(0, '#fae5da');
    faceGrad.addColorStop(0.45, '#ebc1ae');
    faceGrad.addColorStop(0.82, '#cf947e');
    faceGrad.addColorStop(1, '#ae7460');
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
    fitFillText(ctx, 'SK-II', 0, -24, 50, 7);
    ctx.fillStyle = '#7f1d1d';
    ctx.font = '600 8px Arial, sans-serif';
    fitFillText(ctx, 'FACIAL TREATMENT', 0, -2, 50, 5);
    fitFillText(ctx, 'ESSENCE', 0, 11, 50, 5);
    fitFillText(ctx, 'PITERA™', 0, 28, 50, 5);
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
    fitFillText(ctx, 'SK-II', w - 42, 44, w * 0.42, 10);
    ctx.font = '500 11px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#6b2025';
    fitFillText(ctx, 'CLEAR SKIN WITH PITERA™', w - 42, 62, w * 0.42, 7);
  }, { isSignage: true });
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
    fitFillText(ctx, '1 UTAMA', 42, 52, 280, 14);
    ctx.fillStyle = '#facc15';
    ctx.font = '600 17px "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'INTERACTIVE DIRECTORY  •  LEVEL G', 42, 86, w * 0.82, 10);
    ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'right';
    ctx.font = '700 24px "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, '15:39', w - 42, 60, 110, 12);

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
    fitFillText(ctx, 'PARKSON', w - 91, 268, 72, 8);
    fitFillText(ctx, 'ELITE', w - 91, 290, 72, 8);
    fitFillText(ctx, 'G320', w - 91, 312, 72, 8);

    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(w - 148, 270, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(w - 148, 270, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 15px Arial, sans-serif';
    fitFillText(ctx, 'THE OVAL • GF', w * 0.44, 286, 200, 9);

    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'left';
    ctx.font = '800 21px "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'HAUTE BEAUTÉ & LUXE G HIGHLIGHTS', 42, 464, w * 0.82, 11);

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
      fitFillText(ctx, tiles[i][0], tx + 112, ty + 48, 192, 11);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '500 15px "Helvetica Neue", Arial, sans-serif';
      fitFillText(ctx, tiles[i][1], tx + 112, ty + 73, 192, 9);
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
      fitFillText(ctx, navs[n], nx + 55, h - 47, 92, 9);
    }
  }, { isSignage: true });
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
    fitFillText(ctx, 'PARKSON Elite 百盛', w * 0.5, 62, w * 0.80, 12);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'LUXURY BEAUTY FEST  •  LEVEL G', w * 0.5, 96, w * 0.80, 10);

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
      fitFillText(ctx, c.title, w * 0.5, c.y + 48, w * 0.78, 11);
      ctx.fillStyle = '#5c4529';
      ctx.font = '600 18px "Helvetica Neue", Arial, sans-serif';
      fitFillText(ctx, c.sub, w * 0.5, c.y + 84, w * 0.78, 9);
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
    fitFillText(ctx, 'HAUTE BEAUTÉ', w * 0.5, 622, w * 0.78, 12);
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
      fitFillText(ctx, ln, w * 0.5, 696 + idx * 48, w * 0.78, 10);
    });
  }, { isSignage: true });
}

function createBrandHeaderTex(THREE, label, sub, bgHex, fgHex, accentHex, fontSpec = '700 72px Georgia, serif') {
  return makeCanvasTex(THREE, 1024, 256, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    const sheen = ctx.createLinearGradient(0, 0, 0, h * 0.48);
    sheen.addColorStop(0, 'rgba(255,255,255,0.18)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h * 0.48);

    if (accentHex) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, w, 4);
      ctx.fillRect(0, h - 14, w, 14);
    }
    const scaledFont = fontSpec.replace(/(\d+(?:\.\d+)?)px/, (_, px) => `${Math.round(parseFloat(px) * 2)}px`);
    ctx.fillStyle = fgHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = scaledFont;
    fitFillText(ctx, label, w * 0.5, sub ? h * 0.43 : h * 0.51, w * 0.86, 28);
    if (sub) {
      ctx.font = '600 34px "Helvetica Neue", Arial, sans-serif';
      ctx.fillStyle = accentHex || fgHex;
      fitFillText(ctx, sub, w * 0.5, h * 0.79, w * 0.84, 18);
    }
  }, { isSignage: true });
}

function createCounterPlaqueTex(THREE, label, bgHex, fgHex, accentHex) {
  return makeCanvasTex(THREE, 512, 128, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = fgHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 50px Georgia, "Times New Roman", serif';
    fitFillText(ctx, label, w * 0.5, h * 0.52, w * 0.84, 16);
  }, { isSignage: true });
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
    fitFillText(ctx, 'DIOR', w * 0.5, 96, w * 0.82, 18);
    ctx.font = '600 22px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#e0f2fe';
    fitFillText(ctx, 'PARFUMS  •  HAUTE BEAUTÉ', w * 0.5, 444, w * 0.82, 11);
  }, { isSignage: true });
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
    fitFillText(ctx, 'ARMANI', w * 0.5, 90, w * 0.82, 16);
    ctx.font = '400 26px Georgia, serif';
    ctx.fillStyle = '#fecaca';
    fitFillText(ctx, 'beauty', w * 0.5, 126, w * 0.82, 12);
    ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fef2f2';
    fitFillText(ctx, 'SÌ PASSIONE  •  LIP MAESTRO', w * 0.5, 444, w * 0.82, 11);
  }, { isSignage: true });
}

function createLancomeCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 18, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#fce7f3');
    bg.addColorStop(0.45, '#f4b6cc');
    bg.addColorStop(0.85, '#8a3a5c');
    bg.addColorStop(1, '#3b1528');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Sculpted rose-gold Idôle crystal flacon
    const fl = ctx.createLinearGradient(w * 0.36, 170, w * 0.64, 390);
    fl.addColorStop(0, '#fff5f8');
    fl.addColorStop(0.5, '#f9d0dc');
    fl.addColorStop(1, '#d49a6a');
    ctx.fillStyle = fl;
    ctx.fillRect(w * 0.37, 178, w * 0.26, 208);
    ctx.strokeStyle = '#d4af5e';
    ctx.lineWidth = 6;
    ctx.strokeRect(w * 0.37, 178, w * 0.26, 208);
    ctx.fillStyle = '#d4af5e';
    ctx.fillRect(w * 0.45, 146, w * 0.10, 32);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '600 48px Georgia, serif';
    fitFillText(ctx, 'LANCÔME', w * 0.5, 92, w * 0.82, 16);
    ctx.font = '600 20px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fde6f0';
    fitFillText(ctx, 'IDÔLE  •  LA VIE EST BELLE', w * 0.5, 444, w * 0.82, 11);
  }, { isSignage: true });
}

function createEsteeCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 24, w * 0.5, h * 0.5, w * 0.74);
    bg.addColorStop(0, '#364d78');
    bg.addColorStop(0.5, '#192846');
    bg.addColorStop(1, '#0c1324');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Iconic amber-brown Advanced Night Repair serum bottle
    const btl = ctx.createLinearGradient(w * 0.40, 198, w * 0.60, 392);
    btl.addColorStop(0, '#d97706');
    btl.addColorStop(0.45, '#78350f');
    btl.addColorStop(1, '#451a03');
    ctx.fillStyle = btl;
    ctx.fillRect(w * 0.40, 206, w * 0.20, 182);
    ctx.fillStyle = '#d4af5e';
    ctx.fillRect(w * 0.44, 176, w * 0.12, 30);
    ctx.fillStyle = '#111827';
    ctx.fillRect(w * 0.47, 148, w * 0.06, 28);

    ctx.fillStyle = '#f8e6b0';
    ctx.textAlign = 'center';
    ctx.font = '600 38px Georgia, serif';
    fitFillText(ctx, 'ESTÉE LAUDER', w * 0.5, 92, w * 0.82, 14);
    ctx.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#e2e8f0';
    fitFillText(ctx, 'ADVANCED NIGHT REPAIR', w * 0.5, 444, w * 0.82, 11);
  }, { isSignage: true });
}

function createShiseidoCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.46, 20, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, '#ef4444');
    bg.addColorStop(0.42, '#991b1b');
    bg.addColorStop(0.84, '#2a080d');
    bg.addColorStop(1, '#120406');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Sculpted Shiseido Ultimune curved crimson glass serum bottle
    const btl = ctx.createLinearGradient(w * 0.36, 170, w * 0.64, 396);
    btl.addColorStop(0, '#fecaca');
    btl.addColorStop(0.28, '#dc2626');
    btl.addColorStop(0.70, '#7f1d1d');
    btl.addColorStop(1, '#3b0712');
    ctx.fillStyle = btl;
    ctx.beginPath();
    ctx.moveTo(w * 0.40, 390);
    ctx.bezierCurveTo(w * 0.35, 310, w * 0.37, 232, w * 0.43, 198);
    ctx.lineTo(w * 0.57, 198);
    ctx.bezierCurveTo(w * 0.63, 232, w * 0.65, 310, w * 0.60, 390);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,230,230,0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(w * 0.45, 162, w * 0.10, 36);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '700 48px Georgia, serif';
    fitFillText(ctx, 'SHISEIDO', w * 0.5, 88, w * 0.84, 16);
    ctx.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#fecaca';
    fitFillText(ctx, 'GINZA TOKYO  •  ULTIMUNE', w * 0.5, 444, w * 0.84, 11);
  }, { isSignage: true });
}

function createLaMerCampaignScreenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 24, w * 0.5, h * 0.5, w * 0.74);
    bg.addColorStop(0, '#4f9c88');
    bg.addColorStop(0.48, '#175447');
    bg.addColorStop(0.86, '#0a2923');
    bg.addColorStop(1, '#051512');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Iconic white porcelain Crème de la Mer jar with silver collar
    const jar = ctx.createLinearGradient(w * 0.33, 242, w * 0.67, 386);
    jar.addColorStop(0, '#ffffff');
    jar.addColorStop(0.5, '#f2efe9');
    jar.addColorStop(1, '#cfc7b8');
    ctx.fillStyle = jar;
    ctx.fillRect(w * 0.34, 248, w * 0.32, 134);
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(w * 0.35, 224, w * 0.30, 24);
    ctx.fillStyle = '#0f3d33';
    ctx.textAlign = 'center';
    ctx.font = '600 18px Georgia, serif';
    fitFillText(ctx, 'CRÈME DE LA MER', w * 0.5, 316, w * 0.28, 9);

    ctx.fillStyle = '#f8ecd0';
    ctx.font = '600 50px Georgia, serif';
    fitFillText(ctx, 'LA MER', w * 0.5, 92, w * 0.82, 16);
    ctx.font = '500 18px "Helvetica Neue", Arial, sans-serif';
    ctx.fillStyle = '#ccfbf1';
    fitFillText(ctx, 'MIRACLE BROTH™  •  HAUTE SKINCARE', w * 0.5, 444, w * 0.84, 11);
  }, { isSignage: true });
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
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.49);
    g.addColorStop(0, 'rgba(20, 14, 9, 0.62)');
    g.addColorStop(0.48, 'rgba(24, 17, 11, 0.34)');
    g.addColorStop(0.80, 'rgba(28, 20, 14, 0.10)');
    g.addColorStop(1, 'rgba(28, 20, 14, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { alpha: true });
}

// ============================================================================
// TRUE 3D EXTRUDED ARCHITECTURAL CHANNEL LETTERS FOR 'PARKSON'
// Built from exact vector THREE.Shape + ExtrudeGeometry (600 tris/word!)
// Verified 100% upright & left-to-right from locked POV-32 camera!
// ============================================================================

function makeParksonLetterShape(THREE, ch, w, h) {
  const s = new THREE.Shape();
  const t = h * 0.145;
  if (ch === 'P') {
    const midY = h * 0.44;
    const r = (h - midY) * 0.5;
    const cx = w - r;
    const cy = midY + r;
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, midY);
    s.lineTo(cx, midY);
    s.absarc(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(0, h);
    s.closePath();
    const hole = new THREE.Path();
    const ir = Math.max(0.02, r - t);
    hole.moveTo(t, midY + t);
    hole.lineTo(cx, midY + t);
    hole.absarc(cx, cy, ir, -Math.PI / 2, Math.PI / 2, false);
    hole.lineTo(t, h - t);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'A') {
    const topL = w * 0.5 - t * 0.52;
    const topR = w * 0.5 + t * 0.52;
    const barB = h * 0.24;
    const barT = barB + t * 0.88;
    const inL = (y) => t * 1.12 + (y / h) * (w * 0.5 - t * 1.12);
    const inR = (y) => w - inL(y);
    s.moveTo(0, 0);
    s.lineTo(t * 1.12, 0);
    s.lineTo(inL(barB), barB);
    s.lineTo(inR(barB), barB);
    s.lineTo(w - t * 1.12, 0);
    s.lineTo(w, 0);
    s.lineTo(topR, h);
    s.lineTo(topL, h);
    s.closePath();
    const hole = new THREE.Path();
    hole.moveTo(inL(barT), barT);
    hole.lineTo(inR(barT), barT);
    hole.lineTo(w * 0.5, h - t * 1.45);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'R') {
    const midY = h * 0.45;
    const r = (h - midY) * 0.5;
    const cx = w - r - w * 0.04;
    const cy = midY + r;
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, midY);
    s.lineTo(w * 0.48, midY);
    s.lineTo(w - t * 1.18, 0);
    s.lineTo(w, 0);
    s.lineTo(w * 0.65, midY + t * 0.14);
    const startAng = Math.asin(Math.max(-1, Math.min(1, (midY + t * 0.14 - cy) / r)));
    s.absarc(cx, cy, r, startAng, Math.PI / 2, false);
    s.lineTo(0, h);
    s.closePath();
    const hole = new THREE.Path();
    const ir = Math.max(0.02, r - t);
    hole.moveTo(t, midY + t);
    hole.lineTo(cx, midY + t);
    hole.absarc(cx, cy, ir, -Math.PI / 2, Math.PI / 2, false);
    hole.lineTo(t, h - t);
    hole.closePath();
    s.holes.push(hole);
  } else if (ch === 'K') {
    const midY = h * 0.50;
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, midY - t * 0.30);
    s.lineTo(w * 0.34, midY + t * 0.12);
    s.lineTo(w - t * 1.18, 0);
    s.lineTo(w, 0);
    s.lineTo(w * 0.48, midY + t * 0.55);
    s.lineTo(w * 0.96, h);
    s.lineTo(w * 0.96 - t * 1.24, h);
    s.lineTo(t, midY + t * 0.25);
    s.lineTo(t, h);
    s.lineTo(0, h);
    s.closePath();
  } else if (ch === 'S') {
    const pts = [
      [w * 0.04, h * 0.17], [w * 0.18, h * 0.05], [w * 0.48, 0], [w * 0.80, h * 0.05],
      [w * 0.96, h * 0.18], [w * 0.98, h * 0.35], [w * 0.88, h * 0.48], [w * 0.64, h * 0.56],
      [w * 0.34, h * 0.62], [w * 0.24, h * 0.70], [w * 0.26, h * 0.80], [w * 0.38, h * 0.86],
      [w * 0.64, h * 0.86], [w * 0.80, h * 0.79], [w * 0.94, h * 0.86], [w * 0.80, h * 0.96],
      [w * 0.52, h], [w * 0.20, h * 0.95], [w * 0.05, h * 0.82], [w * 0.04, h * 0.67],
      [w * 0.17, h * 0.54], [w * 0.44, h * 0.47], [w * 0.71, h * 0.41], [w * 0.79, h * 0.33],
      [w * 0.77, h * 0.21], [w * 0.64, h * 0.14], [w * 0.38, h * 0.14], [w * 0.19, h * 0.24]
    ];
    s.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
    s.closePath();
  } else if (ch === 'O') {
    const cx = w * 0.5;
    const cy = h * 0.5;
    s.absellipse(cx, cy, w * 0.5, h * 0.5, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path();
    hole.absellipse(cx, cy, w * 0.5 - t, h * 0.5 - t, 0, Math.PI * 2, true, 0);
    s.holes.push(hole);
  } else if (ch === 'N') {
    s.moveTo(0, 0);
    s.lineTo(t, 0);
    s.lineTo(t, h * 0.74);
    s.lineTo(w - t, 0);
    s.lineTo(w, 0);
    s.lineTo(w, h);
    s.lineTo(w - t, h);
    s.lineTo(w - t, h * 0.26);
    s.lineTo(t, h);
    s.lineTo(0, h);
    s.closePath();
  }
  return s;
}

function add3DParksonChannelWord(THREE, targetGroup, {
  xBack, yBottom, zStart, letterH, letterW, gap, depth, faceMat, returnMat, railMat
}) {
  const letters = ['P', 'A', 'R', 'K', 'S', 'O', 'N'];
  const zStep = letterW + gap;
  const totalZ = letters.length * letterW + (letters.length - 1) * gap;
  const zMid = zStart + totalZ * 0.5;
  const yCenter = yBottom + letterH * 0.5;

  // Slim twin brushed-silver standoff mounting rails cleanly behind the extruded channel letters
  for (const ry of [yCenter - letterH * 0.28, yCenter + letterH * 0.28]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.020, totalZ + 0.14), railMat);
    rail.position.set(xBack + 0.032, ry, zMid);
    targetGroup.add(rail);
  }

  for (let i = 0; i < letters.length; i++) {
    const sh = makeParksonLetterShape(THREE, letters[i], letterW, letterH);
    const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 6 });
    const mesh = new THREE.Mesh(geo, [faceMat, returnMat]);
    // Local +X -> World +Z (left-to-right), Local +Y -> World +Y (up), Local +Z -> World -X (outward toward viewer)
    mesh.rotation.set(0, -Math.PI / 2, 0);
    mesh.position.set(xBack, yBottom, zStart + i * zStep);
    targetGroup.add(mesh);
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
    color: '#8e816b',
    roughness: 0.34,
    metalness: 0.34
  });
  const champagneGoldTex = createBrushedChampagneGoldTex(THREE);
  const champagneGoldMat = new THREE.MeshStandardMaterial({
    color: '#c8a258',
    map: champagneGoldTex,
    roughness: 0.25,
    metalness: 0.85
  });
  const warmBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#645744',
    roughness: 0.30,
    metalness: 0.72
  });
  const subtleRevealMat = new THREE.MeshStandardMaterial({
    color: '#3f382e',
    roughness: 0.40,
    metalness: 0.56
  });
  // Darker satin-metallic beveled face + deep dark brushed-gunmetal 3D returns -> razor-sharp contrast over backlit transom!
  const satinSilverLetterMat = new THREE.MeshStandardMaterial({
    color: '#383b42',
    roughness: 0.24,
    metalness: 0.78
  });
  const gunmetalReturnMat = new THREE.MeshStandardMaterial({
    color: '#181b20',
    roughness: 0.28,
    metalness: 0.82
  });
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#aeb6c2',
    roughness: 0.24,
    metalness: 0.84
  });
  const backlitTransomTex = createBacklitTransomTex(THREE);
  const milkWhiteTransomMat = new THREE.MeshStandardMaterial({
    color: '#e2ebf4',
    map: backlitTransomTex,
    emissive: '#dceaf8',
    emissiveMap: backlitTransomTex,
    emissiveIntensity: 0.76,
    roughness: 0.22,
    metalness: 0.04
  });
  const warmPinLedMat = new THREE.MeshStandardMaterial({
    color: '#fffef5',
    emissive: '#fff4d6',
    emissiveIntensity: 1.48,
    roughness: 0.18
  });
  const pinTrimChampagneMat = new THREE.MeshStandardMaterial({
    color: '#bdb4a4',
    roughness: 0.42,
    metalness: 0.38
  });
  const crystalSparkleLedMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff4d8',
    emissiveIntensity: 1.65,
    roughness: 0.10
  });
  const warmCoveMat = new THREE.MeshStandardMaterial({
    color: '#f5ebd6',
    emissive: '#ffe4ad',
    emissiveIntensity: 0.76,
    roughness: 0.28
  });
  const crimsonLacquerMat = new THREE.MeshStandardMaterial({
    color: '#630812',
    roughness: 0.16,
    metalness: 0.16
  });
  const crimsonBrightMat = new THREE.MeshStandardMaterial({
    color: '#8f121f',
    roughness: 0.20,
    metalness: 0.12
  });
  const crimsonLeatherMat = new THREE.MeshStandardMaterial({
    color: '#7c111d',
    roughness: 0.44,
    metalness: 0.04
  });
  const esteeNavyMat = new THREE.MeshStandardMaterial({
    color: '#142038',
    roughness: 0.24,
    metalness: 0.24
  });
  const laMerEmeraldMat = new THREE.MeshStandardMaterial({
    color: '#0e362d',
    roughness: 0.22,
    metalness: 0.20
  });
  const roseGoldMat = new THREE.MeshStandardMaterial({
    color: '#d49a89',
    roughness: 0.24,
    metalness: 0.82
  });
  const blushLeatherMat = new THREE.MeshStandardMaterial({
    color: '#c98a9a',
    roughness: 0.44,
    metalness: 0.04
  });
  const navyLeatherMat = new THREE.MeshStandardMaterial({
    color: '#1e3054',
    roughness: 0.44,
    metalness: 0.06
  });
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: '#121317',
    roughness: 0.20,
    metalness: 0.24
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#1a1c21',
    roughness: 0.48,
    metalness: 0.34
  });
  const ivoryCounterMat = new THREE.MeshStandardMaterial({
    color: '#dcd7cc',
    roughness: 0.20,
    metalness: 0.06
  });
  const alabasterMat = new THREE.MeshStandardMaterial({
    color: '#dad3c6',
    roughness: 0.34,
    metalness: 0.04
  });
  const sunlitHallWallMat = new THREE.MeshStandardMaterial({
    color: '#dcd3c3',
    roughness: 0.64,
    metalness: 0.02
  });
  const frostedLightboxMat = new THREE.MeshStandardMaterial({
    color: '#e2e6ec',
    emissive: '#eef4fc',
    emissiveIntensity: 0.56,
    roughness: 0.18
  });
  const clearAcrylicMat = new THREE.MeshStandardMaterial({
    color: '#dde8f2',
    roughness: 0.08,
    metalness: 0.20,
    transparent: true,
    opacity: 0.26,
    depthWrite: false
  });
  const hvacLouverMat = new THREE.MeshStandardMaterial({
    color: '#ccc6ba',
    roughness: 0.48,
    metalness: 0.30
  });
  const hvacRecessMat = new THREE.MeshStandardMaterial({
    color: '#7f786c',
    roughness: 0.62,
    metalness: 0.24
  });

  // Procedural Textured Materials (diffuse white <= 0.85 so zero bloom washout!)
  const concourseMarbleTex = createHoneyIvoryMarbleTex(THREE, 6, 14);
  const concourseMarbleMat = new THREE.MeshStandardMaterial({
    color: '#ded5c4',
    map: concourseMarbleTex,
    roughness: 0.18,
    metalness: 0.04
  });

  const interiorMarbleTex = createHoneyIvoryMarbleTex(THREE, 2.5, 14);
  const interiorMarbleMat = new THREE.MeshStandardMaterial({
    color: '#e0d7c7',
    map: interiorMarbleTex,
    roughness: 0.15,
    metalness: 0.05
  });

  const crystalMaps = createCrystalGlassBlockMaps(THREE);
  const crystalBlockWallMat = new THREE.MeshStandardMaterial({
    color: '#d8dfe8',
    map: crystalMaps.map,
    emissive: '#fff6e2',
    emissiveMap: crystalMaps.emissiveMap,
    emissiveIntensity: 0.72,
    roughness: 0.08,
    metalness: 0.58
  });
  const crystalFacetBossMat = new THREE.MeshStandardMaterial({
    color: '#d4dce6',
    roughness: 0.06,
    metalness: 0.72,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });

  const dappledColTex = createDappledChampagneColumnTex(THREE);
  const dappledColMat = new THREE.MeshStandardMaterial({
    color: '#d8c596',
    map: dappledColTex,
    roughness: 0.28,
    metalness: 0.60
  });

  const shadedLightVitrineTex = createShadedVitrineBackTex(THREE, false);
  const shadedLightVitrineMat = new THREE.MeshStandardMaterial({
    map: shadedLightVitrineTex,
    emissive: '#fff4df',
    emissiveMap: shadedLightVitrineTex,
    emissiveIntensity: 0.34,
    roughness: 0.30
  });
  const shadedDarkVitrineTex = createShadedVitrineBackTex(THREE, true);
  const shadedDarkVitrineMat = new THREE.MeshStandardMaterial({
    map: shadedDarkVitrineTex,
    emissive: '#ffe9c6',
    emissiveMap: shadedDarkVitrineTex,
    emissiveIntensity: 0.28,
    roughness: 0.30
  });

  const eliteFaceTex = createEliteChineseChannelTex(THREE, false);
  const eliteReturnTex = createEliteChineseChannelTex(THREE, true);
  const eliteFaceMat = new THREE.MeshStandardMaterial({
    map: eliteFaceTex,
    roughness: 0.24,
    metalness: 0.76,
    alphaTest: 0.42,
    side: THREE.DoubleSide
  });
  const eliteReturnMat = new THREE.MeshStandardMaterial({
    map: eliteReturnTex,
    roughness: 0.32,
    metalness: 0.78,
    alphaTest: 0.42,
    side: THREE.DoubleSide
  });

  const skPortraitTex = createSKIIPortraitLightboxTex(THREE);
  const skPortraitMat = new THREE.MeshStandardMaterial({
    map: skPortraitTex,
    emissive: '#fff0e8',
    emissiveMap: skPortraitTex,
    emissiveIntensity: 0.50,
    roughness: 0.18
  });

  const lcdDirTex = createMallDirectoryLCDTex(THREE);
  const lcdDirMat = new THREE.MeshStandardMaterial({
    map: lcdDirTex,
    emissive: '#ffffff',
    emissiveMap: lcdDirTex,
    emissiveIntensity: 0.68,
    roughness: 0.14
  });

  const promoStandTex = createAcrylicPromoStandTex(THREE);
  const promoStandMat = new THREE.MeshStandardMaterial({
    map: promoStandTex,
    emissive: '#fff7e6',
    emissiveMap: promoStandTex,
    emissiveIntensity: 0.20,
    roughness: 0.26
  });

  const skHeaderTex = createBrandHeaderTex(THREE, 'SK-II', '', '#560710', '#ffffff', '#c8a258', '800 74px Georgia, serif');
  const skHeaderMat = new THREE.MeshStandardMaterial({
    map: skHeaderTex,
    emissive: '#ffffff',
    emissiveMap: skHeaderTex,
    emissiveIntensity: 0.42,
    roughness: 0.20
  });

  const diorHeaderTex = createBrandHeaderTex(THREE, 'DIOR', '', '#101116', '#ffffff', '#c8a258', '700 72px Georgia, serif');
  const diorHeaderMat = new THREE.MeshStandardMaterial({
    map: diorHeaderTex,
    emissive: '#ffffff',
    emissiveMap: diorHeaderTex,
    emissiveIntensity: 0.48,
    roughness: 0.20
  });

  const esteeHeaderTex = createBrandHeaderTex(THREE, 'ESTÉE LAUDER', '', '#121e36', '#f5e1a4', '#c8a258', '600 46px Georgia, serif');
  const esteeHeaderMat = new THREE.MeshStandardMaterial({
    map: esteeHeaderTex,
    emissive: '#fff5dc',
    emissiveMap: esteeHeaderTex,
    emissiveIntensity: 0.42,
    roughness: 0.22
  });

  const albionHeaderTex = createBrandHeaderTex(THREE, 'A L B I O N', '', '#15151a', '#ffffff', '#c8a258', '600 54px "Helvetica Neue", Arial, sans-serif');
  const albionHeaderMat = new THREE.MeshStandardMaterial({
    map: albionHeaderTex,
    emissive: '#ffffff',
    emissiveMap: albionHeaderTex,
    emissiveIntensity: 0.46,
    roughness: 0.22
  });

  const armaniHeaderTex = createBrandHeaderTex(THREE, 'ARMANI beauty', '', '#120a0d', '#ffffff', '#cc1e28', '700 52px "Helvetica Neue", Arial, sans-serif');
  const armaniHeaderMat = new THREE.MeshStandardMaterial({
    map: armaniHeaderTex,
    emissive: '#ffffff',
    emissiveMap: armaniHeaderTex,
    emissiveIntensity: 0.48,
    roughness: 0.22
  });

  const lancomeHeaderTex = createBrandHeaderTex(THREE, 'LANCÔME', 'PARIS', '#1e121a', '#ffffff', '#eca8c0', '600 54px Georgia, serif');
  const lancomeHeaderMat = new THREE.MeshStandardMaterial({
    map: lancomeHeaderTex,
    emissive: '#ffffff',
    emissiveMap: lancomeHeaderTex,
    emissiveIntensity: 0.44,
    roughness: 0.22
  });

  const yslHeaderTex = createBrandHeaderTex(THREE, 'YSL BEAUTÉ', '', '#0e0e12', '#f5e1a4', '#c8a258', '700 56px Georgia, serif');
  const yslHeaderMat = new THREE.MeshStandardMaterial({
    map: yslHeaderTex,
    emissive: '#fff6da',
    emissiveMap: yslHeaderTex,
    emissiveIntensity: 0.46,
    roughness: 0.20
  });

  const shiseidoHeaderTex = createBrandHeaderTex(THREE, 'SHISEIDO', 'GINZA TOKYO', '#1a090d', '#ffffff', '#dc2626', '700 58px Georgia, serif');
  const shiseidoHeaderMat = new THREE.MeshStandardMaterial({
    map: shiseidoHeaderTex,
    emissive: '#ffffff',
    emissiveMap: shiseidoHeaderTex,
    emissiveIntensity: 0.46,
    roughness: 0.20
  });

  const laMerHeaderTex = createBrandHeaderTex(THREE, 'LA MER', '', '#0a2822', '#f5e6c4', '#c8a258', '600 60px Georgia, serif');
  const laMerHeaderMat = new THREE.MeshStandardMaterial({
    map: laMerHeaderTex,
    emissive: '#f5f0dc',
    emissiveMap: laMerHeaderTex,
    emissiveIntensity: 0.44,
    roughness: 0.20
  });

  const piteraPlaqueTex = createCounterPlaqueTex(THREE, 'PITERA™', '#5b0912', '#ffffff', '#d4af5e');
  const piteraPlaqueMat = new THREE.MeshStandardMaterial({
    map: piteraPlaqueTex,
    emissive: '#ffecec',
    emissiveMap: piteraPlaqueTex,
    emissiveIntensity: 0.48,
    roughness: 0.20
  });

  const diorScreenTex = createDiorCampaignScreenTex(THREE);
  const diorScreenMat = new THREE.MeshStandardMaterial({
    map: diorScreenTex,
    emissive: '#a8d8ff',
    emissiveMap: diorScreenTex,
    emissiveIntensity: 0.62,
    roughness: 0.16
  });

  const armaniScreenTex = createArmaniCampaignScreenTex(THREE);
  const armaniScreenMat = new THREE.MeshStandardMaterial({
    map: armaniScreenTex,
    emissive: '#ffbdbd',
    emissiveMap: armaniScreenTex,
    emissiveIntensity: 0.58,
    roughness: 0.18
  });

  const lancomeScreenTex = createLancomeCampaignScreenTex(THREE);
  const lancomeScreenMat = new THREE.MeshStandardMaterial({
    map: lancomeScreenTex,
    emissive: '#ffd8e8',
    emissiveMap: lancomeScreenTex,
    emissiveIntensity: 0.56,
    roughness: 0.18
  });

  const esteeScreenTex = createEsteeCampaignScreenTex(THREE);
  const esteeScreenMat = new THREE.MeshStandardMaterial({
    map: esteeScreenTex,
    emissive: '#cadcff',
    emissiveMap: esteeScreenTex,
    emissiveIntensity: 0.54,
    roughness: 0.18
  });

  const shiseidoScreenTex = createShiseidoCampaignScreenTex(THREE);
  const shiseidoScreenMat = new THREE.MeshStandardMaterial({
    map: shiseidoScreenTex,
    emissive: '#ffc4c4',
    emissiveMap: shiseidoScreenTex,
    emissiveIntensity: 0.56,
    roughness: 0.18
  });

  const laMerScreenTex = createLaMerCampaignScreenTex(THREE);
  const laMerScreenMat = new THREE.MeshStandardMaterial({
    map: laMerScreenTex,
    emissive: '#bff0e2',
    emissiveMap: laMerScreenTex,
    emissiveIntensity: 0.52,
    roughness: 0.18
  });

  const creamCeilTex = createCreamPlasterCeilTex(THREE);
  const creamCeilMat = new THREE.MeshStandardMaterial({
    color: '#dfd6c7',
    map: creamCeilTex,
    roughness: 0.82,
    metalness: 0.02
  });

  const shadowTex = createContactShadowTex(THREE);
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false
  });

  // Perfume bottle / skincare jar materials
  const bottleAmberMat = new THREE.MeshStandardMaterial({ color: '#e6b85c', roughness: 0.14, metalness: 0.42 });
  const bottleRubyMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.16, metalness: 0.18 });
  const bottleFrostMat = new THREE.MeshStandardMaterial({ color: '#f8f5ef', emissive: '#fff8eb', emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.12 });
  const bottleBlushMat = new THREE.MeshStandardMaterial({ color: '#f4b6c2', roughness: 0.16, metalness: 0.15 });
  const bottleOnyxMat = new THREE.MeshStandardMaterial({ color: '#1b1d24', roughness: 0.14, metalness: 0.55 });

  // Lean Shared Reusable Geometries (keeps total tris strictly < 11,000!)
  const bottleTallGeo = new THREE.BoxGeometry(0.056, 0.18, 0.056);
  const bottleCapGeo = new THREE.BoxGeometry(0.038, 0.048, 0.038);
  const bottleSquareGeo = new THREE.BoxGeometry(0.068, 0.12, 0.048);
  const jarGeo = new THREE.CylinderGeometry(0.042, 0.040, 0.075, 6);
  const stoolSeatGeo = new THREE.CylinderGeometry(0.21, 0.19, 0.085, 10);
  const stoolStemGeo = new THREE.CylinderGeometry(0.026, 0.032, 0.58, 6);
  const stoolBaseGeo = new THREE.CylinderGeometry(0.20, 0.22, 0.03, 8);
  const pinTrimRingGeo = new THREE.CylinderGeometry(0.088, 0.082, 0.018, 8, 1, true);
  const pinLensGeo = new THREE.CircleGeometry(0.066, 8);
  const crystalBossGeo = new THREE.BoxGeometry(0.042, 0.36, 0.26);
  const sparkleDotGeo = new THREE.OctahedronGeometry(0.030, 0);
  const vanityMirrorFootGeo = new THREE.BoxGeometry(0.14, 0.018, 0.22);
  const vanityMirrorFrameGeo = new THREE.BoxGeometry(0.045, 0.36, 0.28);
  const vanityMirrorGlowGeo = new THREE.PlaneGeometry(0.22, 0.30);
  const tabletStandGeo = new THREE.BoxGeometry(0.14, 0.22, 0.28);
  const clocheBaseGeo = new THREE.CylinderGeometry(0.12, 0.13, 0.025, 10);
  const clocheDomeGeo = new THREE.CylinderGeometry(0.10, 0.105, 0.22, 10);

  const addVanityMirror = (x, ySurf, z, frameMat = champagneGoldMat) => {
    const foot = new THREE.Mesh(vanityMirrorFootGeo, frameMat);
    foot.position.set(x, ySurf + 0.009, z);
    const frame = new THREE.Mesh(vanityMirrorFrameGeo, frameMat);
    frame.position.set(x + 0.01, ySurf + 0.20, z);
    const glow = new THREE.Mesh(vanityMirrorGlowGeo, frostedLightboxMat);
    glow.rotation.set(0, -Math.PI / 2, 0);
    glow.position.set(x - 0.015, ySurf + 0.20, z);
    group.add(foot, frame, glow);
  };

  // Batch ALL grounded contact AO shadow discs into a SINGLE low-draw-call mesh (renderOrder=4 above Reflector!)
  const aoQuadRects = [];
  const addGroundedAO = (x, z, w, d, y = gfY + 0.027) => {
    aoQuadRects.push({ x, y, z, w, d });
  };

  const addBeautyStool = (x, yFloor, z, seatMat) => {
    const base = new THREE.Mesh(stoolBaseGeo, brushedSteelMat);
    base.position.set(x, yFloor + 0.015, z);
    const stem = new THREE.Mesh(stoolStemGeo, brushedSteelMat);
    stem.position.set(x, yFloor + 0.31, z);
    const seat = new THREE.Mesh(stoolSeatGeo, seatMat);
    seat.position.set(x, yFloor + 0.64, z);
    group.add(base, stem, seat);
    addGroundedAO(x, z, 0.56, 0.56, yFloor + 0.004);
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
  // 1. PORTAL ARCHITECTURE: BRUSHED CHAMPAGNE-GOLD BEVELED CORNICE, SOFT
  //    GLOWING MILK-WHITE BACKLIT TRANSOM & TRUE 3D 'PARKSON Elite 百盛'
  // ==========================================================================
  {
    // Taller, richer 3-tier sculpted brushed metallic champagne-gold beveled cornice (y = 10.97 .. 11.33)
    const corniceMain = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.26, 45.6), champagneGoldMat);
    corniceMain.position.set(172.02, gfY + 5.16, 0.0);
    const corniceBevelMid = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.065, 45.6), champagneGoldMat);
    corniceBevelMid.position.set(172.00, gfY + 5.01, 0.0);
    const corniceBevelLip = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.035, 45.6), warmBronzeTrimMat);
    corniceBevelLip.position.set(172.02, gfY + 4.97, 0.0);
    const corniceUpperReveal = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 45.6), warmBronzeTrimMat);
    corniceUpperReveal.position.set(172.08, gfY + 5.305, 0.0);
    const crownCove = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.020, 44.8), warmCoveMat);
    crownCove.position.set(171.66, gfY + 5.31, 0.0);
    group.add(corniceMain, corniceBevelMid, corniceBevelLip, corniceUpperReveal, crownCove);

    // Sculpted vertical champagne-gold cornice divider fins above every pier edge
    for (const fz of [-20.72, -10.12, -7.08, 7.08, 10.12, 20.72]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.40, 0.075), champagneGoldMat);
      fin.position.set(171.68, gfY + 5.15, fz);
      group.add(fin);
    }

    // Soft Glowing Milk-White Backlit Transom Bands across all 3 bays (NO thick comic black border frame!)
    const baySpans = [
      { zMin: -20.72, zMax: -10.12, signCenterZ: -12.75, parksonW: 2.94, eliteW: 1.94, letterH: 0.72 },
      { zMin: -7.08, zMax: 7.08, signCenterZ: -1.60, parksonW: 3.84, eliteW: 2.48, letterH: 0.78 },
      { zMin: 10.12, zMax: 20.72, signCenterZ: 15.30, parksonW: 3.24, eliteW: 2.12, letterH: 0.74 }
    ];

    for (const bay of baySpans) {
      const bw = bay.zMax - bay.zMin;
      const bz = (bay.zMin + bay.zMax) * 0.5;

      const transom = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.28, bw), milkWhiteTransomMat);
      transom.position.set(172.10, gfY + 4.36, bz);
      // Ultra-slim architectural warm champagne-bronze channel trim (replaces thick comic black border!)
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.020, bw + 0.02), warmBronzeTrimMat);
      topTrim.position.set(172.02, gfY + 4.99, bz);
      const botTrim = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.028, bw + 0.02), warmBronzeTrimMat);
      botTrim.position.set(172.05, gfY + 3.72, bz);
      const portalSoffit = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, bw + 0.04), creamCeilMat);
      portalSoffit.position.set(172.52, gfY + 3.66, bz);
      group.add(transom, topTrim, botTrim, portalSoffit);

      // Warm recessed portal soffit downlights + flush brushed champagne-gold threshold inlay strip
      const soffitStep = bw / 4;
      for (let si = 1; si <= 3; si++) {
        const sz = bay.zMin + si * soffitStep;
        const sTrim = new THREE.Mesh(pinTrimRingGeo, pinTrimChampagneMat);
        sTrim.position.set(172.42, gfY + 3.59, sz);
        const sLens = new THREE.Mesh(pinLensGeo, warmPinLedMat);
        sLens.rotation.set(Math.PI / 2, 0, 0);
        sLens.position.set(172.42, gfY + 3.578, sz);
        group.add(sTrim, sLens);
      }
      const threshInlay = new THREE.Mesh(new THREE.PlaneGeometry(0.12, bw - 0.24), champagneGoldMat);
      threshInlay.rotation.set(-Math.PI / 2, 0, 0);
      threshInlay.position.set(172.05, gfY + 0.017, bz);
      group.add(threshInlay);

      // TRUE 3D EXTRUDED METALLIC CHANNEL LETTERS: 'PARKSON' + 4-layer 3D extruded 'Elite 百盛'
      const totalSignW = bay.parksonW + 0.16 + bay.eliteW;
      const zWordStart = bay.signCenterZ - totalSignW * 0.5;
      const singleLetterW = (bay.parksonW - 6 * 0.085) / 7;

      add3DParksonChannelWord(THREE, group, {
        xBack: 171.94,
        yBottom: gfY + 4.36 - bay.letterH * 0.5,
        zStart: zWordStart,
        letterH: bay.letterH,
        letterW: singleLetterW,
        gap: 0.085,
        depth: 0.085,
        faceMat: satinSilverLetterMat,
        returnMat: gunmetalReturnMat,
        railMat: brushedSteelMat
      });

      const eliteCenterZ = zWordStart + bay.parksonW + 0.14 + bay.eliteW * 0.5;
      const eliteH = bay.letterH * 1.06;
      for (const ry of [gfY + 4.36 - bay.letterH * 0.28, gfY + 4.36 + bay.letterH * 0.28]) {
        const erail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.020, bay.eliteW + 0.10), brushedSteelMat);
        erail.position.set(171.972, ry, eliteCenterZ);
        group.add(erail);
      }
      for (const [xOff, mat] of [
        [171.935, eliteReturnMat],
        [171.912, eliteReturnMat],
        [171.888, eliteReturnMat],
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
  // 2. WARM CHAMPAGNE-TAUPE PIERS + HIGH-CONTRAST SPARKLING CLEAR/SILVER
  //    CRYSTAL GLASS-BLOCK PILASTERS + UNCLIPPED CENTRAL LCD DIRECTORY & STAND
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
      // Flush architectural champagne-taupe front fascia cladding (seals legacy lower-pier directory bleed cleanly!)
      const pierFrontClad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.92, p.taupeW), champagneTaupePierMat);
      pierFrontClad.position.set(171.89, gfY + 2.52, p.z);
      // Sleek thin 6cm brushed warm-bronze skirting trim (replaces chunky black block base!)
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.06, p.taupeW + 0.03), warmBronzeTrimMat);
      plinth.position.set(172.58, gfY + 0.03, p.z);
      group.add(pierCore, pierFrontClad, plinth);

      // Subtle architectural vertical reveal channels along taupe pier face + brushed-gold crystal-transition moldings
      const revealOffsets = p.isCentral ? [-p.taupeW * 0.48, 0.44, p.taupeW * 0.48] : [-p.taupeW * 0.48, p.taupeW * 0.48];
      for (const rz of revealOffsets) {
        const rev = new THREE.Mesh(new THREE.BoxGeometry(0.026, 4.92, 0.028), subtleRevealMat);
        rev.position.set(171.845, gfY + 2.53, p.z + rz);
        group.add(rev);
      }
      for (const side of [-1, 1]) {
        const transMold = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.94, 0.08), champagneGoldMat);
        transMold.position.set(171.78, gfY + 2.53, p.z + side * (p.taupeW * 0.5 - 0.03));
        group.add(transMold);
      }

      // Grounded AO shadow beneath pier + flanking crystal pilasters
      addGroundedAO(172.05, p.z, 1.80, p.taupeW + p.crystalW * 2 + 0.65);

      // Chunky 3D Faceted Translucent Clear/Silver Crystal Glass-Block Pilasters flanking BOTH edges!
      for (const side of [-1, 1]) {
        const cZ = p.z + side * (p.taupeW * 0.5 + p.crystalW * 0.5);
        const outerEdgeZ = p.z + side * (p.taupeW * 0.5 + p.crystalW);

        const crystalCol = new THREE.Mesh(new THREE.BoxGeometry(0.68, 4.94, p.crystalW), crystalBlockWallMat);
        crystalCol.position.set(171.90, gfY + 2.53, cZ);
        // Sleek thin 6cm brushed warm-bronze floor trim + gold top collar
        const cBase = new THREE.Mesh(new THREE.BoxGeometry(0.71, 0.06, p.crystalW + 0.04), warmBronzeTrimMat);
        cBase.position.set(171.90, gfY + 0.03, cZ);
        const cCap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.055, p.crystalW + 0.04), champagneGoldMat);
        cCap.position.set(171.90, gfY + 4.99, cZ);
        const edgeRail = new THREE.Mesh(new THREE.BoxGeometry(0.038, 4.94, 0.038), brushedSteelMat);
        edgeRail.position.set(171.56, gfY + 2.53, outerEdgeZ);
        group.add(crystalCol, cBase, cCap, edgeRail);

        // Physical 3D protruding beveled crystal glass-block bosses + sparkling white pinpoint LED highlights!
        if (p.detailedCrystal) {
          const rowCount = 10;
          const yStep = 4.55 / rowCount;
          const colSubs = [-0.16, 0.16];
          for (let row = 0; row < rowCount; row++) {
            const by = gfY + 0.36 + row * yStep;
            for (let ci = 0; ci < colSubs.length; ci++) {
              const bz = cZ + colSubs[ci];
              const bossF = new THREE.Mesh(crystalBossGeo, crystalFacetBossMat);
              bossF.position.set(171.542, by, bz);
              group.add(bossF);
              if ((row + ci) % 2 === 0) {
                const sp = new THREE.Mesh(sparkleDotGeo, crystalSparkleLedMat);
                sp.position.set(171.515, by + 0.14, bz + (ci === 0 ? -0.11 : 0.11));
                group.add(sp);
              }
            }
            const bossS = new THREE.Mesh(crystalBossGeo, crystalFacetBossMat);
            bossS.rotation.set(0, Math.PI / 2, 0);
            bossS.position.set(171.78, by, outerEdgeZ + side * 0.018);
            group.add(bossS);
            if (row % 2 === 1) {
              const spS = new THREE.Mesh(sparkleDotGeo, crystalSparkleLedMat);
              spS.position.set(171.76, by + 0.14, outerEdgeZ + side * 0.045);
              group.add(spS);
            }
          }
        }
      }
    }

    // FLUSH GLOWING VERTICAL LCD MALL DIRECTORY ON CENTRAL PIER (cleanly mounted in front of sealed taupe fascia!)
    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.02, 0.88), matteBlackMat);
    lcdBezel.position.set(171.83, gfY + 1.94, -8.56);
    const lcdTrim = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.06, 0.92), brushedSteelMat);
    lcdTrim.position.set(171.875, gfY + 1.94, -8.56);
    const lcdGoldBar = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.026, 0.88), champagneGoldMat);
    lcdGoldBar.position.set(171.83, gfY + 0.92, -8.56);
    const lcdScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.80, 1.90), lcdDirMat);
    lcdScreen.rotation.set(0, -Math.PI / 2, 0);
    lcdScreen.position.set(171.770, gfY + 1.94, -8.56);
    const lcdGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.92), clearAcrylicMat);
    lcdGlass.rotation.set(0, -Math.PI / 2, 0);
    lcdGlass.position.set(171.763, gfY + 1.94, -8.56);
    group.add(lcdBezel, lcdTrim, lcdGoldBar, lcdScreen, lcdGlass);

    // FREESTANDING CLEAR ACRYLIC PROMO STAND (z=-8.36 -> sits cleanly centered between LCD & Right Crystal!)
    const standGroup = new THREE.Group();
    standGroup.position.set(171.06, gfY, -8.36);
    standGroup.rotation.set(0, -0.14, 0);

    const stBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.036, 0.58), matteBlackMat);
    stBase.position.set(0, 0.018, 0);
    const stNeck = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.055, 0.50), warmBronzeTrimMat);
    stNeck.position.set(0, 0.064, 0);
    const stCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 1.54, 0.48),
      [promoStandMat, promoStandMat, champagneGoldMat, champagneGoldMat, warmBronzeTrimMat, warmBronzeTrimMat]
    );
    stCore.position.set(0, 0.86, 0);
    const stAcrylic = new THREE.Mesh(new THREE.BoxGeometry(0.066, 1.60, 0.54), clearAcrylicMat);
    stAcrylic.position.set(0, 0.87, 0);
    for (const sz of [-0.265, 0.265]) {
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.070, 1.60, 0.016), champagneGoldMat);
      sideRail.position.set(0, 0.87, sz);
      standGroup.add(sideRail);
    }
    standGroup.add(stBase, stNeck, stCore, stAcrylic);
    group.add(standGroup);
    addGroundedAO(171.06, -8.36, 0.84, 1.02);
  }

  // ==========================================================================
  // 3. DEEP SUNLIT 3D LUXURY BEAUTY HALL INTERIOR (x = 172.60 .. 176.22)
  //    - Clean sunlit cream backwall hides 100% of legacy red stripes behind DIOR!
  //    - Dappled champagne columns sit strictly BEHIND pavilions (x=175.68 > 175.15 -> ZERO clipping!)
  //    - Differentiated Bay 1 (DIOR | SK-II | ESTEE LAUDER) vs Bay 2 (ARMANI | ALBION | LANCOME | YSL)!
  // ==========================================================================
  {
    const intY = gfY + 0.082;
    const intCeilY = gfY + 3.54;

    // Warm honey-ivory interior marble floor, bright cream ceiling, AND clean sunlit cream rear hall wall!
    const intFloorMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.70, 44.6), interiorMarbleMat);
    intFloorMesh.rotation.set(-Math.PI / 2, 0, 0);
    intFloorMesh.position.set(174.45, intY, 0.0);
    const intCeilMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.75, 44.6), creamCeilMat);
    intCeilMesh.rotation.set(Math.PI / 2, 0, 0);
    intCeilMesh.position.set(174.45, intCeilY, 0.0);
    // Clean continuous cream-ivory rear architectural wall at x=176.16 sealing 100% of legacy red int-parkson bleed!
    const intRearWall = new THREE.Mesh(new THREE.PlaneGeometry(44.6, 3.50), sunlitHallWallMat);
    intRearWall.rotation.set(0, -Math.PI / 2, 0);
    intRearWall.position.set(176.16, intY + 1.74, 0.0);
    const rearCoveGlow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 44.0), warmCoveMat);
    rearCoveGlow.position.set(176.10, intCeilY - 0.05, 0.0);
    const frontCoveGlow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 42.4), warmCoveMat);
    frontCoveGlow.position.set(172.92, intCeilY - 0.04, 0.0);
    group.add(intFloorMesh, intCeilMesh, intRearWall, rearCoveGlow, frontCoveGlow);

    // Interior ceiling soft warm pin-spot downlights & louvered square HVAC grilles
    for (let z = -18.5; z <= 18.5; z += 3.2) {
      for (const lx of [173.45, 174.85]) {
        const trim = new THREE.Mesh(pinTrimRingGeo, pinTrimChampagneMat);
        trim.position.set(lx, intCeilY - 0.009, z);
        const lns = new THREE.Mesh(pinLensGeo, warmPinLedMat);
        lns.rotation.set(Math.PI / 2, 0, 0);
        lns.position.set(lx, intCeilY - 0.020, z);
        group.add(trim, lns);
      }
    }
    for (const gz of [-13.2, -1.8, 5.2, 14.5]) {
      const hvacFrame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.026, 0.62), hvacLouverMat);
      hvacFrame.position.set(173.95, intCeilY - 0.013, gz);
      const hvacRecess = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.030, 0.50), hvacRecessMat);
      hvacRecess.position.set(173.95, intCeilY - 0.015, gz);
      group.add(hvacFrame, hvacRecess);
      for (let sl = -1; sl <= 1; sl++) {
        const vane = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.034, 0.028), hvacLouverMat);
        vane.position.set(173.95, intCeilY - 0.017, gz + sl * 0.13);
        group.add(vane);
      }
    }

    // 4 SIGNATURE DAPPLED METALLIC CHAMPAGNE-GOLD STRUCTURAL COLUMNS
    // Positioned strictly at x = 175.68 (x ∈ [175.20..176.16]), cleanly BEHIND all pavilion backwalls (x <= 175.15)!
    // They rise majestically ABOVE the SK-II / ARMANI / LANCÔME canopies into the cream ceiling with ZERO clipping!
    for (const [cx, cz] of [
      [175.68, -12.15],
      [175.68, -0.75],
      [175.68, 7.20],
      [175.68, 15.60]
    ]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.94, 3.46, 1.32), dappledColMat);
      col.position.set(cx, intY + 1.73, cz);
      const colTrimTop = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.055, 1.36), champagneGoldMat);
      colTrimTop.position.set(cx, intCeilY - 0.028, cz);
      group.add(col, colTrimTop);
    }

    // Shaded Backlit Retail Vitrine Helper (uses shaded spotlight niche texture instead of flat pure white!)
    const addCosmeticVitrine = (x, z, wZ, h, bodyMat, style, darkTheme = false) => {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, wZ), bodyMat);
      back.position.set(x, intY + h * 0.5, z);
      const litPanel = new THREE.Mesh(
        new THREE.PlaneGeometry(wZ - 0.14, h - 0.42),
        darkTheme ? shadedDarkVitrineMat : shadedLightVitrineMat
      );
      litPanel.rotation.set(0, -Math.PI / 2, 0);
      litPanel.position.set(x - 0.165, intY + h * 0.52, z);
      group.add(back, litPanel);
      for (let s = 0; s < 3; s++) {
        const sy = intY + 0.88 + s * 0.46;
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.026, wZ - 0.12), darkTheme ? obsidianMat : ivoryCounterMat);
        shelf.position.set(x - 0.27, sy, z);
        group.add(shelf);
        addBottleCluster(x - 0.27, sy + 0.013, z, 2, wZ - 0.34, style);
      }
      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.48, wZ - 0.10), clearAcrylicMat);
      frontGlass.position.set(x - 0.39, intY + 1.54, z);
      group.add(frontGlass);
    };

    // ------------------------------------------------------------------------
    // 3A. BAY 1 (NEAR/LEFT HERO BAY, z = -17.4 .. -7.8 — Fills sx = 0% .. 44%!)
    //     DIOR (Left)  |  ONE & ONLY HERO CRIMSON SK-II (Center)  |  ESTÉE LAUDER (Right)
    // ------------------------------------------------------------------------
    {
      // 1) OBSIDIAN-IVORY 'DIOR' HAUTE PARFUMERIE (z = -17.0 .. -14.1)
      const diorZ = -15.50;
      const diorDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.48, 0.90, 12), ivoryCounterMat);
      diorDrum.position.set(173.58, intY + 0.45, -14.55);
      const diorDrumTop = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 12), obsidianMat);
      diorDrumTop.position.set(173.58, intY + 0.925, -14.55);
      const diorDesk = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.90, 1.58), obsidianMat);
      diorDesk.position.set(173.88, intY + 0.45, -15.62);
      const diorDeskTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 1.65), ivoryCounterMat);
      diorDeskTop.position.set(173.88, intY + 0.925, -15.62);
      const diorDeskLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 1.52), frostedLightboxMat);
      diorDeskLed.position.set(173.43, intY + 0.88, -15.62);
      const diorKickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 1.52), warmCoveMat);
      diorKickLed.position.set(173.44, intY + 0.024, -15.62);
      const diorClocheBase = new THREE.Mesh(clocheBaseGeo, champagneGoldMat);
      diorClocheBase.position.set(173.58, intY + 0.962, -14.55);
      const diorClocheDome = new THREE.Mesh(clocheDomeGeo, clearAcrylicMat);
      diorClocheDome.position.set(173.58, intY + 1.08, -14.55);
      group.add(diorDrum, diorDrumTop, diorDesk, diorDeskTop, diorDeskLed, diorKickLed, diorClocheBase, diorClocheDome);
      addGroundedAO(173.58, -14.55, 1.24, 1.24, intY + 0.004);
      addGroundedAO(173.88, -15.62, 1.15, 1.92, intY + 0.004);
      addBottleCluster(173.58, intY + 0.95, -14.55, 4, 0.56, 'dior');
      addBottleCluster(173.88, intY + 0.95, -15.62, 6, 1.18, 'dior');
      addVanityMirror(173.92, intY + 0.95, -16.22, champagneGoldMat);
      addBeautyStool(173.22, intY, -15.55, obsidianMat);

      const diorBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.75, 2.65), obsidianMat);
      diorBack.position.set(175.18, intY + 1.375, diorZ);
      const diorCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.38, 2.70), obsidianMat);
      diorCanopy.position.set(174.74, gfY + 2.74, diorZ);
      const diorHeaderSign = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.34), diorHeaderMat);
      diorHeaderSign.rotation.set(0, -Math.PI / 2, 0);
      diorHeaderSign.position.set(174.15, gfY + 2.74, diorZ);
      const diorScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.30, 1.36), diorScreenMat);
      diorScreen.rotation.set(0, -Math.PI / 2, 0);
      diorScreen.position.set(175.04, intY + 1.62, diorZ + 0.16);
      group.add(diorBack, diorCanopy, diorHeaderSign, diorScreen);
      addCosmeticVitrine(175.08, -16.40, 0.72, 2.40, obsidianMat, 'dior', false);

      // 2) ONE & ONLY HERO CRIMSON 'SK-II' FLAGSHIP PAVILION (z = -13.9 .. -10.2)
      //    Backwall at x=175.15, Portrait at x=175.00 -> 100% IN FRONT OF dappled gold column at x=175.68!
      const skZ = -12.15;
      const skCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.42, 3.60), crimsonLacquerMat);
      skCanopy.position.set(174.62, gfY + 2.74, skZ);
      const skCanopyRim = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.04, 3.66), champagneGoldMat);
      skCanopyRim.position.set(174.62, gfY + 2.52, skZ);
      const skSignFront = new THREE.Mesh(new THREE.PlaneGeometry(1.90, 0.38), skHeaderMat);
      skSignFront.rotation.set(0, -Math.PI / 2, 0);
      skSignFront.position.set(173.67, gfY + 2.74, skZ);
      const skSignSide = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.36), skHeaderMat);
      skSignSide.position.set(174.50, gfY + 2.74, skZ + 1.81);
      group.add(skCanopy, skCanopyRim, skSignFront, skSignSide);

      // Unobstructed Crimson Pavilion Backwall & Radiant Backlit SK-II Beauty Portrait Lightbox!
      const skBack = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.55, 3.56), crimsonLacquerMat);
      skBack.position.set(175.14, intY + 1.275, skZ);
      const skFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.60, 1.68), ivoryCounterMat);
      skFrame.position.set(175.03, intY + 1.62, skZ);
      const skPortrait = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 1.48), skPortraitMat);
      skPortrait.rotation.set(0, -Math.PI / 2, 0);
      skPortrait.position.set(174.98, intY + 1.62, skZ);
      group.add(skBack, skFrame, skPortrait);

      // Shaded warm-lit skincare vitrines flanking portrait cleanly
      addCosmeticVitrine(175.04, -10.80, 0.86, 2.44, crimsonLacquerMat, 'skii', false);
      addCosmeticVitrine(175.04, -13.50, 0.86, 2.44, crimsonLacquerMat, 'skii', false);

      // Foreground L-shaped SK-II Counter w/ signature glowing frosted-white front apron cube & red stools!
      const skCntMain = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 2.18), crimsonLacquerMat);
      skCntMain.position.set(173.86, intY + 0.46, -12.30);
      const skCntTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.055, 2.26), ivoryCounterMat);
      skCntTop.position.set(173.86, intY + 0.945, -12.30);
      const skCntKick = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.05, 2.20), champagneGoldMat);
      skCntKick.position.set(173.86, intY + 0.025, -12.30);
      const skWhiteFrame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 1.14), champagneGoldMat);
      skWhiteFrame.position.set(173.56, intY + 0.46, -12.74);
      const skWhiteGlowF = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.78), frostedLightboxMat);
      skWhiteGlowF.rotation.set(0, -Math.PI / 2, 0);
      skWhiteGlowF.position.set(173.34, intY + 0.46, -12.74);
      const skWhiteGlowS = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.78), frostedLightboxMat);
      skWhiteGlowS.position.set(173.56, intY + 0.46, -12.16);
      const skRiser = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 1.65), frostedLightboxMat);
      skRiser.position.set(173.90, intY + 1.005, -12.30);
      const skMirStand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.32), champagneGoldMat);
      skMirStand.position.set(173.78, intY + 1.18, -11.38);
      const skMirGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.34), frostedLightboxMat);
      skMirGlow.rotation.set(0, -Math.PI / 2, 0);
      skMirGlow.position.set(173.74, intY + 1.19, -11.38);
      const skKickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 2.12), warmCoveMat);
      skKickLed.position.set(173.47, intY + 0.022, -12.30);
      const skPiteraPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.11), piteraPlaqueMat);
      skPiteraPlaque.rotation.set(0, -Math.PI / 2, 0);
      skPiteraPlaque.position.set(173.74, intY + 1.005, -12.30);
      const skMagicRing = new THREE.Mesh(tabletStandGeo, ivoryCounterMat);
      skMagicRing.rotation.set(0, 0, -0.28);
      skMagicRing.position.set(173.88, intY + 1.08, -11.68);
      group.add(skCntMain, skCntTop, skCntKick, skWhiteFrame, skWhiteGlowF, skWhiteGlowS, skRiser, skMirStand, skMirGlow, skKickLed, skPiteraPlaque, skMagicRing);
      addGroundedAO(173.78, -12.35, 1.25, 2.55, intY + 0.004);

      addBottleCluster(173.90, intY + 1.04, -12.40, 7, 1.44, 'skii');
      addBeautyStool(173.18, intY, -11.12, crimsonLeatherMat);
      addBeautyStool(173.18, intY, -11.74, crimsonLeatherMat);

      // 3) DEEP NAVY & GOLD 'ESTÉE LAUDER' BOUTIQUE BAY (z = -10.1 .. -7.8, peeking right beside central pier!)
      const elZ = -8.98;
      const elBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.75, 2.28), esteeNavyMat);
      elBack.position.set(175.18, intY + 1.375, elZ);
      const elCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.38, 2.32), esteeNavyMat);
      elCanopy.position.set(174.76, gfY + 2.74, elZ);
      const elSign = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 0.34), esteeHeaderMat);
      elSign.rotation.set(0, -Math.PI / 2, 0);
      elSign.position.set(174.22, gfY + 2.74, elZ);
      const elScr = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.36), esteeScreenMat);
      elScr.rotation.set(0, -Math.PI / 2, 0);
      elScr.position.set(175.05, intY + 1.60, elZ);
      const elCnt = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.90, 1.84), esteeNavyMat);
      elCnt.position.set(173.88, intY + 0.45, elZ);
      const elCntTop = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.05, 1.90), ivoryCounterMat);
      elCntTop.position.set(173.88, intY + 0.925, elZ);
      const elCntTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.036, 1.78), champagneGoldMat);
      elCntTrim.position.set(173.49, intY + 0.86, elZ);
      const elKickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 1.78), warmCoveMat);
      elKickLed.position.set(173.49, intY + 0.022, elZ);
      group.add(elBack, elCanopy, elSign, elScr, elCnt, elCntTop, elCntTrim, elKickLed);
      addGroundedAO(173.88, elZ, 1.08, 2.12, intY + 0.004);
      addBottleCluster(173.88, intY + 0.95, elZ + 0.14, 5, 1.08, 'dior');
      addVanityMirror(173.92, intY + 0.95, elZ - 0.62, champagneGoldMat);
      addBeautyStool(173.20, intY, elZ - 0.35, navyLeatherMat);
    }

    // ------------------------------------------------------------------------
    // 3B. BAY 2 (RIGHT/CENTER HERO BAY, z = -3.0 .. +12.6 — Fills sx = 54% .. 74%!)
    //     100% DISTINCT BRANDS from Bay 1:
    //     ARMANI beauty (crowning base crimson counter!) -> ALBION -> LANCÔME -> YSL BEAUTÉ
    // ------------------------------------------------------------------------
    {
      // 1) HERO OBSIDIAN & VERMILION 'ARMANI beauty' FLAGSHIP PAVILION (z = -2.9 .. +1.5)
      //    Backwall at x=175.16, Campaign Lightbox at x=175.02 -> 100% IN FRONT OF dappled gold column at x=175.68!
      const cArmZ = -0.75;
      const cArmCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.42, 4.30), obsidianMat);
      cArmCanopy.position.set(174.66, gfY + 2.74, cArmZ);
      const cArmAccent = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.045, 4.34), crimsonBrightMat);
      cArmAccent.position.set(174.66, gfY + 2.51, cArmZ);
      const cArmSign = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 0.38), armaniHeaderMat);
      cArmSign.rotation.set(0, -Math.PI / 2, 0);
      cArmSign.position.set(173.71, gfY + 2.74, cArmZ);
      group.add(cArmCanopy, cArmAccent, cArmSign);

      const cArmBack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.55, 4.26), obsidianMat);
      cArmBack.position.set(175.16, intY + 1.275, cArmZ);
      const cArmFrame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.56, 1.62), crimsonBrightMat);
      cArmFrame.position.set(175.06, intY + 1.60, cArmZ);
      const cArmScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.50, 1.44), armaniScreenMat);
      cArmScreen.rotation.set(0, -Math.PI / 2, 0);
      cArmScreen.position.set(175.01, intY + 1.60, cArmZ);
      group.add(cArmBack, cArmFrame, cArmScreen);

      addCosmeticVitrine(175.06, -2.25, 0.90, 2.44, obsidianMat, 'armani', true);
      addCosmeticVitrine(175.06, 0.80, 0.90, 2.44, obsidianMat, 'armani', true);

      // Dress base crimson skBase counter (174.55, z=0.0) cleanly as Armani couture bar!
      const cArmFrontGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.72), frostedLightboxMat);
      cArmFrontGlow.rotation.set(0, -Math.PI / 2, 0);
      cArmFrontGlow.position.set(173.98, intY + 0.44, 0.0);
      const cArmRiser = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 1.95), obsidianMat);
      cArmRiser.position.set(174.55, gfY + 1.015, 0.0);
      const cArmRedTrim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.018, 1.97), crimsonBrightMat);
      cArmRedTrim.position.set(174.55, gfY + 1.056, 0.0);
      group.add(cArmFrontGlow, cArmRiser, cArmRedTrim);
      addBottleCluster(174.55, gfY + 1.065, 0.0, 7, 1.68, 'armani');
      addVanityMirror(174.52, gfY + 1.05, -1.06, obsidianMat);
      addBeautyStool(173.24, intY, -0.58, obsidianMat);
      addBeautyStool(173.24, intY, 0.58, obsidianMat);

      // 2) LUMINOUS ALABASTER-GOLD 'ALBION' SKINCARE PAVILION (z = +1.7 .. +5.3, crowning base white island at z=+4.8!)
      const cAlbZ = 3.50;
      const cAlbBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.82, 3.45), alabasterMat);
      cAlbBack.position.set(175.18, intY + 1.41, cAlbZ);
      const cAlbCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 3.48), obsidianMat);
      cAlbCanopy.position.set(174.74, gfY + 2.74, cAlbZ);
      const cAlbSign = new THREE.Mesh(new THREE.PlaneGeometry(2.60, 0.35), albionHeaderMat);
      cAlbSign.rotation.set(0, -Math.PI / 2, 0);
      cAlbSign.position.set(174.17, gfY + 2.74, cAlbZ);
      group.add(cAlbBack, cAlbCanopy, cAlbSign);
      addCosmeticVitrine(175.06, cAlbZ, 2.40, 2.38, alabasterMat, 'skii', false);

      // Dress base circular ivory island lnBase (174.45, y=6.92, z=+4.8) cleanly!
      const lnTray = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.76, 0.06, 10), ivoryCounterMat);
      lnTray.position.set(174.45, gfY + 0.95, 4.80);
      const lnGoldRim = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.02, 10), champagneGoldMat);
      lnGoldRim.position.set(174.45, gfY + 0.925, 4.80);
      group.add(lnTray, lnGoldRim);
      addBottleCluster(174.45, gfY + 0.98, 4.80, 6, 1.05, 'dior');
      addVanityMirror(174.45, gfY + 0.98, 4.22, champagneGoldMat);
      addBeautyStool(173.12, intY, 4.80, ivoryCounterMat);

      // Dress base elBase (174.45, z=-4.8) cleanly too
      const elTray = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.06, 10), esteeNavyMat);
      elTray.position.set(174.45, gfY + 1.01, -4.80);
      group.add(elTray);
      addBottleCluster(174.45, gfY + 1.04, -4.80, 5, 0.95, 'dior');

      // 3) PARISIAN ROSE-GOLD 'LANCÔME' PAVILION (z = +5.5 .. +9.0, column at z=7.20 sits cleanly behind!)
      const cLanZ = 7.20;
      const cLanBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.82, 3.30), obsidianMat);
      cLanBack.position.set(175.18, intY + 1.41, cLanZ);
      const cLanCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 3.34), obsidianMat);
      cLanCanopy.position.set(174.74, gfY + 2.74, cLanZ);
      const cLanSign = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.35), lancomeHeaderMat);
      cLanSign.rotation.set(0, -Math.PI / 2, 0);
      cLanSign.position.set(174.17, gfY + 2.74, cLanZ);
      const cLanScr = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 1.40), lancomeScreenMat);
      cLanScr.rotation.set(0, -Math.PI / 2, 0);
      cLanScr.position.set(175.04, intY + 1.60, cLanZ);
      const cLanCnt = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.90, 2.08), obsidianMat);
      cLanCnt.position.set(173.88, intY + 0.45, cLanZ);
      const cLanCntTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.05, 2.14), ivoryCounterMat);
      cLanCntTop.position.set(173.88, intY + 0.925, cLanZ);
      const cLanRoseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 2.02), roseGoldMat);
      cLanRoseTrim.position.set(173.48, intY + 0.86, cLanZ);
      const cLanKickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 2.02), warmCoveMat);
      cLanKickLed.position.set(173.48, intY + 0.022, cLanZ);
      group.add(cLanBack, cLanCanopy, cLanSign, cLanScr, cLanCnt, cLanCntTop, cLanRoseTrim, cLanKickLed);
      addGroundedAO(173.88, cLanZ, 1.12, 2.38, intY + 0.004);
      addBottleCluster(173.88, intY + 0.95, cLanZ + 0.16, 6, 1.24, 'dior');
      addVanityMirror(173.92, intY + 0.95, cLanZ - 0.72, roseGoldMat);
      addBeautyStool(173.20, intY, cLanZ - 0.30, blushLeatherMat);

      // 4) GLOSS-BLACK & GOLD 'YSL BEAUTÉ' PAVILION (z = +9.2 .. +12.4)
      const cYslZ = 10.80;
      const cYslBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.82, 3.05), obsidianMat);
      cYslBack.position.set(175.18, intY + 1.41, cYslZ);
      const cYslCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.38, 3.08), obsidianMat);
      cYslCanopy.position.set(174.74, gfY + 2.74, cYslZ);
      const cYslSign = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.35), yslHeaderMat);
      cYslSign.rotation.set(0, -Math.PI / 2, 0);
      cYslSign.position.set(174.17, gfY + 2.74, cYslZ);
      const cYslCnt = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.90, 1.94), obsidianMat);
      cYslCnt.position.set(173.88, intY + 0.45, cYslZ);
      const cYslCntTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.05, 2.00), obsidianMat);
      cYslCntTop.position.set(173.88, intY + 0.925, cYslZ);
      const cYslGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 1.88), champagneGoldMat);
      cYslGoldTrim.position.set(173.48, intY + 0.87, cYslZ);
      const cYslKickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 1.88), warmCoveMat);
      cYslKickLed.position.set(173.48, intY + 0.022, cYslZ);
      group.add(cYslBack, cYslCanopy, cYslSign, cYslCnt, cYslCntTop, cYslGoldTrim, cYslKickLed);
      addCosmeticVitrine(175.06, cYslZ, 2.15, 2.38, obsidianMat, 'dior', true);
      addGroundedAO(173.88, cYslZ, 1.12, 2.24, intY + 0.004);
      addBottleCluster(173.88, intY + 0.95, cYslZ + 0.14, 5, 1.12, 'armani');
      addVanityMirror(173.92, intY + 0.95, cYslZ - 0.66, champagneGoldMat);
      addBeautyStool(173.20, intY, cYslZ - 0.28, obsidianMat);
    }

    // ------------------------------------------------------------------------
    // 3C. SOUTH BAY CONTINUITY (z = +12.8 .. +20.4) — Distinct SHISEIDO & LA MER Houses
    // ------------------------------------------------------------------------
    {
      for (const [sz, hdrMat, scrMat, bodyMat, trimMat, stoolMat, style, darkVit] of [
        [14.6, shiseidoHeaderMat, shiseidoScreenMat, crimsonLacquerMat, crimsonBrightMat, crimsonLeatherMat, 'skii', false],
        [18.2, laMerHeaderMat, laMerScreenMat, laMerEmeraldMat, champagneGoldMat, ivoryCounterMat, 'dior', false]
      ]) {
        const bWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.82, 3.2), bodyMat);
        bWall.position.set(175.18, intY + 1.41, sz);
        const can = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.38, 3.24), obsidianMat);
        can.position.set(174.76, gfY + 2.74, sz);
        const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.35), hdrMat);
        sgn.rotation.set(0, -Math.PI / 2, 0);
        sgn.position.set(174.21, gfY + 2.74, sz);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.38), scrMat);
        scr.rotation.set(0, -Math.PI / 2, 0);
        scr.position.set(175.04, intY + 1.60, sz + 0.45);
        const cnt = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.90, 2.15), bodyMat);
        cnt.position.set(173.90, intY + 0.45, sz);
        const cntTop = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.05, 2.22), ivoryCounterMat);
        cntTop.position.set(173.90, intY + 0.925, sz);
        const cntTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.038, 2.08), trimMat);
        cntTrim.position.set(173.49, intY + 0.86, sz);
        const kickLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 2.08), warmCoveMat);
        kickLed.position.set(173.49, intY + 0.022, sz);
        group.add(bWall, can, sgn, scr, cnt, cntTop, cntTrim, kickLed);
        addCosmeticVitrine(175.06, sz - 0.88, 0.82, 2.40, bodyMat, style, darkVit);
        addGroundedAO(173.90, sz, 1.16, 2.44, intY + 0.004);
        addBottleCluster(173.90, intY + 0.95, sz + 0.16, 5, 1.25, style);
        addVanityMirror(173.94, intY + 0.95, sz - 0.72, champagneGoldMat);
        addBeautyStool(173.20, intY, sz - 0.28, stoolMat);
      }
    }
  }

  // ==========================================================================
  // 4. CONCOURSE WARM HONEY-IVORY VEINED MARBLE FLOOR & SMOOTH CREAM PLASTER
  //    CEILING W/ SOFT RECESSED PIN-SPOTS & SLIM ALUMINUM HVAC DIFFUSERS
  // ==========================================================================
  {
    // Warm honey-ivory veined marble floor strictly at y = gfY + 0.014:
    // +14mm above base slab (6.000) & -8mm BELOW planar Reflector (6.022 -> live mirror reflections shine!)
    const concourseFloor = new THREE.Mesh(new THREE.PlaneGeometry(10.42, 45.2), concourseMarbleMat);
    concourseFloor.rotation.set(-Math.PI / 2, 0, 0);
    concourseFloor.position.set(167.31, gfY + 0.014, 0.0);
    group.add(concourseFloor);

    for (const ex of [171.56, 172.52]) {
      const joint = new THREE.Mesh(new THREE.PlaneGeometry(0.028, 45.0), champagneGoldMat);
      joint.rotation.set(-Math.PI / 2, 0, 0);
      joint.position.set(ex, gfY + 0.016, 0.0);
      group.add(joint);
    }

    // Smooth Warm Cream Plaster Concourse Ceiling strictly at y = gfY + 5.33 (strictly East of lift shaft cutout x>=162.10!)
    const ceilY = gfY + 5.33;
    const concourseCeil = new THREE.Mesh(new THREE.PlaneGeometry(10.42, 45.2), creamCeilMat);
    concourseCeil.rotation.set(Math.PI / 2, 0, 0);
    concourseCeil.position.set(167.31, ceilY, 0.0);
    group.add(concourseCeil);

    // Subtle soft warm champagne-trimmed recessed circular pin-spot downlights (ZERO harsh black rings!)
    for (let z = -19.5; z <= 19.5; z += 3.6) {
      for (const [dx, dzOff] of [[164.6, 0.0], [167.4, 1.8], [170.1, 0.0]]) {
        const lz = z + dzOff;
        if (lz > 21.0) continue;
        const trim = new THREE.Mesh(pinTrimRingGeo, pinTrimChampagneMat);
        trim.position.set(dx, ceilY - 0.009, lz);
        const lns = new THREE.Mesh(pinLensGeo, warmPinLedMat);
        lns.rotation.set(Math.PI / 2, 0, 0);
        lns.position.set(dx, ceilY - 0.020, lz);
        group.add(trim, lns);
      }
    }

    // Refined warm-aluminum linear HVAC air-conditioning slot diffusers (softened from harsh pure black!)
    for (const [hx, hz, len] of [
      [169.35, -13.2, 2.4],
      [168.80, -4.5, 2.8],
      [169.35, 5.2, 2.6],
      [168.80, 14.5, 2.6]
    ]) {
      const slotFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.018, len), hvacLouverMat);
      slotFrame.position.set(hx, ceilY - 0.009, hz);
      const slotCore = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.022, len - 0.06), hvacRecessMat);
      slotCore.position.set(hx, ceilY - 0.011, hz);
      group.add(slotFrame, slotCore);
    }

    // Subtle recessed architectural security dome
    for (const [cx, cz] of [[169.1, -11.4], [168.6, -2.4]]) {
      const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.024, 8), alabasterMat);
      domeBase.position.set(cx, ceilY - 0.012, cz);
      const domeLens = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), subtleRevealMat);
      domeLens.rotation.set(Math.PI, 0, 0);
      domeLens.position.set(cx, ceilY - 0.024, cz);
      group.add(domeBase, domeLens);
    }
  }

  // ==========================================================================
  // 5. SINGLE BATCHED GROUNDED AO CONTACT-SHADOW MESH (1 DRAW CALL TOTAL!)
  // ==========================================================================
  if (aoQuadRects.length > 0) {
    const n = aoQuadRects.length;
    const posArr = new Float32Array(n * 6 * 3);
    const normArr = new Float32Array(n * 6 * 3);
    const uvArr = new Float32Array(n * 6 * 2);
    for (let i = 0; i < n; i++) {
      const { x, y, z, w, d } = aoQuadRects[i];
      const hx = w * 0.5;
      const hz = d * 0.5;
      const pBase = i * 18;
      const uBase = i * 12;
      // Two CCW upward-facing (+Y) triangles
      const coords = [
        x - hx, y, z - hz,  x - hx, y, z + hz,  x + hx, y, z + hz,
        x - hx, y, z - hz,  x + hx, y, z + hz,  x + hx, y, z - hz
      ];
      const uvs = [0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0];
      for (let k = 0; k < 18; k++) {
        posArr[pBase + k] = coords[k];
        normArr[pBase + k] = (k % 3 === 1) ? 1 : 0;
      }
      for (let k = 0; k < 12; k++) {
        uvArr[uBase + k] = uvs[k];
      }
    }
    const aoGeo = new THREE.BufferGeometry();
    aoGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    aoGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
    aoGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    const aoMesh = new THREE.Mesh(aoGeo, internMaterial(contactShadowMat));
    aoMesh.renderOrder = 4;
    aoMesh.castShadow = false;
    aoMesh.receiveShadow = false;
    group.add(aoMesh);
  }

  // Intern all materials across POV-32 meshes for global shader & Vertex-PBR deduplication
  group.traverse((node) => {
    if (!node.isMesh || !node.material) return;
    node.material = Array.isArray(node.material)
      ? node.material.map((m) => internMaterial(m))
      : internMaterial(node.material);
  });

  return { group };
}
