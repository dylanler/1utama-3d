// Round-35 100% Fidelity GF 1UE Hero Scene Module (`POV-04`):
//   - Real South Perimeter G627 MIXUE Flagship (x ∈ [-176.26, -166.90], z >= 19.26):
//     Un-mullioned open counter strictly proud of base storefront glass (ZERO black mullions &
//     ZERO "OOLONG" backing via externalShowcaseLots + flush crimson/subway-tile backwall),
//     sneeze-guard glass & order placard, East crimson feature wall w/ upright glowing white
//     circular neon 'ICE CREAM & TEA • MIXUE' sign + floor reflection + sculpted cone standee.
//   - Real 360°-Walkable Load-Bearing Square White Column (-168.80, 17.00) w/ Flush Satin
//     Brushed-Stainless Arched Red Alcove (solid 360° stainless back!) housing sculpted glossy
//     3D Snow King statue w/ signature ice-cream cone scepter & branded drum base, chamfered
//     matte-grey concrete seating pad w/ crisp red border, 3 white tulip café tables & easel.
//   - Overhead White Recessed Downlit Drop-Ceiling Canopy + Double-Sided Glossy Red LED Mixue
//     Return Fascia ('MIXUE | SINCE 1997 • ICE CREAM & TEA') & 3 Hi-DPI Angled Cyan Menu TVs
//     (>= 3.05m clear headroom — 100% walkable underneath, 0 corridor walls, 0 dead ends!).
//   - Solid Double-Sided Floor-to-Ceiling 'PASAR EATAI • NOW OPEN (G623-G625)' Feature Mural
//     flush along the real FlowRider South courtyard edge (x ∈ [-180.50, -169.80], z ∈ [6.25, 6.65]):
//     2048x1024 Chinese Muslim culinary mural (Lanzhou Beef Noodles, Xinjiang Kebabs, Rotating
//     Hotpot) + scalloped warm wall-wash South, clean warm-white stucco North facing FlowRider.
//   - Overhead 1UE Continuous S-Curving Multi-Color (Red/White/Navy/Teal/Yellow) Transverse
//     Acoustic Slat Wave Recessed into a White Linear Acoustic Ceiling + Dark Plenum + Linear
//     LED Strips (South y=4.58..4.86m concealing bare southDuct; North >= 5.28m to Old Wing)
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
      // Full South perimeter fascia (x=-166.90..-176.26, lotW=9.36m -> u=0..1 maps to worldX=-166.90..-176.26).
      // Perpendicular canopy return at x=-172.50 (±0.13m) meets fascia at u=0.584..0.612 (px=598..627).
      // Keep East storefront bay strictly in px=48..568 and West service bay strictly in px=668..976 (0 text clipping, 0 CJK tofu!).
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(92, h * 0.55, 42, 0, Math.PI * 2); g.fill();
      if (!emissiveOnly) {
        g.fillStyle = '#c8121a';
        g.beginPath(); g.arc(92, h * 0.55, 34, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(92, h * 0.61, 18, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(92, h * 0.44, 12, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'left';
      g.font = '900 88px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE', 150, h * 0.56, 250);
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(418, h * 0.27, 4, h * 0.54);
      g.fillStyle = '#ffffff';
      g.font = '800 26px "Inter", Arial, sans-serif';
      fitFillText(g, 'SINCE 1997', 438, h * 0.42, 130);
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.font = '800 23px "Inter", Arial, sans-serif';
      fitFillText(g, 'ICE CREAM & TEA', 438, h * 0.68, 130);

      // West bay (clear right of canopy return at px=627)
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.font = '900 44px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE  •  G627', 822, h * 0.43, 300);
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.font = '800 24px "Inter", Arial, sans-serif';
      fitFillText(g, 'ICE CREAM & TEA', 822, h * 0.70, 290);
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
    { title: 'ICE CREAM & SUNDAE', bg1: '#0369a1', bg2: '#0284c7', bg3: '#06b6d4', items: [['KING CONE', 'RM 2.00', '#fef08a'], ['BOBA SUNDAE', 'RM 5.00', '#fca5a5'], ['BERRY SUNDAE', 'RM 5.00', '#f9a8d4']] },
    { title: 'FRESH FRUIT TEA', bg1: '#075985', bg2: '#0284c7', bg3: '#0ea5e9', items: [['FRESH LEMON', 'RM 3.00', '#fde047'], ['PEACH OOLONG', 'RM 4.50', '#fdba74'], ['PASSION TEA', 'RM 5.00', '#fde68a']] },
    { title: 'MILK TEA SERIES', bg1: '#0369a1', bg2: '#0ea5e9', bg3: '#2563eb', items: [['PEARL MILK', 'RM 5.00', '#fcd34d'], ['SUPREME MIX', 'RM 6.00', '#fed7aa'], ['COCONUT JELLY', 'RM 5.00', '#bae6fd']] }
  ];
  const menuTvMats = menuData.map((md) => {
    const screenTex = makeCanvasTex(512, 288, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, md.bg1);
      bg.addColorStop(0.55, md.bg2);
      bg.addColorStop(1.0, md.bg3);
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#b91c1c';
      g.fillRect(0, 0, w, 46);
      g.fillStyle = '#fef2f2';
      g.fillRect(0, 44, w, 3);
      g.fillStyle = '#ffffff';
      g.font = '900 22px "Inter", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      fitFillText(g, `MIXUE  •  ${md.title}`, w * 0.5, 23, w * 0.88);
      md.items.forEach(([label, price, cupTint], j) => {
        const cx = 86 + j * 170;
        g.fillStyle = 'rgba(12, 74, 110, 0.44)';
        roundRectPath(g, cx - 72, 60, 144, 210, 14);
        g.fill();
        g.strokeStyle = 'rgba(224, 242, 254, 0.25)';
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = cupTint;
        g.beginPath(); g.moveTo(cx - 28, 98); g.lineTo(cx + 28, 98); g.lineTo(cx + 20, 178); g.lineTo(cx - 20, 178); g.closePath(); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(cx, 98, 27, Math.PI, Math.PI * 2); g.fill();
        g.fillStyle = '#dc2626';
        g.fillRect(cx - 23, 128, 46, 15);
        g.fillStyle = '#ffffff';
        g.font = '800 15px "Inter", Arial, sans-serif';
        fitFillText(g, label, cx, 204, 128);
        g.fillStyle = '#facc15';
        roundRectPath(g, cx - 44, 222, 88, 32, 12);
        g.fill();
        g.fillStyle = '#7f1d1d';
        g.font = '900 17px "Inter", Arial, sans-serif';
        fitFillText(g, price, cx, 239, 78);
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

    // Hygienic acrylic counter sneeze-guard, syrup dispenser bottles & red 'ORDER HERE' counter placard (strictly inside counter!)
    const sneezeGlassMat = new THREE.MeshStandardMaterial({ color: '#e6f4ff', transparent: true, opacity: 0.24, roughness: 0.08, metalness: 0.12, depthWrite: false });
    addMesh(mixueG, new THREE.BoxGeometry(2.60, 0.34, 0.016), sneezeGlassMat, 0.10, 1.19, 0.91, 0, 0, 0, { noMerge: true, renderOrder: 3 });
    const sneezePostGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6);
    for (const sx of [-1.18, 0.10, 1.38]) {
      addMesh(mixueG, sneezePostGeo, brushedSteelMat, sx, 1.20, 0.91);
    }
    const syrupBottleGeo = new THREE.CylinderGeometry(0.032, 0.034, 0.24, 8);
    for (let sb = 0; sb < 3; sb++) {
      addMesh(mixueG, syrupBottleGeo, sb === 1 ? carrotOrangeMat : (sb === 2 ? mixueGlossRedMat : cafeWhiteMat), 1.32 + sb * 0.085, 1.14, 0.78);
    }
    const orderPlacardTex = makeCanvasTex(256, 128, (g, w, h) => {
      g.fillStyle = '#c8121a';
      roundRectPath(g, 0, 0, w, h, 14);
      g.fill();
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      roundRectPath(g, 6, 6, w - 12, h - 12, 10);
      g.stroke();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px "Inter", Arial, sans-serif';
      fitFillText(g, 'ORDER HERE', w * 0.5, h * 0.40, w * 0.84);
      g.fillStyle = '#fde68a';
      g.font = '800 20px "Inter", Arial, sans-serif';
      fitFillText(g, 'G627  •  MIXUE', w * 0.5, h * 0.74, w * 0.84);
    }, { isSignage: true });
    const orderPlacardMat = new THREE.MeshStandardMaterial({ map: orderPlacardTex, emissive: '#58060a', emissiveIntensity: 0.24, roughness: 0.24 });
    addMesh(mixueG, new THREE.BoxGeometry(0.36, 0.18, 0.024), [mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, orderPlacardMat, mixueGlossRedMat], 2.92, 1.11, 0.84, -0.14, 0, 0);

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
    // World bounds: x ∈ [-169.20, -168.40], z ∈ [15.43, 16.59] (flush w/ full 0.82m column depth!). Solid brushed-steel back on West (-X)!
    const alcW = 1.16;
    const alcOuterR = alcW * 0.5;
    const alcWallH = 1.88;
    const alcDepth = 0.80;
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
    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, { depth: 0.04, bevelEnabled: false, curveSegments: 14 });
    const bwPos = backWallGeo.attributes.position;
    const bwUv = backWallGeo.attributes.uv;
    for (let i = 0; i < bwPos.count; i++) {
      bwUv.setXY(i, (bwPos.getX(i) + innerR) / (innerR * 2), bwPos.getY(i) / (alcWallH + innerR));
    }
    bwUv.needsUpdate = true;
    addMesh(alcG, backWallGeo, alcBackMat, 0, 0, 0.03);
    addMesh(alcG, new THREE.TorusGeometry(innerR - redLinerT - 0.015, 0.015, 6, 18, Math.PI), warmLedMat, 0, alcWallH, 0.44);
    addContactShadow(root, colX, 0.041, colZ - colW * 0.5 - alcOuterR, 1.45, 1.55);

    // ---- SCULPTED GLOSSY 3D SNOW KING STATUE & BRANDED DRUM BASE ----
    // Seated at localZ=0.56 with max rear cape radius 0.435 -> all geometry stays strictly >= localZ=0.11 (4cm+ clear of crimson backwall at 0.07 & 8cm+ clear of stainless rear plate!)
    const skG = new THREE.Group();
    skG.position.set(0, 0, 0.56);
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
      g.fillStyle = 'rgba(255, 245, 236, 0.94)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 38px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE', w * 0.5, h * 0.44, w * 0.78);
      g.font = '700 15px "Inter", Arial, sans-serif';
      g.fillStyle = 'rgba(255, 234, 214, 0.84)';
      fitFillText(g, 'SINCE 1997  •  ICE CREAM & TEA', w * 0.5, h * 0.72, w * 0.82);
    }, { isSignage: true });
    const redDrumMat = new THREE.MeshStandardMaterial({ map: redDrumTex, roughness: 0.18, metalness: 0.12 });
    addMesh(skG, new THREE.CylinderGeometry(0.39, 0.41, 0.42, 22), [redDrumMat, mixueGlossRedMat, darkSkirtMat], 0, 0.21, 0, 0, Math.PI, 0);
    addMesh(skG, new THREE.CylinderGeometry(0.415, 0.425, 0.04, 18), darkSkirtMat, 0, 0.02, 0);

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
      g.font = '900 38px "Inter", "Segoe UI", Arial, sans-serif';
      fitFillText(g, 'MIXUE  •  SNOW KING', w * 0.5, h * 0.55, w * 0.80);
    }, { isSignage: true });
    const whitePlinthMat = new THREE.MeshStandardMaterial({ map: whitePlinthTex, roughness: 0.15, metalness: 0.04 });
    addMesh(skG, new THREE.CylinderGeometry(0.405, 0.405, 0.15, 22), [whitePlinthMat, snowGlossMat, snowGlossMat], 0, 0.495, 0, 0, Math.PI, 0);

    const bodyBaseY = 0.57;
    const snowProfile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.31, 0.01),
      new THREE.Vector2(0.37, 0.11),
      new THREE.Vector2(0.41, 0.25),
      new THREE.Vector2(0.40, 0.41),
      new THREE.Vector2(0.355, 0.55),
      new THREE.Vector2(0.29, 0.66),
      new THREE.Vector2(0.24, 0.74),
      new THREE.Vector2(0.31, 0.84),
      new THREE.Vector2(0.345, 0.97),
      new THREE.Vector2(0.34, 1.10),
      new THREE.Vector2(0.28, 1.22),
      new THREE.Vector2(0.18, 1.30),
      new THREE.Vector2(0.00, 1.33)
    ];
    addMesh(skG, new THREE.LatheGeometry(snowProfile, 22), snowGlossMat, 0, bodyBaseY, 0);

    const armGeo = new THREE.CapsuleGeometry(0.095, 0.14, 5, 10);
    addMesh(skG, armGeo, snowGlossMat, -0.37, bodyBaseY + 0.53, 0.08, 0.16, 0, 0.72);
    addMesh(skG, armGeo, snowGlossMat, 0.37, bodyBaseY + 0.53, 0.08, 0.16, 0, -0.72);

    // Iconic Mixue Snow King ice-cream cone scepter held cleanly in his right hand (strictly inside alcove bounds!)
    const scepterG = new THREE.Group();
    scepterG.position.set(-0.41, bodyBaseY + 0.56, 0.14);
    scepterG.rotation.set(0.08, 0, 0.16);
    skG.add(scepterG);
    addMesh(scepterG, new THREE.CylinderGeometry(0.018, 0.016, 0.64, 8), snowCapeMat, 0, 0.04, 0);
    addMesh(scepterG, new THREE.ConeGeometry(0.068, 0.16, 10), carrotOrangeMat, 0, 0.38, 0, Math.PI, 0, 0);
    addMesh(scepterG, new THREE.SphereGeometry(0.072, 10, 8), snowGlossMat, 0, 0.47, 0);
    addMesh(scepterG, new THREE.ConeGeometry(0.046, 0.09, 8), snowGlossMat, 0, 0.55, 0);

    const snowCapeDoubleMat = new THREE.MeshStandardMaterial({ color: '#b80f18', roughness: 0.20, metalness: 0.10, side: THREE.DoubleSide });
    addMesh(skG, new THREE.TorusGeometry(0.25, 0.042, 8, 20), snowCapeMat, 0, bodyBaseY + 0.73, 0.0, Math.PI * 0.5, 0, 0);
    const rearShoulderProfile = [
      new THREE.Vector2(0.26, 0.73),
      new THREE.Vector2(0.32, 0.67),
      new THREE.Vector2(0.39, 0.57),
      new THREE.Vector2(0.425, 0.42),
      new THREE.Vector2(0.435, 0.22),
      new THREE.Vector2(0.425, 0.02)
    ];
    addMesh(skG, new THREE.LatheGeometry(rearShoulderProfile, 16, Math.PI * 0.48, Math.PI * 1.04), snowCapeDoubleMat, 0, bodyBaseY, -0.010);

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
      // Front legs tilt back (rx=-0.08) to apex while rear leg tilts forward (rx=+0.22) -> all 3 legs sit strictly behind poster!
      addMesh(eg, legGeo, charcoalTrimMat, -0.14, 0.76, 0.05, -0.08, 0, -0.10);
      addMesh(eg, legGeo, charcoalTrimMat, 0.14, 0.76, 0.05, -0.08, 0, 0.10);
      addMesh(eg, legGeo, charcoalTrimMat, 0, 0.76, -0.18, 0.22, 0, 0);
      // Horizontal easel ledge supporting bottom of poster cleanly in front of front legs
      addMesh(eg, new THREE.BoxGeometry(0.56, 0.026, 0.05), charcoalTrimMat, 0, 0.71, 0.102, -0.08, 0, 0);
      addMesh(eg, new THREE.BoxGeometry(0.56, 0.84, 0.04), [charcoalTrimMat, charcoalTrimMat, charcoalTrimMat, charcoalTrimMat, easelMat, charcoalTrimMat], 0, 1.14, 0.072, -0.08, 0, 0);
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
  // 5. SOLID DOUBLE-SIDED 'PASAR EATAI • NOW OPEN (G623-G625)' FEATURE MURAL WALL
  //    Mounted flush along the real GF FlowRider South courtyard edge:
  //    x ∈ [-180.50, -169.80] (10.70m wide), z ∈ [6.25, 6.65], y = 0..4.86m.
  //    - South (+Z) face: 2048x1024 Chinese Muslim culinary mural (Lanzhou Beef Noodles,
  //      Xinjiang Kebabs & Rotating Hotpot — official 1utama.com.my G623-G625) + 6 wall-wash cones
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
      const rimBase = kind === 'noodle' ? '#1f3a40' : kind === 'kebabs' ? '#3d281c' : '#5e211b';
      const rimHighlight = kind === 'noodle' ? '#8fb0b2' : kind === 'kebabs' ? '#c29b76' : '#d6a488';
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
        // Lanzhou Hand-Pulled Beef Noodles: clear golden beef broth, chili oil sheen, white noodles, braised beef, radish & cilantro
        const broth = g.createRadialGradient(cx - ir * 0.16, cy - ir * 0.20, ir * 0.08, cx, cy, ir);
        broth.addColorStop(0.0, '#e8a246');
        broth.addColorStop(0.45, '#c46822');
        broth.addColorStop(0.80, '#8e3214');
        broth.addColorStop(1.0, '#4a160a');
        g.fillStyle = broth;
        g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);

        // Aromatic red chili oil droplets
        for (let i = 0; i < 24; i++) {
          const a = i * 1.42;
          const d = ((i * 31) % 85) / 100 * ir;
          const orad = 4 + (i % 5) * 3.2;
          g.fillStyle = i % 3 === 0 ? 'rgba(255, 210, 128, 0.28)' : 'rgba(220, 44, 22, 0.42)';
          g.beginPath(); g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, orad * 1.3, orad * 0.85, a, 0, Math.PI * 2); g.fill();
        }
        // Hand-pulled silky white Lanzhou lamian noodles
        g.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          g.strokeStyle = pass === 0 ? 'rgba(130, 82, 34, 0.58)' : '#faf3dc';
          g.lineWidth = pass === 0 ? r * 0.040 : r * 0.024;
          for (let n = 0; n < 16; n++) {
            const ang = -0.5 + (n / 15) * 1.4;
            const yOff = -ir * 0.46 + n * (ir * 0.070);
            const sx = cx - ir * 0.72 + Math.sin(n * 1.3) * ir * 0.14;
            const ex = cx + ir * 0.56 + Math.cos(n * 1.7) * ir * 0.16;
            const shift = pass === 0 ? 3 : 0;
            g.beginPath();
            g.moveTo(sx, cy + yOff + shift);
            g.bezierCurveTo(cx - ir * 0.20, cy + yOff - 22 + (n % 3) * 14 + shift, cx + ir * 0.18, cy + yOff + 24 - (n % 4) * 12 + shift, ex, cy + yOff - Math.sin(ang) * 16 + shift);
            g.stroke();
          }
        }
        // Thin white daikon radish slices
        for (const [rx, ry, rot] of [[-0.42, 0.24, 0.4], [-0.18, 0.44, -0.35], [-0.46, -0.06, 0.8]]) {
          g.save(); g.translate(cx + rx * ir, cy + ry * ir); g.rotate(rot);
          g.fillStyle = 'rgba(248, 246, 236, 0.86)';
          g.beginPath(); g.ellipse(0, 0, ir * 0.19, ir * 0.14, 0, 0, Math.PI * 2); g.fill();
          g.restore();
        }
        // Braised spiced Lanzhou beef slices
        for (const [bx, by, rot] of [[0.22, -0.24, -0.32], [0.34, 0.14, 0.28], [-0.04, -0.34, 0.15], [0.06, 0.26, -0.45]]) {
          g.save(); g.translate(cx + bx * ir, cy + by * ir); g.rotate(rot);
          g.fillStyle = 'rgba(32, 10, 6, 0.42)';
          g.beginPath(); g.ellipse(4, 5, ir * 0.26, ir * 0.15, 0, 0, Math.PI * 2); g.fill();
          const bfG = g.createLinearGradient(-ir * 0.24, -ir * 0.12, ir * 0.24, ir * 0.12);
          bfG.addColorStop(0, '#8c4424'); bfG.addColorStop(0.55, '#5c2612'); bfG.addColorStop(1, '#3b1508');
          g.fillStyle = bfG;
          g.beginPath(); g.ellipse(0, 0, ir * 0.25, ir * 0.14, 0, 0, Math.PI * 2); g.fill();
          g.strokeStyle = 'rgba(220, 180, 138, 0.28)'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(-ir * 0.14, -ir * 0.03); g.lineTo(ir * 0.14, ir * 0.04); g.stroke();
          g.restore();
        }
        // Fresh scallion & cilantro garnish + red chili flakes
        for (let k = 0; k < 24; k++) {
          const a = k * 1.15, d = (0.12 + (k % 5) * 0.16) * ir;
          g.fillStyle = k % 5 === 0 ? '#dc2626' : (k % 2 === 0 ? '#15803d' : '#4ade80');
          g.beginPath(); g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.038, r * 0.018, a, 0, Math.PI * 2); g.fill();
        }
        const rimSh = g.createRadialGradient(cx, cy, ir * 0.72, cx, cy, ir);
        rimSh.addColorStop(0, 'rgba(0,0,0,0)'); rimSh.addColorStop(1, 'rgba(20,8,4,0.48)');
        g.fillStyle = rimSh; g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
      } else if (kind === 'kebabs') {
        // Xinjiang Char-Grilled Lamb Kebabs (Chuanr) over warm naan flatbread w/ cumin & red onion
        const baseG = g.createRadialGradient(cx, cy, ir * 0.15, cx, cy, ir);
        baseG.addColorStop(0.0, '#4f3320'); baseG.addColorStop(0.7, '#2a190f'); baseG.addColorStop(1.0, '#140b06');
        g.fillStyle = baseG; g.fillRect(cx - ir, cy - ir, ir * 2, ir * 2);
        // Toasted Xinjiang sesame naan base
        const naanG = g.createRadialGradient(cx - ir * 0.15, cy - ir * 0.15, ir * 0.1, cx, cy, ir * 0.76);
        naanG.addColorStop(0, '#f5d494'); naanG.addColorStop(0.65, '#cfa052'); naanG.addColorStop(1, '#8c5a20');
        g.fillStyle = naanG; g.beginPath(); g.arc(cx, cy, ir * 0.74, 0, Math.PI * 2); g.fill();
        // 4 diagonal charred lamb skewers
        for (let sk = -1.5; sk <= 1.5; sk += 1.0) {
          g.save();
          g.translate(cx + sk * ir * 0.14, cy + sk * ir * 0.24);
          g.rotate(-0.42);
          g.strokeStyle = '#d4d4d8'; g.lineWidth = 4;
          g.beginPath(); g.moveTo(-ir * 0.72, 0); g.lineTo(ir * 0.72, 0); g.stroke();
          for (let c = -2; c <= 2; c++) {
            const mx = c * ir * 0.22;
            g.fillStyle = 'rgba(22, 8, 4, 0.45)';
            roundRectPath(g, mx - ir * 0.08 + 3, -ir * 0.07 + 4, ir * 0.17, ir * 0.14, 6); g.fill();
            const mtG = g.createLinearGradient(mx - ir * 0.08, -ir * 0.07, mx + ir * 0.08, ir * 0.07);
            mtG.addColorStop(0, '#b45309'); mtG.addColorStop(0.55, '#7c2d12'); mtG.addColorStop(1, '#451a03');
            g.fillStyle = mtG;
            roundRectPath(g, mx - ir * 0.08, -ir * 0.07, ir * 0.17, ir * 0.14, 6); g.fill();
            // Cumin & chili spice flecks
            g.fillStyle = '#fde68a';
            g.fillRect(mx - 4, -3, 3, 2);
            g.fillStyle = '#ef4444';
            g.fillRect(mx + 2, 2, 3, 2);
          }
          g.restore();
        }
        // Crisp green coriander & red onion rings
        g.strokeStyle = '#c026d3'; g.lineWidth = 3;
        g.beginPath(); g.arc(cx - ir * 0.42, cy - ir * 0.36, ir * 0.12, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(cx + ir * 0.44, cy + ir * 0.34, ir * 0.11, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#22c55e';
        for (let k = 0; k < 14; k++) {
          const ka = k * 1.1;
          g.beginPath(); g.ellipse(cx + Math.cos(ka) * ir * 0.48, cy + Math.sin(ka) * ir * 0.48, 4.5, 2.4, ka, 0, Math.PI * 2); g.fill();
        }
      } else {
        // Rotating Hotpot: split bubbling mala & golden herbal broth pot w/ rolled beef, lotus root & greens
        const leftG = g.createRadialGradient(cx - ir * 0.3, cy, ir * 0.08, cx - ir * 0.2, cy, ir);
        leftG.addColorStop(0, '#dc2626'); leftG.addColorStop(0.7, '#991b1b'); leftG.addColorStop(1, '#450a0a');
        g.fillStyle = leftG; g.fillRect(cx - ir, cy - ir, ir, ir * 2);
        const rightG = g.createRadialGradient(cx + ir * 0.3, cy, ir * 0.08, cx + ir * 0.2, cy, ir);
        rightG.addColorStop(0, '#fef3c7'); rightG.addColorStop(0.65, '#d97706'); rightG.addColorStop(1, '#78350f');
        g.fillStyle = rightG; g.fillRect(cx, cy - ir, ir, ir * 2);
        // S-divider stainless pot wall
        g.strokeStyle = '#e5e7eb'; g.lineWidth = Math.max(4, r * 0.055);
        g.beginPath(); g.moveTo(cx, cy - ir); g.bezierCurveTo(cx + ir * 0.22, cy - ir * 0.35, cx - ir * 0.22, cy + ir * 0.35, cx, cy + ir); g.stroke();
        // Hotpot ingredients (beef rolls, lotus root, mushrooms, bok choy)
        for (const [ix, iy, col] of [[-0.42, -0.26, '#fca5a5'], [-0.36, 0.28, '#ef4444'], [0.40, -0.22, '#fef9c3'], [0.36, 0.26, '#4ade80']]) {
          g.fillStyle = col;
          g.beginPath(); g.ellipse(cx + ix * ir, cy + iy * ir, ir * 0.22, ir * 0.14, ix, 0, Math.PI * 2); g.fill();
        }
        // Floating chili pods & goji berries
        g.fillStyle = '#b91c1c';
        for (let c = 0; c < 6; c++) {
          const ca = c * 1.1;
          g.beginPath(); g.ellipse(cx - ir * 0.45 + Math.cos(ca) * ir * 0.22, cy + Math.sin(ca) * ir * 0.45, 7, 3, ca, 0, Math.PI * 2); g.fill();
        }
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
      // 'PASAR EATAI / NOW OPEN • G623-G625' centered cleanly at u=0.44 (sx ≈ 78%)!
      g.save();
      g.translate(w * 0.44, h * 0.36);
      g.scale(0.84, 1.18);
      g.fillStyle = '#323840';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 132px "Inter", "Arial Narrow", Arial, sans-serif';
      fitFillText(g, 'PASAR EATAI', 0, 0, w * 0.62);
      g.restore();

      g.save();
      g.translate(w * 0.44, h * 0.49);
      g.scale(0.88, 1.08);
      g.fillStyle = '#8a2b14';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 44px "Inter", "Arial Narrow", Arial, sans-serif';
      fitFillText(g, 'NOW OPEN  •  G623-G625', 0, 0, w * 0.50);
      g.restore();

      g.save();
      g.translate(w * 0.44, h * 0.56);
      g.fillStyle = '#4b525c';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 28px "Inter", Arial, sans-serif';
      fitFillText(g, 'CHINESE MUSLIM CUISINE  •  HALAL', 0, 0, w * 0.48);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.22, h * 0.76, 102, 'hotpot');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 32px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      fitFillText(g, 'ROTATING HOTPOT', w * 0.22, h * 0.62, w * 0.18);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.66, h * 0.73, 138, 'kebabs');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 36px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      fitFillText(g, 'XINJIANG KEBABS', w * 0.66, h * 0.555, w * 0.18);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.855, h * 0.69, 160, 'noodle');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 34px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      fitFillText(g, 'LANZHOU BEEF NOODLES', w * 0.855, h * 0.485, w * 0.16);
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
  // 6. COHESIVE 1UE CONTINUOUS S-CURVING MULTI-COLOR TRANSVERSE ACOUSTIC SLAT WAVE
  //    RECESSED INTO A WHITE LINEAR ACOUSTIC CEILING (bLGYmQT1dB0 06:25-07:41 verified!):
  //    - Authentic 5-color palette: red, white, navy, teal & yellow narrow metal slats
  //      + satin silver-grey transition slats recessed inside a white linear acoustic soffit.
  //    - 6A South Concourse (x ∈ [-181.0, -155.6], z ∈ [6.50, 13.82]):
  //      Dark plenum at y=4.86m (strictly BELOW bare southDuct y=4.90 & mixueCeil y=5.26!),
  //      white linear acoustic flanking margins, continuous S-curving wave of narrow slats
  //      & warm linear LED cove diffusers (bottom >= 4.57m clear headroom!).
  //    - 6B North Concourse (x ∈ [-182.0, -132.6], z ∈ [-19.2, -12.0], >= 5.28m!):
  //      Continuous S-curving multi-color slat wave recessed into white linear acoustic
  //      ceiling flowing past Mil Toast / Wilford corridor seamlessly toward Old Wing.
  // =========================================================================
  {
    const whiteAcousticTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#f1efe9';
      g.fillRect(0, 0, w, h);
      const planks = 16;
      const step = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * step;
        g.fillStyle = i % 2 === 0 ? '#f4f2ec' : '#eceae3';
        g.fillRect(0, y + 1, w, step - 2);
        g.fillStyle = 'rgba(130, 132, 136, 0.24)';
        g.fillRect(0, y, w, 2);
      }
    }, { repeatX: 6, repeatY: 2 });
    const whiteAcousticCeilMat = new THREE.MeshStandardMaterial({
      map: whiteAcousticTex,
      roughness: 0.46,
      metalness: 0.04
    });

    const greyBaffleMat = new THREE.MeshStandardMaterial({ color: '#9ba1a9', roughness: 0.30, metalness: 0.56 });
    const lightGreyBaffleMat = new THREE.MeshStandardMaterial({ color: '#c0c5cc', roughness: 0.28, metalness: 0.52 });
    // Video-verified 1UE GF palette: red / white / navy / teal / yellow
    const waveColorMats = [
      new THREE.MeshStandardMaterial({ color: '#c81d25', roughness: 0.30, metalness: 0.20 }), // Red
      new THREE.MeshStandardMaterial({ color: '#f3f5f8', roughness: 0.28, metalness: 0.14 }), // White
      new THREE.MeshStandardMaterial({ color: '#1a3365', roughness: 0.32, metalness: 0.22 }), // Navy
      new THREE.MeshStandardMaterial({ color: '#0f8a8e', roughness: 0.30, metalness: 0.20 }), // Teal
      new THREE.MeshStandardMaterial({ color: '#e6b41e', roughness: 0.30, metalness: 0.18 })  // Yellow
    ];
    // Single shared unit slat geometry scaled per slat -> lightweight & batch-friendly!
    const unitSlatGeo = new THREE.BoxGeometry(0.056, 1.0, 1.0);

    // 6A. South Concourse Dark Recessed Plenum + White Linear Acoustic Flanking Ceiling + S-Curving Wave
    // Strictly terminates at x=-164.2 (x ∈ [-181.2, -164.2], 17.0m wide) — 44cm clear of mallArchitecture.js baffles (x >= -163.75)
    // and 6.2m clear of GF hanging wayfinding sign ('MRT Pintu B' / 'One World Hotel' at x=-158.0)!
    addMesh(root, new THREE.BoxGeometry(17.0, 0.06, 7.36), darkPlenumMat, -172.7, 4.86, 10.16);
    // Flanking white linear acoustic ceiling soffits framing the recessed S-curve wave channel
    addMesh(root, new THREE.BoxGeometry(17.0, 0.08, 1.06), whiteAcousticCeilMat, -172.7, 4.78, 7.03);
    addMesh(root, new THREE.BoxGeometry(17.0, 0.08, 1.06), whiteAcousticCeilMat, -172.7, 4.78, 13.29);
    // Crisp brushed-aluminum reveal beads bordering the recessed wave trough + East termination trim at x=-164.2
    addMesh(root, new THREE.BoxGeometry(17.0, 0.04, 0.04), brushedSteelMat, -172.7, 4.73, 7.56);
    addMesh(root, new THREE.BoxGeometry(17.0, 0.04, 0.04), brushedSteelMat, -172.7, 4.73, 12.76);
    addMesh(root, new THREE.BoxGeometry(0.06, 0.14, 7.36), brushedSteelMat, -164.2, 4.79, 10.16);

    let sIdx = 0;
    for (let bx = -181.0; bx <= -164.2; bx += 0.42) {
      const phase = (bx + 181.0) * 0.22; // Matches mallArchitecture.js S-curve spatial frequency
      const waveCenterZ = 10.16 + Math.sin(phase) * 1.35;
      const waveHalfW = 2.02 + 0.36 * Math.cos((bx + 181.0) * 0.30);
      const zMin = Math.max(6.66, waveCenterZ - waveHalfW);
      const zMax = Math.min(13.66, waveCenterZ + waveHalfW);
      const slatLen = zMax - zMin;
      const slatCz = (zMin + zMax) * 0.5;
      const slatH = 0.20 + 0.05 * Math.sin((bx + 181.0) * 0.34);
      // Alternating vibrant 5-color clusters w/ subtle white/silver rhythm
      const mat = sIdx % 6 === 5
        ? (sIdx % 12 === 5 ? lightGreyBaffleMat : greyBaffleMat)
        : waveColorMats[Math.floor(sIdx / 2) % waveColorMats.length];
      const slat = addMesh(root, unitSlatGeo, mat, bx, 4.72 - (slatH - 0.20) * 0.4, slatCz);
      slat.scale.set(1, slatH, slatLen);
      sIdx++;
    }
    // Recessed warm linear LED cove strips along the white acoustic channel margins + subtle center cove
    addMesh(root, new THREE.BoxGeometry(16.8, 0.032, 0.085), amberStripLedMat, -172.6, 4.715, 7.62);
    addMesh(root, new THREE.BoxGeometry(16.8, 0.032, 0.085), warmLedMat, -172.6, 4.715, 12.70);
    addMesh(root, new THREE.BoxGeometry(16.8, 0.028, 0.075), amberStripLedMat, -172.6, 4.82, 10.16);

    // 6B. North Concourse Continuous S-Curving Multi-Color Wave Recessed into White Linear Acoustic Ceiling
    // Spans x = -182.0..-132.6 (running seamlessly past Mil Toast / Wilford corridor into Old Wing, strictly >= 5.28m!)
    addMesh(root, new THREE.BoxGeometry(49.6, 0.05, 1.12), whiteAcousticCeilMat, -157.3, 5.36, -18.64);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.05, 1.12), whiteAcousticCeilMat, -157.3, 5.36, -12.56);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.03, 0.04), brushedSteelMat, -157.3, 5.325, -18.08);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.03, 0.04), brushedSteelMat, -157.3, 5.325, -13.12);

    let nIdx = 0;
    for (let bx = -182.0; bx <= -132.6; bx += 0.54) {
      const phase = (bx + 182.0) * 0.22;
      const waveCenterZ = -15.60 + Math.sin(phase) * 1.45;
      const waveHalfW = 2.08 + 0.34 * Math.cos((bx + 182.0) * 0.30);
      const zMin = Math.max(-18.95, waveCenterZ - waveHalfW);
      const zMax = Math.min(-12.25, waveCenterZ + waveHalfW);
      const slatLen = zMax - zMin;
      const slatCz = (zMin + zMax) * 0.5;
      const slatH = 0.095 + 0.020 * Math.sin((bx + 182.0) * 0.34);
      const mat = nIdx % 6 === 5
        ? (nIdx % 12 === 5 ? lightGreyBaffleMat : greyBaffleMat)
        : waveColorMats[Math.floor(nIdx / 2) % waveColorMats.length];
      const slat = addMesh(root, unitSlatGeo, mat, bx, 5.34, slatCz);
      slat.scale.set(1, slatH, slatLen);
      nIdx++;
    }
    addMesh(root, new THREE.BoxGeometry(49.6, 0.024, 0.085), warmLedMat, -157.3, 5.292, -18.02);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.024, 0.085), warmLedMat, -157.3, 5.292, -13.18);
  }

  return { group };
}
