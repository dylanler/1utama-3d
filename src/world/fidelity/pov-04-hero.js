// Round-30 Phase 2 360°-Cohesive GF 1UE Architecture Module:
//   - Flush South Perimeter G627 MIXUE Flagship (x=-176.28..-166.88, z >= 19.24):
//     Glossy red LED fascia, flush satin brushed-steel arched alcove w/ sculpted glossy 3D Snow King,
//     crimson feature wall w/ upright glowing white circular neon sign, recessed open counter +
//     twin stainless soft-serve machines & 3 angled cyan-blue digital menu TVs.
//   - Flush North Perimeter G623-G625 PASAR EATAI Street-Food Hoarding Mural (x=-182.80..-172.40, z <= -19.38):
//     2048x1024 painterly photographic Asian street-food bowls, misty watercolor mountains & scalloped wall-wash.
//   - Open Glossy Warm-Cream Diamond-Inlaid GF 1UE Concourse Floor (cleanly punched for FlowRider void,
//     olive lift shaft, escalator well & Giant Chess terrace — ZERO floating floor over any cutout!).
//   - Cohesive 1UE Transverse Brushed-Grey & Multi-Color Slatted Ceiling + Mixue White Downlit Canopy
//     flowing seamlessly into Old Wing (ZERO corridor-blocking walls, ZERO dead-end traps, ZERO exposed backfaces!).
// Disjoint file ownership: src/world/fidelity/pov-04-hero.js ONLY.

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const floorY = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  const root = new THREE.Group();
  root.name = 'GF_1UE_Mixue_PasarEatai_Cohesive';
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

  function makeCanvasTex(w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true, linear = false } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext('2d', { willReadFrequently: true });
    if (g) drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(canvas);
    if (srgb && !linear && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.anisotropy = 2;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.needsUpdate = true;
    return tex;
  }

  function addMesh(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, opts = null) {
    const m = new THREE.Mesh(geo, mat);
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
  const aoDiscMat = new THREE.MeshBasicMaterial({
    map: aoDiscTex,
    transparent: true,
    depthWrite: false
  });
  const aoDiscGeo = new THREE.PlaneGeometry(1, 1);

  function addContactShadow(parent, x, y, z, sx, sz) {
    const m = new THREE.Mesh(aoDiscGeo, aoDiscMat);
    m.position.set(x, y, z);
    m.rotation.set(-Math.PI / 2, 0, 0);
    m.scale.set(sx, sz, 1);
    m.userData.noMerge = true;
    m.renderOrder = 4;
    parent.add(m);
    return m;
  }

  const wallAoTex = makeCanvasTex(64, 128, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, 'rgba(16, 14, 16, 0.42)');
    grad.addColorStop(0.38, 'rgba(16, 14, 16, 0.16)');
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
  const columnShadeMat = new THREE.MeshStandardMaterial({ color: '#ddd8ce', roughness: 0.48, metalness: 0.03 });
  const whiteCeilMat = new THREE.MeshStandardMaterial({ color: '#eceae4', roughness: 0.50, metalness: 0.02 });
  const whiteCeilLipMat = new THREE.MeshStandardMaterial({ color: '#dad8d2', roughness: 0.46, metalness: 0.03 });
  const pilasterGreyMat = new THREE.MeshStandardMaterial({ color: '#babec5', roughness: 0.42, metalness: 0.08 });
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
  const warmLedMat = new THREE.MeshStandardMaterial({ color: '#fff8e6', emissive: '#ffe4a3', emissiveIntensity: 1.32, roughness: 0.2 });
  const coolWhiteLedMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#e6f2ff', emissiveIntensity: 1.26, roughness: 0.2 });
  const redLedStripMat = new THREE.MeshStandardMaterial({ color: '#ffd8d8', emissive: '#ff3838', emissiveIntensity: 1.24, roughness: 0.2 });

  // =========================================================================
  // 1. OPEN GLOSSY WARM-CREAM DIAMOND-INLAID GF 1UE CONCOURSE FLOOR
  //    Spans GF 1UE (x=-182.4..-131.2, z=-19.6..+19.6) flowing seamlessly into Old Wing,
  //    sitting at localY = 0.013 (strictly ABOVE base slab 0.000 & BELOW planar Reflector 0.022).
  //    Cleanly punched around ALL 4 real GF 1UE cutouts so ZERO floor ever floats over a void!
  // =========================================================================
  {
    const tileTex = makeCanvasTex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#efe2c7';
      g.fillRect(0, 0, w, h);

      const cells = 8; // 8x8 tiles per repeat (~0.65m per tile)
      const step = w / cells;
      const toneShifts = [0, 3, -3, 2, -2, 4, -4, 1];
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const d = toneShifts[(r * 5 + c * 3) % toneShifts.length];
          g.fillStyle = `rgb(${240 + d},${227 + d},${199 + d})`;
          g.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);

          const tg = g.createLinearGradient(c * step, r * step, (c + 1) * step, (r + 1) * step);
          tg.addColorStop(0, 'rgba(255,251,238,0.20)');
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
          dg.addColorStop(0, 'rgba(255,255,255,0.22)');
          dg.addColorStop(0.5, 'rgba(255,255,255,0.0)');
          dg.addColorStop(1, 'rgba(0,0,0,0.18)');
          g.fillStyle = dg;
          g.fillRect(-dRad, -dRad, dRad * 2, dRad * 2);
          g.restore();
        }
      }
    }, { repeatX: 1, repeatY: 1 });
    tileTex.wrapS = THREE.RepeatWrapping;
    tileTex.wrapT = THREE.RepeatWrapping;

    const creamFloorMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.22,
      metalness: 0.04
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

    // 1) Open FlowRider Courtyard Void (clears both GF [-181..-169.15,-11.05..6.90] & 1F+ [-181..-167.2,-11.05..8.45])
    ueFloorShape.holes.push(makeRectPath(-182.2, -167.0, -11.6, 8.6));
    // 2) 1UE Olive Lift Hoistway Cutout (x=-179.9..-176.9, z=13.0..16.0)
    ueFloorShape.holes.push(makeRectPath(-180.4, -176.4, 12.5, 16.5));
    // 3) 1UE GF Escalator Well (x=-148.8..-134.0, z=-3.4..+3.4)
    ueFloorShape.holes.push(makeRectPath(-149.0, -133.8, -3.6, 3.6));
    // 4) GF Giant Chess Outdoor Concrete Terrace (x=-155.0..-134.5, z=4.6..16.2)
    ueFloorShape.holes.push(makeRectPath(-155.2, -134.2, 4.4, 16.4));

    const ueFloorGeo = new THREE.ShapeGeometry(ueFloorShape);
    // True world-meter tile scale (~5.2m per 8x8 sheet = ~0.65m per ceramic tile!)
    const pos = ueFloorGeo.attributes.position;
    const uv = ueFloorGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, pos.getX(i) / 5.2, pos.getY(i) / 5.2);
    }
    uv.needsUpdate = true;
    addMesh(root, ueFloorGeo, creamFloorMat, 0, 0.013, 0, -Math.PI / 2, 0, 0);
  }

  // =========================================================================
  // 2. FLUSH SOUTH PERIMETER G627 MIXUE FLAGSHIP (x ∈ [-176.28, -166.88], z >= 19.24)
  //    Strictly clear of the open walkable concourse (z < 18.8)!
  //    100% solid 3D finished architecture from all 360° viewing angles.
  // =========================================================================
  {
    // Anchor at exact mallLayout.js G627 lot center (x=-171.58, z=20.20, rotY=Math.PI -> local +Z points North -Z!)
    const mixueG = new THREE.Group();
    mixueG.name = 'G627_Mixue_Perimeter_Flagship';
    mixueG.position.set(-171.58, 0, 20.20);
    mixueG.rotation.set(0, Math.PI, 0);
    root.add(mixueG);

    const lotW = 9.36; // x = -176.26 .. -166.90 (worldX = -171.58 - localX)

    // --- 2A. Walkable Flat Matte-Grey Concrete Threshold Pad w/ Crisp Red Border (localY=0.028..0.038, ZERO wall cells!) ---
    const concTex = makeCanvasTex(512, 256, (g, w, h) => {
      g.fillStyle = '#56585d';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 36; i++) {
        const cx = (i * 137) % w;
        const cy = (i * 211) % h;
        const r = 38 + (i % 5) * 22;
        const grad = g.createRadialGradient(cx, cy, 4, cx, cy, r);
        grad.addColorStop(0, i % 2 === 0 ? 'rgba(116,120,126,0.22)' : 'rgba(44,46,52,0.24)');
        grad.addColorStop(1, 'rgba(86,88,93,0.0)');
        g.fillStyle = grad;
        g.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      for (let i = 0; i < 900; i++) {
        g.fillStyle = i % 3 === 0 ? 'rgba(210,212,216,0.08)' : 'rgba(24,26,30,0.12)';
        g.fillRect((i * 97 + 13) % w, (i * 193 + 29) % h, 2, 2);
      }
    }, { repeatX: 2.5, repeatY: 1 });
    const concretePadMat = new THREE.MeshStandardMaterial({ map: concTex, roughness: 0.82, metalness: 0.04 });

    // Flat floor inlay right along Mixue frontage (localZ = +0.10..+2.05 -> worldZ = 18.15..20.10, strictly 1cm floor trim!)
    addMesh(mixueG, new THREE.BoxGeometry(lotW - 0.12, 0.010, 1.95), concretePadMat, 0, 0.032, 1.08);
    // Crisp crimson-red floor border strips framing the 3 exposed threshold edges
    addMesh(mixueG, new THREE.BoxGeometry(lotW - 0.04, 0.006, 0.07), redBorderMat, 0, 0.038, 2.04);
    addMesh(mixueG, new THREE.BoxGeometry(0.07, 0.006, 1.98), redBorderMat, -(lotW * 0.5 - 0.06), 0.038, 1.08);
    addMesh(mixueG, new THREE.BoxGeometry(0.07, 0.006, 1.98), redBorderMat, (lotW * 0.5 - 0.06), 0.038, 1.08);

    // --- 2B. Flush Glossy Red LED Mixue Fascia Bulkhead (localZ = +0.58..+0.84 -> worldZ = 19.36..19.62) ---
    function paintMixueFascia(g, w, h, emissiveOnly) {
      if (emissiveOnly) {
        g.fillStyle = '#360406';
        g.fillRect(0, 0, w, h);
      } else {
        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0.0, '#d91822');
        bg.addColorStop(0.20, '#be1018');
        bg.addColorStop(0.84, '#9b0b12');
        bg.addColorStop(1.0, '#72070c');
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
      }
      g.fillStyle = emissiveOnly ? '#ff6a6a' : '#ffdede';
      g.fillRect(0, 0, w, 14);

      // Left emblem: crisp circular Snow King badge + '蜜雪冰城'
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
      g.textBaseline = 'middle';
      g.font = '900 44px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', 164, h * 0.56, 200);

      // Divider 1
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(384, h * 0.28, 4, h * 0.54);

      // Center hero wordmark: 'MIXUE'
      g.fillStyle = '#ffffff';
      g.font = '900 84px "Inter", "Segoe UI", Arial, sans-serif';
      g.fillText('MIXUE', 408, h * 0.56, 260);

      // Divider 2
      g.fillStyle = 'rgba(255,255,255,0.78)';
      g.fillRect(686, h * 0.28, 4, h * 0.54);

      // Right tagline: 'SINCE 1997 / ICE CREAM & TEA' (generous right safety margin!)
      g.fillStyle = '#ffffff';
      g.font = '800 28px "Inter", Arial, sans-serif';
      g.fillText('SINCE 1997', 710, h * 0.42, 275);
      g.fillStyle = emissiveOnly ? '#ffeedd' : '#fff5e6';
      g.font = '800 26px "Inter", Arial, sans-serif';
      g.fillText('ICE CREAM & TEA', 710, h * 0.69, 285);
    }

    const fasciaMap = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, false));
    const fasciaEm = makeCanvasTex(1024, 256, (g, w, h) => paintMixueFascia(g, w, h, true));
    const fasciaFrontMat = new THREE.MeshStandardMaterial({
      map: fasciaMap,
      emissive: '#ffffff',
      emissiveMap: fasciaEm,
      emissiveIntensity: 0.88,
      roughness: 0.16,
      metalness: 0.12
    });

    addMesh(
      mixueG,
      new THREE.BoxGeometry(lotW, 0.64, 0.28),
      [mixueGlossRedMat, mixueGlossRedMat, mixueGlossRedMat, whiteCeilMat, fasciaFrontMat, mixueGlossRedMat],
      0,
      4.34,
      0.72
    );
    addMesh(mixueG, new THREE.BoxGeometry(lotW, 0.06, 0.30), redLedStripMat, 0, 4.68, 0.74);
    addMesh(mixueG, new THREE.BoxGeometry(lotW - 0.08, 0.04, 0.10), coolWhiteLedMat, 0, 4.00, 0.80);

    // --- 2C. Flush Square White Pilaster + Brushed-Stainless Arched Red Alcove + Sculpted 3D Snow King ---
    // Strictly within localZ = +0.34..+0.96 -> worldZ = 19.24..19.86 (100% flush on South perimeter wall!)
    const colFaceTex = makeCanvasTex(128, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#d8d3c9');
      bg.addColorStop(0.08, '#efebe3');
      bg.addColorStop(0.90, '#ece8df');
      bg.addColorStop(1.0, '#cec8be');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
    });
    const colFrontAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, roughness: 0.44, metalness: 0.03 });
    const colSideAoMat = new THREE.MeshStandardMaterial({ map: colFaceTex, color: '#e6e2d9', roughness: 0.48, metalness: 0.03 });

    // East perimeter white structural pilaster framing Snow King alcove (localX = -4.28, localZ = +0.44 -> worldZ = 19.45..20.07)
    const pilW = 0.72;
    const pilD = 0.62;
    const pilH = 4.02;
    addMesh(
      mixueG,
      new THREE.BoxGeometry(pilW, pilH, pilD),
      [colSideAoMat, colSideAoMat, columnPlasterMat, columnPlasterMat, colFrontAoMat, colSideAoMat],
      -4.28,
      pilH * 0.5,
      0.44
    );
    addMesh(mixueG, new THREE.BoxGeometry(pilW + 0.016, 0.05, pilD + 0.016), darkSkirtMat, -4.28, 0.025, 0.44);

    // Thick (0.56m deep) flush-mounted satin brushed-stainless arched red alcove (localZ = +0.16..+0.72 -> worldZ = 19.48..20.04!)
    const alcW = 1.18;
    const alcOuterR = alcW * 0.5;
    const alcWallH = 1.88;
    const alcDepth = 0.56;
    const alcRimT = 0.085;
    const alcCx = -4.28 + pilW * 0.5 + alcOuterR - 0.02; // -3.35 (flush tight into East pilaster, ZERO gap!)
    const alcBackZ = 0.16;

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
      bevelThickness: 0.014,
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
    addMesh(mixueG, outerShroudGeo, brushedSteelMat, alcCx, 0.036, alcBackZ);

    const seamRingGeo = new THREE.ExtrudeGeometry(outerShroudShape, {
      depth: 0.014,
      bevelEnabled: false,
      curveSegments: 14
    });
    addMesh(mixueG, seamRingGeo, brushedSteelDarkMat, alcCx, 0.036, alcBackZ + alcDepth * 0.5);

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
    addMesh(mixueG, new THREE.ExtrudeGeometry(redLinerShape, { depth: alcDepth - 0.05, bevelEnabled: false, curveSegments: 14 }), alcoveCrimsonMat, alcCx, 0.036, alcBackZ + 0.02);

    // Solid 0.14m deep-crimson arch back wall (100% opaque from all 360°!)
    const backWallShape = new THREE.Shape();
    backWallShape.moveTo(-innerR - 0.01, 0);
    backWallShape.lineTo(-innerR - 0.01, alcWallH);
    backWallShape.absarc(0, alcWallH, innerR + 0.01, Math.PI, 0, true);
    backWallShape.lineTo(innerR + 0.01, 0);
    backWallShape.closePath();

    const alcBackTex = makeCanvasTex(256, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#c81820');
      grad.addColorStop(0.28, '#aa0e16');
      grad.addColorStop(0.72, '#860910');
      grad.addColorStop(1.0, '#5a060b');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const spot = g.createRadialGradient(w * 0.5, h * 0.16, 12, w * 0.5, h * 0.24, w * 0.52);
      spot.addColorStop(0.0, 'rgba(255, 224, 192, 0.34)');
      spot.addColorStop(0.55, 'rgba(230, 56, 56, 0.12)');
      spot.addColorStop(1.0, 'rgba(130, 10, 18, 0.0)');
      g.fillStyle = spot;
      g.fillRect(0, 0, w, h);
    });
    const alcBackMat = new THREE.MeshStandardMaterial({ map: alcBackTex, emissive: '#4a060a', emissiveIntensity: 0.26, roughness: 0.28, metalness: 0.08 });
    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, { depth: 0.14, bevelEnabled: false, curveSegments: 14 });
    const bwPos = backWallGeo.attributes.position;
    const bwUv = backWallGeo.attributes.uv;
    for (let i = 0; i < bwPos.count; i++) {
      bwUv.setXY(i, (bwPos.getX(i) + innerR) / (innerR * 2), bwPos.getY(i) / (alcWallH + innerR));
    }
    bwUv.needsUpdate = true;
    addMesh(mixueG, backWallGeo, alcBackMat, alcCx, 0.036, alcBackZ + 0.01);
    addMesh(mixueG, new THREE.TorusGeometry(innerR - redLinerT - 0.015, 0.015, 6, 18, Math.PI), warmLedMat, alcCx, alcWallH + 0.036, alcBackZ + 0.28);

    // Grounded contact shadows beneath pilaster, alcove shroud & Snow King drum
    addContactShadow(mixueG, -4.28, 0.041, 0.72, 1.25, 1.15);
    addContactShadow(mixueG, alcCx, 0.041, alcBackZ + 0.38, 1.55, 1.32);

    // ---- SCULPTED GLOSSY 3D SNOW KING STATUE & BRANDED DRUM BASE ----
    const skG = new THREE.Group();
    skG.position.set(alcCx, 0.036, alcBackZ + 0.33); // even carrot nose tip sits strictly at worldZ >= 19.24!
    mixueG.add(skG);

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
      g.fillStyle = 'rgba(255, 245, 236, 0.88)';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 28px "Microsoft YaHei", "Noto Sans SC", Arial, sans-serif';
      g.fillText('蜜雪冰城', w * 0.5, h * 0.48);
      g.font = '700 14px "Inter", Arial, sans-serif';
      g.fillStyle = 'rgba(255, 234, 214, 0.78)';
      g.fillText('MIXUE  •  SINCE 1997', w * 0.5, h * 0.72);
    });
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
      g.fillText('蜜雪冰城', w * 0.5, h * 0.55);
    });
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

    // Draped glossy crimson cape around neck & behind shoulders/back (unbroken white belly!)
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

    // Sculpted glossy white 5-prong royal crown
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

    // Warm smiling Snow King face (glossy black eyes w/ catchlights, plump orange carrot nose, curved crimson smile!)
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

    // --- 2D. Flush West Crimson Feature Panel + Upright Glowing White Circular Neon Sign ---
    // Occupies localX = +2.20 .. +4.68 (worldX = -176.26 .. -173.78), localZ = +0.34..+0.64 -> worldZ = 19.56..19.86!
    addMesh(mixueG, new THREE.BoxGeometry(2.48, 4.02, 0.28), pilasterGreyMat, 3.44, 2.01, 0.46);
    addMesh(mixueG, new THREE.BoxGeometry(1.56, 3.86, 0.06), mixueCrimsonWallMat, 3.44, 2.09, 0.61);
    addMesh(mixueG, new THREE.BoxGeometry(2.50, 0.15, 0.32), darkSkirtMat, 3.44, 0.075, 0.47);

    const neonTex = makeCanvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const halo = g.createRadialGradient(cx, cy, 175, cx, cy, 248);
      halo.addColorStop(0.0, 'rgba(255, 85, 95, 0.0)');
      halo.addColorStop(0.55, 'rgba(255, 115, 125, 0.22)');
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
        g.fillText(topTxt[i], 0, 0);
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
      g.fillText('MIXUE', cx, cy + 114);
      g.restore();
    });
    const neonSignMat = new THREE.MeshStandardMaterial({
      map: neonTex,
      emissive: '#ffffff',
      emissiveMap: neonTex,
      emissiveIntensity: 1.20,
      transparent: true,
      roughness: 0.2
    });
    addMesh(mixueG, new THREE.PlaneGeometry(1.16, 1.16), neonSignMat, 3.44, 2.26, 0.67, 0, 0, 0, { noMerge: true, renderOrder: 3 });
    addMesh(mixueG, new THREE.TorusGeometry(0.49, 0.015, 6, 20), coolWhiteLedMat, 3.44, 2.26, 0.655);

    // Soft circular neon glow reflection on cream concourse floor tiles right in front of the neon panel
    const neonReflMat = new THREE.MeshBasicMaterial({
      map: neonTex,
      color: '#e0efff',
      transparent: true,
      opacity: 0.30,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    addMesh(mixueG, new THREE.PlaneGeometry(1.15, 1.25), neonReflMat, 3.44, 0.026, 2.65, -Math.PI / 2, 0, 0, { noMerge: true, renderOrder: 3 });

    // --- 2E. Recessed Open Mixue Counter Interior & 3 Angled Glowing Cyan-Blue Menu TVs ---
    // Strictly inside real G627 store bay (localX ∈ [-2.70, +2.20], localZ ∈ [-3.00, +0.42] -> worldZ ∈ [19.78, 23.20]!)
    const backWallTex = makeCanvasTex(1024, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, 0, h * 0.56);
      bg.addColorStop(0.0, '#c61820');
      bg.addColorStop(0.55, '#a20f17');
      bg.addColorStop(1.0, '#860b12');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h * 0.56);
      for (const sx of [w * 0.25, w * 0.50, w * 0.75]) {
        const glow = g.createRadialGradient(sx, h * 0.12, 16, sx, h * 0.34, 220);
        glow.addColorStop(0, 'rgba(255, 232, 198, 0.32)');
        glow.addColorStop(1, 'rgba(255, 220, 180, 0.0)');
        g.fillStyle = glow;
        g.fillRect(sx - 220, 0, 440, h * 0.65);
      }
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 28px "Inter", Arial, sans-serif';
      g.fillText('I LOVE YOU, YOU LOVE ME', w * 0.50, h * 0.34, 560);
      g.fillStyle = '#fde68a';
      g.font = '900 26px "Inter", Arial, sans-serif';
      g.fillText('MIXUE  •  ICE CREAM & TEA', w * 0.50, h * 0.44, 560);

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
    });
    const backWallMat = new THREE.MeshStandardMaterial({ map: backWallTex, emissive: '#58120c', emissiveIntensity: 0.22, roughness: 0.34 });
    // Recessed store backwall & interior side return walls strictly behind z=20.20 (localZ <= 0.30)
    addMesh(mixueG, new THREE.BoxGeometry(5.10, 4.10, 0.18), backWallMat, -0.25, 2.05, -2.85);
    addMesh(mixueG, new THREE.BoxGeometry(0.18, 4.10, 3.30), mixueCrimsonWallMat, -2.74, 2.05, -1.25);
    addMesh(mixueG, new THREE.BoxGeometry(0.18, 4.10, 3.30), mixueCrimsonWallMat, 2.24, 2.05, -1.25);
    addMesh(mixueG, new THREE.BoxGeometry(5.20, 0.14, 3.40), whiteCeilMat, -0.25, 4.06, -1.20);
    addMesh(mixueG, new THREE.BoxGeometry(4.40, 0.04, 0.18), warmLedMat, -0.25, 3.96, -0.95);

    // Service counter + gleaming stainless soft-serve machines, milk-tea urn, cup sealer & POS
    const cW = 4.60;
    addMesh(mixueG, new THREE.BoxGeometry(cW, 0.98, 0.78), cafeWhiteMat, -0.25, 0.49, -0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW + 0.04, 0.06, 0.84), snowGlossMat, -0.25, 1.01, -0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW + 0.02, 0.14, 0.80), mixueGlossRedMat, -0.25, 0.07, -0.68);
    addMesh(mixueG, new THREE.BoxGeometry(cW - 0.12, 0.025, 0.04), warmLedMat, -0.25, 0.95, -0.27);

    const softServeBodyGeo = new THREE.BoxGeometry(0.44, 0.72, 0.46);
    const dripTrayGeo = new THREE.BoxGeometry(0.42, 0.06, 0.12);
    const leverGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6);
    const cupStackGeo = new THREE.CylinderGeometry(0.052, 0.046, 0.36, 10);

    for (const mx of [-1.45, -0.82]) {
      addMesh(mixueG, softServeBodyGeo, brushedSteelMat, mx, 1.40, -0.75);
      addMesh(mixueG, new THREE.BoxGeometry(0.45, 0.14, 0.47), mixueGlossRedMat, mx, 1.72, -0.75);
      addMesh(mixueG, new THREE.BoxGeometry(0.36, 0.16, 0.04), charcoalTrimMat, mx, 1.54, -0.51);
      addMesh(mixueG, dripTrayGeo, brushedSteelDarkMat, mx, 1.07, -0.47);
      for (const lx of [-0.10, 0.0, 0.10]) {
        addMesh(mixueG, leverGeo, charcoalTrimMat, mx + lx, 1.38, -0.48, 0.35, 0, 0);
      }
    }
    addMesh(mixueG, new THREE.CylinderGeometry(0.14, 0.14, 0.48, 12), brushedSteelMat, 0.35, 1.28, -0.80);
    addMesh(mixueG, new THREE.BoxGeometry(0.34, 0.50, 0.34), charcoalTrimMat, 0.92, 1.29, -0.78);
    addMesh(mixueG, new THREE.BoxGeometry(0.28, 0.18, 0.04), mixueGlossRedMat, 0.92, 1.44, -0.60);
    addMesh(mixueG, cupStackGeo, cafeWhiteMat, 0.12, 1.22, -0.48);
    addMesh(mixueG, cupStackGeo, mixueGlossRedMat, 0.26, 1.22, -0.48);
    addMesh(mixueG, new THREE.BoxGeometry(0.28, 0.22, 0.04), charcoalTrimMat, 1.55, 1.24, -0.42, -0.22, 0, 0);
    addMesh(mixueG, new THREE.BoxGeometry(0.06, 0.16, 0.06), charcoalTrimMat, 1.55, 1.11, -0.46);

    // 3 Angled Glowing Cyan-Blue Digital Menu TVs suspended beneath the fascia (localZ = +0.22 -> worldZ = 19.98)
    const menuData = [
      { title: 'ICE CREAM & SUNDAE', bg1: '#0369a1', bg2: '#0284c7', bg3: '#06b6d4', items: [['SOFT SERVE', 'RM 2.00', '#fef08a'], ['BOBA SUNDAE', 'RM 5.00', '#fca5a5'], ['STRAWBERRY', 'RM 5.00', '#f9a8d4']] },
      { title: 'FRESH FRUIT TEA', bg1: '#075985', bg2: '#0284c7', bg3: '#0ea5e9', items: [['LEMONADE', 'RM 3.00', '#fde047'], ['PEACH OOLONG', 'RM 4.50', '#fdba74'], ['PASSION TEA', 'RM 5.00', '#fde68a']] },
      { title: 'MILK TEA SERIES', bg1: '#0369a1', bg2: '#0ea5e9', bg3: '#2563eb', items: [['PEARL MILK', 'RM 5.00', '#fcd34d'], ['SUPREME MIX', 'RM 6.00', '#fed7aa'], ['COCONUT', 'RM 5.00', '#bae6fd']] }
    ];
    const tvBezelGeo = new THREE.BoxGeometry(1.12, 0.62, 0.055);
    const tvScreenGeo = new THREE.PlaneGeometry(1.06, 0.56);
    const dropPoleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.78, 6);

    menuData.forEach((md, idx) => {
      const tx = -1.55 + idx * 1.28;
      const ty = 3.26;
      const tz = 0.22;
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
        g.fillText(md.title, w * 0.5, 18);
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
          g.fillText(label, cx, 154);
          g.fillStyle = '#facc15';
          roundRectPath(g, cx - 34, 166, 68, 24, 10);
          g.fill();
          g.fillStyle = '#7f1d1d';
          g.font = '900 13px "Inter", Arial, sans-serif';
          g.fillText(price, cx, 179);
        });
      });
      const tvMat = new THREE.MeshStandardMaterial({ map: screenTex, emissive: '#ffffff', emissiveMap: screenTex, emissiveIntensity: 0.94, roughness: 0.14 });
      addMesh(mixueG, dropPoleGeo, charcoalTrimMat, tx - 0.34, ty + 0.50, tz - 0.02);
      addMesh(mixueG, dropPoleGeo, charcoalTrimMat, tx + 0.34, ty + 0.50, tz - 0.02);
      const tvGroup = new THREE.Group();
      tvGroup.position.set(tx, ty, tz);
      tvGroup.rotation.set(0.24, 0, 0);
      mixueG.add(tvGroup);
      addMesh(tvGroup, tvBezelGeo, charcoalTrimMat, 0, 0, 0);
      addMesh(tvGroup, tvScreenGeo, tvMat, 0, 0, 0.03);
    });

    // Wall-base AO along Mixue frontage
    addMesh(mixueG, new THREE.PlaneGeometry(lotW, 0.45), wallAoMat, 0, 0.042, 0.85, -Math.PI / 2, 0, 0, { noMerge: true, renderOrder: 4 });
  }

  // =========================================================================
  // 3. FLUSH NORTH PERIMETER G623-G625 'PASAR EATAI / COMING SOON' MURAL
  //    Mounted flush on real North GF 1UE perimeter lot G623-G625 (x=-182.80..-172.40, z=-19.65..-19.45)
  //    Strictly clear of open concourse (|z| < 18.8), solid closed casing (ZERO exposed backfaces!).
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
          const cone = g.createRadialGradient(sx, h * 0.01, 10, sx, h * 0.24, h * 0.50);
          cone.addColorStop(0.0, 'rgba(255, 248, 224, 1.0)');
          cone.addColorStop(0.32, 'rgba(255, 236, 194, 0.68)');
          cone.addColorStop(0.68, 'rgba(240, 214, 166, 0.22)');
          cone.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
          g.fillStyle = cone;
          g.beginPath();
          g.moveTo(sx - 26, 0); g.lineTo(sx + 26, 0);
          g.quadraticCurveTo(sx + 165, h * 0.28, sx + 225, h * 0.64);
          g.lineTo(sx - 225, h * 0.64);
          g.quadraticCurveTo(sx - 165, h * 0.28, sx - 26, 0);
          g.closePath(); g.fill();
        }
        return;
      }

      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0.0, '#b9b6ae');
      bg.addColorStop(0.22, '#dddad2');
      bg.addColorStop(0.60, '#ebe8e0');
      bg.addColorStop(0.88, '#e0dcd4');
      bg.addColorStop(1.0, '#cac6bd');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      const drawHill = (cx, baseY, rx, ry, colTop, colBot) => {
        const hg = g.createLinearGradient(cx, baseY - ry, cx, baseY);
        hg.addColorStop(0.0, colTop); hg.addColorStop(0.75, colBot); hg.addColorStop(1.0, 'rgba(232, 229, 222, 0.0)');
        g.fillStyle = hg; g.beginPath(); g.ellipse(cx, baseY, rx, ry, 0, Math.PI, Math.PI * 2); g.fill();
      };
      drawHill(w * 0.16, h * 0.90, w * 0.20, h * 0.48, 'rgba(154, 164, 164, 0.56)', 'rgba(196, 200, 198, 0.22)');
      drawHill(w * 0.44, h * 0.88, w * 0.22, h * 0.64, 'rgba(130, 146, 144, 0.68)', 'rgba(178, 186, 184, 0.28)');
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
        const cone = g.createRadialGradient(sx, h * 0.01, 12, sx, h * 0.22, h * 0.52);
        cone.addColorStop(0.0, 'rgba(255, 250, 234, 0.92)');
        cone.addColorStop(0.32, 'rgba(255, 244, 214, 0.56)');
        cone.addColorStop(0.68, 'rgba(252, 238, 204, 0.20)');
        cone.addColorStop(1.0, 'rgba(255, 248, 224, 0.0)');
        g.fillStyle = cone;
        g.beginPath();
        g.moveTo(sx - 32, 0); g.lineTo(sx + 32, 0);
        g.quadraticCurveTo(sx + 168, h * 0.26, sx + 225, h * 0.62);
        g.lineTo(sx - 225, h * 0.62);
        g.quadraticCurveTo(sx - 168, h * 0.26, sx - 32, 0);
        g.closePath(); g.fill();
      }

      // Centered balanced composition across full 10.36m North G623-G625 storefront hoarding!
      g.save();
      g.translate(w * 0.34, h * 0.39);
      g.scale(0.80, 1.16);
      g.fillStyle = '#343a42';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 128px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('PASAR EATAI', 0, 0);
      g.restore();

      g.save();
      g.translate(w * 0.34, h * 0.53);
      g.scale(0.86, 1.08);
      g.fillStyle = '#4e545e';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 52px "Inter", "Arial Narrow", Arial, sans-serif';
      g.fillText('COMING SOON', 0, 0);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.16, h * 0.77, 96, 'dumpling');
      drawEditorialFoodBowl(g, w * 0.58, h * 0.74, 134, 'buns');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 36px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      g.fillText('MEAT BUNS', w * 0.58, h * 0.565);
      g.restore();

      drawEditorialFoodBowl(g, w * 0.81, h * 0.70, 166, 'noodle');
      g.save();
      g.fillStyle = '#2d3748'; g.font = '900 32px "Inter", Arial, sans-serif'; g.textAlign = 'center';
      g.fillText('PENANG PRAWN MEE', w * 0.81, h * 0.495);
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

    const pasarDiffTex = makeCanvasTex(2048, 1024, (g, w, h) => paintPasarEataiWall(g, w, h, false));
    const pasarEmTex = makeCanvasTex(512, 256, (g, w, h) => paintPasarEataiWall(g, w, h, true));
    const pasarMat = new THREE.MeshStandardMaterial({
      map: pasarDiffTex,
      emissive: '#fff4da',
      emissiveMap: pasarEmTex,
      emissiveIntensity: 0.26,
      roughness: 0.44,
      metalness: 0.02
    });

    // Mounted strictly flush on real North lot G623-G625 (x=-182.80..-172.40, center -177.60, worldZ=-19.65..-19.45!)
    const peW = 10.36;
    const peH = 4.72;
    addMesh(
      root,
      new THREE.BoxGeometry(peW, peH, 0.20),
      [pilasterGreyMat, pilasterGreyMat, whiteCeilMat, darkSkirtMat, pasarMat, pilasterGreyMat],
      -177.60,
      peH * 0.5,
      -19.55
    );
    addMesh(root, new THREE.BoxGeometry(peW + 0.04, 0.13, 0.23), darkSkirtMat, -177.60, 0.065, -19.55);
    addMesh(root, new THREE.PlaneGeometry(peW, 0.50), wallAoMat, -177.60, 0.025, -19.20, -Math.PI / 2, 0, 0, { noMerge: true, renderOrder: 4 });

    // 6 Recessed ceiling wall-wash downlights neatly grazing Pasar Eatai from overhead (y=4.84, strictly overhead!)
    const spotPuckGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.025, 10);
    for (let s = 0; s < 6; s++) {
      const sx = -182.78 + (0.09 + s * 0.165) * peW;
      addMesh(root, spotPuckGeo, warmLedMat, sx, 4.86, -19.12);
    }
  }

  // =========================================================================
  // 4. COHESIVE 1UE CEILING SYSTEM (STRICTLY OVERHEAD y >= 4.76m — ZERO OBSTRUCTIONS!)
  //    - Smooth White Recessed Drop-Ceiling Canopy w/ Circular Downlights over G627 Mixue South frontage
  //    - Sleek Transverse Brushed-Grey & Multi-Color 1UE Slatted Ceiling + Warm LED Strips along
  //      North (Pasar Eatai -> Mil Toast House) & South concourses, flowing seamlessly into Old Wing!
  //    - Strictly clears open FlowRider courtyard (x > -167.0 OR |z| > 11.6) & Giant Chess courtyard!
  // =========================================================================
  {
    // 4A. Smooth White Drop-Ceiling Canopy over Mixue South Promenade (x=-176.6..-166.6, z=15.4..19.9, y=4.78)
    addMesh(root, new THREE.BoxGeometry(10.0, 0.18, 4.5), [whiteCeilLipMat, whiteCeilLipMat, whiteCeilMat, whiteCeilMat, whiteCeilLipMat, whiteCeilLipMat], -171.6, 4.87, 17.65);
    const bezelGeo = new THREE.CylinderGeometry(0.095, 0.105, 0.02, 10);
    const bulbGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.024, 10);
    for (const dx of [-175.4, -172.9, -170.3, -167.8]) {
      for (const dz of [16.4, 18.6]) {
        addMesh(root, bezelGeo, pilasterGreyMat, dx, 4.774, dz);
        addMesh(root, bulbGeo, warmLedMat, dx, 4.770, dz);
      }
    }

    // 4B. Transverse Brushed-Grey & Multi-Color 1UE Linear Acoustic Baffles along North Concourse
    //     (x = -182.2 .. -132.4, z = -19.2 .. -12.0 — continuous 50m walkway flowing seamlessly into Old Wing!)
    const greyBaffleMat = new THREE.MeshStandardMaterial({ color: '#93979c', roughness: 0.32, metalness: 0.56 });
    const lightGreyBaffleMat = new THREE.MeshStandardMaterial({ color: '#b0b4ba', roughness: 0.30, metalness: 0.52 });
    const colorBaffleMats = [
      new THREE.MeshStandardMaterial({ color: '#b91c24', roughness: 0.36, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#d9541c', roughness: 0.36, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#d49a1a', roughness: 0.36, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#1e4ea8', roughness: 0.36, metalness: 0.18 }),
      new THREE.MeshStandardMaterial({ color: '#e6e8ec', roughness: 0.36, metalness: 0.14 })
    ];

    const northBladeGeo = new THREE.BoxGeometry(0.065, 0.16, 4.2);
    const northAccentGeo = new THREE.BoxGeometry(0.065, 0.16, 2.8);
    let idx = 0;
    for (let bx = -182.0; bx <= -132.6; bx += 0.78) {
      // Transverse blades running along Z (crosswise across the E-W North concourse!)
      addMesh(root, northBladeGeo, idx % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat, bx, 5.02, -14.2);
      addMesh(root, northAccentGeo, colorBaffleMats[Math.floor(idx / 2) % colorBaffleMats.length], bx, 5.02, -17.7);
      idx++;
    }
    // Dual continuous recessed warm linear LED diffuser strips along North concourse ceiling
    addMesh(root, new THREE.BoxGeometry(49.6, 0.032, 0.095), warmLedMat, -157.3, 4.94, -14.0);
    addMesh(root, new THREE.BoxGeometry(49.6, 0.032, 0.095), warmLedMat, -157.3, 4.94, -17.6);

    // 4C. Matching Transverse Multi-Color Baffles along South Concourse (East of Mixue, West of Giant Chess: x=-166.2..-155.8, z=11.6..19.2)
    const southBladeGeo = new THREE.BoxGeometry(0.065, 0.16, 4.0);
    const southAccentGeo = new THREE.BoxGeometry(0.065, 0.16, 3.0);
    let sIdx = 0;
    for (let bx = -166.0; bx <= -156.0; bx += 0.78) {
      addMesh(root, southBladeGeo, sIdx % 3 === 0 ? lightGreyBaffleMat : greyBaffleMat, bx, 5.02, 13.8);
      addMesh(root, southAccentGeo, colorBaffleMats[Math.floor(sIdx / 2) % colorBaffleMats.length], bx, 5.02, 17.3);
      sIdx++;
    }
    addMesh(root, new THREE.BoxGeometry(10.2, 0.032, 0.095), warmLedMat, -161.0, 4.94, 15.5);
  }

  return { group };
}
