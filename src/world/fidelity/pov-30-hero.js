// ============================================================================
// POV-30 HERO MODULE — The Oval 6-Story Grand Atrium (360° Persistent Architecture)
// Round-35 100% Real-World 1 Utama Visual Fidelity Upgrade:
//   - SINGLE 360° Oval Geometric Diamond-LED Ceiling Owner (1F y=17.28m, 2F y=23.28m):
//     * Sweeps unbroken 360° across x = 112..173, z = -23..+23 at floorY + 5.28m
//       (>= 5.28m clearance above storeH=4.96 -> ZERO clipped signs, ZERO 3-ceiling clash!)
//     * Cleanly notched on West edge for Highstreet connector escalators (nw-up/dn)
//       and punched strictly for the real Oval atrium void & East panoramic lift shaft
//     * Hi-DPI matte dark-taupe acoustic diamond coffers w/ micro-grain, recessed
//       champagne-aluminum inner bevels, razor-sharp pure-white LED channels, dual-ring
//       recessed gimbal downlights & continuous inner-void warm LED cove ribbon!
//   - Persistent 360° Curved Backlit Milk-White Opal-Glass LG->GF Rim Diffuser Panels &
//     Honed Matte Warm-Stone 1F/2F Cladding Balcony Fascias (28 curved panels each,
//     exact flush butt-joints against East lift bridge & West/East `oval-x` landings,
//     with continuous under-lip warm LED coves & horizontal dark-bronze soffit returns!)
//   - Curved Flush 1F/2F Architectural Oval Level-Identity Plaques (Hi-DPI fitFillText,
//     brushed dark-bronze + champagne trim + Oval olive-chartreuse accent, 2 draw calls/floor!)
//   - ZERO circulation obstructions, ZERO ceiling clipping, ZERO straddling storefront
//     overlays, ZERO onFloorChange pop-in, ZERO MeshPhysicalMaterial!
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { compileStaticBatch } from '../../engine/chunkCompiler.js';
import { getTierTexScale } from '../../engine/textureEngine.js';

function makeCanvasTexture(
  THREE,
  width,
  height,
  drawFn,
  { repeatX = 1, repeatY = 1, wrapRepeat = false, anisotropy = 4, isSignage = false } = {}
) {
  if (typeof document === 'undefined') {
    const data = new Uint8Array([220, 216, 208, 255]);
    const fallback = new THREE.DataTexture(data, 1, 1);
    fallback.needsUpdate = true;
    return fallback;
  }
  const s = isSignage ? Math.max(0.5, getTierTexScale()) : getTierTexScale();
  const rw = Math.max(64, Math.round((width * s) / 8) * 8);
  const rh = Math.max(64, Math.round((height * s) / 8) * 8);
  const canvas = document.createElement('canvas');
  canvas.width = rw;
  canvas.height = rh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    ctx.save();
    if (rw !== width || rh !== height) {
      ctx.scale(rw / width, rh / height);
    }
    drawFn(ctx, width, height);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (!isSignage && (wrapRepeat || repeatX !== 1 || repeatY !== 1)) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = isSignage ? 8 : Math.min(4, Math.max(1, anisotropy));
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
  }
  tex.needsUpdate = true;
  return tex;
}

// Lightweight ribbon strip geometry builder along exact elliptical Oval rim arc spans (1 draw call per tier!)
// Arc spans cleanly butt flush against East lift bridge (|a| <= 0.37) and North West/East cantilevered
// `oval-x` escalator landing decks (a in [4.267, 4.448] and [4.977, 5.158]) with 0.000m gaps or overlap!
const OVAL_RIM_ARC_SPANS = [
  [0.37, 4.267],               // South -> West -> North-West up to West oval-x landing deck
  [4.448, 4.977],              // Center-North rim cleanly between West & East oval-x landing decks
  [5.158, Math.PI * 2 - 0.37]  // North-East from East oval-x landing deck down to East lift bridge
];

function buildEllipticalBandGeo(
  THREE,
  cx,
  cz,
  rx,
  rz,
  yBot,
  yTop,
  segsPerFullCircle = 64,
  uvTileU = 1,
  arcSpans = OVAL_RIM_ARC_SPANS,
  normalizeSpanUv = false
) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vCursor = 0;

  for (const [aStart, aEnd] of arcSpans) {
    const span = aEnd - aStart;
    if (span <= 1e-4) continue;
    const count = Math.max(2, Math.ceil((span / (Math.PI * 2)) * segsPerFullCircle));
    for (let i = 0; i < count; i++) {
      const f0 = i / count;
      const f1 = (i + 1) / count;
      const a0 = aStart + f0 * span;
      const a1 = aStart + f1 * span;

      const x0 = cx + Math.cos(a0) * rx;
      const z0 = cz + Math.sin(a0) * rz;
      const x1 = cx + Math.cos(a1) * rx;
      const z1 = cz + Math.sin(a1) * rz;

      // Inward-facing normal pointing toward atrium center
      const nx0 = -Math.cos(a0) / rx;
      const nz0 = -Math.sin(a0) / rz;
      const nl0 = Math.hypot(nx0, nz0) || 1;
      const nx1 = -Math.cos(a1) / rx;
      const nz1 = -Math.sin(a1) / rz;
      const nl1 = Math.hypot(nx1, nz1) || 1;

      const u0 = normalizeSpanUv ? f0 : (a0 / (Math.PI * 2)) * uvTileU;
      const u1 = normalizeSpanUv ? f1 : (a1 / (Math.PI * 2)) * uvTileU;

      positions.push(
        x0, yBot, z0,
        x1, yBot, z1,
        x1, yTop, z1,
        x0, yTop, z0
      );
      normals.push(
        nx0 / nl0, 0, nz0 / nl0,
        nx1 / nl1, 0, nz1 / nl1,
        nx1 / nl1, 0, nz1 / nl1,
        nx0 / nl0, 0, nz0 / nl0
      );
      uvs.push(u0, 0, u1, 0, u1, 1, u0, 1);

      indices.push(
        vCursor, vCursor + 1, vCursor + 2,
        vCursor, vCursor + 2, vCursor + 3
      );
      vCursor += 4;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// Downward-facing horizontal elliptical soffit return lip sealing the lower slab joint from upward views (1 draw call!)
function buildEllipticalHorizontalLipGeo(
  THREE,
  cx,
  cz,
  rxIn,
  rzIn,
  rxOut,
  rzOut,
  yPos,
  segsPerFullCircle = 64,
  arcSpans = OVAL_RIM_ARC_SPANS
) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vCursor = 0;

  for (const [aStart, aEnd] of arcSpans) {
    const span = aEnd - aStart;
    if (span <= 1e-4) continue;
    const count = Math.max(2, Math.ceil((span / (Math.PI * 2)) * segsPerFullCircle));
    for (let i = 0; i < count; i++) {
      const a0 = aStart + (i / count) * span;
      const a1 = aStart + ((i + 1) / count) * span;
      const c0 = Math.cos(a0);
      const s0 = Math.sin(a0);
      const c1 = Math.cos(a1);
      const s1 = Math.sin(a1);

      positions.push(
        cx + c0 * rxIn, yPos, cz + s0 * rzIn,
        cx + c1 * rxIn, yPos, cz + s1 * rzIn,
        cx + c1 * rxOut, yPos, cz + s1 * rzOut,
        cx + c0 * rxOut, yPos, cz + s0 * rzOut
      );
      normals.push(0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0);
      const u0 = a0 / (Math.PI * 2);
      const u1 = a1 / (Math.PI * 2);
      uvs.push(u0, 0, u1, 0, u1, 1, u0, 1);
      indices.push(
        vCursor, vCursor + 2, vCursor + 1,
        vCursor, vCursor + 3, vCursor + 2
      );
      vCursor += 4;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL OVAL CEILING, BACKLIT DIFFUSER, STONE & PLAQUE TEXTURES
// ----------------------------------------------------------------------------

function createDarkTaupeDiamondCeilingTextures(THREE) {
  // Real 1 Utama Oval 1F/2F ceilings: large ~5.4m geometric diamonds in deep warm
  // matte dark-taupe acoustic coffers cut by razor-sharp crisp glowing white LED tubes,
  // hairline recessed aluminum inner frames & dual-ring warm gimbal downlights!
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#2c2824';
    ctx.fillRect(0, 0, w, h);

    const centers = [
      [w * 0.5, h * 0.5],
      [0, 0],
      [w, 0],
      [0, h],
      [w, h]
    ];

    if (!isEmissive) {
      const fillDiamond = (cx, cy, half) => {
        // Outer recessed acoustic coffer gradient
        const rg = ctx.createRadialGradient(cx, cy, half * 0.10, cx, cy, half * 0.96);
        rg.addColorStop(0.0, '#47413b');
        rg.addColorStop(0.62, '#34302b');
        rg.addColorStop(0.90, '#25221e');
        rg.addColorStop(1.0, '#1d1a17');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(cx, cy - half);
        ctx.lineTo(cx + half, cy);
        ctx.lineTo(cx, cy + half);
        ctx.lineTo(cx - half, cy);
        ctx.closePath();
        ctx.fill();

        // Subtle recessed inner architectural coffer step + hairline satin-champagne reveal
        const innerHalf = half * 0.78;
        ctx.strokeStyle = 'rgba(20, 17, 15, 0.55)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy - innerHalf);
        ctx.lineTo(cx + innerHalf, cy);
        ctx.lineTo(cx, cy + innerHalf);
        ctx.lineTo(cx - innerHalf, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(138, 126, 110, 0.34)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - innerHalf + 4);
        ctx.lineTo(cx + innerHalf - 4, cy);
        ctx.lineTo(cx, cy + innerHalf - 4);
        ctx.lineTo(cx - innerHalf + 4, cy);
        ctx.closePath();
        ctx.stroke();
      };

      for (const [cx, cy] of centers) {
        fillDiamond(cx, cy, w * 0.48);
      }

      // Deterministic fine matte acoustic plaster micro-grain across coffers
      for (let i = 0; i < 650; i++) {
        const gx = ((i * 733 + 137) % w);
        const gy = ((i * 419 + 293) % h);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,236,0.032)' : 'rgba(12,10,8,0.048)';
        ctx.fillRect(gx, gy, 2, 2);
      }

      // Recessed dark shadow-gap channels flanking each white LED strip
      ctx.strokeStyle = '#141210';
      ctx.lineWidth = Math.max(14, w * 0.045);
      for (const [x0, y0, x1, y1] of [
        [-w * 0.5, 0, w * 0.5, h],
        [w * 0.5, 0, w * 1.5, h],
        [w * 0.5, 0, -w * 0.5, h],
        [w * 1.5, 0, w * 0.5, h]
      ]) {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    }

    // Controlled soft warm-white lip bloom directly inside the recessed LED trough
    ctx.strokeStyle = isEmissive ? 'rgba(255, 248, 232, 0.24)' : 'rgba(255, 250, 238, 0.20)';
    ctx.lineWidth = isEmissive ? Math.max(10, w * 0.029) : Math.max(11, w * 0.031);
    for (const [x0, y0, x1, y1] of [
      [-w * 0.5, 0, w * 0.5, h],
      [w * 0.5, 0, w * 1.5, h],
      [w * 0.5, 0, -w * 0.5, h],
      [w * 1.5, 0, w * 0.5, h]
    ]) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // Razor-sharp crisp pure-white linear LED geometric diamond tubes (NO blurry fog washout!)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isEmissive ? Math.max(6, w * 0.0166) : Math.max(7, w * 0.0185);
    for (const [x0, y0, x1, y1] of [
      [-w * 0.5, 0, w * 0.5, h],
      [w * 0.5, 0, w * 1.5, h],
      [w * 0.5, 0, -w * 0.5, h],
      [w * 1.5, 0, w * 0.5, h]
    ]) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // Crisp dual-ring recessed warm gimbal downlights + micro sprinkler rosette in each diamond coffer
    const dlScale = w / 1024;
    const dlOuterR = 20 * dlScale;
    const dlBaffleR = 15 * dlScale;
    const dlInnerR = 10 * dlScale;
    const sprOff = 72 * dlScale;
    for (const [dx, dy] of centers) {
      if (!isEmissive) {
        // Outer dark anodized trim ring
        ctx.fillStyle = '#181614';
        ctx.beginPath();
        ctx.arc(dx, dy, dlOuterR, 0, Math.PI * 2);
        ctx.fill();
        // Brushed aluminum inner baffle ring
        ctx.strokeStyle = '#736c63';
        ctx.lineWidth = Math.max(1.2, 2.5 * dlScale);
        ctx.beginPath();
        ctx.arc(dx, dy, dlBaffleR, 0, Math.PI * 2);
        ctx.stroke();
        // Subtle recessed fire-sprinkler rosette offset cleanly inside coffer
        ctx.fillStyle = '#1e1c1a';
        ctx.beginPath();
        ctx.arc(dx + sprOff, dy - sprOff, 6 * dlScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8b8378';
        ctx.beginPath();
        ctx.arc(dx + sprOff, dy - sprOff, 3 * dlScale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isEmissive ? '#ffefc8' : '#fffdf4';
      ctx.beginPath();
      ctx.arc(dx, dy, dlInnerR, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // ShapeGeometry UVs are in world meters -> repeat = 1 / 5.4m (~5.4m per diamond bay!)
  const rep = 0.185;
  const map = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, false), {
    repeatX: rep,
    repeatY: rep,
    wrapRepeat: true,
    anisotropy: 4
  });
  const emissiveMap = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, true), {
    repeatX: rep,
    repeatY: rep,
    wrapRepeat: true,
    anisotropy: 4
  });
  return { map, emissiveMap };
}

function createBacklitMilkDiffuserTextures(THREE) {
  // Hi-DPI 512x512 luminous frosted milk-white opal-glass backlit lightbox panels w/ slim dark-bronze mullions!
  // wrapRepeat: true is CRITICAL because buildEllipticalBandGeo tiles U across 0..28 panels!
  const draw = (ctx, w, h, isEmissive) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.68);
    if (isEmissive) {
      bg.addColorStop(0.0, '#fffcf2');
      bg.addColorStop(0.58, '#f8f1e2');
      bg.addColorStop(0.86, '#eadfc9');
      bg.addColorStop(1.0, '#d6c8ad');
    } else {
      bg.addColorStop(0.0, '#ffffff');
      bg.addColorStop(0.62, '#f7f2e7');
      bg.addColorStop(0.88, '#ece4d5');
      bg.addColorStop(1.0, '#ddd4c4');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Authentic subtle horizontal internal LED diffuser tube bands
    const tubeGrad = ctx.createLinearGradient(0, 0, 0, h);
    tubeGrad.addColorStop(0.0, 'rgba(180, 165, 140, 0.14)');
    tubeGrad.addColorStop(0.28, 'rgba(255, 253, 246, 0.10)');
    tubeGrad.addColorStop(0.50, 'rgba(255, 250, 238, 0.04)');
    tubeGrad.addColorStop(0.72, 'rgba(255, 253, 246, 0.10)');
    tubeGrad.addColorStop(1.0, 'rgba(180, 165, 140, 0.16)');
    ctx.fillStyle = tubeGrad;
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Subtle silicone gasket shadow flanking vertical mullions
      ctx.fillStyle = 'rgba(32, 34, 40, 0.18)';
      ctx.fillRect(10, 14, 5, h - 28);
      ctx.fillRect(w - 15, 14, 5, h - 28);
    }

    // Crisp slim dark-bronze vertical panel mullions dividing every curved diffuser panel
    ctx.fillStyle = isEmissive ? '#000000' : '#242830';
    ctx.fillRect(0, 0, 10, h);
    ctx.fillRect(w - 10, 0, 10, h);
    // Crisp slim top & bottom dark-bronze shadow reveal trims
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);

    if (!isEmissive) {
      // Hairline satin-champagne edge highlight along mullion lip
      ctx.fillStyle = 'rgba(168, 152, 128, 0.45)';
      ctx.fillRect(10, 14, 2, h - 28);
      ctx.fillRect(w - 12, 14, 2, h - 28);
    }
  };

  return {
    map: makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, false), {
      repeatX: 1,
      repeatY: 1,
      wrapRepeat: true,
      anisotropy: 4
    }),
    emissiveMap: makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, true), {
      repeatX: 1,
      repeatY: 1,
      wrapRepeat: true,
      anisotropy: 4
    })
  };
}

function createWarmStoneBalconyTexture(THREE) {
  // Honed matte warm-taupe architectural travertine/limestone cladding panels for 1F & 2F Oval balcony rims!
  // Replaces flat untextured solid color while strictly preserving anti-whiteout matte contrast.
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      const base = ctx.createLinearGradient(0, 0, 0, h);
      base.addColorStop(0.0, '#9e978d');
      base.addColorStop(0.45, '#968f85');
      base.addColorStop(0.85, '#8c857b');
      base.addColorStop(1.0, '#7d776d');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Horizontal travertine stone stratification & subtle tonal veining
      for (let i = 0; i < 36; i++) {
        const y = ((i * 53 + 17) % h);
        const bandH = 3 + (i % 5) * 2;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(225, 217, 204, 0.08)' : 'rgba(62, 56, 48, 0.08)';
        ctx.fillRect(0, y, w, bandH);
      }

      // Fine matte stone pore speckling
      for (let i = 0; i < 480; i++) {
        const px = (i * 317 + 41) % w;
        const py = (i * 193 + 89) % h;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(235, 228, 216, 0.06)' : 'rgba(48, 44, 38, 0.06)';
        ctx.fillRect(px, py, 2, 2);
      }

      // Subtle horizontal mid-seam architectural stone coursing joint
      ctx.fillStyle = 'rgba(42, 38, 34, 0.26)';
      ctx.fillRect(0, Math.floor(h * 0.50), w, 3);
      ctx.fillStyle = 'rgba(228, 220, 206, 0.14)';
      ctx.fillRect(0, Math.floor(h * 0.50) + 3, w, 2);

      // Crisp recessed vertical cladding panel joints matching the 28-bay Oval rhythm
      ctx.fillStyle = 'rgba(32, 30, 28, 0.52)';
      ctx.fillRect(0, 0, 5, h);
      ctx.fillRect(w - 5, 0, 5, h);
      ctx.fillStyle = 'rgba(214, 206, 192, 0.16)';
      ctx.fillRect(5, 0, 2, h);

      // Top & bottom subtle architectural shadow reveal shading
      const topSh = ctx.createLinearGradient(0, 0, 0, 26);
      topSh.addColorStop(0.0, 'rgba(24, 22, 20, 0.36)');
      topSh.addColorStop(1.0, 'rgba(24, 22, 20, 0.0)');
      ctx.fillStyle = topSh;
      ctx.fillRect(0, 0, w, 26);

      const botSh = ctx.createLinearGradient(0, h - 26, 0, h);
      botSh.addColorStop(0.0, 'rgba(24, 22, 20, 0.0)');
      botSh.addColorStop(1.0, 'rgba(24, 22, 20, 0.38)');
      ctx.fillStyle = botSh;
      ctx.fillRect(0, h - 26, w, 26);
    },
    { repeatX: 1, repeatY: 1, wrapRepeat: true, anisotropy: 4 }
  );
}

function createOvalLevelPlaqueTextures(THREE, levelCode, subtitle) {
  // Hi-DPI 1024x256 curved flush architectural bronze-and-champagne Oval level identity plaque!
  // Uses fitFillText + ClampToEdgeWrapping + anisotropy=8 + isSignage=true.
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#1b1e24';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Subtle brushed dark-bronze metallic sheen gradient
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#232730');
      bg.addColorStop(0.5, '#191d24');
      bg.addColorStop(1.0, '#20242c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Hairline satin champagne-gold architectural inset frame
      ctx.strokeStyle = '#b49a6e';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);
    }

    // Authentic 1 Utama Oval olive-chartreuse zone accent pill (#8e9638) on the left
    ctx.fillStyle = isEmissive ? '#585e22' : '#8e9638';
    ctx.fillRect(36, 36, 178, h - 72);

    // Crisp backlit level numeral ('1F' / '2F') inside the Oval olive-chartreuse badge
    ctx.fillStyle = '#fffef8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 96px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, levelCode, 125, h * 0.52, 152, 36);

    // Subtle vertical champagne divider bar
    if (!isEmissive) {
      ctx.fillStyle = 'rgba(180, 154, 110, 0.55)';
      ctx.fillRect(242, 46, 3, h - 92);
    }

    // Primary zone title ('THE OVAL') + clean subtitle ('HIGHSTREET • NEW WING')
    ctx.textAlign = 'left';
    ctx.fillStyle = isEmissive ? '#f7eedc' : '#fffdf7';
    ctx.font = '600 66px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, 'THE OVAL', 274, h * 0.39, w - 316, 28);

    ctx.fillStyle = isEmissive ? '#c8b48e' : '#d8c5a2';
    ctx.font = '500 32px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    fitFillText(ctx, subtitle, 276, h * 0.72, w - 318, 18);
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false), {
      anisotropy: 8,
      isSignage: true
    }),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true), {
      anisotropy: 8,
      isSignage: true
    })
  };
}

// ----------------------------------------------------------------------------
// 2. MAIN MODULE EXPORT — build(ctx) (100% persistent across LG..3F, 0 pop-in!)
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };

  const YGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const Y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const Y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;

  const root = new THREE.Group();
  root.name = 'POV30_OvalGrandAtrium_Persistent';
  group.add(root);

  // Persistent multi-storey Oval atrium architectural shell (noMerge=true keeps 1F & 2F
  // dark-taupe diamond LED ceilings, backlit rim fascia, cove lines & level plaques 100%
  // visible when standing on GF POV-30 AND 2F POV-31 with ZERO onFloorChange pop-in!)
  const atriumShell = new THREE.Group();
  atriumShell.name = 'POV30_OvalMultiFloorAtriumShell';
  atriumShell.userData.noMerge = true;
  root.add(atriumShell);

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const milkPair = createBacklitMilkDiffuserTextures(THREE);
  const backlitMilkFasciaMat = internMaterial(new THREE.MeshStandardMaterial({
    map: milkPair.map,
    emissive: '#ffffff',
    emissiveMap: milkPair.emissiveMap,
    emissiveIntensity: 0.84, // Luminous warm frosted milk-white backlit Oval glow across all curved panels!
    roughness: 0.28,
    metalness: 0.04,
    side: THREE.DoubleSide
  }));

  const warmStoneBalconyTex = createWarmStoneBalconyTexture(THREE);
  const warmTaupeBalconyMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: warmStoneBalconyTex, // Honed matte warm-stone 1F & 2F Oval balcony cladding (eliminates flat untextured CGI & whiteout!)
    roughness: 0.78,
    metalness: 0.04,
    envMapIntensity: 0.16,
    side: THREE.DoubleSide
  }));

  const darkBronzeTrimMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.36,
    metalness: 0.70,
    side: THREE.DoubleSide
  }));

  const warmCoveLedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fff6e0',
    emissive: '#ffebb8',
    emissiveIntensity: 1.24,
    roughness: 0.22,
    metalness: 0.0,
    side: THREE.DoubleSide
  }));

  const diamondTex = createDarkTaupeDiamondCeilingTextures(THREE);
  const diamondCeilMat = internMaterial(new THREE.MeshStandardMaterial({
    map: diamondTex.map,
    emissive: '#ffffff',
    emissiveMap: diamondTex.emissiveMap,
    emissiveIntensity: 1.48, // Crisp glowing pure-white diamond channels in deep matte taupe coffers!
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.14,
    side: THREE.DoubleSide
  }));

  // ==========================================================================
  // 1. SINGLE UNBROKEN 360° OVAL DARK-TAUPE GEOMETRIC DIAMOND LED CEILING (1F & 2F)
  //    Seated cleanly at y = 17.28m (1F) & y = 23.28m (2F) — floorY + 5.28m!
  //    * Strictly above storeH = 4.96m (ZERO ceiling-clipped store signs!)
  //    * Sweeps unbroken 360° across x = 112..173, z = -23..+23
  //    * Clean West notches for Highstreet connector escalators (nw-up/dn x<=114.46, z=±17.4)
  //      and exact interior cutouts ONLY for the real Oval void & East panoramic lift shaft!
  // ==========================================================================
  {
    const rxIn = ov.rx + 0.12; // 19.62
    const rzIn = ov.rz + 0.12; // 12.92

    function makeEllipseHole(cx, cz, rx, rz, segs = 56) {
      const p = new THREE.Path();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx;
        const z = cz + Math.sin(a) * rz;
        if (i === 0) p.moveTo(x, z);
        else p.lineTo(x, z);
      }
      p.closePath();
      return p;
    }

    function makeRectHole(xMin, xMax, zMin, zMax) {
      const p = new THREE.Path();
      p.moveTo(xMin, zMin);
      p.lineTo(xMax, zMin);
      p.lineTo(xMax, zMax);
      p.lineTo(xMin, zMax);
      p.closePath();
      return p;
    }

    // Full 360° Oval perimeter soffit polygon spanning x = 112.0..173.0, z = -23.0..+23.0
    // with clean West perimeter notches clearing nw-up/dn escalator headroom (xMax = 114.46, z = ±17.4)
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(112.0, -23.0);
    ceilShape.lineTo(173.0, -23.0);
    ceilShape.lineTo(173.0, 23.0);
    ceilShape.lineTo(112.0, 23.0);
    // Clean West notch around South Highstreet connector escalator (nw-dn: x<=114.46, z in [16.72..18.08])
    ceilShape.lineTo(112.0, 18.22);
    ceilShape.lineTo(114.65, 18.22);
    ceilShape.lineTo(114.65, 16.58);
    ceilShape.lineTo(112.0, 16.58);
    // Clean West notch around North Highstreet connector escalator (nw-up: x<=114.46, z in [-18.08..-16.72])
    ceilShape.lineTo(112.0, -16.58);
    ceilShape.lineTo(114.65, -16.58);
    ceilShape.lineTo(114.65, -18.22);
    ceilShape.lineTo(112.0, -18.22);
    ceilShape.closePath();

    // Hole 1: Real Oval open atrium void
    ceilShape.holes.push(makeEllipseHole(ov.cx, ov.cz, rxIn, rzIn, 56));
    // Hole 2: East twin panoramic lift shaft (x = 158.2..162.4, z = -4.4..+4.4)
    ceilShape.holes.push(makeRectHole(158.2, 162.4, -4.4, 4.4));

    const ceilGeo = new THREE.ShapeGeometry(ceilShape);
    for (const ceilY of [Y1F + 5.28, Y2F + 5.28]) {
      // rotation.x = +PI/2 maps Shape (x, z) -> World (x, ceilY, z) facing DOWN (-Y)
      const ceilMesh = new THREE.Mesh(ceilGeo, diamondCeilMat);
      ceilMesh.position.set(0, ceilY, 0);
      ceilMesh.rotation.set(Math.PI / 2, 0, 0);
      atriumShell.add(ceilMesh);

      // Single-draw-call dark-bronze inner soffit rim collar encircling the 1F & 2F Oval void edge
      const collarGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxIn, rzIn, ceilY - 0.12, ceilY + 0.04, 64, 1);
      atriumShell.add(new THREE.Mesh(collarGeo, darkBronzeTrimMat));

      // Recessed warm-white indirect perimeter LED cove ribbon tucked cleanly inside the inner void collar
      const coveGeo = buildEllipticalBandGeo(
        THREE,
        ov.cx,
        ov.cz,
        rxIn - 0.015,
        rzIn - 0.015,
        ceilY - 0.095,
        ceilY - 0.055,
        64,
        1
      );
      atriumShell.add(new THREE.Mesh(coveGeo, warmCoveLedMat));
    }
  }

  // ==========================================================================
  // 2. PERSISTENT 360° BACKLIT MILK-WHITE LG->GF RIM FASCIA + HONED WARM-STONE
  //    1F & 2F BALCONY SLAB EDGE FASCIAS, UNDER-LIP COVES & LEVEL PLAQUES
  //    Strictly between slab underside and floor surface (never crosses y = floorY + 1.15m!)
  //    Cleanly parted at East lift bridge AND West/East cantilevered oval-x landings!
  // ==========================================================================
  {
    const rxRim = ov.rx - 0.05; // 19.45 (flush proud of void collar facing atrium!)
    const rzRim = ov.rz - 0.05; // 12.75

    // 2A. Iconic LG->GF Continuous Backlit Milk-White Diffuser Fascia (y = 4.40..5.98, 28 curved panels!)
    const milkGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, YGF - 1.60, YGF - 0.02, 64, 28);
    atriumShell.add(new THREE.Mesh(milkGeo, backlitMilkFasciaMat));
    // Crisp dark-bronze top & bottom horizontal reveal rails framing the LG->GF backlit fascia
    atriumShell.add(
      new THREE.Mesh(
        buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 0.05, YGF + 0.01, 64, 1),
        darkBronzeTrimMat
      ),
      new THREE.Mesh(
        buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 1.66, YGF - 1.58, 64, 1),
        darkBronzeTrimMat
      ),
      // Recessed continuous warm-white under-lip LED cove illuminating the LG Oval perimeter below
      new THREE.Mesh(
        buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim + 0.02, rzRim + 0.02, YGF - 1.655, YGF - 1.615, 64, 1),
        warmCoveLedMat
      ),
      // Horizontal dark-bronze soffit return lip sealing the LG->GF lower fascia edge cleanly from below
      new THREE.Mesh(
        buildEllipticalHorizontalLipGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, rxRim + 0.24, rzRim + 0.24, YGF - 1.66, 64),
        darkBronzeTrimMat
      )
    );

    // 2B. Honed Matte Warm-Stone 1F (y = 10.68..11.96) & 2F (y = 16.68..17.96) Balcony Slab Edge Fascias
    //     + Under-lip warm LED cove + Horizontal soffit return lip + Curved Flush Architectural Level Plaques!
    const plaqueCenterAngles = [
      0.783,           // SE (strictly inside Span 1 [0.37, 4.267])
      Math.PI * 0.5,   // South
      Math.PI,         // West
      Math.PI * 1.5,   // North (centered in Span 2 [4.448, 4.977] between oval-x landings!)
      Math.PI * 2 - 0.783 // NE (strictly inside Span 3 [5.158, 5.913])
    ];

    const buildPlaqueArcSpans = (arcWidthMeters) =>
      plaqueCenterAngles.map((a) => {
        const dsDa = Math.hypot(-Math.sin(a) * rxRim, Math.cos(a) * rzRim) || 1;
        const halfAng = (arcWidthMeters * 0.5) / dsDa;
        return [a - halfAng, a + halfAng];
      });

    const plaqueFrameSpans = buildPlaqueArcSpans(2.76);
    const plaqueFaceSpans = buildPlaqueArcSpans(2.64);

    const tierConfigs = [
      { fy: Y1F, code: '1F', subtitle: 'HIGHSTREET  •  PARKSON ELITE' },
      { fy: Y2F, code: '2F', subtitle: 'HIGHSTREET  •  POP MART  •  PARKSON' }
    ];

    for (const { fy, code, subtitle } of tierConfigs) {
      // 28-bay honed matte warm-stone cladding fascia
      const stoneBandGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, fy - 1.32, fy - 0.04, 64, 28);
      atriumShell.add(new THREE.Mesh(stoneBandGeo, warmTaupeBalconyMat));

      // Top & bottom dark-bronze reveal rails + under-lip warm LED cove + horizontal soffit return lip
      atriumShell.add(
        new THREE.Mesh(
          buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 0.06, fy + 0.01, 64, 1),
          darkBronzeTrimMat
        ),
        new THREE.Mesh(
          buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 1.38, fy - 1.30, 64, 1),
          darkBronzeTrimMat
        ),
        new THREE.Mesh(
          buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim + 0.02, rzRim + 0.02, fy - 1.375, fy - 1.335, 64, 1),
          warmCoveLedMat
        ),
        new THREE.Mesh(
          buildEllipticalHorizontalLipGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, rxRim + 0.24, rzRim + 0.24, fy - 1.38, 64),
          darkBronzeTrimMat
        )
      );

      // Curved flush architectural bronze level-identity plaques (all 5 per floor batched in 2 draw calls!)
      const plaquePair = createOvalLevelPlaqueTextures(THREE, code, subtitle);
      const plaqueMat = internMaterial(new THREE.MeshStandardMaterial({
        map: plaquePair.map,
        emissive: '#ffffff',
        emissiveMap: plaquePair.emissiveMap,
        emissiveIntensity: 0.72,
        roughness: 0.34,
        metalness: 0.38,
        side: THREE.DoubleSide
      }));

      const frameGeo = buildEllipticalBandGeo(
        THREE,
        ov.cx,
        ov.cz,
        rxRim - 0.024,
        rzRim - 0.024,
        fy - 0.98,
        fy - 0.34,
        96,
        1,
        plaqueFrameSpans,
        true
      );
      const faceGeo = buildEllipticalBandGeo(
        THREE,
        ov.cx,
        ov.cz,
        rxRim - 0.036,
        rzRim - 0.036,
        fy - 0.94,
        fy - 0.38,
        96,
        1,
        plaqueFaceSpans,
        true
      );
      atriumShell.add(new THREE.Mesh(frameGeo, darkBronzeTrimMat), new THREE.Mesh(faceGeo, plaqueMat));
    }
  }

  // Locally compile persistent atriumShell meshes (collapsing 13 -> ~4 indexed draw calls while keeping noMerge persistence!)
  atriumShell.userData.noMerge = false;
  compileStaticBatch(atriumShell, { enableVertexPbr: true, freezeMatrices: true, pruneEmptyGroups: true });
  atriumShell.userData.noMerge = true;
  for (let i = 0; i < atriumShell.children.length; i++) {
    atriumShell.children[i].userData.noMerge = true;
  }

  return { group: root };
}
