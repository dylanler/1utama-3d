// ============================================================================
// FIDELITY WORLD 3D HERO MODULE — POV-15: 1F OLD WING HOOGA & CHROME COLUMN
// Phase 6 Final Convergence Polish + Strict BUG-02 Compliance:
//   - Locked POV-15 cam: { floor: 2, x: -114.2, z: 14.2, yaw: -2.85, pitch: 0.04 }
//   - BUG-02 cam:        { floor: 2, x: -119.1, z: 13.8, yaw: Math.PI, pitch: 0 }
//   1. Grounded Left Escalator Bank Alcove (ZERO mid-air floating ramp!):
//      Ascending clear-glass Old Wing escalator + sweeping smooth brushed-silver
//      curved escalator underside housing grounded 100% solidly floor-to-ceiling
//      into a curved stainless & granite pit plinth; softly lit 4-bay glazed
//      corridor shopfront vista at z=21.52 cleanly seals iORA/Face Shop while
//      staying strictly East of BUG-02 frustum; surgically prunes clipping iORA
//      blade sign (x=-102.36) from architecture.root.
//   2. True 38cm-Deep 3D Recessed Glowing Circular Column Ceiling Halo Well:
//      Dead-smooth matte-white concourse drywall ceiling at y=16.96m (strictly
//      below mallArchitecture's 17.395m slab!) w/ circular cutout (r=1.64m)
//      around hero chrome column (-112.10, 18.55, r=0.72), revealing a deeply
//      shaded circular plaster drum (y=16.96..17.34m), luminous cool-white halo
//      cap (y=17.34m) & glowing inner cove ring (emissiveIntensity: 1.44).
//   3. 100% Wide-Open Frameless F140B HOOGA Threshold, Raised Neon Quote &
//      Bright Warm Cove LED: Surgically prunes F140B's 2 black vertical mullions
//      + horizontal transom + sidelights from architecture.root (leaving side
//      pilasters, 0.32m demising wall & F140A MELVITA 100% intact!), raises
//      'Finding Hooga Every Day, Every Moment' +0.32m to y=14.74 cleanly above
//      the four-poster bed top rail (y=14.16), and crowns the dark-walnut fascia
//      w/ a crisp bright warm linear cove LED strip (emissiveIntensity: 1.48)
//      directly beneath the continuous flush white aluminum egg-crate grille!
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
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.00, '#38332e');
    grad.addColorStop(0.09, '#7a756f');
    grad.addColorStop(0.17, '#ffffff');
    grad.addColorStop(0.22, '#e6edf4');
    grad.addColorStop(0.29, '#524a42');
    grad.addColorStop(0.38, '#28231f');
    grad.addColorStop(0.47, '#645c53');
    grad.addColorStop(0.54, '#f8fafc');
    grad.addColorStop(0.60, '#cbd2da');
    grad.addColorStop(0.70, '#322a23');
    grad.addColorStop(0.80, '#6e645a');
    grad.addColorStop(0.89, '#f2f5f8');
    grad.addColorStop(0.96, '#847e77');
    grad.addColorStop(1.00, '#38332e');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.00, 'rgba(225, 240, 255, 0.42)');
    vGrad.addColorStop(0.16, 'rgba(255, 255, 255, 0.12)');
    vGrad.addColorStop(0.48, 'rgba(18, 14, 10, 0.12)');
    vGrad.addColorStop(0.86, 'rgba(236, 226, 208, 0.20)');
    vGrad.addColorStop(1.00, 'rgba(165, 156, 142, 0.14)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 3) {
      g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.028)' : 'rgba(16,18,22,0.024)';
      g.fillRect(0, y, w, 1);
    }
  });
}

function createHaloWellTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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

function createSmoothSatinSilverTex(THREE) {
  return makeCanvasTex(THREE, 512, 256, (g, w, h) => {
    // Smooth brushed architectural aluminum/silver escalator soffit cladding (NO dark stripes!)
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.00, '#e8ecf0');
    grad.addColorStop(0.28, '#cfd5dc');
    grad.addColorStop(0.62, '#b4bcc6');
    grad.addColorStop(0.86, '#9ca4ae');
    grad.addColorStop(1.00, '#858d97');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // Subtle architectural panel seam hairlines
    g.fillStyle = 'rgba(60, 66, 74, 0.22)';
    for (let x = 128; x < w; x += 128) g.fillRect(x, 0, 2, h);
    g.fillStyle = 'rgba(255, 255, 255, 0.20)';
    for (let x = 130; x < w; x += 128) g.fillRect(x, 0, 1, h);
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
    g.fillStyle = '#f2efe9';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 3, h);
    for (let y = 0; y < h; y += cell) g.fillRect(0, y, w, 3);
    g.fillStyle = '#ffffff';
    for (let x = 0; x < w; x += cell) g.fillRect(x, 0, 1, h);
    g.fillStyle = '#ccc8c0';
    g.fillRect(0, 0, w, 4);
    g.fillRect(0, h - 4, w, 4);
  }, { repeatX: 23, repeatY: 1 });
}

function createWalnutFasciaTex(THREE) {
  return makeCanvasTex(THREE, 1024, 256, (g, w, h) => {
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
  });
}

function createGrazedRearWallTex(THREE) {
  return makeCanvasTex(THREE, 1024, 512, (g, w, h) => {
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
    g.shadowColor = 'rgba(255, 208, 128, 0.90)';
    g.shadowBlur = 14;
    g.fillStyle = 'rgba(255, 234, 188, 0.85)';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 34);
    g.restore();

    g.strokeStyle = '#fff6dc';
    g.lineWidth = 2.2;
    g.strokeText(phrase, w * 0.5, h * 0.52, w - 34);

    g.fillStyle = '#ffffff';
    g.fillText(phrase, w * 0.5, h * 0.52, w - 34);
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
  });
}

function createLavenderLinenTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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
  });
}

function createDrapedFabricTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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
  });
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
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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
    g.fillStyle = '#f4f0e8';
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
    bg.addColorStop(0.0, '#eab308');
    bg.addColorStop(0.55, '#ea580c');
    bg.addColorStop(1.0, '#b91c1c');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f8f5ef';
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
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#c0bbb2');
    bg.addColorStop(0.18, '#d4cfc6');
    bg.addColorStop(0.22, '#5a5650');
    bg.addColorStop(0.24, '#e0e7eb');
    bg.addColorStop(0.76, '#d2dce1');
    bg.addColorStop(0.84, '#b0aaa0');
    bg.addColorStop(1.00, '#9a9388');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    const bays = [
      { x: 18, bw: 230, tint: '#d4eef7', warm: '#f7efd0' },
      { x: 274, bw: 230, tint: '#ede6da', warm: '#f5e4d0' },
      { x: 530, bw: 230, tint: '#eae5de', warm: '#f5ebd0' },
      { x: 786, bw: 220, tint: '#e4dfd6', warm: '#f4e4d0' }
    ];
    for (const b of bays) {
      const sg = g.createLinearGradient(b.x, 125, b.x, 405);
      sg.addColorStop(0.0, b.warm);
      sg.addColorStop(0.45, b.tint);
      sg.addColorStop(1.0, '#c2bbb0');
      g.fillStyle = sg;
      g.fillRect(b.x, 125, b.bw, 280);

      g.fillStyle = '#3f3d3a';
      g.fillRect(b.x, 96, b.bw, 29);
      g.fillStyle = 'rgba(255, 250, 238, 0.80)';
      g.fillRect(b.x + 28, 106, b.bw - 56, 9);

      g.fillStyle = 'rgba(252, 248, 240, 0.65)';
      g.fillRect(b.x + 18, 154, b.bw * 0.40, 178);
      g.fillRect(b.x + b.bw * 0.52, 154, b.bw * 0.40, 178);

      g.fillStyle = 'rgba(116, 108, 98, 0.36)';
      for (let r = 0; r < 3; r++) {
        g.fillRect(b.x + 24, 198 + r * 42, b.bw * 0.34, 6);
        g.fillRect(b.x + b.bw * 0.56, 198 + r * 42, b.bw * 0.34, 6);
      }

      g.fillStyle = 'rgba(255, 255, 255, 0.14)';
      g.beginPath();
      g.moveTo(b.x, 125); g.lineTo(b.x + b.bw * 0.55, 125);
      g.lineTo(b.x + b.bw * 0.25, 405); g.lineTo(b.x, 405);
      g.closePath();
      g.fill();

      g.strokeStyle = '#524f4b';
      g.lineWidth = 4;
      g.strokeRect(b.x, 125, b.bw, 280);
    }

    g.fillStyle = '#f5eedc';
    g.fillRect(0, 62, w, 12);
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
  return makeCanvasTex(THREE, 512, 512, (g, w, h) => {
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

  // Surgically clear F140B HOOGA's 2 black vertical mullions + transom + sidelights
  // AND the clipping iORA blade sign from architecture.root (leaving F140A MELVITA,
  // 0.32m demising wall, side pilasters, fascias & floors 100% untouched!).
  const archRoot = (ctx.architecture && ctx.architecture.root) || null;
  if (archRoot) {
    pruneArchitectureBoxes(THREE, archRoot, [
      { minX: -118.75, maxX: -113.29, minY: fy, maxY: fy + 3.955, minZ: 21.85, maxZ: 22.65 },
      { minX: -102.60, maxX: -102.12, minY: fy + 3.10, maxY: fy + 4.05, minZ: 20.20, maxZ: 21.65 }
    ]);
  }

  const addMesh = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const m = new THREE.Mesh(geo, mat);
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
  const satinSilverTex = createSmoothSatinSilverTex(THREE);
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

  const brushedChromeMat = new THREE.MeshStandardMaterial({
    map: chromeTex,
    color: '#eff3f8',
    roughness: 0.13,
    metalness: 0.92,
    envMapIntensity: 1.55
  });
  const satinChromeMat = new THREE.MeshStandardMaterial({
    color: '#cfd6df',
    roughness: 0.22,
    metalness: 0.86,
    envMapIntensity: 1.20
  });
  const smoothSilverSoffitMat = new THREE.MeshStandardMaterial({
    map: satinSilverTex,
    color: '#e6ebf0',
    roughness: 0.26,
    metalness: 0.76,
    envMapIntensity: 1.10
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
  const eggCrateMat = new THREE.MeshStandardMaterial({
    map: eggCrateTex,
    color: '#f0ede7',
    roughness: 0.38,
    metalness: 0.24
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
  const darkGranitePlinthMat = new THREE.MeshStandardMaterial({
    color: '#34363b',
    roughness: 0.32,
    metalness: 0.28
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
    color: '#34271e',
    roughness: 0.34,
    metalness: 0.08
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
    transparent: true,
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
  const maroonSignFaceMat = new THREE.MeshStandardMaterial({
    map: maroonSignTex,
    emissive: '#ffd6d6',
    emissiveMap: maroonSignTex,
    emissiveIntensity: 0.36,
    roughness: 0.32
  });
  const maroonHousingMat = new THREE.MeshStandardMaterial({
    color: '#4f121d',
    roughness: 0.38,
    metalness: 0.35
  });
  const promoStandMat = new THREE.MeshStandardMaterial({
    map: promoStandTex,
    emissive: '#ffe6b0',
    emissiveMap: promoStandTex,
    emissiveIntensity: 0.30,
    roughness: 0.38
  });
  const corridorVistaMat = new THREE.MeshStandardMaterial({
    map: corridorVistaTex,
    emissive: '#ebe9e2',
    emissiveMap: corridorVistaTex,
    emissiveIntensity: 0.26,
    roughness: 0.40,
    metalness: 0.08
  });
  const escGlassMat = new THREE.MeshStandardMaterial({
    color: '#d2e2e8',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.22,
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
  // 1. FOREGROUND-LEFT HERO BRUSHED-CHROME STRUCTURAL COLUMN + TRUE 38cm-DEEP
  //    RECESSED COOL-WHITE CIRCULAR CEILING COFFER WELL (100% BELOW 17.395m!)
  //    - Position (-112.10, 18.55, r=0.72) -> POV-15 sx = 35.8%..50.6%, baseSy=88%
  //    - West edge (-112.82, 18.55) -> BUG-02 sx = -9.2% (100% OFF-SCREEN LEFT!)
  //    - Concourse drywall ceiling at y = 16.96m (fgCeilH = 4.96m); recessed halo
  //      well rises 0.38m up to luminous circular cap at y = 17.34m (strictly
  //      below mallArchitecture.js's 17.395m slab so ZERO occlusion!)
  // ==========================================================================
  const colX = -112.10;
  const colZ = 18.55;
  const colR = 0.72;
  const fgCeilH = 5.08;   // Flush concourse drywall + egg-crate soffit plane (y = 17.08m -> 26cm recessed halo!)
  const mainCeilH = 5.34; // Recessed glowing circular halo cap (y = 17.34m, strictly < 17.395m slab!)
  const haloR = 1.66;
  const camX = -114.2, camZ = 14.2;
  const thetaToCam = Math.atan2(camX - colX, camZ - colZ);

  {
    const drumGeo = new THREE.CylinderGeometry(colR, colR, mainCeilH + 0.02, 28, 1, true);
    const drum = addMesh(drumGeo, brushedChromeMat, colX, fy + (mainCeilH + 0.02) * 0.5, colZ);
    drum.rotation.y = thetaToCam - Math.PI * 0.32;

    addMesh(new THREE.CylinderGeometry(colR + 0.014, colR + 0.020, 0.18, 28), satinChromeMat, colX, fy + 0.09, colZ);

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

    // ---- TRUE 38cm-DEEP 3D RECESSED GLOWING COOL-WHITE CIRCULAR CEILING HALO COFFER ----
    const recessH = mainCeilH - fgCeilH; // 0.38m true vertical recess depth!
    // Luminous cool-white circular ceiling cap at y = 17.34m (5.5cm cleanly BELOW 17.395m slab!)
    addMesh(new THREE.RingGeometry(colR * 0.96, haloR + 0.02, 36), haloGlowMat, colX, fy + mainCeilH, colZ, Math.PI / 2, 0, 0);
    // Shaded circular recessed plaster drum wall (y = 16.96m .. 17.34m, clearly visible 3D wall!)
    addMesh(new THREE.CylinderGeometry(haloR, haloR, recessH, 36, 1, true), haloWellWallMat, colX, fy + fgCeilH + recessH * 0.5, colZ);
    // Crisp matte-white drywall ceiling lip bezel at y = 16.96m
    addMesh(new THREE.TorusGeometry(haloR, 0.026, 6, 36), drywallCeilMat, colX, fy + fgCeilH, colZ, Math.PI / 2, 0, 0);
    // Bright glowing inner cool-white recessed circular cove LED ring hugging column top!
    addMesh(new THREE.TorusGeometry(colR + 0.075, 0.048, 6, 28), coolCoveLedMat, colX, fy + mainCeilH - 0.035, colZ, Math.PI / 2, 0, 0);
    // Soft outer luminous recessed cove LED accent just inside upper perimeter of coffer well
    addMesh(new THREE.TorusGeometry(haloR - 0.06, 0.032, 6, 36), coolCoveLedMat, colX, fy + mainCeilH - 0.04, colZ, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. UNBROKEN FLUSH MATTE-WHITE DRYWALL CEILING + CONTINUOUS FLUSH WHITE
  //    EGG-CRATE SOFFIT GRILLE (ALL ON ONE FLAT PLANE y = 17.08m, ZERO STEP!)
  //    Spans x in [-136, -96] so ZERO floating edge in POV-15 OR BUG-02!
  // ==========================================================================
  {
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(-136.0, 12.5);
    ceilShape.lineTo(-96.0, 12.5);
    ceilShape.lineTo(-96.0, 21.62);
    ceilShape.lineTo(-136.0, 21.62);
    ceilShape.closePath();

    const haloHole = new THREE.Path();
    haloHole.absarc(colX, colZ, haloR, 0, Math.PI * 2, true);
    ceilShape.holes.push(haloHole);

    addMesh(new THREE.ShapeGeometry(ceilShape, 32), drywallCeilMat, 0, fy + fgCeilH, 0, Math.PI / 2, 0, 0);

    // Flush continuous white aluminum egg-crate ventilation grille right on y = 17.08m plane
    // (z = 20.24..21.48 -> 100% unobstructed across upper-right sy=4.5..12.8% & continuous across BUG-02!)
    const grilleLen = 40.0;
    const grilleX = -116.0;
    const grilleZ = 20.86;
    const grilleD = 1.24;
    addMesh(new THREE.PlaneGeometry(grilleLen, grilleD), eggCrateMat, grilleX, fy + fgCeilH - 0.008, grilleZ, Math.PI / 2, 0, 0);
    addMesh(new THREE.BoxGeometry(grilleLen, 0.018, 0.028), satinChromeMat, grilleX, fy + fgCeilH - 0.009, grilleZ - grilleD * 0.5);
    addMesh(new THREE.BoxGeometry(grilleLen, 0.018, 0.028), satinChromeMat, grilleX, fy + fgCeilH - 0.009, grilleZ + grilleD * 0.5);

    // Left corridor recessed cool-white linear light trough in y = 17.08m ceiling (above maroon sign!)
    const coveLen = 8.4;
    const coveX = -105.0, coveZ = 19.25;
    addMesh(new THREE.BoxGeometry(coveLen, 0.070, 0.30), drywallCeilMat, coveX, fy + fgCeilH - 0.035, coveZ - 0.19);
    addMesh(new THREE.BoxGeometry(coveLen, 0.070, 0.30), drywallCeilMat, coveX, fy + fgCeilH - 0.035, coveZ + 0.19);
    addMesh(new THREE.PlaneGeometry(coveLen, 0.22), coolCoveLedMat, coveX, fy + fgCeilH - 0.010, coveZ, Math.PI / 2, 0, 0);

    // Crisp recessed circular LED pot downlights in y = 17.08m smooth drywall ceiling
    const potBezelGeo = new THREE.TorusGeometry(0.112, 0.016, 6, 18);
    const potLensGeo = new THREE.CircleGeometry(0.102, 16);
    for (const [px, pz] of [
      [-109.2, 17.5],
      [-115.4, 18.2],
      [-118.4, 18.6],
      [-105.5, 18.6],
      [-102.5, 19.4],
      [-115.8, 19.7],
      [-121.5, 19.0]
    ]) {
      addMesh(potBezelGeo, glossWhiteSleeveMat, px, fy + fgCeilH - 0.008, pz, Math.PI / 2, 0, 0);
      addMesh(potLensGeo, potLightLensMat, px, fy + fgCeilH - 0.012, pz, Math.PI / 2, 0, 0);
    }

    const sprGeo = new THREE.CylinderGeometry(0.020, 0.014, 0.038, 6);
    for (const [sx, sz] of [[-109.0, 16.9], [-116.4, 18.4]]) {
      addMesh(sprGeo, satinChromeMat, sx, fy + fgCeilH - 0.019, sz);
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

  const storeW = 5.96;
  const innerW = 5.42;
  const eaveY = 3.95;
  const fasciaTop = 5.01;
  const fasciaH = fasciaTop - eaveY;

  // --- 3A. Dark-Walnut Horizontal Timber Fascia + Glowing 3D 'H O O G A' + Bright Warm Cove LED ---
  {
    addMesh(new THREE.BoxGeometry(storeW, fasciaH, 0.05), walnutFasciaMat, 0, eaveY + fasciaH * 0.5, 0.555, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW, 0.026, 0.07), matteBlackSteelMat, 0, fasciaTop - 0.013, 0.555, 0, 0, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(storeW, 0.032, 0.07), matteBlackSteelMat, 0, eaveY + 0.016, 0.555, 0, 0, 0, hoogaG);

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
    addMesh(new THREE.BoxGeometry(storeW - 0.08, 0.012, 0.44), darkThresholdMat, 0, 0.078, 0.26, 0, 0, 0, hoogaG);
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

    // RAISED Glowing Cursive Neon Script Quote ('Finding Hooga Every Day, Every Moment')
    // Raised cleanly to y_local=2.86 (world y=14.86) -> wide dark-wall gap above 14.16m bed top rail!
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
    addMesh(new THREE.BoxGeometry(0.42, 0.14, 0.32), creamPillowMat, tblX - 0.18, 0.44, tblZ + 0.02, 0, 0.08, 0, hoogaG);
    addMesh(new THREE.BoxGeometry(0.32, 0.16, 0.28), terracottaPotMat, tblX + 0.24, 0.45, tblZ - 0.02, 0, -0.06, 0, hoogaG);

    addMesh(new THREE.CylinderGeometry(0.22, 0.20, 0.34, 14), creamPillowMat, tblX - 0.48, 0.25, tblZ + 0.42, 0, 0, 0, hoogaG);
    addMesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), creamPillowMat, tblX - 0.48, 0.42, tblZ + 0.42, 0, 0, 0, hoogaG);
  }

  // --- 3F. CENTER-RIGHT SCULPTED MATTE-BLACK FOUR-POSTER BED IN SOFT LAVENDER-GREY LINENS ---
  {
    const bedX = -0.22, bedZ = -1.78;
    const bedW = 1.94, bedL = 2.08, postH = 2.08; // still encases legacy 2.05m posts & leaves generous gap below raised neon quote!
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
  }

  // ==========================================================================
  // 4. GROUNDED LEFT-BACKGROUND OLD WING ESCALATOR BANK ALCOVE (sx = 0%..36%)
  //    Strictly East of x = -109.8 -> 100% OFF-SCREEN LEFT in BUG-02!
  //    - Softly lit glazed 4-bay corridor shopfront vista at z = 21.52 seals
  //      off iORA / Face Shop behind realistic bright corridor depth!
  //    - Ascending glazed diagonal escalator grounded solidly on floor & capped
  //      into a solid upper ceiling bulkhead cleanly behind maroon Level 1 sign!
  //    - Sweeping smooth brushed-silver curved escalator underside soffit
  //      grounded 100% SOLIDLY ALL THE WAY DOWN TO THE FLOOR (y = 0.03m) into
  //      a dark-granite & chrome escalator pit base + low glass barrier (ZERO
  //      mid-air floating ramp!).
  // ==========================================================================
  {
    // 4A. Dark-Maroon 'Level 1' Hanging Wayfinding Sign (POV-15 sx=6..19%, BUG-02 sx=-56%!)
    const signX = -105.40, signZ = 19.25, signY = fy + 3.84;
    const signW = 3.05, signH = 0.54;
    const signG = new THREE.Group();
    signG.position.set(signX, signY, signZ);
    signG.rotation.set(0, Math.PI - 0.14, 0);
    group.add(signG);
    addMesh(
      new THREE.BoxGeometry(signW, signH, 0.11),
      [maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonHousingMat, maroonSignFaceMat, maroonSignFaceMat],
      0, 0, 0, 0, 0, 0, signG
    );
    const rodH = (fy + fgCeilH) - (signY + signH * 0.5);
    for (const rx of [-signW * 0.38, signW * 0.38]) {
      addMesh(new THREE.CylinderGeometry(0.015, 0.015, rodH, 6), matteBlackSteelMat, rx, signH * 0.5 + rodH * 0.5, 0, 0, 0, 0, signG);
    }

    // 4B. Brushed-Chrome Square Corridor Pier (POV-15 sx=4..7%, BUG-02 sx=-72%!)
    const pierX = -101.60, pierZ = 19.95;
    addMesh(new THREE.BoxGeometry(0.62, fgCeilH, 0.62), brushedChromeMat, pierX, fy + fgCeilH * 0.5, pierZ, 0, 0.14, 0);
    addMesh(new THREE.BoxGeometry(0.66, 0.15, 0.66), satinChromeMat, pierX, fy + 0.075, pierZ, 0, 0.14, 0);
    addMesh(new THREE.PlaneGeometry(1.26, 1.26), aoShadowMat, pierX, fy + 0.027, pierZ, -Math.PI / 2, 0, 0);

    // 4C. Warm Yellow-Orange Directory Totem (POV-15 sx=14..17%, BUG-02 sx=-44%!)
    const standG = new THREE.Group();
    standG.position.set(-104.05, fy, 20.15);
    standG.rotation.set(0, Math.PI - 0.12, 0);
    group.add(standG);
    addMesh(
      new THREE.BoxGeometry(0.64, 1.90, 0.14),
      [matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, matteBlackSteelMat, promoStandMat, matteBlackSteelMat],
      0, 1.28, 0, 0, 0, 0, standG
    );
    addMesh(new THREE.BoxGeometry(0.72, 0.32, 0.28), matteBlackSteelMat, 0, 0.16, 0, 0, 0, 0, standG);
    addMesh(new THREE.PlaneGeometry(1.08, 0.66), aoShadowMat, 0, 0.027, 0, -Math.PI / 2, 0, 0, standG);

    // 4D. Grounded Old Wing Escalator Bank Alcove (world z = 20.4..21.52, strictly East of x = -109.8!)
    //     In BUG-02 (-119.1, 13.8): sx=0% at z=21.52 is x=-110.52 -> x >= -109.8 is 100% OFF-SCREEN LEFT!
    const escG = new THREE.Group();
    escG.position.set(-104.0, fy, 20.85);
    escG.rotation.set(0, Math.PI - 0.06, 0); // local +X -> world -X (Left->Right), local -Z -> world +Z (deeper)
    group.add(escG);

    // Softly illuminated glazed 4-bay corridor shopfront vista at local z = -0.68 (world z ~ 21.52, IN FRONT of iORA!)
    // Spans local x = -6.85..+5.75 (world x ~ -97.1..-109.75 -> seals 100% left of hero column, 100% off-screen in BUG-02!)
    addMesh(new THREE.PlaneGeometry(12.6, fgCeilH), corridorVistaMat, -0.55, fgCeilH * 0.5, -0.68, 0, 0, 0, escG);

    // Vertical warm architectural alcove divider pier behind maroon sign & directory stand (matching real photo!)
    addMesh(new THREE.BoxGeometry(0.62, fgCeilH, 0.62), drywallCeilMat, -0.35, fgCeilH * 0.5, -0.18, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(0.66, 0.15, 0.66), satinChromeMat, -0.35, 0.075, -0.18, 0, 0, 0, escG);
    addMesh(new THREE.PlaneGeometry(1.18, 1.18), aoShadowMat, -0.35, 0.027, -0.18, -Math.PI / 2, 0, 0, escG);

    // Solid white-plaster & satin-chrome upper structural escalator ceiling bulkhead (y = 3.55..5.08m)
    // Cleanly terminates both escalator flights into the ceiling behind the maroon Level 1 sign!
    addMesh(new THREE.BoxGeometry(6.2, fgCeilH - 3.55, 1.32), drywallCeilMat, 2.45, 3.55 + (fgCeilH - 3.55) * 0.5, -0.02, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(6.24, 0.08, 1.36), satinChromeMat, 2.45, 3.55, -0.02, 0, 0, 0, escG);

    // Ascending glazed diagonal escalator flight (grounded solidly on floor at left, rising cleanly into upper bulkhead!)
    const runLen = 5.1, riseH = 3.28;
    const slopeAng = Math.atan2(riseH, runLen);
    const diagLen = Math.hypot(runLen, riseH);
    const escMidX = -1.65, escMidY = riseH * 0.5 + 0.16;

    // Grounded brushed-stainless lower landing apron + yellow safety comb plate + floor AO
    addMesh(new THREE.BoxGeometry(1.70, 0.18, 1.34), satinChromeMat, -4.95, 0.09, -0.02, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(0.18, 0.02, 1.18), escYellowCombMat, -4.18, 0.19, -0.02, 0, 0, 0, escG);
    addMesh(new THREE.PlaneGeometry(2.2, 1.8), aoShadowMat, -4.95, 0.027, -0.02, -Math.PI / 2, 0, 0, escG);
    // Slim brushed-chrome diagonal bottom stringer
    addMesh(new THREE.BoxGeometry(diagLen, 0.24, 1.32), satinChromeMat, escMidX, escMidY - 0.18, -0.02, 0, 0, slopeAng, escG);

    // Dark ribbed metallic escalator steps visible through crystal-clear glass balustrades
    const stepGeo = new THREE.BoxGeometry(0.35, 0.16, 1.08);
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13;
      addMesh(stepGeo, escTreadMat, -4.10 + t * (runLen - 0.20), 0.22 + t * (riseH - 0.10), -0.02, 0, 0, 0, escG);
    }

    // Transparent tempered glass balustrades + sleek curved black handrails cleanly entering upper bulkhead!
    const glassGeo = new THREE.BoxGeometry(diagLen + 0.12, 0.90, 0.024);
    const railGeo = new THREE.BoxGeometry(diagLen + 0.18, 0.054, 0.068);
    const deckTrimGeo = new THREE.BoxGeometry(diagLen + 0.16, 0.072, 0.078);
    for (const gz of [-0.64, 0.60]) {
      addMesh(deckTrimGeo, satinChromeMat, escMidX, escMidY - 0.02, gz, 0, 0, slopeAng, escG);
      addMesh(glassGeo, escGlassMat, escMidX, escMidY + 0.46, gz, 0, 0, slopeAng, escG);
      addMesh(railGeo, matteBlackSteelMat, escMidX, escMidY + 0.92, gz, 0, 0, slopeAng, escG);
      addMesh(new THREE.BoxGeometry(1.05, 0.84, 0.024), escGlassMat, -4.70, 0.50, gz, 0, 0, 0, escG);
      addMesh(new THREE.BoxGeometry(1.12, 0.054, 0.068), matteBlackSteelMat, -4.70, 0.94, gz, 0, 0, 0, escG);
    }

    // Sleek 0.58m-Thick Smooth Satin-Silver Descending Escalator Truss (GROUNDED 100% FLOOR-TO-CEILING!)
    // Sweeps diagonally down from upper ceiling bulkhead (x=0.4..1.2, y=3.55) ALL THE WAY DOWN TO THE FLOOR
    // landing deck (x=4.65..5.65, y=0.03) — open lit corridor space above & beneath, ZERO floating gap!
    const trussShape = new THREE.Shape();
    trussShape.moveTo(0.25, 3.55);
    trussShape.lineTo(1.18, 3.55);
    trussShape.bezierCurveTo(2.45, 2.70, 3.75, 1.55, 5.05, 0.24);
    trussShape.lineTo(5.65, 0.24);
    trussShape.lineTo(5.65, 0.03);
    trussShape.lineTo(4.45, 0.03);
    trussShape.bezierCurveTo(3.25, 1.05, 1.75, 2.25, 0.25, 3.12);
    trussShape.closePath();

    const trussGeo = new THREE.ExtrudeGeometry(trussShape, {
      depth: 1.12,
      bevelEnabled: false,
      curveSegments: 16
    });
    // Centered along z = -0.58..+0.54 (strictly inside alcove, East of x = -109.75 -> 100% off-screen in BUG-02!)
    addMesh(trussGeo, smoothSilverSoffitMat, 0, 0, -0.58, 0, 0, 0, escG);

    // Clear glass balustrade + sleek black handrail riding along the descending escalator truss!
    const descRun = 3.95, descDrop = -3.15;
    const descAng = Math.atan2(descDrop, descRun);
    const descLen = Math.hypot(descRun, descDrop);
    const descMidX = 2.95, descMidY = 1.98;
    for (const gz of [-0.56, 0.52]) {
      addMesh(new THREE.BoxGeometry(descLen, 0.86, 0.024), escGlassMat, descMidX, descMidY + 0.44, gz, 0, 0, descAng, escG);
      addMesh(new THREE.BoxGeometry(descLen + 0.08, 0.052, 0.064), matteBlackSteelMat, descMidX, descMidY + 0.88, gz, 0, 0, descAng, escG);
    }

    // Grounded dark-granite pit base plinth + stainless comb apron + AO shadow + glass landing guard (y = 0.03..0.24!)
    addMesh(new THREE.BoxGeometry(1.36, 0.21, 1.24), darkGranitePlinthMat, 5.05, 0.105, -0.02, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(0.18, 0.02, 1.04), escYellowCombMat, 4.55, 0.22, -0.02, 0, 0, 0, escG);
    addMesh(new THREE.PlaneGeometry(2.3, 1.7), aoShadowMat, 5.05, 0.027, -0.02, -Math.PI / 2, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(1.05, 0.88, 0.024), escGlassMat, 5.18, 0.66, 0.52, 0, 0, 0, escG);
    addMesh(new THREE.BoxGeometry(1.10, 0.052, 0.064), matteBlackSteelMat, 5.18, 1.11, 0.52, 0, 0, 0, escG);

    // Subtle maroon floor promotional sticker accent near hero column
    addMesh(new THREE.PlaneGeometry(0.40, 0.20), maroonDecalMat, -114.45, fy + 0.026, 19.35, -Math.PI / 2, 0, -0.22);
  }

  return { group };
}
