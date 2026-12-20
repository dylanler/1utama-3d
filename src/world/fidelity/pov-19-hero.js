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

import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['LG210', 'LG211A'];

function makeCanvasTexture(THREE, w, h, drawFn, opts = {}) {
  if (typeof document === 'undefined') {
    const tex = new THREE.DataTexture(new Uint8Array([235, 230, 220, 255]), 1, 1);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }
  const canvas = document.createElement('canvas');
  const s = getTierTexScale();
  const rw = Math.max(64, Math.round(w * s));
  const rh = Math.max(64, Math.round(h * s));
  canvas.width = rw;
  canvas.height = rh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    if (rw !== w || rh !== h) {
      ctx.save();
      ctx.scale(rw / w, rh / h);
      drawFn(ctx, w, h);
      ctx.restore();
    } else {
      drawFn(ctx, w, h);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (opts.isSignage) {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  } else {
    tex.anisotropy = 2;
    if (opts.repeatX || opts.repeatY) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(opts.repeatX || 1, opts.repeatY || 1);
    }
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
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.fillStyle = '#9d8d73';
    c.fillRect(0, 0, w, h);

    const rows = 16;
    const cols = 6;
    const rh = h / rows;
    const cw = w / cols;
    const palette = ['#e4d8bf', '#dfd2b8', '#e7dcc5', '#daccb1', '#e5d9c0', '#e0d3b9'];

    for (let r = 0; r < rows; r++) {
      const xShift = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const tx = col * cw + xShift;
        const ty = r * rh;
        const idx = Math.abs((r * 7 + col * 13) % palette.length);
        const grad = c.createLinearGradient(tx, ty, tx + cw, ty + rh);
        grad.addColorStop(0, palette[idx]);
        grad.addColorStop(0.55, palette[(idx + 1) % palette.length]);
        grad.addColorStop(1, palette[(idx + 2) % palette.length]);
        c.fillStyle = grad;
        c.fillRect(tx + 1.5, ty + 1.5, cw - 3, rh - 3);

        // Subtle natural travertine mineral veining across each porcelain plank
        c.strokeStyle = (r + col) % 2 === 0 ? 'rgba(165, 146, 118, 0.14)' : 'rgba(255, 250, 238, 0.16)';
        c.lineWidth = 1.0;
        c.beginPath();
        const vy = ty + 7 + ((r * 19 + col * 31) % Math.max(6, Math.floor(rh - 12)));
        c.moveTo(tx + 4, vy);
        c.quadraticCurveTo(tx + cw * 0.5, vy + (((r + col) % 3) - 1) * 3.5, tx + cw - 4, vy + 1.5);
        c.stroke();

        // Crisp satin porcelain top bevel highlight & lower micro-shadow
        c.fillStyle = 'rgba(255, 250, 240, 0.34)';
        c.fillRect(tx + 1.5, ty + 1.5, cw - 3, 1.5);
        c.fillStyle = 'rgba(124, 108, 84, 0.28)';
        c.fillRect(tx + 1.5, ty + rh - 3, cw - 3, 1.5);
      }
    }

    for (let i = 0; i < 550; i++) {
      const px = (i * 397) % w;
      const py = (i * 751) % h;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,248,234,0.12)' : 'rgba(148,132,108,0.12)';
      c.fillRect(px, py, 2, 1.5);
    }
  }, { repeatX: 10.0, repeatY: 4.6 });
}

function makePlanterConcreteTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#9a9c9e');
    g.addColorStop(0.14, '#8d9093');
    g.addColorStop(0.82, '#7d8084');
    g.addColorStop(0.95, '#686b6f');
    g.addColorStop(1, '#585b5f');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Honed architectural concrete fine aggregate & mineral fleck
    for (let i = 0; i < 1600; i++) {
      const x = (i * 193) % w;
      const y = (i * 317) % h;
      const r = 1 + (i % 3);
      c.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(24,26,30,0.05)';
      c.fillRect(x, y, r * 2.5, r);
    }

    // Crisp chamfered vertical architectural expansion-joint reveals
    for (const gx of [128, 256, 384]) {
      c.fillStyle = 'rgba(32, 35, 39, 0.44)';
      c.fillRect(gx, 0, 3, h);
      c.fillStyle = 'rgba(232, 236, 240, 0.22)';
      c.fillRect(gx + 3, 0, 1.5, h);
    }
    // Realistic coping overhang contact shadow at top
    const topSh = c.createLinearGradient(0, 0, 0, 48);
    topSh.addColorStop(0, 'rgba(18, 20, 24, 0.38)');
    topSh.addColorStop(1, 'rgba(18, 20, 24, 0.0)');
    c.fillStyle = topSh;
    c.fillRect(0, 0, w, 48);

    // Subtle kick-plinth recess shadow at base
    const botSh = c.createLinearGradient(0, h - 32, 0, h);
    botSh.addColorStop(0, 'rgba(18, 20, 24, 0.0)');
    botSh.addColorStop(1, 'rgba(18, 20, 24, 0.28)');
    c.fillStyle = botSh;
    c.fillRect(0, h - 32, w, 32);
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

function makeVariegatedLeafTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.save();
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.99);
    c.bezierCurveTo(w * 0.22, h * 0.78, w * 0.12, h * 0.42, w * 0.30, h * 0.12);
    c.quadraticCurveTo(w * 0.44, h * 0.02, w * 0.50, h * 0.005);
    c.quadraticCurveTo(w * 0.56, h * 0.02, w * 0.70, h * 0.12);
    c.bezierCurveTo(w * 0.88, h * 0.42, w * 0.78, h * 0.78, w * 0.5, h * 0.99);
    c.closePath();

    const bladeGrad = c.createLinearGradient(0, h, 0, 0);
    bladeGrad.addColorStop(0, '#36682c');
    bladeGrad.addColorStop(0.45, '#5b9444');
    bladeGrad.addColorStop(1, '#79b355');
    c.fillStyle = bladeGrad;
    c.fill();
    c.clip();

    // Creamy-lime variegated Dracaena / Aglaonema center stripe
    const varGrad = c.createLinearGradient(w * 0.28, 0, w * 0.72, 0);
    varGrad.addColorStop(0.0, 'rgba(220, 248, 178, 0.0)');
    varGrad.addColorStop(0.32, 'rgba(225, 250, 184, 0.72)');
    varGrad.addColorStop(0.50, 'rgba(246, 255, 222, 0.92)');
    varGrad.addColorStop(0.68, 'rgba(225, 250, 184, 0.72)');
    varGrad.addColorStop(1.0, 'rgba(220, 248, 178, 0.0)');
    c.fillStyle = varGrad;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = 'rgba(255, 255, 236, 0.82)';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.99);
    c.lineTo(w * 0.5, h * 0.04);
    c.stroke();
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
    fitFillText(c, 'RECYCLE', w * 0.5, padY + 52, bw - 76);
    c.font = '700 17px "Inter", sans-serif';
    c.fillStyle = '#3b7e21';
    fitFillText(c, 'KITAR SEMULA', w * 0.5, padY + 82, bw - 76);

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
    c.font = '700 17px "Inter", sans-serif';
    c.textAlign = 'center';
    fitFillText(c, 'PAPER  •  PLASTIC  •  CANS', w * 0.5, padY + bh - 46, bw - 60);
    c.fillStyle = 'rgba(220, 252, 231, 0.86)';
    c.font = '700 13px "Montserrat", "Inter", sans-serif';
    fitFillText(c, '1 UTAMA  •  GREEN INITIATIVE', w * 0.5, padY + bh - 22, bw - 64);
  }, { isSignage: true });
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

    // Subtle architectural recessed plaster shadow-line panel seams
    c.strokeStyle = 'rgba(130, 122, 108, 0.22)';
    c.lineWidth = 2;
    for (const py of [128, 384]) {
      c.beginPath();
      c.moveTo(0, py);
      c.lineTo(w, py);
      c.stroke();
    }
    for (const px of [256]) {
      c.beginPath();
      c.moveTo(px, 0);
      c.lineTo(px, h);
      c.stroke();
    }

    // Concealed brass sprinkler escutcheons & smoke-detector discs
    for (const sx of [128, 384]) {
      c.fillStyle = '#b4aea2';
      c.beginPath();
      c.arc(sx, h * 0.5, 4.5, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#7e7970';
      c.beginPath();
      c.arc(sx, h * 0.5, 2.1, 0, Math.PI * 2);
      c.fill();
    }
  }, { repeatX: 2, repeatY: 1 });
}

function makeHpFasciaTexture(THREE) {
  return makeCanvasTexture(THREE, 2048, 512, (c, w, h) => {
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

    // Subtle vertical architectural composite-panel seam lines
    c.fillStyle = 'rgba(0, 56, 94, 0.24)';
    for (const sx of [512, 1024, 1536]) {
      c.fillRect(sx, 0, 2, h);
    }

    c.fillStyle = '#e0f2fe';
    c.fillRect(0, h - 18, w, 18);

    // Subtle official Lot LG210 tag at upper-right
    c.fillStyle = 'rgba(255, 255, 255, 0.16)';
    c.beginPath();
    c.roundRect(w - 196, 26, 152, 46, 8);
    c.fill();
    c.fillStyle = '#e0f2fe';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 22px "Inter", sans-serif';
    fitFillText(c, 'LOT LG210', w - 120, 50, 134);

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
      fitFillText(c, 'hp', bx - 4, h * 0.5 + 6, r * 1.6);
    };
    drawBadge(340, 100);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.font = '800 84px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'HP EXPERIENCE STORE', 476, h * 0.42, 780);
    c.fillStyle = '#d4f1ff';
    c.font = '700 38px "Inter", sans-serif';
    fitFillText(c, 'SPECTRE  •  OMNIBOOK AI PC  •  OMEN GAMING', 476, h * 0.71, 780);

    // East visible POV-19 perimeter slice: shifted cleanly inside >= 8% right margin
    drawBadge(1460, 88);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '800 64px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'HP STORE', 1576, h * 0.43, 304);
    c.fillStyle = '#d4f1ff';
    c.font = '700 32px "Inter", sans-serif';
    fitFillText(c, 'OMNIBOOK • AI PC', 1576, h * 0.69, 304);
  }, { isSignage: true });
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
        fitFillText(c, 'hp', rx - 1, ry + 1, 32);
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
      fitFillText(c, 'hp', p.sx + 43, sy + 60, 32);

      c.fillStyle = '#ffffff';
      c.textAlign = 'left';
      c.font = '800 20px "Montserrat", "Inter", sans-serif';
      fitFillText(c, p.title, p.sx + 20, sy + 122, p.sw * 0.44);
      c.fillStyle = '#93c5fd';
      c.font = '600 13px "Inter", sans-serif';
      fitFillText(c, p.sub, p.sx + 20, sy + 150, p.sw * 0.44);
    }

    c.fillStyle = '#edf2f7';
    c.fillRect(0, 380, w, 132);
    c.fillStyle = '#cbd5e1';
    c.fillRect(0, 380, w, 5);
  }, { isSignage: true });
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
        fitFillText(c, 'hp', rx - 1, ry + 1, 38);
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
    fitFillText(c, 'HP OmniBook', w * 0.5, sy + 78, sw * 0.84);
    c.fillStyle = '#93c5fd';
    c.font = '700 20px "Inter", sans-serif';
    fitFillText(c, 'AI PC  •  PAVILION  •  OMEN', w * 0.5, sy + 124, sw * 0.84);
    c.fillStyle = '#38bdf8';
    c.fillRect(w * 0.5 - 88, sy + 152, 176, 8);
  }, { isSignage: true });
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

function makeHpPosterLightboxTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 1024, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#09142b');
    bg.addColorStop(0.52, '#132852');
    bg.addColorStop(1, '#071022');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const glow = c.createRadialGradient(w * 0.5, h * 0.48, 24, w * 0.5, h * 0.48, 260);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.62)');
    glow.addColorStop(0.55, 'rgba(37, 99, 235, 0.24)');
    glow.addColorStop(1, 'rgba(9, 20, 43, 0.0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // HP white circle roundel at top
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(w * 0.5, 118, 52, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#0096d6';
    c.font = 'italic 900 56px "Montserrat", "Inter", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    fitFillText(c, 'hp', w * 0.5 - 2, 122, 82);

    c.fillStyle = '#ffffff';
    c.font = '800 44px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'OmniBook Ultra', w * 0.5, 224, w - 64);
    c.fillStyle = '#7dd3fc';
    c.font = '700 24px "Inter", sans-serif';
    fitFillText(c, 'NEXT-GEN AI PC SERIES', w * 0.5, 274, w - 72);

    // Sleek angled AI laptop silhouette
    c.save();
    c.translate(w * 0.5, h * 0.52);
    c.rotate(-0.14);
    c.fillStyle = '#e2e8f0';
    c.fillRect(-156, -108, 312, 198);
    const scrG = c.createLinearGradient(-146, -98, 146, 80);
    scrG.addColorStop(0, '#38bdf8');
    scrG.addColorStop(0.5, '#6366f1');
    scrG.addColorStop(1, '#1d4ed8');
    c.fillStyle = scrG;
    c.fillRect(-144, -96, 288, 174);
    c.fillStyle = '#cbd5e1';
    c.beginPath();
    c.moveTo(-158, 90);
    c.lineTo(156, 90);
    c.lineTo(192, 140);
    c.lineTo(-124, 140);
    c.closePath();
    c.fill();
    c.restore();

    // Bottom OMEN gaming & Copilot+ badge bar
    c.fillStyle = 'rgba(56, 189, 248, 0.16)';
    c.fillRect(38, h - 220, w - 76, 136);
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 3;
    c.strokeRect(38, h - 220, w - 76, 136);
    c.fillStyle = '#ffffff';
    c.font = '800 30px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'SPECTRE • OMEN • ENVY', w * 0.5, h - 172, w - 108);
    c.fillStyle = '#bae6fd';
    c.font = '600 21px "Inter", sans-serif';
    fitFillText(c, 'EXPERIENCE LIVE IN-STORE  •  LG210', w * 0.5, h - 122, w - 108);
  }, { isSignage: true });
}

function makeChinese36MenuTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 768, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#193b28');
    bg.addColorStop(0.28, '#142e20');
    bg.addColorStop(1, '#1c1712');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = '#d4af37';
    c.lineWidth = 6;
    c.strokeRect(18, 18, w - 36, h - 36);
    c.lineWidth = 2;
    c.strokeRect(28, 28, w - 56, h - 56);

    c.fillStyle = '#fde047';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '900 54px "Montserrat", "Inter", sans-serif';
    fitFillText(c, '東城 36 YITING', w * 0.5, 96, w - 92);
    c.fillStyle = '#d1fae5';
    c.font = '700 22px "Inter", sans-serif';
    fitFillText(c, 'CHEF SIGNATURE MENU', w * 0.5, 146, w - 92);

    c.fillStyle = '#d4af37';
    c.fillRect(88, 174, w - 176, 3);

    const items = [
      ['ROASTED PEKING DUCK', 'RM 138'],
      ['TRUFFLE XIAO LONG BAO', 'RM 28'],
      ['CLAYPOT BRAISED ABALONE', 'RM 168'],
      ['SZECHUAN CHILI SEA BASS', 'RM 96'],
      ['WOK-HEI GOLDEN FRIED RICE', 'RM 42'],
      ['OSMANTHUS JELLY & PU-ERH', 'RM 22']
    ];
    items.forEach(([name, price], i) => {
      const y = 232 + i * 74;
      c.fillStyle = '#fef9c3';
      c.textAlign = 'left';
      c.font = '700 21px "Inter", sans-serif';
      fitFillText(c, name, 54, y, w - 196);
      c.fillStyle = '#facc15';
      c.textAlign = 'right';
      c.font = '800 21px "Montserrat", "Inter", sans-serif';
      fitFillText(c, price, w - 54, y, 108);
      c.fillStyle = 'rgba(212, 175, 55, 0.25)';
      c.fillRect(54, y + 28, w - 108, 1.5);
    });

    c.fillStyle = '#a7f3d0';
    c.textAlign = 'center';
    c.font = '700 18px "Inter", sans-serif';
    fitFillText(c, 'LOT LG211A  •  PROMENADE LG  •  10AM–10PM', w * 0.5, h - 58, w - 88);
  }, { isSignage: true });
}

function makeVivoPhoneScreenTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0f172a');
    g.addColorStop(0.42, '#1d4ed8');
    g.addColorStop(1, '#38bdf8');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    const orb = c.createRadialGradient(w * 0.5, h * 0.42, 12, w * 0.5, h * 0.42, 118);
    orb.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    orb.addColorStop(0.45, 'rgba(96, 165, 250, 0.55)');
    orb.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
    c.fillStyle = orb;
    c.fillRect(0, 0, w, h);

    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 36px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'vivo', w * 0.5, 92, w - 44);
    c.fillStyle = '#dbeafe';
    c.font = '700 22px "Inter", sans-serif';
    fitFillText(c, 'X200 Pro', w * 0.5, h - 108, w - 44);
    c.fillStyle = '#93c5fd';
    c.font = '600 15px "Inter", sans-serif';
    fitFillText(c, 'ZEISS OPTICS', w * 0.5, h - 68, w - 44);
  }, { isSignage: true });
}

function makeChinese36FasciaTextures(THREE) {
  const draw = (c, w, h, emissiveOnly) => {
    if (emissiveOnly) {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, w, h);
    } else {
      const topG = c.createLinearGradient(0, 0, 0, 192);
      topG.addColorStop(0, '#2e6c47');
      topG.addColorStop(1, '#1e4e31');
      c.fillStyle = topG;
      c.fillRect(0, 0, w, 192);

      c.fillStyle = '#191b1f';
      c.fillRect(0, 192, w, 320);
      c.fillStyle = '#d4ac3a';
      c.fillRect(0, 188, w, 10);
      c.fillRect(0, h - 12, w, 12);

      // Traditional subtle gilded Chinese key-fret corner filigree on top emerald frieze
      c.strokeStyle = 'rgba(218, 178, 66, 0.42)';
      c.lineWidth = 4;
      for (let gx = 48; gx < w - 48; gx += 128) {
        c.strokeRect(gx, 42, 84, 104);
        c.strokeRect(gx + 16, 58, 52, 72);
      }

      // Subtle official Lot LG211A badge
      c.fillStyle = 'rgba(212, 172, 58, 0.16)';
      c.beginPath();
      c.roundRect(w - 216, 224, 172, 46, 8);
      c.fill();
      c.fillStyle = '#fde68a';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 22px "Inter", sans-serif';
      fitFillText(c, 'LOT LG211A', w - 130, 248, 152);
    }

    // 1. East visible POV-19 slice: compact glowing '東城 36 YITING' cleanly inside >= 8% left margin!
    {
      const cx = 372;
      if (emissiveOnly) {
        const halo = c.createRadialGradient(cx, 348, 8, cx, 348, 104);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
        c.fillStyle = halo;
        c.fillRect(cx - 112, 224, 224, 248);
      }
      c.fillStyle = '#fde047';
      c.font = '900 120px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, '36', cx, 332, 144);
      c.fillStyle = '#fef9c3';
      c.font = '800 44px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      fitFillText(c, '東城', cx - 76, 332, 124);
      c.textAlign = 'left';
      c.font = '800 40px "Montserrat", "Inter", sans-serif';
      fitFillText(c, 'YITING', cx + 76, 332, 196);
      c.fillStyle = emissiveOnly ? '#a7f3d0' : '#d1fae5';
      c.textAlign = 'center';
      c.font = '700 26px "Inter", sans-serif';
      fitFillText(c, 'CHINESE CUISINE', cx + 12, 424, 360);
    }

    // 2. Main centered lockup for 360° free-roam walkers in front of LG211A
    {
      const cx = w * 0.58;
      if (emissiveOnly) {
        const halo = c.createRadialGradient(cx, 348, 16, cx, 348, 176);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
        c.fillStyle = halo;
        c.fillRect(cx - 208, 204, 416, 288);
      }

      c.fillStyle = '#fde047';
      c.font = '900 200px "Montserrat", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      fitFillText(c, '36', cx, 356, 280);

      c.fillStyle = '#fef9c3';
      c.font = '800 72px "Noto Serif SC", "Microsoft YaHei", sans-serif';
      c.textAlign = 'right';
      fitFillText(c, '東城', cx - 156, 348, 220);

      c.textAlign = 'left';
      c.font = '800 76px "Montserrat", "Inter", sans-serif';
      fitFillText(c, 'YITING', cx + 152, 336, 500);
      c.fillStyle = emissiveOnly ? '#a7f3d0' : '#d1fae5';
      c.font = '600 36px "Inter", sans-serif';
      fitFillText(c, 'CHINESE CUISINE', cx + 156, 408, 500);
    }
  };
  return {
    map: makeCanvasTexture(THREE, 2048, 512, (c, w, h) => draw(c, w, h, false), { isSignage: true }),
    emissiveMap: makeCanvasTexture(THREE, 2048, 512, (c, w, h) => draw(c, w, h, true), { isSignage: true })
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

// Separate West-facing (walking East) & East-facing (walking West) textures so directional arrows NEVER mirror backwards!
function makePromenadeLgSignTexture(THREE, { p1Top, p1Bot, p2Top, p2Bot }) {
  return makeCanvasTexture(THREE, 1024, 256, (c, w, h) => {
    const bgG = c.createLinearGradient(0, 0, 0, h);
    bgG.addColorStop(0, '#557390');
    bgG.addColorStop(1, '#435f7a');
    c.fillStyle = bgG;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = '#a7bccf';
    c.lineWidth = 7;
    c.strokeRect(3.5, 3.5, w - 7, h - 7);

    // Left 1 Utama Promenade LG identity pill
    c.fillStyle = '#334c66';
    c.beginPath();
    c.roundRect(16, 18, 224, h - 36, 14);
    c.fill();

    // Signature 1 Utama Promenade dual-wave emblem
    c.strokeStyle = '#bae6fd';
    c.lineWidth = 5;
    for (const wy of [48, 62]) {
      c.beginPath();
      c.moveTo(82, wy);
      c.quadraticCurveTo(104, wy - 16, 126, wy);
      c.quadraticCurveTo(148, wy + 16, 170, wy);
      c.stroke();
    }

    c.fillStyle = '#dbeafe';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 24px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'PROMENADE', 128, 102, 196);

    c.fillStyle = '#ffffff';
    c.font = '900 76px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'LG', 128, 178, 196);

    // Two clean wayfinding destination panels with horizontal divider rule
    for (const [rx, rw] of [[256, 366], [636, 372]]) {
      c.fillStyle = '#39536e';
      c.beginPath();
      c.roundRect(rx, 18, rw, h - 36, 12);
      c.fill();
      c.fillStyle = 'rgba(186, 230, 253, 0.24)';
      c.fillRect(rx + 18, h * 0.5 - 1, rw - 36, 2);
    }

    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '700 30px "Inter", sans-serif';
    fitFillText(c, p1Top, 276, 82, 326);
    c.fillStyle = '#e0f2fe';
    c.font = '600 26px "Inter", sans-serif';
    fitFillText(c, p1Bot, 276, 172, 326);

    c.fillStyle = '#ffffff';
    c.font = '700 30px "Inter", sans-serif';
    fitFillText(c, p2Top, 656, 82, 328);
    c.fillStyle = '#e0f2fe';
    c.font = '600 26px "Inter", sans-serif';
    fitFillText(c, p2Bot, 656, 172, 328);
  }, { isSignage: true });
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
    const internedMat = Array.isArray(mat) ? mat.map((item) => internMaterial(item)) : internMaterial(mat);
    const m = new THREE.Mesh(geo, internedMat);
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
  const variegatedLeafTex = makeVariegatedLeafTexture(THREE);
  const variegatedLeafMat = new THREE.MeshStandardMaterial({
    map: variegatedLeafTex,
    alphaTest: 0.42,
    roughness: 0.34,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const woodStemMat = new THREE.MeshStandardMaterial({
    color: '#2c1e13',
    roughness: 0.88,
    metalness: 0.0
  });
  const brushedBrassFloorMat = new THREE.MeshStandardMaterial({
    color: '#b69553',
    roughness: 0.32,
    metalness: 0.72
  });
  const graniteTrimMat = new THREE.MeshStandardMaterial({
    color: '#484c52',
    roughness: 0.42,
    metalness: 0.14
  });
  const downlightTrimMat = new THREE.MeshStandardMaterial({
    color: '#d4cec2',
    roughness: 0.36,
    metalness: 0.42
  });
  const warmDownlightLensMat = new THREE.MeshStandardMaterial({
    color: '#fffdf2',
    emissive: '#ffefc2',
    emissiveIntensity: 1.65,
    roughness: 0.12
  });
  const hpCyanLedMat = new THREE.MeshStandardMaterial({
    color: '#bae6fd',
    emissive: '#38bdf8',
    emissiveIntensity: 1.45,
    roughness: 0.16
  });
  const vivoBlueLedMat = new THREE.MeshStandardMaterial({
    color: '#93c5fd',
    emissive: '#2563eb',
    emissiveIntensity: 1.55,
    roughness: 0.18
  });
  const porcelainWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f7f8fa',
    roughness: 0.22,
    metalness: 0.04
  });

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

    // Flush brushed-brass architectural expansion-joint strips & matte-granite storefront threshold trims (zero trip height!)
    const brassDivGeo = new THREE.PlaneGeometry(0.06, 18.2);
    addMesh(brassDivGeo, brushedBrassFloorMat, -27.95, floorY + 0.029, 0.0, -Math.PI / 2, 0, 0);
    addMesh(brassDivGeo, brushedBrassFloorMat, -19.55, floorY + 0.029, 0.0, -Math.PI / 2, 0, 0);
    const threshTrimGeo = new THREE.PlaneGeometry(39.6, 0.22);
    addMesh(threshTrimGeo, graniteTrimMat, -8.0, floorY + 0.0292, -9.08, -Math.PI / 2, 0, 0);
    addMesh(threshTrimGeo, graniteTrimMat, -8.0, floorY + 0.0292, +9.08, -Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 2. TWO SYMMETRICAL 360°-FINISHED RAISED MATTE-GREY LINEAR PLANTER WALLS +
  //    560 CURVED 3D TROPICAL BROADLEAF BLADES + BRUSHED STAINLESS HANDRAILS
  //    Span x ∈ [-26.06 .. -19.70] (6.36m) -> full 3.20m unobstructed apron
  //    before pr-up/dn-0 LG escalator mouths (xStart = -16.5)!
  // ==========================================================================
  {
    const pxMin = -26.06;
    const pxMax = -19.70;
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
    const railSaddleGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.032, 10);
    const railElbowGeo = new THREE.TorusGeometry(0.055, 0.024, 8, 10, Math.PI * 0.5);
    const railReturnStubGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 10);
    const cornerGuardGeo = new THREE.BoxGeometry(0.038, 0.785, 0.038);
    const copingShadowStripGeo = new THREE.BoxGeometry(pLen + 0.01, 0.018, pW + 0.015);
    const stemBaseGeo = new THREE.CylinderGeometry(0.018, 0.028, 0.065, 6);

    const planters = [
      { zCenter: -2.36, innerSign: +1 },
      { zCenter: +2.96, innerSign: -1 }
    ];

    for (let pi = 0; pi < planters.length; pi++) {
      const { zCenter, innerSign } = planters[pi];

      addMesh(new THREE.PlaneGeometry(pLen + 0.42, pW + 0.52), linearAoMat, pCx, floorY + 0.031, zCenter, -Math.PI / 2, 0, 0);
      addMesh(new THREE.BoxGeometry(pLen - 0.08, 0.118, pW - 0.09), kickPlinthMat, pCx, floorY + 0.087, zCenter);
      addMesh(new THREE.BoxGeometry(pLen, 0.790, pW), planterBodyMat, pCx, floorY + 0.540, zCenter);
      // Recessed dark architectural shadow-gap reveal directly under coping lip
      addMesh(copingShadowStripGeo, kickPlinthMat, pCx, floorY + 0.928, zCenter);
      // Brushed-stainless vertical corner bumper guards at all 4 planter corners (strictly within footprint!)
      for (const gx of [pxMin + 0.012, pxMax - 0.012]) {
        for (const gz of [zCenter - pW * 0.5 + 0.012, zCenter + pW * 0.5 - 0.012]) {
          addMesh(cornerGuardGeo, brushedSteelMat, gx, floorY + 0.540, gz);
        }
      }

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

      for (let st = 0; st < 4; st++) {
        const sx = pCx - railSpan * 0.42 + (st / 3) * (railSpan * 0.84);
        addMesh(railPostGeo, brushedSteelMat, sx, copingY + 0.078, railZ);
        addMesh(railFlangeGeo, brushedSteelMat, sx, copingY + 0.007, railZ);
        addMesh(railSaddleGeo, brushedSteelMat, sx, railY - 0.018, railZ, 0, 0, Math.PI / 2);
      }

      // Dense, multi-layered dark-green + variegated 3D curved tropical broadleaf canopy tucked cleanly inside coping rims
      const numClusters = 20;
      for (let ci = 0; ci < numClusters; ci++) {
        const t = ci / (numClusters - 1);
        const cx = pxMin + 0.24 + t * (pLen - 0.48);
        const baseY = floorY + 0.945;
        // Grounded dark woody rhizome/stem crown emerging from bark mulch (zero floating leaves!)
        addMesh(stemBaseGeo, woodStemMat, cx, baseY + 0.024, troughZ);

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
          const isVariegated = (ci + li) % 4 === 0 && !isCrown;
          const mat = isVariegated ? variegatedLeafMat : leafMats[(ci + li) % leafMats.length];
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
    // Machined brushed-stainless top/bottom drum stiffening beads & inner chute collar
    const binBeadGeo = new THREE.TorusGeometry(binR + 0.001, 0.007, 6, 20);
    addMesh(binBeadGeo, brushedSteelMat, bx, floorY + binH - 0.082, bz, Math.PI / 2, 0, 0);
    addMesh(binBeadGeo, brushedSteelMat, bx, floorY + 0.105, bz, Math.PI / 2, 0, 0);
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
  //    WARM-WHITE LED COVES & DARK SLATTED SIDE SOFFIT BRIDGES (>= floorY + 5.28m!)
  //    Clears ALL LG Promenade store signs (storeH=4.96m) with >= 32cm headroom!
  // ==========================================================================
  {
    const cxMin = -28.95;
    const cxMax = -15.65;
    const cLen = cxMax - cxMin; // 13.30m
    const cMidX = (cxMin + cxMax) * 0.5;
    const ceilY = floorY + 5.29;

    // Warm recessed white plaster central panel (bottom = 5.29m >= 5.28m, top = 5.38m < 5.40m slab!)
    addMesh(new THREE.BoxGeometry(cLen, 0.09, 10.36), ceilPlasterMat, cMidX, ceilY + 0.045, 0.0);

    // Continuous glowing warm-white LED cove light strips along BOTH edges (bottom = 5.2825m >= 5.28m!)
    const ledGeo = new THREE.BoxGeometry(cLen, 0.045, 0.15);
    const coveLipGeo = new THREE.BoxGeometry(cLen, 0.06, 0.06);
    for (const side of [-1, 1]) {
      const lz = side * 5.20;
      addMesh(ledGeo, warmLedCoveMat, cMidX, ceilY + 0.015, lz);
      addMesh(coveLipGeo, whiteBulkheadMat, cMidX, ceilY + 0.03, lz - side * 0.085);
    }

    // Dark charcoal slatted metallic side soffit bridges cleanly sealing z = ±5.26..±7.02 (bottom = 5.2825m!)
    const bridgeW = 1.82;
    const bridgeBackGeo = new THREE.BoxGeometry(cLen, 0.05, bridgeW);
    const slatGeo = new THREE.BoxGeometry(cLen, 0.055, 0.068);
    for (const side of [-1, 1]) {
      const midZ = side * (5.26 + bridgeW * 0.5);
      addMesh(bridgeBackGeo, louverBackingMat, cMidX, ceilY + 0.08, midZ);
      for (let s = 0; s < 8; s++) {
        const sz = side * (5.36 + s * 0.22);
        addMesh(slatGeo, louverSlatMat, cMidX, ceilY + 0.02, sz);
      }
    }

    // Continuous warm LED accent coves extending down the main East LG Promenade soffit rim (bottom = 5.2825m!)
    const eastLen = 26.65;
    const eastMidX = (-15.65 + 11.0) * 0.5;
    const eastLedGeo = new THREE.BoxGeometry(eastLen, 0.045, 0.12);
    for (const side of [-1, 1]) {
      addMesh(eastLedGeo, warmLedCoveMat, eastMidX, floorY + 5.305, side * 6.82);
    }

    // Crisp slim overhead architectural soffit return at x=-15.65 (y=5.29..5.39m, clear of escalators!)
    addMesh(new THREE.BoxGeometry(0.14, 0.10, 14.0), whiteBulkheadMat, cxMax + 0.04, ceilY + 0.05, 0.0);

    // Lightweight 3D recessed circular architectural downlights along central plaster ceiling (strictly y >= 5.284m!)
    const dlTrimGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.010, 10);
    const dlLensGeo = new THREE.CylinderGeometry(0.074, 0.074, 0.012, 10);
    for (let dx = -27.4; dx <= -16.8; dx += 2.65) {
      for (const dz of [-2.45, +2.45]) {
        addMesh(dlTrimGeo, downlightTrimMat, dx, ceilY - 0.001, dz);
        addMesh(dlLensGeo, warmDownlightLensMat, dx, ceilY - 0.002, dz);
      }
    }
  }

  // ==========================================================================
  // 5. DOUBLE-SIDED GEOGRAPHICALLY ACCURATE SLATE-BLUE HANGING 'PROMENADE LG'
  //    SIGN AHEAD (x=-18.2, y=3.88, z=0.3) — SEPARATE WEST & EAST FACE ARROWS!
  // ==========================================================================
  {
    const sx = -18.2;
    const sy = floorY + 3.88;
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
      [signEdgeMat, signEdgeMat, signEdgeMat, signEdgeMat, eastFaceMat, westFaceMat].map((m) => internMaterial(m))
    );
    board.position.set(sx, sy, sz);
    board.rotation.set(0, Math.PI / 2, 0);
    board.castShadow = false;
    board.receiveShadow = false;
    root.add(board);

    // Sleek extruded brushed-aluminum top & bottom frame rails + clevis rod mounts
    const railTrimGeo = new THREE.BoxGeometry(signD + 0.014, 0.022, signW + 0.018);
    addMesh(railTrimGeo, brushedSteelMat, sx, sy + signH * 0.5 + 0.008, sz);
    addMesh(railTrimGeo, brushedSteelMat, sx, sy - signH * 0.5 - 0.008, sz);

    const ceilAtSignY = floorY + 5.29;
    const rodH = Math.max(0.10, ceilAtSignY - (sy + signH * 0.5));
    const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, rodH, 8);
    const escGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.014, 10);
    const clevisGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.032, 8);
    for (const dz of [-0.90, +0.90]) {
      addMesh(rodGeo, brushedSteelMat, sx, sy + signH * 0.5 + rodH * 0.5, sz + dz);
      addMesh(escGeo, brushedSteelMat, sx, ceilAtSignY - 0.007, sz + dz);
      addMesh(clevisGeo, brushedSteelMat, sx, sy + signH * 0.5 + 0.028, sz + dz);
    }
  }

  // ==========================================================================
  // 6. FLUSH PERIMETER STOREFRONT DRESSINGS AT REAL PROMENADE LOTS (|z| >= 9.22)
  //    Aligned 1:1 to real mallLayout.js bounds AND mallArchitecture.js fascia
  //    band (y=3.68..4.96m) — ZERO double-stacked fascias, ZERO straddling!
  // ==========================================================================

  // --- 6A. NORTH LG210 'HP EXPERIENCE STORE' (x ∈ [-27.5, -17.9], z <= -9.22) ---
  {
    const xMin = -27.5;
    const xMax = -17.9;
    const w = xMax - xMin; // 9.6m
    const cx = (xMin + xMax) * 0.5; // -22.7

    // Overhead HP cyan-blue architectural fascia bulkhead aligned 1:1 w/ storeH=4.96m (y=3.68..4.96m)
    const fasciaH = 1.28;
    const fasciaCy = floorY + 3.68 + fasciaH * 0.5;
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
    // Crisp brushed-aluminum upper & lower fascia reveal trims
    addMesh(new THREE.BoxGeometry(w + 0.02, 0.035, 0.06), silverFrameMat, cx, floorY + 4.95, -9.23);
    addMesh(new THREE.BoxGeometry(w + 0.02, 0.035, 0.06), silverFrameMat, cx, floorY + 3.69, -9.23);

    // Sleek HP blue perimeter flanking jambs flush at z = -9.45 (strictly capped at eave y = 3.68m!)
    addMesh(new THREE.BoxGeometry(0.28, 3.68, 0.42), hpBlueMat, xMin + 0.14, floorY + 1.84, -9.46);
    addMesh(new THREE.BoxGeometry(0.28, 3.68, 0.42), hpBlueMat, xMax - 0.14, floorY + 1.84, -9.46);

    // Bright recessed cool-lit HP Showroom Room STRICTLY INSIDE LG210 (z ∈ [-10.30, -9.35], |z| >= 9.35 >> 9.0!)
    const hpBackZ = -10.30;
    const hpDepth = 0.96;
    const hpMidZ = -9.82;
    addMesh(new THREE.BoxGeometry(w - 0.16, 0.06, hpDepth), crispWhiteMat, cx, floorY + 0.035, hpMidZ);
    addMesh(new THREE.BoxGeometry(w - 0.16, 0.08, hpDepth), brightShowroomCeilMat, cx, floorY + 3.64, hpMidZ);

    // Recessed showroom ceiling track-light rail with 6 matte-black spotlight cans
    addMesh(new THREE.BoxGeometry(w - 0.80, 0.03, 0.05), matteBlackMat, cx, floorY + 3.57, -9.62);
    const spotCanGeo = new THREE.CylinderGeometry(0.038, 0.044, 0.11, 8);
    for (let s = 0; s < 6; s++) {
      const sx = xMin + 1.05 + s * 1.50;
      addMesh(spotCanGeo, matteBlackMat, sx, floorY + 3.51, -9.62, 0.35, 0, 0);
    }

    // Bright white HP step-and-repeat wall + glowing dark-navy OmniBook backdrop at z = -10.28!
    const hpBackTex = makeHpBackwallTexture(THREE);
    const hpBackMat = new THREE.MeshStandardMaterial({
      map: hpBackTex,
      emissive: '#ffffff',
      emissiveMap: hpBackTex,
      emissiveIntensity: 0.46,
      roughness: 0.30
    });
    addMesh(new THREE.PlaneGeometry(w - 0.32, 3.58), hpBackMat, cx, floorY + 1.82, hpBackZ + 0.02);

    // Bright sunlit white HP step-and-repeat interior East return wall facing West (-X) straight at POV-19!
    const hpSideTex = makeHpSideWallTexture(THREE);
    const hpSideMat = new THREE.MeshStandardMaterial({
      map: hpSideTex,
      emissive: '#ffffff',
      emissiveMap: hpSideTex,
      emissiveIntensity: 0.48,
      roughness: 0.30
    });
    addMesh(new THREE.PlaneGeometry(hpDepth - 0.06, 3.58), hpSideMat, xMax - 0.29, floorY + 1.82, hpMidZ, 0, -Math.PI / 2, 0);
    addMesh(new THREE.PlaneGeometry(hpDepth - 0.06, 3.58), hpSideMat, xMin + 0.29, floorY + 1.82, hpMidZ, 0, Math.PI / 2, 0);

    // Frameless clear glass storefront panels with top/bottom stainless clamping channels & open central walk-in entry portal
    addMesh(new THREE.BoxGeometry(w - 0.56, 0.06, 0.05), silverFrameMat, cx, floorY + 3.64, -9.36);
    addMesh(new THREE.BoxGeometry(3.22, 0.07, 0.05), silverFrameMat, -25.61, floorY + 0.055, -9.36);
    addMesh(new THREE.BoxGeometry(3.22, 0.07, 0.05), silverFrameMat, -19.79, floorY + 0.055, -9.36);
    addMesh(new THREE.PlaneGeometry(3.22, 3.56), clearGlassMat, -25.61, floorY + 1.82, -9.36);
    addMesh(new THREE.PlaneGeometry(3.22, 3.56), clearGlassMat, -19.79, floorY + 1.82, -9.36);
    // Sliding glass door framing verticals & brushed-steel pull handles flanking the open walk-in portal (x = -24.0, -21.4)
    const hpDoorMullGeo = new THREE.BoxGeometry(0.04, 3.60, 0.06);
    const hpPullGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.72, 8);
    for (const px of [-24.0, -21.4]) {
      addMesh(hpDoorMullGeo, silverFrameMat, px, floorY + 1.82, -9.36);
      const handleX = px === -24.0 ? px - 0.14 : px + 0.14;
      addMesh(hpPullGeo, brushedSteelMat, handleX, floorY + 1.15, -9.32);
    }

    // Recessed vertical HP OmniBook backlit window lightbox totem inside East bay (x = -18.55, z = -9.72)
    const hpPosterTex = makeHpPosterLightboxTexture(THREE);
    const hpPosterMat = new THREE.MeshStandardMaterial({
      map: hpPosterTex,
      emissive: '#ffffff',
      emissiveMap: hpPosterTex,
      emissiveIntensity: 0.72,
      roughness: 0.20
    });
    addMesh(new THREE.BoxGeometry(0.86, 1.92, 0.10), matteBlackMat, -18.58, floorY + 1.12, -9.86);
    addMesh(new THREE.PlaneGeometry(0.78, 1.82), hpPosterMat, -18.58, floorY + 1.12, -9.805);

    // 3D Warm Light-Oak Experience Counter & 6 Glowing Laptops/Monitors recessed INSIDE LG210 (z = -9.74)
    const cZ = -9.74;
    addMesh(new THREE.BoxGeometry(8.2, 0.065, 0.54), warmTimberMat, cx, floorY + 0.90, cZ);
    addMesh(new THREE.BoxGeometry(8.1, 0.84, 0.46), crispWhiteMat, cx, floorY + 0.45, cZ - 0.02);
    // Glowing HP cyan LED under-counter toe-kick accent strip
    addMesh(new THREE.BoxGeometry(8.0, 0.04, 0.03), hpCyanLedMat, cx, floorY + 0.055, cZ + 0.21);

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
    const mouseGeo = new THREE.BoxGeometry(0.06, 0.022, 0.10);
    const specCardGeo = new THREE.BoxGeometry(0.11, 0.13, 0.012);
    for (let d = 0; d < 6; d++) {
      const dx = -25.8 + d * 1.42; // spans -25.8 .. -18.70 (2 laptops + 1 wide monitor squarely in POV-19 sx=0..9%!)
      if (d === 1 || d === 3 || d === 5) {
        addMesh(new THREE.BoxGeometry(0.18, 0.014, 0.14), silverFrameMat, dx, floorY + 0.94, cZ - 0.02);
        addMesh(new THREE.BoxGeometry(0.04, 0.18, 0.03), silverFrameMat, dx, floorY + 1.03, cZ - 0.06);
        addMesh(new THREE.BoxGeometry(0.60, 0.36, 0.022), matteBlackMat, dx, floorY + 1.23, cZ - 0.04);
        addMesh(new THREE.PlaneGeometry(0.56, 0.32), hpScrMat, dx, floorY + 1.23, cZ - 0.027);
        addMesh(new THREE.BoxGeometry(0.38, 0.014, 0.12), matteBlackMat, dx - 0.04, floorY + 0.94, cZ + 0.12);
      } else {
        addMesh(lapBaseGeo, silverFrameMat, dx, floorY + 0.942, cZ + 0.04);
        addMesh(lapLidGeo, silverFrameMat, dx, floorY + 1.06, cZ - 0.09, -0.22, 0, 0);
        addMesh(lapScrGeo, hpScrMat, dx, floorY + 1.06, cZ - 0.081, -0.22, 0, 0);
      }
      addMesh(mouseGeo, matteBlackMat, dx + 0.26, floorY + 0.944, cZ + 0.10);
      addMesh(specCardGeo, porcelainWhiteMat, dx - 0.30, floorY + 0.995, cZ + 0.14, -0.24, 0, 0);
    }
  }

  // --- 6B. SOUTH LG211A '36 YITING' CHINESE RESTAURANT (x ∈ [-27.5, -19.9], z >= +9.22) ---
  {
    const xMin = -27.5;
    const xMax = -19.9;
    const w = xMax - xMin; // 7.6m
    const cx = (xMin + xMax) * 0.5; // -23.7

    // Overhead sage-green fascia aligned 1:1 w/ storeH=4.96m (y=3.68..4.96m)
    const fasciaH = 1.28;
    const fasciaCy = floorY + 3.68 + fasciaH * 0.5;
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
    // Brushed-gold architectural fascia cornice & soffit lip
    addMesh(new THREE.BoxGeometry(w + 0.02, 0.032, 0.06), gildedWoodMat, cx, floorY + 4.95, +9.24);
    addMesh(new THREE.BoxGeometry(w + 0.02, 0.032, 0.06), gildedWoodMat, cx, floorY + 3.69, +9.24);

    // Delicate gilded Chinese diamond wood-lattice upper transom flush at z = +9.28 (y=2.84..3.68)
    const transTex = makeChinese36TransomTexture(THREE);
    const transMat = new THREE.MeshStandardMaterial({
      map: transTex,
      emissive: '#ffe8b2',
      emissiveMap: transTex,
      emissiveIntensity: 0.48,
      roughness: 0.34
    });
    addMesh(new THREE.PlaneGeometry(w - 0.16, 0.84), transMat, cx, floorY + 3.26, +9.28, 0, Math.PI, 0);
    // Physical 3D gilded transom horizontal & vertical lattice accent ribs for authentic parallax
    addMesh(new THREE.BoxGeometry(w - 0.20, 0.024, 0.032), gildedWoodMat, cx, floorY + 3.26, +9.272);
    const transRibGeo = new THREE.BoxGeometry(0.022, 0.82, 0.032);
    for (let r = 0; r <= 10; r++) {
      const rx = xMin + 0.20 + (r / 10) * (w - 0.40);
      addMesh(transRibGeo, gildedWoodMat, rx, floorY + 3.26, +9.272);
    }

    // Warm-lit Chinese dining room interior backwall flush at z = +9.48
    const dinTex = makeChinese36DiningInteriorTexture(THREE);
    const dinMat = new THREE.MeshStandardMaterial({
      map: dinTex,
      emissive: '#ffdca0',
      emissiveMap: dinTex,
      emissiveIntensity: 0.56,
      roughness: 0.40
    });
    addMesh(new THREE.PlaneGeometry(w - 0.16, 2.84), dinMat, cx, floorY + 1.42, +9.48, 0, Math.PI, 0);

    // Recessed dark-bronze architectural glass mullions & warm-tinted glass at z = +9.25 (strictly behind z = +9.0!)
    addMesh(new THREE.PlaneGeometry(w - 0.16, 2.74), warmBronzeGlassMat, cx, floorY + 1.45, +9.25, 0, Math.PI, 0);
    // Flanking dark-bronze portal jambs with gilded brass inlay strips
    for (const jx of [xMin + 0.10, xMax - 0.10]) {
      addMesh(new THREE.BoxGeometry(0.18, 3.68, 0.24), darkBronzeMat, jx, floorY + 1.84, +9.34);
      addMesh(new THREE.BoxGeometry(0.024, 3.62, 0.02), gildedWoodMat, jx, floorY + 1.84, +9.222);
    }
    const slimMullGeo = new THREE.BoxGeometry(0.045, 3.64, 0.08);
    for (let m = 0; m <= 5; m++) {
      const mx = xMin + 0.10 + (m / 5) * (w - 0.20);
      addMesh(slimMullGeo, darkBronzeMat, mx, floorY + 1.84, +9.27);
    }
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.06, 0.09), darkBronzeMat, cx, floorY + 2.84, +9.27);
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.018, 0.095), gildedWoodMat, cx, floorY + 2.875, +9.265);
    addMesh(new THREE.BoxGeometry(w - 0.08, 0.12, 0.10), darkBronzeMat, cx, floorY + 0.06, +9.28);

    // Real 3D glowing warm silk hanging Chinese lanterns & walnut tables right behind the glass (z = +9.35..+9.37)!
    const lanternBodyGeo = new THREE.CylinderGeometry(0.10, 0.088, 0.22, 12);
    const lanternCapGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.03, 10);
    const lanternCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6);
    const lanternTasselGeo = new THREE.CylinderGeometry(0.010, 0.018, 0.10, 6);
    for (const lx of [-26.2, -24.6, -23.0, -21.5, -20.65, -20.22]) {
      addMesh(lanternCordGeo, darkBronzeMat, lx, floorY + 2.60, +9.35);
      addMesh(lanternBodyGeo, warmLanternMat, lx, floorY + 2.30, +9.35);
      addMesh(lanternCapGeo, darkBronzeMat, lx, floorY + 2.42, +9.35);
      addMesh(lanternCapGeo, darkBronzeMat, lx, floorY + 2.18, +9.35);
      addMesh(lanternTasselGeo, gildedWoodMat, lx, floorY + 2.11, +9.35);
    }
    const tblTopGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 12);
    const tblPedGeo = new THREE.CylinderGeometry(0.045, 0.11, 0.70, 10);
    const tblLampGeo = new THREE.CylinderGeometry(0.042, 0.055, 0.15, 10);
    const teacupGeo = new THREE.CylinderGeometry(0.022, 0.016, 0.032, 8);
    for (const tx of [-25.3, -22.8, -20.38]) {
      addMesh(tblTopGeo, darkWalnutMat, tx, floorY + 0.72, +9.36);
      addMesh(tblPedGeo, darkBronzeMat, tx, floorY + 0.37, +9.36);
      addMesh(tblLampGeo, warmLanternMat, tx, floorY + 0.82, +9.36);
      addMesh(teacupGeo, porcelainWhiteMat, tx - 0.08, floorY + 0.756, +9.34);
      addMesh(teacupGeo, porcelainWhiteMat, tx + 0.08, floorY + 0.756, +9.34);
    }

    // Recessed walnut-and-brass illuminated menu showcase vitrine strictly behind the glass (x = -21.18, z = +9.37)
    const menuTex = makeChinese36MenuTexture(THREE);
    const menuMat = new THREE.MeshStandardMaterial({
      map: menuTex,
      emissive: '#fff4d4',
      emissiveMap: menuTex,
      emissiveIntensity: 0.62,
      roughness: 0.24
    });
    addMesh(new THREE.BoxGeometry(0.56, 1.06, 0.14), darkWalnutMat, -21.18, floorY + 0.54, +9.37);
    addMesh(new THREE.BoxGeometry(0.62, 0.86, 0.08), gildedWoodMat, -21.18, floorY + 1.44, +9.37);
    addMesh(new THREE.PlaneGeometry(0.54, 0.78), menuMat, -21.18, floorY + 1.44, +9.328, 0, Math.PI, 0);
  }

  // --- 6C. SOUTH LG211B 'vivo FLAGSHIP' (x ∈ [-19.78, -12.30], recessed interior tables only!) ---
  // Duplicate protruding fascia removed so mallArchitecture.js's Hi-DPI LG211B fascia is 100% unblocked!
  {
    const xMin = -19.78;
    const xMax = -12.30;
    const cx = (xMin + xMax) * 0.5; // -16.04

    const vivoPhoneTex = makeVivoPhoneScreenTexture(THREE);
    const vivoPhoneMat = new THREE.MeshStandardMaterial({
      map: vivoPhoneTex,
      emissive: '#ffffff',
      emissiveMap: vivoPhoneTex,
      emissiveIntensity: 0.95,
      roughness: 0.16
    });
    const cradleGeo = new THREE.BoxGeometry(0.085, 0.045, 0.09);
    const phoneBodyGeo = new THREE.BoxGeometry(0.082, 0.165, 0.014);
    const phoneScrGeo = new THREE.PlaneGeometry(0.072, 0.150);
    const vivoPlaqueGeo = new THREE.BoxGeometry(0.11, 0.12, 0.012);

    // 2 physical 3D minimalist white smartphone experience tables recessed cleanly INSIDE LG211B (z = +10.12)
    for (const tx of [cx - 1.75, cx + 1.75]) {
      addMesh(new THREE.BoxGeometry(1.75, 0.84, 0.52), crispWhiteMat, tx, floorY + 0.42, +10.12);
      addMesh(new THREE.BoxGeometry(1.82, 0.05, 0.58), silverFrameMat, tx, floorY + 0.86, +10.12);
      // Signature vivo royal-blue LED base-plinth strip
      addMesh(new THREE.BoxGeometry(1.72, 0.036, 0.026), vivoBlueLedMat, tx, floorY + 0.045, +9.855);
      // 3 angled X200 Pro smartphone demo cradles & spec plaques per table
      for (const ox of [-0.52, 0.0, +0.52]) {
        const px = tx + ox;
        addMesh(cradleGeo, silverFrameMat, px, floorY + 0.908, +10.08);
        addMesh(phoneBodyGeo, matteBlackMat, px, floorY + 0.975, +10.08, 0.34, Math.PI, 0);
        addMesh(phoneScrGeo, vivoPhoneMat, px, floorY + 0.975, +10.071, 0.34, Math.PI, 0);
        addMesh(vivoPlaqueGeo, porcelainWhiteMat, px + 0.15, floorY + 0.945, +10.02, 0.28, Math.PI, 0);
      }
    }

    // Slim central white-and-oak accessory display pedestal between the two tables (x = cx, z = +10.18)
    addMesh(new THREE.BoxGeometry(0.74, 0.96, 0.48), crispWhiteMat, cx, floorY + 0.48, +10.18);
    addMesh(new THREE.BoxGeometry(0.78, 0.045, 0.52), warmTimberMat, cx, floorY + 0.98, +10.18);
    addMesh(new THREE.BoxGeometry(0.68, 0.032, 0.024), vivoBlueLedMat, cx, floorY + 0.045, +9.935);
    addMesh(new THREE.BoxGeometry(0.24, 0.10, 0.16), porcelainWhiteMat, cx - 0.16, floorY + 1.05, +10.18);
    addMesh(new THREE.BoxGeometry(0.22, 0.12, 0.16), matteBlackMat, cx + 0.16, floorY + 1.06, +10.18);
    addMesh(new THREE.BoxGeometry(0.66, 0.28, 0.42), clearGlassMat, cx, floorY + 1.14, +10.18);
  }

  return { group };
}
