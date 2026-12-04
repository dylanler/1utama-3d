// ============================================================================
// POV-19 HERO SCENE MODULE — LG PROMENADE PLANTER-LINED CONNECTOR & ESCALATORS
// Photo-matched against 2025 1 Utama 4K Walkthrough POV-19 (turn_428_06007s.jpg)
// Locked camera: { floor: 0, x: -29.0, z: 0.3, yaw: -1.5708, pitch: 0.0 }
// Phase 4 AAA Convergence Polish:
//  1. Dense curved multi-layered dark-green 3D tropical broadleaf clusters
//     (672 arched veined blades + deep inner shade core) completely enveloping
//     legacy flat cards cleanly inside matte-grey coping & stainless handrails
//  2. Crisp unclipped blue HP fascia & uncropped glowing OmniBook showcase
//  3. High-contrast recessed slate-metallic 'vivo' fascia w/ selective white
//     emissiveMap so 'vivo' pops sharply + uncropped V50/X200 showroom
//  4. Recessed dark-bronze glass dining storefront for '36 YITING' w/ delicate
//     upper gilded diamond lattice + real 3D glowing silk lanterns & dining depth
//  5. Truly hollow brushed-stainless recycling bin w/ recessed dark chute + AO
//  6. Clear +0.5m air separation between hanging 'PROMENADE LG' sign & escalator
//     lip + visible 3-step left side rise + warm satin porcelain floor bounce
// ============================================================================

function makeCanvasTexture(THREE, w, h, drawFn, opts = {}) {
  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([235, 230, 220, 255]), 1, 1);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  if (opts.repeatX || opts.repeatY) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(opts.repeatX || 1, opts.repeatY || 1);
  }
  tex.needsUpdate = true;
  return tex;
}

// Sculpted 3D upward-arching curved tropical broadleaf geometry (8 tris/leaf, zero spheres/cards!)
function createArchedBroadleafGeo(THREE, len = 0.34, maxW = 0.13, riseH = 0.24, tipDrop = 0.08) {
  const segs = 4;
  const widths = [0.06, 0.72, 1.0, 0.64, 0.04];
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = t * len;
    // Rises gracefully from trough mulch bed then arches outward and droops softly at the pointed tip
    const y = Math.sin(t * Math.PI * 0.76) * riseH - Math.pow(t, 2.4) * tipDrop;
    const hw = maxW * 0.5 * widths[i];
    const cupY = 0.014 * Math.sin(t * Math.PI);

    positions.push(-hw, y + cupY, z);
    uvs.push(0, 1 - t);

    positions.push(hw, y + cupY, z);
    uvs.push(1, 1 - t);

    if (i < segs) {
      const r0 = i * 2;
      const r1 = (i + 1) * 2;
      indices.push(r0, r1, r0 + 1);
      indices.push(r0 + 1, r1, r1 + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ============================================================================
// PROCEDURAL CANVAS2D TEXTURE PAINTERS (512x512 - 1024x512)
// ============================================================================

function makeWarmPorcelainFloorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 1024, (c, w, h) => {
    // Crisp darker warm-taupe stone grout lines for sharp running-bond tile definition!
    c.fillStyle = '#a29278';
    c.fillRect(0, 0, w, h);

    const rows = 16;
    const cols = 6;
    const rh = h / rows;
    const cw = w / cols;
    // Deepened warm honey-cream porcelain palette (#e3d7be calibrated <= 0.85 albedo, zero whiteout!)
    const palette = ['#e3d7be', '#ded1b6', '#e6dbc4', '#d9cbb0', '#e4d8bf', '#dfd2b8'];

    for (let r = 0; r < rows; r++) {
      const xShift = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tx = col * cw + xShift;
        const ty = r * rh;
        const idx = Math.abs((r * 7 + col * 13) % palette.length);
        const grad = c.createLinearGradient(tx, ty, tx + cw, ty + rh);
        grad.addColorStop(0, palette[idx]);
        grad.addColorStop(1, palette[(idx + 2) % palette.length]);
        c.fillStyle = grad;
        c.fillRect(tx + 3, ty + 3, cw - 6, rh - 6);

        // Delicate satin bevel highlight & micro-recessed tile edge shadow
        c.fillStyle = 'rgba(255, 250, 238, 0.30)';
        c.fillRect(tx + 3, ty + 3, cw - 6, 2);
        c.fillStyle = 'rgba(130, 114, 90, 0.24)';
        c.fillRect(tx + 3, ty + rh - 5, cw - 6, 2);
      }
    }

    // Subtle organic porcelain satin stone variation (zero noise)
    for (let i = 0; i < 900; i++) {
      const px = (i * 397) % w;
      const py = (i * 751) % h;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,248,234,0.12)' : 'rgba(148,132,108,0.12)';
      c.fillRect(px, py, 3, 2);
    }
  }, { repeatX: 4.6, repeatY: 2.8 });
}

function makePlanterConcreteTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#969899');
    g.addColorStop(0.16, '#8b8e90');
    g.addColorStop(0.84, '#7c7f82');
    g.addColorStop(1, '#636669');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 1200; i++) {
      const x = (i * 193) % w;
      const y = (i * 317) % h;
      const r = 1 + (i % 3);
      c.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(28,30,34,0.045)';
      c.fillRect(x, y, r * 3, r);
    }

    for (const gx of [128, 256, 384]) {
      c.fillStyle = 'rgba(40, 43, 47, 0.36)';
      c.fillRect(gx, 0, 2, h);
      c.fillStyle = 'rgba(225, 228, 232, 0.16)';
      c.fillRect(gx + 2, 0, 1, h);
    }
    const topSh = c.createLinearGradient(0, 0, 0, 42);
    topSh.addColorStop(0, 'rgba(20, 22, 26, 0.32)');
    topSh.addColorStop(1, 'rgba(20, 22, 26, 0.0)');
    c.fillStyle = topSh;
    c.fillRect(0, 0, w, 42);
  }, { repeatX: 2, repeatY: 1 });
}

function makeMulchTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#1d1610';
    c.fillRect(0, 0, w, h);
    const tones = ['#2c2117', '#16100b', '#3a2b1d', '#241b12', '#443323', '#120d09'];
    for (let i = 0; i < 1600; i++) {
      const x = (i * 227) % w;
      const y = (i * 419) % h;
      const bw = 6 + (i % 15);
      const bh = 3 + ((i * 3) % 7);
      c.save();
      c.translate(x, y);
      c.rotate(((i * 37) % 314) / 100);
      c.fillStyle = tones[i % tones.length];
      c.fillRect(-bw * 0.5, -bh * 0.5, bw, bh);
      c.restore();
    }
  }, { repeatX: 4, repeatY: 1 });
}

function makeTropicalLeafTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    // Pointed tropical broadleaf silhouette (glossy philodendron/aglaonema blade)
    c.save();
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.99);
    c.bezierCurveTo(w * 0.16, h * 0.80, w * 0.05, h * 0.44, w * 0.26, h * 0.14);
    c.quadraticCurveTo(w * 0.43, h * 0.02, w * 0.50, h * 0.005);
    c.quadraticCurveTo(w * 0.57, h * 0.02, w * 0.74, h * 0.14);
    c.bezierCurveTo(w * 0.95, h * 0.44, w * 0.84, h * 0.80, w * 0.5, h * 0.99);
    c.closePath();

    const bladeGrad = c.createLinearGradient(0, h, 0, 0);
    bladeGrad.addColorStop(0, '#7ca176');
    bladeGrad.addColorStop(0.35, '#bdd6b4');
    bladeGrad.addColorStop(0.75, '#e8f5df');
    bladeGrad.addColorStop(1, '#cde6bc');
    c.fillStyle = bladeGrad;
    c.fill();
    c.clip();

    const foldGrad = c.createLinearGradient(0, 0, w, 0);
    foldGrad.addColorStop(0, 'rgba(0, 22, 6, 0.24)');
    foldGrad.addColorStop(0.47, 'rgba(255, 255, 255, 0.14)');
    foldGrad.addColorStop(0.52, 'rgba(0, 22, 6, 0.18)');
    foldGrad.addColorStop(1, 'rgba(255, 255, 255, 0.06)');
    c.fillStyle = foldGrad;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = 'rgba(235, 252, 220, 0.76)';
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.99);
    c.lineTo(w * 0.5, h * 0.05);
    c.stroke();

    c.strokeStyle = 'rgba(225, 245, 208, 0.42)';
    c.lineWidth = 3;
    for (let v = 0; v < 9; v++) {
      const vy = h * (0.86 - v * 0.088);
      const span = w * (0.28 + Math.sin((v / 8) * Math.PI) * 0.16);
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(w * 0.5, vy);
        c.quadraticCurveTo(w * 0.5 + s * span * 0.55, vy - 18, w * 0.5 + s * span, vy - 54);
        c.stroke();
      }
    }
    c.restore();
  });
}

function makeRecycleDecalTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    const padX = 56;
    const padY = 20;
    const bw = w - padX * 2;
    const bh = h - padY * 2;

    c.beginPath();
    c.roundRect(padX, padY, bw, bh, 24);
    const bgG = c.createLinearGradient(0, padY, 0, padY + bh);
    bgG.addColorStop(0, '#5fb035');
    bgG.addColorStop(0.55, '#4b9628');
    bgG.addColorStop(1, '#397a1d');
    c.fillStyle = bgG;
    c.fill();

    c.strokeStyle = 'rgba(255, 255, 255, 0.86)';
    c.lineWidth = 5;
    c.beginPath();
    c.roundRect(padX + 12, padY + 12, bw - 24, bh - 24, 16);
    c.stroke();

    c.fillStyle = '#ffffff';
    c.beginPath();
    c.roundRect(padX + 26, padY + 26, bw - 52, 74, 10);
    c.fill();

    c.fillStyle = '#2a6816';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 34px "Montserrat", "Inter", sans-serif';
    c.fillText('RECYCLE', w * 0.5, padY + 52);
    c.font = '700 17px "Inter", sans-serif';
    c.fillStyle = '#3b7e21';
    c.fillText('KITAR SEMULA', w * 0.5, padY + 82);

    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.fillRect(w * 0.5 - 104, padY + 132, 24, 42);
    c.fillRect(w * 0.5 - 97, padY + 118, 10, 14);
    c.fillRect(w * 0.5 - 14, padY + 128, 28, 46);
    c.fillRect(w * 0.5 + 78, padY + 122, 30, 52);
    c.fillStyle = '#4b9628';
    c.fillRect(w * 0.5 + 83, padY + 134, 20, 4);
    c.fillRect(w * 0.5 + 83, padY + 146, 20, 4);
    c.fillRect(w * 0.5 + 83, padY + 158, 14, 4);

    // Bold crisp white 3-arrow chasing Mobius recycling triangle
    const cx = w * 0.5;
    const cy = padY + 320;
    const R = 86;
    c.save();
    c.translate(cx, cy);
    for (let k = 0; k < 3; k++) {
      c.save();
      c.rotate((k * Math.PI * 2) / 3);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(-48, -R + 12);
      c.lineTo(18, -R + 12);
      c.lineTo(18, -R - 10);
      c.lineTo(54, -R + 24);
      c.lineTo(18, -R + 58);
      c.lineTo(18, -R + 36);
      c.lineTo(-34, -R + 36);
      c.closePath();
      c.fill();
      c.restore();
    }
    c.restore();

    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.font = '700 18px "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('PAPER  •  PLASTIC  •  CANS', w * 0.5, padY + bh - 34);
  });
}

function makeRadialAoTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.22, w * 0.5, h * 0.5, w * 0.48);
    g.addColorStop(0, 'rgba(12, 10, 8, 0.82)');
    g.addColorStop(0.45, 'rgba(16, 13, 10, 0.46)');
    g.addColorStop(0.78, 'rgba(20, 17, 13, 0.14)');
    g.addColorStop(1, 'rgba(20, 17, 13, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeLinearAoTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(14, 12, 10, 0.0)');
    g.addColorStop(0.32, 'rgba(14, 12, 10, 0.34)');
    g.addColorStop(0.5, 'rgba(12, 10, 8, 0.62)');
    g.addColorStop(0.68, 'rgba(14, 12, 10, 0.34)');
    g.addColorStop(1, 'rgba(14, 12, 10, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeFloorSheenTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    // Dual warm specular reflection ribbons reflecting the overhead left & right LED coves!
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, 'rgba(255, 244, 212, 0.0)');
    g.addColorStop(0.18, 'rgba(255, 246, 218, 0.34)');
    g.addColorStop(0.34, 'rgba(255, 248, 224, 0.22)');
    g.addColorStop(0.50, 'rgba(255, 249, 228, 0.30)');
    g.addColorStop(0.66, 'rgba(255, 248, 224, 0.22)');
    g.addColorStop(0.82, 'rgba(255, 246, 218, 0.34)');
    g.addColorStop(1.0, 'rgba(255, 244, 212, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}

function makeCeilingPlasterTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#f0e7d4');
    g.addColorStop(0.11, '#e6ddcb');
    g.addColorStop(0.28, '#dbd3c3');
    g.addColorStop(0.50, '#d5cdbd');
    g.addColorStop(0.72, '#dbd3c3');
    g.addColorStop(0.89, '#e6ddcb');
    g.addColorStop(1.0, '#f0e7d4');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    for (const sx of [128, 384]) {
      c.fillStyle = '#b4aea2';
      c.beginPath();
      c.arc(sx, h * 0.5, 4.2, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#7e7970';
      c.beginPath();
      c.arc(sx, h * 0.5, 2.0, 0, Math.PI * 2);
      c.fill();
    }
  }, { repeatX: 2, repeatY: 1 });
}

function makeHpFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    // Clean uninterrupted HP cyan-blue architectural fascia (ZERO overlapping 'ENC' glitch!)
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#006ca8');
    bg.addColorStop(0.45, '#0096d6');
    bg.addColorStop(1, '#0075b4');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const sheen = c.createLinearGradient(0, 0, 0, h * 0.52);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    c.fillStyle = sheen;
    c.fillRect(0, 0, w, h * 0.52);

    // Crisp satin-white bottom reveal trim
    c.fillStyle = '#d8eefb';
    c.fillRect(0, h - 9, w, 9);

    // West half logo (off-left in POV-19, clean for free-roam!)
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(165, h * 0.5, 56, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#0096d6';
    c.font = 'italic 900 62px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('hp', 163, h * 0.5 + 3);

    // East visible POV-19 portal slice (u=0.58..0.98 -> sx=0..19%): clean generous margin around badge & title!
    const bx = 668;
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(bx, h * 0.5, 56, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#0096d6';
    c.font = 'italic 900 62px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('hp', bx - 2, h * 0.5 + 3);

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '800 42px "Montserrat", "Inter", sans-serif';
    c.fillText('HP STORE', 744, h * 0.42);
    c.fillStyle = '#d4f1ff';
    c.font = '700 20px "Inter", sans-serif';
    c.fillText('EXPERIENCE  •  AI PC', 744, h * 0.70);
  });
}

function makeHpBackwallTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f4f8fc');
    bg.addColorStop(0.65, '#e8f0f8');
    bg.addColorStop(1, '#dce6f2');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Signature blue HP step-and-repeat brand roundel wall across upper frieze
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 10; col++) {
        const rx = 52 + col * 100 + (row % 2) * 50;
        const ry = 42 + row * 64;
        c.fillStyle = '#0088cc';
        c.beginPath();
        c.arc(rx, ry, 20, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffffff';
        c.font = 'italic 900 20px "Montserrat", "Inter", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('hp', rx - 1, ry + 1);
      }
    }

    // Two dark-navy glowing HP campaign panels; right panel centered in visible POV-19 window (u=0.72..0.99)!
    const panels = [
      { sx: 44, sw: 620, title: 'HP OmniBook', sub: 'NEXT-GEN AI PERFORMANCE' },
      { sx: 718, sw: 286, title: 'OmniBook', sub: 'AI PC SERIES' }
    ];
    for (const p of panels) {
      const sy = 144;
      const sh = 216;
      const screenG = c.createLinearGradient(p.sx, sy, p.sx + p.sw, sy + sh);
      screenG.addColorStop(0, '#0f172a');
      screenG.addColorStop(0.5, '#1e2b58');
      screenG.addColorStop(1, '#0c1b3a');
      c.fillStyle = screenG;
      c.fillRect(p.sx, sy, p.sw, sh);
      c.strokeStyle = '#38bdf8';
      c.lineWidth = 3.5;
      c.strokeRect(p.sx, sy, p.sw, sh);

      const aura = c.createRadialGradient(p.sx + p.sw * 0.68, sy + sh * 0.52, 10, p.sx + p.sw * 0.68, sy + sh * 0.52, p.sw * 0.42);
      aura.addColorStop(0, 'rgba(96, 165, 250, 0.65)');
      aura.addColorStop(0.55, 'rgba(59, 130, 246, 0.24)');
      aura.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
      c.fillStyle = aura;
      c.fillRect(p.sx, sy, p.sw, sh);

      // Tilted glowing aluminum HP laptop illustration inside screen
      c.save();
      c.translate(p.sx + p.sw * 0.70, sy + sh * 0.52);
      c.rotate(-0.14);
      const lw = p.sw * 0.36;
      const lh = sh * 0.42;
      c.fillStyle = '#e2e8f0';
      c.fillRect(-lw * 0.55, -lh * 0.6, lw, lh);
      const lapG = c.createLinearGradient(-lw * 0.5, -lh * 0.55, lw * 0.4, lh * 0.4);
      lapG.addColorStop(0, '#38bdf8');
      lapG.addColorStop(0.5, '#6366f1');
      lapG.addColorStop(1, '#1d4ed8');
      c.fillStyle = lapG;
      c.fillRect(-lw * 0.50, -lh * 0.52, lw * 0.9, lh * 0.84);
      c.fillStyle = '#cbd5e1';
      c.beginPath();
      c.moveTo(-lw * 0.55, lh * 0.4);
      c.lineTo(lw * 0.45, lh * 0.4);
      c.lineTo(lw * 0.68, lh * 0.64);
      c.lineTo(-lw * 0.36, lh * 0.64);
      c.closePath();
      c.fill();
      c.restore();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(p.sx + 48, sy + 58, 20, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1d4ed8';
      c.font = 'italic 900 22px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('hp', p.sx + 47, sy + 60);

      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.font = '800 22px "Montserrat", "Inter", sans-serif';
      c.fillText(p.title, p.sx + 24, sy + 122);
      c.fillStyle = '#93c5fd';
      c.font = '600 14px "Inter", sans-serif';
      c.fillText(p.sub, p.sx + 24, sy + 150);
    }

    c.fillStyle = '#edf2f7';
    c.fillRect(0, 380, w, 132);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 380, w, 5);
  });
}

function makeHpScreenTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0284c7');
    g.addColorStop(0.5, '#2563eb');
    g.addColorStop(1, '#312e81');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    const glow = c.createRadialGradient(w * 0.5, h * 0.48, 12, w * 0.5, h * 0.48, 190);
    glow.addColorStop(0, 'rgba(186, 230, 253, 0.92)');
    glow.addColorStop(0.45, 'rgba(56, 189, 248, 0.48)');
    glow.addColorStop(1, 'rgba(30, 58, 138, 0.0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    c.fillStyle = 'rgba(15, 23, 42, 0.65)';
    c.fillRect(0, h - 22, w, 22);
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.44, h - 16, 12, 10);
    c.fillStyle = '#ffffff';
    c.fillRect(w * 0.48, h - 16, 12, 10);
    c.fillRect(w * 0.52, h - 16, 12, 10);
  });
}

function makeHpCounterApronTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#d3b289';
    c.fillRect(0, 0, 148, h);
    c.fillStyle = '#c09c70';
    c.fillRect(148, 0, 6, h);
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(74, h * 0.52, 42, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#c09c70';
    c.font = 'italic 900 46px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('hp', 73, h * 0.54);
    c.fillStyle = '#e2e8f0';
    c.fillRect(184, 34, 296, 188);
    c.fillStyle = '#0284c7';
    c.fillRect(204, 58, 124, 140);
    c.fillStyle = '#ffffff';
    c.fillRect(216, 72, 100, 64);
    c.fillStyle = '#0369a1';
    c.fillRect(344, 88, 118, 110);
    c.fillStyle = '#bae6fd';
    c.fillRect(356, 102, 94, 48);
  });
}

function makeOpticalInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.65, '#f2f4f7');
    bg.addColorStop(1, '#dfe3e8');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let b = 0; b < 3; b++) {
      const bx = 26 + b * 158;
      c.fillStyle = '#ffffff';
      c.fillRect(bx, 48, 138, 300);
      c.strokeStyle = '#cbd5e1';
      c.lineWidth = 4;
      c.strokeRect(bx, 48, 138, 300);
      for (let s = 0; s < 5; s++) {
        const sy = 96 + s * 48;
        c.fillStyle = '#e2e8f0';
        c.fillRect(bx + 10, sy, 118, 4);
        c.fillStyle = '#334155';
        c.fillRect(bx + 24, sy - 10, 26, 8);
        c.fillRect(bx + 76, sy - 10, 26, 8);
      }
    }
    c.fillStyle = '#f8fafc';
    c.fillRect(0, 368, w, 144);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 368, w, 6);
  });
}

function makeLeftGreenBayTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#184b2c';
    c.fillRect(0, 0, w, 118);
    c.fillStyle = '#fef08a';
    c.font = '800 44px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('TEA & PATISSERIE', w * 0.5, 62);

    const g = c.createRadialGradient(w * 0.5, 290, 20, w * 0.5, 290, 250);
    g.addColorStop(0, '#fff7dc');
    g.addColorStop(0.5, '#f2cc84');
    g.addColorStop(1, '#9a6830');
    c.fillStyle = g;
    c.fillRect(0, 118, w, h - 118);

    c.fillStyle = 'rgba(74, 44, 18, 0.42)';
    c.fillRect(0, 370, w, 142);
    c.fillStyle = '#fde68a';
    c.fillRect(0, 366, w, 8);
  });
}

// Selective diffuse + emissive textures for '36 YITING' Chinese restaurant fascia!
function makeChinese36FasciaTextures(THREE) {
  const draw = (c, w, h, emissiveOnly) => {
    if (emissiveOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const topG = c.createLinearGradient(0, 0, 0, 102);
      topG.addColorStop(0, '#2c6844');
      topG.addColorStop(1, '#205234');
      c.fillStyle = topG;
      c.fillRect(0, 0, w, 102);

      c.fillStyle = '#1c1e22';
      c.fillRect(0, 102, w, 154);
      c.fillStyle = '#caa236';
      c.fillRect(0, 100, w, 5);
      c.fillRect(0, h - 6, w, 6);
    }

    for (const cx of [255, 740]) {
      if (emissiveOnly) {
        const halo = c.createRadialGradient(cx, 178, 8, cx, 178, 84);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
        c.fillStyle = halo;
        c.fillRect(cx - 100, 108, 200, 140);
      }

      c.fillStyle = '#fde047';
      c.font = '900 106px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('36', cx, 182);

      c.fillStyle = '#fef9c3';
      c.font = '800 32px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      c.fillText('東城', cx - 78, 176);

      c.textAlign = 'left';
      c.font = '800 34px "Montserrat", "Inter", sans-serif';
      c.fillText('YITING', cx + 76, 174);
      c.fillStyle = emissiveOnly ? '#a7f3d0' : '#d1fae5';
      c.font = '600 16px "Inter", sans-serif';
      c.fillText('CHINESE CUISINE', cx + 78, 206);
    }
  };
  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

// Delicate upper gilded Chinese diamond wood-lattice transom over warm ivory shoji glass
function makeChinese36TransomTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fff7df');
    bg.addColorStop(0.55, '#f4dfae');
    bg.addColorStop(1, '#e6c680');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Fine delicate Chinese diamond & octagon fretwork lattice (matches POV-19!)
    const step = 48;
    c.strokeStyle = '#5c3f14';
    c.lineWidth = 4.5;
    for (let x = -h; x <= w + h; x += step) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + h, h);
      c.stroke();
      c.beginPath();
      c.moveTo(x + h, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    c.strokeStyle = '#d4aa42';
    c.lineWidth = 1.8;
    for (let x = -h; x <= w + h; x += step) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + h, h);
      c.stroke();
      c.beginPath();
      c.moveTo(x + h, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    // Crisp dark bronze border frame around transom
    c.strokeStyle = '#3a2b1c';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
  });
}

// Rich atmospheric warm-lit Chinese restaurant dining interior backwall (replaces flat orange gradient!)
function makeChinese36DiningInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    // Deep espresso-walnut architectural dining room walls with warm lantern light pools
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1e1510');
    bg.addColorStop(0.45, '#2d1e15');
    bg.addColorStop(1, '#1a120d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Three warmly-lit architectural Chinese dining alcoves with carved walnut screens & ink-wash panels
    for (let b = 0; b < 3; b++) {
      const bx = 36 + b * 324;
      const bw = 292;
      // Warm overhead pendant light pool washing down the dining alcove wall
      const pool = c.createRadialGradient(bx + bw * 0.5, 130, 14, bx + bw * 0.5, 190, 195);
      pool.addColorStop(0, 'rgba(255, 224, 152, 0.88)');
      pool.addColorStop(0.42, 'rgba(218, 146, 62, 0.45)');
      pool.addColorStop(1, 'rgba(42, 26, 16, 0.0)');
      c.fillStyle = pool;
      c.fillRect(bx, 18, bw, 355);

      // Framed gilded silk ink-landscape scroll panel inside alcove
      c.fillStyle = '#f3e7cf';
      c.fillRect(bx + 54, 72, bw - 108, 178);
      c.strokeStyle = '#b98f32';
      c.lineWidth = 5;
      c.strokeRect(bx + 54, 72, bw - 108, 178);

      // Subtle classical misty mountain ink-wash strokes inside scroll
      c.fillStyle = 'rgba(48, 62, 54, 0.35)';
      c.beginPath();
      c.moveTo(bx + 58, 246);
      c.quadraticCurveTo(bx + 112, 164, bx + 162, 210);
      c.quadraticCurveTo(bx + 206, 152, bx + bw - 58, 246);
      c.closePath();
      c.fill();
      c.fillStyle = '#b91c1c';
      c.fillRect(bx + bw - 82, 92, 14, 14); // traditional red artist chop seal

      // Warm backlit wooden lattice side pillars framing each alcove
      c.strokeStyle = '#8b6224';
      c.lineWidth = 3;
      for (const px of [bx + 12, bx + bw - 40]) {
        c.strokeRect(px, 42, 28, 290);
        for (let gy = 72; gy < 320; gy += 34) {
          c.beginPath();
          c.moveTo(px, gy);
          c.lineTo(px + 28, gy);
          c.stroke();
        }
      }

      // Forest-emerald quilted velvet Chinese dining banquette & crisp white linen table below
      c.fillStyle = '#185431';
      c.fillRect(bx + 14, 318, bw - 28, 92);
      c.fillStyle = '#c89e3c';
      c.fillRect(bx + 14, 318, bw - 28, 4);
      // Warmly illuminated round tablecloth & glowing amber tabletop lamp
      c.fillStyle = '#f4ead8';
      c.fillRect(bx + 56, 366, bw - 112, 54);
      const lampG = c.createRadialGradient(bx + bw * 0.5, 356, 3, bx + bw * 0.5, 356, 38);
      lampG.addColorStop(0, '#fff9db');
      lampG.addColorStop(0.5, 'rgba(251, 191, 36, 0.55)');
      lampG.addColorStop(1, 'rgba(251, 191, 36, 0.0)');
      c.fillStyle = lampG;
      c.fillRect(bx + bw * 0.5 - 40, 318, 80, 76);
    }

    // Dark walnut wood-paneled lower wainscoting
    c.fillStyle = '#241810';
    c.fillRect(0, 424, w, 88);
    c.fillStyle = '#9c7830';
    c.fillRect(0, 422, w, 4);
  });
}

// High-contrast recessed brushed slate-metallic 'vivo' fascia w/ selective white emissiveMap!
function makeVivoFasciaTextures(THREE) {
  const draw = (c, w, h, emissiveOnly) => {
    if (emissiveOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      // Sleek darker brushed slate-pewter recessed fascia so crisp white 'vivo' pops clearly!
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#444d59');
      bg.addColorStop(0.5, '#55606e');
      bg.addColorStop(1, '#3e4752');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      // Subtle brushed-aluminum top & bottom frame bezels
      c.fillStyle = '#c8d0da';
      c.fillRect(0, 0, w, 12);
      c.fillRect(0, h - 12, w, 12);
      c.fillStyle = '#262d36';
      c.fillRect(0, 12, w, 4);
      c.fillRect(0, h - 16, w, 4);
    }

    // Crisp luminous pure-white backlit 'vivo' lowercase rounded brand wordmark
    c.save();
    c.translate(w * 0.48, h * 0.52);
    c.shadowColor = emissiveOnly ? 'rgba(186, 230, 253, 0.90)' : 'rgba(255, 255, 255, 0.45)';
    c.shadowBlur = emissiveOnly ? 22 : 10;
    c.fillStyle = '#ffffff';
    c.font = '800 112px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('vivo', 0, 0);
    c.restore();
  };
  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

function makeVivoInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.7, '#f5f8fc');
    bg.addColorStop(1, '#e6edf6');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    c.fillStyle = '#2563eb';
    c.fillRect(0, 26, w, 8);
    const blueWash = c.createLinearGradient(0, 34, 0, 74);
    blueWash.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
    blueWash.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
    c.fillStyle = blueWash;
    c.fillRect(0, 34, w, 40);

    // Left sunlit feature wall w/ vivo X200 Pro poster
    c.fillStyle = '#eff6ff';
    c.fillRect(36, 74, 396, 244);
    c.strokeStyle = '#bfdbfe';
    c.lineWidth = 4;
    c.strokeRect(36, 74, 396, 244);
    const p1 = c.createLinearGradient(52, 90, 416, 302);
    p1.addColorStop(0, '#dbeafe');
    p1.addColorStop(1, '#93c5fd');
    c.fillStyle = p1;
    c.fillRect(52, 90, 364, 212);
    c.fillStyle = '#1e3a8a';
    c.font = '800 36px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('vivo X200 Pro', 234, 178);
    c.font = '600 19px "Inter", sans-serif';
    c.fillStyle = '#1d4ed8';
    c.fillText('ZEISS Telephoto Flagship', 234, 224);

    // Right vibrant magenta-pink/violet promo lightwall (shifted safely left of east pier so ZERO text crops!)
    const p2 = c.createLinearGradient(448, 74, 868, 332);
    p2.addColorStop(0, '#ec4899');
    p2.addColorStop(0.55, '#db2777');
    p2.addColorStop(1, '#7c3aed');
    c.fillStyle = p2;
    c.fillRect(448, 74, 420, 256);
    c.fillStyle = '#ffffff';
    c.font = '900 34px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.fillText('V50 PORTRAIT', 648, 176);
    c.fillStyle = '#fbcfe8';
    c.font = '700 18px "Inter", sans-serif';
    c.fillText('AURA LIGHT  •  ZEISS', 648, 222);

    c.fillStyle = '#f8fafc';
    c.fillRect(0, 344, w, 168);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 344, w, 6);
  });
}

function makeGoldBayTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.5, 220, 20, w * 0.5, 240, 280);
    g.addColorStop(0, '#fff9e6');
    g.addColorStop(0.45, '#fde4a6');
    g.addColorStop(1, '#c89b4e');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    c.fillStyle = '#a37b36';
    c.fillRect(0, 0, w, 88);
    c.fillStyle = '#fffbeb';
    c.font = '800 34px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('GOLD & BOUTIQUE', w * 0.5, 44);

    c.strokeStyle = '#fffbeb';
    c.lineWidth = 4;
    c.strokeRect(36, 124, 204, 240);
    c.strokeRect(272, 124, 204, 240);
  });
}

function makePromenadeLgSignTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 192, (c, w, h) => {
    c.fillStyle = '#4f6c88';
    c.fillRect(0, 0, w, h);

    c.strokeStyle = '#9bb0c4';
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);

    c.fillStyle = '#364f69';
    c.beginPath();
    c.roundRect(14, 14, 224, h - 28, 12);
    c.fill();

    c.strokeStyle = '#bae6fd';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(82, 42);
    c.quadraticCurveTo(104, 24, 126, 42);
    c.quadraticCurveTo(148, 60, 170, 42);
    c.stroke();

    c.fillStyle = '#dbeafe';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 22px "Montserrat", "Inter", sans-serif';
    c.fillText('PROMENADE', 126, 76);

    c.fillStyle = '#ffffff';
    c.font = '900 58px "Montserrat", "Inter", sans-serif';
    c.fillText('LG', 126, 134);

    c.fillStyle = '#3c5671';
    c.beginPath();
    c.roundRect(254, 16, 366, h - 32, 10);
    c.fill();
    c.beginPath();
    c.roundRect(634, 16, 374, h - 32, 10);
    c.fill();

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '700 28px "Inter", sans-serif';
    c.fillText('←  Toilet  •  Lift', 278, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 24px "Inter", sans-serif';
    c.fillText('←  1 Utama E  •  Centre Court', 278, 126);

    c.fillStyle = '#ffffff';
    c.font = '700 28px "Inter", sans-serif';
    c.fillText('↑  Rainforest  •  The Oval', 658, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 24px "Inter", sans-serif';
    c.fillText('→  One World  •  MRT', 658, 126);
  });
}

// ============================================================================
// MAIN MODULE BUILDER
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = (FLOORS && FLOORS[0] && typeof FLOORS[0].y === 'number') ? FLOORS[0].y : 0;

  const root = new THREE.Group();
  root.name = 'POV19_LGPromenadeHero';
  group.add(root);

  function addMesh(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = root) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS (pure MeshStandardMaterial, zero transmission!)
  // ==========================================================================
  const floorTex = makeWarmPorcelainFloorTexture(THREE);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.28,
    metalness: 0.04,
    envMapIntensity: 0.62
  });
  const stepTileMat = new THREE.MeshStandardMaterial({
    color: '#dfd2b8',
    roughness: 0.34,
    metalness: 0.03
  });
  const nosingMat = new THREE.MeshStandardMaterial({
    color: '#43474d',
    roughness: 0.30,
    metalness: 0.68
  });

  const planterConcreteTex = makePlanterConcreteTexture(THREE);
  const planterBodyMat = new THREE.MeshStandardMaterial({
    map: planterConcreteTex,
    roughness: 0.60,
    metalness: 0.04
  });
  const planterCopingMat = new THREE.MeshStandardMaterial({
    color: '#a3a5a7',
    roughness: 0.44,
    metalness: 0.08
  });
  const kickPlinthMat = new THREE.MeshStandardMaterial({
    color: '#34383d',
    roughness: 0.62,
    metalness: 0.14
  });
  const mulchTex = makeMulchTexture(THREE);
  const mulchMat = new THREE.MeshStandardMaterial({
    map: mulchTex,
    roughness: 0.96,
    metalness: 0.0
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d8dde2',
    roughness: 0.20,
    metalness: 0.88
  });
  const darkBinPlinthMat = new THREE.MeshStandardMaterial({
    color: '#1b1e23',
    roughness: 0.56,
    metalness: 0.22
  });
  const binVoidMat = new THREE.MeshStandardMaterial({
    color: '#090b0e',
    roughness: 0.94,
    metalness: 0.02,
    side: THREE.DoubleSide
  });

  // 4 lush deep tropical foliage tones sharing 1 crisp veined alpha-cutout broadleaf texture
  const leafTex = makeTropicalLeafTexture(THREE);
  const leafDeepMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#133b1a',
    alphaTest: 0.42,
    roughness: 0.36,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafDarkMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#1d5225',
    alphaTest: 0.42,
    roughness: 0.34,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafMidMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#2d6c32',
    alphaTest: 0.42,
    roughness: 0.32,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafSunMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    color: '#3f7f38',
    alphaTest: 0.42,
    roughness: 0.30,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const leafMats = [leafDeepMat, leafDarkMat, leafMidMat, leafSunMat];

  // Ceiling, glowing warm LED coves & dark charcoal louvered soffit materials
  const ceilPlasterTex = makeCeilingPlasterTexture(THREE);
  const ceilPlasterMat = new THREE.MeshStandardMaterial({
    map: ceilPlasterTex,
    color: '#e6dfd0',
    emissive: '#fff4df',
    emissiveIntensity: 0.08,
    roughness: 0.70,
    metalness: 0.02
  });
  const whiteBulkheadMat = new THREE.MeshStandardMaterial({
    color: '#dfd8ca',
    emissive: '#000000',
    emissiveIntensity: 0.0,
    roughness: 0.66,
    metalness: 0.02
  });
  const warmLedCoveMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff1cc',
    emissiveIntensity: 1.85,
    roughness: 0.14,
    metalness: 0.0
  });
  const louverBackingMat = new THREE.MeshStandardMaterial({
    color: '#16191e',
    roughness: 0.72,
    metalness: 0.18
  });
  const louverSlatMat = new THREE.MeshStandardMaterial({
    color: '#30353e',
    roughness: 0.32,
    metalness: 0.58
  });

  // Architectural storefront frame & interior materials
  const hpBlueMat = new THREE.MeshStandardMaterial({
    color: '#0082c4',
    roughness: 0.26,
    metalness: 0.22
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: '#17191e',
    roughness: 0.42,
    metalness: 0.34
  });
  const darkBronzeMat = new THREE.MeshStandardMaterial({
    color: '#2c231b',
    roughness: 0.34,
    metalness: 0.62
  });
  const crispWhiteMat = new THREE.MeshStandardMaterial({
    color: '#dce2e9',
    emissive: '#000000',
    emissiveIntensity: 0.0,
    roughness: 0.38,
    metalness: 0.04
  });
  const brightShowroomCeilMat = new THREE.MeshStandardMaterial({
    color: '#edf2f7',
    emissive: '#e6f3ff',
    emissiveIntensity: 0.72,
    roughness: 0.24
  });
  const warmTimberMat = new THREE.MeshStandardMaterial({
    color: '#c8a276',
    roughness: 0.50,
    metalness: 0.04
  });
  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: '#3a2618',
    roughness: 0.46,
    metalness: 0.08
  });
  const greenFasciaMat = new THREE.MeshStandardMaterial({
    color: '#286240',
    roughness: 0.44,
    metalness: 0.08
  });
  const gildedWoodMat = new THREE.MeshStandardMaterial({
    color: '#b88c32',
    roughness: 0.30,
    metalness: 0.64
  });
  const warmLanternMat = new THREE.MeshStandardMaterial({
    color: '#ffefc4',
    emissive: '#ffb84d',
    emissiveIntensity: 1.38,
    roughness: 0.32
  });
  const silverFrameMat = new THREE.MeshStandardMaterial({
    color: '#cfd6de',
    roughness: 0.26,
    metalness: 0.74
  });
  const slateFasciaFrameMat = new THREE.MeshStandardMaterial({
    color: '#47515e',
    roughness: 0.36,
    metalness: 0.52
  });
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#dff2ff',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.16,
    depthWrite: false
  });
  const warmBronzeGlassMat = new THREE.MeshStandardMaterial({
    color: '#3c2e20',
    roughness: 0.12,
    metalness: 0.22,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });

  // ==========================================================================
  // 1. WARM MATTE PALE-CREAM RUNNING-BOND PORCELAIN FLOOR OVERLAY +
  //    WARM SATIN COVE BOUNCE SHEEN + STEPPED SIDE AISLES (BATCHED!)
  // ==========================================================================
  {
    const floorOverlay = addMesh(
      new THREE.PlaneGeometry(18.4, 11.0),
      floorMat,
      -20.8,
      floorY + 0.028,
      0.3,
      -Math.PI / 2,
      0,
      0
    );
    floorOverlay.receiveShadow = true;

    // Subtle non-emissive warm specular cove reflection ribbon down central walkway (0 emissive -> ZERO floor whiteout!)
    const sheenMat = new THREE.MeshStandardMaterial({
      map: makeFloorSheenTexture(THREE),
      color: '#fff6de',
      emissive: '#000000',
      emissiveIntensity: 0.0,
      transparent: true,
      opacity: 0.16,
      roughness: 0.18,
      metalness: 0.06,
      depthWrite: false
    });
    addMesh(
      new THREE.PlaneGeometry(15.4, 4.15),
      sheenMat,
      -22.1,
      floorY + 0.0295,
      0.3,
      -Math.PI / 2,
      0,
      0
    );

    // Subtle wall-seam contact AO strips along left & right storefront base plinths
    const linearAoMat = new THREE.MeshBasicMaterial({
      map: makeLinearAoTexture(THREE),
      transparent: true,
      opacity: 0.80,
      depthWrite: false
    });
    addMesh(new THREE.PlaneGeometry(15.2, 0.44), linearAoMat, -21.2, floorY + 0.031, -4.78, -Math.PI / 2, 0, 0);
    addMesh(new THREE.PlaneGeometry(15.2, 0.44), linearAoMat, -21.2, floorY + 0.031, 5.38, -Math.PI / 2, 0, 0);

    // Visible 3-step tiled side rise beside left planter next to HP (and symmetrical right side!)
    const aisleSpecs = [
      { zMin: -4.85, zMax: -2.78 },
      { zMin: 3.38, zMax: 5.45 }
    ];
    for (const a of aisleSpecs) {
      const aw = a.zMax - a.zMin;
      const az = (a.zMin + a.zMax) * 0.5;
      // 3 crisp ascending tiled steps placed prominently right at the HP / Optical transition (x = -24.1..-23.2)!
      for (let s = 0; s < 3; s++) {
        const stepH = (s + 1) * 0.13;
        const sx = -24.10 + s * 0.42;
        addMesh(new THREE.BoxGeometry(0.44, stepH, aw), stepTileMat, sx, floorY + 0.028 + stepH * 0.5, az);
        addMesh(new THREE.BoxGeometry(0.042, 0.018, aw), nosingMat, sx - 0.205, floorY + 0.028 + stepH + 0.002, az);
      }
      // Elevated side-aisle promenade terrace running beside Optical & vivo bays
      const landH = 0.39;
      const landLen = 9.05;
      addMesh(new THREE.BoxGeometry(landLen, landH, aw), stepTileMat, -18.55, floorY + 0.028 + landH * 0.5, az);
      // 2 descending steps at far east end back into central escalator concourse
      for (let s = 0; s < 2; s++) {
        const stepH = (2 - s) * 0.13;
        const sx = -13.82 + s * 0.42;
        addMesh(new THREE.BoxGeometry(0.44, stepH, aw), stepTileMat, sx, floorY + 0.028 + stepH * 0.5, az);
        addMesh(new THREE.BoxGeometry(0.042, 0.018, aw), nosingMat, sx + 0.205, floorY + 0.028 + stepH + 0.002, az);
      }
    }
  }

  // ==========================================================================
  // 2. TWO SYMMETRICAL RAISED MATTE-GREY LINEAR PLANTER WALLS + DENSE 3D
  //    CURVED TROPICAL BROADLEAF CANOPY + BRUSHED STAINLESS TOP-RIM HANDRAILS
  //    100% envelops legacy zone-promenade.js planters, y=0.96 rails & flat
  //    square green cards (fx=-25.73..-19.47, y<=1.22m) inside curved foliage!
  // ==========================================================================
  {
    const pxMin = -26.06;
    const pxMax = -18.20;
    const pLen = pxMax - pxMin; // 7.86m
    const pCx = (pxMin + pxMax) * 0.5; // -22.13
    const pW = 0.84;
    const copingY = floorY + 1.005;

    const linearAoMat = new THREE.MeshBasicMaterial({
      map: makeLinearAoTexture(THREE),
      transparent: true,
      opacity: 0.86,
      depthWrite: false
    });

    // 3 natural curved 3D tropical broadleaf sizes (8 tris each, graceful arch hugging coping & enveloping legacy cards!)
    const leafGeoTall = createArchedBroadleafGeo(THREE, 0.30, 0.145, 0.24, 0.09);
    const leafGeoMid = createArchedBroadleafGeo(THREE, 0.26, 0.130, 0.19, 0.08);
    const leafGeoLow = createArchedBroadleafGeo(THREE, 0.22, 0.115, 0.15, 0.06);
    const leafGeos = [leafGeoTall, leafGeoMid, leafGeoLow];

    const railPostGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.155, 10);
    const railFlangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.014, 10);
    const railElbowGeo = new THREE.TorusGeometry(0.055, 0.024, 8, 10, Math.PI * 0.5);
    const railReturnStubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 10);

    const planters = [
      { zCenter: -2.36, innerSign: +1 }, // Left (North): z ∈ [-2.78, -1.94]
      { zCenter: +2.96, innerSign: -1 }  // Right (South): z ∈ [+2.54, +3.38]
    ];

    for (let pi = 0; pi < planters.length; pi++) {
      const { zCenter, innerSign } = planters[pi];

      // Crisp grounded contact AO strips hugging both inner & outer kick plinth edges
      addMesh(
        new THREE.PlaneGeometry(pLen + 0.42, pW + 0.52),
        linearAoMat,
        pCx,
        floorY + 0.031,
        zCenter,
        -Math.PI / 2,
        0,
        0
      );

      // Recessed dark architectural kick plinth (y = 0.028..0.145)
      addMesh(new THREE.BoxGeometry(pLen - 0.08, 0.118, pW - 0.09), kickPlinthMat, pCx, floorY + 0.087, zCenter);

      // Matte-grey architectural precast concrete planter wall (y = 0.145..0.935)
      addMesh(new THREE.BoxGeometry(pLen, 0.790, pW), planterBodyMat, pCx, floorY + 0.540, zCenter);

      // 4-sided sculpted architectural coping parapet (y = 0.935..1.005)
      const innerRimW = 0.165;
      const outerRimW = 0.115;
      const rimH = 0.072;
      const rimCy = floorY + 0.935 + rimH * 0.5;
      addMesh(
        new THREE.BoxGeometry(pLen + 0.03, rimH, innerRimW),
        planterCopingMat,
        pCx,
        rimCy,
        zCenter + innerSign * (pW * 0.5 - innerRimW * 0.5 + 0.01)
      );
      addMesh(
        new THREE.BoxGeometry(pLen + 0.03, rimH, outerRimW),
        planterCopingMat,
        pCx,
        rimCy,
        zCenter - innerSign * (pW * 0.5 - outerRimW * 0.5 + 0.01)
      );
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMin + 0.06, rimCy, zCenter);
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMax - 0.06, rimCy, zCenter);

      // Recessed dark damp organic bark-mulch bed seated cleanly inside trough coping
      const troughW = pW - innerRimW - outerRimW + 0.02;
      const troughZ = zCenter - innerSign * ((innerRimW - outerRimW) * 0.5);
      addMesh(new THREE.BoxGeometry(pLen - 0.24, 0.04, troughW), mulchMat, pCx, floorY + 0.938, troughZ);

      // Brushed stainless tubular top-rim handrail mounted cleanly on INNER coping rim
      const railZ = zCenter + innerSign * (pW * 0.5 - 0.075);
      const railY = copingY + 0.145; // y = 1.15m
      const railSpan = pLen - 0.34;
      addMesh(new THREE.CylinderGeometry(0.024, 0.024, railSpan, 12), brushedSteelMat, pCx, railY, railZ, 0, 0, Math.PI / 2);

      // Clean 90° curved elbow returns anchoring straight into front & back coping caps
      const frontElbowX = pCx - railSpan * 0.5;
      const backElbowX = pCx + railSpan * 0.5;
      addMesh(railElbowGeo, brushedSteelMat, frontElbowX, railY - 0.055, railZ, 0, 0, Math.PI * 0.5);
      addMesh(railReturnStubGeo, brushedSteelMat, frontElbowX - 0.055, copingY + 0.045, railZ);
      addMesh(railFlangeGeo, brushedSteelMat, frontElbowX - 0.055, copingY + 0.007, railZ);

      addMesh(railElbowGeo, brushedSteelMat, backElbowX, railY - 0.055, railZ, 0, 0, 0);
      addMesh(railReturnStubGeo, brushedSteelMat, backElbowX + 0.055, copingY + 0.045, railZ);
      addMesh(railFlangeGeo, brushedSteelMat, backElbowX + 0.055, copingY + 0.007, railZ);

      for (let st = 0; st < 5; st++) {
        const sx = pCx - railSpan * 0.42 + (st / 4) * (railSpan * 0.84);
        addMesh(railPostGeo, brushedSteelMat, sx, copingY + 0.078, railZ);
        addMesh(railFlangeGeo, brushedSteelMat, sx, copingY + 0.007, railZ);
      }

      // Dense, multi-layered dark-green 3D curved tropical broadleaf canopy!
      // 24 overlapping clusters directly centered over & enveloping all 14 legacy tufts + full trough length!
      const numClusters = 24;
      for (let ci = 0; ci < numClusters; ci++) {
        const t = ci / (numClusters - 1);
        const cx = pxMin + 0.24 + t * (pLen - 0.48);
        const cz = troughZ + Math.sin(ci * 1.9 + pi * 1.4) * 0.055;
        const baseY = floorY + 0.945;

        // 14 curved arched tropical broadleaf blades per cluster (336/planter = 672 total!)
        for (let li = 0; li < 14; li++) {
          const seed = ci * 19 + li * 37 + pi * 59;
          const isCrown = li < 6;
          // Distribute leaves organically along the trough while keeping every tip tucked inside the concrete coping!
          const rawYaw = (li / 14) * Math.PI * 2 + ((seed % 17) * 0.11);
          const ox = Math.cos(rawYaw) * (isCrown ? 0.045 : 0.085);
          const oz = Math.sin(rawYaw) * (isCrown ? 0.035 : 0.065);
          const lz = troughZ + oz;
          // Gently deflect blades pointing toward outer wall so ZERO leaves poke past outer concrete face!
          const pointsOut = Math.cos(rawYaw) * (-innerSign) > 0.35;
          const yaw = pointsOut
            ? ((seed % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + (((seed % 9) - 4) * 0.14))
            : rawYaw;

          // Arch cleanly to y = 1.18..1.28m (enveloping legacy y<=1.22 cards & hugging the y=1.15 rail!)
          const pitch = isCrown ? (-0.16 - (seed % 4) * 0.04) : (-0.04 - (seed % 4) * 0.04);
          const roll = ((seed % 9) - 4) * 0.07;
          const geo = leafGeos[isCrown ? 0 : (li % 2) + 1];
          const mat = leafMats[(ci + li) % leafMats.length];
          const leaf = addMesh(geo, mat, cx + ox, baseY + (isCrown ? 0.055 : 0.015), lz, pitch, yaw, roll);
          const sc = isCrown ? (0.94 + (seed % 4) * 0.035) : (0.84 + (seed % 5) * 0.035);
          leaf.scale.set(sc, sc, sc);
        }
      }
    }
  }

  // ==========================================================================
  // 3. LEFT-FOREGROUND BRUSHED STAINLESS CIRCULAR RECYCLING BIN
  //    Truly hollow brushed-steel drum (openEnded=true) w/ dark recessed trash
  //    chute aperture above legacy 0.804m top + camera-aimed green 3-arrow decal
  //    + tighter dark radial contact AO disc!
  // ==========================================================================
  {
    const bx = -26.34;
    const bz = -2.35;
    const binR = 0.276;
    const binH = 0.885;

    // Tighter, richer grounded radial contact AO disc (batched cleanly!)
    const binAoMat = new THREE.MeshBasicMaterial({
      map: makeRadialAoTexture(THREE),
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });
    addMesh(new THREE.PlaneGeometry(0.84, 0.84), binAoMat, bx, floorY + 0.0315, bz, -Math.PI / 2, 0, 0);

    // Grounded dark rubber plinth base
    addMesh(new THREE.CylinderGeometry(binR + 0.008, binR + 0.012, 0.048, 24), darkBinPlinthMat, bx, floorY + 0.052, bz);

    // Truly HOLLOW open-ended brushed stainless-steel cylindrical body!
    const drumH = binH - 0.08;
    addMesh(
      new THREE.CylinderGeometry(binR, binR - 0.008, drumH, 24, 1, true),
      brushedSteelMat,
      bx,
      floorY + 0.076 + drumH * 0.5,
      bz
    );

    // Sculpted brushed-stainless upper lip collar ring + deeply recessed dark-charcoal hollow trash chute!
    addMesh(new THREE.TorusGeometry(binR - 0.036, 0.036, 10, 24), brushedSteelMat, bx, floorY + binH - 0.016, bz, Math.PI / 2, 0, 0);
    // Dark inner vertical chute sleeve + deep pitch-black aperture bottom (safely at y=0.818 above legacy 0.804m!)
    addMesh(
      new THREE.CylinderGeometry(binR - 0.068, binR - 0.072, 0.066, 20, 1, true),
      binVoidMat,
      bx,
      floorY + binH - 0.042,
      bz
    );
    addMesh(
      new THREE.CircleGeometry(binR - 0.070, 20),
      binVoidMat,
      bx,
      floorY + binH - 0.068,
      bz,
      -Math.PI / 2,
      0,
      0
    );

    // Camera-aimed curved green 3-arrow recycling decal wrap (dot(normal, toCam) = 1.000!)
    const decalTex = makeRecycleDecalTexture(THREE);
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      alphaTest: 0.15,
      roughness: 0.34,
      metalness: 0.06
    });
    const decalArcGeo = new THREE.CylinderGeometry(
      binR + 0.004,
      binR - 0.002,
      0.56,
      18,
      1,
      true,
      -Math.PI * 0.34,
      Math.PI * 0.68
    );
    addMesh(decalArcGeo, decalMat, bx, floorY + 0.45, bz, 0, -Math.PI * 0.25, 0);
  }

  // ==========================================================================
  // 4. INTIMATE SLOPING WHITE RECESSED PLASTER CENTRAL CEILING + GLOWING
  //    WARM-WHITE CONTINUOUS LED COVE STRIPS + DARK CHARCOAL SLATTED SIDE
  //    SOFFITS (LEFT & RIGHT) + FAR CLOSURE BULKHEAD
  // ==========================================================================
  {
    const cxMin = -29.8;
    const cxMax = -14.2;
    const cLen = cxMax - cxMin; // 15.6m
    const cMidX = (cxMin + cxMax) * 0.5; // -22.0
    const yFront = floorY + 3.70;
    const yBack = floorY + 3.54;
    const cMidY = (yFront + yBack) * 0.5; // 3.62
    const slopeRz = Math.atan2(yBack - yFront, cLen);

    const coveZL = -2.35;
    const coveZR = +2.95;
    const centerW = coveZR - coveZL;
    const centerZ = (coveZL + coveZR) * 0.5;

    addMesh(new THREE.BoxGeometry(cLen, 0.12, centerW), ceilPlasterMat, cMidX, cMidY + 0.06, centerZ, 0, 0, slopeRz);

    // Bloom-calibrated warm-white continuous LED cove light channels (emissiveIntensity: 1.75!)
    const ledGeo = new THREE.BoxGeometry(cLen, 0.058, 0.145);
    const coveLipGeo = new THREE.BoxGeometry(cLen, 0.088, 0.06);
    for (const side of [-1, 1]) {
      const lz = side < 0 ? coveZL : coveZR;
      addMesh(ledGeo, warmLedCoveMat, cMidX, cMidY - 0.012, lz, 0, 0, slopeRz);
      addMesh(coveLipGeo, whiteBulkheadMat, cMidX, cMidY + 0.025, lz - side * 0.088, 0, 0, slopeRz);
    }

    // Dark charcoal metallic louvered side soffits on BOTH Left and Right
    const soffitW = 2.68;
    const soffitBackGeo = new THREE.BoxGeometry(cLen, 0.08, soffitW);
    const slatGeo = new THREE.BoxGeometry(cLen, 0.075, 0.068);
    const soffits = [
      { zInner: coveZL - 0.06, dir: -1 },
      { zInner: coveZR + 0.06, dir: +1 }
    ];
    for (const sf of soffits) {
      const midZ = sf.zInner + sf.dir * (soffitW * 0.5);
      addMesh(soffitBackGeo, louverBackingMat, cMidX, cMidY + 0.075, midZ, 0, 0, slopeRz);
      for (let s = 0; s < 11; s++) {
        const sz = sf.zInner + sf.dir * (0.11 + s * 0.235);
        addMesh(slatGeo, louverSlatMat, cMidX, cMidY - 0.004, sz, 0, 0, slopeRz);
      }
    }

    // Far ceiling closure bulkhead sealing step to taller escalator atrium
    addMesh(new THREE.BoxGeometry(0.18, 0.90, 10.9), whiteBulkheadMat, cxMax + 0.05, yBack + 0.44, 0.3);
  }

  // ==========================================================================
  // 5. LEFT STOREFRONT ELEVATION (z = -4.85, recessed 3D rooms to z = -6.22,
  //    clear of NPC lane z = -6.8 & sealing legacy Wok Hey lanterns!)
  // ==========================================================================
  {
    const zFace = -4.85;
    const zBack = -6.22;
    const depth = zFace - zBack;
    const zMid = (zFace + zBack) * 0.5;
    const topY = floorY + 3.72;

    // --- 5A. HERO FOREGROUND LEFT: BRIGHT BLUE 'HP STORE' (x = -28.4..-21.35) ---
    {
      const xMin = -28.4;
      const xMax = -21.35;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const fasciaH = 0.74;
      const eaveY = topY - fasciaH;

      const hpFasciaTex = makeHpFasciaTexture(THREE);
      const hpFasciaMat = new THREE.MeshStandardMaterial({
        map: hpFasciaTex,
        emissive: '#ffffff',
        emissiveMap: hpFasciaTex,
        emissiveIntensity: 0.28,
        roughness: 0.24,
        metalness: 0.14
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.22), hpBlueMat, cx, topY - fasciaH * 0.5, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.04, fasciaH - 0.04), hpFasciaMat, cx, topY - fasciaH * 0.5, zFace + 0.055);

      addMesh(new THREE.BoxGeometry(0.28, eaveY, 0.36), hpBlueMat, xMin + 0.14, floorY + eaveY * 0.5, zFace - 0.12);
      addMesh(new THREE.BoxGeometry(0.32, eaveY, 0.42), hpBlueMat, xMax - 0.16, floorY + eaveY * 0.5, zFace - 0.14);
      addMesh(new THREE.BoxGeometry(0.05, eaveY, 0.06), silverFrameMat, xMax - 0.34, floorY + eaveY * 0.5, zFace + 0.03);

      addMesh(new THREE.BoxGeometry(w, 0.06, depth + 0.1), crispWhiteMat, cx, floorY + 0.03, zMid);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth + 0.1), brightShowroomCeilMat, cx, eaveY - 0.02, zMid);
      addMesh(new THREE.BoxGeometry(0.14, eaveY, depth), crispWhiteMat, xMin + 0.07, floorY + eaveY * 0.5, zMid);
      addMesh(new THREE.BoxGeometry(0.14, eaveY, depth), crispWhiteMat, xMax - 0.07, floorY + eaveY * 0.5, zMid);
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);

      const hpBackTex = makeHpBackwallTexture(THREE);
      const hpBackMat = new THREE.MeshStandardMaterial({
        map: hpBackTex,
        emissive: '#ffffff',
        emissiveMap: hpBackTex,
        emissiveIntensity: 0.34,
        roughness: 0.34
      });
      addMesh(new THREE.PlaneGeometry(w - 0.24, eaveY - 0.08), hpBackMat, cx, floorY + (eaveY - 0.08) * 0.5 + 0.04, zBack + 0.02);

      // 3D Warm Honey-Timber Experience Counter + 3D Glowing Laptops & Monitors
      const cW = w - 1.15;
      const cZ = zFace - 0.62;
      addMesh(new THREE.BoxGeometry(cW, 0.065, 0.58), warmTimberMat, cx, floorY + 0.91, cZ);
      const apronTex = makeHpCounterApronTexture(THREE);
      const apronMat = new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.40, metalness: 0.04 });
      addMesh(new THREE.BoxGeometry(cW - 0.06, 0.84, 0.48), crispWhiteMat, cx, floorY + 0.46, cZ - 0.02);
      addMesh(new THREE.PlaneGeometry(cW - 0.08, 0.82), apronMat, cx, floorY + 0.46, cZ + 0.225);

      const hpScrTex = makeHpScreenTexture(THREE);
      const hpScrMat = new THREE.MeshStandardMaterial({
        map: hpScrTex,
        emissive: '#bae6fd',
        emissiveMap: hpScrTex,
        emissiveIntensity: 1.12,
        roughness: 0.16
      });
      const lapBaseGeo = new THREE.BoxGeometry(0.36, 0.018, 0.24);
      const lapLidGeo = new THREE.BoxGeometry(0.36, 0.24, 0.014);
      const lapScrGeo = new THREE.PlaneGeometry(0.33, 0.21);
      for (let d = 0; d < 5; d++) {
        const dx = cx - 1.65 + d * 1.05;
        const isMon = d === 2 || d === 4;
        if (isMon) {
          addMesh(new THREE.BoxGeometry(0.18, 0.014, 0.14), silverFrameMat, dx, floorY + 0.95, cZ - 0.02);
          addMesh(new THREE.BoxGeometry(0.04, 0.18, 0.03), silverFrameMat, dx, floorY + 1.04, cZ - 0.06);
          addMesh(new THREE.BoxGeometry(0.60, 0.36, 0.022), matteBlackMat, dx, floorY + 1.24, cZ - 0.04);
          addMesh(new THREE.PlaneGeometry(0.56, 0.32), hpScrMat, dx, floorY + 1.24, cZ - 0.027);
        } else {
          addMesh(lapBaseGeo, silverFrameMat, dx, floorY + 0.952, cZ + 0.04);
          addMesh(lapLidGeo, silverFrameMat, dx, floorY + 1.07, cZ - 0.09, -0.22, 0, 0);
          addMesh(lapScrGeo, hpScrMat, dx, floorY + 1.07, cZ - 0.081, -0.22, 0, 0);
        }
      }

      // White counter stool
      addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 10), brushedSteelMat, xMax - 0.95, floorY + 0.31, zFace - 0.22);
      addMesh(new THREE.CylinderGeometry(0.17, 0.14, 0.06, 12), crispWhiteMat, xMax - 0.95, floorY + 0.61, zFace - 0.22);
      addMesh(new THREE.CylinderGeometry(0.18, 0.20, 0.025, 12), brushedSteelMat, xMax - 0.95, floorY + 0.04, zFace - 0.22);
    }

    // --- 5B. BLACK-AND-WHITE ARCHITECTURAL DIVIDER PIER (x = -21.35..-20.45) ---
    {
      const cx = -20.90;
      addMesh(new THREE.BoxGeometry(0.90, topY, 0.44), matteBlackMat, cx, floorY + topY * 0.5, zFace - 0.14);
      addMesh(new THREE.BoxGeometry(0.46, 1.52, 0.06), crispWhiteMat, cx, floorY + 1.66, zFace + 0.06);
      addMesh(new THREE.BoxGeometry(0.54, 1.60, 0.04), silverFrameMat, cx, floorY + 1.66, zFace + 0.045);
    }

    // --- 5C. MID-LEFT BAY: WHITE-GLAZED OPTICAL BOUTIQUE (x = -20.45..-17.15) ---
    {
      const xMin = -20.45;
      const xMax = -17.15;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.42;
      const bayH = topY - baseH;
      const optTex = makeOpticalInteriorTexture(THREE);
      const optMat = new THREE.MeshStandardMaterial({
        map: optTex,
        emissive: '#ffffff',
        emissiveMap: optTex,
        emissiveIntensity: 0.36,
        roughness: 0.30
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.12), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth), brightShowroomCeilMat, cx, topY - 0.56, zMid);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.45), optMat, cx, baseH + (bayH - 0.45) * 0.5, zBack + 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.54, 0.22), crispWhiteMat, cx, topY - 0.27, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.16, bayH - 0.54), clearGlassMat, cx, baseH + (bayH - 0.54) * 0.5, zFace + 0.02);
      addMesh(new THREE.BoxGeometry(0.14, bayH, 0.26), matteBlackMat, xMax - 0.07, baseH + bayH * 0.5, zFace - 0.05);
    }

    // --- 5D. FAR-LEFT BAY: FOREST-GREEN FASCIA & WARM GOLDEN BAY (x = -17.15..-13.80) ---
    {
      const xMin = -17.15;
      const xMax = -13.80;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.42;
      const bayH = topY - baseH;
      const grnTex = makeLeftGreenBayTexture(THREE);
      const grnMat = new THREE.MeshStandardMaterial({
        map: grnTex,
        emissive: '#ffdfa0',
        emissiveMap: grnTex,
        emissiveIntensity: 0.58,
        roughness: 0.32
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.12), matteBlackMat, cx, floorY + topY * 0.5, zBack - 0.04);
      addMesh(new THREE.PlaneGeometry(w - 0.14, bayH - 0.08), grnMat, cx, baseH + (bayH - 0.08) * 0.5, zBack + 0.08);
      addMesh(new THREE.BoxGeometry(w, 0.56, 0.24), greenFasciaMat, cx, topY - 0.28, zFace - 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.56), clearGlassMat, cx, baseH + (bayH - 0.56) * 0.5, zFace + 0.02);
      addMesh(new THREE.BoxGeometry(0.24, topY, depth + 0.1), whiteBulkheadMat, xMax + 0.06, floorY + topY * 0.5, zMid);
    }
  }

  // ==========================================================================
  // 6. RIGHT STOREFRONT ELEVATION (z = +5.45, recessed 3D rooms to z = +6.22,
  //    clear of NPC lane z = +6.8 & sealing legacy Bee Cheng Hiang trim!)
  // ==========================================================================
  {
    const zFace = +5.45;
    const zBack = +6.22;
    const depth = zBack - zFace;
    const zMid = (zFace + zBack) * 0.5;
    const topY = floorY + 3.72;

    // --- 6A. FOREGROUND RIGHT: GREEN '36 YITING' CHINESE RESTAURANT (x = -28.4..-21.15) ---
    {
      const xMin = -28.4;
      const xMax = -21.15;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const fasciaH = 0.76;
      const eaveY = topY - fasciaH; // 2.96m
      const transomH = 0.74;
      const transomBotY = eaveY - transomH; // 2.22m

      // Green upper fascia w/ selective emissive glow on golden '36' & '東城 YITING'
      const c36Fas = makeChinese36FasciaTextures(THREE);
      const c36FasMat = new THREE.MeshStandardMaterial({
        map: c36Fas.map,
        emissive: '#ffffff',
        emissiveMap: c36Fas.emissiveMap,
        emissiveIntensity: 1.25,
        roughness: 0.34
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.26), greenFasciaMat, cx, topY - fasciaH * 0.5, zFace + 0.08);
      addMesh(new THREE.PlaneGeometry(w - 0.04, fasciaH - 0.04), c36FasMat, cx, topY - fasciaH * 0.5, zFace - 0.055, 0, Math.PI, 0);

      // Upper delicate gilded Chinese diamond wood-lattice transom over glowing warm cream glass
      const transTex = makeChinese36TransomTexture(THREE);
      const transMat = new THREE.MeshStandardMaterial({
        map: transTex,
        emissive: '#ffe8b2',
        emissiveMap: transTex,
        emissiveIntensity: 0.52,
        roughness: 0.34
      });
      addMesh(new THREE.PlaneGeometry(w - 0.14, transomH - 0.04), transMat, cx, transomBotY + transomH * 0.5, zFace + 0.08, 0, Math.PI, 0);

      // Deep recessed warm-lit Chinese dining room shell & rich illustrated alcove backwall
      const dinTex = makeChinese36DiningInteriorTexture(THREE);
      const dinMat = new THREE.MeshStandardMaterial({
        map: dinTex,
        emissive: '#ffdca0',
        emissiveMap: dinTex,
        emissiveIntensity: 0.48,
        roughness: 0.42
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth), darkWalnutMat, cx, transomBotY - 0.02, zMid);
      addMesh(new THREE.BoxGeometry(w, 0.06, depth), darkWalnutMat, cx, floorY + 0.03, zMid);
      addMesh(new THREE.PlaneGeometry(w - 0.16, transomBotY - 0.06), dinMat, cx, floorY + (transomBotY - 0.06) * 0.5 + 0.03, zBack - 0.03, 0, Math.PI, 0);

      // Real 3D glowing warm silk Chinese hanging lanterns & dark-walnut round dining tables behind the glass!
      const lanternBodyGeo = new THREE.CylinderGeometry(0.11, 0.095, 0.24, 12);
      const lanternCapGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.035, 10);
      const lanternCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.32, 6);
      for (const lx of [-24.6, -23.35, -22.25, -21.55]) {
        addMesh(lanternCordGeo, darkBronzeMat, lx, transomBotY - 0.16, zFace + 0.42);
        addMesh(lanternBodyGeo, warmLanternMat, lx, transomBotY - 0.42, zFace + 0.42);
        addMesh(lanternCapGeo, darkBronzeMat, lx, transomBotY - 0.29, zFace + 0.42);
        addMesh(lanternCapGeo, darkBronzeMat, lx, transomBotY - 0.55, zFace + 0.42);
      }
      // Subtle 3D dark-walnut dining tables & glowing amber table lamps visible through lower window
      const tblTopGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.04, 12);
      const tblPedGeo = new THREE.CylinderGeometry(0.055, 0.14, 0.72, 10);
      const tblLampGeo = new THREE.CylinderGeometry(0.045, 0.06, 0.16, 10);
      for (const tx of [-24.0, -22.5]) {
        addMesh(tblTopGeo, darkWalnutMat, tx, floorY + 0.74, zFace + 0.44);
        addMesh(tblPedGeo, darkBronzeMat, tx, floorY + 0.38, zFace + 0.44);
        addMesh(tblLampGeo, warmLanternMat, tx, floorY + 0.84, zFace + 0.44);
      }

      // Sleek recessed dark-bronze architectural window mullions (SLIM 0.045m, zero chunky yellow '+'!)
      addMesh(new THREE.PlaneGeometry(w - 0.14, transomBotY - 0.12), warmBronzeGlassMat, cx, floorY + 0.12 + (transomBotY - 0.12) * 0.5, zFace + 0.02, 0, Math.PI, 0);
      const slimMullGeo = new THREE.BoxGeometry(0.048, eaveY, 0.09);
      for (let m = 0; m <= 4; m++) {
        const mx = xMin + 0.10 + (m / 4) * (w - 0.20);
        addMesh(slimMullGeo, darkBronzeMat, mx, floorY + eaveY * 0.5, zFace + 0.04);
      }
      addMesh(new THREE.BoxGeometry(w, 0.065, 0.10), darkBronzeMat, cx, transomBotY, zFace + 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.018, 0.105), gildedWoodMat, cx, transomBotY + 0.036, zFace + 0.035);
      addMesh(new THREE.BoxGeometry(w, 0.14, 0.14), darkBronzeMat, cx, floorY + 0.07, zFace + 0.05);

      // Clean architectural divider pier between '36 YITING' and 'vivo'
      addMesh(new THREE.BoxGeometry(0.30, topY, depth + 0.08), crispWhiteMat, xMax - 0.06, floorY + topY * 0.5, zMid);
    }

    // --- 6B. MID-RIGHT BAY: BRIGHT WHITE-GLAZED 'vivo' FLAGSHIP (x = -21.05..-15.65) ---
    {
      const xMin = -21.05;
      const xMax = -15.65;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const fasciaH = 0.70;
      const eaveY = topY - fasciaH;
      const baseH = floorY + 0.42;
      const openH = eaveY - baseH;

      // Sleek recessed darker brushed slate-metallic fascia w/ selective bright-white backlit 'vivo' wordmark!
      const vivoFas = makeVivoFasciaTextures(THREE);
      const vivoFasMat = new THREE.MeshStandardMaterial({
        map: vivoFas.map,
        emissive: '#ffffff',
        emissiveMap: vivoFas.emissiveMap,
        emissiveIntensity: 1.45,
        roughness: 0.28,
        metalness: 0.36
      });
      addMesh(new THREE.BoxGeometry(w, fasciaH, 0.24), slateFasciaFrameMat, cx, topY - fasciaH * 0.5, zFace + 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.06, fasciaH - 0.04), vivoFasMat, cx, topY - fasciaH * 0.5, zFace - 0.065, 0, Math.PI, 0);

      // Bright sunlit pure-white recessed showroom interior + uncropped X200 Pro & V50 Portrait walls
      const vivoIntTex = makeVivoInteriorTexture(THREE);
      const vivoIntMat = new THREE.MeshStandardMaterial({
        map: vivoIntTex,
        emissive: '#ffffff',
        emissiveMap: vivoIntTex,
        emissiveIntensity: 0.36,
        roughness: 0.30
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.BoxGeometry(w, 0.08, depth), brightShowroomCeilMat, cx, eaveY - 0.04, zMid);
      addMesh(new THREE.BoxGeometry(w, 0.06, depth), crispWhiteMat, cx, baseH + 0.02, zMid);
      addMesh(new THREE.PlaneGeometry(w - 0.16, openH - 0.04), vivoIntMat, cx, baseH + openH * 0.5, zBack - 0.04, 0, Math.PI, 0);

      // 3D Minimalist Pure-White Smartphone Experience Display Tables inside vivo
      for (const tx of [cx - 1.35, cx + 1.15]) {
        addMesh(new THREE.BoxGeometry(1.55, 0.84, 0.44), crispWhiteMat, tx, baseH + 0.42, zFace + 0.34);
        addMesh(new THREE.BoxGeometry(1.62, 0.05, 0.50), silverFrameMat, tx, baseH + 0.85, zFace + 0.34);
      }

      addMesh(new THREE.PlaneGeometry(w - 0.20, openH), clearGlassMat, cx, baseH + openH * 0.5, zFace - 0.01, 0, Math.PI, 0);
      addMesh(new THREE.BoxGeometry(0.10, openH, 0.12), silverFrameMat, xMin + 0.06, baseH + openH * 0.5, zFace);
      addMesh(new THREE.BoxGeometry(0.10, openH, 0.12), silverFrameMat, xMax - 0.06, baseH + openH * 0.5, zFace);
    }

    // --- 6C. FAR-RIGHT BAY: WARM GOLDEN-LIT SHOPFRONT (x = -15.65..-12.80) ---
    {
      const xMin = -15.65;
      const xMax = -12.80;
      const w = xMax - xMin;
      const cx = (xMin + xMax) * 0.5;
      const baseH = floorY + 0.42;
      const bayH = topY - baseH;
      const goldTex = makeGoldBayTexture(THREE);
      const goldBayMat = new THREE.MeshStandardMaterial({
        map: goldTex,
        emissive: '#ffe099',
        emissiveMap: goldTex,
        emissiveIntensity: 0.70,
        roughness: 0.28
      });
      addMesh(new THREE.BoxGeometry(w, topY, 0.08), matteBlackMat, cx, floorY + topY * 0.5, zBack + 0.04);
      addMesh(new THREE.PlaneGeometry(w - 0.12, bayH - 0.04), goldBayMat, cx, baseH + bayH * 0.5, zBack - 0.06, 0, Math.PI, 0);
      addMesh(new THREE.BoxGeometry(w, 0.56, 0.22), gildedWoodMat, cx, topY - 0.28, zFace + 0.06);
      addMesh(new THREE.PlaneGeometry(w - 0.18, bayH - 0.56), clearGlassMat, cx, baseH + (bayH - 0.56) * 0.5, zFace - 0.01, 0, Math.PI, 0);
      addMesh(new THREE.BoxGeometry(0.24, topY, depth + 0.1), whiteBulkheadMat, xMax + 0.06, floorY + topY * 0.5, zMid);
    }
  }

  // ==========================================================================
  // 7. SLATE-BLUE HANGING 'PROMENADE LG' DIRECTIONAL SIGN AHEAD
  //    Positioned at x = -18.2, y = 3.30, z = 0.3 for crisp +0.5m vertical/
  //    forward air clearance cleanly ABOVE the central escalator top lip!
  // ==========================================================================
  {
    const sx = -18.2;
    const sy = floorY + 3.30;
    const sz = 0.30;
    const signW = 2.48;
    const signH = 0.36;
    const signD = 0.075;

    const signTex = makePromenadeLgSignTexture(THREE);
    const signFaceMat = new THREE.MeshStandardMaterial({
      map: signTex,
      emissive: '#e0f2fe',
      emissiveMap: signTex,
      emissiveIntensity: 0.44,
      roughness: 0.30,
      metalness: 0.06
    });
    const signEdgeMat = new THREE.MeshStandardMaterial({
      color: '#354b62',
      roughness: 0.40,
      metalness: 0.40
    });

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(signW, signH, signD),
      [signEdgeMat, signEdgeMat, signEdgeMat, signEdgeMat, signFaceMat, signFaceMat]
    );
    board.position.set(sx, sy, sz);
    board.rotation.set(0, Math.PI / 2, 0);
    board.castShadow = false;
    board.receiveShadow = false;
    root.add(board);

    // Twin sleek brushed-chrome drop rods + ceiling escutcheon plates
    const ceilAtSignY = floorY + 3.585;
    const rodH = Math.max(0.08, ceilAtSignY - (sy + signH * 0.5));
    const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, rodH, 8);
    const escGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.014, 10);
    for (const dz of [-0.90, +0.90]) {
      addMesh(rodGeo, brushedSteelMat, sx, sy + signH * 0.5 + rodH * 0.5, sz + dz);
      addMesh(escGeo, brushedSteelMat, sx, ceilAtSignY - 0.007, sz + dz);
    }
  }

  return { group };
}
