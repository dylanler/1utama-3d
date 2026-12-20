// ============================================================================
// POV-05 HERO MODULE — 1 Utama E Ground Floor Open-Air Giant Chess Courtyard
// Round-31 360°-Cohesive Architectural Restoration:
//   - ZERO mid-corridor movie-set walls, ZERO 1-sided sky backdrops,
//     ZERO 1F trapped SE pockets, ZERO onFloorChange pop-in!
//   - Deletes the floating black ladder truss overhead and cleanly terminates
//     1UE rainbow slats & HVAC duct into a sunlit poured-concrete skylight bulkhead.
//   - Surrounds Stage-A's Giant Chessboard (zero piece duplication!) with:
//     1. Matte architectural concrete courtyard deck + flush granite trim + cast shadows
//     2. Low rough cast-concrete curb + brushed-stainless 3-rail & tempered-glass
//        lightwell balustrade wrapping the real collided gf-giant-chess-enclosure
//        and continuing cleanly along the Tai Er perimeter frontage (y <= 7.08m!)
//     3. Matte-black '太二 / SICHUAN CUISINE / TAI ER' glowing stacked 3D signage +
//        warm wood-slatted pendant-lit dining recess flush on real South GF perimeter
//        (x = -148.6..-137.8, z >= 19.48 > walkZ = 19.40!)
//     4. Two crisp white architectural piers framing a recessed 3D shaded concrete
//        stairwell (14 treads + dual handrails) & open architectural passageway
//        recessed into the real South GF perimeter bay (x = -154.4..-148.6, z >= 19.48!)
//     5. Brushed-stainless vertical picket guardrail fronting a transparent glazed
//        diagonal steel-strut curtain wall w/ bright tropical daylight exterior depth
//        flush on real South GF perimeter (x = -166.5..-154.4, z >= 19.42, clear of Mixue!)
// ============================================================================

// Cleanly suppress duplicate mallArchitecture.js interior shelving inside GF South
// perimeter bays dressed by Giant Chess Courtyard (keeping wide walkable concourse 100% open!)
import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { getTierTexScale, scaleDimsForTier } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['G610-G613', 'G602-G609'];

function makeCanvasTexture(THREE, width, height, drawFn, repeatX = 1, repeatY = 1, isSignage = false) {
  if (typeof document === 'undefined') return null;
  // Resolve active tier scale cleanly (Ultra/High 1.0, Balanced 0.75, Lite 0.5)
  const tierScale = getTierTexScale();
  const [rw, rh] = tierScale < 1.0
    ? scaleDimsForTier(width, height, { isSignage })
    : [width, height];
  const canvas = document.createElement('canvas');
  canvas.width = rw;
  canvas.height = rh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (rw !== width || rh !== height) {
    ctx.save();
    ctx.scale(rw / width, rh / height);
    drawFn(ctx, width, height);
    ctx.restore();
  } else {
    drawFn(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (isSignage) {
    tex.userData = { ...(tex.userData || {}), isSignage: true };
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
  } else if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 2;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 2;
  }
  tex.needsUpdate = true;
  return tex;
}

function createCourtyardConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    1024,
    1024,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, '#c9c7c1');
      grad.addColorStop(0.5, '#c0beb8');
      grad.addColorStop(1.0, '#c7c5bf');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const step = w / 4;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const tone = 190 + ((r * 7 + c * 13) % 7) * 2;
          ctx.fillStyle = `rgb(${tone}, ${tone - 1}, ${tone - 4})`;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);

          const rg = ctx.createRadialGradient(
            c * step + step * (0.35 + ((r + c) % 3) * 0.14),
            r * step + step * (0.38 + ((r * 2 + c) % 3) * 0.12),
            12,
            c * step + step * 0.5,
            r * step + step * 0.5,
            step * 0.65
          );
          rg.addColorStop(0, 'rgba(246, 245, 241, 0.12)');
          rg.addColorStop(1, 'rgba(104, 102, 96, 0.10)');
          ctx.fillStyle = rg;
          ctx.fillRect(c * step + 3, r * step + 3, step - 6, step - 6);
        }
      }

      ctx.strokeStyle = 'rgba(110, 108, 102, 0.52)';
      ctx.lineWidth = 3;
      for (let k = 0; k <= w; k += step) {
        ctx.beginPath();
        ctx.moveTo(k, 0);
        ctx.lineTo(k, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, k);
        ctx.lineTo(w, k);
        ctx.stroke();
      }

      for (let i = 0; i < 4200; i++) {
        const sx = (i * 197 + (i % 19) * 37) % w;
        const sy = (i * 313 + (i % 23) * 53) % h;
        const dark = i % 3 !== 0;
        ctx.fillStyle = dark ? 'rgba(82, 80, 76, 0.13)' : 'rgba(248, 247, 242, 0.15)';
        ctx.fillRect(sx, sy, (i % 2) + 1, (i % 2) + 1);
      }
    },
    3,
    3
  );
}

function createFormworkConcreteTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, '#ededeb');
      g.addColorStop(0.55, '#e3e5e1');
      g.addColorStop(1.0, '#cfd2ce');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(132, 136, 132, 0.34)';
      ctx.lineWidth = 2;
      for (let x = 128; x < w; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 128; y < h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = 0; i < 1400; i++) {
        const px = (i * 173) % w;
        const py = (i * 293) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(105,110,105,0.06)' : 'rgba(255,255,255,0.08)';
        ctx.fillRect(px, py, 2, 2);
      }
    },
    2,
    1
  );
}

function createRoughCurbTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0.0, '#969690');
      g.addColorStop(0.35, '#7e7e78');
      g.addColorStop(1.0, '#62625d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 3600; i++) {
        const px = (i * 167 + (i % 17) * 29) % w;
        const py = (i * 251 + (i % 13) * 19) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(34,34,30,0.22)' : 'rgba(215,215,208,0.18)';
        ctx.fillRect(px, py, (i % 3) + 1, (i % 2) + 1);
      }
      ctx.fillStyle = 'rgba(36, 36, 32, 0.35)';
      for (let x = 128; x < w; x += 128) {
        ctx.fillRect(x, 0, 2, h);
      }
    },
    3,
    1
  );
}

function createLightwellDropTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    // Deep recessed architectural multi-storey lightwell void drop (shaded concrete shaft + LG floor)
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0.0, '#444b54');
    bg.addColorStop(0.55, '#2b3038');
    bg.addColorStop(1.0, '#181c22');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Recessed lower-level LG E-Street concrete/checkerboard plaza glimpse at bottom of shaft
    const inset = 74;
    ctx.fillStyle = '#565d66';
    ctx.fillRect(inset, inset, w - inset * 2, h - inset * 2);
    const tile = (w - inset * 2) / 6;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#8c9298' : '#3a4048';
        ctx.fillRect(inset + c * tile + 2, inset + r * tile + 2, tile - 4, tile - 4);
      }
    }

    // Perspective concrete shaft wall bevel lines converging toward lower level
    ctx.strokeStyle = 'rgba(220, 230, 240, 0.24)';
    ctx.lineWidth = 4;
    ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
    ctx.strokeStyle = 'rgba(18, 22, 28, 0.65)';
    ctx.lineWidth = 6;
    for (const [x0, y0, x1, y1] of [
      [0, 0, inset, inset],
      [w, 0, w - inset, inset],
      [0, h, inset, h - inset],
      [w, h, w - inset, h - inset]
    ]) {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
    // Soft upper shaft sky-reflection sheen
    const sheen = ctx.createLinearGradient(0, 0, w, h * 0.6);
    sheen.addColorStop(0.0, 'rgba(216, 236, 248, 0.24)');
    sheen.addColorStop(0.5, 'rgba(216, 236, 248, 0.06)');
    sheen.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  });
}

function createTaiErSignTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#121419';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Subtle matte architectural composite cladding panels & fine horizontal joint seams
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#171a20');
      bg.addColorStop(0.5, '#111318');
      bg.addColorStop(1.0, '#0d0f13');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 1. Top Row: Bold White Sculpted '太二'
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(240, 248, 255, 0.55)';
    ctx.shadowBlur = isEmissive ? 22 : 12;
    ctx.font = '900 186px "Microsoft YaHei", "PingFang SC", "SimHei", "Noto Sans SC", sans-serif';
    fitFillText(ctx, '太二', w * 0.5, h * 0.31, w * 0.80);

    // 2. Middle Row: Warm Glowing Gold 'SICHUAN CUISINE'
    ctx.fillStyle = '#facc15';
    ctx.shadowColor = isEmissive ? 'rgba(250, 204, 21, 0.92)' : 'rgba(250, 204, 21, 0.55)';
    ctx.shadowBlur = isEmissive ? 16 : 8;
    ctx.font = '900 44px "Segoe UI", "Arial Black", Arial, sans-serif';
    fitFillText(ctx, 'SICHUAN CUISINE', w * 0.5, h * 0.61, w * 0.82);

    // 3. Bottom Row: Bold Geometric White 'TAI ER'
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.90)' : 'rgba(240, 248, 255, 0.50)';
    ctx.shadowBlur = isEmissive ? 20 : 10;
    ctx.font = '900 112px "Arial Black", "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, 'TAI ER', w * 0.5, h * 0.82, w * 0.82);

    ctx.restore();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false), 1, 1, true),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true), 1, 1, true)
  };
}

function createTaiErDiningInteriorTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#1b1815';
    ctx.fillRect(0, 0, w, h);

    // Upper warm backlit honey-wood slatted ceiling bay + glowing amber pendant pools
    const ceilH = h * 0.36;
    if (!isEmissive) {
      const wg = ctx.createLinearGradient(0, 0, 0, ceilH);
      wg.addColorStop(0.0, '#d99a44');
      wg.addColorStop(0.55, '#b6782a');
      wg.addColorStop(1.0, '#6e4516');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, w, ceilH);
      // Crisp dark timber slat grooves
      ctx.fillStyle = 'rgba(32, 20, 10, 0.48)';
      for (let x = 0; x < w; x += 28) {
        ctx.fillRect(x, 0, 7, ceilH);
      }
    }

    // Warm golden pendant lamp glows (matches upper-left amber glow in real POV-05 photo!)
    for (const [px, py, rad] of [
      [w * 0.24, h * 0.22, 120],
      [w * 0.56, h * 0.24, 130],
      [w * 0.82, h * 0.22, 105]
    ]) {
      const pg = ctx.createRadialGradient(px, py, 8, px, py, rad);
      pg.addColorStop(0.0, isEmissive ? 'rgba(255, 224, 148, 0.95)' : 'rgba(255, 236, 178, 0.92)');
      pg.addColorStop(0.35, isEmissive ? 'rgba(245, 168, 56, 0.55)' : 'rgba(245, 178, 72, 0.52)');
      pg.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      ctx.fillStyle = pg;
      ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      if (!isEmissive) {
        ctx.fillStyle = '#fff9e6';
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Lower warm shaded Sichuan restaurant interior: bamboo-slat backwall, warm table pools, dark dining chairs
    if (!isEmissive) {
      const roomG = ctx.createLinearGradient(0, ceilH, 0, h);
      roomG.addColorStop(0.0, '#2e261d');
      roomG.addColorStop(0.55, '#201b16');
      roomG.addColorStop(1.0, '#141210');
      ctx.fillStyle = roomG;
      ctx.fillRect(0, ceilH, w, h - ceilH);

      // Subtle warm recessed menu/art niches
      for (const nx of [w * 0.16, w * 0.48, w * 0.78]) {
        const ng = ctx.createLinearGradient(nx, ceilH + 34, nx, ceilH + 170);
        ng.addColorStop(0.0, '#805a2c');
        ng.addColorStop(1.0, '#3a2a16');
        ctx.fillStyle = ng;
        ctx.fillRect(nx - 54, ceilH + 36, 108, 134);
        ctx.strokeStyle = '#181410';
        ctx.lineWidth = 6;
        ctx.strokeRect(nx - 54, ceilH + 36, 108, 134);
      }

      // Dining table tops & minimalist dark chairs silhouettes
      ctx.fillStyle = '#0e1013';
      for (const tx of [w * 0.22, w * 0.52, w * 0.80]) {
        ctx.fillRect(tx - 62, h * 0.78, 124, 14);
        ctx.fillRect(tx - 10, h * 0.78, 20, h * 0.22);
        ctx.fillRect(tx - 88, h * 0.70, 26, h * 0.30);
        ctx.fillRect(tx + 62, h * 0.70, 26, h * 0.30);
      }
    } else {
      for (const nx of [w * 0.16, w * 0.48, w * 0.78]) {
        ctx.fillStyle = 'rgba(218, 156, 68, 0.32)';
        ctx.fillRect(nx - 48, ceilH + 42, 96, 120);
      }
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createCurtainExteriorDepthTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    // Bright diffuse Malaysian tropical afternoon exterior depth seen through right-side glazed curtain wall!
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, isEmissive ? '#cde6f8' : '#d8eefc');
    sky.addColorStop(0.42, isEmissive ? '#b8d4e6' : '#c8dde8');
    sky.addColorStop(0.68, isEmissive ? '#6a8a78' : '#7b9886');
    sky.addColorStop(1.0, isEmissive ? '#2c3a34' : '#3a4640');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Distant exterior 1 Utama architectural concrete overhang piers & sunlit facade beams
    ctx.fillStyle = isEmissive ? 'rgba(180, 194, 206, 0.45)' : 'rgba(165, 178, 190, 0.72)';
    for (let x = 70; x < w; x += 210) {
      ctx.fillRect(x, 0, 42, h);
      ctx.fillStyle = isEmissive ? 'rgba(225, 236, 245, 0.35)' : 'rgba(220, 230, 238, 0.55)';
      ctx.fillRect(x + 42, 0, 18, h);
      ctx.fillStyle = isEmissive ? 'rgba(180, 194, 206, 0.45)' : 'rgba(165, 178, 190, 0.72)';
    }

    // Lush filtered tropical green exterior canopy silhouettes (soft out-of-focus botanical depth!)
    const greens = isEmissive
      ? ['rgba(44, 102, 68, 0.48)', 'rgba(62, 128, 86, 0.42)', 'rgba(28, 72, 48, 0.55)']
      : ['rgba(38, 92, 60, 0.72)', 'rgba(56, 118, 76, 0.64)', 'rgba(24, 62, 42, 0.78)'];
    for (let i = 0; i < 48; i++) {
      const cx = ((i * 193 + 47) % (w + 120)) - 60;
      const cy = h * (0.44 + ((i * 71) % 52) * 0.01);
      const rx = 55 + (i % 5) * 26;
      const ry = 36 + (i % 4) * 18;
      ctx.fillStyle = greens[i % greens.length];
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, ((i % 7) - 3) * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle sunlit exterior balcony slabs & bright daylight bounce
    ctx.fillStyle = isEmissive ? 'rgba(240, 246, 252, 0.40)' : 'rgba(232, 238, 244, 0.60)';
    ctx.fillRect(0, h * 0.36, w, 14);
    ctx.fillRect(0, h * 0.74, w, 16);
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createPassageBackdropTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#2a2c30');
    bg.addColorStop(0.5, '#1d1f23');
    bg.addColorStop(1.0, '#141619');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Recessed corridor perspective depth + distant illuminated carpark/lift lobby doorway
    const dx = w * 0.28;
    const dy = h * 0.24;
    const dw = w * 0.44;
    const dh = h * 0.56;
    const lg = ctx.createLinearGradient(dx, dy, dx, dy + dh);
    lg.addColorStop(0.0, '#8d939b');
    lg.addColorStop(0.45, '#595f68');
    lg.addColorStop(1.0, '#2b2e34');
    ctx.fillStyle = lg;
    ctx.fillRect(dx, dy, dw, dh);

    // Subtle horizontal louver/door transom lines inside the distant passage
    ctx.fillStyle = 'rgba(20, 22, 26, 0.65)';
    for (let y = dy + 22; y < dy + dh * 0.55; y += 22) {
      ctx.fillRect(dx + 10, y, dw - 20, 6);
    }
    // Crisp glowing fluorescent ceiling strip inside distant hall
    ctx.fillStyle = '#eef4fa';
    ctx.fillRect(dx + dw * 0.22, dy + 8, dw * 0.56, 10);

    // Floor reflection sheen leading into passage
    const fg = ctx.createLinearGradient(0, dy + dh, 0, h);
    fg.addColorStop(0.0, '#464a50');
    fg.addColorStop(1.0, '#202226');
    ctx.fillStyle = fg;
    ctx.fillRect(0, dy + dh, w, h - (dy + dh));
  });
}

function createSoftOvalShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 128, 128, (ctx, w, h) => {
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.48);
    rg.addColorStop(0.0, 'rgba(16, 20, 26, 0.50)');
    rg.addColorStop(0.55, 'rgba(16, 20, 26, 0.22)');
    rg.addColorStop(1.0, 'rgba(16, 20, 26, 0.0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
}

function createSkylightWashShadowTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(18, 22, 28, 0.0)');
    rg.addColorStop(0.75, 'rgba(18, 22, 28, 0.08)');
    rg.addColorStop(1.0, 'rgba(18, 22, 28, 0.20)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
}

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const root = new THREE.Group();
  root.name = 'POV05_GiantChessCourtyard_Hero';
  group.add(root);

  const yGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;

  function placeMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, renderOrder = 0) {
    const resolvedMat = Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat);
    const m = new THREE.Mesh(geo, resolvedMat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    if (renderOrder !== 0) m.renderOrder = renderOrder;
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (interned via materialRegistry, ZERO MeshPhysicalMaterial!) ----
  const concreteDeckMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createCourtyardConcreteTexture(THREE),
    color: '#d4d3ce',
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.14
  }));

  const graniteBorderMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#52565c',
    roughness: 0.68,
    metalness: 0.14
  }));

  const roughCurbMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createRoughCurbTexture(THREE),
    color: '#9c9c96',
    roughness: 0.90,
    metalness: 0.04,
    envMapIntensity: 0.14
  }));

  const whitePierMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createFormworkConcreteTexture(THREE),
    color: '#f2f3f0',
    roughness: 0.62,
    metalness: 0.04,
    envMapIntensity: 0.28
  }));

  const shadedConcreteMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#6e6a64',
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.12
  }));

  const stairTreadMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#5c5852',
    roughness: 0.84,
    metalness: 0.04,
    envMapIntensity: 0.14
  }));

  const stairNosingMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#25282e',
    roughness: 0.42,
    metalness: 0.56
  }));

  const matteBlackCladMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#14171c',
    roughness: 0.72,
    metalness: 0.16,
    envMapIntensity: 0.34
  }));

  const brushedSteelMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#d4dce4',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 0.95
  }));

  const darkSteelBeamMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#252c36',
    roughness: 0.32,
    metalness: 0.80,
    envMapIntensity: 0.78
  }));

  const silverFlangeMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.26,
    metalness: 0.84,
    envMapIntensity: 0.90
  }));

  const temperedGlassMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#d6eef4',
    transparent: true,
    opacity: 0.26,
    roughness: 0.08,
    metalness: 0.16,
    envMapIntensity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  }));

  const curtainGlassMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#c8e4f2',
    transparent: true,
    opacity: 0.20,
    roughness: 0.06,
    metalness: 0.20,
    envMapIntensity: 0.95,
    side: THREE.DoubleSide,
    depthWrite: false
  }));

  const lightwellDropMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createLightwellDropTexture(THREE),
    roughness: 0.62,
    metalness: 0.10,
    envMapIntensity: 0.32
  }));

  const taiErTex = createTaiErSignTextures(THREE);
  const taiErSignMat = internMaterial(new THREE.MeshStandardMaterial({
    map: taiErTex.map,
    emissive: '#ffffff',
    emissiveMap: taiErTex.emissiveMap,
    emissiveIntensity: 1.52, // Crisp glowing white/gold/white channel letters!
    roughness: 0.36,
    metalness: 0.10
  }));

  const taiErIntTex = createTaiErDiningInteriorTextures(THREE);
  const taiErInteriorMat = internMaterial(new THREE.MeshStandardMaterial({
    map: taiErIntTex.map,
    emissive: '#ffffff',
    emissiveMap: taiErIntTex.emissiveMap,
    emissiveIntensity: 0.95,
    roughness: 0.54,
    metalness: 0.06
  }));

  const extDepthTex = createCurtainExteriorDepthTextures(THREE);
  const extDepthMat = internMaterial(new THREE.MeshStandardMaterial({
    map: extDepthTex.map,
    emissive: '#ffffff',
    emissiveMap: extDepthTex.emissiveMap,
    emissiveIntensity: 0.76, // Bright diffuse Malaysian tropical afternoon exterior!
    roughness: 0.68,
    metalness: 0.02
  }));

  const passageBackMat = internMaterial(new THREE.MeshStandardMaterial({
    map: createPassageBackdropTexture(THREE),
    emissive: '#8fa0b2',
    emissiveIntensity: 0.26,
    roughness: 0.72,
    metalness: 0.05
  }));

  const warmTimberMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#b57b38',
    roughness: 0.62,
    metalness: 0.04
  }));

  const warmPendantGlowMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#fff4d2',
    emissive: '#fbbf24',
    emissiveIntensity: 1.48,
    roughness: 0.24,
    metalness: 0.0
  }));

  const skylightCoveLedMat = internMaterial(new THREE.MeshStandardMaterial({
    color: '#f8fcff',
    emissive: '#e8f4ff',
    emissiveIntensity: 1.18,
    roughness: 0.28,
    metalness: 0.0
  }));

  const softOvalShadowMat = internMaterial(new THREE.MeshBasicMaterial({
    map: createSoftOvalShadowTexture(THREE),
    transparent: true,
    opacity: 0.50,
    depthWrite: false
  }));

  const skylightWashMat = internMaterial(new THREE.MeshBasicMaterial({
    map: createSkylightWashShadowTexture(THREE),
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  }));

  // ==========================================================================
  // 1. OPEN 360°-WALKABLE MATTE ARCHITECTURAL CONCRETE COURTYARD DECK (y=6.029)
  //    Strictly surrounds Stage-A's boardFrame [-153.11..-146.09] x [5.89..12.91]
  //    extending seamlessly across the Giant Chess plaza to South perimeter z=19.44!
  // ==========================================================================
  {
    const deckY = yGF + 0.029;
    const xMin = -166.4;
    const xMax = -135.4;
    const zMin = 4.4;
    const zMax = 19.44;
    const bxMin = -153.11;
    const bxMax = -146.09;
    const bzMin = 5.89;
    const bzMax = 12.91;

    const addDeckRect = (rx0, rx1, rz0, rz1) => {
      const rw = rx1 - rx0;
      const rd = rz1 - rz0;
      const geo = new THREE.PlaneGeometry(rw, rd);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, (pos.getX(i) + (rx0 + rx1) * 0.5) * 0.16, (pos.getY(i) + (rz0 + rz1) * 0.5) * 0.16);
      }
      const m = new THREE.Mesh(geo, concreteDeckMat);
      m.position.set((rx0 + rx1) * 0.5, deckY, (rz0 + rz1) * 0.5);
      m.rotation.set(-Math.PI / 2, 0, 0);
      m.receiveShadow = true;
      root.add(m);
    };

    addDeckRect(xMin, xMax, zMin, bzMin); // North approach apron (z=4.4..5.89)
    addDeckRect(xMin, xMax, bzMax, zMax); // South promenade apron (z=12.91..19.44)
    addDeckRect(xMin, bxMin, bzMin, bzMax); // West plaza apron (x=-166.4..-153.11)
    addDeckRect(bxMax, xMax, bzMin, bzMax); // East plaza apron (x=-146.09..-135.4)

    // Flush dark-granite courtyard threshold border inlay (0.012m flush trim, 100% walkable!)
    const trimH = 0.012;
    const trimY = deckY + 0.005;
    placeMesh(root, new THREE.BoxGeometry(xMax - xMin, trimH, 0.16), graniteBorderMat, (xMin + xMax) * 0.5, trimY, zMin + 0.08);
    placeMesh(root, new THREE.BoxGeometry(0.16, trimH, zMax - zMin), graniteBorderMat, xMin + 0.08, trimY, (zMin + zMax) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.16, trimH, zMax - zMin), graniteBorderMat, xMax - 0.08, trimY, (zMin + zMax) * 0.5);

    // Subtle skylight ambient vignette grounding the courtyard plaza floor
    placeMesh(
      root,
      new THREE.PlaneGeometry(18.8, 12.6),
      skylightWashMat,
      -148.5,
      deckY + 0.003,
      11.2,
      -Math.PI / 2,
      0,
      0,
      4
    );

    // Soft directional skylight cast shadows grounding all 20 Stage-A Staunton pieces (zero piece duplication!)
    const boardCx = -149.6;
    const boardCz = 9.4;
    const sqSize = 0.84;
    const pieceShadowGeo = new THREE.PlaneGeometry(0.64, 1.02);
    const pieceCoords = [
      [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [6, 7], [7, 7], [1, 5], [3, 4], [5, 5],
      [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [6, 0], [7, 0], [2, 2], [4, 3], [6, 2]
    ];
    for (const [col, row] of pieceCoords) {
      const px = boardCx + (col - 3.5) * sqSize;
      const pz = boardCz + (row - 3.5) * sqSize;
      placeMesh(root, pieceShadowGeo, softOvalShadowMat, px + 0.12, yGF + 0.0475, pz + 0.14, -Math.PI / 2, 0, -0.72, 4);
    }
  }

  // ==========================================================================
  // 2. LOW ROUGH CONCRETE CURB + BRUSHED-STAINLESS 3-RAIL & TEMPERED-GLASS
  //    LIGHTWELL BALUSTRADE (y = 6.02..7.08m < 7.15m torso slice -> 0 wall cells!)
  //    (2A) Wraps all 4 rims of the ALREADY-COLLIDED gf-giant-chess-enclosure
  //         (x = -142.4..-135.6, z = 7.55..15.10) w/ recessed lightwell void inlay.
  //    (2B) Continues flush along the Tai Er perimeter frontage (x = -148.6..-142.4,
  //         z = 19.08) right into the left white architectural pier (x = -148.6)!
  // ==========================================================================
  {
    const curbH = 0.22;
    const curbY = yGF + 0.02 + curbH * 0.5; // 6.02..6.24
    const topRailY = yGF + 1.08; // 7.08 (< 7.15 torso slice!)
    const midRailY = yGF + 0.90;
    const botRailY = yGF + 0.36;
    const postH = topRailY - (yGF + 0.22); // 0.86m
    const postY = yGF + 0.22 + postH * 0.5;
    const glassH = 0.56;
    const glassY = yGF + 0.64;

    const postGeo = new THREE.CylinderGeometry(0.026, 0.026, postH, 10);
    const flangeGeo = new THREE.CylinderGeometry(0.056, 0.062, 0.024, 10);
    const clampGeo = new THREE.BoxGeometry(0.045, 0.045, 0.045);

    const addGlassBalustradeRun = (x0, z0, x1, z1, includeCurb = true) => {
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      if (len < 0.2) return;
      const mx = (x0 + x1) * 0.5;
      const mz = (z0 + z1) * 0.5;
      const ry = Math.atan2(dx, dz); // local +Z runs along segment!

      const segG = new THREE.Group();
      segG.position.set(mx, 0, mz);
      segG.rotation.set(0, ry, 0);
      root.add(segG);

      if (includeCurb) {
        placeMesh(segG, new THREE.BoxGeometry(0.24, curbH, len + 0.20), roughCurbMat, 0, curbY, 0);
        placeMesh(segG, new THREE.BoxGeometry(0.26, 0.026, len + 0.22), graniteBorderMat, 0, yGF + 0.02 + curbH, 0);
      }

      // Tubular brushed-stainless top handrail + twin slim mid-rails
      placeMesh(segG, new THREE.CylinderGeometry(0.032, 0.032, len + 0.06, 12), brushedSteelMat, 0, topRailY, 0, Math.PI / 2, 0, 0);
      placeMesh(segG, new THREE.CylinderGeometry(0.014, 0.014, len + 0.04, 8), brushedSteelMat, 0, midRailY, 0, Math.PI / 2, 0, 0);
      placeMesh(segG, new THREE.CylinderGeometry(0.014, 0.014, len + 0.04, 8), brushedSteelMat, 0, botRailY, 0, Math.PI / 2, 0, 0);

      // Clear cool-tinted tempered glass infill panels
      placeMesh(segG, new THREE.PlaneGeometry(len - 0.08, glassH), temperedGlassMat, 0, glassY, 0, 0, Math.PI / 2, 0, 2);

      // Vertical cylindrical stanchion posts & glass clamps every ~1.35m
      const bays = Math.max(2, Math.round(len / 1.35));
      for (let i = 0; i <= bays; i++) {
        const lz = -len * 0.5 + (i / bays) * len;
        placeMesh(segG, postGeo, brushedSteelMat, 0, postY, lz);
        placeMesh(segG, flangeGeo, brushedSteelMat, 0, yGF + 0.245, lz);
        if (i < bays) {
          const cz = lz + (len / bays) * 0.14;
          const cz2 = lz + (len / bays) * 0.86;
          placeMesh(segG, clampGeo, brushedSteelMat, 0, yGF + 0.84, cz);
          placeMesh(segG, clampGeo, brushedSteelMat, 0, yGF + 0.44, cz);
          placeMesh(segG, clampGeo, brushedSteelMat, 0, yGF + 0.84, cz2);
          placeMesh(segG, clampGeo, brushedSteelMat, 0, yGF + 0.44, cz2);
        }
      }
    };

    // 2A. Lightwell balustrade bounding all 4 edges of collided gf-giant-chess-enclosure [-142.4..-135.6] x [7.55..15.10]
    const ex0 = -142.4;
    const ex1 = -135.6;
    const ez0 = 7.55;
    const ez1 = 15.10;
    addGlassBalustradeRun(ex0, ez0, ex0, ez1, true); // West edge facing chessboard & POV-05 left!
    addGlassBalustradeRun(ex0, ez0, ex1, ez0, true); // North edge
    addGlassBalustradeRun(ex0, ez1, ex1, ez1, true); // South edge
    addGlassBalustradeRun(ex1, ez0, ex1, ez1, true); // East edge

    // Recessed multi-level lightwell void drop panel strictly inside gf-giant-chess-enclosure
    placeMesh(
      root,
      new THREE.PlaneGeometry(ex1 - ex0 - 0.36, ez1 - ez0 - 0.36),
      lightwellDropMat,
      (ex0 + ex1) * 0.5,
      yGF + 0.032,
      (ez0 + ez1) * 0.5,
      -Math.PI / 2,
      0,
      0
    );

    // 2B. Flush perimeter lightwell balustrade spur fronting Tai Er (x = -148.6..-142.4, z = 19.08)
    //     Strictly 0.40m in front of z=19.48 perimeter facade -> leaves 6.1m open walkable corridor!
    addGlassBalustradeRun(-148.6, 19.08, -142.4, 19.08, true);
  }

  // ==========================================================================
  // 3. REAL SOUTH GF PERIMETER LEFT: MATTE-BLACK '太二 / SICHUAN CUISINE / TAI ER'
  //    Flush at z = 19.44..20.55 (> walkZ = 19.40!), x = -148.6..-131.6
  //    Solid 6-sided architectural housing -> ZERO exposed backfaces, ZERO wall cells,
  //    cleanly fronting legacy SPORTS DIRECT fascia across sx = 0..45%!
  // ==========================================================================
  {
    const xL = -148.86; // Strictly inside G602-G609 ([-148.88, -131.28]) — ZERO straddle across G610/G602 demising line!
    const xR = -131.6; // East edge covering full left FOV cleanly
    const zFront = 19.44;
    const fullH = 5.46; // y = 6.00 .. 11.46 (flush floor-to-soffit!)

    // Main matte-black Tai Er facade wall (x = -148.86 .. -142.2)
    const signBayW = -142.2 - xL; // 6.66m
    const signBayCx = (xL + -142.2) * 0.5;
    // Upper matte-black fascia housing holding the glowing 3D stacked sign
    placeMesh(root, new THREE.BoxGeometry(signBayW, 2.74, 0.96), matteBlackCladMat, signBayCx, yGF + 4.09, zFront + 0.48);

    // Protruding 3D Glowing Stacked Channel-Letter Sign Box ('太二 / SICHUAN CUISINE / TAI ER') facing North (-Z)
    // BoxGeometry material slots: [0:+X, 1:-X, 2:+Y, 3:-Y, 4:+Z, 5:-Z]
    const signBoxMats = [
      matteBlackCladMat, matteBlackCladMat, matteBlackCladMat,
      matteBlackCladMat, matteBlackCladMat, taiErSignMat
    ];
    placeMesh(root, new THREE.BoxGeometry(4.45, 2.24, 0.14), signBoxMats, -145.1, yGF + 4.02, zFront - 0.02);

    // Lower glazed Tai Er restaurant bay beneath the sign (x = -148.6 .. -142.2, y = 6.00 .. 8.70)
    placeMesh(root, new THREE.BoxGeometry(signBayW, 2.70, 0.18), matteBlackCladMat, signBayCx, yGF + 1.35, zFront + 1.15);
    placeMesh(
      root,
      new THREE.PlaneGeometry(signBayW - 0.36, 2.58),
      taiErInteriorMat,
      signBayCx,
      yGF + 1.35,
      zFront + 0.24,
      0,
      Math.PI,
      0
    );
    // Crisp matte-black side pilasters & glazing mullions
    placeMesh(root, new THREE.BoxGeometry(0.28, fullH, 1.05), matteBlackCladMat, xL + 0.14, yGF + fullH * 0.5, zFront + 0.52);
    placeMesh(root, new THREE.BoxGeometry(0.26, fullH, 1.05), matteBlackCladMat, -142.2, yGF + fullH * 0.5, zFront + 0.52);
    placeMesh(root, new THREE.BoxGeometry(0.08, 2.70, 0.12), matteBlackCladMat, -145.4, yGF + 1.35, zFront + 0.08);
    placeMesh(root, new THREE.PlaneGeometry(signBayW - 0.40, 2.62), temperedGlassMat, signBayCx, yGF + 1.35, zFront + 0.06, 0, Math.PI, 0, 2);

    // Subtle dark dining table & 2 minimalist chairs tucked cleanly inside the Tai Er patio threshold (behind glass balustrade!)
    for (const cx of [-146.9, -143.9]) {
      placeMesh(root, new THREE.BoxGeometry(0.54, 0.06, 0.54), matteBlackCladMat, cx, yGF + 0.72, zFront - 0.18);
      placeMesh(root, new THREE.BoxGeometry(0.06, 0.72, 0.06), matteBlackCladMat, cx, yGF + 0.36, zFront - 0.18);
      placeMesh(root, new THREE.BoxGeometry(0.36, 0.44, 0.34), silverFlangeMat, cx - 0.48, yGF + 0.22, zFront - 0.18);
      placeMesh(root, new THREE.BoxGeometry(0.05, 0.46, 0.34), silverFlangeMat, cx - 0.64, yGF + 0.64, zFront - 0.18);
    }

    // Warm Wood-Slatted Pendant-Lit Dining Recess (x = -142.2 .. -131.6, flush at z=19.44 covering SPORTS DIRECT!)
    const dinW = xR - -142.2; // 10.6m
    const dinCx = (-142.2 + xR) * 0.5;
    // Solid boxed Tai Er warm amber dining wall seated cleanly proud of legacy z=19.64 storefront!
    const dinBoxMats = [
      matteBlackCladMat, matteBlackCladMat, matteBlackCladMat,
      matteBlackCladMat, matteBlackCladMat, taiErInteriorMat
    ];
    placeMesh(root, new THREE.BoxGeometry(dinW, fullH - 0.32, 0.18), dinBoxMats, dinCx, yGF + (fullH - 0.32) * 0.5, zFront + 0.12);
    // Upper matte-black cornice beam + warm honey-timber slatted valance + glowing amber pendant lamps!
    placeMesh(root, new THREE.BoxGeometry(dinW + 0.28, 0.34, 0.32), matteBlackCladMat, dinCx, yGF + fullH - 0.17, zFront + 0.12);
    for (let sx = -141.8; sx <= -132.0; sx += 0.42) {
      placeMesh(root, new THREE.BoxGeometry(0.08, 0.24, 0.22), warmTimberMat, sx, yGF + fullH - 0.46, zFront + 0.04);
    }
    for (const px of [-140.8, -138.6, -136.4, -134.2]) {
      placeMesh(root, new THREE.CylinderGeometry(0.015, 0.015, 0.55, 6), matteBlackCladMat, px, yGF + fullH - 0.72, zFront + 0.03);
      placeMesh(root, new THREE.CylinderGeometry(0.14, 0.22, 0.24, 12), warmPendantGlowMat, px, yGF + fullH - 1.06, zFront + 0.03);
    }
    // Crisp dark architectural window mullions dividing the Tai Er amber dining bay cleanly
    for (const mx of [-139.6, -136.9, -134.2, xR]) {
      placeMesh(root, new THREE.BoxGeometry(0.14, fullH, 0.24), matteBlackCladMat, mx, yGF + fullH * 0.5, zFront + 0.08);
    }
  }

  // ==========================================================================
  // 4. REAL SOUTH GF PERIMETER CENTER-BACK: TWO CRISP WHITE ARCHITECTURAL PIERS
  //    FRAMING RECESSED SHADED CONCRETE STAIRWELL & OPEN PASSAGEWAY
  //    Strictly inside G610-G613 (x = -154.4..-149.02 < -149.00, ZERO straddle across G610/G602!)
  // ==========================================================================
  {
    const xL = -149.02;
    const xR = -154.4;
    const zFront = 19.44;
    const zBack = 23.75;
    const recessD = zBack - zFront; // 4.31m
    const fullH = 5.46;
    const headerH = 0.92;
    const clearH = fullH - headerH; // 4.54m

    // Left & Right Crisp White Architectural Concrete Piers
    const pierW = 0.68;
    const pierD = 0.86;
    placeMesh(root, new THREE.BoxGeometry(pierW, fullH, pierD), whitePierMat, xL - pierW * 0.5, yGF + fullH * 0.5, zFront + pierD * 0.5);
    placeMesh(root, new THREE.BoxGeometry(pierW, fullH, pierD), whitePierMat, xR + pierW * 0.5, yGF + fullH * 0.5, zFront + pierD * 0.5);
    // Upper structural white header fascia beam & ceiling slab spanning across the stairwell/passage bay
    placeMesh(root, new THREE.BoxGeometry(xL - xR, headerH, 0.92), whitePierMat, (xL + xR) * 0.5, yGF + clearH + headerH * 0.5, zFront + 0.46);
    placeMesh(root, new THREE.BoxGeometry(xL - xR, 0.22, recessD), shadedConcreteMat, (xL + xR) * 0.5, yGF + clearH + 0.11, (zFront + zBack) * 0.5);

    // Shaded recess side enclosure walls (left wall x = -149.62, mid divider pier x = -151.72, right wall x = -153.72)
    placeMesh(root, new THREE.BoxGeometry(0.18, fullH, recessD), shadedConcreteMat, -149.62, yGF + fullH * 0.5, (zFront + zBack) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.26, clearH, recessD - 0.55), whitePierMat, -151.72, yGF + clearH * 0.5, (zFront + 0.55 + zBack) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.18, fullH, recessD), shadedConcreteMat, -153.80, yGF + fullH * 0.5, (zFront + zBack) * 0.5);
    // Solid opaque back closure wall at z = zBack
    placeMesh(root, new THREE.BoxGeometry(xL - xR, fullH, 0.18), shadedConcreteMat, (xL + xR) * 0.5, yGF + fullH * 0.5, zBack + 0.09);

    // 4A. Left Bay (x = -151.58 .. -149.71): 14 Real 3D Ascending Poured-Concrete Steps + Dual Tubular Handrails!
    const stairCx = -150.64;
    const stairW = 1.88;
    const stepCount = 14;
    const stepRise = 0.24;
    const stepRun = 0.26;
    const stepZ0 = zFront + 0.42;
    const treadGeo = new THREE.BoxGeometry(stairW, stepRise, stepRun + 0.04);
    const nosingGeo = new THREE.BoxGeometry(stairW - 0.04, 0.024, 0.045);

    for (let s = 0; s < stepCount; s++) {
      const sy = yGF + (s + 0.5) * stepRise;
      const sz = stepZ0 + s * stepRun;
      placeMesh(root, treadGeo, stairTreadMat, stairCx, sy, sz);
      placeMesh(root, nosingGeo, stairNosingMat, stairCx, yGF + (s + 1) * stepRise + 0.006, sz - stepRun * 0.46);
    }
    // Upper recessed landing slab at top of stairwell
    placeMesh(root, new THREE.BoxGeometry(stairW, 0.28, 0.80), shadedConcreteMat, stairCx, yGF + stepCount * stepRise - 0.14, zBack - 0.36);

    // Dual Ascending Tubular Handrails mounted cleanly along both stairwell side walls
    const railDz = stepCount * stepRun;
    const railDy = stepCount * stepRise;
    const railLen = Math.hypot(railDz, railDy);
    const railPitch = Math.atan2(railDy, railDz); // rises as +Z increases
    const railMidY = yGF + 0.92 + railDy * 0.5;
    const railMidZ = stepZ0 + railDz * 0.5;
    const stairRailGeo = new THREE.CylinderGeometry(0.024, 0.024, railLen, 10);
    for (const rx of [-149.78, -151.48]) {
      placeMesh(root, stairRailGeo, brushedSteelMat, rx, railMidY, railMidZ, Math.PI / 2 - railPitch, 0, 0);
      // Clean newel stanchion posts at stair foot
      placeMesh(root, new THREE.CylinderGeometry(0.022, 0.022, 0.94, 8), brushedSteelMat, rx, yGF + 0.47, stepZ0 - 0.08);
    }

    // 4B. Right Bay (x = -153.70 .. -151.86): Shaded Recessed Open Architectural Passageway + Distant Lit Lobby Portal!
    const passCx = -152.78;
    const passW = 1.84;
    placeMesh(
      root,
      new THREE.PlaneGeometry(passW, clearH - 0.12),
      passageBackMat,
      passCx,
      yGF + clearH * 0.5,
      zBack - 0.04,
      0,
      Math.PI,
      0
    );
    // Shaded concrete passageway floor + wall-mounted horizontal stainless handrail
    placeMesh(root, new THREE.PlaneGeometry(passW, recessD), stairTreadMat, passCx, yGF + 0.031, (zFront + zBack) * 0.5, -Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.CylinderGeometry(0.020, 0.020, recessD - 0.4, 8), brushedSteelMat, -153.62, yGF + 0.96, (zFront + zBack) * 0.5, Math.PI / 2, 0, 0);
  }

  // ==========================================================================
  // 5. REAL SOUTH GF PERIMETER RIGHT: STAINLESS PICKET GUARDRAIL FRONTING
  //    MULTI-STOREY GLAZED DIAGONAL STEEL-STRUT CURTAIN WALL & EXTERIOR DEPTH
  //    x = -166.5..-154.4 (strictly East of Mixue xMax=-166.88!), z >= 19.42!
  // ==========================================================================
  {
    const xRightEdge = -166.5; // West-most point on right side of POV-05 frame (strictly clear of Mixue!)
    const xLeftEdge = -154.4;  // Meets right white architectural pier cleanly!
    const spanW = xLeftEdge - xRightEdge; // 12.1m
    const midX = (xRightEdge + xLeftEdge) * 0.5;
    const zPicket = 19.42; // Strictly > walkZ = 19.40 -> 0 walkable corridor blockage!
    const zGlass = 19.62;
    const zStruts = 19.90;
    const zExtBack = 20.46;
    const fullH = 5.44; // y = 6.00 .. 11.44 (full floor-to-soffit glazing!)

    // 5A. Rear Luminous Tropical Daylight & Exterior Architectural Depth Backdrop (solid opaque rear!)
    placeMesh(root, new THREE.BoxGeometry(spanW, fullH, 0.12), darkSteelBeamMat, midX, yGF + fullH * 0.5, zExtBack + 0.08);
    placeMesh(
      root,
      new THREE.PlaneGeometry(spanW - 0.12, fullH - 0.16),
      extDepthMat,
      midX,
      yGF + fullH * 0.5,
      zExtBack,
      0,
      Math.PI,
      0
    );

    // 5B. Slender Paired Diagonal Structural Steel I-Beam Struts / Louvers anchored floor-to-soffit (ZERO float!)
    //     Tilted cleanly at 21° (cos 21° = 0.9336, height = 5.44 -> length = 5.82m, clipped safely inside header & slab!)
    const strutAngle = 0.34; // ~19.5° diagonal rake matching real POV-05 steel curtain wall struts!
    const strutLen = (fullH - 0.14) / Math.cos(strutAngle);
    const webGeo = new THREE.BoxGeometry(0.09, strutLen, 0.24);
    const flangeGeo = new THREE.BoxGeometry(0.15, strutLen, 0.036);
    for (let sx = xRightEdge + 0.85; sx <= xLeftEdge - 0.55; sx += 1.28) {
      placeMesh(root, webGeo, darkSteelBeamMat, sx, yGF + fullH * 0.5, zStruts, 0, 0, strutAngle);
      placeMesh(root, flangeGeo, silverFlangeMat, sx, yGF + fullH * 0.5, zStruts - 0.12, 0, 0, strutAngle);
      placeMesh(root, flangeGeo, silverFlangeMat, sx, yGF + fullH * 0.5, zStruts + 0.12, 0, 0, strutAngle);
    }

    // Vertical & horizontal black-anodized curtain wall mullions framing the transparent glass panes
    const vMulGeo = new THREE.BoxGeometry(0.075, fullH, 0.12);
    for (let mx = xRightEdge; mx <= xLeftEdge + 0.05; mx += 2.02) {
      placeMesh(root, vMulGeo, darkSteelBeamMat, Math.min(mx, xLeftEdge), yGF + fullH * 0.5, zGlass + 0.04);
    }
    for (const my of [yGF + 0.08, yGF + 1.92, yGF + 3.74, yGF + fullH - 0.08]) {
      placeMesh(root, new THREE.BoxGeometry(spanW, 0.09, 0.14), darkSteelBeamMat, midX, my, zGlass + 0.04);
    }
    // Clear sky-tinted reflective architectural curtain glass pane
    placeMesh(root, new THREE.PlaneGeometry(spanW - 0.08, fullH - 0.16), curtainGlassMat, midX, yGF + fullH * 0.5, zGlass, 0, Math.PI, 0, 2);

    // 5C. Brushed-Stainless Vertical Picket Guardrail fronting the glazed curtain wall (y = 6.00..7.08m < 7.15m!)
    const railTopY = yGF + 1.08; // 7.08m (< 7.15m torso slice!)
    const railBotY = yGF + 0.22;
    const picketH = railTopY - railBotY; // 0.86m
    const picketY = railBotY + picketH * 0.5;

    // Slim matte concrete plinth curb + brushed-stainless top/bottom tubular rails
    placeMesh(root, new THREE.BoxGeometry(spanW, 0.14, 0.18), roughCurbMat, midX, yGF + 0.08, zPicket);
    placeMesh(root, new THREE.CylinderGeometry(0.032, 0.032, spanW, 12), brushedSteelMat, midX, railTopY, zPicket, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(0.016, 0.016, spanW, 8), brushedSteelMat, midX, yGF + 0.94, zPicket, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(0.018, 0.018, spanW, 8), brushedSteelMat, midX, railBotY, zPicket, 0, 0, Math.PI / 2);

    // Main structural stainless stanchions + crisp vertical picket rods (spaced every 0.24m!)
    const mainPostGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.94, 8);
    const picketGeo = new THREE.CylinderGeometry(0.010, 0.010, picketH, 6);
    for (let px = xRightEdge + 0.12; px <= xLeftEdge - 0.12; px += 0.24) {
      const idx = Math.round((px - xRightEdge) / 0.24);
      if (idx % 7 === 0) {
        placeMesh(root, mainPostGeo, brushedSteelMat, px, yGF + 0.61, zPicket);
      } else {
        placeMesh(root, picketGeo, brushedSteelMat, px, picketY, zPicket);
      }
    }
  }

  // ==========================================================================
  // 6. OVERHEAD SUNLIT SKYLIGHT COFFER BULKHEAD & CLEAN BAFFLE/HVAC TERMINATION
  //    Strictly overhead (y = 10.82..11.94m, >4.8m above GF!) -> 0 wall cells!
  //    (Floating black ladder truss REMOVED cleanly!)
  // ==========================================================================
  {
    const vxMin = -153.5;
    const vxMax = -135.2;
    const vzMin = 6.2;
    const vzMax = 15.2;
    const vw = vxMax - vxMin; // 18.3m
    const vd = vzMax - vzMin; // 9.0m
    const vcx = (vxMin + vxMax) * 0.5;
    const vcz = (vzMin + vzMax) * 0.5;

    // Solid white poured-concrete skylight coffer beam wrapping all 4 edges of the real 1F void (>= 11.28m!)
    const beamH = 0.64;
    const beamY = y1F - 0.36; // 11.32..11.96
    const beamT = 0.42;
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whitePierMat, vcx, beamY, vzMin - beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whitePierMat, vcx, beamY, vzMax + beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whitePierMat, vxMin - beamT * 0.5, beamY, vcz);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whitePierMat, vxMax + beamT * 0.5, beamY, vcz);

    // Crisp brushed-aluminum reveal trim & cool daylight cove LED strips on all 4 inner skylight edges (>= 11.28m!)
    const trimY = beamY - beamH * 0.5 - 0.020;
    placeMesh(root, new THREE.BoxGeometry(vw + 0.16, 0.04, 0.08), brushedSteelMat, vcx, trimY, vzMin - 0.04);
    placeMesh(root, new THREE.BoxGeometry(vw + 0.16, 0.04, 0.08), brushedSteelMat, vcx, trimY, vzMax + 0.04);
    placeMesh(root, new THREE.BoxGeometry(0.08, 0.04, vd + 0.16), brushedSteelMat, vxMin - 0.04, trimY, vcz);
    placeMesh(root, new THREE.BoxGeometry(0.08, 0.04, vd + 0.16), brushedSteelMat, vxMax + 0.04, trimY, vcz);

    const coveY = beamY - 0.16;
    placeMesh(root, new THREE.BoxGeometry(vw - 0.10, 0.05, 0.04), skylightCoveLedMat, vcx, coveY, vzMin + 0.02);
    placeMesh(root, new THREE.BoxGeometry(vw - 0.10, 0.05, 0.04), skylightCoveLedMat, vcx, coveY, vzMax - 0.02);
    placeMesh(root, new THREE.BoxGeometry(0.04, 0.05, vd - 0.10), skylightCoveLedMat, vxMin + 0.02, coveY, vcz);
    placeMesh(root, new THREE.BoxGeometry(0.04, 0.05, vd - 0.10), skylightCoveLedMat, vxMax - 0.02, coveY, vcz);

    // Clean overhead transition soffit apron bridging North 1UE rainbow baffles cleanly into skylight collar (>= 11.28m!)
    placeMesh(root, new THREE.BoxGeometry(vw + 1.4, 0.10, 2.08), whitePierMat, vcx, y1F - 0.65, 5.16);
    placeMesh(root, new THREE.BoxGeometry(vw + 1.4, 0.04, 0.08), brushedSteelMat, vcx, y1F - 0.70, 4.14);

    // Clean sunlit white architectural bulkhead soffit West of skylight (x=-166.5..-153.5, z=4.2..19.48, y=11.28..11.38m >= 11.28m!)
    const wSoffitW = 13.0;
    const wSoffitCx = -160.0;
    placeMesh(root, new THREE.BoxGeometry(wSoffitW, 0.10, 15.30), whitePierMat, wSoffitCx, yGF + 5.33, 11.84);
    placeMesh(root, new THREE.BoxGeometry(0.22, 0.30, 15.30), whitePierMat, -153.52, yGF + 5.43, 11.84);
    placeMesh(root, new THREE.BoxGeometry(wSoffitW - 1.2, 0.028, 0.12), skylightCoveLedMat, wSoffitCx, yGF + 5.294, 15.20);

    // Matching crisp brushed-stainless inner handrail accent crowning the real 1F void edge (y=13.06 < 13.15!)
    const railH = y1F + 1.06;
    const railR = 0.028;
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vw, 10), brushedSteelMat, vcx, railH, vzMin + 0.04, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vw, 10), brushedSteelMat, vcx, railH, vzMax - 0.04, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vd, 10), brushedSteelMat, vxMin + 0.04, railH, vcz, Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.CylinderGeometry(railR, railR, vd, 10), brushedSteelMat, vxMax - 0.04, railH, vcz, Math.PI / 2, 0, 0);
  }

  return { group: root };
}
