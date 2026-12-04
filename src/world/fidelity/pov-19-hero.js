// ============================================================================
// POV-19 HERO SCENE MODULE — LG PROMENADE PLANTER-LINED CONNECTOR & ESCALATORS
// Round-30 Phase 2: 100% 360°-Cohesive Real Mall Architecture (ZERO Movie-Set
// Corridor Walls, ZERO Hollow Alley Pockets, ZERO Raised Mini-Stage Stubs!)
//
// Delivers:
//  1. Continuous full-width warm honey-cream running-bond porcelain floor
//     overlay (#e3d7be, 0 emissive, crisp #a29278 grout, satin roughness 0.28)
//     running seamlessly across LG Promenade (x∈[-28,+12], z∈[-9.2,+9.2])
//  2. Symmetrical 360°-finished raised matte-grey architectural linear planter
//     walls (x∈[-26.06,-18.20]) w/ recessed dark kick plinths, mitered coping,
//     dark organic bark mulch, 672 sculpted curved dark-green 3D broadleaf
//     blades, brushed stainless top-rim handrails & curved elbows + contact AO
//  3. Left-foreground hollow brushed-stainless circular recycling bin flush
//     beside left planter nose w/ dark recessed chute, eco-green 3-arrow decal
//     & grounded radial contact AO
//  4. Seamless overhead recessed white plaster central ceiling w/ glowing
//     warm-white continuous LED cove strips & dark charcoal slatted soffit
//     bridges (strictly overhead y>=3.84m, zero stub bulkhead clash in ROAM-11!)
//  5. Double-sided geographically accurate slate-blue hanging 'PROMENADE LG'
//     directional blade (separate West- & East-facing arrow textures!)
//  6. Flush perimeter hero 3D storefront dressings strictly inside real
//     mallLayout.js lots (|z| >= 9.22, 0 corridor wall cells, 0 NPC phasing!):
//     - North LG210 'HP EXPERIENCE STORE' (x∈[-27.5,-17.9], masks legacy lanterns)
//     - South LG211A '36 YITING' (x∈[-27.5,-19.9], gilded lattice + 3D lanterns)
//     - South LG211B 'vivo FLAGSHIP' (x∈[-19.78,-12.30], crisp backlit vivo)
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
function createArchedBroadleafGeo(THREE, len = 0.30, maxW = 0.135, riseH = 0.22, tipDrop = 0.08) {
  const segs = 4;
  const widths = [0.06, 0.72, 1.0, 0.64, 0.04];
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = t * len;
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
    c.fillStyle = '#a29278';
    c.fillRect(0, 0, w, h);

    const rows = 16;
    const cols = 6;
    const rh = h / rows;
    const cw = w / cols;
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

        c.fillStyle = 'rgba(255, 250, 238, 0.30)';
        c.fillRect(tx + 3, ty + 3, cw - 6, 2);
        c.fillStyle = 'rgba(130, 114, 90, 0.24)';
        c.fillRect(tx + 3, ty + rh - 5, cw - 6, 2);
      }
    }

    for (let i = 0; i < 900; i++) {
      const px = (i * 397) % w;
      const py = (i * 751) % h;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,248,234,0.12)' : 'rgba(148,132,108,0.12)';
      c.fillRect(px, py, 3, 2);
    }
  }, { repeatX: 10.0, repeatY: 4.6 });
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

    c.fillStyle = '#d8eefb';
    c.fillRect(0, h - 9, w, 9);

    // West primary lockup (for 360° free-roam walkers in front of west half)
    const drawBadge = (bx, r) => {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(bx, h * 0.5, r, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#0096d6';
      c.font = `italic 900 ${Math.round(r * 1.14)}px "Montserrat", "Inter", sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('hp', bx - 2, h * 0.5 + 3);
    };
    drawBadge(170, 54);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '800 42px "Montserrat", "Inter", sans-serif';
    c.fillText('HP EXPERIENCE', 242, h * 0.43);
    c.fillStyle = '#d4f1ff';
    c.font = '700 20px "Inter", sans-serif';
    c.fillText('SPECTRE  •  PAVILION  •  OMEN', 242, h * 0.71);

    // East visible POV-19 perimeter slice (u = 0.76..0.99 -> sx = 1.5%..11.2%): crisp hp circle + HP STORE!
    drawBadge(808, 48);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '800 32px "Montserrat", "Inter", sans-serif';
    c.fillText('HP STORE', 866, h * 0.43);
    c.fillStyle = '#d4f1ff';
    c.font = '700 16px "Inter", sans-serif';
    c.fillText('OMNIBOOK • AI PC', 866, h * 0.69);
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

    // Crisp blue 'hp' step-and-repeat brand roundel wall across upper frieze
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 10; col++) {
        const rx = 50 + col * 100 + (row % 2) * 50;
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

    // Two dark-navy glowing HP OmniBook campaign panels (right panel sits cleanly in POV-19 slice u=0.74..0.99!)
    const panels = [
      { sx: 48, sw: 640, title: 'HP OmniBook', sub: 'NEXT-GEN AI PERFORMANCE' },
      { sx: 736, sw: 266, title: 'OmniBook', sub: 'AI PC SERIES' }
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
      aura.addColorStop(0, 'rgba(96, 165, 250, 0.68)');
      aura.addColorStop(0.55, 'rgba(59, 130, 246, 0.24)');
      aura.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
      c.fillStyle = aura;
      c.fillRect(p.sx, sy, p.sw, sh);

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
      c.arc(p.sx + 44, sy + 58, 19, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1d4ed8';
      c.font = 'italic 900 20px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('hp', p.sx + 43, sy + 60);

      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.font = '800 20px "Montserrat", "Inter", sans-serif';
      c.fillText(p.title, p.sx + 20, sy + 122);
      c.fillStyle = '#93c5fd';
      c.font = '600 13px "Inter", sans-serif';
      c.fillText(p.sub, p.sx + 20, sy + 150);
    }

    c.fillStyle = '#edf2f7';
    c.fillRect(0, 380, w, 132);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 380, w, 5);
  });
}

// Bright white HP step-and-repeat interior side wall facing directly toward POV-19 camera!
function makeHpSideWallTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#f4f8fc');
    bg.addColorStop(0.65, '#e8f0f8');
    bg.addColorStop(1, '#dce6f2');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Repeating blue 'hp' roundel pattern across upper wall
    for (let r = 0; r < 2; r++) {
      for (let col = 0; col < 4; col++) {
        const rx = 64 + col * 124 + (r % 2) * 58;
        const ry = 52 + r * 72;
        c.fillStyle = '#0088cc';
        c.beginPath();
        c.arc(rx, ry, 24, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffffff';
        c.font = 'italic 900 24px "Montserrat", "Inter", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('hp', rx - 1, ry + 1);
      }
    }

    // Glowing dark-navy HP OmniBook vertical poster showcase
    const sx = 46;
    const sy = 162;
    const sw = w - 92;
    const sh = 210;
    const sg = c.createLinearGradient(sx, sy, sx + sw, sy + sh);
    sg.addColorStop(0, '#0f172a');
    sg.addColorStop(0.5, '#1e3a8a');
    sg.addColorStop(1, '#0c1b3a');
    c.fillStyle = sg;
    c.fillRect(sx, sy, sw, sh);
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 4;
    c.strokeRect(sx, sy, sw, sh);

    const aura = c.createRadialGradient(w * 0.5, sy + sh * 0.5, 16, w * 0.5, sy + sh * 0.5, 170);
    aura.addColorStop(0, 'rgba(96, 165, 250, 0.55)');
    aura.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
    c.fillStyle = aura;
    c.fillRect(sx, sy, sw, sh);

    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.font = '800 32px "Montserrat", "Inter", sans-serif';
    c.fillText('HP OmniBook', w * 0.5, sy + 78);
    c.fillStyle = '#93c5fd';
    c.font = '700 20px "Inter", sans-serif';
    c.fillText('AI PC  •  PAVILION  •  OMEN', w * 0.5, sy + 124);
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.5 - 88, sy + 152, 176, 8);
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
  });
}

function makeChinese36FasciaTextures(THREE) {
  const draw = (c, w, h, emissiveOnly) => {
    if (emissiveOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const topG = c.createLinearGradient(0, 0, 0, 96);
      topG.addColorStop(0, '#2c6844');
      topG.addColorStop(1, '#205234');
      c.fillStyle = topG;
      c.fillRect(0, 0, w, 96);

      c.fillStyle = '#1c1e22';
      c.fillRect(0, 96, w, 160);
      c.fillStyle = '#caa236';
      c.fillRect(0, 94, w, 5);
      c.fillRect(0, h - 6, w, 6);
    }

    // 1. East visible POV-19 slice (u = 0.01..0.15 -> sx = 94%..100%): compact glowing '東城 36 YITING'!
    {
      const cx = 78;
      if (emissiveOnly) {
        const halo = c.createRadialGradient(cx, 174, 4, cx, 174, 52);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
        c.fillStyle = halo;
        c.fillRect(cx - 56, 112, 112, 124);
      }
      c.fillStyle = '#fde047';
      c.font = '900 64px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('36', cx, 166);
      c.fillStyle = '#fef9c3';
      c.font = '800 22px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      c.fillText('東城', cx - 38, 166);
      c.textAlign = 'left';
      c.font = '800 20px "Montserrat", "Inter", sans-serif';
      c.fillText('YITING', cx + 38, 166);
      c.fillStyle = emissiveOnly ? '#a7f3d0' : '#d1fae5';
      c.textAlign = 'center';
      c.font = '700 13px "Inter", sans-serif';
      c.fillText('CHINESE CUISINE', cx + 6, 212);
    }

    // 2. Main centered lockup for 360° free-roam walkers in front of LG211A
    {
      const cx = w * 0.56;
      if (emissiveOnly) {
        const halo = c.createRadialGradient(cx, 174, 8, cx, 174, 88);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
        c.fillStyle = halo;
        c.fillRect(cx - 104, 102, 208, 144);
      }

      c.fillStyle = '#fde047';
      c.font = '900 104px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('36', cx, 178);

      c.fillStyle = '#fef9c3';
      c.font = '800 36px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      c.fillText('東城', cx - 80, 174);

      c.textAlign = 'left';
      c.font = '800 38px "Montserrat", "Inter", sans-serif';
      c.fillText('YITING', cx + 78, 168);
      c.fillStyle = emissiveOnly ? '#a7f3d0' : '#d1fae5';
      c.font = '600 18px "Inter", sans-serif';
      c.fillText('CHINESE CUISINE', cx + 80, 204);
    }
  };
  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true))
  };
}

function makeChinese36DiningInteriorTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 512, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1e1510');
    bg.addColorStop(0.45, '#2d1e15');
    bg.addColorStop(1, '#1a120d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // 5 warm-lit dining alcoves across width so rightmost POV-19 visible bay (u=0..0.16) has full scroll art, booth & lamp!
    const count = 5;
    const slotW = w / count;
    for (let b = 0; b < count; b++) {
      const bx = b * slotW + 10;
      const bw = slotW - 20;
      const pool = c.createRadialGradient(bx + bw * 0.5, 130, 10, bx + bw * 0.5, 190, 145);
      pool.addColorStop(0, 'rgba(255, 224, 152, 0.90)');
      pool.addColorStop(0.45, 'rgba(218, 146, 62, 0.45)');
      pool.addColorStop(1, 'rgba(42, 26, 16, 0.0)');
      c.fillStyle = pool;
      c.fillRect(bx, 14, bw, 360);

      // Framed gilded classical misty-mountain ink-wash scroll
      c.fillStyle = '#f3e7cf';
      c.fillRect(bx + 26, 64, bw - 52, 182);
      c.strokeStyle = '#b98f32';
      c.lineWidth = 4;
      c.strokeRect(bx + 26, 64, bw - 52, 182);

      c.fillStyle = 'rgba(48, 62, 54, 0.38)';
      c.beginPath();
      c.moveTo(bx + 30, 242);
      c.quadraticCurveTo(bx + bw * 0.38, 160, bx + bw * 0.55, 206);
      c.quadraticCurveTo(bx + bw * 0.72, 148, bx + bw - 30, 242);
      c.closePath();
      c.fill();
      c.fillStyle = '#b91c1c';
      c.fillRect(bx + bw - 48, 82, 12, 12);

      // Emerald-velvet Chinese dining banquette + sunlit linen table + warm tabletop lamp glow
      c.fillStyle = '#185431';
      c.fillRect(bx + 10, 312, bw - 20, 96);
      c.fillStyle = '#c89e3c';
      c.fillRect(bx + 10, 312, bw - 20, 4);
      c.fillStyle = '#f4ead8';
      c.fillRect(bx + 34, 362, bw - 68, 56);
      const lampG = c.createRadialGradient(bx + bw * 0.5, 352, 3, bx + bw * 0.5, 352, 34);
      lampG.addColorStop(0, '#fff9db');
      lampG.addColorStop(0.5, 'rgba(251, 191, 36, 0.55)');
      lampG.addColorStop(1, 'rgba(251, 191, 36, 0.0)');
      c.fillStyle = lampG;
      c.fillRect(bx + bw * 0.5 - 36, 316, 72, 72);
    }

    c.fillStyle = '#241810';
    c.fillRect(0, 422, w, 90);
    c.fillStyle = '#9c7830';
    c.fillRect(0, 420, w, 4);
  });
}

function makeChinese36TransomTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#fff7df');
    bg.addColorStop(0.55, '#f4dfae');
    bg.addColorStop(1, '#e6c680');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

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
    c.strokeStyle = '#3a2b1c';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
  });
}

function makeVivoFasciaTextures(THREE) {
  const draw = (c, w, h, emissiveOnly) => {
    if (emissiveOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const bg = c.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#444d59');
      bg.addColorStop(0.5, '#55606e');
      bg.addColorStop(1, '#3e4752');
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);

      c.fillStyle = '#c8d0da';
      c.fillRect(0, 0, w, 12);
      c.fillRect(0, h - 12, w, 12);
      c.fillStyle = '#262d36';
      c.fillRect(0, 12, w, 4);
      c.fillRect(0, h - 16, w, 4);
    }

    c.save();
    c.translate(w * 0.50, h * 0.52);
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

// Separate West-facing (walking East) & East-facing (walking West) textures so directional arrows NEVER mirror backwards!
function makePromenadeLgSignTexture(THREE, { p1Top, p1Bot, p2Top, p2Bot }) {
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
    c.font = '700 27px "Inter", sans-serif';
    c.fillText(p1Top, 276, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 23px "Inter", sans-serif';
    c.fillText(p1Bot, 276, 126);

    c.fillStyle = '#ffffff';
    c.font = '700 27px "Inter", sans-serif';
    c.fillText(p2Top, 656, 66);
    c.fillStyle = '#e0f2fe';
    c.font = '600 23px "Inter", sans-serif';
    c.fillText(p2Bot, 656, 126);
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
    roughness: 0.44,
    metalness: 0.05,
    envMapIntensity: 0.72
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

  const leafTex = makeTropicalLeafTexture(THREE);
  const leafMats = ['#133b1a', '#1d5225', '#2d6c32', '#3f7f38'].map(
    (col, i) => new THREE.MeshStandardMaterial({
      map: leafTex,
      color: col,
      alphaTest: 0.42,
      roughness: 0.36 - i * 0.02,
      metalness: 0.02,
      side: THREE.DoubleSide
    })
  );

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

  const hpBlueMat = new THREE.MeshStandardMaterial({ color: '#0082c4', roughness: 0.26, metalness: 0.22 });
  const matteBlackMat = new THREE.MeshStandardMaterial({ color: '#17191e', roughness: 0.42, metalness: 0.34 });
  const darkBronzeMat = new THREE.MeshStandardMaterial({ color: '#2c231b', roughness: 0.34, metalness: 0.62 });
  const crispWhiteMat = new THREE.MeshStandardMaterial({ color: '#dce2e9', roughness: 0.38, metalness: 0.04 });
  const warmTimberMat = new THREE.MeshStandardMaterial({ color: '#c8a276', roughness: 0.50, metalness: 0.04 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: '#3a2618', roughness: 0.46, metalness: 0.08 });
  const greenFasciaMat = new THREE.MeshStandardMaterial({ color: '#286240', roughness: 0.44, metalness: 0.08 });
  const gildedWoodMat = new THREE.MeshStandardMaterial({ color: '#b88c32', roughness: 0.30, metalness: 0.64 });
  const warmLanternMat = new THREE.MeshStandardMaterial({ color: '#ffefc4', emissive: '#ffb84d', emissiveIntensity: 1.38, roughness: 0.32 });
  const silverFrameMat = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.26, metalness: 0.74 });
  const slateFasciaFrameMat = new THREE.MeshStandardMaterial({ color: '#47515e', roughness: 0.36, metalness: 0.52 });
  const brightShowroomCeilMat = new THREE.MeshStandardMaterial({
    color: '#edf4fc',
    emissive: '#e4f2ff',
    emissiveIntensity: 0.78,
    roughness: 0.22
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
    opacity: 0.20,
    depthWrite: false
  });

  // ==========================================================================
  // 1. CONTINUOUS FULL-WIDTH WARM HONEY-CREAM RUNNING-BOND PORCELAIN FLOOR
  //    Spans the entire LG Promenade (x∈[-28,+12], z∈[-9.2,+9.2]) at y+0.028
  //    w/ subtle non-emissive satin cove sheen down central aisle (roughness 0.44!)
  // ==========================================================================
  {
    const floorOverlay = addMesh(
      new THREE.PlaneGeometry(40.0, 18.4),
      floorMat,
      -8.0,
      floorY + 0.028,
      0.0,
      -Math.PI / 2,
      0,
      0
    );
    floorOverlay.receiveShadow = true;

    // Subtle non-emissive satin specular sheen ribbon catching warm overhead LED cove light (0 emissive -> zero whiteout!)
    const sheenTex = makeCanvasTexture(THREE, 512, 256, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, 'rgba(255, 244, 214, 0.0)');
      g.addColorStop(0.24, 'rgba(255, 246, 220, 0.24)');
      g.addColorStop(0.50, 'rgba(255, 248, 226, 0.30)');
      g.addColorStop(0.76, 'rgba(255, 246, 220, 0.24)');
      g.addColorStop(1.0, 'rgba(255, 244, 214, 0.0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    });
    const sheenMat = new THREE.MeshStandardMaterial({
      map: sheenTex,
      color: '#fff5da',
      transparent: true,
      opacity: 0.20,
      roughness: 0.22,
      metalness: 0.08,
      depthWrite: false
    });
    addMesh(new THREE.PlaneGeometry(18.0, 4.4), sheenMat, -21.0, floorY + 0.0295, 0.3, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. TWO SYMMETRICAL 360°-FINISHED RAISED MATTE-GREY LINEAR PLANTER WALLS +
  //    672 CURVED 3D TROPICAL BROADLEAF BLADES + BRUSHED STAINLESS HANDRAILS
  //    Encases legacy zone-promenade.js planters cleanly (100% solid 360°!)
  // ==========================================================================
  {
    const pxMin = -26.06;
    const pxMax = -18.20;
    const pLen = pxMax - pxMin;
    const pCx = (pxMin + pxMax) * 0.5;
    const pW = 0.84;
    const copingY = floorY + 1.005;

    const linearAoMat = new THREE.MeshBasicMaterial({
      map: makeLinearAoTexture(THREE),
      transparent: true,
      opacity: 0.86,
      depthWrite: false
    });

    const leafGeoTall = createArchedBroadleafGeo(THREE, 0.30, 0.145, 0.24, 0.09);
    const leafGeoMid = createArchedBroadleafGeo(THREE, 0.26, 0.130, 0.19, 0.08);
    const leafGeoLow = createArchedBroadleafGeo(THREE, 0.22, 0.115, 0.15, 0.06);
    const leafGeos = [leafGeoTall, leafGeoMid, leafGeoLow];

    const railPostGeo = new THREE.CylinderGeometry(0.017, 0.017, 0.155, 10);
    const railFlangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.014, 10);
    const railElbowGeo = new THREE.TorusGeometry(0.055, 0.024, 8, 10, Math.PI * 0.5);
    const railReturnStubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 10);

    const planters = [
      { zCenter: -2.36, innerSign: +1 },
      { zCenter: +2.96, innerSign: -1 }
    ];

    for (let pi = 0; pi < planters.length; pi++) {
      const { zCenter, innerSign } = planters[pi];

      addMesh(new THREE.PlaneGeometry(pLen + 0.42, pW + 0.52), linearAoMat, pCx, floorY + 0.031, zCenter, -Math.PI / 2, 0, 0);
      addMesh(new THREE.BoxGeometry(pLen - 0.08, 0.118, pW - 0.09), kickPlinthMat, pCx, floorY + 0.087, zCenter);
      addMesh(new THREE.BoxGeometry(pLen, 0.790, pW), planterBodyMat, pCx, floorY + 0.540, zCenter);

      const innerRimW = 0.165;
      const outerRimW = 0.115;
      const rimH = 0.072;
      const rimCy = floorY + 0.935 + rimH * 0.5;
      addMesh(new THREE.BoxGeometry(pLen + 0.03, rimH, innerRimW), planterCopingMat, pCx, rimCy, zCenter + innerSign * (pW * 0.5 - innerRimW * 0.5 + 0.01));
      addMesh(new THREE.BoxGeometry(pLen + 0.03, rimH, outerRimW), planterCopingMat, pCx, rimCy, zCenter - innerSign * (pW * 0.5 - outerRimW * 0.5 + 0.01));
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMin + 0.06, rimCy, zCenter);
      addMesh(new THREE.BoxGeometry(0.14, rimH, pW + 0.02), planterCopingMat, pxMax - 0.06, rimCy, zCenter);

      const troughW = pW - innerRimW - outerRimW + 0.02;
      const troughZ = zCenter - innerSign * ((innerRimW - outerRimW) * 0.5);
      addMesh(new THREE.BoxGeometry(pLen - 0.24, 0.04, troughW), mulchMat, pCx, floorY + 0.938, troughZ);

      const railZ = zCenter + innerSign * (pW * 0.5 - 0.075);
      const railY = copingY + 0.145;
      const railSpan = pLen - 0.34;
      addMesh(new THREE.CylinderGeometry(0.024, 0.024, railSpan, 12), brushedSteelMat, pCx, railY, railZ, 0, 0, Math.PI / 2);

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

      // Dense, multi-layered dark-green 3D curved tropical broadleaf canopy tucked cleanly inside coping rims
      const numClusters = 24;
      for (let ci = 0; ci < numClusters; ci++) {
        const t = ci / (numClusters - 1);
        const cx = pxMin + 0.24 + t * (pLen - 0.48);
        const baseY = floorY + 0.945;

        for (let li = 0; li < 14; li++) {
          const seed = ci * 19 + li * 37 + pi * 59;
          const isCrown = li < 6;
          const rawYaw = (li / 14) * Math.PI * 2 + ((seed % 17) * 0.11);
          const ox = Math.cos(rawYaw) * (isCrown ? 0.045 : 0.085);
          const oz = Math.sin(rawYaw) * (isCrown ? 0.035 : 0.065);
          const lz = troughZ + oz;
          const pointsOut = Math.cos(rawYaw) * (-innerSign) > 0.35;
          const yaw = pointsOut
            ? ((seed % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + (((seed % 9) - 4) * 0.14))
            : rawYaw;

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
  // 3. LEFT-FOREGROUND HOLLOW BRUSHED-STAINLESS CIRCULAR RECYCLING BIN
  //    Flush beside left planter nose (-26.34, 0, -2.35), 360°-finished drum!
  // ==========================================================================
  {
    const bx = -26.34;
    const bz = -2.35;
    const binR = 0.276;
    const binH = 0.885;

    const binAoMat = new THREE.MeshBasicMaterial({
      map: makeRadialAoTexture(THREE),
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });
    addMesh(new THREE.PlaneGeometry(0.84, 0.84), binAoMat, bx, floorY + 0.0315, bz, -Math.PI / 2, 0, 0);
    addMesh(new THREE.CylinderGeometry(binR + 0.008, binR + 0.012, 0.048, 24), darkBinPlinthMat, bx, floorY + 0.052, bz);

    const drumH = binH - 0.08;
    addMesh(new THREE.CylinderGeometry(binR, binR - 0.008, drumH, 24, 1, true), brushedSteelMat, bx, floorY + 0.076 + drumH * 0.5, bz);
    addMesh(new THREE.TorusGeometry(binR - 0.036, 0.036, 10, 24), brushedSteelMat, bx, floorY + binH - 0.016, bz, Math.PI / 2, 0, 0);
    addMesh(new THREE.CylinderGeometry(binR - 0.068, binR - 0.072, 0.066, 20, 1, true), binVoidMat, bx, floorY + binH - 0.042, bz);
    addMesh(new THREE.CircleGeometry(binR - 0.070, 20), binVoidMat, bx, floorY + binH - 0.068, bz, -Math.PI / 2, 0, 0);

    const decalTex = makeRecycleDecalTexture(THREE);
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTex,
      transparent: true,
      alphaTest: 0.15,
      roughness: 0.34,
      metalness: 0.06
    });
    const decalArcGeo = new THREE.CylinderGeometry(binR + 0.004, binR - 0.002, 0.56, 18, 1, true, -Math.PI * 0.34, Math.PI * 0.68);
    addMesh(decalArcGeo, decalMat, bx, floorY + 0.45, bz, 0, -Math.PI * 0.25, 0);
  }

  // ==========================================================================
  // 4. SEAMLESS OVERHEAD LG PROMENADE RECESSED WHITE CEILING, CONTINUOUS
  //    WARM-WHITE LED COVES & DARK SLATTED SIDE SOFFIT BRIDGES (y >= 3.84m)
  //    Aligns cleanly with zone-promenade.js's y=3.92 ceiling & z=±6.88..±9.62
  //    louvers — ZERO floating stub bulkheads or corridor blockers!
  // ==========================================================================
  {
    const cxMin = -28.95;
    const cxMax = -15.65;
    const cLen = cxMax - cxMin; // 13.30m
    const cMidX = (cxMin + cxMax) * 0.5;
    const ceilY = floorY + 3.84;

    // Warm recessed white plaster central panel (flush below zone-promenade's 3.92 slab!)
    addMesh(new THREE.BoxGeometry(cLen, 0.10, 10.36), ceilPlasterMat, cMidX, ceilY + 0.05, 0.0);

    // Continuous glowing warm-white LED cove light strips along BOTH edges (bloom-calibrated 1.85!)
    const ledGeo = new THREE.BoxGeometry(cLen, 0.055, 0.15);
    const coveLipGeo = new THREE.BoxGeometry(cLen, 0.08, 0.06);
    for (const side of [-1, 1]) {
      const lz = side * 5.20;
      addMesh(ledGeo, warmLedCoveMat, cMidX, ceilY - 0.015, lz);
      addMesh(coveLipGeo, whiteBulkheadMat, cMidX, ceilY + 0.02, lz - side * 0.085);
    }

    // Dark charcoal slatted metallic side soffit bridges cleanly sealing z = ±5.26..±7.02 (meets zone-promenade's z=±6.88 louvers!)
    const bridgeW = 1.82;
    const bridgeBackGeo = new THREE.BoxGeometry(cLen, 0.08, bridgeW);
    const slatGeo = new THREE.BoxGeometry(cLen, 0.075, 0.068);
    for (const side of [-1, 1]) {
      const midZ = side * (5.26 + bridgeW * 0.5);
      addMesh(bridgeBackGeo, louverBackingMat, cMidX, ceilY + 0.14, midZ);
      for (let s = 0; s < 8; s++) {
        const sz = side * (5.36 + s * 0.22);
        addMesh(slatGeo, louverSlatMat, cMidX, ceilY + 0.05, sz);
      }
    }

    // Continuous warm LED accent coves extending down the main East LG Promenade soffit rim (x=-15.65..+11.0, z=±6.82)
    const eastLen = 26.65;
    const eastMidX = (-15.65 + 11.0) * 0.5;
    const eastLedGeo = new THREE.BoxGeometry(eastLen, 0.05, 0.12);
    for (const side of [-1, 1]) {
      addMesh(eastLedGeo, warmLedCoveMat, eastMidX, floorY + 4.02, side * 6.82);
    }

    // Crisp slim overhead architectural soffit return at x=-15.65 (strictly overhead y=3.84..4.18, clear of escalators!)
    addMesh(new THREE.BoxGeometry(0.14, 0.34, 14.0), whiteBulkheadMat, cxMax + 0.04, ceilY + 0.17, 0.0);
  }

  // ==========================================================================
  // 5. DOUBLE-SIDED GEOGRAPHICALLY ACCURATE SLATE-BLUE HANGING 'PROMENADE LG'
  //    SIGN AHEAD (x=-18.2, y=3.36, z=0.3) — SEPARATE WEST & EAST FACE ARROWS!
  // ==========================================================================
  {
    const sx = -18.2;
    const sy = floorY + 3.36;
    const sz = 0.30;
    const signW = 2.48;
    const signH = 0.38;
    const signD = 0.075;

    // West-facing face (seen walking East +X toward Rainforest/Oval; North=-Z is LEFT)
    const westTex = makePromenadeLgSignTexture(THREE, {
      p1Top: '←  Toilet  •  Lift',
      p1Bot: '←  1 Utama E  •  MRT',
      p2Top: '↑  Rainforest  •  The Oval',
      p2Bot: '↑  Central Escalators'
    });
    // East-facing face (seen in ROAM-11 walking West -X toward Old Wing/MRT; North=-Z is RIGHT)
    const eastTex = makePromenadeLgSignTexture(THREE, {
      p1Top: '↑  Centre Court  •  1UE',
      p1Bot: '↑  One World  •  MRT',
      p2Top: '→  Toilet  •  Lift',
      p2Bot: '←  Sealantis Dive'
    });
    const westFaceMat = new THREE.MeshStandardMaterial({
      map: westTex,
      emissive: '#e0f2fe',
      emissiveMap: westTex,
      emissiveIntensity: 0.42,
      roughness: 0.30,
      metalness: 0.06
    });
    const eastFaceMat = new THREE.MeshStandardMaterial({
      map: eastTex,
      emissive: '#e0f2fe',
      emissiveMap: eastTex,
      emissiveIntensity: 0.42,
      roughness: 0.30,
      metalness: 0.06
    });
    const signEdgeMat = new THREE.MeshStandardMaterial({ color: '#354b62', roughness: 0.40, metalness: 0.40 });

    // With rotY = +PI/2: local +Z (mat index 4) faces East (+X), local -Z (mat index 5) faces West (-X)!
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(signW, signH, signD),
      [signEdgeMat, signEdgeMat, signEdgeMat, signEdgeMat, eastFaceMat, westFaceMat]
    );
    board.position.set(sx, sy, sz);
    board.rotation.set(0, Math.PI / 2, 0);
    board.castShadow = false;
    board.receiveShadow = false;
    root.add(board);

    const ceilAtSignY = floorY + 3.84;
    const rodH = Math.max(0.10, ceilAtSignY - (sy + signH * 0.5));
    const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, rodH, 8);
    const escGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.014, 10);
    for (const dz of [-0.90, +0.90]) {
      addMesh(rodGeo, brushedSteelMat, sx, sy + signH * 0.5 + rodH * 0.5, sz + dz);
      addMesh(escGeo, brushedSteelMat, sx, ceilAtSignY - 0.007, sz + dz);
    }
  }

  // ==========================================================================
  // 6. FLUSH PERIMETER STOREFRONT DRESSINGS AT REAL PROMENADE LOTS (|z| >= 9.22)
  //    100% strictly behind walkable corridor boundary (|z| <= 9.0) —
  //    ZERO corridor wall cells, ZERO NPC overlap, masks legacy Wok Hey/BCH trim!
  // ==========================================================================

  // --- 6A. NORTH LG210 'HP EXPERIENCE STORE' (x ∈ [-27.5, -17.9], z <= -9.22) ---
  {
    const xMin = -27.5;
    const xMax = -17.9;
    const w = xMax - xMin; // 9.6m
    const cx = (xMin + xMax) * 0.5; // -22.7

    // Overhead HP cyan-blue architectural fascia bulkhead (y=2.84..3.88, z=-9.85..-9.22):
    // Cleanly engulfs legacy Wok Hey overhang & 3 red lanterns (y=2.88..3.54, z=-9.81..-9.25)!
    const fasciaH = 1.04;
    const fasciaCy = floorY + 2.84 + fasciaH * 0.5;
    const hpFasciaTex = makeHpFasciaTexture(THREE);
    const hpFasciaMat = new THREE.MeshStandardMaterial({
      map: hpFasciaTex,
      emissive: '#ffffff',
      emissiveMap: hpFasciaTex,
      emissiveIntensity: 0.28,
      roughness: 0.24,
      metalness: 0.14
    });
    addMesh(new THREE.BoxGeometry(w, fasciaH, 0.64), hpBlueMat, cx, fasciaCy, -9.54);
    addMesh(new THREE.PlaneGeometry(w - 0.06, fasciaH - 0.08), hpFasciaMat, cx, fasciaCy, -9.215);

    // Sleek HP blue perimeter flanking jambs flush at z = -9.45 (strictly behind walkable z = -9.0!)
    addMesh(new THREE.BoxGeometry(0.28, 2.84, 0.42), hpBlueMat, xMin + 0.14, floorY + 1.42, -9.46);
    addMesh(new THREE.BoxGeometry(0.28, 2.84, 0.42), hpBlueMat, xMax - 0.14, floorY + 1.42, -9.46);

    // Bright recessed cool-lit HP Showroom Room STRICTLY INSIDE LG210 (z ∈ [-10.30, -9.35], |z| >= 9.35 >> 9.0!)
    const hpBackZ = -10.30;
    const hpDepth = 0.96;
    const hpMidZ = -9.82;
    addMesh(new THREE.BoxGeometry(w - 0.16, 0.06, hpDepth), crispWhiteMat, cx, floorY + 0.035, hpMidZ);
    addMesh(new THREE.BoxGeometry(w - 0.16, 0.08, hpDepth), brightShowroomCeilMat, cx, floorY + 2.82, hpMidZ);

    // Bright white HP step-and-repeat wall + glowing dark-navy OmniBook backdrop at z = -10.28!
    const hpBackTex = makeHpBackwallTexture(THREE);
    const hpBackMat = new THREE.MeshStandardMaterial({
      map: hpBackTex,
      emissive: '#ffffff',
      emissiveMap: hpBackTex,
      emissiveIntensity: 0.46,
      roughness: 0.30
    });
    addMesh(new THREE.PlaneGeometry(w - 0.32, 2.76), hpBackMat, cx, floorY + 1.42, hpBackZ + 0.02);

    // Bright sunlit white HP step-and-repeat interior East return wall facing West (-X) straight at POV-19!
    const hpSideTex = makeHpSideWallTexture(THREE);
    const hpSideMat = new THREE.MeshStandardMaterial({
      map: hpSideTex,
      emissive: '#ffffff',
      emissiveMap: hpSideTex,
      emissiveIntensity: 0.48,
      roughness: 0.30
    });
    addMesh(new THREE.PlaneGeometry(hpDepth - 0.06, 2.76), hpSideMat, xMax - 0.29, floorY + 1.42, hpMidZ, 0, -Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(hpDepth - 0.06, 2.76), hpSideMat, xMin + 0.29, floorY + 1.42, hpMidZ, 0, Math.PI / 2, 0);

    // Frameless clear glass storefront channel flush at z = -9.36
    addMesh(new THREE.PlaneGeometry(w - 0.56, 2.76), clearGlassMat, cx, floorY + 1.42, -9.36);

    // 3D Warm Light-Oak Experience Counter & 6 Glowing Laptops/Monitors recessed INSIDE LG210 (z = -9.74)
    const cZ = -9.74;
    addMesh(new THREE.BoxGeometry(8.2, 0.065, 0.54), warmTimberMat, cx, floorY + 0.90, cZ);
    addMesh(new THREE.BoxGeometry(8.1, 0.84, 0.46), crispWhiteMat, cx, floorY + 0.45, cZ - 0.02);

    const hpScrTex = makeHpScreenTexture(THREE);
    const hpScrMat = new THREE.MeshStandardMaterial({
      map: hpScrTex,
      emissive: '#bae6fd',
      emissiveMap: hpScrTex,
      emissiveIntensity: 1.05,
      roughness: 0.16
    });
    const lapBaseGeo = new THREE.BoxGeometry(0.36, 0.018, 0.24);
    const lapLidGeo = new THREE.BoxGeometry(0.36, 0.24, 0.014);
    const lapScrGeo = new THREE.PlaneGeometry(0.33, 0.21);
    for (let d = 0; d < 6; d++) {
      const dx = -25.8 + d * 1.42; // spans -25.8 .. -18.70 (2 laptops + 1 wide monitor squarely in POV-19 sx=0..9%!)
      if (d === 1 || d === 3 || d === 5) {
        addMesh(new THREE.BoxGeometry(0.18, 0.014, 0.14), silverFrameMat, dx, floorY + 0.94, cZ - 0.02);
        addMesh(new THREE.BoxGeometry(0.04, 0.18, 0.03), silverFrameMat, dx, floorY + 1.03, cZ - 0.06);
        addMesh(new THREE.BoxGeometry(0.60, 0.36, 0.022), matteBlackMat, dx, floorY + 1.23, cZ - 0.04);
        addMesh(new THREE.PlaneGeometry(0.56, 0.32), hpScrMat, dx, floorY + 1.23, cZ - 0.027);
      } else {
        addMesh(lapBaseGeo, silverFrameMat, dx, floorY + 0.942, cZ + 0.04);
        addMesh(lapLidGeo, silverFrameMat, dx, floorY + 1.06, cZ - 0.09, -0.22, 0, 0);
        addMesh(lapScrGeo, hpScrMat, dx, floorY + 1.06, cZ - 0.081, -0.22, 0, 0);
      }
    }
  }

  // --- 6B. SOUTH LG211A '36 YITING' CHINESE RESTAURANT (x ∈ [-27.5, -19.9], z >= +9.22) ---
  {
    const xMin = -27.5;
    const xMax = -19.9;
    const w = xMax - xMin; // 7.6m
    const cx = (xMin + xMax) * 0.5; // -23.7

    // Overhead sage-green fascia w/ selective golden '東城 36 YITING' (visible in sx=94..100% AND full-width!)
    const fasciaH = 0.94;
    const fasciaCy = floorY + 2.94 + fasciaH * 0.5;
    const c36Fas = makeChinese36FasciaTextures(THREE);
    const c36FasMat = new THREE.MeshStandardMaterial({
      map: c36Fas.map,
      emissive: '#ffffff',
      emissiveMap: c36Fas.emissiveMap,
      emissiveIntensity: 1.25,
      roughness: 0.34
    });
    addMesh(new THREE.BoxGeometry(w, fasciaH, 0.62), greenFasciaMat, cx, fasciaCy, +9.54);
    addMesh(new THREE.PlaneGeometry(w - 0.06, fasciaH - 0.06), c36FasMat, cx, fasciaCy, +9.225, 0, Math.PI, 0);

    // Delicate gilded Chinese diamond wood-lattice upper transom flush at z = +9.28 (y=2.24..2.94)
    const transTex = makeChinese36TransomTexture(THREE);
    const transMat = new THREE.MeshStandardMaterial({
      map: transTex,
      emissive: '#ffe8b2',
      emissiveMap: transTex,
      emissiveIntensity: 0.48,
      roughness: 0.34
    });
    addMesh(new THREE.PlaneGeometry(w - 0.16, 0.68), transMat, cx, floorY + 2.59, +9.28, 0, Math.PI, 0);

    // Warm-lit Chinese dining room interior backwall flush at z = +9.48 (cleanly masks dark-brown boarded slats behind it!)
    const dinTex = makeChinese36DiningInteriorTexture(THREE);
    const dinMat = new THREE.MeshStandardMaterial({
      map: dinTex,
      emissive: '#ffdca0',
      emissiveMap: dinTex,
      emissiveIntensity: 0.56,
      roughness: 0.40
    });
    addMesh(new THREE.PlaneGeometry(w - 0.16, 2.20), dinMat, cx, floorY + 1.12, +9.48, 0, Math.PI, 0);

    // Recessed dark-bronze architectural glass mullions & warm-tinted glass at z = +9.25 (strictly behind z = +9.0!)
    addMesh(new THREE.PlaneGeometry(w - 0.16, 2.12), warmBronzeGlassMat, cx, floorY + 1.16, +9.25, 0, Math.PI, 0);
    const slimMullGeo = new THREE.BoxGeometry(0.045, 2.90, 0.08);
    for (let m = 0; m <= 5; m++) {
      const mx = xMin + 0.10 + (m / 5) * (w - 0.20);
      addMesh(slimMullGeo, darkBronzeMat, mx, floorY + 1.47, +9.27);
    }
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.06, 0.09), darkBronzeMat, cx, floorY + 2.24, +9.27);
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.018, 0.095), gildedWoodMat, cx, floorY + 2.275, +9.265);
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.12, 0.10), darkBronzeMat, cx, floorY + 0.06, +9.28);

    // Real 3D glowing warm silk hanging Chinese lanterns & walnut tables right behind the glass (z = +9.35..+9.37)!
    const lanternBodyGeo = new THREE.CylinderGeometry(0.10, 0.088, 0.22, 12);
    const lanternCapGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.03, 10);
    const lanternCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.30, 6);
    for (const lx of [-26.2, -24.6, -23.0, -21.5, -20.65, -20.22]) {
      addMesh(lanternCordGeo, darkBronzeMat, lx, floorY + 2.08, +9.35);
      addMesh(lanternBodyGeo, warmLanternMat, lx, floorY + 1.84, +9.35);
      addMesh(lanternCapGeo, darkBronzeMat, lx, floorY + 1.96, +9.35);
      addMesh(lanternCapGeo, darkBronzeMat, lx, floorY + 1.72, +9.35);
    }
    const tblTopGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 12);
    const tblPedGeo = new THREE.CylinderGeometry(0.045, 0.11, 0.70, 10);
    const tblLampGeo = new THREE.CylinderGeometry(0.042, 0.055, 0.15, 10);
    for (const tx of [-25.3, -22.8, -20.38]) {
      addMesh(tblTopGeo, darkWalnutMat, tx, floorY + 0.72, +9.36);
      addMesh(tblPedGeo, darkBronzeMat, tx, floorY + 0.37, +9.36);
      addMesh(tblLampGeo, warmLanternMat, tx, floorY + 0.82, +9.36);
    }
  }

  // --- 6C. SOUTH LG211B 'vivo FLAGSHIP' (x ∈ [-19.78, -12.30], z >= +9.22) ---
  {
    const xMin = -19.78;
    const xMax = -12.30;
    const w = xMax - xMin; // 7.48m
    const cx = (xMin + xMax) * 0.5; // -16.04

    // Recessed darker brushed slate-metallic fascia w/ selective bright-white backlit 'vivo' wordmark
    // Also cleanly engulfs eastern end of legacy Bee Cheng Hiang red trim (x <= -12.8)!
    const fasciaH = 0.94;
    const fasciaCy = floorY + 2.94 + fasciaH * 0.5;
    const vivoFas = makeVivoFasciaTextures(THREE);
    const vivoFasMat = new THREE.MeshStandardMaterial({
      map: vivoFas.map,
      emissive: '#ffffff',
      emissiveMap: vivoFas.emissiveMap,
      emissiveIntensity: 1.45,
      roughness: 0.28,
      metalness: 0.36
    });
    addMesh(new THREE.BoxGeometry(w, fasciaH, 0.62), slateFasciaFrameMat, cx, fasciaCy, +9.54);
    addMesh(new THREE.PlaneGeometry(w - 0.08, fasciaH - 0.06), vivoFasMat, cx, fasciaCy, +9.225, 0, Math.PI, 0);

    // 2 physical 3D minimalist white smartphone experience tables recessed cleanly INSIDE LG211B (z = +10.12)
    for (const tx of [cx - 1.75, cx + 1.75]) {
      addMesh(new THREE.BoxGeometry(1.75, 0.84, 0.52), crispWhiteMat, tx, floorY + 0.42, +10.12);
      addMesh(new THREE.BoxGeometry(1.82, 0.05, 0.58), silverFrameMat, tx, floorY + 0.86, +10.12);
    }
  }

  return { group };
}
