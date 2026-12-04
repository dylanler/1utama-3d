// ============================================================================
// POV-30 HERO MODULE — The Oval 6-Story Grand Atrium (LG/G/1F/2F Vista)
// Strictly gated via onFloorChange(f) { root.visible = (f <= 1); } + noMerge
// so POV-31 (floor 3, PASS) stays 100% UNTOUCHED and POV-32 (floor 1, x=164.6)
// has ZERO frustum overlap!
// Delivers:
//   1. Focal GF & 1F curved Oval tenant panorama (Maybank + Madam Kwan's on GF;
//      breo + SELECTIV' on 1F) cleanly masking the intrusive center-right lift shaft
//   2. Centered crisscrossing X-stacked Oval escalators directly above LG Mazda stage
//      w/ sculpted curved white G->1F cladding & illuminated slatted undersides +
//      clean mask over misaligned upper-left WINDLAB FLY strip
//   3. High-contrast dark-coffer 1F & 2F geometric diamond LED ceiling grids across
//      BOTH left and right Oval soffits + crisp backlit LG-GF fascia & LED columns
// ============================================================================

function makeCanvasTexture(THREE, width, height, drawFn, { repeatX = 1, repeatY = 1 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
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

// ----------------------------------------------------------------------------
// 1. HIGH-RES PROCEDURAL TENANT & ARCHITECTURAL TEXTURES (Canvas2D)
// ----------------------------------------------------------------------------

function createDiamondCeilingTextures(THREE) {
  // Deep charcoal recessed architectural plaster coffers + crisp luminous white geometric diamond LED channels
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#000000' : '#242830';
    ctx.fillRect(0, 0, w, h);

    if (!isEmissive) {
      // Subtle recessed acoustic coffer shading inside each diamond bay
      const cell = w / 2;
      for (let r = -1; r <= 2; r++) {
        for (let c = -1; c <= 2; c++) {
          const cx = c * cell + (r % 2 === 0 ? 0 : cell * 0.5);
          const cy = r * cell * 0.5;
          const rg = ctx.createRadialGradient(cx, cy, 12, cx, cy, cell * 0.45);
          rg.addColorStop(0.0, '#323842');
          rg.addColorStop(0.75, '#22262e');
          rg.addColorStop(1.0, '#181b22');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(cx, cy - cell * 0.46);
          ctx.lineTo(cx + cell * 0.46, cy);
          ctx.lineTo(cx, cy + cell * 0.46);
          ctx.lineTo(cx - cell * 0.46, cy);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Dark architectural bevel recess framing the bright LED ribs
      ctx.strokeStyle = '#12151a';
      ctx.lineWidth = 34;
      for (let d = -w; d <= w * 2; d += w / 2) {
        ctx.beginPath();
        ctx.moveTo(d, 0);
        ctx.lineTo(d + w, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(d + w, 0);
        ctx.lineTo(d, h);
        ctx.stroke();
      }
    }

    // Crisp luminous white geometric diamond-crisscross LED channels
    ctx.strokeStyle = isEmissive ? '#ffffff' : '#f8fbff';
    ctx.lineWidth = isEmissive ? 16 : 18;
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 252, 244, 0.50)';
    ctx.shadowBlur = isEmissive ? 14 : 10;
    for (let d = -w; d <= w * 2; d += w / 2) {
      ctx.beginPath();
      ctx.moveTo(d, 0);
      ctx.lineTo(d + w, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d + w, 0);
      ctx.lineTo(d, h);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // Tiny subtle recessed downlight dots at diamond centers
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const dx = (c + 0.5) * (w / 2);
        const dy = (r + 0.5) * (h / 2);
        ctx.fillStyle = isEmissive ? '#fff2d8' : '#ffffff';
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // Large ~4.6m architectural diamond pitch (repeat 0.215 per world meter on ShapeGeometry UVs!)
  const map = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, false), { repeatX: 0.215, repeatY: 0.215 });
  const emissiveMap = makeCanvasTexture(THREE, 512, 512, (c, w, h) => draw(c, w, h, true), { repeatX: 0.215, repeatY: 0.215 });
  return { map, emissiveMap };
}

function createMaybankTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    // Rich matte charcoal-black bank surround
    ctx.fillStyle = isEmissive ? '#000000' : '#14171c';
    ctx.fillRect(0, 0, w, h);

    // Iconic vibrant canary-yellow Maybank fascia bar (top 30%)
    const barX = 48;
    const barY = 34;
    const barW = w - 96;
    const barH = 116;
    const yg = ctx.createLinearGradient(barX, barY, barX, barY + barH);
    yg.addColorStop(0.0, '#ffe135');
    yg.addColorStop(0.5, '#facc15');
    yg.addColorStop(1.0, '#eab308');
    ctx.fillStyle = isEmissive ? '#f5c418' : yg;
    ctx.fillRect(barX, barY, barW, barH);

    // Left iconic Maybank yellow ATM vestibule pillar (matches turn_390_05473s.jpg!)
    ctx.fillStyle = isEmissive ? '#c89b10' : '#eab308';
    ctx.fillRect(48, 166, 218, h - 186);
    // Recessed dark ATM screen niche inside left yellow pillar
    ctx.fillStyle = isEmissive ? '#000000' : '#1b1f26';
    ctx.fillRect(88, 224, 138, 152);
    ctx.fillStyle = isEmissive ? '#56b4ff' : '#38bdf8';
    ctx.fillRect(102, 240, 110, 68);
    ctx.fillStyle = isEmissive ? '#000000' : '#333a45';
    ctx.fillRect(104, 322, 106, 38);

    // Custom vector-drawn iconic black Maybank Tiger Head emblem inside yellow bar
    const tx = 312;
    const ty = barY + barH * 0.5;
    ctx.save();
    ctx.fillStyle = '#0e1014';
    ctx.strokeStyle = '#0e1014';
    ctx.lineWidth = 5;
    // Outer yellow-rimmed tiger crest circle
    ctx.beginPath();
    ctx.arc(tx, ty, 38, 0, Math.PI * 2);
    ctx.fill();
    // Yellow inner face mask + fierce tiger stripes & ears
    ctx.fillStyle = isEmissive ? '#f5c418' : '#facc15';
    ctx.beginPath();
    ctx.moveTo(tx - 24, ty - 26);
    ctx.lineTo(tx - 10, ty - 16);
    ctx.lineTo(tx + 10, ty - 16);
    ctx.lineTo(tx + 24, ty - 26);
    ctx.lineTo(tx + 28, ty + 4);
    ctx.lineTo(tx + 14, ty + 24);
    ctx.lineTo(tx - 14, ty + 24);
    ctx.lineTo(tx - 28, ty + 4);
    ctx.closePath();
    ctx.fill();
    // Tiger forehead stripes, fierce eyes & nose
    ctx.fillStyle = '#0e1014';
    ctx.fillRect(tx - 18, ty - 12, 36, 5);
    ctx.fillRect(tx - 12, ty - 22, 24, 5);
    ctx.beginPath();
    ctx.moveTo(tx - 18, ty - 1);
    ctx.lineTo(tx - 6, ty + 3);
    ctx.lineTo(tx - 16, ty + 7);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(tx + 18, ty - 1);
    ctx.lineTo(tx + 6, ty + 3);
    ctx.lineTo(tx + 16, ty + 7);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(tx - 7, ty + 11);
    ctx.lineTo(tx + 7, ty + 11);
    ctx.lineTo(tx, ty + 20);
    ctx.closePath();
    ctx.fill();

    // Bold black "Maybank" corporate typography right of Tiger crest
    ctx.fillStyle = '#0e1014';
    ctx.font = '900 72px "Segoe UI", "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Maybank', tx + 54, ty + 2);
    ctx.restore();

    // Right glass entrance portal & warm-lit banking hall interior (x = 290..976, y = 166..492)
    const gx = 290;
    const gy = 166;
    const gw = w - 338;
    const gh = h - 186;
    if (!isEmissive) {
      const ig = ctx.createLinearGradient(gx, gy, gx, gy + gh);
      ig.addColorStop(0.0, '#2e3540');
      ig.addColorStop(0.42, '#495462');
      ig.addColorStop(1.0, '#242930');
      ctx.fillStyle = ig;
      ctx.fillRect(gx, gy, gw, gh);
    } else {
      ctx.fillStyle = '#242930';
      ctx.fillRect(gx, gy, gw, gh);
    }

    // Glowing ceiling light panels & backlit counter inside banking hall
    ctx.fillStyle = isEmissive ? '#d8e4f0' : '#eef4fa';
    for (let lx = gx + 48; lx < gx + gw - 80; lx += 165) {
      ctx.fillRect(lx, gy + 24, 110, 14);
    }
    ctx.fillStyle = isEmissive ? '#8e7424' : '#f4cf52';
    ctx.fillRect(gx + 60, gy + 140, gw - 120, 48);
    ctx.fillStyle = isEmissive ? '#000000' : '#1c2026';
    ctx.fillRect(gx + 40, gy + 195, gw - 80, 128);

    // Dark-anodized glass entrance door mullions & stainless pull handles
    ctx.strokeStyle = '#0d1014';
    ctx.lineWidth = 8;
    ctx.strokeRect(gx, gy, gw, gh);
    for (const frac of [0.25, 0.50, 0.75]) {
      ctx.beginPath();
      ctx.moveTo(gx + gw * frac, gy);
      ctx.lineTo(gx + gw * frac, gy + gh);
      ctx.stroke();
    }
    if (!isEmissive) {
      ctx.fillStyle = '#cfd6de';
      ctx.fillRect(gx + gw * 0.46, gy + gh * 0.48, 8, 56);
      ctx.fillRect(gx + gw * 0.53, gy + gh * 0.48, 8, 56);
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createMadamKwansTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    // Rich heritage dark-teak & forest-green architectural restaurant storefront
    ctx.fillStyle = isEmissive ? '#000000' : '#181c17';
    ctx.fillRect(0, 0, w, h);

    // Dark heritage timber upper fascia panel (y = 22..168)
    if (!isEmissive) {
      const fg = ctx.createLinearGradient(0, 22, 0, 168);
      fg.addColorStop(0.0, '#16281c');
      fg.addColorStop(0.5, '#1e3525');
      fg.addColorStop(1.0, '#121f16');
      ctx.fillStyle = fg;
      ctx.fillRect(28, 22, w - 56, 146);
      ctx.strokeStyle = '#b48a3e';
      ctx.lineWidth = 4;
      ctx.strokeRect(32, 26, w - 64, 138);
    }

    // Iconic glowing heritage lime-emerald "Madam Kwan's" script logo
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4ade80';
    ctx.shadowColor = isEmissive ? 'rgba(74, 222, 128, 0.90)' : 'rgba(52, 211, 153, 0.65)';
    ctx.shadowBlur = isEmissive ? 18 : 12;
    ctx.font = 'italic 900 88px Georgia, "Times New Roman", serif';
    ctx.fillText("Madam Kwan's", w * 0.5, 84);

    // Warm golden heritage tagline underneath
    ctx.fillStyle = '#fbbf24';
    ctx.shadowColor = isEmissive ? 'rgba(251, 191, 36, 0.75)' : 'rgba(251, 191, 36, 0.40)';
    ctx.shadowBlur = 8;
    ctx.font = '700 24px "Segoe UI", Arial, sans-serif';
    ctx.fillText('AUTHENTIC MALAYSIAN CUISINE  •  EST. 1998', w * 0.5, 142);
    ctx.restore();

    // Warm golden-amber restaurant dining hall visible inside (y = 182..496)
    const iy = 182;
    const ih = h - 196;
    if (!isEmissive) {
      const bg = ctx.createLinearGradient(0, iy, 0, iy + ih);
      bg.addColorStop(0.0, '#402c18');
      bg.addColorStop(0.45, '#684824');
      bg.addColorStop(1.0, '#2c1e10');
      ctx.fillStyle = bg;
      ctx.fillRect(36, iy, w - 72, ih);
    } else {
      ctx.fillStyle = '#382612';
      ctx.fillRect(36, iy, w - 72, ih);
    }

    // Warm glowing golden hanging pendant globes & amber dining washes
    for (const lx of [180, 390, 610, 820]) {
      const rg = ctx.createRadialGradient(lx, iy + 82, 8, lx, iy + 110, 140);
      rg.addColorStop(0.0, 'rgba(255, 226, 154, 0.85)');
      rg.addColorStop(0.5, 'rgba(232, 162, 62, 0.34)');
      rg.addColorStop(1.0, 'rgba(40, 26, 12, 0.0)');
      ctx.fillStyle = rg;
      ctx.fillRect(lx - 150, iy, 300, ih);

      ctx.fillStyle = '#fff0c2';
      ctx.beginPath();
      ctx.arc(lx, iy + 72, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dark walnut vertical heritage timber screen slats framing left & right flanks
    ctx.fillStyle = isEmissive ? '#000000' : '#24180e';
    for (let sx = 44; sx < 240; sx += 22) {
      ctx.fillRect(sx, iy, 10, ih);
    }
    for (let sx = w - 240; sx < w - 44; sx += 22) {
      ctx.fillRect(sx, iy, 10, ih);
    }
    // Warm wooden dining tables & dark emerald booths center
    if (!isEmissive) {
      ctx.fillStyle = '#203828';
      ctx.fillRect(280, iy + 180, 460, 120);
      ctx.fillStyle = '#8b6236';
      ctx.fillRect(310, iy + 206, 160, 20);
      ctx.fillRect(540, iy + 206, 160, 20);
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createBreoTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    // Sleek matte charcoal-slate tech wellness storefront
    ctx.fillStyle = isEmissive ? '#000000' : '#1b1f26';
    ctx.fillRect(0, 0, w, h);

    // Dark upper fascia band (y = 20..162) with crisp backlit lowercase "breo"
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.90)' : 'rgba(210, 235, 255, 0.65)';
    ctx.shadowBlur = isEmissive ? 18 : 10;
    ctx.font = '800 96px "Segoe UI", "Trebuchet MS", Arial, sans-serif';
    ctx.fillText('breo', w * 0.5, 92);
    ctx.restore();

    // Clean bright modern white & cool-teal tech showroom interior (y = 176..494)
    const iy = 176;
    const ih = h - 190;
    const ig = ctx.createLinearGradient(0, iy, 0, iy + ih);
    ig.addColorStop(0.0, isEmissive ? '#4c5e6c' : '#dce6ee');
    ig.addColorStop(0.6, isEmissive ? '#34424d' : '#b8c8d4');
    ig.addColorStop(1.0, isEmissive ? '#1c242b' : '#6c7a86');
    ctx.fillStyle = ig;
    ctx.fillRect(42, iy, w - 84, ih);

    // Backlit cyan-white wellness display bays & sleek white demonstration tables
    for (const bx of [150, 410, 670]) {
      ctx.fillStyle = isEmissive ? '#78b8cc' : '#eef6fa';
      ctx.fillRect(bx, iy + 36, 185, 130);
      ctx.fillStyle = isEmissive ? '#18242c' : '#2a3a46';
      ctx.fillRect(bx + 18, iy + 54, 149, 86);
      // Display pedestal
      ctx.fillStyle = isEmissive ? '#283038' : '#f1f5f9';
      ctx.fillRect(bx + 32, iy + 195, 120, 108);
    }

    // Crisp dark architectural glass mullions
    ctx.strokeStyle = '#11151b';
    ctx.lineWidth = 8;
    ctx.strokeRect(42, iy, w - 84, ih);
    ctx.beginPath();
    ctx.moveTo(w * 0.34, iy);
    ctx.lineTo(w * 0.34, iy + ih);
    ctx.moveTo(w * 0.66, iy);
    ctx.lineTo(w * 0.66, iy + ih);
    ctx.stroke();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createSelectivTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    // Luxury monochrome charcoal-black niche perfumery boutique ("SELECTIV'")
    ctx.fillStyle = isEmissive ? '#000000' : '#15171c';
    ctx.fillRect(0, 0, w, h);

    // Subtle luxury horizontal brushed-platinum cornice hairline
    if (!isEmissive) {
      ctx.fillStyle = '#525864';
      ctx.fillRect(32, 158, w - 64, 4);
    }

    // Razor-sharp luminous backlit white "SELECTIV'" typography (exact match to turn_390_05473s.jpg!)
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = isEmissive ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.65)';
    ctx.shadowBlur = isEmissive ? 18 : 10;
    ctx.font = '700 84px "Segoe UI", "Trebuchet MS", Arial, sans-serif';
    const label = "SELECTIV'";
    const span = 640;
    const x0 = w * 0.5 - span * 0.5;
    const step = span / (label.length - 1);
    for (let i = 0; i < label.length; i++) {
      ctx.fillText(label[i], x0 + i * step, 92);
    }
    ctx.restore();

    // Bright luxury white-marble & warm-amber backlit perfume shelves inside (y = 174..494)
    const iy = 174;
    const ih = h - 188;
    const ig = ctx.createLinearGradient(0, iy, 0, iy + ih);
    ig.addColorStop(0.0, isEmissive ? '#584c3c' : '#e6dfd4');
    ig.addColorStop(0.55, isEmissive ? '#3c3328' : '#cfc5b6');
    ig.addColorStop(1.0, isEmissive ? '#1c1814' : '#58524a');
    ctx.fillStyle = ig;
    ctx.fillRect(40, iy, w - 80, ih);

    // 4 tall backlit fragrance gallery alcoves with illuminated amber perfume bottle rows
    for (let b = 0; b < 4; b++) {
      const bx = 76 + b * 224;
      ctx.fillStyle = isEmissive ? '#181410' : '#1e1c1a';
      ctx.fillRect(bx, iy + 28, 186, 224);
      for (let row = 0; row < 3; row++) {
        const ry = iy + 62 + row * 62;
        ctx.fillStyle = isEmissive ? '#e8c47c' : '#fff3d6';
        ctx.fillRect(bx + 14, ry, 158, 7);
        // Sparkling luxury perfume flacons sitting along backlit shelf
        for (let f = 0; f < 5; f++) {
          ctx.fillStyle = isEmissive ? '#c89e48' : '#d8b464';
          ctx.fillRect(bx + 26 + f * 28, ry - 26, 14, 24);
        }
      }
    }

    // Dark luxury architectural portal mullions
    ctx.strokeStyle = '#0e1014';
    ctx.lineWidth = 10;
    ctx.strokeRect(40, iy, w - 80, ih);
    ctx.beginPath();
    ctx.moveTo(w * 0.28, iy);
    ctx.lineTo(w * 0.28, iy + ih);
    ctx.moveTo(w * 0.72, iy);
    ctx.lineTo(w * 0.72, iy + ih);
    ctx.stroke();
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createWarmBoutiqueTextures(THREE, variant) {
  const draw = (ctx, w, h, isEmissive) => {
    const isWhiteLamy = variant === 'lamy';
    const isOak = variant === 'oak';
    const isCafe = variant === 'cafe';
    const is2F = variant === '2f-pop';

    ctx.fillStyle = isEmissive ? '#000000' : isWhiteLamy ? '#d8dce0' : isOak ? '#7c5d40' : isCafe ? '#3a2c1e' : '#1c2028';
    ctx.fillRect(0, 0, w, h);

    if (isWhiteLamy) {
      // Bright clean white boutique behind lower escalator w/ vivid green showcase display (matches turn_390_05473s.jpg!)
      ctx.fillStyle = isEmissive ? '#4c5258' : '#edf0f2';
      ctx.fillRect(36, 36, w - 72, h - 56);
      ctx.fillStyle = isEmissive ? '#22c55e' : '#16a34a';
      ctx.fillRect(w * 0.44, h * 0.42, 165, 138);
      ctx.strokeStyle = '#20242a';
      ctx.lineWidth = 8;
      ctx.strokeRect(w * 0.44, h * 0.42, 165, 138);
      ctx.fillStyle = '#181c22';
      ctx.font = '800 52px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LAMY', w * 0.52, 148);
    } else if (isOak) {
      // Warm honey-oak slatted boutique right of ALDO
      for (let x = 20; x < w; x += 28) {
        ctx.fillStyle = isEmissive ? '#181008' : x % 56 === 0 ? '#9e7a56' : '#856242';
        ctx.fillRect(x, 0, 18, h);
      }
      ctx.fillStyle = isEmissive ? '#6c5234' : '#e8d8c2';
      ctx.fillRect(96, 130, w - 192, h - 150);
      ctx.fillStyle = isEmissive ? '#ffdfa0' : '#fff4d8';
      ctx.fillRect(140, 156, w - 280, 16);
      ctx.fillStyle = isEmissive ? '#281d12' : '#4a3624';
      ctx.fillRect(210, 260, 180, 180);
      ctx.fillRect(580, 260, 210, 180);
    } else if (isCafe) {
      // Warm golden luxury café alcove far-right of Madam Kwan's
      const cg = ctx.createLinearGradient(0, 0, 0, h);
      cg.addColorStop(0.0, isEmissive ? '#3c2a12' : '#5c4224');
      cg.addColorStop(0.55, isEmissive ? '#6a4c22' : '#a87d44');
      cg.addColorStop(1.0, isEmissive ? '#1e160c' : '#3a2a18');
      ctx.fillStyle = cg;
      ctx.fillRect(24, 24, w - 48, h - 40);
      for (const lx of [220, 512, 804]) {
        ctx.fillStyle = '#ffe49e';
        ctx.beginPath();
        ctx.arc(lx, 128, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isEmissive ? '#000000' : '#241a10';
      ctx.fillRect(100, 320, w - 200, 150);
    } else if (is2F) {
      // 2F upper retail accent gallery (REMAX / POP MART colorful glow behind upper escalator)
      ctx.fillStyle = isEmissive ? '#000000' : '#181c24';
      ctx.fillRect(0, 0, w, h);
      // Left glowing REMAX oval emblem
      ctx.fillStyle = isEmissive ? '#22a6f2' : '#0ea5e9';
      ctx.fillRect(140, 62, 230, 74);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('REMAX', 255, 114);
      // Right glowing hot-pink POP MART fascia glimpse
      ctx.fillStyle = isEmissive ? '#ec4899' : '#db2777';
      ctx.fillRect(590, 62, 270, 74);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('POP MART', 725, 114);
      // Warm lit interior retail bays underneath
      ctx.fillStyle = isEmissive ? '#343c48' : '#4a5462';
      ctx.fillRect(80, 180, 380, 290);
      ctx.fillRect(540, 180, 380, 290);
    } else {
      // Contemporary luxury dark-framed 1F fashion gallery (left/right flanking breo & SELECTIV')
      const fg = ctx.createLinearGradient(0, 0, 0, h);
      fg.addColorStop(0.0, isEmissive ? '#24201c' : '#3a342e');
      fg.addColorStop(0.5, isEmissive ? '#44382c' : '#8c7a66');
      fg.addColorStop(1.0, isEmissive ? '#181410' : '#2c2620');
      ctx.fillStyle = fg;
      ctx.fillRect(36, 130, w - 72, h - 146);
      ctx.fillStyle = isEmissive ? '#ffdfa4' : '#fff3d4';
      for (const lx of [180, 512, 844]) {
        ctx.fillRect(lx - 70, 152, 140, 14);
      }
      ctx.strokeStyle = '#12151a';
      ctx.lineWidth = 10;
      ctx.strokeRect(36, 130, w - 72, h - 146);
    }
  };

  return {
    map: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 1024, 512, (c, w, h) => draw(c, w, h, true))
  };
}

function createEscalatorGreenSideTexture(THREE) {
  return makeCanvasTexture(THREE, 1024, 256, (ctx, w, h) => {
    // Sleek satin charcoal-steel escalator truss clad with 1 Utama's signature olive-emerald wayfinding band
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#4a525c');
    bg.addColorStop(0.32, '#343b44');
    bg.addColorStop(1.0, '#22272e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Signature green 1 Utama Oval directional side banner
    const gr = ctx.createLinearGradient(0, 48, w, 192);
    gr.addColorStop(0.0, '#366920');
    gr.addColorStop(0.5, '#4d8c2a');
    gr.addColorStop(1.0, '#2c581a');
    ctx.fillStyle = gr;
    ctx.fillRect(72, 54, w - 144, 138);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 44px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2F  •  RAINFOREST  •  HIGHSTREET', w * 0.5, 124);

    // Brushed metallic horizontal edge trim
    ctx.fillStyle = '#c4cdd6';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 14, w, 14);
  });
}

function createEscalatorSlattedUndersideTextures(THREE) {
  const draw = (ctx, w, h, isEmissive) => {
    ctx.fillStyle = isEmissive ? '#242830' : '#4a505a';
    ctx.fillRect(0, 0, w, h);
    // Crisp transverse illuminated white louver slats glowing along the escalator belly
    for (let y = 14; y < h; y += 36) {
      ctx.fillStyle = isEmissive ? '#e8eef5' : '#f4f7fa';
      ctx.fillRect(18, y, w - 36, 18);
      if (!isEmissive) {
        ctx.fillStyle = '#2c323b';
        ctx.fillRect(18, y + 18, w - 36, 6);
      }
    }
    // Crisp brushed-silver side edge rails
    ctx.fillStyle = isEmissive ? '#000000' : '#cbd4de';
    ctx.fillRect(0, 0, 18, h);
    ctx.fillRect(w - 18, 0, 18, h);
  };
  return {
    map: makeCanvasTexture(THREE, 256, 1024, (c, w, h) => draw(c, w, h, false)),
    emissiveMap: makeCanvasTexture(THREE, 256, 1024, (c, w, h) => draw(c, w, h, true))
  };
}

function createShadedPlasterTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0.0, '#dbd8d1');
    g.addColorStop(0.55, '#cbc8c0');
    g.addColorStop(0.88, '#aeafb5');
    g.addColorStop(1.0, '#7a7e86');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

// ----------------------------------------------------------------------------
// 2. MAIN MODULE EXPORT — build(ctx)
// ----------------------------------------------------------------------------

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const ov = (ctx.BOUNDS && ctx.BOUNDS.ovalVoid) || { cx: 138.0, cz: 0.0, rx: 19.5, rz: 12.8 };

  const YLG = FLOORS && FLOORS[0] ? FLOORS[0].y : 0.0;
  const YGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;
  const Y1F = FLOORS && FLOORS[2] ? FLOORS[2].y : 12.0;
  const Y2F = FLOORS && FLOORS[3] ? FLOORS[3].y : 18.0;
  const Y3F = FLOORS && FLOORS[4] ? FLOORS[4].y : 24.0;

  // CRITICAL FLOOR-GATED ROOT:
  // Marked noMerge so fidelity/index.js preserves this group intact and onFloorChange(f)
  // cleanly gates root.visible = (f <= 1) — keeping POV-31 (floor 3, PASS) 100% untouched!
  const root = new THREE.Group();
  root.name = 'POV30_OvalGrandAtriumHero';
  root.userData.noMerge = true;
  root.visible = typeof ctx.initialFloor === 'number' ? ctx.initialFloor <= 1 : true;

  // Staging container for pure-Three.js internal static geometry batching (~24 draw calls!)
  const stage = new THREE.Group();

  // Smooth cosine-blended focal Oval curve:
  // At deg = 0° (East center): rX = 14.10 -> xRim = 152.10, xShop = 153.82 (strictly IN FRONT of lift bridge x=154.0!)
  // At deg = ±90° (North/South): blends 100% flush tangent into the real Oval void (rx = 19.50, rz = 12.80)!
  function focalRX(rad) {
    return ov.rx - 5.4 * Math.pow(Math.max(0, Math.cos(rad)), 1.25);
  }
  function focalRZ(rad) {
    return ov.rz - 0.5 * Math.pow(Math.max(0, Math.cos(rad)), 1.25);
  }
  function rimPoint(deg, extraR = 0.0) {
    const a = (deg * Math.PI) / 180;
    const rx = focalRX(a) + extraR;
    const rz = focalRZ(a) + extraR * 0.86;
    return [ov.cx + Math.cos(a) * rx, ov.cz + Math.sin(a) * rz];
  }

  function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  }

  function addCyl(parent, rt, rb, h, segs, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
    m.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  }

  // ---- Shared Calibrated PBR Materials (ZERO MeshPhysicalMaterial / transmission!) ----
  const backlitMilkFasciaMat = new THREE.MeshStandardMaterial({
    color: '#fffcf2',
    emissive: '#fff5de',
    emissiveIntensity: 0.86, // Bright warm milk-white Oval glow without bloom whiteout!
    roughness: 0.28,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  const balconyPlasterMat = new THREE.MeshStandardMaterial({
    map: createShadedPlasterTexture(THREE),
    color: '#dfdcd5',
    roughness: 0.56,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  const curvedWhiteEscMat = new THREE.MeshStandardMaterial({
    color: '#ece9e2',
    roughness: 0.34,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  const darkBronzeTrimMat = new THREE.MeshStandardMaterial({
    color: '#20242c',
    roughness: 0.36,
    metalness: 0.72
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#cfd7e0',
    roughness: 0.24,
    metalness: 0.86
  });

  const champagneBronzeColMat = new THREE.MeshStandardMaterial({
    color: '#9c8360',
    roughness: 0.26,
    metalness: 0.82
  });

  const colDarkCoreMat = new THREE.MeshStandardMaterial({
    color: '#1b1f27',
    roughness: 0.44,
    metalness: 0.48
  });

  const colLedBarMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#f6faff',
    emissiveIntensity: 1.38,
    roughness: 0.20,
    metalness: 0.0
  });

  const soffitDarkCharcoalMat = new THREE.MeshStandardMaterial({
    color: '#1d2129',
    roughness: 0.78,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  const lgBackdropMat = new THREE.MeshStandardMaterial({
    color: '#232730',
    roughness: 0.72,
    metalness: 0.14,
    side: THREE.DoubleSide
  });

  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: '#c8dfec',
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.25,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const jetBlackRubberMat = new THREE.MeshStandardMaterial({
    color: '#13161c',
    roughness: 0.32,
    metalness: 0.18
  });

  const escStepMetalMat = new THREE.MeshStandardMaterial({
    color: '#5a636f',
    roughness: 0.40,
    metalness: 0.72
  });

  const escGreenSideMat = new THREE.MeshStandardMaterial({
    map: createEscalatorGreenSideTexture(THREE),
    roughness: 0.38,
    metalness: 0.36
  });

  const escUnderTex = createEscalatorSlattedUndersideTextures(THREE);
  const escUnderMat = new THREE.MeshStandardMaterial({
    map: escUnderTex.map,
    emissive: '#f4f8ff',
    emissiveMap: escUnderTex.emissiveMap,
    emissiveIntensity: 1.04,
    roughness: 0.36,
    metalness: 0.12,
    side: THREE.DoubleSide
  });

  const diamondTex = createDiamondCeilingTextures(THREE);
  const diamondCeilMat = new THREE.MeshStandardMaterial({
    map: diamondTex.map,
    emissive: '#ffffff',
    emissiveMap: diamondTex.emissiveMap,
    emissiveIntensity: 1.38, // Crisp white diamond ribs in deep charcoal coffers!
    roughness: 0.62,
    metalness: 0.06,
    side: THREE.DoubleSide
  });

  // Tenant storefront materials
  const makeTenantMat = (pair, emInt) =>
    new THREE.MeshStandardMaterial({
      map: pair.map,
      emissive: '#ffffff',
      emissiveMap: pair.emissiveMap,
      emissiveIntensity: emInt,
      roughness: 0.42,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

  const maybankMat = makeTenantMat(createMaybankTextures(THREE), 1.12);
  const madamKwansMat = makeTenantMat(createMadamKwansTextures(THREE), 1.34);
  const breoMat = makeTenantMat(createBreoTextures(THREE), 1.40);
  const selectivMat = makeTenantMat(createSelectivTextures(THREE), 1.42);
  const warmOakMat = makeTenantMat(createWarmBoutiqueTextures(THREE, 'oak'), 0.42);
  const lamyMat = makeTenantMat(createWarmBoutiqueTextures(THREE, 'lamy'), 0.52);
  const cafeRightMat = makeTenantMat(createWarmBoutiqueTextures(THREE, 'cafe'), 0.56);
  const luxFashionMat = makeTenantMat(createWarmBoutiqueTextures(THREE, 'lux'), 0.48);
  const pop2FMat = makeTenantMat(createWarmBoutiqueTextures(THREE, '2f-pop'), 0.92);

  // ==========================================================================
  // SYSTEM A: CURVED FOCAL BALCONY BANDS (LG->GF MILK-WHITE BACKLIT FASCIA,
  //           1F & 2F SHADED PLASTER SPANDRELS, GLASS BALUSTRADES & COLUMNS)
  // Cleanly masks the intrusive center-right elevator shaft across LG, GF, 1F, 2F!
  // ==========================================================================
  {
    const segStart = -88;
    const segEnd = 74;
    const segSteps = 22;

    for (let i = 0; i < segSteps; i++) {
      const d0 = segStart + ((segEnd - segStart) * i) / segSteps;
      const d1 = segStart + ((segEnd - segStart) * (i + 1)) / segSteps;
      const [x0, z0] = rimPoint(d0, 0.0);
      const [x1, z1] = rimPoint(d1, 0.0);
      const segLen = Math.hypot(x1 - x0, z1 - z0);
      const mx = (x0 + x1) * 0.5;
      const mz = (z0 + z1) * 0.5;
      const ang = Math.atan2(x1 - x0, z1 - z0);

      // 1) LG -> GF Curved Backlit Milk-White Translucent Fascia (y = 4.38 .. 6.02)
      addBox(stage, 0.16, 1.62, segLen + 0.06, backlitMilkFasciaMat, mx, YGF - 0.80, mz, 0, ang, 0);
      // Dark bronze top & bottom architectural reveal rails + crisp vertical panel mullions
      addBox(stage, 0.22, 0.08, segLen + 0.08, darkBronzeTrimMat, mx, YGF + 0.02, mz, 0, ang, 0);
      addBox(stage, 0.22, 0.09, segLen + 0.08, darkBronzeTrimMat, mx, YGF - 1.62, mz, 0, ang, 0);
      if (i % 2 === 0) {
        addBox(stage, 0.21, 1.66, 0.06, darkBronzeTrimMat, x0, YGF - 0.80, z0, 0, ang, 0);
      }

      // GF Clear Glass Balustrade + Slim Stainless Top Rail (y = 6.04 .. 7.10)
      addBox(stage, 0.03, 1.00, segLen + 0.02, clearGlassMat, mx, YGF + 0.54, mz, 0, ang, 0);
      addBox(stage, 0.055, 0.048, segLen + 0.04, darkBronzeTrimMat, mx, YGF + 1.07, mz, 0, ang, 0);

      // 2) 1F Curved Shaded Plaster Balcony Spandrel + Dark Soffit Reveal + Glass Rail (y = 10.88 .. 13.10)
      addBox(stage, 0.28, 1.18, segLen + 0.08, balconyPlasterMat, mx, Y1F - 0.56, mz, 0, ang, 0);
      addBox(stage, 0.32, 0.08, segLen + 0.08, soffitDarkCharcoalMat, mx, Y1F - 1.16, mz, 0, ang, 0);
      addBox(stage, 0.03, 1.00, segLen + 0.02, clearGlassMat, mx, Y1F + 0.54, mz, 0, ang, 0);
      addBox(stage, 0.055, 0.048, segLen + 0.04, darkBronzeTrimMat, mx, Y1F + 1.07, mz, 0, ang, 0);

      // 3) 2F Curved Shaded Plaster Balcony Spandrel + Glass Rail (y = 16.88 .. 19.10)
      addBox(stage, 0.28, 1.18, segLen + 0.08, balconyPlasterMat, mx, Y2F - 0.56, mz, 0, ang, 0);
      addBox(stage, 0.32, 0.08, segLen + 0.08, soffitDarkCharcoalMat, mx, Y2F - 1.16, mz, 0, ang, 0);
      addBox(stage, 0.03, 1.00, segLen + 0.02, clearGlassMat, mx, Y2F + 0.54, mz, 0, ang, 0);
      addBox(stage, 0.055, 0.048, segLen + 0.04, darkBronzeTrimMat, mx, Y2F + 1.07, mz, 0, ang, 0);

      // 4) Recessed Dark LG Atrium Concourse Backdrop behind Mazda booth (y = 0.0 .. 4.38, masks LG elevator boxes!)
      if (d0 >= -56 && d1 <= 56) {
        const [bx0, bz0] = rimPoint(d0, 1.62);
        const [bx1, bz1] = rimPoint(d1, 1.62);
        const bLen = Math.hypot(bx1 - bx0, bz1 - bz0);
        const bmx = (bx0 + bx1) * 0.5;
        const bmz = (bz0 + bz1) * 0.5;
        const bAng = Math.atan2(bx1 - bx0, bz1 - bz0);
        addBox(stage, 0.20, 4.42, bLen + 0.14, lgBackdropMat, bmx, YLG + 2.21, bmz, 0, bAng, 0);
      }

      // 5) Floor slabs filling walkway deck between curved rim and curved shopfront arc (GF, 1F, 2F)
      const [sx0, sz0] = rimPoint(d0, 1.85);
      const [sx1, sz1] = rimPoint(d1, 1.85);
      const wx = (mx + (sx0 + sx1) * 0.5) * 0.5;
      const wz = (mz + (sz0 + sz1) * 0.5) * 0.5;
      for (const fy of [YGF, Y1F, Y2F]) {
        addBox(stage, 2.05, 0.18, segLen + 0.25, balconyPlasterMat, wx, fy - 0.10, wz, 0, ang, 0);
      }
    }

    // Iconic Oval Structural Columns framing our focal arc & escalators:
    // GF = sleek brushed champagne-bronze; LG / 1F / 2F = dark-charcoal core w/ 12 glowing white vertical LED ribs!
    const colAngles = [-72, -14, 18, 50];
    for (const deg of colAngles) {
      const [cx, cz] = rimPoint(deg, 0.18);

      // GF Champagne-Bronze Column (y = 6.0 .. 11.15)
      addCyl(stage, 0.44, 0.44, 5.15, 10, champagneBronzeColMat, cx, YGF + 2.58, cz);
      for (const ry of [YGF + 0.12, YGF + 1.85, YGF + 3.65, YGF + 4.95]) {
        addCyl(stage, 0.465, 0.465, 0.07, 10, darkBronzeTrimMat, cx, ry, cz);
      }

      // LG (y = 0..4.38), 1F (y = 12..16.90), 2F (y = 18..22.90) Vertical White LED-Ribbed Columns!
      for (const [fy, ch] of [
        [YLG, 4.38],
        [Y1F, 4.90],
        [Y2F, 4.90]
      ]) {
        addCyl(stage, 0.42, 0.42, ch, 10, colDarkCoreMat, cx, fy + ch * 0.5, cz);
        addCyl(stage, 0.46, 0.46, 0.10, 10, brushedSteelMat, cx, fy + 0.06, cz);
        addCyl(stage, 0.46, 0.46, 0.10, 10, brushedSteelMat, cx, fy + ch - 0.06, cz);
        for (let r = 0; r < 10; r++) {
          const ra = (r / 10) * Math.PI * 2;
          addBox(
            stage,
            0.055,
            ch - 0.20,
            0.055,
            colLedBarMat,
            cx + Math.cos(ra) * 0.435,
            fy + ch * 0.5,
            cz + Math.sin(ra) * 0.435
          );
        }
      }
    }
  }

  // ==========================================================================
  // SYSTEM B: FOCAL CURVED GF & 1F TENANT PANORAMA (Maybank, Madam Kwan's,
  //           breo, SELECTIV', LAMY, Warm Oak, Café & 2F REMAX/POP MART)
  // Built cleanly along r_shop = rimPoint(deg, 1.72) -> x <= 153.82 (strictly ahead of lift bridge!)
  // ==========================================================================
  {
    function addCurvedStorefrontBay(degStart, degEnd, yBase, height, mat, subSegs = 4) {
      // Build a smooth multi-segment curved panel facing INWARD toward the Oval center (ov.cx, ov.cz)
      // with continuous UV (U = 0 at degStart [camera-LEFT] -> U = 1 at degEnd [camera-RIGHT])!
      const positions = [];
      const normals = [];
      const uvs = [];
      const indices = [];

      for (let s = 0; s <= subSegs; s++) {
        const u = s / subSegs;
        const deg = degStart + (degEnd - degStart) * u;
        const [px, pz] = rimPoint(deg, 1.72);
        // Inward normal pointing toward (ov.cx, ov.cz)
        const dx = ov.cx - px;
        const dz = ov.cz - pz;
        const dLen = Math.hypot(dx, dz) || 1;
        const nx = dx / dLen;
        const nz = dz / dLen;

        // Bottom vertex & Top vertex
        positions.push(px, yBase, pz, px, yBase + height, pz);
        normals.push(nx, 0, nz, nx, 0, nz);
        uvs.push(u, 0, u, 1);

        if (s < subSegs) {
          const b0 = s * 2;
          const t0 = b0 + 1;
          const b1 = b0 + 2;
          const t1 = b0 + 3;
          // Winding facing INWARD toward Oval center & camera!
          indices.push(b0, b1, t0, b1, t1, t0);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      const mesh = new THREE.Mesh(geo, mat);
      stage.add(mesh);

      // Crisp dark architectural vertical demising pilasters framing each tenant bay
      for (const edgeDeg of [degStart, degEnd]) {
        const [ex, ez] = rimPoint(edgeDeg, 1.62);
        const eAng = Math.atan2(ov.cx - ex, ov.cz - ez);
        addBox(stage, 0.24, height + 0.08, 0.24, darkBronzeTrimMat, ex, yBase + height * 0.5, ez, 0, eAng, 0);
      }
    }

    // --- GF FOCAL TENANTS (y = 6.0 .. 10.90) ---
    addCurvedStorefrontBay(-84, -56, YGF, 4.90, warmOakMat, 4);    // Warm Light-Oak Boutique right of ALDO
    addCurvedStorefrontBay(-56, -24, YGF, 4.90, lamyMat, 4);       // Bright White LAMY Gallery behind lower escalator
    addCurvedStorefrontBay(-24, 14, YGF, 4.90, maybankMat, 6);     // HERO Canary-Yellow Maybank (masks GF lift shaft!)
    addCurvedStorefrontBay(14, 46, YGF, 4.90, madamKwansMat, 5);   // HERO Heritage-Green Madam Kwan's
    addCurvedStorefrontBay(46, 72, YGF, 4.90, cafeRightMat, 4);    // Warm Golden Café Alcove far-right

    // --- 1F FOCAL TENANTS (y = 12.0 .. 16.90) ---
    addCurvedStorefrontBay(-84, -54, Y1F, 4.90, luxFashionMat, 4); // 1F Contemporary Fashion Left
    addCurvedStorefrontBay(-54, -18, Y1F, 4.90, breoMat, 5);       // HERO 1F Backlit "breo" behind mid escalator
    addCurvedStorefrontBay(-18, 22, Y1F, 4.90, selectivMat, 6);    // HERO 1F Luxury "SELECTIV'" (above Maybank!)
    addCurvedStorefrontBay(22, 68, Y1F, 4.90, luxFashionMat, 5);   // 1F Luxury Watch/Fashion Gallery Right

    // --- 2F UPPER FOCAL TENANTS (y = 18.0 .. 22.90, masks 2F elevator shaft cleanly!) ---
    addCurvedStorefrontBay(-44, 38, Y2F, 4.90, pop2FMat, 6);
  }

  // ==========================================================================
  // SYSTEM C: CENTERED CRISSCROSSING X-STACKED OVAL ESCALATORS (sx=35..52%)
  // Directly centered above the LG Mazda MX-5 booth, anchored into curved
  // Oval landing bulkheads & flanked by vertical white LED-ribbed columns!
  // ==========================================================================
  {
    const [ex0, ez0] = rimPoint(-70, -0.35); // Bottom-left anchor (~143.9, -11.6)
    const [ex1, ez1] = rimPoint(-14, -0.35); // Top-right anchor (~151.6, -2.9)
    const dx = ex1 - ex0;
    const dz = ez1 - ez0;
    const runLen = Math.hypot(dx, dz); // ~11.6m
    const rise = 6.0;
    const slopeLen = Math.hypot(runLen, rise);
    const slopeAng = Math.atan2(rise, runLen);
    const yawEsc = Math.atan2(dx, dz); // local +Z points from (ex0,ez0) -> (ex1,ez1)

    // Helper: build one sculpted Oval escalator flight along the centered focal chord
    function addFocalEscalatorFlight(yBot, sideOffset, reversed, isCurvedWhiteHero, sideMat) {
      // sideOffset shifts flight inward/outward perpendicular to chord so rear flight crisscrosses cleanly behind!
      const ux = dx / runLen;
      const uz = dz / runLen;
      // Outward (away from camera / toward shopfronts) normal: (+uz, -ux) -> (+0.75, -0.66)
      const ox = uz;
      const oz = -ux;
      const cx = (ex0 + ex1) * 0.5 + ox * sideOffset;
      const cz = (ez0 + ez1) * 0.5 + oz * sideOffset;
      const cy = yBot + rise * 0.5;

      const fg = new THREE.Group();
      fg.position.set(cx, cy, cz);
      fg.rotation.set(0, reversed ? yawEsc + Math.PI : yawEsc, 0);
      stage.add(fg);

      const escW = 1.48;
      const trussH = 0.96;

      // 1) Illuminated White Transverse Slatted Underside Soffit
      const underMesh = new THREE.Mesh(new THREE.PlaneGeometry(escW - 0.06, slopeLen), escUnderMat);
      underMesh.position.set(0, -trussH * 0.52, 0);
      underMesh.rotation.set(Math.PI / 2 - slopeAng, 0, 0);
      fg.add(underMesh);

      // 2) Sculpted Curved White Outer Side Cladding (for G->1F Hero!) OR Satin Green/Charcoal Truss Side
      if (isCurvedWhiteHero) {
        // Extrude iconic smooth S-curved white G->1F side cladding profile in local (Z, Y)
        const halfL = runLen * 0.5;
        const halfR = rise * 0.5;
        const s = new THREE.Shape();
        // Curved lower landing bullnose (z = -halfL - 0.85 .. -halfL + 0.4) sweeping smoothly up to upper landing!
        s.moveTo(-halfL - 0.95, -halfR - 0.42);
        s.quadraticCurveTo(-halfL - 0.15, -halfR - 0.56, -halfL + 0.75, -halfR - 0.15);
        s.lineTo(halfL - 0.65, halfR - 0.92);
        s.quadraticCurveTo(halfL + 0.15, halfR - 0.68, halfL + 0.95, halfR - 0.68);
        s.lineTo(halfL + 0.95, halfR + 0.14);
        s.quadraticCurveTo(halfL + 0.10, halfR + 0.14, halfL - 0.55, halfR - 0.10);
        s.lineTo(-halfL + 0.45, -halfR + 0.48);
        s.quadraticCurveTo(-halfL - 0.25, -halfR + 0.20, -halfL - 0.95, -halfR + 0.18);
        s.closePath();

        const sideGeo = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false });
        // Extrude lies in XY; rotateY(-PI/2) maps shape +X -> local +Z and shape +Y -> local +Y!
        sideGeo.rotateY(-Math.PI / 2);
        // Place front & rear sculpted white side fascia walls
        for (const sx of [-escW * 0.5, escW * 0.5 + 0.12]) {
          const cl = new THREE.Mesh(sideGeo, curvedWhiteEscMat);
          cl.position.set(sx, 0, 0);
          fg.add(cl);
        }
        // Solid truss core between side plates
        addBox(fg, escW - 0.08, trussH * 0.72, slopeLen - 0.3, darkBronzeTrimMat, 0, -0.08, 0, -slopeAng, 0, 0);
      } else {
        // Upper stacked flights: sleek structural truss + signature green directional cladding on front side
        addBox(fg, escW, trussH, slopeLen, sideMat, 0, 0, 0, -slopeAng, 0, 0);
        // Crisp horizontal brushed-steel landing end-caps anchoring cleanly into floor bulkheads
        addBox(fg, escW + 0.04, 0.74, 1.35, balconyPlasterMat, 0, -rise * 0.5 - 0.32, -runLen * 0.5 - 0.55);
        addBox(fg, escW + 0.04, 0.74, 1.35, balconyPlasterMat, 0, rise * 0.5 - 0.38, runLen * 0.5 + 0.55);
      }

      // 3) Clear Tempered-Glass Escalator Balustrades + Continuous Glossy Black Rubber Handrails
      for (const sgn of [-1, 1]) {
        const bx = sgn * (escW * 0.48);
        addBox(fg, 0.028, 0.96, slopeLen + 0.2, clearGlassMat, bx, 0.96, 0, -slopeAng, 0, 0);
        addBox(fg, 0.085, 0.075, slopeLen + 0.35, jetBlackRubberMat, bx, 1.46, 0, -slopeAng, 0, 0);
        // Curved black rubber handrail entry newel loops at lower & upper landings
        addBox(fg, 0.085, 0.075, 0.95, jetBlackRubberMat, bx, -rise * 0.5 + 1.02, -runLen * 0.5 - 0.52);
        addBox(fg, 0.085, 0.075, 0.95, jetBlackRubberMat, bx, rise * 0.5 + 1.02, runLen * 0.5 + 0.52);
      }

      // 4) Ribbed Metallic Escalator Step Deck (clean dark-steel riser rhythm)
      addBox(fg, escW - 0.24, 0.14, slopeLen - 0.2, escStepMetalMat, 0, 0.44, 0, -slopeAng, 0, 0);
    }

    // Tier 1: HERO G -> 1F Sculpted Curved White Clad Escalator (front) + Rear Crisscross Return
    addFocalEscalatorFlight(YGF, -0.45, false, true, curvedWhiteEscMat);
    addFocalEscalatorFlight(YGF, +1.05, true, false, darkBronzeTrimMat);

    // Tier 2: 1F -> 2F Iconic Green-Striped Oval Escalator (front) + Rear Crisscross Return
    addFocalEscalatorFlight(Y1F, -0.45, false, false, escGreenSideMat);
    addFocalEscalatorFlight(Y1F, +1.05, true, false, darkBronzeTrimMat);

    // Tier 3: 2F -> 3F Upper Crisscrossing Oval Escalator Pair
    addFocalEscalatorFlight(Y2F, -0.45, false, false, escGreenSideMat);
    addFocalEscalatorFlight(Y2F, +1.05, true, false, darkBronzeTrimMat);

    // Solid Protruding White Landing Bulkheads anchoring both escalator ends seamlessly into the Oval rim (1F, 2F, 3F)
    for (const fy of [Y1F, Y2F, Y3F]) {
      for (const [lx, lz] of [
        [ex0, ez0],
        [ex1, ez1]
      ]) {
        const lAng = Math.atan2(ov.cx - lx, ov.cz - lz);
        addBox(stage, 3.6, 1.14, 2.8, balconyPlasterMat, lx, fy - 0.58, lz, 0, lAng, 0);
        addBox(stage, 3.64, 0.08, 2.84, soffitDarkCharcoalMat, lx, fy - 1.16, lz, 0, lAng, 0);
      }
    }

    // Clean f<=1 Upper-Left Architectural 2F Balcony Fascia + Luxury 2F Shopfront Mask over misaligned WINDLAB FLY strip
    // (Covers pov-31-hero's x=131.4..144.6, y=18..24, z=-11.35 strictly when f<=1 -> ZERO effect on POV-31!)
    addBox(stage, 14.8, 1.24, 0.50, balconyPlasterMat, 136.8, Y2F + 0.15, -10.55, 0, 0.08, 0);
    addBox(stage, 14.8, 0.12, 2.40, soffitDarkCharcoalMat, 136.8, Y2F - 0.50, -11.55, 0, 0.08, 0);
    const maskShop = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 4.95), luxFashionMat);
    maskShop.position.set(136.8, Y2F + 3.20, -10.82);
    maskShop.rotation.set(0, 0.08, 0);
    stage.add(maskShop);
    addBox(stage, 14.6, 1.02, 0.04, clearGlassMat, 136.8, Y2F + 1.28, -10.35, 0, 0.08, 0);
    addBox(stage, 14.6, 0.055, 0.06, darkBronzeTrimMat, 136.8, Y2F + 1.80, -10.35, 0, 0.08, 0);
  }

  // ==========================================================================
  // SYSTEM D: 1F & 2F LEFT + RIGHT HIGH-CONTRAST GEOMETRIC DIAMOND LED CEILING GRIDS
  // Seated at y = 16.86 & y = 22.86 (6cm cleanly BELOW mallArchitecture's 16.92/22.92!)
  // ==========================================================================
  {
    function addDiamondCeilingAnnulus(yCeil, degStart, degEnd, rInExtra, rOutExtra, useBlendedInner) {
      const steps = 26;
      const shape = new THREE.Shape();
      for (let i = 0; i <= steps; i++) {
        const deg = degStart + ((degEnd - degStart) * i) / steps;
        const a = (deg * Math.PI) / 180;
        const rxOut = ov.rx + rOutExtra;
        const rzOut = ov.rz + rOutExtra * 0.86;
        const x = ov.cx + Math.cos(a) * rxOut;
        const z = ov.cz + Math.sin(a) * rzOut;
        if (i === 0) shape.moveTo(x, z);
        else shape.lineTo(x, z);
      }
      for (let i = steps; i >= 0; i--) {
        const deg = degStart + ((degEnd - degStart) * i) / steps;
        const a = (deg * Math.PI) / 180;
        const rxIn = (useBlendedInner ? focalRX(a) : ov.rx) + rInExtra;
        const rzIn = (useBlendedInner ? focalRZ(a) : ov.rz) + rInExtra * 0.86;
        const x = ov.cx + Math.cos(a) * rxIn;
        const z = ov.cz + Math.sin(a) * rzIn;
        shape.lineTo(x, z);
      }
      shape.closePath();

      const geo = new THREE.ShapeGeometry(shape);
      const mesh = new THREE.Mesh(geo, diamondCeilMat);
      mesh.position.set(0, yCeil, 0);
      mesh.rotation.set(Math.PI / 2, 0, 0);
      stage.add(mesh);
    }

    // 1F Geometric Diamond LED Ceiling Grid (y = 16.86) wrapping BOTH LEFT & RIGHT 1F Oval soffits!
    addDiamondCeilingAnnulus(Y1F + 4.86, -132, 92, 0.12, 6.4, true);

    // 2F Geometric Diamond LED Ceiling Grid (y = 22.86) wrapping BOTH LEFT & RIGHT 2F Oval soffits!
    addDiamondCeilingAnnulus(Y2F + 4.86, -132, 92, 0.12, 6.4, true);
  }

  // ==========================================================================
  // INTERNAL PURE-THREE.JS STATIC GEOMETRY BATCHER (~24 draw calls, <12k tris!)
  // Keeps every merged mesh strictly inside root so onFloorChange(f) toggles all!
  // ==========================================================================
  stage.updateMatrixWorld(true);
  const buckets = new Map();
  const tmpPos = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();
  const tmpNormMat = new THREE.Matrix3();

  stage.traverse((node) => {
    if (!node.isMesh || !node.geometry || !node.material || Array.isArray(node.material)) return;
    const src = node.geometry;
    const posAttr = src.attributes.position;
    if (!posAttr) return;

    const g = src.index ? src.toNonIndexed() : src;
    const pA = g.attributes.position;
    if (!g.attributes.normal) g.computeVertexNormals();
    const nA = g.attributes.normal;
    const uA = g.attributes.uv;
    const count = pA.count;

    const key = node.material.uuid;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { material: node.material, pos: [], norm: [], uv: [] };
      buckets.set(key, bucket);
    }

    const mw = node.matrixWorld;
    tmpNormMat.getNormalMatrix(mw);

    for (let i = 0; i < count; i++) {
      tmpPos.fromBufferAttribute(pA, i).applyMatrix4(mw);
      bucket.pos.push(tmpPos.x, tmpPos.y, tmpPos.z);

      tmpNorm.fromBufferAttribute(nA, i).applyMatrix3(tmpNormMat).normalize();
      bucket.norm.push(tmpNorm.x, tmpNorm.y, tmpNorm.z);

      if (uA) {
        bucket.uv.push(uA.getX(i), uA.getY(i));
      } else {
        bucket.uv.push(0, 0);
      }
    }

    if (g !== src) g.dispose();
  });

  for (const bucket of buckets.values()) {
    if (bucket.pos.length === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(bucket.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(bucket.norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(bucket.uv, 2));
    geo.computeBoundingBox();
    geo.computeBoundingSphere();

    const merged = new THREE.Mesh(geo, bucket.material);
    merged.castShadow = false;
    merged.receiveShadow = false;
    merged.userData.noMerge = true;
    if (bucket.material.transparent) {
      merged.renderOrder = 2;
    }
    root.add(merged);
  }

  group.add(root);

  function onFloorChange(floorIdx) {
    root.visible = floorIdx <= 1;
  }

  return { group: root, onFloorChange };
}
