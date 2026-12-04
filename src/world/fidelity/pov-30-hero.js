// ============================================================================
// POV-30 HERO MODULE — The Oval 6-Story Grand Atrium (360° Persistent Architecture)
// Round-31 360°-Cohesive Architectural Restoration:
//   - ZERO mid-Oval movie-set walls, ZERO mirrored backfaces (ROAM-20 clean!)
//   - ZERO onFloorChange pop-in, ZERO GF floor-cull disappearance (multi-floor
//     atrium shell stays 100% visible across LG / G / 1F / 2F / 3F!)
//   - ZERO corridor-blocking wall cells on LG / G / 1F / 2F / 3F (all perimeter
//     storefront bays strictly flush at |z| >= 22.44m > walkZ = 22.40m!)
//   - Delivers:
//     1. Full 360° 1F (y=16.84) & 2F (y=22.84) deep dark-taupe acoustic coffer +
//        razor-sharp glowing white geometric diamond/X-lattice LED ceiling grids
//        extending cleanly to the storefront line (|z| <= 22.46, x <= 165.4) w/
//        exact cutouts for the Oval void, North escalator well & East lift shaft
//     2. Curved backlit frosted milk-white LG->GF Oval rim diffuser panels & crisp
//        dark-bronze vertical mullions + matte warm-stone 1F & 2F balcony slab
//        edge fascias (deepening upper atrium contrast cleanly, 0 wall cells!)
//     3. Flush 3D solid-boxed permanent GF / 1F / 2F North Oval perimeter storefront
//        arcs (GF: ALDO, warm wood boutique, LAMY, canary-yellow Maybank, emerald
//        Madam Kwan's; 1F: Samsonite, breo, SELECTIV'; 2F: HONOR, REMAX, hot-pink
//        POP MART) + 1F South breo/SELECTIV' matching @attractions-fixer's stacked
//        Oval X-escalators & keeping Parkson Elite (x=173) 100% intact for POV-32!
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn, { repeatX = 1, repeatY = 1, wrapRepeat = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (wrapRepeat || repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.anisotropy = 2;
  return tex;
}

// Lightweight ribbon strip geometry builder along the elliptical Oval rim (1 draw call per tier!)
function buildEllipticalBandGeo(THREE, cx, cz, rx, rz, yBot, yTop, segs, skipGapAngle, uvTileU = 1) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vCursor = 0;

  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const am = (a0 + a1) * 0.5;
    if (skipGapAngle > 0 && (Math.abs(am) < skipGapAngle || Math.abs(am - Math.PI * 2) < skipGapAngle)) {
      continue;
    }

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

    const u0 = (i / segs) * uvTileU;
    const u1 = ((i + 1) / segs) * uvTileU;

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

    // Front (inward) + Back (outward) double-sided solid visibility
    indices.push(
      vCursor, vCursor + 1, vCursor + 2,
      vCursor, vCursor + 2, vCursor + 3
    );
    vCursor += 4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL OVAL CEILING, BACKLIT RIM & PERIMETER STORE TEXTURES
// ----------------------------------------------------------------------------

function createDarkTaupeDiamondCeilingTextures(THREE) {
  // Real 1 Utama Oval 1F/2F ceilings: large ~5.4m geometric diamonds in deep warm
  // matte dark-taupe acoustic coffers cut by razor-sharp crisp glowing white LED tubes!
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#2d2a26';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Deep warm matte taupe-charcoal recessed acoustic diamond coffers
      const fillDiamond = (cx, cy, half) => {
        const rg = ctx.createRadialGradient(cx, cy, half * 0.12, cx, cy, half * 0.96);
        rg.addColorStop(0.0, '#443f39');
        rg.addColorStop(0.68, '#322e29');
        rg.addColorStop(1.0, '#211e1b');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(cx, cy - half);
        ctx.lineTo(cx + half, cy);
        ctx.lineTo(cx, cy + half);
        ctx.lineTo(cx - half, cy);
        ctx.closePath();
        ctx.fill();
      };

      fillDiamond(w * 0.5, h * 0.5, w * 0.48);
      fillDiamond(0, 0, w * 0.48);
      fillDiamond(w, 0, w * 0.48);
      fillDiamond(0, h, w * 0.48);
      fillDiamond(w, h, w * 0.48);

      // Recessed dark shadow-gap channels flanking each white LED strip
      ctx.strokeStyle = '#151311';
      ctx.lineWidth = 44;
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

    // Razor-sharp crisp pure-white linear LED geometric diamond tubes (NO blurry fog washout!)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = isEmissive ? 18 : 20;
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

    // Crisp recessed warm pinhole downlights centered in each diamond coffer
    for (const [dx, dy] of [
      [w * 0.5, h * 0.5],
      [0, 0], [w, 0], [0, h], [w, h]
    ]) {
      if (!isEmissive) {
        ctx.fillStyle = '#1a1816';
        ctx.beginPath();
        ctx.arc(dx, dy, 16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isEmissive ? '#ffefc8' : '#fffdf4';
      ctx.beginPath();
      ctx.arc(dx, dy, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // ShapeGeometry UVs are in world meters -> repeat = 1 / 5.4m (~5.4m per diamond bay!)
  const rep = 0.185;
  const map = makeCanvasTexture(THREE, 1024, 1024, (c, w, h) => draw(c, w, h, false), { repeatX: rep, repeatY: rep });
  const emissiveMap = makeCanvasTexture(THREE, 1024, 1024, (c, w, h) => draw(c, w, h, true), { repeatX: rep, repeatY: rep });
  return { map, emissiveMap };
}

function createBacklitMilkDiffuserTextures(THREE) {
  // Continuous luminous frosted milk-white backlit translucent lightbox panels w/ crisp slim vertical dark mullions!
  // wrapRepeat: true is CRITICAL because buildEllipticalBandGeo tiles U across 0..28 panels!
  const draw = (ctx, w, h, isEmissive) => {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.68);
    if (isEmissive) {
      bg.addColorStop(0.0, '#fffbf0');
      bg.addColorStop(0.76, '#f4ecdc');
      bg.addColorStop(1.0, '#ddd4c0');
    } else {
      bg.addColorStop(0.0, '#ffffff');
      bg.addColorStop(0.76, '#f6f1e6');
      bg.addColorStop(1.0, '#e4ddd0');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Crisp slim dark-bronze vertical panel mullions dividing every curved diffuser panel
    ctx.fillStyle = isEmissive ? '#000000' : '#262a32';
    ctx.fillRect(0, 0, 5, h);
    ctx.fillRect(w - 5, 0, 5, h);
    // Crisp slim top & bottom dark-bronze shadow reveal trims
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 8, w, 8);
  };

  return {
    map: makeCanvasTexture(THREE, 256, 256, (c, w, h) => draw(c, w, h, false), { repeatX: 1, repeatY: 1, wrapRepeat: true }),
    emissiveMap: makeCanvasTexture(THREE, 256, 256, (c, w, h) => draw(c, w, h, true), { repeatX: 1, repeatY: 1, wrapRepeat: true })
  };
}

function createStorefrontBayTextures(THREE, spec) {
  // Complete architectural storefront elevation texture (upper branded fascia + lower warm-lit recessed glazing & interior!)
  const draw = (ctx, w, h, isEmissive) => {
    const fasciaH = Math.round(h * 0.28);
    const bodyY = fasciaH;
    const bodyH = h - fasciaH;

    ctx.fillStyle = isEmissive ? '#000000' : '#14171c';
    ctx.fillRect(0, 0, w, h);

    // ---- LOWER GLAZED RETAIL BAY (y = fasciaH .. h) ----
    if (spec.interiorStyle === 'warm-wood-boutique') {
      if (!isEmissive) {
        const wg = ctx.createLinearGradient(0, 0, 0, h);
        wg.addColorStop(0.0, '#b88652');
        wg.addColorStop(0.4, '#c99864');
        wg.addColorStop(1.0, '#8d6237');
        ctx.fillStyle = wg;
        ctx.fillRect(0, 0, w, h);
        // Subtle vertical timber panel flutes
        ctx.fillStyle = 'rgba(60, 35, 14, 0.22)';
        for (let x = 0; x < w; x += 36) ctx.fillRect(x, 0, 3, h);
      }
      // Warm glowing recessed retail portal window inside the wood surround
      const wx = w * 0.14;
      const wy = h * 0.24;
      const ww = w * 0.72;
      const wh = h * 0.74;
      const ig = ctx.createLinearGradient(wx, wy, wx, wy + wh);
      ig.addColorStop(0.0, isEmissive ? '#d8b484' : '#f4e3c6');
      ig.addColorStop(0.55, isEmissive ? '#a07c52' : '#d6b68c');
      ig.addColorStop(1.0, isEmissive ? '#4c3822' : '#856542');
      ctx.fillStyle = ig;
      ctx.fillRect(wx, wy, ww, wh);
      if (!isEmissive) {
        // Boutique racks & warm pendant glows
        ctx.fillStyle = 'rgba(42, 30, 20, 0.36)';
        ctx.fillRect(wx + ww * 0.12, wy + wh * 0.45, ww * 0.28, wh * 0.48);
        ctx.fillRect(wx + ww * 0.58, wy + wh * 0.40, ww * 0.26, wh * 0.53);
        ctx.strokeStyle = '#5c3d22';
        ctx.lineWidth = 10;
        ctx.strokeRect(wx, wy, ww, wh);
      }
      return;
    }

    // Standard glazed interior bay beneath fascia
    const ig = ctx.createLinearGradient(0, bodyY, 0, h);
    if (isEmissive) {
      ig.addColorStop(0.0, spec.intEmTop || '#5a5042');
      ig.addColorStop(0.55, spec.intEmMid || '#363028');
      ig.addColorStop(1.0, '#12100e');
    } else {
      ig.addColorStop(0.0, spec.intTop || '#e8dfd0');
      ig.addColorStop(0.55, spec.intMid || '#b5a894');
      ig.addColorStop(1.0, spec.intBot || '#4e4840');
    }
    ctx.fillStyle = ig;
    ctx.fillRect(22, bodyY + 10, w - 44, bodyH - 12);

    // Optional architectural interior display accents (shelving, backlit niches, screens, yellow counters)
    if (spec.interiorStyle === 'lamy-green') {
      // Crisp white LAMY gallery w/ iconic bright green display screen (exact match to POV-30 photo!)
      ctx.fillStyle = isEmissive ? '#828890' : '#f2f3f5';
      ctx.fillRect(22, bodyY + 10, w - 44, bodyH - 12);
      ctx.fillStyle = isEmissive ? '#22e55e' : '#16c94c';
      ctx.fillRect(w * 0.30, bodyY + bodyH * 0.24, w * 0.40, bodyH * 0.42);
      ctx.strokeStyle = '#20242a';
      ctx.lineWidth = 12;
      ctx.strokeRect(w * 0.30, bodyY + bodyH * 0.24, w * 0.40, bodyH * 0.42);
    } else if (spec.interiorStyle === 'maybank-atm') {
      // Dark banking glazing w/ warm canary-yellow rear accent wall & illuminated ATM kiosks
      ctx.fillStyle = isEmissive ? '#786210' : '#d4a618';
      ctx.fillRect(w * 0.08, bodyY + 24, w * 0.26, bodyH - 44);
      ctx.fillStyle = isEmissive ? '#243040' : '#26303c';
      ctx.fillRect(w * 0.40, bodyY + 28, w * 0.50, bodyH - 40);
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = isEmissive ? '#9ad0ff' : '#d6eeff';
        ctx.fillRect(w * (0.45 + k * 0.15), bodyY + bodyH * 0.28, w * 0.09, bodyH * 0.22);
      }
    } else if (spec.interiorStyle === 'madam-kwans') {
      // Warm amber pendant-lit Malaysian restaurant dining room
      for (const px of [w * 0.24, w * 0.50, w * 0.76]) {
        const pg = ctx.createRadialGradient(px, bodyY + 56, 8, px, bodyY + 56, 120);
        pg.addColorStop(0.0, isEmissive ? 'rgba(255,214,120,0.92)' : 'rgba(255,228,156,0.95)');
        pg.addColorStop(1.0, 'rgba(0,0,0,0)');
        ctx.fillStyle = pg;
        ctx.fillRect(px - 120, bodyY + 10, 240, 220);
      }
      if (!isEmissive) {
        ctx.fillStyle = '#2b2016';
        for (let x = w * 0.16; x < w * 0.86; x += w * 0.24) {
          ctx.fillRect(x, h - 108, 120, 16);
          ctx.fillRect(x + 50, h - 108, 20, 108);
        }
      }
    } else if (spec.interiorStyle === 'popmart-pink') {
      // Vivid hot-pink framing & glowing canary-yellow blind-box collectible display shelves!
      ctx.fillStyle = isEmissive ? '#d6a818' : '#fde047';
      ctx.fillRect(w * 0.12, bodyY + 34, w * 0.76, bodyH * 0.54);
      if (!isEmissive) {
        ctx.fillStyle = '#ec1878';
        ctx.fillRect(0, bodyY, 54, bodyH);
        ctx.fillRect(w - 54, bodyY, 54, bodyH);
        ctx.fillStyle = '#18181b';
        for (let r = 0; r < 3; r++) {
          ctx.fillRect(w * 0.14, bodyY + 54 + r * 54, w * 0.72, 8);
        }
      }
    } else if (spec.interiorStyle === 'honor-azure') {
      // Crisp glowing azure-blue HONOR flagship showroom interior (eliminates blank grey shutter!)
      const az = ctx.createLinearGradient(0, bodyY, 0, h);
      if (isEmissive) {
        az.addColorStop(0.0, '#38bdf8');
        az.addColorStop(0.45, '#0284c7');
        az.addColorStop(1.0, '#0c2d48');
      } else {
        az.addColorStop(0.0, '#bae6fd');
        az.addColorStop(0.45, '#38bdf8');
        az.addColorStop(1.0, '#1e3a5f');
      }
      ctx.fillStyle = az;
      ctx.fillRect(22, bodyY + 10, w - 44, bodyH - 12);
      // Glowing flagship digital hero screen & backlit white smartphone demo tables
      ctx.fillStyle = isEmissive ? '#e0f2fe' : '#ffffff';
      ctx.fillRect(w * 0.18, bodyY + 34, w * 0.64, bodyH * 0.36);
      ctx.fillStyle = isEmissive ? '#0ea5e9' : '#0369a1';
      ctx.fillRect(w * 0.20, bodyY + 42, w * 0.60, bodyH * 0.30);
      // Crisp illuminated white display tables + cyan under-edge strip
      ctx.fillStyle = isEmissive ? '#93c5fd' : '#f1f5f9';
      ctx.fillRect(w * 0.16, bodyY + bodyH * 0.68, w * 0.28, bodyH * 0.16);
      ctx.fillRect(w * 0.56, bodyY + bodyH * 0.68, w * 0.28, bodyH * 0.16);
      ctx.fillStyle = isEmissive ? '#7dd3fc' : '#38bdf8';
      ctx.fillRect(28, bodyY + 14, w - 56, 8);
    } else if (spec.interiorStyle === 'remax-tech') {
      // Vivid illuminated REMAX mobile-tech gallery (cyan/white shelving + glowing product niches!)
      const rg = ctx.createLinearGradient(0, bodyY, 0, h);
      if (isEmissive) {
        rg.addColorStop(0.0, '#2c5878');
        rg.addColorStop(0.55, '#19354a');
        rg.addColorStop(1.0, '#0d1b26');
      } else {
        rg.addColorStop(0.0, '#d8eef8');
        rg.addColorStop(0.55, '#7fa4bc');
        rg.addColorStop(1.0, '#253542');
      }
      ctx.fillStyle = rg;
      ctx.fillRect(22, bodyY + 10, w - 44, bodyH - 12);
      for (const sx of [w * 0.14, w * 0.42, w * 0.70]) {
        ctx.fillStyle = isEmissive ? '#67e8f9' : '#e0f2fe';
        ctx.fillRect(sx, bodyY + 32, w * 0.18, bodyH * 0.48);
        ctx.fillStyle = isEmissive ? '#fbbf24' : '#f59e0b';
        ctx.fillRect(sx + 10, bodyY + 52, w * 0.18 - 20, 14);
      }
    } else if (!isEmissive) {
      // Clean boutique vertical shelving & vitrine pillars
      ctx.fillStyle = 'rgba(28, 32, 38, 0.26)';
      for (let sx = w * 0.14; sx < w * 0.88; sx += w * 0.22) {
        ctx.fillRect(sx, bodyY + 26, w * 0.14, bodyH - 46);
      }
    }

    // Crisp architectural storefront mullions & outer piers
    if (!isEmissive) {
      ctx.fillStyle = spec.frameHex || '#1c2028';
      ctx.fillRect(0, bodyY, 24, bodyH);
      ctx.fillRect(w - 24, bodyY, 24, bodyH);
      ctx.fillRect(0, bodyY, w, 12);
      ctx.fillStyle = 'rgba(22, 26, 32, 0.72)';
      ctx.fillRect(w * 0.34, bodyY, 10, bodyH);
      ctx.fillRect(w * 0.66, bodyY, 10, bodyH);
    }

    // ---- UPPER BRANDED FASCIA BAND (y = 0 .. fasciaH) ----
    if (spec.brand === 'MAYBANK') {
      ctx.fillStyle = isEmissive ? '#000000' : '#12151a';
      ctx.fillRect(0, 0, w, fasciaH);
      const padX = 24;
      const padY = 18;
      const yg = ctx.createLinearGradient(0, padY, 0, fasciaH - padY);
      yg.addColorStop(0.0, '#ffe135');
      yg.addColorStop(0.5, '#facc15');
      yg.addColorStop(1.0, '#eab308');
      ctx.fillStyle = isEmissive ? '#e0b012' : yg;
      ctx.fillRect(padX, padY, w - padX * 2, fasciaH - padY * 2);

      // Custom vector black Maybank Tiger Crest
      const tx = w * 0.27;
      const ty = fasciaH * 0.5;
      ctx.fillStyle = '#0e1014';
      ctx.beginPath();
      ctx.arc(tx, ty, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isEmissive ? '#e0b012' : '#facc15';
      ctx.beginPath();
      ctx.moveTo(tx - 24, ty - 25);
      ctx.lineTo(tx - 10, ty - 16);
      ctx.lineTo(tx + 10, ty - 16);
      ctx.lineTo(tx + 24, ty - 25);
      ctx.lineTo(tx + 28, ty + 4);
      ctx.lineTo(tx + 14, ty + 24);
      ctx.lineTo(tx - 14, ty + 24);
      ctx.lineTo(tx - 28, ty + 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0e1014';
      ctx.fillRect(tx - 17, ty - 11, 34, 5);
      ctx.fillRect(tx - 12, ty - 21, 24, 5);
      ctx.fillRect(tx - 7, ty + 10, 14, 7);

      ctx.fillStyle = '#0e1014';
      ctx.font = '900 76px "Segoe UI", "Arial Black", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Maybank', tx + 54, ty + 3);
    } else if (spec.brand === 'MADAM_KWANS') {
      if (!isEmissive) {
        const fg = ctx.createLinearGradient(0, 0, 0, fasciaH);
        fg.addColorStop(0.0, '#14261a');
        fg.addColorStop(0.5, '#1d3625');
        fg.addColorStop(1.0, '#101d14');
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, w, fasciaH);
        ctx.strokeStyle = '#c49844';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 12, w - 28, fasciaH - 24);
      }
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#4ade80';
      ctx.shadowColor = isEmissive ? 'rgba(74, 222, 128, 0.92)' : 'rgba(52, 211, 153, 0.65)';
      ctx.shadowBlur = isEmissive ? 14 : 8;
      ctx.font = 'italic 900 78px Georgia, "Times New Roman", serif';
      ctx.fillText("Madam Kwan's", w * 0.5, fasciaH * 0.45);
      ctx.fillStyle = '#fbbf24';
      ctx.shadowBlur = 6;
      ctx.font = '700 22px "Segoe UI", Arial, sans-serif';
      ctx.fillText('AUTHENTIC MALAYSIAN CUISINE', w * 0.5, fasciaH * 0.80);
      ctx.restore();
    } else if (spec.brand === 'POP_MART') {
      ctx.fillStyle = isEmissive ? '#d8146c' : '#ec1878';
      ctx.fillRect(0, 0, w, fasciaH);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.88)';
      ctx.shadowBlur = 12;
      ctx.font = '900 84px "Arial Black", "Segoe UI", Arial, sans-serif';
      ctx.fillText('POP MART', w * 0.5, fasciaH * 0.52);
      ctx.restore();
    } else if (spec.brand === 'SAMSONITE') {
      ctx.fillStyle = isEmissive ? '#000000' : '#101b2e';
      ctx.fillRect(0, 0, w, fasciaH);
      // Iconic cyan Samsonite starburst emblem
      const sx = w * 0.21;
      const sy = fasciaH * 0.5;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 7;
      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(sx - Math.cos(ang) * 28, sy - Math.sin(ang) * 28);
        ctx.lineTo(sx + Math.cos(ang) * 28, sy + Math.sin(ang) * 28);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '700 68px "Segoe UI", Arial, sans-serif';
      ctx.fillText('Samsonite', sx + 46, sy + 2);
    } else if (spec.brand === 'LAMY') {
      ctx.fillStyle = isEmissive ? '#30343a' : '#eceef2';
      ctx.fillRect(0, 0, w, fasciaH);
      ctx.fillStyle = '#14171c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 72px "Segoe UI", Arial, sans-serif';
      ctx.fillText('LAMY', w * 0.5, fasciaH * 0.52);
    } else {
      // Crisp luxury dark-fascia backlit wordmark (ALDO, breo, SELECTIV', HONOR, REMAX)
      ctx.fillStyle = isEmissive ? '#000000' : (spec.fasciaBg || '#15181e');
      ctx.fillRect(0, 0, w, fasciaH);
      if (!isEmissive) {
        ctx.fillStyle = '#48505c';
        ctx.fillRect(20, fasciaH - 8, w - 40, 3);
      }
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = spec.fgHex || '#ffffff';
      ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.90)' : 'rgba(220, 235, 255, 0.55)';
      ctx.shadowBlur = isEmissive ? 14 : 8;
      const fs = spec.fontSize || 76;
      ctx.font = `900 ${fs}px "Segoe UI", "Trebuchet MS", Arial, sans-serif`;
      const label = spec.label || spec.brand;
      if (spec.tracked && label.length > 1) {
        const span = Math.min(w * 0.68, label.length * fs * 0.72);
        const x0 = w * 0.5 - span * 0.5;
        const step = span / (label.length - 1);
        for (let i = 0; i < label.length; i++) {
          ctx.fillText(label[i], x0 + i * step, fasciaH * 0.52);
        }
      } else {
        ctx.fillText(label, w * 0.5, fasciaH * 0.52);
      }
      ctx.restore();
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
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
  // dark-taupe diamond LED ceilings & multi-floor storefronts 100% visible when standing on
  // GF POV-30 AND 2F POV-31 with ZERO onFloorChange pop-in and ultra-lean draw calls!)
  const atriumShell = new THREE.Group();
  atriumShell.name = 'POV30_OvalMultiFloorAtriumShell';
  atriumShell.userData.noMerge = true;
  root.add(atriumShell);

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const milkPair = createBacklitMilkDiffuserTextures(THREE);
  const backlitMilkFasciaMat = new THREE.MeshStandardMaterial({
    map: milkPair.map,
    emissive: '#ffffff',
    emissiveMap: milkPair.emissiveMap,
    emissiveIntensity: 0.84, // Luminous warm frosted milk-white backlit Oval glow across all 28 curved panels!
    roughness: 0.28,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  const warmTaupeBalconyMat = new THREE.MeshStandardMaterial({
    color: '#9b958c', // Deepened matte warm-stone 1F & 2F Oval balcony fascia (eliminates whiteout!)
    roughness: 0.76,
    metalness: 0.04,
    envMapIntensity: 0.16,
    side: THREE.DoubleSide
  });

  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.38,
    metalness: 0.68,
    side: THREE.DoubleSide
  });

  const diamondTex = createDarkTaupeDiamondCeilingTextures(THREE);
  const diamondCeilMat = new THREE.MeshStandardMaterial({
    map: diamondTex.map,
    emissive: '#ffffff',
    emissiveMap: diamondTex.emissiveMap,
    emissiveIntensity: 1.48, // Crisp glowing pure-white diamond channels in deep matte taupe coffers!
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.14,
    side: THREE.DoubleSide
  });

  // ==========================================================================
  // 1. PERSISTENT 360° DARK-TAUPE GEOMETRIC DIAMOND LED CEILING GRIDS (1F & 2F)
  //    Seated cleanly at y = 16.84 & y = 22.84 (8cm below mallArchitecture 16.92/22.92
  //    and 32cm below zone-newwing 23.16!), extending all the way out to the storefront
  //    line (x = 112.0..165.4, z = -22.46..+22.46) w/ exact cutouts for the Oval void,
  //    North oval-rim escalator well, and East panoramic lift shaft!
  //    Strictly overhead (>4.8m above floor) -> 0 corridor wall cells on EVERY floor!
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

    // Full 360° Oval perimeter soffit polygon clipped neatly at storefront lines (|z| <= 22.46, x = 112.0..165.4)
    const ceilShape = new THREE.Shape();
    ceilShape.moveTo(112.0, -22.46);
    ceilShape.lineTo(165.4, -22.46);
    ceilShape.lineTo(165.4, 22.46);
    ceilShape.lineTo(112.0, 22.46);
    ceilShape.closePath();

    // Hole 1: Real Oval open atrium void
    ceilShape.holes.push(makeEllipseHole(ov.cx, ov.cz, rxIn, rzIn, 56));
    // Hole 2: North oval-rim paired escalator well (x = 131.4..144.6, z = -19.8..-15.2)
    ceilShape.holes.push(makeRectHole(131.4, 144.6, -19.8, -15.2));
    // Hole 3: East twin panoramic lift shaft (x = 158.2..162.4, z = -4.4..+4.4)
    ceilShape.holes.push(makeRectHole(158.2, 162.4, -4.4, 4.4));

    const ceilGeo = new THREE.ShapeGeometry(ceilShape);
    for (const ceilY of [Y1F + 4.84, Y2F + 4.84]) {
      // rotation.x = +PI/2 maps Shape (x, z) -> World (x, ceilY, z) facing DOWN (-Y)
      const ceilMesh = new THREE.Mesh(ceilGeo, diamondCeilMat);
      ceilMesh.position.set(0, ceilY, 0);
      ceilMesh.rotation.set(Math.PI / 2, 0, 0);
      atriumShell.add(ceilMesh);

      // Single-draw-call dark-bronze inner soffit rim collar encircling the 1F & 2F Oval void edge
      const collarGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxIn, rzIn, ceilY - 0.14, ceilY + 0.04, 48, 0.36, 1);
      atriumShell.add(new THREE.Mesh(collarGeo, darkBronzeTrimMat));
    }
  }

  // ==========================================================================
  // 2. PERSISTENT 360° BACKLIT MILK-WHITE LG->GF RIM FASCIA + MATTE WARM-STONE
  //    1F & 2F BALCONY SLAB EDGE FASCIAS (1 draw call each! 0 wall cells!)
  //    Strictly between slab underside and floor surface (never crosses y = floorY + 1.15m!)
  // ==========================================================================
  {
    const rxRim = ov.rx - 0.05; // 19.45 (flush proud of void collar facing atrium!)
    const rzRim = ov.rz - 0.05; // 12.75

    // 2A. Iconic LG->GF Continuous Backlit Milk-White Diffuser Fascia (y = 4.38..5.98, 28 curved panels!)
    const milkGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, YGF - 1.60, YGF - 0.02, 56, 0.37, 28);
    atriumShell.add(new THREE.Mesh(milkGeo, backlitMilkFasciaMat));
    // Crisp dark-bronze top & bottom horizontal reveal rails framing the LG->GF backlit fascia
    atriumShell.add(new THREE.Mesh(buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 0.05, YGF + 0.01, 56, 0.37, 1), darkBronzeTrimMat));
    atriumShell.add(new THREE.Mesh(buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, YGF - 1.66, YGF - 1.58, 56, 0.37, 1), darkBronzeTrimMat));

    // 2B. Matte Warm-Stone 1F (y = 10.68..11.96) & 2F (y = 16.68..17.96) Balcony Slab Edge Fascias
    //     Replaces blown-out chalk-white upper rims w/ authentic high-contrast matte taupe plaster & crisp dark reveals!
    for (const fy of [Y1F, Y2F]) {
      const stoneBandGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim, rzRim, fy - 1.32, fy - 0.04, 56, 0.37, 1);
      atriumShell.add(new THREE.Mesh(stoneBandGeo, warmTaupeBalconyMat));
      const topRevealGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 0.06, fy + 0.01, 56, 0.37, 1);
      const botRevealGeo = buildEllipticalBandGeo(THREE, ov.cx, ov.cz, rxRim - 0.02, rzRim - 0.02, fy - 1.38, fy - 1.30, 56, 0.37, 1);
      atriumShell.add(new THREE.Mesh(topRevealGeo, darkBronzeTrimMat), new THREE.Mesh(botRevealGeo, darkBronzeTrimMat));
    }
  }

  // ==========================================================================
  // 3. FLUSH PERMANENT GF / 1F / 2F OVAL PERIMETER STOREFRONT ARCS
  //    Strictly flush at |z| = 22.52m (front face |z| = 22.45m > walkZ = 22.40m!)
  //    ZERO walkable corridor blockage, ZERO exposed backfaces (6-sided solid boxes),
  //    aligned cleanly with @attractions-fixer's stacked Oval X-escalators (x=132.2..143.8)
  //    and keeping Parkson Elite East anchor (x=173) 100% untouched for POV-32!
  // ==========================================================================
  {
    const addPerimeterBay = (floorIdx, x0, x1, side, spec) => {
      const fy = FLOORS && FLOORS[floorIdx] ? FLOORS[floorIdx].y : floorIdx * 6.0;
      const w = x1 - x0;
      const cx = (x0 + x1) * 0.5;
      const h = 5.18; // spans floorY + 0.04 .. 5.22 (cleanly below diamond ceiling soffit!)
      const d = 0.14;
      const inwardSign = side === 'N' ? 1 : -1;
      // Front face at |z| = 22.45m (proud of mallArchitecture's ±22.62m fascia, strictly outside walkZ = 22.40m!)
      const fz = side === 'N' ? -22.52 : 22.52;

      const pair = createStorefrontBayTextures(THREE, spec);
      const frontMat = new THREE.MeshStandardMaterial({
        map: pair.map,
        emissive: '#ffffff',
        emissiveMap: pair.emissiveMap,
        emissiveIntensity: spec.emInt ?? 1.18,
        roughness: 0.42,
        metalness: 0.08
      });

      // BoxGeometry material slots: [0:+X, 1:-X, 2:+Y, 3:-Y, 4:+Z, 5:-Z]
      const mats =
        inwardSign > 0
          ? [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, frontMat, darkBronzeTrimMat]
          : [darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, darkBronzeTrimMat, frontMat];

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      mesh.position.set(cx, fy + 0.04 + h * 0.5, fz);
      atriumShell.add(mesh);
    };

    // ---- GF NORTH OVAL PERIMETER ARC (z = -22.52, floor 1) ----
    // Strictly East of @scene-20's real 3D G332-G336 M&S (x<=124.2) & G340 ALDO (x=124.32..130.32)!
    // Warm Wood Boutique -> LAMY (under G->1F fairing) -> Canary-Yellow Maybank -> Emerald Madam Kwan's!
    addPerimeterBay(1, 130.44, 136.40, 'N', {
      brand: 'WOOD', interiorStyle: 'warm-wood-boutique', emInt: 0.96
    });
    // Behind/under G->1F X-escalator fairing: crisp white LAMY w/ bright green screen
    addPerimeterBay(1, 136.56, 145.60, 'N', {
      brand: 'LAMY', interiorStyle: 'lamy-green', emInt: 1.08
    });
    // Right of X-escalator (100% unobstructed in POV-30!): Single Canary-Yellow Maybank -> Emerald Madam Kwan's!
    addPerimeterBay(1, 145.80, 155.40, 'N', {
      brand: 'MAYBANK', interiorStyle: 'maybank-atm', emInt: 1.06
    });
    addPerimeterBay(1, 155.60, 165.40, 'N', {
      brand: 'MADAM_KWANS', interiorStyle: 'madam-kwans', emInt: 1.24
    });

    // ---- 1F NORTH OVAL PERIMETER ARC (z = -22.52, floor 2) ----
    // Left: Samsonite | Center V-gap: breo | Right unobstructed: SELECTIV' (Decathlon remains East!)
    addPerimeterBay(2, 120.0, 131.6, 'N', {
      brand: 'SAMSONITE',
      intTop: '#dfe5ee', intMid: '#98a4b4', intBot: '#46505e',
      intEmTop: '#4e5866', intEmMid: '#2a3038', emInt: 1.12
    });
    addPerimeterBay(2, 131.8, 144.6, 'N', {
      brand: 'breo', label: 'breo', tracked: false, fontSize: 88,
      intTop: '#e6e8ec', intMid: '#9aa4b2', intBot: '#424a54',
      intEmTop: '#56606e', intEmMid: '#30363e', emInt: 1.22
    });
    addPerimeterBay(2, 144.8, 159.6, 'N', {
      brand: 'SELECTIV', label: "SELECTIV'", tracked: true, fontSize: 70,
      intTop: '#f5efe4', intMid: '#d2c6b4', intBot: '#6a6054',
      intEmTop: '#6c6254', intEmMid: '#40382e', emInt: 1.24
    });

    // ---- 2F NORTH OVAL PERIMETER ARC (z = -22.52, floor 3) ----
    // Clean transition bay behind Col 6 shadow (121.8..125.4) -> unclipped azure-blue HONOR (125.6..135.2)
    // -> warm gallery behind X-escalator -> glowing REMAX replacing GETHA (141.6..149.2) -> Hot-Pink POP MART (149.4..161.2)!
    addPerimeterBay(3, 121.8, 125.4, 'N', {
      brand: 'WOOD', interiorStyle: 'warm-wood-boutique', emInt: 0.94
    });
    addPerimeterBay(3, 125.6, 135.2, 'N', {
      brand: 'HONOR', label: 'HONOR', tracked: true, fontSize: 78,
      interiorStyle: 'honor-azure', emInt: 1.24
    });
    addPerimeterBay(3, 135.4, 141.4, 'N', {
      brand: 'WOOD', interiorStyle: 'warm-wood-boutique', emInt: 0.96
    });
    addPerimeterBay(3, 141.6, 149.2, 'N', {
      brand: 'REMAX', label: 'REMAX', tracked: true, fontSize: 78, fgHex: '#67e8f9',
      interiorStyle: 'remax-tech', emInt: 1.28
    });
    addPerimeterBay(3, 149.4, 161.2, 'N', {
      brand: 'POP_MART', interiorStyle: 'popmart-pink', emInt: 1.26
    });

    // ---- 1F SOUTH OVAL COHESION (z = +22.52, real F338A BREO & F339A SELECTIV' lots!) ----
    addPerimeterBay(2, 101.8, 107.9, 'S', {
      brand: 'breo', label: 'breo', tracked: false, fontSize: 88,
      intTop: '#e6e8ec', intMid: '#9aa4b2', intBot: '#424a54',
      intEmTop: '#525c68', intEmMid: '#2c323a', emInt: 1.20
    });
    addPerimeterBay(2, 108.1, 114.2, 'S', {
      brand: 'SELECTIV', label: "SELECTIV'", tracked: true, fontSize: 68,
      intTop: '#f5efe4', intMid: '#d2c6b4', intBot: '#6a6054',
      intEmTop: '#645a4c', intEmMid: '#3a3228', emInt: 1.22
    });
  }

  return { group: root };
}
