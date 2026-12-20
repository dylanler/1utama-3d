// ============================================================================
// FIDELITY WORLD 3D HERO MODULE — POV-15: 1F OLD WING HOOGA & CHROME COLUMN
// Round-35 100% Real-World 1 Utama Visual Fidelity + Round-34 Invariants:
//   - Locked POV-15 cam: { floor: 2, x: -114.2, z: 14.2, yaw: -2.85, pitch: 0.04 }
//   - BUG-02 cam:        { floor: 2, x: -119.1, z: 13.8, yaw: Math.PI, pitch: 0 }
//   - 100% 360° OPEN WALKABLE 1F OLD WING SOUTH CORRIDOR (ZERO corridor blockers,
//     ZERO duplicate 31m ceiling slab / egg-crate overlap — zone-oldwing-1f-3f.js
//     owns the continuous 17.28m storefront egg-crate strip & mallArchitecture.js
//     owns the 17.395m structural slab!).
//   1. Foreground Hero 360° Brushed-Chrome Structural Column (-112.10, 18.55, r=0.72)
//      + cladding seams + recessed dark toe-kick + curved glossy white lower sleeve +
//      recessed glowing cool-white circular ceiling halo collar (y=17.30..17.395m).
//   2. Periodic Glossy Dark-Charcoal Rectangular Porcelain Floor Accent Inlay Strips
//      running parallel to the 1F Old Wing South corridor (vid-04 walkthrough match).
//   3. 100% Wide-Open Frameless F140B HOOGA Scandinavian Showroom strictly inside its
//      real perimeter lot (x in [-119.00, -113.04], z in [21.56, 24.96], fasciaTop=4.96):
//      warm linear cove LED strip, 3D 'H O O G A' channel letters, F140B lot plaque,
//      entrance soffit pot downlights, woven jute area rug, rattan pendant lanterns,
//      acrylic tabletop standee, seagrass linen basket, framed botanical gallery wall,
//      3D dried greenery, glowing cursive neon quote on backing rail & four-poster bed.
//   4. Photo-Matched 1F Old Wing Maroon Hanging Wayfinding Sign ('You are at CENTRE
//      COURT' + multi-line zone directory + 'Level 1' block) + projecting '1F' ceiling
//      tab + Hi-DPI 1 Utama Old Wing Level 1 Directory Totem.
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['F140B'];
export const externalFullFacadeLots = ['F140B'];

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, isColor = true, isSignage = false, logicalW = w, logicalH = h } = {}) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 215, 208, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    if (isColor && THREE.SRGBColorSpace) fallback.colorSpace = THREE.SRGBColorSpace;
    if (isSignage) {
      fallback.wrapS = THREE.ClampToEdgeWrapping;
      fallback.wrapT = THREE.ClampToEdgeWrapping;
      fallback.anisotropy = 8;
      fallback.userData = { ...(fallback.userData || {}), isSignage: true };
    }
    fallback.needsUpdate = true;
    return fallback;
  }
  const c = document.createElement('canvas');
  const scale = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((w * scale) / 8) * 8);
  const rh = Math.max(64, Math.round((h * scale) / 8) * 8);
  c.width = rw;
  c.height = rh;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (rw !== logicalW || rh !== logicalH) {
    g.save();
    g.scale(rw / logicalW, rh / logicalH);
    drawFn(g, logicalW, logicalH);
    g.restore();
  } else {
    drawFn(g, logicalW, logicalH);
  }
  const tex = new THREE.CanvasTexture(c);
  if (isColor && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isSignage ? 8 : 2;
  if (isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// Surgically collapse triangles strictly contained inside targeted AABBs on
// pre-built architecture.root (removes F140B black glass mullions & clipping iORA
// blade sign while leaving F140A MELVITA, 0.32m demising wall & floors 100% intact!).
function pruneArchitectureBoxes(THREE, root, boxes) {
  if (!root || typeof root.traverse !== 'function') return;
  root.updateMatrixWorld(true);
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const meshBox = new THREE.Box3();
  const inBox = (v, b) =>
    v.x >= b.minX && v.x <= b.maxX &&
    v.y >= b.minY && v.y <= b.maxY &&
    v.z >= b.minZ && v.z <= b.maxZ;

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isReflector || !obj.geometry) return;
    const g = obj.geometry;
    const pos = g.attributes && g.attributes.position;
    if (!pos) return;
    if (!g.boundingBox) g.computeBoundingBox();
    meshBox.copy(g.boundingBox).applyMatrix4(obj.matrixWorld);
    const active = boxes.filter(
      (b) =>
        meshBox.max.x >= b.minX && meshBox.min.x <= b.maxX &&
        meshBox.max.y >= b.minY && meshBox.min.y <= b.maxY &&
        meshBox.max.z >= b.minZ && meshBox.min.z <= b.maxZ
    );
    if (active.length === 0) return;

    const idx = g.index;
    const triTotal = Math.floor((idx ? idx.count : pos.count) / 3);
    let modified = false;
    for (let t = 0; t < triTotal; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      v0.fromBufferAttribute(pos, i0).applyMatrix4(obj.matrixWorld);
      v1.fromBufferAttribute(pos, i1).applyMatrix4(obj.matrixWorld);
      v2.fromBufferAttribute(pos, i2).applyMatrix4(obj.matrixWorld);
      for (let bi = 0; bi < active.length; bi++) {
        const b = active[bi];
        if (inBox(v0, b) && inBox(v1, b) && inBox(v2, b)) {
          if (idx) {
            idx.setX(t * 3 + 1, i0);
            idx.setX(t * 3 + 2, i0);
          } else {
            const x0 = pos.getX(i0), y0 = pos.getY(i0), z0 = pos.getZ(i0);
            pos.setXYZ(i1, x0, y0, z0);
            pos.setXYZ(i2, x0, y0, z0);
          }
          modified = true;
          break;
        }
      }
    }
    if (modified) {
      if (idx) idx.needsUpdate = true;
      else pos.needsUpdate = true;
    }
  });
}

// ----------------------------------------------------------------------------
// Procedural AAA Textures (512x512 – 1024x512, calibrated PBR contrast)
// ----------------------------------------------------------------------------
function createBrushedChromeTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    // Rich warm champagne-bronze/silver mirror reflections matching 1 Utama Old Wing corridor!
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#4a3d31');
    grad.addColorStop(0.09, '#94826f');
    grad.addColorStop(0.17, '#fffdf8');
    grad.addColorStop(0.23, '#ece5da');
    grad.addColorStop(0.30, '#6e5c4a');
    grad.addColorStop(0.39, '#3e3228');
    grad.addColorStop(0.48, '#8a7662');
    grad.addColorStop(0.55, '#fffcf5');
    grad.addColorStop(0.62, '#d8cfc2');
    grad.addColorStop(0.72, '#4f4032');
    grad.addColorStop(0.82, '#9a8670');
    grad.addColorStop(0.90, '#faf5ec');
    grad.addColorStop(0.96, '#a49380');
    grad.addColorStop(1.00, '#4a3d31');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Subtle icy-blue recessed halo bounce near top + warm golden floor bounce near bottom
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(218, 240, 255, 0.52)');
    vGrad.addColorStop(0.14, 'rgba(255, 250, 240, 0.22)');
    vGrad.addColorStop(0.45, 'rgba(42, 32, 22, 0.08)');
    vGrad.addColorStop(0.84, 'rgba(246, 226, 192, 0.30)');
    vGrad.addColorStop(1.00, 'rgba(196, 178, 152, 0.22)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,252,244,0.032)' : 'rgba(28,22,16,0.022)';
      g.fillRect(0, y, w, 1);
    }
    // Real 1 Utama brushed-chrome column vertical cladding panel seams & upper horizontal reveal
    for (const sx of [0.25, 0.50, 0.75, 0.996]) {
      const px = Math.floor(w * sx);
      g.fillStyle = 'rgba(20, 16, 12, 0.34)';
      g.fillRect(px, 0, 2, h);
      g.fillStyle = 'rgba(255, 252, 246, 0.22)';
      g.fillRect(px + 2, 0, 1, h);
    }
    const horizY = Math.floor(h * 0.40);
    g.fillStyle = 'rgba(24, 18, 14, 0.26)';
    g.fillRect(0, horizY, w, 2);
    g.fillStyle = 'rgba(255, 250, 242, 0.20)';
    g.fillRect(0, horizY + 2, w, 1);
  });
}

function createHaloWellTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    const rad = g.createRadialGradient(cx, cy, w * 0.14, cx, cy, w * 0.50);
    rad.addColorStop(0.00, '#ffffff');
    rad.addColorStop(0.38, '#eef7ff');
    rad.addColorStop(0.72, '#d2e8fb');
    rad.addColorStop(0.92, '#b9daf5');
    rad.addColorStop(1.00, '#9fc4e2');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createHaloWallTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    // Deep recessed circular coffer plaster drum shading: bright ice-white glow near
    // upper cove -> crisp architectural shadow gradient toward lower soffit lip!
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.00, '#eef7ff');
    grad.addColorStop(0.32, '#d2e5f5');
    grad.addColorStop(0.70, '#a9b5c2');
    grad.addColorStop(1.00, '#89939e');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
}

function createWalnutFasciaTex(THREE) {
  return makeCanvasTex(THREE, 512, 128, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.00, '#543a27');
    base.addColorStop(0.14, '#382518');
    base.addColorStop(0.52, '#2a1b11');
    base.addColorStop(0.86, '#20140c');
    base.addColorStop(1.00, '#160d08');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const plankCount = 5;
    const ph = h / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const y0 = Math.round(p * ph);
      g.fillStyle = p % 2 === 0 ? 'rgba(148, 106, 72, 0.14)' : 'rgba(12, 7, 3, 0.16)';
      g.fillRect(0, y0, w, ph);
      for (let s = 0; s < 24; s++) {
        const sy = y0 + 2 + ((s * 17 + p * 7) % Math.max(4, Math.floor(ph - 4)));
        const sx = (s * 131 + p * 89) % w;
        const sw = 180 + ((s * 97) % 420);
        g.fillStyle = s % 3 === 0 ? 'rgba(182, 134, 92, 0.11)' : 'rgba(12, 7, 3, 0.18)';
        g.fillRect(sx, sy, sw, 1.5);
        if (sx + sw > w) g.fillRect(0, sy, sx + sw - w, 1.5);
      }
      g.fillStyle = 'rgba(8, 4, 2, 0.68)';
      g.fillRect(0, y0, w, 2.5);
      g.fillStyle = 'rgba(196, 150, 106, 0.16)';
      g.fillRect(0, y0 + 2.5, w, 1.2);
    }
    for (let x = 256; x < w; x += 256) {
      g.fillStyle = 'rgba(8, 4, 2, 0.30)';
      g.fillRect(x, 0, 2, h);
    }
    const coveSheen = g.createLinearGradient(0, 0, 0, h * 0.34);
    coveSheen.addColorStop(0.0, 'rgba(255, 242, 210, 0.28)');
    coveSheen.addColorStop(1.0, 'rgba(255, 242, 210, 0.0)');
    g.fillStyle = coveSheen;
    g.fillRect(0, 0, w, h * 0.34);
  }, { logicalW: 1024, logicalH: 256 });
}

function createGrazedRearWallTex(THREE) {
  return makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0.00, '#3a2c20');
    base.addColorStop(0.28, '#281f18');
    base.addColorStop(0.65, '#1e1813');
    base.addColorStop(1.00, '#16110e');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    for (const gx of [0.16, 0.38, 0.62, 0.84]) {
      const rg = g.createRadialGradient(w * gx, h * 0.14, 16, w * gx, h * 0.26, w * 0.24);
      rg.addColorStop(0.0, 'rgba(246, 214, 160, 0.26)');
      rg.addColorStop(0.48, 'rgba(202, 162, 112, 0.10)');
      rg.addColorStop(1.0, 'rgba(180, 140, 96, 0.0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    }
    for (let x = 0; x < w; x += 32) {
      g.fillStyle = 'rgba(10, 7, 4, 0.20)';
      g.fillRect(x, 0, 2, h);
      g.fillStyle = 'rgba(210, 176, 136, 0.05)';
      g.fillRect(x + 2, 0, 2, h);
    }
  }, { logicalW: 1024, logicalH: 512 });
}

function createNeonQuoteTex(THREE) {
  return makeCanvasTex(THREE, 1024, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const phrase = 'Finding Hooga Every Day, Every Moment';
    const maxW = Math.floor(w * 0.84);
    g.font = 'italic 600 48px "Brush Script MT", "Segoe Script", "Cormorant Garamond", Georgia, serif';

    g.save();
    g.shadowColor = 'rgba(255, 208, 128, 0.92)';
    g.shadowBlur = 16;
    g.fillStyle = 'rgba(255, 236, 194, 0.90)';
    fitFillText(g, phrase, w * 0.5, h * 0.52, maxW);
    g.restore();

    g.fillStyle = '#ffffff';
    fitFillText(g, phrase, w * 0.5, h * 0.52, maxW);
  }, { isSignage: true });
}

function createBacklitShelfWallTex(THREE) {
  return makeCanvasTex(THREE, 512, 256, (g, w, h) => {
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
        bg.addColorStop(0.0, '#efe3ce');
        bg.addColorStop(0.38, '#e3d3b8');
        bg.addColorStop(0.84, '#d1bea0');
        bg.addColorStop(1.0, '#b5a082');
        g.fillStyle = bg;
        g.fillRect(x0, y0, cw, ch);

        const itemCount = 3 + ((r + c) % 2);
        const step = (cw - 20) / itemCount;
        const palette = ['#ddd4c6', '#c5b7a2', '#a89a88', '#7d5b40', '#38302a', '#b6aec2'];
        for (let k = 0; k < itemCount; k++) {
          const ix = x0 + 10 + k * step + step * 0.14;
          const iw = step * 0.72;
          const ih = ch * (0.36 + ((r * 3 + c + k * 5) % 4) * 0.08);
          const iy = y0 + ch - ih - 4;
          g.fillStyle = palette[(r * 4 + c * 2 + k) % palette.length];
          g.fillRect(ix, iy, iw, ih);
          g.fillStyle = 'rgba(38, 30, 24, 0.42)';
          g.fillRect(ix + iw * 0.18, iy + ih * 0.36, iw * 0.64, Math.max(3, ih * 0.16));
        }
        g.fillStyle = 'rgba(255, 246, 224, 0.85)';
        g.fillRect(x0 + 4, y0, cw - 8, 5);
      }
    }
  }, { logicalW: 1024, logicalH: 512 });
}

function createLavenderLinenTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#c6bed4');
    grad.addColorStop(0.35, '#b2a9c2');
    grad.addColorStop(0.70, '#9c94ad');
    grad.addColorStop(1.0, '#bfb6ce');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      const fx = (i * 47) % w, fy = (i * 83) % h;
      const r = 68 + (i % 4) * 32;
      const fg = g.createRadialGradient(fx, fy, 4, fx, fy, r);
      if (i % 2 === 0) {
        fg.addColorStop(0.0, 'rgba(244, 240, 252, 0.28)');
        fg.addColorStop(1.0, 'rgba(244, 240, 252, 0.0)');
      } else {
        fg.addColorStop(0.0, 'rgba(70, 62, 90, 0.26)');
        fg.addColorStop(1.0, 'rgba(70, 62, 90, 0.0)');
      }
      g.fillStyle = fg;
      g.fillRect(0, 0, w, h);
    }
    g.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    g.fillStyle = 'rgba(60, 52, 74, 0.045)';
    for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);
  }, { logicalW: 512, logicalH: 512 });
}

function createDrapedFabricTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#cfc4ae');
    grad.addColorStop(0.16, '#ede6d9');
    grad.addColorStop(0.32, '#c5b9a2');
    grad.addColorStop(0.50, '#f2ece0');
    grad.addColorStop(0.66, '#cabfa8');
    grad.addColorStop(0.84, '#eee7da');
    grad.addColorStop(1.00, '#ccc0aa');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    const vg = g.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.0, 'rgba(255, 252, 244, 0.20)');
    vg.addColorStop(0.65, 'rgba(255, 248, 232, 0.04)');
    vg.addColorStop(1.0, 'rgba(92, 80, 64, 0.22)');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 22) {
      g.fillStyle = 'rgba(96, 84, 68, 0.10)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(255, 255, 255, 0.14)';
      g.fillRect(x + 4, 0, 2, h);
    }
  }, { logicalW: 512, logicalH: 512 });
}

function createBotanicalSprigTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const stems = [
      { x0: 128, y0: 4, cx: 78, cy: 118, x1: 42, y1: 224, col: '#4a5432', leaf: '#6d7548' },
      { x0: 128, y0: 4, cx: 124, cy: 128, x1: 118, y1: 244, col: '#5a603a', leaf: '#8a8558' },
      { x0: 128, y0: 4, cx: 176, cy: 118, x1: 210, y1: 222, col: '#7d734c', leaf: '#bfa97c' },
      { x0: 116, y0: 10, cx: 64, cy: 84, x1: 24, y1: 162, col: '#9e8d64', leaf: '#d0bc90' },
      { x0: 140, y0: 10, cx: 192, cy: 88, x1: 230, y1: 166, col: '#3c4628', leaf: '#5e683e' },
      { x0: 128, y0: 6, cx: 148, cy: 112, x1: 162, y1: 210, col: '#b29e72', leaf: '#dac89e' }
    ];
    for (const st of stems) {
      g.strokeStyle = '#362e22';
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(st.x0, st.y0);
      g.quadraticCurveTo(st.cx, st.cy, st.x1, st.y1);
      g.stroke();

      const steps = 13;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const u = 1 - t;
        const lx = u * u * st.x0 + 2 * u * t * st.cx + t * t * st.x1;
        const ly = u * u * st.y0 + 2 * u * t * st.cy + t * t * st.y1;
        const dx = 2 * u * (st.cx - st.x0) + 2 * t * (st.x1 - st.cx);
        const dy = 2 * u * (st.cy - st.y0) + 2 * t * (st.y1 - st.cy);
        const ang = Math.atan2(dy, dx);
        for (const side of [-1, 1]) {
          g.save();
          g.translate(lx, ly);
          g.rotate(ang + side * 0.68);
          g.fillStyle = i % 3 === 0 ? st.leaf : st.col;
          g.beginPath();
          g.ellipse(9 * side, 0, 12.5 - t * 3.5, 5.5 - t * 1.2, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
      }
    }
  });
}

function createMirrorGlassTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.00, '#c0bcb4');
    bg.addColorStop(0.24, '#ece8e0');
    bg.addColorStop(0.38, '#9a948c');
    bg.addColorStop(0.62, '#d4d0c8');
    bg.addColorStop(0.80, '#857f78');
    bg.addColorStop(1.00, '#c6bfb4');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    g.fillStyle = 'rgba(255, 248, 232, 0.36)';
    g.beginPath();
    g.moveTo(0, h * 0.16); g.lineTo(w, h * 0.04); g.lineTo(w, h * 0.22); g.lineTo(0, h * 0.34);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 240, 210, 0.22)';
    g.beginPath();
    g.moveTo(0, h * 0.56); g.lineTo(w, h * 0.42); g.lineTo(w, h * 0.52); g.lineTo(0, h * 0.66);
    g.closePath();
    g.fill();

    g.strokeStyle = 'rgba(255, 255, 255, 0.50)';
    g.lineWidth = 5;
    g.strokeRect(6, 6, w - 12, h - 12);
  });
}

function createWarmArtWallTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const bg = g.createRadialGradient(w * 0.48, h * 0.34, 24, w * 0.48, h * 0.45, w * 0.65);
    bg.addColorStop(0.0, '#ebdcb8');
    bg.addColorStop(0.5, '#cbb692');
    bg.addColorStop(1.0, '#86735c');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(244, 230, 200, 0.44)';
    g.beginPath(); g.arc(w * 0.42, h * 0.36, 78, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(212, 186, 140, 0.48)';
    g.beginPath(); g.arc(w * 0.56, h * 0.42, 62, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(124, 102, 74, 0.32)';
    g.lineWidth = 3;
    g.beginPath(); g.arc(w * 0.48, h * 0.38, 96, 0, Math.PI * 2); g.stroke();
  }, { logicalW: 512, logicalH: 512 });
}

function createMaroonWayfindingTex(THREE, dirLines, isMirrored = false) {
  return makeCanvasTex(THREE, 1024, 224, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#781d2b');
    bg.addColorStop(0.5, '#661522');
    bg.addColorStop(1.0, '#4c0f19');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Top & bottom satin aluminum/dark-burgundy architectural frame rails
    g.fillStyle = '#361a21';
    g.fillRect(0, 0, w, 10);
    g.fillRect(0, h - 10, w, 10);
    g.fillStyle = 'rgba(255,255,255,0.20)';
    g.fillRect(0, 10, w, 2);

    const locW = 204;
    const lvlW = 132;
    const locX = isMirrored ? w - locW : 0;
    const lvlX = isMirrored ? 0 : w - lvlW;
    const dirX = isMirrored ? lvlW + 18 : locW + 18;
    const dirW = w - locW - lvlW - 36;

    // 1) 'You are at CENTRE COURT' dark-burgundy location block
    g.fillStyle = '#470d17';
    g.fillRect(locX + 6, 14, locW - 12, h - 28);
    g.fillStyle = 'rgba(253, 230, 138, 0.35)';
    g.fillRect(isMirrored ? locX + 6 : locX + locW - 8, 20, 2, h - 40);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#f3d5a5';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'You are at', locX + locW * 0.5, 62, locW - 28);
    g.fillStyle = '#ffffff';
    g.font = '900 25px "Inter", Arial, sans-serif';
    fitFillText(g, 'CENTRE', locX + locW * 0.5, 110, locW - 24);
    fitFillText(g, 'COURT', locX + locW * 0.5, 144, locW - 24);
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.font = '600 14px "Inter", Arial, sans-serif';
    fitFillText(g, 'OLD WING', locX + locW * 0.5, 180, locW - 28);

    // 2) Center multi-line zone directory + crisp mall pictogram row
    const iconSize = 36;
    const iconY = h - 54;
    const iconStartX = dirX + 4;
    for (let i = 0; i < 3; i++) {
      const ix = iconStartX + i * 48;
      g.strokeStyle = 'rgba(255,255,255,0.88)';
      g.lineWidth = 2.2;
      g.strokeRect(ix, iconY, iconSize, iconSize);
    }
    // WC pictogram
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(iconStartX + 11, iconY + 11, 3.8, 0, Math.PI * 2); g.fill();
    g.fillRect(iconStartX + 8, iconY + 16, 6, 13);
    g.beginPath(); g.arc(iconStartX + 25, iconY + 11, 3.8, 0, Math.PI * 2); g.fill();
    g.beginPath();
    g.moveTo(iconStartX + 25, iconY + 16);
    g.lineTo(iconStartX + 20, iconY + 29);
    g.lineTo(iconStartX + 30, iconY + 29);
    g.closePath();
    g.fill();
    // Escalator pictogram
    const escX = iconStartX + 48;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(escX + 6, iconY + 27);
    g.lineTo(escX + 13, iconY + 27);
    g.lineTo(escX + 23, iconY + 11);
    g.lineTo(escX + 30, iconY + 11);
    g.stroke();
    // Lift pictogram
    const liftX = iconStartX + 96;
    g.fillStyle = '#ffffff';
    g.fillRect(liftX + 9, iconY + 7, 18, 22);
    g.fillStyle = '#661522';
    g.fillRect(liftX + 12, iconY + 10, 5, 16);
    g.fillRect(liftX + 19, iconY + 10, 5, 16);

    g.textAlign = 'left';
    g.textBaseline = 'middle';
    const rowY = [46, 92, 136];
    dirLines.forEach((line, idx) => {
      g.fillStyle = idx === 2 ? '#fde68a' : '#ffffff';
      g.font = idx === 0 ? '800 24px "Inter", Arial, sans-serif' : '700 21px "Inter", Arial, sans-serif';
      fitFillText(g, line, dirX + 4, rowY[idx], dirW - 8);
    });
    g.fillStyle = 'rgba(255, 255, 255, 0.86)';
    g.font = '600 17px "Inter", Arial, sans-serif';
    fitFillText(g, 'Washrooms  •  Escalator  •  Lift', iconStartX + 156, iconY + iconSize * 0.5, dirW - 168);

    // 3) 'Level 1' deep maroon badge block
    g.fillStyle = '#3d0b14';
    g.fillRect(lvlX + 8, 14, lvlW - 16, h - 28);
    g.fillStyle = '#f4f0e8';
    g.fillRect(lvlX + 18, 26, lvlW - 36, 32);
    g.fillStyle = '#661522';
    g.textAlign = 'center';
    g.font = '800 21px "Inter", Arial, sans-serif';
    fitFillText(g, 'Level', lvlX + lvlW * 0.5, 43, lvlW - 44);
    g.fillStyle = '#ffffff';
    g.font = '900 94px "Inter", Arial, sans-serif';
    fitFillText(g, '1', lvlX + lvlW * 0.5, 134, lvlW - 32);
  }, { isSignage: true });
}

function createFloorTabTex(THREE) {
  return makeCanvasTex(THREE, 192, 128, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#781d2b');
    bg.addColorStop(1.0, '#4f101a');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#d4d8df';
    g.fillRect(0, 0, w, 10);
    g.fillStyle = '#361a21';
    g.fillRect(0, h - 8, w, 8);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 72px "Inter", Arial, sans-serif';
    fitFillText(g, '1F', w * 0.5, h * 0.55, w - 28);
  }, { isSignage: true });
}

function createDirectoryTotemTex(THREE) {
  return makeCanvasTex(THREE, 512, 1024, (g, w, h) => {
    // Clean 1 Utama Old Wing Level 1 cream & deep-maroon architectural directory
    g.fillStyle = '#f6f2ea';
    g.fillRect(0, 0, w, h);

    // Top maroon header band
    const hdr = g.createLinearGradient(0, 0, 0, 186);
    hdr.addColorStop(0.0, '#781d2b');
    hdr.addColorStop(1.0, '#4e101b');
    g.fillStyle = hdr;
    g.fillRect(0, 0, w, 186);
    g.fillStyle = '#d4af37';
    g.fillRect(0, 182, w, 5);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '900 50px "Inter", Arial, sans-serif';
    fitFillText(g, '1 UTAMA', w * 0.5, 68, w - 48);
    g.fillStyle = '#fde68a';
    g.font = '700 26px "Inter", Arial, sans-serif';
    fitFillText(g, 'OLD WING  •  LEVEL 1', w * 0.5, 126, w - 48);
    g.fillStyle = 'rgba(255,255,255,0.82)';
    g.font = '600 18px "Inter", Arial, sans-serif';
    fitFillText(g, 'CENTRE COURT DIRECTORY', w * 0.5, 160, w - 48);

    // Stylized corridor floor-plan schematic card
    const mapX = 28, mapY = 210, mapW = w - 56, mapH = 216;
    g.fillStyle = '#ebe4d8';
    g.fillRect(mapX, mapY, mapW, mapH);
    g.strokeStyle = '#c8bfb0';
    g.lineWidth = 3;
    g.strokeRect(mapX, mapY, mapW, mapH);

    // North & South storefront blocks + central walkway
    g.fillStyle = '#d4cab9';
    g.fillRect(mapX + 18, mapY + 20, mapW - 36, 42);
    g.fillRect(mapX + 18, mapY + mapH - 62, mapW - 36, 42);
    g.fillStyle = '#781d2b';
    g.fillRect(mapX + 94, mapY + mapH - 62, 74, 42); // F140B HOOGA highlight
    g.fillStyle = '#ffffff';
    g.font = '800 15px "Inter", Arial, sans-serif';
    fitFillText(g, 'HOOGA', mapX + 131, mapY + mapH - 41, 66);

    // 'YOU ARE HERE' pin
    const pinX = mapX + 206, pinY = mapY + 114;
    g.fillStyle = '#dc2626';
    g.beginPath(); g.arc(pinX, pinY, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(pinX, pinY, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4e101b';
    g.font = '800 16px "Inter", Arial, sans-serif';
    fitFillText(g, 'YOU ARE HERE', pinX, pinY - 24, 160);

    // Structured directory list
    const entries = [
      ['F140B', 'HOOGA  •  Home & Living'],
      ['F140A', 'MELVITA  •  Organic Beauty'],
      ['F139', 'iORA  •  Ladies Fashion'],
      ['F136A', 'THE FACE SHOP  •  Skincare'],
      ['F125', 'AEON  •  Department Store'],
      ['F101', 'NITORI  •  Home Furnishing'],
      ['1F', 'ONECARD CONCIERGE  •  PROMENADE'],
      ['1F', 'RAINFOREST  •  HIGHSTREET  •  OVAL']
    ];
    let ry = 468;
    for (let i = 0; i < entries.length; i++) {
      const [lot, label] = entries[i];
      g.fillStyle = i % 2 === 0 ? '#ede7dc' : '#f6f2ea';
      g.fillRect(28, ry - 24, w - 56, 52);

      g.fillStyle = '#661522';
      g.fillRect(36, ry - 16, 86, 36);
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '800 18px "Inter", Arial, sans-serif';
      fitFillText(g, lot, 79, ry + 2, 76);

      g.fillStyle = '#241c18';
      g.textAlign = 'left';
      g.font = '700 20px "Inter", Arial, sans-serif';
      fitFillText(g, label, 136, ry + 2, w - 172);
      ry += 58;
    }

    // Footer bar
    g.fillStyle = '#4e101b';
    g.fillRect(0, h - 76, w, 76);
    g.fillStyle = '#fde68a';
    g.textAlign = 'center';
    g.font = '700 20px "Inter", Arial, sans-serif';
    fitFillText(g, 'LIFT  •  ESCALATOR  •  WASHROOMS  •  MRT', w * 0.5, h - 38, w - 40);
  }, { isSignage: true });
}

function createCharcoalInlayTex(THREE) {
  return makeCanvasTex(THREE, 256, 128, (g, w, h) => {
    // Glossy dark-charcoal porcelain rectangular corridor inlay strip with subtle cream grout border
    g.fillStyle = '#b9b0a2';
    g.fillRect(0, 0, w, h);
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#2c2f35');
    bg.addColorStop(0.45, '#393d44');
    bg.addColorStop(1.0, '#26292e');
    g.fillStyle = bg;
    g.fillRect(4, 4, w - 8, h - 8);
    // Subtle polished stone sheen highlight
    const sheen = g.createLinearGradient(0, 0, w, 0);
    sheen.addColorStop(0.0, 'rgba(255,255,255,0.00)');
    sheen.addColorStop(0.48, 'rgba(255,252,244,0.09)');
    sheen.addColorStop(1.0, 'rgba(255,255,255,0.00)');
    g.fillStyle = sheen;
    g.fillRect(4, 4, w - 8, h - 8);
  });
}

function createWovenRugTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    g.fillStyle = '#d5c9b6';
    g.fillRect(0, 0, w, h);
    // Subtle Scandinavian jute/bouclé weave texture
    for (let y = 0; y < h; y += 6) {
      g.fillStyle = y % 12 === 0 ? 'rgba(246, 240, 228, 0.34)' : 'rgba(130, 114, 92, 0.16)';
      g.fillRect(0, y, w, 3);
    }
    for (let x = 0; x < w; x += 8) {
      g.fillStyle = x % 16 === 0 ? 'rgba(255, 250, 240, 0.18)' : 'rgba(116, 100, 80, 0.12)';
      g.fillRect(x, 0, 3, h);
    }
    // Woven outer border trim
    g.strokeStyle = '#a9977e';
    g.lineWidth = 22;
    g.strokeRect(18, 18, w - 36, h - 36);
    g.strokeStyle = 'rgba(248, 242, 232, 0.45)';
    g.lineWidth = 3;
    g.strokeRect(32, 32, w - 64, h - 64);
  });
}

function createLotPlaqueTex(THREE) {
  return makeCanvasTex(THREE, 256, 96, (g, w, h) => {
    g.fillStyle = '#201b17';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c9af7c';
    g.lineWidth = 4;
    g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#f8f2e6';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 44px "Inter", Arial, sans-serif';
    fitFillText(g, 'F140B', w * 0.5, h * 0.53, w - 32);
  }, { isSignage: true });
}

function createHoogaStandeeTex(THREE) {
  return makeCanvasTex(THREE, 256, 320, (g, w, h) => {
    g.fillStyle = '#f5efe4';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b49c7b';
    g.lineWidth = 5;
    g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#2a221c';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 34px Georgia, serif';
    fitFillText(g, 'H O O G A', w * 0.5, 78, w - 44);
    g.fillStyle = '#8b7355';
    g.fillRect(56, 112, w - 112, 2);
    g.fillStyle = '#4a3d31';
    g.font = '600 22px "Inter", Arial, sans-serif';
    fitFillText(g, 'HYGGE LIVING', w * 0.5, 158, w - 44);
    g.fillStyle = '#6e5e4f';
    g.font = '500 17px "Inter", Arial, sans-serif';
    fitFillText(g, 'SCENTED CANDLES', w * 0.5, 208, w - 44);
    fitFillText(g, '& REED DIFFUSERS', w * 0.5, 236, w - 44);
    g.fillStyle = '#9a8468';
    g.font = '600 14px "Inter", Arial, sans-serif';
    fitFillText(g, '1 UTAMA  •  F140B', w * 0.5, 278, w - 44);
  }, { isSignage: true });
}

function createBotanicalPrintTex(THREE) {
  return makeCanvasTex(THREE, 512, 384, (g, w, h) => {
    // Minimalist Scandinavian beige/sage botanical arch gallery art
    g.fillStyle = '#efe8dc';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#d8cbb5';
    g.beginPath();
    g.arc(w * 0.5, h * 0.52, 118, Math.PI, 0);
    g.lineTo(w * 0.5 + 118, h * 0.86);
    g.lineTo(w * 0.5 - 118, h * 0.86);
    g.closePath();
    g.fill();
    // Minimalist dark-olive botanical stem + leaves
    g.strokeStyle = '#3f4534';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(w * 0.46, h * 0.82);
    g.quadraticCurveTo(w * 0.49, h * 0.52, w * 0.56, h * 0.24);
    g.stroke();
    g.fillStyle = '#5c6648';
    for (const [lx, ly, ang] of [
      [0.44, 0.62, -0.6], [0.54, 0.58, 0.5],
      [0.46, 0.46, -0.5], [0.57, 0.42, 0.55],
      [0.50, 0.32, -0.45], [0.58, 0.29, 0.4]
    ]) {
      g.save();
      g.translate(w * lx, h * ly);
      g.rotate(ang);
      g.beginPath();
      g.ellipse(0, 0, 26, 11, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  });
}

function createAoShadowTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    rad.addColorStop(0.00, 'rgba(18, 15, 12, 0.50)');
    rad.addColorStop(0.48, 'rgba(18, 15, 12, 0.24)');
    rad.addColorStop(0.80, 'rgba(18, 15, 12, 0.06)');
    rad.addColorStop(1.00, 'rgba(18, 15, 12, 0.00)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
}

function createShowroomFloorTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#d8d2c9');
    bg.addColorStop(0.5, '#e0dbd2');
    bg.addColorStop(1.0, '#d0cac0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(136, 128, 118, 0.22)';
    g.lineWidth = 2;
    for (let x = 0; x < w; x += 128) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let y = 0; y < h; y += 128) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  }, { repeatX: 3, repeatY: 2, logicalW: 512, logicalH: 512 });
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

function createPlumpCushionGeo(THREE, w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d, 4, 3, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = x / (w * 0.5), ny = y / (h * 0.5), nz = z / (d * 0.5);
    const bulge = Math.max(0, 1 - 0.55 * (nx * nx + ny * ny));
    const taper = 1.0 - 0.14 * (nx * nx * ny * ny);
    pos.setXYZ(i, x * (1.0 - 0.06 * ny * ny), y * taper, z * (0.45 + 0.78 * bulge) + Math.sign(nz) * 0.012 * bulge);
  }
  geo.computeVertexNormals();
  return geo;
}

function createSoftDuvetGeo(THREE, w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d, 6, 2, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = x / (w * 0.5), nz = z / (d * 0.5);
    const edgeDist = Math.max(Math.abs(nx), Math.abs(nz));
    if (y > 0) {
      const crown = Math.cos(nx * 1.15) * Math.cos(nz * 1.15) * 0.075;
      const chamfer = edgeDist > 0.78 ? -Math.pow((edgeDist - 0.78) / 0.22, 1.8) * 0.09 : 0;
      const drapeFold = Math.sin(x * 4.5 + z * 3.2) * 0.016;
      pos.setY(i, y + crown + chamfer + drapeFold);
    } else {
      pos.setY(i, y + Math.sin(x * 6.0 + z * 5.0) * 0.015);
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

  // Surgically clear ONLY F140B HOOGA's 2 black vertical mullions + transom + sidelights
  // from architecture.root (leaving F140A MELVITA, 0.32m marble demising wall, side pilasters,
  // neighboring iORA / THE FACE SHOP, fascias & floors 100% untouched!).
  const archRoot = (ctx.architecture && ctx.architecture.root) || null;
  if (archRoot) {
    pruneArchitectureBoxes(THREE, archRoot, [
      { minX: -118.75, maxX: -113.29, minY: fy, maxY: fy + 3.955, minZ: 21.85, maxZ: 22.65 }
    ]);
  }

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const internedMat = Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat);
    const m = new THREE.Mesh(geo, internedMat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ---- Shared Textures & Bloom-Calibrated PBR MeshStandardMaterials ----
  const chromeTex = createBrushedChromeTex(THREE);
  const haloWellTex = createHaloWellTex(THREE);
  const haloWallTex = createHaloWallTex(THREE);
  const walnutFasciaTex = createWalnutFasciaTex(THREE);
  const grazedRearWallTex = createGrazedRearWallTex(THREE);
  const neonQuoteTex = createNeonQuoteTex(THREE);
  const backlitShelvesTex = createBacklitShelfWallTex(THREE);
  const lavenderLinenTex = createLavenderLinenTex(THREE);
  const drapedFabricTex = createDrapedFabricTex(THREE);
  const sprigTex = createBotanicalSprigTex(THREE);
  const mirrorGlassTex = createMirrorGlassTex(THREE);
  const warmArtWallTex = createWarmArtWallTex(THREE);
  const maroonSignFrontTex = createMaroonWayfindingTex(THREE, [
    '←  ONECARD CONCIERGE  •  PROMENADE',
    '←  RAINFOREST  •  HIGHSTREET  •  OVAL',
    '↑  TGV CINEMAS  •  AEON'
  ], false);
  const maroonSignBackTex = createMaroonWayfindingTex(THREE, [
    '→  ONECARD CONCIERGE  •  PROMENADE',
    '→  RAINFOREST  •  HIGHSTREET  •  OVAL',
    '↑  HOOGA  •  NITORI  •  1UE'
  ], true);
  const floorTabTex = createFloorTabTex(THREE);
  const dirTotemTex = createDirectoryTotemTex(THREE);
  const charcoalInlayTex = createCharcoalInlayTex(THREE);
  const wovenRugTex = createWovenRugTex(THREE);
  const lotPlaqueTex = createLotPlaqueTex(THREE);
  const hoogaStandeeTex = createHoogaStandeeTex(THREE);
  const botanicalPrintTex = createBotanicalPrintTex(THREE);
  const aoShadowTex = createAoShadowTex(THREE);
  const showroomFloorTex = createShowroomFloorTex(THREE);

  const brushedChromeMat = new THREE.MeshStandardMaterial({
    map: chromeTex,
    color: '#f5efe6',
    roughness: 0.11,
    metalness: 0.90,
    envMapIntensity: 1.75
  });
  const satinChromeMat = new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.86,
    envMapIntensity: 1.20
  });
  const glossWhiteSleeveMat = new THREE.MeshStandardMaterial({
    color: '#efeee9',
    roughness: 0.18,
    metalness: 0.04,
    envMapIntensity: 0.80
  });
  const drywallCeilMat = new THREE.MeshStandardMaterial({
    color: '#dfd9cf',
    roughness: 0.88,
    metalness: 0.01
  });
  const haloGlowMat = new THREE.MeshStandardMaterial({
    map: haloWellTex,
    color: '#f2f9ff',
    emissive: '#cceaff',
    emissiveMap: haloWellTex,
    emissiveIntensity: 1.38,
    roughness: 0.26,
    metalness: 0.02
  });
  const haloWellWallMat = new THREE.MeshStandardMaterial({
    map: haloWallTex,
    color: '#eef5fb',
    emissive: '#b8dbf5',
    emissiveMap: haloWallTex,
    emissiveIntensity: 0.72,
    roughness: 0.56,
    side: THREE.BackSide
  });
  const coolCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#f4faff',
    emissive: '#d8efff',
    emissiveIntensity: 1.44,
    roughness: 0.20
  });
  const warmCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#fff8e6',
    emissive: '#ffebb5',
    emissiveIntensity: 1.48,
    roughness: 0.18
  });
  const potLightLensMat = new THREE.MeshStandardMaterial({
    color: '#fffdf5',
    emissive: '#fff2cc',
    emissiveIntensity: 1.34,
    roughness: 0.16
  });
  const candleFlameMat = new THREE.MeshStandardMaterial({
    color: '#fff6d0',
    emissive: '#ffc966',
    emissiveIntensity: 1.48,
    roughness: 0.15
  });
  const walnutFasciaMat = new THREE.MeshStandardMaterial({
    map: walnutFasciaTex,
    color: '#ffffff',
    roughness: 0.34,
    metalness: 0.08
  });
  const hoogaLetterFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffbf0',
    emissiveIntensity: 1.34,
    roughness: 0.18,
    metalness: 0.04
  });
  const hoogaLetterSideMat = new THREE.MeshStandardMaterial({
    color: '#dfdcd6',
    roughness: 0.34,
    metalness: 0.20
  });
  const matteBlackSteelMat = new THREE.MeshStandardMaterial({
    color: '#1b1c1f',
    roughness: 0.36,
    metalness: 0.72
  });
  const grazedRearWallMat = new THREE.MeshStandardMaterial({
    map: grazedRearWallTex,
    emissive: '#e8c48c',
    emissiveMap: grazedRearWallTex,
    emissiveIntensity: 0.20,
    roughness: 0.72,
    metalness: 0.04
  });
  const darkSideWallMat = new THREE.MeshStandardMaterial({
    color: '#2b241e',
    roughness: 0.76,
    metalness: 0.04
  });
  const darkThresholdMat = new THREE.MeshStandardMaterial({
    map: walnutFasciaTex,
    color: '#7a593f',
    roughness: 0.28,
    metalness: 0.10
  });
  const maroonHousingMat = new THREE.MeshStandardMaterial({
    color: '#4f121d',
    roughness: 0.36,
    metalness: 0.32
  });
  const maroonSignFrontMat = new THREE.MeshStandardMaterial({
    map: maroonSignFrontTex,
    emissive: '#ffd6d6',
    emissiveMap: maroonSignFrontTex,
    emissiveIntensity: 0.34,
    roughness: 0.30
  });
  const maroonSignBackMat = new THREE.MeshStandardMaterial({
    map: maroonSignBackTex,
    emissive: '#ffd6d6',
    emissiveMap: maroonSignBackTex,
    emissiveIntensity: 0.34,
    roughness: 0.30
  });
  const floorTabMat = new THREE.MeshStandardMaterial({
    map: floorTabTex,
    emissive: '#ffd6d6',
    emissiveMap: floorTabTex,
    emissiveIntensity: 0.28,
    roughness: 0.32
  });
  const dirTotemMat = new THREE.MeshStandardMaterial({
    map: dirTotemTex,
    emissive: '#fff4dc',
    emissiveMap: dirTotemTex,
    emissiveIntensity: 0.26,
    roughness: 0.30
  });
  const charcoalInlayMat = new THREE.MeshStandardMaterial({
    map: charcoalInlayTex,
    color: '#ffffff',
    roughness: 0.20,
    metalness: 0.08,
    envMapIntensity: 1.15
  });
  const wovenRugMat = new THREE.MeshStandardMaterial({
    map: wovenRugTex,
    color: '#ebe4d8',
    roughness: 0.90,
    metalness: 0.01
  });
  const lotPlaqueMat = new THREE.MeshStandardMaterial({
    map: lotPlaqueTex,
    emissive: '#f5e4be',
    emissiveMap: lotPlaqueTex,
    emissiveIntensity: 0.24,
    roughness: 0.28,
    metalness: 0.20
  });
  const hoogaStandeeMat = new THREE.MeshStandardMaterial({
    map: hoogaStandeeTex,
    color: '#ffffff',
    roughness: 0.38,
    metalness: 0.02
  });
  const botanicalPrintMat = new THREE.MeshStandardMaterial({
    map: botanicalPrintTex,
    color: '#ffffff',
    roughness: 0.65,
    metalness: 0.02
  });
  const rattanShadeMat = new THREE.MeshStandardMaterial({
    color: '#cbb28a',
    emissive: '#ffdf9e',
    emissiveIntensity: 0.36,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const showroomFloorMat = new THREE.MeshStandardMaterial({
    map: showroomFloorTex,
    color: '#e2ddd4',
    roughness: 0.48,
    metalness: 0.04
  });
  const lavenderLinenMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#d4cee2',
    roughness: 0.85,
    metalness: 0.02
  });
  const paleLilacThrowMat = new THREE.MeshStandardMaterial({
    map: lavenderLinenTex,
    color: '#e6e0f0',
    roughness: 0.86,
    metalness: 0.02
  });
  const creamPillowMat = new THREE.MeshStandardMaterial({
    color: '#ece6dd',
    roughness: 0.84,
    metalness: 0.02
  });
  const heatherGreyPillowMat = new THREE.MeshStandardMaterial({
    color: '#8c8798',
    roughness: 0.85,
    metalness: 0.02
  });
  const drapedFabricMat = new THREE.MeshStandardMaterial({
    map: drapedFabricTex,
    color: '#f2ece2',
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const warmOakMat = new THREE.MeshStandardMaterial({
    color: '#aa8358',
    roughness: 0.50,
    metalness: 0.05
  });
  const champagneBrassMat = new THREE.MeshStandardMaterial({
    color: '#c9af7c',
    roughness: 0.24,
    metalness: 0.84
  });
  const mirrorGlassMat = new THREE.MeshStandardMaterial({
    map: mirrorGlassTex,
    color: '#eceae5',
    roughness: 0.08,
    metalness: 0.94,
    envMapIntensity: 1.5
  });
  const ceramicWhiteMat = new THREE.MeshStandardMaterial({
    color: '#e8e2d9',
    roughness: 0.34,
    metalness: 0.06
  });
  const amberGlassMat = new THREE.MeshStandardMaterial({
    color: '#824b22',
    roughness: 0.20,
    metalness: 0.16
  });
  const sageBoxMat = new THREE.MeshStandardMaterial({
    color: '#8c9480',
    roughness: 0.68,
    metalness: 0.04
  });
  const terracottaPotMat = new THREE.MeshStandardMaterial({
    color: '#a37050',
    roughness: 0.62,
    metalness: 0.04
  });
  const driedOliveMat = new THREE.MeshStandardMaterial({
    color: '#4c5434',
    roughness: 0.88,
    metalness: 0.02
  });
  const sprigMat = new THREE.MeshStandardMaterial({
    map: sprigTex,
    color: '#d8d2be',
    roughness: 0.86,
    metalness: 0.02,
    alphaTest: 0.26,
    side: THREE.DoubleSide
  });
  const neonQuoteMat = new THREE.MeshStandardMaterial({
    map: neonQuoteTex,
    emissive: '#fff2cc',
    emissiveMap: neonQuoteTex,
    emissiveIntensity: 1.44,
    roughness: 0.20,
    transparent: true,
    depthWrite: false
  });
  const backlitShelvesMat = new THREE.MeshStandardMaterial({
    map: backlitShelvesTex,
    emissive: '#ffe8bd',
    emissiveMap: backlitShelvesTex,
    emissiveIntensity: 0.34,
    roughness: 0.45
  });
  const warmArtWallMat = new THREE.MeshStandardMaterial({
    map: warmArtWallTex,
    emissive: '#ebd2a4',
    emissiveMap: warmArtWallTex,
    emissiveIntensity: 0.16,
    roughness: 0.74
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
  // 1. FOREGROUND-LEFT HERO BRUSHED-CHROME STRUCTURAL COLUMN + COMPACT SCULPTED
  //    RECESSED COOL-WHITE CIRCULAR CEILING HALO COLLAR (>= 17.28m, ZERO OVERLAP!)
  //    - Position (-112.10, 18.55, r=0.72) -> POV-15 sx = 35.8%..50.6%, baseSy=88%
  //    - West edge (-112.82, 18.55) -> BUG-02 sx = -9.2% (100% OFF-SCREEN LEFT!)
  //    - Halo collar bottom sits at y = 17.30m (fgCeilH = 5.30 >= 5.28m) and rises
  //      cleanly into the real 17.395m mallArchitecture.js slab (rOuter=1.90m,
  //      zMax=20.45m < 20.475m -> ZERO overlap with zone-oldwing-1f-3f egg-crate!)
  // ==========================================================================
  const colX = -112.10;
  const colZ = 18.55;
  const colR = 0.72;
  const fgCeilH = 5.30;   // Raised >= 5.28m (y = 17.30m, 0 clipped store signs!)
  const mainCeilH = 5.385; // Recessed glowing circular halo cap (y = 17.385m < 17.395m slab!)
  const haloR = 1.66;
  const collarOuterR = 1.90; // zMax = 20.45m strictly clear of z=20.475 egg-crate strip!
  const camX = -114.2, camZ = 14.2;
  const thetaToCam = Math.atan2(camX - colX, camZ - colZ);

  {
    const drumGeo = new THREE.CylinderGeometry(colR, colR, mainCeilH + 0.01, 28, 1, true);
    const drum = addMesh(drumGeo, brushedChromeMat, colX, fy + (mainCeilH + 0.01) * 0.5, colZ);
    drum.rotation.y = thetaToCam - Math.PI * 0.32;

    addMesh(new THREE.CylinderGeometry(colR + 0.006, colR + 0.008, 0.028, 28), matteBlackSteelMat, colX, fy + 0.014, colZ);
    addMesh(new THREE.CylinderGeometry(colR + 0.014, colR + 0.020, 0.155, 28), satinChromeMat, colX, fy + 0.105, colZ);

    const sleeveH = 3.04;
    const sleeveY = fy + 0.18 + sleeveH * 0.5;
    const arcLen = 1.82;
    const arcStart = thetaToCam - arcLen * 0.5;
    const sleeveGeo = new THREE.CylinderGeometry(colR + 0.015, colR + 0.015, sleeveH, 22, 1, true, arcStart, arcLen);
    addMesh(sleeveGeo, glossWhiteSleeveMat, colX, sleeveY, colZ);

    for (const edgeAng of [arcStart, arcStart + arcLen]) {
      const ex = colX + Math.sin(edgeAng) * (colR + 0.008);
      const ez = colZ + Math.cos(edgeAng) * (colR + 0.008);
      addMesh(new THREE.BoxGeometry(0.022, sleeveH, 0.022), glossWhiteSleeveMat, ex, sleeveY, ez, 0, edgeAng, 0);
    }
    const trimLipGeo = new THREE.TorusGeometry(colR + 0.011, 0.010, 6, 28);
    addMesh(trimLipGeo, satinChromeMat, colX, fy + 0.18 + sleeveH, colZ, Math.PI / 2, 0, 0);
    addMesh(trimLipGeo, satinChromeMat, colX, fy + 0.18, colZ, Math.PI / 2, 0, 0);

    const outAng = arcStart - 0.13;
    addMesh(
      new THREE.BoxGeometry(0.086, 0.086, 0.010),
      glossWhiteSleeveMat,
      colX + Math.sin(outAng) * (colR + 0.005),
      fy + 0.38,
      colZ + Math.cos(outAng) * (colR + 0.005),
      0, outAng, 0
    );

    addMesh(new THREE.PlaneGeometry(colR * 2.9, colR * 2.9), aoShadowMat, colX, fy + 0.027, colZ, -Math.PI / 2, 0, 0);

    // ---- COMPACT SCULPTED 3D RECESSED GLOWING COOL-WHITE CIRCULAR HALO COLLAR ----
    const recessH = mainCeilH - fgCeilH; // 0.085m crisp recessed well
    const outerSkirtH = 5.395 - fgCeilH; // 0.095m seals flush up into real 17.395m slab!
    // Luminous cool-white circular ceiling cap at y = 17.385m
    addMesh(new THREE.RingGeometry(colR * 0.96, haloR + 0.02, 36), haloGlowMat, colX, fy + mainCeilH, colZ, Math.PI / 2, 0, 0);
    // Shaded circular recessed plaster inner drum wall (y = 17.30 .. 17.385m)
    addMesh(new THREE.CylinderGeometry(haloR, haloR, recessH, 36, 1, true), haloWellWallMat, colX, fy + fgCeilH + recessH * 0.5, colZ);
    // Compact sculpted drywall outer ring collar (r = 1.66..1.90m, y = 17.30m) + outer skirt sealing to 17.395m slab
    addMesh(new THREE.RingGeometry(haloR, collarOuterR, 36), drywallCeilMat, colX, fy + fgCeilH, colZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.CylinderGeometry(collarOuterR, collarOuterR, outerSkirtH, 36, 1, true), drywallCeilMat, colX, fy + fgCeilH + outerSkirtH * 0.5, colZ);
    // Crisp matte-white drywall ceiling lip bezel at y = 17.302m (bottom >= 17.284m!)
    addMesh(new THREE.TorusGeometry(haloR, 0.018, 6, 36), drywallCeilMat, colX, fy + fgCeilH + 0.002, colZ, Math.PI / 2, 0, 0);
    // Satin-chrome upper ceiling reveal ring where column enters recessed halo well
    addMesh(new THREE.TorusGeometry(colR + 0.012, 0.012, 6, 28), satinChromeMat, colX, fy + mainCeilH - 0.014, colZ, Math.PI / 2, 0, 0);
    // Bright glowing inner & outer cool-white recessed circular cove LED rings
    addMesh(new THREE.TorusGeometry(colR + 0.075, 0.028, 6, 28), coolCoveLedMat, colX, fy + mainCeilH - 0.026, colZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.TorusGeometry(haloR - 0.06, 0.022, 6, 36), coolCoveLedMat, colX, fy + mainCeilH - 0.028, colZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. FLUSH CEILING LINEAR LIGHT SLOT & RECESSED LED POT DOWNLIGHTS
  //    Mounted flush on real 17.395m mallArchitecture.js ceiling slab (y >= 17.36m,
  //    eliminating the 62-cell duplicate 31m drywall slab & duplicate egg-crate!)
  // ==========================================================================
  {
    const flushY = fy + 5.388; // 17.388m (7mm below real 17.395m structural slab, >= 17.28m!)

    // Smooth flush recessed cool-white linear architectural ceiling light slot
    const coveLen = 9.0;
    const coveX = -104.3, coveZ = 19.25;
    addMesh(new THREE.PlaneGeometry(coveLen, 0.18), coolCoveLedMat, coveX, flushY - 0.004, coveZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.BoxGeometry(coveLen, 0.012, 0.022), satinChromeMat, coveX, flushY - 0.003, coveZ - 0.10);
    addMesh(new THREE.BoxGeometry(coveLen, 0.012, 0.022), satinChromeMat, coveX, flushY - 0.003, coveZ + 0.10);

    // Crisp recessed circular LED pot downlights flush on real ceiling slab
    const potBezelGeo = new THREE.TorusGeometry(0.112, 0.012, 6, 18);
    const potLensGeo = new THREE.CircleGeometry(0.102, 16);
    for (const [px, pz] of [
      [-109.2, 17.5],
      [-115.4, 18.2],
      [-118.4, 18.6],
      [-105.5, 18.6],
      [-102.0, 19.4],
      [-115.8, 19.7],
      [-121.5, 19.0],
      [-125.5, 18.2]
    ]) {
      addMesh(potBezelGeo, glossWhiteSleeveMat, px, flushY - 0.004, pz, Math.PI / 2, 0, 0);
      addMesh(potLensGeo, potLightLensMat, px, flushY - 0.008, pz, Math.PI / 2, 0, 0);
    }

    const sprGeo = new THREE.CylinderGeometry(0.020, 0.014, 0.024, 6);
    for (const [sx, sz] of [[-109.0, 16.9], [-116.4, 18.4]]) {
      addMesh(sprGeo, satinChromeMat, sx, flushY - 0.012, sz);
    }
  }

  // ==========================================================================
  // 3. F140B HOOGA — 100% OPEN FRAMELESS PORTAL STRICTLY INSIDE REAL FOOTPRINT
  //    (x in [-119.00, -113.04], z in [21.56, 24.96] -> BUG-02 100% PASS!)
  // ==========================================================================
  const hoogaG = new THREE.Group();
  hoogaG.position.set(-116.02, fy, 22.20);
  hoogaG.rotation.set(0, Math.PI, 0);
  group.add(hoogaG);

  const storeW = 6.04;
  const innerW = 5.42;
  const eaveY = 3.95;
  const fasciaTop = 4.96; // aligns flush with mallArchitecture.js storeH = 4.96!
  const fasciaH = fasciaTop - eaveY;

  // --- 3A. Dark-Walnut Horizontal Timber Fascia + Glowing 3D 'H O O G A' + Bright Warm Cove LED ---
  //     (Full self-contained shell for externalFullFacadeLots=['F140B'] — ZERO front glass mullions!)
  {
    addMesh(new THREE.BoxGeometry(storeW, fasciaH, 0.08), walnutFasciaMat, 0, eaveY + fasciaH * 0.5, 0.54, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW, 0.026, 0.09), matteBlackSteelMat, 0, fasciaTop - 0.013, 0.55, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW, 0.032, 0.09), matteBlackSteelMat, 0, eaveY + 0.016, 0.55, 0, 0, 0, hoogaG);

    // Self-contained neutral plaster upper bulkhead sealing fasciaTop (4.96m) cleanly up to 5.40m ceiling slab
    addMesh(new THREE.BoxGeometry(storeW, 0.44, 0.14), drywallCeilMat, 0, fasciaTop + 0.22, 0.48, 0, 0, 0, hoogaG);

    // Slim flush matte-black front framing piers flanking HOOGA's 100% open 5.42m frameless portal (ZERO center mullions!)
    const pierW = (storeW - innerW) * 0.5;
    for (const side of [-1, 1]) {
      const px = side * (innerW * 0.5 + pierW * 0.5);
      addMesh(new THREE.BoxGeometry(pierW, eaveY, 0.58), matteBlackSteelMat, px, eaveY * 0.5, 0.27, 0, 0, 0, hoogaG);
      addMesh(new THREE.BoxGeometry(0.12, eaveY, 2.86), darkSideWallMat, side * (innerW * 0.5 + 0.06), eaveY * 0.5, -1.43, 0, 0, 0, hoogaG);
    }
    // Crisp 'F140B' lot plaque flush on right front pier + 4 recessed entrance soffit pot downlights
    addMesh(new THREE.PlaneGeometry(0.24, 0.09), lotPlaqueMat, innerW * 0.5 + pierW * 0.5, 2.68, 0.566, 0, 0, 0, hoogaG);
    const eavePotGeo = new THREE.CircleGeometry(0.048, 12);
    for (const ex of [-2.0, -0.68, 0.68, 2.0]) {
      addMesh(eavePotGeo, potLightLensMat, ex, eaveY - 0.008, 0.28, Math.PI / 2, 0, 0, hoogaG);
    }

    // CRISP BRIGHT WARM LINEAR FASCIA COVE LED STRIP sitting directly between HOOGA walnut fascia & flush egg-crate grille!
    addMesh(new THREE.BoxGeometry(storeW + 0.04, 0.088, 0.16), warmCoveLedMat, 0, fasciaTop + 0.038, 0.63, 0, 0, 0, hoogaG);
    // Clean recessed white architectural cove lip framing front edge of warm LED strip
    addMesh(new THREE.BoxGeometry(storeW + 0.04, 0.022, 0.05), glossWhiteSleeveMat, 0, fasciaTop + 0.084, 0.71, 0, 0, 0, hoogaG);

    // Wide-spaced glowing 3D extruded white 'H O O G A' channel letters centered cleanly in walnut fascia
    const letters = buildHoogaChannelLetters(THREE, hoogaLetterFaceMat, hoogaLetterSideMat);
    letters.scale.set(0.96, 0.96, 1.0);
    letters.position.set(-1.75, eaveY + fasciaH * 0.49, 0.585);
    hoogaG.add(letters);
  }

  // --- 3B. ORGANIC 3D VOLUMETRIC DRIED EUCALYPTUS & PAMPAS GARLANDS (kept strictly above y=3.30 -> clear of raised neon!) ---
  {
    addMesh(new THREE.BoxGeometry(innerW - 0.12, 0.042, 0.052), matteBlackSteelMat, 0, eaveY - 0.12, -0.25, 0, 0, 0, hoogaG);
    const spotGeo = new THREE.CylinderGeometry(0.038, 0.044, 0.12, 8);
    const spotLensGeo = new THREE.CircleGeometry(0.034, 8);
    for (let sx = -2.1; sx <= 2.1; sx += 1.05) {
      addMesh(spotGeo, matteBlackSteelMat, sx, eaveY - 0.19, -0.25, 0.38, 0, 0, hoogaG);
      addMesh(spotLensGeo, potLightLensMat, sx, eaveY - 0.24, -0.29, 0.38 + Math.PI / 2, 0, 0, hoogaG);
    }

    const sprigGeoA = new THREE.PlaneGeometry(0.58, 0.52);
    const sprigGeoB = new THREE.PlaneGeometry(0.46, 0.44);
    const bushGeo = new THREE.OctahedronGeometry(0.14, 0);
    const fairyGeo = new THREE.OctahedronGeometry(0.018, 0);
    for (let i = 0; i < 16; i++) {
      const fx = -2.42 + (i / 15) * 4.84;
      const fz = -0.30 - (i % 3) * 0.22;
      const fyLoc = eaveY - 0.28 - (i % 2) * 0.07; // bottom >= 3.34 -> 100% clear above raised neon quote!
      const yaw = (i * 1.13) % Math.PI;
      addMesh(sprigGeoA, sprigMat, fx, fyLoc, fz, 0.10, yaw, (i % 2 ? 0.12 : -0.12), hoogaG);
      addMesh(sprigGeoA, sprigMat, fx, fyLoc, fz, -0.08, yaw + 1.05, 0.08, hoogaG);
      addMesh(sprigGeoB, sprigMat, fx + 0.06, fyLoc - 0.03, fz - 0.06, 0.16, yaw + 2.10, -0.10, hoogaG);
      addMesh(bushGeo, driedOliveMat, fx, eaveY - 0.14, fz, i * 0.4, i * 0.7, 0, hoogaG);
      if (i % 2 === 0) {
        addMesh(fairyGeo, candleFlameMat, fx - 0.05, fyLoc - 0.12, fz + 0.06, 0, 0, 0, hoogaG);
      }
    }
  }

  // --- 3C. Recessed Interior Envelope ---
  {
    addMesh(new THREE.BoxGeometry(innerW, 0.010, 3.05), showroomFloorMat, 0, 0.076, -1.52, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW - 0.04, 0.012, 0.62), darkThresholdMat, 0, 0.078, 0.28, 0, 0, 0, hoogaG);
    // Rich dark-walnut timber floor threshold runner right along HOOGA's open concourse entrance (strictly y+0.028 above Reflector!)
    addMesh(new THREE.BoxGeometry(storeW, 0.008, 0.88), darkThresholdMat, 0, 0.028, 0.74, 0, 0, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(innerW, 3.0), darkSideWallMat, 0, eaveY - 0.11, -1.50, Math.PI / 2, 0, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(innerW, eaveY - 0.12), grazedRearWallMat, 0, (eaveY - 0.12) * 0.5 + 0.06, -2.76, 0, 0, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(2.55, 3.45), warmArtWallMat, -innerW * 0.5 + 0.02, 1.82, -1.48, 0, Math.PI / 2, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(2.55, 3.45), darkSideWallMat, innerW * 0.5 - 0.02, 1.82, -1.48, 0, -Math.PI / 2, 0, hoogaG);
  }

  // --- 3D. Rear 5x4 Backlit Ceramic/Diffuser Shelving Wall + RAISED Razor-Sharp Cursive Neon Quote ---
  //     Neon quote raised +0.32m to y_local = 2.74 (world y = 14.74) cleanly ABOVE four-poster bed top rail (y = 14.16)!
  {
    const shW = 5.08, shH = 2.02, shZ = -2.72;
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

    // RAISED Glowing Cursive Neon Script Quote ('Finding Hooga Every Day, Every Moment') + acrylic backing rail
    // Raised cleanly to y_local=2.86 (world y=14.86) -> wide dark-wall gap above 14.16m bed top rail!
    addMesh(new THREE.BoxGeometry(4.66, 0.045, 0.02), matteBlackSteelMat, 0, 2.86, shZ + 0.095, 0, 0, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(4.72, 0.62), neonQuoteMat, 0, 2.86, shZ + 0.12, 0, 0, 0, hoogaG);
  }

  // --- 3E. LEFT (EAST) OPEN CURVED DRAPED LINEN ARCH & WARM-OAK CANDLE/DIFFUSER CONSOLE ---
  {
    const tblX = -1.96, tblZ = -1.18;
    const tblW = 1.24, tblD = 0.72, tblH = 0.78;
    addMesh(new THREE.PlaneGeometry(1.75, 1.25), aoShadowMat, tblX, 0.084, tblZ, -Math.PI / 2, 0, 0, hoogaG);

    const legGeo = new THREE.BoxGeometry(0.036, tblH, 0.036);
    for (const lx of [-tblW * 0.45, tblW * 0.45]) {
      for (const lz of [-tblD * 0.42, tblD * 0.42]) {
        addMesh(legGeo, matteBlackSteelMat, tblX + lx, 0.08 + tblH * 0.5, tblZ + lz, 0, 0, 0, hoogaG);
      }
    }
    addMesh(new THREE.BoxGeometry(tblW, 0.042, tblD), warmOakMat, tblX, 0.08 + tblH, tblZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(tblW - 0.14, 0.030, tblD - 0.16), warmOakMat, tblX, 0.36, tblZ, 0, 0, 0, hoogaG);

    const archH = 2.66;
    for (const lx of [-tblW * 0.48, tblW * 0.48]) {
      addMesh(new THREE.CylinderGeometry(0.015, 0.015, archH - 0.08, 8), champagneBrassMat, tblX + lx, archH * 0.5 + 0.04, tblZ - 0.28, 0, 0, 0, hoogaG);
    }
    addMesh(new THREE.CylinderGeometry(0.016, 0.016, tblW + 0.06, 8), champagneBrassMat, tblX, archH, tblZ - 0.28, 0, 0, Math.PI / 2, hoogaG);

    for (const side of [-1, 1]) {
      const drapeH = archH - 0.34;
      const dGeo = new THREE.PlaneGeometry(0.56, drapeH, 4, 8);
      const dp = dGeo.attributes.position;
      for (let i = 0; i < dp.count; i++) {
        const px = dp.getX(i), py = dp.getY(i);
        const tDown = 0.5 - py / drapeH;
        const swoopOut = side * Math.sin(tDown * Math.PI * 0.88) * 0.34;
        const forwardFlow = Math.pow(tDown, 1.3) * 0.42;
        const pleat = Math.sin(px * 22.0) * 0.026 * (0.35 + tDown * 0.65);
        dp.setXYZ(i, px * (0.72 + tDown * 0.32) + swoopOut, py, forwardFlow + pleat);
      }
      dGeo.computeVertexNormals();
      addMesh(dGeo, drapedFabricMat, tblX + side * 0.28, 0.34 + drapeH * 0.5, tblZ - 0.26, 0, side * -0.18, 0, hoogaG);
    }

    addMesh(new THREE.BoxGeometry(tblW * 0.72, 0.018, tblD + 0.14), drapedFabricMat, tblX, 0.08 + tblH + 0.028, tblZ + 0.04, 0, 0, 0, hoogaG);
    const topY = 0.08 + tblH + 0.036;
    for (const [cx, cz, ch] of [[-0.32, 0.08, 0.16], [-0.20, 0.14, 0.11], [0.24, 0.06, 0.14]]) {
      addMesh(new THREE.CylinderGeometry(0.036, 0.038, ch, 10), ceramicWhiteMat, tblX + cx, topY + ch * 0.5, tblZ + cz, 0, 0, 0, hoogaG);
      addMesh(new THREE.OctahedronGeometry(0.016, 0), candleFlameMat, tblX + cx, topY + ch + 0.018, tblZ + cz, 0, 0, 0, hoogaG);
    }
    addMesh(new THREE.CylinderGeometry(0.040, 0.046, 0.13, 8), amberGlassMat, tblX + 0.04, topY + 0.065, tblZ + 0.10, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.048, 0.072, 0.22, 10), ceramicWhiteMat, tblX + 0.38, topY + 0.11, tblZ - 0.04, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.26, 0.14, 0.22), sageBoxMat, tblX - 0.05, topY + 0.07, tblZ - 0.10, 0, 0.14, 0, hoogaG);
    // Crisp HOOGA acrylic tabletop brand standee ('HYGGE LIVING')
    addMesh(new THREE.BoxGeometry(0.16, 0.20, 0.012), hoogaStandeeMat, tblX + 0.16, topY + 0.10, tblZ + 0.16, -0.14, -0.22, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.17, 0.016, 0.055), warmOakMat, tblX + 0.16, topY + 0.008, tblZ + 0.17, 0, -0.22, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.32), creamPillowMat, tblX - 0.18, 0.44, tblZ + 0.02, 0, 0.08, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.32, 0.16, 0.28), terracottaPotMat, tblX + 0.24, 0.45, tblZ - 0.02, 0, -0.06, 0, hoogaG);

    addMesh(new THREE.CylinderGeometry(0.22, 0.20, 0.34, 14), creamPillowMat, tblX - 0.48, 0.25, tblZ + 0.42, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), creamPillowMat, tblX - 0.48, 0.42, tblZ + 0.42, 0, 0, 0, hoogaG);

    // Suspended woven rattan/linen pendant lantern above candle console
    const cordH = (eaveY - 0.11) - 2.90;
    addMesh(new THREE.CylinderGeometry(0.008, 0.008, cordH, 6), matteBlackSteelMat, tblX, 2.90 + cordH * 0.5, tblZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.14, 0.20, 0.24, 14, 1, true), rattanShadeMat, tblX, 2.78, tblZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.052, 8, 6), potLightLensMat, tblX, 2.78, tblZ, 0, 0, 0, hoogaG);
  }

  // --- 3F. CENTER-RIGHT SCULPTED MATTE-BLACK FOUR-POSTER BED IN SOFT LAVENDER-GREY LINENS ---
  {
    const bedX = -0.22, bedZ = -1.78;
    const bedW = 1.94, bedL = 2.08, postH = 2.08; // still encases legacy 2.05m posts & leaves generous gap below raised neon quote!
    // Woven Scandinavian jute/bouclé area rug grounding the four-poster bed (z in [-2.71, -0.53] -> strictly inside!)
    addMesh(new THREE.PlaneGeometry(2.70, 2.18), wovenRugMat, bedX, 0.084, -1.62, -Math.PI / 2, 0, 0, hoogaG);
    const bedG = new THREE.Group();
    bedG.position.set(bedX, 0.082, bedZ);
    hoogaG.add(bedG);

    addMesh(new THREE.PlaneGeometry(bedW + 0.75, bedL + 0.55), aoShadowMat, 0, 0.004, 0, -Math.PI / 2, 0, 0, bedG);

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
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 1.06, 0.12), walnutFasciaMat, 0, 0.74, -bedL * 0.45, 0, 0, 0, bedG);
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 0.34, bedL - 0.04), darkSideWallMat, 0, 0.22, 0, 0, 0, 0, bedG);
    addMesh(new THREE.BoxGeometry(bedW - 0.04, 0.24, bedL - 0.06), creamPillowMat, 0, 0.46, 0, 0, 0, 0, bedG);

    const duvetGeo = createSoftDuvetGeo(THREE, bedW + 0.06, 0.30, bedL - 0.04);
    addMesh(duvetGeo, lavenderLinenMat, 0, 0.66, 0.02, 0, 0, 0, bedG);

    const throwGeo = createSoftDuvetGeo(THREE, bedW + 0.10, 0.12, 0.72);
    addMesh(throwGeo, paleLilacThrowMat, 0, 0.78, 0.44, 0, 0, 0, bedG);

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
  {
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
    addMesh(new THREE.CylinderGeometry(0.048, 0.058, 0.12, 10), warmOakMat, stX - 0.05, 0.62, stZ - 0.02, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.095, 10, 8), potLightLensMat, stX - 0.05, 0.74, stZ - 0.02, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.032, 0.036, 0.11, 8), amberGlassMat, stX + 0.09, 0.61, stZ + 0.06, 0, 0, 0, hoogaG);

    const mirG = new THREE.Group();
    mirG.position.set(2.14, 0.90, -1.28);
    mirG.rotation.set(-0.16, -0.34, 0);
    hoogaG.add(mirG);
    const mW = 0.62, mH = 1.66;
    addMesh(new THREE.PlaneGeometry(mW - 0.04, mH - 0.04), mirrorGlassMat, 0, 0, 0.008, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW - 0.02, mH - 0.02, 0.014), matteBlackSteelMat, 0, 0, -0.004, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(0.028, mH, 0.034), champagneBrassMat, -mW * 0.5, 0, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(0.028, mH, 0.034), champagneBrassMat, mW * 0.5, 0, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW + 0.028, 0.028, 0.034), champagneBrassMat, 0, mH * 0.5, 0, 0, 0, 0, mirG);
    addMesh(new THREE.BoxGeometry(mW + 0.028, 0.028, 0.034), champagneBrassMat, 0, -mH * 0.5, 0, 0, 0, 0, mirG);

    // Woven seagrass basket with rolled cream linen throws beside bedside stool
    const bskX = 1.86, bskZ = -0.82;
    addMesh(new THREE.CylinderGeometry(0.19, 0.16, 0.36, 12), warmOakMat, bskX, 0.26, bskZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.068, 0.068, 0.34, 10), creamPillowMat, bskX - 0.04, 0.40, bskZ - 0.02, 0.14, 0, 0.18, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.064, 0.064, 0.32, 10), paleLilacThrowMat, bskX + 0.06, 0.38, bskZ + 0.03, -0.12, 0, -0.15, hoogaG);

    // Suspended woven rattan/linen pendant lantern above right bedside vignette
    const rCordH = (eaveY - 0.11) - 2.84;
    addMesh(new THREE.CylinderGeometry(0.008, 0.008, rCordH, 6), matteBlackSteelMat, stX, 2.84 + rCordH * 0.5, stZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.CylinderGeometry(0.14, 0.20, 0.24, 14, 1, true), rattanShadeMat, stX, 2.72, stZ, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.052, 8, 6), potLightLensMat, stX, 2.72, stZ, 0, 0, 0, hoogaG);

    // Right interior dark wall framed Scandinavian botanical gallery print (for 360° cohesion)
    const artX = innerW * 0.5 - 0.034;
    addMesh(new THREE.BoxGeometry(0.026, 0.94, 1.24), warmOakMat, artX, 1.88, -1.35, 0, 0, 0, hoogaG);
    addMesh(new THREE.PlaneGeometry(1.16, 0.86), botanicalPrintMat, artX - 0.015, 1.88, -1.35, 0, -Math.PI / 2, 0, hoogaG);
  }

  // ==========================================================================
  // 4. OVERHEAD DOUBLE-SIDED OLD WING MAROON 'LEVEL 1' WAYFINDING SIGN,
  //    PROJECTING '1F' CEILING TAB, CORRIDOR CHARCOAL FLOOR INLAYS
  //    + FLUSH PERIMETER DIRECTORY TOTEM (100% 360° OPEN WALKABLE CORRIDOR!)
  // ==========================================================================
  {
    // Double-sided maroon ceiling hanging sign (y = 15.44m -> 3.16m clear walkable headroom underneath!)
    // Matches real 1 Utama 1F Old Wing layout: 'You are at CENTRE COURT' + multi-line directory + 'Level 1' block
    const signX = -108.0, signZ = 19.60, signY = fy + 3.44;
    const signW = 2.86, signH = 0.56;
    const signG = new THREE.Group();
    signG.position.set(signX, signY, signZ);
    signG.rotation.set(0, Math.PI - 0.14, 0);
    group.add(signG);
    addMesh(
      new THREE.BoxGeometry(signW, signH, 0.10),
      [maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonSignFrontMat, maroonSignBackMat],
      0, 0, 0, 0, 0, 0, signG
    );
    const rodH = (fy + 5.39) - (signY + signH * 0.5); // flush up into real 17.395m structural slab!
    for (const rx of [-signW * 0.38, signW * 0.38]) {
      addMesh(new THREE.CylinderGeometry(0.014, 0.014, rodH, 6), matteBlackSteelMat, rx, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signG);
    }

    // Small projecting '1F' maroon ceiling tab (00:58:25 walkthrough detail, clear of fascia & halo!)
    const tabX = -112.92, tabY = fy + 4.94, tabZ = 20.65;
    const tabW = 0.42, tabH = 0.24;
    addMesh(
      new THREE.BoxGeometry(tabW, tabH, 0.042),
      [maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonHousingMat, floorTabMat, floorTabMat],
      tabX, tabY, tabZ, 0, Math.PI * 0.5, 0
    );
    const tabRodH = (fy + 5.39) - (tabY + tabH * 0.5);
    for (const tz of [-0.12, 0.12]) {
      addMesh(new THREE.CylinderGeometry(0.009, 0.009, tabRodH, 6), matteBlackSteelMat, tabX, tabY + tabH * 0.5 + tabRodH * 0.5, tabZ + tz);
    }

    // Periodic glossy dark-charcoal rectangular porcelain floor accent inlay strips parallel to corridor (vid-04 match)
    const inlayGeo = new THREE.PlaneGeometry(2.20, 0.24);
    for (const iz of [16.55, 20.15]) {
      for (const ix of [-124.2, -119.6, -115.0, -110.4, -105.8, -101.2]) {
        addMesh(inlayGeo, charcoalInlayMat, ix, fy + 0.0255, iz, -Math.PI / 2, 0, 0);
      }
    }

    // Compact 360°-finished '1 UTAMA OLD WING LEVEL 1' directory totem tucked flush against the real
    // iORA / THE FACE SHOP perimeter marble demising pier (x=-102.20, z=21.30 -> ZERO walkway intrusion!)
    const totG = new THREE.Group();
    totG.position.set(-102.20, fy, 21.30);
    totG.rotation.set(0, Math.PI, 0);
    group.add(totG);
    addMesh(
      new THREE.BoxGeometry(0.54, 1.56, 0.14),
      [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, dirTotemMat, matteBlackSteelMat],
      0, 1.06, 0, 0, 0, 0, totG
    );
    for (const sx of [-0.278, 0.278]) {
      addMesh(new THREE.BoxGeometry(0.018, 1.56, 0.148), satinChromeMat, sx, 1.06, 0, 0, 0, 0, totG);
    }
    addMesh(new THREE.BoxGeometry(0.60, 0.28, 0.22), matteBlackSteelMat, 0, 0.14, 0, 0, 0, 0, totG);
    addMesh(new THREE.PlaneGeometry(0.84, 0.44), aoShadowMat, 0, 0.027, 0, -Math.PI / 2, 0, 0, totG);
  }

  // Subtle maroon floor promotional sticker accent near hero column (strictly flush above Reflector)
  addMesh(new THREE.PlaneGeometry(0.40, 0.20), maroonDecalMat, -114.45, fy + 0.026, 19.35, -Math.PI / 2, 0, -0.22);

  // Intern every mesh material on group (including HOOGA 3D extruded channel letters)
  group.traverse((obj) => {
    if (!obj.isMesh) return;
    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(internMaterial);
    } else if (obj.material) {
      obj.material = internMaterial(obj.material);
    }
  });

  return { group };
}
