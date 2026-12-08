// ============================================================================
// FIDELITY WORLD 3D HERO MODULE: pov-01-hero.js (Phase 4 AAA Polish Edition)
// Scene: POV-01 — Exterior MRT Bandar Utama Viaduct & 1 Utama E Pylon
// Calibrated to locked Option B camera:
//   { floor: 2, x: -214.0, z: 38.0, yaw: 0.32, pitch: -0.07, yOff: 0.8 }
// Matches real-life YouTube walkthrough frame `turn_000_00002s.jpg`:
//   - Painted sunlit Malaysian afternoon cumulus clouds & pale blue sky breaks
//   - Beveled trapezoidal concrete MRT Kajang Line viaduct w/ vertically ribbed
//     parapet, uncluttered open-span intersection (Y-piers at sx~60% & 70%),
//     crisp ribbed metallic louver acoustic wall w/ 3D H-beam steel posts &
//     sculpted aerodynamic 4-car Siemens Inspiro MRT train
//   - Angled light-grey trapezoid 1 Utama E hero pylon w/ exact 5-logo stack
//     (gold 3-stroke E -> red 1 UTAMA -> DISTRICT 지구K -> orange swirl
//      WINDLAB INDOOR SKYDIVING -> bold italic FLOWRIDER® surf the waves)
//     & dark-charcoal 1UE wing facade w/ crisp orange/pink trim & open walkways
//   - Sunlit Lebuh Bandar Utama multi-lane intersection w/ crisp soft viaduct
//     cast shadow, weathered yellow-hatched box junction, bottom-left zebra
//     crossing + sculpted cyclist, B&W striped signal poles & 17 sculpted PBR
//     Malaysian sedans/hatchbacks/MPVs (tinted glass, A/B/C pillars, recessed
//     wheels/arches, alloy rims, lamps & grounded AO shadows — zero collisions!)
//   - Vertical 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' digital highway billboard
//     above layered lush PJ tropical canopy, pitched-roof houses & distant skyline
//   - Dark-charcoal ribbed precast retaining wall, curved 3-bay cream/maroon
//     '1 UTAMA SHOPPING CENTRE' stone monument sign & dark rough-bark foreground
//     tropical trees (incl. reddish-bronze crown, zero Play-Doh spheres!)
// ============================================================================

import { fitFillText } from '../../graphics/textFit.js';

export function build(ctx) {
  const { THREE, group } = ctx;
  const animatedObjects = [];

  // --------------------------------------------------------------------------
  // CANVAS2D TEXTURE HELPER (always { willReadFrequently: true } -> 0 warnings)
  // --------------------------------------------------------------------------
  function makeTex(w, h, drawFn, { repeatX = 1, repeatY = 1, linear = false, anisotropy = 4 } = {}) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (!linear && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, anisotropy);
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    } else {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addStatic(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = group) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  }

  // Deterministic pseudo-random generator for repeatable weathering & foliage
  let rngState = 133791;
  function rand() {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  }

  // --------------------------------------------------------------------------
  // PROCEDURAL HIGH-RES PBR TEXTURES
  // --------------------------------------------------------------------------

  // 1. Tight crisp radial AO contact-shadow disc texture (deep dark chassis core!)
  const aoTex = makeTex(128, 128, (g, w, h) => {
    const rg = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.5);
    rg.addColorStop(0.0, 'rgba(5, 8, 12, 0.88)');
    rg.addColorStop(0.48, 'rgba(7, 10, 14, 0.66)');
    rg.addColorStop(0.76, 'rgba(10, 14, 18, 0.24)');
    rg.addColorStop(1.0, 'rgba(10, 14, 18, 0.0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);
  });
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false
  });
  const aoUnitGeo = new THREE.PlaneGeometry(1, 1);

  function addAoPad(x, y, z, sx, sz, ry = 0, parent = group) {
    const m = new THREE.Mesh(aoUnitGeo, aoMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI * 0.5, 0, ry);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    parent.add(m);
    return m;
  }

  // 2. Natural Multi-Octave fBm Overcast Slate-Grey Malaysian Sky & Diffuse Stratus (matches real arrival frame!)
  const cloudSkyTex = makeTex(512, 256, (g, w, h) => {
    // Fast deterministic 2D smooth value-noise + 5-octave directional fBm for organic overcast stratus strata
    const hash2 = (ix, iy) => {
      let n = (ix * 374761393 + iy * 668265263) ^ 1442695041;
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };
    const vnoise = (x, y) => {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx);
      const uy = fy * fy * (3 - 2 * fy);
      const a = hash2(ix, iy);
      const b = hash2(ix + 1, iy);
      const c = hash2(ix, iy + 1);
      const d = hash2(ix + 1, iy + 1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    };
    const fbm = (x, y) => {
      let val = 0;
      let amp = 0.52;
      let freq = 1.0;
      for (let o = 0; o < 5; o++) {
        val += amp * vnoise(x * freq, y * freq);
        freq *= 2.08;
        amp *= 0.50;
      }
      return val;
    };

    const img = g.createImageData(w, h);
    const data = img.data;
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1); // 0=top sky, 1=horizon
      const edgeY = v < 0.78 ? 1.0 : Math.max(0, 1 - (v - 0.78) / 0.22);
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        const edgeX = Math.min(1, Math.min(u / 0.06, (1 - u) / 0.06));
        // Gentle horizontal wind-sheared stratus warp for authentic Petaling Jaya overcast deck
        const wx = u * 4.2 + 0.50 * fbm(u * 2.4 + 3.1, v * 2.0 + 1.4);
        const wy = v * 3.1 + 0.36 * fbm(u * 2.2 + 7.2, v * 2.4 + 5.6);
        const densRaw = fbm(wx, wy);
        const densSun = fbm(wx - 0.12, wy - 0.14);
        const cloud = Math.max(0, Math.min(1, (densRaw - 0.32) / 0.38));
        const lit = Math.max(0, Math.min(1, 0.52 + (densRaw - densSun) * 2.4 + v * 0.14));

        // Overcast slate-grey sky base (cool pewter-slate zenith #96a0ab -> diffused silver-grey mist #cfd4da)
        const skyR = 150 + v * 58;
        const skyG = 158 + v * 54;
        const skyB = 169 + v * 49;

        // Overcast stratus shading: slate-grey undersides (#848d97) to diffused pearl-grey crests (#dce0e5)
        const cldR = 138 + lit * 80;
        const cldG = 145 + lit * 78;
        const cldB = 154 + lit * 74;

        const r = skyR + (cldR - skyR) * cloud;
        const gr = skyG + (cldG - skyG) * cloud;
        const b = skyB + (cldB - skyB) * cloud;

        const alpha = edgeX * edgeY * (0.88 + cloud * 0.12);
        const idx = (y * w + x) * 4;
        data[idx] = Math.min(234, Math.max(0, r | 0));
        data[idx + 1] = Math.min(238, Math.max(0, gr | 0));
        data[idx + 2] = Math.min(242, Math.max(0, b | 0));
        data[idx + 3] = Math.min(255, Math.max(0, (alpha * 255) | 0));
      }
    }
    g.putImageData(img, 0, 0);
  });

  // 3. Furrowed Dark Rough Tropical Tree-Bark Texture (256x256 — immune to color pooling!)
  const barkTex = makeTex(256, 256, (g, w, h) => {
    g.fillStyle = '#3b2c20';
    g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) {
      const shade = 38 + Math.floor(rand() * 28);
      g.fillStyle = `rgb(${shade + 14}, ${shade + 4}, ${shade - 4})`;
      g.fillRect(x, 0, 4 + rand() * 3, h);
    }
    // Deep vertical bark crevices & subtle lichen patches
    for (let i = 0; i < 160; i++) {
      const bx = rand() * w;
      const by = rand() * h;
      g.fillStyle = i % 5 === 0 ? 'rgba(98, 92, 74, 0.25)' : 'rgba(18, 12, 8, 0.55)';
      g.fillRect(bx, by, 2 + rand() * 4, 16 + rand() * 36);
    }
  }, { repeatX: 1, repeatY: 2 });

  // 4. Layered Dark-Forest Petaling Jaya Hillside Canopy Texture (512x256)
  const hillsideCanopyTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#3a5738');
    bg.addColorStop(0.5, '#2b452a');
    bg.addColorStop(1, '#1f3420');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const tones = ['#1e3520', '#2b4a2a', '#395e34', '#4a703e', '#597d44'];
    for (let i = 0; i < 480; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 8 + rand() * 18;
      g.fillStyle = tones[Math.floor(rand() * tones.length)];
      g.beginPath();
      g.ellipse(x, y, r * 1.25, r * 0.85, rand() * 3.14, 0, Math.PI * 2);
      g.fill();
    }
  }, { repeatX: 3, repeatY: 1 });

  // 5. Vertically ribbed precast concrete parapet texture (MRT Kajang Line)
  const ribbedParapetTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#d2d7db');
    bg.addColorStop(0.18, '#c3c8cd');
    bg.addColorStop(0.88, '#adb3b9');
    bg.addColorStop(1, '#889098');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    for (let x = 0; x < w; x += 8) {
      g.fillStyle = 'rgba(255,255,255,0.30)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(38,46,54,0.32)';
      g.fillRect(x + 4, 0, 3, h);
    }

    const topSh = g.createLinearGradient(0, 0, 0, 36);
    topSh.addColorStop(0, 'rgba(26,32,40,0.36)');
    topSh.addColorStop(1, 'rgba(26,32,40,0)');
    g.fillStyle = topSh;
    g.fillRect(0, 14, w, 24);

    g.fillStyle = 'rgba(42,48,56,0.48)';
    for (let x = 0; x < w; x += 128) {
      g.fillRect(x, 0, 3, h);
    }

    for (let i = 0; i < 600; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(35,40,46,0.06)' : 'rgba(255,255,255,0.06)';
      g.fillRect(rand() * w, rand() * h, 3 + rand() * 5, 6 + rand() * 14);
    }
  }, { repeatX: 20, repeatY: 1 });

  // 6. HIGH-CONTRAST Vertically Ribbed Metallic Grey-Bronze Acoustic Barrier Texture
  //    (repeatX: 1 — 1:1 clean UV tiling via ExtrudeGeometry UVs so ZERO mipmap blur!)
  const acousticBarrierTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#9a9081');
    bg.addColorStop(0.42, '#7d7466');
    bg.addColorStop(1, '#554f46');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Bold high-contrast vertical metallic acoustic louver flutes (clearly legible from 50m!)
    for (let x = 0; x < w; x += 16) {
      g.fillStyle = 'rgba(248, 240, 224, 0.28)';
      g.fillRect(x, 0, 5, h);
      g.fillStyle = 'rgba(28, 24, 20, 0.44)';
      g.fillRect(x + 7, 0, 6, h);
    }

    // Horizontal acoustic cassette panel shadow rails
    for (const py of [56, 128, 198]) {
      g.fillStyle = 'rgba(24, 21, 18, 0.52)';
      g.fillRect(0, py, w, 6);
      g.fillStyle = 'rgba(235, 226, 210, 0.22)';
      g.fillRect(0, py + 6, w, 3);
    }

    // Painted vertical structural dark steel post bands every 128px (paired w/ real 3D H-beams!)
    for (let x = 0; x < w; x += 128) {
      g.fillStyle = '#332f2b';
      g.fillRect(x, 0, 12, h);
      g.fillStyle = 'rgba(230, 222, 208, 0.30)';
      g.fillRect(x + 12, 0, 3, h);
    }
  }, { repeatX: 1, repeatY: 1 });
  acousticBarrierTex.wrapS = THREE.RepeatWrapping;
  acousticBarrierTex.wrapT = THREE.ClampToEdgeWrapping;

  // 7. Precast concrete box-girder underside/web subtle seam texture
  const girderConcreteTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#9ea5ac');
    bg.addColorStop(0.45, '#868d95');
    bg.addColorStop(1, '#686f77');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(28,34,40,0.28)';
    for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 3, h);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(20,24,30,0.06)' : 'rgba(255,255,255,0.045)';
      g.fillRect(rand() * w, rand() * h, 8 + rand() * 14, 4 + rand() * 10);
    }
  }, { repeatX: 12, repeatY: 1 });

  // 8. Dark charcoal ribbed precast concrete retaining wall texture
  const retainingWallTex = makeTex(512, 256, (g, w, h) => {
    g.fillStyle = '#5a6067';
    g.fillRect(0, 0, w, h);
    const rows = 8;
    const rh = h / rows;
    const cols = 8;
    const cw = w / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = c * cw + offset;
        const by = r * rh;
        const shade = 74 + ((r * 17 + c * 31) & 15);
        g.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
        g.fillRect(bx + 2, by + 2, cw - 4, rh - 4);
        g.fillStyle = 'rgba(255,255,255,0.10)';
        for (let rx = bx + 6; rx < bx + cw - 4; rx += 9) g.fillRect(rx, by + 3, 3, rh - 6);
        g.fillStyle = 'rgba(230,236,242,0.15)';
        g.fillRect(bx + 2, by + 2, cw - 4, 2);
        g.fillStyle = 'rgba(20,24,28,0.46)';
        g.fillRect(bx, by + rh - 2, cw, 2);
        g.fillRect(bx, by, 2, rh);
      }
    }
  }, { repeatX: 6, repeatY: 2 });

  // 9. Curved beige/maroon '1 UTAMA SHOPPING CENTRE' stone monument panel textures (Hi-DPI + fitFillText!)
  const monumentPanelTex = makeTex(1024, 320, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#6a332d');
    bg.addColorStop(0.5, '#592824');
    bg.addColorStop(1, '#441c19');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    for (let i = 0; i < 1000; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(255,222,196,0.045)' : 'rgba(20,8,6,0.08)';
      g.fillRect(rand() * w, rand() * h, 4 + rand() * 8, 3 + rand() * 6);
    }
    g.strokeStyle = 'rgba(232, 208, 168, 0.42)';
    g.lineWidth = 6;
    g.strokeRect(18, 18, w - 36, h - 36);
    g.strokeStyle = 'rgba(232, 208, 168, 0.22)';
    g.lineWidth = 2;
    g.strokeRect(30, 30, w - 60, h - 60);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = 'rgba(22, 8, 6, 0.62)';
    g.font = '900 94px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, '1  U T A M A', w * 0.5 + 4, h * 0.40 + 4, w * 0.86);
    g.font = '800 40px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, 'S H O P P I N G   C E N T R E', w * 0.5 + 3, h * 0.73 + 3, w * 0.86);

    const goldGrad = g.createLinearGradient(0, h * 0.16, 0, h * 0.86);
    goldGrad.addColorStop(0, '#f6e4bc');
    goldGrad.addColorStop(0.5, '#d8b66f');
    goldGrad.addColorStop(1, '#a88342');
    g.fillStyle = goldGrad;
    g.font = '900 94px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, '1  U T A M A', w * 0.5, h * 0.40, w * 0.86);
    g.font = '800 40px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, 'S H O P P I N G   C E N T R E', w * 0.5, h * 0.73, w * 0.86);
  }, { anisotropy: 6 });

  const monumentWingTex = makeTex(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#68312b');
    bg.addColorStop(0.5, '#572722');
    bg.addColorStop(1, '#431b18');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(255,222,196,0.04)' : 'rgba(20,8,6,0.075)';
      g.fillRect(rand() * w, rand() * h, 4 + rand() * 7, 3 + rand() * 6);
    }
    g.strokeStyle = 'rgba(232, 208, 168, 0.36)';
    g.lineWidth = 5;
    g.strokeRect(18, 18, w - 36, h - 36);
    g.strokeStyle = 'rgba(232, 208, 168, 0.18)';
    g.lineWidth = 2;
    g.strokeRect(30, 30, w - 60, h - 60);
    // Subtle decorative architectural band & center diamond crest
    g.strokeStyle = 'rgba(216, 182, 111, 0.30)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(w * 0.5, h * 0.30);
    g.lineTo(w * 0.5 + 34, h * 0.5);
    g.lineTo(w * 0.5, h * 0.70);
    g.lineTo(w * 0.5 - 34, h * 0.5);
    g.closePath();
    g.stroke();
  }, { anisotropy: 4 });

  // 10. Iconic 1 Utama E Hero Pylon Texture (1024x2048 — Exact 5-Logo Stack + fitFillText!)
  const heroPylonTex = makeTex(1024, 2048, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#dde1e5');
    bg.addColorStop(0.45, '#d2d7dc');
    bg.addColorStop(1, '#c3c9d0');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    g.strokeStyle = 'rgba(72, 82, 94, 0.13)';
    g.lineWidth = 3;
    for (let y = 170; y < h; y += 170) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }

    const cx = w * 0.46;

    // Logo 1: Brushed-Gold 3-Stroke Stylized 'E' Ribbon Emblem
    {
      const drawStroke = (x0, y0, cx1, cy1, cx2, cy2, x1, y1, thick) => {
        g.save();
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.strokeStyle = 'rgba(42, 48, 56, 0.28)';
        g.lineWidth = thick;
        g.beginPath();
        g.moveTo(x0 + 7, y0 + 9);
        g.bezierCurveTo(cx1 + 7, cy1 + 9, cx2 + 7, cy2 + 9, x1 + 7, y1 + 9);
        g.stroke();

        const gg = g.createLinearGradient(x0, y0 - 20, x1, y1 + 30);
        gg.addColorStop(0, '#b98229');
        gg.addColorStop(0.35, '#e8b95b');
        gg.addColorStop(0.65, '#f6d586');
        gg.addColorStop(1, '#c58c32');
        g.strokeStyle = gg;
        g.lineWidth = thick;
        g.beginPath();
        g.moveTo(x0, y0);
        g.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
        g.stroke();

        g.strokeStyle = 'rgba(255, 248, 220, 0.55)';
        g.lineWidth = thick * 0.28;
        g.beginPath();
        g.moveTo(x0 + 6, y0 - thick * 0.22);
        g.bezierCurveTo(cx1, cy1 - thick * 0.24, cx2, cy2 - thick * 0.24, x1 - 6, y1 - thick * 0.22);
        g.stroke();
        g.restore();
      };
      drawStroke(cx - 108, 272, cx - 32, 232, cx + 68, 206, cx + 152, 162, 34);
      drawStroke(cx - 122, 358, cx - 22, 326, cx + 52, 304, cx + 134, 274, 34);
      drawStroke(cx - 134, 444, cx - 30, 424, cx + 58, 412, cx + 140, 386, 36);
      drawStroke(cx - 104, 278, cx - 132, 336, cx - 144, 392, cx - 128, 444, 22);
    }

    // Logo 2: Bold Spaced Red '1 UTAMA'
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 84px "Inter", "Montserrat", Arial, sans-serif';
    g.fillStyle = 'rgba(35, 20, 24, 0.22)';
    fitFillText(g, '1   U T A M A', cx + 4, 588 + 5, 580);
    g.fillStyle = '#cf2433';
    fitFillText(g, '1   U T A M A', cx, 588, 580);
    g.restore();

    // Logo 3: 'DISTRICT 지구K' (large coral-pink K)
    g.save();
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = '900 62px "Inter", "Montserrat", Arial, sans-serif';
    g.fillStyle = '#20262e';
    fitFillText(g, 'DISTRICT', cx - 224, 882, 300);
    g.font = '900 82px "Malgun Gothic", "Noto Sans KR", Arial, sans-serif';
    g.fillStyle = '#20262e';
    fitFillText(g, '지구', cx - 218, 992, 190);
    g.font = '900 228px "Inter", "Montserrat", Arial, sans-serif';
    g.fillStyle = 'rgba(40, 22, 30, 0.16)';
    fitFillText(g, 'K', cx - 42 + 5, 1022 + 6, 220);
    g.fillStyle = '#e85b75';
    fitFillText(g, 'K', cx - 42, 1022, 220);
    g.restore();

    // Logo 4: Orange Swirl 'WINDLAB INDOOR SKYDIVING'
    g.save();
    const swX = cx - 208;
    const swY = 1388;
    for (let i = 0; i < 4; i++) {
      const startA = i * (Math.PI * 0.5) + 0.25;
      const r = 56 - i * 4;
      g.strokeStyle = i % 2 === 0 ? '#f58220' : '#fb923c';
      g.lineWidth = 11 - i * 1.2;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(swX, swY, r, startA, startA + Math.PI * 0.85);
      g.stroke();
    }
    g.strokeStyle = '#ea580c';
    g.lineWidth = 8;
    g.beginPath();
    g.arc(swX, swY, 34, 0.6, Math.PI * 1.9);
    g.stroke();
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#1f252c';
    g.font = '900 72px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, 'WINDLAB', cx - 126, 1372, 410);
    g.fillStyle = '#475569';
    g.font = '700 24px "Inter", "Montserrat", Arial, sans-serif';
    fitFillText(g, 'I N D O O R   S K Y D I V I N G', cx - 122, 1424, 410);
    g.restore();

    // Logo 5: Bold Dark Italic 'FLOWRIDER® surf the waves'
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#1f252c';
    g.font = 'italic 900 78px "Inter", "Arial Black", Arial, sans-serif';
    fitFillText(g, 'FLOWRIDER', cx - 10, 1724, 490);
    g.font = '700 26px Arial, sans-serif';
    fitFillText(g, '®', cx + 228, 1702, 40);
    g.fillStyle = '#3f4852';
    g.font = '700 32px "Inter", Arial, sans-serif';
    fitFillText(g, 's u r f   t h e   w a v e s', cx - 4, 1788, 460);
    g.restore();
  }, { anisotropy: 6 });

  // 11. Vertical 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' Digital LED Billboard (512x1024)
  //     + 3 Pre-Baked Rotating Bottom White Panel Slides ('PERSONALISED COUNSELLING' / 'IMMERSIVE WORKSHOPS' / 'PROGRAMME TALKS')
  const sunwayTex = makeTex(512, 1024, (g, w, h) => {
    const topG = g.createLinearGradient(0, 0, 0, 246);
    topG.addColorStop(0, '#d8eef8');
    topG.addColorStop(1, '#ffffff');
    g.fillStyle = topG;
    g.fillRect(0, 0, w, 246);

    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillStyle = '#0e2d5c';
    g.font = '900 72px "Inter", Arial, sans-serif';
    fitFillText(g, 'SUNWAY', 26, 114, 340);
    g.fillStyle = '#1e3a5f';
    g.font = '800 24px "Inter", Arial, sans-serif';
    fitFillText(g, 'INTERNATIONAL SCHOOLS', 28, 174, 340);

    // Sunway heraldic crest shield
    const sx = 426;
    const sy = 122;
    g.save();
    g.beginPath();
    g.moveTo(sx - 44, sy - 58);
    g.lineTo(sx + 44, sy - 58);
    g.lineTo(sx + 44, sy + 6);
    g.quadraticCurveTo(sx + 42, sy + 52, sx, sy + 68);
    g.quadraticCurveTo(sx - 42, sy + 52, sx - 44, sy + 6);
    g.closePath();
    g.fillStyle = '#1d4ed8';
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = '#dc2626';
    g.fillRect(sx, sy - 58, 46, 62);
    g.fillRect(sx - 46, sy + 4, 46, 66);
    g.fillStyle = '#facc15';
    g.fillRect(sx - 46, sy - 3, 92, 10);
    g.fillRect(sx - 5, sy - 58, 10, 128);
    g.restore();
    g.strokeStyle = '#eab308';
    g.lineWidth = 6;
    g.stroke();
    g.fillStyle = '#eab308';
    g.beginPath();
    g.moveTo(sx - 28, sy - 64);
    g.lineTo(sx - 18, sy - 86);
    g.lineTo(sx, sy - 74);
    g.lineTo(sx + 18, sy - 86);
    g.lineTo(sx + 28, sy - 64);
    g.closePath();
    g.fill();
    g.restore();

    const midG = g.createLinearGradient(0, 246, 0, 738);
    midG.addColorStop(0, '#e11d2a');
    midG.addColorStop(0.55, '#d01624');
    midG.addColorStop(1, '#b5121f');
    g.fillStyle = midG;
    g.fillRect(0, 246, w, 492);

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#fde047';
    g.font = '900 84px "Inter", "Arial Black", Arial, sans-serif';
    fitFillText(g, 'OPEN DAY', w * 0.5, 366, w - 48);
    g.fillStyle = '#ffffff';
    g.font = '900 66px "Inter", Arial, sans-serif';
    fitFillText(g, '19 APRIL', w * 0.5, 504, w - 64);
    g.font = '800 44px "Inter", Arial, sans-serif';
    fitFillText(g, '10AM - 3PM', w * 0.5, 616, w - 80);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.fillRect(92, 682, w - 184, 4);

    // Base backing behind rotating bottom white LED panel
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 738, w, h - 738);
    g.fillStyle = '#dc1e2a';
    g.fillRect(0, h - 54, w, 54);
  }, { anisotropy: 6 });

  const sunwaySlideSpecs = [
    ['PERSONALISED', 'COUNSELLING'],
    ['IMMERSIVE', 'WORKSHOPS'],
    ['PROGRAMME', 'TALKS']
  ];
  const sunwaySlideTextures = sunwaySlideSpecs.map(([line1, line2], idx) =>
    makeTex(512, 286, (g, w, h) => {
      g.fillStyle = '#f8fafc';
      g.fillRect(0, 0, w, h);
      // Subtle top shadow separator from crimson middle band
      const topShadow = g.createLinearGradient(0, 0, 0, 14);
      topShadow.addColorStop(0, 'rgba(15, 23, 42, 0.14)');
      topShadow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      g.fillStyle = topShadow;
      g.fillRect(0, 0, w, 14);

      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#112a4d';
      g.font = '900 56px "Inter", Arial, sans-serif';
      fitFillText(g, line1, w * 0.5, 84, w - 52);
      g.fillStyle = '#1d3c6a';
      g.font = '900 54px "Inter", Arial, sans-serif';
      fitFillText(g, line2, w * 0.5, 154, w - 52);

      // Subtle pagination dots showing live rotating LED carousel
      for (let d = 0; d < 3; d++) {
        g.fillStyle = d === idx ? '#dc1e2a' : '#cbd5e1';
        g.beginPath();
        g.arc(w * 0.5 + (d - 1) * 26, 206, d === idx ? 6 : 4.5, 0, Math.PI * 2);
        g.fill();
      }

      // Red footer strip with website URL
      g.fillStyle = '#dc1e2a';
      g.fillRect(0, h - 54, w, 54);
      g.fillStyle = '#ffffff';
      g.font = '700 22px "Inter", Arial, sans-serif';
      fitFillText(g, 'sunwayschools.edu.my', w * 0.5, h - 27, w - 60);
    }, { anisotropy: 6 })
  );

  // 12. MRT Kajang Line Siemens Inspiro 4-Car Train Side Livery Texture (1024x256)
  const mrtCoachTex = makeTex(1024, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#edf1f5');
    bg.addColorStop(0.55, '#d9e0e7');
    bg.addColorStop(1, '#b6bfc8');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Roofline dark charcoal gutter & Kajang Line thin upper blue accent
    g.fillStyle = '#242d38';
    g.fillRect(0, 0, w, 20);
    g.fillStyle = '#1d4ed8';
    g.fillRect(0, 22, w, 10);

    // High-contrast dark tinted continuous passenger window ribbon
    g.fillStyle = '#121a24';
    g.fillRect(16, 44, w - 32, 114);
    const refG = g.createLinearGradient(0, 44, 0, 158);
    refG.addColorStop(0, 'rgba(196, 222, 242, 0.42)');
    refG.addColorStop(0.45, 'rgba(130, 164, 194, 0.14)');
    refG.addColorStop(1, 'rgba(10, 16, 24, 0.30)');
    g.fillStyle = refG;
    g.fillRect(16, 44, w - 32, 114);

    // 4 crisp double sliding door frames & mullions per coach
    for (let i = 0; i < 4; i++) {
      const dx = 86 + i * 240;
      g.strokeStyle = '#d4dce4';
      g.lineWidth = 7;
      g.strokeRect(dx, 40, 120, 178);
      g.fillStyle = '#2d3748';
      g.fillRect(dx + 58, 40, 5, 178);
      g.fillStyle = '#cfd7e0';
      g.fillRect(dx + 4, 156, 52, 60);
      g.fillRect(dx + 64, 156, 52, 60);
    }

    // Iconic RapidKL Kajang Line deep blue + emerald-green lower skirt bands
    g.fillStyle = '#1d4ed8';
    g.fillRect(0, 176, w, 20);
    g.fillStyle = '#059669';
    g.fillRect(0, 198, w, 14);
    g.fillStyle = '#334155';
    g.fillRect(0, 222, w, 34);
  });

  // 13. MRT Sculpted Aerodynamic Front Cab Face Texture (512x512 — crisp dark windshield & cowl!)
  const mrtCabTex = makeTex(512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#f4f7fa');
    bg.addColorStop(0.5, '#dce2e9');
    bg.addColorStop(1, '#b0bac4');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Bold silver-white contoured outer cowl ring around deep gloss-black Siemens Inspiro mask
    g.fillStyle = '#0e141c';
    g.beginPath();
    g.moveTo(64, 52);
    g.quadraticCurveTo(w * 0.5, 18, w - 64, 52);
    g.lineTo(w - 42, 356);
    g.quadraticCurveTo(w * 0.5, 396, 42, 356);
    g.closePath();
    g.fill();

    // Panoramic curved driver windshield w/ sunlit overcast sky specular gradient
    const wg = g.createLinearGradient(0, 96, 0, 286);
    wg.addColorStop(0, '#8ca8c0');
    wg.addColorStop(0.38, '#2d3f54');
    wg.addColorStop(1, '#0b121c');
    g.fillStyle = wg;
    g.beginPath();
    g.moveTo(86, 114);
    g.quadraticCurveTo(w * 0.5, 86, w - 86, 114);
    g.lineTo(w - 72, 286);
    g.quadraticCurveTo(w * 0.5, 304, 72, 286);
    g.closePath();
    g.fill();

    // Glowing amber destination LED display
    g.fillStyle = '#d97706';
    g.fillRect(148, 66, w - 296, 26);
    g.fillStyle = '#fef3c7';
    g.font = '900 18px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    fitFillText(g, 'KAJANG LINE', w * 0.5, 80, w - 310);

    // RapidKL MRT badge
    g.fillStyle = '#ef4444';
    g.fillRect(w * 0.5 - 40, 310, 38, 20);
    g.fillStyle = '#2563eb';
    g.fillRect(w * 0.5 + 2, 310, 38, 20);

    // Twin warm-white LED headlight clusters
    for (const hx of [98, w - 98]) {
      g.fillStyle = '#fef9c3';
      g.beginPath();
      g.ellipse(hx, 354, 34, 15, 0, 0, Math.PI * 2);
      g.fill();
    }

    // Lower front coupler apron & Kajang Line stripes
    g.fillStyle = '#1d4ed8';
    g.fillRect(28, 412, w - 56, 22);
    g.fillStyle = '#059669';
    g.fillRect(28, 438, w - 56, 14);
    g.fillStyle = '#2b333d';
    g.fillRect(150, 456, w - 300, 46);
  });

  // 14. Automotive PBR Side Greenhouse Texture (512x128 — tinted windows, A/B/C pillars & chrome trim!)
  const carSideGlassTex = makeTex(512, 128, (g, w, h) => {
    // Dark smoked automotive glass base w/ realistic overcast sky horizon reflection
    const wg = g.createLinearGradient(0, 0, 0, h);
    wg.addColorStop(0, '#5a6d7e');
    wg.addColorStop(0.32, '#243140');
    wg.addColorStop(0.55, '#141c26');
    wg.addColorStop(1, '#0b1016');
    g.fillStyle = wg;
    g.fillRect(0, 0, w, h);

    // Diagonal sky reflection highlight streak across side glass
    g.fillStyle = 'rgba(220, 236, 250, 0.22)';
    g.beginPath();
    g.moveTo(70, 0);
    g.lineTo(175, 0);
    g.lineTo(125, h);
    g.lineTo(25, h);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(295, 0);
    g.lineTo(365, 0);
    g.lineTo(320, h);
    g.lineTo(255, h);
    g.closePath();
    g.fill();

    // Matte-black structural A-pillar (right), B-pillar (center), C-pillar (left)
    g.fillStyle = '#181c22';
    g.fillRect(0, 0, 26, h);         // C-pillar
    g.fillRect(232, 0, 32, h);       // B-pillar dividing front/rear side doors
    g.fillRect(w - 28, 0, 28, h);    // A-pillar
    g.fillRect(0, 0, w, 12);         // Upper roof gutter weatherstrip

    // Crisp brushed chrome lower window beltline molding
    g.fillStyle = '#cbd5e1';
    g.fillRect(0, h - 10, w, 6);
    g.fillStyle = '#14181e';
    g.fillRect(0, h - 4, w, 4);
  });

  // 15. Automotive PBR Windshield / Rear Glass Texture (256x128 — reflective tinted glass!)
  const carWindshieldTex = makeTex(256, 128, (g, w, h) => {
    const wg = g.createLinearGradient(0, 0, 0, h);
    wg.addColorStop(0, '#7c96ae');
    wg.addColorStop(0.40, '#2a394a');
    wg.addColorStop(1, '#0d131a');
    g.fillStyle = wg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(235, 245, 255, 0.24)';
    g.beginPath();
    g.moveTo(30, 0);
    g.lineTo(118, 0);
    g.lineTo(84, h);
    g.lineTo(10, h);
    g.closePath();
    g.fill();
    // Black frit perimeter border & subtle wiper blade at bottom
    g.strokeStyle = '#10141a';
    g.lineWidth = 14;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#10141a';
    g.fillRect(38, h - 18, 96, 5);
  });

  // 16. Sculpted 5-Spoke Alloy Wheel Rim Texture (128x128)
  const wheelRimTex = makeTex(128, 128, (g, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    g.fillStyle = '#181b20';
    g.fillRect(0, 0, w, h);
    // Dark rubber tire sidewall
    g.fillStyle = '#20242a';
    g.beginPath();
    g.arc(cx, cy, 62, 0, Math.PI * 2);
    g.fill();
    // Recessed dark brake-rotor cavity
    g.fillStyle = '#12151a';
    g.beginPath();
    g.arc(cx, cy, 42, 0, Math.PI * 2);
    g.fill();
    // Silver machined alloy rim lip
    g.strokeStyle = '#d4dce4';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx, cy, 40, 0, Math.PI * 2);
    g.stroke();
    // 5 metallic alloy spokes
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 7;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38);
      g.stroke();
    }
    g.fillStyle = '#94a3b8';
    g.beginPath();
    g.arc(cx, cy, 10, 0, Math.PI * 2);
    g.fill();
  });

  // 17. Lebuh Bandar Utama Sunlit Intersection Asphalt Texture (1024x1024)
  //     Rich macro asphalt grain, curved tire-wear tracks, weathered yellow box
  //     junction & crisp soft-edged viaduct cast shadow!
  const intersectionTex = makeTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#8b8e90';
    g.fillRect(0, 0, w, h);

    // Macro weathered asphalt patches & subtle tonal variation (breaks flat CG look!)
    for (let i = 0; i < 110; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const rx = 28 + rand() * 72;
      const ry = 22 + rand() * 58;
      g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(24,28,32,0.048)';
      g.beginPath();
      g.ellipse(px, py, rx, ry, rand() * 3.14, 0, Math.PI * 2);
      g.fill();
    }

    // Fine realistic Malaysian asphalt aggregate grain
    for (let i = 0; i < 4200; i++) {
      g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(22,26,30,0.08)';
      g.fillRect(rand() * w, rand() * h, 2 + rand() * 6, 2 + rand() * 6);
    }

    // Subtle hairline tarmac expansion seams & curved tire-wear tracks across crossing lanes
    g.strokeStyle = 'rgba(30, 34, 40, 0.22)';
    g.lineWidth = 2;
    for (const sx of [240, 610]) {
      g.beginPath();
      g.moveTo(sx, 0);
      g.lineTo(sx + 18, h);
      g.stroke();
    }
    g.strokeStyle = 'rgba(38, 42, 48, 0.18)';
    g.lineWidth = 28;
    for (const ly of [330, 440, 560, 680]) {
      g.beginPath();
      g.moveTo(0, ly);
      g.quadraticCurveTo(w * 0.5, ly - 16, w, ly + 8);
      g.stroke();
    }
    // Curved left-turn oil/tire-wear ribbon entering receding highway under viaduct
    g.strokeStyle = 'rgba(32, 36, 42, 0.20)';
    g.lineWidth = 38;
    g.beginPath();
    g.moveTo(420, 740);
    g.quadraticCurveTo(560, 460, 860, 120);
    g.stroke();

    // Weathered, realistically desaturated Malaysian YELLOW-HATCHED BOX JUNCTION!
    const bx = 135;
    const by = 290;
    const bw = 490;
    const bh = 420;
    g.save();
    g.beginPath();
    g.rect(bx, by, bw, bh);
    g.clip();
    g.strokeStyle = 'rgba(198, 170, 84, 0.58)';
    g.lineWidth = 5;
    for (let k = -bh; k < bw + bh; k += 56) {
      g.beginPath();
      g.moveTo(bx + k, by);
      g.lineTo(bx + k + bh, by + bh);
      g.stroke();
      g.beginPath();
      g.moveTo(bx + k + bh, by);
      g.lineTo(bx + k, by + bh);
      g.stroke();
    }
    g.restore();
    g.strokeStyle = 'rgba(202, 174, 88, 0.65)';
    g.lineWidth = 7;
    g.strokeRect(bx, by, bw, bh);

    // Crisp weathered white lane markings, stop bars & directional arrows (albedo <= 0.80 -> zero bloom!)
    g.fillStyle = 'rgba(208, 214, 220, 0.72)';
    g.fillRect(640, 310, 12, 380);
    g.strokeStyle = 'rgba(208, 214, 220, 0.68)';
    g.lineWidth = 6;
    g.setLineDash([28, 26]);
    for (const ly of [405, 515, 625]) {
      g.beginPath();
      g.moveTo(670, ly);
      g.lineTo(w, ly);
      g.stroke();
    }
    g.setLineDash([]);

    for (const [ax, ay] of [[750, 665], [750, 765], [520, 815]]) {
      g.fillStyle = 'rgba(208, 214, 220, 0.70)';
      g.fillRect(ax - 36, ay - 5, 60, 10);
      g.beginPath();
      g.moveTo(ax - 56, ay);
      g.lineTo(ax - 28, ay - 18);
      g.lineTo(ax - 28, ay + 18);
      g.closePath();
      g.fill();
    }

    // Rich, realistic SOFT-EDGED VIADUCT CAST SHADOW sweeping diagonally across intersection!
    const sh = g.createLinearGradient(40, 40, 460, 560);
    sh.addColorStop(0.0, 'rgba(20, 24, 30, 0.70)');
    sh.addColorStop(0.45, 'rgba(24, 28, 34, 0.56)');
    sh.addColorStop(0.78, 'rgba(28, 32, 38, 0.24)');
    sh.addColorStop(1.0, 'rgba(28, 32, 38, 0.0)');
    g.fillStyle = sh;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w, 0);
    g.lineTo(w, 290);
    g.lineTo(0, 610);
    g.closePath();
    g.fill();
  });

  // 18. Seamless Weathered Highway Asphalt Texture (512x512 — extending crisp lane markings past piers!)
  const highwayAsphaltTex = makeTex(512, 512, (g, w, h) => {
    g.fillStyle = '#828588';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) {
      g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(20,24,30,0.08)';
      g.fillRect(rand() * w, rand() * h, 3 + rand() * 7, 3 + rand() * 7);
    }
    // Dual dark worn tire tracks along each receding lane
    g.fillStyle = 'rgba(34, 38, 44, 0.22)';
    for (const tx of [w * 0.16, w * 0.30, w * 0.58, w * 0.74]) {
      g.fillRect(tx, 0, 26, h);
    }
    // Crisp continuous shoulder lines & 2 dashed multi-lane dividers extending all the way past Pier 1 & 2!
    g.fillStyle = 'rgba(212, 218, 224, 0.76)';
    g.fillRect(16, 0, 9, h);
    g.fillRect(w - 25, 0, 9, h);
    g.strokeStyle = 'rgba(214, 220, 226, 0.78)';
    g.lineWidth = 8;
    g.setLineDash([42, 30]);
    for (const lx of [w * 0.36, w * 0.66]) {
      g.beginPath();
      g.moveTo(lx, 0);
      g.lineTo(lx, h);
      g.stroke();
    }
    g.setLineDash([]);
  }, { repeatX: 1, repeatY: 4 });

  // 19. Bottom-left diagonal weathered white zebra crossing decal texture (albedo <= 0.80 -> zero neon glow!)
  const zebraTex = makeTex(512, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(206, 212, 218, 0.84)';
    for (let x = 18; x < w - 18; x += 58) g.fillRect(x, 14, 34, h - 28);
    // Subtle dark tire-scuff tracks wearing across the painted zebra bars
    g.fillStyle = 'rgba(65, 70, 76, 0.26)';
    g.fillRect(0, 62, w, 28);
    g.fillRect(0, 152, w, 32);
  });

  // 20. Black-and-white Malaysian traffic signal pole stripes
  const stripedPoleTex = makeTex(64, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 32) {
      g.fillStyle = (y / 32) % 2 === 0 ? '#e6eaee' : '#1b2028';
      g.fillRect(0, y, w, 32);
    }
  }, { repeatX: 1, repeatY: 2 });

  // 21. Yellow diamond Malaysian road warning sign texture
  const diamondSignTex = makeTex(128, 128, (g, w, h) => {
    g.fillStyle = '#eab308';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#18181b';
    g.lineWidth = 10;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#18181b';
    g.beginPath();
    g.moveTo(64, 24);
    g.lineTo(90, 56);
    g.lineTo(74, 56);
    g.lineTo(74, 102);
    g.lineTo(54, 102);
    g.lineTo(54, 56);
    g.lineTo(38, 56);
    g.closePath();
    g.fill();
  });

  // 22. Alpha-tested botanical tropical leaf-cluster textures (3 authentic palettes!)
  function makeFoliageTex(colors, twigHex) {
    return makeTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = twigHex;
      g.lineCap = 'round';
      for (let b = 0; b < 9; b++) {
        const ang = -Math.PI * 0.5 + (b - 4) * 0.28 + (rand() - 0.5) * 0.16;
        const len = 135 + rand() * 85;
        g.lineWidth = 6 + rand() * 5;
        g.beginPath();
        g.moveTo(w * 0.5 + (rand() - 0.5) * 32, h * 0.72);
        g.quadraticCurveTo(
          w * 0.5 + Math.cos(ang) * len * 0.55,
          h * 0.65 + Math.sin(ang) * len * 0.55,
          w * 0.5 + Math.cos(ang) * len,
          h * 0.62 + Math.sin(ang) * len
        );
        g.stroke();
      }
      for (let i = 0; i < 195; i++) {
        const a = rand() * Math.PI * 2;
        const dist = Math.pow(rand(), 0.72) * (w * 0.41);
        const lx = w * 0.5 + Math.cos(a) * dist;
        const ly = h * 0.48 + Math.sin(a) * dist * 0.88;
        const len = 24 + rand() * 34;
        const wid = 10 + rand() * 14;
        const rot = a + (rand() - 0.5) * 1.1;
        const topBias = ly < h * 0.44 ? 1 : 0;
        const colIdx = Math.min(colors.length - 1, Math.floor(rand() * colors.length * 0.8 + topBias));
        g.save();
        g.translate(lx, ly);
        g.rotate(rot);
        g.fillStyle = colors[colIdx];
        g.beginPath();
        g.moveTo(-len * 0.5, 0);
        g.quadraticCurveTo(0, -wid, len * 0.5, 0);
        g.quadraticCurveTo(0, wid, -len * 0.5, 0);
        g.closePath();
        g.fill();
        g.strokeStyle = 'rgba(255,255,235,0.16)';
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(-len * 0.4, 0);
        g.lineTo(len * 0.4, 0);
        g.stroke();
        g.restore();
      }
    });
  }

  const foliageLushTex = makeFoliageTex(['#1c3820', '#274c28', '#366332', '#4c7b3c', '#688f46'], '#3b2c20');
  const foliageWarmTex = makeFoliageTex(['#264022', '#39592b', '#567536', '#7a8a3d', '#969c46'], '#403022');
  const foliageRedTex = makeFoliageTex(['#3b2422', '#592d2a', '#753935', '#4c462c', '#8c4a42'], '#38261e');

  // 23. Soft Atmospheric-Haze Distant PJ / Damansara High-Rise Curtain-Wall Texture (256x512)
  function makeSkylineTex(baseHex, glassHex, bandHex) {
    return makeTex(256, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, baseHex);
      bg.addColorStop(1, '#c8d3de');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      const floors = 24;
      const fh = h / floors;
      for (let f = 0; f < floors; f++) {
        const y = f * fh;
        g.fillStyle = bandHex;
        g.fillRect(0, y, w, 5);
        for (let c = 0; c < 6; c++) {
          g.fillStyle = (f + c) % 3 === 0 ? 'rgba(255,255,255,0.22)' : glassHex;
          g.fillRect(c * (w / 6) + 4, y + 6, w / 6 - 8, fh - 8);
        }
      }
      // Subtle tropical atmospheric mist veil for realistic 1km skyline depth
      g.fillStyle = 'rgba(210, 224, 236, 0.28)';
      g.fillRect(0, 0, w, h);
    });
  }

  const skylineBlueTex = makeSkylineTex('#9ab0c2', '#6d879c', '#cfdbe4');
  const skylineWhiteTex = makeSkylineTex('#dfe7ee', '#9eb2c2', '#f0f5f9');

  // 24. Dark-Charcoal 1UE Wing Upper Wall Texture w/ ACP joints
  const ueCharcoalWallTex = makeTex(512, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#787e85');
    bg.addColorStop(0.55, '#646a71');
    bg.addColorStop(1, '#4e545b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(28, 32, 38, 0.30)';
    g.lineWidth = 3;
    for (let x = 0; x < w; x += 64) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
    }
    for (let y = 0; y < h; y += 86) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
  });

  // 25. Small blue/white 'NORTH E →' parking entrance sign below 1UE pylon
  const northESignTex = makeTex(256, 64, (g, w, h) => {
    g.fillStyle = '#1e3a5f';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f8fafc';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 30px "Inter", Arial, sans-serif';
    fitFillText(g, 'NORTH  E  →', w * 0.5, h * 0.5, w - 24);
  });

  // --------------------------------------------------------------------------
  // SHARED CALIBRATED STANDARD PBR MATERIALS (Lean Draw-Call Pool!)
  // --------------------------------------------------------------------------
  const cloudSkyMat = new THREE.MeshBasicMaterial({
    map: cloudSkyTex,
    transparent: true,
    depthWrite: false,
    fog: false,
    side: THREE.BackSide
  });
  const concreteLightMat = new THREE.MeshStandardMaterial({ color: '#c6cbd0', roughness: 0.84, metalness: 0.04 });
  const concreteMidMat = new THREE.MeshStandardMaterial({ map: girderConcreteTex, roughness: 0.86, metalness: 0.05 });
  const concreteShadowMat = new THREE.MeshStandardMaterial({ color: '#454b52', roughness: 0.90, metalness: 0.05 });
  const concretePierMat = new THREE.MeshStandardMaterial({ color: '#a0a6ac', roughness: 0.84, metalness: 0.04 });
  const concretePierShadeMat = new THREE.MeshStandardMaterial({ color: '#686f77', roughness: 0.88, metalness: 0.04 });
  const parapetRibMat = new THREE.MeshStandardMaterial({ map: ribbedParapetTex, roughness: 0.82, metalness: 0.05 });
  const acousticBarrierMat = new THREE.MeshStandardMaterial({ map: acousticBarrierTex, roughness: 0.58, metalness: 0.36, side: THREE.DoubleSide });
  const retainingWallMat = new THREE.MeshStandardMaterial({ map: retainingWallTex, roughness: 0.88, metalness: 0.04 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.42, metalness: 0.72 });
  const steelGalvMat = new THREE.MeshStandardMaterial({ color: '#b8c0c8', roughness: 0.32, metalness: 0.80 });
  const railSteelMat = new THREE.MeshStandardMaterial({ color: '#586068', roughness: 0.38, metalness: 0.78 });
  const ballastMat = new THREE.MeshStandardMaterial({ color: '#474340', roughness: 0.95, metalness: 0.02 });

  const pylonFaceMat = new THREE.MeshStandardMaterial({
    map: heroPylonTex,
    emissive: '#ffffff',
    emissiveMap: heroPylonTex,
    emissiveIntensity: 0.08,
    roughness: 0.42,
    metalness: 0.14
  });
  const pylonTrimMat = new THREE.MeshStandardMaterial({ color: '#b6bdc5', roughness: 0.38, metalness: 0.32 });
  const ueCharcoalMat = new THREE.MeshStandardMaterial({ map: ueCharcoalWallTex, roughness: 0.64, metalness: 0.16 });
  const ueDarkRecessMat = new THREE.MeshStandardMaterial({ color: '#20252c', roughness: 0.78, metalness: 0.12 });
  const ueOrangeTrimMat = new THREE.MeshStandardMaterial({
    color: '#f58220',
    emissive: '#f58220',
    emissiveIntensity: 0.18,
    roughness: 0.36,
    metalness: 0.12
  });
  const uePinkTrimMat = new THREE.MeshStandardMaterial({
    color: '#e8648c',
    emissive: '#e8648c',
    emissiveIntensity: 0.16,
    roughness: 0.38,
    metalness: 0.10
  });
  const ueWalkGlassMat = new THREE.MeshStandardMaterial({
    color: '#7a95a6',
    roughness: 0.14,
    metalness: 0.48,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const warmWalkGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe8c2',
    emissive: '#ffcf86',
    emissiveIntensity: 0.95,
    roughness: 0.38
  });

  const creamStoneMat = new THREE.MeshStandardMaterial({ color: '#dfd2bc', roughness: 0.76, metalness: 0.04 });
  const creamCapMat = new THREE.MeshStandardMaterial({ color: '#eae0cd', roughness: 0.72, metalness: 0.04 });
  const maroonStoneMat = new THREE.MeshStandardMaterial({ color: '#5c2a25', roughness: 0.72, metalness: 0.06 });
  const monumentFaceMat = new THREE.MeshStandardMaterial({ map: monumentPanelTex, roughness: 0.52, metalness: 0.16 });
  const monumentWingMat = new THREE.MeshStandardMaterial({ map: monumentWingTex, roughness: 0.56, metalness: 0.12 });

  const sunwayFaceMat = new THREE.MeshStandardMaterial({
    map: sunwayTex,
    emissive: '#ffffff',
    emissiveMap: sunwayTex,
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.06
  });
  const sunwaySlideMat = new THREE.MeshStandardMaterial({
    map: sunwaySlideTextures[0],
    emissive: '#ffffff',
    emissiveMap: sunwaySlideTextures[0],
    emissiveIntensity: 0.30,
    roughness: 0.24,
    metalness: 0.06
  });

  const asphaltMainMat = new THREE.MeshStandardMaterial({ map: intersectionTex, roughness: 0.84, metalness: 0.04 });
  const highwayAsphaltMat = new THREE.MeshStandardMaterial({ map: highwayAsphaltTex, roughness: 0.86, metalness: 0.04 });
  const asphaltShadeMat = new THREE.MeshStandardMaterial({ color: '#585d63', roughness: 0.88, metalness: 0.04 });
  const zebraMat = new THREE.MeshStandardMaterial({ map: zebraTex, transparent: true, depthWrite: false, roughness: 0.78 });
  const curbConcreteMat = new THREE.MeshStandardMaterial({ color: '#c8cac6', roughness: 0.82, metalness: 0.04 });
  const stripedPoleMat = new THREE.MeshStandardMaterial({ map: stripedPoleTex, roughness: 0.46, metalness: 0.36 });
  const diamondSignMat = new THREE.MeshStandardMaterial({ map: diamondSignTex, roughness: 0.38, metalness: 0.18 });
  const turfGroundMat = new THREE.MeshStandardMaterial({ map: hillsideCanopyTex, roughness: 0.94, metalness: 0.02 });
  const hillHazeMat = new THREE.MeshStandardMaterial({ color: '#6b8072', roughness: 0.96, metalness: 0.0 });
  const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, roughness: 0.94, metalness: 0.02 });

  const foliageLushMat = new THREE.MeshStandardMaterial({
    map: foliageLushTex,
    alphaTest: 0.42,
    roughness: 0.84,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const foliageWarmMat = new THREE.MeshStandardMaterial({
    map: foliageWarmTex,
    alphaTest: 0.42,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const foliageRedMat = new THREE.MeshStandardMaterial({
    map: foliageRedTex,
    alphaTest: 0.42,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide
  });

  const mrtSideMat = new THREE.MeshStandardMaterial({ map: mrtCoachTex, roughness: 0.26, metalness: 0.44 });
  const mrtCabMat = new THREE.MeshStandardMaterial({ map: mrtCabTex, roughness: 0.20, metalness: 0.48 });
  const mrtRoofMat = new THREE.MeshStandardMaterial({ color: '#d0d7df', roughness: 0.32, metalness: 0.54 });
  const mrtBellowMat = new THREE.MeshStandardMaterial({ color: '#242930', roughness: 0.86, metalness: 0.08 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fef08a', emissiveIntensity: 1.50, roughness: 0.18 });
  const taillightMat = new THREE.MeshStandardMaterial({ color: '#dc2626', emissive: '#ef4444', emissiveIntensity: 1.35, roughness: 0.22 });
  const sigRedMat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', emissiveIntensity: 1.45, roughness: 0.2 });
  const sigGreenMat = new THREE.MeshStandardMaterial({ color: '#22c55e', emissive: '#22c55e', emissiveIntensity: 1.45, roughness: 0.2 });

  const carSideGlassMat = new THREE.MeshStandardMaterial({ map: carSideGlassTex, roughness: 0.10, metalness: 0.72 });
  const carWindshieldMat = new THREE.MeshStandardMaterial({ map: carWindshieldTex, roughness: 0.08, metalness: 0.74 });
  const wheelRimMat = new THREE.MeshStandardMaterial({ map: wheelRimTex, roughness: 0.48, metalness: 0.45 });
  const tireTreadMat = new THREE.MeshStandardMaterial({ color: '#181b20', roughness: 0.90, metalness: 0.04 });

  // Shared botanical foliage cluster builder (textured furrowed dark-bark trunks + multi-plane leaf cards!)
  const leafCardGeo = new THREE.PlaneGeometry(1, 1);
  const trunkCylGeo = new THREE.CylinderGeometry(0.13, 0.22, 1.0, 6);

  function addBotanicalTree(x, y, z, scale, mat, trunkH = 3.2, detailedBranches = true) {
    addStatic(trunkCylGeo, barkMat, x, y + trunkH * 0.5, z, 0, 0, 0, scale, trunkH, scale);
    if (detailedBranches) {
      addStatic(trunkCylGeo, barkMat, x + 0.40 * scale, y + trunkH + 0.62 * scale, z - 0.14 * scale, 0.12, 0, -0.46, scale * 0.58, 1.75 * scale, scale * 0.58);
      addStatic(trunkCylGeo, barkMat, x - 0.36 * scale, y + trunkH + 0.52 * scale, z + 0.20 * scale, -0.14, 0, 0.48, scale * 0.54, 1.55 * scale, scale * 0.54);
    }

    const cards = [
      [0.0, 0.35, 0.0, 4.7, 3.8, 0.22, 0.32],
      [0.0, 0.45, 0.0, 4.5, 3.7, -0.18, 1.36],
      [0.0, 0.55, 0.0, 4.3, 3.5, 0.14, 2.38],
      [-1.30, 0.08, 0.42, 3.3, 2.8, 0.25, 0.65],
      [1.30, 0.18, -0.38, 3.4, 2.9, -0.22, 1.75],
      [0.25, 1.22, 0.35, 3.5, 2.7, 0.35, 0.92],
      [-0.62, 1.12, -0.62, 3.2, 2.6, -0.28, 2.10],
      [0.92, -0.32, 0.72, 2.8, 2.3, 0.18, 0.20],
      [-0.92, -0.28, -0.52, 2.7, 2.2, -0.16, 1.48]
    ];
    for (const [ox, oy, oz, cw, ch, rx, ry] of cards) {
      addStatic(
        leafCardGeo,
        mat,
        x + ox * scale,
        y + trunkH + (1.15 + oy) * scale,
        z + oz * scale,
        rx,
        ry,
        0,
        cw * scale,
        ch * scale,
        1
      );
    }
  }

  function addShrubCluster(x, y, z, scale, mat) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + 0.25;
      addStatic(leafCardGeo, mat, x, y + 0.85 * scale, z, 0.22, a, 0, 2.4 * scale, 1.8 * scale, 1);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 0: DISTANT OVERCAST SLATE-GREY MALAYSIAN SKY CANOPY
  //          (Curved sky arc strictly behind skyline at r=235m, 100% EXT!)
  // --------------------------------------------------------------------------
  {
    const cloudArcGeo = new THREE.CylinderGeometry(235, 235, 195, 18, 1, true, -0.92, 1.84);
    const cloudMesh = new THREE.Mesh(cloudArcGeo, cloudSkyMat);
    cloudMesh.position.set(-214.0, 104.0, 38.0);
    // Aim center of arc along camera forward yaw (0.32 -> -Z rotated +0.32 around Y)
    cloudMesh.rotation.set(0, Math.PI + 0.32, 0);
    cloudMesh.renderOrder = -10;
    group.add(cloudMesh);
  }

  // --------------------------------------------------------------------------
  // LAYER 1: EXTERIOR GROUND, LAYERED LUSH PJ HILLSIDE & PITCHED-ROOF HOUSES,
  //          AND DISTANT PETALING JAYA / DAMANSARA SKYLINE (100% EXT!)
  // --------------------------------------------------------------------------
  const streetY = 0.0;
  {
    // Textured forested ground verge west of 1UE (x = -380..-196, z = -150..+45)
    addStatic(new THREE.PlaneGeometry(184, 195), turfGroundMat, -288.0, streetY - 0.14, -52.5, -Math.PI * 0.5);

    // Textured leafy hillside terrace supporting PJ bungalows (zero flat pastel-green wedge!)
    addStatic(new THREE.BoxGeometry(68, 14.5, 58), turfGroundMat, -310, 7.2, -14);

    // Layered lush distant forested hillside canopy covering sx = 0..46% behind PJ houses & trees!
    for (const [hx, hy, hz, sc, mat] of [
      [-342, 16.5, -18, 3.8, foliageLushMat],
      [-330, 17.2, -32, 4.0, foliageWarmMat],
      [-316, 17.0, -46, 4.0, foliageLushMat],
      [-300, 16.4, -58, 3.8, foliageLushMat],
      [-284, 15.8, -68, 3.6, foliageWarmMat],
      [-268, 15.2, -76, 3.5, foliageLushMat],
      [-254, 14.8, -82, 3.3, foliageLushMat]
    ]) {
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI + 0.25;
        addStatic(leafCardGeo, mat, hx, hy + 2.2 * sc, hz, 0.14, a, 0, 5.2 * sc, 3.8 * sc, 1);
      }
    }

    // Authentic PJ pitched-roof terraced houses & corner bungalow peeking over left viaduct
    const houseCreamMat = new THREE.MeshStandardMaterial({ color: '#dcd5ca', roughness: 0.80 });
    const houseDarkRoofMat = new THREE.MeshStandardMaterial({ color: '#393d42', roughness: 0.74, metalness: 0.08 });
    const houseTerraRoofMat = new THREE.MeshStandardMaterial({ color: '#b45c42', roughness: 0.76, metalness: 0.05 });
    const houseEaveMat = new THREE.MeshStandardMaterial({ color: '#e2dcd2', roughness: 0.74 });

    const pjHouses = [
      { x: -306, y: 14.5, z: -15.5, w: 12.5, h: 5.2, d: 10.5, roofMat: houseDarkRoofMat, doubleTier: true },
      { x: -317, y: 14.2, z: -9.5, w: 10.5, h: 4.8, d: 9.2, roofMat: houseTerraRoofMat, doubleTier: false },
      { x: -324, y: 14.4, z: -3.5, w: 10.0, h: 4.6, d: 9.0, roofMat: houseTerraRoofMat, doubleTier: false },
      { x: -297, y: 14.2, z: -22.5, w: 9.8, h: 4.6, d: 8.8, roofMat: houseDarkRoofMat, doubleTier: false }
    ];
    const hipRoofGeo = new THREE.ConeGeometry(1.0, 1.0, 4);
    for (const h of pjHouses) {
      addStatic(new THREE.BoxGeometry(h.w, h.h, h.d), houseCreamMat, h.x, h.y + h.h * 0.5, h.z, 0, 0.32, 0);
      addStatic(new THREE.BoxGeometry(h.w + 0.8, 0.35, h.d + 0.8), houseEaveMat, h.x, h.y + h.h + 0.15, h.z, 0, 0.32, 0);
      addStatic(hipRoofGeo, h.roofMat, h.x, h.y + h.h + 1.85, h.z, 0, 0.32 + Math.PI * 0.25, 0, h.w * 0.78, 3.2, h.d * 0.78);
      if (h.doubleTier) {
        addStatic(new THREE.BoxGeometry(h.w * 0.62, 0.28, h.d * 0.62), houseEaveMat, h.x, h.y + h.h + 2.8, h.z, 0, 0.32, 0);
        addStatic(hipRoofGeo, h.roofMat, h.x, h.y + h.h + 4.1, h.z, 0, 0.32 + Math.PI * 0.25, 0, h.w * 0.48, 2.4, h.d * 0.48);
      }
    }

    // Dense multi-layered Malaysian rain-tree treeline + lower understory canopy sealing all gaps (sx = 0..50%)!
    const bgTreeline = [
      [-328, 12.6, 2, 2.6, foliageLushMat],
      [-318, 12.6, -2, 2.5, foliageWarmMat],
      [-309, 12.5, -7, 2.5, foliageLushMat],
      [-298, 12.2, -6, 2.6, foliageLushMat],
      [-292, 12.0, -18, 2.8, foliageLushMat],
      [-283, 12.0, -24, 3.0, foliageWarmMat],
      [-274, 11.8, -32, 3.1, foliageLushMat],
      [-266, 11.5, -42, 2.9, foliageLushMat],
      [-258, 11.2, -52, 2.8, foliageWarmMat],
      [-250, 11.0, -60, 2.6, foliageLushMat],
      [-286, 12.4, -6, 2.7, foliageLushMat],
      [-278, 11.8, -14, 2.6, foliageWarmMat]
    ];
    for (const [tx, ty, tz, sc, mat] of bgTreeline) {
      addBotanicalTree(tx, ty, tz, sc, mat, 1.5 * sc, false);
    }

    // Distant PJ / Damansara High-Rise Skyline Towers (softened atmospheric haze!)
    const skyBlueMat = new THREE.MeshStandardMaterial({ map: skylineBlueTex, roughness: 0.52, metalness: 0.22 });
    const skyWhiteMat = new THREE.MeshStandardMaterial({ map: skylineWhiteTex, roughness: 0.52, metalness: 0.16 });
    const skyCrownMat = new THREE.MeshStandardMaterial({ color: '#8698a8', roughness: 0.58, metalness: 0.26 });

    const ltX = -307.0;
    const ltZ = -84.0;
    addStatic(new THREE.BoxGeometry(14.5, 48.0, 11.0), skyBlueMat, ltX, 24.0, ltZ, 0, 0.28, 0);
    addStatic(new THREE.BoxGeometry(10.0, 46.0, 9.5), skyBlueMat, ltX + 10.5, 23.0, ltZ - 3.0, 0, 0.28, 0);
    addStatic(new THREE.BoxGeometry(22.0, 3.2, 12.0), skyCrownMat, ltX + 4.5, 49.0, ltZ - 1.5, 0, 0.28, 0);
    addStatic(new THREE.BoxGeometry(0.42, 7.5, 0.42), steelDarkMat, ltX + 2.0, 54.0, ltZ);
    addStatic(new THREE.BoxGeometry(9.0, 0.32, 0.32), steelDarkMat, ltX + 5.5, 57.2, ltZ, 0, 0.2, 0);

    addStatic(new THREE.BoxGeometry(4.5, 54.0, 4.5), skyWhiteMat, -396.0, 27.0, -34.0);

    const rTowers = [
      { x: -242.0, z: -116.0, w: 14.0, h: 48.0, d: 10.5, mat: skyWhiteMat },
      { x: -214.0, z: -119.0, w: 9.5, h: 42.0, d: 9.0, mat: skyWhiteMat },
      { x: -202.0, z: -120.0, w: 12.0, h: 40.0, d: 10.0, mat: skyWhiteMat },
      { x: -195.8, z: -124.0, w: 11.0, h: 41.0, d: 9.5, mat: skyBlueMat }
    ];
    for (const t of rTowers) {
      addStatic(new THREE.BoxGeometry(t.w, t.h, t.d), t.mat, t.x, t.h * 0.5, t.z, 0, 0.32, 0);
      addStatic(new THREE.BoxGeometry(t.w * 0.72, 2.2, t.d * 0.72), skyCrownMat, t.x, t.h + 1.1, t.z, 0, 0.32, 0);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 2: VERTICAL 'SUNWAY INTERNATIONAL SCHOOLS OPEN DAY' BILLBOARD
  //          w/ Live Rotating Bottom White LED Panel
  // --------------------------------------------------------------------------
  let lastSunwaySlideIdx = 0;
  {
    const sbG = new THREE.Group();
    sbG.position.set(-270.4, streetY, -0.5);
    sbG.rotation.set(0, 0.54, 0);
    group.add(sbG);

    addStatic(new THREE.CylinderGeometry(0.55, 0.72, 23.5, 10), steelDarkMat, 0, 11.75, -0.25, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.BoxGeometry(7.2, 0.75, 1.35), steelDarkMat, 0, 21.6, -0.1, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.BoxGeometry(11.0, 17.4, 1.15), steelDarkMat, 0, 30.6, 0, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.BoxGeometry(11.2, 0.28, 1.25), steelGalvMat, 0, 39.38, 0, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.BoxGeometry(11.2, 0.28, 1.25), steelGalvMat, 0, 21.82, 0, 0, 0, 0, 1, 1, 1, sbG);
    addStatic(new THREE.PlaneGeometry(10.55, 16.95), sunwayFaceMat, 0, 30.6, 0.61, 0, 0, 0, 1, 1, 1, sbG);
    // Dedicated rotating bottom white LED panel (covers bottom 286/1024 of the 16.95m screen)
    const slideH = 16.95 * (286 / 1024);
    const slideCenterY = 30.6 - 16.95 * 0.5 + slideH * 0.5;
    const sunwaySlideMesh = addStatic(new THREE.PlaneGeometry(10.55, slideH), sunwaySlideMat, 0, slideCenterY, 0.625, 0, 0, 0, 1, 1, 1, sbG);
    sunwaySlideMesh.userData.noMerge = true;
    sunwaySlideMesh.userData.animated = true;
    animatedObjects.push(sunwaySlideMesh);
    addStatic(new THREE.BoxGeometry(0.18, 16.6, 0.25), steelGalvMat, 5.64, 30.6, 0.2, 0, 0, 0, 1, 1, 1, sbG);
  }

  // --------------------------------------------------------------------------
  // LAYER 3: BEVELED TRAPEZOIDAL CONCRETE MRT KAJANG LINE VIADUCT,
  //          VERTICALLY RIBBED PARAPET, OPEN-SPAN FLARED Y-PIERS (sx~60% & 70%),
  //          RIBBED METALLIC ACOUSTIC BARRIER w/ 3D H-BEAM POSTS &
  //          SCULPTED 4-CAR SIEMENS INSPIRO MRT TRAIN!
  // --------------------------------------------------------------------------
  let mrtTrainGroup = null;
  let mrtBaseZ = 0;
  {
    const viaA = new THREE.Vector3(-238.5, 11.4, 30.2);
    const viaB = new THREE.Vector3(-191.0, 19.6, -54.0);
    const viaDir = viaB.clone().sub(viaA);
    const viaLen = viaDir.length();
    const viaMid = viaA.clone().add(viaB).multiplyScalar(0.5);

    // Strictly right-handed basis (yAxis.y > +0.99 guaranteed!)
    const zAxis = viaDir.clone().normalize();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const xAxis = new THREE.Vector3().crossVectors(worldUp, zAxis).normalize();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
    const toCam = new THREE.Vector3(-214, 14.48, 38).sub(viaMid);
    const nearSign = xAxis.dot(toCam) >= 0 ? 1 : -1;
    const farSign = -nearSign;

    const viaBasis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    const viaQuat = new THREE.Quaternion().setFromRotationMatrix(viaBasis);

    const viaG = new THREE.Group();
    viaG.position.copy(viaMid);
    viaG.quaternion.copy(viaQuat);
    group.add(viaG);

    // A. Extruded Beveled Trapezoidal Precast Concrete Box-Girder
    const girderShape = new THREE.Shape();
    girderShape.moveTo(-2.15, -2.85);
    girderShape.lineTo(2.15, -2.85);
    girderShape.lineTo(4.35, -0.58);
    girderShape.lineTo(4.35, 0.0);
    girderShape.lineTo(-4.35, 0.0);
    girderShape.lineTo(-4.35, -0.58);
    girderShape.closePath();

    const girderGeo = new THREE.ExtrudeGeometry(girderShape, { depth: viaLen, bevelEnabled: false, steps: 1 });
    girderGeo.translate(0, 0, -viaLen * 0.5);
    girderGeo.computeVertexNormals();
    addStatic(girderGeo, concreteMidMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, viaG);

    const bellyStripW = Math.hypot(4.35 - 2.15, 2.85 - 0.58);
    const bellyAngle = Math.atan2(2.85 - 0.58, 4.35 - 2.15);
    addStatic(new THREE.BoxGeometry(bellyStripW, 0.14, viaLen), concreteShadowMat, nearSign * 3.28, -1.72, 0, 0, 0, nearSign * bellyAngle, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(4.32, 0.12, viaLen), concreteShadowMat, 0, -2.84, 0, 0, 0, 0, 1, 1, 1, viaG);

    // B. Vertically Ribbed Precast Concrete Parapet Wall + Coping + Rails
    addStatic(new THREE.BoxGeometry(0.42, 1.88, viaLen), parapetRibMat, nearSign * 4.24, 0.94, 0, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.62, 0.24, viaLen), concreteLightMat, nearSign * 4.28, 1.98, 0, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.56, 0.20, viaLen), concreteLightMat, nearSign * 4.32, -0.04, 0, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.38, 1.25, viaLen), concreteLightMat, farSign * 4.22, 0.62, 0, 0, 0, 0, 1, 1, 1, viaG);

    // C. Track Deck Slab, Running Rails & Exposed Near Steel Walkway Rails
    addStatic(new THREE.BoxGeometry(7.9, 0.16, viaLen), ballastMat, 0, 0.08, 0, 0, 0, 0, 1, 1, 1, viaG);
    for (const rx of [-2.45, -1.05, 1.05, 2.45]) {
      addStatic(new THREE.BoxGeometry(0.12, 0.16, viaLen), railSteelMat, rx, 0.22, 0, 0, 0, 0, 1, 1, 1, viaG);
    }
    addStatic(new THREE.BoxGeometry(0.14, 0.18, viaLen), railSteelMat, nearSign * 3.85, 2.28, 0, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.12, 0.14, viaLen), railSteelMat, nearSign * 2.90, 2.18, 0, 0, 0, 0, 1, 1, 1, viaG);

    // D. Tall Ribbed Grey-Bronze Metallic Acoustic Noise Barrier w/ Real 3D Steel H-Beam Posts!
    const acStartZ = -viaLen * 0.5 + viaLen * 0.27;
    const acEndZ = viaLen * 0.5;
    const acLen = acEndZ - acStartZ;
    const acH = 4.65;
    const acShape = new THREE.Shape();
    acShape.moveTo(0, 0);
    acShape.lineTo(acLen, 0);
    acShape.lineTo(acLen, acH);
    acShape.lineTo(2.4, acH);
    acShape.lineTo(0, acH * 0.62);
    acShape.closePath();

    const acGeo = new THREE.ExtrudeGeometry(acShape, { depth: 0.22, bevelEnabled: false });
    const acPos = acGeo.attributes.position;
    const acUv = acGeo.attributes.uv;
    for (let i = 0; i < acPos.count; i++) {
      // Crisp 1:1 UV scale (5.2m per 512px panel) -> sharp metallic louver ribs, ZERO mipmap blur!
      acUv.setXY(i, acPos.getX(i) / 5.2, acPos.getY(i) / acH);
    }
    acUv.needsUpdate = true;
    acGeo.computeVertexNormals();
    addStatic(acGeo, acousticBarrierMat, farSign * 4.18, 1.05, acStartZ, 0, -Math.PI * 0.5, 0, 1, 1, 1, viaG);

    // Crisp dark-steel top canopy lip + mid horizontal rail + 18 real 3D vertical structural H-beam posts!
    addStatic(new THREE.BoxGeometry(0.46, 0.22, acLen - 2.4), steelDarkMat, farSign * 4.02, 1.05 + acH + 0.08, acStartZ + 2.4 + (acLen - 2.4) * 0.5, 0, 0, 0, 1, 1, 1, viaG);
    addStatic(new THREE.BoxGeometry(0.18, 0.14, acLen - 2.4), steelDarkMat, farSign * 4.00, 1.05 + acH * 0.52, acStartZ + 2.4 + (acLen - 2.4) * 0.5, 0, 0, 0, 1, 1, 1, viaG);
    const acPostGeo = new THREE.BoxGeometry(0.24, acH + 0.1, 0.18);
    for (let pz = acStartZ + 2.6; pz <= acEndZ - 1.0; pz += 3.8) {
      addStatic(acPostGeo, steelDarkMat, farSign * 4.04, 1.05 + acH * 0.5, pz, 0, 0, 0, 1, 1, 1, viaG);
    }

    // E. Sculpted Flared Y-Piers (UNOBSTRUCTED INTERSECTION — First Y-Pier right beside 1 Utama Monument at sx~60%!)
    const pierHeadShape = new THREE.Shape();
    pierHeadShape.moveTo(-1.02, 0.0);
    pierHeadShape.quadraticCurveTo(-1.12, 2.35, -2.88, 3.85);
    pierHeadShape.lineTo(-2.88, 4.45);
    pierHeadShape.lineTo(2.88, 4.45);
    pierHeadShape.lineTo(2.88, 3.85);
    pierHeadShape.quadraticCurveTo(1.12, 2.35, 1.02, 0.0);
    pierHeadShape.closePath();
    const pierHeadGeo = new THREE.ExtrudeGeometry(pierHeadShape, {
      depth: 2.05,
      curveSegments: 6,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 1
    });
    pierHeadGeo.translate(0, 0, -1.025);
    pierHeadGeo.computeVertexNormals();

    const vIndentShape = new THREE.Shape();
    vIndentShape.moveTo(-1.55, 3.65);
    vIndentShape.lineTo(1.55, 3.65);
    vIndentShape.lineTo(0, 1.45);
    vIndentShape.closePath();
    const vIndentGeo = new THREE.ShapeGeometry(vIndentShape);

    const pierYaw = Math.atan2(xAxis.x, xAxis.z);
    // Shared cylindrical MRT Kajang Line Y-pier plinth, shaft & flared collar (lightweight 12-seg cylinders!)
    const pierPlinthGeo = new THREE.CylinderGeometry(1.36, 1.50, 0.95, 12);
    const pierShaftUnitGeo = new THREE.CylinderGeometry(1.06, 1.14, 1.0, 12);
    const pierCollarGeo = new THREE.CylinderGeometry(1.18, 1.08, 0.42, 12);
    // Removed obstructing t=0.20 pier! First flared cylindrical Y-pier sits cleanly at t=0.43 (sx~60.2%) right beside Monument!
    for (const [t, hasDetail] of [[0.43, true], [0.67, true], [0.87, false]]) {
      const pt = viaA.clone().lerp(viaB, t);
      const soffitY = pt.y - 2.75;
      const pg = new THREE.Group();
      pg.position.set(pt.x, streetY, pt.z);
      pg.rotation.set(0, pierYaw + Math.PI * 0.5, 0);
      group.add(pg);

      const capH = 4.35;
      const shaftH = Math.max(2.0, soffitY - capH);
      const shaftMat = hasDetail ? concretePierMat : concreteShadowMat;
      addStatic(pierPlinthGeo, concretePierShadeMat, 0, 0.475, 0, 0, 0, 0, 1, 1, 1, pg);
      addStatic(pierShaftUnitGeo, shaftMat, 0, shaftH * 0.5 + 0.15, 0, 0, 0, 0, 1, shaftH + 0.35, 1, pg);
      addStatic(pierCollarGeo, shaftMat, 0, shaftH + 0.08, 0, 0, 0, 0, 1, 1, 1, pg);
      addStatic(pierHeadGeo, shaftMat, 0, shaftH, 0, 0, 0, 0, 1, 1, 1, pg);
      if (hasDetail) {
        addStatic(vIndentGeo, concretePierShadeMat, 0, shaftH, 1.14, 0, 0, 0, 1, 1, 1, pg);
        addStatic(vIndentGeo, concretePierShadeMat, 0, shaftH, -1.14, 0, Math.PI, 0, 1, 1, 1, pg);
        for (const bx of [-1.85, 1.85]) {
          addStatic(new THREE.BoxGeometry(0.75, 0.36, 1.25), steelDarkMat, bx, soffitY + 0.08, 0, 0, 0, 0, 1, 1, 1, pg);
        }
      }
      addAoPad(pt.x, streetY + 0.032, pt.z, 5.2, 5.2, 0);
    }

    // Subtle deep-shadow background concrete abutment column tucked under far-left retaining embankment (matches photo sx~31%)
    addStatic(new THREE.CylinderGeometry(0.65, 0.72, 10.2, 8), concreteShadowMat, -244.5, 5.1, -4.5);

    // F. Sculpted Aerodynamic 4-Car MRT Kajang Line Siemens Inspiro Train!
    const trainAnchor = new THREE.Group();
    trainAnchor.position.copy(viaMid);
    trainAnchor.quaternion.copy(viaQuat);
    group.add(trainAnchor);

    mrtTrainGroup = new THREE.Group();
    mrtTrainGroup.userData.noMerge = true;
    mrtBaseZ = -viaLen * 0.5 + viaLen * 0.55;
    mrtTrainGroup.position.set(farSign * 1.65, 0.90, mrtBaseZ);
    trainAnchor.add(mrtTrainGroup);

    const carLen = 11.4;
    const carGap = 0.55;
    const carW = 2.95;
    const carH = 3.25;
    const coachShape = new THREE.Shape();
    coachShape.moveTo(-carW * 0.46, 0.0);
    coachShape.lineTo(carW * 0.46, 0.0);
    coachShape.lineTo(carW * 0.50, 0.45);
    coachShape.lineTo(carW * 0.50, carH - 0.52);
    coachShape.quadraticCurveTo(carW * 0.48, carH, carW * 0.24, carH);
    coachShape.lineTo(-carW * 0.24, carH);
    coachShape.quadraticCurveTo(-carW * 0.48, carH, -carW * 0.50, carH - 0.52);
    coachShape.lineTo(-carW * 0.50, 0.45);
    coachShape.closePath();

    const coachShellGeo = new THREE.ExtrudeGeometry(coachShape, { depth: carLen, curveSegments: 5, bevelEnabled: false });
    coachShellGeo.translate(0, 0, -carLen * 0.5);
    coachShellGeo.computeVertexNormals();

    // Sculpted aerodynamic sloped lead-car nose profile (extruded side silhouette!)
    const noseProfile = new THREE.Shape();
    noseProfile.moveTo(0.0, 0.0);
    noseProfile.lineTo(2.45, 0.15);
    noseProfile.quadraticCurveTo(2.75, 0.65, 2.52, 1.38);
    noseProfile.quadraticCurveTo(2.05, 2.55, 1.15, carH - 0.10);
    noseProfile.lineTo(0.0, carH);
    noseProfile.closePath();
    const noseAeroGeo = new THREE.ExtrudeGeometry(noseProfile, {
      depth: carW * 0.90,
      curveSegments: 5,
      bevelEnabled: true,
      bevelThickness: 0.10,
      bevelSize: 0.08,
      bevelSegments: 1
    });
    noseAeroGeo.translate(0, 0, -carW * 0.45);
    noseAeroGeo.rotateY(Math.PI * 0.5); // maps profile +X to -Z (pointing forward toward viewer!)
    noseAeroGeo.computeVertexNormals();

    const sideDecalGeo = new THREE.PlaneGeometry(carLen - 0.25, carH - 0.42);
    const hvacGeo = new THREE.BoxGeometry(1.98, 0.36, 4.4);
    const hvacVentGeo = new THREE.BoxGeometry(1.60, 0.06, 3.6);
    const bellowGeo = new THREE.BoxGeometry(2.42, 2.72, carGap + 0.16);

    for (let c = 0; c < 4; c++) {
      const cz = c * (carLen + carGap) + carLen * 0.5;
      addStatic(coachShellGeo, mrtRoofMat, 0, 0, cz, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
      addStatic(sideDecalGeo, mrtSideMat, carW * 0.506, carH * 0.48, cz, 0, Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
      addStatic(sideDecalGeo, mrtSideMat, -carW * 0.506, carH * 0.48, cz, 0, -Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
      // Twin detailed roof HVAC pods per car w/ dark vent louvers
      for (const hz of [-2.8, 2.8]) {
        addStatic(hvacGeo, concreteLightMat, 0, carH + 0.16, cz + hz, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
        addStatic(hvacVentGeo, steelDarkMat, 0, carH + 0.35, cz + hz, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
      }

      if (c > 0) {
        addStatic(bellowGeo, mrtBellowMat, 0, 1.48, cz - carLen * 0.5 - carGap * 0.5, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
      }

      if (c === 0) {
        // Sculpted curved aerodynamic Siemens Inspiro lead-car nose facing -Z toward viewer
        addStatic(noseAeroGeo, mrtRoofMat, 0, 0.04, 0.05, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
        // PROUD Curved Wrap-Around Gloss-Black Siemens Inspiro Cab Visor & Destination LED (strictly outside noseAeroGeo!)
        // Curved cylindrical visor shell wrapping -62°..+62° around the rounded front brow so it reads unmistakably at 3/4 view!
        const visorArcGeo = new THREE.CylinderGeometry(carW * 0.51, carW * 0.56, 1.85, 10, 1, true, Math.PI - 1.15, 2.30);
        addStatic(visorArcGeo, mrtCabMat, 0, 2.02, -1.24, 0.36, 0, 0, 1, 1, 1.12, mrtTrainGroup);
        // Proud front flat-sloped cab mask + glowing amber destination LED header sitting +0.08m proud of nose slope!
        addStatic(new THREE.PlaneGeometry(carW * 0.86, 2.15), mrtCabMat, 0, 1.82, -2.26, 0.50, Math.PI, 0, 1, 1, 1, mrtTrainGroup);
        const ledDestMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 1.45, roughness: 0.2 });
        addStatic(new THREE.BoxGeometry(1.18, 0.22, 0.08), ledDestMat, 0, 2.74, -1.86, -0.45, 0, 0, 1, 1, 1, mrtTrainGroup);
        // Wrap-around dark side cab quarter-windows cleanly proud on both flanks
        addStatic(new THREE.PlaneGeometry(1.65, 1.12), carSideGlassMat, nearSign * (carW * 0.506), 1.98, -0.92, 0, nearSign * Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
        addStatic(new THREE.PlaneGeometry(1.65, 1.12), carSideGlassMat, farSign * (carW * 0.506), 1.98, -0.92, 0, farSign * Math.PI * 0.5, 0, 1, 1, 1, mrtTrainGroup);
        // Twin glowing warm-white LED headlights + lower Kajang blue/emerald chin spoiler
        for (const hx of [-0.78, 0.78]) {
          addStatic(new THREE.BoxGeometry(0.42, 0.16, 0.12), headlightMat, hx, 0.86, -2.68, 0, 0, 0, 1, 1, 1, mrtTrainGroup);
        }
      }
    }
    animatedObjects.push(mrtTrainGroup);
  }

  // --------------------------------------------------------------------------
  // LAYER 4: ICONIC ANGLED 1 UTAMA E HERO PYLON & DARK-CHARCOAL 1UE FACADE
  // --------------------------------------------------------------------------
  {
    const pylonG = new THREE.Group();
    pylonG.position.set(-204.6, streetY, 9.4);
    pylonG.rotation.set(0, 0.32, 0);
    group.add(pylonG);

    const pBotL = -2.95;
    const pBotR = 2.55;
    const pTopL = -2.45;
    const pTopR = 5.55;
    const pBotY = 9.8;
    const pTopYL = 25.6;
    const pTopYR = 26.4;

    const pylonShape = new THREE.Shape();
    pylonShape.moveTo(pBotL, pBotY);
    pylonShape.lineTo(pBotR, pBotY);
    pylonShape.lineTo(pTopR, pTopYR);
    pylonShape.lineTo(pTopL, pTopYL);
    pylonShape.closePath();

    const pylonBodyGeo = new THREE.ExtrudeGeometry(pylonShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 1
    });
    pylonBodyGeo.translate(0, 0, -1.55);
    pylonBodyGeo.computeVertexNormals();
    addStatic(pylonBodyGeo, pylonTrimMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, pylonG);

    const faceGeo = new THREE.ShapeGeometry(pylonShape);
    const fPos = faceGeo.attributes.position;
    const fUv = faceGeo.attributes.uv;
    const uMin = -3.15;
    const uMax = 4.95;
    for (let i = 0; i < fPos.count; i++) {
      fUv.setXY(i, (fPos.getX(i) - uMin) / (uMax - uMin), (fPos.getY(i) - pBotY) / (pTopYR - pBotY));
    }
    fUv.needsUpdate = true;
    faceGeo.computeVertexNormals();
    addStatic(faceGeo, pylonFaceMat, 0, 0, 0.11, 0, 0, 0, 1, 1, 1, pylonG);

    // Structural undercroft piers + 'NORTH E →' entrance sign below pylon
    addStatic(new THREE.BoxGeometry(5.1, 9.85, 2.2), concretePierShadeMat, -0.2, 4.925, -1.45, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 9.85, 1.15), concretePierMat, -2.15, 4.925, -0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 9.85, 1.15), concretePierMat, 1.85, 4.925, -0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(5.6, 0.45, 1.9), steelDarkMat, -0.2, 9.58, -0.78, 0, 0, 0, 1, 1, 1, pylonG);
    const northEMat = new THREE.MeshStandardMaterial({ map: northESignTex, roughness: 0.36 });
    addStatic(new THREE.BoxGeometry(1.9, 0.56, 0.14), steelDarkMat, -0.45, 6.75, -0.35, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.PlaneGeometry(1.82, 0.48), northEMat, -0.45, 6.75, -0.27, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.CylinderGeometry(0.05, 0.09, 5.2, 6), steelGalvMat, 4.85, 24.5, -2.8, 0, 0, 0, 1, 1, 1, pylonG);

    // Attached Dark-Charcoal 1 Utama E Right Wing Facade (center x < -195.5 -> 100% EXT!)
    const wingW = 12.2;
    const wingCX = 7.7;
    const wingZ = -2.25;
    addStatic(new THREE.BoxGeometry(wingW, 6.8, 1.4), ueCharcoalMat, wingCX, 19.8, wingZ, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW + 0.2, 0.34, 1.58), pylonTrimMat, wingCX, 23.32, wingZ, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW + 0.15, 0.56, 1.56), ueOrangeTrimMat, wingCX, 16.22, wingZ + 0.08, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW, 10.6, 0.8), ueDarkRecessMat, wingCX, 10.6, wingZ - 1.35, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW, 0.68, 1.65), ueCharcoalMat, wingCX, 13.05, wingZ + 0.04, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW, 0.85, 1.65), ueCharcoalMat, wingCX, 9.45, wingZ + 0.04, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(3.4, 0.44, 1.72), uePinkTrimMat, 4.15, 13.05, wingZ + 0.12, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.PlaneGeometry(wingW - 1.8, 1.15), ueWalkGlassMat, wingCX + 0.4, 14.0, wingZ + 0.72, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.PlaneGeometry(wingW - 1.8, 1.15), ueWalkGlassMat, wingCX + 0.4, 10.55, wingZ + 0.72, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 1.6, 0.08, 0.10), steelGalvMat, wingCX + 0.4, 14.60, wingZ + 0.76, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 1.6, 0.08, 0.10), steelGalvMat, wingCX + 0.4, 11.15, wingZ + 0.76, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 2.4, 0.14, 0.35), warmWalkGlowMat, wingCX + 0.4, 15.62, wingZ - 0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW - 2.4, 0.14, 0.35), warmWalkGlowMat, wingCX + 0.4, 12.42, wingZ - 0.55, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(wingW, 9.2, 1.2), ueDarkRecessMat, wingCX, 4.6, wingZ - 1.1, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 16.0, 1.45), ueCharcoalMat, 3.65, 8.0, wingZ + 0.05, 0, 0, 0, 1, 1, 1, pylonG);
    addStatic(new THREE.BoxGeometry(1.15, 16.0, 1.45), ueCharcoalMat, 7.75, 8.0, wingZ + 0.05, 0, 0, 0, 1, 1, 1, pylonG);
    for (const mx of [4.8, 6.2, 7.6, 9.0]) {
      addStatic(new THREE.BoxGeometry(0.10, 5.8, 0.12), steelDarkMat, mx, 12.6, wingZ + 0.68, 0, 0, 0, 1, 1, 1, pylonG);
    }
  }

  // --------------------------------------------------------------------------
  // LAYER 5: DARK CHARCOAL RIBBED PRECAST RETAINING WALL & CURVED CREAM/MAROON
  //          '1 UTAMA SHOPPING CENTRE' STONE MONUMENT SIGN!
  // --------------------------------------------------------------------------
  {
    // Continuous retaining wall extending cleanly under the left & center-right viaduct embankment!
    const retSegments = [
      { x: -248.0, z: -4.0, len: 18.0, h: 8.6, ry: 0.36 },
      { x: -234.5, z: -12.0, len: 18.5, h: 8.6, ry: 0.44 },
      { x: -222.5, z: -22.5, len: 18.5, h: 8.6, ry: 0.56 },
      { x: -209.5, z: -34.5, len: 20.0, h: 8.4, ry: 0.58 }
    ];
    for (const s of retSegments) {
      addStatic(new THREE.BoxGeometry(s.len, s.h, 1.45), retainingWallMat, s.x, streetY + s.h * 0.5, s.z, 0, s.ry, 0);
      addStatic(new THREE.BoxGeometry(s.len + 0.2, 0.36, 1.72), concreteLightMat, s.x, streetY + s.h + 0.18, s.z, 0, s.ry, 0);
    }

    // Curved 3-Bay Stepped Cream/Maroon '1 UTAMA SHOPPING CENTRE' Stone Monument Sign
    const monG = new THREE.Group();
    monG.position.set(-210.5, streetY, -13.0);
    monG.rotation.set(0, 0.44, 0);
    group.add(monG);

    addStatic(new THREE.BoxGeometry(7.2, 4.9, 1.15), creamStoneMat, 0, 2.45, 0, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.BoxGeometry(7.65, 0.46, 1.45), creamCapMat, 0, 5.05, 0, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.BoxGeometry(6.35, 3.65, 0.20), maroonStoneMat, 0, 2.55, 0.54, 0, 0, 0, 1, 1, 1, monG);
    addStatic(new THREE.PlaneGeometry(6.20, 3.45), monumentFaceMat, 0, 2.58, 0.66, 0, 0, 0, 1, 1, 1, monG);

    for (const side of [-1, 1]) {
      const wingBay = new THREE.Group();
      wingBay.position.set(side * 5.2, 0, -0.58);
      wingBay.rotation.set(0, -side * 0.24, 0);
      monG.add(wingBay);
      addStatic(new THREE.BoxGeometry(4.0, 3.85, 1.05), creamStoneMat, 0, 1.925, 0, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(4.35, 0.40, 1.32), creamCapMat, 0, 4.00, 0, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(3.25, 2.85, 0.18), maroonStoneMat, 0, 2.02, 0.48, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.PlaneGeometry(3.12, 2.70), monumentWingMat, 0, 2.02, 0.58, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(1.15, 4.25, 1.25), creamStoneMat, side * 2.05, 2.125, 0.05, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(1.38, 0.36, 1.48), creamCapMat, side * 2.05, 4.40, 0.05, 0, 0, 0, 1, 1, 1, wingBay);
      addStatic(new THREE.BoxGeometry(0.95, 5.15, 1.38), creamStoneMat, side * 3.55, 2.575, 0.06, 0, 0, 0, 1, 1, 1, monG);
      addStatic(new THREE.BoxGeometry(1.18, 0.38, 1.62), creamCapMat, side * 3.55, 5.28, 0.06, 0, 0, 0, 1, 1, 1, monG);
    }
    addStatic(new THREE.BoxGeometry(15.2, 0.52, 2.6), curbConcreteMat, 0, 0.26, 0.85, 0, 0, 0, 1, 1, 1, monG);
    // Low-profile architectural bronze uplighter fixtures along monument planter plinth
    const monLightGeo = new THREE.BoxGeometry(0.42, 0.18, 0.28);
    for (const lx of [-2.4, 0, 2.4]) {
      addStatic(monLightGeo, steelDarkMat, lx, 0.60, 1.35, -0.35, 0, 0, 1, 1, 1, monG);
    }
    addAoPad(-210.5, streetY + 0.032, -13.0, 16.5, 4.8, 0.44);

    for (const [sx, sz, sc, mat] of [
      [-216.2, -9.8, 1.25, foliageLushMat],
      [-213.4, -10.4, 1.15, foliageWarmMat],
      [-210.0, -10.8, 1.10, foliageLushMat],
      [-206.5, -11.6, 1.25, foliageLushMat],
      [-203.2, -13.2, 1.45, foliageWarmMat]
    ]) {
      addShrubCluster(sx, streetY, sz, sc, mat);
    }
    addBotanicalTree(-202.5, streetY, -18.5, 1.45, foliageLushMat, 2.6);
    addBotanicalTree(-199.5, streetY, -28.0, 1.55, foliageLushMat, 2.8);
  }

  // --------------------------------------------------------------------------
  // LAYER 6: LEBUH BANDAR UTAMA MULTI-LANE SIGNALIZED INTERSECTION,
  //          CONTINUOUS RECEDING HIGHWAY UNDER RIGHT PIERS, ZEBRA + SCULPTED
  //          CYCLIST, TRAFFIC SIGNALS, 17 SCULPTED PBR MALAYSIAN VEHICLES &
  //          DARK-BARK FOREGROUND TROPICAL TREES!
  // --------------------------------------------------------------------------
  {
    // A. Main Sunlit Multi-Lane Signalized Intersection Pad (weathered yellow box + viaduct cast shadow!)
    addStatic(new THREE.PlaneGeometry(54.0, 50.0), asphaltMainMat, -229.5, streetY + 0.015, 12.5, -Math.PI * 0.5, 0, 0.32);

    // Continuous receding multi-lane Lebuh Bandar Utama highway sweeping seamlessly under Pier 1 & Pier 2!
    addStatic(new THREE.PlaneGeometry(24.0, 88.0), highwayAsphaltMat, -214.0, streetY + 0.010, -29.0, -Math.PI * 0.5, 0, -0.56);
    // Shaded feeder avenue extending under left viaduct & retaining embankment (zero green turf gap!)
    addStatic(new THREE.PlaneGeometry(66.0, 38.0), asphaltShadeMat, -258.0, streetY + 0.006, 8.0, -Math.PI * 0.5, 0, 0.32);
    // Right-side 1UE service road driveway
    addStatic(new THREE.PlaneGeometry(36.0, 26.0), highwayAsphaltMat, -206.0, streetY + 0.010, 18.5, -Math.PI * 0.5, 0, 0.32);

    // Concrete roadside curb & low galvanized guardrail lining receding highway beneath viaduct piers
    addStatic(new THREE.BoxGeometry(0.55, 0.32, 62.0), curbConcreteMat, -206.2, streetY + 0.16, -24.0, 0, -0.56, 0);
    addStatic(new THREE.BoxGeometry(0.14, 0.42, 58.0), steelGalvMat, -205.6, streetY + 0.62, -24.5, 0, -0.56, 0);

    // B. Bottom-Left Bold White Diagonal Zebra Pedestrian Crossing + Safety Island
    addStatic(new THREE.PlaneGeometry(11.5, 4.2), zebraMat, -239.2, streetY + 0.036, 20.8, -Math.PI * 0.5, 0, 0.72);
    const islG = new THREE.Group();
    islG.position.set(-235.2, streetY, 19.4);
    islG.rotation.set(0, 0.45, 0);
    group.add(islG);
    addStatic(new THREE.BoxGeometry(5.6, 0.28, 1.9), curbConcreteMat, 0, 0.14, 0, 0, 0, 0, 1, 1, 1, islG);
    addStatic(new THREE.BoxGeometry(5.2, 0.34, 0.14), steelGalvMat, 0, 0.72, 0.72, 0, 0, 0, 1, 1, 1, islG);
    for (const px of [-2.2, 0, 2.2]) {
      addStatic(new THREE.BoxGeometry(0.14, 0.92, 0.14), steelDarkMat, px, 0.46, 0.72, 0, 0, 0, 1, 1, 1, islG);
    }

    // Realistic Sculpted Malaysian Cyclist on Zebra Crossing (proper bicycle frame, handlebars, seated rider!)
    {
      const cycG = new THREE.Group();
      cycG.position.set(-240.0, streetY, 21.4);
      cycG.rotation.set(0, 0.30, 0);
      group.add(cycG);

      const poloMat = new THREE.MeshStandardMaterial({ color: '#3b98be', roughness: 0.68, metalness: 0.04 });
      const jeansMat = new THREE.MeshStandardMaterial({ color: '#2b323d', roughness: 0.82, metalness: 0.04 });
      const skinMat = new THREE.MeshStandardMaterial({ color: '#c69372', roughness: 0.72, metalness: 0.02 });
      const hairMat = new THREE.MeshStandardMaterial({ color: '#1b1918', roughness: 0.84, metalness: 0.04 });
      const shoeMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.65 });

      // Twin spoked bicycle wheels + slim diamond frame + front fork & curved handlebars
      const bikeWheelGeo = new THREE.TorusGeometry(0.28, 0.032, 5, 10);
      addStatic(bikeWheelGeo, tireTreadMat, 0, 0.30, 0.56, 0, Math.PI * 0.5, 0, 1, 1, 1, cycG);
      addStatic(bikeWheelGeo, tireTreadMat, 0, 0.30, -0.56, 0, Math.PI * 0.5, 0, 1, 1, 1, cycG);
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, 1.05, 5), steelGalvMat, 0, 0.60, 0.0, Math.PI * 0.48, 0, 0, 1, 1, 1, cycG);
      addStatic(new THREE.CylinderGeometry(0.022, 0.022, 0.68, 5), steelGalvMat, 0, 0.64, 0.46, -0.25, 0, 0, 1, 1, 1, cycG);
      addStatic(new THREE.CylinderGeometry(0.020, 0.020, 0.54, 5), steelDarkMat, 0, 0.96, 0.38, 0, 0, Math.PI * 0.5, 1, 1, 1, cycG);

      // Sculpted seated rider: leaning torso, angled arms to handlebars, bent legs, shoes, head w/ hair
      addStatic(new THREE.CylinderGeometry(0.15, 0.13, 0.52, 8), poloMat, 0, 1.16, -0.05, 0.24, 0, 0, 1.25, 1, 0.82, cycG);
      addStatic(new THREE.SphereGeometry(0.14, 8, 6), poloMat, 0, 1.38, 0.02, 0, 0, 0, 1.35, 0.72, 0.88, cycG); // Shoulders
      for (const side of [-1, 1]) {
        // Upper & lower arms reaching handlebars
        addStatic(new THREE.CylinderGeometry(0.045, 0.038, 0.48, 6), skinMat, side * 0.21, 1.15, 0.20, 0.85, 0, -side * 0.14, 1, 1, 1, cycG);
        // Bent thigh + calf + sneakers
        addStatic(new THREE.CylinderGeometry(0.068, 0.055, 0.42, 6), jeansMat, side * 0.10, 0.78, 0.05, side > 0 ? 0.62 : 0.24, 0, 0, 1, 1, 1, cycG);
        addStatic(new THREE.CylinderGeometry(0.052, 0.042, 0.42, 6), jeansMat, side * 0.10, 0.48, side > 0 ? 0.14 : -0.02, -0.22, 0, 0, 1, 1, 1, cycG);
        addStatic(new THREE.BoxGeometry(0.09, 0.08, 0.22), shoeMat, side * 0.10, 0.28, side > 0 ? 0.16 : 0.0, 0, 0, 0, 1, 1, 1, cycG);
      }
      // Natural head + dark hair cap
      addStatic(new THREE.SphereGeometry(0.115, 8, 8), skinMat, 0, 1.56, 0.06, 0, 0, 0, 0.92, 1.08, 0.98, cycG);
      addStatic(new THREE.SphereGeometry(0.122, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat, 0, 1.59, 0.05, -0.2, 0, 0, 0.96, 1.02, 1.02, cycG);
      addAoPad(-240.0, streetY + 0.038, 21.4, 1.4, 1.9, 0.30);
    }

    // C. Malaysian Black-and-White Striped Traffic Signal Poles & Yellow Diamond Warning Signs
    const signalPoleGeo = new THREE.CylinderGeometry(0.11, 0.14, 4.4, 8);
    const signalBaseGeo = new THREE.CylinderGeometry(0.36, 0.42, 0.72, 8);
    const signalHeadGeo = new THREE.BoxGeometry(0.46, 1.28, 0.36);
    const signalVisorGeo = new THREE.BoxGeometry(0.44, 0.12, 0.26);
    const signalLensGeo = new THREE.SphereGeometry(0.10, 6, 6);
    const yellowBaseMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.52 });

    function addTrafficSignal(x, z, ry, isRed, hasDoubleHead, hasDiamond) {
      const sg = new THREE.Group();
      sg.position.set(x, streetY, z);
      sg.rotation.set(0, ry, 0);
      group.add(sg);
      addStatic(signalBaseGeo, yellowBaseMat, 0, 0.36, 0, 0, 0, 0, 1, 1, 1, sg);
      addStatic(signalPoleGeo, stripedPoleMat, 0, 2.55, 0, 0, 0, 0, 1, 1, 1, sg);
      const heads = hasDoubleHead ? [-0.30, 0.30] : [0];
      for (const hx of heads) {
        addStatic(signalHeadGeo, steelDarkMat, hx, 4.25, 0, 0, 0, 0, 1, 1, 1, sg);
        for (const ly of [4.62, 4.25, 3.88]) {
          addStatic(signalVisorGeo, steelDarkMat, hx, ly + 0.11, 0.24, 0.18, 0, 0, 1, 1, 1, sg);
        }
        addStatic(signalLensGeo, isRed ? sigRedMat : sigGreenMat, hx, isRed ? 4.62 : 3.88, 0.18, 0, 0, 0, 1, 1, 1, sg);
      }
      if (hasDiamond) {
        addStatic(new THREE.CylinderGeometry(0.05, 0.06, 2.8, 6), steelGalvMat, 1.35, 1.4, -0.25, 0, 0, 0, 1, 1, 1, sg);
        addStatic(new THREE.PlaneGeometry(0.68, 0.68), diamondSignMat, 1.35, 2.38, -0.18, 0, 0, Math.PI * 0.25, 1, 1, 1, sg);
        addStatic(new THREE.PlaneGeometry(0.56, 0.56), diamondSignMat, 1.35, 1.48, -0.18, 0, 0, Math.PI * 0.25, 1, 1, 1, sg);
      }
      addAoPad(x, streetY + 0.036, z, 1.4, 1.4, 0);
    }

    addTrafficSignal(-236.4, 19.6, 0.35, true, false, false);
    addTrafficSignal(-234.6, 18.8, 0.35, true, false, true);
    addTrafficSignal(-230.6, 8.8, 0.42, true, true, false);
    addTrafficSignal(-239.0, -6.5, 0.32, false, false, false);
    addStatic(new THREE.CylinderGeometry(0.08, 0.13, 10.2, 6), steelGalvMat, -236.8, 5.1, 17.5);

    // D. 17 SCULPTED AERODYNAMIC PBR MALAYSIAN VEHICLES (SLOPED HOODS/WINDSHIELDS & CHAMFERED FENDERS!)
    //    Smooth curved quadratic silhouettes (ZERO 90° rectangular bricks!), proud sloped reflective
    //    front & rear windshields, trapezoidal tapered side windows matching A/C pillar rake, metallic
    //    clearcoat paint, 5-spoke alloy wheels & tight deep-dark underbody contact AO shadows!
    function createCurvedCarGeo(drawShapeFn, width, bevel = true) {
      const sh = new THREE.Shape();
      drawShapeFn(sh);
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, bevel ? {
        depth: width,
        curveSegments: 2,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: 1
      } : {
        depth: width,
        curveSegments: 2,
        bevelEnabled: false
      });
      geo.translate(0, 0, -width * 0.5);
      geo.rotateY(-Math.PI * 0.5);
      geo.computeVertexNormals();
      return geo;
    }

    // Sleek Aerodynamic Malaysian Sedan (Honda City / BMW 3 / Bezza) — sloped hood, curved bumpers & tapered tail!
    const sedanLowerGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-2.12, 0.28);
      sh.lineTo(2.14, 0.28);
      sh.quadraticCurveTo(2.30, 0.36, 2.26, 0.64);   // aerodynamic front bumper chin
      sh.quadraticCurveTo(2.18, 0.84, 1.88, 0.88);   // rounded headlight nose
      sh.quadraticCurveTo(1.48, 0.94, 1.06, 0.96);   // gently sloped hood toward windshield cowl
      sh.lineTo(-1.46, 0.98);
      sh.quadraticCurveTo(-1.98, 0.96, -2.18, 0.84); // sculpted tapered rear boot lid
      sh.quadraticCurveTo(-2.26, 0.56, -2.12, 0.28);
    }, 1.68, true);

    // Aerodynamic Compact Hatchback (Perodua Myvi / Axia)
    const hatchLowerGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-1.86, 0.28);
      sh.lineTo(1.86, 0.28);
      sh.quadraticCurveTo(2.00, 0.38, 1.96, 0.66);
      sh.quadraticCurveTo(1.86, 0.88, 1.56, 0.92);
      sh.quadraticCurveTo(1.22, 0.96, 0.90, 0.98);
      sh.lineTo(-1.74, 1.00);
      sh.quadraticCurveTo(-1.96, 0.86, -1.94, 0.56);
    }, 1.64, true);

    // Modern Malaysian SUV / MPV (Perodua Alza / Proton X50 / Toyota Innova)
    const mpvLowerGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-2.12, 0.30);
      sh.lineTo(2.14, 0.30);
      sh.quadraticCurveTo(2.28, 0.42, 2.24, 0.76);
      sh.quadraticCurveTo(2.12, 0.98, 1.82, 1.02);
      sh.quadraticCurveTo(1.44, 1.06, 1.10, 1.08);
      sh.lineTo(-2.02, 1.08);
      sh.quadraticCurveTo(-2.24, 0.94, -2.22, 0.58);
    }, 1.72, true);

    // Smooth curved-roof recessed greenhouse cabin cores (narrower than beltline -> realistic automotive tumblehome!)
    const sedanCabinGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-1.44, 0.94);
      sh.lineTo(1.04, 0.94);
      sh.lineTo(0.36, 1.43);
      sh.quadraticCurveTo(-0.22, 1.49, -0.82, 1.43);
    }, 1.42, false);
    const hatchCabinGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-1.72, 0.96);
      sh.lineTo(0.88, 0.96);
      sh.lineTo(0.26, 1.49);
      sh.quadraticCurveTo(-0.46, 1.55, -1.24, 1.48);
    }, 1.40, false);
    const mpvCabinGeo = createCurvedCarGeo((sh) => {
      sh.moveTo(-2.00, 1.04);
      sh.lineTo(1.08, 1.04);
      sh.lineTo(0.44, 1.65);
      sh.quadraticCurveTo(-0.52, 1.71, -1.58, 1.64);
    }, 1.48, false);

    // Tapered trapezoidal side-window panes matching the swept A-pillar & C-pillar rake
    // Built directly in YZ plane with strictly outward +X (right) and -X (left) normals — ZERO negative scale!
    function createSideWindowPair(zRearBot, zFrontBot, zFrontTop, zRearTop, yBot, yTop) {
      const makeFlank = (isRight) => {
        const sh = new THREE.Shape();
        if (isRight) {
          // ry = +PI/2 maps shape +X -> -Z, normal +Z -> +X (outward right)
          sh.moveTo(-zFrontBot, yBot);
          sh.lineTo(-zRearBot, yBot);
          sh.lineTo(-zRearTop, yTop);
          sh.lineTo(-zFrontTop, yTop);
        } else {
          // ry = -PI/2 maps shape +X -> +Z, normal +Z -> -X (outward left)
          sh.moveTo(zRearBot, yBot);
          sh.lineTo(zFrontBot, yBot);
          sh.lineTo(zFrontTop, yTop);
          sh.lineTo(zRearTop, yTop);
        }
        sh.closePath();
        const geo = new THREE.ShapeGeometry(sh);
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        const minX = isRight ? -zFrontBot : zRearBot;
        const spanX = zFrontBot - zRearBot;
        const spanY = yTop - yBot;
        for (let i = 0; i < pos.count; i++) {
          const u = (pos.getX(i) - minX) / spanX;
          uv.setXY(i, isRight ? 1 - u : u, (pos.getY(i) - yBot) / spanY);
        }
        uv.needsUpdate = true;
        return geo;
      };
      return { right: makeFlank(true), left: makeFlank(false) };
    }

    const sideWinSedan = createSideWindowPair(-1.32, 0.94, 0.34, -0.78, 0.96, 1.41);
    const sideWinHatch = createSideWindowPair(-1.60, 0.80, 0.24, -1.18, 0.98, 1.47);
    const sideWinMpv = createSideWindowPair(-1.88, 0.98, 0.42, -1.52, 1.06, 1.63);

    const tireCylGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 6);
    const hubCapGeo = new THREE.CircleGeometry(0.30, 6);
    const mirrorGeo = new THREE.BoxGeometry(0.16, 0.09, 0.14);
    const bumperDarkGeo = new THREE.BoxGeometry(1.56, 0.16, 0.10);
    const grilleBarGeo = new THREE.BoxGeometry(1.08, 0.12, 0.08);
    const headLightUnitGeo = new THREE.BoxGeometry(0.36, 0.13, 0.08);
    const tailLightUnitGeo = new THREE.BoxGeometry(0.42, 0.14, 0.08);

    const windGlassGeo = new THREE.PlaneGeometry(1.34, 0.78);
    const rearGlassGeo = new THREE.PlaneGeometry(1.30, 0.68);
    const roofCapSedanGeo = new THREE.BoxGeometry(1.36, 0.05, 1.18);
    const roofCapHatchGeo = new THREE.BoxGeometry(1.34, 0.05, 1.48);
    const roofCapMpvGeo = new THREE.BoxGeometry(1.42, 0.05, 2.00);

    // Clearcoat metallic automotive paint palette (6 shared materials -> crisp reflections & low draw calls!)
    const carPaints = {
      silver: new THREE.MeshStandardMaterial({ color: '#c8c3b8', roughness: 0.14, metalness: 0.74 }),
      white: new THREE.MeshStandardMaterial({ color: '#dfe3e8', roughness: 0.16, metalness: 0.44 }),
      crimson: new THREE.MeshStandardMaterial({ color: '#b41c2b', roughness: 0.14, metalness: 0.62 }),
      burgundy: new THREE.MeshStandardMaterial({ color: '#751c2a', roughness: 0.15, metalness: 0.60 }),
      gunmetal: new THREE.MeshStandardMaterial({ color: '#4d555e', roughness: 0.15, metalness: 0.72 }),
      obsidian: new THREE.MeshStandardMaterial({ color: '#1b2028', roughness: 0.12, metalness: 0.70 })
    };

    function addSculptedCar(x, z, ry, paintKey, typeIdx, sc = 1.0) {
      const cg = new THREE.Group();
      cg.position.set(x, streetY, z);
      cg.rotation.set(0, ry, 0);
      if (sc !== 1.0) cg.scale.set(sc, sc, sc);
      group.add(cg);

      const paint = carPaints[paintKey];
      const lowerGeo = typeIdx === 0 ? sedanLowerGeo : typeIdx === 1 ? hatchLowerGeo : mpvLowerGeo;
      const cabinGeo = typeIdx === 0 ? sedanCabinGeo : typeIdx === 1 ? hatchCabinGeo : mpvCabinGeo;
      const sideWin = typeIdx === 0 ? sideWinSedan : typeIdx === 1 ? sideWinHatch : sideWinMpv;
      const roofGeo = typeIdx === 0 ? roofCapSedanGeo : typeIdx === 1 ? roofCapHatchGeo : roofCapMpvGeo;

      const halfL = typeIdx === 1 ? 1.94 : 2.22;
      const wheelZ = typeIdx === 1 ? 1.20 : 1.38;
      const cabinHalfW = typeIdx === 2 ? 0.755 : typeIdx === 1 ? 0.715 : 0.725;
      const roofY = typeIdx === 2 ? 1.67 : typeIdx === 1 ? 1.51 : 1.45;
      const roofZ = typeIdx === 2 ? -0.56 : typeIdx === 1 ? -0.49 : -0.23;

      // Exact proud (+0.04m) sloped front & rear windshield coordinates matching curved cabin rake!
      const fWindZ = typeIdx === 2 ? 0.80 : typeIdx === 1 ? 0.61 : 0.74;
      const fWindY = typeIdx === 2 ? 1.38 : 1.23;
      const fWindTilt = typeIdx === 2 ? -0.82 : -0.94;
      const rWindZ = typeIdx === 2 ? -1.83 : typeIdx === 1 ? -1.52 : -1.17;
      const rWindY = typeIdx === 2 ? 1.38 : 1.23;
      const rWindTilt = typeIdx === 2 ? 0.68 : typeIdx === 1 ? 0.78 : 0.90;

      // 1. Aerodynamic curved lower chassis + recessed dark cabin core + sleek painted roof cap
      addStatic(lowerGeo, paint, 0, 0, 0, 0, 0, 0, 1, 1, 1, cg);
      addStatic(cabinGeo, steelDarkMat, 0, 0, 0, 0, 0, 0, 1, 1, 1, cg);
      addStatic(roofGeo, paint, 0, roofY, roofZ, 0, 0, 0, 1, 1, 1, cg);

      // 2. Tapered trapezoidal glossy side windows (+X right outward, -X left outward) + PROUD sloped front & rear windshields!
      addStatic(sideWin.right, carSideGlassMat, cabinHalfW, 0, 0, 0, Math.PI * 0.5, 0, 1, 1, 1, cg);
      addStatic(sideWin.left, carSideGlassMat, -cabinHalfW, 0, 0, 0, -Math.PI * 0.5, 0, 1, 1, 1, cg);
      addStatic(windGlassGeo, carWindshieldMat, 0, fWindY, fWindZ, fWindTilt, 0, 0, 1, 1, 1, cg);
      addStatic(rearGlassGeo, carWindshieldMat, 0, rWindY, rWindZ, rWindTilt, Math.PI, 0, 1, 1, 1, cg);

      // 3. Wing mirrors, lower air dam, chrome front grille, twin headlights & wraparound red taillights
      for (const mx of [-0.90, 0.90]) {
        addStatic(mirrorGeo, paint, mx, typeIdx === 2 ? 1.12 : 1.00, typeIdx === 1 ? 0.45 : 0.56, 0, 0, 0, 1, 1, 1, cg);
      }
      addStatic(bumperDarkGeo, steelDarkMat, 0, 0.40, halfL + 0.04, 0, 0, 0, 1, 1, 1, cg);
      addStatic(grilleBarGeo, steelGalvMat, 0, 0.62, halfL + 0.06, 0, 0, 0, 1, 1, 1, cg);
      for (const lx of [-0.60, 0.60]) {
        addStatic(headLightUnitGeo, headlightMat, lx, 0.66, halfL + 0.05, 0, 0, 0, 1, 1, 1, cg);
        addStatic(tailLightUnitGeo, taillightMat, lx, 0.72, -halfL - 0.05, 0, 0, 0, 1, 1, 1, cg);
      }

      // 4. Sculpted rubber tires + textured 5-spoke silver alloy rims
      for (const wx of [-0.84, 0.84]) {
        const s = wx > 0 ? 1 : -1;
        for (const wz of [-wheelZ, wheelZ]) {
          addStatic(tireCylGeo, tireTreadMat, wx, 0.32, wz, 0, 0, Math.PI * 0.5, 1, 1, 1, cg);
          addStatic(hubCapGeo, wheelRimMat, wx + s * 0.118, 0.32, wz, 0, s * Math.PI * 0.5, 0, 1, 1, 1, cg);
        }
      }

      // 5. Tight, deep-dark grounded underbody AO shadow directly under rocker panels & tires!
      addAoPad(x, streetY + 0.038, z, 2.25 * sc, 4.75 * sc, ry);
    }

    // All 17 vehicles mathematically spaced >= 4.5m apart & >= 5.8m clear of pedestrian island!
    const vehicles = [
      // Foreground crossing cluster (sx ~ 42..56%, sy ~ 16..28% — ZERO overlap!)
      [-226.4, 13.0, -1.28, 'silver', 0, 1.0],     // Champagne-silver Honda/BMW sedan (hero foreground!)
      [-227.6, 8.2, -1.34, 'white', 2, 1.0],       // Pearl-white Perodua Alza MPV behind it
      [-229.6, 3.6, -1.16, 'burgundy', 0, 0.98],   // Burgundy-red sedan turning behind MPV
      [-220.6, 10.2, -1.38, 'white', 1, 0.96],     // Pearl-white hatchback to right
      [-229.0, 21.2, -1.25, 'obsidian', 0, 1.0],   // Gloss-black sedan at bottom-center (6.5m clear of island!)

      // Midground turning traffic emerging cleanly under viaduct (sx ~ 40..58%, sy ~ 29..36%)
      [-232.6, -3.0, -0.52, 'crimson', 1, 0.98],   // Crimson Perodua Myvi
      [-230.4, -8.5, -0.46, 'burgundy', 2, 0.98],  // Dark-red SUV
      [-237.4, -1.8, -0.45, 'obsidian', 1, 0.96],  // Gloss-black compact hatchback
      [-226.6, -4.4, -0.42, 'white', 0, 0.96],     // Pearl-white Bezza
      [-223.8, -9.8, -0.48, 'silver', 2, 0.98],    // Silver-white MPV
      [-221.2, -3.5, -0.35, 'gunmetal', 1, 0.96],  // Metallic-grey Axia turning right
      [-223.2, -15.0, -0.54, 'white', 2, 0.96],    // White MPV merging onto highway

      // Continuous receding highway traffic stream under Pier 1 & Pier 2 past Monument (sx ~ 62..72%!)
      [-216.2, -20.5, -0.56, 'white', 0, 0.92],
      [-212.5, -27.5, -0.56, 'obsidian', 2, 0.92],
      [-208.8, -34.5, -0.56, 'silver', 1, 0.90],
      [-204.8, -41.5, -0.56, 'white', 0, 0.88],

      // Right-side 1UE service driveway silver sedan (strictly x < -195 -> 100% EXT!)
      [-198.6, 5.2, -1.22, 'silver', 0, 0.96]
    ];
    for (const [cx, cz, ry, pKey, tIdx, sc] of vehicles) {
      addSculptedCar(cx, cz, ry, pKey, tIdx, sc);
    }

    // E. Crisp Galvanized Silver Pedestrian Guardrail Fence along Right Sidewalk
    const railG = new THREE.Group();
    railG.position.set(-207.5, streetY + 3.2, 11.4);
    railG.rotation.set(0, 0.32, 0);
    group.add(railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.55, 0.45), curbConcreteMat, 0, 0.28, 0, 0, 0, 0, 1, 1, 1, railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.08, 0.08), steelGalvMat, 0, 1.38, 0, 0, 0, 0, 1, 1, 1, railG);
    addStatic(new THREE.BoxGeometry(16.0, 0.06, 0.06), steelGalvMat, 0, 0.92, 0, 0, 0, 0, 1, 1, 1, railG);
    for (let rx = -7.5; rx <= 7.5; rx += 1.5) {
      addStatic(new THREE.BoxGeometry(0.06, 0.96, 0.06), steelGalvMat, rx, 0.94, 0, 0, 0, 0, 1, 1, 1, railG);
    }

    // F. Dark Rough-Bark Multi-Layered Tropical Foreground Trees framing Bottom-Right
    const fgTrees = [
      [-216.0, streetY, 21.0, 1.42, foliageLushMat, 3.3],
      [-213.2, streetY, 19.6, 1.50, foliageWarmMat, 3.8],
      [-210.8, streetY, 22.0, 1.44, foliageLushMat, 3.0],
      [-207.2, streetY, 17.4, 1.50, foliageRedMat, 4.0],  // Iconic reddish-bronze right crown!
      [-203.8, streetY, 21.4, 1.42, foliageLushMat, 3.4],
      [-221.4, streetY, 24.6, 1.12, foliageWarmMat, 2.0]
    ];
    for (const [tx, ty, tz, sc, mat, th] of fgTrees) {
      addBotanicalTree(tx, ty, tz, sc, mat, th);
    }
  }

  // Smooth subtle live glide keeping the 4-car Kajang Line MRT train framed cleanly on the viaduct
  // + live rotating bottom white LED panel on the Sunway International Schools billboard
  function update(_dt, elapsed) {
    const t = Number.isFinite(elapsed) ? elapsed : 0;
    if (mrtTrainGroup) {
      const sway = Math.sin(t * 0.22) * 3.5;
      mrtTrainGroup.position.z = mrtBaseZ - sway;
    }
    const slideIdx = Math.floor(Math.max(0, t) / 4.0) % sunwaySlideTextures.length;
    if (slideIdx !== lastSunwaySlideIdx) {
      lastSunwaySlideIdx = slideIdx;
      const nextTex = sunwaySlideTextures[slideIdx];
      sunwaySlideMat.map = nextTex;
      sunwaySlideMat.emissiveMap = nextTex;
      sunwaySlideMat.needsUpdate = true;
    }
  }

  return {
    group,
    animatedObjects,
    update
  };
}
