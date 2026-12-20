// Round-31 Phase 3 360°-Cohesive GF 1UE Hero Scene Module (`POV-04`):
//   - Real South Perimeter G627 MIXUE Flagship (x ∈ [-176.26, -166.90], z >= 19.26):
//     Un-mullioned open counter strictly proud of base storefront glass (ZERO black mullions &
//     ZERO "OOLONG" backing via externalShowcaseLots + flush crimson/subway-tile backwall),
//     East crimson feature wall w/ upright glowing white circular neon 'ICE CREAM & TEA • MIXUE'
//     sign + floor reflection on cream diamond tiles + sculpted cone standee.
//   - Real 360°-Walkable Load-Bearing Square White Column (-168.80, 17.00) w/ Flush Satin
//     Brushed-Stainless Arched Red Alcove (solid 360° stainless back!) housing sculpted glossy
//     3D Snow King statue + branded drum base, chamfered matte-grey concrete seating pad w/
//     crisp red floor border, 3 white tulip café tables/chairs & promo easel.
//   - Overhead White Recessed Downlit Drop-Ceiling Canopy + Double-Sided Glossy Red LED Mixue
//     Return Fascia ('MIXUE | SINCE 1997 • ICE CREAM & TEA') & 3 Angled Glowing Cyan Menu TVs
//     (>= 3.05m clear headroom — 100% walkable underneath, 0 corridor walls, 0 dead ends!).
//   - Solid Double-Sided Floor-to-Ceiling 'PASAR EATAI / COMING SOON' Hoarding Wall flush along
//     the real FlowRider South courtyard edge (x ∈ [-180.50, -169.80], z ∈ [6.25, 6.65]):
//     2048x1024 painterly Asian street-food mural + scalloped warm wall-wash South, clean
//     warm-white architectural stucco North facing FlowRider (12.6m open concourse z=6.65..19.26!).
//   - Overhead 1UE Transverse Brushed-Grey & Multi-Color Linear Acoustic Baffle Ceiling + Dark
//     Plenum + Glowing Warm Linear LED Strips (y=4.54..4.86m, cleanly hiding bare southDuct!)
//     & Glossy Cream Diamond-Inlaid GF 1UE Floor punched 1:1 for all 4 real GF cutouts.
// Disjoint file ownership: src/world/fidelity/pov-04-hero.js ONLY.

import { fitFillText } from '../../graphics/textFit.js';
import { internMaterial } from '../../engine/materialRegistry.js';
import { scaleDimsForTier } from '../../engine/textureEngine.js';

export const externalShowcaseLots = ['G627'];
export const externalFullFacadeLots = ['G627'];

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  const root = new THREE.Group();
  root.name = 'GF_1UE_Mixue_PasarEatai_R31';
  root.position.set(0, floorY, 0);
  group.add(root);

  // ---- Canvas2D Helpers (always pass { willReadFrequently: true }) ----
  function roundRectPath(g, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + rad, y);
    g.lineTo(x + w - rad, y);
    g.quadraticCurveTo(x + w, y, x + w, y + rad);
    g.lineTo(x + w, y + h - rad);
    g.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    g.lineTo(x + rad, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - rad);
    g.lineTo(x, y + rad);
    g.quadraticCurveTo(x, y, x + rad, y);
    g.closePath();
  }

  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, linear = false, isSignage = false } = {}) {
    const [rw, rh] = scaleDimsForTier(w, h, { isSignage });
    const canvas = document.createElement('canvas');
    canvas.width = rw;
    canvas.height = rh;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (g) {
      if (rw !== w || rh !== h) {
        g.save();
        g.scale(rw / w, rh / h);
        drawFn(g, w, h);
        g.restore();
      } else {
        drawFn(g, w, h);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb && !linear && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    if (isSignage) {
      tex.userData = { ...(tex.userData || {}), isSignage: true };
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = 8;
    } else {
      tex.anisotropy = 2;
      if (repeatX !== 1 || repeatY !== 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
      }
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, opts = null) {
    const m = new THREE.Mesh(geo, Array.isArray(mat) ? mat.map(internMaterial) : internMaterial(mat));
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    if (opts) {
      if (opts.noMerge) m.userData.noMerge = true;
      if (typeof opts.renderOrder === 'number') m.renderOrder = opts.renderOrder;
    }
    parent.add(m);
    return m;
  }

  // ---- Grounded Soft Contact AO Disc & Wall-Base AO Strip Textures ----
  const aoDiscTex = makeCanvasTex(128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.5);
    grad.addColorStop(0.0, 'rgba(14, 12, 14, 0.58)');
    grad.addColorStop(0.50, 'rgba(14, 12, 14, 0.30)');
    grad.addColorStop(0.84, 'rgba(14, 12, 14, 0.08)');
    grad.addColorStop(1.0, 'rgba(14, 12, 14, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const aoDiscMat = internMaterial(new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  }));
  const aoDiscGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(parent, x, y, z, sx, sz) {
    const m = new THREE.Mesh(aoDiscGeo, aoDiscMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.scale.set(sx, sz, 1);
    m.renderOrder = 4;
    parent.add(m);
    return m;
  }

  const wallAoTex = makeCanvasTex(64, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, 'rgba(16, 14, 16, 0.44)');
    grad.addColorStop(0.40, 'rgba(16, 14, 16, 0.16)');
    grad.addColorStop(1.0, 'rgba(16, 14, 16, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  });
  const wallAoMat = new THREE.MeshBasicMaterial({
    map: wallAoTex,
    transparent: true,
    depthWrite: false
  });

  // ---- Procedural Brushed Stainless Steel Texture ----
  const brushedSteelTex = makeCanvasTex(256, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#d8dee6');
    bg.addColorStop(0.30, '#edf1f6');
    bg.addColorStop(0.58, '#bfc7d1');
    bg.addColorStop(0.84, '#dfe4ec');
    bg.addColorStop(1.0, '#aeb6c1');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) {
      const a = 0.03 + ((y * 37) % 9) * 0.012;
      g.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${a})` : `rgba(45,52,64,${a * 0.85})`;
      g.fillRect(0, y, w, 1);
    }
  });

  // ---- Shared Calibrated Standard PBR Materials ----
  const columnPlasterMat = new THREE.MeshStandardMaterial({ color: '#efebe2', roughness: 0.44, metalness: 0.03 });
  const whiteCeilMat = new THREE.MeshStandardMaterial({ color: '#eceae4', roughness: 0.50, metalness: 0.02 });
  const whiteCeilLipMat = new THREE.MeshStandardMaterial({ color: '#dad8d2', roughness: 0.46, metalness: 0.03 });
  const pilasterGreyMat = new THREE.MeshStandardMaterial({ color: '#babec5', roughness: 0.42, metalness: 0.08 });
  const darkPlenumMat = new THREE.MeshStandardMaterial({ color: '#26292f', roughness: 0.82, metalness: 0.14 });
  const darkSkirtMat = new THREE.MeshStandardMaterial({ color: '#1e2024', roughness: 0.48, metalness: 0.22 });
  const charcoalTrimMat = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.34, metalness: 0.44 });
  const brushedSteelMat = new THREE.MeshStandardMaterial({ map: brushedSteelTex, color: '#e2e7ee', roughness: 0.21, metalness: 0.86 });
  const brushedSteelDarkMat = new THREE.MeshStandardMaterial({ map: brushedSteelTex, color: '#adb5bf', roughness: 0.28, metalness: 0.82 });
  const alcoveCrimsonMat = new THREE.MeshStandardMaterial({ color: '#9e0b13', emissive: '#380306', emissiveIntensity: 0.26, roughness: 0.25, metalness: 0.12 });
  const mixueCrimsonWallMat = new THREE.MeshStandardMaterial({ color: '#a61018', roughness: 0.36, metalness: 0.06 });
  const mixueGlossRedMat = new THREE.MeshStandardMaterial({ color: '#c9121a', emissive: '#54070b', emissiveIntensity: 0.30, roughness: 0.16, metalness: 0.14 });
  const redBorderMat = new THREE.MeshStandardMaterial({ color: '#c61c26', roughness: 0.42, metalness: 0.05 });
  const snowGlossMat = new THREE.MeshStandardMaterial({ color: '#fafaf7', roughness: 0.10, metalness: 0.04 });
  const snowCapeMat = new THREE.MeshStandardMaterial({ color: '#b80f18', roughness: 0.20, metalness: 0.10 });
  const carrotOrangeMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.18, metalness: 0.04 });
  const jetEyeMat = new THREE.MeshStandardMaterial({ color: '#101216', roughness: 0.08, metalness: 0.14 });
  const blushPinkMat = new THREE.MeshStandardMaterial({ color: '#f69aa8', roughness: 0.36, metalness: 0.02 });
  const cafeWhiteMat = new THREE.MeshStandardMaterial({ color: '#f2f0eb', roughness: 0.26, metalness: 0.06 });
  const chairWhiteMat = new THREE.MeshStandardMaterial({ color: '#e7e5df', roughness: 0.34, metalness: 0.04 });
  const warmLedMat = new THREE.MeshStandardMaterial({ color: '#fff8e6', emissive: '#ffe4a3', emissiveIntensity: 1.32, roughness: 0.2 });
  const amberStripLedMat = new THREE.MeshStandardMaterial({ color: '#ffeed6', emissive: '#ffbe6b', emissiveIntensity: 1.34, roughness: 0.2 });
  const coolWhiteLedMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#e6f2ff', emissiveIntensity: 1.24, roughness: 0.2 });
  const redLedStripMat = new THREE.MeshStandardMaterial({ color: '#ffd8d8', emissive: '#ff3838', emissiveIntensity: 1.24, roughness: 0.2 });

  // =========================================================================
  // 1. OPEN GLOSSY WARM-CREAM DIAMOND-INLAID GF 1UE CONCOURSE FLOOR
  //    Spans GF 1UE (x=-182.4..-131.2, z=-19.6..+19.6) flowing seamlessly into Old Wing,
  //    sitting at localY = 0.013 (strictly ABOVE base slab 0.000 & BELOW planar Reflector 0.022).
  //    Cleanly punched 1:1 for ALL 4 real GF cutouts — ZERO floating floor over any void AND
  //    seamless diamond tiles running right up to the Pasar Eatai hoarding wall (z = 6.65)!
  // =========================================================================
  {
    const tileTex = makeCanvasTex(512, 512, (g, _pw, _ph) => {
      const w = 1024;
      const h = 1024;
      g.save();
      g.scale(0.5, 0.5);
      g.fillStyle = '#efe2c7';
      g.fillRect(0, 0, w, h);

      const cells = 8; // 8x8 tiles per repeat (~0.65m per ceramic tile)
      const step = w / cells;
      const toneShifts = [0, 3, -3, 2, -2, 4, -4, 1];
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const d = toneShifts[(r * 5 + c * 3) % toneShifts.length];
          g.fillStyle = `rgb(${240 + d},${227 + d},${199 + d})`;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

          const tg = g.createLinearGradient(c * step, r * step, (c + 1) * step, (r + 1) * step);
          tg.addColorStop(0, 'rgba(255,251,238,0.22)');
          tg.addColorStop(0.5, 'rgba(226,208,176,0.05)');
          tg.addColorStop(1, 'rgba(182,162,130,0.14)');
          g.fillStyle = tg;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
        }
      }

      g.strokeStyle = '#cabaa0';
      g.lineWidth = 3;
      for (let i = 0; i <= cells; i++) {
        const p = i * step;
        g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke();
        g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke();
      }

      const diamondPalette = ['#8c232d', '#bc8736', '#3d546d', '#942932', '#c3903c', '#435b74'];
      const dRad = step * 0.20;
      for (let r = 0; r <= cells; r++) {
        for (let c = 0; c <= cells; c++) {
          if ((r + c) % 2 !== 0) continue;
          const cx = c * step;
          const cy = r * step;
          const col = diamondPalette[(r * 3 + c * 5) % diamondPalette.length];

          g.save();
          g.translate(cx, cy);
          g.rotate(Math.PI / 4);
          g.fillStyle = '#c1b298';
          g.fillRect(-dRad - 2, -dRad - 2, (dRad + 2) * 2, (dRad + 2) * 2);
          g.fillStyle = col;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          const dg = g.createLinearGradient(-dRad, -dRad, dRad, dRad);
          dg.addColorStop(0, 'rgba(255,255,255,0.24)');
          dg.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          dg.addColorStop(1, 'rgba(0,0,0,0.18)');
          g.fillStyle = dg;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          g.restore();
        }
      }
      g.restore();
    }, { repeatX: 1, repeatY: 1 });
    tileTex.wrapS = THREE.RepeatWrapping;
    tileTex.wrapT = THREE.RepeatWrapping;

    const creamFloorMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.18,
      metalness: 0.06
    });

    // Helper: rotation.x = -Math.PI/2 maps shape (x, y) -> world (x, 0, -y) so shapeY = -worldZ!
    function makeRectPath(xMin, xMax, zMin, zMax) {
      const p = new THREE.Path();
      p.moveTo(xMin, -zMax);
      p.lineTo(xMax, -zMax);
      p.lineTo(xMax, -zMin);
      p.lineTo(xMin, -zMin);
      p.closePath();
      return p;
    }

    const ueFloorShape = new THREE.Shape();
    ueFloorShape.moveTo(-182.4, -19.6);
    ueFloorShape.lineTo(-131.2, -19.6);
    ueFloorShape.lineTo(-131.2, 19.6);
    ueFloorShape.lineTo(-182.4, 19.6);
    ueFloorShape.closePath();

    // 1) Exact GF FlowRider Courtyard Void (mallLayout.js getFlowRiderVoid(1) = [-181.0..-169.8, -11.0..+6.2])
    ueFloorShape.holes.push(makeRectPath(-181.1, -169.7, -11.1, 6.24));
    // 2) 1UE Olive Lift Hoistway Cutout (x=-179.9..-176.9, z=13.0..16.0)
    ueFloorShape.holes.push(makeRectPath(-180.1, -176.7, 12.8, 16.2));
    // 3) 1UE GF Escalator Well (x=-148.8..-134.0, z=-3.4..+3.4)
    ueFloorShape.holes.push(makeRectPath(-149.0, -133.8, -3.6, 3.6));
    // 4) GF Giant Chess Outdoor Concrete Terrace (x=-155.0..-134.5, z=4.6..16.2)
    ueFloorShape.holes.push(makeRectPath(-155.2, -134.2, 4.4, 16.4));

    const ueFloorGeo = new THREE.ShapeGeometry(ueFloorShape);
    const pos = ueFloorGeo.attributes.position;
    const uv = ueFloorGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, pos.getX(i) / 5.2, pos.getY(i) / 5.2);
    }
    uv.needsUpdate = true;
    addMesh(root, ueFloorGeo, creamFloorMat, 0, 0.013, 0, -Math.PI / 2, 0, 0);
  }

  // =========================================================================
  // 2. SHARED MIXUE FASCIA & DIGITAL MENU TEXTURE GENERATORS
  // =========================================================================
  function paintMixueFascia(g, w, h, emissiveOnly, mode = 'full') {
    if (emissiveOnly) {
      g.fillStyle = '#380406';
      g.fillRect(0, 0, w, h);
    } else {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#dc1822');
      bg.addColorStop(0.20, '#c01018');
      bg.addColorStop(0.84, '#9b0b12');
      bg.addColorStop(1.0, '#72070c');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    }
    g.fillStyle = emissiveOnly ? '#ff6a6a' : '#ffdede';
    g.fillRect(0, 0, w, 14);

    g.textBaseline = 'middle';
    if (mode === 'canopy-east') {
      // Tuned for the East-facing overhead canopy return (z=19.44..13.82 -> u=0..1):
      // Foreground white column naturally frames u=0.05..0.28 so 'E  SINCE 1997 • ICE CREAM & TEA'
      // glows 100% crisp & unclipped right of the column (u=0.28..0.95)!
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(64, h * 0.56, 40, 0, Math.PI * 2); g.fill();
      if (!emissiveOnly) {
        g.fillStyle = '#c8121a';
        g.beginPath(); g.arc(64, h * 0.56, 32, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(64, h * 0.62, 16, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(64, h * 0.45, 11, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.font = '900 94px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE', 118, h * 0.56, 315);

      g.fillStyle = 'rgba(255,255,255,0.82)';
      g.fillRect(450, h * 0.28, 4, h * 0.52);

      g.fillStyle = '#ffffff';
      g.font = '800 38px "Inter", Arial, sans-serif';
      fitFillText(g, 'SINCE 1997 • ICE CREAM & TEA', 474, h * 0.57, w * 0.92 - 474);
    } else if (mode === 'canopy-west') {
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.font = '900 72px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE', w * 0.28, h * 0.56, w * 0.34);
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(w * 0.46, h * 0.28, 4, h * 0.52);
      g.fillStyle = '#ffffff';
      g.font = '800 34px "Inter", Arial, sans-serif';
      fitFillText(g, 'SINCE 1997 • ICE CREAM & TEA', w * 0.70, h * 0.56, w * 0.42);
    } else {
      // Full South perimeter fascia (x=-166.9..-176.26)
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(102, h * 0.56, 44, 0, Math.PI * 2); g.fill();
      if (!emissiveOnly) {
        g.fillStyle = '#c8121a';
        g.beginPath(); g.arc(102, h * 0.56, 36, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(102, h * 0.62, 19, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(102, h * 0.44, 13, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.font = '900 44px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      fitFillText(g, '蜜雪冰城', 164, h * 0.56, 200);
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(384, h * 0.28, 4, h * 0.54);
      g.fillStyle = '#ffffff';
      g.font = '900 84px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE', 408, h * 0.56, 260);
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(686, h * 0.28, 4, h * 0.54);
      g.fillStyle = '#ffffff';
      g.font = '800 28px "Inter", Arial, sans-serif';
      fitFillText(g, 'SINCE 1997', 710, h * 0.42, w * 0.92 - 710);
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.font = '800 26px "Inter", Arial, sans-serif';
      fitFillText(g, 'ICE CREAM & TEA', 710, h * 0.69, w * 0.92 - 710);
    }
  }

  const fasciaSouthMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false, 'full'), { isSignage: true }),
    emissive: '#ffffff',
    emissiveMap: makeCanvasTex(512, 128, (g, _pw, _ph) => { g.save(); g.scale(0.5, 0.5); paintMixueFascia(g, 1024, 256, true, 'full'); g.restore(); }, { isSignage: true }),
    emissiveIntensity: 0.88,
    roughness: 0.16,
    metalness: 0.12
  }));
  const fasciaCanopyEastMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false, 'canopy-east'), { isSignage: true }),
    emissive: '#ffffff',
    emissiveMap: makeCanvasTex(512, 128, (g, _pw, _ph) => { g.save(); g.scale(0.5, 0.5); paintMixueFascia(g, 1024, 256, true, 'canopy-east'); g.restore(); }, { isSignage: true }),
    emissiveIntensity: 0.90,
    roughness: 0.16,
    metalness: 0.12
  }));
  const fasciaCanopyWestMat = internMaterial(new THREE.MeshStandardMaterial({
    map: makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false, 'canopy-west'), { isSignage: true }),
    emissive: '#ffffff',
    emissiveMap: makeCanvasTex(512, 128, (g, _pw, _ph) => { g.save(); g.scale(0.5, 0.5); paintMixueFascia(g, 1024, 256, true, 'canopy-west'); g.restore(); }, { isSignage: true }),
    emissiveIntensity: 0.82,
    roughness: 0.18,
    metalness: 0.12
  }));

  const menuData = [
    { title: 'ICE CREAM & SUNDAE', bg1: '#0369a1', bg2: '#0284c7', bg3: '#06b6d4', items: [['SOFT SERVE', 'RM 2.00', '#fef08a'], ['BOBA SUNDAE', 'RM 5.00', '#fca5a5'], ['STRAWBERRY', 'RM 5.00', '#f9a8d4']] },
    { title: 'FRESH FRUIT TEA', bg1: '#075985', bg2: '#0284c7', bg3: '#0ea5e9', items: [['LEMONADE', 'RM 3.00', '#fde047'], ['PEACH OOLONG', 'RM 4.50', '#fdba74'], ['PASSION TEA', 'RM 5.00', '#fde68a']] },
    { title: 'MILK TEA SERIES', bg1: '#0369a1', bg2: '#0ea5e9', bg3: '#2563eb', items: [['PEARL MILK', 'RM 5.00', '#fcd34d'], ['SUPREME MIX', 'RM 6.00', '#fed7aa'], ['COCONUT', 'RM 5.00', '#bae6fd']] }
  ];
  const menuTvMats = menuData.map((md) => {
    const screenTex = makeCanvasTex(384, 216, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, md.bg1);
      bg.addColorStop(0.55, md.bg2);
      bg.addColorStop(1.0, md.bg3);
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#0c4a6e';
      g.fillRect(0, 0, w, 34);
      g.fillStyle = '#e0f2fe';
      g.font = '900 17px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fitFillText(g, md.title, w * 0.5, 18, w * 0.84);
      md.items.forEach(([label, price, cupTint], j) => {
        const cx = 64 + j * 128;
        g.fillStyle = 'rgba(12, 74, 110, 0.42)';
        roundRectPath(g, cx - 54, 44, 108, 158, 12);
        g.fill();
        g.fillStyle = cupTint;
        g.beginPath(); g.moveTo(cx - 22, 74); g.lineTo(cx + 22, 74); g.lineTo(cx + 15, 134); g.lineTo(cx - 15, 134); g.closePath(); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(cx, 74, 21, Math.PI, Math.PI * 2); g.fill();
        g.fillStyle = '#dc2626';
        g.fillRect(cx - 18, 96, 36, 12);
        g.fillStyle = '#ffffff';
        g.font = '800 12px "Inter", Arial, sans-serif';
        fitFillText(g, label, cx, 154, 96);
        g.fillStyle = '#facc15';
        roundRectPath(g, cx - 34, 166, 68, 24, 10);
        g.fill();
        g.fillStyle = '#7f1d1d';
        g.font = '900 13px "Inter", Arial, sans-serif';
        fitFillText(g, price, cx, 179, 60);
      });
    }, { isSignage: true });
    return new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: '#ffffff',
      emissiveMap: screenTex,
      emissiveIntensity: 0.94,
      roughness: 0.14
    });
  });

  // =========================================================================
  // 3. FLUSH SOUTH PERIMETER G627 MIXUE FLAGSHIP (x ∈ [-176.26, -166.90], z >= 19.26)
  //    Anchor at exact mallLayout.js G627 lot center (-171.58, 0, 20.20), rotY=Math.PI
  //    (worldX = -171.58 - localX, worldZ = 20.20 - localZ).
  //    Backwall sits strictly at localZ = +0.34 (worldZ = 19.86 -> 0.08m IN FRONT OF base
  //    glass mullions at worldZ = 19.94!) -> ZERO black mullions, ZERO "OOLONG" leak!
  // =========================================================================
  let neonTex = null;
  {
    const mixueG = new THREE.Group();
    mixueG.name = 'G627_Mixue_South_Perimeter';
    mixueG.position.set(-171.58, 0, 20.20);
    mixueG.rotation.set(0, Math.PI, 0);
    root.add(mixueG);

    const lotW = 9.36; // worldX = -176.26 .. -166.90

    // --- 3A. Flush Glossy Red LED South Fascia (localZ = +0.76 -> worldZ = 19.44, y = 4.36..4.96 -> worldY = 10.36..10.96m!) ---
    addMesh(
      mixueG,
      new THREE.BoxGeometry(lotW, 0.60, 0.28),
      [mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, whiteCeilMat, fasciaSouthMat, mixueGlossRedMat],
      0,
      4.66,
      0.76
    );
    addMesh(mixueG, new THREE.BoxGeometry(lotW, 0.036, 0.30), redLedStripMat, 0, 4.972, 0.78);
    addMesh(mixueG, new THREE.BoxGeometry(lotW - 0.08, 0.036, 0.10), coolWhiteLedMat, 0, 4.34, 0.84);

    // --- 3B. EAST (Camera-Left) Crimson Feature Wall + Upright Glowing White Circular Neon Sign ---
    // localX ∈ [-4.68, -2.20] -> worldX ∈ [-169.38, -166.90]; crimson panel cleanly offset +2.0cm proud of pilaster (ZERO Z-fighting!)
    addMesh(mixueG, new THREE.BoxGeometry(2.48, 4.36, 0.24), pilasterGreyMat, -3.44, 2.18, 0.50);
    addMesh(mixueG, new THREE.BoxGeometry(1.62, 4.22, 0.05), mixueCrimsonWallMat, -3.44, 2.25, 0.665);
    addMesh(mixueG, new THREE.BoxGeometry(2.50, 0.15, 0.28), darkSkirtMat, -3.44, 0.075, 0.51);

    neonTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const halo = g.createRadialGradient(cx, cy, 175, cx, cy, 248);
      halo.addColorStop(0.0, 'rgba(255, 85, 95, 0.0)');
      halo.addColorStop(0.55, 'rgba(255, 115, 125, 0.24)');
      halo.addColorStop(1.0, 'rgba(180, 18, 28, 0.0)');
      g.fillStyle = halo;
      g.beginPath(); g.arc(cx, cy, 248, 0, Math.PI * 2); g.fill();

      g.save();
      g.shadowColor = 'rgba(255, 180, 185, 0.85)';
      g.shadowBlur = 8;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 8.5;
      g.beginPath(); g.arc(cx, cy, 212, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 4;
      g.beginPath(); g.arc(cx, cy, 193, 0, Math.PI * 2); g.stroke();

      const topTxt = 'ICE CREAM & TEA';
      g.fillStyle = '#ffffff';
      g.font = '800 30px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const arcR = 154;
      const totalSpan = Math.PI * 0.86;
      const startA = -Math.PI * 0.5 - totalSpan * 0.5;
      for (let i = 0; i < topTxt.length; i++) {
        const a = startA + ((i + 0.5) / topTxt.length) * totalSpan;
        g.save();
        g.translate(cx + Math.cos(a) * arcR, cy + Math.sin(a) * arcR);
        g.rotate(a + Math.PI * 0.5);
        fitFillText(g, topTxt[i], 0, 0, 40);
        g.restore();
      }

      g.strokeStyle = '#ffffff';
      g.lineWidth = 5.5;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(cx - 32, cy - 82); g.lineTo(cx - 40, cy - 114); g.lineTo(cx - 14, cy - 98);
      g.lineTo(cx, cy - 122); g.lineTo(cx + 14, cy - 98); g.lineTo(cx + 40, cy - 114); g.lineTo(cx + 32, cy - 82);
      g.closePath(); g.stroke();
      g.beginPath(); g.arc(cx - 4, cy - 42, 46, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 20, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 10, cy - 48, 5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx - 5, cy - 36, 14, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      g.beginPath();
      g.moveTo(cx - 56, cy + 56); g.quadraticCurveTo(cx - 62, cy + 4, cx - 22, cy + 4);
      g.lineTo(cx + 18, cy + 4); g.quadraticCurveTo(cx + 58, cy + 4, cx + 52, cy + 56); g.stroke();
      g.beginPath(); g.moveTo(cx - 38, cy + 14); g.quadraticCurveTo(cx - 4, cy + 32, cx + 32, cy + 14); g.stroke();
      g.beginPath(); g.moveTo(cx + 52, cy - 10); g.lineTo(cx + 84, cy - 10); g.lineTo(cx + 68, cy + 36); g.closePath(); g.stroke();
      g.beginPath();
      g.moveTo(cx + 54, cy - 12); g.bezierCurveTo(cx + 46, cy - 34, cx + 92, cy - 34, cx + 82, cy - 12);
      g.moveTo(cx + 60, cy - 28); g.bezierCurveTo(cx + 58, cy - 52, cx + 80, cy - 52, cx + 76, cy - 28); g.stroke();

      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(cx - 128, cy + 40, 5.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx + 128, cy + 40, 5.5, 0, Math.PI * 2); g.fill();
      g.lineWidth = 3.5;
      g.beginPath(); g.moveTo(cx - 110, cy + 72); g.lineTo(cx + 110, cy + 72); g.stroke();
      g.font = '900 50px "Inter", Arial, sans-serif';
      fitFillText(g, 'MIXUE', cx, cy + 114, 220);
      g.restore();
    }, { isSignage: true });
    const neonSignMat = new THREE.MeshStandardMaterial({
      map: neonTex,
      emissive: '#ffffff',
      emissiveMap: neonTex,
      emissiveIntensity: 1.22,
      transparent: true,
      roughness: 0.2
    });
    // Prominent upright glowing white circular neon sign cleanly proud (+3cm) of crimson wall (localZ = 0.690 -> ZERO Z-fighting!)
    addMesh(mixueG, new THREE.PlaneGeometry(1.24, 1.24), neonSignMat, -3.44, 2.28, 0.720, 0, 0, 0, { noMerge: true, renderOrder: 3 });
    addMesh(mixueG, new THREE.TorusGeometry(0.52, 0.016, 6, 22), coolWhiteLedMat, -3.44, 2.28, 0.706);

    // Sculpted Far-Left Snow King Ice Cream Cone Standee ("POPULAR IN 12 COUNTRIES WORLDWIDE")
    // Tucked flush against East grey pilaster at worldX = -167.22, worldZ = 19.12 (sx = 3.5%, 0 walkway block!)
    const standeeTex = makeCanvasTex(256, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Crisp white die-cut foamboard silhouette
      g.fillStyle = '#f8f7f3';
      g.beginPath();
      g.moveTo(w * 0.50, h * 0.03);
      g.bezierCurveTo(w * 0.72, h * 0.14, w * 0.88, h * 0.30, w * 0.86, h * 0.44);
      g.lineTo(w * 0.82, h * 0.56);
      g.lineTo(w * 0.90, h * 0.96);
      g.lineTo(w * 0.10, h * 0.96);
      g.lineTo(w * 0.18, h * 0.56);
      g.lineTo(w * 0.14, h * 0.44);
      g.bezierCurveTo(w * 0.12, h * 0.30, w * 0.28, h * 0.14, w * 0.50, h * 0.03);
      g.closePath();
      g.fill();
      g.strokeStyle = '#d4d0c8';
      g.lineWidth = 4;
      g.stroke();

      // Swirled vanilla soft-serve cone top
      const swG = g.createLinearGradient(w * 0.22, h * 0.08, w * 0.78, h * 0.46);
      swG.addColorStop(0.0, '#ffffff');
      swG.addColorStop(0.65, '#f4efe6');
      swG.addColorStop(1.0, '#dfd6c8');
      g.fillStyle = swG;
      g.beginPath(); g.ellipse(w * 0.50, h * 0.36, 76, 44, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(w * 0.50, h * 0.25, 58, 36, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(w * 0.50, h * 0.15, 34, 28, 0, 0, Math.PI * 2); g.fill();

      // Golden waffle cone
      const cfG = g.createLinearGradient(w * 0.26, h * 0.48, w * 0.74, h * 0.92);
      cfG.addColorStop(0.0, '#eab364');
      cfG.addColorStop(0.55, '#c98234');
      cfG.addColorStop(1.0, '#8d5118');
      g.fillStyle = cfG;
      g.beginPath();
      g.moveTo(w * 0.24, h * 0.48);
      g.lineTo(w * 0.76, h * 0.48);
      g.lineTo(w * 0.56, h * 0.92);
      g.lineTo(w * 0.44, h * 0.92);
      g.closePath();
      g.fill();

      // Navy ribbon banner: "POPULAR IN 12 COUNTRIES WORLDWIDE"
      g.fillStyle = '#1e3a8a';
      roundRectPath(g, w * 0.08, h * 0.40, w * 0.84, h * 0.15, 14);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 18px "Inter", Arial, sans-serif';
      fitFillText(g, 'POPULAR IN', w * 0.50, h * 0.435, w * 0.74);
      g.fillStyle = '#fde047';
      g.font = '900 22px "Inter", Arial, sans-serif';
      fitFillText(g, '12 COUNTRIES', w * 0.50, h * 0.478, w * 0.74);
      g.fillStyle = '#ffffff';
      g.font = '800 17px "Inter", Arial, sans-serif';
      fitFillText(g, 'WORLDWIDE', w * 0.50, h * 0.518, w * 0.74);

      // Cute mini Snow King mascot at base
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(w * 0.36, h * 0.84, 34, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.36, h * 0.72, 26, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c8121a';
      g.fillRect(w * 0.24, h * 0.76, 62, 12);
      g.fillStyle = '#111827';
      g.beginPath(); g.arc(w * 0.32, h * 0.70, 3.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w * 0.40, h * 0.70, 3.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f97316';
      g.beginPath(); g.arc(w * 0.36, h * 0.725, 4.5, 0, Math.PI * 2); g.fill();
    }, { isSignage: true });
    const standeeFrontMat = new THREE.MeshStandardMaterial({ map: standeeTex, transparent: true, alphaTest: 0.4, roughness: 0.34, side: THREE.DoubleSide });
    addMesh(mixueG, new THREE.PlaneGeometry(0.76, 1.54), standeeFrontMat, -4.34, 0.80, 1.04, 0, -0.24, 0, { noMerge: true, renderOrder: 3 });
    addMesh(mixueG, new THREE.BoxGeometry(0.54, 0.04, 0.34), charcoalTrimMat, -4.34, 0.036, 1.00, 0, -0.24, 0);
    addContactShadow(mixueG, -4.34, 0.025, 1.04, 0.88, 0.62);

    // --- 3C. Un-Mullioned Open Mixue Counter & Crimson/Subway-Tile Backwall (worldX = -176.26..-169.38) ---
    // Backwall front face at localZ = +0.40 (worldZ = 19.80 -> strictly 0.14m IN FRONT OF base 19.94 mullions!)
    const backWallTex = makeCanvasTex(1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h * 0.56);
      bg.addColorStop(0.0, '#c81820');
      bg.addColorStop(0.55, '#a40f17');
      bg.addColorStop(1.0, '#880b12');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h * 0.56);
      for (const sx of [w * 0.22, w * 0.50, w * 0.78]) {
        const glow = g.createRadialGradient(sx, h * 0.12, 16, sx, h * 0.34, 220);
        glow.addColorStop(0, 'rgba(255, 232, 198, 0.34)');
        glow.addColorStop(1, 'rgba(255, 220, 180, 0.0)');
        g.fillStyle = glow;
        g.fillRect(sx - 220, 0, 440, h * 0.65);
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 32px "Inter", Arial, sans-serif';
      fitFillText(g, 'I LOVE YOU, YOU LOVE ME', w * 0.50, h * 0.34, w * 0.78);
      g.fillStyle = '#fde68a';
      g.font = '900 28px "Inter", Arial, sans-serif';
      fitFillText(g, 'MIXUE  •  ICE CREAM & TEA', w * 0.50, h * 0.44, w * 0.78);

      const tileBg = g.createLinearGradient(0, h * 0.56, 0, h);
      tileBg.addColorStop(0.0, '#f8f2e4');
      tileBg.addColorStop(0.65, '#ece6db');
      tileBg.addColorStop(1.0, '#d8d2c6');
      g.fillStyle = tileBg;
      g.fillRect(0, h * 0.56, w, h * 0.44);
      g.strokeStyle = '#d4cec2';
      g.lineWidth = 2;
      for (let y = Math.floor(h * 0.56); y < h; y += 26) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
        const off = ((y / 26) % 2) * 32;
        for (let x = off; x < w; x += 64) {
          g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke();
        }
      }
    }, { isSignage: true });
    const backWallMat = new THREE.MeshStandardMaterial({ map: backWallTex, emissive: '#58120c', emissiveIntensity: 0.24, roughness: 0.34 });

    // Full-width un-mullioned backwall (localX = -2.20..+4.68 -> 6.88m wide, center +1.24, localZ = +0.34)
    addMesh(mixueG, new THREE.BoxGeometry(6.92, 4.36, 0.14), [mixueCrimsonWallMat, mixueCrimsonWallMat, whiteCeilMat, darkSkirtMat, backWallMat, mixueCrimsonWallMat], 1.24, 2.18, 0.34);
    // Clean West perimeter end-pilaster closing G627 cleanly against G618 IJN Pharmacy
    addMesh(mixueG, new THREE.BoxGeometry(0.36, 4.36, 0.62), pilasterGreyMat, 4.52, 2.18, 0.62);
    // Warm under-soffit light strip above the counter
    addMesh(mixueG, new THREE.BoxGeometry(6.20, 0.036, 0.14), warmLedMat, 1.15, 4.30, 0.68);

    // Open glossy white/red Mixue service counter strictly within localZ = +0.42..+0.94 (worldZ = 19.26..19.78!)
    const cW = 6.20;
    const cCx = 1.15;
    addMesh(mixueG, new THREE.BoxGeometry(cW, 0.96, 0.50), cafeWhiteMat, cCx, 0.48, 0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW + 0.04, 0.055, 0.54), snowGlossMat, cCx, 0.99, 0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW + 0.02, 0.14, 0.52), mixueGlossRedMat, cCx, 0.07, 0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW - 0.16, 0.024, 0.035), warmLedMat, cCx, 0.93, 0.94);

    // Gleaming stainless soft-serve machines, milk-tea urn, cup sealer, cup stacks & POS
    const softServeBodyGeo = new THREE.BoxGeometry(0.42, 0.70, 0.38);
    const dripTrayGeo = new THREE.BoxGeometry(0.40, 0.055, 0.10);
    const leverGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.15, 6);
    const cupStackGeo = new THREE.CylinderGeometry(0.050, 0.044, 0.34, 10);

    for (const mx of [-0.55, 0.08]) {
      addMesh(mixueG, softServeBodyGeo, brushedSteelMat, mx, 1.37, 0.62);
      addMesh(mixueG, new THREE.BoxGeometry(0.43, 0.13, 0.39), mixueGlossRedMat, mx, 1.68, 0.62);
      addMesh(mixueG, new THREE.BoxGeometry(0.34, 0.15, 0.04), charcoalTrimMat, mx, 1.50, 0.82);
      addMesh(mixueG, dripTrayGeo, brushedSteelDarkMat, mx, 1.05, 0.84);
      for (const lx of [-0.09, 0.0, 0.09]) {
        addMesh(mixueG, leverGeo, charcoalTrimMat, mx + lx, 1.35, 0.83, 0.35, 0, 0);
      }
    }
    addMesh(mixueG, new THREE.CylinderGeometry(0.13, 0.13, 0.46, 12), brushedSteelMat, 1.10, 1.25, 0.60);
    addMesh(mixueG, new THREE.BoxGeometry(0.32, 0.48, 0.30), charcoalTrimMat, 1.68, 1.26, 0.62);
    addMesh(mixueG, new THREE.BoxGeometry(0.26, 0.16, 0.04), mixueGlossRedMat, 1.68, 1.40, 0.78);
    addMesh(mixueG, cupStackGeo, cafeWhiteMat, 0.78, 1.19, 0.78);
    addMesh(mixueG, cupStackGeo, mixueGlossRedMat, 0.92, 1.19, 0.78);
    addMesh(mixueG, new THREE.BoxGeometry(0.28, 0.22, 0.04), charcoalTrimMat, 2.38, 1.22, 0.80, -0.22, 0, 0);
    addMesh(mixueG, new THREE.BoxGeometry(0.06, 0.15, 0.06), charcoalTrimMat, 2.38, 1.09, 0.76);

    // 2 Angled Cyan Menu TVs along South counter header for patrons standing right at the South counter
    const sTvBezelGeo = new THREE.BoxGeometry(1.16, 0.60, 0.055);
    const sTvScreenGeo = new THREE.PlaneGeometry(1.10, 0.54);
    const sPoleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.72, 6);
    for (let i = 0; i < 2; i++) {
      const tx = 0.20 + i * 1.45;
      addMesh(mixueG, sPoleGeo, charcoalTrimMat, tx - 0.34, 3.74, 0.76);
      addMesh(mixueG, sPoleGeo, charcoalTrimMat, tx + 0.34, 3.74, 0.76);
      const tg = new THREE.Group();
      tg.position.set(tx, 3.28, 0.78);
      tg.rotation.set(0.22, 0, 0);
      mixueG.add(tg);
      addMesh(tg, sTvBezelGeo, charcoalTrimMat, 0, 0, 0);
      addMesh(tg, sTvScreenGeo, menuTvMats[i], 0, 0, 0.03);
    }

    // Wall-base AO strip along Mixue frontage (batched cleanly via depthWrite:false transparent bucket!)
    addMesh(mixueG, new THREE.PlaneGeometry(lotW, 0.48), wallAoMat, 0, 0.042, 1.12, -Math.PI / 2, 0, 0, { renderOrder: 4 });
  }

  // =========================================================================
  // 4. MIXUE FOREGROUND PAVILION ZONE (360°-WALKABLE REAL MALL ARCHITECTURE!)
  //    - Chamfered Matte Dark-Grey Concrete Seating Pad w/ Crisp Crimson Border (localY=0.028..0.038)
  //    - Crisp Circular White Neon Floor Reflection on Glossy Cream Tiles (bottom-left foreground!)
  //    - Real 360°-Walkable Square White Load-Bearing Column (-168.80, 17.00) w/ Flush Satin
  //      Brushed-Stainless Arched Red Alcove (solid 360° stainless back!) + Sculpted 3D Snow King
  //    - 3 Sleek White Tulip Café Tables, Molded White Chairs, Mixue Drinks & Promo Tripod Easel
  //    - Overhead Flat White Recessed Downlit Drop-Ceiling Canopy + Double-Sided Red LED Return
  //      Fascia & 3 Angled Glowing Cyan Menu TVs (y >= 3.05m -> 100% walkable underneath!)
  // =========================================================================
  {
    // --- 4A. Chamfered Matte Dark-Grey Concrete Seating Pad (ABOVE 0.022 Reflector -> stays genuinely matte!) ---
    const concTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#585a60';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 42; i++) {
        const cx = (i * 137) % w;
        const cy = (i * 211) % h;
        const r = 42 + (i % 5) * 24;
        const grad = g.createRadialGradient(cx, cy, 4, cx, cy, r);
        grad.addColorStop(0, i % 2 === 0 ? 'rgba(122,126,132,0.24)' : 'rgba(42,44,50,0.26)');
        grad.addColorStop(1, 'rgba(88,90,96,0.0)');
        g.fillStyle = grad;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      for (let i = 0; i < 1100; i++) {
        g.fillStyle = i % 3 === 0 ? 'rgba(210,212,216,0.08)' : 'rgba(24,26,30,0.12)';
        g.fillRect((i * 97 + 13) % w, (i * 193 + 29) % h, 2, 2);
      }
    }, { repeatX: 2.2, repeatY: 1.8 });
    const concretePadMat = new THREE.MeshStandardMaterial({ map: concTex, roughness: 0.84, metalness: 0.04 });

    // Polygon vertices in world (x, z) — chamfered East-South corner leaves gleaming cream tiles
    // directly below the glowing white circular neon sign for an authentic bottom-left neon reflection!
    const padPts = [
      [-176.25, 19.26],
      [-168.35, 19.26],
      [-167.25, 16.35],
      [-168.55, 14.20],
      [-173.40, 14.20],
      [-176.25, 16.80]
    ];
    const padShape = new THREE.Shape();
    padShape.moveTo(padPts[0][0], -padPts[0][1]);
    for (let i = 1; i < padPts.length; i++) {
      padShape.lineTo(padPts[i][0], -padPts[i][1]);
    }
    padShape.closePath();

    const padGeo = new THREE.ExtrudeGeometry(padShape, { depth: 0.010, bevelEnabled: false });
    const padPos = padGeo.attributes.position;
    const padUv = padGeo.attributes.uv;
    for (let i = 0; i < padPos.count; i++) {
      padUv.setXY(i, (padPos.getX(i) + 176.5) / 5.0, (padPos.getY(i) + 19.5) / 5.0);
    }
    padUv.needsUpdate = true;
    addMesh(root, padGeo, concretePadMat, 0, 0.028, 0, -Math.PI / 2, 0, 0);

    // Crisp crimson-red floor border strips tracing every exposed perimeter edge of the concrete pad
    for (let i = 1; i < padPts.length; i++) {
      const [x1, z1] = padPts[i];
      const [x2, z2] = padPts[(i + 1) % padPts.length];
      if (i === padPts.length - 1) {
        // West edge (-176.25, 16.80 -> 19.26) also gets red border
      }
      const len = Math.hypot(x2 - x1, z2 - z1);
      const mx = (x1 + x2) * 0.5;
      const mz = (z1 + z2) * 0.5;
      const ang = -Math.atan2(z2 - z1, x2 - x1);
      addMesh(root, new THREE.BoxGeometry(len + 0.06, 0.006, 0.068), redBorderMat, mx, 0.039, mz, 0, ang, 0);
    }

    // Crisp Circular White Neon Floor Reflection resting directly on the GLOSSY CREAM TILES
    // right outside the red chamfered pad border (vertically aligned under the circular neon sign!)
    if (neonTex) {
      const neonReflMat = new THREE.MeshBasicMaterial({
        map: neonTex,
        color: '#e4f2ff',
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      addMesh(root, new THREE.PlaneGeometry(1.12, 1.24), neonReflMat, -167.26, 0.025, 18.28, -Math.PI / 2, 0, 0.16, { noMerge: true, renderOrder: 3 });
    }

    // --- 4B. Real 360°-Walkable Load-Bearing Square White Column (-168.80, 17.00) ---
    // Footprint: x ∈ [-169.21, -168.39], z ∈ [16.59, 17.41], rises flush into white canopy (y = 4.98m -> worldY = 10.98m!)
    const colX = -168.80;
    const colZ = 17.00;
    const colW = 0.82;
    const colH = 4.97;
    const colFaceTex = makeCanvasTex(128, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#d5d0c6');
      bg.addColorStop(0.08, '#f0ece4');
      bg.addColorStop(0.90, '#ede9e0');
      bg.addColorStop(1.0, '#cac4b9');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    });
    const colFrontAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, roughness: 0.44, metalness: 0.03 });
    const colSideAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, color: '#e4e0d7', roughness: 0.48, metalness: 0.03 });
    addMesh(
      root,
      new THREE.BoxGeometry(colW, colH, colW),
      [colFrontAoMat, colSideAoMat, columnPlasterMat, columnPlasterMat, colSideAoMat, colSideAoMat],
      colX,
      0.036 + colH * 0.5,
      colZ
    );
    addMesh(root, new THREE.BoxGeometry(colW + 0.018, 0.055, colW + 0.018), darkSkirtMat, colX, 0.062, colZ);
    addContactShadow(root, colX, 0.041, colZ, 1.38, 1.38);

    // --- 4C. Flush Satin Brushed-Stainless Arched Red Alcove + Sculpted Glossy 3D Snow King ---
    // Mounted ZERO-GAP FLUSH on column's North face (z=16.59), opening East (+X -> rotY = +Math.PI/2)!
    // World bounds: x ∈ [-169.20, -168.58], z ∈ [15.43, 16.59]. Solid brushed-steel back on West (-X)!
    const alcW = 1.16;
    const alcOuterR = alcW * 0.5;
    const alcWallH = 1.88;
    const alcDepth = 0.60;
    const alcRimT = 0.085;

    const alcG = new THREE.Group();
    alcG.name = 'Mixue_SnowKing_Alcove_360';
    alcG.position.set(colX - 0.40, 0.036, colZ - colW * 0.5 - alcOuterR); // (-169.20, 0.036, 16.01)
    alcG.rotation.set(0, Math.PI * 0.5, 0); // local +Z -> world +X (East!), local -X -> world +Z (flush col!)
    root.add(alcG);

    const outerShroudShape = new THREE.Shape();
    outerShroudShape.moveTo(-alcOuterR, 0);
    outerShroudShape.lineTo(-alcOuterR, alcWallH);
    outerShroudShape.absarc(0, alcWallH, alcOuterR, Math.PI, 0, true);
    outerShroudShape.lineTo(alcOuterR, 0);
    outerShroudShape.lineTo(alcOuterR - alcRimT, 0);
    outerShroudShape.lineTo(alcOuterR - alcRimT, alcWallH);
    outerShroudShape.absarc(0, alcWallH, alcOuterR - alcRimT, 0, Math.PI, false);
    outerShroudShape.lineTo(-alcOuterR + alcRimT, 0);
    outerShroudShape.closePath();

    const outerShroudGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: alcDepth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 1,
      curveSegments: 14
    });
    const osPos = outerShroudGeo.attributes.position;
    const osUv = outerShroudGeo.attributes.uv;
    for (let i = 0; i < osPos.count; i++) {
      osUv.setXY(i, (osPos.getZ(i) + osPos.getX(i)) * 0.65, osPos.getY(i) * 0.42);
    }
    osUv.needsUpdate = true;
    addMesh(alcG, outerShroudGeo, brushedSteelMat, 0, 0, 0);

    // Subtle mid-depth brushed-steel seam line
    const seamRingGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: 0.014,
      bevelEnabled: false,
      curveSegments: 14
    });
    addMesh(alcG, seamRingGeo, brushedSteelDarkMat, 0, 0, alcDepth * 0.5);

    // Recessed glossy deep-crimson arch inner liner
    const innerR = alcOuterR - alcRimT + 0.006;
    const redLinerT = 0.055;
    const redLinerShape = new THREE.Shape();
    redLinerShape.moveTo(-innerR, 0);
    redLinerShape.lineTo(-innerR, alcWallH);
    redLinerShape.absarc(0, alcWallH, innerR, Math.PI, 0, true);
    redLinerShape.lineTo(innerR, 0);
    redLinerShape.lineTo(innerR - redLinerT, 0);
    redLinerShape.lineTo(innerR - redLinerT, alcWallH);
    redLinerShape.absarc(0, alcWallH, innerR - redLinerT, 0, Math.PI, false);
    redLinerShape.lineTo(-innerR + redLinerT, 0);
    redLinerShape.closePath();
    addMesh(alcG, new THREE.ExtrudeGeometry(redLinerShape, { depth: alcDepth - 0.05, bevelEnabled: false, curveSegments: 14 }), alcoveCrimsonMat, 0, 0, 0.025);

    // Solid 360°-finished brushed-stainless steel outer rear backplate (West face, localZ = -0.02..+0.02!)
    const solidBackShape = new THREE.Shape();
    solidBackShape.moveTo(-alcOuterR, 0);
    solidBackShape.lineTo(-alcOuterR, alcWallH);
    solidBackShape.absarc(0, alcWallH, alcOuterR, Math.PI, 0, true);
    solidBackShape.lineTo(alcOuterR, 0);
    solidBackShape.closePath();
    addMesh(alcG, new THREE.ExtrudeGeometry(solidBackShape, { depth: 0.04, bevelEnabled: false, curveSegments: 14 }), brushedSteelMat, 0, 0, -0.01);

    // Solid deep-crimson interior arched backwall w/ subtle top spotlight glow
    const backWallShape = new THREE.Shape();
    backWallShape.moveTo(-innerR - 0.01, 0);
    backWallShape.lineTo(-innerR - 0.01, alcWallH);
    backWallShape.absarc(0, alcWallH, innerR + 0.01, Math.PI, 0, true);
    backWallShape.lineTo(innerR + 0.01, 0);
    backWallShape.closePath();

    const alcBackTex = makeCanvasTex(256, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#ca1820');
      grad.addColorStop(0.28, '#aa0e16');
      grad.addColorStop(0.72, '#860910');
      grad.addColorStop(1.0, '#5a060b');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const spot = g.createRadialGradient(w * 0.5, h * 0.16, 12, w * 0.5, h * 0.24, w * 0.52);
      spot.addColorStop(0.0, 'rgba(255, 224, 192, 0.36)');
      spot.addColorStop(0.55, 'rgba(230, 56, 56, 0.12)');
      spot.addColorStop(1.0, 'rgba(130, 10, 18, 0.0)');
      g.fillStyle = spot;
      g.fillRect(0, 0, w, h);
    });
    const alcBackMat = new THREE.MeshStandardMaterial({ map: alcBackTex, emissive: '#4a060a', emissiveIntensity: 0.26, roughness: 0.28, metalness: 0.08 });
    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, { depth: 0.12, bevelEnabled: false, curveSegments: 14 });
    const bwPos = backWallGeo.attributes.position;
    const bwUv = backWallGeo.attributes.uv;
    for (let i = 0; i < bwPos.count; i++) {
      bwUv.setXY(i, (bwPos.getX(i) + innerR) / (innerR * 2), bwPos.getY(i) / (alcWallH + innerR));
    }
    bwUv.needsUpdate = true;
    addMesh(alcG, backWallGeo, alcBackMat, 0, 0, 0.03);
    addMesh(alcG, new THREE.TorusGeometry(innerR - redLinerT - 0.015, 0.015, 6, 18, Math.PI), warmLedMat, 0, alcWallH, 0.30);
    addContactShadow(root, colX - 0.04, 0.041, colZ - colW * 0.5 - alcOuterR, 1.35, 1.55);

    // ---- SCULPTED GLOSSY 3D SNOW KING STATUE & BRANDED DRUM BASE ----
    const skG = new THREE.Group();
    skG.position.set(0, 0, 0.36);
    skG.rotation.set(0, 0.20, 0); // subtle cheerful 3/4 turn toward camera & open concourse!
    alcG.add(skG);

    const redDrumTex = makeCanvasTex(512, 192, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c2131b');
      grad.addColorStop(0.45, '#a80d14');
      grad.addColorStop(0.88, '#840910');
      grad.addColorStop(1.0, '#5a050a');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(0, 14, w, 20);
      g.fillStyle = 'rgba(255, 245, 236, 0.90)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 28px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      fitFillText(g, '蜜雪冰城', w * 0.5, h * 0.48, w * 0.80);
      g.font = '700 14px "Inter", Arial, sans-serif';
      g.fillStyle = 'rgba(255, 234, 214, 0.80)';
      fitFillText(g, 'MIXUE  •  SINCE 1997', w * 0.5, h * 0.72, w * 0.80);
    }, { isSignage: true });
    const redDrumMat = new THREE.MeshStandardMaterial({ map: redDrumTex, roughness: 0.18, metalness: 0.12 });
    addMesh(skG, new THREE.CylinderGeometry(0.41, 0.43, 0.42, 22), [redDrumMat, mixueGlossRedMat, darkSkirtMat], 0, 0.21, 0, 0, Math.PI, 0);
    addMesh(skG, new THREE.CylinderGeometry(0.435, 0.445, 0.04, 18), darkSkirtMat, 0, 0.02, 0);

    const whitePlinthTex = makeCanvasTex(512, 128, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#ffffff');
      grad.addColorStop(0.75, '#f2f0ec');
      grad.addColorStop(1.0, '#dad5cc');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#c4121b';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      fitFillText(g, '蜜雪冰城', w * 0.5, h * 0.55, w * 0.80);
    }, { isSignage: true });
    const whitePlinthMat = new THREE.MeshStandardMaterial({ map: whitePlinthTex, roughness: 0.15, metalness: 0.04 });
    addMesh(skG, new THREE.CylinderGeometry(0.425, 0.425, 0.15, 22), [whitePlinthMat, snowGlossMat, snowGlossMat], 0, 0.495, 0, 0, Math.PI, 0);

    const bodyBaseY = 0.57;
    const snowProfile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.32, 0.01),
      new THREE.Vector2(0.39, 0.11),
      new THREE.Vector2(0.43, 0.25),
      new THREE.Vector2(0.42, 0.41),
      new THREE.Vector2(0.37, 0.55),
      new THREE.Vector2(0.30, 0.66),
      new THREE.Vector2(0.245, 0.74),
      new THREE.Vector2(0.315, 0.84),
      new THREE.Vector2(0.35, 0.97),
      new THREE.Vector2(0.345, 1.10),
      new THREE.Vector2(0.285, 1.22),
      new THREE.Vector2(0.18, 1.30),
      new THREE.Vector2(0.00, 1.33)
    ];
    addMesh(skG, new THREE.LatheGeometry(snowProfile, 22), snowGlossMat, 0, bodyBaseY, 0);

    const armGeo = new THREE.CapsuleGeometry(0.095, 0.14, 5, 10);
    addMesh(skG, armGeo, snowGlossMat, -0.38, bodyBaseY + 0.53, 0.08, 0.16, 0, 0.72);
    addMesh(skG, armGeo, snowGlossMat, 0.38, bodyBaseY + 0.53, 0.08, 0.16, 0, -0.72);

    const snowCapeDoubleMat = new THREE.MeshStandardMaterial({ color: '#b80f18', roughness: 0.20, metalness: 0.10, side: THREE.DoubleSide });
    addMesh(skG, new THREE.TorusGeometry(0.255, 0.044, 8, 20), snowCapeMat, 0, bodyBaseY + 0.73, 0.0, Math.PI * 0.5, 0, 0);
    const rearShoulderProfile = [
      new THREE.Vector2(0.265, 0.73),
      new THREE.Vector2(0.33, 0.67),
      new THREE.Vector2(0.41, 0.57),
      new THREE.Vector2(0.455, 0.42),
      new THREE.Vector2(0.468, 0.22),
      new THREE.Vector2(0.455, 0.02)
    ];
    addMesh(skG, new THREE.LatheGeometry(rearShoulderProfile, 16, Math.PI * 0.48, Math.PI * 1.04), snowCapeDoubleMat, 0, bodyBaseY, -0.015);

    const crownG = new THREE.Group();
    crownG.position.set(0, bodyBaseY + 1.28, -0.02);
    crownG.rotation.set(-0.08, 0.0, -0.03);
    skG.add(crownG);
    addMesh(crownG, new THREE.CylinderGeometry(0.145, 0.115, 0.12, 14), snowGlossMat, 0, 0.06, 0);
    addMesh(crownG, new THREE.TorusGeometry(0.115, 0.022, 6, 14), snowGlossMat, 0, 0.015, 0, Math.PI * 0.5, 0, 0);
    const prongGeo = new THREE.ConeGeometry(0.052, 0.135, 7);
    const finialGeo = new THREE.SphereGeometry(0.028, 7, 6);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + 0.15;
      addMesh(crownG, prongGeo, snowGlossMat, Math.sin(a) * 0.115, 0.15, Math.cos(a) * 0.115, Math.cos(a) * 0.24, 0, -Math.sin(a) * 0.24);
      addMesh(crownG, finialGeo, snowGlossMat, Math.sin(a) * 0.148, 0.225, Math.cos(a) * 0.148);
    }

    const faceG = new THREE.Group();
    faceG.position.set(0, bodyBaseY + 1.01, 0);
    skG.add(faceG);
    const eyeGeo = new THREE.SphereGeometry(0.044, 10, 8);
    const catchGeo = new THREE.SphereGeometry(0.013, 6, 5);
    for (const side of [-1, 1]) {
      const eye = addMesh(faceG, eyeGeo, jetEyeMat, side * 0.108, 0.048, 0.318);
      eye.scale.set(0.84, 1.18, 0.58);
      addMesh(faceG, catchGeo, snowGlossMat, side * 0.108 + 0.012, 0.068, 0.340);
    }
    addMesh(faceG, new THREE.ConeGeometry(0.050, 0.145, 12), carrotOrangeMat, 0, -0.010, 0.372, Math.PI * 0.48, 0, 0);
    addMesh(faceG, new THREE.SphereGeometry(0.024, 8, 6), carrotOrangeMat, 0, -0.012, 0.438);
    addMesh(faceG, new THREE.TorusGeometry(0.095, 0.015, 6, 14, Math.PI * 0.72), snowCapeMat, 0, -0.022, 0.320, 0.14, 0, Math.PI * 1.14);
    const cheekGeo = new THREE.SphereGeometry(0.048, 8, 6);
    for (const side of [-1, 1]) {
      const chk = addMesh(faceG, cheekGeo, blushPinkMat, side * 0.188, -0.046, 0.280);
      chk.scale.set(1.18, 0.72, 0.40);
    }

    // --- 4D. 3 Sleek White Tulip Café Tables, Molded White Chairs & Mixue Iced Drinks (ZERO Peg-Doll NPCs!) ---
    const tableTopGeo = new THREE.BoxGeometry(0.68, 0.036, 0.68);
    const tableStemGeo = new THREE.CylinderGeometry(0.036, 0.052, 0.69, 10);
    const tableBaseGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.032, 14);
    const chairSeatGeo = new THREE.BoxGeometry(0.40, 0.042, 0.38);
    const chairBackGeo = new THREE.BoxGeometry(0.40, 0.38, 0.040);
    const chairLegGeo = new THREE.CylinderGeometry(0.014, 0.012, 0.43, 6);
    const cupGeo = new THREE.CylinderGeometry(0.042, 0.030, 0.14, 8);
    const cupLidGeo = new THREE.CylinderGeometry(0.045, 0.044, 0.022, 8);

    function buildCafeChair(cx, cz, rotY) {
      const cg = new THREE.Group();
      cg.position.set(cx, 0.038, cz);
      cg.rotation.set(0, rotY, 0);
      root.add(cg);
      addMesh(cg, chairSeatGeo, chairWhiteMat, 0, 0.44, 0);
      addMesh(cg, chairBackGeo, chairWhiteMat, 0, 0.64, -0.17, -0.10, 0, 0);
      for (const lx of [-0.15, 0.15]) {
        for (const lz of [-0.14, 0.14]) {
          addMesh(cg, chairLegGeo, brushedSteelDarkMat, lx, 0.215, lz);
        }
      }
      addContactShadow(root, cx, 0.041, cz, 0.62, 0.62);
    }

    function buildCafeTable(tx, tz, chairOffsets, withCups) {
      addMesh(root, tableBaseGeo, cafeWhiteMat, tx, 0.054, tz);
      addMesh(root, tableStemGeo, cafeWhiteMat, tx, 0.40, tz);
      addMesh(root, tableTopGeo, snowGlossMat, tx, 0.755, tz);
      addContactShadow(root, tx, 0.041, tz, 0.92, 0.92);
      for (const [ox, oz, ry] of chairOffsets) {
        buildCafeChair(tx + ox, tz + oz, ry);
      }
      if (withCups) {
        addMesh(root, cupGeo, cafeWhiteMat, tx - 0.12, 0.84, tz + 0.08);
        addMesh(root, cupLidGeo, mixueGlossRedMat, tx - 0.12, 0.915, tz + 0.08);
        addMesh(root, cupGeo, cafeWhiteMat, tx + 0.14, 0.84, tz - 0.06);
        addMesh(root, cupLidGeo, mixueGlossRedMat, tx + 0.14, 0.915, tz - 0.06);
      }
    }

    // Table 1: Foreground left of column (sits cleanly inside matte pad between neon wall & column!)
    buildCafeTable(-168.55, 18.25, [[-0.48, 0.06, Math.PI * 0.5], [0.48, -0.05, -Math.PI * 0.5], [0.02, -0.48, 0]], true);
    // Table 2: Right of Snow King alcove (matches café table beside Snow King!)
    buildCafeTable(-169.95, 14.88, [[-0.48, 0.10, Math.PI * 0.48], [0.46, -0.14, -Math.PI * 0.52]], true);
    // Table 3: Interior seating between column & Mixue service counter
    buildCafeTable(-171.25, 17.65, [[-0.48, 0.0, Math.PI * 0.5], [0.48, 0.0, -Math.PI * 0.5]], false);

    // Sleek Black Tripod Promo Easel ("CHILL WITH SNOW KING!") tucked cleanly inside NW corner of seating pad (-171.95, 14.52)
    {
      const easelTex = makeCanvasTex(256, 384, (g, w, h) => {
        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0.0, '#18181b');
        bg.addColorStop(0.32, '#27272a');
        bg.addColorStop(0.33, '#f8fafc');
        bg.addColorStop(1.0, '#fde68a');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '900 28px "Inter", Arial, sans-serif';
        fitFillText(g, 'CHILL WITH', w * 0.5, 42, w * 0.82);
        g.fillStyle = '#fde047';
        g.font = '900 28px "Inter", Arial, sans-serif';
        fitFillText(g, 'SNOW KING!', w * 0.5, 80, w * 0.82);
        // Illustrated red Mixue cup & ice cream cone
        g.fillStyle = '#dc2626';
        g.beginPath(); g.moveTo(64, 175); g.lineTo(126, 175); g.lineTo(116, 285); g.lineTo(74, 285); g.closePath(); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(95, 175, 30, Math.PI, Math.PI * 2); g.fill();
        g.fillStyle = '#d97706';
        g.beginPath(); g.moveTo(146, 215); g.lineTo(202, 215); g.lineTo(174, 305); g.closePath(); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(174, 198, 28, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(174, 168, 20, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#991b1b';
        roundRectPath(g, 28, 322, 200, 42, 12);
        g.fill();
        g.fillStyle = '#ffffff';
        g.font = '900 22px "Inter", Arial, sans-serif';
        fitFillText(g, 'FROM RM 2.00', w * 0.5, 344, 176);
      }, { isSignage: true });
      const easelMat = new THREE.MeshStandardMaterial({ map: easelTex, roughness: 0.30, metalness: 0.04 });
      const eg = new THREE.Group();
      eg.position.set(-171.95, 0.038, 14.52);
      eg.rotation.set(0, Math.PI * 0.5 - 0.14, 0);
      root.add(eg);
      const legGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.56, 6);
      addMesh(eg, legGeo, charcoalTrimMat, -0.22, 0.76, 0.06, 0.08, 0, -0.10);
      addMesh(eg, legGeo, charcoalTrimMat, 0.22, 0.76, 0.06, 0.08, 0, 0.10);
      addMesh(eg, legGeo, charcoalTrimMat, 0, 0.76, -0.22, -0.22, 0, 0);
      addMesh(eg, new THREE.BoxGeometry(0.56, 0.84, 0.04), [charcoalTrimMat, charcoalTrimMat, charcoalTrimMat, charcoalTrimMat, easelMat, charcoalTrimMat], 0, 1.16, 0.04, -0.08, 0, 0);
      addContactShadow(root, -171.95, 0.041, 14.52, 0.78, 0.78);
    }

    // --- 4E. Overhead Flat White Recessed Downlit Drop-Ceiling Canopy + Double-Sided Red LED Return Fascia & 3 Cyan Menu TVs ---
    // Flush white canopy at y = 4.98..5.22m (worldY = 10.98..11.22m): strictly ABOVE storeH = 4.96m (0 clips!) AND strictly BELOW
    // mallArchitecture.js mixueCeil (5.26m) so 100% visible across Mixue + camera foreground (x ∈ [-176.26, -162.80], z ∈ [13.80, 20.06])!
    addMesh(
      root,
      new THREE.BoxGeometry(13.46, 0.24, 6.26),
      [whiteCeilLipMat, whiteCeilLipMat, whiteCeilMat, whiteCeilMat, whiteCeilLipMat, whiteCeilLipMat],
      -169.53,
      5.10,
      16.93
    );
    const bezelGeo = new THREE.CylinderGeometry(0.095, 0.105, 0.02, 10);
    const bulbGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.024, 10);
    for (const dx of [-175.1, -172.7, -170.3, -167.9, -165.4]) {
      for (const dz of [14.7, 16.9, 18.9]) {
        addMesh(root, bezelGeo, pilasterGreyMat, dx, 4.974, dz);
        addMesh(root, bulbGeo, warmLedMat, dx, 4.970, dz);
      }
    }

    // Double-Sided Overhead Glossy Red LED Mixue Canopy Return Fascia (x = -172.50, z ∈ [13.82, 19.44], y = 4.36..4.96m)
    // Seated 100% FLUSH beneath the 4.98m white drop-ceiling canopy (ZERO floating white strip above!)
    addMesh(
      root,
      new THREE.BoxGeometry(0.26, 0.60, 5.62),
      [fasciaCanopyEastMat, fasciaCanopyWestMat, mixueGlossRedMat, whiteCeilMat, mixueGlossRedMat, mixueGlossRedMat],
      -172.50,
      4.66,
      16.63
    );
    addMesh(root, new THREE.BoxGeometry(0.29, 0.036, 5.64), redLedStripMat, -172.50, 4.972, 16.63);
    addMesh(root, new THREE.BoxGeometry(0.10, 0.036, 5.54), coolWhiteLedMat, -172.42, 4.34, 16.63);

    // 3 Angled Glowing Cyan-Blue Digital Menu TVs suspended beneath the overhead canopy fascia (y = 3.42m -> 3.10m headroom!)
    // Spaced strictly right of the foreground column (z=16.95, 15.65, 14.35 -> ALL 3 directly visible!)
    const tvBezelGeo = new THREE.BoxGeometry(0.055, 0.60, 1.08);
    const tvScreenGeo = new THREE.PlaneGeometry(1.02, 0.54);
    const tvPoleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.96, 6);
    const tvZs = [16.95, 15.65, 14.35];
    for (let i = 0; i < 3; i++) {
      const tz = tvZs[i];
      addMesh(root, tvPoleGeo, charcoalTrimMat, -172.42, 3.88, tz - 0.32);
      addMesh(root, tvPoleGeo, charcoalTrimMat, -172.42, 3.88, tz + 0.32);
      const tg = new THREE.Group();
      tg.position.set(-172.38, 3.42, tz);
      tg.rotation.set(0, 0, -0.22); // pitches bottom slightly West (-X) so East (+X) screen tilts 12.6° down toward patrons!
      root.add(tg);
      addMesh(tg, tvBezelGeo, charcoalTrimMat, 0, 0, 0);
      addMesh(tg, tvScreenGeo, menuTvMats[i], 0.030, 0, 0, 0, Math.PI * 0.5, 0);
    }
  }

  // =========================================================================
  // 5. SOLID DOUBLE-SIDED 'PASAR EATAI / COMING SOON' HOARDING WALL
  //    Mounted flush along the real GF FlowRider South courtyard edge:
  //    x ∈ [-180.50, -169.80] (10.70m wide), z ∈ [6.25, 6.65], y = 0..4.86m.
  //    - South (+Z) face: 2048x1024 painterly Asian street-food mural + 6 scalloped warm wall-wash cones
  //    - North (-Z) face: clean warm-white architectural stucco matching FlowRider balconies (360° solid!)
  //    Leaves a wide 12.6m unobstructed walkable concourse (z = 6.65..19.26) & clear FlowRider East access!
  // =========================================================================
  {
    function drawEditorialFoodBowl(g, cx, cy, r, kind) {
      g.save();
      for (const [ox, oy, sr, al] of [[14, 22, 1.16, 0.24], [8, 12, 1.06, 0.22]]) {
        const sh = g.createRadialGradient(cx + ox, cy + oy, r * 0.28, cx + ox, cy + oy, r * sr);
        sh.addColorStop(0, `rgba(28, 22, 18, ${al})`);
        sh.addColorStop(0.7, `rgba(28, 22, 18, ${al * 0.45})`);
        sh.addColorStop(1, 'rgba(28, 22, 18, 0.0)');
        g.fillStyle = sh;
        g.beginPath();
        g.ellipse(cx + ox, cy + oy, r * sr, r * sr * 0.96, 0.08, 0, Math.PI * 2);
        g.fill();
      }
      const rimBase = kind === 'noodle' ? '#243c3d' : kind === 'buns' ? '#3d2c24' : '#6c4d3a';
      const rimHighlight = kind === 'noodle' ? '#8ca8a4' : kind === 'buns' ? '#b0917a' : '#c9aa8e';
      const outerGrad = g.createLinearGradient(cx - r, cy - r * 0.9, cx + r, cy + r);
      outerGrad.addColorStop(0.0, '#f4efe6');
      outerGrad.addColorStop(0.16, rimHighlight);
      outerGrad.addColorStop(0.45, rimBase);
      outerGrad.addColorStop(1.0, '#141210');
      g.fillStyle = outerGrad;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();

      const lipG = g.createLinearGradient(cx - r * 0.9, cy - r * 0.9, cx + r * 0.9, cy + r * 0.9);
      lipG.addColorStop(0.0, 'rgba(255, 250, 240, 0.72)');
      lipG.addColorStop(0.45, 'rgba(180, 168, 152, 0.25)');
      lipG.addColorStop(1.0, 'rgba(20, 16, 14, 0.55)');
      g.strokeStyle = lipG;
      g.lineWidth = Math.max(4, r * 0.048);
      g.beginPath(); g.arc(cx, cy, r * 0.91, 0, Math.PI * 2); g.stroke();

      const ir = r * 0.855;
      g.save();
      g.beginPath(); g.arc(cx, cy, ir, 0, Math.PI * 2); g.clip();

      if (kind === 'noodle') {
        const broth = g.createRadialGradient(cx - ir * 0.18, cy - ir * 0.22, ir * 0.08, cx, cy, ir);
        broth.addColorStop(0.0, '#e86820');
        broth.addColorStop(0.42, '#c83416');
        broth.addColorStop(0.78, '#8a1b10');
        broth.addColorStop(1.0, '#440c08');
        g.fillStyle = broth;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);

        for (let i = 0; i < 26; i++) {
          const a = i * 1.37;
          const d = ((i * 29) % 85) / 100 * ir;
          const orad = 4 + (i % 5) * 3.5;
          g.fillStyle = i % 3 === 0 ? 'rgba(255, 196, 110, 0.28)' : 'rgba(235, 68, 28, 0.34)';
          g.beginPath(); g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, orad * 1.3, orad * 0.85, a, 0, Math.PI * 2); g.fill();
        }
        g.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          g.strokeStyle = pass === 0 ? 'rgba(138, 72, 16, 0.65)' : '#f7d168';
          g.lineWidth = pass === 0 ? r * 0.044 : r * 0.026;
          for (let n = 0; n < 15; n++) {
            const ang = -0.5 + (n / 14) * 1.4;
            const yOff = -ir * 0.45 + n * (ir * 0.075);
            const sx = cx - ir * 0.72 + Math.sin(n * 1.3) * ir * 0.14;
            const ex = cx + ir * 0.56 + Math.cos(n * 1.7) * ir * 0.16;
            const shift = pass === 0 ? 3 : 0;
            g.beginPath();
            g.moveTo(sx, cy + yOff + shift);
            g.bezierCurveTo(cx - ir * 0.20, cy + yOff - 24 + (n % 3) * 14 + shift, cx + ir * 0.18, cy + yOff + 26 - (n % 4) * 12 + shift, ex, cy + yOff - Math.sin(ang) * 18 + shift);
            g.stroke();
          }
        }
        for (const [tx, ty, tr, rot] of [[-0.44, 0.26, 0.22, 0.4], [-0.22, 0.46, 0.20, -0.3]]) {
          g.save(); g.translate(cx + tx * ir, cy + ty * ir); g.rotate(rot);
          const tg = g.createLinearGradient(-tr * ir, -tr * ir, tr * ir, tr * ir);
          tg.addColorStop(0, '#f8d284'); tg.addColorStop(0.6, '#c87f2c'); tg.addColorStop(1, '#7a4412');
          g.fillStyle = tg; roundRectPath(g, -tr * ir, -tr * ir * 0.72, tr * ir * 2, tr * ir * 1.44, 12); g.fill();
          g.restore();
        }
        const ex = cx - ir * 0.34, ey = cy - ir * 0.28;
        g.fillStyle = 'rgba(42, 12, 6, 0.42)';
        g.beginPath(); g.ellipse(ex + 5, ey + 6, ir * 0.28, ir * 0.22, -0.38, 0, Math.PI * 2); g.fill();
        const ewG = g.createRadialGradient(ex - 10, ey - 8, 4, ex, ey, ir * 0.28);
        ewG.addColorStop(0, '#ffffff'); ewG.addColorStop(0.75, '#f4efe2'); ewG.addColorStop(1, '#d8c9b0');
        g.fillStyle = ewG; g.beginPath(); g.ellipse(ex, ey, ir * 0.27, ir * 0.21, -0.38, 0, Math.PI * 2); g.fill();
        const ykG = g.createRadialGradient(ex - 4, ey - 4, 2, ex, ey, ir * 0.135);
        ykG.addColorStop(0, '#fde047'); ykG.addColorStop(0.55, '#f59e0b'); ykG.addColorStop(1, '#c2410c');
        g.fillStyle = ykG; g.beginPath(); g.arc(ex + 2, ey + 2, ir * 0.13, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255, 255, 255, 0.65)';
        g.beginPath(); g.ellipse(ex - 4, ey - 4, ir * 0.04, ir * 0.02, -0.4, 0, Math.PI * 2); g.fill();

        const prawns = [[cx + ir * 0.24, cy - ir * 0.26, 0.35, 0.24], [cx + ir * 0.34, cy + ir * 0.18, 1.55, 0.23], [cx - ir * 0.04, cy + ir * 0.30, 2.55, 0.21]];
        for (const [px, py, rot, pr] of prawns) {
          g.save(); g.translate(px, py); g.rotate(rot);
          g.strokeStyle = 'rgba(42, 10, 6, 0.45)'; g.lineWidth = r * 0.13; g.beginPath(); g.arc(4, 5, ir * pr, -0.3, Math.PI * 0.95); g.stroke();
          g.strokeStyle = '#e85d38'; g.lineWidth = r * 0.125; g.beginPath(); g.arc(0, 0, ir * pr, -0.35, Math.PI * 0.95); g.stroke();
          g.strokeStyle = '#fda488'; g.lineWidth = r * 0.07; g.beginPath(); g.arc(-2, -2, ir * pr, -0.25, Math.PI * 0.85); g.stroke();
          g.strokeStyle = '#991b1b'; g.lineWidth = 3;
          for (let s = 0; s < 4; s++) {
            const sa = 0.1 + s * 0.52;
            g.beginPath(); g.moveTo(Math.cos(sa) * (ir * pr - 10), Math.sin(sa) * (ir * pr - 10)); g.lineTo(Math.cos(sa) * (ir * pr + 10), Math.sin(sa) * (ir * pr + 10)); g.stroke();
          }
          g.restore();
        }
        for (let k = 0; k < 20; k++) {
          const a = k * 1.15, d = (0.14 + (k % 5) * 0.15) * ir;
          g.fillStyle = k % 4 === 0 ? '#dc2626' : (k % 2 === 0 ? '#16a34a' : '#4ade80');
          g.beginPath(); g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.036, r * 0.018, a, 0, Math.PI * 2); g.fill();
        }
        const rimSh = g.createRadialGradient(cx, cy, ir * 0.72, cx, cy, ir);
        rimSh.addColorStop(0, 'rgba(0,0,0,0)'); rimSh.addColorStop(1, 'rgba(20,8,4,0.48)');
        g.fillStyle = rimSh; g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
      } else if (kind === 'buns') {
        const baseG = g.createRadialGradient(cx, cy, ir * 0.15, cx, cy, ir);
        baseG.addColorStop(0.0, '#5a321c'); baseG.addColorStop(0.7, '#2d180e'); baseG.addColorStop(1.0, '#140a06');
        g.fillStyle = baseG; g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
        g.fillStyle = 'rgba(46, 98, 52, 0.55)';
        for (let l = 0; l < 6; l++) {
          const la = (l / 6) * Math.PI * 2;
          g.beginPath(); g.ellipse(cx + Math.cos(la) * ir * 0.55, cy + Math.sin(la) * ir * 0.55, ir * 0.36, ir * 0.22, la, 0, Math.PI * 2); g.fill();
        }
        const buns = [[-0.30, -0.25, 0.37], [0.31, -0.22, 0.36], [-0.28, 0.28, 0.36], [0.30, 0.26, 0.37], [0.01, 0.02, 0.40]];
        for (const [bx, by, br] of buns) {
          const px = cx + bx * ir, py = cy + by * ir, rad = br * ir;
          g.fillStyle = 'rgba(18, 8, 4, 0.52)'; g.beginPath(); g.arc(px + 5, py + 7, rad * 1.03, 0, Math.PI * 2); g.fill();
          const bg = g.createRadialGradient(px - rad * 0.28, py - rad * 0.28, rad * 0.08, px, py, rad);
          bg.addColorStop(0.0, '#fff7e0'); bg.addColorStop(0.32, '#eab671'); bg.addColorStop(0.68, '#b86826'); bg.addColorStop(0.90, '#783810'); bg.addColorStop(1.0, '#461e08');
          g.fillStyle = bg; g.beginPath(); g.arc(px, py, rad, 0, Math.PI * 2); g.fill();
          g.strokeStyle = 'rgba(110, 48, 12, 0.36)'; g.lineWidth = 2.2;
          for (let pl = 0; pl < 8; pl++) {
            const pa = pl * (Math.PI / 4) + bx;
            g.beginPath(); g.moveTo(px + Math.cos(pa) * rad * 0.14, py + Math.sin(pa) * rad * 0.14);
            g.quadraticCurveTo(px + Math.cos(pa + 0.25) * rad * 0.45, py + Math.sin(pa + 0.25) * rad * 0.45, px + Math.cos(pa + 0.15) * rad * 0.72, py + Math.sin(pa + 0.15) * rad * 0.72); g.stroke();
          }
          g.fillStyle = 'rgba(255, 250, 232, 0.42)';
          g.beginPath(); g.ellipse(px - rad * 0.26, py - rad * 0.26, rad * 0.22, rad * 0.12, -0.6, 0, Math.PI * 2); g.fill();
          for (let s = 0; s < 8; s++) {
            const sa = s * 1.7 + bx * 5, sd = (0.12 + (s % 4) * 0.13) * rad;
            g.fillStyle = s % 3 === 0 ? '#1f1916' : '#fef9c3';
            g.beginPath(); g.ellipse(px + Math.cos(sa) * sd, py + Math.sin(sa) * sd, 3.2, 1.6, sa, 0, Math.PI * 2); g.fill();
          }
        }
        g.fillStyle = '#22c55e';
        for (let k = 0; k < 12; k++) {
          const ka = k * 1.2;
          g.beginPath(); g.ellipse(cx + Math.cos(ka) * ir * 0.36, cy + Math.sin(ka) * ir * 0.36, 4.5, 2.4, ka, 0, Math.PI * 2); g.fill();
        }
      } else {
        const dG = g.createRadialGradient(cx, cy, ir * 0.1, cx, cy, ir);
        dG.addColorStop(0, '#463224'); dG.addColorStop(1, '#1d140e');
        g.fillStyle = dG; g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
        for (let d = 0; d < 6; d++) {
          const a = (d / 6) * Math.PI * 2 + 0.2;
          g.save(); g.translate(cx + Math.cos(a) * ir * 0.50, cy + Math.sin(a) * ir * 0.50); g.rotate(a + Math.PI * 0.5);
          g.fillStyle = 'rgba(12, 8, 4, 0.45)'; g.beginPath(); g.ellipse(3, 4, ir * 0.30, ir * 0.17, 0, 0, Math.PI * 2); g.fill();
          const dg = g.createLinearGradient(-ir * 0.28, -ir * 0.15, ir * 0.28, ir * 0.15);
          dg.addColorStop(0.0, '#fef3c7'); dg.addColorStop(0.45, '#e5a348'); dg.addColorStop(0.85, '#9a4d16'); dg.addColorStop(1.0, '#5c280a');
          g.fillStyle = dg; g.beginPath(); g.ellipse(0, 0, ir * 0.29, ir * 0.16, 0, 0, Math.PI * 2); g.fill();
          g.restore();
        }
        g.fillStyle = '#f1ece4'; g.beginPath(); g.arc(cx, cy, ir * 0.28, 0, Math.PI * 2); g.fill();
        const chG = g.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, ir * 0.22);
        chG.addColorStop(0, '#ef4444'); chG.addColorStop(1, '#7f1d1d');
        g.fillStyle = chG; g.beginPath(); g.arc(cx, cy, ir * 0.22, 0, Math.PI * 2); g.fill();
      }
      g.restore();

      if (kind === 'noodle') {
        g.strokeStyle = 'rgba(20, 12, 8, 0.35)'; g.lineWidth = r * 0.056;
        g.beginPath(); g.moveTo(cx + ir * 0.08, cy + 4); g.lineTo(cx + r * 1.12, cy - r * 0.80);
        g.moveTo(cx + ir * 0.20, cy + ir * 0.12); g.lineTo(cx + r * 1.20, cy - r * 0.62); g.stroke();
        g.strokeStyle = '#3b2314'; g.lineWidth = r * 0.048;
        g.beginPath(); g.moveTo(cx + ir * 0.06, cy - 2); g.lineTo(cx + r * 1.10, cy - r * 0.85);
        g.moveTo(cx + ir * 0.18, cy + ir * 0.08); g.lineTo(cx + r * 1.18, cy - r * 0.67); g.stroke();
      }
      g.strokeStyle = 'rgba(255, 252, 244, 0.22)'; g.lineWidth = 5; g.lineCap = 'round';
      for (let st = -1; st <= 1; st++) {
        const sx = cx + st * r * 0.26;
        g.beginPath(); g.moveTo(sx, cy - r * 0.32);
        g.bezierCurveTo(sx - 16, cy - r * 0.68, sx + 18, cy - r * 0.96, sx - 6, cy - r * 1.24); g.stroke();
      }
      g.restore();
    }

    function paintPasarEataiWall(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#000000';
        g.fillRect(0, 0, w, h);
        for (let s = 0; s < 6; s++) {
          const sx = w * (0.09 + s * 0.165);
          const cone = g.createRadialGradient(sx, h * 0.01, 10, sx, h * 0.24, h * 0.52);
          cone.addColorStop(0.0, 'rgba(255, 248, 224, 1.0)');
          cone.addColorStop(0.34, 'rgba(255, 236, 194, 0.72)');
          cone.addColorStop(0.68, 'rgba(240, 214, 166, 0.24)');
          cone.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
          g.fillStyle = cone;
          g.beginPath();
          g.moveTo(sx - 26, 0); g.lineTo(sx + 26, 0);
          g.quadraticCurveTo(sx + 168, h * 0.28, sx + 230, h * 0.66);
          g.lineTo(sx - 230, h * 0.66);
          g.quadraticCurveTo(sx - 168, h * 0.28, sx - 26, 0);
          g.closePath(); g.fill();
        }
        return;
      }

      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#b5b2aa');
      bg.addColorStop(0.22, '#dddad2');
      bg.addColorStop(0.60, '#ebe8e0');
      bg.addColorStop(0.88, '#e0dcd4');
      bg.addColorStop(1.0, '#c8c4bb');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const drawHill = (cx, baseY, rx, ry, colTop, colBot) => {
        const hg = g.createLinearGradient(cx, baseY - ry, cx, baseY);
        hg.addColorStop(0.0, colTop); hg.addColorStop(0.75, colBot); hg.addColorStop(1.0, 'rgba(232, 229, 222, 0.0)');
        g.fillStyle = hg; g.beginPath(); g.ellipse(cx, baseY, rx, ry, 0, Math.PI, Math.PI * 2); g.fill();
      };
      drawHill(w * 0.16, h * 0.90, w * 0.20, h * 0.48, 'rgba(154, 164, 164, 0.56)', 'rgba(196, 200, 198, 0.22)');
      drawHill(w * 0.44, h * 0.88, w * 0.22, h * 0.66, 'rgba(126, 144, 142, 0.70)', 'rgba(176, 184, 182, 0.28)');
      drawHill(w * 0.70, h * 0.92, w * 0.24, h * 0.56, 'rgba(148, 158, 160, 0.58)', 'rgba(192, 196, 196, 0.20)');
      drawHill(w * 0.92, h * 0.90, w * 0.20, h * 0.50, 'rgba(142, 152, 156, 0.54)', 'rgba(190, 194, 194, 0.18)');
      drawHill(w * 0.30, h * 0.98, w * 0.18, h * 0.32, 'rgba(124, 134, 136, 0.48)', 'rgba(166, 172, 172, 0.18)');
      drawHill(w * 0.58, h * 0.98, w * 0.20, h * 0.36, 'rgba(118, 130, 134, 0.52)', 'rgba(160, 166, 168, 0.16)');

      const mist = g.createLinearGradient(0, h * 0.54, 0, h * 0.96);
      mist.addColorStop(0.0, 'rgba(240, 237, 230, 0.0)');
      mist.addColorStop(0.6, 'rgba(235, 232, 224, 0.30)');
      mist.addColorStop(1.0, 'rgba(216, 212, 204, 0.52)');
      g.fillStyle = mist; g.fillRect(0, h * 0.54, w, h * 0.42);

      for (let s = 0; s < 6; s++) {
        const sx = w * (0.09 + s * 0.165);
        const cone = g.createRadialGradient(sx, h * 0.01, 12, sx, h * 0.22, h * 0.54);
        cone.addColorStop(0.0, 'rgba(255, 250, 234, 0.95)');
        cone.addColorStop(0.32, 'rgba(255, 244, 214, 0.58)');
        cone.addColorStop(0.68, 'rgba(252, 238, 204, 0.22)');
        cone.addColorStop(1.0, 'rgba(255, 248, 224, 0.0)');
        g.fillStyle = cone;
        g.beginPath();
        g.moveTo(sx - 32, 0); g.lineTo(sx + 32, 0);
        g.quadraticCurveTo(sx + 170, h * 0.26, sx + 228, h * 0.64);
        g.lineTo(sx - 228, h * 0.64);
        g.quadraticCurveTo(sx - 170, h * 0.26, sx - 32, 0);
        g.closePath(); g.fill();
      }

      // Calibrated perspective composition across x=-180.5..-169.8 (u=0 -> far West sx=70%, u=1 -> near East sx=102%):
      // 'PASAR EATAI / COMING SOON' centered cleanly at u=0.44 (sx ≈ 78%)!
      g.save();
      g.translate(w * 0.44, h * 0.39);
      g.scale(0.84, 1.18);
      g.fillStyle = '#323840';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 132px "Inter", "Arial Narrow", Arial, sans-serif';
      fitFillText(g, 'PASAR EATAI', 0, 0, w * 0.62);
      g.restore();

      g.save();
      g.translate(w * 0.44, h * 0.53);
      g.scale(0.88, 1.10);
      g.fillStyle = '#4b525c';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 54px "Inter", "Arial Narrow", Arial, sans-serif';
      fitFillText(g, 'COMING SOON', 0, 0, w * 0.48);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.24, h * 0.76, 98, 'dumpling');
      drawEditorialFoodBowl(g, w * 0.66, h * 0.73, 138, 'buns');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 38px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      fitFillText(g, 'MEAT BUNS', w * 0.66, h * 0.555, w * 0.18);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.855, h * 0.69, 160, 'noodle');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 34px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      fitFillText(g, 'PENANG PRAWN MEE', w * 0.855, h * 0.485, w * 0.13);
      g.restore();

      g.strokeStyle = 'rgba(104, 102, 96, 0.14)'; g.lineWidth = 2;
      for (let p = 1; p < 8; p++) {
        const px = (p / 8) * w;
        g.beginPath(); g.moveTo(px, 0); g.lineTo(px, h); g.stroke();
      }
      const botAO = g.createLinearGradient(0, h - 96, 0, h - 28);
      botAO.addColorStop(0, 'rgba(24, 24, 26, 0.0)'); botAO.addColorStop(1, 'rgba(24, 24, 26, 0.28)');
      g.fillStyle = botAO; g.fillRect(0, h - 96, w, 68);
      g.fillStyle = '#202226'; g.fillRect(0, h - 28, w, 28);
    }

    const pasarDiffTex = makeCanvasTex(1024, 512, (g, _pw, _ph) => {
      g.save();
      g.scale(0.5, 0.5);
      paintPasarEataiWall(g, 2048, 1024, false);
      g.restore();
    }, { isSignage: true });
    const pasarEmTex = makeCanvasTex(512, 256, (g, w, h) => paintPasarEataiWall(g, w, h, true), { isSignage: true });
    const pasarMat = new THREE.MeshStandardMaterial({
      map: pasarDiffTex,
      emissive: '#fff4da',
      emissiveMap: pasarEmTex,
      emissiveIntensity: 0.28,
      roughness: 0.42,
      metalness: 0.02
    });

    // Clean warm-white architectural stucco on North (-Z) FlowRider face so 360° courtyard view is spotless!
    const stuccoTex = makeCanvasTex(256, 256, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#ebe7de');
      bg.addColorStop(0.5, '#f2efe8');
      bg.addColorStop(1.0, '#ded9ce');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(130, 126, 118, 0.22)';
      g.lineWidth = 2;
      for (const y of [85, 170]) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
    }, { repeatX: 4, repeatY: 1 });
    const flowRiderStuccoMat = new THREE.MeshStandardMaterial({ map: stuccoTex, roughness: 0.56, metalness: 0.03 });

    const peW = 10.70; // x = -180.50 .. -169.80 (exact FlowRider South rim!)
    const peH = 4.86;
    const peCx = -175.15;
    const peCz = 6.45; // z = 6.25 .. 6.65
    addMesh(
      root,
      new THREE.BoxGeometry(peW, peH, 0.40),
      [pilasterGreyMat, pilasterGreyMat, whiteCeilMat, darkSkirtMat, pasarMat, flowRiderStuccoMat],
      peCx,
      peH * 0.5,
      peCz
    );
    addMesh(root, new THREE.BoxGeometry(peW + 0.04, 0.13, 0.43), darkSkirtMat, peCx, 0.065, peCz);
    // Floor contact AO strip along South concourse side of Pasar Eatai (batched via depthWrite:false bucket!)
    addMesh(root, new THREE.PlaneGeometry(peW, 0.54), wallAoMat, peCx, 0.025, 6.92, -Math.PI / 2, 0, 0, { renderOrder: 4 });

    // 6 Recessed warm ceiling wall-wash downlight pucks grazing Pasar Eatai from overhead (y = 4.80)
    const spotPuckGeo = new THREE.CylinderGeometry(0.056, 0.062, 0.026, 10);
    for (let s = 0; s < 6; s++) {
      const sx = -180.50 + (0.09 + s * 0.165) * peW;
      addMesh(root, spotPuckGeo, warmLedMat, sx, 4.80, 6.84);
    }
  }

  // =========================================================================
  // 6. COHESIVE 1UE TRANSVERSE LINEAR ACOUSTIC BAFFLE CEILING
  //    - 6A South Concourse (z ∈ [6.50, 13.82] — 6m clear of all storefronts!):
  //      Dark plenum at y=4.86m (strictly BELOW bare southDuct y=4.90 & mixueCeil y=5.26!),
  //      brushed-grey & multi-color transverse baffles + 3 glowing warm linear LED strips!
  //    - 6B North Concourse (z ∈ [-19.2, -12.0]): strictly >= 5.28m (0 clipped North stores!)
  // =========================================================================
  {
    const greyBaffleMat = new THREE.MeshStandardMaterial({ color: '#9499a0', roughness: 0.30, metalness: 0.58 });
    const lightGreyBaffleMat = new THREE.MeshStandardMaterial({ color: '#b4b8bf', roughness: 0.28, metalness: 0.54 });
    const colorBaffleMats = [
      new THREE.MeshStandardMaterial({ color: '#be1c24', roughness: 0.34, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#dd561c', roughness: 0.34, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#d89e1c', roughness: 0.34, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#1e4fa8', roughness: 0.34, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#eceef2', roughness: 0.34, metalness: 0.14 }),
      greyBaffleMat
    ];

    // 6A. South Concourse Dark Acoustic Plenum + Transverse Baffles + 3 Warm Linear LED Strips
    // Plenum at y=4.86m (4.83..4.89m) cleanly conceals bare galvanized southDuct (y=4.90..5.50) & mixueCeil (5.26m)!
    addMesh(root, new THREE.BoxGeometry(25.8, 0.06, 7.36), darkPlenumMat, -168.3, 4.86, 10.16);

    const sInnerBladeGeo = new THREE.BoxGeometry(0.064, 0.22, 3.58);
    const sOuterBladeGeo = new THREE.BoxGeometry(0.064, 0.22, 3.52);
    let sIdx = 0;
    for (let bx = -181.0; bx <= -155.6; bx += 0.54) {
      // Inner concourse half (adjacent to Mixue white canopy edge): sleek brushed-grey transverse slats
      addMesh(root, sInnerBladeGeo, sIdx % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat, bx, 4.70, 11.96);
      // Outer Pasar Eatai half (z = 6.60..10.12): vibrant signature 1UE multi-color + grey transverse slats
      const outerMat = sIdx % 2 === 0
        ? colorBaffleMats[Math.floor(sIdx / 2) % colorBaffleMats.length]
        : (sIdx % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat);
      addMesh(root, sOuterBladeGeo, outerMat, bx, 4.70, 8.36);
      sIdx++;
    }
    // 3 Continuous Glowing Warm Linear LED Diffuser Strips slicing lengthwise between the baffles
    addMesh(root, new THREE.BoxGeometry(25.4, 0.036, 0.10), amberStripLedMat, -168.3, 4.58, 7.45);
    addMesh(root, new THREE.BoxGeometry(25.4, 0.036, 0.10), amberStripLedMat, -168.3, 4.58, 9.88);
    addMesh(root, new THREE.BoxGeometry(25.4, 0.036, 0.10), warmLedMat, -168.3, 4.58, 12.15);

    // 6B. North Concourse Matching Transverse Baffles flowing seamlessly into Old Wing (x=-182.0..-132.6, z=-19.2..-12.0, >= 5.28m!)
    const northBladeGeo = new THREE.BoxGeometry(0.068, 0.10, 4.2);
    const northAccentGeo = new THREE.BoxGeometry(0.068, 0.10, 2.8);
    let nIdx = 0;
    for (let bx = -182.0; bx <= -132.6; bx += 0.92) {
      addMesh(root, northBladeGeo, nIdx % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat, bx, 5.34, -14.2);
      addMesh(root, northAccentGeo, colorBaffleMats[Math.floor(nIdx / 2) % 5], bx, 5.34, -17.7);
      nIdx++;
    }
    addMesh(root, new THREE.BoxGeometry(49.6, 0.024, 0.095), warmLedMat, -157.3, 5.292, -14.0);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.024, 0.095), warmLedMat, -157.3, 5.292, -17.6);
  }

  return { group };
}
