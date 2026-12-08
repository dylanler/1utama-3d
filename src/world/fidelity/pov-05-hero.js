// ============================================================================
// POV-05 HERO MODULE — 1 Utama E Ground Floor Open-Air Giant Chess Courtyard
// Round-35 100% Real-World Fidelity Upgrade:
//   - ZERO mid-corridor movie-set walls, ZERO 1-sided sky backdrops,
//     ZERO 1F trapped SE pockets, ZERO onFloorChange pop-in!
//   - Surrounds Stage-A's Giant Chessboard (zero piece duplication!) with:
//     1. Matte architectural concrete courtyard deck + flush granite trim + cast shadows
//     2. Low rough cast-concrete curb + brushed-stainless 3-rail & tempered-glass
//        lightwell balustrade wrapping the real collided gf-giant-chess-enclosure
//        and continuing cleanly along the Tai Er perimeter frontage (y <= 7.08m!)
//     3. Matte-black '太二 / SICHUAN CUISINE / TAI ER' glowing stacked 3D signage +
//        warm wood-slatted pendant-lit dining recess flush on real South GF perimeter
//        (G602-G609: x = -148.86..-131.6, z >= 19.44 > walkZ = 19.40!)
//     4. Authentic G610-G613 WILFORD flagship (x = -158.58..-149.02, z >= 19.44):
//        crimson-red portal surround, glowing rainbow LED inner header trim, crisp
//        white 3D channel letters, and glass vitrines showcasing 3D kids' electric supercars!
//     5. Brushed-stainless vertical picket guardrail fronting a full-height
//        black-mullioned glass curtain wall backed outside by crisscross light-grey
//        steel diagrid struts & golden-tan perforated expanded-metal sun-shading screens
//        (x = -166.5..-158.62, z >= 19.42, clear of Mixue!)
//     6. Continuous S-curving wave of narrow multi-color transverse metal slats
//        (red/white/navy/teal/yellow) recessed into a white linear acoustic ceiling
//        running past WILFORD & Tai Er toward Old Wing, framing the open-to-sky
//        Giant Chess skylight coffer bulkhead cleanly.
// ============================================================================

// Cleanly suppress duplicate mallArchitecture.js interior shelving inside GF South
// perimeter bays dressed by Giant Chess Courtyard (keeping wide walkable concourse 100% open!)
import { fitFillText } from '../../graphics/textFit.js';

export const externalShowcaseLots = ['G610-G613', 'G602-G609'];

function makeCanvasTexture(THREE, width, height, drawFn, repeatX = 1, repeatY = 1, isSignage = false) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, width, height);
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

function createPerforatedMetalScreenTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      // Golden-tan anodized expanded-metal sun-shading screen with crisp diamond perforations
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, '#d6b065');
      bg.addColorStop(0.45, '#c49a4c');
      bg.addColorStop(1.0, '#ae8338');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle brushed metallic horizontal louver sheen
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = y % 16 === 0 ? 'rgba(255, 240, 200, 0.12)' : 'rgba(92, 64, 20, 0.12)';
        ctx.fillRect(0, y, w, 4);
      }

      // Staggered diamond expanded-metal perforations punched cleanly via destination-out
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      const cellW = 24;
      const cellH = 16;
      for (let row = 0; row <= Math.ceil(h / cellH); row++) {
        const y = row * cellH;
        const xOff = (row % 2) * (cellW * 0.5);
        for (let col = -1; col <= Math.ceil(w / cellW) + 1; col++) {
          const x = col * cellW + xOff;
          ctx.beginPath();
          ctx.moveTo(x, y - 4.6);
          ctx.lineTo(x + 7.2, y);
          ctx.lineTo(x, y + 4.6);
          ctx.lineTo(x - 7.2, y);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();

      // Panel joint mullions so expanded-metal screen reads as modular architectural cassette bays
      ctx.fillStyle = '#9c7532';
      ctx.fillRect(0, 0, w, 6);
      ctx.fillRect(0, h - 6, w, 6);
      ctx.fillRect(0, 0, 6, h);
      ctx.fillRect(w * 0.5 - 3, 0, 6, h);
      ctx.fillRect(w - 6, 0, 6, h);
    },
    3,
    2
  );
}

function createLinearAcousticCeilingTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#f2f4f7';
      ctx.fillRect(0, 0, w, h);
      // Crisp parallel white linear acoustic ceiling plank seams
      for (let y = 0; y < h; y += 16) {
        ctx.fillStyle = '#e7ebf0';
        ctx.fillRect(0, y, w, 12);
        ctx.fillStyle = 'rgba(130, 140, 152, 0.34)';
        ctx.fillRect(0, y + 12, w, 4);
      }
      // Subtle cross-joint lines
      ctx.strokeStyle = 'rgba(148, 158, 170, 0.22)';
      ctx.lineWidth = 2;
      for (let x = 128; x < w; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    4,
    2
  );
}

function createRainbowLedTexture(THREE) {
  return makeCanvasTexture(
    THREE,
    512,
    64,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0.00, '#ff2a3c');
      grad.addColorStop(0.16, '#ff8811');
      grad.addColorStop(0.32, '#ffe01b');
      grad.addColorStop(0.50, '#1be37a');
      grad.addColorStop(0.66, '#00d2ff');
      grad.addColorStop(0.83, '#4f46e5');
      grad.addColorStop(1.00, '#d946ef');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      // Bright luminous core strip along center
      const core = ctx.createLinearGradient(0, 0, 0, h);
      core.addColorStop(0.0, 'rgba(255,255,255,0.0)');
      core.addColorStop(0.5, 'rgba(255,255,255,0.52)');
      core.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, w, h);
    },
    1,
    1,
    true
  );
}

function createWilfordSignTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#b81420';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Glossy crimson-red architectural fascia gradient with subtle specular highlight
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#d11c2a');
      bg.addColorStop(0.45, '#b61320');
      bg.addColorStop(1.0, '#8f0d18');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle glossy panel seam lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 2;
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Crisp white 3D channel-letter effect: subtle dark extrusion shadow on diffuse
    if (!isEmissive) {
      ctx.fillStyle = 'rgba(60, 6, 12, 0.55)';
      ctx.font = '900 138px "Arial Black", "Segoe UI", Arial, sans-serif';
      fitFillText(ctx, 'WILFORD', w * 0.5 + 5, h * 0.44 + 6, w * 0.72);
    }

    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.65)';
    ctx.shadowBlur = isEmissive ? 20 : 10;
    ctx.font = '900 138px "Arial Black", "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, 'WILFORD', w * 0.5, h * 0.44, w * 0.72);

    // Subtitle: KIDS ELECTRIC SUPERCARS
    ctx.fillStyle = isEmissive ? '#fef08a' : '#fff7d6';
    ctx.shadowColor = isEmissive ? 'rgba(254, 240, 138, 0.85)' : 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = isEmissive ? 10 : 4;
    ctx.font = '800 30px "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, 'KIDS ELECTRIC SUPERCARS  •  G610-G613', w * 0.5, h * 0.80, w * 0.76);
    ctx.restore();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, false), 1, 1, true),
    emissiveMap: makeCanvasTexture(THREE, 1024, 256, (c, w, h) => draw(c, w, h, true), 1, 1, true)
  };
}

function createWilfordInteriorTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#f1f3f6';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Bright modern automotive gallery showroom wall
      const wg = ctx.createLinearGradient(0, 0, 0, h);
      wg.addColorStop(0.0, '#f8fafc');
      wg.addColorStop(0.68, '#e8edf2');
      wg.addColorStop(1.0, '#cfd6df');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, w, h);

      // Crimson-red upper motorsport racing header band + black/white checkered stripe
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, h * 0.16);
      const sq = 18;
      for (let x = 0; x < w; x += sq) {
        const idx = Math.floor(x / sq);
        ctx.fillStyle = idx % 2 === 0 ? '#111827' : '#ffffff';
        ctx.fillRect(x, h * 0.16, sq, sq);
        ctx.fillStyle = idx % 2 === 0 ? '#ffffff' : '#111827';
        ctx.fillRect(x, h * 0.16 + sq, sq, sq);
      }

      // Recessed illuminated showroom display niches & accessory shelving
      for (const nx of [w * 0.17, w * 0.83]) {
        ctx.fillStyle = '#1e2430';
        ctx.fillRect(nx - 115, h * 0.30, 230, h * 0.56);
        ctx.fillStyle = '#eef2f6';
        ctx.fillRect(nx - 105, h * 0.32, 210, h * 0.52);
        // Display shelves with miniature model boxes
        for (let r = 0; r < 3; r++) {
          const sy = h * (0.44 + r * 0.15);
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(nx - 102, sy, 204, 6);
          const boxColors = ['#dc2626', '#eab308', '#0284c7', '#16a34a'];
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = boxColors[(r + c) % boxColors.length];
            ctx.fillRect(nx - 92 + c * 48, sy - 26, 38, 24);
          }
        }
      }

      // Center hero feature graphic panel
      ctx.fillStyle = '#141923';
      ctx.fillRect(w * 0.34, h * 0.28, w * 0.32, h * 0.42);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 6;
      ctx.strokeRect(w * 0.34, h * 0.28, w * 0.32, h * 0.42);
    }

    // Glowing showroom center logo & ceiling spotlight pools
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 58px "Arial Black", Arial, sans-serif';
    fitFillText(ctx, 'WILFORD', w * 0.50, h * 0.44, w * 0.28);
    ctx.fillStyle = '#facc15';
    ctx.font = '700 22px "Segoe UI", Arial, sans-serif';
    fitFillText(ctx, 'OFFICIAL LICENSED RIDE-ON', w * 0.50, h * 0.58, w * 0.28);
    ctx.restore();

    // Bright recessed ceiling track-spot light pools
    for (const sx of [w * 0.18, w * 0.38, w * 0.50, w * 0.62, w * 0.82]) {
      const g = ctx.createRadialGradient(sx, h * 0.08, 6, sx, h * 0.14, 115);
      g.addColorStop(0.0, isEmissive ? 'rgba(255, 250, 236, 0.82)' : 'rgba(255, 252, 240, 0.72)');
      g.addColorStop(0.5, isEmissive ? 'rgba(255, 242, 210, 0.24)' : 'rgba(255, 246, 224, 0.22)');
      g.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(sx - 120, 0, 240, h * 0.45);
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false), 1, 1, true),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true), 1, 1, true)
  };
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
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    if (renderOrder !== 0) m.renderOrder = renderOrder;
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const concreteDeckMat = new THREE.MeshStandardMaterial({
    map: createCourtyardConcreteTexture(THREE),
    color: '#d4d3ce',
    roughness: 0.86,
    metalness: 0.02,
    envMapIntensity: 0.14
  });

  const graniteBorderMat = new THREE.MeshStandardMaterial({
    color: '#52565c',
    roughness: 0.68,
    metalness: 0.14
  });

  const roughCurbMat = new THREE.MeshStandardMaterial({
    map: createRoughCurbTexture(THREE),
    color: '#9c9c96',
    roughness: 0.90,
    metalness: 0.04,
    envMapIntensity: 0.14
  });

  const whitePierMat = new THREE.MeshStandardMaterial({
    map: createFormworkConcreteTexture(THREE),
    color: '#f2f3f0',
    roughness: 0.62,
    metalness: 0.04,
    envMapIntensity: 0.28
  });

  const matteBlackCladMat = new THREE.MeshStandardMaterial({
    color: '#14171c',
    roughness: 0.72,
    metalness: 0.16,
    envMapIntensity: 0.34
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#d4dce4',
    roughness: 0.22,
    metalness: 0.88,
    envMapIntensity: 0.95
  });

  const darkSteelBeamMat = new THREE.MeshStandardMaterial({
    color: '#252c36',
    roughness: 0.32,
    metalness: 0.80,
    envMapIntensity: 0.78
  });

  const silverFlangeMat = new THREE.MeshStandardMaterial({
    color: '#c2ccd6',
    roughness: 0.26,
    metalness: 0.84,
    envMapIntensity: 0.90
  });

  const temperedGlassMat = new THREE.MeshStandardMaterial({
    color: '#d6eef4',
    transparent: true,
    opacity: 0.26,
    roughness: 0.08,
    metalness: 0.16,
    envMapIntensity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const curtainGlassMat = new THREE.MeshStandardMaterial({
    color: '#c8e4f2',
    transparent: true,
    opacity: 0.20,
    roughness: 0.06,
    metalness: 0.20,
    envMapIntensity: 0.95,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const lightwellDropMat = new THREE.MeshStandardMaterial({
    map: createLightwellDropTexture(THREE),
    roughness: 0.62,
    metalness: 0.10,
    envMapIntensity: 0.32
  });

  const taiErTex = createTaiErSignTextures(THREE);
  const taiErSignMat = new THREE.MeshStandardMaterial({
    map: taiErTex.map,
    emissive: '#ffffff',
    emissiveMap: taiErTex.emissiveMap,
    emissiveIntensity: 1.52, // Crisp glowing white/gold/white channel letters!
    roughness: 0.36,
    metalness: 0.10
  });

  const taiErIntTex = createTaiErDiningInteriorTextures(THREE);
  const taiErInteriorMat = new THREE.MeshStandardMaterial({
    map: taiErIntTex.map,
    emissive: '#ffffff',
    emissiveMap: taiErIntTex.emissiveMap,
    emissiveIntensity: 0.95,
    roughness: 0.54,
    metalness: 0.06
  });

  const extDepthTex = createCurtainExteriorDepthTextures(THREE);
  const extDepthMat = new THREE.MeshStandardMaterial({
    map: extDepthTex.map,
    emissive: '#ffffff',
    emissiveMap: extDepthTex.emissiveMap,
    emissiveIntensity: 0.76, // Bright diffuse Malaysian tropical afternoon exterior!
    roughness: 0.68,
    metalness: 0.02
  });

  const warmTimberMat = new THREE.MeshStandardMaterial({
    color: '#b57b38',
    roughness: 0.62,
    metalness: 0.04
  });

  const warmPendantGlowMat = new THREE.MeshStandardMaterial({
    color: '#fff4d2',
    emissive: '#fbbf24',
    emissiveIntensity: 1.48,
    roughness: 0.24,
    metalness: 0.0
  });

  const skylightCoveLedMat = new THREE.MeshStandardMaterial({
    color: '#f8fcff',
    emissive: '#e8f4ff',
    emissiveIntensity: 1.18,
    roughness: 0.28,
    metalness: 0.0
  });

  const softOvalShadowMat = new THREE.MeshBasicMaterial({
    map: createSoftOvalShadowTexture(THREE),
    transparent: true,
    opacity: 0.50,
    depthWrite: false
  });

  const skylightWashMat = new THREE.MeshBasicMaterial({
    map: createSkylightWashShadowTexture(THREE),
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  // ---- Round-35 Shared Materials: Light-Grey Diagrid, Golden-Tan Perforated Screen, WILFORD & S-Curve Ceiling ----
  const lightGreyDiagridMat = new THREE.MeshStandardMaterial({
    color: '#c4cbd2',
    roughness: 0.32,
    metalness: 0.72,
    envMapIntensity: 0.85
  });

  const diagridNodeMat = new THREE.MeshStandardMaterial({
    color: '#9aa4ae',
    roughness: 0.36,
    metalness: 0.78,
    envMapIntensity: 0.82
  });

  const goldenPerfScreenMat = new THREE.MeshStandardMaterial({
    map: createPerforatedMetalScreenTexture(THREE),
    color: '#e6c880',
    roughness: 0.40,
    metalness: 0.58,
    transparent: true,
    alphaTest: 0.38,
    side: THREE.DoubleSide,
    envMapIntensity: 0.72
  });

  const linearAcousticCeilMat = new THREE.MeshStandardMaterial({
    map: createLinearAcousticCeilingTexture(THREE),
    color: '#f5f7fa',
    roughness: 0.74,
    metalness: 0.04,
    envMapIntensity: 0.22
  });

  const wilfordCrimsonMat = new THREE.MeshStandardMaterial({
    color: '#b91c1c',
    roughness: 0.28,
    metalness: 0.16,
    envMapIntensity: 0.58
  });

  const wilfordSignTex = createWilfordSignTextures(THREE);
  const wilfordSignMat = new THREE.MeshStandardMaterial({
    map: wilfordSignTex.map,
    emissive: '#ffffff',
    emissiveMap: wilfordSignTex.emissiveMap,
    emissiveIntensity: 1.42,
    roughness: 0.30,
    metalness: 0.10
  });

  const wilfordIntTex = createWilfordInteriorTextures(THREE);
  const wilfordInteriorMat = new THREE.MeshStandardMaterial({
    map: wilfordIntTex.map,
    emissive: '#ffffff',
    emissiveMap: wilfordIntTex.emissiveMap,
    emissiveIntensity: 0.86,
    roughness: 0.48,
    metalness: 0.06
  });

  const rainbowLedTex = createRainbowLedTexture(THREE);
  const rainbowLedMat = new THREE.MeshStandardMaterial({
    map: rainbowLedTex,
    emissive: '#ffffff',
    emissiveMap: rainbowLedTex,
    emissiveIntensity: 1.65,
    roughness: 0.20,
    metalness: 0.0
  });

  const showroomPlinthMat = new THREE.MeshStandardMaterial({
    color: '#f4f6f8',
    roughness: 0.32,
    metalness: 0.08,
    envMapIntensity: 0.45
  });

  const showroomFloorMat = new THREE.MeshStandardMaterial({
    color: '#dde2e8',
    roughness: 0.36,
    metalness: 0.08,
    envMapIntensity: 0.42
  });

  const carTireMat = new THREE.MeshStandardMaterial({ color: '#181a1e', roughness: 0.82, metalness: 0.08 });
  const carHeadlightMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#e0f2fe',
    emissiveIntensity: 1.55,
    roughness: 0.18
  });
  const carTaillightMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#ff1e2d',
    emissiveIntensity: 1.45,
    roughness: 0.22
  });
  const carBodyMats = [
    new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.20, metalness: 0.48, envMapIntensity: 0.90 }), // Rosso Red
    new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.20, metalness: 0.46, envMapIntensity: 0.90 }), // Giallo Yellow
    new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.20, metalness: 0.50, envMapIntensity: 0.92 }), // Cerulean Blue
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.22, metalness: 0.38, envMapIntensity: 0.86 })  // Pearl White
  ];

  // Shared 1UE S-curve multi-color transverse metal slat palette (red / white / navy / teal / yellow)
  const waveSlatMats = [
    new THREE.MeshStandardMaterial({ color: '#cc2229', roughness: 0.34, metalness: 0.26 }), // Crimson Red
    new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.32, metalness: 0.22 }), // Crisp White
    new THREE.MeshStandardMaterial({ color: '#1e3a6e', roughness: 0.34, metalness: 0.28 }), // Deep Navy
    new THREE.MeshStandardMaterial({ color: '#0d9488', roughness: 0.34, metalness: 0.26 }), // Vibrant Teal
    new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.34, metalness: 0.24 })  // Sunlit Yellow
  ];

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
  // 4. REAL SOUTH GF PERIMETER CENTER-BACK: G610-G613 WILFORD FLAGSHIP
  //    Crimson-red portal surround, glowing rainbow LED inner header trim,
  //    crisp white 3D channel letters, and glass vitrines showcasing 3D kids'
  //    electric supercars!
  //    Strictly inside G610-G613 (x = -158.58..-149.02, z >= 19.44 > walkZ = 19.40!)
  // ==========================================================================
  {
    const xW = -158.58;
    const xE = -149.02;
    const wTotal = xE - xW; // 9.56m
    const cx = (xW + xE) * 0.5; // -153.80
    const zFront = 19.44;
    const zBack = 23.40;
    const depth = zBack - zFront; // 3.96m
    const fullH = 5.30; // y = 6.00 .. 11.30 (meets linear acoustic ceiling cleanly!)
    const headerH = 1.24; // y = 10.06 .. 11.30
    const portalH = fullH - headerH; // 4.06m clear portal height!
    const jambW = 0.44;

    // 4A. Crimson-Red Portal Surround (left/right jamb piers + top fascia + deep return soffit)
    placeMesh(root, new THREE.BoxGeometry(jambW, fullH, 0.72), wilfordCrimsonMat, xW + jambW * 0.5, yGF + fullH * 0.5, zFront + 0.36);
    placeMesh(root, new THREE.BoxGeometry(jambW, fullH, 0.72), wilfordCrimsonMat, xE - jambW * 0.5, yGF + fullH * 0.5, zFront + 0.36);
    placeMesh(root, new THREE.BoxGeometry(wTotal, headerH, 0.72), wilfordCrimsonMat, cx, yGF + portalH + headerH * 0.5, zFront + 0.36);
    // Crisp brushed-steel outer architectural reveal molding framing the crimson surround
    placeMesh(root, new THREE.BoxGeometry(wTotal + 0.08, 0.06, 0.76), brushedSteelMat, cx, yGF + fullH - 0.03, zFront + 0.36);
    placeMesh(root, new THREE.BoxGeometry(0.06, fullH, 0.76), brushedSteelMat, xE + 0.02, yGF + fullH * 0.5, zFront + 0.36);

    // Protruding 3D Glowing White Channel-Letter Sign Box ('WILFORD') facing North (-Z)
    const wilfordBoxMats = [
      wilfordCrimsonMat, wilfordCrimsonMat, wilfordCrimsonMat,
      wilfordCrimsonMat, wilfordCrimsonMat, wilfordSignMat
    ];
    placeMesh(root, new THREE.BoxGeometry(wTotal - 1.10, 0.96, 0.14), wilfordBoxMats, cx, yGF + portalH + headerH * 0.52, zFront - 0.02);

    // 4B. Continuous Glowing Rainbow LED Inner Header Trim & Inner Portal Jamb Strips!
    const innerSpan = wTotal - jambW * 2; // 8.68m
    placeMesh(root, new THREE.BoxGeometry(innerSpan, 0.11, 0.16), rainbowLedMat, cx, yGF + portalH - 0.055, zFront + 0.12);
    placeMesh(root, new THREE.BoxGeometry(0.09, portalH - 0.12, 0.16), rainbowLedMat, xW + jambW + 0.045, yGF + (portalH - 0.12) * 0.5, zFront + 0.12);
    placeMesh(root, new THREE.BoxGeometry(0.09, portalH - 0.12, 0.16), rainbowLedMat, xE - jambW - 0.045, yGF + (portalH - 0.12) * 0.5, zFront + 0.12);

    // 4C. Bright Showroom Enclosure (floor, ceiling, side walls & illuminated WILFORD backwall)
    placeMesh(root, new THREE.PlaneGeometry(wTotal - 0.16, depth), showroomFloorMat, cx, yGF + 0.031, (zFront + zBack) * 0.5, -Math.PI / 2, 0, 0);
    placeMesh(root, new THREE.BoxGeometry(wTotal, 0.16, depth), showroomPlinthMat, cx, yGF + portalH + 0.08, (zFront + zBack) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.18, fullH, depth), showroomPlinthMat, xW + 0.09, yGF + fullH * 0.5, (zFront + zBack) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(0.18, fullH, depth), showroomPlinthMat, xE - 0.09, yGF + fullH * 0.5, (zFront + zBack) * 0.5);
    placeMesh(root, new THREE.BoxGeometry(wTotal, fullH, 0.18), matteBlackCladMat, cx, yGF + fullH * 0.5, zBack + 0.09);
    placeMesh(
      root,
      new THREE.PlaneGeometry(wTotal - 0.36, portalH - 0.12),
      wilfordInteriorMat,
      cx,
      yGF + portalH * 0.5,
      zBack - 0.04,
      0,
      Math.PI,
      0
    );
    // Overhead showroom LED track light bars
    for (const lx of [cx - 2.6, cx, cx + 2.6]) {
      placeMesh(root, new THREE.BoxGeometry(1.5, 0.04, 0.12), skylightCoveLedMat, lx, yGF + portalH - 0.06, zFront + 1.45);
    }

    // 4D. Left & Right Glass Vitrines framing the open 2.8m central showroom entrance
    const vitW = 2.86;
    const vitLeftCx = xW + jambW + vitW * 0.5;  // -156.71
    const vitRightCx = xE - jambW - vitW * 0.5; // -150.89
    const vitGlassGeo = new THREE.PlaneGeometry(vitW - 0.12, portalH - 0.24);
    const vitMullionGeo = new THREE.BoxGeometry(0.065, portalH - 0.10, 0.08);
    const plinthBaseGeo = new THREE.BoxGeometry(2.15, 0.28, 1.38);
    const plinthTrimGeo = new THREE.BoxGeometry(2.18, 0.032, 1.40);

    for (const vcx of [vitLeftCx, vitRightCx]) {
      // Tempered glass vitrine front pane + slim black-anodized vertical framing mullions
      placeMesh(root, vitGlassGeo, temperedGlassMat, vcx, yGF + portalH * 0.5 - 0.04, zFront + 0.18, 0, Math.PI, 0, 2);
      placeMesh(root, vitMullionGeo, darkSteelBeamMat, vcx - vitW * 0.5 + 0.03, yGF + portalH * 0.5 - 0.05, zFront + 0.18);
      placeMesh(root, vitMullionGeo, darkSteelBeamMat, vcx + vitW * 0.5 - 0.03, yGF + portalH * 0.5 - 0.05, zFront + 0.18);
      // Elevated white showroom display plinth inside each vitrine (strictly behind z >= 19.72!)
      placeMesh(root, plinthBaseGeo, showroomPlinthMat, vcx, yGF + 0.17, zFront + 1.08);
      placeMesh(root, plinthTrimGeo, wilfordCrimsonMat, vcx, yGF + 0.046, zFront + 1.08);
    }

    // 4E. Sculpted 3D Kids' Electric Supercars (shared lightweight geometries!)
    const carBodyGeo = new THREE.BoxGeometry(0.98, 0.22, 0.56);
    const carNoseGeo = new THREE.BoxGeometry(0.36, 0.14, 0.52);
    const carCabinGeo = new THREE.BoxGeometry(0.42, 0.15, 0.44);
    const carSeatGeo = new THREE.BoxGeometry(0.10, 0.24, 0.34);
    const carWindGeo = new THREE.BoxGeometry(0.04, 0.18, 0.46);
    const carWingGeo = new THREE.BoxGeometry(0.14, 0.035, 0.54);
    const carWingStrutGeo = new THREE.BoxGeometry(0.04, 0.10, 0.04);
    const carWheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.08, 10);
    const carRimGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.086, 8);
    const carHeadGeo = new THREE.BoxGeometry(0.04, 0.06, 0.11);
    const carTailGeo = new THREE.BoxGeometry(0.035, 0.045, 0.46);

    const addKidsSupercar = (sx, sy, sz, yaw, bodyMat) => {
      const carG = new THREE.Group();
      carG.position.set(sx, sy, sz);
      carG.rotation.set(0, yaw, 0);
      root.add(carG);

      // Low aerodynamic body + sloped hood nose + recessed dark cockpit
      placeMesh(carG, carBodyGeo, bodyMat, 0, 0.20, 0);
      placeMesh(carG, carNoseGeo, bodyMat, 0.52, 0.16, 0, 0, 0, -0.18);
      placeMesh(carG, carCabinGeo, matteBlackCladMat, -0.04, 0.29, 0);
      placeMesh(carG, carSeatGeo, wilfordCrimsonMat, -0.18, 0.36, 0);
      // Raked clear-tinted mini windshield & GT rear wing spoiler
      placeMesh(carG, carWindGeo, temperedGlassMat, 0.19, 0.36, 0, 0, 0, 0.46, 2);
      placeMesh(carG, carWingGeo, matteBlackCladMat, -0.44, 0.38, 0);
      placeMesh(carG, carWingStrutGeo, matteBlackCladMat, -0.42, 0.33, -0.16);
      placeMesh(carG, carWingStrutGeo, matteBlackCladMat, -0.42, 0.33, 0.16);
      // Glowing LED headlights & crimson rear lightbar
      placeMesh(carG, carHeadGeo, carHeadlightMat, 0.67, 0.18, -0.17);
      placeMesh(carG, carHeadGeo, carHeadlightMat, 0.67, 0.18, 0.17);
      placeMesh(carG, carTailGeo, carTaillightMat, -0.49, 0.23, 0);
      // 4 rubber wheels with brushed-alloy hubs
      for (const [wx, wz] of [[0.34, -0.28], [0.34, 0.28], [-0.32, -0.28], [-0.32, 0.28]]) {
        placeMesh(carG, carWheelGeo, carTireMat, wx, 0.11, wz, Math.PI / 2, 0, 0);
        placeMesh(carG, carRimGeo, brushedSteelMat, wx, 0.11, wz, Math.PI / 2, 0, 0);
      }
    };

    // Showcase 2 hero kids' supercars on vitrine plinths + 2 inside the open showroom floor!
    addKidsSupercar(vitLeftCx, yGF + 0.31, zFront + 1.08, -0.42, carBodyMats[0]);  // Rosso Red (West vitrine)
    addKidsSupercar(vitRightCx, yGF + 0.31, zFront + 1.08, -2.72, carBodyMats[1]); // Giallo Yellow (East vitrine)
    addKidsSupercar(cx - 0.85, yGF + 0.032, zFront + 2.35, -1.25, carBodyMats[2]); // Cerulean Blue (Showroom West)
    addKidsSupercar(cx + 0.88, yGF + 0.032, zFront + 2.35, -1.92, carBodyMats[3]); // Pearl White (Showroom East)
  }

  // ==========================================================================
  // 5. REAL SOUTH GF PERIMETER RIGHT: STAINLESS PICKET GUARDRAIL FRONTING
  //    FULL-HEIGHT BLACK-MULLIONED GLASS CURTAIN WALL BACKED OUTSIDE BY
  //    LIGHT-GREY STEEL DIAGRID STRUTS & GOLDEN-TAN PERFORATED EXPANDED-METAL
  //    SUN-SHADING SCREENS!
  //    x = -166.5..-158.62 (strictly East of Mixue & West of WILFORD!), z >= 19.42!
  // ==========================================================================
  {
    const xRightEdge = -166.5; // West-most point (strictly clear of Mixue xMax=-166.88!)
    const xLeftEdge = -158.62; // Meets WILFORD crimson portal cleanly!
    const spanW = xLeftEdge - xRightEdge; // 7.88m
    const midX = (xRightEdge + xLeftEdge) * 0.5;
    const zPicket = 19.42; // Strictly > walkZ = 19.40 -> 0 walkable corridor blockage!
    const zGlass = 19.62;
    const zDiagrid = 19.90;
    const zPerfScreen = 20.16;
    const zExtBack = 20.52;
    const fullH = 5.30; // y = 6.00 .. 11.30 (meets linear acoustic ceiling cleanly!)

    // 5A. Rear Luminous Tropical Daylight & Exterior Architectural Depth Backdrop (solid opaque rear!)
    placeMesh(root, new THREE.BoxGeometry(spanW, fullH, 0.12), darkSteelBeamMat, midX, yGF + fullH * 0.5, zExtBack + 0.08);
    placeMesh(
      root,
      new THREE.PlaneGeometry(spanW - 0.12, fullH - 0.14),
      extDepthMat,
      midX,
      yGF + fullH * 0.5,
      zExtBack,
      0,
      Math.PI,
      0
    );

    // 5B. Golden-Tan Perforated Expanded-Metal Sun-Shading Screens mounted outside the glass curtain wall!
    //     Two architectural bands (upper sun-shading louver screen + lower translucent screen) filtering daylight!
    placeMesh(
      root,
      new THREE.PlaneGeometry(spanW - 0.14, fullH - 0.16),
      goldenPerfScreenMat,
      midX,
      yGF + fullH * 0.5,
      zPerfScreen,
      0,
      Math.PI,
      0,
      1
    );
    // Horizontal golden-tan screen sub-frame rails
    const screenFrameMat = new THREE.MeshStandardMaterial({ color: '#b0863a', roughness: 0.38, metalness: 0.62 });
    for (const fy of [yGF + 0.16, yGF + 1.85, yGF + 3.55, yGF + fullH - 0.16]) {
      placeMesh(root, new THREE.BoxGeometry(spanW - 0.10, 0.055, 0.06), screenFrameMat, midX, fy, zPerfScreen - 0.02);
    }

    // 5C. Crisscross Diagonal Light-Grey Steel Diagrid Struts anchored floor-to-soffit behind the glass!
    const strutAngle = 0.42; // ~24° crisscross architectural diagrid rake
    const strutLen = (fullH - 0.18) / Math.cos(strutAngle);
    const diagStrutGeo = new THREE.BoxGeometry(0.11, strutLen, 0.16);
    const nodePlateGeo = new THREE.BoxGeometry(0.24, 0.24, 0.19);
    const bayStep = 2.40;
    for (let sx = xRightEdge + 1.25; sx <= xLeftEdge - 0.85; sx += bayStep) {
      // Forward-raked & reverse-raked light-grey steel diagrid members forming crisp X-diamonds
      placeMesh(root, diagStrutGeo, lightGreyDiagridMat, sx, yGF + fullH * 0.5, zDiagrid, 0, 0, strutAngle);
      placeMesh(root, diagStrutGeo, lightGreyDiagridMat, sx, yGF + fullH * 0.5, zDiagrid, 0, 0, -strutAngle);
      // Central & upper/lower structural steel gusset nodes
      placeMesh(root, nodePlateGeo, diagridNodeMat, sx, yGF + fullH * 0.5, zDiagrid);
    }

    // Full-height black-anodized curtain wall mullions framing the transparent glass panes
    const vMulGeo = new THREE.BoxGeometry(0.08, fullH, 0.13);
    for (let mx = xRightEdge; mx <= xLeftEdge + 0.05; mx += 1.97) {
      placeMesh(root, vMulGeo, darkSteelBeamMat, Math.min(mx, xLeftEdge), yGF + fullH * 0.5, zGlass + 0.04);
    }
    for (const my of [yGF + 0.08, yGF + 1.82, yGF + 3.58, yGF + fullH - 0.08]) {
      placeMesh(root, new THREE.BoxGeometry(spanW, 0.09, 0.14), darkSteelBeamMat, midX, my, zGlass + 0.04);
    }
    // Clear sky-tinted reflective architectural curtain glass pane
    placeMesh(root, new THREE.PlaneGeometry(spanW - 0.08, fullH - 0.16), curtainGlassMat, midX, yGF + fullH * 0.5, zGlass, 0, Math.PI, 0, 2);

    // 5D. Brushed-Stainless Vertical Picket Guardrail fronting the glazed curtain wall (y = 6.00..7.08m < 7.15m!)
    const railTopY = yGF + 1.08; // 7.08m (< 7.15m torso slice!)
    const railBotY = yGF + 0.22;
    const picketH = railTopY - railBotY; // 0.86m
    const picketY = railBotY + picketH * 0.5;

    placeMesh(root, new THREE.BoxGeometry(spanW, 0.14, 0.18), roughCurbMat, midX, yGF + 0.08, zPicket);
    placeMesh(root, new THREE.CylinderGeometry(0.032, 0.032, spanW, 12), brushedSteelMat, midX, railTopY, zPicket, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(0.016, 0.016, spanW, 8), brushedSteelMat, midX, yGF + 0.94, zPicket, 0, 0, Math.PI / 2);
    placeMesh(root, new THREE.CylinderGeometry(0.018, 0.018, spanW, 8), brushedSteelMat, midX, railBotY, zPicket, 0, 0, Math.PI / 2);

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
  // 6. OVERHEAD SUNLIT SKYLIGHT COFFER BULKHEAD + CONTINUOUS S-CURVING WAVE
  //    OF MULTI-COLOR TRANSVERSE METAL SLATS RECESSED INTO WHITE LINEAR ACOUSTIC
  //    CEILING RUNNING PAST WILFORD & TAI ER TOWARD OLD WING!
  //    Strictly overhead (y = 11.06..11.96m, >5.0m above GF!) -> 0 wall cells!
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

    // 6A. Solid white poured-concrete skylight coffer beam wrapping all 4 edges of the real 1F void (>= 11.28m!)
    const beamH = 0.64;
    const beamY = y1F - 0.36; // 11.32..11.96
    const beamT = 0.42;
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whitePierMat, vcx, beamY, vzMin - beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(vw + beamT * 2, beamH, beamT), whitePierMat, vcx, beamY, vzMax + beamT * 0.5);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whitePierMat, vxMin - beamT * 0.5, beamY, vcz);
    placeMesh(root, new THREE.BoxGeometry(beamT, beamH, vd), whitePierMat, vxMax + beamT * 0.5, beamY, vcz);

    // Crisp brushed-aluminum reveal trim & cool daylight cove LED strips on all 4 inner skylight edges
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

    // Clean overhead transition soffit apron bridging North 1UE rainbow baffles cleanly into skylight collar
    placeMesh(root, new THREE.BoxGeometry(vw + 1.4, 0.10, 2.08), linearAcousticCeilMat, vcx, y1F - 0.65, 5.16);
    placeMesh(root, new THREE.BoxGeometry(vw + 1.4, 0.04, 0.08), brushedSteelMat, vcx, y1F - 0.70, 4.14);

    // 6B. White Linear Acoustic Ceiling Soffits framing West & South corridors (strictly outside skylight void!)
    // West corridor acoustic ceiling (x = -166.5..-153.5, z = 4.2..19.44, y = 11.35m)
    const wSoffitW = 13.0;
    const wSoffitCx = -160.0;
    placeMesh(root, new THREE.BoxGeometry(wSoffitW, 0.10, 15.24), linearAcousticCeilMat, wSoffitCx, yGF + 5.35, 11.82);
    placeMesh(root, new THREE.BoxGeometry(0.22, 0.30, 15.24), whitePierMat, -153.52, yGF + 5.43, 11.82);

    // South corridor acoustic ceiling running continuously past WILFORD & Tai Er toward Old Wing (x = -153.5..-131.6, z = 15.44..19.44)
    const sCeilW = -131.6 - -153.5; // 21.9m
    const sCeilCx = (-153.5 + -131.6) * 0.5;
    placeMesh(root, new THREE.BoxGeometry(sCeilW, 0.10, 4.00), linearAcousticCeilMat, sCeilCx, yGF + 5.35, 17.44);
    // Sleek recessed linear LED diffuser strips flanking the S-curve wave channel
    placeMesh(root, new THREE.BoxGeometry(34.2, 0.028, 0.09), skylightCoveLedMat, -149.1, yGF + 5.294, 15.72);
    placeMesh(root, new THREE.BoxGeometry(34.2, 0.028, 0.09), skylightCoveLedMat, -149.1, yGF + 5.294, 19.12);

    // 6C. Continuous S-Curving Wave of Narrow Multi-Color Transverse Metal Slats (red/white/navy/teal/yellow)
    //     Recessed cleanly into the white linear acoustic ceiling from x = -166.2 past WILFORD to x = -131.8 (Old Wing)!
    const southSlatUnitGeo = new THREE.BoxGeometry(0.064, 0.19, 1.0);
    let slatIdx = 0;
    for (let bx = -166.2; bx <= -131.8; bx += 0.44) {
      // Smooth S-curving lateral wave + ribbon width modulation
      const phase = (bx + 166.2) * 0.25;
      const waveCenterZ = 17.42 + Math.sin(phase) * 0.56;
      const waveLen = 1.92 + Math.cos(phase * 0.7) * 0.36;
      const slatMat = waveSlatMats[slatIdx % waveSlatMats.length];
      const m = new THREE.Mesh(southSlatUnitGeo, slatMat);
      m.position.set(bx, yGF + 5.195, waveCenterZ);
      m.scale.set(1, 1, waveLen);
      root.add(m);
      slatIdx++;
    }

    // Secondary S-curving accent wave across West corridor ceiling apron (x = -166.0..-154.0, z = 11.4..14.4, clear of skylight!)
    let westIdx = 0;
    for (let bx = -166.0; bx <= -154.2; bx += 0.48) {
      const phase = (bx + 166.0) * 0.28 + 1.1;
      const waveCenterZ = 12.65 + Math.sin(phase) * 0.62;
      const waveLen = 2.10 + Math.cos(phase * 0.8) * 0.34;
      const slatMat = waveSlatMats[(westIdx + 2) % waveSlatMats.length];
      const m = new THREE.Mesh(southSlatUnitGeo, slatMat);
      m.position.set(bx, yGF + 5.195, waveCenterZ);
      m.scale.set(1, 1, waveLen);
      root.add(m);
      westIdx++;
    }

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
