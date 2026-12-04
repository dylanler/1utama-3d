// Round-29 Phase 3B Hero Scene: POV-03 — GF MRT Pintu B (Bandar Utama Station Skywalk Link Portal)
// Locked camera: { floor: 1, x: -158.0, z: 2.5, yaw: 1.4464, pitch: 0.01 } (eye y = 7.68)
// Built strictly in local portal frame (origin (-158.0, yGF, 2.5), rotY = 1.4464, local -Z = sightline).
// Strictly East of GF FlowRider void (x = -175.0) and strictly North of POV-04 (z = 7.8).

function createHiResTex(THREE, w, h, drawFn, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  drawFn(g, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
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

function drawRoundedRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr);
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr);
  g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

// ============================================================================
// PROCEDURAL PBR & PHOTOREALISTIC CANVAS2D TEXTURE FACTORIES
// ============================================================================

function makeCharcoalGraniteTexture(THREE) {
  return createHiResTex(THREE, 1024, 1024, (g, w, h) => {
    // Honed dark charcoal-granite base with subtle architectural light pool in center
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#27292e');
    base.addColorStop(0.18, '#363940');
    base.addColorStop(0.50, '#41454d');
    base.addColorStop(0.82, '#363940');
    base.addColorStop(1.0, '#27292e');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // Subtle warm-bright bounce gradient from bridge threshold toward foreground
    const bounce = g.createLinearGradient(0, 0, 0, h);
    bounce.addColorStop(0.0, 'rgba(235, 224, 206, 0.16)');
    bounce.addColorStop(0.45, 'rgba(190, 198, 210, 0.06)');
    bounce.addColorStop(1.0, 'rgba(18, 20, 24, 0.14)');
    g.fillStyle = bounce;
    g.fillRect(0, 0, w, h);

    // Large-format 6x6 honed granite slabs (~0.92m x 0.92m) with per-tile mineral tone shift
    const cols = 6;
    const rows = 7;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = ((r * 37 + c * 73 + r * c * 19) % 17) - 8;
        const delta = hash * 1.1;
        g.fillStyle = delta >= 0 ? `rgba(255,255,255,${(delta * 0.0045).toFixed(3)})` : `rgba(0,0,0,${(-delta * 0.005).toFixed(3)})`;
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
      }
    }

    // Fine granite quartz & mica mineral speckle (deterministic PRNG)
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 6500; i++) {
      const px = rand() * w;
      const py = rand() * h;
      const sz = 1 + rand() * 2.1;
      const tone = rand();
      if (tone > 0.68) {
        g.fillStyle = `rgba(210, 218, 228, ${(0.05 + rand() * 0.08).toFixed(3)})`;
      } else if (tone < 0.35) {
        g.fillStyle = `rgba(12, 14, 18, ${(0.12 + rand() * 0.14).toFixed(3)})`;
      } else {
        g.fillStyle = `rgba(120, 126, 134, ${(0.06 + rand() * 0.07).toFixed(3)})`;
      }
      g.fillRect(px, py, sz, sz);
    }

    // Soft bright side-wall mint glass reflection sheen along left/right edges
    const leftGlow = g.createLinearGradient(0, 0, w * 0.22, 0);
    leftGlow.addColorStop(0.0, 'rgba(205, 232, 225, 0.18)');
    leftGlow.addColorStop(1.0, 'rgba(205, 232, 225, 0.0)');
    g.fillStyle = leftGlow;
    g.fillRect(0, 0, w * 0.22, h);

    const rightGlow = g.createLinearGradient(w, 0, w * 0.78, 0);
    rightGlow.addColorStop(0.0, 'rgba(205, 232, 225, 0.14)');
    rightGlow.addColorStop(1.0, 'rgba(205, 232, 225, 0.0)');
    g.fillStyle = rightGlow;
    g.fillRect(w * 0.78, 0, w * 0.22, h);

    // Crisp recessed dark grout seams + hairline edge highlight
    g.strokeStyle = 'rgba(14, 16, 20, 0.68)';
    g.lineWidth = 3;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
    g.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    g.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      const y = Math.round(r * th) + 2;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  });
}

function makeWarmCreamBridgeTileTexture(THREE) {
  return createHiResTex(THREE, 1024, 1024, (g, w, h) => {
    // Warm cream/beige MRT-to-1UE porcelain tile base
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#d2c5b0');
    bg.addColorStop(0.22, '#dfd3c0');
    bg.addColorStop(0.65, '#e6dbca');
    bg.addColorStop(0.88, '#efe8db'); // Sunlit daylight spill from far-right windows!
    bg.addColorStop(1.0, '#e5ddcf');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Warm lobby bounce near top (far end of bridge) & subtle shading near near threshold
    const depthGrad = g.createLinearGradient(0, 0, 0, h);
    depthGrad.addColorStop(0.0, 'rgba(255, 240, 215, 0.20)');
    depthGrad.addColorStop(0.55, 'rgba(255, 248, 236, 0.05)');
    depthGrad.addColorStop(1.0, 'rgba(85, 75, 62, 0.14)');
    g.fillStyle = depthGrad;
    g.fillRect(0, 0, w, h);

    // 8 x 11 rectangular satin porcelain tiles (~0.68m x 0.62m)
    const cols = 8;
    const rows = 11;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = ((r * 53 + c * 29 + r * c * 11) % 13) - 6;
        g.fillStyle = hash > 0 ? `rgba(255,252,244,${(hash * 0.008).toFixed(3)})` : `rgba(110,94,76,${(-hash * 0.006).toFixed(3)})`;
        g.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
      }
    }

    // Subtle matte ceramic stone flecks
    let seed = 4201;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 3200; i++) {
      const px = rand() * w;
      const py = rand() * h;
      g.fillStyle = rand() > 0.5 ? 'rgba(255, 250, 242, 0.10)' : 'rgba(130, 114, 92, 0.08)';
      g.fillRect(px, py, 1.5, 1.5);
    }

    // Subtle soft daylight glow spill from right-side full-height windows (top 70% of right edge)
    const winSpill = g.createRadialGradient(w * 0.96, h * 0.34, 15, w * 0.88, h * 0.36, w * 0.42);
    winSpill.addColorStop(0.0, 'rgba(240, 248, 255, 0.36)');
    winSpill.addColorStop(0.5, 'rgba(244, 248, 252, 0.14)');
    winSpill.addColorStop(1.0, 'rgba(244, 248, 252, 0.0)');
    g.fillStyle = winSpill;
    g.fillRect(0, 0, w, h);

    // Crisp warm-taupe tile grout lines
    g.strokeStyle = 'rgba(132, 118, 98, 0.52)';
    g.lineWidth = 2.5;
    for (let c = 0; c <= cols; c++) {
      const x = Math.round(c * tw);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = Math.round(r * th);
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
  });
}

function makeYellowTactileTexture(THREE) {
  return createHiResTex(THREE, 256, 512, (g, w, h) => {
    // Rich safety-yellow rubberized directional tactile tile base
    g.fillStyle = '#dda81c';
    g.fillRect(0, 0, w, h);

    // Subtle beveled outer edge framing
    g.fillStyle = '#b48210';
    g.fillRect(0, 0, 8, h);
    g.fillRect(w - 8, 0, 8, h);

    // Two 30cm tactile square tiles stacked vertically
    for (let tile = 0; tile < 2; tile++) {
      const ty = tile * (h * 0.5);
      const th = h * 0.5;

      // Subtle warm-gold interior pad gradient
      const pad = g.createLinearGradient(0, ty, w, ty);
      pad.addColorStop(0.0, '#d8a41a');
      pad.addColorStop(0.5, '#ebc034');
      pad.addColorStop(1.0, '#d49f18');
      g.fillStyle = pad;
      g.fillRect(8, ty + 6, w - 16, th - 12);

      // 4 crisp raised longitudinal tactile directional bars with specular top bevel & dark groove shadow
      const barCount = 4;
      const marginX = 24;
      const usableW = w - marginX * 2;
      const pitch = usableW / barCount;
      const barW = pitch * 0.54;

      for (let i = 0; i < barCount; i++) {
        const bx = marginX + i * pitch + (pitch - barW) * 0.5;
        const by = ty + 16;
        const bh = th - 32;

        // Cast groove shadow on right/bottom of raised rib
        g.fillStyle = 'rgba(105, 70, 5, 0.56)';
        drawRoundedRect(g, bx + 4, by + 3, barW, bh, 6);
        g.fill();

        // Raised tactile bar body
        const barGrad = g.createLinearGradient(bx, 0, bx + barW, 0);
        barGrad.addColorStop(0.0, '#f4cf4c');
        barGrad.addColorStop(0.32, '#fef08a');
        barGrad.addColorStop(0.70, '#eab308');
        barGrad.addColorStop(1.0, '#b9830a');
        g.fillStyle = barGrad;
        drawRoundedRect(g, bx, by, barW, bh, 6);
        g.fill();

        // Crisp top specular ridge line
        g.fillStyle = 'rgba(255, 252, 220, 0.62)';
        g.fillRect(bx + 4, by + 5, 4, bh - 10);
      }

      // Tile seam groove between tactile tiles
      g.fillStyle = 'rgba(92, 62, 6, 0.72)';
      g.fillRect(0, ty, w, 5);
      g.fillStyle = 'rgba(255, 240, 175, 0.35)';
      g.fillRect(0, ty + 5, w, 2);
    }

    // Subtle anti-slip micro-grit speckle
    let seed = 881;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 650; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,250,210,0.14)' : 'rgba(110,72,6,0.14)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }
  }, { repeatX: 1, repeatY: 24 });
}

function makeFrostedMintGlassTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Backlit frosted architectural mint-white glass with soft LED falloff (NEVER flat #f0f0f0!)
    const bg = g.createRadialGradient(w * 0.5, h * 0.46, w * 0.08, w * 0.5, h * 0.5, w * 0.78);
    bg.addColorStop(0.0, '#eef7f4');
    bg.addColorStop(0.45, '#dfeee9');
    bg.addColorStop(0.82, '#c8ddd7');
    bg.addColorStop(1.0, '#b2cbc5');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Subtle vertical backlit diffuser luminance gradient (brighter mid-height, gently shaded near plinth & top reveal)
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0.0, 'rgba(72, 92, 90, 0.24)');
    vGrad.addColorStop(0.10, 'rgba(255, 255, 255, 0.05)');
    vGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.12)');
    vGrad.addColorStop(0.90, 'rgba(92, 112, 108, 0.12)');
    vGrad.addColorStop(1.0, 'rgba(54, 66, 66, 0.28)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);

    // Subtle diagonal frosted glass specular reflection band
    const sheen = g.createLinearGradient(0, 0, w, h * 0.85);
    sheen.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(0.42, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(0.50, 'rgba(255,255,255,0.16)');
    sheen.addColorStop(0.58, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    g.fillStyle = sheen;
    g.fillRect(0, 0, w, h);

    // Subtle fine acid-etched frost grain
    let seed = 2049;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 1600; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(130,158,152,0.06)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }

    // Crisp recessed dark perimeter gasket shadow (thin 6px border, NOT heavy wireframe!)
    g.strokeStyle = 'rgba(42, 52, 54, 0.45)';
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);
  });
}

function makeDarkSmokyGlassTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Sleek dark smoky-charcoal glossy wall panel (right foreground & left charcoal band)
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, '#1f2226');
    grad.addColorStop(0.45, '#2b2f35');
    grad.addColorStop(0.75, '#23262b');
    grad.addColorStop(1.0, '#191b1f');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Soft glossy reflection streak resembling architectural tinted glass reflecting hallway light
    const refl = g.createLinearGradient(0, 0, w, 0);
    refl.addColorStop(0.0, 'rgba(255,255,255,0.03)');
    refl.addColorStop(0.28, 'rgba(220,234,230,0.09)');
    refl.addColorStop(0.55, 'rgba(255,255,255,0.02)');
    refl.addColorStop(0.82, 'rgba(205,220,218,0.07)');
    refl.addColorStop(1.0, 'rgba(0,0,0,0.14)');
    g.fillStyle = refl;
    g.fillRect(0, 0, w, h);

    // Subtle vertical panel seam at center + hairline silver highlight
    g.fillStyle = 'rgba(10, 12, 14, 0.72)';
    g.fillRect(w * 0.5 - 2, 0, 4, h);
    g.fillStyle = 'rgba(180, 192, 204, 0.14)';
    g.fillRect(w * 0.5 + 2, 0, 2, h);

    // Subtle top/bottom ambient occlusion
    const ao = g.createLinearGradient(0, 0, 0, h);
    ao.addColorStop(0.0, 'rgba(0,0,0,0.28)');
    ao.addColorStop(0.15, 'rgba(0,0,0,0.0)');
    ao.addColorStop(0.85, 'rgba(0,0,0,0.0)');
    ao.addColorStop(1.0, 'rgba(0,0,0,0.34)');
    g.fillStyle = ao;
    g.fillRect(0, 0, w, h);
  });
}

function makeBrushedAluminumPanelTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Satin brushed titanium-silver aluminum upper wall cladding
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0.0, '#8d9198');
    base.addColorStop(0.35, '#a6abb3');
    base.addColorStop(0.68, '#90959d');
    base.addColorStop(1.0, '#7c8189');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // Fine directional vertical brushed-metal micro-streaks
    let seed = 6151;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 420; i++) {
      const x = rand() * w;
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(35,40,48,0.06)';
      g.fillRect(x, 0, 1.5, h);
    }

    // Crisp architectural vertical panel seam grooves aligned with lower glass panels
    const seams = [0.22, 0.54, 0.80];
    for (const sf of seams) {
      const sx = Math.round(w * sf);
      g.fillStyle = 'rgba(28, 32, 38, 0.72)';
      g.fillRect(sx - 2, 0, 4, h);
      g.fillStyle = 'rgba(235, 240, 246, 0.28)';
      g.fillRect(sx + 2, 0, 2, h);
    }

    // Soft architectural shading toward top ceiling joint & lower reveal
    const vAo = g.createLinearGradient(0, 0, 0, h);
    vAo.addColorStop(0.0, 'rgba(28, 32, 38, 0.30)');
    vAo.addColorStop(0.22, 'rgba(255, 255, 255, 0.06)');
    vAo.addColorStop(0.84, 'rgba(0, 0, 0, 0.05)');
    vAo.addColorStop(1.0, 'rgba(24, 28, 34, 0.32)');
    g.fillStyle = vAo;
    g.fillRect(0, 0, w, h);
  });
}

function makeRibbedAluminumBulkheadTexture(THREE) {
  return createHiResTex(THREE, 1024, 256, (g, w, h) => {
    // Vertical ribbed / fluted brushed silver-aluminum bulkhead cladding above bridge portal
    const bg = g.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0.0, '#9ba0a8');
    bg.addColorStop(0.25, '#bcc1c9');
    bg.addColorStop(0.55, '#d2d7df');
    bg.addColorStop(0.80, '#b9bec7');
    bg.addColorStop(1.0, '#969ca4');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // 64 crisp vertical corrugated aluminum ribs
    const ribs = 64;
    const rw = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const rx = i * rw;
      const ribGrad = g.createLinearGradient(rx, 0, rx + rw, 0);
      ribGrad.addColorStop(0.00, 'rgba(42, 48, 56, 0.42)');
      ribGrad.addColorStop(0.18, 'rgba(248, 250, 254, 0.36)');
      ribGrad.addColorStop(0.48, 'rgba(218, 224, 232, 0.14)');
      ribGrad.addColorStop(0.78, 'rgba(65, 72, 82, 0.24)');
      ribGrad.addColorStop(1.00, 'rgba(30, 35, 42, 0.46)');
      g.fillStyle = ribGrad;
      g.fillRect(rx, 0, rw, h);
    }

    // Subtle top/bottom recessed shadow-reveal vignette
    const vShade = g.createLinearGradient(0, 0, 0, h);
    vShade.addColorStop(0.0, 'rgba(24, 28, 34, 0.24)');
    vShade.addColorStop(0.20, 'rgba(255, 255, 255, 0.08)');
    vShade.addColorStop(0.84, 'rgba(20, 24, 30, 0.08)');
    vShade.addColorStop(1.0, 'rgba(20, 24, 30, 0.36)');
    g.fillStyle = vShade;
    g.fillRect(0, 0, w, h);
  });
}

function makePintuBFasciaTexture(THREE) {
  return createHiResTex(THREE, 1024, 192, (g, w, h) => {
    // Matte black outer anodized aluminum bezel
    g.fillStyle = '#181a1f';
    g.fillRect(0, 0, w, h);

    // Crisp backlit warm-white acrylic signboard face (clean margins, zero clipping!)
    const pad = 12;
    const faceGrad = g.createLinearGradient(0, pad, 0, h - pad);
    faceGrad.addColorStop(0.0, '#f4f6f4');
    faceGrad.addColorStop(0.5, '#fcfdfb');
    faceGrad.addColorStop(1.0, '#eef0ee');
    g.fillStyle = faceGrad;
    g.fillRect(pad, pad, w - pad * 2, h - pad * 2);

    // Subtle top interior bezel shadow
    g.fillStyle = 'rgba(0, 0, 0, 0.08)';
    g.fillRect(pad, pad, w - pad * 2, 6);

    // Authentic MRT Malaysia typography: 100% crisp JET BLACK (#111317), NEVER cyan, NEVER stretched!
    const ink = '#111317';
    g.fillStyle = ink;
    g.strokeStyle = ink;

    // 1. Crisp geometric upward arrow (↑) at x = 11%
    const ax = w * 0.115;
    const ayTop = h * 0.26;
    const ayBot = h * 0.74;
    g.lineWidth = 10;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(ax, ayBot);
    g.lineTo(ax, ayTop + 6);
    g.stroke();
    g.beginPath();
    g.moveTo(ax - 24, ayTop + 28);
    g.lineTo(ax, ayTop + 2);
    g.lineTo(ax + 24, ayTop + 28);
    g.stroke();

    // 2. "Pintu B" in crisp geometric sans-serif (black)
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    g.font = '700 72px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillText('Pintu B', w * 0.185, h * 0.52);

    // 3. Slim vertical architectural divider bar (|)
    const divX = Math.round(w * 0.505);
    g.fillStyle = '#9aa1ab';
    g.fillRect(divX, h * 0.21, 4, h * 0.58);

    // 4. "1 Utama" in matching crisp black MRT typography (NOT stretched cyan!)
    g.fillStyle = ink;
    g.font = '700 72px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillText('1 Utama', divX + 42, h * 0.52);
  });
}

function makeSteelBluePierTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Satin metallic powder-coated steel-blue structural portal pier cladding
    const base = g.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0.0, '#446580');
    base.addColorStop(0.28, '#5a7f9c');
    base.addColorStop(0.55, '#688ead'); // Soft metallic specular sheen band
    base.addColorStop(0.82, '#547894');
    base.addColorStop(1.0, '#3e5d77');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // Soft vertical architectural lighting gradient (brighter skyward reflection top-mid, subtle bottom curb AO)
    const vLight = g.createLinearGradient(0, 0, 0, h);
    vLight.addColorStop(0.0, 'rgba(22, 34, 48, 0.24)');
    vLight.addColorStop(0.18, 'rgba(220, 238, 255, 0.12)');
    vLight.addColorStop(0.58, 'rgba(255, 255, 255, 0.04)');
    vLight.addColorStop(0.88, 'rgba(20, 32, 44, 0.16)');
    vLight.addColorStop(1.0, 'rgba(14, 24, 34, 0.36)');
    g.fillStyle = vLight;
    g.fillRect(0, 0, w, h);

    // Fine powder-coat metallic micro-texture
    let seed = 3191;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 2400; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(220,240,255,0.045)' : 'rgba(18,32,48,0.05)';
      g.fillRect(rand() * w, rand() * h, 2, 2);
    }

    // Crisp recessed architectural panel seams (vertical mid seam + 2 horizontal cladding seams)
    const drawSeamH = (yPos) => {
      g.fillStyle = 'rgba(20, 32, 44, 0.68)';
      g.fillRect(0, yPos - 2, w, 4);
      g.fillStyle = 'rgba(200, 224, 244, 0.24)';
      g.fillRect(0, yPos + 2, w, 2);
    };
    const drawSeamV = (xPos) => {
      g.fillStyle = 'rgba(20, 32, 44, 0.65)';
      g.fillRect(xPos - 2, 0, 4, h);
      g.fillStyle = 'rgba(200, 224, 244, 0.22)';
      g.fillRect(xPos + 2, 0, 2, h);
    };
    drawSeamH(Math.round(h * 0.31));
    drawSeamH(Math.round(h * 0.65));
    drawSeamV(Math.round(w * 0.48));
    drawSeamV(Math.round(w * 0.94));
  });
}

function makeFineSlattedSoffitTexture(THREE) {
  return createHiResTex(THREE, 512, 1024, (g, w, h) => {
    // Dark acoustic plenum backing visible through narrow gaps between brushed-aluminum slats
    g.fillStyle = '#383d44';
    g.fillRect(0, 0, w, h);

    // 48 fine transverse (crosswise) brushed silver-aluminum slats
    const slatCount = 48;
    const pitch = h / slatCount;
    const slatH = pitch * 0.78;
    for (let i = 0; i < slatCount; i++) {
      const sy = i * pitch;
      const frac = i / slatCount; // 0 = near foreground, 1 = far bridge/lobby edge
      // Soft luminous specular highlight pool in mid-far bridge ceiling bouncing daylight & mall light
      const sheenBoost = Math.exp(-Math.pow((frac - 0.58) / 0.30, 2)) * 42;
      const cTop = Math.min(242, Math.round(182 + sheenBoost));
      const cMid = Math.min(248, Math.round(202 + sheenBoost));
      const cBot = Math.min(220, Math.round(156 + sheenBoost * 0.75));

      const sGrad = g.createLinearGradient(0, sy, 0, sy + slatH);
      sGrad.addColorStop(0.0, `rgb(${cTop},${cTop + 3},${cTop + 6})`);
      sGrad.addColorStop(0.45, `rgb(${cMid},${cMid + 2},${cMid + 5})`);
      sGrad.addColorStop(1.0, `rgb(${cBot},${cBot + 2},${cBot + 5})`);
      g.fillStyle = sGrad;
      g.fillRect(0, sy + 1, w, slatH);

      // Subtle dark acoustic slot shadow between each fine slat
      g.fillStyle = 'rgba(22, 26, 32, 0.78)';
      g.fillRect(0, sy + slatH + 1, w, pitch - slatH);
    }

    // Center-bright lateral light falloff (strong bright bounce on right side near daylight windows!)
    const lat = g.createLinearGradient(0, 0, w, 0);
    lat.addColorStop(0.0, 'rgba(24, 28, 34, 0.34)');
    lat.addColorStop(0.22, 'rgba(24, 28, 34, 0.06)');
    lat.addColorStop(0.68, 'rgba(255, 255, 255, 0.14)');
    lat.addColorStop(0.88, 'rgba(240, 248, 255, 0.18)');
    lat.addColorStop(1.0, 'rgba(24, 28, 34, 0.24)');
    g.fillStyle = lat;
    g.fillRect(0, 0, w, h);

    // Subtle foreground bulkhead shadow & far beam shadow
    const ends = g.createLinearGradient(0, 0, 0, h);
    ends.addColorStop(0.0, 'rgba(18, 22, 28, 0.34)');
    ends.addColorStop(0.12, 'rgba(0, 0, 0, 0.0)');
    ends.addColorStop(0.92, 'rgba(0, 0, 0, 0.0)');
    ends.addColorStop(1.0, 'rgba(18, 22, 28, 0.22)');
    g.fillStyle = ends;
    g.fillRect(0, 0, w, h);
  });
}

function makeDaylightWindowBackdropTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Bright overexposed Malaysian afternoon exterior daylight sky & outdoor courtyard architecture
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#eef7ff');
    sky.addColorStop(0.45, '#f8fbff');
    sky.addColorStop(0.75, '#e8eef2');
    sky.addColorStop(1.0, '#cdd6dc');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    // Soft sunlit architectural white canopy / exterior facade column blurred in bright daylight
    g.fillStyle = 'rgba(218, 226, 232, 0.55)';
    g.fillRect(w * 0.08, 0, w * 0.22, h);
    g.fillStyle = 'rgba(255, 255, 255, 0.72)';
    g.fillRect(w * 0.30, 0, w * 0.44, h * 0.85);

    // Subtle sunlit green tropical foliage silhouette softly visible at lower-mid outdoor terrace
    const leafCols = ['rgba(120, 168, 128, 0.38)', 'rgba(92, 146, 102, 0.32)', 'rgba(150, 192, 148, 0.36)'];
    for (let i = 0; i < 16; i++) {
      g.fillStyle = leafCols[i % leafCols.length];
      g.beginPath();
      g.ellipse(w * (0.14 + (i * 0.065) % 0.78), h * (0.68 + (i % 4) * 0.07), 38 + (i % 3) * 18, 24 + (i % 2) * 14, -0.3 + (i % 3) * 0.25, 0, Math.PI * 2);
      g.fill();
    }

    // Soft glowing afternoon sun bloom wash
    const sun = g.createRadialGradient(w * 0.55, h * 0.28, 18, w * 0.55, h * 0.35, w * 0.65);
    sun.addColorStop(0.0, 'rgba(255, 255, 255, 0.75)');
    sun.addColorStop(0.6, 'rgba(242, 249, 255, 0.28)');
    sun.addColorStop(1.0, 'rgba(242, 249, 255, 0.0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, w, h);
  });
}

function makeFarLeftAdventureWallTexture(THREE) {
  return createHiResTex(THREE, 512, 512, (g, w, h) => {
    // Dark photographic adventure / Camp5 rock-climbing & outdoor lifestyle graphic pillar (matches real photo left of mural!)
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, '#1e2724');
    bg.addColorStop(0.45, '#2b332d');
    bg.addColorStop(1.0, '#171a1c');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Sculpted shaded rock/boulder climbing cliff textures & warm spotlights
    const rockPal = ['#3c433e', '#52574f', '#262b28', '#686b62', '#333936'];
    for (let i = 0; i < 22; i++) {
      g.fillStyle = rockPal[i % rockPal.length];
      g.beginPath();
      const rx = ((i * 89) % w);
      const ry = ((i * 67) % h);
      g.moveTo(rx - 55, ry + 35);
      g.lineTo(rx - 20, ry - 48);
      g.lineTo(rx + 46, ry - 26);
      g.lineTo(rx + 60, ry + 42);
      g.closePath();
      g.fill();
    }

    // Sunbeam diagonal ropes / adventure harness accents + bright highlights
    g.strokeStyle = 'rgba(220, 212, 192, 0.42)';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(w * 0.15, 0); g.lineTo(w * 0.72, h);
    g.moveTo(w * 0.78, 0); g.lineTo(w * 0.26, h);
    g.stroke();

    // Stylized adventure tyre/boulder foreground element near bottom matching photo
    const tyre = g.createRadialGradient(w * 0.62, h * 0.78, 12, w * 0.62, h * 0.78, 76);
    tyre.addColorStop(0.0, '#121416');
    tyre.addColorStop(0.55, '#2a2d32');
    tyre.addColorStop(0.85, '#191b1f');
    tyre.addColorStop(1.0, 'rgba(0,0,0,0)');
    g.fillStyle = tyre;
    g.beginPath();
    g.arc(w * 0.62, h * 0.78, 76, 0, Math.PI * 2);
    g.fill();

    // Subtle vignette
    const vig = g.createLinearGradient(0, 0, w, 0);
    vig.addColorStop(0.0, 'rgba(0,0,0,0.45)');
    vig.addColorStop(0.5, 'rgba(0,0,0,0.0)');
    vig.addColorStop(1.0, 'rgba(0,0,0,0.22)');
    g.fillStyle = vig;
    g.fillRect(0, 0, w, h);
  });
}

function makeWelcomeCollageTexture(THREE) {
  // Single UNCLIPPED 1024x768 photorealistic "1 UTAMA SHOPPING CENTRE" lifestyle collage mural!
  return createHiResTex(THREE, 1024, 768, (g, w, h) => {
    // Clean crisp white collage base
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);

    // ------------------------------------------------------------------------
    // 1. FAR-LEFT VERTICAL CRIMSON PROMO STRIP (x: 0..84) — matches real photo!
    // ------------------------------------------------------------------------
    const leftX = 84;
    const redGrad = g.createLinearGradient(0, 0, 0, h);
    redGrad.addColorStop(0.0, '#e11d48');
    redGrad.addColorStop(0.55, '#dc2626');
    redGrad.addColorStop(1.0, '#b91c1c');
    g.fillStyle = redGrad;
    g.fillRect(0, 0, leftX, h);

    g.fillStyle = '#ffffff';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.font = '800 22px "Segoe UI", Arial, sans-serif';
    g.fillText('with', 12, 64);
    g.fillText('et!', 12, 94);
    // Mini mobile screen graphic peeking on left crimson strip
    drawRoundedRect(g, 6, 220, 62, 230, 12);
    g.fillStyle = '#ffffff';
    g.fill();
    g.fillStyle = '#ef4444';
    g.font = '900 20px Arial, sans-serif';
    g.fillText('1PAY', 12, 340);

    // ------------------------------------------------------------------------
    // 2. TOP BANNER (y: 0..130): White "1 Utama" Badge + Vibrant Orange Header
    // ------------------------------------------------------------------------
    const hdrH = 128;
    // White brand badge card (x: 84..234)
    g.fillStyle = '#ffffff';
    g.fillRect(leftX, 0, 154, hdrH);
    // Iconic orange-gold circular 1 Utama emblem
    const logoGrad = g.createRadialGradient(156, 36, 4, 156, 40, 28);
    logoGrad.addColorStop(0.0, '#fde047');
    logoGrad.addColorStop(0.55, '#f97316');
    logoGrad.addColorStop(1.0, '#dc2626');
    g.fillStyle = logoGrad;
    g.beginPath();
    g.arc(158, 42, 22, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.font = '900 28px Georgia, serif';
    g.fillText('1', 158, 44);
    // "Utama" wordmark + tagline
    g.fillStyle = '#ea580c';
    g.font = '900 28px "Segoe UI", Arial, sans-serif';
    g.fillText('Utama', 160, 84);
    g.fillStyle = '#64748b';
    g.font = 'italic 600 13px "Segoe UI", Arial, sans-serif';
    g.fillText("It's all in one", 160, 108);

    // Vibrant orange-amber header ribbon (x: 238..1024)
    const hdrGrad = g.createLinearGradient(238, 0, w, hdrH);
    hdrGrad.addColorStop(0.0, '#fb923c');
    hdrGrad.addColorStop(0.45, '#f97316');
    hdrGrad.addColorStop(1.0, '#ea580c');
    g.fillStyle = hdrGrad;
    g.fillRect(238, 0, w - 238, hdrH);

    // Subtle warm radial highlight across banner
    const hdrGlow = g.createRadialGradient(620, 48, 24, 620, 64, 380);
    hdrGlow.addColorStop(0.0, 'rgba(255, 245, 220, 0.26)');
    hdrGlow.addColorStop(1.0, 'rgba(255, 245, 220, 0.0)');
    g.fillStyle = hdrGlow;
    g.fillRect(238, 0, w - 238, hdrH);

    // UNCLIPPED CRISP WHITE HEADER TEXT: "1 UTAMA SHOPPING CENTRE" (generous margins!)
    g.fillStyle = 'rgba(120, 38, 4, 0.42)';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '800 48px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
    g.fillText('1 UTAMA SHOPPING CENTRE', 631, 66);
    g.fillStyle = '#ffffff';
    g.fillText('1 UTAMA SHOPPING CENTRE', 630, 64);

    // Subtle warm bottom accent bar under header
    g.fillStyle = '#fed7aa';
    g.fillRect(238, hdrH - 5, w - 238, 5);

    // ------------------------------------------------------------------------
    // 3. MIDDLE PHOTO COLLAGE ROW (y: 134..438)
    //    Tile A (x: 88..548): Photographic Overhead Asian Dining Bowls Spread
    //    Tile B (x: 554..774): Windlab Indoor Skydiver in Glass Wind Tunnel
    //    Tile C (x: 780..1020): FlowRider® Blue Sheet-Wave Surfer
    // ------------------------------------------------------------------------
    const row1Y = 134;
    const row1H = 304;

    // --- TILE A: GOURMET ASIAN DINING BOWLS OVERHEAD PHOTO ---
    g.save();
    g.beginPath();
    g.rect(88, row1Y, 460, row1H);
    g.clip();
    // Rich warm dark-walnut dining tabletop
    const tableGrad = g.createLinearGradient(88, row1Y, 548, row1Y + row1H);
    tableGrad.addColorStop(0.0, '#2a1b14');
    tableGrad.addColorStop(0.5, '#3b261c');
    tableGrad.addColorStop(1.0, '#1f140f');
    g.fillStyle = tableGrad;
    g.fillRect(88, row1Y, 460, row1H);
    // Wood table plank grain lines
    g.strokeStyle = 'rgba(18, 10, 6, 0.35)';
    g.lineWidth = 2;
    for (let py = row1Y + 28; py < row1Y + row1H; py += 38) {
      g.beginPath(); g.moveTo(88, py); g.lineTo(548, py); g.stroke();
    }

    // Helper: Paint a realistic overhead shaded ceramic food bowl!
    const drawFoodBowl = (cx, cy, r, rimCol, brothCol, garnishFn) => {
      // Soft table drop shadow
      g.fillStyle = 'rgba(0, 0, 0, 0.55)';
      g.beginPath(); g.arc(cx + 6, cy + 8, r + 4, 0, Math.PI * 2); g.fill();
      // Ceramic outer rim
      const rim = g.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.6, cx, cy, r);
      rim.addColorStop(0.0, '#f5f0e6');
      rim.addColorStop(0.75, rimCol);
      rim.addColorStop(1.0, '#1c1816');
      g.fillStyle = rim;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      // Rich broth / dish interior
      const inner = g.createRadialGradient(cx - r * 0.2, cy - r * 0.2, r * 0.1, cx, cy, r * 0.85);
      inner.addColorStop(0.0, brothCol[0]);
      inner.addColorStop(0.7, brothCol[1]);
      inner.addColorStop(1.0, brothCol[2]);
      g.fillStyle = inner;
      g.beginPath(); g.arc(cx, cy, r * 0.86, 0, Math.PI * 2); g.fill();
      if (garnishFn) garnishFn(cx, cy, r);
      // Specular ceramic rim glint
      g.strokeStyle = 'rgba(255, 250, 240, 0.45)';
      g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx, cy, r * 0.94, -Math.PI * 0.82, -Math.PI * 0.25); g.stroke();
    };

    // Bowl 1: Rich Spicy Laksa / Tonkotsu Ramen (center-left)
    drawFoodBowl(242, row1Y + 124, 62, '#3a3430', ['#e07a22', '#b94412', '#6b1d08'], (cx, cy, r) => {
      // Noodle swirl
      g.strokeStyle = '#f5d27b'; g.lineWidth = 4;
      for (let k = -18; k <= 18; k += 8) {
        g.beginPath(); g.arc(cx - 8, cy + k * 0.5, 24, 0.2, 2.4); g.stroke();
      }
      // Soft-boiled ajitama egg half
      g.fillStyle = '#fff9ed'; g.beginPath(); g.ellipse(cx + 18, cy - 14, 17, 13, 0.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f59e0b'; g.beginPath(); g.arc(cx + 18, cy - 14, 8.5, 0, Math.PI * 2); g.fill();
      // Roasted chashu slices
      g.fillStyle = '#7c321c'; g.beginPath(); g.ellipse(cx - 18, cy + 16, 18, 12, -0.4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#b45a3a'; g.beginPath(); g.ellipse(cx - 18, cy + 16, 13, 8, -0.4, 0, Math.PI * 2); g.fill();
      // Chopped green scallions
      g.fillStyle = '#4ade80';
      for (let s = 0; s < 14; s++) {
        g.beginPath(); g.arc(cx + Math.cos(s * 1.7) * 20, cy + Math.sin(s * 2.1) * 18, 3.2, 0, Math.PI * 2); g.fill();
      }
    });

    // Bowl 2: Golden Fried Rice / Donburi (center-right)
    drawFoodBowl(382, row1Y + 158, 66, '#d9cfc0', ['#f3c669', '#d4902c', '#8c5312'], (cx, cy) => {
      // Rice grain cluster & golden katsu / prawns
      for (let k = 0; k < 40; k++) {
        g.fillStyle = k % 3 === 0 ? '#fef3c7' : k % 3 === 1 ? '#f59e0b' : '#b45309';
        g.beginPath(); g.ellipse(cx + Math.cos(k * 2.3) * (8 + (k % 34)), cy + Math.sin(k * 1.9) * (8 + (k % 32)), 5, 3, k, 0, Math.PI * 2); g.fill();
      }
      // Vibrant red chili & green herb garnish
      g.fillStyle = '#ef4444'; g.beginPath(); g.arc(cx + 12, cy - 12, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#22c55e'; g.beginPath(); g.ellipse(cx - 12, cy - 8, 12, 6, 0.5, 0, Math.PI * 2); g.fill();
    });

    // Bowl 3: Bamboo Dim Sum Steamer Basket (upper-left)
    drawFoodBowl(146, row1Y + 76, 48, '#c69959', ['#e6c58b', '#c2924e', '#7e5522'], (cx, cy) => {
      for (const [dx, dy] of [[-14, -10], [15, -8], [0, 15]]) {
        g.fillStyle = '#f8f2e4'; g.beginPath(); g.arc(cx + dx, cy + dy, 13, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f97316'; g.beginPath(); g.arc(cx + dx, cy + dy, 4, 0, Math.PI * 2); g.fill();
      }
    });

    // Bowl 4: Vibrant Green Matcha / Edamame & Herb Salad Bowl (bottom-left)
    drawFoodBowl(158, row1Y + 224, 52, '#2d2b2a', ['#4d7c3f', '#2f5c28', '#173614'], (cx, cy) => {
      for (let k = 0; k < 18; k++) {
        g.fillStyle = k % 2 === 0 ? '#86efac' : '#22c55e';
        g.beginPath(); g.ellipse(cx + Math.cos(k * 1.5) * 24, cy + Math.sin(k * 1.9) * 22, 9, 5, k * 0.6, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#f87171'; g.beginPath(); g.arc(cx + 6, cy + 4, 7, 0, Math.PI * 2); g.fill();
    });

    // Bowl 5: Upper-center Curry / Soup Bowl
    drawFoodBowl(366, row1Y + 42, 46, '#ebe5da', ['#d97706', '#9a3412', '#5c1a06'], (cx, cy) => {
      g.fillStyle = '#fef08a'; g.beginPath(); g.arc(cx - 6, cy + 4, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4ade80'; g.beginPath(); g.arc(cx + 12, cy - 6, 7, 0, Math.PI * 2); g.fill();
    });

    // Bowl 6: Dark Cast-Iron Yakitori / Grilled Skewers Plate (right edge)
    drawFoodBowl(498, row1Y + 236, 56, '#272628', ['#423026', '#2a1c15', '#150e0a'], (cx, cy) => {
      for (let s = -1; s <= 1; s++) {
        g.strokeStyle = '#d4b27c'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx - 34, cy + s * 16 - 10); g.lineTo(cx + 34, cy + s * 16 + 10); g.stroke();
        for (let m = -18; m <= 18; m += 14) {
          g.fillStyle = '#92400e'; g.beginPath(); g.ellipse(cx + m, cy + s * 16 + m * 0.25, 8, 6, 0.3, 0, Math.PI * 2); g.fill();
        }
      }
    });

    // Bowl 7: Small dipping sauce dishes + chopsticks
    drawFoodBowl(266, row1Y + 266, 26, '#e5e0d6', ['#dc2626', '#991b1b', '#450a0a'], null);
    drawFoodBowl(484, row1Y + 84, 34, '#363330', ['#f8fafc', '#e2e8f0', '#94a3b8'], (cx, cy) => {
      g.fillStyle = '#f97316'; g.beginPath(); g.arc(cx, cy, 14, 0, Math.PI * 2); g.fill();
    });
    // Bamboo chopsticks resting across bottom-center
    g.strokeStyle = '#d6b278'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(298, row1Y + 296); g.lineTo(418, row1Y + 244); g.stroke();
    g.beginPath(); g.moveTo(306, row1Y + 302); g.lineTo(426, row1Y + 250); g.stroke();
    g.restore();

    // --- TILE B: WINDLAB INDOOR SKYDIVING PHOTO (x: 554..774) ---
    g.save();
    g.beginPath();
    g.rect(554, row1Y, 220, row1H);
    g.clip();
    // Luminous cylindrical glass wind-tunnel chamber
    const wlBg = g.createLinearGradient(554, row1Y, 774, row1Y + row1H);
    wlBg.addColorStop(0.0, '#cbd5e1');
    wlBg.addColorStop(0.35, '#f1f5f9');
    wlBg.addColorStop(0.65, '#bae6fd');
    wlBg.addColorStop(1.0, '#64748b');
    g.fillStyle = wlBg;
    g.fillRect(554, row1Y, 220, row1H);
    // Tunnel structural metallic rings & glass reflection curves
    g.strokeStyle = 'rgba(51, 65, 85, 0.45)';
    g.lineWidth = 4;
    g.beginPath(); g.ellipse(664, row1Y + 272, 108, 22, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(664, row1Y + 32, 108, 18, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    g.lineWidth = 10;
    g.beginPath(); g.moveTo(582, row1Y); g.lineTo(582, row1Y + row1H); g.stroke();
    // Dynamic head-down indoor skydiver in vibrant orange flight suit!
    const sx = 668, sy = row1Y + 148;
    // Legs raised in V-stance above
    g.strokeStyle = '#ea580c'; g.lineWidth = 22; g.lineCap = 'round';
    g.beginPath(); g.moveTo(sx - 6, sy - 10); g.lineTo(sx - 28, sy - 74); g.stroke();
    g.beginPath(); g.moveTo(sx + 8, sy - 10); g.lineTo(sx + 34, sy - 72); g.stroke();
    // Sneakers
    g.fillStyle = '#1e293b';
    g.beginPath(); g.ellipse(sx - 30, sy - 80, 12, 7, -0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(sx + 36, sy - 78, 12, 7, 0.3, 0, Math.PI * 2); g.fill();
    // Torso in bright orange Windlab jumpsuit with black side stripes
    const suitGrad = g.createLinearGradient(sx - 22, sy - 20, sx + 22, sy + 52);
    suitGrad.addColorStop(0.0, '#fb923c');
    suitGrad.addColorStop(0.5, '#ea580c');
    suitGrad.addColorStop(1.0, '#c2410c');
    g.fillStyle = suitGrad;
    drawRoundedRect(g, sx - 24, sy - 18, 48, 72, 18);
    g.fill();
    // Outstretched arms
    g.strokeStyle = '#f97316'; g.lineWidth = 16;
    g.beginPath(); g.moveTo(sx - 18, sy + 28); g.lineTo(sx - 68, sy + 58); g.stroke();
    g.beginPath(); g.moveTo(sx + 18, sy + 28); g.lineTo(sx + 66, sy + 52); g.stroke();
    // White full-face helmet + dark glossy visor
    g.fillStyle = '#f8fafc';
    g.beginPath(); g.arc(sx, sy + 68, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0f172a';
    g.beginPath(); g.ellipse(sx, sy + 72, 15, 10, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(186, 230, 253, 0.55)';
    g.beginPath(); g.ellipse(sx - 4, sy + 69, 6, 3, -0.2, 0, Math.PI * 2); g.fill();
    // Subtle dark tunnel framing bars
    g.strokeStyle = '#334155'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(558, row1Y + 224); g.lineTo(772, row1Y + 224); g.stroke();
    g.restore();

    // --- TILE C: FLOWRIDER® BLUE SHEET-WAVE SURFER PHOTO (x: 780..1020) ---
    g.save();
    g.beginPath();
    g.rect(780, row1Y, 240, row1H);
    g.clip();
    // Upper courtyard glass + FLOWRIDER banner backdrop
    const frSky = g.createLinearGradient(780, row1Y, 780, row1Y + 110);
    frSky.addColorStop(0.0, '#1e3a5f');
    frSky.addColorStop(0.6, '#2563eb');
    frSky.addColorStop(1.0, '#38bdf8');
    g.fillStyle = frSky;
    g.fillRect(780, row1Y, 240, 115);
    g.fillStyle = 'rgba(255, 255, 255, 0.90)';
    g.textAlign = 'center';
    g.font = 'italic 900 28px "Segoe UI", Arial, sans-serif';
    g.fillText('FLOWRIDER', 900, row1Y + 56);
    g.font = '700 13px Arial, sans-serif';
    g.fillStyle = '#bae6fd';
    g.fillText('1 UTAMA E • LG', 900, row1Y + 80);

    // Sweeping sunlit turquoise-blue standing wave sheet
    const waveGrad = g.createLinearGradient(780, row1Y + 95, 1020, row1Y + row1H);
    waveGrad.addColorStop(0.0, '#7dd3fc');
    waveGrad.addColorStop(0.35, '#0ea5e9');
    waveGrad.addColorStop(0.75, '#0284c7');
    waveGrad.addColorStop(1.0, '#0369a1');
    g.fillStyle = waveGrad;
    g.fillRect(780, row1Y + 95, 240, row1H - 95);

    // Dynamic whitewater foam plumes & rushing wave streaks
    g.fillStyle = 'rgba(255, 255, 255, 0.65)';
    for (let k = 0; k < 12; k++) {
      g.beginPath();
      g.ellipse(800 + k * 20, row1Y + 115 + Math.sin(k * 0.9) * 14, 24, 9, -0.25, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = 'rgba(224, 242, 254, 0.55)';
    g.lineWidth = 4;
    for (let k = 0; k < 8; k++) {
      g.beginPath();
      g.moveTo(784 + k * 32, row1Y + 304);
      g.quadraticCurveTo(816 + k * 28, row1Y + 210, 840 + k * 26, row1Y + 125);
      g.stroke();
    }
    // Action surfer carving the wave on a bright yellow/white flowboard!
    const bx = 908, by = row1Y + 218;
    // Flowboard + whitewater spray fan
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath(); g.ellipse(bx - 18, by + 12, 44, 14, -0.35, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#facc15';
    g.beginPath(); g.ellipse(bx, by + 6, 36, 10, -0.28, 0, Math.PI * 2); g.fill();
    // Surfer body crouching dynamically
    g.strokeStyle = '#0f172a'; g.lineWidth = 14; g.lineCap = 'round';
    g.beginPath(); g.moveTo(bx - 12, by); g.lineTo(bx - 6, by - 32); g.lineTo(bx + 14, by - 4); g.stroke();
    g.fillStyle = '#1e293b';
    drawRoundedRect(g, bx - 16, by - 66, 28, 38, 10);
    g.fill();
    // Outstretched balance arms
    g.strokeStyle = '#d49a6a'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(bx - 12, by - 56); g.lineTo(bx - 44, by - 40); g.stroke();
    g.beginPath(); g.moveTo(bx + 12, by - 56); g.lineTo(bx + 44, by - 64); g.stroke();
    // Head & hair
    g.fillStyle = '#d49a6a'; g.beginPath(); g.arc(bx - 2, by - 78, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#18181b'; g.beginPath(); g.arc(bx - 2, by - 82, 13, Math.PI, Math.PI * 2); g.fill();
    g.restore();

    // ------------------------------------------------------------------------
    // 4. BOTTOM PHOTO COLLAGE ROW (y: 444..764)
    //    Tile D (x: 88..672): Sunlit Luxury Mall Shoppers Lifestyle Photo
    //    Tile E (x: 678..1020): Warm Golden Architectural Bowling / Nightlife Vista
    // ------------------------------------------------------------------------
    const row2Y = 444;
    const row2H = 320;

    // --- TILE D: HAPPY SUNLIT MALL SHOPPERS LIFESTYLE PHOTO ---
    g.save();
    g.beginPath();
    g.rect(88, row2Y, 584, row2H);
    g.clip();
    // Warm sunlit boutique mall atrium background
    const mallBg = g.createLinearGradient(88, row2Y, 672, row2Y + row2H);
    mallBg.addColorStop(0.0, '#f5ebe0');
    mallBg.addColorStop(0.45, '#ead8c5');
    mallBg.addColorStop(0.75, '#f2e6d8');
    mallBg.addColorStop(1.0, '#d8c5b0');
    g.fillStyle = mallBg;
    g.fillRect(88, row2Y, 584, row2H);
    // Soft background sunlit boutique glass arches & warm bokeh
    g.fillStyle = 'rgba(255, 250, 240, 0.55)';
    for (let i = 0; i < 4; i++) {
      g.fillRect(108 + i * 140, row2Y + 18, 96, 185);
    }
    g.fillStyle = 'rgba(251, 191, 36, 0.16)';
    for (let b = 0; b < 10; b++) {
      g.beginPath(); g.arc(140 + b * 56, row2Y + 42 + (b % 3) * 26, 24 + (b % 2) * 14, 0, Math.PI * 2); g.fill();
    }
    // Glossy cream atrium floor horizon
    g.fillStyle = '#e5d8c8';
    g.fillRect(88, row2Y + 230, 584, 90);

    // Helper: Paint softly shaded editorial shoppers with stylish outfits & shopping bags
    const drawEditorialShopper = (px, py, scale, outfitTop, outfitBot, bagCol, hairCol) => {
      g.save();
      g.translate(px, py);
      g.scale(scale, scale);
      // Soft floor shadow
      g.fillStyle = 'rgba(92, 72, 54, 0.28)';
      g.beginPath(); g.ellipse(0, 128, 32, 9, 0, 0, Math.PI * 2); g.fill();
      // Legs
      g.strokeStyle = '#ddb494'; g.lineWidth = 11; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-10, 52); g.lineTo(-16, 122); g.stroke();
      g.beginPath(); g.moveTo(10, 52); g.lineTo(18, 118); g.stroke();
      // Skirt / trousers
      g.fillStyle = outfitBot;
      g.beginPath(); g.moveTo(-22, 8); g.lineTo(22, 8); g.lineTo(30, 74); g.lineTo(-28, 74); g.closePath(); g.fill();
      // Chic blouse / jacket
      g.fillStyle = outfitTop;
      drawRoundedRect(g, -22, -48, 44, 62, 14);
      g.fill();
      // Arms + colorful shopping bag
      g.strokeStyle = '#ddb494'; g.lineWidth = 9;
      g.beginPath(); g.moveTo(-20, -34); g.lineTo(-34, 10); g.stroke();
      g.beginPath(); g.moveTo(20, -34); g.lineTo(36, 12); g.stroke();
      // Shopping bag with handle
      g.strokeStyle = '#78350f'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(36, 14, 9, Math.PI, Math.PI * 2); g.stroke();
      g.fillStyle = bagCol;
      g.fillRect(22, 16, 28, 34);
      g.fillStyle = 'rgba(255,255,255,0.35)';
      g.fillRect(25, 22, 22, 6);
      // Hair back & sculpted head
      g.fillStyle = hairCol;
      g.beginPath(); g.ellipse(0, -70, 19, 25, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e5bc9c';
      g.beginPath(); g.ellipse(0, -72, 14, 17, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = hairCol;
      g.beginPath(); g.arc(0, -78, 15, Math.PI, Math.PI * 2); g.fill();
      g.restore();
    };

    drawEditorialShopper(230, row2Y + 178, 1.02, '#e11d48', '#1e293b', '#f97316', '#291c16');
    drawEditorialShopper(368, row2Y + 172, 1.08, '#ffffff', '#b45309', '#f472b6', '#3b2418');
    drawEditorialShopper(510, row2Y + 176, 1.04, '#fde68a', '#334155', '#fb923c', '#1c1917');
    g.restore();

    // --- TILE E: WARM GOLDEN ARCHITECTURAL BOWLING / ENTERTAINMENT VISTA ---
    g.save();
    g.beginPath();
    g.rect(678, row2Y, 342, row2H);
    g.clip();
    const goldBg = g.createLinearGradient(678, row2Y, 678, row2Y + row2H);
    goldBg.addColorStop(0.0, '#1c120a');
    goldBg.addColorStop(0.45, '#3b200c');
    goldBg.addColorStop(0.75, '#78350f');
    goldBg.addColorStop(1.0, '#451a03');
    g.fillStyle = goldBg;
    g.fillRect(678, row2Y, 342, row2H);

    // Dramatic warm glowing amber perspective arches & golden timber lanes
    const vx = 849, vy = row2Y + 178;
    const glow = g.createRadialGradient(vx, vy, 12, vx, vy, 185);
    glow.addColorStop(0.0, '#fef08a');
    glow.addColorStop(0.38, '#f59e0b');
    glow.addColorStop(0.75, 'rgba(180, 83, 9, 0.35)');
    glow.addColorStop(1.0, 'rgba(28, 18, 10, 0.0)');
    g.fillStyle = glow;
    g.fillRect(678, row2Y, 342, row2H);

    // Perspective bowling / promenade golden lane strips converging to horizon
    for (let i = -5; i <= 5; i++) {
      g.strokeStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.72)' : 'rgba(245, 158, 11, 0.45)';
      g.lineWidth = i % 2 === 0 ? 4 : 2.5;
      g.beginPath();
      g.moveTo(vx + i * 10, vy + 12);
      g.lineTo(vx + i * 54, row2Y + row2H);
      g.stroke();
    }
    // Overhead illuminated concentric warm architectural ceiling ribs
    for (let r = 0; r < 5; r++) {
      g.strokeStyle = `rgba(253, 224, 71, ${(0.22 + r * 0.12).toFixed(2)})`;
      g.lineWidth = 4;
      g.beginPath();
      g.arc(vx, vy + 18, 48 + r * 36, Math.PI * 1.12, Math.PI * 1.88);
      g.stroke();
    }
    g.restore();

    // Crisp white collage photo grid divider borders
    g.fillStyle = '#ffffff';
    g.fillRect(leftX - 2, 0, 6, h);
    g.fillRect(leftX, row1Y - 6, w - leftX, 6);
    g.fillRect(leftX, row2Y - 6, w - leftX, 6);
    g.fillRect(548, row1Y, 6, row1H);
    g.fillRect(774, row1Y, 6, row1H);
    g.fillRect(672, row2Y, 6, row2H);
  });
}

function makeHangingDirectionalSignTexture(THREE) {
  return createHiResTex(THREE, 512, 192, (g, w, h) => {
    // Sleek matte-white mall overhead directional sign box
    g.fillStyle = '#d4d8de';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#f6f7f8';
    g.fillRect(6, 6, w - 12, h - 12);

    // Subtle top/bottom recessed trim shadow
    g.fillStyle = 'rgba(0, 0, 0, 0.08)';
    g.fillRect(6, 6, w - 12, 5);
    g.fillRect(6, h - 11, w - 12, 5);

    // Bold dark-charcoal LEFT ARROW (←) on the left (matching real photo!)
    const ink = '#1e2024';
    g.fillStyle = ink;
    g.beginPath();
    g.moveTo(46, h * 0.50);
    g.lineTo(106, h * 0.24);
    g.lineTo(106, h * 0.39);
    g.lineTo(162, h * 0.39);
    g.lineTo(162, h * 0.61);
    g.lineTo(106, h * 0.61);
    g.lineTo(106, h * 0.76);
    g.closePath();
    g.fill();

    // Right-half mall destination badges & wayfinding icons
    // Row 1: Golden circular "1 Utama" / MRT & Shopping badges
    const badgeY = h * 0.36;
    g.fillStyle = '#eab308';
    g.beginPath(); g.arc(246, badgeY, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#18181b';
    g.font = '800 18px Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('1U', 246, badgeY + 1);

    g.fillStyle = '#ea580c';
    g.beginPath(); g.arc(366, badgeY, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 20px Georgia, serif';
    g.fillText('1', 366, badgeY + 1);

    // Slim directional bar between icons
    g.fillStyle = '#475569';
    g.fillRect(278, badgeY - 3, 56, 6);
    g.fillStyle = '#334155';
    g.fillRect(400, badgeY - 12, 68, 24);
    g.fillStyle = '#ffffff';
    g.font = '700 13px Arial, sans-serif';
    g.fillText('1UE • GF', 434, badgeY + 1);

    // Row 2: Crisp wayfinding destination labels + restroom/lift pictograms
    const row2Y = h * 0.72;
    g.fillStyle = '#334155';
    g.font = '700 18px "Segoe UI", Arial, sans-serif';
    g.textAlign = 'left';
    g.fillText('Old Wing  •  New Wing', 206, row2Y);

    // Small dark pictogram squares on far right
    for (let i = 0; i < 3; i++) {
      drawRoundedRect(g, 408 + i * 28, row2Y - 11, 22, 22, 4);
      g.fillStyle = i === 0 ? '#0284c7' : '#334155';
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = '800 12px Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText(i === 0 ? 'WC' : i === 1 ? '⇅' : 'P', 419 + i * 28, row2Y + 1);
    }
  });
}

function makeWetFloorSignTexture(THREE) {
  return createHiResTex(THREE, 256, 384, (g, w, h) => {
    // Bright canary-yellow polypropylene A-frame body
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, '#fde047');
    bg.addColorStop(0.55, '#facc15');
    bg.addColorStop(1.0, '#eab308');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // Molded dark carry handle cutout near top
    drawRoundedRect(g, w * 0.32, 18, w * 0.36, 22, 10);
    g.fillStyle = '#3f3f46';
    g.fill();

    // Bold black CAUTION header
    g.fillStyle = '#111317';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 34px "Segoe UI", Arial, sans-serif';
    g.fillText('CAUTION', w * 0.5, 86);

    // Bold black equilateral warning triangle with slipping-person pictogram
    g.strokeStyle = '#111317';
    g.lineWidth = 11;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(w * 0.5, 122);
    g.lineTo(w * 0.84, 266);
    g.lineTo(w * 0.16, 266);
    g.closePath();
    g.stroke();

    // Stylized slipping person inside triangle
    g.fillStyle = '#111317';
    g.beginPath(); g.arc(w * 0.53, 174, 11, 0, Math.PI * 2); g.fill();
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(w * 0.50, 188); g.lineTo(w * 0.44, 224); // Torso leaning back
    g.moveTo(w * 0.44, 224); g.lineTo(w * 0.64, 246); // Extended slipping leg
    g.moveTo(w * 0.44, 224); g.lineTo(w * 0.34, 250); // Bent rear leg
    g.moveTo(w * 0.48, 198); g.lineTo(w * 0.66, 196); // Outstretched arm
    g.moveTo(w * 0.48, 198); g.lineTo(w * 0.32, 214); // Rear balance arm
    g.stroke();

    // Bold bilingual Malaysian footer: WET FLOOR / LANTAI LICIN
    g.font = '900 28px "Segoe UI", Arial, sans-serif';
    g.fillText('WET FLOOR', w * 0.5, 310);
    g.font = '800 21px "Segoe UI", Arial, sans-serif';
    g.fillText('LANTAI LICIN', w * 0.5, 344);
  });
}

function makeLinearAoTexture(THREE) {
  return createHiResTex(THREE, 64, 256, (g, w, h) => {
    // Smooth dark-to-transparent linear edge AO strip (u=0 dark wall base -> u=1 transparent floor)
    const grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0.0, 'rgba(8, 10, 14, 0.68)');
    grad.addColorStop(0.28, 'rgba(8, 10, 14, 0.34)');
    grad.addColorStop(0.68, 'rgba(8, 10, 14, 0.08)');
    grad.addColorStop(1.0, 'rgba(8, 10, 14, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { srgb: false });
}

function makeRadialAoTexture(THREE) {
  return createHiResTex(THREE, 128, 128, (g, w, h) => {
    const grad = g.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.5);
    grad.addColorStop(0.0, 'rgba(10, 12, 16, 0.62)');
    grad.addColorStop(0.50, 'rgba(10, 12, 16, 0.28)');
    grad.addColorStop(0.82, 'rgba(10, 12, 16, 0.07)');
    grad.addColorStop(1.0, 'rgba(10, 12, 16, 0.0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { srgb: false });
}

// ============================================================================
// MAIN BUILD ENTRYPOINT
// ============================================================================

export function build(ctx) {
  const { THREE, group, FLOORS } = ctx;
  const yGF = FLOORS && FLOORS[1] ? FLOORS[1].y : 6.0;

  // Root group aligned precisely to locked POV-03 camera (-158, yGF, 2.5), yaw 1.4464
  // Local -Z looks straight down the MRT Pintu B skywalk link portal!
  const portal = new THREE.Group();
  portal.name = 'POV03_MRT_PintuB_Hero';
  portal.position.set(-158.0, yGF, 2.5);
  portal.rotation.set(0, 1.4464, 0);
  group.add(portal);

  // Corridor reference coordinates (camera stands slightly left of corridor center CX=+0.36, matching real photo!)
  const CX = 0.36;
  const X_FG_L = -2.43; // Foreground left wall inner face
  const X_FG_R = 3.16;  // Foreground right wall inner face
  const X_BR_L = -2.06; // Bridge left inner wall / pier rear edge
  const X_BR_R = 2.79;  // Bridge right inner wall / daylight window bay plane

  const Z_FG_START = 1.60;
  const Z_PIER_FRONT = -4.35;
  const Z_EXP1 = -4.85;       // Granite -> warm cream bridge tile expansion joint
  const Z_PIER_BACK = -6.55;  // Rear edge of angled steel-blue piers
  const Z_BRIDGE_END = -8.65; // Bridge -> 1UE lobby expansion joint #2
  const Z_MURAL = -10.85;     // Single unclipped welcome collage mural wall (world x ~ -168.8, >6m East of FlowRider void!)

  const Y_BULKHEAD_BOT = 3.74;
  const Y_FG_CEIL = 4.56;
  const Y_LOBBY_CEIL = 3.78;

  // Helper to place static meshes cleanly (NEVER uses Object.assign on position/rotation!)
  const addMesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // ==========================================================================
  // SHARED CALIBRATED PBR MATERIALS
  // ==========================================================================
  const graniteTex = makeCharcoalGraniteTexture(THREE);
  const creamTileTex = makeWarmCreamBridgeTileTexture(THREE);
  const tactileTex = makeYellowTactileTexture(THREE);
  const frostedMintTex = makeFrostedMintGlassTexture(THREE);
  const smokyGlassTex = makeDarkSmokyGlassTexture(THREE);
  const brushedAlumTex = makeBrushedAluminumPanelTexture(THREE);
  const ribbedBulkheadTex = makeRibbedAluminumBulkheadTexture(THREE);
  const pintuBFasciaTex = makePintuBFasciaTexture(THREE);
  const steelBluePierTex = makeSteelBluePierTexture(THREE);
  const slattedSoffitTex = makeFineSlattedSoffitTexture(THREE);
  const daylightWinTex = makeDaylightWindowBackdropTexture(THREE);
  const adventureWallTex = makeFarLeftAdventureWallTexture(THREE);
  const welcomeCollageTex = makeWelcomeCollageTexture(THREE);
  const hangingSignTex = makeHangingDirectionalSignTexture(THREE);
  const wetFloorTex = makeWetFloorSignTexture(THREE);
  const linearAoTex = makeLinearAoTexture(THREE);
  const radialAoTex = makeRadialAoTexture(THREE);

  const graniteFloorMat = new THREE.MeshStandardMaterial({
    map: graniteTex,
    roughness: 0.18,
    metalness: 0.12,
    envMapIntensity: 1.15
  });
  const creamFloorMat = new THREE.MeshStandardMaterial({
    map: creamTileTex,
    roughness: 0.24,
    metalness: 0.06,
    envMapIntensity: 0.95
  });
  const tactileMat = new THREE.MeshStandardMaterial({
    map: tactileTex,
    roughness: 0.56,
    metalness: 0.04
  });
  const frostedMintMat = new THREE.MeshStandardMaterial({
    map: frostedMintTex,
    emissive: '#e6f5f0',
    emissiveMap: frostedMintTex,
    emissiveIntensity: 0.30,
    roughness: 0.14,
    metalness: 0.08,
    envMapIntensity: 0.95
  });
  const matteCharcoalBandMat = new THREE.MeshStandardMaterial({
    color: '#222428',
    roughness: 0.44,
    metalness: 0.20
  });
  const smokyGlassMat = new THREE.MeshStandardMaterial({
    map: smokyGlassTex,
    roughness: 0.16,
    metalness: 0.34,
    envMapIntensity: 1.05
  });
  const darkPlinthMat = new THREE.MeshStandardMaterial({
    color: '#393736',
    roughness: 0.40,
    metalness: 0.24
  });
  const darkRevealMat = new THREE.MeshStandardMaterial({
    color: '#191b1f',
    roughness: 0.46,
    metalness: 0.35
  });
  const brushedAlumMat = new THREE.MeshStandardMaterial({
    map: brushedAlumTex,
    roughness: 0.28,
    metalness: 0.76,
    envMapIntensity: 1.05
  });
  const ribbedBulkheadMat = new THREE.MeshStandardMaterial({
    map: ribbedBulkheadTex,
    roughness: 0.26,
    metalness: 0.78,
    envMapIntensity: 1.10
  });
  const pintuBFasciaMat = new THREE.MeshStandardMaterial({
    map: pintuBFasciaTex,
    emissive: '#ffffff',
    emissiveMap: pintuBFasciaTex,
    emissiveIntensity: 0.34,
    roughness: 0.28,
    metalness: 0.06
  });
  const steelBluePierMat = new THREE.MeshStandardMaterial({
    map: steelBluePierTex,
    roughness: 0.28,
    metalness: 0.48,
    envMapIntensity: 1.05
  });
  const stainlessMat = new THREE.MeshStandardMaterial({
    color: '#d2d8e0',
    roughness: 0.18,
    metalness: 0.88,
    envMapIntensity: 1.18
  });
  const satinSilverTrimMat = new THREE.MeshStandardMaterial({
    color: '#adb5bf',
    roughness: 0.26,
    metalness: 0.82
  });
  const bridgeCurbMat = new THREE.MeshStandardMaterial({
    color: '#9c968c',
    roughness: 0.72,
    metalness: 0.04
  });
  const slattedSoffitMat = new THREE.MeshStandardMaterial({
    map: slattedSoffitTex,
    roughness: 0.28,
    metalness: 0.72,
    envMapIntensity: 1.05
  });
  const whitePlasterMat = new THREE.MeshStandardMaterial({
    color: '#f2f0ec',
    emissive: '#fffaf2',
    emissiveIntensity: 0.14,
    roughness: 0.46,
    metalness: 0.02
  });
  const fgCeilMat = new THREE.MeshStandardMaterial({
    color: '#d5d9df',
    roughness: 0.56,
    metalness: 0.06
  });
  const blackMullionMat = new THREE.MeshStandardMaterial({
    color: '#17191d',
    roughness: 0.32,
    metalness: 0.65
  });
  const daylightBackdropMat = new THREE.MeshStandardMaterial({
    map: daylightWinTex,
    emissive: '#f4faff',
    emissiveMap: daylightWinTex,
    emissiveIntensity: 1.24,
    roughness: 0.35,
    metalness: 0.0
  });
  const clearWindowGlassMat = new THREE.MeshStandardMaterial({
    color: '#e6f4ff',
    roughness: 0.06,
    metalness: 0.22,
    transparent: true,
    opacity: 0.14,
    depthWrite: false
  });
  const adventureWallMat = new THREE.MeshStandardMaterial({
    map: adventureWallTex,
    roughness: 0.44,
    metalness: 0.06
  });
  const welcomeCollageMat = new THREE.MeshStandardMaterial({
    map: welcomeCollageTex,
    emissive: '#ffffff',
    emissiveMap: welcomeCollageTex,
    emissiveIntensity: 0.26,
    roughness: 0.34,
    metalness: 0.04
  });
  const hangingSignFaceMat = new THREE.MeshStandardMaterial({
    map: hangingSignTex,
    emissive: '#ffffff',
    emissiveMap: hangingSignTex,
    emissiveIntensity: 0.24,
    roughness: 0.30,
    metalness: 0.05
  });
  const wetFloorFaceMat = new THREE.MeshStandardMaterial({
    map: wetFloorTex,
    roughness: 0.36,
    metalness: 0.05
  });
  const wetFloorSideMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.38,
    metalness: 0.05
  });
  const ledTrofferMat = new THREE.MeshStandardMaterial({
    color: '#fffef8',
    emissive: '#fff7e6',
    emissiveIntensity: 1.48,
    roughness: 0.20,
    metalness: 0.0
  });
  const cctvBodyMat = new THREE.MeshStandardMaterial({
    color: '#e5e2da',
    roughness: 0.36,
    metalness: 0.14
  });
  const cctvLensMat = new THREE.MeshStandardMaterial({
    color: '#0c1018',
    roughness: 0.08,
    metalness: 0.65
  });
  const cctvIrLedMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#ff2222',
    emissiveIntensity: 1.4,
    roughness: 0.2
  });

  // ==========================================================================
  // 1. GLOSSY CHARCOAL-GRANITE FOREGROUND -> EXPANSION STRIPS -> WARM CREAM
  //    BRIDGE TILES + CONTINUOUS TEXTURED YELLOW TACTILE GUIDE STRIP
  //    Floors sit at local y=+0.012 (strictly below GF Reflector at y=+0.022!)
  //    so they receive REAL-TIME anisotropic planar floor reflections!
  // ==========================================================================
  {
    const floorW = X_FG_R - X_FG_L + 0.30; // 5.80m full width under walls

    // Glossy charcoal-granite foreground floor (z = +1.60 .. -4.85)
    const fgLen = Z_FG_START - Z_EXP1;
    addMesh(
      portal,
      new THREE.PlaneGeometry(floorW, fgLen),
      graniteFloorMat,
      CX, 0.012, (Z_FG_START + Z_EXP1) * 0.5,
      -Math.PI / 2
    );

    // Warm cream/beige bridge & 1UE lobby floor (z = -4.85 .. -11.90)
    const brEnd = Z_MURAL - 0.20;
    const brLen = Z_EXP1 - brEnd;
    addMesh(
      portal,
      new THREE.PlaneGeometry(floorW, brLen),
      creamFloorMat,
      CX, 0.012, (Z_EXP1 + brEnd) * 0.5,
      -Math.PI / 2
    );

    // Architectural stainless-steel floor expansion joint strips (#1 granite->cream, #2 bridge->1UE lobby)
    const expPlateGeo = new THREE.BoxGeometry(5.64, 0.008, 0.072);
    const expGasketGeo = new THREE.BoxGeometry(5.64, 0.007, 0.015);
    for (const ez of [Z_EXP1, Z_BRIDGE_END]) {
      addMesh(portal, expPlateGeo, satinSilverTrimMat, CX, 0.025, ez);
      addMesh(portal, expGasketGeo, darkRevealMat, CX, 0.0245, ez - 0.044);
      addMesh(portal, expGasketGeo, darkRevealMat, CX, 0.0245, ez + 0.044);
    }

    // Continuous textured bold yellow tactile guide strip (proud at y=+0.026 so matte-satin ribs never mirror-wash!)
    const tactileLen = Z_FG_START - (Z_MURAL + 0.14);
    addMesh(
      portal,
      new THREE.BoxGeometry(0.34, 0.008, tactileLen),
      tactileMat,
      -0.52, 0.026, (Z_FG_START + Z_MURAL + 0.14) * 0.5
    );
  }

  // ==========================================================================
  // 2. BAY 1 FOREGROUND LEFT & RIGHT WALLS (NO FOREGROUND RAILINGS!)
  //    Backlit frosted mint-white glass panels alternating with wide matte
  //    dark-charcoal bands, brushed-aluminum upper panels & dark plinth.
  // ==========================================================================
  {
    const fgDepth = Z_FG_START - Z_PIER_FRONT; // 5.95m
    const fgMidZ = (Z_FG_START + Z_PIER_FRONT) * 0.5;
    const plinthH = 0.24;
    const midY0 = plinthH;
    const midY1 = 2.76;
    const midH = midY1 - midY0;
    const revY0 = midY1;
    const revY1 = 2.83;
    const upH = Y_FG_CEIL - revY1;

    // Helper: add vertical cladding panel along left (-1) or right (+1) wall
    const addWallPanel = (side, zStart, zEnd, yBot, yTop, mat, inset = 0.0) => {
      const len = Math.abs(zStart - zEnd);
      const h = yTop - yBot;
      const wallX = side < 0 ? X_FG_L - 0.06 - inset : X_FG_R + 0.06 + inset;
      addMesh(portal, new THREE.BoxGeometry(0.12, h, len), mat, wallX, (yBot + yTop) * 0.5, (zStart + zEnd) * 0.5);
    };

    // Helper: add crisp thin vertical recessed gasket divider between panels
    const addGasketSeam = (side, zPos, yBot, yTop) => {
      const gx = side < 0 ? X_FG_L - 0.005 : X_FG_R + 0.005;
      addMesh(portal, new THREE.BoxGeometry(0.036, yTop - yBot, 0.032), darkRevealMat, gx, (yBot + yTop) * 0.5, zPos);
    };

    // --- LEFT FOREGROUND WALL (alternating backlit frosted mint-white glass + wide dark-charcoal band) ---
    // Solid outer light-seal backing behind wall
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, 0, Y_FG_CEIL, darkRevealMat, 0.10);
    // Dark base plinth + floor shadow reveal + brushed top skirting cap
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, 0.03, plinthH, darkPlinthMat, -0.025);
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, 0.0, 0.035, darkRevealMat, -0.01);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.016, fgDepth), satinSilverTrimMat, X_FG_L + 0.012, plinthH + 0.004, fgMidZ);

    // Middle architectural glass & charcoal bands (z = +1.60 .. -4.35)
    addWallPanel(-1, 1.60, -0.70, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(-1, -0.74, -1.42, midY0, midY1, matteCharcoalBandMat, 0.008); // Iconic wide matte charcoal vertical band!
    addWallPanel(-1, -1.46, -3.38, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(-1, -3.42, Z_PIER_FRONT, midY0, midY1, frostedMintMat, 0.0);
    addGasketSeam(-1, -0.72, midY0, midY1);
    addGasketSeam(-1, -1.44, midY0, midY1);
    addGasketSeam(-1, -3.40, midY0, midY1);
    // Crisp brushed-aluminum corner trim meeting left steel-blue pier
    addMesh(portal, new THREE.BoxGeometry(0.06, Y_FG_CEIL, 0.055), satinSilverTrimMat, X_FG_L + 0.015, Y_FG_CEIL * 0.5, Z_PIER_FRONT + 0.025);

    // Horizontal dark anodized reveal channel + upper brushed-aluminum cladding panels
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, revY0, revY1, darkRevealMat, 0.012);
    addWallPanel(-1, Z_FG_START, Z_PIER_FRONT, revY1, Y_FG_CEIL, brushedAlumMat, -0.006);

    // --- RIGHT FOREGROUND WALL (backlit frosted mint-white glass + wide dark smoky-charcoal panel + mint return) ---
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, 0, Y_FG_CEIL, darkRevealMat, 0.10);
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, 0.03, plinthH, darkPlinthMat, -0.025);
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, 0.0, 0.035, darkRevealMat, -0.01);
    addMesh(portal, new THREE.BoxGeometry(0.045, 0.016, fgDepth), satinSilverTrimMat, X_FG_R - 0.012, plinthH + 0.004, fgMidZ);

    addWallPanel(1, 1.60, -1.78, midY0, midY1, frostedMintMat, 0.0);
    addWallPanel(1, -1.82, -3.94, midY0, midY1, smokyGlassMat, 0.008); // Sleek dark reflective panel matching real photo right side!
    addWallPanel(1, -3.98, Z_PIER_FRONT, midY0, midY1, frostedMintMat, 0.0);
    addGasketSeam(1, -1.80, midY0, midY1);
    addGasketSeam(1, -3.96, midY0, midY1);
    addMesh(portal, new THREE.BoxGeometry(0.06, Y_FG_CEIL, 0.055), satinSilverTrimMat, X_FG_R - 0.015, Y_FG_CEIL * 0.5, Z_PIER_FRONT + 0.025);

    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, revY0, revY1, darkRevealMat, 0.012);
    addWallPanel(1, Z_FG_START, Z_PIER_FRONT, revY1, Y_FG_CEIL, brushedAlumMat, -0.006);

    // Foreground hall ceiling sealing top cleanly
    addMesh(
      portal,
      new THREE.PlaneGeometry(X_FG_R - X_FG_L + 0.4, fgDepth),
      fgCeilMat,
      CX, Y_FG_CEIL, fgMidZ,
      Math.PI / 2
    );
  }

  // ==========================================================================
  // 3. BAY 2 — RIBBED SILVER-ALUMINUM UPPER BULKHEAD, FLUSH '↑ Pintu B | 1 Utama'
  //    FASCIA, TOP-LEFT CCTV CAMERA & SATIN STEEL-BLUE ANGLED STRUCTURAL PIERS
  // ==========================================================================
  {
    const bulkW = X_FG_R - X_FG_L + 0.16;
    const bulkH = Y_FG_CEIL - Y_BULKHEAD_BOT; // 0.82m tall (y = 3.74 .. 4.56)

    // Ribbed silver-aluminum vertical-fluted upper bulkhead spanning portal header
    addMesh(
      portal,
      new THREE.BoxGeometry(bulkW, bulkH, 0.18),
      [satinSilverTrimMat, satinSilverTrimMat, fgCeilMat, darkRevealMat, ribbedBulkheadMat, ribbedBulkheadMat],
      CX, Y_BULKHEAD_BOT + bulkH * 0.5, Z_PIER_FRONT - 0.09
    );

    // Recessed dark shadow-reveal fascia lip along bottom edge of ribbed bulkhead + slim stainless conduit
    addMesh(portal, new THREE.BoxGeometry(bulkW, 0.032, 0.06), darkRevealMat, CX, Y_BULKHEAD_BOT - 0.008, Z_PIER_FRONT - 0.02);
    addMesh(portal, new THREE.CylinderGeometry(0.014, 0.014, 1.45, 8), satinSilverTrimMat, -1.72, Y_BULKHEAD_BOT + 0.032, Z_PIER_FRONT + 0.022, 0, 0, Math.PI / 2);

    // Flush-mounted black-on-white "↑ Pintu B | 1 Utama" MRT wayfinding fascia sign
    const signW = 2.74;
    const signH = 0.48;
    addMesh(
      portal,
      new THREE.BoxGeometry(signW, signH, 0.055),
      [darkRevealMat, darkRevealMat, darkRevealMat, darkRevealMat, pintuBFasciaMat, darkRevealMat],
      0.62, 4.07, Z_PIER_FRONT + 0.028
    );

    // Top-left security CCTV camera mounted to ribbed silver bulkhead (matches photo sx ~ 29%, sy ~ 91%!)
    {
      const cctv = new THREE.Group();
      cctv.position.set(-1.94, 3.96, Z_PIER_FRONT + 0.01);
      portal.add(cctv);

      // Wall base flange & angled silver arm bracket
      addMesh(cctv, new THREE.BoxGeometry(0.09, 0.11, 0.022), satinSilverTrimMat, 0, 0, 0.01);
      addMesh(cctv, new THREE.CylinderGeometry(0.014, 0.014, 0.15, 8), satinSilverTrimMat, 0.02, -0.02, 0.08, Math.PI * 0.44, 0, -0.25);
      addMesh(cctv, new THREE.SphereGeometry(0.024, 8, 8), darkRevealMat, 0.04, -0.035, 0.145);

      // Camera housing aimed down-right toward pedestrians entering from the bridge
      const camHead = new THREE.Group();
      camHead.position.set(0.04, -0.035, 0.155);
      camHead.rotation.set(-0.24, -0.38, 0.06);
      cctv.add(camHead);
      addMesh(camHead, new THREE.BoxGeometry(0.11, 0.092, 0.24), cctvBodyMat, 0, 0, 0.04);
      // Protective overhanging sun-hood visor
      addMesh(camHead, new THREE.BoxGeometry(0.122, 0.016, 0.285), cctvBodyMat, 0, 0.052, 0.06);
      // Dark recessed front bezel + glossy glass lens + subtle red status LED
      addMesh(camHead, new THREE.BoxGeometry(0.094, 0.076, 0.02), darkRevealMat, 0, -0.002, 0.158);
      addMesh(camHead, new THREE.CylinderGeometry(0.028, 0.028, 0.026, 12), cctvLensMat, 0, -0.002, 0.168, Math.PI / 2);
      addMesh(camHead, new THREE.SphereGeometry(0.007, 6, 6), cctvIrLedMat, 0.032, 0.022, 0.169);
    }

    // Satin Metallic Steel-Blue Angled Structural Portal Piers (Left & Right, z = -4.35 .. -6.55)
    // Extruded solid trapezoidal cheek walls tapering cleanly inward — ZERO chunky white plinths!
    const buildAngledPier = (side) => {
      const s = new THREE.Shape();
      // Shape in (x, y_shape) -> after rotation.x = +Math.PI/2, world-local z = +y_shape
      // Extrude along -Y or +Y: let's extrude vertically along Z of shape, then rotateX(-PI/2) so shape (x, y) -> (x, -z)!
      const xOuter = side < 0 ? X_FG_L - 0.42 : X_FG_R + 0.42;
      const xFront = side < 0 ? X_FG_L + 0.03 : X_FG_R - 0.03;
      const xBack = side < 0 ? X_BR_L : X_BR_R;
      const yF = -Z_PIER_FRONT; // +4.35
      const yB = -Z_PIER_BACK;  // +6.55

      if (side < 0) {
        s.moveTo(xOuter, yF);
        s.lineTo(xFront, yF);
        s.lineTo(xBack, yB);
        s.lineTo(xOuter, yB);
      } else {
        s.moveTo(xFront, yF);
        s.lineTo(xOuter, yF);
        s.lineTo(xOuter, yB);
        s.lineTo(xBack, yB);
      }
      s.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(s, {
        depth: Y_BULKHEAD_BOT,
        bevelEnabled: false
      });
      // Normalize UVs cleanly onto [0..1] for crisp steel-blue panel seams on the angled inner face
      const pos = extrudeGeo.attributes.position;
      const uv = extrudeGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const py = pos.getY(i); // along corridor depth (+4.35..+6.55)
        const pz = pos.getZ(i); // vertical height (0..3.74)
        const u = (py - yF) / (yB - yF);
        const v = pz / Y_BULKHEAD_BOT;
        uv.setXY(i, Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
      }
      uv.needsUpdate = true;

      const pierMesh = new THREE.Mesh(extrudeGeo, steelBluePierMat);
      pierMesh.rotation.set(-Math.PI / 2, 0, 0);
      pierMesh.position.set(0, 0, 0);
      pierMesh.castShadow = false;
      pierMesh.receiveShadow = false;
      portal.add(pierMesh);

      // Front chamfered vertical dark-steel reveal strip on front inner corner of pier
      addMesh(portal, new THREE.BoxGeometry(0.034, Y_BULKHEAD_BOT, 0.034), darkRevealMat, xFront, Y_BULKHEAD_BOT * 0.5, Z_PIER_FRONT + 0.01);
    };
    buildAngledPier(-1);
    buildAngledPier(1);
  }

  // ==========================================================================
  // 4. BAY 3 — SYMMETRIC STAINLESS VERTICAL PICKET RAILINGS (STRICTLY INSIDE
  //    BRIDGE GAP BEYOND PIERS!) + RECESSED FINE-SLATTED BRUSHED-ALUMINUM SOFFIT
  // ==========================================================================
  {
    const curbH = 0.14;
    const picketGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.72, 6);
    const postGeo = new THREE.BoxGeometry(0.040, 0.90, 0.040);
    const flangeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.016, 8);
    const bracketGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.11, 8);

    const buildBridgeRailing = (side) => {
      // Two continuous segments strictly inside the portal & bridge gap (z = -4.45 .. -8.98):
      // Segment A: angled along steel-blue pier inner face (-4.45 -> -6.55)
      // Segment B: straight across recessed bridge gap (-6.55 -> -8.98)
      const p0x = side < 0 ? X_FG_L + 0.14 : X_FG_R - 0.14;
      const p1x = side < 0 ? X_BR_L + 0.10 : X_BR_R - 0.10;
      const z0 = Z_PIER_FRONT - 0.10; // -4.45
      const z1 = Z_PIER_BACK;         // -6.55
      const z2 = Z_BRIDGE_END + 0.07; // -8.98

      const segs = [
        { ax: p0x, az: z0, bx: p1x, bz: z1 },
        { ax: p1x, az: z1, bx: p1x, bz: z2 }
      ];

      for (const seg of segs) {
        const dx = seg.bx - seg.ax;
        const dz = seg.bz - seg.az;
        const len = Math.hypot(dx, dz);
        const mx = (seg.ax + seg.bx) * 0.5;
        const mz = (seg.az + seg.bz) * 0.5;
        const yaw = Math.atan2(dx, dz);

        // Low concrete bridge edge curb hugging base of railing
        addMesh(portal, new THREE.BoxGeometry(0.24, curbH, len + 0.04), bridgeCurbMat, mx - side * 0.04, curbH * 0.5, mz, 0, yaw, 0);

        // Top cylindrical stainless handrail (y = 1.04m)
        const railG = new THREE.Group();
        railG.position.set(mx, 0, mz);
        railG.rotation.set(0, yaw, 0);
        portal.add(railG);

        addMesh(railG, new THREE.CylinderGeometry(0.030, 0.030, len + 0.04, 10), stainlessMat, 0, 1.04, 0, Math.PI / 2, 0, 0);
        // Upper flat sub-rail (y = 0.90m) & lower flat rail (y = 0.19m)
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.90, 0);
        addMesh(railG, new THREE.BoxGeometry(0.024, 0.030, len + 0.02), stainlessMat, 0, 0.19, 0);

        // Dense symmetric vertical cylindrical pickets (every ~0.145m)
        const picketCount = Math.max(8, Math.round(len / 0.145));
        for (let i = 1; i < picketCount; i++) {
          const lz = -len * 0.5 + (i / picketCount) * len;
          addMesh(railG, picketGeo, stainlessMat, 0, 0.545, lz);
        }

        // Sturdy square stanchion posts & circular mounting base flanges
        for (const t of [0.02, 0.50, 0.98]) {
          const lz = -len * 0.5 + t * len;
          addMesh(railG, postGeo, stainlessMat, 0, curbH + 0.45, lz);
          addMesh(railG, flangeGeo, satinSilverTrimMat, 0, curbH + 0.008, lz);
        }
      }

      // Smooth stainless wall-return handrail elbows at front pier edge & far portal jamb
      addMesh(portal, bracketGeo, stainlessMat, p0x - side * 0.055, 1.04, z0, 0, 0, Math.PI / 2);
      addMesh(portal, bracketGeo, stainlessMat, p1x - side * 0.055, 1.04, z2, 0, 0, Math.PI / 2);
    };
    buildBridgeRailing(-1);
    buildBridgeRailing(1);

    // Recessed Fine-Slatted Brushed-Aluminum Bridge Soffit (z = -4.35 .. -9.05, y = 3.74m)
    const brSoffitLen = Z_PIER_FRONT - Z_BRIDGE_END; // 4.70m
    const brSoffitMidZ = (Z_PIER_FRONT + Z_BRIDGE_END) * 0.5;
    addMesh(
      portal,
      new THREE.PlaneGeometry(X_FG_R - X_FG_L + 0.16, brSoffitLen),
      slattedSoffitMat,
      CX, Y_BULKHEAD_BOT, brSoffitMidZ,
      Math.PI / 2
    );

    // Subtle real 3D transverse brushed-silver acoustic baffle fins for true ceiling parallax
    const finGeo = new THREE.BoxGeometry(X_FG_R - X_FG_L, 0.018, 0.032);
    for (let fz = Z_PIER_FRONT - 0.35; fz >= Z_BRIDGE_END + 0.25; fz -= 0.44) {
      addMesh(portal, finGeo, satinSilverTrimMat, CX, Y_BULKHEAD_BOT - 0.009, fz);
    }

    // Crisp white bridge-to-1UE architectural lintel beam at z = -9.05
    addMesh(
      portal,
      new THREE.BoxGeometry(X_BR_R - X_BR_L + 0.70, 0.26, 0.22),
      whitePlasterMat,
      CX, Y_BULKHEAD_BOT - 0.08, Z_BRIDGE_END
    );

    // Left bridge gap outer recessed frosted-daylight reveal behind left railing (z = -6.55 .. -9.05)
    const leftGapLen = Z_PIER_BACK - Z_BRIDGE_END;
    const leftGapMidZ = (Z_PIER_BACK + Z_BRIDGE_END) * 0.5;
    addMesh(portal, new THREE.PlaneGeometry(leftGapLen, Y_BULKHEAD_BOT), frostedMintMat, X_BR_L - 0.18, Y_BULKHEAD_BOT * 0.5, leftGapMidZ, 0, Math.PI / 2, 0);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_BULKHEAD_BOT, 0.10), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT * 0.5, Z_PIER_BACK - 0.06);
    addMesh(portal, new THREE.BoxGeometry(0.10, Y_BULKHEAD_BOT, 0.10), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT * 0.5, leftGapMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.10, 0.10, leftGapLen), blackMullionMat, X_BR_L - 0.08, Y_BULKHEAD_BOT - 0.05, leftGapMidZ);
  }

  // ==========================================================================
  // 5. BAY 4 — FAR-RIGHT FULL-HEIGHT BLACK-MULLIONED DAYLIGHT WINDOWS,
  //    FAR-LEFT ADVENTURE GRAPHIC PILLAR + YELLOW WET-FLOOR CONE,
  //    1UE WHITE LOBBY CEILING + LED TROFFER, HANGING DIRECTIONAL SIGN,
  //    AND SINGLE UNCLIPPED PHOTOREALISTIC '1 UTAMA SHOPPING CENTRE' COLLAGE
  // ==========================================================================
  {
    // --- FAR-RIGHT FULL-HEIGHT BLACK-MULLIONED DAYLIGHT WINDOW BAY (z = -6.55 .. -11.70) ---
    const winStart = Z_PIER_BACK;   // -6.55
    const winEnd = Z_MURAL - 0.02;  // -11.70
    const winLen = winStart - winEnd;
    const winMidZ = (winStart + winEnd) * 0.5;
    const winH = Y_LOBBY_CEIL;

    // Bright sunlit Malaysian afternoon exterior backdrop recessed 0.28m behind mullions (strictly y >= 0.0)
    addMesh(
      portal,
      new THREE.PlaneGeometry(winLen + 0.30, winH),
      daylightBackdropMat,
      X_BR_R + 0.34, winH * 0.5, winMidZ,
      0, -Math.PI / 2, 0
    );
    // Subtle translucent glass sheet inside black window frame
    addMesh(
      portal,
      new THREE.PlaneGeometry(winLen, winH - 0.26),
      clearWindowGlassMat,
      X_BR_R + 0.08, (winH + 0.18) * 0.5, winMidZ,
      0, -Math.PI / 2, 0
    );

    // Matte black-anodized perimeter window frame + sill curb + 5 vertical mullions
    addMesh(portal, new THREE.BoxGeometry(0.24, 0.18, winLen), darkPlinthMat, X_BR_R + 0.14, 0.09, winMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.14, 0.09, winLen), blackMullionMat, X_BR_R + 0.08, 0.20, winMidZ);
    addMesh(portal, new THREE.BoxGeometry(0.14, 0.10, winLen), blackMullionMat, X_BR_R + 0.08, winH - 0.05, winMidZ);
    // Mid-high horizontal transom bar
    addMesh(portal, new THREE.BoxGeometry(0.10, 0.065, winLen), blackMullionMat, X_BR_R + 0.08, 2.74, winMidZ);
    const vMulGeo = new THREE.BoxGeometry(0.12, winH, 0.088);
    const mulCount = 4;
    for (let i = 0; i <= mulCount; i++) {
      const mz = winStart - (i / mulCount) * winLen;
      addMesh(portal, vMulGeo, blackMullionMat, X_BR_R + 0.08, winH * 0.5, mz);
    }

    // --- FAR-LEFT ADVENTURE GRAPHIC RETURN PILLAR (z = -8.65 .. -10.85) ---
    const leftRetLen = Z_BRIDGE_END - Z_MURAL; // 2.20m
    const leftRetMidZ = (Z_BRIDGE_END + Z_MURAL) * 0.5;
    // Front-facing dark adventure-graphic pillar behind the yellow wet-floor cone (matches real photo sx = 37..41%!)
    addMesh(
      portal,
      new THREE.BoxGeometry(0.56, winH, 0.78),
      [adventureWallMat, adventureWallMat, whitePlasterMat, darkPlinthMat, adventureWallMat, adventureWallMat],
      X_BR_L + 0.04, winH * 0.5, Z_BRIDGE_END - 0.39
    );
    addMesh(
      portal,
      new THREE.PlaneGeometry(leftRetLen, winH),
      adventureWallMat,
      X_BR_L - 0.04, winH * 0.5, leftRetMidZ,
      0, Math.PI / 2, 0
    );
    // Clean white recessed architectural portal surround framing the left/top/right of the welcome mural
    addMesh(portal, new THREE.BoxGeometry(0.24, winH, 0.20), whitePlasterMat, X_BR_L + 0.08, winH * 0.5, Z_MURAL + 0.08);
    addMesh(portal, new THREE.BoxGeometry(0.22, winH, 0.20), whitePlasterMat, X_BR_R - 0.02, winH * 0.5, Z_MURAL + 0.08);
    addMesh(portal, new THREE.BoxGeometry(X_BR_R - X_BR_L + 0.42, 0.16, 0.20), whitePlasterMat, CX, winH - 0.06, Z_MURAL + 0.08);

    // --- YELLOW A-FRAME WET-FLOOR CONE / WARNING SIGN (directly in front of far-left adventure pier base!) ---
    const wetConeX = -1.58;
    const wetConeZ = Z_BRIDGE_END + 0.22; // -8.43 (cleanly clear of left bridge curb & right in front of dark adventure pier!)
    {
      const cone = new THREE.Group();
      cone.position.set(wetConeX, 0.014, wetConeZ);
      cone.rotation.set(0, 0.18, 0);
      portal.add(cone);

      const boardH = 0.64;
      const boardGeo = new THREE.BoxGeometry(0.29, boardH, 0.020);
      const frontBoardMats = [wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorFaceMat, wetFloorSideMat];
      const backBoardMats = [wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorSideMat, wetFloorFaceMat];

      // Splayed front & back A-frame panels
      addMesh(cone, boardGeo, frontBoardMats, 0, boardH * 0.48, 0.095, -0.23, 0, 0);
      addMesh(cone, boardGeo, backBoardMats, 0, boardH * 0.48, -0.095, 0.23, 0, 0);
      // Rounded yellow top hinge cap bridging the A-frame
      addMesh(cone, new THREE.CylinderGeometry(0.022, 0.022, 0.29, 8), wetFloorSideMat, 0, boardH * 0.96, 0, 0, 0, Math.PI / 2);
      // Slim dark rubber anti-slip feet at base corners
      const footGeo = new THREE.BoxGeometry(0.04, 0.018, 0.03);
      for (const fx of [-0.12, 0.12]) {
        for (const fz of [-0.17, 0.17]) {
          addMesh(cone, footGeo, darkRevealMat, fx, 0.012, fz);
        }
      }
    }

    // --- 1UE LOBBY WHITE CEILING + GLOWING RECESSED RECTANGULAR LED TROFFER ---
    const lobbyLen = Z_BRIDGE_END - (Z_MURAL - 0.15);
    const lobbyMidZ = (Z_BRIDGE_END + Z_MURAL - 0.15) * 0.5;
    addMesh(
      portal,
      new THREE.PlaneGeometry(X_BR_R - X_BR_L + 0.72, lobbyLen),
      whitePlasterMat,
      CX, Y_LOBBY_CEIL, lobbyMidZ,
      Math.PI / 2
    );
    // Glowing recessed warm-white ceiling LED light fixture (triggers selective Ultra bloom + reflects in cream tiles!)
    addMesh(portal, new THREE.BoxGeometry(1.26, 0.032, 0.38), satinSilverTrimMat, CX, Y_LOBBY_CEIL - 0.012, Z_BRIDGE_END - 1.05);
    addMesh(portal, new THREE.PlaneGeometry(1.16, 0.28), ledTrofferMat, CX, Y_LOBBY_CEIL - 0.030, Z_BRIDGE_END - 1.05, Math.PI / 2);

    // --- HANGING WHITE MALL DIRECTIONAL SIGN ('←' icons) IN FRONT OF MURAL ---
    {
      const signX = 0.62;
      const signY = 2.48; // Strictly below "1 UTAMA SHOPPING CENTRE" header text so header stays 100% unclipped!
      const signZ = Z_BRIDGE_END - 0.62; // -9.27
      const sw = 1.34;
      const sh = 0.42;
      const sd = 0.064;

      // White aluminum sign housing with brushed-silver perimeter trim
      addMesh(
        portal,
        new THREE.BoxGeometry(sw, sh, sd),
        [satinSilverTrimMat, satinSilverTrimMat, satinSilverTrimMat, satinSilverTrimMat, hangingSignFaceMat, hangingSignFaceMat],
        signX, signY, signZ
      );

      // Twin slim brushed-stainless suspension drop rods + ceiling rosette plates
      const rodH = Y_LOBBY_CEIL - (signY + sh * 0.5);
      const rodGeo = new THREE.CylinderGeometry(0.011, 0.011, rodH, 8);
      const rosGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.016, 10);
      for (const rxOff of [-0.40, 0.40]) {
        addMesh(portal, rodGeo, stainlessMat, signX + rxOff, signY + sh * 0.5 + rodH * 0.5, signZ);
        addMesh(portal, rosGeo, satinSilverTrimMat, signX + rxOff, Y_LOBBY_CEIL - 0.008, signZ);
      }
    }

    // --- SINGLE UNCLIPPED PHOTOREALISTIC '1 UTAMA SHOPPING CENTRE' WELCOME COLLAGE ---
    // Clean single plane/box with repeat=(1,1) — ZERO 2x tiling, ZERO slanted orange wedges!
    const muralW = X_BR_R - X_BR_L - 0.02; // 4.83m cleanly filling portal opening edge-to-edge
    const muralH = Y_LOBBY_CEIL - 0.04;    // 3.74m floor-to-lintel
    addMesh(
      portal,
      new THREE.BoxGeometry(muralW, muralH, 0.16),
      [whitePlasterMat, whitePlasterMat, whitePlasterMat, darkPlinthMat, welcomeCollageMat, whitePlasterMat],
      (X_BR_L + X_BR_R) * 0.5, muralH * 0.5, Z_MURAL - 0.08
    );
    // Slim matte dark skirting strip along mural base
    addMesh(portal, new THREE.BoxGeometry(muralW, 0.07, 0.025), darkPlinthMat, (X_BR_L + X_BR_R) * 0.5, 0.035, Z_MURAL + 0.012);
  }

  // ==========================================================================
  // 6. GROUNDED ARCHITECTURAL AO CONTACT SHADOWS (y = +0.027, renderOrder = 4)
  //    Marked userData.noMerge = true so fidelity/index.js preserves renderOrder=4
  //    strictly ABOVE the GF planar Reflector (renderOrder=2 at y=+0.022)!
  // ==========================================================================
  {
    const linearAoMat = new THREE.MeshBasicMaterial({
      map: linearAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92
    });
    const radialAoMat = new THREE.MeshBasicMaterial({
      map: radialAoTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95
    });

    const addAoStrip = (w, l, x, z, rz = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), linearAoMat);
      m.rotation.set(-Math.PI / 2, 0, rz);
      m.position.set(x, 0.027, z);
      m.renderOrder = 4;
      m.userData.noMerge = true;
      portal.add(m);
      return m;
    };

    // Foreground left & right wall plinth AO strips
    const fgLen = Z_FG_START - Z_PIER_FRONT;
    const fgMidZ = (Z_FG_START + Z_PIER_FRONT) * 0.5;
    addAoStrip(0.46, fgLen, X_FG_L + 0.23, fgMidZ, 0);
    addAoStrip(0.46, fgLen, X_FG_R - 0.23, fgMidZ, Math.PI);

    // Angled steel-blue pier base AO strips following exact pier slant (-4.35 .. -6.55)
    const pierDx = X_BR_L - X_FG_L;
    const pierDz = Z_PIER_BACK - Z_PIER_FRONT;
    const pierSlopeLen = Math.hypot(pierDx, pierDz);
    const pierAngle = Math.atan2(pierDx, -pierDz);
    addAoStrip(0.42, pierSlopeLen, (X_FG_L + X_BR_L) * 0.5 + 0.26, (Z_PIER_FRONT + Z_PIER_BACK) * 0.5, -pierAngle);
    addAoStrip(0.42, pierSlopeLen, (X_FG_R + X_BR_R) * 0.5 - 0.26, (Z_PIER_FRONT + Z_PIER_BACK) * 0.5, Math.PI + pierAngle);

    // Straight bridge curb & window sill AO strips (-6.55 .. -10.85)
    const brCurbLen = Z_PIER_BACK - Z_MURAL;
    const brCurbMidZ = (Z_PIER_BACK + Z_MURAL) * 0.5;
    addAoStrip(0.42, brCurbLen, X_BR_L + 0.24, brCurbMidZ, 0);
    addAoStrip(0.42, brCurbLen, X_BR_R - 0.24, brCurbMidZ, Math.PI);

    // Far welcome mural base AO strip
    addAoStrip(0.42, X_BR_R - X_BR_L, CX, Z_MURAL + 0.21, -Math.PI / 2);

    // Grounded elliptical contact shadow directly beneath the yellow wet-floor A-frame sign
    const coneAo = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.68), radialAoMat);
    coneAo.rotation.set(-Math.PI / 2, 0, 0.18);
    coneAo.position.set(-1.58, 0.027, Z_BRIDGE_END + 0.22);
    coneAo.renderOrder = 4;
    coneAo.userData.noMerge = true;
    portal.add(coneAo);
  }

  // ==========================================================================
  // 7. CALIBRATED INTERIOR ARCHITECTURAL POINT LIGHTS
  //    Automatically harvested into main.js's fixed 4-light GPU pool via
  //    harvestSceneDynamicLights(fidelity.group) -> ZERO extra shader cost!
  // ==========================================================================
  {
    const fgCoolKey = new THREE.PointLight('#eef4ff', 9.0, 14.0, 1.65);
    fgCoolKey.position.set(CX, 3.60, -2.0);
    portal.add(fgCoolKey);

    const winDaylightFill = new THREE.PointLight('#eef7ff', 11.5, 16.0, 1.6);
    winDaylightFill.position.set(X_BR_R - 0.55, 2.35, (Z_PIER_BACK + Z_MURAL) * 0.5);
    portal.add(winDaylightFill);

    const lobbyWarmKey = new THREE.PointLight('#fff1dc', 11.0, 15.0, 1.6);
    lobbyWarmKey.position.set(CX, 3.15, Z_BRIDGE_END - 1.05);
    portal.add(lobbyWarmKey);
  }

  return { group };
}
