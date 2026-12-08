// Round-35 100% Real-World Fidelity Hero Module: POV-23
// GF Rainforest Koi Perimeter — Full-Height Wood-Slat LED Column, 4x4 Satin Terracotta
// Checkerboard Deck, Continuous Specular Brushed-Stainless Balustrade w/ Hi-DPI Info Plaques,
// Cantilevered Warm-White Curved Plaster Soffit w/ Indirect Cove Lighting, Organic Bark-Textured
// Branching Canopy w/ Botanical Stakes & Aerial Vines, Olive-Bronze Treetop Adventure Platforms
// & Crisp Backlit Green 'TREETOP ADVENTURE @ RAINFOREST (G363)' Sign.
// Locked Camera: { floor: 1, x: 47.0, z: 14.8, yaw: 0.6, pitch: 0.03 }

import { fitFillText, fitStrokeText } from '../../graphics/textFit.js';

function makeCanvas(w, h) {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return null;
  }
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, wrap = false, anisotropy = 4 } = {}) {
  const c = makeCanvas(w, h);
  if (!c) return null;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = Math.min(8, Math.max(1, anisotropy));
  tex.needsUpdate = true;
  return tex;
}

function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Curved elliptical ring strip with world-meter UVs (or radial [0..1] V when radialUV=true)
function buildEllipticalArcMesh(THREE, {
  cx, cz, rxIn, rzIn, rxOut, rzOut, aStart, aEnd, segs, y,
  uvScale = 1.0, radialUV = false, faceDown = false, mat
}) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const ny = faceDown ? -1 : 1;

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = aStart + (aEnd - aStart) * t;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ix = cx + ca * rxIn;
    const iz = cz + sa * rzIn;
    const ox = cx + ca * rxOut;
    const oz = cz + sa * rzOut;

    positions.push(ix, y, iz);
    normals.push(0, ny, 0);
    uvs.push(radialUV ? t : ix / uvScale, radialUV ? 0.0 : iz / uvScale);

    positions.push(ox, y, oz);
    normals.push(0, ny, 0);
    uvs.push(radialUV ? t : ox / uvScale, radialUV ? 1.0 : oz / uvScale);
  }

  for (let i = 0; i < segs; i++) {
    const v0 = i * 2;
    const v1 = v0 + 1;
    const v2 = v0 + 2;
    const v3 = v0 + 3;
    if (faceDown) {
      indices.push(v0, v1, v2, v2, v1, v3);
    } else {
      indices.push(v0, v2, v1, v2, v3, v1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return new THREE.Mesh(geo, mat);
}

// Smooth curved vertical elliptical ribbon (for soffit lip, curb face & bulkhead fascia)
function buildEllipticalWallRibbon(THREE, {
  cx, cz, rx, rz, aStart, aEnd, segs, yBot, yTop, inward = true, mat
}) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = aStart + (aEnd - aStart) * t;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = cx + ca * rx;
    const pz = cz + sa * rz;
    let nx = ca / rx;
    let nz = sa / rz;
    const nLen = Math.hypot(nx, nz) || 1;
    nx = (inward ? -1 : 1) * (nx / nLen);
    nz = (inward ? -1 : 1) * (nz / nLen);

    positions.push(px, yBot, pz);
    normals.push(nx, 0, nz);
    uvs.push(t * 10.0, 0);

    positions.push(px, yTop, pz);
    normals.push(nx, 0, nz);
    uvs.push(t * 10.0, 1);
  }

  for (let i = 0; i < segs; i++) {
    const v0 = i * 2;
    const v1 = v0 + 1;
    const v2 = v0 + 2;
    const v3 = v0 + 3;
    if (inward) {
      indices.push(v0, v2, v1, v2, v3, v1);
    } else {
      indices.push(v0, v1, v2, v2, v1, v3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return new THREE.Mesh(geo, mat);
}

// ============================================================================
// HIGH-CRAFT PROCEDURAL PBR TEXTURES (ALL { willReadFrequently: true })
// ============================================================================

function createTerracottaCheckerTextures(THREE) {
  // 1024x1024 diffuse map: 2x2 macro checkerboard (2.64m repeat -> 1.32m macro squares)
  // Crisp 4x4 kiln-fired satin terracotta sub-tiles alternating w/ honed warm grey-stone slabs!
  const map = makeCanvasTex(THREE, 1024, 1024, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = '#7e756b';
    c.fillRect(0, 0, w, h);

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        const isTerra = (mr + mc) % 2 === 0;

        if (isTerra) {
          c.fillStyle = '#75665d';
          c.fillRect(mx, my, half, half);

          const subN = 4;
          const subS = half / subN;
          const terraPalette = [
            '#c97250', '#be6646', '#d17b58', '#b76042',
            '#c56f4d', '#cd7856', '#ba6344', '#c77351'
          ];
          for (let sr = 0; sr < subN; sr++) {
            for (let sc = 0; sc < subN; sc++) {
              const sx = mx + sc * subS;
              const sy = my + sr * subS;
              const idx = (mr * 17 + mc * 11 + sr * 5 + sc * 3) % terraPalette.length;
              const pad = 4;

              const tg = c.createLinearGradient(sx, sy, sx + subS, sy + subS);
              tg.addColorStop(0.0, terraPalette[idx]);
              tg.addColorStop(0.50, terraPalette[(idx + 2) % terraPalette.length]);
              tg.addColorStop(1.0, terraPalette[(idx + 5) % terraPalette.length]);
              c.fillStyle = tg;
              c.fillRect(sx + pad, sy + pad, subS - pad * 2, subS - pad * 2);

              // Subtle sunlit skylight reflection glaze & clay patina
              const glaze = c.createRadialGradient(
                sx + subS * 0.35, sy + subS * 0.32, 4,
                sx + subS * 0.5, sy + subS * 0.5, subS * 0.65
              );
              glaze.addColorStop(0.0, 'rgba(255, 232, 214, 0.14)');
              glaze.addColorStop(1.0, 'rgba(92, 42, 24, 0.08)');
              c.fillStyle = glaze;
              c.fillRect(sx + pad, sy + pad, subS - pad * 2, subS - pad * 2);

              for (let k = 0; k < 20; k++) {
                const h1 = hash2(sx + k * 7, sy + k * 13);
                const h2 = hash2(sx + k * 19, sy + k * 5);
                c.fillStyle = k % 2 === 0 ? 'rgba(248, 206, 182, 0.10)' : 'rgba(90, 40, 22, 0.10)';
                c.fillRect(sx + pad + h1 * (subS - 14), sy + pad + h2 * (subS - 14), 5 + (k % 5), 3 + (k % 4));
              }

              // Crisp bevel highlight/shadow edges catching overhead light
              c.fillStyle = 'rgba(255, 228, 210, 0.24)';
              c.fillRect(sx + pad, sy + pad, subS - pad * 2, 2.5);
              c.fillRect(sx + pad, sy + pad, 2.5, subS - pad * 2);
              c.fillStyle = 'rgba(62, 32, 20, 0.24)';
              c.fillRect(sx + pad, sy + subS - pad - 2.5, subS - pad * 2, 2.5);
              c.fillRect(sx + subS - pad - 2.5, sy + pad, 2.5, subS - pad * 2);
            }
          }
        } else {
          // Large-format honed warm grey-stone slab w/ soft satin sky sheen & natural veining
          const sg = c.createLinearGradient(mx, my, mx + half, my + half);
          sg.addColorStop(0.0, '#c6c0b6');
          sg.addColorStop(0.45, '#b6b0a6');
          sg.addColorStop(0.82, '#c0bab0');
          sg.addColorStop(1.0, '#aba49a');
          c.fillStyle = sg;
          c.fillRect(mx + 5, my + 5, half - 10, half - 10);

          for (let k = 0; k < 48; k++) {
            const px = mx + 12 + hash2(mx + k * 11, my + k * 3) * (half - 24);
            const py = my + 12 + hash2(mx + k * 17, my + k * 9) * (half - 24);
            const rx = 24 + (k % 7) * 14;
            const ry = 10 + (k % 5) * 9;
            const gr = c.createRadialGradient(px, py, 2, px, py, rx);
            const tint = k % 3 === 0
              ? 'rgba(244, 240, 234, 0.20)'
              : k % 3 === 1
                ? 'rgba(128, 120, 112, 0.14)'
                : 'rgba(186, 178, 168, 0.16)';
            gr.addColorStop(0, tint);
            gr.addColorStop(1, 'rgba(0,0,0,0)');
            c.fillStyle = gr;
            c.beginPath();
            c.ellipse(px, py, rx, ry, (k % 5) * 0.4, 0, Math.PI * 2);
            c.fill();
          }

          c.strokeStyle = 'rgba(110, 104, 96, 0.18)';
          c.lineWidth = 2;
          for (let v = 0; v < 5; v++) {
            c.beginPath();
            c.moveTo(mx + 14, my + 48 + v * 92);
            c.bezierCurveTo(
              mx + half * 0.35, my + 22 + v * 92,
              mx + half * 0.65, my + 84 + v * 86,
              mx + half - 14, my + 58 + v * 88
            );
            c.stroke();
          }

          c.strokeStyle = 'rgba(255, 252, 246, 0.26)';
          c.lineWidth = 3;
          c.strokeRect(mx + 7, my + 7, half - 14, half - 14);
        }

        c.strokeStyle = '#686058';
        c.lineWidth = 7;
        c.strokeRect(mx + 3.5, my + 3.5, half - 7, half - 7);
      }
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: true });

  // 512x512 tangent-space grout normalMap
  const normalMap = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = 'rgb(128, 128, 255)';
    c.fillRect(0, 0, w, h);

    const carveGroove = (x, y, gw, gh, horizontal) => {
      if (horizontal) {
        c.fillStyle = 'rgb(128, 182, 236)';
        c.fillRect(x, y, gw, gh * 0.5);
        c.fillStyle = 'rgb(128, 74, 236)';
        c.fillRect(x, y + gh * 0.5, gw, gh * 0.5);
      } else {
        c.fillStyle = 'rgb(74, 128, 236)';
        c.fillRect(x, y, gw * 0.5, gh);
        c.fillStyle = 'rgb(182, 128, 236)';
        c.fillRect(x + gw * 0.5, y, gw * 0.5, gh);
      }
    };

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        carveGroove(mx, my, half, 4, true);
        carveGroove(mx, my + half - 4, half, 4, true);
        carveGroove(mx, my, 4, half, false);
        carveGroove(mx + half - 4, my, 4, half, false);
        if ((mr + mc) % 2 === 0) {
          const subS = half / 4;
          for (let i = 1; i < 4; i++) {
            carveGroove(mx, my + i * subS - 2, half, 4, true);
            carveGroove(mx + i * subS - 2, my, 4, half, false);
          }
        }
      }
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: false });

  // 512x512 calibrated satin roughnessMap: glossy-satin tile faces (52..76) vs matte mortar grout (230)!
  const roughnessMap = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = 'rgb(232, 232, 232)';
    c.fillRect(0, 0, w, h);

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        if ((mr + mc) % 2 === 0) {
          const subS = half / 4;
          for (let sr = 0; sr < 4; sr++) {
            for (let sc = 0; sc < 4; sc++) {
              const v = 64 + ((sr * 7 + sc * 11) % 22); // satin terracotta sheen
              c.fillStyle = `rgb(${v},${v},${v})`;
              c.fillRect(mx + sc * subS + 3, my + sr * subS + 3, subS - 6, subS - 6);
            }
          }
        } else {
          c.fillStyle = 'rgb(56, 56, 56)'; // honed reflective warm grey stone
          c.fillRect(mx + 4, my + 4, half - 8, half - 8);
          for (let k = 0; k < 28; k++) {
            const px = mx + 12 + hash2(mx + k, my + k * 3) * (half - 24);
            const py = my + 12 + hash2(mx + k * 5, my + k * 2) * (half - 24);
            const v = 46 + (k % 4) * 12;
            c.fillStyle = `rgba(${v},${v},${v},0.48)`;
            c.beginPath();
            c.arc(px, py, 16 + (k % 5) * 6, 0, Math.PI * 2);
            c.fill();
          }
        }
      }
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: false });

  return { map, normalMap, roughnessMap };
}

function createHoneyTimberTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    // Rich warm golden-honey Malaysian meranti/oak woodgrain
    const bg = c.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#8d572a');
    bg.addColorStop(0.28, '#b97b42');
    bg.addColorStop(0.62, '#c88c50');
    bg.addColorStop(1.0, '#824f25');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 180; i++) {
      const gx = (i / 180) * w + Math.sin(i * 1.9) * 3;
      const lw = 1 + (i % 3);
      c.strokeStyle = i % 3 === 0
        ? 'rgba(72, 36, 12, 0.28)'
        : i % 3 === 1
          ? 'rgba(242, 198, 140, 0.22)'
          : 'rgba(116, 66, 26, 0.20)';
      c.lineWidth = lw;
      c.beginPath();
      c.moveTo(gx, 0);
      c.bezierCurveTo(
        gx + Math.sin(i * 0.7) * 5, h * 0.33,
        gx - Math.cos(i * 1.1) * 5, h * 0.66,
        gx + Math.sin(i * 0.5) * 3, h
      );
      c.stroke();
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: true });
}

function createLedGlowAuraTex(THREE) {
  // Soft horizontal & vertical feathered warm-white LED glow halo spilling gently over adjacent honey slats!
  return makeCanvasTex(THREE, 128, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const hg = c.createLinearGradient(0, 0, w, 0);
    hg.addColorStop(0.00, 'rgba(255, 232, 192, 0.0)');
    hg.addColorStop(0.24, 'rgba(255, 240, 210, 0.28)');
    hg.addColorStop(0.42, 'rgba(255, 250, 238, 0.82)');
    hg.addColorStop(0.50, 'rgba(255, 254, 248, 0.98)');
    hg.addColorStop(0.58, 'rgba(255, 250, 238, 0.82)');
    hg.addColorStop(0.76, 'rgba(255, 240, 210, 0.28)');
    hg.addColorStop(1.00, 'rgba(255, 232, 192, 0.0)');
    c.fillStyle = hg;
    c.fillRect(0, 0, w, h);

    // Gentle rounded feathered falloff at bottom tip of LED slit
    c.globalCompositeOperation = 'destination-in';
    const vg = c.createLinearGradient(0, 0, 0, h);
    vg.addColorStop(0.00, 'rgba(255,255,255,1.0)');
    vg.addColorStop(0.88, 'rgba(255,255,255,1.0)');
    vg.addColorStop(0.96, 'rgba(255,255,255,0.45)');
    vg.addColorStop(1.00, 'rgba(255,255,255,0.0)');
    c.fillStyle = vg;
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
  }, { srgb: true });
}

function createTerracottaPlinthTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#6c4536');
    g.addColorStop(0.28, '#855746');
    g.addColorStop(0.74, '#794d3d');
    g.addColorStop(1, '#5d392c');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      const x = hash2(i, 1.3) * w;
      const y = hash2(2.7, i) * h;
      c.fillStyle = i % 2 === 0 ? 'rgba(216, 168, 146, 0.10)' : 'rgba(46, 24, 16, 0.12)';
      c.fillRect(x, y, 6 + (i % 10), 3 + (i % 5));
    }
  }, { wrap: true, repeatX: 4, repeatY: 1, srgb: true });
}

function createWallOutletTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.fillStyle = '#cfc7b8';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e7dfd2';
    c.fillRect(6, 6, w - 12, h - 12);
    c.strokeStyle = '#a89f90';
    c.lineWidth = 3;
    c.strokeRect(6, 6, w - 12, h - 12);
    c.strokeStyle = '#f8f4ec';
    c.lineWidth = 2;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#262320';
    c.fillRect(68, 42, 8, 16);
    c.fillRect(50, 72, 14, 8);
    c.fillRect(80, 72, 14, 8);
    c.fillStyle = '#ded6c6';
    c.fillRect(24, 44, 18, 36);
    c.strokeStyle = '#92897a';
    c.lineWidth = 2;
    c.strokeRect(24, 44, 18, 36);
    c.fillStyle = '#c43b28';
    c.fillRect(28, 47, 10, 4);
    c.fillStyle = '#c8c0b2';
    c.beginPath();
    c.arc(16, 64, 4, 0, Math.PI * 2);
    c.arc(112, 64, 4, 0, Math.PI * 2);
    c.fill();
  }, { srgb: true });
}

function createWhitePlasterSoffitTex(THREE) {
  // Smooth radial-shaded architectural warm-white plaster (bright sunlit atrium edge -> soft warm ivory bounce deeper inside!)
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, '#fbf8f2'); // bright daylight bounce right along atrium curved edge (v = 0)
    g.addColorStop(0.28, '#f3ede3');
    g.addColorStop(0.68, '#e7dfd3');
    g.addColorStop(1.00, '#dcd3c5'); // realistic subtle depth falloff over inner walkway (v = 1)
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);

    // Subtle matte trowel plaster grain
    for (let i = 0; i < 420; i++) {
      const x = hash2(i * 1.7, 3.1) * w;
      const y = hash2(4.9, i * 2.3) * h;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(180,168,152,0.08)';
      c.fillRect(x, y, 10 + (i % 14), 8 + (i % 10));
    }
  }, { srgb: true });
}

function createWelcomePlaqueTex(THREE) {
  // 512x768 Hi-DPI Rainforest Visitor Safety & Sanctuary Plaque (fitFillText + ClampToEdgeWrapping)
  return makeCanvasTex(THREE, 512, 768, (c, w, h) => {
    c.fillStyle = '#f2efe8';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#9ca3af';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
    c.strokeStyle = '#d1cdc3';
    c.lineWidth = 2;
    c.strokeRect(16, 16, w - 32, h - 32);

    const hg = c.createLinearGradient(0, 18, 0, 198);
    hg.addColorStop(0, '#1f5a30');
    hg.addColorStop(1, '#12381d');
    c.fillStyle = hg;
    c.fillRect(20, 20, w - 40, 168);

    // Paired botanical leaf emblem
    c.save();
    c.fillStyle = '#a3e635';
    c.beginPath();
    c.ellipse(w * 0.5 - 14, 66, 26, 12, -0.45, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#4ade80';
    c.beginPath();
    c.ellipse(w * 0.5 + 16, 68, 22, 10, 0.42, 0, Math.PI * 2);
    c.fill();
    c.restore();

    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.font = '800 36px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'THE RAINFOREST', w * 0.5, 130, w - 72);
    c.font = '600 20px "Inter", sans-serif';
    c.fillStyle = '#d9f99d';
    fitFillText(c, '1 UTAMA SHOPPING CENTRE  •  LG1UPRF', w * 0.5, 164, w - 72);

    c.fillStyle = '#111827';
    c.font = '800 30px "Inter", sans-serif';
    fitFillText(c, 'VISITOR SAFETY', w * 0.5, 246, w - 80);
    c.fillStyle = '#8b5038';
    c.fillRect(112, 262, w - 224, 5);

    const rows = [
      ['#b91c1c', 'NO CLIMBING', 'Please keep off the railing & curb'],
      ['#b45309', 'PROTECT KOI', 'Use official fish pellets only'],
      ['#15803d', 'ECO SANCTUARY', 'Living Malaysian rainforest atrium']
    ];
    rows.forEach(([col, title, sub], i) => {
      const y = 326 + i * 116;
      c.fillStyle = '#e5e0d5';
      c.fillRect(36, y - 34, w - 72, 92);
      c.strokeStyle = '#d4cec2';
      c.lineWidth = 2;
      c.strokeRect(36, y - 34, w - 72, 92);

      c.fillStyle = col;
      c.beginPath();
      c.arc(84, y + 12, 26, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.font = '900 28px sans-serif';
      c.textAlign = 'center';
      fitFillText(c, i === 0 ? '!' : i === 1 ? '✦' : '♣', 84, y + 22, 36);

      c.textAlign = 'left';
      c.fillStyle = '#111827';
      c.font = '800 24px "Inter", sans-serif';
      fitFillText(c, title, 128, y + 4, w - 180);
      c.fillStyle = '#374151';
      c.font = '600 19px "Inter", sans-serif';
      fitFillText(c, sub, 128, y + 36, w - 180);
    });

    c.fillStyle = '#143d20';
    c.fillRect(36, h - 84, w - 72, 50);
    c.textAlign = 'center';
    c.fillStyle = '#fef9c3';
    c.font = '700 20px "Inter", sans-serif';
    fitFillText(c, 'THANK YOU  •  TERIMA KASIH', w * 0.5, h - 52, w - 104);
  }, { srgb: true, anisotropy: 4 });
}

function createTreetopPlaqueTex(THREE) {
  // 512x768 Hi-DPI Treetop Adventure @ Rainforest (Lot G363) Info Plaque
  return makeCanvasTex(THREE, 512, 768, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#0a2916');
    bg.addColorStop(0.55, '#134222');
    bg.addColorStop(1.0, '#0e1d13');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const sun = c.createRadialGradient(w * 0.5, 268, 16, w * 0.5, 268, 224);
    sun.addColorStop(0.0, 'rgba(250, 204, 21, 0.72)');
    sun.addColorStop(0.45, 'rgba(34, 197, 94, 0.28)');
    sun.addColorStop(1.0, 'rgba(10, 41, 22, 0)');
    c.fillStyle = sun;
    c.fillRect(20, 20, w - 40, 420);

    // High-ropes suspension bridge graphic
    c.strokeStyle = '#facc15';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(44, 316);
    c.quadraticCurveTo(w * 0.5, 368, w - 44, 308);
    c.stroke();
    c.strokeStyle = '#d97706';
    c.lineWidth = 7;
    for (let s = 0; s < 8; s++) {
      const sx = 68 + s * 52;
      c.beginPath();
      c.moveTo(sx, 336);
      c.lineTo(sx, 376);
      c.stroke();
    }

    c.fillStyle = 'rgba(8, 26, 15, 0.90)';
    c.fillRect(28, 92, w - 56, 158);
    c.strokeStyle = '#4ade80';
    c.lineWidth = 5;
    c.strokeRect(28, 92, w - 56, 158);

    c.textAlign = 'center';
    c.fillStyle = '#fde047';
    c.font = '900 54px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'TREETOP', w * 0.5, 160, w - 88);
    c.fillStyle = '#4ade80';
    c.font = '900 42px "Montserrat", "Inter", sans-serif';
    fitFillText(c, 'ADVENTURE', w * 0.5, 214, w - 88);
    c.fillStyle = '#d9f99d';
    c.font = '700 18px "Inter", sans-serif';
    fitFillText(c, '@ RAINFOREST  •  LOT G363', w * 0.5, 240, w - 88);

    c.fillStyle = '#c2410c';
    c.fillRect(44, 422, w - 88, 66);
    c.fillStyle = '#ffffff';
    c.font = '800 26px "Inter", sans-serif';
    fitFillText(c, 'HIGH ROPES COURSE', w * 0.5, 464, w - 116);

    c.fillStyle = '#f1efe8';
    c.fillRect(28, 514, w - 56, 224);
    c.fillStyle = '#14532d';
    c.textAlign = 'left';
    c.font = '800 24px "Inter", sans-serif';
    fitFillText(c, 'CHECK-IN COUNTER', 50, 566, 290);
    c.fillStyle = '#1f2937';
    c.font = '700 20px "Inter", sans-serif';
    fitFillText(c, 'Lot G363, GF Rainforest', 50, 606, 290);
    c.font = '600 19px "Inter", sans-serif';
    fitFillText(c, 'Daily 10:00 AM - 9:30 PM', 50, 642, 290);
    c.fillStyle = '#15803d';
    c.font = '800 22px "Inter", sans-serif';
    fitFillText(c, 'BY CAMP5 CLIMBING', 50, 696, 290);

    // Crisp QR code with white quiet-zone border
    c.fillStyle = '#ffffff';
    c.fillRect(354, 546, 112, 112);
    c.fillStyle = '#111827';
    c.fillRect(362, 554, 96, 96);
    c.fillStyle = '#ffffff';
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 5; col++) {
        if ((r + col * 2) % 2 === 0) c.fillRect(370 + col * 16, 562 + r * 16, 12, 12);
      }
    }
    c.fillStyle = '#374151';
    c.textAlign = 'center';
    c.font = '700 14px "Inter", sans-serif';
    fitFillText(c, 'SCAN TO BOOK', 410, 682, 112);

    c.strokeStyle = '#9ca3af';
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
  }, { srgb: true, anisotropy: 4 });
}

function createBotanicalStakeTex(THREE, commonName, sciName) {
  return makeCanvasTex(THREE, 256, 128, (c, w, h) => {
    c.fillStyle = '#1b241d';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#a39161';
    c.lineWidth = 6;
    c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#2d4a32';
    c.fillRect(10, 10, w - 20, 26);
    c.textAlign = 'center';
    c.fillStyle = '#d9f99d';
    c.font = '700 13px "Inter", sans-serif';
    fitFillText(c, '1 UTAMA ARBORETUM', w * 0.5, 27, w - 28);
    c.fillStyle = '#ffffff';
    c.font = '800 22px "Montserrat", "Inter", sans-serif';
    fitFillText(c, commonName, w * 0.5, 68, w - 28);
    c.fillStyle = '#cbd5e1';
    c.font = 'italic 600 15px "Inter", sans-serif';
    fitFillText(c, sciName, w * 0.5, 100, w - 28);
  }, { srgb: true, anisotropy: 4 });
}

function createOrganicBarkTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    c.fillStyle = '#2d2017';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const bx = (i / 110) * w;
      const colPick = i % 6;
      c.strokeStyle = colPick === 0
        ? '#160f0a'
        : colPick === 1
          ? '#463425'
          : colPick === 2
            ? '#38281c'
            : colPick === 3
              ? '#584330'
              : colPick === 4
                ? '#364129'
                : '#231811';
      c.lineWidth = 2 + (i % 5);
      c.beginPath();
      c.moveTo(bx, 0);
      for (let sy = 48; sy <= h; sy += 48) {
        c.lineTo(bx + Math.sin(i * 1.7 + sy * 0.032) * 8, sy);
      }
      c.stroke();
    }
    for (let k = 0; k < 90; k++) {
      const kx = hash2(k, 9.1) * w;
      const ky = hash2(4.4, k) * h;
      c.fillStyle = k % 3 === 0
        ? 'rgba(18, 12, 8, 0.42)'
        : k % 3 === 1
          ? 'rgba(98, 78, 56, 0.24)'
          : 'rgba(66, 86, 46, 0.24)';
      c.fillRect(kx, ky, 10 + (k % 16), 3 + (k % 3));
    }
  }, { wrap: true, repeatX: 2, repeatY: 3, srgb: true });
}

function createCanopyLeafClusterTex(THREE) {
  // 512x512 photorealistic multi-depth shaded Malaysian dipterocarp/ficus canopy cluster
  // Deep shadowed core leaves -> rich emerald mid-layer -> sunlit dappled outer leaflets (ZERO cartoon paddles!)
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    // Fine crooked dark woody twigs
    c.strokeStyle = '#251a11';
    c.lineCap = 'round';
    const twigEnds = [
      [92, 126], [192, 68], [326, 78], [422, 148],
      [78, 272], [434, 286], [148, 404], [364, 410]
    ];
    for (const [tx, ty] of twigEnds) {
      c.lineWidth = 3.5;
      c.beginPath();
      c.moveTo(w * 0.5, h * 0.56);
      c.quadraticCurveTo((w * 0.5 + tx) * 0.5, (h * 0.56 + ty) * 0.44, tx, ty);
      c.stroke();
    }

    // 112 finely scaled overlapping lance/ficus leaves in 3 depth/light passes!
    const drawLayer = (count, radMax, lenBase, widBase, pal, seedOff) => {
      for (let i = 0; i < count; i++) {
        const ang = (i + seedOff) * 2.39996;
        const rad = Math.sqrt((i + 0.4) / count) * radMax;
        const lx = w * 0.5 + Math.cos(ang) * rad;
        const ly = h * 0.5 + Math.sin(ang) * rad;
        const len = lenBase + (i % 5) * 7;
        const wid = widBase + (i % 4) * 2.8;
        const rot = ang + Math.sin((i + seedOff) * 1.9) * 0.52;

        c.save();
        c.translate(lx, ly);
        c.rotate(rot);

        const lg = c.createLinearGradient(-len * 0.5, 0, len * 0.5, 0);
        lg.addColorStop(0.0, pal[0]);
        lg.addColorStop(0.55, pal[1]);
        lg.addColorStop(1.0, pal[2]);
        c.fillStyle = lg;

        c.beginPath();
        c.moveTo(-len * 0.52, 0);
        c.bezierCurveTo(-len * 0.12, -wid * 0.95, len * 0.25, -wid * 0.72, len * 0.54, 0);
        c.bezierCurveTo(len * 0.25, wid * 0.72, -len * 0.12, wid * 0.95, -len * 0.52, 0);
        c.closePath();
        c.fill();

        // Subtle midrib highlight
        c.strokeStyle = 'rgba(176, 212, 132, 0.28)';
        c.lineWidth = 1.0;
        c.beginPath();
        c.moveTo(-len * 0.42, 0);
        c.lineTo(len * 0.44, 0);
        c.stroke();
        c.restore();
      }
    };

    // Pass 1: Deep jungle-shadow interior core
    drawLayer(40, 178, 36, 11, ['#0c220e', '#143316', '#1e481e'], 0.3);
    // Pass 2: Rich Malaysian emerald mid-canopy foliage
    drawLayer(44, 206, 32, 10, ['#163918', '#255623', '#3d742e'], 11.7);
    // Pass 3: Sunlit dappled olive-emerald outer tips
    drawLayer(28, 214, 28, 8.5, ['#245222', '#3f762f', '#6b9d40'], 27.1);
  }, { srgb: true });
}

function createTropicalFernSprigTex(THREE) {
  // 512x512 photorealistic feathered tropical fern / lush rainforest understory spray
  // Replaces cartoon round paddle leaves behind balustrade with natural finely serrated fronds & deep emerald shadows!
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    const drawArchingFrond = (sx, sy, angle, len, spread, darkCol, midCol, tipCol) => {
      c.save();
      c.translate(sx, sy);
      c.rotate(angle);

      // Slender arching stem rachis
      c.strokeStyle = darkCol;
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(spread * 0.25, -len * 0.5, spread * 0.42, -len);
      c.stroke();

      // 18 pairs of delicate tapered pinnate fern/palm leaflets along curved stem
      const pairs = 18;
      for (let p = 1; p <= pairs; p++) {
        const t = p / (pairs + 1);
        const rx = 2 * (1 - t) * t * (spread * 0.25) + t * t * (spread * 0.42);
        const ry = -t * len;
        const env = Math.sin(t * Math.PI);
        const leafLen = (18 + env * 58) * (0.85 + (p % 3) * 0.1);
        const leafWid = 4.2 + env * 5.8;

        for (const side of [-1, 1]) {
          c.save();
          c.translate(rx, ry);
          c.rotate(side * (0.95 - t * 0.42));
          const lg = c.createLinearGradient(0, 0, side * leafLen, 0);
          lg.addColorStop(0.0, darkCol);
          lg.addColorStop(0.55, midCol);
          lg.addColorStop(1.0, tipCol);
          c.fillStyle = lg;
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(side * leafLen * 0.45, -leafWid, side * leafLen, -leafWid * 0.15);
          c.quadraticCurveTo(side * leafLen * 0.45, leafWid * 0.72, 0, 0);
          c.closePath();
          c.fill();
          c.restore();
        }
      }
      c.restore();
    };

    // Multi-layered dense natural fern & tropical broadleaf bush spray (deep shadow back -> rich sunlit front)
    drawArchingFrond(256, 488, -0.68, 355, -75, '#0d250f', '#19421c', '#2c6028');
    drawArchingFrond(256, 488, 0.66, 360, 75, '#0d250f', '#19421c', '#2c6028');
    drawArchingFrond(256, 492, -0.34, 410, -45, '#133315', '#245724', '#437c32');
    drawArchingFrond(256, 492, 0.32, 415, 45, '#133315', '#245724', '#437c32');
    drawArchingFrond(256, 496, -0.04, 438, 18, '#1a421b', '#2f6b2a', '#5b943a');
    drawArchingFrond(236, 496, -0.92, 275, -55, '#143616', '#265b26', '#467e32');
    drawArchingFrond(276, 496, 0.90, 280, 55, '#143616', '#265b26', '#467e32');
  }, { srgb: true });
}

function createTreetopSignTex(THREE) {
  // 1024x288 razor-sharp backlit emerald-green 'TREETOP ADVENTURE @ RAINFOREST • LOT G363' sign!
  return makeCanvasTex(THREE, 1024, 288, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f1812');
    bg.addColorStop(0.5, '#16241a');
    bg.addColorStop(1, '#0b120d');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle dark architectural louver backing ribs
    c.fillStyle = 'rgba(255, 255, 255, 0.025)';
    for (let y = 12; y < h; y += 14) {
      c.fillRect(0, y, w, 3);
    }

    // Subtle soft emerald backlit aura behind letters (controlled so text stays razor-sharp, never washed out!)
    const glow = c.createRadialGradient(w * 0.52, h * 0.46, 24, w * 0.52, h * 0.46, 460);
    glow.addColorStop(0.0, 'rgba(34, 197, 94, 0.36)');
    glow.addColorStop(0.60, 'rgba(22, 163, 74, 0.14)');
    glow.addColorStop(1.0, 'rgba(13, 20, 15, 0.0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // Crisp glowing emerald pine/canopy crest emblem on left
    c.save();
    c.shadowColor = '#22c55e';
    c.shadowBlur = 18;
    c.fillStyle = '#4ade80';
    for (let b = 0; b < 3; b++) {
      c.beginPath();
      c.moveTo(92, 46 + b * 38);
      c.lineTo(50 - b * 8, 118 + b * 34);
      c.lineTo(134 + b * 8, 118 + b * 34);
      c.closePath();
      c.fill();
    }
    c.fillStyle = '#d9f99d';
    c.fillRect(86, 178, 12, 42);
    c.restore();

    const drawBacklitLetters = (text, x, y, maxW, fontStr, haloCol, coreCol) => {
      c.save();
      c.font = fontStr;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.shadowColor = haloCol;
      c.shadowBlur = 22;
      c.strokeStyle = haloCol;
      c.lineWidth = 7;
      fitStrokeText(c, text, x, y, maxW);
      c.shadowBlur = 8;
      c.fillStyle = coreCol;
      fitFillText(c, text, x, y, maxW);
      c.restore();
    };

    const textMaxW = w - 210;
    drawBacklitLetters('TREETOP', 174, 90, textMaxW, '900 88px "Montserrat", "Inter", sans-serif', '#16a34a', '#dcfce7');
    drawBacklitLetters('ADVENTURE', 174, 176, textMaxW, '900 76px "Montserrat", "Inter", sans-serif', '#15803d', '#bbf7d0');

    c.save();
    c.shadowColor = '#22c55e';
    c.shadowBlur = 12;
    c.fillStyle = '#4ade80';
    c.fillRect(174, 224, 790, 4);
    c.shadowBlur = 4;
    c.fillStyle = '#d9f99d';
    c.font = '800 22px "Inter", sans-serif';
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    fitFillText(c, '@ RAINFOREST  •  LOT G363  •  HIGH ROPES COURSE', 174, 254, textMaxW);
    c.restore();
  }, { srgb: true, anisotropy: 4 });
}

function createCoolAtriumGalleryTex(THREE) {
  // Soft cool-blue shaded sunlit opposite-atrium gallery window backdrop (ZERO pure-white blowout!)
  return makeCanvasTex(THREE, 512, 256, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.00, '#5a7892'); // shaded opposite ceiling overhang
    bg.addColorStop(0.24, '#8db4cf'); // cool daylight sky-blue glass wash
    bg.addColorStop(0.62, '#a8c8de'); // soft mid-gallery daylight bounce
    bg.addColorStop(0.86, '#7a9ab2');
    bg.addColorStop(1.00, '#4e6374'); // lower gallery floor shadow
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle architectural mall glazing mullions & opposite level balcony railing lines
    c.fillStyle = 'rgba(34, 48, 60, 0.36)';
    for (let x = 64; x < w; x += 96) {
      c.fillRect(x, 0, 5, h);
    }
    c.fillStyle = 'rgba(28, 38, 48, 0.32)';
    c.fillRect(0, 44, w, 6);
    c.fillRect(0, 178, w, 5);
    c.fillRect(0, 206, w, 4);

    // Subtle vertical glass sheen streaks
    for (let s = 0; s < 5; s++) {
      const sx = 32 + s * 102;
      const sg = c.createLinearGradient(sx, 0, sx + 48, h);
      sg.addColorStop(0, 'rgba(220, 238, 250, 0.14)');
      sg.addColorStop(0.5, 'rgba(220, 238, 250, 0.04)');
      sg.addColorStop(1, 'rgba(220, 238, 250, 0.10)');
      c.fillStyle = sg;
      c.fillRect(sx, 0, 48, h);
    }
  }, { srgb: true });
}

function createAoRingTex(THREE, coreAlpha = 0.72) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.00, `rgba(14, 10, 7, ${coreAlpha})`);
    g.addColorStop(0.32, `rgba(14, 10, 7, ${(coreAlpha * 0.78).toFixed(2)})`);
    g.addColorStop(0.62, `rgba(14, 10, 7, ${(coreAlpha * 0.28).toFixed(2)})`);
    g.addColorStop(1.00, 'rgba(14, 10, 7, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createAoStripTex(THREE) {
  return makeCanvasTex(THREE, 64, 64, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.00, 'rgba(16, 11, 8, 0.68)');
    g.addColorStop(0.28, 'rgba(16, 11, 8, 0.34)');
    g.addColorStop(0.68, 'rgba(16, 11, 8, 0.10)');
    g.addColorStop(1.00, 'rgba(16, 11, 8, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createWarmGlowDiscTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 60);
    g.addColorStop(0.0, 'rgba(255, 246, 208, 0.84)');
    g.addColorStop(0.35, 'rgba(252, 218, 128, 0.42)');
    g.addColorStop(0.72, 'rgba(226, 180, 86, 0.12)');
    g.addColorStop(1.0, 'rgba(226, 180, 86, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { srgb: true });
}

// ============================================================================
// MAIN HERO SCENE BUILDER
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const GF_Y = Array.isArray(FLOORS) && FLOORS[1] ? FLOORS[1].y : 6.0;

  const RF_CX = 38.0;
  const RF_CZ = 0.0;
  const RF_RX = 17.6;
  const RF_RZ = 12.8;

  // Locked POV-23 camera reference
  const CAM_X = 47.0;
  const CAM_Z = 14.8;

  // Cantilevered warm-white curved plaster soffit height (4.62m clear height -> hero column exits cleanly PAST top edge of frame!)
  const SOFFIT_Y = GF_Y + 4.62; // y = 10.62m
  const COL_TOP_Y = GF_Y + 5.45; // y = 11.45m (seats 100% flush into 1F structural slab!)

  // Hero column rf-col-2 exact coordinates
  const COL2_ANG = 1.32;
  const COL2_X = RF_CX + Math.cos(COL2_ANG) * 18.25; // 42.527
  const COL2_Z = Math.sin(COL2_ANG) * 13.30;        // 12.883

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const floorMaps = createTerracottaCheckerTextures(THREE);
  const terracottaFloorMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: floorMaps.map,
    normalMap: floorMaps.normalMap,
    normalScale: new THREE.Vector2(0.82, 0.82),
    roughnessMap: floorMaps.roughnessMap,
    roughness: 0.66, // calibrated satin reflection on tile faces while grout stays matte!
    metalness: 0.08,
    envMapIntensity: 1.32
  });

  const honeyTex = createHoneyTimberTex(THREE);
  const honeySlatMat = new THREE.MeshStandardMaterial({
    color: '#d8a978',
    map: honeyTex,
    roughness: 0.46,
    metalness: 0.05,
    envMapIntensity: 0.65
  });

  const darkCoreMat = new THREE.MeshStandardMaterial({
    color: '#19120d',
    roughness: 0.74,
    metalness: 0.08
  });

  const charcoalFluteMat = new THREE.MeshStandardMaterial({
    color: '#151618',
    roughness: 0.34,
    metalness: 0.38,
    envMapIntensity: 0.62
  });

  // Warm soft glowing vertical LED slits + feathered light-spill aura
  const colLedCoreMat = new THREE.MeshStandardMaterial({
    color: '#fffef9',
    emissive: '#ffefd4',
    emissiveIntensity: 2.05,
    roughness: 0.14,
    metalness: 0.0
  });
  const colLedBackingMat = new THREE.MeshStandardMaterial({
    color: '#fff4df',
    emissive: '#ffe0ad',
    emissiveIntensity: 1.30,
    roughness: 0.26,
    metalness: 0.0
  });
  const ledGlowAuraMat = new THREE.MeshBasicMaterial({
    map: createLedGlowAuraTex(THREE),
    transparent: true,
    opacity: 0.66,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const plinthTex = createTerracottaPlinthTex(THREE);
  const terracottaPlinthMat = new THREE.MeshStandardMaterial({
    color: '#9e624b',
    map: plinthTex,
    roughness: 0.54,
    metalness: 0.04,
    envMapIntensity: 0.48
  });
  const terracottaCurbMat = new THREE.MeshStandardMaterial({
    color: '#8f5946',
    map: plinthTex,
    roughness: 0.50,
    metalness: 0.06,
    envMapIntensity: 0.55
  });

  const outletTex = createWallOutletTex(THREE);
  const outletFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: outletTex,
    roughness: 0.38,
    metalness: 0.04
  });
  const outletSideMat = new THREE.MeshStandardMaterial({
    color: '#cfc7b8',
    roughness: 0.44,
    metalness: 0.04
  });

  // TRUE Specular Brushed Stainless Steel PBR (rich metallic silver albedo — NOT chalk white!)
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#a4aeb8',
    roughness: 0.23,
    metalness: 0.88,
    envMapIntensity: 1.48
  });
  const brushedSteelPostMat = new THREE.MeshStandardMaterial({
    color: '#919ba6',
    roughness: 0.26,
    metalness: 0.86,
    envMapIntensity: 1.36
  });
  const steelClampMat = new THREE.MeshStandardMaterial({
    color: '#636d78',
    roughness: 0.30,
    metalness: 0.84,
    envMapIntensity: 1.15
  });
  const floorHatchMat = new THREE.MeshStandardMaterial({
    color: '#8e969e',
    roughness: 0.28,
    metalness: 0.82,
    envMapIntensity: 1.12
  });

  const soffitTex = createWhitePlasterSoffitTex(THREE);
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#faf6ef',
    map: soffitTex,
    emissive: '#ede4d6',
    emissiveIntensity: 0.46, // subtle warm daylight bounce w/ real radial shading (zero flat uniform void!)
    roughness: 0.74,
    metalness: 0.0,
    envMapIntensity: 0.28
  });
  const soffitLipMat = new THREE.MeshStandardMaterial({
    color: '#b47444',
    map: honeyTex,
    emissive: '#4d2c15',
    emissiveIntensity: 0.14,
    roughness: 0.48,
    metalness: 0.05
  });
  const bulkheadTerraMat = new THREE.MeshStandardMaterial({
    color: '#ae6e4e',
    roughness: 0.62,
    metalness: 0.03
  });
  const downlightBezelMat = new THREE.MeshStandardMaterial({
    color: '#ded8ce',
    roughness: 0.42,
    metalness: 0.18
  });
  const downlightBulbMat = new THREE.MeshStandardMaterial({
    color: '#fffef7',
    emissive: '#ffedc2',
    emissiveIntensity: 1.65,
    roughness: 0.15
  });

  const plaqueWelcomeMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: createWelcomePlaqueTex(THREE),
    emissive: '#f4f1ea',
    emissiveIntensity: 0.05,
    roughness: 0.36,
    metalness: 0.04
  });
  const plaqueTreetopMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: createTreetopPlaqueTex(THREE),
    emissive: '#d8f3dc',
    emissiveIntensity: 0.05,
    roughness: 0.36,
    metalness: 0.04
  });

  const barkTex = createOrganicBarkTex(THREE);
  const barkMat = new THREE.MeshStandardMaterial({
    color: '#634d39',
    map: barkTex,
    roughness: 0.90,
    metalness: 0.02,
    envMapIntensity: 0.20
  });

  const leafClusterTex = createCanopyLeafClusterTex(THREE);
  const fernSprigTex = createTropicalFernSprigTex(THREE);
  const canopyLeafMats = [
    new THREE.MeshStandardMaterial({
      color: '#9bc482',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide
    }),
    new THREE.MeshStandardMaterial({
      color: '#73a25b',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.76,
      metalness: 0.02,
      side: THREE.DoubleSide
    }),
    new THREE.MeshStandardMaterial({
      color: '#527e42',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide
    })
  ];
  const fernUnderstoryMat = new THREE.MeshStandardMaterial({
    color: '#8eb874',
    map: fernSprigTex,
    alphaTest: 0.36,
    roughness: 0.64,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const sunlitFernMat = new THREE.MeshStandardMaterial({
    color: '#b4d682',
    map: fernSprigTex,
    emissive: '#3e541a',
    emissiveIntensity: 0.28,
    alphaTest: 0.36,
    roughness: 0.62,
    side: THREE.DoubleSide
  });

  const oliveBronzeMat = new THREE.MeshStandardMaterial({
    color: '#696244',
    roughness: 0.46,
    metalness: 0.44,
    envMapIntensity: 0.72
  });
  const oliveDarkMat = new THREE.MeshStandardMaterial({
    color: '#46412d',
    roughness: 0.56,
    metalness: 0.36
  });
  const ttTimberDeckMat = new THREE.MeshStandardMaterial({
    color: '#86643f',
    map: honeyTex,
    roughness: 0.74,
    metalness: 0.04
  });
  const ttCableMat = new THREE.MeshStandardMaterial({
    color: '#343b42',
    roughness: 0.40,
    metalness: 0.74
  });

  const ttSignTex = createTreetopSignTex(THREE);
  const ttSignFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: ttSignTex,
    emissive: '#8cf0a8',
    emissiveMap: ttSignTex,
    emissiveIntensity: 1.50, // crisp glowing green backlit sign w/o blowing out letter legibility!
    roughness: 0.30,
    metalness: 0.06
  });

  const bgGalleryMat = new THREE.MeshStandardMaterial({
    color: '#d4e4f0',
    map: createCoolAtriumGalleryTex(THREE),
    emissive: '#7ca5c4',
    emissiveIntensity: 0.22, // soft cool-blue sunlit atrium depth — ZERO pure-white blowout!
    roughness: 0.48,
    metalness: 0.08
  });

  const floorAoRingMat = new THREE.MeshBasicMaterial({
    map: createAoRingTex(THREE, 0.76),
    transparent: true,
    opacity: 0.92,
    depthWrite: false
  });
  const ceilAoRingMat = new THREE.MeshBasicMaterial({
    map: createAoRingTex(THREE, 0.38),
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const aoStripMat = new THREE.MeshBasicMaterial({
    map: createAoStripTex(THREE),
    transparent: true,
    opacity: 0.88,
    depthWrite: false
  });
  const warmGlowMat = new THREE.MeshBasicMaterial({
    map: createWarmGlowDiscTex(THREE),
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // ==========================================================================
  // 1. FOREGROUND-LEFT HERO FULL-HEIGHT WOOD-SLAT LED COLUMN (rf-col-2)
  //    Extends ALL THE WAY UP to y = 11.45m (flush into 1F slab, past top viewport edge!)
  //    ZERO chopped top / ZERO black lid!
  // ==========================================================================
  {
    const colGrp = new THREE.Group();
    colGrp.name = 'POV23_HeroTimberLedColumn';
    colGrp.position.set(COL2_X, GF_Y, COL2_Z);

    const colTopH = COL_TOP_Y - GF_Y; // 5.45m -> cleanly pierces SOFFIT_Y (4.62m) into 1F slab!
    const soffitLocalY = SOFFIT_Y - GF_Y; // 4.62m
    const plinthH = 0.235;
    const plinthR = 0.654; // cleanly encloses Stage A's 0.636m orange floor ring!
    const coreR = 0.650;
    const slatRingR = 0.678;

    // Crisp grounded radial contact AO disc on terracotta floor (y = 6.0305, renderOrder = 4)
    const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(2.26, 2.26), floorAoRingMat);
    aoDisc.rotation.set(-Math.PI / 2, 0, 0);
    aoDisc.position.set(0, 0.0305, 0);
    aoDisc.renderOrder = 4;
    colGrp.add(aoDisc);

    // Subtle soft ceiling-junction contact AO ring on underside of soffit (zero harsh black lid!)
    const ceilAo = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 1.96), ceilAoRingMat);
    ceilAo.rotation.set(Math.PI / 2, 0, 0);
    ceilAo.position.set(0, soffitLocalY - 0.005, 0);
    ceilAo.renderOrder = 4;
    colGrp.add(ceilAo);

    // Recessed circular terracotta plinth base + brushed-stainless kick trim + crisp shadow reveal
    const plinthMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(plinthR - 0.004, plinthR, plinthH, 28, 1, true),
      terracottaPlinthMat
    );
    plinthMesh.position.set(0, 0.028 + plinthH * 0.5, 0);
    const plinthKickRing = new THREE.Mesh(
      new THREE.CylinderGeometry(plinthR + 0.004, plinthR + 0.006, 0.032, 24, 1, true),
      steelClampMat
    );
    plinthKickRing.position.set(0, 0.028 + 0.016, 0);
    const plinthReveal = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR - 0.004, coreR - 0.004, 0.036, 24, 1, true),
      darkCoreMat
    );
    plinthReveal.position.set(0, 0.028 + plinthH + 0.014, 0);
    const ceilTrimCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(slatRingR + 0.045, slatRingR + 0.045, 0.024, 24, 1, true),
      oliveDarkMat
    );
    ceilTrimCollar.position.set(0, soffitLocalY - 0.014, 0);
    colGrp.add(plinthMesh, plinthKickRing, plinthReveal, ceilTrimCollar);

    // Inner matte dark shadow drum running ALL THE WAY UP into 1F ceiling slab (hides legacy core/bars!)
    const coreH = colTopH - plinthH;
    const coreMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR, coreR, coreH, 24, 1, true),
      darkCoreMat
    );
    coreMesh.position.set(0, 0.028 + plinthH + coreH * 0.5, 0);
    colGrp.add(coreMesh);

    // 48 Sculpted 3D vertical honey-timber slats rising ALL THE WAY UP past top of frame into ceiling slab!
    const slatCount = 48;
    const slatH = colTopH - plinthH - 0.01;
    const slatY = 0.028 + plinthH + slatH * 0.5;
    const slatGeo = new THREE.BoxGeometry(0.050, slatH, 0.052);
    for (let i = 0; i < slatCount; i++) {
      const a = (i / slatCount) * Math.PI * 2;
      const slat = new THREE.Mesh(slatGeo, honeySlatMat);
      slat.position.set(Math.cos(a) * slatRingR, slatY, Math.sin(a) * slatRingR);
      slat.rotation.set(0, -a, 0);
      colGrp.add(slat);
    }

    const camAng = Math.atan2(CAM_Z - COL2_Z, CAM_X - COL2_X);

    // Lower ~40% Staggered Dark-Charcoal Accent Flutes tucked inside slat channels
    const darkHeightsPattern = [
      1.52, 0.74, 1.20, 0.56, 1.38, 0.94, 1.66, 0.68,
      1.28, 0.86, 1.48, 0.60, 1.14, 0.98, 1.56, 0.78
    ];
    const fluteGeoCache = new Map();
    const getFluteGeo = (h) => {
      const key = h.toFixed(2);
      if (!fluteGeoCache.has(key)) {
        fluteGeoCache.set(key, new THREE.BoxGeometry(0.032, h, 0.024));
      }
      return fluteGeoCache.get(key);
    };
    for (let i = 0; i < slatCount; i++) {
      if (i % 3 === 1) continue;
      const chAng = ((i + 0.5) / slatCount) * Math.PI * 2;
      const fh = darkHeightsPattern[i % darkHeightsPattern.length];
      const flute = new THREE.Mesh(getFluteGeo(fh), charcoalFluteMat);
      flute.position.set(Math.cos(chAng) * 0.674, 0.028 + plinthH + fh * 0.5, Math.sin(chAng) * 0.674);
      flute.rotation.set(0, -chAng, 0);
      colGrp.add(flute);
    }

    // Upper ~60% Staggered Glowing Warm-White Vertical LED Light Slits running continuously up into ceiling!
    const ledSlitSpecs = [
      // Camera-facing hero slits (with soft feathered glow aura planes!)
      { ang: camAng + 0.72, botY: 2.38, hero: true },
      { ang: camAng + 0.28, botY: 3.12, hero: true },
      { ang: camAng - 0.14, botY: 1.64, hero: true }, // Signature LONG glowing vertical slit!
      { ang: camAng - 0.56, botY: 3.04, hero: true },
      // 360° circumference slits
      { ang: camAng + 1.28, botY: 2.65, hero: false },
      { ang: camAng + 1.85, botY: 2.05, hero: false },
      { ang: camAng + 2.42, botY: 2.88, hero: false },
      { ang: camAng + 3.00, botY: 2.18, hero: false },
      { ang: camAng + 3.58, botY: 2.95, hero: false },
      { ang: camAng + 4.15, botY: 1.92, hero: false },
      { ang: camAng + 4.72, botY: 2.74, hero: false },
      { ang: camAng + 5.22, botY: 2.36, hero: false }
    ];
    const slitCoreUnitGeo = new THREE.BoxGeometry(0.022, 1.0, 0.030);
    const slitBackUnitGeo = new THREE.BoxGeometry(0.014, 1.0, 0.044);
    const slitAuraUnitGeo = new THREE.PlaneGeometry(0.115, 1.0);
    for (const spec of ledSlitSpecs) {
      const step = (Math.PI * 2) / slatCount;
      const chIdx = Math.round(spec.ang / step - 0.5);
      const a = (chIdx + 0.5) * step;
      const topY = soffitLocalY + 0.35; // extends cleanly up into ceiling slab!
      const len = Math.max(0.75, topY - spec.botY);
      const midY = spec.botY + len * 0.5;

      const slitCore = new THREE.Mesh(slitCoreUnitGeo, colLedCoreMat);
      slitCore.scale.set(1, len, 1);
      slitCore.position.set(Math.cos(a) * 0.691, midY, Math.sin(a) * 0.691);
      slitCore.rotation.set(0, -a, 0);

      const slitBack = new THREE.Mesh(slitBackUnitGeo, colLedBackingMat);
      slitBack.scale.set(1, len + 0.04, 1);
      slitBack.position.set(Math.cos(a) * 0.668, midY, Math.sin(a) * 0.668);
      slitBack.rotation.set(0, -a, 0);
      colGrp.add(slitCore, slitBack);

      if (spec.hero) {
        // Feathered warm-white glow aura plane kissing outer slat lips
        const aura = new THREE.Mesh(slitAuraUnitGeo, ledGlowAuraMat);
        aura.scale.set(1, len + 0.08, 1);
        aura.position.set(Math.cos(a) * 0.708, midY - 0.02, Math.sin(a) * 0.708);
        aura.rotation.set(0, Math.PI * 0.5 - a, 0);
        aura.renderOrder = 3;
        colGrp.add(aura);
      }
    }

    // Small cream UK electrical wall outlet box mounted on lower-left camera-facing face
    const outletAng = camAng + 0.52;
    const outletMats = [
      outletFaceMat, outletSideMat, outletSideMat, outletSideMat, outletSideMat, outletSideMat
    ];
    const outletMesh = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.115, 0.115), outletMats);
    outletMesh.position.set(Math.cos(outletAng) * 0.706, 0.40, Math.sin(outletAng) * 0.706);
    outletMesh.rotation.set(0, -outletAng, 0);
    colGrp.add(outletMesh);

    group.add(colGrp);

    // Receding far-left columns (rf-col-3 ang=1.82 & rf-col-4 ang=2.26):
    // Grounded terracotta plinth + floor AO + soft ceiling-junction AO right where they seat flush into SOFFIT_Y!
    const subPlinthGeo = new THREE.CylinderGeometry(0.648, 0.652, 0.235, 20, 1, true);
    const subKickGeo = new THREE.CylinderGeometry(0.656, 0.658, 0.032, 18, 1, true);
    const subCeilTrimGeo = new THREE.CylinderGeometry(0.71, 0.71, 0.024, 18, 1, true);
    const subFloorAoGeo = new THREE.PlaneGeometry(2.05, 2.05);
    const subCeilAoGeo = new THREE.PlaneGeometry(1.82, 1.82);
    for (const rAng of [1.82, 2.26]) {
      const rx = RF_CX + Math.cos(rAng) * 18.25;
      const rz = Math.sin(rAng) * 13.30;
      const sp = new THREE.Mesh(subPlinthGeo, terracottaPlinthMat);
      sp.position.set(rx, GF_Y + 0.028 + 0.1175, rz);

      const sKick = new THREE.Mesh(subKickGeo, steelClampMat);
      sKick.position.set(rx, GF_Y + 0.028 + 0.016, rz);

      const sCeilTrim = new THREE.Mesh(subCeilTrimGeo, oliveDarkMat);
      sCeilTrim.position.set(rx, SOFFIT_Y - 0.014, rz);

      const sAoF = new THREE.Mesh(subFloorAoGeo, floorAoRingMat);
      sAoF.rotation.set(-Math.PI / 2, 0, 0);
      sAoF.position.set(rx, GF_Y + 0.0305, rz);
      sAoF.renderOrder = 4;

      const sAoC = new THREE.Mesh(subCeilAoGeo, ceilAoRingMat);
      sAoC.rotation.set(Math.PI / 2, 0, 0);
      sAoC.position.set(rx, SOFFIT_Y - 0.005, rz);
      sAoC.renderOrder = 4;

      group.add(sp, sKick, sCeilTrim, sAoF, sAoC);
    }
  }

  // ==========================================================================
  // 2. FOREGROUND CURVED 4x4 SATIN TERRACOTTA & WARM GREY-STONE CHECKERBOARD DECK
  //    Seated cleanly at GF_Y + 0.028 (strictly above GF_Y + 0.022 planar Reflectors!)
  // ==========================================================================
  {
    const floorArc = buildEllipticalArcMesh(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rxIn: RF_RX - 0.06,
      rzIn: RF_RZ - 0.06,
      rxOut: 24.8,
      rzOut: 18.4,
      aStart: 0.18,
      aEnd: 2.68,
      segs: 56,
      y: GF_Y + 0.028,
      uvScale: 2.64,
      faceDown: false,
      mat: terracottaFloorMat
    });
    floorArc.name = 'POV23_TerracottaCheckerDeck';
    floorArc.receiveShadow = true;
    group.add(floorArc);

    // Crisp grounded AO contact-shadow strips hugging both arcs of our sleek low terracotta curb (open at boardwalk mouth a=1.54..1.695!)
    for (const [aoA0, aoA1, aoSegs] of [[0.55, 1.540, 26], [1.695, 2.45, 22]]) {
      const curbAoStrip = buildEllipticalArcMesh(THREE, {
        cx: RF_CX,
        cz: RF_CZ,
        rxIn: RF_RX + 0.18,
        rzIn: RF_RZ + 0.18,
        rxOut: RF_RX + 0.72,
        rzOut: RF_RZ + 0.62,
        aStart: aoA0,
        aEnd: aoA1,
        segs: aoSegs,
        y: GF_Y + 0.0305,
        radialUV: true,
        faceDown: false,
        mat: aoStripMat
      });
      curbAoStrip.renderOrder = 4;
      group.add(curbAoStrip);
    }

    // 2 Flush brushed-stainless floor service hatch frames in foreground grey-stone tiles
    const hatchFrameGeo = new THREE.BoxGeometry(0.60, 0.008, 0.60);
    const hatchInfillGeo = new THREE.BoxGeometry(0.54, 0.010, 0.54);
    const hatchInfillMat = new THREE.MeshStandardMaterial({
      color: '#b7b1a7',
      roughness: 0.34,
      metalness: 0.08
    });
    for (const [hx, hz] of [[45.42, 13.08], [47.38, 12.22]]) {
      const frame = new THREE.Mesh(hatchFrameGeo, floorHatchMat);
      frame.position.set(hx, GF_Y + 0.030, hz);
      const infill = new THREE.Mesh(hatchInfillGeo, hatchInfillMat);
      infill.position.set(hx, GF_Y + 0.0305, hz);
      group.add(frame, infill);
    }
  }

  // ==========================================================================
  // 3. SLEEK LOW CURVED TERRACOTTA CURB (~13.7cm) + CONTINUOUS SPECULAR
  //    BRUSHED-STAINLESS VERTICAL-PICKET BALUSTRADE + 2 CLIPPED INFO PLAQUES
  //    Spans continuously a = 0.55..2.45 (smooth past hero column to far left!)
  //    Deterministically encases EVERY Stage-A dark-green picket & post -> ZERO double railing!
  // ==========================================================================
  {
    const railGrp = new THREE.Group();
    railGrp.name = 'POV23_CurvedStainlessBalustrade';

    // Round-30 360° Cohesion: Split balustrade cleanly around the GF South Koi Pond Boardwalk mouth
    // (Boardwalk 3: x=35.95..38.45 -> a in [1.540, 1.695]), opening the 12-cell South boardwalk seamlessly!
    const railArcs = [
      { a0: 0.55, a1: 1.540, segs: 34 },  // East-SE foreground arc up to boardwalk East post
      { a0: 1.695, a1: 2.45, segs: 26 }   // SW arc from boardwalk West post onward
    ];
    const curbTopY = GF_Y + 0.165;
    const picketGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.80, 5, 1, true);
    const postGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.92, 6, 1, true);
    const flangeGeo = new THREE.CylinderGeometry(0.056, 0.062, 0.024, 8);
    const neckGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.12, 5, 1, true);

    for (const arc of railArcs) {
      const { a0, a1, segs } = arc;
      // 3A. Smooth Continuous Curved Low Terracotta Bullnose Curb
      railGrp.add(
        buildEllipticalWallRibbon(THREE, {
          cx: RF_CX, cz: RF_CZ, rx: RF_RX + 0.18, rz: RF_RZ + 0.18,
          aStart: a0, aEnd: a1, segs, yBot: GF_Y + 0.028, yTop: curbTopY, inward: false, mat: terracottaCurbMat
        }),
        buildEllipticalWallRibbon(THREE, {
          cx: RF_CX, cz: RF_CZ, rx: RF_RX - 0.14, rz: RF_RZ - 0.14,
          aStart: a0, aEnd: a1, segs, yBot: GF_Y + 0.028, yTop: curbTopY, inward: true, mat: terracottaCurbMat
        }),
        buildEllipticalArcMesh(THREE, {
          cx: RF_CX, cz: RF_CZ, rxIn: RF_RX - 0.15, rzIn: RF_RZ - 0.15, rxOut: RF_RX + 0.19, rzOut: RF_RZ + 0.19,
          aStart: a0, aEnd: a1, segs, y: curbTopY, uvScale: 2.0, faceDown: false, mat: terracottaCurbMat
        })
      );

      // 3B. Butter-Smooth Continuous Specular Brushed-Stainless Tubular Rails
      const topRailPts = [];
      const upperBarPts = [];
      const botBarPts = [];
      for (let i = 0; i <= segs; i++) {
        const a = a0 + ((a1 - a0) * i) / segs;
        const px = RF_CX + Math.cos(a) * RF_RX;
        const pz = RF_CZ + Math.sin(a) * RF_RZ;
        topRailPts.push(new THREE.Vector3(px, GF_Y + 1.08, pz));
        upperBarPts.push(new THREE.Vector3(px, GF_Y + 0.98, pz));
        botBarPts.push(new THREE.Vector3(px, GF_Y + 0.22, pz));
      }
      railGrp.add(
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topRailPts), segs, 0.036, 8, false), brushedSteelMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upperBarPts), segs, 0.032, 6, false), brushedSteelPostMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(botBarPts), segs, 0.032, 6, false), brushedSteelPostMat)
      );

      // Terminal brushed-stainless newel posts cleanly framing the open boardwalk mouth!
      const newelCapGeo = new THREE.CylinderGeometry(0.040, 0.038, 0.022, 8);
      for (const endAng of [a0, a1]) {
        if (endAng === 1.540 || endAng === 1.695) {
          const ex = RF_CX + Math.cos(endAng) * RF_RX;
          const ez = RF_CZ + Math.sin(endAng) * RF_RZ;
          const tPost = new THREE.Mesh(postGeo, brushedSteelPostMat);
          tPost.position.set(ex, GF_Y + 0.62, ez);
          const tFlange = new THREE.Mesh(flangeGeo, steelClampMat);
          tFlange.position.set(ex, curbTopY + 0.012, ez);
          const tNeck = new THREE.Mesh(neckGeo, steelClampMat);
          tNeck.position.set(ex, GF_Y + 1.03, ez);
          const tCap = new THREE.Mesh(newelCapGeo, brushedSteelMat);
          tCap.position.set(ex, GF_Y + 1.092, ez);
          railGrp.add(tPost, tFlange, tNeck, tCap);
        }
      }
    }

    // 3C. Deterministic Stage-A Dark-Green Picket & Post Encasement + Dense Intermediate Stainless Pickets (skipping boardwalk mouth!)
    const stageASegs = 56;
    for (let s = 0; s < stageASegs; s++) {
      const a1 = (s / stageASegs) * Math.PI * 2;
      const a2 = ((s + 1) / stageASegs) * Math.PI * 2;
      const am = (a1 + a2) * 0.5;
      if (am < 0.55 || am > 2.45) continue;
      if (am > 1.535 && am < 1.700) continue; // Keep South Koi Pond boardwalk entry 100% open!

      const x1 = RF_CX + Math.cos(a1) * RF_RX;
      const z1 = RF_CZ + Math.sin(a1) * RF_RZ;
      const x2 = RF_CX + Math.cos(a2) * RF_RX;
      const z2 = RF_CZ + Math.sin(a2) * RF_RZ;
      const segLen = Math.hypot(x2 - x1, z2 - z1);

      // Sleek brushed-stainless structural stanchion post encasing Stage A's postEnd at (x1, z1)
      if (a1 <= 1.538 || a1 >= 1.698) {
        const post = new THREE.Mesh(postGeo, brushedSteelPostMat);
        post.position.set(x1, GF_Y + 0.62, z1);
        const flange = new THREE.Mesh(flangeGeo, steelClampMat);
        flange.position.set(x1, curbTopY + 0.012, z1);
        const neck = new THREE.Mesh(neckGeo, steelClampMat);
        neck.position.set(x1, GF_Y + 1.03, z1);
        railGrp.add(post, flange, neck);
      }

      // Exact Stage A picket count + dense midpoint stainless pickets (for foreground visibility a <= 1.54)
      const pCount = Math.max(3, Math.round(segLen / 0.24));
      const isForeground = am <= 1.54;
      for (let p = 0; p < pCount; p++) {
        const frac = (p + 0.5) / pCount;
        const pa = a1 + (a2 - a1) * frac;
        if (pa > 1.538 && pa < 1.698) continue;
        const px = x1 + (x2 - x1) * frac;
        const pz = z1 + (z2 - z1) * frac;
        const pWrap = new THREE.Mesh(picketGeo, brushedSteelMat);
        pWrap.position.set(px, GF_Y + 0.60, pz);
        railGrp.add(pWrap);

        if (isForeground && p < pCount - 1) {
          const midFrac = (p + 1.0) / pCount;
          const ma = a1 + (a2 - a1) * midFrac;
          if (ma > 1.538 && ma < 1.698) continue;
          const mx = x1 + (x2 - x1) * midFrac;
          const mz = z1 + (z2 - z1) * midFrac;
          const pMid = new THREE.Mesh(picketGeo, brushedSteelMat);
          pMid.position.set(mx, GF_Y + 0.60, mz);
          railGrp.add(pMid);
        }
      }
    }

    // 3D. 2 Small Clipped Info Plaques mounted neatly on curved stainless balustrade (sx ~ 54% & 65%)
    const plaqueGeo = new THREE.BoxGeometry(0.42, 0.56, 0.018);
    const clipGeo = new THREE.BoxGeometry(0.040, 0.026, 0.042);
    const plaqueSpecs = [
      { ang: 1.145, mat: plaqueWelcomeMat },
      { ang: 1.095, mat: plaqueTreetopMat }
    ];
    for (const ps of plaqueSpecs) {
      const px = RF_CX + Math.cos(ps.ang) * (RF_RX + 0.048);
      const pz = RF_CZ + Math.sin(ps.ang) * (RF_RZ + 0.048);
      const nx = Math.cos(ps.ang) / RF_RX;
      const nz = Math.sin(ps.ang) / RF_RZ;
      const yawOut = Math.atan2(nx, nz);

      const pGrp = new THREE.Group();
      pGrp.position.set(px, GF_Y + 0.60, pz);
      pGrp.rotation.set(0, yawOut, 0);

      const board = new THREE.Mesh(plaqueGeo, [
        brushedSteelMat, brushedSteelMat, brushedSteelMat, brushedSteelMat, ps.mat, brushedSteelPostMat
      ]);
      pGrp.add(board);

      for (const cxOff of [-0.15, 0.15]) {
        for (const cyOff of [-0.20, 0.20]) {
          const clip = new THREE.Mesh(clipGeo, steelClampMat);
          clip.position.set(cxOff, cyOff, -0.020);
          pGrp.add(clip);
        }
      }
      railGrp.add(pGrp);
    }

    group.add(railGrp);
  }

  // ==========================================================================
  // 4. CANTILEVERED SMOOTH WARM-WHITE CURVED PLASTER CEILING SOFFIT (y = 10.62m)
  //    Hero column passes cleanly PAST top of viewport; receding far-left columns
  //    seat 100% flush into radial-shaded warm-white ceiling w/ recessed pin-spots!
  // ==========================================================================
  {
    const soffitGrp = new THREE.Group();
    soffitGrp.name = 'POV23_CurvedWhitePlasterSoffit';

    const sA0 = 0.24;
    const sA1 = 2.68; // sweeps continuously past rf-col-2, rf-col-3 & rf-col-4!
    const sSegs = 52;
    const sRxIn = 14.85; // graceful cantilevered soffit overhang framing top ~15-20% of viewport!
    const sRzIn = 10.85;

    // 4A. Smooth radial-shaded warm-white curved plaster ceiling soffit
    const soffitMesh = buildEllipticalArcMesh(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rxIn: sRxIn,
      rzIn: sRzIn,
      rxOut: 24.8,
      rzOut: 18.4,
      aStart: sA0,
      aEnd: sA1,
      segs: sSegs,
      y: SOFFIT_Y,
      radialUV: true,
      faceDown: true,
      mat: whiteSoffitMat
    });
    soffitGrp.add(soffitMesh);

    // 4B. Warm honey-wood / terracotta curved architectural edge lip molding + recessed warm LED cove strip
    const lipH = 0.125;
    const lipInner = buildEllipticalWallRibbon(THREE, {
      cx: RF_CX, cz: RF_CZ, rx: sRxIn, rz: sRzIn,
      aStart: sA0, aEnd: sA1, segs: sSegs,
      yBot: SOFFIT_Y - 0.012, yTop: SOFFIT_Y + lipH, inward: true, mat: soffitLipMat
    });
    const lipUnder = buildEllipticalArcMesh(THREE, {
      cx: RF_CX, cz: RF_CZ, rxIn: sRxIn, rzIn: sRzIn, rxOut: sRxIn + 0.15, rzOut: sRzIn + 0.13,
      aStart: sA0, aEnd: sA1, segs: sSegs, y: SOFFIT_Y - 0.012, uvScale: 2.0, faceDown: true, mat: soffitLipMat
    });
    const soffitCoveStrip = buildEllipticalArcMesh(THREE, {
      cx: RF_CX, cz: RF_CZ, rxIn: sRxIn + 0.15, rzIn: sRzIn + 0.13, rxOut: sRxIn + 0.21, rzOut: sRzIn + 0.18,
      aStart: sA0, aEnd: sA1, segs: sSegs, y: SOFFIT_Y - 0.004, uvScale: 2.0, faceDown: true, mat: colLedBackingMat
    });
    soffitGrp.add(lipInner, lipUnder, soffitCoveStrip);

    // 4C. Solid vertical terracotta bulkhead spandrel sealing soffit rim cleanly up to 1F slab (y = 11.42)
    const bulkheadWall = buildEllipticalWallRibbon(THREE, {
      cx: RF_CX, cz: RF_CZ, rx: sRxIn + 0.04, rz: sRzIn + 0.04,
      aStart: sA0, aEnd: sA1, segs: sSegs,
      yBot: SOFFIT_Y + lipH, yTop: GF_Y + 5.42, inward: true, mat: bulkheadTerraMat
    });
    soffitGrp.add(bulkheadWall);

    // 4D. 14 Soft Recessed Warm Pin-Spot LED Downlights + subtle ceiling glow halos & sprinkler trim discs
    const bezelGeo = new THREE.CircleGeometry(0.064, 10);
    bezelGeo.rotateX(Math.PI / 2);
    const bulbGeo = new THREE.CircleGeometry(0.038, 8);
    bulbGeo.rotateX(Math.PI / 2);
    const haloGeo = new THREE.PlaneGeometry(0.32, 0.32);
    haloGeo.rotateX(Math.PI / 2);
    const sprinklerGeo = new THREE.CircleGeometry(0.028, 8);
    sprinklerGeo.rotateX(Math.PI / 2);
    const downlightRings = [
      { rx: sRxIn + 1.45, rz: sRzIn + 1.15, angles: [0.76, 0.96, 1.16, 1.36, 1.56, 1.80, 2.04] },
      { rx: sRxIn + 3.20, rz: sRzIn + 2.45, angles: [0.82, 1.02, 1.22, 1.42, 1.62, 1.88, 2.12] }
    ];
    for (const ring of downlightRings) {
      for (const a of ring.angles) {
        const dx = RF_CX + Math.cos(a) * ring.rx;
        const dz = RF_CZ + Math.sin(a) * ring.rz;
        const bezel = new THREE.Mesh(bezelGeo, downlightBezelMat);
        bezel.position.set(dx, SOFFIT_Y - 0.004, dz);
        const bulb = new THREE.Mesh(bulbGeo, downlightBulbMat);
        bulb.position.set(dx, SOFFIT_Y - 0.008, dz);
        const halo = new THREE.Mesh(haloGeo, warmGlowMat);
        halo.position.set(dx, SOFFIT_Y - 0.011, dz);
        halo.renderOrder = 3;
        soffitGrp.add(bezel, bulb, halo);
      }
    }
    for (const sa of [0.88, 1.28, 1.72, 2.16]) {
      const sx = RF_CX + Math.cos(sa) * (sRxIn + 2.35);
      const sz = RF_CZ + Math.sin(sa) * (sRzIn + 1.80);
      const spr = new THREE.Mesh(sprinklerGeo, brushedSteelPostMat);
      spr.position.set(sx, SOFFIT_Y - 0.005, sz);
      soffitGrp.add(spr);
    }

    group.add(soffitGrp);
  }

  // ==========================================================================
  // 5. ORGANIC BARK-TEXTURED BRANCHING RAINFOREST CANOPY, SHADED TROPICAL
  //    UNDERSTORY FERNS & BARK SHEATHS FOR LEGACY SMOOTH PIPE TRUNKS!
  //    All canopy strictly inside Koi Pond (e < 0.90) & below 2F Bridge (y <= 14.2m)!
  // ==========================================================================
  {
    const canopyGrp = new THREE.Group();
    canopyGrp.name = 'POV23_OrganicRainforestCanopy';

    // Gently curved 3D foliage cluster cards (4 tris each — natural silhouette & soft parallax!)
    const cuppedCardGeo = (() => {
      const g = new THREE.PlaneGeometry(2.15, 2.15, 2, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setZ(i, -(x * x) * 0.22);
      }
      g.computeVertexNormals();
      return g;
    })();
    const fernCardGeo = (() => {
      const g = new THREE.PlaneGeometry(1.55, 1.55, 2, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setZ(i, -(x * x) * 0.25);
      }
      g.computeVertexNormals();
      return g;
    })();

    function addOrganicRainforestTree({
      x, z, height = 7.4, trunkR = 0.16, leanX = 0.4, leanZ = -0.3,
      forkSpecs = [], leafClusters = 14, leafScale = 1.0, useFern = false, seed = 1.0
    }) {
      const tg = new THREE.Group();
      const baseY = GF_Y - 0.36;
      tg.position.set(x, baseY, z);

      const midX = leanX * 0.48 + Math.sin(seed * 2.1) * 0.24;
      const midZ = leanZ * 0.48 + Math.cos(seed * 1.7) * 0.22;
      const mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(midX * 0.55, height * 0.34, midZ * 0.55),
        new THREE.Vector3(midX, height * 0.66, midZ),
        new THREE.Vector3(leanX, height, leanZ)
      ]);
      tg.add(new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 7, trunkR, 6, false), barkMat));

      for (let r = 0; r < 3; r++) {
        const ra = (r / 3) * Math.PI * 2 + seed;
        const rootCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(ra) * (trunkR * 2.3), 0.0, Math.sin(ra) * (trunkR * 2.3)),
          new THREE.Vector3(Math.cos(ra) * (trunkR * 1.15), 0.72, Math.sin(ra) * (trunkR * 1.15)),
          new THREE.Vector3(0, 1.40, 0)
        ]);
        tg.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 4, trunkR * 0.52, 4, false), barkMat));
      }

      const anchors = [new THREE.Vector3(leanX, height, leanZ)];
      for (let bi = 0; bi < forkSpecs.length; bi++) {
        const f = forkSpecs[bi];
        const startPt = mainCurve.getPoint(f.t);
        const endPt = new THREE.Vector3(startPt.x + f.dx, startPt.y + f.dy, startPt.z + f.dz);
        const ctrlPt = new THREE.Vector3(
          startPt.x + f.dx * 0.52,
          startPt.y + f.dy * 0.62 + 0.25,
          startPt.z + f.dz * 0.52
        );
        const bCurve = new THREE.CatmullRomCurve3([startPt, ctrlPt, endPt]);
        tg.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 5, trunkR * (f.rMul || 0.48), 5, false), barkMat));
        anchors.push(endPt);
      }

      const geoPick = useFern ? fernCardGeo : cuppedCardGeo;
      for (let li = 0; li < leafClusters; li++) {
        const anc = anchors[li % anchors.length];
        const a = li * 2.39996 + seed;
        const rad = (li < anchors.length ? 0.22 : 0.46 + (li % 3) * 0.40) * leafScale;
        const ly = anc.y + ((li % 3) - 1) * 0.54 * leafScale;
        const mat = useFern
          ? fernUnderstoryMat
          : canopyLeafMats[(li + Math.round(seed * 5)) % canopyLeafMats.length];
        const card = new THREE.Mesh(geoPick, mat);
        card.position.set(anc.x + Math.cos(a) * rad, ly, anc.z + Math.sin(a) * rad);
        card.rotation.set(((li % 3) - 1) * 0.44, a, Math.sin(li * 1.3 + seed) * 0.34);
        card.scale.setScalar((0.78 + (li % 4) * 0.14) * leafScale);
        tg.add(card);
      }

      canopyGrp.add(tg);
    }

    // Tree 1: Lush emerald canopy framing immediately right of hero column (nudged inward clear of cantilevered soffit!)
    addOrganicRainforestTree({
      x: 40.0, z: 9.6, height: 6.8, trunkR: 0.15, leanX: -0.42, leanZ: -0.35,
      forkSpecs: [
        { t: 0.48, dx: 1.05, dy: 1.35, dz: -0.75, rMul: 0.48 },
        { t: 0.65, dx: -0.95, dy: 1.45, dz: -0.55, rMul: 0.46 },
        { t: 0.78, dx: 0.45, dy: 1.25, dz: 0.55, rMul: 0.40 }
      ],
      leafClusters: 22, leafScale: 1.04, seed: 1.4
    });

    // Tree 2: Far-left lush rainforest backdrop behind far-left silver railing (strictly West of Boardwalk 3 x=35.95..38.45!)
    addOrganicRainforestTree({
      x: 34.8, z: 10.6, height: 6.8, trunkR: 0.15, leanX: -0.22, leanZ: -0.45,
      forkSpecs: [
        { t: 0.52, dx: 0.85, dy: 1.45, dz: -0.65, rMul: 0.50 },
        { t: 0.70, dx: -0.85, dy: 1.35, dz: -0.48, rMul: 0.45 }
      ],
      leafClusters: 16, leafScale: 1.04, seed: 2.7
    });

    // Tree 3: Slender dark-bark crooked tree framing LEFT edge of central TREETOP ADVENTURE canopy window (clear of Boardwalk 3!)
    addOrganicRainforestTree({
      x: 35.3, z: 5.2, height: 8.1, trunkR: 0.13, leanX: -0.55, leanZ: -0.68,
      forkSpecs: [
        { t: 0.48, dx: 1.35, dy: 2.25, dz: -0.75, rMul: 0.54 },
        { t: 0.66, dx: -1.15, dy: 1.80, dz: -0.45, rMul: 0.46 },
        { t: 0.82, dx: 0.95, dy: 1.35, dz: 0.35, rMul: 0.38 }
      ],
      leafClusters: 15, leafScale: 0.96, seed: 4.1
    });

    // Tree 4: Slender dark-bark branching companion framing RIGHT edge of central TREETOP ADVENTURE window (sx ~ 59%)
    addOrganicRainforestTree({
      x: 42.8, z: 4.8, height: 8.0, trunkR: 0.13, leanX: 0.52, leanZ: -0.75,
      forkSpecs: [
        { t: 0.52, dx: -1.25, dy: 2.05, dz: -0.42, rMul: 0.48 },
        { t: 0.72, dx: 1.15, dy: 1.45, dz: -0.48, rMul: 0.42 }
      ],
      leafClusters: 16, leafScale: 0.98, seed: 5.3
    });

    // Tree 5: Towering dense emerald canopy filling right-center upper atrium up to white soffit (sx ~ 64..78%)
    addOrganicRainforestTree({
      x: 44.0, z: 5.6, height: 7.6, trunkR: 0.17, leanX: 0.35, leanZ: -0.55,
      forkSpecs: [
        { t: 0.46, dx: -1.15, dy: 1.65, dz: -0.55, rMul: 0.52 },
        { t: 0.62, dx: 1.25, dy: 1.55, dz: 0.35, rMul: 0.50 },
        { t: 0.78, dx: -0.45, dy: 1.35, dz: 0.65, rMul: 0.42 }
      ],
      leafClusters: 22, leafScale: 1.08, seed: 6.8
    });

    // Tree 6: Mid-right broadleaf tree mingling naturally behind right Treetop Adventure platform (sx ~ 78..88%)
    addOrganicRainforestTree({
      x: 46.2, z: 6.4, height: 7.0, trunkR: 0.15, leanX: -0.35, leanZ: -0.48,
      forkSpecs: [
        { t: 0.52, dx: -1.05, dy: 1.35, dz: -0.42, rMul: 0.48 },
        { t: 0.68, dx: 0.92, dy: 1.35, dz: -0.52, rMul: 0.44 }
      ],
      leafClusters: 18, leafScale: 1.00, seed: 8.2
    });

    // Tree 7: Close-up foreground-right multi-layered rainforest boughs right behind far-right stainless railing (sx ~ 90..102%)
    addOrganicRainforestTree({
      x: 48.2, z: 9.0, height: 4.4, trunkR: 0.12, leanX: -0.45, leanZ: 0.24,
      forkSpecs: [
        { t: 0.44, dx: -0.78, dy: 1.12, dz: 0.36, rMul: 0.50 },
        { t: 0.62, dx: 0.44, dy: 0.98, dz: -0.34, rMul: 0.46 },
        { t: 0.76, dx: -0.55, dy: 0.88, dz: -0.22, rMul: 0.42 }
      ],
      leafClusters: 18, leafScale: 0.92, useFern: false, seed: 9.5
    });

    // Clothe Stage A's smooth untextured foreground/midground brown pipe trunks at (45.8, 7.8) & (46.4, 4.6)
    // w/ organic fissured bark sheaths, crooked limbs & climbing tropical fern/leaf clusters!
    const barkSheathGeo = new THREE.CylinderGeometry(0.265, 0.295, 7.8, 8, 1, true);
    for (const [tx, tz, sd] of [[45.8, 7.8, 1.3], [46.4, 4.6, 2.9]]) {
      const sh = new THREE.Mesh(barkSheathGeo, barkMat);
      sh.position.set(tx, GF_Y + 3.65, tz);
      canopyGrp.add(sh);
      // Climbing mossy epiphytic leaf tufts hugging the bark sheath (breaks vertical pipe silhouette!)
      for (let k = 0; k < 5; k++) {
        const ka = k * 1.45 + sd;
        const tuft = new THREE.Mesh(k % 2 === 0 ? fernCardGeo : cuppedCardGeo, canopyLeafMats[k % canopyLeafMats.length]);
        tuft.position.set(tx + Math.cos(ka) * 0.42, GF_Y + 1.55 + k * 1.15, tz + Math.sin(ka) * 0.42);
        tuft.rotation.set(-0.22 + (k % 3) * 0.16, ka, 0.18);
        tuft.scale.setScalar(0.62 + (k % 2) * 0.16);
        canopyGrp.add(tuft);
      }
    }

    // Lush multi-depth shaded tropical fern & botanical understory screen behind the curved stainless balustrade
    // (skipping Boardwalk 3 entry mouth a in [1.49, 1.74] so walking onto the Koi Pond boardwalk is 100% open!)
    for (let u = 0; u < 24; u++) {
      const a = 0.84 + (u / 23) * 0.86;
      if (a > 1.49 && a < 1.74) continue;
      const depthLayer = u % 2 === 0 ? 0.58 : 1.05;
      const ux = RF_CX + Math.cos(a) * (RF_RX - depthLayer);
      const uz = RF_CZ + Math.sin(a) * (RF_RZ - depthLayer * 0.78);
      const isLit = u === 2 || u === 7 || u === 12 || u === 16;
      const matPick = isLit
        ? sunlitFernMat
        : u % 3 === 0
          ? canopyLeafMats[2]
          : fernUnderstoryMat;
      const bush = new THREE.Mesh(u % 3 === 0 ? cuppedCardGeo : fernCardGeo, matPick);
      bush.position.set(ux, GF_Y + 0.56 + (u % 3) * 0.26, uz);
      bush.rotation.set(-0.20 + (u % 3) * 0.12, -a + Math.PI * 0.5 + ((u % 3) - 1) * 0.25, Math.sin(u * 1.9) * 0.22);
      bush.scale.setScalar(0.64 + (u % 3) * 0.14);
      canopyGrp.add(bush);
    }

    // 4 Subtle warm golden botanical uplight accents peeking gently behind the stainless pickets
    const uplightSpots = [
      { a: 0.94, rOff: 0.56, yOff: 0.86, sc: 0.82 },
      { a: 1.04, rOff: 0.76, yOff: 0.54, sc: 0.58 },
      { a: 1.13, rOff: 0.86, yOff: 0.48, sc: 0.62 },
      { a: 1.24, rOff: 0.82, yOff: 0.50, sc: 0.52 }
    ];
    const glowPlaneGeo = new THREE.PlaneGeometry(1.0, 1.0);
    for (const ul of uplightSpots) {
      const gx = RF_CX + Math.cos(ul.a) * (RF_RX - ul.rOff);
      const gz = RF_CZ + Math.sin(ul.a) * (RF_RZ - ul.rOff * 0.75);
      const gMesh = new THREE.Mesh(glowPlaneGeo, warmGlowMat);
      gMesh.position.set(gx, GF_Y + ul.yOff, gz);
      gMesh.rotation.set(0, Math.atan2(CAM_X - gx, CAM_Z - gz), 0);
      gMesh.scale.setScalar(ul.sc);
      canopyGrp.add(gMesh);
    }

    // 4 Authentic Arboretum Botanical Species Identification Stakes tucked strictly inside the curb planter bed
    const stakePostGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.44, 6);
    const stakePlateGeo = new THREE.BoxGeometry(0.24, 0.12, 0.012);
    const stakeSpecs = [
      { a: 0.98, name: 'MERANTI', sci: 'Shorea leprosula' },
      { a: 1.22, name: 'FICUS TREE', sci: 'Ficus benjamina' },
      { a: 1.42, name: 'SWORD FERN', sci: 'Nephrolepis exaltata' },
      { a: 1.84, name: 'SEALING WAX', sci: 'Cyrtostachys renda' }
    ];
    for (const st of stakeSpecs) {
      const sx = RF_CX + Math.cos(st.a) * (RF_RX - 0.42);
      const sz = RF_CZ + Math.sin(st.a) * (RF_RZ - 0.36);
      const outYaw = Math.atan2(Math.cos(st.a) / RF_RX, Math.sin(st.a) / RF_RZ);
      const stGrp = new THREE.Group();
      stGrp.position.set(sx, GF_Y + 0.16, sz);
      stGrp.rotation.set(0, outYaw, 0);
      const post = new THREE.Mesh(stakePostGeo, oliveDarkMat);
      post.position.set(0, 0.22, 0);
      const plateTex = createBotanicalStakeTex(THREE, st.name, st.sci);
      const plateFaceMat = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        map: plateTex,
        roughness: 0.42,
        metalness: 0.12
      });
      const plate = new THREE.Mesh(stakePlateGeo, [
        oliveDarkMat, oliveDarkMat, oliveDarkMat, oliveDarkMat, plateFaceMat, oliveDarkMat
      ]);
      plate.position.set(0, 0.44, 0.012);
      plate.rotation.x = -0.38;
      stGrp.add(post, plate);
      canopyGrp.add(stGrp);
    }

    // Graceful tropical aerial root vines draping down from upper canopy trees (strictly inside Koi Pond, high clear!)
    const vineUnitGeo = new THREE.CylinderGeometry(0.012, 0.008, 1.0, 5, 1, true);
    const vineSpecs = [
      { x: 35.8, z: 4.9, topY: GF_Y + 6.9, len: 2.1 },
      { x: 42.3, z: 4.5, topY: GF_Y + 6.8, len: 1.9 },
      { x: 43.6, z: 5.3, topY: GF_Y + 6.4, len: 2.2 },
      { x: 45.7, z: 6.1, topY: GF_Y + 6.1, len: 1.7 }
    ];
    for (const v of vineSpecs) {
      const vine = new THREE.Mesh(vineUnitGeo, barkMat);
      vine.scale.set(1, v.len, 1);
      vine.position.set(v.x, v.topY - v.len * 0.5, v.z);
      canopyGrp.add(vine);
    }

    group.add(canopyGrp);
  }

  // ==========================================================================
  // 6. OLIVE-BRONZE TREETOP ADVENTURE POLES, OCTAGONAL PLATFORMS, OBSTACLE BRIDGE,
  //    CRISP BACKLIT GREEN 'TREETOP ADVENTURE' SIGN & COOL-BLUE ATRIUM BACKDROP!
  // ==========================================================================
  {
    const ttGrp = new THREE.Group();
    ttGrp.name = 'POV23_TreetopAdventureHero';

    function addTreetopHeroPole({ x, z, poleR = 0.17, topY = 12.6, platY = 8.10, platR = 0.92 }) {
      const pg = new THREE.Group();
      const baseY = GF_Y - 0.50;
      const poleH = topY - baseY;

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(poleR * 0.94, poleR, poleH, 12, 1, true), oliveBronzeMat);
      shaft.position.set(x, baseY + poleH * 0.5, z);
      pg.add(shaft);

      const collarGeo = new THREE.CylinderGeometry(poleR * 1.24, poleR * 1.24, 0.16, 12);
      for (const cyOff of [-0.62, -0.08, 2.25]) {
        const collar = new THREE.Mesh(collarGeo, oliveDarkMat);
        collar.position.set(x, platY + cyOff, z);
        pg.add(collar);
      }
      // Belay lifeline safety anchor ring mounted cleanly on upper collar
      const belayRing = new THREE.Mesh(new THREE.TorusGeometry(poleR * 1.32, 0.018, 5, 10), brushedSteelPostMat);
      belayRing.rotation.x = Math.PI / 2;
      belayRing.position.set(x, platY + 2.25, z);
      pg.add(belayRing);

      const deck = new THREE.Mesh(new THREE.CylinderGeometry(platR, platR * 0.96, 0.12, 8), ttTimberDeckMat);
      deck.position.set(x, platY, z);
      const steelRim = new THREE.Mesh(new THREE.TorusGeometry(platR, 0.042, 6, 8), oliveBronzeMat);
      steelRim.rotation.set(Math.PI / 2, 0, Math.PI / 8);
      steelRim.position.set(x, platY + 0.04, z);
      pg.add(deck, steelRim);

      const braceGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.92, 5, 1, true);
      for (let k = 0; k < 4; k++) {
        const ba = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pBot = new THREE.Vector3(x + Math.cos(ba) * poleR, platY - 0.62, z + Math.sin(ba) * poleR);
        const pTop = new THREE.Vector3(x + Math.cos(ba) * (platR * 0.84), platY - 0.04, z + Math.sin(ba) * (platR * 0.84));
        const mid = new THREE.Vector3().addVectors(pBot, pTop).multiplyScalar(0.5);
        const brace = new THREE.Mesh(braceGeo, oliveDarkMat);
        brace.position.set(mid.x, mid.y, mid.z);
        brace.lookAt(pTop);
        brace.rotateX(Math.PI / 2);
        pg.add(brace);
      }

      ttGrp.add(pg);
    }

    // Keep leftPole + overhead deck strictly West of Boardwalk 3 (x <= 35.88 < 35.95 -> 0 boardwalk overlap!)
    const leftPole = { x: 35.0, z: 7.6, poleR: 0.16, topY: 12.6, platY: GF_Y + 2.15, platR: 0.88 };
    const rightPole = { x: 47.2, z: 7.4, poleR: 0.19, topY: 12.8, platY: GF_Y + 2.05, platR: 0.96 };
    addTreetopHeroPole(leftPole);
    addTreetopHeroPole(rightPole);

    const addBeamBetween = (ax, ay, az, bx, by, bz, r = 0.068, mat = oliveBronzeMat) => {
      const pA = new THREE.Vector3(ax, ay, az);
      const pB = new THREE.Vector3(bx, by, bz);
      const len = pA.distanceTo(pB);
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6, 1, true), mat);
      m.position.set(mid.x, mid.y, mid.z);
      m.lookAt(pB);
      m.rotateX(Math.PI / 2);
      ttGrp.add(m);
    };
    addBeamBetween(leftPole.x - 2.4, GF_Y + 4.35, leftPole.z + 0.8, leftPole.x + 5.8, GF_Y + 4.25, leftPole.z - 2.2, 0.068);
    addBeamBetween(rightPole.x, GF_Y + 4.15, rightPole.z, rightPole.x + 3.2, GF_Y + 4.10, rightPole.z - 1.2, 0.072);
    addBeamBetween(rightPole.x, GF_Y + 4.15, rightPole.z, rightPole.x - 4.8, GF_Y + 4.22, rightPole.z - 2.4, 0.052);
    addBeamBetween(leftPole.x, GF_Y + 3.55, leftPole.z, rightPole.x, GF_Y + 3.45, rightPole.z, 0.015, ttCableMat);
    addBeamBetween(leftPole.x, GF_Y + 2.45, leftPole.z, rightPole.x, GF_Y + 2.35, rightPole.z, 0.013, ttCableMat);

    // Angled V-slat timber obstacle bridge extending left from Right Hero Platform
    {
      const bStart = new THREE.Vector3(rightPole.x - 0.88, rightPole.platY + 0.14, rightPole.z - 0.35);
      const bEnd = new THREE.Vector3(rightPole.x - 4.45, rightPole.platY + 0.28, rightPole.z - 2.25);
      addBeamBetween(bStart.x, bStart.y, bStart.z, bEnd.x, bEnd.y, bEnd.z, 0.022, ttCableMat);
      addBeamBetween(bStart.x, bStart.y + 0.72, bStart.z, bEnd.x, bEnd.y + 0.72, bEnd.z, 0.018, ttCableMat);
      const stepGeo = new THREE.BoxGeometry(0.46, 0.06, 0.22);
      const vStrutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.76, 5, 1, true);
      const bDir = new THREE.Vector3().subVectors(bEnd, bStart);
      const bYaw = Math.atan2(bDir.x, bDir.z);
      for (let s = 0; s < 6; s++) {
        const t = (s + 0.5) / 6;
        const pt = new THREE.Vector3().lerpVectors(bStart, bEnd, t);
        const sag = Math.sin(t * Math.PI) * 0.12;
        const step = new THREE.Mesh(stepGeo, ttTimberDeckMat);
        step.position.set(pt.x, pt.y - sag, pt.z);
        step.rotation.set(0, bYaw, 0);
        const drop = new THREE.Mesh(vStrutGeo, ttCableMat);
        drop.position.set(pt.x, pt.y + 0.36 - sag * 0.5, pt.z);
        drop.rotation.set(0, bYaw, (s % 2 === 0 ? 0.24 : -0.24));
        ttGrp.add(step, drop);
      }
    }

    // Crisp Backlit Glowing Green 'TREETOP ADVENTURE' Sign peeking cleanly through central canopy window
    // + Soft Cool-Blue Shaded Atrium Gallery Backdrop below it (replaces blown-out pure-white rectangle!)
    {
      const signAng = -2.04;
      const signX = RF_CX + Math.cos(signAng) * (RF_RX - 0.30); // ~30.06
      const signZ = RF_CZ + Math.sin(signAng) * (RF_RZ - 0.30); // ~-11.15
      const signY = GF_Y + 6.15; // y = 12.15m -> sx ~ 45..58%, sy ~ 57..64%, 100% clear between Tree 3 & Tree 4!
      const signYaw = Math.atan2(CAM_X - signX, CAM_Z - signZ);

      const signGrp = new THREE.Group();
      signGrp.position.set(signX, signY, signZ);
      signGrp.rotation.set(0, signYaw, 0);

      const signCabinet = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 1.56, 0.22),
        [oliveDarkMat, oliveDarkMat, oliveDarkMat, oliveDarkMat, ttSignFaceMat, oliveDarkMat]
      );
      const trimGeo = new THREE.BoxGeometry(7.32, 0.06, 0.28);
      const topTrim = new THREE.Mesh(trimGeo, oliveBronzeMat);
      topTrim.position.set(0, 0.79, 0.02);
      const botTrim = new THREE.Mesh(trimGeo, oliveBronzeMat);
      botTrim.position.set(0, -0.79, 0.02);
      // Dual structural steel suspension tie-rods anchoring sign cabinet cleanly upward (zero floating sign!)
      const tieRodGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.35, 6, 1, true);
      for (const rxOff of [-2.85, 2.85]) {
        const rod = new THREE.Mesh(tieRodGeo, oliveDarkMat);
        rod.position.set(rxOff, 1.46, 0);
        signGrp.add(rod);
      }
      signGrp.add(signCabinet, topTrim, botTrim);
      ttGrp.add(signGrp);

      // Soft cool-blue shaded glazed opposite-atrium gallery depth panel (solid box -> 0 exposed single-sided backface!)
      const bgGalleryPanel = new THREE.Mesh(new THREE.BoxGeometry(8.6, 3.0, 0.08), bgGalleryMat);
      bgGalleryPanel.position.set(signX - 0.55, GF_Y + 3.25, signZ - 0.65);
      bgGalleryPanel.rotation.set(0, signYaw, 0);
      ttGrp.add(bgGalleryPanel);
    }

    group.add(ttGrp);
  }

  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
    }
  });

  return { group };
}
