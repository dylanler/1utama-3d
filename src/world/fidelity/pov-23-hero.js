// Round-29 Phase 3B Hero Fidelity Module: POV-23
// GF Rainforest Koi Perimeter — Wood-Slat LED Column, 4x4 Terracotta Checkerboard Deck,
// Curved Brushed-Stainless Balustrade w/ Info Plaques, Curved White Plaster Soffit,
// Organic Bark-Textured Branching Rainforest Canopy & Olive-Bronze Treetop Adventure.
// Locked Camera: { floor: 1, x: 47.0, z: 14.8, yaw: 0.6, pitch: 0.03 }

function makeCanvas(w, h) {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return null;
  }
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeCanvasTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, wrap = false } = {}) {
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
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random helper for crisp procedural organic detail
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Build a curved elliptical ring strip ShapeGeometry with world-meter UVs (for floor or soffit)
function buildEllipticalArcMesh(THREE, {
  cx, cz, rxIn, rzIn, rxOut, rzOut, aStart, aEnd, segs, y, uvScale = 1.0, faceDown = false, mat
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
    uvs.push(ix / uvScale, iz / uvScale);

    positions.push(ox, y, oz);
    normals.push(0, ny, 0);
    uvs.push(ox / uvScale, oz / uvScale);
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

// Build a curved vertical elliptical wall ribbon (for soffit lip & upper bulkhead fascia)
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
    // Outward ellipse normal proportional to (ca/rx, sa/rz)
    let nx = ca / rx;
    let nz = sa / rz;
    const nLen = Math.hypot(nx, nz) || 1;
    nx = (inward ? -1 : 1) * (nx / nLen);
    nz = (inward ? -1 : 1) * (nz / nLen);

    positions.push(px, yBot, pz);
    normals.push(nx, 0, nz);
    uvs.push(t * 8.0, 0);

    positions.push(px, yTop, pz);
    normals.push(nx, 0, nz);
    uvs.push(t * 8.0, 1);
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
// PROCEDURAL PBR TEXTURES (512x512 - 1024x1024, { willReadFrequently: true })
// ============================================================================

function createTerracottaCheckerTextures(THREE) {
  // 1024x1024 diffuse map: 2x2 macro checkerboard (each macro tile = 1.32m x 1.32m; repeat = 2.64m)
  // Terracotta squares subdivided into crisp 4x4 square quarry sub-tiles; grey squares = honed limestone slabs!
  const map = makeCanvasTex(THREE, 1024, 1024, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = '#8b8278';
    c.fillRect(0, 0, w, h);

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        const isTerra = (mr + mc) % 2 === 0;

        if (isTerra) {
          // Warm mortar grout bed
          c.fillStyle = '#7e6e64';
          c.fillRect(mx, my, half, half);

          // 4x4 quarry sub-tile grid
          const subN = 4;
          const subS = half / subN;
          const terraPalette = [
            '#ca7756', '#c16c4c', '#d1805e', '#ba6647',
            '#c67352', '#cf7d5c', '#be6949', '#c87655'
          ];
          for (let sr = 0; sr < subN; sr++) {
            for (let sc = 0; sc < subN; sc++) {
              const sx = mx + sc * subS;
              const sy = my + sr * subS;
              const idx = (mr * 17 + mc * 11 + sr * 5 + sc * 3) % terraPalette.length;
              const baseHex = terraPalette[idx];
              const pad = 4;

              // Subtle kiln-fired satin gradient across each sub-tile
              const tg = c.createLinearGradient(sx, sy, sx + subS, sy + subS);
              tg.addColorStop(0.0, baseHex);
              tg.addColorStop(0.55, terraPalette[(idx + 2) % terraPalette.length]);
              tg.addColorStop(1.0, terraPalette[(idx + 5) % terraPalette.length]);
              c.fillStyle = tg;
              c.fillRect(sx + pad, sy + pad, subS - pad * 2, subS - pad * 2);

              // Subtle sunlit mineral speckle & satin gleam on top-left bevel
              for (let k = 0; k < 22; k++) {
                const h1 = hash2(sx + k * 7, sy + k * 13);
                const h2 = hash2(sx + k * 19, sy + k * 5);
                c.fillStyle = k % 2 === 0 ? 'rgba(246, 198, 172, 0.12)' : 'rgba(98, 46, 28, 0.11)';
                c.fillRect(sx + pad + h1 * (subS - 14), sy + pad + h2 * (subS - 14), 5 + (k % 6), 3 + (k % 5));
              }

              // Crisp micro-bevel highlight on top/left tile edge and shadow on bottom/right
              c.fillStyle = 'rgba(255, 224, 204, 0.24)';
              c.fillRect(sx + pad, sy + pad, subS - pad * 2, 2.5);
              c.fillRect(sx + pad, sy + pad, 2.5, subS - pad * 2);
              c.fillStyle = 'rgba(66, 36, 24, 0.22)';
              c.fillRect(sx + pad, sy + subS - pad - 2.5, subS - pad * 2, 2.5);
              c.fillRect(sx + subS - pad - 2.5, sy + pad, 2.5, subS - pad * 2);
            }
          }
        } else {
          // Large-format honed warm grey-stone slab with natural travertine clouding
          const sg = c.createLinearGradient(mx, my, mx + half, my + half);
          sg.addColorStop(0.0, '#c7c1b7');
          sg.addColorStop(0.45, '#b8b2a8');
          sg.addColorStop(0.80, '#c2bcb2');
          sg.addColorStop(1.0, '#aea89e');
          c.fillStyle = sg;
          c.fillRect(mx + 5, my + 5, half - 10, half - 10);

          // Soft mineral stone mottling & travertine cloud bands
          for (let k = 0; k < 48; k++) {
            const px = mx + 12 + hash2(mx + k * 11, my + k * 3) * (half - 24);
            const py = my + 12 + hash2(mx + k * 17, my + k * 9) * (half - 24);
            const rx = 22 + (k % 7) * 14;
            const ry = 10 + (k % 5) * 9;
            const gr = c.createRadialGradient(px, py, 2, px, py, rx);
            const warmTint = k % 3 === 0
              ? 'rgba(242, 238, 230, 0.18)'
              : k % 3 === 1
                ? 'rgba(136, 128, 118, 0.14)'
                : 'rgba(196, 186, 174, 0.16)';
            gr.addColorStop(0, warmTint);
            gr.addColorStop(1, 'rgba(0,0,0,0)');
            c.fillStyle = gr;
            c.beginPath();
            c.ellipse(px, py, rx, ry, (k % 5) * 0.4, 0, Math.PI * 2);
            c.fill();
          }

          // Subtle diagonal stone sheen streak & fine hairline natural veining
          c.strokeStyle = 'rgba(116, 110, 102, 0.16)';
          c.lineWidth = 2;
          for (let v = 0; v < 5; v++) {
            c.beginPath();
            c.moveTo(mx + 14, my + 48 + v * 92);
            c.bezierCurveTo(
              mx + half * 0.35, my + 24 + v * 92,
              mx + half * 0.65, my + 82 + v * 86,
              mx + half - 14, my + 58 + v * 88
            );
            c.stroke();
          }

          // Subtle top-left satin edge bevel
          c.strokeStyle = 'rgba(255, 252, 245, 0.25)';
          c.lineWidth = 3;
          c.strokeRect(mx + 7, my + 7, half - 14, half - 14);
        }

        // Crisp architectural expansion joint around every macro-square
        c.strokeStyle = '#6f675e';
        c.lineWidth = 7;
        c.strokeRect(mx + 3.5, my + 3.5, half - 7, half - 7);
      }
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: true });

  // Matching 512x512 tangent-space grout normalMap for crisp satin light grazing over 4x4 sub-tiles!
  const normalMap = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = 'rgb(128, 128, 255)';
    c.fillRect(0, 0, w, h);

    const carveGroove = (x, y, gw, gh, horizontal) => {
      if (horizontal) {
        c.fillStyle = 'rgb(128, 178, 238)';
        c.fillRect(x, y, gw, gh * 0.5);
        c.fillStyle = 'rgb(128, 78, 238)';
        c.fillRect(x, y + gh * 0.5, gw, gh * 0.5);
      } else {
        c.fillStyle = 'rgb(78, 128, 238)';
        c.fillRect(x, y, gw * 0.5, gh);
        c.fillStyle = 'rgb(178, 128, 238)';
        c.fillRect(x + gw * 0.5, y, gw * 0.5, gh);
      }
    };

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        // Macro perimeter joint
        carveGroove(mx, my, half, 4, true);
        carveGroove(mx, my + half - 4, half, 4, true);
        carveGroove(mx, my, 4, half, false);
        carveGroove(mx + half - 4, my, 4, half, false);

        if ((mr + mc) % 2 === 0) {
          // 4x4 terracotta sub-tile grout grooves
          const subS = half / 4;
          for (let i = 1; i < 4; i++) {
            carveGroove(mx, my + i * subS - 2, half, 4, true);
            carveGroove(mx + i * subS - 2, my, 4, half, false);
          }
        }
      }
    }
  }, { wrap: true, repeatX: 1, repeatY: 1, srgb: false });

  // Matching 512x512 roughnessMap: satin glazed tiles (0.28..0.38) vs matte grout lines (0.88)
  const roughnessMap = makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const half = w * 0.5;
    c.fillStyle = 'rgb(225, 225, 225)'; // matte grout default
    c.fillRect(0, 0, w, h);

    for (let mr = 0; mr < 2; mr++) {
      for (let mc = 0; mc < 2; mc++) {
        const mx = mc * half;
        const my = mr * half;
        if ((mr + mc) % 2 === 0) {
          const subS = half / 4;
          for (let sr = 0; sr < 4; sr++) {
            for (let sc = 0; sc < 4; sc++) {
              const v = 78 + ((sr * 7 + sc * 11) % 24); // satin terracotta quarry glaze
              c.fillStyle = `rgb(${v},${v},${v})`;
              c.fillRect(mx + sc * subS + 3, my + sr * subS + 3, subS - 6, subS - 6);
            }
          }
        } else {
          // Honed warm grey stone (slightly glossier satin 0.30..0.38)
          c.fillStyle = 'rgb(84, 84, 84)';
          c.fillRect(mx + 4, my + 4, half - 8, half - 8);
          for (let k = 0; k < 24; k++) {
            const px = mx + 12 + hash2(mx + k, my + k * 3) * (half - 24);
            const py = my + 12 + hash2(mx + k * 5, my + k * 2) * (half - 24);
            const v = 66 + (k % 4) * 14;
            c.fillStyle = `rgba(${v},${v},${v},0.45)`;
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
    const bg = c.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#a66c38');
    bg.addColorStop(0.32, '#cb8e52');
    bg.addColorStop(0.64, '#d99f62');
    bg.addColorStop(1.0, '#9c6230');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Rich vertical honey-oak woodgrain streaks & fine pores
    for (let i = 0; i < 160; i++) {
      const gx = (i / 160) * w + Math.sin(i * 1.9) * 3;
      const lw = 1 + (i % 3);
      c.strokeStyle = i % 3 === 0
        ? 'rgba(92, 48, 18, 0.24)'
        : i % 3 === 1
          ? 'rgba(248, 206, 152, 0.20)'
          : 'rgba(130, 76, 32, 0.18)';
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

function createTerracottaPlinthTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7c4530');
    g.addColorStop(0.28, '#93573f');
    g.addColorStop(0.76, '#874d37');
    g.addColorStop(1, '#6c3b28');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      const x = hash2(i, 1.3) * w;
      const y = hash2(2.7, i) * h;
      c.fillStyle = i % 2 === 0 ? 'rgba(220, 156, 126, 0.10)' : 'rgba(56, 26, 16, 0.12)';
      c.fillRect(x, y, 6 + (i % 10), 3 + (i % 5));
    }
  }, { wrap: true, repeatX: 4, repeatY: 1, srgb: true });
}

function createWallOutletTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    // Beveled cream-ivory Malaysian UK BS-1363 wall electrical outlet faceplate
    c.fillStyle = '#d6cebe';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ece5d8';
    c.fillRect(6, 6, w - 12, h - 12);
    c.strokeStyle = '#b4ab9c';
    c.lineWidth = 3;
    c.strokeRect(6, 6, w - 12, h - 12);

    // Subtle inner highlight bevel
    c.strokeStyle = '#faf6ee';
    c.lineWidth = 2;
    c.strokeRect(10, 10, w - 20, h - 20);

    // 3 rectangular BS-1363 socket pin holes (top earth vertical, bottom L/N horizontal)
    c.fillStyle = '#2b2824';
    c.fillRect(68, 42, 8, 16);
    c.fillRect(50, 72, 14, 8);
    c.fillRect(80, 72, 14, 8);

    // Mini rocker switch on left with tiny red neon indicator strip
    c.fillStyle = '#e2dacb';
    c.fillRect(24, 44, 18, 36);
    c.strokeStyle = '#9c9384';
    c.lineWidth = 2;
    c.strokeRect(24, 44, 18, 36);
    c.fillStyle = '#c83e2b';
    c.fillRect(28, 47, 10, 4);

    // Flush side screw caps
    c.fillStyle = '#cfc7b8';
    c.beginPath();
    c.arc(16, 64, 4, 0, Math.PI * 2);
    c.arc(112, 64, 4, 0, Math.PI * 2);
    c.fill();
  }, { srgb: true });
}

function createWhitePlasterSoffitTex(THREE) {
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, '#fbf8f2');
    g.addColorStop(0.5, '#f6f1e8');
    g.addColorStop(1.0, '#f1ebe0');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const x = hash2(i * 1.7, 3.1) * w;
      const y = hash2(4.9, i * 2.3) * h;
      c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(204,192,175,0.09)';
      c.fillRect(x, y, 10 + (i % 14), 8 + (i % 10));
    }
  }, { wrap: true, repeatX: 2, repeatY: 2, srgb: true });
}

function createWelcomePlaqueTex(THREE) {
  return makeCanvasTex(THREE, 256, 384, (c, w, h) => {
    // Crisp white/cream architectural railing safety & rainforest welcome plaque
    c.fillStyle = '#f6f3ec';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#b4b9be';
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);

    // Top botanical sage-green header crest
    const hg = c.createLinearGradient(0, 0, 0, 96);
    hg.addColorStop(0, '#2a6b3c');
    hg.addColorStop(1, '#1d4f2b');
    c.fillStyle = hg;
    c.fillRect(10, 10, w - 20, 82);

    // Golden-green leaf emblem
    c.fillStyle = '#a3e635';
    c.beginPath();
    c.ellipse(w * 0.5, 34, 18, 9, -0.35, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffffff';
    c.textAlign = 'center';
    c.font = '800 18px "Montserrat", "Inter", sans-serif';
    c.fillText('THE RAINFOREST', w * 0.5, 66);
    c.font = '600 11px "Inter", sans-serif';
    c.fillStyle = '#d9f99d';
    c.fillText('1 UTAMA SHOPPING CENTRE', w * 0.5, 84);

    // Center bold advisory headline
    c.fillStyle = '#1f2937';
    c.font = '800 16px "Inter", sans-serif';
    c.fillText('VISITOR SAFETY', w * 0.5, 126);
    c.fillStyle = '#8b5038';
    c.fillRect(58, 134, w - 116, 3);

    // Three clean pictogram rows
    const rows = [
      ['#dc2626', 'NO CLIMBING', 'Please keep off the railing'],
      ['#d97706', 'PROTECT KOI', 'Use official fish pellets only'],
      ['#15803d', 'ECO SANCTUARY', 'Living Malaysian rainforest']
    ];
    rows.forEach(([col, title, sub], i) => {
      const y = 166 + i * 58;
      c.fillStyle = '#ece8df';
      c.fillRect(18, y - 16, w - 36, 46);
      c.fillStyle = col;
      c.beginPath();
      c.arc(42, y + 7, 13, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.font = '900 14px sans-serif';
      c.textAlign = 'center';
      c.fillText(i === 0 ? '!' : i === 1 ? '✦' : '♣', 42, y + 12);
      c.textAlign = 'left';
      c.fillStyle = '#111827';
      c.font = '800 13px "Inter", sans-serif';
      c.fillText(title, 64, y + 3);
      c.fillStyle = '#4b5563';
      c.font = '500 11px "Inter", sans-serif';
      c.fillText(sub, 64, y + 20);
    });

    // Bottom crisp green strip
    c.fillStyle = '#1d4f2b';
    c.fillRect(18, h - 42, w - 36, 26);
    c.textAlign = 'center';
    c.fillStyle = '#fef9c3';
    c.font = '700 11px "Inter", sans-serif';
    c.fillText('THANK YOU • TERIMA KASIH', w * 0.5, h - 25);
  }, { srgb: true });
}

function createTreetopPlaqueTex(THREE) {
  return makeCanvasTex(THREE, 256, 384, (c, w, h) => {
    // Colorful vertical Treetop Adventure eco-poster clipped on the right side of the railing
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#0f361e');
    bg.addColorStop(0.55, '#19542b');
    bg.addColorStop(1.0, '#14261a');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Sunlit tropical canopy glow behind poster hero art
    const sun = c.createRadialGradient(w * 0.5, 130, 8, w * 0.5, 130, 118);
    sun.addColorStop(0.0, 'rgba(254, 240, 138, 0.85)');
    sun.addColorStop(0.45, 'rgba(74, 222, 128, 0.32)');
    sun.addColorStop(1.0, 'rgba(15, 54, 30, 0)');
    c.fillStyle = sun;
    c.fillRect(10, 10, w - 20, 220);

    // Stylized silhouette rope bridge & rainforest foliage frame
    c.strokeStyle = '#facc15';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(22, 158);
    c.quadraticCurveTo(w * 0.5, 184, w - 22, 154);
    c.stroke();
    c.strokeStyle = '#d97706';
    c.lineWidth = 4;
    for (let s = 0; s < 8; s++) {
      const sx = 34 + s * 26;
      c.beginPath();
      c.moveTo(sx, 168);
      c.lineTo(sx, 188);
      c.stroke();
    }

    // Lush stylized leaf border along top edges
    const leafCols = ['#14532d', '#166534', '#22c55e', '#4ade80'];
    for (let i = 0; i < 16; i++) {
      c.fillStyle = leafCols[i % leafCols.length];
      c.beginPath();
      c.ellipse(16 + i * 15, 18 + (i % 3) * 8, 16, 7, (i % 2 ? 0.4 : -0.4), 0, Math.PI * 2);
      c.fill();
    }

    // Bold title badge
    c.fillStyle = 'rgba(12, 34, 20, 0.84)';
    c.fillRect(14, 52, w - 28, 74);
    c.strokeStyle = '#4ade80';
    c.lineWidth = 2.5;
    c.strokeRect(14, 52, w - 28, 74);
    c.textAlign = 'center';
    c.fillStyle = '#fef08a';
    c.font = '900 28px "Montserrat", "Inter", sans-serif';
    c.fillText('TREETOP', w * 0.5, 86);
    c.fillStyle = '#4ade80';
    c.font = '900 22px "Montserrat", "Inter", sans-serif';
    c.fillText('ADVENTURE', w * 0.5, 114);

    // Warm orange promo banner
    c.fillStyle = '#ea580c';
    c.fillRect(22, 212, w - 44, 34);
    c.fillStyle = '#ffffff';
    c.font = '800 14px "Inter", sans-serif';
    c.fillText('HIGH ROPES COURSE', w * 0.5, 234);

    // Info details + bottom white strip with mini QR square
    c.fillStyle = '#f8fafc';
    c.fillRect(14, 258, w - 28, 112);
    c.fillStyle = '#14532d';
    c.textAlign = 'left';
    c.font = '800 13px "Inter", sans-serif';
    c.fillText('CHECK-IN COUNTER', 26, 286);
    c.fillStyle = '#374151';
    c.font = '600 11px "Inter", sans-serif';
    c.fillText('GF Rainforest Terrace', 26, 306);
    c.fillText('Daily 10:00 AM - 9:30 PM', 26, 324);
    c.fillStyle = '#16a34a';
    c.font = '800 12px "Inter", sans-serif';
    c.fillText('BY CAMP5 CLIMBING', 26, 350);

    // Mini crisp QR block on lower right
    c.fillStyle = '#111827';
    c.fillRect(182, 278, 48, 48);
    c.fillStyle = '#ffffff';
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 5; col++) {
        if ((r + col * 2) % 2 === 0) c.fillRect(186 + col * 8, 282 + r * 8, 6, 6);
      }
    }

    // Crisp metal outer border
    c.strokeStyle = '#d1d5db';
    c.lineWidth = 6;
    c.strokeRect(3, 3, w - 6, h - 6);
  }, { srgb: true });
}

function createOrganicBarkTex(THREE) {
  return makeCanvasTex(THREE, 256, 512, (c, w, h) => {
    c.fillStyle = '#33251b';
    c.fillRect(0, 0, w, h);
    // Deep irregular vertical tropical bark fissures & moss-touched ridges
    for (let i = 0; i < 95; i++) {
      const bx = (i / 95) * w;
      const colPick = i % 5;
      c.strokeStyle = colPick === 0
        ? '#1c140e'
        : colPick === 1
          ? '#4a3626'
          : colPick === 2
            ? '#3d2c1f'
            : colPick === 3
              ? '#5a4431'
              : '#3c452d'; // subtle rainforest bark lichen/moss
      c.lineWidth = 2 + (i % 5);
      c.beginPath();
      c.moveTo(bx, 0);
      for (let sy = 64; sy <= h; sy += 64) {
        c.lineTo(bx + Math.sin(i * 1.7 + sy * 0.03) * 7, sy);
      }
      c.stroke();
    }
    // Horizontal bark lenticel knots
    for (let k = 0; k < 70; k++) {
      const kx = hash2(k, 9.1) * w;
      const ky = hash2(4.4, k) * h;
      c.fillStyle = k % 2 === 0 ? 'rgba(20, 14, 10, 0.36)' : 'rgba(110, 88, 66, 0.20)';
      c.fillRect(kx, ky, 12 + (k % 14), 3);
    }
  }, { wrap: true, repeatX: 2, repeatY: 3, srgb: true });
}

function createCanopyLeafClusterTex(THREE) {
  // 512x512 alpha-cutout dense Malaysian dipterocarp / ficus leafy sprig cluster
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);

    // Fine branching dark twigs radiating from center-bottom
    c.strokeStyle = '#2d2116';
    c.lineCap = 'round';
    const twigEnds = [
      [110, 130], [210, 82], [320, 96], [412, 160],
      [96, 265], [420, 290], [160, 385], [358, 392]
    ];
    for (const [tx, ty] of twigEnds) {
      c.lineWidth = 4.5;
      c.beginPath();
      c.moveTo(w * 0.5, h * 0.56);
      c.quadraticCurveTo((w * 0.5 + tx) * 0.5, (h * 0.56 + ty) * 0.45, tx, ty);
      c.stroke();
    }

    // 68 layered botanical pointed-oval leaves with veins & sunlit dappled greens
    const palettes = [
      ['#1b421c', '#295c26', '#4a7f34'],
      ['#214e22', '#356d2c', '#5b943a'],
      ['#2c5d26', '#478234', '#74ab45'],
      ['#173918', '#255022', '#3c6e2c']
    ];
    for (let i = 0; i < 68; i++) {
      const ang = i * 2.39996;
      const rad = Math.sqrt((i + 0.5) / 68) * 198;
      const lx = w * 0.5 + Math.cos(ang) * rad;
      const ly = h * 0.5 + Math.sin(ang) * rad;
      const len = 46 + (i % 5) * 11;
      const wid = 17 + (i % 4) * 5;
      const pal = palettes[i % palettes.length];
      const rot = ang + Math.sin(i * 1.9) * 0.48;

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
      c.quadraticCurveTo(0, -wid * 0.92, len * 0.52, 0);
      c.quadraticCurveTo(0, wid * 0.92, -len * 0.52, 0);
      c.closePath();
      c.fill();

      // Subtle central midrib vein
      c.strokeStyle = 'rgba(182, 224, 134, 0.42)';
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-len * 0.44, 0);
      c.lineTo(len * 0.42, 0);
      c.stroke();
      c.restore();
    }
  }, { srgb: true });
}

function createFiddleLeafTex(THREE) {
  // 512x512 alpha-cutout large broadleaf Ficus lyrata / tropical philodendron cluster
  return makeCanvasTex(THREE, 512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const leaves = [
      { x: 256, y: 120, rx: 76, ry: 112, rot: -0.06, c0: '#1d4c20', c1: '#357830', c2: '#5ca342' },
      { x: 146, y: 215, rx: 68, ry: 102, rot: -0.68, c0: '#183f1b', c1: '#2b6628', c2: '#4c8e38' },
      { x: 368, y: 210, rx: 72, ry: 106, rot: 0.62, c0: '#215324', c1: '#3c8033', c2: '#6ab148' },
      { x: 162, y: 348, rx: 64, ry: 96, rot: -1.12, c0: '#163818', c1: '#285e25', c2: '#427f32' },
      { x: 350, y: 352, rx: 66, ry: 98, rot: 1.08, c0: '#1c481f', c1: '#32702c', c2: '#54963c' },
      { x: 256, y: 282, rx: 70, ry: 104, rot: 0.08, c0: '#255a26', c1: '#428a36', c2: '#73b84c' }
    ];
    for (const lf of leaves) {
      c.save();
      c.translate(lf.x, lf.y);
      c.rotate(lf.rot);
      const lg = c.createLinearGradient(0, lf.ry, 0, -lf.ry);
      lg.addColorStop(0.0, lf.c0);
      lg.addColorStop(0.58, lf.c1);
      lg.addColorStop(1.0, lf.c2);
      c.fillStyle = lg;
      c.beginPath();
      c.moveTo(0, lf.ry * 0.92);
      c.bezierCurveTo(-lf.rx * 0.85, lf.ry * 0.45, -lf.rx * 1.05, -lf.ry * 0.25, -lf.rx * 0.65, -lf.ry * 0.72);
      c.quadraticCurveTo(0, -lf.ry * 1.08, lf.rx * 0.65, -lf.ry * 0.72);
      c.bezierCurveTo(lf.rx * 1.05, -lf.ry * 0.25, lf.rx * 0.85, lf.ry * 0.45, 0, lf.ry * 0.92);
      c.closePath();
      c.fill();

      // Prominent pale chartreuse veins
      c.strokeStyle = 'rgba(196, 232, 146, 0.56)';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(0, lf.ry * 0.84);
      c.lineTo(0, -lf.ry * 0.82);
      c.stroke();
      c.lineWidth = 1.8;
      for (let v = -2; v <= 2; v++) {
        const vy = v * (lf.ry * 0.30);
        c.beginPath();
        c.moveTo(0, vy + 12);
        c.quadraticCurveTo(-lf.rx * 0.4, vy, -lf.rx * 0.72, vy - 18);
        c.moveTo(0, vy + 12);
        c.quadraticCurveTo(lf.rx * 0.4, vy, lf.rx * 0.72, vy - 18);
        c.stroke();
      }
      c.restore();
    }
  }, { srgb: true });
}

function createTreetopSignTex(THREE) {
  // 1024x256 glowing emerald-lime-green 'TREETOP ADVENTURE' illuminated channel-letter fascia
  return makeCanvasTex(THREE, 1024, 256, (c, w, h) => {
    // Dark weathered bronze/forest backing fascia
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#131d16');
    bg.addColorStop(0.5, '#19271d');
    bg.addColorStop(1, '#101812');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Soft glowing green wash behind illuminated channel letters
    const glow = c.createRadialGradient(w * 0.52, h * 0.48, 28, w * 0.52, h * 0.48, 440);
    glow.addColorStop(0.0, 'rgba(74, 222, 128, 0.45)');
    glow.addColorStop(0.55, 'rgba(34, 197, 94, 0.18)');
    glow.addColorStop(1.0, 'rgba(16, 24, 18, 0.0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // Illuminated emerald leaf & tree crest emblem on left
    c.save();
    c.shadowColor = '#22c55e';
    c.shadowBlur = 24;
    c.fillStyle = '#4ade80';
    for (let b = 0; b < 3; b++) {
      c.beginPath();
      c.moveTo(96, 50 + b * 36);
      c.lineTo(54 - b * 8, 118 + b * 32);
      c.lineTo(138 + b * 8, 118 + b * 32);
      c.closePath();
      c.fill();
    }
    c.fillStyle = '#d9f99d';
    c.fillRect(90, 174, 12, 34);
    c.restore();

    // Glowing emerald-green & luminous pale-lime-white channel letters: 'TREETOP ADVENTURE'
    const drawGlowText = (text, x, y, fontStr, haloCol, coreCol) => {
      c.save();
      c.font = fontStr;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.shadowColor = haloCol;
      c.shadowBlur = 28;
      c.strokeStyle = haloCol;
      c.lineWidth = 8;
      c.strokeText(text, x, y);
      c.shadowBlur = 12;
      c.fillStyle = coreCol;
      c.fillText(text, x, y);
      c.restore();
    };

    drawGlowText('TREETOP', 178, 94, '900 84px "Montserrat", "Inter", sans-serif', '#22c55e', '#ecfccb');
    drawGlowText('ADVENTURE', 178, 178, '900 74px "Montserrat", "Inter", sans-serif', '#16a34a', '#bbf7d0');

    // Bright green accent underline
    c.save();
    c.shadowColor = '#4ade80';
    c.shadowBlur = 16;
    c.fillStyle = '#86efac';
    c.fillRect(178, 224, 760, 5);
    c.restore();
  }, { srgb: true });
}

function createAoRingTex(THREE) {
  return makeCanvasTex(THREE, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.5);
    g.addColorStop(0.0, 'rgba(18, 12, 8, 0.58)');
    g.addColorStop(0.32, 'rgba(18, 12, 8, 0.42)');
    g.addColorStop(0.68, 'rgba(18, 12, 8, 0.14)');
    g.addColorStop(1.0, 'rgba(18, 12, 8, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createAoStripTex(THREE) {
  return makeCanvasTex(THREE, 64, 64, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, 'rgba(20, 14, 10, 0.50)');
    g.addColorStop(0.38, 'rgba(20, 14, 10, 0.18)');
    g.addColorStop(1.0, 'rgba(20, 14, 10, 0.0)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function createWarmGlowDiscTex(THREE) {
  return makeCanvasTex(THREE, 128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(64, 64, 4, 64, 64, 60);
    g.addColorStop(0.0, 'rgba(255, 248, 214, 0.92)');
    g.addColorStop(0.32, 'rgba(254, 224, 136, 0.48)');
    g.addColorStop(0.70, 'rgba(232, 188, 92, 0.14)');
    g.addColorStop(1.0, 'rgba(232, 188, 92, 0.0)');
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

  // Elliptical Rainforest atrium center & rim radii (exact match to mallArchitecture.js)
  const RF_CX = 38.0;
  const RF_CZ = 0.0;
  const RF_RX = 17.6;
  const RF_RZ = 12.8;

  // Locked POV-23 camera reference for exact sculptural alignment
  const CAM_X = 47.0;
  const CAM_Z = 14.8;

  // Hero column rf-col-2 exact center (ang = 1.32, rx = 18.25, rz = 13.30)
  const COL2_ANG = 1.32;
  const COL2_X = RF_CX + Math.cos(COL2_ANG) * 18.25; // 42.527
  const COL2_Z = Math.sin(COL2_ANG) * 13.30;        // 12.883

  // ==========================================================================
  // SHARED MATERIALS
  // ==========================================================================
  const floorMaps = createTerracottaCheckerTextures(THREE);
  const terracottaFloorMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: floorMaps.map,
    normalMap: floorMaps.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: floorMaps.roughnessMap,
    roughness: 0.92,
    metalness: 0.05,
    envMapIntensity: 0.82
  });

  const honeyTex = createHoneyTimberTex(THREE);
  const honeySlatMat = new THREE.MeshStandardMaterial({
    color: '#ecc79a',
    map: honeyTex,
    roughness: 0.42,
    metalness: 0.04,
    envMapIntensity: 0.62
  });

  const darkCoreMat = new THREE.MeshStandardMaterial({
    color: '#1b140f',
    roughness: 0.72,
    metalness: 0.08
  });

  const charcoalFluteMat = new THREE.MeshStandardMaterial({
    color: '#141517',
    roughness: 0.36,
    metalness: 0.34,
    envMapIntensity: 0.55
  });

  // Selective-bloom calibrated warm-white vertical LED slits (emissiveIntensity 1.85 > 0.92 bloom threshold!)
  const colLedCoreMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff4df',
    emissiveIntensity: 1.85,
    roughness: 0.16,
    metalness: 0.0
  });
  const colLedBackingMat = new THREE.MeshStandardMaterial({
    color: '#fff6e6',
    emissive: '#ffe6bd',
    emissiveIntensity: 1.25,
    roughness: 0.28,
    metalness: 0.0
  });

  const plinthTex = createTerracottaPlinthTex(THREE);
  const terracottaPlinthMat = new THREE.MeshStandardMaterial({
    color: '#b06d52',
    map: plinthTex,
    roughness: 0.52,
    metalness: 0.04,
    envMapIntensity: 0.45
  });

  const terracottaCurbMat = new THREE.MeshStandardMaterial({
    color: '#a36146',
    map: plinthTex,
    roughness: 0.44,
    metalness: 0.05,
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
    color: '#d8d0c0',
    roughness: 0.44,
    metalness: 0.04
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#dfe6ee',
    roughness: 0.20,
    metalness: 0.88,
    envMapIntensity: 1.18
  });
  const brushedSteelPostMat = new THREE.MeshStandardMaterial({
    color: '#cfd7e0',
    roughness: 0.24,
    metalness: 0.84,
    envMapIntensity: 1.05
  });
  const floorHatchMat = new THREE.MeshStandardMaterial({
    color: '#9ba2aa',
    roughness: 0.30,
    metalness: 0.78,
    envMapIntensity: 0.92
  });

  const soffitTex = createWhitePlasterSoffitTex(THREE);
  const whiteSoffitMat = new THREE.MeshStandardMaterial({
    color: '#faf7f1',
    map: soffitTex,
    emissive: '#f5ede0',
    emissiveIntensity: 0.58,
    roughness: 0.72,
    metalness: 0.0,
    envMapIntensity: 0.32
  });
  const soffitLipMat = new THREE.MeshStandardMaterial({
    color: '#bd7c4c',
    map: honeyTex,
    emissive: '#543219',
    emissiveIntensity: 0.16,
    roughness: 0.46,
    metalness: 0.05
  });
  const bulkheadTerraMat = new THREE.MeshStandardMaterial({
    color: '#b87654',
    roughness: 0.62,
    metalness: 0.03
  });
  const downlightBezelMat = new THREE.MeshStandardMaterial({
    color: '#e5e2dc',
    roughness: 0.34,
    metalness: 0.28
  });
  const downlightBulbMat = new THREE.MeshStandardMaterial({
    color: '#fffef7',
    emissive: '#ffefc8',
    emissiveIntensity: 1.65,
    roughness: 0.15
  });

  const plaqueWelcomeTex = createWelcomePlaqueTex(THREE);
  const plaqueWelcomeMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: plaqueWelcomeTex,
    emissive: '#f7f4ec',
    emissiveIntensity: 0.22,
    roughness: 0.36,
    metalness: 0.04
  });
  const plaqueTreetopTex = createTreetopPlaqueTex(THREE);
  const plaqueTreetopMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: plaqueTreetopTex,
    emissive: '#d8f3dc',
    emissiveIntensity: 0.22,
    roughness: 0.36,
    metalness: 0.04
  });

  const barkTex = createOrganicBarkTex(THREE);
  const barkMat = new THREE.MeshStandardMaterial({
    color: '#6b533e',
    map: barkTex,
    roughness: 0.90,
    metalness: 0.02,
    envMapIntensity: 0.22
  });

  const leafClusterTex = createCanopyLeafClusterTex(THREE);
  const fiddleLeafTex = createFiddleLeafTex(THREE);
  const canopyLeafMats = [
    new THREE.MeshStandardMaterial({
      color: '#a8cf8e',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide
    }),
    new THREE.MeshStandardMaterial({
      color: '#82b068',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.76,
      metalness: 0.02,
      side: THREE.DoubleSide
    }),
    new THREE.MeshStandardMaterial({
      color: '#5f8c4e',
      map: leafClusterTex,
      alphaTest: 0.36,
      roughness: 0.80,
      metalness: 0.02,
      side: THREE.DoubleSide
    })
  ];
  const fiddleLeafMat = new THREE.MeshStandardMaterial({
    color: '#9ec982',
    map: fiddleLeafTex,
    alphaTest: 0.36,
    roughness: 0.54,
    metalness: 0.03,
    side: THREE.DoubleSide
  });
  const sunlitUnderstoryMat = new THREE.MeshStandardMaterial({
    color: '#c4df8c',
    map: leafClusterTex,
    emissive: '#4d6620',
    emissiveIntensity: 0.34,
    alphaTest: 0.36,
    roughness: 0.68,
    side: THREE.DoubleSide
  });

  // Olive-bronze / weathered timber Treetop Adventure structure materials
  const oliveBronzeMat = new THREE.MeshStandardMaterial({
    color: '#696244',
    roughness: 0.48,
    metalness: 0.42,
    envMapIntensity: 0.68
  });
  const oliveDarkMat = new THREE.MeshStandardMaterial({
    color: '#46412d',
    roughness: 0.56,
    metalness: 0.36
  });
  const ttTimberDeckMat = new THREE.MeshStandardMaterial({
    color: '#8a6842',
    map: honeyTex,
    roughness: 0.74,
    metalness: 0.04
  });
  const ttCableMat = new THREE.MeshStandardMaterial({
    color: '#343b42',
    roughness: 0.42,
    metalness: 0.72
  });

  // Glowing green TREETOP ADVENTURE sign peeking through canopy (selective bloom ready!)
  const ttSignTex = createTreetopSignTex(THREE);
  const ttSignFaceMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: ttSignTex,
    emissive: '#9ef5b4',
    emissiveMap: ttSignTex,
    emissiveIntensity: 1.85,
    roughness: 0.28,
    metalness: 0.06
  });

  const aoRingMat = new THREE.MeshBasicMaterial({
    map: createAoRingTex(THREE),
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const aoStripMat = new THREE.MeshBasicMaterial({
    map: createAoStripTex(THREE),
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const warmGlowMat = new THREE.MeshBasicMaterial({
    map: createWarmGlowDiscTex(THREE),
    transparent: true,
    opacity: 0.76,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // ==========================================================================
  // 1. FOREGROUND-LEFT HERO CYLINDRICAL WOOD-SLAT LED COLUMN (rf-col-2)
  //    Cleanly wraps Stage A's r=0.56..0.636m core/rings with zero z-fighting!
  // ==========================================================================
  {
    const colGrp = new THREE.Group();
    colGrp.name = 'POV23_HeroTimberLedColumn';
    colGrp.position.set(COL2_X, GF_Y, COL2_Z);

    const soffitClearH = 3.58; // y = 6.00 .. 9.58 (enters white soffit cleanly)
    const colTopH = soffitClearH + 0.36; // extends into soffit plenum (y = 9.94)
    const plinthH = 0.235;
    const plinthR = 0.654; // cleanly encloses Stage A's 0.636m orange floor ring!
    const coreR = 0.650;
    const slatRingR = 0.678; // outer slat tip = 0.703m -> crisp 4.9cm overhang over recessed plinth!

    // Soft grounded AO contact-shadow disc on terracotta floor (y = 6.0295, renderOrder = 4)
    const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 2.16), aoRingMat);
    aoDisc.rotation.set(-Math.PI / 2, 0, 0);
    aoDisc.position.set(0, 0.0295, 0);
    aoDisc.renderOrder = 4;
    colGrp.add(aoDisc);

    // Recessed circular terracotta plinth base + subtle recessed shadow reveal band
    const plinthMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(plinthR - 0.004, plinthR, plinthH, 28, 1, true),
      terracottaPlinthMat
    );
    plinthMesh.position.set(0, 0.028 + plinthH * 0.5, 0);
    const plinthReveal = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR - 0.004, coreR - 0.004, 0.04, 24, 1, true),
      darkCoreMat
    );
    plinthReveal.position.set(0, 0.028 + plinthH + 0.015, 0);
    colGrp.add(plinthMesh, plinthReveal);

    // Inner matte dark shadow drum behind slats (100% hides legacy bars/cylinder!)
    const coreH = colTopH - plinthH;
    const coreMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR, coreR, coreH, 24, 1, true),
      darkCoreMat
    );
    coreMesh.position.set(0, 0.028 + plinthH + coreH * 0.5, 0);
    colGrp.add(coreMesh);

    // Dark recessed ceiling shadow-gap collar where slats meet smooth white plaster soffit
    const ceilReveal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.735, 0.735, 0.045, 24),
      darkCoreMat
    );
    ceilReveal.position.set(0, soffitClearH + 0.012, 0);
    colGrp.add(ceilReveal);

    // 48 Sculpted 3D vertical honey-timber slats around 360° circumference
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

    // Angle facing directly toward locked POV-23 camera (47.0, 14.8)
    const camAng = Math.atan2(CAM_Z - COL2_Z, CAM_X - COL2_X); // ~0.405 rad

    // Lower ~40% Staggered Dark-Charcoal Accent Flutes tucked inside the channels between honey slats!
    // Authentic stepped equalizer rhythm matching real 1 Utama GF Rainforest column photo.
    const darkHeightsPattern = [
      1.48, 0.72, 1.18, 0.54, 1.34, 0.92, 1.62, 0.66,
      1.26, 0.84, 1.44, 0.58, 1.12, 0.96, 1.54, 0.76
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
      // Populate ~65% of channels with staggered dark charcoal flutes (leaving clean wood channels too)
      if (i % 3 === 1) continue;
      const chAng = ((i + 0.5) / slatCount) * Math.PI * 2;
      const fh = darkHeightsPattern[i % darkHeightsPattern.length];
      const flute = new THREE.Mesh(getFluteGeo(fh), charcoalFluteMat);
      flute.position.set(Math.cos(chAng) * 0.674, 0.028 + plinthH + fh * 0.5, Math.sin(chAng) * 0.674);
      flute.rotation.set(0, -chAng, 0);
      colGrp.add(flute);
    }

    // Upper ~60% Staggered Glowing Warm-White Vertical LED Light Slits descending from ceiling soffit!
    // Choreographed camera-facing slits match turn_366_05127s.jpg exact stepped vertical lengths:
    //   +0.72 rad (left face): medium-long drop down to y = 2.18m above floor
    //   +0.30 rad (center-left): shorter top slit down to y = 2.72m above floor
    //   -0.14 rad (center-right): signature LONG slit descending down to y = 1.45m above floor!
    //   -0.56 rad (far-right): short top slit down to y = 2.66m above floor
    const ledSlitSpecs = [
      // Camera-facing hero slits (snapped neatly onto exact slat channel midpoints)
      { ang: camAng + 0.72, botY: 2.16 },
      { ang: camAng + 0.28, botY: 2.72 },
      { ang: camAng - 0.14, botY: 1.46 },
      { ang: camAng - 0.56, botY: 2.62 },
      // Remaining 360° circumference slits for seamless free-roam exploration
      { ang: camAng + 1.28, botY: 2.38 },
      { ang: camAng + 1.85, botY: 1.78 },
      { ang: camAng + 2.42, botY: 2.55 },
      { ang: camAng + 3.00, botY: 1.92 },
      { ang: camAng + 3.58, botY: 2.68 },
      { ang: camAng + 4.15, botY: 1.68 },
      { ang: camAng + 4.72, botY: 2.44 },
      { ang: camAng + 5.22, botY: 2.12 }
    ];
    for (const spec of ledSlitSpecs) {
      // Snap angle cleanly to nearest slat-channel midpoint so slit sits nestled BETWEEN honey slats!
      const step = (Math.PI * 2) / slatCount;
      const chIdx = Math.round(spec.ang / step - 0.5);
      const a = (chIdx + 0.5) * step;
      const topY = soffitClearH + 0.06;
      const len = Math.max(0.55, topY - spec.botY);
      const midY = spec.botY + len * 0.5;

      // Glowing recessed core diffuser bar + warm side-spill backing strip
      const slitCore = new THREE.Mesh(new THREE.BoxGeometry(0.024, len, 0.030), colLedCoreMat);
      slitCore.position.set(Math.cos(a) * 0.691, midY, Math.sin(a) * 0.691);
      slitCore.rotation.set(0, -a, 0);

      const slitBack = new THREE.Mesh(new THREE.BoxGeometry(0.014, len + 0.04, 0.044), colLedBackingMat);
      slitBack.position.set(Math.cos(a) * 0.668, midY, Math.sin(a) * 0.668);
      slitBack.rotation.set(0, -a, 0);

      colGrp.add(slitCore, slitBack);
    }

    // Small cream/ivory electrical wall outlet box mounted on lower-left camera-facing side of column!
    const outletAng = camAng + 0.52;
    const outletMats = [
      outletFaceMat, outletSideMat, outletSideMat, outletSideMat, outletSideMat, outletSideMat
    ];
    const outletMesh = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.115, 0.115), outletMats);
    outletMesh.position.set(Math.cos(outletAng) * 0.706, 0.40, Math.sin(outletAng) * 0.706);
    outletMesh.rotation.set(0, -outletAng, 0);
    colGrp.add(outletMesh);

    group.add(colGrp);

    // Subtle matching terracotta plinth cover on adjacent midground-left column rf-col-3 (33.50, 12.89)
    // so its orange floor ring doesn't clash on the far left edge!
    const col3X = RF_CX + Math.cos(1.82) * 18.25;
    const col3Z = Math.sin(1.82) * 13.30;
    const col3Plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.648, 0.652, 0.235, 24),
      terracottaPlinthMat
    );
    col3Plinth.position.set(col3X, GF_Y + 0.028 + 0.1175, col3Z);
    group.add(col3Plinth);
  }

  // ==========================================================================
  // 2. FOREGROUND CURVED 4x4 TERRACOTTA & WARM GREY-STONE CHECKERBOARD DECK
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
      aEnd: 2.38,
      segs: 52,
      y: GF_Y + 0.028,
      uvScale: 2.64, // 2x2 macro tiles = 2.64m -> each terracotta 4x4 square is 1.32m x 1.32m!
      faceDown: false,
      mat: terracottaFloorMat
    });
    floorArc.name = 'POV23_TerracottaCheckerDeck';
    floorArc.receiveShadow = true;
    group.add(floorArc);

    // Curved soft dark AO contact-shadow strip tucked cleanly along inner floor edge of curved curb
    const curbAoStrip = buildEllipticalArcMesh(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rxIn: RF_RX + 0.16,
      rzIn: RF_RZ + 0.16,
      rxOut: RF_RX + 0.72,
      rzOut: RF_RZ + 0.58,
      aStart: 0.62,
      aEnd: 1.51,
      segs: 36,
      y: GF_Y + 0.0295,
      uvScale: 1.0,
      faceDown: false,
      mat: aoStripMat
    });
    // Remap V cleanly from 0 (curb inner edge) to 1 (fading outward onto terrace)
    const aoUv = curbAoStrip.geometry.attributes.uv;
    for (let i = 0; i < aoUv.count; i++) {
      aoUv.setXY(i, (i >> 1) / 36, i % 2 === 0 ? 0.0 : 1.0);
    }
    curbAoStrip.renderOrder = 4;
    group.add(curbAoStrip);

    // 2 Authentic flush brushed-stainless architectural floor service hatch frames in foreground grey-stone tiles
    const hatchFrameGeo = new THREE.BoxGeometry(0.60, 0.008, 0.60);
    const hatchInfillGeo = new THREE.BoxGeometry(0.54, 0.010, 0.54);
    const hatchInfillMat = new THREE.MeshStandardMaterial({
      color: '#bab4aa',
      roughness: 0.42,
      metalness: 0.06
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
  // 3. CURVED TERRACOTTA CURB + GLEAMING BRUSHED-STAINLESS VERTICAL-PICKET
  //    PERIMETER BALUSTRADE + 2 CLIPPED INFO PLAQUES
  //    Spans a = 0.62..1.51 (100% seamless across viewport; clears x=35.8..39.0 boardwalk!)
  // ==========================================================================
  {
    const railGrp = new THREE.Group();
    railGrp.name = 'POV23_CurvedStainlessBalustrade';

    const aStart = 0.62;
    const aEnd = 1.51;
    const curbSegs = 24;
    const curbRx = RF_RX + 0.06;
    const curbRz = RF_RZ + 0.06;
    const railRx = RF_RX + 0.02;
    const railRz = RF_RZ + 0.02;

    // 3A. Curved Rounded Terracotta Bullnose Curb (encloses Stage A's 0.24x0.16m curb cleanly!)
    const curbPts = [];
    const topRailPts = [];
    const upperBarPts = [];
    const botBarPts = [];
    for (let i = 0; i <= curbSegs; i++) {
      const a = aStart + ((aEnd - aStart) * i) / curbSegs;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      curbPts.push(new THREE.Vector3(RF_CX + ca * curbRx, GF_Y + 0.115, RF_CZ + sa * curbRz));
      topRailPts.push(new THREE.Vector3(RF_CX + ca * railRx, GF_Y + 1.08, RF_CZ + sa * railRz));
      upperBarPts.push(new THREE.Vector3(RF_CX + ca * railRx, GF_Y + 0.98, RF_CZ + sa * railRz));
      botBarPts.push(new THREE.Vector3(RF_CX + ca * railRx, GF_Y + 0.22, RF_CZ + sa * railRz));

      if (i < curbSegs) {
        const a2 = aStart + ((aEnd - aStart) * (i + 1)) / curbSegs;
        const x1 = RF_CX + ca * curbRx;
        const z1 = RF_CZ + sa * curbRz;
        const x2 = RF_CX + Math.cos(a2) * curbRx;
        const z2 = RF_CZ + Math.sin(a2) * curbRz;
        const segLen = Math.hypot(x2 - x1, z2 - z1);
        const segAng = Math.atan2(x2 - x1, z2 - z1);

        // Main wide terracotta curb block
        const curbSeg = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.168, segLen + 0.06), terracottaCurbMat);
        curbSeg.position.set((x1 + x2) * 0.5, GF_Y + 0.104, (z1 + z2) * 0.5);
        curbSeg.rotation.set(0, segAng, 0);
        // Rounded beveled bullnose top cap
        const capSeg = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.032, segLen + 0.06), terracottaCurbMat);
        capSeg.position.set((x1 + x2) * 0.5, GF_Y + 0.192, (z1 + z2) * 0.5);
        capSeg.rotation.set(0, segAng, 0);
        railGrp.add(curbSeg, capSeg);
      }
    }

    // 3B. Continuous Curved Brushed-Stainless Tubular Top Handrail + Upper/Lower Horizontal Rail Sleeves
    //     (0.038m top rail + 0.034m upper/lower channels completely envelop Stage A's dark bars!)
    const topRailCurve = new THREE.CatmullRomCurve3(topRailPts);
    const upperBarCurve = new THREE.CatmullRomCurve3(upperBarPts);
    const botBarCurve = new THREE.CatmullRomCurve3(botBarPts);

    railGrp.add(
      new THREE.Mesh(new THREE.TubeGeometry(topRailCurve, 30, 0.038, 8, false), brushedSteelMat),
      new THREE.Mesh(new THREE.TubeGeometry(upperBarCurve, 28, 0.034, 6, false), brushedSteelPostMat),
      new THREE.Mesh(new THREE.TubeGeometry(botBarCurve, 28, 0.034, 6, false), brushedSteelPostMat)
    );

    // 3C. Dense Vertical Brushed-Stainless Pickets (~0.13m spacing) + Stanchion Posts & Base Escutcheons
    const picketCount = 96;
    const picketGeo = new THREE.CylinderGeometry(0.0115, 0.0115, 0.78, 5, 1, true);
    const postGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.90, 6, 1, true);
    const flangeGeo = new THREE.CylinderGeometry(0.058, 0.064, 0.026, 8);
    const neckGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.12, 5, 1, true);

    for (let i = 0; i <= picketCount; i++) {
      const a = aStart + ((aEnd - aStart) * i) / picketCount;
      const px = RF_CX + Math.cos(a) * (railRx + 0.025);
      const pz = RF_CZ + Math.sin(a) * (railRz + 0.025);

      if (i % 9 === 0) {
        // Heavy structural brushed-stainless stanchion post + curb escutcheon flange + top rail neck
        const post = new THREE.Mesh(postGeo, brushedSteelPostMat);
        post.position.set(px, GF_Y + 0.64, pz);
        const flange = new THREE.Mesh(flangeGeo, brushedSteelMat);
        flange.position.set(px, GF_Y + 0.215, pz);
        const neck = new THREE.Mesh(neckGeo, brushedSteelMat);
        neck.position.set(px, GF_Y + 1.03, pz);
        railGrp.add(post, flange, neck);
      } else {
        const picket = new THREE.Mesh(picketGeo, brushedSteelMat);
        picket.position.set(px, GF_Y + 0.60, pz);
        railGrp.add(picket);
      }
    }

    // Wrap exact Stage A postEnd indices inside our arc (segs=56) with gleaming stainless sleeves so zero dark posts peek out!
    const stageASleeveGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.94, 6, 1, true);
    for (let s = 0; s < 56; s++) {
      const sa = (s / 56) * Math.PI * 2;
      if (sa < aStart - 0.02 || sa > aEnd + 0.02) continue;
      const sx = RF_CX + Math.cos(sa) * RF_RX;
      const sz = RF_CZ + Math.sin(sa) * RF_RZ;
      const sleeve = new THREE.Mesh(stageASleeveGeo, brushedSteelPostMat);
      sleeve.position.set(sx, GF_Y + 0.63, sz);
      railGrp.add(sleeve);
    }

    // 3D. 2 Small Clipped Info Plaques mounted neatly on the curved foreground balustrade (sx ~ 54% & 65%!)
    const plaqueGeo = new THREE.BoxGeometry(0.42, 0.56, 0.020);
    const clipGeo = new THREE.BoxGeometry(0.042, 0.028, 0.044);
    const plaqueSpecs = [
      { ang: 1.145, mat: plaqueWelcomeMat }, // Left: White Rainforest Welcome / Visitor Safety plaque (sx ~ 54%)
      { ang: 1.095, mat: plaqueTreetopMat }  // Right: Colorful Treetop Adventure eco poster plaque (sx ~ 65%)
    ];
    for (const ps of plaqueSpecs) {
      const px = RF_CX + Math.cos(ps.ang) * (railRx + 0.055);
      const pz = RF_CZ + Math.sin(ps.ang) * (railRz + 0.055);
      // Outward radial normal of ellipse so front face (+Z) points cleanly toward terrace/camera!
      const nx = Math.cos(ps.ang) / railRx;
      const nz = Math.sin(ps.ang) / railRz;
      const yawOut = Math.atan2(nx, nz);

      const pGrp = new THREE.Group();
      pGrp.position.set(px, GF_Y + 0.60, pz);
      pGrp.rotation.set(0, yawOut, 0);

      const board = new THREE.Mesh(plaqueGeo, [
        brushedSteelMat, brushedSteelMat, brushedSteelMat, brushedSteelMat, ps.mat, brushedSteelPostMat
      ]);
      pGrp.add(board);

      // 4 crisp chrome picket-mounting U-clips
      for (const cxOff of [-0.15, 0.15]) {
        for (const cyOff of [-0.20, 0.20]) {
          const clip = new THREE.Mesh(clipGeo, brushedSteelMat);
          clip.position.set(cxOff, cyOff, -0.022);
          pGrp.add(clip);
        }
      }
      railGrp.add(pGrp);
    }

    group.add(railGrp);
  }

  // ==========================================================================
  // 4. SMOOTH BRIGHT WARM-WHITE CURVED PLASTER CEILING SOFFIT (TOP ~18-20%)
  //    + WARM WOOD/TERRACOTTA EDGE LIP + RECESSED PIN-SPOT DOWNLIGHTS
  // ==========================================================================
  {
    const soffitGrp = new THREE.Group();
    soffitGrp.name = 'POV23_CurvedWhitePlasterSoffit';

    const soffitY = GF_Y + 3.58; // y = 9.58m (3.58m clear mall ceiling headroom; frames top ~16-20% of lens!)
    const sA0 = 0.34;
    const sA1 = 2.08;
    const sSegs = 44;
    const sRxIn = 17.46;
    const sRzIn = 12.69;

    // 4A. Bright warm-white curved plaster underside soffit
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
      y: soffitY,
      uvScale: 4.0,
      faceDown: true,
      mat: whiteSoffitMat
    });
    soffitGrp.add(soffitMesh);

    // 4B. Warm honey-wood / terracotta curved architectural edge lip molding along inner rim
    const lipH = 0.135;
    const lipInner = buildEllipticalWallRibbon(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rx: sRxIn,
      rz: sRzIn,
      aStart: sA0,
      aEnd: sA1,
      segs: sSegs,
      yBot: soffitY - 0.015,
      yTop: soffitY + lipH,
      inward: true,
      mat: soffitLipMat
    });
    const lipUnder = buildEllipticalArcMesh(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rxIn: sRxIn,
      rzIn: sRzIn,
      rxOut: sRxIn + 0.14,
      rzOut: sRzIn + 0.12,
      aStart: sA0,
      aEnd: sA1,
      segs: sSegs,
      y: soffitY - 0.015,
      uvScale: 2.0,
      faceDown: true,
      mat: soffitLipMat
    });
    soffitGrp.add(lipInner, lipUnder);

    // 4C. Solid terracotta vertical bulkhead spandrel sealing soffit rim cleanly up to 1F slab (y = 11.42)
    const bulkheadWall = buildEllipticalWallRibbon(THREE, {
      cx: RF_CX,
      cz: RF_CZ,
      rx: sRxIn + 0.04,
      rz: sRzIn + 0.04,
      aStart: sA0,
      aEnd: sA1,
      segs: sSegs,
      yBot: soffitY + lipH,
      yTop: GF_Y + 5.42,
      inward: true,
      mat: bulkheadTerraMat
    });
    soffitGrp.add(bulkheadWall);

    // 4D. 12 Subtle Recessed Warm Pin-Spot LED Downlights spaced cleanly across the curved white ceiling
    const bezelGeo = new THREE.CircleGeometry(0.070, 10);
    bezelGeo.rotateX(Math.PI / 2);
    const bulbGeo = new THREE.CircleGeometry(0.042, 8);
    bulbGeo.rotateX(Math.PI / 2);
    const downlightRings = [
      { rx: sRxIn + 1.05, rz: sRzIn + 0.88, angles: [0.76, 0.94, 1.12, 1.30, 1.48, 1.66] },
      { rx: sRxIn + 2.45, rz: sRzIn + 1.98, angles: [0.82, 1.00, 1.18, 1.36, 1.54, 1.72] }
    ];
    for (const ring of downlightRings) {
      for (const a of ring.angles) {
        const dx = RF_CX + Math.cos(a) * ring.rx;
        const dz = RF_CZ + Math.sin(a) * ring.rz;
        const bezel = new THREE.Mesh(bezelGeo, downlightBezelMat);
        bezel.position.set(dx, soffitY - 0.004, dz);
        const bulb = new THREE.Mesh(bulbGeo, downlightBulbMat);
        bulb.position.set(dx, soffitY - 0.008, dz);
        soffitGrp.add(bezel, bulb);
      }
    }

    group.add(soffitGrp);
  }

  // ==========================================================================
  // 5. LUSH ORGANIC BARK-TEXTURED BRANCHING RAINFOREST TREES + UNDERSTORY
  //    Strictly inside Koi Pond (e < 0.90) & below 2F Bridge (y <= 14.2m)!
  // ==========================================================================
  {
    const canopyGrp = new THREE.Group();
    canopyGrp.name = 'POV23_OrganicRainforestCanopy';

    // Gently cupped 3D botanical leaf cluster card (4 tris each — curved relief without triangle bloat!)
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
    const fiddleCardGeo = (() => {
      const g = new THREE.PlaneGeometry(1.45, 1.45, 2, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setZ(i, -(x * x) * 0.24);
      }
      g.computeVertexNormals();
      return g;
    })();

    // Helper: organic bark-textured curved trunk with natural Y-fork branches + multi-tone leaf crowns
    function addOrganicRainforestTree({
      x, z, height = 7.4, trunkR = 0.16, leanX = 0.4, leanZ = -0.3,
      forkSpecs = [], leafClusters = 14, leafScale = 1.0, useFiddle = false, seed = 1.0
    }) {
      const tg = new THREE.Group();
      const baseY = GF_Y - 0.36; // rooted firmly in Koi Pond bed!
      tg.position.set(x, baseY, z);

      // Organic crooked main trunk curve
      const midX = leanX * 0.48 + Math.sin(seed * 2.1) * 0.24;
      const midZ = leanZ * 0.48 + Math.cos(seed * 1.7) * 0.22;
      const mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(midX * 0.55, height * 0.34, midZ * 0.55),
        new THREE.Vector3(midX, height * 0.66, midZ),
        new THREE.Vector3(leanX, height, leanZ)
      ]);
      const mainTrunk = new THREE.Mesh(
        new THREE.TubeGeometry(mainCurve, 8, trunkR, 6, false),
        barkMat
      );
      tg.add(mainTrunk);

      // Tapered flaring root buttresses at pond water level
      for (let r = 0; r < 3; r++) {
        const ra = (r / 3) * Math.PI * 2 + seed;
        const rootCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(ra) * (trunkR * 2.4), 0.0, Math.sin(ra) * (trunkR * 2.4)),
          new THREE.Vector3(Math.cos(ra) * (trunkR * 1.2), 0.72, Math.sin(ra) * (trunkR * 1.2)),
          new THREE.Vector3(0, 1.45, 0)
        ]);
        tg.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 4, trunkR * 0.55, 4, false), barkMat));
      }

      const anchors = [new THREE.Vector3(leanX, height, leanZ)];
      // Spreading crooked upper limbs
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

      // Layered multi-tone cupped botanical leaf cluster cards around trunk & limb tips
      const geoPick = useFiddle ? fiddleCardGeo : cuppedCardGeo;
      for (let li = 0; li < leafClusters; li++) {
        const anc = anchors[li % anchors.length];
        const a = li * 2.39996 + seed;
        const rad = (li < anchors.length ? 0.22 : 0.48 + (li % 3) * 0.42) * leafScale;
        const ly = anc.y + ((li % 3) - 1) * 0.56 * leafScale;
        const mat = useFiddle
          ? fiddleLeafMat
          : canopyLeafMats[(li + Math.round(seed * 5)) % canopyLeafMats.length];
        const card = new THREE.Mesh(geoPick, mat);
        card.position.set(anc.x + Math.cos(a) * rad, ly, anc.z + Math.sin(a) * rad);
        card.rotation.set(((li % 3) - 1) * 0.44, a, Math.sin(li * 1.3 + seed) * 0.34);
        card.scale.setScalar((0.80 + (li % 4) * 0.14) * leafScale);
        tg.add(card);
      }

      canopyGrp.add(tg);
    }

    // Tree 1: Lush emerald foliage wall framing immediately right of hero column (sx ~ 24..36%)
    addOrganicRainforestTree({
      x: 40.3, z: 10.6, height: 6.4, trunkR: 0.14, leanX: -0.45, leanZ: -0.35,
      forkSpecs: [
        { t: 0.48, dx: 1.05, dy: 1.35, dz: -0.75, rMul: 0.48 },
        { t: 0.65, dx: -0.95, dy: 1.45, dz: -0.55, rMul: 0.46 },
        { t: 0.78, dx: 0.45, dy: 1.25, dz: 0.55, rMul: 0.40 }
      ],
      leafClusters: 22, leafScale: 1.02, seed: 1.4
    });

    // Tree 2: Far-left jungle backdrop visible to the left of hero column (sx ~ 2..15%)
    addOrganicRainforestTree({
      x: 35.8, z: 11.2, height: 6.6, trunkR: 0.15, leanX: 0.35, leanZ: -0.42,
      forkSpecs: [
        { t: 0.52, dx: 0.95, dy: 1.45, dz: -0.65, rMul: 0.50 },
        { t: 0.70, dx: -0.85, dy: 1.35, dz: -0.48, rMul: 0.45 }
      ],
      leafClusters: 16, leafScale: 1.05, seed: 2.7
    });

    // Tree 3: Iconic slender diagonal dark-bark silhouetted tree trunks crossing center vista
    //         (leaves intentionally concentrated high in upper canopy so sunlit gallery & green TREETOP sign peek cleanly through!)
    addOrganicRainforestTree({
      x: 39.2, z: 5.5, height: 7.8, trunkR: 0.13, leanX: -1.15, leanZ: -0.72,
      forkSpecs: [
        { t: 0.45, dx: 1.65, dy: 2.35, dz: -0.85, rMul: 0.56 },
        { t: 0.64, dx: -1.20, dy: 1.85, dz: -0.45, rMul: 0.46 },
        { t: 0.80, dx: 0.95, dy: 1.40, dz: 0.45, rMul: 0.38 }
      ],
      leafClusters: 16, leafScale: 0.96, seed: 4.1
    });

    // Tree 4: Slender companion crooked dark trunk arcing right-to-left across center-right vista
    addOrganicRainforestTree({
      x: 41.6, z: 4.9, height: 7.9, trunkR: 0.12, leanX: -0.95, leanZ: -0.85,
      forkSpecs: [
        { t: 0.55, dx: 1.35, dy: 1.85, dz: -0.35, rMul: 0.48 },
        { t: 0.75, dx: -0.85, dy: 1.35, dz: -0.55, rMul: 0.42 }
      ],
      leafClusters: 15, leafScale: 0.94, seed: 5.3
    });

    // Tree 5: Towering dense emerald canopy filling right-center upper atrium up to white soffit (sx ~ 60..78%)
    addOrganicRainforestTree({
      x: 43.4, z: 5.2, height: 7.4, trunkR: 0.17, leanX: 0.35, leanZ: -0.55,
      forkSpecs: [
        { t: 0.46, dx: -1.15, dy: 1.65, dz: -0.55, rMul: 0.52 },
        { t: 0.62, dx: 1.25, dy: 1.55, dz: 0.35, rMul: 0.50 },
        { t: 0.78, dx: -0.45, dy: 1.35, dz: 0.65, rMul: 0.42 }
      ],
      leafClusters: 24, leafScale: 1.10, seed: 6.8
    });

    // Tree 6: Mid-right broadleaf tree mingling naturally behind right Treetop Adventure platform (sx ~ 76..88%)
    addOrganicRainforestTree({
      x: 46.0, z: 6.6, height: 6.8, trunkR: 0.15, leanX: -0.35, leanZ: -0.48,
      forkSpecs: [
        { t: 0.52, dx: -1.05, dy: 1.35, dz: -0.42, rMul: 0.48 },
        { t: 0.68, dx: 0.92, dy: 1.35, dz: -0.52, rMul: 0.44 }
      ],
      leafClusters: 18, leafScale: 1.00, seed: 8.2
    });

    // Tree 7: Close-up foreground-right broadleaf Fiddle-Leaf Fig tree right behind far-right stainless railing (sx ~ 93..102%!)
    addOrganicRainforestTree({
      x: 48.3, z: 9.0, height: 4.3, trunkR: 0.11, leanX: -0.45, leanZ: 0.24,
      forkSpecs: [
        { t: 0.44, dx: -0.68, dy: 1.05, dz: 0.34, rMul: 0.50 },
        { t: 0.62, dx: 0.42, dy: 0.95, dz: -0.34, rMul: 0.46 },
        { t: 0.76, dx: -0.52, dy: 0.85, dz: -0.22, rMul: 0.42 }
      ],
      leafClusters: 18, leafScale: 0.88, useFiddle: true, seed: 9.5
    });

    // Dense tropical understory ferns & broadleaf bushes peeking cleanly behind the curved stainless balustrade
    // + subtle warm golden botanical landscape-uplight accents matching turn_366_05127s.jpg!
    for (let u = 0; u < 16; u++) {
      const a = 0.88 + (u / 15) * 0.62;
      const ux = RF_CX + Math.cos(a) * (RF_RX - 0.62 - (u % 2) * 0.35);
      const uz = RF_CZ + Math.sin(a) * (RF_RZ - 0.55 - (u % 2) * 0.28);
      const isLit = u === 2 || u === 6 || u === 9 || u === 12;
      const bush = new THREE.Mesh(
        u % 3 === 0 ? fiddleCardGeo : cuppedCardGeo,
        isLit ? sunlitUnderstoryMat : u % 2 === 0 ? fiddleLeafMat : canopyLeafMats[u % canopyLeafMats.length]
      );
      bush.position.set(ux, GF_Y + 0.52 + (u % 3) * 0.24, uz);
      bush.rotation.set(-0.22 + (u % 3) * 0.12, -a + Math.PI * 0.5, Math.sin(u * 1.9) * 0.24);
      bush.scale.setScalar(0.56 + (u % 3) * 0.14);
      canopyGrp.add(bush);
    }

    // 4 Soft warm golden botanical uplight bloom accents tucked cleanly behind the stainless pickets
    const uplightSpots = [
      { a: 0.94, rOff: 0.52, yOff: 0.88, sc: 0.88 }, // Far-right bright warm botanical spotlight glow (sx ~ 97%)
      { a: 1.04, rOff: 0.72, yOff: 0.56, sc: 0.62 }, // Right-center warm foliage highlight (sx ~ 78%)
      { a: 1.13, rOff: 0.82, yOff: 0.48, sc: 0.68 }, // Center warm garden uplight near plaques (sx ~ 57%)
      { a: 1.24, rOff: 0.78, yOff: 0.52, sc: 0.56 }  // Left-center warm understory bounce (sx ~ 38%)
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

    group.add(canopyGrp);
  }

  // ==========================================================================
  // 6. OLIVE-BRONZE TREETOP ADVENTURE STRUCTURAL POLES, SUSPENDED OCTAGONAL
  //    PLATFORMS, ROPE-STEP OBSTACLE BRIDGE & GLOWING GREEN 'TREETOP ADVENTURE' SIGN!
  //    All poles/platforms strictly <= y = 13.0m (well below 2F Rainbow Bridge at y = 18.0m!)
  // ==========================================================================
  {
    const ttGrp = new THREE.Group();
    ttGrp.name = 'POV23_TreetopAdventureHero';

    // Helper: weathered olive-bronze pole + suspended octagonal climbing platform w/ 4 knee-braces + safety ring
    function addTreetopHeroPole({ x, z, poleR = 0.17, topY = 12.6, platY = 8.10, platR = 0.92 }) {
      const pg = new THREE.Group();
      const baseY = GF_Y - 0.50;
      const poleH = topY - baseY;

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(poleR * 0.94, poleR, poleH, 14), oliveBronzeMat);
      shaft.position.set(x, baseY + poleH * 0.5, z);
      pg.add(shaft);

      // Structural clamped steel collar rings above & below platform
      for (const cyOff of [-0.62, -0.08, 2.25]) {
        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(poleR * 1.24, poleR * 1.24, 0.16, 14),
          oliveDarkMat
        );
        collar.position.set(x, platY + cyOff, z);
        pg.add(collar);
      }

      // Octagonal weathered timber-and-steel suspended platform
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(platR, platR * 0.96, 0.12, 8), ttTimberDeckMat);
      deck.position.set(x, platY, z);
      const steelRim = new THREE.Mesh(new THREE.TorusGeometry(platR, 0.042, 6, 8), oliveBronzeMat);
      steelRim.rotation.set(Math.PI / 2, 0, Math.PI / 8);
      steelRim.position.set(x, platY + 0.04, z);
      pg.add(deck, steelRim);

      // 4 Diagonal steel underside knee-brace struts supporting octagonal platform cleanly from pole collar!
      const braceGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.92, 6);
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

    // Left-Midground Hero Treetop Pole & Octagonal Platform (sx ~ 32%, sy ~ 51%)
    const leftPole = { x: 36.4, z: 7.6, poleR: 0.16, topY: 12.6, platY: GF_Y + 2.15, platR: 0.88 };
    // Right-Midground Hero Treetop Pole & Octagonal Platform (sx ~ 83%, sy ~ 52%)
    const rightPole = { x: 47.2, z: 7.4, poleR: 0.19, topY: 12.8, platY: GF_Y + 2.05, platR: 0.96 };
    addTreetopHeroPole(leftPole);
    addTreetopHeroPole(rightPole);

    // Overhead horizontal olive-bronze Treetop Adventure traverse beams & tension cables
    const addBeamBetween = (ax, ay, az, bx, by, bz, r = 0.068, mat = oliveBronzeMat) => {
      const pA = new THREE.Vector3(ax, ay, az);
      const pB = new THREE.Vector3(bx, by, bz);
      const len = pA.distanceTo(pB);
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
      m.position.set(mid.x, mid.y, mid.z);
      m.lookAt(pB);
      m.rotateX(Math.PI / 2);
      ttGrp.add(m);
    };
    // Left upper horizontal traverse beam spanning from left pole rightward into canopy
    addBeamBetween(leftPole.x - 2.4, GF_Y + 4.35, leftPole.z + 0.8, leftPole.x + 5.8, GF_Y + 4.25, leftPole.z - 2.2, 0.068);
    // Right upper horizontal traverse beam spanning from right pole outward right & inward left
    addBeamBetween(rightPole.x, GF_Y + 4.15, rightPole.z, rightPole.x + 3.2, GF_Y + 4.10, rightPole.z - 1.2, 0.072);
    addBeamBetween(rightPole.x, GF_Y + 4.15, rightPole.z, rightPole.x - 4.8, GF_Y + 4.22, rightPole.z - 2.4, 0.052);
    // Overhead steel belay safety cables
    addBeamBetween(leftPole.x, GF_Y + 3.55, leftPole.z, rightPole.x, GF_Y + 3.45, rightPole.z, 0.015, ttCableMat);
    addBeamBetween(leftPole.x, GF_Y + 2.45, leftPole.z, rightPole.x, GF_Y + 2.35, rightPole.z, 0.013, ttCableMat);

    // Iconic angled V-slat timber obstacle bridge extending left from Right Hero Platform (matching turn_366_05127s.jpg!)
    {
      const bStart = new THREE.Vector3(rightPole.x - 0.88, rightPole.platY + 0.14, rightPole.z - 0.35);
      const bEnd = new THREE.Vector3(rightPole.x - 4.45, rightPole.platY + 0.28, rightPole.z - 2.25);
      addBeamBetween(bStart.x, bStart.y, bStart.z, bEnd.x, bEnd.y, bEnd.z, 0.022, ttCableMat);
      addBeamBetween(bStart.x, bStart.y + 0.72, bStart.z, bEnd.x, bEnd.y + 0.72, bEnd.z, 0.018, ttCableMat);
      const stepGeo = new THREE.BoxGeometry(0.46, 0.06, 0.22);
      const vStrutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.76, 5);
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

    // Glowing Emerald-Green 'TREETOP ADVENTURE' Sign mounted solidly on opposite 1F curved balcony fascia!
    // Projects cleanly to dead-center canopy peek window (sx ~ 45..57%, sy ~ 57..64%)!
    {
      const signAng = -2.06; // opposite NW 1F Rainforest inner rim directly along POV-23 sightline!
      const signX = RF_CX + Math.cos(signAng) * (RF_RX - 0.32); // ~29.74
      const signZ = RF_CZ + Math.sin(signAng) * (RF_RZ - 0.32); // ~-11.02
      const signY = GF_Y + 5.95; // y = 11.95m (seated flush onto opposite 1F balcony parapet!)
      const signYaw = Math.atan2(CAM_X - signX, CAM_Z - signZ);

      const signGrp = new THREE.Group();
      signGrp.position.set(signX, signY, signZ);
      signGrp.rotation.set(0, signYaw, 0);

      // Dark architectural bronze-steel sign fascia cabinet
      const signCabinet = new THREE.Mesh(
        new THREE.BoxGeometry(6.4, 1.32, 0.22),
        [oliveDarkMat, oliveDarkMat, oliveDarkMat, oliveDarkMat, ttSignFaceMat, oliveDarkMat]
      );
      // Slim metallic frame trim top & bottom
      const trimGeo = new THREE.BoxGeometry(6.52, 0.06, 0.28);
      const topTrim = new THREE.Mesh(trimGeo, oliveBronzeMat);
      topTrim.position.set(0, 0.67, 0.02);
      const botTrim = new THREE.Mesh(trimGeo, oliveBronzeMat);
      botTrim.position.set(0, -0.67, 0.02);
      signGrp.add(signCabinet, topTrim, botTrim);
      ttGrp.add(signGrp);

      // Subtle cool sunlit opposite-arcade glass gallery glow tucked right beneath the opposite 1F fascia
      // (creates that authentic bright pale-sky-blue architectural gallery depth behind silhouetted dark tree trunks!)
      const bgGlowMat = new THREE.MeshStandardMaterial({
        color: '#d8ebf8',
        emissive: '#cce4f6',
        emissiveIntensity: 0.68,
        roughness: 0.45
      });
      const bgGalleryPanel = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 3.2), bgGlowMat);
      bgGalleryPanel.position.set(signX - 0.6, GF_Y + 3.25, signZ - 0.65);
      bgGalleryPanel.rotation.set(0, signYaw, 0);
      ttGrp.add(bgGalleryPanel);
    }

    group.add(ttGrp);
  }

  // Ensure castShadow = false on decorative interior fidelity meshes for consistent >= 60 FPS
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = false;
    }
  });

  return { group };
}
